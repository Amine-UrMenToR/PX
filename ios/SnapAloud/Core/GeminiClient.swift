import Foundation

/// Google Gemini API (v1beta, streamGenerateContent?alt=sse), the same requests as the web app.
/// Each model has free requests of its own every day (Google no longer publishes how many: they are
/// shown in AI Studio), so when one is used up the next of the list answers.
/// temperature/top_p/top_k are ignored on these models.
struct GeminiTier: Equatable {
    let model: String
    let thinkingLevel: String?
    /// The small model: quick, but wrong much more often on a hard exercise.
    var weak = false

    // More thinking takes longer, but gets a whole sheet of exercises right.
    static let helium = GeminiTier(model: "gemini-helium", thinkingLevel: "high")
    static let hydrogen = GeminiTier(model: "gemini-4-hydrogen", thinkingLevel: "high")
    static let flash = GeminiTier(model: "gemini-3.8-flash", thinkingLevel: "high")
    static let lite = GeminiTier(model: "gemini-3.5-flash-lite", thinkingLevel: "high", weak: true)

    /// "Precise": the strongest free models first; the small one only when nothing else is left.
    static let smart = [helium, hydrogen, flash, lite]
    /// "Fast": the small model, which has many more free requests.
    static let fast = [GeminiTier(model: "gemini-3.5-flash-lite", thinkingLevel: "medium", weak: true), flash, helium]
    /// The second look: another model than the one that answered, and never the small one.
    static func checkers(of model: String) -> [GeminiTier] { [hydrogen, flash, helium].filter { $0.model != model } }
    /// Settles a disagreement, with all the thinking there is.
    static let judges = [GeminiTier(model: "gemini-helium", thinkingLevel: "xhigh"),
                         GeminiTier(model: "gemini-4-hydrogen", thinkingLevel: "xhigh"), flash]
    /// Only used if a model above stops existing: these aliases follow Google's newest release.
    static let lastResort = [
        GeminiTier(model: "gemini-flash-latest", thinkingLevel: nil),
        GeminiTier(model: "gemini-flash-lite-latest", thinkingLevel: nil, weak: true),
    ]
}

enum GeminiErrorKind: String {
    case network, keyInvalid, keyPermission, verify, location, payment, modelMissing, quotaDaily, rate,
         overloaded, server, badRequest, blocked, empty, unknown
}

struct GeminiError: Error, LocalizedError {
    let kind: GeminiErrorKind
    let message: String
    var partial: String = ""
    /// Google's suggested wait ("retryDelay": "7s"), when it sends one.
    var retryAfter: TimeInterval? = nil
    /// It said nothing for too long: asking the same model again would only wait as long.
    var stalled = false
    var errorDescription: String? { message }
}

/// The result of checking a key: it works, or it works but today's free requests are used up.
enum KeyCheck: Equatable {
    case ok, quota
}

struct GeminiResult {
    let text: String
    let finishReason: String?
    let model: String
    let fellBack: Bool
    /// The small model answered.
    var weak = false
    /// Google let it go to its end (not stopped for safety, a quotation, its length…).
    var isWhole: Bool { finishReason == "STOP" }
}

/// JSON text of a value, or "" — never raises (JSONSerialization throws an Objective-C exception,
/// not a Swift error, when given something that isn't valid JSON).
func jsonString(_ value: Any?) -> String {
    guard let value = value, JSONSerialization.isValidJSONObject(value),
          let data = try? JSONSerialization.data(withJSONObject: value) else { return "" }
    return String(data: data, encoding: .utf8) ?? ""
}

/// How long a question waits, in seconds. A model that says nothing doesn't hold the others back: the
/// next one is asked too, and the first to write gives the answer.
struct Patience {
    /// No photo leaving, no thought, no word: another model is asked as well.
    var quiet: TimeInterval = 45
    /// It thinks but hasn't written anything yet: another strong model is asked as well.
    var slow: TimeInterval = 90
    /// The small model joins only after this, and only when the strong ones are silent.
    var weakAfter: TimeInterval = 120
    /// Nobody has written a word: it ends with an error, never with an endless wait.
    var limit: TimeInterval = 240
    /// The answer stopped growing.
    var pause: TimeInterval = 120
    var tick: TimeInterval = 0.5

