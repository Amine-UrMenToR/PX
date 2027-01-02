import Foundation
import JavaScriptCore

/// Part of a piece said by one voice: code words ("getElementById") by an English voice, the
/// signs and the French text around them by a French one. `lang` is "fr" or "en".
struct VoiceSegment: Equatable {
    let text: String
    let lang: String
}

/// A piece of the answer ready to be spoken: the Markdown it came from and the words to say.
struct SpokenPiece: Identifiable, Equatable {
    let id: Int
    let markdown: String
    let text: String
    let lang: String
    /// Dictation: read slowly, then `pause` seconds of silence to write it down.
    var slow: Bool = false
    var pause: Double = 0
    /// When code words are said by another voice: `text` in turn by each voice, with no pause
    /// between them. Empty: all of `text` in the voice of `lang`.
    var segments: [VoiceSegment] = []
    /// The words of `text` that nobody writes: "(signe C avec un trait dessous)", or all of "Fin du tableau.".
    var asides: [String] = []

    /// The name of a question or an exercise ("### Exercice 2, question 1 a)").
    var isHeading: Bool { markdown.range(of: "^#{1,6} ", options: .regularExpression) != nil }

    /// The same words at the normal pace, without the writing pause (the second reading, to check).
    var atNormalPace: SpokenPiece {
        SpokenPiece(id: id, markdown: markdown, text: text, lang: lang, slow: false, pause: 0, segments: segments, asides: asides)
    }
}

/// A course to choose before sending a photo (src/js/courses.js): its rules go with the photos.
struct Course: Identifiable, Hashable {
    let id: String
    /// "S3" or "S5".
    let semester: String
    /// The name of an SF Symbol.
    let icon: String
    let name: String
}

/// What the AI is asked. `lang`: "fr" or "en" when the language of the answer is decided already
/// (in Settings, or by the course), else "auto". `compute`: calculations matter, let it run code.
/// `check`: the answer can be right or wrong (it isn't a transcription), so it is worth a second look.
typealias AIPrompt = (system: String, user: String, lang: String, compute: Bool, check: Bool)

/// One spoken part of the answer, as the JavaScript engine hands it over.
typealias SpeechPart = (markdown: String, text: String, slow: Bool, pause: Double, segments: [VoiceSegment], asides: [String])

/// Runs the web app's tested LaTeX-to-speech code (Resources/snapspeech.js) in JavaScriptCore,
/// so maths is spoken exactly the same way in the iPhone app. Use from the main actor only.
@MainActor
final class SpeechBridge {
    /// What is asked about the photos.
    struct Request {
        var mode = "auto"
        var lang = "auto"
        var uiLang = "en"
        var question = ""
        /// How many photos go with it.
        var photos = 1
        /// The id of the chosen course, "" for any subject.
        var course = ""

        fileprivate var options: [String: Any] {
            ["mode": mode, "lang": lang, "uiLang": uiLang, "question": question, "photos": photos, "course": course]
        }
    }

    private let context: JSContext
    private let api: JSValue

    init?(bundle: Bundle = .main) {
        guard let url = bundle.url(forResource: "snapspeech", withExtension: "js"),
              let code = try? String(contentsOf: url, encoding: .utf8),
              let context = JSContext() else { return nil }
        context.exceptionHandler = { _, exception in
            NSLog("SnapSpeech JS error: %@", exception?.toString() ?? "unknown")
        }
        context.evaluateScript(code)
        guard let api = context.objectForKeyedSubscript("SnapSpeech"), !api.isUndefined, !api.isNull else { return nil }
        self.context = context
        self.api = api
    }

    func toSpeakable(_ text: String, lang: String) -> String {
        api.invokeMethod("toSpeakable", withArguments: [text, lang])?.toString() ?? text
    }

    func detectLang(_ text: String, fallback: String) -> String {
        api.invokeMethod("detectLang", withArguments: [text, fallback])?.toString() ?? fallback
    }

    /// The courses to choose from, named in the language of the interface.
    func courses(uiLang: String) -> [Course] {
        let items = api.invokeMethod("courses", withArguments: [uiLang])?.toArray() ?? []
        return items.compactMap { item -> Course? in
            guard let dict = item as? [String: Any], let id = dict["id"] as? String, let name = dict["name"] as? String,
                  let semester = dict["semester"] as? String, let icon = dict["icon"] as? String else { return nil }
            return Course(id: id, semester: semester, icon: icon, name: name)
        }
    }

    /// `photos`: how many photos go with the question (the last 2 or 3 can be sent together).
    /// `course`: the id of the chosen course, "" for any subject.
    func buildPrompt(mode: String, lang: String, uiLang: String, question: String = "", photos: Int = 1,
                     course: String = "") -> AIPrompt {
        buildPrompt(Request(mode: mode, lang: lang, uiLang: uiLang, question: question, photos: photos, course: course))
    }

