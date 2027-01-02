import SwiftUI
import Photos
import Combine
import AVFoundation

struct HistoryEntry: Identifiable {
    let id = UUID()
    let date: Date
    let thumbnail: UIImage?
    let photoCount: Int
    let markdown: String
    let pieces: [SpokenPiece]
    let model: String
    /// The name of the course it was answered for ("" without one).
    var course: String = ""
    /// Why it shouldn't be trusted as it is: doubtful, not checked, cut ("" when there is nothing to say).
    var warning: String = ""
}

/// A photo that can be answered: a library photo (its bytes loaded when needed), or bytes that
/// never went through the library (from the glasses, the in-app camera or the picker).
struct PhotoItem {
    /// The library identifier, or a new UUID for a photo that isn't in the library.
    let key: String
    let date: Date
    var data: Data?
    let asset: PHAsset?
}

/// Everything the app does: watch for new photos, ask Gemini, read the answer aloud.
@MainActor
final class AppModel: ObservableObject {
    static let shared = AppModel()

    let settings = Settings()
    let speaker = Speaker()
    let audio = AudioSessionManager.shared
    let glasses = GlassesLink()
    let remote = RemoteControl()
    /// The volume buttons as reading controls (Settings › buttons), when chosen.
    let volumeButtons = VolumeButtons()
    private let gemini = GeminiClient()
    private let watcher = PhotoWatcher()
    /// Photos taken one after another wait a little for each other, then go out as one question.
    private let grouper = PhotoGrouper()
    /// A group that came in during an answer and waits (Settings › while busy): one press answers it.
    private var waitingGroup: [PhotoItem] = []
    let bridge: SpeechBridge?

    @Published private(set) var apiKey: String
    @Published var status: String = ""
    @Published var answerMarkdown: String = ""
    @Published var pieces: [SpokenPiece] = []
    @Published var photo: UIImage?
    /// How many photos the current answer is about.
    @Published var photoCount = 1
    /// The course the current answer was given for (nil: any subject).
    @Published var answerCourse: Course?
    /// New photos that arrived during the current answer and weren't sent (Settings › while busy).
    @Published var waitingPhotos = 0
    @Published var note: String = ""
    /// About the headphones (waiting for them); apart from `note`, which is about the answer.
    @Published var headphoneNote: String = ""
    /// The answer is to be read with care: the small model wrote it, or a second one disagrees.
    @Published var warning: String = ""
    /// A second model agrees, or corrected it.
    @Published var checkedNote: String = ""
    @Published var errorText: String = ""
    @Published var busy = false
    @Published var photosDenied = false
    @Published var history: [HistoryEntry] = []
    /// The languages ("fr", "en") with only basic voices on this iPhone (no Enhanced or Premium
    /// one): they sound robotic, and the app says how to get a natural one.
    @Published private(set) var basicVoiceLangs: [String] = []
    /// Bumped whenever voices are downloaded or deleted, so the voice lists are read again.
    @Published private(set) var voicesVersion = 0

    private var job: Task<Void, Never>?
    private var jobID = UUID()
    /// Answers still to give, in order (Settings › "Read it after this one").
    private var queue: [[PhotoItem]] = []
    /// The last photos that aren't in the library (glasses, in-app camera, picker), oldest first:
    /// "the last 2 or 3 photos" includes them along with the library's newest.
    private var recent: [PhotoItem] = []
    /// The photos of the current (or last) answer.
    private var answeredKeys: [String] = []
    /// The same photos, to ask again (after an error, or with another course).
    private var lastPhotos: [PhotoItem] = []
    private var courseList: (lang: String, courses: [Course]) = ("", [])
    private var nextPieceID = 0
    /// Which answer is on the screen: a stopped one doesn't touch the next.
    private var answerNumber = 0
    private var bag = Set<AnyCancellable>()
    /// Answer pieces waiting for headphones: spoken automatically if they connect within
    /// Settings › resume if back within.
    private var pendingSpeech: [SpokenPiece] = []
    private var pendingSince: Date?
    /// While a reading waits for headphones, the app is kept running (at most that long) so it
    /// notices them.
    private var holdTimer: Task<Void, Never>?
    /// The reading was paused because the headphones went away (not by a press): it resumes
    /// when they're back (Settings › resume when headphones reconnect).
    private var pausedByDisconnect = false
    /// Whether headphones went away, and what that means for the sound (see HeadphoneWatch).
    private var headphones = HeadphoneWatch()
    /// They are back: the reading goes on in a moment, once they can be heard.
    private var returning: Task<Void, Never>?
    /// "Read again at the end": repeats still to do, what to repeat (nil = the current answer).
    private var repeatsLeft = 0
    private var repeatList: [SpokenPiece]?
    /// The short pause before a repeat (nil when none is pending).
    private var repeatTask: Task<Void, Never>?
    /// What the lock screen shows, to update it only when it changes.
    private var nowPlayingShown = ""
    /// A speed or a voice was just changed.
    private var voiceChange: Task<Void, Never>?