    static let answer = Patience()
    static let check = Patience(quiet: 40, slow: 70, limit: 140, pause: 60)
    static let correction = Patience(quiet: 40, slow: 80, limit: 180, pause: 90)
}

/// What tells that a request is getting somewhere.
enum LifeSign { case uploading, uploaded, thinking }

/// One question and the models at work on it.
@MainActor
private final class Race {
    enum Event {
        case tick
        case ended(Int, Result<GeminiResult, Error>)
    }
    struct Lane {
        let step: GeminiTier
        let task: Task<Void, Never>
        /// The last sign that something is happening (at first, when it was asked).
        var life: TimeInterval
        var uploading = false
    }

    var waiting: [GeminiTier]
    var setAside: [GeminiTier] = []
    var lanes: [Int: Lane] = [:]
    var asked = 0
    /// The one that writes the answer.
    var winner: Int?
    /// Seconds since the question (the time iOS kept the app asleep isn't counted).
    var now: TimeInterval = 0
    var lastStart: TimeInterval = 0
    var lastText: TimeInterval = 0
    var deadline: TimeInterval
    let quiet: TimeInterval
    var text = ""
    /// The same for every model: nobody else is asked.
    var fatal: Error?
    var withCode: Bool
    var aliasesAdded = false

    init(waiting: [GeminiTier], withCode: Bool, patience: Patience) {
        self.waiting = waiting
        self.withCode = withCode
        deadline = patience.limit
        quiet = patience.quiet
    }

    func sign(_ id: Int, _ sign: LifeSign) {
        lanes[id]?.life = now
        lanes[id]?.uploading = sign == .uploading
    }

    func isAlive(_ lane: Lane) -> Bool { now - lane.life < quiet }
}

/// Tells when the photos are leaving: a slow connection isn't a silent model.
private final class UploadWatch: NSObject, URLSessionTaskDelegate {
    private let progress: @Sendable (LifeSign) -> Void
    init(_ progress: @escaping @Sendable (LifeSign) -> Void) { self.progress = progress }

    func urlSession(_ session: URLSession, task: URLSessionTask, didSendBodyData bytesSent: Int64,
                    totalBytesSent: Int64, totalBytesExpectedToSend: Int64) {
        progress(totalBytesSent < totalBytesExpectedToSend ? .uploading : .uploaded)
    }
}

/// Main-actor isolated so the streaming callback runs on the main thread, in order, next to the UI
/// and the JavaScriptCore speech engine. The network waits themselves happen off the main thread.
@MainActor
final class GeminiClient {
    static let base = "https://generativelanguage.googleapis.com/v1beta"
    private let session: URLSession
    /// Models whose free requests of the day are used up, and when they come back: not asked again
    /// until then, so the photos aren't sent twice for nothing.
    private var usedUp: [String: Date] = [:]
    private var usedUpKey = ""
    /// Models that were too busy to answer a moment ago: the other strong ones are asked first for a few
    /// minutes. The small one still comes last: a wait is better than a wrong answer.
    private var resting: [String: Date] = [:]
    static let rest: TimeInterval = 180
    /// Google refused a request with the code tool, or with the sharpest photos: the next ones go without.
    private var codeRejected = false
    private var ultraRejected = false

    init(session: URLSession = .shared) {
        self.session = session
    }

    // MARK: request and response shapes

