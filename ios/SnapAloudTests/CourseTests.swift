import XCTest
import UIKit
@testable import SnapAloud

/// Choosing a course: the list, what the AI is asked, the language, and the introduction.
@MainActor
final class CourseTests: XCTestCase {
    private func freshSettings(_ name: String) throws -> (Settings, UserDefaults) {
        let defaults = try XCTUnwrap(UserDefaults(suiteName: name))
        defaults.removePersistentDomain(forName: name)
        return (Settings(defaults: defaults), defaults)
    }

    func testSevenCoursesInEachSemesterEachWithAPictureThatExists() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        for lang in ["fr", "en"] {
            let courses = bridge.courses(uiLang: lang)
            XCTAssertEqual(courses.count, 14)
            XCTAssertEqual(courses.filter { $0.semester == "S3" }.count, 7)
            XCTAssertEqual(courses.filter { $0.semester == "S5" }.count, 7)
            XCTAssertEqual(Set(courses.map(\.name)).count, 14)
            for course in courses { XCTAssertNotNil(UIImage(systemName: course.icon), course.icon) }
        }
        XCTAssertEqual(bridge.courses(uiLang: "fr").first { $0.id == "proba" }?.name, "Probabilités et statistiques")
        for mode in AnswerMode.allCases { XCTAssertNotNil(UIImage(systemName: mode.icon), mode.icon) }
        for icon in ["square.grid.2x2", "camera.viewfinder", "key.fill", "photo.badge.checkmark", "headphones", "waveform", "sparkles",
                     "slider.horizontal.3", "arrow.up.right.square", "clock.arrow.circlepath"] {
            XCTAssertNotNil(UIImage(systemName: icon), icon)
        }
    }

    func testTheChosenCourseSendsItsRulesAndDecidesTheLanguage() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let any = bridge.buildPrompt(mode: "auto", lang: "auto", uiLang: "fr")
        XCTAssertFalse(any.system.contains("The photo comes from the course"))
        XCTAssertEqual(any.lang, "auto")
        XCTAssertTrue(any.compute)
        XCTAssertTrue(any.check)
        XCTAssertFalse(bridge.buildPrompt(mode: "read", lang: "fr", uiLang: "fr").check, "a transcription is not right or wrong")
        XCTAssertFalse(bridge.buildPrompt(mode: "auto", lang: "fr", uiLang: "fr", course: "web").compute)
        let proba = bridge.buildPrompt(mode: "auto", lang: "fr", uiLang: "fr", course: "proba")
        XCTAssertTrue(proba.system.contains("The photo comes from the course \"Probabilités et statistiques\""))
        XCTAssertFalse(proba.system.contains("Java: one public class per file"), "only the rules it needs")
        XCTAssertEqual(proba.lang, "fr")
        XCTAssertTrue(proba.compute, "its calculations are run, not guessed")
        XCTAssertEqual(bridge.buildPrompt(mode: "auto", lang: "fr", uiLang: "fr", course: "anglais").lang, "en")
        XCTAssertEqual(bridge.buildPrompt(mode: "read", lang: "fr", uiLang: "fr", course: "anglais").lang, "auto", "read: the language of the photo")
    }

    func testAnswersAreDirectUntilExplanationsAreChosen() throws {
        let (settings, _) = try freshSettings("KindTests")
        XCTAssertEqual(settings.mode, .auto)
        let bridge = try XCTUnwrap(SpeechBridge())
        let direct = bridge.buildPrompt(mode: settings.mode.rawValue, lang: "fr", uiLang: "fr", course: "proba")
        XCTAssertTrue(direct.system.contains("Never write what you are going to do or how to do it"))
        let explained = bridge.buildPrompt(mode: AnswerMode.explain.rawValue, lang: "fr", uiLang: "fr", course: "proba")
        XCTAssertTrue(explained.system.contains("Explain as a patient teacher"))
        XCTAssertFalse(explained.system.contains("Never write what you are going to do"))
    }

    func testTheCourseIsKept() throws {
        let (settings, defaults) = try freshSettings("CourseKeptTests")
        XCTAssertEqual(settings.course, "", "any subject at first")
        XCTAssertFalse(settings.welcomed)
        XCTAssertFalse(settings.optionsOpen)
        settings.course = "ro"
        settings.semester = "S5"
        settings.welcomed = true
        settings.optionsOpen = true
        let again = Settings(defaults: defaults)
        XCTAssertEqual(again.course, "ro")
        XCTAssertEqual(again.semester, "S5")
        XCTAssertTrue(again.welcomed)
        XCTAssertTrue(again.optionsOpen)
    }

    func testTheIntroductionShowsOnlyWhatIsLeftToDo() {
        XCTAssertEqual(WelcomeStep.needed(hasKey: false, photosReady: false), [.hello, .course, .key, .photos, .sound])
        XCTAssertEqual(WelcomeStep.needed(hasKey: true, photosReady: true), [.course], "someone who updates the app only chooses a course")
        XCTAssertEqual(WelcomeStep.needed(hasKey: true, photosReady: false), [.course, .photos])
    }

    func testEveryTextIsThereInBothLanguages() {
        XCTAssertEqual(Set(L10n.en.keys), Set(L10n.fr.keys))
    }
}

