import XCTest
import AVFoundation
@testable import SnapAloud

/// Natural voices first, robotic ones never chosen; a pause that leaves no sound playing; English
/// terms that don't cut a French sentence; a hold on the earbuds that can be ignored.
@MainActor
final class VoiceAndPauseTests: XCTestCase {
    func testVoicesAreRankedByHowNaturalTheySound() {
        XCTAssertEqual(VoiceTier.of(identifier: "com.apple.eloquence.fr-FR.Eddy", quality: .default), .robotic)
        XCTAssertEqual(VoiceTier.of(identifier: "com.apple.eloquence.en-US.Shelley", quality: .default), .robotic)
        XCTAssertEqual(VoiceTier.of(identifier: "com.apple.speech.synthesis.voice.Fred", quality: .default), .robotic)
        XCTAssertEqual(VoiceTier.of(identifier: "com.apple.voice.compact.fr-FR.Thomas", quality: .default), .standard)
        XCTAssertEqual(VoiceTier.of(identifier: "com.apple.ttsbundle.Thomas-compact", quality: .default), .standard)
        XCTAssertEqual(VoiceTier.of(identifier: "com.apple.voice.enhanced.fr-FR.Thomas", quality: .enhanced), .enhanced)
        XCTAssertEqual(VoiceTier.of(identifier: "com.apple.voice.premium.en-US.Zoe", quality: .premium), .premium)
        XCTAssertLessThan(VoiceTier.robotic, VoiceTier.standard)
        XCTAssertLessThan(VoiceTier.standard, VoiceTier.enhanced)
        XCTAssertLessThan(VoiceTier.enhanced, VoiceTier.premium)
    }

    func testARoboticVoiceIsNeverTheBestAvailableNorKeptAsAChoice() {
        for lang in ["fr", "en"] {
            let all = AVSpeechSynthesisVoice.speechVoices().filter { $0.language.hasPrefix(lang) }
            // (listed in the test log: which voices this iPhone or simulator has)
            print("Voices for \(lang):", all.map { "\($0.identifier) [\(VoiceTier.of($0))]" }.joined(separator: ", "))
            XCTAssertFalse(Speaker.voices(for: lang).contains { VoiceTier.of($0) == .robotic }, lang)
            if all.contains(where: { VoiceTier.of($0) != .robotic && !$0.voiceTraits.contains(.isNoveltyVoice) }),
               let best = Speaker.bestVoice(for: lang, preferred: nil) {
                XCTAssertNotEqual(VoiceTier.of(best), .robotic, "\(lang): \(best.identifier)")
            }
        }
        XCTAssertNil(Speaker.chosenVoice("com.apple.eloquence.fr-FR.Eddy"))
        XCTAssertNil(Speaker.chosenVoice("com.apple.voice.premium.fr-FR.NoSuchVoice"))
        XCTAssertNil(Speaker.chosenVoice(""))
    }

    func testTheNoteSaysWhereToDownloadANaturalVoice() {
        let saved = L10n.language
        defer { L10n.language = saved }
        L10n.language = "fr"
        let fr = VoiceHelp.notice(for: ["fr", "en"])
        XCTAssertTrue(fr.contains("le français et l'anglais"), fr)
        XCTAssertTrue(fr.contains("Premium") && fr.contains("améliorée") && fr.contains("sans Internet"), fr)
        XCTAssertTrue(fr.contains("Accessibilité ›"), fr)
        L10n.language = "en"
        let en = VoiceHelp.notice(for: ["en"])
        XCTAssertTrue(en.contains("installed for English") && en.contains("open English"), en)
        XCTAssertFalse(en.contains("{"), en)
    }

