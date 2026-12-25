import XCTest
@testable import SnapAloud

/// The second look at an answer: who is asked, what happens when they agree, disagree or can't answer.
@MainActor
final class AnswerCheckTests: XCTestCase {
    private func reply(_ text: String) -> (status: Int, body: String) {
        let content: [String: Any] = ["parts": [["text": text]]]
        let candidate: [String: Any] = ["content": content, "finishReason": "STOP"]
        let answer: [String: Any] = ["candidates": [candidate]]
        let json = jsonString(answer)
        return (200, "data: \(json)\n\n")
    }

    private let usedUp = (status: 429, body: #"{"error":{"code":429,"status":"RESOURCE_EXHAUSTED","message":"Quota exceeded, limit: 20 per day"}}"#)

    private func check(_ replies: [(status: Int, body: String)], draft: String = "Réponse : $x = 3$", by model: String = "gemini-helium")
        async throws -> (text: String, outcome: CheckOutcome, stages: [AnswerCheck.Stage]) {
        let bridge = try XCTUnwrap(SpeechBridge())
        let client = GeminiClient(session: StubGemini.session(replies))
        let check = AnswerCheck(client: client, bridge: bridge, apiKey: "KEY",
                                request: SpeechBridge.Request(lang: "fr", uiLang: "fr", course: "proba"), images: ["A"])
        var stages: [AnswerCheck.Stage] = []
        let result = GeminiResult(text: draft, finishReason: "STOP", model: model, fellBack: false)
        let (text, outcome) = try await check.run(on: result) { stages.append($0) }
        return (text, outcome, stages)
    }

    func testAnotherModelAgrees() async throws {
        let done = try await check([reply("CHECK: OK")])
        XCTAssertEqual(done.text, "Réponse : $x = 3$")
        XCTAssertEqual(done.outcome, .confirmed(by: "gemini-4-hydrogen"))
        XCTAssertEqual(done.stages, [.checking])
        XCTAssertEqual(StubGemini.models, ["gemini-4-hydrogen"], "not the one that answered")
        XCTAssertNotNil(StubGemini.asked.first?["tools"], "it calculates too")
    }

    func testADisagreementIsDoneAgain() async throws {
        let done = try await check([reply("CHECK: DIFFERENT\nQuestion 1: 4, not 3"), reply("Réponse : $x = 4$")])
        XCTAssertEqual(done.text, "Réponse : $x = 4$")
        XCTAssertEqual(done.outcome, .corrected(by: "gemini-helium"))
        XCTAssertEqual(done.stages, [.checking, .correcting])
        let last = jsonString(StubGemini.asked.last)
        XCTAssertTrue(last.contains("Question 1: 4, not 3"))
        XCTAssertTrue(last.contains("THE FIRST ANSWER"))
    }

    func testTheFirstAnswerStaysWhenNothingBetterComes() async throws {
        let long = String(repeating: "Réponse : $x = 3$\n", count: 20)
        let short = try await check([reply("CHECK: DIFFERENT\nQuestion 1: 4"), reply("4")], draft: long)
        XCTAssertEqual(short.text, long)
        XCTAssertEqual(short.outcome, .doubtful, "a whole sheet can't become one figure")
        let unclear = try await check([reply("It looks good to me.")])
        XCTAssertEqual(unclear.outcome, .unchecked)
        let nobody = try await check([usedUp, usedUp])
        XCTAssertEqual(nobody.outcome, .unchecked)
        XCTAssertEqual(StubGemini.models, ["gemini-4-hydrogen", "gemini-3.8-flash"], "the small model never checks, nor the one that answered")
    }

    func testTheStrongModelsAnswerBeforeTheSmallOne() async throws {
        let client = GeminiClient(session: StubGemini.session([usedUp, usedUp, usedUp, reply("ok"), reply("ok")]))
        let first = try await client.ask(apiKey: "K", route: GeminiTier.smart, system: "S", prompt: "P", imagesBase64: ["A"]) { _, _ in }
        XCTAssertTrue(first.weak)
        XCTAssertEqual(StubGemini.models, ["gemini-helium", "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.5-flash-lite"])
        XCTAssertFalse(client.canAsk(GeminiTier.checkers(of: first.model)))
        // the next photo goes straight to the one that has requests left
        _ = try await client.ask(apiKey: "K", route: GeminiTier.smart, system: "S", prompt: "P", imagesBase64: ["A"]) { _, _ in }
        XCTAssertEqual(StubGemini.models.last, "gemini-3.5-flash-lite")
        XCTAssertEqual(StubGemini.models.count, 5)
    }

    func testAModelThatRefusesLeavesTheQuestionToTheNext() async throws {
        let forbidden = (status: 403, body: #"{"error":{"code":403,"status":"PERMISSION_DENIED","message":"Permission denied on the model."}}"#)
        let refused = (status: 400, body: #"{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"Unsupported"}}"#)
        for refusals in [[forbidden], [refused, refused, refused]] {     // sharp, usual, only the required fields
            let client = GeminiClient(session: StubGemini.session(refusals + [reply("ok")]))
            let result = try await client.ask(apiKey: "K", route: GeminiTier.smart, system: "S", prompt: "P", imagesBase64: ["A"]) { _, _ in }
            XCTAssertEqual(result.model, "gemini-4-hydrogen")
            XCTAssertTrue(result.fellBack)
        }
    }

    func testPhotosAreSentAsSharpAsGoogleAccepts() async throws {
        func sharpness() -> [String] {
            StubGemini.asked.map { body in
                let parts = ((body["contents"] as? [[String: Any]])?.first?["parts"] as? [[String: Any]])?.first
                return (parts?["mediaResolution"] as? [String: Any])?["level"] as? String ?? ""
            }
        }
        let refused = (status: 400, body: #"{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"Invalid value at media_resolution"}}"#)
        let client = GeminiClient(session: StubGemini.session([refused, reply("ok"), reply("ok")]))
        for _ in 0..<2 {
            _ = try await client.ask(apiKey: "K", route: GeminiTier.smart, system: "S", prompt: "P", imagesBase64: ["A"]) { _, _ in }
        }
        XCTAssertEqual(sharpness(), ["MEDIA_RESOLUTION_ULTRA_HIGH", "MEDIA_RESOLUTION_HIGH", "MEDIA_RESOLUTION_HIGH"], "refused once, not tried again")
    }

    func testTheDoubleCheckIsOnAndItsChoiceIsKept() throws {
        let defaults = try XCTUnwrap(UserDefaults(suiteName: "DoubleCheckTests"))
        defaults.removePersistentDomain(forName: "DoubleCheckTests")
        let settings = Settings(defaults: defaults)
        XCTAssertTrue(settings.doubleCheck)
        settings.doubleCheck = false
        XCTAssertFalse(Settings(defaults: defaults).doubleCheck)
        XCTAssertEqual(AppModel.prettyModel("gemini-helium"), "Gemini Helium")
        XCTAssertEqual(AppModel.prettyModel("gemini-4-hydrogen"), "Gemini 4 Hydrogen")
    }
}