/// Answers Gemini's requests from a list, and remembers what was asked. Status 0: never a sign.
/// Status 1: `body` comes, then nothing more. Status 2: the connection is closed.
final class StubGemini: URLProtocol {
    static var replies: [(status: Int, body: String)] = []
    static var asked: [[String: Any]] = []
    static var models: [String] = []

    static func session(_ replies: [(status: Int, body: String)]) -> URLSession {
        self.replies = replies
        asked = []
        models = []
        let configuration = URLSessionConfiguration.ephemeral
        configuration.protocolClasses = [StubGemini.self]
        return URLSession(configuration: configuration)
    }

    override class func canInit(with request: URLRequest) -> Bool { true }
    override class func canonicalRequest(for request: URLRequest) -> URLRequest { request }
    override func stopLoading() { stopped = true }
    private var stopped = false

    override func startLoading() {
        var data = request.httpBody ?? Data()
        if let stream = request.httpBodyStream {
            stream.open()
            var buffer = [UInt8](repeating: 0, count: 65_536)
            while true {
                let read = stream.read(&buffer, maxLength: buffer.count)
                if read <= 0 { break }
                data.append(contentsOf: buffer[0..<read])
            }
            stream.close()
        }
        if let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any] { Self.asked.append(json) }
        // ".../models/gemini-helium:streamGenerateContent"
        Self.models.append(String(request.url?.lastPathComponent.split(separator: ":").first ?? ""))
        let reply = Self.replies.isEmpty ? (status: 500, body: "") : Self.replies.removeFirst()
        if reply.status == 0 { return }
        if reply.status == 2 { client?.urlProtocol(self, didFailWithError: URLError(.cancelled)); return }
        guard let url = request.url,
              let response = HTTPURLResponse(url: url, statusCode: [1, 3].contains(reply.status) ? 200 : reply.status, httpVersion: "HTTP/1.1",
                                             headerFields: ["Content-Type": "text/event-stream"]) else { return }
        client?.urlProtocol(self, didReceive: response, cacheStoragePolicy: .notAllowed)
        if reply.status == 3 {                   // one event every 0.6 second
            let events = reply.body.components(separatedBy: "\n\n").filter { !$0.isEmpty }
            for (k, event) in events.enumerated() {
                DispatchQueue.global().asyncAfter(deadline: .now() + 0.6 * Double(k)) { [self] in
                    guard !stopped else { return }
                    client?.urlProtocol(self, didLoad: Data((event + "\n\n").utf8))
                    if k == events.count - 1 { client?.urlProtocolDidFinishLoading(self) }
                }
            }
            return
        }
        client?.urlProtocol(self, didLoad: Data(reply.body.utf8))
        if reply.status != 1 { client?.urlProtocolDidFinishLoading(self) }
    }
}

/// The courses with calculations: Gemini may run them in Python, and the app never depends on it.
@MainActor
final class CodeToolTests: XCTestCase {
    private let answer = #"data: {"candidates":[{"content":{"parts":[{"text":"Réponse"}]},"finishReason":"STOP"}]}"# + "\n\n"
    private let refused = #"{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"Tool code_execution is not supported"}}"#

