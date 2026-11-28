import SwiftUI
import Photos
import Combine

struct HistoryEntry: Identifiable {
    let id = UUID()
    let date: Date
    let thumbnail: UIImage?
    let markdown: String
    let pieces: [SpokenPiece]
    let model: String
}

/// Everything the app does: watch for new photos, ask Gemini, read the answer aloud.
@MainActor
final class AppModel: ObservableObject {
    static let shared = AppModel()

    let settings = Settings()
    let speaker = Speaker()
    let audio = AudioSessionManager.shared
    let glasses = GlassesLink()
    private let gemini = GeminiClient()
    private let watcher = PhotoWatcher()
    let bridge: SpeechBridge?

    /// Something to answer: a photo from the library, or bytes straight from the glasses.
    private enum Work {
        case asset(PHAsset)
        case data(Data, PhotoSource)
    }

    @Published private(set) var apiKey: String
    @Published var status: String = ""
    @Published var answerMarkdown: String = ""
    @Published var pieces: [SpokenPiece] = []
    @Published var photo: UIImage?
    @Published var note: String = ""
    @Published var errorText: String = ""
    @Published var busy = false
    @Published var photosDenied = false
    @Published var history: [HistoryEntry] = []

    private var job: Task<Void, Never>?
    private var jobID = UUID()
    private var queue: [Work] = []
    private var nextPieceID = 0
    private var bag = Set<AnyCancellable>()
    /// Answer pieces waiting for headphones: spoken automatically if they connect within 5 minutes.
    private var pendingSpeech: [SpokenPiece] = []
    private var pendingSince: Date?
    /// While pieces wait for headphones, the app is kept running (at most 5 minutes) so it notices them.
    private var holdTimer: Task<Void, Never>?
    /// Pieces handed to the speaker since it was last idle: what a disconnect interrupts.
    private var speaking: [SpokenPiece] = []
    /// "Read again at the end": repeats still to do, what to repeat (nil = the current answer).
    private var repeatsLeft = 0
    private var repeatList: [SpokenPiece]?
    private var repeatTask: Task<Void, Never>?

    private init() {
        apiKey = Keychain.get("gemini") ?? ""
        bridge = SpeechBridge()
        // Nested observable objects: forward their changes so every view stays current.
        settings.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        speaker.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        audio.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        glasses.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        watcher.onNewPhotos = { [weak self] assets in self?.handleNewPhotos(assets) }
        glasses.onPhoto = { [weak self] data in self?.handleGlassesPhoto(data) }
        audio.onPrivateOutputChange = { [weak self] isPrivate in self?.privateOutputChanged(isPrivate) }
        speaker.onFinished = { [weak self] in self?.speakerFinished() }
        // Turning "Also speak through the iPhone speaker" off takes effect at once, even mid-answer.
        // (@Published sends before the value is stored, hence the hop.)
        settings.$allowSpeaker.removeDuplicates().dropFirst().sink { [weak self] allowed in
            guard !allowed else { return }
            Task { @MainActor in self?.speakerNoLongerAllowed() }
        }.store(in: &bag)
        status = L10n.t("idle")
        applyVoiceSettings()
        if settings.listening {
            Task { await self.setListening(true) }
        }
        if settings.glassesMode {
            Task { await self.setGlassesMode(true) }
        }
    }

    // MARK: glasses

    func setGlassesMode(_ on: Bool) async {
        settings.glassesMode = on
        if on { audio.startKeepAlive() } else if !settings.listening { audio.stopKeepAlive() }
        await glasses.setEnabled(on)
        if on && !glasses.enabled {          // it switched itself off (camera permission refused)
            settings.glassesMode = false
            if !settings.listening { audio.stopKeepAlive() }
        }
    }

    private func handleGlassesPhoto(_ data: Data) {
        if settings.interrupt {
            run { [weak self] in await self?.answer(imageData: data, automatic: true, knownSource: .glasses) }
        } else {
            queue.append(.data(data, .glasses))
            startNextQueued()
        }
    }

    // MARK: settings

    func applyVoiceSettings() {
        speaker.rate = settings.rate
        speaker.preferredVoices = ["fr": settings.voiceFr, "en": settings.voiceEn]
    }

