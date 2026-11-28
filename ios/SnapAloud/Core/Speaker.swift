import AVFoundation
import Combine

/// Reads spoken pieces aloud with the iPhone's voices, one after another, as they arrive.
@MainActor
final class Speaker: NSObject, ObservableObject, AVSpeechSynthesizerDelegate {
    @Published private(set) var isSpeaking = false
    @Published private(set) var isPaused = false
    @Published private(set) var currentId: Int?

    /// Multiplies the normal speaking rate (0.7 … 1.5).
    var rate: Double = 1
    /// Preferred voice identifiers per language ("fr", "en"); empty = best available.
    var preferredVoices: [String: String] = [:]
    /// Called when everything handed to the speaker has been spoken (never after stop()).
    var onFinished: (() -> Void)?

    private let synthesizer = AVSpeechSynthesizer()
    private var ids: [ObjectIdentifier: Int] = [:]
    private var pending = 0

    override init() {
        super.init()
        synthesizer.delegate = self
    }

    func speak(_ piece: SpokenPiece) {
        let utterance = AVSpeechUtterance(string: piece.text)
        utterance.voice = Self.bestVoice(for: piece.lang, preferred: preferredVoices[piece.lang])
        let base = Double(AVSpeechUtteranceDefaultSpeechRate)
        // Code dictation: 60 % of the chosen speed, then almost a second to type the line.
        let speed = rate * (piece.slow ? 0.6 : 1)
        let rateValue = min(max(base * speed, Double(AVSpeechUtteranceMinimumSpeechRate)), Double(AVSpeechUtteranceMaximumSpeechRate))
        utterance.rate = Float(rateValue)
        utterance.postUtteranceDelay = piece.slow ? 0.9 : 0.08
        ids[ObjectIdentifier(utterance)] = piece.id
        pending += 1
        if !isSpeaking { AudioSessionManager.shared.beginSpeech() }
        isSpeaking = true
        // (isPaused stays as it is: a paused synthesizer only queues this utterance)
        synthesizer.speak(utterance)
    }

    func stop() {
        ids.removeAll()
        pending = 0
        synthesizer.stopSpeaking(at: .immediate)
        finish()
    }

    func togglePause() {
        if isPaused {
            synthesizer.continueSpeaking()
            isPaused = false
        } else if isSpeaking {
            synthesizer.pauseSpeaking(at: .word)
            isPaused = true
        }
    }

    private func finish() {
        guard isSpeaking || isPaused else { return }
        isSpeaking = false
        isPaused = false
        currentId = nil
        AudioSessionManager.shared.endSpeech()
    }

    // MARK: voices

    static func voices(for lang: String) -> [AVSpeechSynthesisVoice] {
        let prefix = lang == "fr" ? "fr" : "en"
        return AVSpeechSynthesisVoice.speechVoices()
            .filter { $0.language.lowercased().hasPrefix(prefix) }
            .filter { !$0.voiceTraits.contains(.isNoveltyVoice) && !$0.voiceTraits.contains(.isPersonalVoice) }
            .sorted { score($0, lang: lang) > score($1, lang: lang) }
    }

    static func bestVoice(for lang: String, preferred: String?) -> AVSpeechSynthesisVoice? {
        if let id = preferred, !id.isEmpty, let voice = AVSpeechSynthesisVoice(identifier: id) { return voice }
        return voices(for: lang).first ?? AVSpeechSynthesisVoice(language: lang == "fr" ? "fr-FR" : "en-US")
    }

    private static func score(_ voice: AVSpeechSynthesisVoice, lang: String) -> Int {
        var s = 0
        switch voice.quality {
        case .premium: s += 30
        case .enhanced: s += 20
        default: s += 0
        }
        // The accent of the iPhone's region when there is one (Canada: fr-CA), else France / US.
        let region = Locale.current.region?.identifier ?? ""
        let wanted = lang == "fr" ? (region == "CA" ? "fr-CA" : "fr-FR") : (region == "GB" ? "en-GB" : "en-US")
        if voice.language == wanted { s += 8 }
        else if lang == "fr" && (voice.language == "fr-FR" || voice.language == "fr-CA") { s += 2 }
        return s
    }

    // MARK: AVSpeechSynthesizerDelegate (may be called off the main thread)

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didStart utterance: AVSpeechUtterance) {
        let key = ObjectIdentifier(utterance)
        Task { @MainActor in self.currentId = self.ids[key] }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        let key = ObjectIdentifier(utterance)
        Task { @MainActor in self.done(key) }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        let key = ObjectIdentifier(utterance)
        Task { @MainActor in self.done(key) }
    }

    private func done(_ key: ObjectIdentifier) {
        guard ids.removeValue(forKey: key) != nil else { return }      // stop() clears ids: no callback then
        pending = max(0, pending - 1)
        if pending == 0 && !synthesizer.isSpeaking {
            finish()
            onFinished?()
        }
    }
}
