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

/// Who says the words of code: in a French answer, "getElementById" or "echo" by an English voice
/// and the signs by the French one (mixed), all by the answer's voice, or the code all in English
/// (French comments and messages stay in French).
enum CodeVoice: String, CaseIterable, Identifiable {
    case mixed, answer, english
    var id: String { rawValue }
}

/// What a new photo does while an answer is being written or read: nothing (it waits, and a
/// button press can still send it), stop the answer for it, or get its answer after this one.
enum WhileBusy: String, CaseIterable, Identifiable {
    case ignore, interrupt, queue
    var id: String { rawValue }
}

/// Photos taken close together are answered as one question: how long to wait after the last one
/// for another before sending them (off: each photo is answered on its own, at once).
enum GroupWait: Int, CaseIterable, Identifiable {
    case off = 0, short = 10, normal = 20, long = 30
    var id: Int { rawValue }
    var seconds: TimeInterval { TimeInterval(rawValue) }
}

/// What a button does. `usual` is what it did before there was a choice: for one press, pause
/// or resume (or answer the newest photo); for 2 or 3 presses, the last 2 or 3 photos; for the
/// volume buttons, the volume.
enum ButtonAction: String, CaseIterable, Identifiable {
    case usual, playPause, back, forward
    var id: String { rawValue }
}

/// How many words "go back" and "skip ahead" move by.
enum WordStep: Int, CaseIterable, Identifiable {
    case few = 5, some = 10, many = 20
    var id: Int { rawValue }
}

/// User preferences, saved in UserDefaults as they change.
@MainActor
final class Settings: ObservableObject {
    private let defaults: UserDefaults

    @Published var lang: AnswerLanguage { didSet { defaults.set(lang.rawValue, forKey: "lang"); L10n.language = L10n.uiLanguage(for: lang) } }
    @Published var tier: ModelTier { didSet { defaults.set(tier.rawValue, forKey: "tier") } }
    @Published var mode: AnswerMode { didSet { defaults.set(mode.rawValue, forKey: "mode") } }
    @Published var rate: Double { didSet { defaults.set(rate, forKey: "rate") } }
    @Published var voiceFr: String { didSet { defaults.set(voiceFr, forKey: "voiceFr") } }
    @Published var voiceEn: String { didSet { defaults.set(voiceEn, forKey: "voiceEn") } }
    @Published var useGlasses: Bool { didSet { defaults.set(useGlasses, forKey: "useGlasses") } }
    @Published var useCameras: Bool { didSet { defaults.set(useCameras, forKey: "useCameras") } }
    @Published var useIPhone: Bool { didSet { defaults.set(useIPhone, forKey: "useIPhone") } }
    @Published var useUnknown: Bool { didSet { defaults.set(useUnknown, forKey: "useUnknown") } }
    /// Only photos taken in the last `recentWindow` seconds are answered automatically.
    @Published var recentOnly: Bool { didSet { defaults.set(recentOnly, forKey: "recentOnly") } }
    @Published var whileBusy: WhileBusy { didSet { defaults.set(whileBusy.rawValue, forKey: "whileBusy") } }
    @Published var groupWait: GroupWait { didSet { defaults.set(groupWait.rawValue, forKey: "groupWait") } }
    /// Presses on earbuds, a Bluetooth ring or remote, the glasses or the lock screen control the app.
    @Published var remoteButtons: Bool { didSet { defaults.set(remoteButtons, forKey: "remoteButtons") } }
    @Published var listening: Bool { didSet { defaults.set(listening, forKey: "listening") } }
    /// Off: answers are spoken only through headphones, earbuds, glasses or other Bluetooth/wired audio.
    @Published var allowSpeaker: Bool { didSet { defaults.set(allowSpeaker, forKey: "allowSpeaker") } }
    /// Glasses mode (photos straight from Ray-Ban Meta glasses) was on when the app last ran.
    @Published var glassesMode: Bool { didSet { defaults.set(glassesMode, forKey: "glassesMode") } }
    /// Dictation: the whole answer read slowly in short groups, with time to write each one down
    /// (code line by line, with every sign, "new line", indentation and blank lines).
    @Published var dictation: Bool { didSet { defaults.set(dictation, forKey: "dictation") } }
    @Published var writingPace: WritingPace { didSet { defaults.set(writingPace.rawValue, forKey: "writingPace") } }
    @Published var repeatMode: RepeatMode { didSet { defaults.set(repeatMode.rawValue, forKey: "repeatMode") } }
    @Published var codeVoice: CodeVoice { didSet { defaults.set(codeVoice.rawValue, forKey: "codeVoice") } }
    /// One press of the earbuds, ring or lock screen play/pause button.
    @Published var press1: ButtonAction { didSet { defaults.set(press1.rawValue, forKey: "press1") } }
    /// Two presses, or "next track".
    @Published var press2: ButtonAction { didSet { defaults.set(press2.rawValue, forKey: "press2") } }
    /// Three presses, or "previous track".
    @Published var press3: ButtonAction { didSet { defaults.set(press3.rawValue, forKey: "press3") } }
    /// The volume buttons (and earbud volume taps) while an answer is being read.
    @Published var volumeDown: ButtonAction { didSet { defaults.set(volumeDown.rawValue, forKey: "volumeDown") } }
    @Published var volumeUp: ButtonAction { didSet { defaults.set(volumeUp.rawValue, forKey: "volumeUp") } }
    @Published var wordStep: WordStep { didSet { defaults.set(wordStep.rawValue, forKey: "wordStep") } }
    /// Headphones disconnected mid-answer pause it; this resumes it where it stopped when they're back.
    @Published var resumeOnReconnect: Bool { didSet { defaults.set(resumeOnReconnect, forKey: "resumeOnReconnect") } }