    private init() {
        apiKey = Keychain.get("gemini") ?? ""
        bridge = SpeechBridge()
        // Nested observable objects: forward their changes so every view stays current.
        settings.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        speaker.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        audio.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        glasses.objectWillChange.sink { [weak self] _ in self?.objectWillChange.send() }.store(in: &bag)
        // The lock screen follows the state (after the change: objectWillChange fires before it).
        objectWillChange.sink { [weak self] _ in
            Task { @MainActor in self?.refreshNowPlaying() }
        }.store(in: &bag)
        watcher.onNewPhotos = { [weak self] assets in self?.handleNewPhotos(assets) }
        glasses.onPhoto = { [weak self] data in self?.handleGlassesPhoto(data) }
        grouper.onGroup = { [weak self] items in self?.answerGroup(items) }
        grouper.onGathering = { [weak self] count in self?.gathering(count) }
        audio.onPrivateOutputChange = { [weak self] isPrivate in self?.privateOutputChanged(isPrivate) }
        audio.onInterruption = { [weak self] what in self?.interrupted(what) }
        speaker.onFinished = { [weak self] in self?.speakerFinished() }
        // Second guard: a sentence that starts while only the iPhone speaker is there is stopped
        // at once, and the rest waits for headphones.
        speaker.mayPlay = { [weak self] in self?.canSpeak ?? false }
        speaker.onBlocked = { [weak self] in self?.pauseUntilHeadphones() }
        remote.onPresses = { [weak self] count, kind in self?.handlePresses(count, kind: kind) }
        volumeButtons.onPress = { [weak self] direction in self?.volumePressed(direction) ?? false }
        // The button choices take effect at once.
        settings.objectWillChange.sink { [weak self] _ in
            Task { @MainActor in self?.applyButtonActions() }
        }.store(in: &bag)
        // Turning "Also speak through the iPhone speaker" off takes effect at once, even mid-answer.
        // (@Published sends before the value is stored, hence the hop.)
        settings.$allowSpeaker.removeDuplicates().dropFirst().sink { [weak self] allowed in
            Task { @MainActor in
                if allowed { self?.headphones.askedToPlay() } else { self?.speakerNoLongerAllowed() }
            }
        }.store(in: &bag)
        // The pause between words, from the main page or Settings: a moment after the last change
        // (holding + changes it many times), so the reading starts again from its word only once.
        settings.$wordPause.removeDuplicates().dropFirst()
            .debounce(for: .milliseconds(500), scheduler: DispatchQueue.main)
            .sink { [weak self] _ in Task { @MainActor in self?.applyWordPause() } }
            .store(in: &bag)
        settings.$remoteButtons.removeDuplicates().dropFirst().sink { [weak self] on in
            Task { @MainActor in self?.applyButtons(on) }
        }.store(in: &bag)
        // A voice downloaded in iPhone Settings is used at once, and the note about voices updates.
        NotificationCenter.default.publisher(for: AVSpeechSynthesizer.availableVoicesDidChangeNotification)
            .merge(with: NotificationCenter.default.publisher(for: UIApplication.didBecomeActiveNotification))
            .sink { [weak self] _ in Task { @MainActor in self?.refreshVoices() } }
            .store(in: &bag)
        refreshVoices()
        applyVoiceSettings()
        applyWordPause()
        applyButtons(settings.remoteButtons)
        applyButtonActions()
        // At the very first launch, the introduction says what the photos are for before iOS asks.
        if settings.listening && (settings.welcomed || PhotoWatcher.hasFullAccess) {
            Task { await self.setListening(true) }
        }
        if settings.glassesMode {
            Task { await self.setGlassesMode(true) }
        }
    }

    // MARK: courses and the introduction

    /// The courses to choose from, named in the language of the interface.
    var courses: [Course] {
        let lang = L10n.language
        if courseList.lang != lang || courseList.courses.isEmpty { courseList = (lang, bridge?.courses(uiLang: lang) ?? []) }
        return courseList.courses
    }

    /// The chosen course (nil: any subject).
    var course: Course? { courses.first { $0.id == settings.course } }

    /// What the introduction still has to show.
    var welcomeSteps: [WelcomeStep] {
        showWholeWelcome ? WelcomeStep.allCases
            : WelcomeStep.needed(hasKey: !apiKey.isEmpty, photosReady: PhotoWatcher.hasFullAccess || !settings.listening)
    }
    private var showWholeWelcome = false

    /// Settings › show the introduction again.
    func restartWelcome() {
        showWholeWelcome = true
        settings.welcomed = false
    }

    func finishWelcome() {
        showWholeWelcome = false
        settings.welcomed = true
        // ("No" stops a Listening that was already on, too)
        let on = settings.listening
        Task { await setListening(on) }
    }

    // MARK: glasses

    func setGlassesMode(_ on: Bool) async {
        settings.glassesMode = on
        if on { audio.startKeepAlive() } else { stopKeepAliveIfUnused() }
        await glasses.setEnabled(on)
        if on && !glasses.enabled {          // it switched itself off (camera permission refused)
            settings.glassesMode = false
            stopKeepAliveIfUnused()
        }
    }

    /// The silent loop that keeps the app running in the background stops when nothing needs it: no Listening,
    /// no Glasses mode, no answer being written, nothing waiting for headphones.
    private func stopKeepAliveIfUnused() {
        guard !settings.listening, !settings.glassesMode, !busy, job == nil, holdTimer == nil else { return }
        audio.stopKeepAlive()
    }

    private func handleGlassesPhoto(_ data: Data) {
        let item = PhotoItem(key: UUID().uuidString, date: Date(), data: data, asset: nil)
        remember(item)
        incoming([item])
    }

    // MARK: settings

    func applyVoiceSettings() {
        speaker.rate = settings.rate
        speaker.writingFactor = settings.writingPace.factor
        speaker.asidePace = settings.asidePace
        speaker.preferredVoices = ["fr": settings.voiceFr, "en": settings.voiceEn]
        // the answer being read goes on with them, a moment after the last change (a slider changes many times)
        voiceChange?.cancel()
        voiceChange = Task { [weak self] in
            try? await Task.sleep(nanoseconds: 500_000_000)
            guard let self, !Task.isCancelled else { return }
            self.speaker.settingsChanged()
        }
    }

    private func applyWordPause() {
        speaker.setWordPause(TimeInterval(settings.wordPause) / 1000)
    }

    /// Reads again which voices are on the iPhone (at launch, back in the app, and when one is
    /// downloaded or deleted).
    func refreshVoices() {
        let basic = ["fr", "en"].filter { !Speaker.hasNaturalVoice(for: $0) }
        if basic != basicVoiceLangs { basicVoiceLangs = basic }
        voicesVersion += 1
    }

    private func applyButtons(_ on: Bool) {
        audio.setExclusive(on)
        remote.setEnabled(on)
        nowPlayingShown = ""
        refreshNowPlaying()
    }

