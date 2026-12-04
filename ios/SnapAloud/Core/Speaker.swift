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
    /// Multiplies the dictation pauses (time to write): slower or faster writers.
    var writingFactor: Double = 1
    /// Preferred voice identifiers per language ("fr", "en"); empty = best available.
    var preferredVoices: [String: String] = [:]
    /// Called when everything handed to the speaker has been spoken (never after stop()).
    var onFinished: (() -> Void)?
    /// Asked as each sentence starts: may it be heard where audio goes now? If not, `onBlocked`
    /// is called at once (it stops the speaker) — a second guard behind the route-change handler.
    var mayPlay: (() -> Bool)?
    var onBlocked: (() -> Void)?

    private let synthesizer = AVSpeechSynthesizer()
    private var ids: [ObjectIdentifier: Int] = [:]
    private var pending = 0

    override init() {
        super.init()
        synthesizer.delegate = self
    }

    func speak(_ piece: SpokenPiece) {
        // Code said by two voices: one utterance per segment, back to back; the writing pause
        // (dictation) comes after the last one only. They all carry the piece's id.
        let parts = piece.segments.isEmpty ? [VoiceSegment(text: piece.text, lang: piece.lang)] : piece.segments
        let base = Double(AVSpeechUtteranceDefaultSpeechRate)
        // Dictation: 60 % of the chosen speed, then the time to write the group down.
        let speed = rate * (piece.slow ? 0.6 : 1)
        let rateValue = min(max(base * speed, Double(AVSpeechUtteranceMinimumSpeechRate)), Double(AVSpeechUtteranceMaximumSpeechRate))
        if !isSpeaking { AudioSessionManager.shared.beginSpeech() }
        isSpeaking = true
        var chosen: [String: AVSpeechSynthesisVoice] = [:]           // one voice lookup per language
        for (k, part) in parts.enumerated() {
            let utterance = AVSpeechUtterance(string: part.text)
            let partVoice = chosen[part.lang] ?? voice(for: part.lang, alongside: piece.lang)
            chosen[part.lang] = partVoice
            utterance.voice = partVoice
            utterance.rate = Float(rateValue)
            let last = k == parts.count - 1
            var delay: TimeInterval = 0
            if last { delay = piece.slow ? Self.writingDelay(pause: piece.pause, factor: writingFactor) : 0.08 }
            utterance.postUtteranceDelay = delay
            ids[ObjectIdentifier(utterance)] = piece.id
            pending += 1
            // (isPaused stays as it is: a paused synthesizer only queues this utterance)
            synthesizer.speak(utterance)
        }
    }

    /// The voice for `lang` in a piece whose own language is `main`. The chosen voice when there is
    /// one; for the other language, the best voice of the same gender as the main voice, so a
    /// line of code said by two voices sounds like one person switching language.
    private func voice(for lang: String, alongside main: String) -> AVSpeechSynthesisVoice? {
        if let id = preferredVoices[lang], !id.isEmpty, let chosen = AVSpeechSynthesisVoice(identifier: id) { return chosen }
        if lang == main { return Self.bestVoice(for: lang, preferred: nil) }
        let gender = Self.bestVoice(for: main, preferred: preferredVoices[main])?.gender ?? .unspecified
        return Self.voices(for: lang, matching: gender).first ?? Self.bestVoice(for: lang, preferred: nil)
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

    /// Seconds of silence after a dictation piece: its writing time scaled by the writing pace,
    /// never under 0.9 s (time to start typing a code line) nor over 30 s.
    nonisolated static func writingDelay(pause: Double, factor: Double) -> TimeInterval {
        min(30, max(0.9, pause * factor))
    }

    // MARK: voices

    /// Voices for "fr" or "en", best first; with `matching`, a voice of that gender comes before a
    /// better-quality one of the other gender, but not before a much better one (compact < enhanced).
    static func voices(for lang: String, matching gender: AVSpeechSynthesisVoiceGender = .unspecified) -> [AVSpeechSynthesisVoice] {
        let prefix = lang == "fr" ? "fr" : "en"
        let bonus = { (v: AVSpeechSynthesisVoice) -> Int in gender != .unspecified && v.gender == gender ? 15 : 0 }
        return AVSpeechSynthesisVoice.speechVoices()
            .filter { $0.language.lowercased().hasPrefix(prefix) }
            .filter { !$0.voiceTraits.contains(.isNoveltyVoice) && !$0.voiceTraits.contains(.isPersonalVoice) }
            .sorted { score($0, lang: lang) + bonus($0) > score($1, lang: lang) + bonus($1) }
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
        if Thread.isMainThread {
            MainActor.assumeIsolated { self.started(key) }
        } else {
            Task { @MainActor in self.started(key) }
        }
    }

    private func started(_ key: ObjectIdentifier) {
        guard ids[key] != nil else { return }
        currentId = ids[key]
        if let mayPlay, !mayPlay() { onBlocked?() }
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