    init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
        func bool(_ key: String, _ fallback: Bool) -> Bool { defaults.object(forKey: key) == nil ? fallback : defaults.bool(forKey: key) }
        lang = AnswerLanguage(rawValue: defaults.string(forKey: "lang") ?? "") ?? .auto
        tier = ModelTier(rawValue: defaults.string(forKey: "tier") ?? "") ?? .fast
        mode = AnswerMode(rawValue: defaults.string(forKey: "mode") ?? "") ?? .auto
        let savedRate = defaults.double(forKey: "rate")
        rate = savedRate == 0 ? 1.0 : savedRate
        voiceFr = defaults.string(forKey: "voiceFr") ?? ""
        voiceEn = defaults.string(forKey: "voiceEn") ?? ""
        useGlasses = bool("useGlasses", true)
        useCameras = bool("useCameras", true)
        useIPhone = bool("useIPhone", false)
        useUnknown = bool("useUnknown", true)
        recentOnly = bool("recentOnly", true)
        whileBusy = WhileBusy(rawValue: defaults.string(forKey: "whileBusy") ?? "") ?? .ignore
        groupWait = defaults.object(forKey: "groupWait") == nil ? .normal : (GroupWait(rawValue: defaults.integer(forKey: "groupWait")) ?? .normal)
        remoteButtons = bool("remoteButtons", true)
        // On from the first launch: open the app and new photos are answered.
        listening = bool("listening", true)
        allowSpeaker = bool("allowSpeaker", false)
        glassesMode = bool("glassesMode", false)
        dictation = bool("dictation", false)
        writingPace = WritingPace(rawValue: defaults.string(forKey: "writingPace") ?? "") ?? .normal
        repeatMode = RepeatMode(rawValue: defaults.string(forKey: "repeatMode") ?? "") ?? .once
        codeVoice = CodeVoice(rawValue: defaults.string(forKey: "codeVoice") ?? "") ?? .mixed
        func action(_ key: String) -> ButtonAction { ButtonAction(rawValue: defaults.string(forKey: key) ?? "") ?? .usual }
        press1 = action("press1")
        press2 = action("press2")
        press3 = action("press3")
        volumeDown = action("volumeDown")
        volumeUp = action("volumeUp")
        wordStep = WordStep(rawValue: defaults.integer(forKey: "wordStep")) ?? .some
        resumeOnReconnect = bool("resumeOnReconnect", true)
        L10n.language = L10n.uiLanguage(for: lang)
    }

    static let recentWindow: TimeInterval = 5 * 60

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
