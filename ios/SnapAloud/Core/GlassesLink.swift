import Foundation
import UIKit
import MWDATCore
import MWDATCamera

/// Ray-Ban Meta / Oakley Meta glasses through Meta's Wearables Device Access Toolkit (1.0.1).
///
/// While Glasses mode is on, every photo taken with the glasses' capture button is delivered
/// straight to this app ("photos the wearer takes with the shutter button on the glasses arrive
/// on the same publisher as the ones your app requests"), with no wait for the Meta AI app to
/// import it.
///
/// Needs: the glasses paired in the Meta AI app, Developer Mode turned on for them there, and
/// this app registered once (the Meta AI app opens, asks, then comes back here by URL).
/// The sequence follows Meta's BirdSpotter sample: session → camera → a small video stream to
/// wake the sensor ("Photo.start() on a cold camera sits at starting forever") → photo started →
/// stream put down (stills and frames compete for the sensor).
@MainActor
final class GlassesLink: ObservableObject {
    enum Phase: Equatable {
        case unavailable      // SDK could not start, or the Meta AI app is missing
        case notRegistered    // "Connect my glasses" needed, once
        case registering
        case idle             // connected to Meta AI, Glasses mode off
        case connecting
        case ready            // the capture button now sends photos here
    }

    @Published private(set) var phase: Phase = .unavailable
    @Published private(set) var deviceName = ""
    @Published private(set) var message = ""
    @Published private(set) var enabled = false
    /// Connected through the Meta AI app once: their card belongs on the main page, not in the options.
    var isSetUp: Bool { ![.unavailable, .notRegistered, .registering].contains(phase) }

    /// Each photo's bytes (JPEG or HEIC), on the main actor.
    var onPhoto: ((Data) -> Void)?

    private static var sdkConfigured = false
    private var registered = false
    private var session: DeviceSession?
    private var camera: Camera?
    private var tokens = ListenerTokenBag()
    private var sessionTasks: [Task<Void, Never>] = []
    private var registrationTask: Task<Void, Never>?
    private var retryTask: Task<Void, Never>?
    private var photoStartRequested = false
    private var streamReleased = false
    /// The photo capability has started at least once on the current camera.
    private var photoReady = false
    /// Fresh cameras tried since the photo capability last started (a stopped camera can't restart).
    private var cameraAttempts = 0

    /// Reads the MWDAT dictionary from Info.plist. Once per process, before any other SDK call.
    static func configureSDK() {
        guard !sdkConfigured else { return }
        do {
            try Wearables.configure()
            sdkConfigured = true
        } catch {
            NSLog("Glasses SDK not configured: %@", String(describing: error))
        }
    }

    init() {
        Self.configureSDK()
        guard Self.sdkConfigured else { return }
        let wearables = Wearables.shared
        apply(wearables.registrationState)
        registrationTask = Task { [weak self] in
            for await state in wearables.registrationStateStream() {
                self?.apply(state)
            }
        }
    }

    private func apply(_ state: RegistrationState) {
        registered = state == .registered
        switch state {
        case .registered:
            if [.unavailable, .notRegistered, .registering].contains(phase) { phase = .idle }
            // Glasses mode was on before registration was reported (at launch, or after
            // registering again): start now instead of waiting for a toggle.
            if enabled && session == nil { Task { [weak self] in await self?.start() } }
        case .registering:
            phase = .registering
        case .available:
            phase = .notRegistered
        case .unavailable:
            phase = .unavailable
        }
    }

    // MARK: registration

    /// Opens the Meta AI app so the person can let this app use their glasses.
    func register() async {
        guard Self.sdkConfigured else { return }
        message = ""
        do {
            try await Wearables.shared.startRegistration()
        } catch {
            message = Self.describe(error)
        }
    }

    func unregister() async {
        guard Self.sdkConfigured else { return }
        await setEnabled(false)
        do {
            try await Wearables.shared.startUnregistration()
        } catch {
            message = Self.describe(error)
        }
    }