    /// Saves a pasted key, cleaned of invisible characters and quotes. Returns why it can't be a key, or nil.
    @discardableResult
    func saveKey(_ key: String) -> String? {
        let cleaned: String
        do { cleaned = try GeminiClient.cleanKey(key) } catch { return message(for: error) }
        if cleaned.isEmpty { Keychain.delete("gemini") } else { Keychain.set(cleaned, for: "gemini") }
        apiKey = cleaned
        return nil
    }

    /// Whether the key works, with a message for the person. A used-up daily quota still counts as working.
    func checkKey(_ key: String) async -> (works: Bool, message: String) {
        do {
            switch try await gemini.checkKey(try GeminiClient.cleanKey(key)) {
            case .ok: return (true, L10n.t("keyOk"))
            case .quota: return (true, L10n.t("keyOkQuota"))
            }
        } catch {
            return (false, message(for: error))
        }
    }

    // MARK: listening for new photos

    func setListening(_ on: Bool) async {
        if on {
            if !PhotoWatcher.hasFullAccess {
                let granted = await PhotoWatcher.requestAccess()
                guard granted else {
                    photosDenied = true
                    settings.listening = false
                    return
                }
            }
            photosDenied = false
            watcher.start()
            audio.startKeepAlive()
            settings.listening = true
        } else {
            watcher.stop()
            if !settings.glassesMode { audio.stopKeepAlive() }
            settings.listening = false
        }
    }

    private func handleNewPhotos(_ assets: [PHAsset]) {
        guard settings.listening else { return }
        let now = Date()
        var fresh = assets
        if settings.recentOnly {
            fresh = fresh.filter { ($0.creationDate ?? now) > now.addingTimeInterval(-600) }
        }
        fresh.sort { ($0.creationDate ?? now) < ($1.creationDate ?? now) }
        if fresh.count > 3, let newest = fresh.last { fresh = [newest] }     // a bulk import: only the newest
        guard let newest = fresh.last else { return }
        let candidates = settings.interrupt ? [newest] : fresh
        // Find out where each photo came from BEFORE touching the answer in progress: a photo that
        // won't be answered (an iPhone shot, or a glasses photo Glasses mode already answered when
        // Meta AI imports it) must not interrupt anything.
        Task { [weak self] in
            var works: [Work] = []
            var skipped: PhotoSource?
            for asset in candidates {
                guard let data = await PhotoLoader.data(for: asset) else { continue }
                let source = PhotoLoader.source(of: data)
                guard let self else { return }
                if self.settings.allows(source) && !(source == .glasses && self.settings.glassesMode) {
                    works.append(.data(data, source))
                } else {
                    skipped = source
                }
            }
            guard let self, self.settings.listening else { return }
            if works.isEmpty {
                if let skipped, self.job == nil, !self.busy { self.status = L10n.t("skipped", ["source": skipped.label]) }
                return
            }
            if self.settings.interrupt, case .data(let data, let source)? = works.last {
                self.run { [weak self] in await self?.answer(imageData: data, automatic: true, knownSource: source) }
            } else {
                self.queue.append(contentsOf: works)
                self.startNextQueued()
            }
        }
    }

    private func startNextQueued() {
        guard job == nil, !queue.isEmpty else { return }
        let next = queue.removeFirst()
        run(interrupt: false) { [weak self] in
            switch next {
            case .asset(let asset):
                await self?.process(asset: asset, automatic: true)
            case .data(let data, let source):
                await self?.answer(imageData: data, automatic: true, knownSource: source)
            }
        }
    }

    // MARK: answering

    /// Starts `work` as the current job. `interrupt` (a photo to answer right now) also stops the
    /// reading in progress and drops what was queued or waiting for headphones; otherwise the new
    /// answer is read after the current one.
    private func run(interrupt: Bool = true, _ work: @escaping () async -> Void) {
        job?.cancel()
        if interrupt {
            cancelRepeat()
            speaker.stop()
            speaking = []
            queue = []
            pendingSpeech = []
            pendingSince = nil
            releaseHold()
        }
        let id = UUID()
        jobID = id
        job = Task { [weak self] in
            await work()
            guard let self, self.jobID == id else { return }
            self.job = nil
            self.startNextQueued()
        }
    }

