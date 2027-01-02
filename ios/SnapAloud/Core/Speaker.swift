import AVFoundation
import Combine

/// How natural a voice sounds. Premium and Enhanced voices are downloaded once in iPhone Settings ›
/// Accessibility › Read & Speak (Spoken Content before iOS 26) › Voices; standard ones come with
/// iOS. All of them speak on the iPhone itself, with no internet. Robotic ones — Eloquence (Eddy,
/// Flo, Grandma, Reed, Sandy…) and the old Mac voices (Fred, Kathy, Ralph…) — are made for screen
/// readers that read very fast: Snap Aloud uses one only when a language has no other voice.
enum VoiceTier: Int, Comparable {
    case robotic, standard, enhanced, premium

    static func < (a: VoiceTier, b: VoiceTier) -> Bool { a.rawValue < b.rawValue }

    static func of(identifier: String, quality: AVSpeechSynthesisVoiceQuality) -> VoiceTier {
        switch quality {
        case .premium: return .premium
        case .enhanced: return .enhanced
        default:
            let id = identifier.lowercased()
            if id.contains(".eloquence.") || id.hasPrefix("com.apple.speech.synthesis.voice.") { return .robotic }
            return .standard
        }
    }

    static func of(_ voice: AVSpeechSynthesisVoice) -> VoiceTier { of(identifier: voice.identifier, quality: voice.quality) }
}

/// An utterance with a number of its own. An object's address can be used again once the object is
/// gone, and with one utterance per word a late callback for a cancelled word could be taken for a
/// new one.
private final class NumberedUtterance: AVSpeechUtterance {
    var number = 0
}

/// Reads spoken pieces aloud with the iPhone's voices, one after another, as they arrive.
///
/// Everything handed over since the speaker was last idle is kept as a list of lines (one per
/// utterance) along with the word being said, so the reading can go back or skip ahead by a few
/// words, and go back a little even after it ended.
///
/// A pause empties the synthesizer instead of pausing it, and the reading goes on from the word
/// where it stopped: while paused, no sound is playing or held open, so earbuds see the audio as
/// stopped (and can be switched off).
@MainActor
final class Speaker: NSObject, ObservableObject, AVSpeechSynthesizerDelegate {
    @Published private(set) var isSpeaking = false
    @Published private(set) var isPaused = false
    @Published private(set) var currentId: Int?
    /// Paused by a call or Siri, not by the person: the reading goes on by itself afterwards.
    private(set) var heldByInterruption = false
    private var heldAt = Date.distantPast
    /// Siri listens for a few seconds; a call, or a video iOS never says is over, holds longer.
    static let siriListens: TimeInterval = 15

    /// Multiplies the normal speaking rate (0.7 … 1.5).
    var rate: Double = 1
    /// Multiplies the dictation pauses (time to write): slower or faster writers.
    var writingFactor: Double = 1
    /// How the words that nobody writes are said (what a sign looks like, "Fin du tableau.").
    var asidePace = AsidePace.faster
    /// Seconds of silence after each word, to write it down or think; 0: normal reading. (The
    /// speaking rate is something else: how fast the words themselves are said.)
    private(set) var wordPause: TimeInterval = 0
    /// Preferred voice identifiers per language ("fr", "en"); empty = best available.
    var preferredVoices: [String: String] = [:]
    /// Called when everything handed to the speaker has been spoken (never after stop()).
    var onFinished: (() -> Void)?
    /// Asked as each sentence starts: may it be heard where audio goes now? If not, `onBlocked`
    /// is called at once (it pauses the speaker) — a second guard behind the route-change handler.
    var mayPlay: (() -> Bool)?
    var onBlocked: (() -> Void)?

    /// A place in the reading: a line (one utterance) and a UTF-16 offset in its text.
    struct Position: Equatable {
        var line: Int
        var offset: Int
    }

    /// One utterance as it was first queued, kept so it can be said again from any word.
    private struct Line {
        let piece: SpokenPiece
        let text: String
        let lang: String
        /// The last one of its piece: the writing pause comes after it.
        let last: Bool
        /// Silence before it (a new question).
        let lead: TimeInterval
        /// How it is said, with the settings of now (see `settingsChanged`).
        var manner: Manner
        var pieceId: Int { piece.id }
        /// A dictation group: after a pause it is said again whole, to be written down.
        var slow: Bool { piece.slow }
        /// The words nobody writes.
        var asides: [String] { piece.asides }
    }

