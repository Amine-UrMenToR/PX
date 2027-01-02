import XCTest
@testable import SnapAloud

/// Google is often overloaded: a model that says nothing must never leave the app waiting.
@MainActor
final class PatienceTests: XCTestCase {
    private let answer = (status: 200, body: #"data: {"candidates":[{"content":{"parts":[{"text":"Réponse"}]},"finishReason":"STOP"}]}"# + "\n\n")
    private let silent = (status: 0, body: "")
    private let thinking = (status: 1, body: #"data: {"candidates":[{"content":{"parts":[{"text":"Hmm","thought":true}]}}]}"# + "\n\n")
    private let half = (status: 1, body: #"data: {"candidates":[{"content":{"parts":[{"text":"La moi"}]}}]}"# + "\n\n")
    private let quick = Patience(quiet: 0.4, slow: 1.2, weakAfter: 1.5, limit: 4, pause: 1, tick: 0.02)

    private func ask(_ client: GeminiClient, _ patience: Patience? = nil, canRestart: Bool = true,
                     said: @escaping (String) -> Void = { _ in }) async throws -> (result: GeminiResult, others: [String]) {
        var others: [String] = []
        let result = try await client.ask(apiKey: "K", route: GeminiTier.smart, system: "S", prompt: "P", imagesBase64: ["A"],
                                          canRestart: canRestart, patience: patience ?? quick, onAsk: { others.append($0) }) { _, delta in said(delta) }
        return (result, others)
    }

    func testASilentModelDoesNotHoldTheOthersBack() async throws {
        let client = GeminiClient(session: StubGemini.session([silent, answer, answer]))
        let (result, others) = try await ask(client)
        XCTAssertEqual(result.text, "Réponse")
        XCTAssertEqual(result.model, "gemini-4-hydrogen")
        XCTAssertTrue(result.fellBack)
        XCTAssertEqual(others, ["gemini-4-hydrogen"])
        // the next photo starts with the one that answers
        _ = try await ask(client)
        XCTAssertEqual(StubGemini.models, ["gemini-helium", "gemini-4-hydrogen", "gemini-4-hydrogen"])
    }

    func testAModelThatThinksIsGivenMoreTime() async throws {
        let client = GeminiClient(session: StubGemini.session([thinking, answer]))
        let start = Date()
        var patient = quick
        patient.quiet = 1
        patient.slow = 0.5             // (its only thought is recent: `slow` decides, not `quiet`)
        let (result, _) = try await ask(client, patient)
        XCTAssertEqual(result.model, "gemini-4-hydrogen")
        XCTAssertGreaterThan(Date().timeIntervalSince(start), 0.4)
        XCTAssertEqual(StubGemini.models.count, 2)
    }

    func testTheSmallModelComesLast() async throws {
        let client = GeminiClient(session: StubGemini.session([silent, silent, silent, answer]))
        let (result, others) = try await ask(client)
        XCTAssertTrue(result.weak)
        XCTAssertEqual(others, ["gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.5-flash-lite"])
    }

    func testNobodyAnswersEndsWithAnError() async throws {
        let client = GeminiClient(session: StubGemini.session([silent, thinking, silent, silent]))
        let start = Date()
        do {
            _ = try await ask(client)
            XCTFail("nobody answered")
        } catch {
            XCTAssertEqual((error as? GeminiError)?.kind, .overloaded)
        }
        XCTAssertLessThan(Date().timeIntervalSince(start), 12)
        XCTAssertEqual(StubGemini.models.count, 4)
    }

    func testAModelThatThinksAgainInTheMiddleIsNotSilent() async throws {
        let client = GeminiClient(session: StubGemini.session([(status: 3, body: half.body + thinking.body + thinking.body + answer.body)]))
        let (result, others) = try await ask(client, canRestart: false)          // (1.8 s between two words, `pause` is 1)
        XCTAssertEqual(result.text, "La moiRéponse")
        XCTAssertEqual(others, [])
    }

    func testAnAnswerThatStopsGrowing() async throws {
        // nothing read aloud yet: another model writes the whole of it
        let restart = GeminiClient(session: StubGemini.session([half, answer]))
        let (result, _) = try await ask(restart)
        XCTAssertEqual(result.text, "Réponse")
        // already being read: an error that says it was cut, not a second beginning
        let client = GeminiClient(session: StubGemini.session([half, answer]))
        var said = ""
        do {
            _ = try await ask(client, canRestart: false) { said += $0 }
            XCTFail("half an answer is not an answer")
        } catch {
            XCTAssertEqual((error as? GeminiError)?.partial, "La moi")
        }
        XCTAssertEqual(said, "La moi")
        XCTAssertEqual(StubGemini.models.count, 1)
    }

    func testAConnectionClosedByTheSystemIsAnError() async throws {
        let client = GeminiClient(session: StubGemini.session([(status: 2, body: "")]))
        do {
            _ = try await ask(client)
            XCTFail("closed")
        } catch {
            XCTAssertEqual((error as? GeminiError)?.kind, .network, "not a cancellation: the screen would stay as it is")
        }
    }

    func testStoppingStopsEverything() async throws {
        let client = GeminiClient(session: StubGemini.session([silent, silent, silent, silent]))
        let job = Task { try await self.ask(client) }
        try await Task.sleep(nanoseconds: 600_000_000)
        job.cancel()
        do {
            _ = try await job.value
            XCTFail("stopped")
        } catch {
            XCTAssertTrue(error is CancellationError)
        }
    }

    func testASilentCheckLeavesTheFirstAnswer() async throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let client = GeminiClient(session: StubGemini.session([silent, silent]))
        let check = AnswerCheck(client: client, bridge: bridge, apiKey: "K",
                                request: SpeechBridge.Request(lang: "fr", uiLang: "fr", course: "proba"), images: ["A"], patience: quick)
        let draft = GeminiResult(text: "Réponse : $x = 3$", finishReason: "STOP", model: "gemini-helium", fellBack: false)
        let (text, outcome) = try await check.run(on: draft) { _ in }
        XCTAssertEqual(text, draft.text)
        XCTAssertEqual(outcome, .unchecked)
    }
}