    /// From Siri, the Action Button or the in-app button. Waits until the answer is written.
    func answerLatestPhoto() async {
        if !PhotoWatcher.hasFullAccess {
            guard await PhotoWatcher.requestAccess() else { photosDenied = true; return }
        }
        guard let asset = PhotoLoader.latestAsset() else { return }
        run { [weak self] in await self?.process(asset: asset, automatic: false) }
        await job?.value
    }

    /// A photo chosen in the picker or taken with the in-app camera.
    func answer(imageData: Data) {
        run { [weak self] in await self?.answer(imageData: imageData, automatic: false) }
    }

    private func process(asset: PHAsset, automatic: Bool) async {
        status = L10n.t("preparing")
        guard let data = await PhotoLoader.data(for: asset) else {
            if !Task.isCancelled { fail(L10n.t("errPhoto")) }    // a replaced job must not write over the new one
            return
        }
        if Task.isCancelled { return }
        await answer(imageData: data, automatic: automatic)
    }

    private func answer(imageData: Data, automatic: Bool, knownSource: PhotoSource? = nil) async {
        guard let bridge else { fail(L10n.t("errSpeechEngine")); return }
        guard !apiKey.isEmpty else { fail(L10n.t("noKey")); return }
        status = L10n.t("preparing")
        let prepared = await Task.detached(priority: .userInitiated) { PhotoLoader.prepare(imageData: imageData) }.value
        if Task.isCancelled { return }
        guard let photo = prepared else { fail(L10n.t("errPhoto")); return }
        if automatic && knownSource == nil && !settings.allows(photo.source) {
            status = L10n.t("skipped", ["source": photo.source.label])
            return
        }

        // A fresh answer (speech still waiting from a previous one stays queued before it)
        self.photo = photo.thumbnail
        answerMarkdown = ""
        pieces = []
        note = ""
        errorText = ""
        busy = true
        repeatTask?.cancel()
        repeatsLeft = settings.repeatMode.count
        repeatList = nil
        defer {
            busy = false
            // the reading caught up with the answer and finished while it was still being written
            if !Task.isCancelled && !speaker.isSpeaking && !speaker.isPaused { speakerFinished() }
        }

        let uiLang = L10n.language
        let fixed = settings.lang == .auto ? "auto" : settings.lang.rawValue
        let prompt = bridge.buildPrompt(mode: settings.mode.rawValue, lang: settings.lang.rawValue, uiLang: uiLang)
        guard let stream = bridge.makeStream(fixedLang: fixed, fallbackLang: uiLang, dictation: settings.dictation) else {
            fail(L10n.t("errSpeechEngine"))
            return
        }
        let started = Date()
        let ticker = Task { [weak self] in
            while !Task.isCancelled {
                let seconds = Int(Date().timeIntervalSince(started))
                self?.status = L10n.t("thinking", ["s": "\(seconds)"])
                try? await Task.sleep(nanoseconds: 1_000_000_000)
            }
        }
        var firstText = true
        do {
            let result = try await gemini.ask(apiKey: apiKey, tier: settings.tier, system: prompt.system,
                                              prompt: prompt.user, imageBase64: photo.jpeg.base64EncodedString()) { [weak self] full, delta in
                guard let self else { return }
                if firstText {
                    firstText = false
                    ticker.cancel()
                    self.status = L10n.t("writing")
                }
                self.answerMarkdown = full
                for piece in stream.push(delta) { self.say(piece, lang: stream.language) }
            }
            ticker.cancel()
            for piece in stream.finish() { say(piece, lang: stream.language) }
            var notes: [String] = []
            if !pendingSpeech.isEmpty { notes.append(L10n.t("needHeadphones")) }
            if result.fellBack { notes.append(L10n.t("fellBackTo", ["model": Self.prettyModel(result.model)])) }
            if result.finishReason == "MAX_TOKENS" { notes.append(L10n.t("truncated")) }
            note = notes.joined(separator: " ")
            let seconds = Date().timeIntervalSince(started)
            let locale = Locale(identifier: uiLang == "fr" ? "fr_FR" : "en_US")
            status = L10n.t("doneIn", [
                "s": seconds.formatted(.number.precision(.fractionLength(1)).locale(locale)),
                "model": Self.prettyModel(result.model),
            ])
            history.insert(HistoryEntry(date: Date(), thumbnail: photo.thumbnail, markdown: answerMarkdown,
                                        pieces: pieces, model: result.model), at: 0)
            if history.count > 20 { history.removeLast() }
        } catch is CancellationError {
            ticker.cancel()                  // replaced or stopped: whoever did it has set the status
        } catch {
            ticker.cancel()
            if Task.isCancelled { return }
            for piece in stream.finish() { say(piece, lang: stream.language) }
            fail(message(for: error))
        }
    }

