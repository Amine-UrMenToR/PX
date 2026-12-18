import XCTest
@testable import SnapAloud

/// Going back and ahead in the reading, the buttons that do it, and the volume buttons.
@MainActor
final class ReadingControlsTests: XCTestCase {
    private typealias P = Speaker.Position
    private let lines = ["one two three", "four five"]

    func testGoingBackLandsOnTheStartOfAnEarlierWord() {
        XCTAssertEqual(Speaker.step(lines, from: P(line: 0, offset: 8), words: -1), P(line: 0, offset: 4))   // three → two
        XCTAssertEqual(Speaker.step(lines, from: P(line: 0, offset: 6), words: -1), P(line: 0, offset: 0),
                       "from the middle of “two”: the word before it")
    }

    func testGoingBackCrossesIntoEarlierLines() {
        XCTAssertEqual(Speaker.step(lines, from: P(line: 1, offset: 5), words: -3), P(line: 0, offset: 4))   // five → two
    }

    func testGoingBackStopsAtTheFirstWord() {
        XCTAssertEqual(Speaker.step(lines, from: P(line: 1, offset: 0), words: -20), P(line: 0, offset: 0))
    }

    func testFromTheEndItReadsTheLastWordsAgain() {
        let end = P(line: 1, offset: lines[1].utf16.count)
        XCTAssertEqual(Speaker.step(lines, from: end, words: -1), P(line: 1, offset: 0))                     // four
    }

    func testSkippingAheadAndPastTheEnd() {
        XCTAssertEqual(Speaker.step(lines, from: P(line: 0, offset: 4), words: 2), P(line: 1, offset: 0))     // two → four
        XCTAssertNil(Speaker.step(lines, from: P(line: 1, offset: 0), words: 2), "past the last word: the reading is over")
    }

    func testSpacesNewLinesAndEmptyLinesAreNotWords() {
        let spaced = ["a  b\nc", "", "  d"]
        XCTAssertEqual(Speaker.step(spaced, from: P(line: 0, offset: 5), words: -1), P(line: 0, offset: 3))  // c → b
        XCTAssertEqual(Speaker.step(spaced, from: P(line: 2, offset: 2), words: -1), P(line: 0, offset: 5))  // d → c
        XCTAssertNil(Speaker.step(["", "  "], from: P(line: 0, offset: 0), words: -1))
    }

    func testOffsetsCountAccentsAndEmojiAsTheSpeechEngineDoes() {
        let french = ["déjà vu 👍 fin"]
        // UTF-16: "déjà " is 5 units, "vu " 3, "👍" 2 + space
        XCTAssertEqual(Speaker.step(french, from: P(line: 0, offset: 11), words: -1), P(line: 0, offset: 8))
    }

    func testWhenOnePressGoesBackEachPressComesAtOnce() async {
        let remote = RemoteControl(window: 0.5)
        remote.countsPresses = false
        var received: [Int] = []
        remote.onPresses = { count, _ in received.append(count) }
        remote.press(1)
        remote.press(1)
        remote.press(2)
        XCTAssertEqual(received, [1, 1, 2], "not added up into 3: each press goes back a little further")
    }

    func testAVolumeStepIsAPressAndABigJumpIsNot() {
        XCTAssertEqual(VolumeButtons.direction(from: 0.5, to: 0.5625), .up)
        XCTAssertEqual(VolumeButtons.direction(from: 0.5, to: 0.4375), .down)
        XCTAssertNil(VolumeButtons.direction(from: 0.5, to: 0.8), "a new device's own volume")
        XCTAssertNil(VolumeButtons.direction(from: 0.5, to: 0.505))
    }

    func testTheVolumeIsPutBackAwayFromTheEnds() {
        XCTAssertEqual(VolumeButtons.levelToPutBack(0.5), 0.5)
        XCTAssertEqual(VolumeButtons.levelToPutBack(1), 1 - VolumeButtons.step)
        XCTAssertEqual(VolumeButtons.levelToPutBack(0), VolumeButtons.step)
    }