    /// What the settings decide for a line.
    private struct Manner {
        var voice: AVSpeechSynthesisVoice?
        var rate: Float
        /// Silence after the line.
        var delay: TimeInterval
        /// How fast the words nobody writes are said, and whether once is enough.
        var asideRate: Float
        var asidesOnce: Bool
    }

    private let synthesizer = AVSpeechSynthesizer()
    /// Utterances queued now, by number: which line they say, from which offset of it.
    private var queued: [Int: (pieceId: Int, position: Position)] = [:]
    private var lastNumber = 0
    private var pending = 0
    /// Every line handed over since the speaker was last idle.
    private var script: [Line] = []
    /// The word being said (or the last one said).
    private var position = Position(line: 0, offset: 0)
    /// Going on after a pause or a jump: the reading starts again from `position` on the next
    /// main-queue turn (an utterance queued in the same turn as stopSpeaking may not play).
    /// Bumped on each restart and each pause.
    private var restartGeneration = 0
    private var restartScheduled = false
    /// Paused: nothing is left in the synthesizer. Lines that arrive meanwhile are kept, and
    /// queued when the reading goes on.
    private var held = false

    override init() {
        super.init()
        synthesizer.delegate = self
    }

    func speak(_ piece: SpokenPiece) {
        // Code said by two voices: one utterance per segment, back to back; the writing pause
        // (dictation) comes after the last one only. They all carry the piece's id.
        let parts = piece.segments.isEmpty ? [VoiceSegment(text: piece.text, lang: piece.lang)] : piece.segments
        let starting = !isSpeaking
        var free = true
        if starting {
            free = AudioSessionManager.shared.beginSpeech()
            script = []                                             // a new reading
            position = Position(line: 0, offset: 0)
        }
        isSpeaking = true
        if starting && !free { hold(); heldByInterruption = true }   // (a call: read once it is over)
        var chosen: [String: AVSpeechSynthesisVoice] = [:]           // one voice lookup per language
        for (k, part) in parts.enumerated() {
            let last = k == parts.count - 1
            let lead: TimeInterval = k == 0 && piece.isHeading && !script.isEmpty ? 0.6 : 0
            script.append(Line(piece: piece, text: part.text, lang: part.lang, last: last, lead: lead,
                               manner: manner(of: piece, lang: part.lang, last: last, voices: &chosen)))
            // (paused, or about to start again after a jump: every line from the position is
            // queued when the reading goes on, this one included)
            if !restartScheduled && !held { enqueue(line: script.count - 1, from: 0) }
        }
    }

    /// How a line of `piece` is said, with the settings of now. `voices`: the ones already looked up.
    private func manner(of piece: SpokenPiece, lang: String, last: Bool, voices: inout [String: AVSpeechSynthesisVoice]) -> Manner {
        let base = Double(AVSpeechUtteranceDefaultSpeechRate)
        // Dictation: 60 % of the chosen speed, then the time to write the group down.
        let speed = rate * (piece.slow ? 0.6 : 1)
        let within = { (r: Double) in min(max(r, Double(AVSpeechUtteranceMinimumSpeechRate)), Double(AVSpeechUtteranceMaximumSpeechRate)) }
        let rateValue = within(base * speed)
        let asideRate = asidePace.factor.map { max(rateValue, within(base * rate * $0)) } ?? rateValue
        let onlyAside = piece.asides.contains(piece.text)
        var delay: TimeInterval = 0
        if last { delay = piece.slow ? Self.writingDelay(pause: piece.pause, factor: writingFactor, atLeast: onlyAside ? 0.3 : 0.9) : piece.isHeading ? 0.45 : 0.08 }
        let key = lang + "/" + piece.lang
        let chosen = voices[key] ?? voice(for: lang, alongside: piece.lang)
        voices[key] = chosen
        return Manner(voice: chosen, rate: Float(rateValue), delay: delay, asideRate: Float(asideRate), asidesOnce: asidePace == .once)
    }

    /// The speed, the time to write or a voice was changed in the middle of a reading: the rest of it goes on
    /// with the new choice, from the word being said (a dictation group from its start); a paused one later.
    func settingsChanged() {
        guard !script.isEmpty else { return }
        var voices: [String: AVSpeechSynthesisVoice] = [:]
        for index in script.indices {
            let line = script[index]
            script[index].manner = manner(of: line.piece, lang: line.lang, last: line.last, voices: &voices)
        }
        if isSpeaking && !isPaused { restart(at: groupStart(of: position)) }
    }

