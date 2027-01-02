import Foundation
import Combine

enum AnswerLanguage: String, CaseIterable, Identifiable { case auto, fr, en; var id: String { rawValue } }
enum ModelTier: String, CaseIterable, Identifiable { case fast, smart; var id: String { rawValue } }
enum AnswerMode: String, CaseIterable, Identifiable { case auto, read, solve, explain, describe; var id: String { rawValue } }
/// Read the whole answer again when it ends: never, once, or until stopped.
enum RepeatMode: String, CaseIterable, Identifiable {
    case off, once, loop
    var id: String { rawValue }
    var count: Int {
        switch self {
        case .off: return 0
        case .once: return 1
        case .loop: return Int.max
        }
    }
}

/// How an answer is shown: written (formulas drawn, one part per question), or the words the voice says.
enum AnswerView: String, CaseIterable, Identifiable { case written, spoken; var id: String { rawValue } }

/// How fast the listener writes during dictation: scales the pause after each group.
enum WritingPace: String, CaseIterable, Identifiable {
    case slow, normal, fast
    var id: String { rawValue }
    var factor: Double {
        switch self {
        case .slow: return 1.5
        case .normal: return 1
        case .fast: return 0.6
        }
    }
}

/// How the words that nobody writes are said: what a sign looks like ("(signe C avec un trait dessous)") and the
/// help of a dictation ("Fin du tableau.").
enum AsidePace: String, CaseIterable, Identifiable {
    case same, faster, fast, once
    var id: String { rawValue }
    /// Multiplies the chosen speed. Nil: said like the rest (a dictation is read at 60 % of it).
    var factor: Double? {
        switch self {
        case .same: return nil
        case .faster, .once: return 1.05
        case .fast: return 1.3
        }
    }
}

/// Who says the words of code: in a French answer, "getElementById" or "echo" by an English voice
/// and the signs by the French one (mixed), all by the answer's voice, or the code all in English
/// (French comments and messages stay in French).
enum CodeVoice: String, CaseIterable, Identifiable {
    case mixed, answer, english
    var id: String { rawValue }
}

/// Who says the English terms a French answer keeps in italics (*thread*, *hardware*): the French
/// voice, so each sentence is read in one go, or an English voice, with an English accent but a
/// change of voice (and a cut) around each term.
enum TermVoice: String, CaseIterable, Identifiable {
    case answer, english
    var id: String { rawValue }
}

/// What a new photo does while an answer is being written or read: nothing (it waits, and a
/// button press can still send it), stop the answer for it, or get its answer after this one.
enum WhileBusy: String, CaseIterable, Identifiable {
    case ignore, interrupt, queue
    var id: String { rawValue }
}

/// What a button does. `usual` is what it did before there was a choice: for one press, pause
/// or resume (or answer the newest photo); for 2 or 3 presses, the last 2 or 3 photos; for the
/// volume buttons, the volume. `nothing` (2 or 3 presses): ignored, e.g. so holding an earbud to
/// switch it off doesn't start an answer when that hold sends "next" or "previous".
enum ButtonAction: String, CaseIterable, Identifiable {
    case usual, playPause, back, forward, nothing
    var id: String { rawValue }
}

/// User preferences, saved in UserDefaults as they change.
@MainActor
final class Settings: ObservableObject {
    private let defaults: UserDefaults