    func buildPrompt(_ request: Request) -> AIPrompt {
        prompt(from: api.invokeMethod("buildPrompt", withArguments: [request.options]))
    }

    /// The second look at an answer: another model solves the same photos and compares.
    func buildCheck(draft: String, request: Request) -> AIPrompt {
        prompt(from: api.invokeMethod("buildCheck", withArguments: [request.options.merging(["draft": draft]) { $1 }]))
    }

    /// What the second look said. Neither right nor any remark: it said nothing usable.
    func readCheck(_ reply: String) -> (isRight: Bool, remarks: String) {
        let value = api.invokeMethod("readCheck", withArguments: [reply])
        return (isRight: value?.objectForKeyedSubscript("verdict")?.toString() == "ok",
                remarks: value?.objectForKeyedSubscript("remarks")?.toString() ?? "")
    }

    /// They disagree: the same request again, with the first answer and the remarks about it.
    func buildDecision(draft: String, remarks: String, request: Request) -> AIPrompt {
        prompt(from: api.invokeMethod("buildDecision", withArguments: [
            request.options.merging(["draft": draft, "remarks": remarks]) { $1 },
        ]))
    }

    private func prompt(from value: JSValue?) -> AIPrompt {
        let system = value?.objectForKeyedSubscript("system")?.toString() ?? ""
        let user = value?.objectForKeyedSubscript("user")?.toString() ?? ""
        let decided = value?.objectForKeyedSubscript("lang")?.toString() ?? ""
        let compute = value?.objectForKeyedSubscript("compute")?.toBool() ?? false
        let check = value?.objectForKeyedSubscript("check")?.toBool() ?? false
        return (system: system, user: user, lang: ["fr", "en"].contains(decided) ? decided : "auto", compute: compute,
                check: check)
    }

    /// A splitter for an answer that is still arriving. `codeVoice`: "mixed", "answer" or "english".
    /// `simpleSymbols`: each maths symbol also said by what it looks like ("signe E arrondi").
    /// `termVoice`: who says the English terms of a French answer, "answer" (its own voice, the
    /// sentence read in one go) or "english"; empty: as the code's words. `course`: the chosen course,
    /// which settles how its notation is said (addresses, grammars).
    func makeStream(fixedLang: String, fallbackLang: String, dictation: Bool = false, codeVoice: String = "answer",
                    simpleSymbols: Bool = false, termVoice: String = "", course: String = "") -> SpeechStream? {
        guard let value = api.invokeMethod("createStream", withArguments: [fixedLang, fallbackLang, dictation, codeVoice,
                                                                           simpleSymbols, termVoice, course]),
              !value.isUndefined, !value.isNull else { return nil }
        return SpeechStream(value: value)
    }

    /// Spoken pieces of a complete answer (for replays and the voice tests).
    func pieces(of markdown: String, lang: String, dictation: Bool = false, codeVoice: String = "answer",
                simpleSymbols: Bool = false, termVoice: String = "") -> [SpeechPart] {
        SpeechStream.decode(api.invokeMethod("speakPieces", withArguments: [markdown, lang, dictation, codeVoice, simpleSymbols,
                                                                            termVoice]))
    }
}

@MainActor
final class SpeechStream {
    private let value: JSValue

    init(value: JSValue) {
        self.value = value
    }

    func push(_ delta: String) -> [SpeechPart] {
        Self.decode(value.invokeMethod("push", withArguments: [delta]))
    }

    func finish() -> [SpeechPart] {
        Self.decode(value.invokeMethod("finish", withArguments: []))
    }

    var language: String {
        value.invokeMethod("language", withArguments: [])?.toString() ?? "en"
    }

    static func decode(_ result: JSValue?) -> [SpeechPart] {
        guard let items = result?.toArray() else { return [] }
        return items.compactMap { item -> SpeechPart? in
            guard let dict = item as? [String: Any],
                  let text = dict["text"] as? String, !text.isEmpty else { return nil }
            let segments = (dict["segments"] as? [Any] ?? []).compactMap { seg -> VoiceSegment? in
                guard let s = seg as? [String: Any], let words = s["text"] as? String, !words.isEmpty else { return nil }
                return VoiceSegment(text: words, lang: (s["lang"] as? String) == "fr" ? "fr" : "en")
            }
            return (markdown: dict["md"] as? String ?? text, text: text, slow: (dict["slow"] as? Bool) ?? false,
                    pause: (dict["pause"] as? NSNumber)?.doubleValue ?? 0, segments: segments,
                    asides: dict["asides"] as? [String] ?? [])
        }
    }
}