    func testAPauseKeepsTheReadingWithNothingPlayingAndGoesOnFromThere() {
        let speaker = Speaker()
        let ended = expectation(description: "the reading ended")
        ended.isInverted = true
        speaker.onFinished = { ended.fulfill() }
        speaker.speak(SpokenPiece(id: 1, markdown: "", text: "Un deux trois quatre cinq six sept huit neuf dix.", lang: "fr"))
        XCTAssertTrue(speaker.isSpeaking)
        speaker.togglePause()
        XCTAssertTrue(speaker.isPaused)
        XCTAssertTrue(speaker.isSpeaking, "paused, not over")
        // a sentence that arrives during the pause waits for it to end
        speaker.speak(SpokenPiece(id: 2, markdown: "", text: "Onze douze.", lang: "fr"))
        XCTAssertTrue(speaker.isPaused)
        // the utterances the pause cancelled don't end the reading
        wait(for: [ended], timeout: 1.5)
        XCTAssertTrue(speaker.isSpeaking && speaker.isPaused)
        speaker.togglePause()
        XCTAssertFalse(speaker.isPaused)
        XCTAssertTrue(speaker.isSpeaking)
        speaker.stop()
        XCTAssertFalse(speaker.isSpeaking || speaker.isPaused)
    }

    func testASpeedChangedInTheMiddleIsUsedForTheRestAndDoesNotWakeAPausedReading() {
        let speaker = Speaker()
        let ended = expectation(description: "the reading ended")
        ended.isInverted = true
        speaker.onFinished = { ended.fulfill() }
        speaker.settingsChanged()                // nothing being read: nothing happens
        XCTAssertFalse(speaker.isSpeaking)
        speaker.speak(SpokenPiece(id: 1, markdown: "", text: "Un deux trois quatre cinq six sept huit neuf dix.", lang: "fr", slow: true, pause: 5))
        speaker.rate = 0.8
        speaker.settingsChanged()
        XCTAssertTrue(speaker.isSpeaking && !speaker.isPaused, "it goes on")
        speaker.togglePause()
        speaker.rate = 1.2
        speaker.settingsChanged()
        XCTAssertTrue(speaker.isSpeaking && speaker.isPaused, "still paused")
        wait(for: [ended], timeout: 1)
        speaker.stop()
    }

    func testACallHoldsTheReadingAndTheEndOfTheCallGivesItBack() {
        let speaker = Speaker()
        speaker.interrupt()
        XCTAssertFalse(speaker.isPaused || speaker.heldByInterruption, "nothing was being read")
        speaker.speak(SpokenPiece(id: 1, markdown: "", text: "Un deux trois quatre cinq six sept huit neuf dix.", lang: "fr"))
        speaker.interrupt()
        XCTAssertTrue(speaker.isSpeaking && speaker.isPaused && speaker.heldByInterruption)
        XCTAssertTrue(speaker.heldJustNow(), "Siri listens: a pause is asked")
        XCTAssertFalse(speaker.heldJustNow(at: Date().addingTimeInterval(60)), "a video that never says it is over")
        speaker.stayPaused()
        XCTAssertTrue(speaker.isPaused, "it waits for the user")
        XCTAssertFalse(speaker.heldByInterruption)
        speaker.resume()
        XCTAssertTrue(speaker.isSpeaking && !speaker.isPaused)
        // paused by hand first: the call changes nothing
        speaker.togglePause()
        speaker.interrupt()
        XCTAssertTrue(speaker.isPaused && !speaker.heldByInterruption)
        speaker.stop()
    }

    func testAPausedReadingStopsTheSilentLoopUntilItGoesOn() {
        let audio = AudioSessionManager.shared
        audio.beginSpeech()
        audio.rest()
        XCTAssertTrue(audio.resting)
        audio.beginSpeech()
        XCTAssertFalse(audio.resting, "reading again plays the loop again")
        audio.rest()
        audio.endSpeech()
        XCTAssertFalse(audio.resting)
        audio.rest()
        XCTAssertFalse(audio.resting, "nothing to rest from when nothing is read")
    }