    /// The photos first (oldest first), then the task. No maxOutputTokens: thinking tokens count
    /// inside that limit, so a cap could leave a hard problem with no answer at all. The default is
    /// the model's own limit.
    static func requestBody(system: String, prompt: String, imagesBase64: [String], mimeType: String = "image/jpeg",
                            thinkingLevel: String?, lean: Bool, compute: Bool = false, ultra: Bool = false) -> [String: Any] {
        var parts: [[String: Any]] = imagesBase64.map { image in
            var part: [String: Any] = ["inlineData": ["mimeType": mimeType, "data": image]]
            if !lean { part["mediaResolution"] = ["level": ultra ? "MEDIA_RESOLUTION_ULTRA_HIGH" : "MEDIA_RESOLUTION_HIGH"] }
            return part
        }
        parts.append(["text": prompt])
        var body: [String: Any] = [
            "systemInstruction": ["parts": [["text": system]]],
            "contents": [["role": "user", "parts": parts]],
        ]
        if !lean, let level = thinkingLevel {
            // Its thoughts are never shown: they are the sign that it is working (see `silence`).
            body["generationConfig"] = ["thinkingConfig": ["thinkingLevel": level, "includeThoughts": true] as [String: Any]]
        }
        // Google's code tool: the model does its calculations in Python, on their side, and gets exact results.
        if compute && !lean { body["tools"] = [["code_execution": [String: Any]()]] }
        return body
    }

    /// A pasted key without invisible characters or quotes. Throws keyInvalid if it still holds
    /// something a key can't contain (otherwise the request fails and looks like "no connection").
    static func cleanKey(_ raw: String) throws -> String {
        let invisible: Set<Character> = ["\u{200B}", "\u{200C}", "\u{200D}", "\u{2060}", "\u{FEFF}", "\u{00A0}"]
        let quotes = CharacterSet(charactersIn: "\"'“”‘’«» ").union(.whitespacesAndNewlines)
        let key = String(raw.filter { !invisible.contains($0) }).trimmingCharacters(in: quotes)
        if key.unicodeScalars.contains(where: { $0.value < 0x21 || $0.value > 0x7E }) {
            throw GeminiError(kind: .keyInvalid, message: "The key contains characters a key cannot have.")
        }
        return key
    }

    /// "7s" / "1.5s" in a RetryInfo detail → seconds.
    static func retryDelay(_ details: [[String: Any]]) -> TimeInterval? {
        for d in details {
            if let v = d["retryDelay"] as? String, v.hasSuffix("s"), let s = Double(v.dropLast()) { return s }
        }
        return nil
    }

    /// What one streamed `data:` line holds. The calculations the model ran are left out of `text`;
    /// `codeFirst` / `codeLast`: there was one before the text, or after it.
    struct StreamEvent {
        var text = ""
        var finishReason: String?
        var blockReason: String?
        var error: [String: Any]?
        var codeFirst = false
        var codeLast = false
    }

    static func readEvent(_ line: String) -> StreamEvent? {
        guard line.hasPrefix("data:") else { return nil }
        let payload = line.dropFirst(5).trimmingCharacters(in: .whitespaces)
        guard !payload.isEmpty, payload != "[DONE]",
              let json = try? JSONSerialization.jsonObject(with: Data(payload.utf8)) as? [String: Any] else { return nil }
        var event = StreamEvent()
        if let error = json["error"] as? [String: Any] {
            event.error = error
            return event
        }
        if let candidates = json["candidates"] as? [[String: Any]], let first = candidates.first {
            event.finishReason = first["finishReason"] as? String
            if let content = first["content"] as? [String: Any], let parts = content["parts"] as? [[String: Any]] {
                for part in parts where (part["thought"] as? Bool) != true {
                    if part["executableCode"] != nil || part["codeExecutionResult"] != nil {
                        if event.text.isEmpty { event.codeFirst = true }
                        event.codeLast = true
                    } else if let t = part["text"] as? String, !t.isEmpty {
                        // a calculation between two parts of the answer: they don't belong to one line
                        event.text += (event.codeLast && !event.text.isEmpty ? "\n\n" : "") + t
                        event.codeLast = false
                    }
                }
            }
        }
        event.blockReason = (json["promptFeedback"] as? [String: Any])?["blockReason"] as? String
        return event
    }

