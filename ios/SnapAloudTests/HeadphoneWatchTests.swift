import XCTest
@testable import SnapAloud

/// Headphones that go away while an answer is read, and come back: never heard from the iPhone by itself,
/// and the reading goes on without a press.
final class HeadphoneWatchTests: XCTestCase {
    private let start = Date(timeIntervalSince1970: 1_000_000)
    private func after(_ seconds: TimeInterval) -> Date { start.addingTimeInterval(seconds) }

    func testNothingIsHeardFromTheIPhoneAfterADisconnectionEvenWhenItsSpeakerIsAllowed() {
        var watch = HeadphoneWatch()
        XCTAssertTrue(watch.mayPlay(isPrivate: false, speakerAllowed: true), "no headphones since the start: the speaker, if allowed")
        XCTAssertFalse(watch.mayPlay(isPrivate: false, speakerAllowed: false))
        watch.wentAway(at: start)
        XCTAssertFalse(watch.mayPlay(isPrivate: false, speakerAllowed: true))
        XCTAssertFalse(watch.mayPlay(isPrivate: false, speakerAllowed: false))
        watch.cameBack()
        XCTAssertTrue(watch.mayPlay(isPrivate: true, speakerAllowed: false))
    }

    func testPressingPlayUsesTheSpeakerAgainIfItIsAllowed() {
        var watch = HeadphoneWatch()
        watch.wentAway(at: start)
        watch.askedToPlay()
        XCTAssertTrue(watch.mayPlay(isPrivate: false, speakerAllowed: true))
        XCTAssertFalse(watch.mayPlay(isPrivate: false, speakerAllowed: false))
    }

    func testAPauseSentJustBeforeTheDisconnectionIsTheDisconnection() {
        var watch = HeadphoneWatch()
        XCTAssertFalse(watch.pauseWasTheLoss(at: start))
        watch.paused(sentAlone: true, at: start)
        XCTAssertTrue(watch.pauseWasTheLoss(at: after(2.5)))
        XCTAssertFalse(watch.pauseWasTheLoss(at: after(10)), "paused by the person: it stays paused")
        watch.paused(sentAlone: false, at: start)
        XCTAssertTrue(watch.pauseWasTheLoss(at: after(1)))
        XCTAssertFalse(watch.pauseWasTheLoss(at: after(2.5)))
        watch.cameBack()
        XCTAssertFalse(watch.pauseWasTheLoss(at: after(1)))
    }

    func testTheLastTouchOfEarbudsThatWentAwayStartsNothing() {
        var watch = HeadphoneWatch()
        XCTAssertFalse(watch.pressIsTheLoss(at: start))
        watch.wentAway(at: start)
        XCTAssertTrue(watch.pressIsTheLoss(at: after(1)))
        XCTAssertFalse(watch.pressIsTheLoss(at: after(5)), "later, it is somebody asking")
        watch.cameBack()
        XCTAssertFalse(watch.pressIsTheLoss(at: after(1)))
    }

    func testAPressToGoOnDoesNotPauseTheReadingThatJustWentOnByItself() {
        var watch = HeadphoneWatch()
        XCTAssertFalse(watch.pressWasToGoOn(at: start))
        watch.wentOn(at: start)
        XCTAssertTrue(watch.pressWasToGoOn(at: after(0.8)))
        XCTAssertFalse(watch.pressWasToGoOn(at: after(3)), "later, it is a pause")
    }

    func testADictatedGroupStartsAgainFromItsFirstSegment() {
        // piece 7 is code said by two voices: three lines
        let pieces = [5, 7, 7, 7, 8]
        XCTAssertEqual(Speaker.firstLine(of: pieces, at: 3), 1)
        XCTAssertEqual(Speaker.firstLine(of: pieces, at: 1), 1)
        XCTAssertEqual(Speaker.firstLine(of: pieces, at: 4), 4)
        XCTAssertEqual(Speaker.firstLine(of: pieces, at: 0), 0)
    }
}

/// The words that nobody writes: what a sign looks like, the help of a dictation.
@MainActor
final class AsideTests: XCTestCase {
    private let sign = "(signe C avec un trait dessous)"

    func testTheSpeechEngineSaysWhichWordsAreNotToBeWritten() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let plain = bridge.pieces(of: #"$A \subseteq B$ et $C \subseteq D$."#, lang: "fr", simpleSymbols: true)
        XCTAssertEqual(plain.first?.asides, [sign])
        XCTAssertEqual(bridge.pieces(of: #"$A \subseteq B$."#, lang: "fr").first?.asides, [], "nothing is described without simple symbols")
        let table = bridge.pieces(of: "| x | y |\n|---|---|\n| 1 | 2 |", lang: "fr", dictation: true)
        XCTAssertEqual(table.last?.text, "Fin du tableau.")
        XCTAssertEqual(table.last?.asides, ["Fin du tableau."])
        XCTAssertEqual(table.last?.pause ?? 9, 0.5, accuracy: 0.001)
    }

    func testADescriptionIsSaidWholeAndOnItsOwn() {
        let text = "A est inclus dans " + sign + ", B plus 1."
        let chunks = { (offset: Int, words: Bool) in Speaker.chunks(of: text, from: offset, wordByWord: words, french: true, asides: [self.sign]) }
        XCTAssertEqual(chunks(0, false), [.init(offset: 0, text: "A est inclus dans "), .init(offset: 18, text: sign + ",", aside: sign), .init(offset: 51, text: "B plus 1.")])
        XCTAssertEqual(chunks(0, true).map(\.text), ["A", "est inclus", "dans", sign + ",", "B", "plus", "1."])
        XCTAssertEqual(chunks(0, true).map(\.offset), [0, 2, 13, 18, 51, 53, 58])
        XCTAssertEqual(chunks(25, false).map(\.text), ["C avec un trait dessous),", "B plus 1."], "from the middle of it: the rest of it")
        XCTAssertEqual(chunks(53, false).map(\.text), ["plus 1."])
        XCTAssertEqual(Speaker.chunks(of: "Fin du tableau.", from: 0, wordByWord: true, french: true, asides: ["Fin du tableau."]).map(\.text), ["Fin du tableau."])
        XCTAssertEqual(Speaker.chunks(of: "A, B.", from: 0, wordByWord: false, french: true, asides: []), [.init(offset: 0, text: "A, B.")])
    }

    func testTheSpeedOfTheseWordsIsASetting() throws {
        let name = "AsideTests"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: name))
        defaults.removePersistentDomain(forName: name)
        defer { defaults.removePersistentDomain(forName: name) }
        let settings = Settings(defaults: defaults)
        XCTAssertEqual(settings.asidePace, .faster)
        XCTAssertEqual(settings.resumeMinutes, 60)
        settings.asidePace = .once
        XCTAssertEqual(Settings(defaults: defaults).asidePace, .once)
        XCTAssertNil(AsidePace.same.factor)
        XCTAssertGreaterThan(try XCTUnwrap(AsidePace.fast.factor), try XCTUnwrap(AsidePace.faster.factor))
        XCTAssertEqual(Speaker.writingDelay(pause: 0.5, factor: 1, atLeast: 0.3), 0.5, accuracy: 0.001)
        XCTAssertEqual(Speaker.writingDelay(pause: 0.5, factor: 0.6, atLeast: 0.3), 0.3, accuracy: 0.001)
    }
}