    @Published var lang: AnswerLanguage { didSet { defaults.set(lang.rawValue, forKey: "lang"); L10n.language = L10n.uiLanguage(for: lang) } }
    @Published var tier: ModelTier { didSet { defaults.set(tier.rawValue, forKey: "tier") } }
    /// Another model solves the sheet too before an answer is read ("Precise" only).
    @Published var doubleCheck: Bool { didSet { defaults.set(doubleCheck, forKey: "doubleCheck") } }
    @Published var mode: AnswerMode { didSet { defaults.set(mode.rawValue, forKey: "mode") } }
    /// The course the next photos are about: the id of a course (src/js/courses.js), "" for any subject.
    @Published var course: String { didSet { defaults.set(course, forKey: "course") } }
    /// The semester shown when choosing a course.
    @Published var semester: String { didSet { defaults.set(semester, forKey: "semester") } }
    /// The introduction (a course, the key, the photos, the sound) is done.
    @Published var welcomed: Bool { didSet { defaults.set(welcomed, forKey: "welcomed") } }
    /// The options on the main page are unfolded.
    @Published var optionsOpen: Bool { didSet { defaults.set(optionsOpen, forKey: "optionsOpen") } }
    @Published var rate: Double { didSet { defaults.set(rate, forKey: "rate") } }
    /// Milliseconds of silence after each word (0: normal reading). Not the speed: the words
    /// themselves are said just as fast.
    @Published var wordPause: Int {
        didSet { let ok = Self.clamp(wordPause, Self.wordPauseRange); if ok != wordPause { wordPause = ok }; defaults.set(ok, forKey: "wordPause") }
    }
    @Published var voiceFr: String { didSet { defaults.set(voiceFr, forKey: "voiceFr") } }
    @Published var voiceEn: String { didSet { defaults.set(voiceEn, forKey: "voiceEn") } }
    @Published var useGlasses: Bool { didSet { defaults.set(useGlasses, forKey: "useGlasses") } }
    @Published var useCameras: Bool { didSet { defaults.set(useCameras, forKey: "useCameras") } }
    @Published var useIPhone: Bool { didSet { defaults.set(useIPhone, forKey: "useIPhone") } }
    @Published var useUnknown: Bool { didSet { defaults.set(useUnknown, forKey: "useUnknown") } }
    /// Only photos taken in the last `recentMinutes` minutes are answered automatically.
    @Published var recentOnly: Bool { didSet { defaults.set(recentOnly, forKey: "recentOnly") } }
    @Published var recentMinutes: Int {
        didSet { let ok = Self.clamp(recentMinutes, Self.recentRange); if ok != recentMinutes { recentMinutes = ok }; defaults.set(ok, forKey: "recentMinutes") }
    }
    @Published var whileBusy: WhileBusy { didSet { defaults.set(whileBusy.rawValue, forKey: "whileBusy") } }
    /// Photos taken close together are answered as one question: seconds to wait after the last
    /// one for another before sending them (0: each photo is answered on its own, at once).
    @Published var groupWaitSeconds: Int {
        didSet { let ok = Self.clamp(groupWaitSeconds, Self.groupWaitRange); if ok != groupWaitSeconds { groupWaitSeconds = ok }; defaults.set(ok, forKey: "groupWait") }
    }
    /// The most photos in one question.
    @Published var groupLimit: Int {
        didSet { let ok = Self.clamp(groupLimit, Self.groupLimitRange); if ok != groupLimit { groupLimit = ok }; defaults.set(ok, forKey: "groupLimit") }
    }
    /// Presses on earbuds, a Bluetooth ring or remote, the glasses or the lock screen control the app.
    @Published var remoteButtons: Bool { didSet { defaults.set(remoteButtons, forKey: "remoteButtons") } }
    @Published var listening: Bool { didSet { defaults.set(listening, forKey: "listening") } }
    /// Off: answers are spoken only through headphones, earbuds, glasses or other Bluetooth/wired audio.
    @Published var allowSpeaker: Bool { didSet { defaults.set(allowSpeaker, forKey: "allowSpeaker") } }
    /// What the answer card shows: the answer as written, or the words as they are read.
    @Published var answerView: AnswerView { didSet { defaults.set(answerView.rawValue, forKey: "answerView") } }
    /// Maths symbols also said by what they look like ("appartient à (signe E arrondi)"), for someone
    /// who writes them down without knowing them. Also switched by Siri and Shortcuts.
    @Published var simpleSymbols: Bool { didSet { defaults.set(simpleSymbols, forKey: "simpleSymbols") } }
    /// Glasses mode (photos straight from Ray-Ban Meta glasses) was on when the app last ran.
    @Published var glassesMode: Bool { didSet { defaults.set(glassesMode, forKey: "glassesMode") } }
    /// Dictation: the whole answer read slowly in short groups, with time to write each one down
    /// (code line by line, with every sign, "new line", indentation and blank lines).
    @Published var dictation: Bool { didSet { defaults.set(dictation, forKey: "dictation") } }
    @Published var writingPace: WritingPace { didSet { defaults.set(writingPace.rawValue, forKey: "writingPace") } }
    /// What a sign looks like, and the help of a dictation: not to be written, so said faster.
    @Published var asidePace: AsidePace { didSet { defaults.set(asidePace.rawValue, forKey: "asidePace") } }
    @Published var repeatMode: RepeatMode { didSet { defaults.set(repeatMode.rawValue, forKey: "repeatMode") } }
    @Published var codeVoice: CodeVoice { didSet { defaults.set(codeVoice.rawValue, forKey: "codeVoice") } }
    /// Who says the English terms of a French answer (the French voice by default: smoother).
    @Published var termVoice: TermVoice { didSet { defaults.set(termVoice.rawValue, forKey: "termVoice") } }
    /// The main page's note about getting a natural voice was dismissed.
    @Published var voiceTipHidden: Bool { didSet { defaults.set(voiceTipHidden, forKey: "voiceTipHidden") } }
    /// One press of the earbuds, ring or lock screen play/pause button.
    @Published var press1: ButtonAction { didSet { defaults.set(press1.rawValue, forKey: "press1") } }
    /// Two presses, or "next track".
    @Published var press2: ButtonAction { didSet { defaults.set(press2.rawValue, forKey: "press2") } }
    /// Three presses, or "previous track".
    @Published var press3: ButtonAction { didSet { defaults.set(press3.rawValue, forKey: "press3") } }
    /// The volume buttons (and earbud volume taps) while an answer is being read.
    @Published var volumeDown: ButtonAction { didSet { defaults.set(volumeDown.rawValue, forKey: "volumeDown") } }
    @Published var volumeUp: ButtonAction { didSet { defaults.set(volumeUp.rawValue, forKey: "volumeUp") } }
    /// How many words "go back" and "skip ahead" move by.
    @Published var wordStep: Int {
        didSet { let ok = Self.clamp(wordStep, Self.wordStepRange); if ok != wordStep { wordStep = ok }; defaults.set(ok, forKey: "wordStep") }
    }
    /// Headphones disconnected mid-answer pause it; this resumes it where it stopped when they're
    /// back within `resumeMinutes`.
    @Published var resumeOnReconnect: Bool { didSet { defaults.set(resumeOnReconnect, forKey: "resumeOnReconnect") } }
    @Published var resumeMinutes: Int {
        didSet { let ok = Self.clamp(resumeMinutes, Self.resumeRange); if ok != resumeMinutes { resumeMinutes = ok }; defaults.set(ok, forKey: "resumeMinutes") }
    }