    /// One press set to go back or ahead acts on each press; the volume buttons are watched only
    /// when they do something.
    private func applyButtonActions() {
        remote.countsPresses = !settings.pressesActAtOnce
        remote.atOnce = Set([2, 3].filter { [.back, .forward].contains(settings.pressAction($0)) })
        volumeButtons.setEnabled(settings.volumeButtonsUsed)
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

    /// Whether the key works, with a message for the person. A used-up daily quota still counts as
    /// working. `rejected`: Google (or its format) says it isn't a usable key, not just "no connection".
    func checkKey(_ key: String) async -> (works: Bool, rejected: Bool, message: String) {
        do {
            switch try await gemini.checkKey(try GeminiClient.cleanKey(key)) {
            case .ok: return (works: true, rejected: false, message: L10n.t("keyOk"))
            case .quota: return (works: true, rejected: false, message: L10n.t("keyOkQuota"))
            }
        } catch {
            let kind = (error as? GeminiError)?.kind
            return (works: false, rejected: kind == .keyInvalid || kind == .keyPermission, message: message(for: error))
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
            settings.listening = false
            stopKeepAliveIfUnused()
        }
    }

    private func handleNewPhotos(_ assets: [PHAsset]) {
        guard settings.listening else { return }
        let now = Date()
        var fresh = assets
        if settings.recentOnly {
            fresh = fresh.filter { ($0.creationDate ?? now) > now.addingTimeInterval(-settings.recentWindow) }
        }
        fresh.sort { ($0.creationDate ?? now) < ($1.creationDate ?? now) }
        // A bulk import: only the newest (grouping keeps a burst of up to 5, a camera app syncing them at once)
        if settings.groupingOn {
            if fresh.count > settings.groupLimit { fresh = Array(fresh.suffix(settings.groupLimit)) }
        } else if fresh.count > 3, let newest = fresh.last { fresh = [newest] }
        guard let newest = fresh.last else { return }
        // (grouping: photos that arrive together all join the group)
        let candidates = settings.whileBusy == .queue || settings.groupingOn ? fresh : [newest]
        // Find out where each photo came from BEFORE touching the answer in progress: a photo that
        // won't be answered (an iPhone shot, or a glasses photo Glasses mode already answered when
        // Meta AI imports it) must not interrupt anything.
        Task { [weak self] in
            var items: [PhotoItem] = []
            var skipped: PhotoSource?
            for asset in candidates {
                guard let data = await PhotoLoader.data(for: asset) else { continue }
                let source = PhotoLoader.source(of: data)
                guard let self else { return }
                if self.settings.allows(source) && !(source == .glasses && self.settings.glassesMode) {
                    items.append(PhotoItem(key: asset.localIdentifier, date: asset.creationDate ?? now, data: data, asset: asset))
                } else {
                    skipped = source
                }
            }
            guard let self, self.settings.listening else { return }
            if items.isEmpty {
                if let skipped, !self.isOccupied { self.status = L10n.t("skipped", ["source": skipped.label]) }
                return
            }
            self.incoming(items)
        }
    }

    /// New photos to answer automatically: at once, or after waiting for the next ones (Settings ›
    /// photos taken one after another).
    private func incoming(_ items: [PhotoItem]) {
        guard settings.groupingOn else { autoAnswer(items); return }
        grouper.wait = TimeInterval(settings.groupWaitSeconds)
        grouper.limit = settings.groupLimit
        grouper.add(items)
    }

    /// A photo joined the group: say on screen how many, and when they go.
    private func gathering(_ count: Int) {
        guard !isOccupied else { return }
        status = L10n.t("gathering", ["n": "\(count)", "s": "\(settings.groupWaitSeconds)"])
    }

    /// The photos taken one after another, answered as one question (oldest first).
    private func answerGroup(_ items: [PhotoItem]) {
        guard settings.listening || settings.glassesMode, !items.isEmpty else { return }
        guard items.count > 1 else { autoAnswer(items); return }
        let cue = L10n.t("cueMany", ["n": "\(items.count)"])
        switch settings.whileBusy {
        case .ignore where isOccupied:
            // Not sent: the answer in progress goes on. One press answers the whole group.
            keepWaiting(items)
            waitingPhotos += items.count
        case .ignore, .interrupt:
            run { [weak self] in await self?.answer(photos: items, automatic: true, cue: cue) }
        case .queue:
            queue.append(items)
            startNextQueued()
        }
    }

    /// An answer is being written, read, about to be repeated, or waits for headphones.
    var isOccupied: Bool {
        job != nil || busy || speaker.isSpeaking || speaker.isPaused || !pendingSpeech.isEmpty || repeatTask != nil
    }

    /// New photos to answer on their own (already filtered by source), the newest last.
    private func autoAnswer(_ items: [PhotoItem]) {
        guard let newest = items.last else { return }
        switch settings.whileBusy {
        case .ignore where isOccupied:
            // Not sent: the answer in progress goes on. A button press can still send it (with the
            // photos of a group that already waits, if there is one).
            if !waitingGroup.isEmpty { keepWaiting(items) }
            waitingPhotos += items.count
        case .ignore, .interrupt:
            run { [weak self] in await self?.answer(photos: [newest], automatic: true) }
        case .queue:
            queue.append(contentsOf: items.map { [$0] })
            startNextQueued()
        }
    }

    private func keepWaiting(_ items: [PhotoItem]) {
        waitingGroup = Array((waitingGroup + items).suffix(max(settings.groupLimit, 1)))
    }

    private func startNextQueued() {
        guard job == nil, !queue.isEmpty else { return }
        let next = queue.removeFirst()
        run(interrupt: false) { [weak self] in await self?.answer(photos: next, automatic: true) }
    }

    private func remember(_ item: PhotoItem) {
        recent.append(item)
        if recent.count > 3 { recent.removeFirst(recent.count - 3) }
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
            pausedByDisconnect = false
            queue = []
            pendingSpeech = []
            pendingSince = nil
            headphoneNote = ""
            releaseHold()
        }
        let id = UUID()
        jobID = id
        job = Task { [weak self] in
            await work()
            guard let self, self.jobID == id else { return }
            self.job = nil
            self.startNextQueued()
            self.stopKeepAliveIfUnused()     // (an answer kept the app running until its end)
            self.quietWhilePaused()          // (paused while the answer was still being written)
        }
    }

    /// From Siri, the Action Button or the in-app button. Waits until the answer is written.
    func answerLatestPhoto() async {
        await answerLatestPhotos(1)
    }