    func testEnglishTermsAreSaidByTheFrenchVoiceUnlessChosen() throws {
        let defaults = UserDefaults(suiteName: "TermVoiceTests")!
        defaults.removePersistentDomain(forName: "TermVoiceTests")
        let settings = Settings(defaults: defaults)
        XCTAssertEqual(settings.termVoice, .answer, "smoother by default")
        settings.termVoice = .english
        XCTAssertEqual(Settings(defaults: defaults).termVoice, .english)

        let bridge = try XCTUnwrap(SpeechBridge())
        let md = "Un *thread* est un fil d'exécution dans un *process* : il partage sa mémoire."
        let smooth = bridge.pieces(of: md, lang: "fr", codeVoice: "mixed", termVoice: "answer")
        XCTAssertEqual(smooth.count, 1)
        XCTAssertTrue(try XCTUnwrap(smooth.first).segments.isEmpty, "one utterance: no change of voice in the sentence")
        let english = bridge.pieces(of: md, lang: "fr", codeVoice: "mixed", termVoice: "english")
        XCTAssertEqual(english.first?.segments.map(\.lang), ["fr", "en", "fr", "en", "fr"])
        let stream = try XCTUnwrap(bridge.makeStream(fixedLang: "fr", fallbackLang: "fr", codeVoice: "mixed", termVoice: "answer"))
        let parts = stream.push(md + "\n\n") + stream.finish()
        XCTAssertEqual(parts.count, 1)
        XCTAssertTrue(parts[0].segments.isEmpty)
    }

    private func words(_ text: String, from offset: Int = 0, french: Bool = true) -> [String] {
        Speaker.chunks(of: text, from: offset, wordByWord: true, french: french).map(\.text)
    }

    func testWithNoPauseBetweenWordsALineIsSaidInOneGo() {
        let line = "X au carré plus 1, égale 12 500."
        XCTAssertEqual(Speaker.chunks(of: line, from: 0, wordByWord: false, french: true), [.init(offset: 0, text: line)])
        XCTAssertEqual(Speaker.chunks(of: line, from: 5, wordByWord: false, french: true), [.init(offset: 5, text: "carré plus 1, égale 12 500.")])
        XCTAssertEqual(Speaker.chunks(of: "", from: 0, wordByWord: false, french: true), [.init(offset: 0, text: "")])
    }

    func testWithAPauseEachWordIsSaidOnItsOwn() {
        XCTAssertEqual(words("X au carré plus 1."), ["X", "au", "carré", "plus", "1."])
        XCTAssertEqual(words("one  two\nthree", french: false), ["one", "two", "three"])
        XCTAssertEqual(words("50 % de A + B"), ["50 %", "de", "A", "+", "B"], "% stays with its number; a sign that is said is a word")
        XCTAssertEqual(words("un – deux « trois » !"), ["un –", "deux «", "trois » !"], "punctuation alone isn't a word")
        XCTAssertEqual(words("– « un » deux"), ["– « un »", "deux"])
        XCTAssertEqual(words("Il y a 12 500,75 euros et 1 000 000 de mots"),
                       ["Il", "y", "a", "12 500,75", "euros", "et", "1 000 000", "de", "mots"])
        XCTAssertEqual(words("de 2 à 10 et 2024 100"), ["de", "2", "à", "10", "et", "2024", "100"])
        XCTAssertEqual(words("X est différent de 2"), ["X", "est différent", "de", "2"])
        XCTAssertEqual(words("the est value", french: false), ["the", "est", "value"])
        XCTAssertEqual(words("il est"), ["il", "est"])
    }

