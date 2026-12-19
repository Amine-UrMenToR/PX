import Foundation

/// Google Gemini API (v1beta, streamGenerateContent?alt=sse), the same requests as the web app.
/// Free tier, Nov 2026: 3.5 Flash-Lite ≈ 500 requests/day, 3.8 Flash ≈ 20/day.
/// 3.8 Flash rejects thinkingLevel "minimal"; temperature/top_p/top_k are deprecated on Gemini 3.
struct GeminiTier: Equatable {
    let model: String
    let thinkingLevel: String?

    // More thinking takes longer, but gets a whole sheet of exercises right.
    static let fast = GeminiTier(model: "gemini-3.5-flash-lite", thinkingLevel: "medium")
    static let smart = GeminiTier(model: "gemini-3.8-flash", thinkingLevel: "high")
    /// Only used if a model above stops existing: these aliases follow Google's newest release.
    static let lastResort = [
        GeminiTier(model: "gemini-flash-lite-latest", thinkingLevel: nil),
        GeminiTier(model: "gemini-flash-latest", thinkingLevel: nil),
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
}

/// JSON text of a value, or "" — never raises (JSONSerialization throws an Objective-C exception,
/// not a Swift error, when given something that isn't valid JSON).
func jsonString(_ value: Any?) -> String {
    guard let value = value, JSONSerialization.isValidJSONObject(value),
          let data = try? JSONSerialization.data(withJSONObject: value) else { return "" }
    return String(data: data, encoding: .utf8) ?? ""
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
    /// Google refused a request with the code tool: the next ones go without it.
    private var codeRejected = false

    init(session: URLSession = .shared) {
        self.session = session
    }

    // MARK: request and response shapes

    /// The photos first (oldest first), then the task. No maxOutputTokens: thinking tokens count
    /// inside that limit, so a cap could leave a hard problem with no answer at all. The default is
    /// the model's own limit.
    static func requestBody(system: String, prompt: String, imagesBase64: [String], mimeType: String = "image/jpeg",
                            thinkingLevel: String?, lean: Bool, compute: Bool = false) -> [String: Any] {
        var parts: [[String: Any]] = imagesBase64.map { image in
            var part: [String: Any] = ["inlineData": ["mimeType": mimeType, "data": image]]
            if !lean { part["mediaResolution"] = ["level": "MEDIA_RESOLUTION_HIGH"] }
            return part
        }
        parts.append(["text": prompt])
        var body: [String: Any] = [
            "systemInstruction": ["parts": [["text": system]]],
            "contents": [["role": "user", "parts": parts]],
        ]
        if !lean, let level = thinkingLevel { body["generationConfig"] = ["thinkingConfig": ["thinkingLevel": level]] }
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

    /// Why an answer can stop without a word: these are refusals. The others (a calculation that went
    /// wrong, for example) are worth asking again.
    private static let refusals: Set<String> = ["SAFETY", "RECITATION", "LANGUAGE", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII"]

    func streamOnce(apiKey: String, tier: GeminiTier, lean: Bool, compute: Bool = false, system: String, prompt: String,
                    imagesBase64: [String], onText: @escaping (String, String) -> Void) async throws -> GeminiResult {
        if apiKey.unicodeScalars.contains(where: { $0.value < 0x21 || $0.value > 0x7E }) {
            throw GeminiError(kind: .keyInvalid, message: "invalid characters in key")
        }
        guard let url = URL(string: "\(Self.base)/models/\(tier.model):streamGenerateContent?alt=sse") else {
            throw GeminiError(kind: .unknown, message: "bad URL")
        }
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.timeoutInterval = 300                                // silent while it thinks about a long sheet
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue(apiKey, forHTTPHeaderField: "x-goog-api-key")
        request.httpBody = try JSONSerialization.data(withJSONObject: Self.requestBody(
            system: system, prompt: prompt, imagesBase64: imagesBase64, thinkingLevel: tier.thinkingLevel, lean: lean,
            compute: compute))

        let bytes: URLSession.AsyncBytes
        let response: URLResponse
        do {
            (bytes, response) = try await session.bytes(for: request)
        } catch is CancellationError {
            throw CancellationError()
        } catch let error as URLError where error.code == .cancelled {
            throw CancellationError()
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
        do {
            for try await line in bytes.lines {
                try Task.checkCancellation()
                guard let event = Self.readEvent(line) else { continue }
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
        } catch {
            throw GeminiError(kind: .network, message: error.localizedDescription, partial: text)
        }

        if text.isEmpty {
            if let b = block { throw GeminiError(kind: .blocked, message: b) }
            if finish == "MAX_TOKENS" { throw GeminiError(kind: .empty, message: "MAX_TOKENS") }   // all spent thinking
            if let f = finish, f != "STOP" { throw GeminiError(kind: compute && !Self.refusals.contains(f) ? .empty : .blocked, message: f) }
            throw GeminiError(kind: .empty, message: "empty")
        }
        return GeminiResult(text: text, finishReason: finish, model: tier.model, fellBack: false)
    }

    // MARK: with fallbacks

    /// Smart → Fast when Smart's quota is used up or it is overloaded; one quick retry on overload;
    /// without the code tool if Google rejects it or it ends with no answer; a stripped-down request
    /// if Google rejects an optional field; "-latest" aliases if a model is gone. Never retries once
    /// text has started arriving (it would repeat words already spoken).
    func ask(apiKey: String, tier: ModelTier, system: String, prompt: String, imagesBase64: [String], compute: Bool = false,
             onText: @escaping (String, String) -> Void) async throws -> GeminiResult {
        let first: GeminiTier = tier == .smart ? .smart : .fast
        let other: GeminiTier = tier == .smart ? .fast : .smart
        var withCode = compute && !codeRejected
        var plan: [(GeminiTier, Bool)] = [(first, false)]
        var tried = Set<String>()
        var retried = Set<String>()
        var started = false
        var fellBack = false
        if apiKey != usedUpKey { usedUp = [:]; usedUpKey = apiKey }
        if isUsedUp(first) && !isUsedUp(other) {
            plan = [(other, false)]
            fellBack = true
        }
        var lastError: Error = GeminiError(kind: .unknown, message: "no model answered")
        var i = 0
        while i < plan.count && i < 10 {
            let (step, lean) = plan[i]
            i += 1
            let code = withCode && !lean
            let key = "\(step.model)|\(lean)|\(code)"
            if tried.contains(key) { continue }
            tried.insert(key)
            do {
                let result = try await streamOnce(apiKey: apiKey, tier: step, lean: lean, compute: code, system: system,
                                                  prompt: prompt, imagesBase64: imagesBase64) { full, delta in
                    started = true
                    onText(full, delta)
                }
                return GeminiResult(text: result.text, finishReason: result.finishReason, model: result.model,
                                    fellBack: fellBack || step.model != first.model)
            } catch let error as GeminiError {
                lastError = error
                if started { throw error }
                let retryable = error.kind == .overloaded || error.kind == .server
                    || (error.kind == .rate && step.model == first.model)
                switch error.kind {
                case .badRequest where code, .empty where code:
                    // the same question without the code tool (not asked for again if Google refused it)
                    withCode = false
                    if error.kind == .badRequest { codeRejected = true }
                    plan.insert((step, lean), at: i)
                case .badRequest where !lean:
                    plan.insert((step, true), at: i)
                case _ where retryable:
                    // A short wait often clears these; only then try the other model (whose free
                    // quota is separate, and for Smart much smaller).
                    if !retried.contains(step.model) {
                        retried.insert(step.model)
                        let wait = min(max(error.retryAfter ?? 1.5, 0.5), 8)
                        try await Task.sleep(nanoseconds: UInt64(wait * 1_000_000_000))
                        tried.remove(key)
                        plan.insert((step, lean), at: i)
                    } else if step.model == first.model {
                        plan.append((other, lean))
                        fellBack = true
                    }
                case .quotaDaily, .rate:
                    if error.kind == .quotaDaily { usedUp[step.model] = Self.nextQuotaReset(after: Date()) }
                    if step.model != first.model { throw error }
                    plan.append((other, lean))
                    fellBack = true
                case .modelMissing:
                    if step.model == first.model { plan.append((other, lean)) }
                    for alias in GeminiTier.lastResort { plan.append((alias, true)) }
                    fellBack = true
                default:
                    throw error
                }
            }
        }
        throw lastError
    }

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
        guard let url = URL(string: "\(Self.base)/models/\(GeminiTier.fast.model):generateContent") else { return .ok }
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