    /// Sorts an HTTP error from Google into something the app can act on.
    static func classify(status: Int, body: String) -> GeminiError {
        var message = body.isEmpty ? "HTTP \(status)" : String(body.prefix(400))
        var code = ""
        var reasons = ""
        var retryAfter: TimeInterval?
        if let data = body.data(using: .utf8),
           let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           let error = json["error"] as? [String: Any] {
            message = String(((error["message"] as? String) ?? message).prefix(400))
            code = (error["status"] as? String) ?? ((error["code"] as? String) ?? "")
            if let details = error["details"] as? [[String: Any]] {
                reasons = details.map { d -> String in
                    let reason = d["reason"] as? String ?? ""
                    return reason + " " + jsonString(d["violations"] ?? d["metadata"])
                }.joined(separator: " ")
                retryAfter = retryDelay(details)
            }
        }
        let hay = "\(message) \(code) \(reasons)"
        func has(_ pattern: String, in text: String? = nil) -> Bool {
            (text ?? hay).range(of: pattern, options: [.regularExpression, .caseInsensitive]) != nil
        }
        func make(_ kind: GeminiErrorKind) -> GeminiError { GeminiError(kind: kind, message: message, retryAfter: retryAfter) }

        if has("API[_ ]key[_ ]not[_ ]valid|API_KEY_INVALID|api key expired|API_KEY_EXPIRED") { return make(.keyInvalid) }
        if has("location is not supported|unsupported.*(region|location)|not available in your (country|region)") { return make(.location) }
        if status == 401 || has("authentication", in: code) { return make(.keyInvalid) }
        if status == 402 || has("payment_required|credit balance|prepay") { return make(.payment) }
        if status == 403 || has("PERMISSION_DENIED", in: code) {
            // A new key in the same project won't fix this: the project itself must be verified.
            if has("FREE_TIER_VERIFICATION_REQUIRED|must be verified|verify (your|the) project") { return make(.verify) }
            return make(.keyPermission)
        }
        if status == 404 || has("model_not_found|NOT_FOUND", in: code) { return make(.modelMissing) }
        if status == 429 || has("RESOURCE_EXHAUSTED|quota_exceeded|rate_limit_exceeded|too_many_requests", in: code) {
            return has("per ?day|PerDay|daily|quota_exceeded|limit: 0\\b") ? make(.quotaDaily) : make(.rate)
        }
        if status == 503 || has("UNAVAILABLE|service_unavailable|overloaded") { return make(.overloaded) }
        if status >= 500 { return make(.server) }
        if status == 400 && has("FAILED_PRECONDITION", in: code) && has("billing", in: message) { return make(.payment) }
        if status == 400 { return make(.badRequest) }
        return make(.unknown)
    }

    // MARK: one request

    /// How long a model may send nothing before the next one is asked. While it thinks it sends its
    /// thoughts, the first ones within a minute; a busy one can stay silent for good.
    static let silence: TimeInterval = 90

    /// The error Google writes after the last event, without "data:", when a model gives up in the middle.
    static func streamError(_ tail: String) -> GeminiError? {
        guard let start = tail.firstIndex(of: "{"),
              let json = try? JSONSerialization.jsonObject(with: Data(tail[start...].utf8)) as? [String: Any],
              let error = json["error"] as? [String: Any] else { return nil }
        return classify(status: (error["code"] as? Int) ?? 500, body: jsonString(["error": error]))
    }