    /// Answers the `count` newest photos together, oldest first (in-app menu, Siri, the buttons).
    /// After a button press, photos that were just answered are read again rather than sent again.
    /// `handsFree`: asked with Siri, the Action Button or Back Tap, so what goes wrong is said aloud.
    func answerLatestPhotos(_ count: Int, fromButton: Bool = false, handsFree: Bool = false) async {
        let photos = await latestPhotos(count)
        guard !photos.isEmpty else {
            if !photosDenied { status = L10n.t("noPhotos") }
            if fromButton || handsFree { sayCue(L10n.t(photosDenied ? "needPhotos" : "noPhotos")) }
            return
        }
        if fromButton && photos.map(\.key) == answeredKeys && !pieces.isEmpty && !busy {
            replay(asked: false)
            return
        }
        let cue: String? = fromButton
            ? (photos.count == 1 ? L10n.t("cueOne") : L10n.t("cueMany", ["n": "\(photos.count)"]))
            : nil
        run { [weak self] in await self?.answer(photos: photos, automatic: handsFree, cue: cue) }
        await job?.value
    }

    /// The `count` newest photos, oldest first: the library's newest, plus photos that never went
    /// through the library (glasses, in-app camera).
    private func latestPhotos(_ count: Int) async -> [PhotoItem] {
        var candidates = recent
        if !PhotoWatcher.hasFullAccess {
            photosDenied = !(await PhotoWatcher.requestAccess())
        }
        if PhotoWatcher.hasFullAccess {
            for asset in PhotoLoader.latestAssets(count + 3) where !candidates.contains(where: { $0.key == asset.localIdentifier }) {
                candidates.append(PhotoItem(key: asset.localIdentifier, date: asset.creationDate ?? .distantPast, data: nil, asset: asset))
            }
        }
        candidates.sort { $0.date > $1.date }
        var picked: [PhotoItem] = []
        for candidate in candidates {
            if picked.count >= count { break }
            var item = candidate
            if item.data == nil, let asset = item.asset {
                guard let data = await PhotoLoader.data(for: asset) else { continue }
                // Meta AI imported a photo that Glasses mode already delivered straight from the glasses.
                if settings.glassesMode && PhotoLoader.source(of: data) == .glasses
                    && recent.contains(where: { $0.asset == nil && abs($0.date.timeIntervalSince(candidate.date)) < 300 }) {
                    continue
                }
                item.data = data
            }
            picked.append(item)
        }
        return picked.reversed()
    }

    /// A photo chosen in the picker or taken with the in-app camera.
    func answer(imageData: Data) {
        let item = PhotoItem(key: UUID().uuidString, date: Date(), data: imageData, asset: nil)
        remember(item)
        run { [weak self] in await self?.answer(photos: [item], automatic: false) }
    }

    /// The chosen photo couldn't be opened (still in iCloud with no internet, for example).
    func photoNotLoaded() { fail(L10n.t("errPhoto")) }

    /// The photos of the last answer can be asked about again.
    var canAnswerAgain: Bool { !busy && !lastPhotos.isEmpty }

    /// Asks about the same photos again: after an error, or with the course chosen since.
    func answerAgain() {
        guard !lastPhotos.isEmpty else { return }
        let photos = lastPhotos
        run { [weak self] in await self?.answer(photos: photos, automatic: false) }
    }