    /// Queues line `index` from UTF-16 `offset` (the start of a word): in one go, or word by word
    /// when there is a pause between words.
    private func enqueue(line index: Int, from offset: Int) {
        let line = script[index]
        let manner = line.manner
        let french = manner.voice?.language.lowercased().hasPrefix("fr") ?? false
        var chunks = Self.chunks(of: line.text, from: offset, wordByWord: wordPause > 0, french: french, asides: line.asides)
        if manner.asidesOnce {
            let needed = chunks.filter { chunk in chunk.aside.map { !wasSaid($0, before: chunk.offset, line: index) } ?? true }
            if !needed.isEmpty { chunks = needed }
        }
        for (k, chunk) in chunks.enumerated() {
            let utterance = NumberedUtterance(string: Self.sayable(chunk.text, french: french))
            lastNumber += 1
            utterance.number = lastNumber
            utterance.voice = manner.voice
            utterance.rate = chunk.aside != nil ? manner.asideRate : chunk.number ? max(manner.rate * 0.85, AVSpeechUtteranceMinimumSpeechRate) : manner.rate
            if k == 0 && chunk.offset == 0 { utterance.preUtteranceDelay = line.lead }
            // (the time to write a dictation group is never cut short)
            let gap = chunk.number && wordPause == 0 && k < chunks.count - 1 ? (line.slow ? 0.55 : 0.35) : Self.gap(after: chunk.text, pause: wordPause)
            utterance.postUtteranceDelay = k == chunks.count - 1 ? max(manner.delay, gap) : gap
            queued[lastNumber] = (line.pieceId, Position(line: index, offset: chunk.offset))
            pending += 1
            synthesizer.speak(utterance)
        }
    }

    /// What this sign looks like was said already in this reading. (A whole line of help, "Fin du tableau.", is always said.)
    private func wasSaid(_ aside: String, before offset: Int, line index: Int) -> Bool {
        let text = script[index].text
        if aside == text { return false }
        return script[..<index].contains { $0.text.contains(aside) }
            || (text as NSString).range(of: aside, options: .literal, range: NSRange(location: 0, length: min(offset, text.utf16.count))).location != NSNotFound
    }

    /// French words with the same sound without their accent.
    nonisolated private static let sameSound = ["à": "a", "où": "ou", "là": "la", "dû": "du", "sûr": "sur"]

    /// What is given to a voice for `text`. A voice describes a letter it is given on its own, which happens at
    /// every "à" and every letter of a formula with a pause between words: the iPhone's French voices say
    /// "a accent grave" for "à" and "A majuscule" for "A" (measured), some do it for a last "à" too.
    /// They get "a", which sounds the same. Any other text is left as it is.
    nonisolated static func sayable(_ text: String, french: Bool) -> String {
        let word = text.trimmingCharacters(in: CharacterSet.punctuationCharacters.union(.whitespacesAndNewlines))
        if word.count == 1, word.allSatisfy({ $0.isASCII && $0.isUppercase }) { return text.lowercased() }
        guard french else { return text }
        if word.count <= 3, let plain = sameSound[word.precomposedStringWithCanonicalMapping.lowercased()], let range = text.range(of: word) {
            return text.replacingCharacters(in: range, with: plain)
        }
        if word.hasSuffix(" à"), let range = text.range(of: "à", options: .backwards) { return text.replacingCharacters(in: range, with: "a") }
        return text
    }

    /// The silence after a word. Longer after a comma or a full stop, which must still be heard among
    /// the other pauses: "la racine carrée de X, plus 1" isn't "la racine carrée de X plus 1".
    nonisolated static func gap(after word: String, pause: TimeInterval) -> TimeInterval {
        guard pause > 0, let last = word.last, ",;:.!?…".contains(last) else { return pause }
        return pause + max(pause, 0.3)
    }

    /// Changes the pause between words. A reading under way goes on with it from the word being
    /// said; a paused one when it goes on.
    func setWordPause(_ seconds: TimeInterval) {
        guard seconds != wordPause else { return }
        wordPause = seconds
        if isSpeaking && !isPaused { restart(at: position) }
    }

    /// Text said in one utterance, and where it starts in its line (UTF-16).
    struct Chunk: Equatable {
        var offset: Int
        var text: String
        /// A part of a long number ("123 millions, 456 mille, 789"): said slower, with a silence after it.
        var number = false
        /// Words that nobody writes: the description they are (or belong to).
        var aside: String?
    }