    /// The Meta AI app comes back to this app with a URL at the end of registration.
    func handle(url: URL) {
        guard Self.sdkConfigured else { return }
        Task { _ = try? await Wearables.shared.handleUrl(url) }
    }

    // MARK: Glasses mode

    func setEnabled(_ on: Bool) async {
        enabled = on
        // The session is most reliable with the app on screen (Meta's guidance), so the screen
        // stays on while Glasses mode runs.
        UIApplication.shared.isIdleTimerDisabled = on
        if on {
            await start()
        } else {
            stop()
        }
    }

    /// Takes a photo with the glasses' camera from the app (the capture button works too).
    func capture() {
        guard phase == .ready else { return }
        camera?.photo.capturePhoto(resolution: .large, quality: .high)
    }

    private func start() async {
        guard Self.sdkConfigured, enabled, session == nil else { return }
        guard registered else {
            phase = .notRegistered
            UIApplication.shared.isIdleTimerDisabled = false     // nothing to keep the screen on for yet
            return
        }
        message = ""
        // Name the glasses. An AutoDeviceSelector made at this moment is still empty (it fills
        // asynchronously) and the session would fail noEligibleDevice every time — the reason
        // Meta's BirdSpotter sample names its device. Folded or out of range: try again shortly.
        let wearables = Wearables.shared
        guard let device = wearables.devices.first(where: { wearables.deviceForIdentifier($0)?.linkState == .connected }) else {
            phase = .connecting
            scheduleRetry()
            return
        }
        // The camera permission is granted inside the Meta AI app (checked now that the glasses
        // are connected: without them the check itself fails).
        do {
            if try await wearables.checkPermissionStatus(.camera) != .granted {
                let status = try await wearables.requestPermission(.camera)
                if status != .granted {
                    message = L10n.t("glassesPermission")
                    await setEnabled(false)
                    return
                }
            }
        } catch {
            NSLog("Glasses permission check: %@", Self.describe(error))
            phase = .connecting
            scheduleRetry()
            return
        }
        guard enabled, session == nil else { return }
        do {
            let session = try wearables.createSession(deviceSelector: SpecificDeviceSelector(device: device))
            self.session = session
            phase = .connecting
            UIApplication.shared.isIdleTimerDisabled = true
            // Take the streams before start(), so no early transition is missed.
            let states = session.stateStream()
            let errors = session.errorStream()
            sessionTasks.append(Task { [weak self] in
                for await state in states { self?.sessionChanged(state) }
                // The stream finished: the session is over even if .stopped was never delivered.
                if let self, self.session === session { self.sessionChanged(.stopped) }
            })
            sessionTasks.append(Task { [weak self] in
                for await error in errors { self?.message = error.description }
            })
            try session.start()
            if session.state == .started { sessionChanged(.started) }
            if session.state == .stopped { sessionChanged(.stopped) }
        } catch {
            message = Self.describe(error)
            teardown()
            scheduleRetry()
        }
    }

    private func sessionChanged(_ state: DeviceSessionState) {
        switch state {
        case .started:
            if let name = session?.device?.nameOrId(), !name.isEmpty { deviceName = name }
            // After a pause the camera is still attached; its photo capability may not announce
            // .started again, so show "ready" if it had started before.
            if camera == nil { attachCamera() } else if photoReady { phase = .ready }
        case .paused:
            phase = .connecting
        case .stopped:
            // Folding the glasses or taking them off stops the session; it never restarts by itself.
            teardown()
            if enabled {
                phase = .connecting
                scheduleRetry()
            } else {
                phase = registered ? .idle : .notRegistered
            }
        case .idle, .starting, .stopping:
            break
        }
    }