    private func answer(photos items: [PhotoItem], automatic: Bool, cue: String? = nil) async {
        lastPhotos = items
        guard let bridge else { fail(L10n.t("errSpeechEngine")); return }
        guard !apiKey.isEmpty else { fail(L10n.t("noKey")); return }
        status = items.count > 1 ? L10n.t("preparingMany", ["n": "\(items.count)"]) : L10n.t("preparing")
        if let cue { sayCue(cue) }
        let datas = items.compactMap(\.data)
        let prepared = await Task.detached(priority: .userInitiated) {
            // small print stays readable; many photos together are sent a little smaller
            datas.compactMap { PhotoLoader.prepare(imageData: $0, maxEdge: datas.count > 3 ? 2048 : 3072) }
        }.value
        if Task.isCancelled { return }
        guard !prepared.isEmpty else { fail(L10n.t("errPhoto"), aloud: automatic || cue != nil); return }
        #if WHATSAPP
        PhotoShare.shared.received(prepared, keys: items.map(\.key))
        #endif

        // Kept at the size they are sent in (a whole sheet of originals would fill the memory).
        lastPhotos = prepared.enumerated().map { index, one in
            PhotoItem(key: index < items.count ? items[index].key : UUID().uuidString, date: Date(), data: one.jpeg, asset: nil)
        }

        // A fresh answer (speech still waiting from a previous one stays queued before it)
        let course = self.course
        answerCourse = course
        photo = prepared.last?.thumbnail
        photoCount = prepared.count
        waitingPhotos = 0
        waitingGroup = []
        answeredKeys = items.map(\.key)
        answerMarkdown = ""
        pieces = []
        note = ""
        warning = ""
        checkedNote = ""
        errorText = ""
        busy = true
        answerNumber += 1
        let number = answerNumber
        dropRepeatTimer()
        repeatsLeft = settings.repeatMode.count
        repeatList = nil
        // Started by Siri or a shortcut with Listening off, or left for another app: iOS would
        // suspend the app before a long answer is there. It keeps running just until then.
        // (`run` lets it go at the end.)
        if !settings.listening && !settings.glassesMode { audio.startKeepAlive() }
        defer {
            if number == answerNumber { busy = false }       // (otherwise another answer took its place)
            // the reading caught up with the answer and finished while it was still being written
            if !Task.isCancelled && !speaker.isSpeaking && !speaker.isPaused { speakerFinished() }
        }

        let uiLang = L10n.language
        let request = SpeechBridge.Request(mode: settings.mode.rawValue, lang: settings.lang.rawValue, uiLang: uiLang,
                                           photos: prepared.count, course: course?.id ?? "")
        let prompt = bridge.buildPrompt(request)
        // read aloud only once a second model has looked at it
        let checking = settings.doubleCheck && settings.tier == .smart && prompt.check
        guard let stream = bridge.makeStream(fixedLang: prompt.lang, fallbackLang: uiLang, dictation: settings.dictation,
                                             codeVoice: settings.codeVoice.rawValue,
                                             simpleSymbols: settings.simpleSymbols,
                                             termVoice: settings.termVoice.rawValue, course: request.course) else {
            fail(L10n.t("errSpeechEngine"))
            return
        }
        let started = Date()
        var ticker = countSeconds("thinking", since: started)
        defer { ticker.cancel() }
        var firstText = true
        var draft = ""
        var checked = false                          // a second model had its say
        var whole: GeminiResult?                     // all of a first answer that is being checked
        let thumbnail = photo
        let images = prepared.map { $0.jpeg.base64EncodedString() }
        do {
            let result = try await gemini.ask(apiKey: apiKey, route: settings.tier == .smart ? GeminiTier.smart : GeminiTier.fast,
                                              system: prompt.system, prompt: prompt.user, imagesBase64: images,
                                              compute: prompt.compute, canRestart: checking,
                                              onAsk: { [weak self] model in
                guard let self else { return }
                firstText = true                 // (also when the first one stopped in the middle)
                ticker.cancel()
                ticker = self.countSeconds("thinkingAlso", since: started, ["model": Self.prettyModel(model)])
            }) { [weak self] full, delta in
                guard let self else { return }
                if firstText {
                    firstText = false
                    ticker.cancel()
                    self.status = L10n.t("writing")
                }
                self.answerMarkdown = full
                if checking { draft = full } else { for piece in stream.push(delta) { self.say(piece, lang: stream.language) } }
            }
            ticker.cancel()
            if checking {
                draft = result.text
                if result.isWhole { whole = result }
                let check = AnswerCheck(client: gemini, bridge: bridge, apiKey: apiKey, request: request, images: images)
                let (text, outcome) = try await check.run(on: result) { [weak self] stage in
                    guard let self else { return }
                    ticker.cancel()
                    ticker = self.countSeconds(stage == .checking ? "checking" : "correcting", since: Date())
                    if stage == .checking { self.sayCue(L10n.t("cueChecking")) }
                }
                ticker.cancel()
                try Task.checkCancellation()
                checked = show(outcome)
                draft = ""
                answerMarkdown = text
                for piece in stream.push(text) { say(piece, lang: stream.language) }
            }
            for piece in stream.finish() { say(piece, lang: stream.language) }
            var notes: [String] = []
            if result.weak && settings.tier == .smart && !checked {
                warning = L10n.t("weakAnswer", ["model": Self.prettyModel(result.model)])
            } else if result.fellBack { notes.append(L10n.t("fellBackTo", ["model": Self.prettyModel(result.model)])) }
            // (a whole second answer may have taken the place of the draft that was cut)
            let cut = !result.isWhole && answerMarkdown == result.text
            if cut {
                notes.append(L10n.t(result.finishReason == "MAX_TOKENS" ? "truncated" : "interrupted"))
                sayAfterAnswer(L10n.t("cueCut")) // (heard too: half an answer must not pass for a whole one)
                answeredKeys = []                // a press on the buttons asks again instead of re-reading
                repeatsLeft = 0
            }
            note = notes.joined(separator: " ")
            let seconds = Date().timeIntervalSince(started)
            let locale = Locale(identifier: uiLang == "fr" ? "fr_FR" : "en_US")
            status = L10n.t("doneIn", [
                "s": seconds.formatted(.number.precision(.fractionLength(1)).locale(locale)),
                "model": Self.prettyModel(result.model),
            ])
            file(HistoryEntry(date: Date(), thumbnail: thumbnail, photoCount: prepared.count, markdown: answerMarkdown,
                              pieces: pieces, model: result.model, course: course?.name ?? "", warning: cut ? note : warning))
        } catch is CancellationError {
            // Replaced or stopped: whoever did it has set the status. Stopped during the second look:
            // the answer on the screen can still be read.
            keep(draft, of: number, in: stream)
            if let whole {
                // asked about another photo meanwhile: this answer is complete, it stays in the history
                let parts = number == answerNumber ? pieces
                    : (stream.push(whole.text) + stream.finish()).map { spoken($0, lang: stream.language) }
                file(HistoryEntry(date: Date(), thumbnail: thumbnail, photoCount: prepared.count, markdown: whole.text,
                                  pieces: parts, model: whole.model, course: course?.name ?? "", warning: L10n.t("checkNone")))
            } else if number == answerNumber {
                answeredKeys = []                // stopped in the middle: a press asks again, half of it isn't the answer
            }
            if !Task.isCancelled { ticker.cancel(); fail(L10n.t("errNetwork"), aloud: automatic || cue != nil) }
        } catch {
            ticker.cancel()
            if Task.isCancelled { keep(draft, of: number, in: stream); return }
            keep(draft, of: number, in: stream)
            answeredKeys = []                // a press on the buttons asks again instead of re-reading
            for piece in stream.finish() { say(piece, lang: stream.language, aloud: draft.isEmpty) }
            let reading = !pieces.isEmpty && draft.isEmpty
            repeatsLeft = 0                  // half an answer isn't read again by itself
            if reading { sayAfterAnswer(L10n.t("cueCut")) }
            fail(message(for: error), aloud: !reading && (automatic || cue != nil))
        }
    }

    /// The status, with the seconds that go by.
    private func countSeconds(_ key: String, since start: Date, _ values: [String: String] = [:]) -> Task<Void, Never> {
        Task { [weak self] in
            while !Task.isCancelled {
                self?.status = L10n.t(key, values.merging(["s": "\(Int(Date().timeIntervalSince(start)))"]) { $1 })
                try? await Task.sleep(nanoseconds: 1_000_000_000)
            }
        }
    }

    /// Says what became of the answer; false when nobody could check it.
    private func show(_ outcome: CheckOutcome) -> Bool {
        switch outcome {
        case .confirmed(let model): checkedNote = L10n.t("checkConfirmed", ["model": Self.prettyModel(model)])
        case .corrected(let model): checkedNote = L10n.t("checkCorrected", ["model": Self.prettyModel(model)])
        case .doubtful: warning = L10n.t("checkDoubtful")
        case .unchecked:
            warning = L10n.t("checkNone")
            return false
        }
        return true
    }