    /// The same, with the words nobody writes ("(signe C avec un trait dessous)") on their own, whole even when there is a
    /// pause between words: they are said at their own speed.
    nonisolated static func chunks(of text: String, from offset: Int, wordByWord: Bool, french: Bool, asides: [String]) -> [Chunk] {
        let found = ranges(of: asides, in: text)
        guard !found.isEmpty else { return chunks(of: text, from: offset, wordByWord: wordByWord, french: french) }
        let units = Array(text.utf16)
        var out: [Chunk] = []
        var i = min(max(0, offset), units.count)
        func plain(upTo end: Int) {
            while i < end && isSpace(units[i]) { i += 1 }
            guard i < end else { return }
            out += chunks(of: String(decoding: units[..<end], as: UTF16.self), from: i, wordByWord: wordByWord, french: french)
            i = end
        }
        for (range, aside) in found where range.upperBound > i {
            plain(upTo: range.lowerBound)
            out.append(Chunk(offset: i, text: String(decoding: units[i..<range.upperBound], as: UTF16.self), aside: aside))
            i = range.upperBound
        }
        plain(upTo: units.count)
        return out.isEmpty ? chunks(of: text, from: offset, wordByWord: wordByWord, french: french) : out
    }

    /// Where the asides are in a text (UTF-16), in order, each with the punctuation stuck to its end.
    nonisolated private static func ranges(of asides: [String], in text: String) -> [(range: Range<Int>, aside: String)] {
        let whole = text as NSString
        var found: [(range: Range<Int>, aside: String)] = []
        for aside in asides.sorted(by: { $0.utf16.count > $1.utf16.count }) where !aside.isEmpty {
            var from = 0
            while from < whole.length {
                let hit = whole.range(of: aside, options: .literal, range: NSRange(location: from, length: whole.length - from))
                guard hit.location != NSNotFound else { break }
                var end = hit.location + hit.length
                from = end
                while end < whole.length, ",;:.!?…".utf16.contains(whole.character(at: end)) { end += 1 }
                let range = hit.location..<end
                if !found.contains(where: { $0.range.overlaps(range) }) { found.append((range, aside)) }
            }
        }
        return found.sorted { $0.range.lowerBound < $1.range.lowerBound }
    }

    /// What to say of `text` from `offset`: the rest of it, or its words one by one. Always at least
    /// one chunk. These stay together, because apart they would be said wrong or not at all:
    /// punctuation with the word before it, the groups of a number ("12 500"), and in French "est"
    /// with the word after it (alone, it can be read as the compass point).
    nonisolated static func chunks(of text: String, from offset: Int, wordByWord: Bool, french: Bool) -> [Chunk] {
        let units = Array(text.utf16)
        let start = min(max(0, offset), units.count)
        let rest = Chunk(offset: start, text: String(decoding: units[start...], as: UTF16.self))
        guard wordByWord else { return numberParts(of: units, from: start) ?? [rest] }
        var ranges: [Range<Int>] = []
        var previous = ""                                           // the last token
        var onlyPunctuation = true                                  // so far
        var joinNext = false
        var i = start
        while i < units.count {
            if isSpace(units[i]) { i += 1; continue }
            let begin = i
            while i < units.count && !isSpace(units[i]) { i += 1 }
            let token = String(decoding: units[begin..<i], as: UTF16.self)
            let punctuation = token.unicodeScalars.allSatisfy { CharacterSet.punctuationCharacters.contains($0) }
            let join = joinNext || punctuation || continuesNumber(token, after: previous)
            if join, let last = ranges.last {
                ranges[ranges.count - 1] = last.lowerBound..<i
            } else {
                ranges.append(begin..<i)
            }
            if !punctuation { onlyPunctuation = false }
            joinNext = onlyPunctuation || (french && token.lowercased() == "est")
            previous = token
        }
        guard !ranges.isEmpty else { return [rest] }
        return ranges.map { Chunk(offset: $0.lowerBound, text: String(decoding: units[$0], as: UTF16.self)) }
    }

    private static let scales: Set<String> = ["mille", "million", "millions", "milliard", "milliards", "thousand", "billion", "billions", "trillion", "trillions"]

