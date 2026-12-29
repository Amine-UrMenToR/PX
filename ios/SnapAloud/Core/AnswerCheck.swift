import Foundation

/// What became of an answer that was looked at a second time.
enum CheckOutcome: Equatable {
    /// Another model solved the sheet by itself and agrees.
    case confirmed(by: String)
    /// They disagreed; the points were done again and this is the corrected answer.
    case corrected(by: String)
    /// They disagreed and nobody could settle it: the first answer, to be read with care.
    case doubtful
    /// Nobody could check it (no free requests left, no connection…).
    case unchecked
}

/// The second look at an answer (src/js/prompt.js: buildCheck, readCheck, buildDecision). One model
/// answers, another solves the same photos and compares; when they disagree, a third request does the
/// disputed questions again and writes the final answer. Two models rarely make the same mistake.
@MainActor
struct AnswerCheck {
    enum Stage { case checking, correcting }

    let client: GeminiClient
    let bridge: SpeechBridge
    let apiKey: String
    /// The options the first answer was asked with.
    let request: SpeechBridge.Request
    let images: [String]
    /// (Shorter in the tests.)
    var patience: Patience?

    /// The answer to give, and how sure it is. Only a cancellation is thrown: whatever else goes
    /// wrong, the first answer is still there.
    func run(on draft: GeminiResult, stage: (Stage) -> Void) async throws -> (text: String, outcome: CheckOutcome) {
        let checkers = GeminiTier.checkers(of: draft.model)
        guard client.canAsk(checkers) else { return (draft.text, .unchecked) }
        stage(.checking)
        let check = bridge.buildCheck(draft: draft.text, request: request)
        guard let reply = try await ask(checkers, check.system, check.user, check.compute, .check) else { return (draft.text, .unchecked) }
        let verdict = bridge.readCheck(reply.text)
        if verdict.isRight { return (draft.text, .confirmed(by: reply.model)) }
        guard !verdict.remarks.isEmpty else { return (draft.text, .unchecked) }

        stage(.correcting)
        let decision = bridge.buildDecision(draft: draft.text, remarks: verdict.remarks, request: request)
        guard let final = try await ask(GeminiTier.judges, decision.system, decision.user, decision.compute, .correction),
              final.isWhole,
              // a sheet of answers can't become a few words: something went wrong
              final.text.count * 5 >= draft.text.count * 2 else { return (draft.text, .doubtful) }
        return (final.text, .corrected(by: final.model))
    }

    private func ask(_ route: [GeminiTier], _ system: String, _ user: String, _ compute: Bool,
                     _ usual: Patience) async throws -> GeminiResult? {
        do {
            return try await client.ask(apiKey: apiKey, route: route, system: system, prompt: user, imagesBase64: images,
                                        compute: compute, canRestart: true, patience: patience ?? usual) { _, _ in }
        } catch is CancellationError {
            throw CancellationError()
        } catch {
            try Task.checkCancellation()
            NSLog("Second look: %@", error.localizedDescription)
            return nil
        }
    }
}