    init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
        func bool(_ key: String, _ fallback: Bool) -> Bool { defaults.object(forKey: key) == nil ? fallback : defaults.bool(forKey: key) }
        lang = AnswerLanguage(rawValue: defaults.string(forKey: "lang") ?? "") ?? .auto
        // The best answers first; the small model only when the free requests of all the others are used up.
        tier = ModelTier(rawValue: defaults.string(forKey: "tier") ?? "") ?? .smart
        doubleCheck = bool("doubleCheck", true)
        mode = AnswerMode(rawValue: defaults.string(forKey: "mode") ?? "") ?? .auto
        course = defaults.string(forKey: "course") ?? ""
        semester = defaults.string(forKey: "semester") ?? "S3"
        welcomed = bool("welcomed", false)
        optionsOpen = bool("optionsOpen", false)
        let savedRate = defaults.double(forKey: "rate")
        rate = savedRate == 0 ? 1.0 : savedRate
        voiceFr = defaults.string(forKey: "voiceFr") ?? ""
        voiceEn = defaults.string(forKey: "voiceEn") ?? ""
        useGlasses = bool("useGlasses", true)
        useCameras = bool("useCameras", true)
        useIPhone = bool("useIPhone", false)
        // Off until chosen: photos received in WhatsApp and other apps, downloads and screenshots
        // carry no camera information, and aren't photos you just took.
        useUnknown = bool("useUnknown", false)
        recentOnly = bool("recentOnly", true)
        whileBusy = WhileBusy(rawValue: defaults.string(forKey: "whileBusy") ?? "") ?? .ignore
        func number(_ key: String, _ fallback: Int, _ range: ClosedRange<Int>) -> Int {
            defaults.object(forKey: key) == nil ? fallback : Self.clamp(defaults.integer(forKey: key), range)
        }
        wordPause = number("wordPause", 0, Self.wordPauseRange)
        recentMinutes = number("recentMinutes", 5, Self.recentRange)
        groupWaitSeconds = number("groupWait", 20, Self.groupWaitRange)
        groupLimit = number("groupLimit", 5, Self.groupLimitRange)
        remoteButtons = bool("remoteButtons", true)
        // On from the first launch: open the app and new photos are answered.
        listening = bool("listening", true)
        allowSpeaker = bool("allowSpeaker", false)
        answerView = AnswerView(rawValue: defaults.string(forKey: "answerView") ?? "") ?? .written
        simpleSymbols = bool("simpleSymbols", false)
        glassesMode = bool("glassesMode", false)
        dictation = bool("dictation", false)
        writingPace = WritingPace(rawValue: defaults.string(forKey: "writingPace") ?? "") ?? .normal
        asidePace = AsidePace(rawValue: defaults.string(forKey: "asidePace") ?? "") ?? .faster
        repeatMode = RepeatMode(rawValue: defaults.string(forKey: "repeatMode") ?? "") ?? .once
        codeVoice = CodeVoice(rawValue: defaults.string(forKey: "codeVoice") ?? "") ?? .mixed
        termVoice = TermVoice(rawValue: defaults.string(forKey: "termVoice") ?? "") ?? .answer
        voiceTipHidden = bool("voiceTipHidden", false)
        func action(_ key: String) -> ButtonAction { ButtonAction(rawValue: defaults.string(forKey: key) ?? "") ?? .usual }
        press1 = action("press1")
        press2 = action("press2")
        press3 = action("press3")
        volumeDown = action("volumeDown")
        volumeUp = action("volumeUp")
        wordStep = number("wordStep", 10, Self.wordStepRange)
        resumeOnReconnect = bool("resumeOnReconnect", true)
        resumeMinutes = number("resumeMinutes", 60, Self.resumeRange)
        L10n.language = L10n.uiLanguage(for: lang)
    }

    // What each number may be (typed or with − and +).
    static let wordPauseRange = 0...5000
    static let recentRange = 1...1440
    static let groupWaitRange = 0...600
    static let groupLimitRange = 2...10
    static let wordStepRange = 1...200
    static let resumeRange = 1...240

    nonisolated static func clamp(_ value: Int, _ range: ClosedRange<Int>) -> Int {
        min(max(value, range.lowerBound), range.upperBound)
    }

    /// Seconds within which a photo counts as recent.
    var recentWindow: TimeInterval { TimeInterval(recentMinutes * 60) }
    /// Seconds a reading waits for headphones to come back.
    var headphonesWait: TimeInterval { TimeInterval(resumeMinutes * 60) }
    var groupingOn: Bool { groupWaitSeconds > 0 }

    /// What 1, 2 or 3 presses do.
    func pressAction(_ count: Int) -> ButtonAction {
        switch count {
        case ...1: return press1
        case 2: return press2
        default: return press3
        }
    }

    /// One press goes back or ahead: presses are acted on one by one instead of counted.
    var pressesActAtOnce: Bool { press1 == .back || press1 == .forward }

    /// The volume buttons do something besides the volume.
    var volumeButtonsUsed: Bool { volumeDown != .usual || volumeUp != .usual }

    func allows(_ source: PhotoSource) -> Bool {
        switch source {
        case .glasses: return useGlasses
        case .camera: return useCameras
        case .iphone: return useIPhone
        case .unknown: return useUnknown
        }
    }
}