    private func ask(_ client: GeminiClient, compute: Bool, said: @escaping (String) -> Void = { _ in }) async throws -> GeminiResult {
        try await client.ask(apiKey: "KEY", route: GeminiTier.smart, system: "S", prompt: "P", imagesBase64: ["A"], compute: compute) { _, delta in said(delta) }
    }

    func testTheCodeToolIsOnlyAskedForWhenCalculationsMatter() {
        func body(compute: Bool, lean: Bool) -> [String: Any] {
            GeminiClient.requestBody(system: "S", prompt: "P", imagesBase64: ["A"], thinkingLevel: "high", lean: lean, compute: compute)
        }
        let tools = body(compute: true, lean: false)["tools"] as? [[String: Any]]
        XCTAssertNotNil(tools?.first?["code_execution"])
        XCTAssertTrue(JSONSerialization.isValidJSONObject(body(compute: true, lean: false)))
        XCTAssertNil(body(compute: false, lean: false)["tools"])
        XCTAssertNil(body(compute: true, lean: true)["tools"], "the stripped-down retry sends only the required fields")
    }

    func testCalculationsStayOutOfTheAnswer() throws {
        let line = #"data: {"candidates":[{"content":{"parts":[{"text":"$P = $"},{"executableCode":{"language":"PYTHON","code":"print(1)"}},{"codeExecutionResult":{"outcome":"OUTCOME_OK","output":"1"}},{"text":"Fin"}]}}]}"#
        let event = try XCTUnwrap(GeminiClient.readEvent(line))
        XCTAssertEqual(event.text, "$P = $\n\nFin")
        XCTAssertFalse(event.codeFirst)
        XCTAssertFalse(event.codeLast)
        let only = try XCTUnwrap(GeminiClient.readEvent(#"data: {"candidates":[{"content":{"parts":[{"executableCode":{"code":"1"}}]}}]}"#))
        XCTAssertEqual(only.text, "")
        XCTAssertTrue(only.codeFirst && only.codeLast)
    }

    func testAnAnswerAfterACalculationStartsCleanly() async throws {
        let code = #"data: {"candidates":[{"content":{"parts":[{"executableCode":{"code":"1"}}]}}]}"# + "\n\n"
        let client = GeminiClient(session: StubGemini.session([(200, code + answer + code + answer)]))
        var deltas: [String] = []
        let result = try await ask(client, compute: true) { deltas.append($0) }
        XCTAssertEqual(result.text, "Réponse\n\nRéponse")
        XCTAssertEqual(deltas, ["Réponse", "\n\nRéponse"], "no empty line before the first word")
        XCTAssertNotNil(StubGemini.asked.first?["tools"])
    }

    func testIfGoogleRefusesTheToolTheAnswerComesWithoutIt() async throws {
        let client = GeminiClient(session: StubGemini.session([(400, refused), (400, refused), (200, answer), (200, answer)]))
        let result = try await ask(client, compute: true)
        XCTAssertEqual(result.text, "Réponse")
        XCTAssertFalse(result.fellBack)
        XCTAssertEqual(StubGemini.asked.map { $0["tools"] != nil }, [true, true, false], "the sharpest photos are given up first")
        XCTAssertNotNil(StubGemini.asked.last?["generationConfig"], "still thinks as hard")
        // the next photo doesn't try the tool again
        _ = try await ask(client, compute: true)
        XCTAssertEqual(StubGemini.asked.map { $0["tools"] != nil }, [true, true, false, false])
    }

    func testACalculationThatEndsWithNoAnswerIsAskedAgainWithoutTheTool() async throws {
        let nothing = #"data: {"candidates":[{"content":{"parts":[]},"finishReason":"MALFORMED_FUNCTION_CALL"}]}"# + "\n\n"
        let client = GeminiClient(session: StubGemini.session([(200, nothing), (200, answer)]))
        let result = try await ask(client, compute: true)
        XCTAssertEqual(result.text, "Réponse")
        XCTAssertEqual(StubGemini.asked.map { $0["tools"] != nil }, [true, false])
    }

    /// What Google really sends when a model gives up in the middle: the error has no "data:" before it.
    func testAnAnswerCutInTheMiddleIsNeverTakenForAWholeOne() async throws {
        let half = #"data: {"candidates":[{"content":{"parts":[{"text":"La moitié"}]}}]}"# + "\n\n"
        let gaveUp = "{\n  \"error\": {\n    \"code\": 503,\n    \"message\": \"high demand\",\n    \"status\": \"UNAVAILABLE\"\n  }\n}\n"
        for end in [gaveUp, ""] {
            let client = GeminiClient(session: StubGemini.session([(200, half + end)]))
            do {
                _ = try await ask(client, compute: true)
                XCTFail("half an answer is not an answer")
            } catch {
                let e = try XCTUnwrap(error as? GeminiError)
                XCTAssertEqual(e.kind, .overloaded)
                XCTAssertEqual(e.partial, "La moitié")
            }
        }
        // nothing read aloud yet: it starts again, with the code tool still there
        let client = GeminiClient(session: StubGemini.session([(200, half + gaveUp), (200, answer)]))
        let result = try await client.ask(apiKey: "KEY", route: GeminiTier.smart, system: "S", prompt: "P", imagesBase64: ["A"],
                                          compute: true, canRestart: true) { _, _ in }
        XCTAssertEqual(result.text, "Réponse")
        XCTAssertEqual(StubGemini.asked.map { $0["tools"] != nil }, [true, true])
        // gave up while thinking, before the first word
        let silent = GeminiClient(session: StubGemini.session([(200, gaveUp), (200, answer)]))
        let second = try await ask(silent, compute: true)
        XCTAssertEqual(second.text, "Réponse")
        XCTAssertEqual(StubGemini.asked.map { $0["tools"] != nil }, [true, true])
    }

    /// Busy twice: the next model answers, and the next photo doesn't wait for the busy one again.
    func testABusyModelRestsForAFewMinutes() async throws {
        let busy = #"{"error":{"code":503,"status":"UNAVAILABLE","message":"high demand"}}"#
        let client = GeminiClient(session: StubGemini.session([(503, busy), (503, busy), (200, answer), (200, answer)]))
        let result = try await ask(client, compute: true)
        XCTAssertTrue(result.fellBack)
        _ = try await ask(client, compute: true)
        let (first, second) = (GeminiTier.smart[0].model, GeminiTier.smart[1].model)
        XCTAssertEqual(StubGemini.models, [first, first, second, second])
    }

    /// All the strong ones were busy and the small one answered: they are still asked before it next time.
    func testTheSmallModelNeverComesBeforeAStrongOne() async throws {
        let busy = (status: 503, body: #"{"error":{"code":503,"status":"UNAVAILABLE","message":"high demand"}}"#)
        let client = GeminiClient(session: StubGemini.session(Array(repeating: busy, count: 6) + [(200, answer), (200, answer)]))
        let result = try await ask(client, compute: true)
        XCTAssertTrue(result.weak)
        let next = try await ask(client, compute: true)
        XCTAssertFalse(next.weak)
        XCTAssertEqual(StubGemini.models.last, GeminiTier.smart[0].model)
        XCTAssertEqual(StubGemini.models.count, 8)
    }

    func testARefusalIsNotAskedAgain() async throws {
        let blocked = #"data: {"candidates":[{"finishReason":"SAFETY"}]}"# + "\n\n"
        let client = GeminiClient(session: StubGemini.session([(200, blocked), (200, answer)]))
        do {
            _ = try await ask(client, compute: true)
            XCTFail("a refusal is an error")
        } catch {
            XCTAssertEqual((error as? GeminiError)?.kind, .blocked)
        }
        XCTAssertEqual(StubGemini.asked.count, 1)
    }

    /// One model stops because its text was too close to a known one: the next model is asked.
    func testAnotherModelIsAskedWhenOneStopsByItself() async throws {
        let stopped = #"data: {"candidates":[{"finishReason":"RECITATION"}]}"# + "\n\n"
        let client = GeminiClient(session: StubGemini.session([(200, stopped), (200, answer)]))
        let result = try await ask(client, compute: false)
        XCTAssertFalse(result.text.isEmpty)
        XCTAssertEqual(StubGemini.models, GeminiTier.smart.prefix(2).map(\.model))
    }
}
