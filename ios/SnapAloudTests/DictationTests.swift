import XCTest
@testable import SnapAloud

/// Dictation: read slowly, in short groups, with time to write each one; read again at the
/// normal pace to check.
@MainActor
final class DictationTests: XCTestCase {
    func testPiecesCarryTheirWritingPauseFromTheSpeechEngine() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let parts = bridge.pieces(of: #"$\iff \forall x\,[\neg(x \in A \wedge x \notin B) \vee x \in C]$ (loi conditionnelle)"#,
                                  lang: "fr", dictation: true)
        XCTAssertEqual(parts.first?.text, "si et seulement si pour tout X,")
        XCTAssertTrue(parts.count >= 4, "a long line is cut into short groups")
        XCTAssertTrue(parts.allSatisfy { $0.slow && $0.pause >= 1.5 && $0.pause <= 20 })
        XCTAssertTrue(parts.contains { $0.text.contains("fermez la parenthèse") }, "brackets are said where they close")
        let plain = bridge.pieces(of: "Bonjour.", lang: "fr")
        XCTAssertEqual(plain.first?.pause, 0)
        XCTAssertEqual(plain.first?.slow, false)
    }

    func testTheWritingPaceScalesThePause() {
        XCTAssertEqual(Speaker.writingDelay(pause: 8, factor: 1), 8)
        XCTAssertEqual(Speaker.writingDelay(pause: 8, factor: WritingPace.slow.factor), 12)
        XCTAssertEqual(Speaker.writingDelay(pause: 8, factor: WritingPace.fast.factor), 4.8, accuracy: 0.001)
        XCTAssertEqual(Speaker.writingDelay(pause: 0, factor: 1), 0.9, "never less than the time to start writing")
        XCTAssertEqual(Speaker.writingDelay(pause: 25, factor: 1.5), 30, "never more than 30 s")
    }

    func testTheSecondReadingIsAtTheNormalPace() {
        let piece = SpokenPiece(id: 7, markdown: "m", text: "X appartient à A", lang: "fr", slow: true, pause: 6)
        let again = piece.atNormalPace
        XCTAssertEqual(again.id, 7, "the same sentence is highlighted")
        XCTAssertEqual(again.text, piece.text)
        XCTAssertFalse(again.slow)
        XCTAssertEqual(again.pause, 0)
        let code = SpokenPiece(id: 8, markdown: "m", text: "liste point append Child", lang: "fr", slow: true, pause: 3,
                               segments: [VoiceSegment(text: "liste point", lang: "fr"), VoiceSegment(text: "append Child", lang: "en")])
        XCTAssertEqual(code.atNormalPace.segments, code.segments, "code keeps its voices the second time")
    }

    func testWritingPaceIsNormalAtFirst() throws {
        let suite = "SnapAloudTests.pace"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defaults.removePersistentDomain(forName: suite)
        XCTAssertEqual(Settings(defaults: defaults).writingPace, .normal)
        XCTAssertEqual(Settings(defaults: defaults).codeVoice, .mixed, "code words in an English voice at first")
        XCTAssertFalse(Settings(defaults: defaults).useIPhone, "photos from the Camera app are answered only once chosen")
        defaults.removePersistentDomain(forName: suite)
    }
}
