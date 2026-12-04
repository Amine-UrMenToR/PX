import XCTest
@testable import SnapAloud

/// The shared JavaScript speech engine must load in JavaScriptCore and read maths exactly like
/// the web app (expected strings come from the same bundle, checked in test/native-bridge.test.js).
@MainActor
final class SpeechBridgeTests: XCTestCase {
    func testTheSpeechEngineLoads() {
        XCTAssertNotNil(SpeechBridge())
    }

    func testQuadraticFormulaIsReadLikeATeacherInFrench() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        XCTAssertEqual(bridge.toSpeakable(#"$\frac{-b \pm \sqrt{b^2-4ac}}{2a}$"#, lang: "fr"),
                       "moins B plus ou moins la racine carrée de B au carré moins 4 A C, le tout sur 2 A.")
    }

    func testIntegralInEnglish() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        XCTAssertEqual(bridge.toSpeakable(#"$\int_0^1 x^2 \, dx = \frac{1}{3}$"#, lang: "en"),
                       "the integral from 0 to 1 of X squared D X equals one third.")
    }

    func testStreamingSplitsSentencesAndDetectsTheLanguage() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let stream = try XCTUnwrap(bridge.makeStream(fixedLang: "auto", fallbackLang: "fr"))
        var spoken: [String] = []
        for delta in ["Divide both sides by 2: $x^2 = 9$. ",
                      "Then take the square root of both sides to get the solutions. ",
                      "So $x = 3$ or $x = -3$."] {
            spoken += stream.push(delta).map(\.text)
        }
        spoken += stream.finish().map(\.text)
        XCTAssertEqual(spoken, [
            "Divide both sides by 2: X squared equals 9.",
            "Then take the square root of both sides to get the solutions.",
            "So X equals 3 or X equals negative 3.",
        ])
        XCTAssertEqual(stream.language, "en")
    }

    func testCodeWordsAreSaidByAnEnglishVoiceInAFrenchAnswer() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let code = "```javascript\nliste.appendChild(item); // ajoute un élément\n```"
        let mixed = try XCTUnwrap(bridge.pieces(of: code, lang: "fr", codeVoice: "mixed").first)
        XCTAssertEqual(mixed.segments, [
            VoiceSegment(text: "liste point", lang: "fr"),
            VoiceSegment(text: "append Child", lang: "en"),
            VoiceSegment(text: "parenthèse ouvrante", lang: "fr"),
            VoiceSegment(text: "item", lang: "en"),
            VoiceSegment(text: "parenthèse fermante point-virgule commentaire: ajoute un élément.", lang: "fr"),
        ])
        XCTAssertEqual(mixed.text, "liste point append Child parenthèse ouvrante item parenthèse fermante point-virgule commentaire: ajoute un élément.")
        let one = try XCTUnwrap(bridge.pieces(of: code, lang: "fr", codeVoice: "answer").first)
        XCTAssertEqual(one.text, mixed.text, "the voices change, never the words")
        XCTAssertTrue(one.segments.isEmpty)
        let stream = try XCTUnwrap(bridge.makeStream(fixedLang: "fr", fallbackLang: "fr", codeVoice: "english"))
        let english = stream.push(code) + stream.finish()
        XCTAssertEqual(english.first?.segments.last, VoiceSegment(text: "ajoute un élément.", lang: "fr"), "a French comment stays French")
    }

    func testPromptAsksForLaTeXAndKeepsTheOriginalLanguageWhenReading() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let prompt = bridge.buildPrompt(mode: "read", lang: "auto", uiLang: "fr")
        XCTAssertTrue(prompt.system.contains("LaTeX"))
        XCTAssertTrue(prompt.system.contains("original language"))
        XCTAssertTrue(prompt.user.hasPrefix("Transcribe all the text"))
    }

    func testSeveralPhotosAreAnsweredTogether() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let prompt = bridge.buildPrompt(mode: "solve", lang: "fr", uiLang: "fr", photos: 3)
        XCTAssertTrue(prompt.system.contains("3 attached photos"))
        XCTAssertTrue(prompt.user.contains("There are 3 photos, in the order they were taken"))
        XCTAssertFalse(bridge.buildPrompt(mode: "solve", lang: "fr", uiLang: "fr").user.contains("There are"))
    }
}