    private func say(_ piece: SpeechPart, lang: String) {
        nextPieceID += 1
        let spoken = SpokenPiece(id: nextPieceID, markdown: piece.markdown, text: piece.text, lang: lang, slow: piece.slow)
        pieces.append(spoken)
        speak([spoken])
    }

    // MARK: speaking only through headphones, earbuds or glasses

    /// True when audio would go to headphones, earbuds, glasses or another Bluetooth/wired
    /// device — or when the person allowed the iPhone speaker in Settings.
    var canSpeak: Bool {
        audio.refreshRoute()
        return audio.isPrivateOutput || settings.allowSpeaker
    }

    /// Speaks now if allowed; otherwise keeps the pieces until headphones are connected.
    private func speak(_ list: [SpokenPiece]) {
        guard !list.isEmpty else { return }
        if canSpeak {
            // Pieces still waiting (if recent) go first: a sentence arriving just as headphones
            // connect must not jump ahead of them.
            let fresh = pendingSince.map { Date().timeIntervalSince($0) < 300 } ?? false
            let toSay = (fresh ? pendingSpeech : []) + list
            pendingSpeech = []
            pendingSince = nil
            if note == L10n.t("needHeadphones") { note = "" }
            if !speaker.isSpeaking && !speaker.isPaused { speaking = [] }
            speaking += toSay
            for piece in toSay { speaker.speak(piece) }
            releaseHold()
        } else {
            if pendingSince == nil { pendingSince = Date() }
            pendingSpeech.append(contentsOf: list)
            note = L10n.t("needHeadphones")
            holdForHeadphones()
        }
    }

    private func privateOutputChanged(_ isPrivate: Bool) {
        if isPrivate {
            // Headphones or glasses just connected: read what was waiting, if it's recent.
            let waiting = pendingSpeech
            let fresh = pendingSince.map { Date().timeIntervalSince($0) < 300 } ?? false
            pendingSpeech = []
            pendingSince = nil
            if note == L10n.t("needHeadphones") { note = "" }
            if fresh && !waiting.isEmpty { speak(waiting) } else { releaseHold() }
        } else if !settings.allowSpeaker && (speaker.isSpeaking || speaker.isPaused) {
            holdBackCurrentSpeech()      // disconnected mid-answer: stop before the iPhone speaker takes over
        }
    }

    /// Stops the reading and keeps the rest of what the speaker was given for when headphones return.
    private func holdBackCurrentSpeech() {
        let start = speaker.currentId.flatMap { id in speaking.firstIndex(where: { $0.id == id }) } ?? 0
        let rest = Array(speaking[min(start, speaking.count)...])
        speaker.stop()
        speaking = []
        pendingSpeech = rest + pendingSpeech
        pendingSince = Date()
        note = L10n.t("needHeadphones")
        holdForHeadphones()
    }

    /// "Also speak through the iPhone speaker" was just turned off.
    private func speakerNoLongerAllowed() {
        audio.refreshRoute()
        if !audio.isPrivateOutput && (speaker.isSpeaking || speaker.isPaused) { holdBackCurrentSpeech() }
    }

    /// Keeps the app running while an answer waits for headphones (5 minutes at most), so it
    /// notices them even when it was started by Siri or is in the background.
    private func holdForHeadphones() {
        audio.startKeepAlive()
        holdTimer?.cancel()
        holdTimer = Task { [weak self] in
            try? await Task.sleep(nanoseconds: 300_000_000_000)
            guard let self, !Task.isCancelled else { return }
            self.pendingSpeech = []
            self.pendingSince = nil
            if self.note == L10n.t("needHeadphones") { self.note = "" }
            self.releaseHold()
        }
    }

    private func releaseHold() {
        guard let timer = holdTimer else { return }
        timer.cancel()
        holdTimer = nil
        if !settings.listening && !settings.glassesMode { audio.stopKeepAlive() }
    }