    /// The rest of a line with a long number in it, cut at the commas of the number: a voice hurries over those,
    /// and "123 millions, 456 mille, 789" can't be written. Nil when there is none.
    nonisolated static func numberParts(of units: [UInt16], from start: Int) -> [Chunk]? {
        var cuts: [Int] = []                                        // where a new part starts
        var before = "", previous = ""                              // the last two tokens
        var i = start
        while i < units.count {
            if isSpace(units[i]) { i += 1; continue }
            let begin = i
            while i < units.count && !isSpace(units[i]) { i += 1 }
            let token = String(decoding: units[begin..<i], as: UTF16.self)
            if previous.hasSuffix(","), let first = token.unicodeScalars.first, ("0"..."9").contains(first) {
                let word = String(previous.dropLast())
                let digits = [word, before].allSatisfy { $0.count == 1 && ("0"..."9").contains($0) }
                if scales.contains(word.lowercased()) || digits { cuts.append(begin) }
            }
            before = previous
            previous = token
        }
        guard !cuts.isEmpty else { return nil }
        let edges = [start] + cuts + [units.count]
        return zip(edges, edges.dropFirst()).map { from, to in
            let end = to == units.count ? to : (units[..<to].lastIndex { !isSpace($0) } ?? to - 1) + 1
            return Chunk(offset: from, text: String(decoding: units[from..<end], as: UTF16.self), number: true)
        }
    }

    /// "500" after "12", "000," after "1": the next three digits of a number written in groups.
    nonisolated private static func continuesNumber(_ token: String, after previous: String) -> Bool {
        let isDigit = { (c: Character) -> Bool in c >= "0" && c <= "9" }
        guard (1...3).contains(previous.count), previous.allSatisfy(isDigit) else { return false }
        return token.prefix(while: isDigit).count == 3
    }

    nonisolated private static func isSpace(_ unit: UInt16) -> Bool {
        unit == 32 || unit == 9 || unit == 10 || unit == 13 || unit == 160 || unit == 0x202F || unit == 0x2009
    }

    /// The voice for `lang` in a piece whose own language is `main`. The chosen voice when there is
    /// one; for the other language, the best voice of the same gender as the main voice, so a
    /// line of code said by two voices sounds like one person switching language.
    private func voice(for lang: String, alongside main: String) -> AVSpeechSynthesisVoice? {
        if let chosen = Self.chosenVoice(preferredVoices[lang]) { return chosen }
        if lang == main { return Self.bestVoice(for: lang, preferred: nil) }
        let gender = Self.bestVoice(for: main, preferred: preferredVoices[main])?.gender ?? .unspecified
        return Self.voices(for: lang, matching: gender).first ?? Self.bestVoice(for: lang, preferred: nil)
    }

    func stop() {
        queued.removeAll()
        pending = 0
        restartGeneration += 1
        restartScheduled = false
        held = false
        synthesizer.stopSpeaking(at: .immediate)
        finish()
    }

    func togglePause() {
        if isPaused {
            resume()
        } else if isSpeaking {
            hold()
        }
    }

    /// Pauses at once, mid-word (headphones gone: not one more syllable through the speaker).
    func pauseNow() {
        guard isSpeaking, !isPaused else { return }
        hold()
    }

    /// A call or Siri takes the sound.
    func interrupt() {
        guard isSpeaking, !isPaused else { return }
        hold()
        heldByInterruption = true
        heldAt = Date()
    }

    /// Siri (or a call) took the sound a moment ago, while something was being read.
    func heldJustNow(at now: Date = Date()) -> Bool {
        heldByInterruption && now.timeIntervalSince(heldAt) < Self.siriListens
    }

    /// The call is over but iOS doesn't want the sound to start by itself: it stays paused.
    func stayPaused() { heldByInterruption = false }

    /// Goes on with a paused reading from the word where it stopped; a dictation group from its
    /// start, to be written down again. `back`: a few words earlier, when the last ones may not have been heard.
    func resume(back words: Int = 0) {
        guard isPaused else { return }
        var from = groupStart(of: position)
        if words > 0, from.line < script.count, !script[from.line].slow {
            // (never before the start of its sentence, which is several lines when two voices say it)
            let first = Self.firstLine(of: script.map(\.pieceId), at: from.line)
            let sentence = script[first...from.line].map(\.text)
            if let earlier = Self.step(sentence, from: Position(line: from.line - first, offset: from.offset), words: -words) {
                from = Position(line: first + earlier.line, offset: earlier.offset)
            }
        }
        restart(at: from)
    }