    /// An answer that was never read aloud: its pieces are there for the play button.
    private func keep(_ draft: String, of number: Int, in stream: SpeechStream) {
        guard !draft.isEmpty, number == answerNumber, pieces.isEmpty else { return }
        warning = L10n.t("checkNone")
        for piece in stream.push(draft) + stream.finish() { say(piece, lang: stream.language, aloud: false) }
    }

    private func file(_ entry: HistoryEntry) {
        history.insert(entry, at: 0)
        if history.count > 20 { history.removeLast() }
    }

    private func spoken(_ piece: SpeechPart, lang: String) -> SpokenPiece {
        nextPieceID += 1
        return SpokenPiece(id: nextPieceID, markdown: piece.markdown, text: piece.text, lang: lang, slow: piece.slow,
                           pause: piece.pause, segments: piece.segments, asides: piece.asides)
    }

    private func say(_ piece: SpeechPart, lang: String, aloud: Bool = true) {
        let item = spoken(piece, lang: lang)
        pieces.append(item)
        if aloud { speak([item]) }
    }

    /// Something to know about the answer, heard after it, even when the answer still waits for headphones.
    private func sayAfterAnswer(_ text: String) {
        nextPieceID += 1
        speak([SpokenPiece(id: nextPieceID, markdown: "", text: text, lang: L10n.language)])
    }

    /// A word to confirm a button press ("Last 2 photos") while the answer is on its way.
    private func sayCue(_ text: String) {
        guard canSpeak else { return }
        nextPieceID += 1
        speaker.speak(SpokenPiece(id: nextPieceID, markdown: "", text: text, lang: L10n.language))
    }

    // MARK: earbud, ring and lock-screen buttons

    /// What 1, 2 or 3 presses were set to do (Settings › buttons). Only the play/pause button
    /// ("toggle"), next and previous can be changed: a lone "play" or "pause" comes from AirPods
    /// put in or taken out, or from the lock screen, and always just plays or pauses.
    func handlePresses(_ count: Int, kind: RemoteControl.Kind = .toggle) {
        // (earbuds that just went away: their last touch must not start the sound on the iPhone)
        audio.refreshRoute()
        if !audio.isPrivateOutput && headphones.pressIsTheLoss() { return }
        let action = kind == .toggle || count > 1 ? settings.pressAction(count) : .usual
        switch action {
        case .back: goBack()
        case .forward: skipAhead()
        case .playPause: usualPresses(1, kind: .toggle)
        case .usual: usualPresses(count, kind: kind)
        case .nothing: break
        }
    }

    /// Once: pause or resume; with nothing being read, answer the newest photo (or read its answer
    /// again if it was just answered). Twice or three times: the last 2 or 3 photos together.
    /// A "pause" only pauses and a "play" only plays: AirPods taken out send pause, put back in
    /// send play, and that play must not pause the reading that resumed as they connected.
    private func usualPresses(_ count: Int, kind: RemoteControl.Kind) {
        if grouper.isGathering {
            if count >= 2 {
                grouper.cancel()                 // the presses say how many photos: they decide
            } else if !(speaker.isSpeaking || speaker.isPaused) {
                if kind != .pause { grouper.flush() }    // send the group now, without waiting
                return                           // (AirPods taken out send "pause": that doesn't send it)
            }
        }
        if count <= 1 {
            switch kind {
            case .pause:
                if speaker.heldByInterruption {  // (a call has the sound: it won't go on by itself afterwards)
                    speaker.stayPaused()
                    headphones.paused(sentAlone: true)
                    quietWhilePaused()
                    return
                }
                // (already paused because they went away: that stays so, and it goes on when they're back)
                if speaker.isSpeaking && !speaker.isPaused {
                    togglePause()
                    headphones.paused(sentAlone: true)
                }
                return
            case .play:
                // (put back in: the reading goes on in a moment, when they can be heard)
                if returning != nil && pausedByDisconnect && settings.resumeOnReconnect { return }
                if speaker.isPaused { togglePause(); return }
                if speaker.isSpeaking { return }
            case .toggle:
                // (pressed to go on, and the headphones were faster)
                if speaker.isSpeaking && !speaker.isPaused && headphones.pressWasToGoOn() { return }
                if speaker.isSpeaking || speaker.isPaused {
                    togglePause()
                    if speaker.isPaused { headphones.paused(sentAlone: false) }
                    return
                }
            }
            // still writing the answer, or waiting for headphones: nothing to start yet
            if job != nil || busy || !pendingSpeech.isEmpty { return }
            // a group of photos came in during the last answer and waited: answer all of it
            if !waitingGroup.isEmpty {
                let group = waitingGroup
                waitingGroup = []
                let cue = L10n.t("cueMany", ["n": "\(group.count)"])
                run { [weak self] in await self?.answer(photos: group, automatic: false, cue: cue) }
                return
            }
        }
        Task { await self.answerLatestPhotos(min(max(count, 1), 3), fromButton: true) }
    }

    /// A volume button (or an earbud's volume tap) while an answer is read or paused: true when it
    /// was used, and the volume is then put back. Otherwise it just changes the volume.
    private func volumePressed(_ direction: VolumeButtons.Direction) -> Bool {
        let action = direction == .up ? settings.volumeUp : settings.volumeDown
        guard action != .usual, action != .nothing, speaker.isSpeaking || speaker.isPaused, canSpeak else { return false }
        switch action {
        case .back: goBack()
        case .forward: skipAhead()
        case .playPause: togglePause()
        case .usual, .nothing: break
        }
        return true
    }

    private func refreshNowPlaying() {
        guard remote.enabled else { return }
        let playing = speaker.isSpeaking && !speaker.isPaused
        let detail: String
        if speaker.isPaused { detail = L10n.t("npPaused") }
        else if speaker.isSpeaking { detail = L10n.t("npReading") }
        else if busy || job != nil { detail = L10n.t("npThinking") }
        else { detail = L10n.t("npIdle") }
        let shown = "\(playing)|\(detail)"
        guard shown != nowPlayingShown else { return }
        nowPlayingShown = shown
        remote.showNowPlaying(title: L10n.t("appName"), detail: detail, playing: playing)
    }