    // MARK: playback controls

    /// Play/pause on screen. Resuming is refused (and the rest kept for later) when only the
    /// iPhone speaker is available and it isn't allowed.
    func togglePause() {
        if speaker.isPaused && !canSpeak { holdBackCurrentSpeech() } else { speaker.togglePause() }
    }

    func stopAll() {
        job?.cancel()
        job = nil
        queue = []
        pendingSpeech = []
        pendingSince = nil
        cancelRepeat()
        speaker.stop()
        speaking = []
        releaseHold()
        if busy { status = L10n.t("stopped") }
    }

    func replay(_ list: [SpokenPiece]? = nil) {
        speaker.stop()
        speaking = []
        pendingSpeech = []
        pendingSince = nil
        repeatTask?.cancel()
        repeatsLeft = settings.repeatMode.count
        repeatList = list
        speak(list ?? pieces)
    }

    // MARK: reading it all again at the end

    /// Everything handed to the speaker has been read: read the answer again after a short pause
    /// and a cue (Settings › Read again at the end), only while headphones or glasses are there.
    private func speakerFinished() {
        guard repeatsLeft > 0, !busy, pendingSpeech.isEmpty, !speaker.isSpeaking, !speaker.isPaused else { return }
        let list = repeatList ?? pieces
        guard !list.isEmpty else { return }
        if repeatsLeft != Int.max { repeatsLeft -= 1 }
        repeatTask?.cancel()
        repeatTask = Task { [weak self] in
            try? await Task.sleep(nanoseconds: 1_500_000_000)
            guard let self, !Task.isCancelled, !self.busy, !self.speaker.isSpeaking, !self.speaker.isPaused, self.canSpeak else { return }
            let lang = list.first?.lang ?? L10n.language
            self.nextPieceID += 1
            let cue = SpokenPiece(id: self.nextPieceID, markdown: "", text: lang == "fr" ? "Je relis." : "Reading it again.", lang: lang)
            self.speak([cue] + list)
        }
    }

    private func cancelRepeat() {
        repeatTask?.cancel()
        repeatTask = nil
        repeatsLeft = 0
    }

    /// Reads a short sentence in the given language (the voice test in Settings).
    func testVoice(lang: String) {
        guard let bridge else { return }
        let saved = L10n.language
        L10n.language = lang
        let sentence = L10n.t("testSentence")
        L10n.language = saved
        cancelRepeat()
        speaker.stop()
        speaking = []
        nextPieceID += 1
        let piece = SpokenPiece(id: nextPieceID, markdown: sentence, text: bridge.toSpeakable(sentence, lang: lang), lang: lang)
        if canSpeak { speaker.speak(piece) } else { note = L10n.t("needHeadphones") }
    }

    // MARK: messages

    private func fail(_ text: String) {
        errorText = text
        status = ""
    }

    func message(for error: Error) -> String {
        guard let e = error as? GeminiError else { return L10n.t("errGeneric", ["msg": error.localizedDescription]) }
        switch e.kind {
        case .network: return L10n.t("errNetwork")
        case .keyInvalid: return L10n.t("errKeyInvalid")
        case .keyPermission: return L10n.t("errKeyPermission")
        case .verify: return L10n.t("errVerify")
        case .location: return L10n.t("errLocation")
        case .payment: return L10n.t("errPayment")
        case .modelMissing: return L10n.t("errModel")
        case .quotaDaily: return L10n.t("errQuota")
        case .rate: return L10n.t("errRate")
        case .overloaded, .server: return L10n.t("errBusy")
        case .blocked: return L10n.t("errBlocked")
        case .empty: return L10n.t("errEmpty")
        case .badRequest, .unknown: return L10n.t("errGeneric", ["msg": e.message])
        }
    }

    /// "gemini-3.5-flash-lite" → "Gemini 3.5 Flash-Lite"
    static func prettyModel(_ id: String) -> String {
        guard id.hasPrefix("gemini-") else { return id }
        let parts = id.dropFirst("gemini-".count).split(separator: "-").map(String.init)
        guard let version = parts.first, version.first?.isNumber == true else { return id }
        let rest = parts.dropFirst().map { $0.prefix(1).uppercased() + $0.dropFirst() }.joined(separator: "-")
        return "Gemini \(version) \(rest)"
    }
}