    func testALongNumberIsSaidInPartsWithASilenceBetweenThem() {
        let parts = { (text: String, offset: Int) in Speaker.chunks(of: text, from: offset, wordByWord: false, french: true) }
        XCTAssertEqual(parts("Z égale 123 millions, 456 mille, 789.", 0),
                       [.init(offset: 0, text: "Z égale 123 millions,", number: true), .init(offset: 22, text: "456 mille,", number: true), .init(offset: 33, text: "789.", number: true)])
        XCTAssertEqual(parts("Z égale 123 millions, 456 mille, 789.", 22).map(\.text), ["456 mille,", "789."])
        XCTAssertEqual(parts("0 virgule 2 0 1, 3\u{00A0}2\u{00A0}6, 5 9 2", 0).map(\.text), ["0 virgule 2 0 1,", "3\u{00A0}2\u{00A0}6,", "5 9 2"])
        // (a list of numbers is not a long number)
        for text in ["1, 2, 3, 12.", "12 mille 500.", "X égale 4, 5 fois", "mille, puis 3"] {
            XCTAssertEqual(parts(text, 0), [.init(offset: 0, text: text)])
        }
        // with a pause between words, each word of it is on its own
        XCTAssertEqual(words("123 millions, 456 mille, 789."), ["123", "millions,", "456", "mille,", "789."])
        XCTAssertEqual(words("1 8, 4 4 6, 7 4 4"), ["1", "8,", "4", "4", "6,", "7", "4", "4"])
    }

    func testALetterOnItsOwnIsNeverDescribedByTheVoice() {
        XCTAssertEqual(["à", "À", "à,", "où", "« là »", "dû", "sûr.", "a\u{0300}"].map { Speaker.sayable($0, french: true) }, ["a", "a", "a,", "ou", "« la »", "du", "sur.", "a"])
        XCTAssertEqual(["A", "X,", "égal à", "inférieur ou égal à,"].map { Speaker.sayable($0, french: true) }, ["a", "x,", "égal a", "inférieur ou égal a,"])
        XCTAssertEqual(["A", "à", "P of A"].map { Speaker.sayable($0, french: false) }, ["a", "à", "P of A"])
        for text in ["P de A", "IP", "a", "jusqu'à", "carré", "égale", "déjà", "à 3", "de 0 à 3", "ça", "é", "", "...", "supérieur ou égal à 1"] {
            XCTAssertEqual(Speaker.sayable(text, french: true), text, "left as it is")
        }
    }

    func testACommaIsStillHeardAmongTheOtherPauses() {
        XCTAssertEqual(Speaker.gap(after: "carré", pause: 0.5), 0.5, accuracy: 0.001)
        XCTAssertEqual(Speaker.gap(after: "X,", pause: 0.5), 1, accuracy: 0.001)
        XCTAssertEqual(Speaker.gap(after: "X,", pause: 0.1), 0.4, accuracy: 0.001)
        XCTAssertEqual(Speaker.gap(after: "X,", pause: 0), 0, accuracy: 0.001, "normal reading: the voice makes its own pauses")
    }

    func testEachWordKnowsItsPlaceAndThereIsAlwaysSomethingToSay() {
        let line = "déjà vu 👍 fin"                                // "déjà " 5 units, "vu " 3, "👍 " 3
        XCTAssertEqual(Speaker.chunks(of: line, from: 5, wordByWord: true, french: true),
                       [.init(offset: 5, text: "vu"), .init(offset: 8, text: "👍"), .init(offset: 11, text: "fin")])
        // going back or ahead lands on a word: the first one said is that one
        let target = Speaker.step([line], from: Speaker.Position(line: 0, offset: 11), words: -2)
        XCTAssertEqual(target, Speaker.Position(line: 0, offset: 5))
        // nothing left, or only spaces: still one utterance, so the reading can end
        for (text, offset) in [("", 0), ("   ", 1), ("fin ", 3), ("fin", 3), ("fin", 99)] {
            XCTAssertEqual(Speaker.chunks(of: text, from: offset, wordByWord: true, french: true).count, 1, "\(text)|\(offset)")
        }
        XCTAssertEqual(words("..."), ["..."])
    }

