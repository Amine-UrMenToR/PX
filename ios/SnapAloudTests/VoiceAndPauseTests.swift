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