    // MARK: speaking only through headphones, earbuds or glasses

    /// True when audio would go to headphones, earbuds, glasses or another Bluetooth/wired
    /// device — or when the person allowed the iPhone speaker in Settings (not by itself after
    /// headphones went away: then only once they press play).
    var canSpeak: Bool {
        audio.refreshRoute()
        return headphones.mayPlay(isPrivate: audio.isPrivateOutput, speakerAllowed: settings.allowSpeaker)
    }

    /// Speaks now if allowed; otherwise keeps the pieces until headphones are connected.
    private func speak(_ list: [SpokenPiece]) {
        guard !list.isEmpty else { return }
        // A paused reading takes them in, headphones or not: they come after the rest of it.
        if speaker.isPaused && pendingSpeech.isEmpty {
            for piece in list { speaker.speak(piece) }
            return
        }
        // (headphones that just connected can't be heard yet: a new reading starts in a moment, with its first words)
        if canSpeak && (returning == nil || speaker.isSpeaking) {
            // Pieces still waiting (if recent) go first: a sentence arriving just as headphones
            // connect must not jump ahead of them.
            let fresh = pendingIsFresh
            let toSay = (fresh ? pendingSpeech : []) + list
            pendingSpeech = []
            pendingSince = nil
            headphoneNote = ""
            for piece in toSay { speaker.speak(piece) }
            releaseHold()
        } else {
            if pendingSince == nil { pendingSince = Date() }
            pendingSpeech.append(contentsOf: list)
            headphoneNote = waitingNote("needHeadphones")
            holdForHeadphones()
        }
    }

    /// What waits for headphones is still worth reading: recent, or an answer still being written.
    private var pendingIsFresh: Bool {
        guard let since = pendingSince else { return false }
        return busy || Date().timeIntervalSince(since) < settings.headphonesWait
    }

    /// A call or Siri took the sound, or gave it back: the reading waits, then goes on.
    private func interrupted(_ what: AudioSessionManager.Interruption) {
        switch what {
        case .began:
            speaker.interrupt()
        case .ended(resume: false):
            speaker.stayPaused()
            quietWhilePaused()
        case .ended(resume: true), .back:
            guard speaker.heldByInterruption else { return }
            if canSpeak {
                speaker.resume()
            } else {                             // the headphones went away meanwhile
                speaker.stayPaused()
                pausedByDisconnect = true
                pauseUntilHeadphones()
            }
        }
    }

    private func privateOutputChanged(_ isPrivate: Bool) {
        returning?.cancel()
        returning = nil
        if isPrivate {
            headphones.cameBack()
            returning = Task { [weak self] in
                try? await Task.sleep(nanoseconds: UInt64(HeadphoneWatch.settle * 1_000_000_000))
                guard let self, !Task.isCancelled else { return }
                self.returning = nil
                self.audio.refreshRoute()
                if self.audio.isPrivateOutput { self.headphonesAreBack() }   // (gone again: that is reported too)
            }
        } else {
            // Disconnected: pause at once, even when the iPhone speaker is allowed.
            if speaker.isPaused && !speaker.heldByInterruption && headphones.pauseWasTheLoss() { pausedByDisconnect = true }
            headphones.wentAway()
            if speaker.isSpeaking || speaker.isPaused { pauseUntilHeadphones() }
        }
    }

    /// Headphones or glasses are back: the reading they interrupted goes on from a few words before
    /// the place where it stopped, then what came in meanwhile (if it's recent).
    private func headphonesAreBack() {
        // (also when they went away during a call; if the call isn't over, the reading goes on after it)
        if pausedByDisconnect && settings.resumeOnReconnect && speaker.isPaused {
            headphones.wentOn()
            speaker.resume(back: HeadphoneWatch.wordsBack)
        }
        pausedByDisconnect = false
        let waiting = pendingSpeech
        let fresh = pendingIsFresh
        pendingSpeech = []
        pendingSince = nil
        headphoneNote = ""
        if fresh && !waiting.isEmpty {
            headphones.wentOn()
            speak(waiting)
        } else { releaseHold() }
    }

    /// Why nothing is heard, and how to hear it on the iPhone when its speaker is allowed.
    private func waitingNote(_ key: String) -> String {
        L10n.t(key) + (settings.allowSpeaker ? " " + L10n.t("playHere") : "")
    }

    /// Pauses the reading (mid-word) until headphones are back; a reading already paused by a press
    /// stays paused and doesn't resume by itself.
    private func pauseUntilHeadphones() {
        if speaker.isSpeaking && !speaker.isPaused {
            speaker.pauseNow()
            pausedByDisconnect = true
        }
        if pausedByDisconnect { headphoneNote = waitingNote("pausedNoHeadphones") }
        holdForHeadphones()
    }

    /// "Also speak through the iPhone speaker" was just turned off.
    private func speakerNoLongerAllowed() {
        audio.refreshRoute()
        if !audio.isPrivateOutput && speaker.isSpeaking && !speaker.isPaused { pauseUntilHeadphones() }
    }

    /// Keeps the app running while an answer waits for headphones (Settings › resume if back
    /// within, at most), so
    /// it notices them even when it was started by Siri or is in the background. After that, a
    /// paused reading stays paused (a press resumes it).
    private func holdForHeadphones() {
        audio.startKeepAlive()
        holdTimer?.cancel()
        let nanos = UInt64(settings.headphonesWait * 1_000_000_000)
        holdTimer = Task { [weak self] in
            try? await Task.sleep(nanoseconds: nanos)
            guard let self, !Task.isCancelled else { return }
            // still being written: its beginning is not dropped while the rest arrives
            if self.busy && !self.pendingSpeech.isEmpty { self.holdForHeadphones(); return }
            self.pendingSpeech = []
            self.pendingSince = nil
            self.pausedByDisconnect = false
            self.headphoneNote = ""
            self.releaseHold()               // (a reading that stays paused goes quiet)
        }
    }