    /// Why an answer can stop without a word: these are refusals, final for every model. The others (a
    /// calculation that went wrong, a text one model was copying too closely) are worth asking again.
    private static let refusals: Set<String> = ["SAFETY", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII"]

    func streamOnce(apiKey: String, tier: GeminiTier, lean: Bool, compute: Bool = false, ultra: Bool = false,
                    system: String, prompt: String, imagesBase64: [String],
                    onLife: @escaping @MainActor (LifeSign) -> Void = { _ in },
                    onText: @escaping (String, String) -> Void) async throws -> GeminiResult {
        if apiKey.unicodeScalars.contains(where: { $0.value < 0x21 || $0.value > 0x7E }) {
            throw GeminiError(kind: .keyInvalid, message: "invalid characters in key")
        }
        guard let url = URL(string: "\(Self.base)/models/\(tier.model):streamGenerateContent?alt=sse") else {
            throw GeminiError(kind: .unknown, message: "bad URL")
        }
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.timeoutInterval = lean ? 300 : Self.silence           // (without its thoughts, it is silent while it thinks)
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue(apiKey, forHTTPHeaderField: "x-goog-api-key")
        request.httpBody = try JSONSerialization.data(withJSONObject: Self.requestBody(
            system: system, prompt: prompt, imagesBase64: imagesBase64, thinkingLevel: tier.thinkingLevel, lean: lean,
            compute: compute, ultra: ultra))

        let upload = UploadWatch { sign in Task { @MainActor in onLife(sign) } }
        let bytes: URLSession.AsyncBytes
        let response: URLResponse
        do {
            (bytes, response) = try await session.bytes(for: request, delegate: upload)
        } catch is CancellationError {
            throw CancellationError()
        } catch let error as URLError where error.code == .cancelled {
            throw CancellationError()
        } catch let error as URLError where error.code == .timedOut {
            throw GeminiError(kind: .overloaded, message: "silent", stalled: true)
        } catch {
            throw GeminiError(kind: .network, message: error.localizedDescription)
        }

        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        if status != 200 {
            var body = ""
            do {
                for try await line in bytes.lines {
                    body += line + "\n"
                    if body.count > 20_000 { break }
                }
            } catch is CancellationError {
                throw CancellationError()
            } catch let error as URLError where error.code == .cancelled {
                throw CancellationError()
            } catch {
                // the error body was cut short: classify by the status code alone
            }
            try Task.checkCancellation()
            throw Self.classify(status: status, body: body)
        }

        var text = ""
        var finish: String?
        var block: String?
        var afterCode = false
        var tail = ""
        do {
            for try await line in bytes.lines {
                try Task.checkCancellation()
                guard let event = Self.readEvent(line) else {
                    if !line.hasPrefix("data:") && tail.count < 20_000 { tail += line + "\n" }
                    continue
                }
                onLife(.thinking)                                       // (its thoughts count too)
                if let error = event.error {
                    let status = (error["code"] as? Int) ?? 500
                    let body = jsonString(["error": error])
                    var e = Self.classify(status: status, body: body)
                    e.partial = text
                    throw e
                }
                if event.codeFirst { afterCode = true }
                if !event.text.isEmpty {
                    let delta = afterCode && !text.isEmpty ? "\n\n" + event.text : event.text
                    afterCode = false
                    text += delta
                    onText(text, delta)
                }
                if event.codeLast { afterCode = true }
                if let f = event.finishReason { finish = f }
                if let b = event.blockReason { block = b }
            }
        } catch let error as GeminiError {
            throw error
        } catch is CancellationError {
            throw CancellationError()
        } catch let error as URLError where error.code == .cancelled {
            throw CancellationError()
        } catch let error as URLError where error.code == .timedOut {
            throw GeminiError(kind: .overloaded, message: "silent", partial: text, stalled: true)
        } catch {
            throw GeminiError(kind: .network, message: error.localizedDescription, partial: text)
        }

        // Every complete answer says why it ended. Without that, it was cut: never give half an answer
        // as if it were whole.
        if finish == nil && block == nil {
            if var error = Self.streamError(tail) {
                error.partial = text
                throw error
            }
            if !text.isEmpty { throw GeminiError(kind: .overloaded, message: "cut", partial: text) }
        }

        if text.isEmpty {
            if let b = block { throw GeminiError(kind: .blocked, message: b) }
            if finish == "MAX_TOKENS" { throw GeminiError(kind: .empty, message: "MAX_TOKENS") }   // all spent thinking
            if let f = finish, f != "STOP" { throw GeminiError(kind: Self.refusals.contains(f) ? .blocked : .empty, message: f) }
            throw GeminiError(kind: .empty, message: "empty")
        }
        return GeminiResult(text: text, finishReason: finish, model: tier.model, fellBack: false, weak: tier.weak)
    }

    // MARK: with fallbacks

    /// Asks the first model of `route` that has free requests left today; the next one when it is used
    /// up, missing, refused to this key, still overloaded after one more try, or gives no answer. A request Google refuses is
    /// sent again with less: the usual sharpness, then without the code tool, then only the required
    /// fields. `canRestart`: nothing has been read aloud, so an answer cut in the middle can start again.
    /// A model that stays silent doesn't stop the others (see `Patience`): `onAsk` names each further one.
    func ask(apiKey: String, route: [GeminiTier], system: String, prompt: String, imagesBase64: [String],
             compute: Bool = false, canRestart: Bool = false, patience: Patience = .answer,
             onAsk: @escaping (String) -> Void = { _ in },
             onText: @escaping (String, String) -> Void) async throws -> GeminiResult {
        if apiKey != usedUpKey { usedUp = [:]; resting = [:]; usedUpKey = apiKey }
        let fresh = route.filter { !isUsedUp($0) }
        let strong = fresh.filter { !$0.weak }
        let left = route.first?.weak == true ? fresh
            : strong.filter { !isResting($0) } + strong.filter { isResting($0) } + fresh.filter(\.weak)
        let race = Race(waiting: left.isEmpty ? Array(route.prefix(1)) : left, withCode: compute && !codeRejected, patience: patience)
        let (events, feed) = AsyncStream<Race.Event>.makeStream()
        let ticker = Task {
            while !Task.isCancelled {
                try? await Task.sleep(nanoseconds: UInt64(patience.tick * 1_000_000_000))
                feed.yield(.tick)
            }
        }
        defer {
            ticker.cancel()
            for lane in race.lanes.values { lane.task.cancel() }
            feed.finish()
        }

        func startNext() {
            guard !race.waiting.isEmpty else { return }
            let step = race.waiting.removeFirst()
            race.asked += 1
            race.lastStart = race.now
            let id = race.asked
            if id > 1 { onAsk(step.model) }
            let task = Task {
                do {
                    let result = try await self.askModel(step, race: race, id: id, apiKey: apiKey, system: system, prompt: prompt,
                                                         imagesBase64: imagesBase64, compute: compute, canRestart: canRestart,
                                                         hasSmallModel: route.contains(where: \.weak)) { full, delta in
                        guard self.leads(id, in: race) else { return }
                        race.text = full
                        onText(full, delta)
                    }
                    feed.yield(.ended(id, .success(result)))
                } catch {
                    feed.yield(.ended(id, .failure(error)))
                }
            }
            race.lanes[id] = Race.Lane(step: step, task: task, life: race.now)
        }

        /// One of them gave up (it is no longer in `lanes`): the next one, or the end.
        func gaveUp(_ id: Int, _ error: Error) throws {
            if race.winner == id {
                if !canRestart { throw error }
                race.winner = nil
                let left = race.setAside + race.waiting
                race.waiting = left.filter { !$0.weak } + left.filter(\.weak)
                race.setAside = []
                race.deadline = max(race.deadline, race.now + patience.limit / 2)
            }
            if Self.isFinal(error) { race.fatal = error }
            if race.fatal == nil, race.lanes.isEmpty || race.waiting.first?.weak == false { startNext() }
            if race.lanes.isEmpty { throw race.fatal ?? error }
        }

        startNext()
        var clock = Date()
        for await event in events {
            switch event {
            case .ended(let id, let outcome):
                guard let lane = race.lanes.removeValue(forKey: id) else { continue }          // set aside
                switch outcome {
                case .success(let result):
                    return GeminiResult(text: result.text, finishReason: result.finishReason, model: result.model,
                                        fellBack: lane.step.model != route.first?.model, weak: lane.step.weak)
                case .failure(let error):
                    try Task.checkCancellation()
                    // a connection iOS closed by itself: an error to show, not a stop asked by the user
                    try gaveUp(id, error is CancellationError ? GeminiError(kind: .network, message: "closed", partial: race.text) : error)
                }
            case .tick:
                let date = Date()
                race.now += min(max(date.timeIntervalSince(clock), 0), max(1, patience.tick * 4))
                clock = date
                if let id = race.winner {
                    guard let lane = race.lanes[id] else { continue }
                    // (it may think again between two sentences: that isn't silence, up to a limit)
                    let silence = race.now - max(race.lastText, lane.life)
                    guard silence > patience.pause || race.now - race.lastText > patience.limit else { continue }
                    race.lanes[id] = nil
                    lane.task.cancel()
                    rest(lane.step)
                    try gaveUp(id, GeminiError(kind: .overloaded, message: "paused", partial: race.text, stalled: true))
                    continue
                }
                if race.now >= race.deadline {
                    let slowNetwork = race.lanes.values.allSatisfy(\.uploading)
                    if !slowNetwork { for lane in race.lanes.values where !race.isAlive(lane) { rest(lane.step) } }
                    throw GeminiError(kind: slowNetwork ? .network : .overloaded, message: "no answer in time", stalled: true)
                }
                guard race.fatal == nil, let next = race.waiting.first else { continue }
                let age = race.now - race.lastStart
                let working = race.lanes.values.filter { race.isAlive($0) }
                let due: Bool
                if working.contains(where: \.uploading) {
                    due = false                                     // the same connection: it would only be slower
                } else if next.weak && route.first?.weak != true {
                    due = age >= patience.quiet && race.now >= (working.isEmpty ? patience.weakAfter : race.deadline * 0.75)
                } else {
                    due = age >= (working.isEmpty ? patience.quiet : patience.slow)
                }
                if due { startNext() }
            }
        }
        try Task.checkCancellation()
        throw GeminiError(kind: .unknown, message: "no model answered")
    }

    /// The first to write gives the answer: the others stop. False for one that came too late.
    private func leads(_ id: Int, in race: Race) -> Bool {
        if race.winner == nil, race.lanes[id] != nil {
            race.winner = id
            for (other, lane) in race.lanes where other != id {
                lane.task.cancel()
                race.lanes[other] = nil
                race.setAside.append(lane.step)
                if !race.isAlive(lane) { rest(lane.step) }          // no sign from it: not the first one next time
            }
        }
        guard race.winner == id else { return false }
        race.lastText = race.now
        return true
    }

    private func rest(_ step: GeminiTier) { resting[step.model] = Date().addingTimeInterval(Self.rest) }

    /// Errors that are the same whichever model is asked.
    private static func isFinal(_ error: Error) -> Bool {
        guard let error = error as? GeminiError else { return true }
        return [.keyInvalid, .location, .blocked, .network].contains(error.kind)
    }

    /// One model, asked again after a short wait when it is busy, and with less when it refuses something.
    private func askModel(_ step: GeminiTier, race: Race, id: Int, apiKey: String, system: String, prompt: String, imagesBase64: [String],
                          compute: Bool, canRestart: Bool, hasSmallModel: Bool,
                          onText: @escaping (String, String) -> Void) async throws -> GeminiResult {
        var level = step.thinkingLevel
        var ultra = !ultraRejected
        var lean = step.thinkingLevel == nil
        var ultraRefused = false, codeRefused = false, retried = false
        var lastError = GeminiError(kind: .unknown, message: "no answer")
        for _ in 0..<8 {
            try Task.checkCancellation()
            let code = race.withCode && !lean
            let sharp = ultra && !lean
            var started = false
            do {
                let result = try await streamOnce(apiKey: apiKey, tier: GeminiTier(model: step.model, thinkingLevel: level, weak: step.weak),
                                                  lean: lean, compute: code, ultra: sharp, system: system,
                                                  prompt: prompt, imagesBase64: imagesBase64,
                                                  onLife: { race.sign(id, $0) }) { full, delta in
                    started = true
                    onText(full, delta)
                }
                // remembered only once the request without it went through
                if codeRefused && !lean { codeRejected = true } else if ultraRefused && !lean { ultraRejected = true }
                return result
            } catch let error as GeminiError {
                lastError = error
                if started && !canRestart { throw error }
                switch error.kind {
                case .badRequest where level == "xhigh" && !lean:
                    level = "high"
                case .badRequest where sharp:
                    ultra = false
                    ultraRefused = true
                case .badRequest where code:
                    race.withCode = false
                    codeRefused = true
                case .badRequest where !lean:
                    lean = true
                case .empty where code:
                    race.withCode = false                       // the same question without the code tool
                case .overloaded, .server, .rate:
                    // a short wait often clears these; only then the next model
                    if retried || error.stalled {
                        if error.kind != .rate { rest(step) }
                        throw error
                    }
                    retried = true
                    let wait = min(max(error.retryAfter ?? 1.5, 0.5), 8)
                    try await Task.sleep(nanoseconds: UInt64(wait * 1_000_000_000))
                case .network where started:
                    if retried { throw error }
                    retried = true
                case .quotaDaily:
                    usedUp[step.model] = Self.nextQuotaReset(after: Date())
                    throw error
                case .modelMissing:
                    if !race.aliasesAdded && hasSmallModel { race.waiting += GeminiTier.lastResort }
                    race.aliasesAdded = true
                    throw error
                case .keyInvalid, .location, .blocked, .network,           // the same for every model
                     .empty, .badRequest, .keyPermission, .verify, .payment, .unknown:       // this one refuses
                    throw error
                }
            }
        }
        throw lastError
    }

    /// Whether one of these models still has free requests today, as far as this app knows.
    func canAsk(_ route: [GeminiTier]) -> Bool { route.contains { !isUsedUp($0) } }

    private func isResting(_ tier: GeminiTier) -> Bool { resting[tier.model].map { $0 > Date() } ?? false }

    private func isUsedUp(_ tier: GeminiTier) -> Bool { usedUp[tier.model].map { $0 > Date() } ?? false }

    /// The free requests of the day come back at midnight in California.
    nonisolated static func nextQuotaReset(after date: Date) -> Date {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: "America/Los_Angeles") ?? calendar.timeZone
        return calendar.nextDate(after: date, matching: DateComponents(hour: 0, minute: 0, second: 0), matchingPolicy: .nextTime)
            ?? date.addingTimeInterval(86_400)
    }