    func testButtonsDoWhatTheyDidUntilChangedAndChoicesAreKept() {
        let defaults = UserDefaults(suiteName: "ReadingControlsTests")!
        defaults.removePersistentDomain(forName: "ReadingControlsTests")
        let settings = Settings(defaults: defaults)
        XCTAssertEqual([settings.press1, settings.press2, settings.press3, settings.volumeDown, settings.volumeUp],
                       [.usual, .usual, .usual, .usual, .usual])
        XCTAssertFalse(settings.pressesActAtOnce)
        XCTAssertFalse(settings.volumeButtonsUsed)
        XCTAssertEqual(settings.wordStep, 10)
        XCTAssertTrue(settings.resumeOnReconnect)

        settings.press1 = .back
        settings.volumeDown = .back
        settings.wordStep = 20
        settings.resumeOnReconnect = false
        XCTAssertTrue(settings.pressesActAtOnce)
        XCTAssertTrue(settings.volumeButtonsUsed)
        XCTAssertEqual(settings.pressAction(1), .back)
        XCTAssertEqual(settings.pressAction(2), .usual)
        let again = Settings(defaults: defaults)
        XCTAssertEqual(again.press1, .back)
        XCTAssertEqual(again.volumeDown, .back)
        XCTAssertEqual(again.wordStep, 20)
        XCTAssertFalse(again.resumeOnReconnect)
    }

    func testTheAnswerIsShownWrittenUntilChangedAndSmartAnswersFirst() {
        let defaults = UserDefaults(suiteName: "AnswerViewTests")!
        defaults.removePersistentDomain(forName: "AnswerViewTests")
        let settings = Settings(defaults: defaults)
        XCTAssertEqual(settings.answerView, .written)
        settings.answerView = .spoken
        XCTAssertEqual(Settings(defaults: defaults).answerView, .spoken)
        XCTAssertEqual(settings.tier, .smart, "the best answers unless Fast is chosen")
        settings.tier = .fast
        XCTAssertEqual(Settings(defaults: defaults).tier, .fast, "a choice made is kept")
    }

    func testSimpleSymbolsAreOffUntilChosenKeptAndDescribeEachSign() throws {
        let defaults = UserDefaults(suiteName: "SimpleSymbolsTests")!
        defaults.removePersistentDomain(forName: "SimpleSymbolsTests")
        let settings = Settings(defaults: defaults)
        XCTAssertFalse(settings.simpleSymbols)
        settings.simpleSymbols = true
        XCTAssertTrue(Settings(defaults: defaults).simpleSymbols)

        let bridge = try XCTUnwrap(SpeechBridge())
        XCTAssertEqual(bridge.pieces(of: "$A \\cup B$", lang: "fr", simpleSymbols: true).first?.text, "A union (signe U) B.")
        XCTAssertEqual(bridge.pieces(of: "$A \\cup B$", lang: "fr").first?.text, "A union B.")
        let stream = try XCTUnwrap(bridge.makeStream(fixedLang: "fr", fallbackLang: "fr", simpleSymbols: true))
        let parts = stream.push("On a $\\forall x$.\n\n") + stream.finish()
        XCTAssertEqual(parts.map { $0.text }.joined(separator: " "), "On a pour tout (signe A à l'envers) X.")
    }

    func testFrenchAnswersAskForEnglishTermsInItalicsAndTheCourseRules() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let prompt = bridge.buildPrompt(mode: "solve", lang: "fr", uiLang: "fr")
        XCTAssertTrue(prompt.system.contains("in italics"))
        XCTAssertTrue(prompt.system.contains("Java: one public class per file"))
        XCTAssertTrue(prompt.system.contains("vi is not bash"))
        XCTAssertTrue(prompt.system.contains("A truth table: one row per line"))
        // the English term in italics is said by the English voice, the rest by the French one
        let parts = bridge.pieces(of: "Le *thread* attend.", lang: "fr", codeVoice: "mixed")
        XCTAssertEqual(parts.first?.segments.map(\.lang), ["fr", "en", "fr"])
    }
}