    private func releaseHold() {
        guard let timer = holdTimer else { return }
        timer.cancel()
        holdTimer = nil
        stopKeepAliveIfUnused()
        // A reading paused by a press stays quiet: earbuds that just came back (or never left)
        // must not find the silent loop playing again.
        quietWhilePaused()
    }

    // MARK: playback controls

    /// Play/pause on screen. With only the iPhone speaker there (and not allowed), resuming waits
    /// for headphones instead.
    func togglePause() {
        if speaker.isPaused { headphones.askedToPlay() }
        if speaker.isPaused && !canSpeak {
            pausedByDisconnect = true
            pauseUntilHeadphones()
            return
        }
        pausedByDisconnect = false
        headphoneNote = ""
        speaker.togglePause()
        quietWhilePaused()
    }

    /// "Pause or resume", asked with Siri or a shortcut. Siri takes the sound to listen, which pauses the
    /// reading: it was being read, so it is a pause that is asked.
    func pauseOrResumeAsked() {
        // (held for longer: a video that took the sound and never said it was over; then it is to go on)
        guard speaker.heldJustNow() else { togglePause(); return }
        speaker.stayPaused()
        pausedByDisconnect = false
        quietWhilePaused()
    }

    /// A reading paused by a press: nothing plays any more, not even the silent loop that keeps
    /// Listening ready, so earbuds see the audio as paused and can be switched off. A press, the
    /// lock screen or the app resumes it. Kept running instead: Glasses mode (the glasses' photos
    /// keep coming), a reading waiting for headphones to come back, and an answer still being written
    /// (iOS would suspend the app before the end of it).
    private func quietWhilePaused() {
        guard speaker.isPaused, !pausedByDisconnect, holdTimer == nil, !settings.glassesMode, job == nil, !busy else { return }
        audio.rest()
    }

    /// Goes back a few words (Settings › go back by) and reads on from there; pressed again, further
    /// back. With nothing being read, reads the end of the last answer again.
    func goBack() {
        headphones.askedToPlay()
        guard canSpeak else {
            if speaker.isPaused { pausedByDisconnect = true; pauseUntilHeadphones() }
            return
        }
        if speaker.jump(words: -settings.wordStep) {
            pausedByDisconnect = false
            if !busy { dropRepeatTimer() }
        }
    }

    /// Skips ahead a few words.
    func skipAhead() {
        headphones.askedToPlay()
        guard canSpeak, speaker.isSpeaking else { return }
        pausedByDisconnect = false
        speaker.jump(words: settings.wordStep)
    }

    func stopAll() {
        let working = job != nil || busy         // (from the moment the photo is being prepared)
        job?.cancel()
        job = nil
        queue = []
        pendingSpeech = []
        pendingSince = nil
        cancelRepeat()
        speaker.stop()
        pausedByDisconnect = false
        headphoneNote = ""
        releaseHold()
        if working { status = L10n.t("stopped") }
    }

    /// `asked`: with the button on screen; otherwise, after headphones went away, it waits for them.
    func replay(_ list: [SpokenPiece]? = nil, asked: Bool = true) {
        if asked { headphones.askedToPlay() }
        speaker.stop()
        pausedByDisconnect = false
        pendingSpeech = []
        pendingSince = nil
        headphoneNote = ""
        dropRepeatTimer()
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
            guard let self, !Task.isCancelled else { return }
            self.repeatTask = nil
            guard !self.busy, !self.speaker.isSpeaking, !self.speaker.isPaused, self.canSpeak else { return }
            let lang = list.first?.lang ?? L10n.language
            self.nextPieceID += 1
            let cue = SpokenPiece(id: self.nextPieceID, markdown: "", text: lang == "fr" ? "Je relis." : "Reading it again.", lang: lang)
            // Like a dictation: written down slowly the first time, read again at the normal pace to check.
            self.speak([cue] + list.map(\.atNormalPace))
        }
    }

    private func dropRepeatTimer() {
        repeatTask?.cancel()
        repeatTask = nil
    }

    private func cancelRepeat() {
        dropRepeatTimer()
        repeatsLeft = 0
    }

    /// Reads a short sentence in the given language (the voice test in Settings).
    func testVoice(lang: String) {
        headphones.askedToPlay()
        guard let bridge else { return }
        let saved = L10n.language
        L10n.language = lang
        let sentence = L10n.t("testSentence")
        L10n.language = saved
        cancelRepeat()
        speaker.stop()
        nextPieceID += 1
        let piece = SpokenPiece(id: nextPieceID, markdown: sentence, text: bridge.toSpeakable(sentence, lang: lang), lang: lang)
        if canSpeak { speaker.speak(piece) } else { headphoneNote = L10n.t("needHeadphones") }
    }

    /// Reads a line of code the way "Voice for code" is set (the sample in Settings), in the app's language.
    func testCodeVoice() {
        headphones.askedToPlay()
        guard let bridge else { return }
        let lang = L10n.language == "fr" ? "fr" : "en"
        let sample = "```javascript\ndocument.getElementById(\"titre\").style.color = \"red\"; // le titre en rouge\n```"
        cancelRepeat()
        speaker.stop()
        guard canSpeak else { headphoneNote = L10n.t("needHeadphones"); return }
        for part in bridge.pieces(of: sample, lang: lang, codeVoice: settings.codeVoice.rawValue) {
            nextPieceID += 1
            speaker.speak(SpokenPiece(id: nextPieceID, markdown: part.markdown, text: part.text, lang: lang, segments: part.segments, asides: part.asides))
        }
    }

    // MARK: messages

    /// `aloud`: the photo was answered by itself or by a button, so nobody may be looking at the screen.
    private func fail(_ text: String, aloud: Bool = false) {
        errorText = text
        status = ""
        if aloud { sayCue(L10n.t("cueFailed")) }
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
        if parts.count == 1 { return "Gemini \(parts[0].prefix(1).uppercased() + parts[0].dropFirst())" }     // gemini-helium
        guard let version = parts.first, version.first?.isNumber == true else { return id }
        let rest = parts.dropFirst().map { $0.prefix(1).uppercased() + $0.dropFirst() }.joined(separator: "-")
        return "Gemini \(version) \(rest)"
    }
}