    func testThePauseBetweenWordsIsKeptWithinItsRangeAndOffAtFirst() {
        let defaults = UserDefaults(suiteName: "WordPauseTests")!
        defaults.removePersistentDomain(forName: "WordPauseTests")
        let settings = Settings(defaults: defaults)
        XCTAssertEqual(settings.wordPause, 0, "normal reading until chosen")
        settings.wordPause = 350
        XCTAssertEqual(Settings(defaults: defaults).wordPause, 350)
        settings.wordPause = 90_000
        XCTAssertEqual(settings.wordPause, 5000)
        settings.wordPause = -10
        XCTAssertEqual(settings.wordPause, 0)

        let saved = L10n.language
        defer { L10n.language = saved }
        L10n.language = "fr"
        XCTAssertEqual(WordPauseRow.meaning(250), "0,25 s de silence après chaque mot.")
        L10n.language = "en"
        XCTAssertEqual(WordPauseRow.meaning(1500), "1.5 s of silence after each word.")
        XCTAssertEqual(WordPauseRow.meaning(0), L10n.t("wordPauseOff"))
    }

    func testChangingThePauseNeitherStartsNorResumesAReading() {
        let speaker = Speaker()
        speaker.setWordPause(0.2)
        XCTAssertFalse(speaker.isSpeaking, "nothing was being read")
        speaker.speak(SpokenPiece(id: 1, markdown: "", text: "Un deux trois quatre.", lang: "fr"))
        speaker.togglePause()
        speaker.setWordPause(0.4)
        XCTAssertTrue(speaker.isPaused, "a paused reading stays paused")
        speaker.togglePause()
        speaker.setWordPause(0)
        XCTAssertTrue(speaker.isSpeaking && !speaker.isPaused)
        XCTAssertEqual(speaker.currentId, 1)
        speaker.stop()
        XCTAssertFalse(speaker.isSpeaking)
    }

    func testAReadingWordByWordWaitsBetweenWordsAndEnds() throws {
        func seconds(pause: TimeInterval) -> TimeInterval? {
            let speaker = Speaker()
            speaker.setWordPause(pause)
            let ended = XCTestExpectation(description: "the reading ended")
            speaker.onFinished = { ended.fulfill() }
            let start = Date()
            speaker.speak(SpokenPiece(id: 1, markdown: "", text: "One two three four.", lang: "en"))
            let result = XCTWaiter().wait(for: [ended], timeout: 60)
            speaker.stop()
            return result == .completed ? Date().timeIntervalSince(start) : nil
        }
        // The first reading isn't timed: a simulator can take 20 s to load a voice. (It may have
        // no working voice at all: nothing is said, so there is nothing to time.)
        guard seconds(pause: 0) != nil else { throw XCTSkip("no voice speaks here") }
        let normal = min(try XCTUnwrap(seconds(pause: 0)), try XCTUnwrap(seconds(pause: 0)))
        let slow = try XCTUnwrap(seconds(pause: 1), "word by word, the reading never ended")
        XCTAssertGreaterThan(slow, normal + 2.5, "three more seconds of silence, at least")
    }

    func testTwoOrThreePressesCanDoNothingAndTheVoiceNoteCanBeHidden() {
        let defaults = UserDefaults(suiteName: "NothingPressTests")!
        defaults.removePersistentDomain(forName: "NothingPressTests")
        let settings = Settings(defaults: defaults)
        XCTAssertFalse(settings.voiceTipHidden)
        settings.press2 = .nothing
        settings.press3 = .nothing
        settings.voiceTipHidden = true
        let again = Settings(defaults: defaults)
        XCTAssertEqual(again.pressAction(2), .nothing)
        XCTAssertEqual(again.pressAction(3), .nothing)
        XCTAssertEqual(again.pressAction(1), .usual)
        XCTAssertTrue(again.voiceTipHidden)
        XCTAssertFalse(again.volumeButtonsUsed)
    }
}