    private func attachCamera() {
        guard camera == nil, let session else { return }
        let config = StreamConfiguration(videoCodec: .hvc1, resolution: .low, frameRate: 7)
        let attached: Camera
        do {
            guard let made = try session.addCamera(config: config) else {
                message = L10n.t("glassesNoCamera")
                return
            }
            attached = made
        } catch {
            message = Self.describe(error)
            return
        }
        camera = attached
        let photo = attached.photo
        // Subscribe before anything starts: photos are never replayed. Events from a camera that
        // has since been replaced are ignored.
        photo.photoDataPublisher.listen { [weak self] capture in
            let bytes = capture.imageData
            Task { @MainActor in self?.onPhoto?(bytes) }
        }.store(in: tokens)
        photo.statePublisher.listen { [weak self] state in
            Task { @MainActor in
                guard let self, self.camera === attached else { return }
                self.photoChanged(state)
            }
        }.store(in: tokens)
        photo.errorPublisher.listen { [weak self] error in
            let text = error.description
            Task { @MainActor in self?.message = text }
        }.store(in: tokens)
        attached.stream.statePublisher.listen { [weak self] state in
            Task { @MainActor in
                guard let self, self.camera === attached else { return }
                self.streamChanged(state)
            }
        }.store(in: tokens)
        attached.stream.errorPublisher.listen { [weak self] error in
            let text = error.description
            Task { @MainActor in self?.message = text }
        }.store(in: tokens)
        // A cold camera never starts taking photos: a small video stream wakes the sensor first.
        attached.stream.start()
    }

    private func streamChanged(_ state: StreamState) {
        if state == .streaming, !photoStartRequested, let camera {
            photoStartRequested = true
            camera.photo.start()
        } else if state == .stopped, !streamReleased, camera != nil {
            cameraFailed()               // the wake-up stream ended before the photo capability started
        }
    }

    private func photoChanged(_ state: PhotoState) {
        switch state {
        case .started:
            phase = .ready
            message = ""
            photoReady = true
            cameraAttempts = 0
            // The frames have done their job: stills and frames compete for the sensor.
            if !streamReleased {
                streamReleased = true
                camera?.stream.stop()
            }
        case .stopped:
            photoReady = false
            if camera != nil { cameraFailed() }
        default:
            break
        }
    }

    /// The photo capability failed to start, or stopped. Meta's guide: a stopped camera is
    /// invalidated, so recovery goes through a fresh addCamera() — tried twice at most.
    private func cameraFailed() {
        guard enabled, let session else { return }
        phase = .connecting
        dropCamera()
        cameraAttempts += 1
        guard cameraAttempts <= 2 else {
            message = L10n.t("glassesNoCamera")
            return
        }
        // If the session is paused, sessionChanged(.started) attaches a camera when it resumes.
        guard session.state == .started else { return }
        Task { [weak self] in
            try? await Task.sleep(nanoseconds: 1_000_000_000)
            guard let self, self.enabled, self.session === session, self.camera == nil else { return }
            self.attachCamera()
        }
    }

    private func dropCamera() {
        camera?.stop()
        camera = nil
        let old = tokens
        tokens = ListenerTokenBag()
        Task { await old.cancelAll() }
        photoStartRequested = false
        streamReleased = false
        photoReady = false
    }

    private func stop() {
        retryTask?.cancel()
        retryTask = nil
        camera?.photo.stop()           // "Stop Photo before Camera"
        camera?.stream.stop()
        camera?.stop()
        session?.stop()
        teardown()
        phase = registered ? .idle : (Self.sdkConfigured ? .notRegistered : .unavailable)
    }

    private func teardown() {
        let old = tokens
        tokens = ListenerTokenBag()
        Task { await old.cancelAll() }
        for task in sessionTasks { task.cancel() }
        sessionTasks.removeAll()
        camera = nil
        session = nil
        photoStartRequested = false
        streamReleased = false
        photoReady = false
        cameraAttempts = 0
    }

    private func scheduleRetry() {
        retryTask?.cancel()
        retryTask = Task { [weak self] in
            try? await Task.sleep(nanoseconds: 8_000_000_000)
            guard let self, !Task.isCancelled, self.enabled, self.session == nil else { return }
            await self.start()
        }
    }

    static func describe(_ error: Error) -> String {
        if let dat = error as? any DatError { return dat.description }
        return error.localizedDescription
    }
}