    /// The start of the dictation group `from` is in (all of it is written down again); any other place as it is.
    private func groupStart(of from: Position) -> Position {
        guard from.line < script.count, script[from.line].slow else { return from }
        return Position(line: Self.firstLine(of: script.map(\.pieceId), at: from.line), offset: 0)
    }

    /// The first of the lines that say the same piece as line `line` (code said by two voices is several lines).
    nonisolated static func firstLine(of pieceIds: [Int], at line: Int) -> Int {
        var first = line
        while first > 0 && pieceIds[first - 1] == pieceIds[line] { first -= 1 }
        return first
    }

    /// Pauses by emptying the synthesizer: nothing keeps the audio open, so earbuds see the sound
    /// as stopped. The word being said is said again from its start when the reading goes on.
    private func hold() {
        queued.removeAll()
        pending = 0
        restartGeneration += 1
        restartScheduled = false
        held = true
        isPaused = true
        heldByInterruption = false
        synthesizer.stopSpeaking(at: .immediate)
    }

    /// Goes back (negative) or skips ahead (positive) by `words` words and reads on from there,
    /// even when it was paused. With nothing being read, going back reads the end of the last
    /// reading again. False when there is nothing to go to.
    @discardableResult
    func jump(words: Int) -> Bool {
        guard words != 0, !script.isEmpty else { return false }
        let lines = script.map(\.text)
        let from: Position
        if isSpeaking {
            from = position
        } else {
            guard words < 0 else { return false }               // nothing left to skip
            from = Position(line: lines.count - 1, offset: lines[lines.count - 1].utf16.count)
        }
        guard let target = Self.step(lines, from: from, words: words) else {
            // skipped past the end: the reading is over
            if isSpeaking {
                stop()
                onFinished?()
            }
            return true
        }
        restart(at: target)
        return true
    }

    /// Reads on from `target`: after a pause, after a jump, or after the reading ended (going
    /// back). What was queued is dropped, and every line from `target` is queued again on the
    /// next main-queue turn.
    private func restart(at target: Position) {
        queued.removeAll()
        pending = 0
        synthesizer.stopSpeaking(at: .immediate)
        // starting again, or after a pause: the audio session is set up again (and the silent
        // loop that keeps Listening ready plays again)
        if !isSpeaking || isPaused, !AudioSessionManager.shared.beginSpeech() {
            // still in the call: it waits there
            isSpeaking = true
            position = target
            hold()
            heldByInterruption = true
            return
        }
        isSpeaking = true
        held = false
        isPaused = false
        heldByInterruption = false
        position = target
        if target.line < script.count { show(script[target.line].pieceId) }
        restartGeneration += 1
        restartScheduled = true
        let generation = restartGeneration
        Task { @MainActor [weak self] in
            guard let self, self.restartGeneration == generation, self.restartScheduled else { return }
            self.restartScheduled = false
            let start = self.position
            guard start.line < self.script.count else {
                // nothing left to say
                self.finish()
                self.onFinished?()
                return
            }
            for index in start.line..<self.script.count {
                self.enqueue(line: index, from: index == start.line ? start.offset : 0)
            }
        }
    }

    /// Where `words` words back (negative) or ahead (positive) of `from` is: the start of that
    /// word, counted on the lines' own text. Going back stops at the first word; going ahead past
    /// the last word gives nil.
    nonisolated static func step(_ lines: [String], from: Position, words: Int) -> Position? {
        var starts: [Position] = []
        for (index, text) in lines.enumerated() {
            var previousIsSpace = true
            for (offset, unit) in text.utf16.enumerated() {
                let space = isSpace(unit)
                if !space && previousIsSpace { starts.append(Position(line: index, offset: offset)) }
                previousIsSpace = space
            }
        }
        guard !starts.isEmpty else { return nil }
        // the word being said: the last one starting at or before `from`
        let current = (starts.lastIndex { ($0.line, $0.offset) <= (from.line, from.offset) }) ?? 0
        let target = current + words
        if target >= starts.count { return nil }
        return starts[max(0, target)]
    }

    private func finish() {
        guard isSpeaking || isPaused else { return }
        isSpeaking = false
        isPaused = false
        held = false
        heldByInterruption = false
        currentId = nil
        AudioSessionManager.shared.endSpeech()
    }