    /// Checks a key with a tiny real request (models.get only proves the key exists, not that its
    /// project may generate). Costs one Fast request. A used-up daily quota still means "it works".
    func checkKey(_ apiKey: String) async throws -> KeyCheck {
        if apiKey.isEmpty || apiKey.unicodeScalars.contains(where: { $0.value < 0x21 || $0.value > 0x7E }) {
            throw GeminiError(kind: .keyInvalid, message: "invalid key")
        }
        guard let url = URL(string: "\(Self.base)/models/\(GeminiTier.lite.model):generateContent") else { return .ok }
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.timeoutInterval = 30
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue(apiKey, forHTTPHeaderField: "x-goog-api-key")
        let payload: [String: Any] = [
            "contents": [["role": "user", "parts": [["text": "Reply with the single word OK."]]]],
            "generationConfig": ["maxOutputTokens": 64],
        ]
        request.httpBody = Data(jsonString(payload).utf8)
        let data: Data
        let response: URLResponse
        do {
            (data, response) = try await session.data(for: request)
        } catch {
            throw GeminiError(kind: .network, message: error.localizedDescription)
        }
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        if status == 200 { return .ok }
        let error = Self.classify(status: status, body: String(data: data, encoding: .utf8) ?? "")
        if error.kind == .quotaDaily || error.kind == .rate { return .quota }
        throw error
    }
}