    /// Seconds of silence after a dictation piece: its writing time scaled by the writing pace,
    /// never under 0.9 s (time to start typing a code line) nor over 30 s. Less after words that nobody writes.
    nonisolated static func writingDelay(pause: Double, factor: Double, atLeast: Double = 0.9) -> TimeInterval {
        min(30, max(atLeast, pause * factor))
    }

    // MARK: voices

    /// Voices for "fr" or "en", best first, without novelty and robotic voices (`includeRobotic`:
    /// with them, last). With `matching`, a voice of that gender comes before a better-quality one
    /// of the other gender, but not before a much better one (standard < enhanced).
    static func voices(for lang: String, matching gender: AVSpeechSynthesisVoiceGender = .unspecified,
                       includeRobotic: Bool = false) -> [AVSpeechSynthesisVoice] {
        let prefix = lang == "fr" ? "fr" : "en"
        let bonus = { (v: AVSpeechSynthesisVoice) -> Int in gender != .unspecified && v.gender == gender ? 15 : 0 }
        return AVSpeechSynthesisVoice.speechVoices()
            .filter { $0.language.lowercased().hasPrefix(prefix) }
            .filter { !$0.voiceTraits.contains(.isNoveltyVoice) && !$0.voiceTraits.contains(.isPersonalVoice) }
            .filter { includeRobotic || VoiceTier.of($0) != .robotic }
            .sorted { score($0, lang: lang) + bonus($0) > score($1, lang: lang) + bonus($1) }
    }

    /// The voice chosen in Settings, if it is still on the iPhone and isn't a robotic one.
    static func chosenVoice(_ identifier: String?) -> AVSpeechSynthesisVoice? {
        guard let identifier, !identifier.isEmpty, let voice = AVSpeechSynthesisVoice(identifier: identifier),
              VoiceTier.of(voice) != .robotic else { return nil }
        return voice
    }

    static func bestVoice(for lang: String, preferred: String?) -> AVSpeechSynthesisVoice? {
        if let voice = chosenVoice(preferred) { return voice }
        return voices(for: lang).first
            ?? voices(for: lang, includeRobotic: true).first
            ?? AVSpeechSynthesisVoice(language: lang == "fr" ? "fr-FR" : "en-US")
    }

    /// True when an Enhanced or Premium voice for "fr" or "en" is on the iPhone.
    static func hasNaturalVoice(for lang: String) -> Bool {
        voices(for: lang).contains { VoiceTier.of($0) >= .enhanced }
    }

    private static func score(_ voice: AVSpeechSynthesisVoice, lang: String) -> Int {
        var s: Int
        switch VoiceTier.of(voice) {
        case .premium: s = 30
        case .enhanced: s = 20
        case .standard: s = 0
        case .robotic: s = -1000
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
        guard let key = (utterance as? NumberedUtterance)?.number else { return }
        if Thread.isMainThread {
            MainActor.assumeIsolated { self.started(key) }
        } else {
            Task { @MainActor in self.started(key) }
        }
    }

    /// The piece being read. (Published only when it changes, not at every word.)
    private func show(_ pieceId: Int) {
        if currentId != pieceId { currentId = pieceId }
    }

    private func started(_ key: Int) {
        guard let entry = queued[key] else { return }
        show(entry.pieceId)
        position = entry.position
        if let mayPlay, !mayPlay() { onBlocked?() }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, willSpeakRangeOfSpeechString characterRange: NSRange,
                                       utterance: AVSpeechUtterance) {
        guard let key = (utterance as? NumberedUtterance)?.number else { return }
        let location = characterRange.location
        Task { @MainActor in self.saying(key, at: location) }
    }

    /// The word starting `location` UTF-16 units into the utterance is being said.
    private func saying(_ key: Int, at location: Int) {
        guard let entry = queued[key], !restartScheduled else { return }
        position = Position(line: entry.position.line, offset: entry.position.offset + location)
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        guard let key = (utterance as? NumberedUtterance)?.number else { return }
        Task { @MainActor in self.done(key) }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        guard let key = (utterance as? NumberedUtterance)?.number else { return }
        Task { @MainActor in self.done(key) }
    }

    private func done(_ key: Int) {
        // stop(), pauses and jumps clear `queued`: utterances they cancelled call back for nothing
        guard queued.removeValue(forKey: key) != nil else { return }
        pending = max(0, pending - 1)
        if pending == 0 && !restartScheduled && !held && !synthesizer.isSpeaking {
            finish()
            onFinished?()
        }
    }
}
