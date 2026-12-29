import AVFoundation
import Combine
import UIKit

/// Owns the audio session. While "Listening" is on, a loop of silence keeps the app running in
/// the background (UIBackgroundModes = audio) so a new photo is answered right away; it is never
/// heard. Audio follows the current route, so it plays in Bluetooth glasses or headphones when
/// they are connected.
///
/// While the earbud/ring buttons are on (`exclusive`), the session doesn't mix with other apps:
/// iOS sends button presses only to an app playing audio that way, so other apps' music pauses.
/// With the buttons off, the silent loop mixes with other audio and speech only ducks it.
///
/// A reading paused by a press stops the loop too (`rest`): no sound at all goes to the earbuds,
/// which then see the audio as paused and can be switched off. Earbuds stay busy only while
/// something is read, or while Listening waits for new photos with nothing to read.
@MainActor
final class AudioSessionManager: ObservableObject {
    static let shared = AudioSessionManager()

    @Published private(set) var routeName: String = ""
    @Published private(set) var isPrivateOutput = false
    /// When the audio route last changed (a device connected or disconnected): the volume that
    /// changes with it is the new device's, not a press of the volume buttons.
    private(set) var lastRouteChange = Date.distantPast
    /// Called after the audio route changes: true when headphones or glasses were just connected,
    /// false when they were just disconnected (the iPhone speaker would take over).
    var onPrivateOutputChange: ((Bool) -> Void)?
    /// A call, Siri or another app took the sound (`began`), gave it back (`ended`: true when the
    /// reading may go on by itself), or the app came back on screen, where iOS may have said nothing.
    enum Interruption: Equatable { case began, ended(resume: Bool), back }
    var onInterruption: ((Interruption) -> Void)?
    /// Something else has the sound: a reading can't start until the session is active again.
    private(set) var interrupted = false
    private var keepAlive: AVAudioPlayer?
    private(set) var listening = false
    private var speaking = false
    /// A reading is paused and nothing plays, not even the silent loop (see `rest`).
    private(set) var resting = false
    /// Don't mix with other apps' audio, so button presses come to this app.
    private(set) var exclusive = true
    private var observers: [NSObjectProtocol] = []
    /// The state last reported through onPrivateOutputChange. Kept apart from isPrivateOutput,
    /// which other code refreshes at any moment: comparing against that cached value could hide
    /// a disconnect that happened between the notification and its handling.
    private var reportedPrivate = false

    private init() {
        let center = NotificationCenter.default
        // Handled right here, on the main queue, not one turn later: when headphones disconnect,
        // speech must stop before the iPhone speaker plays any more of it.
        observers.append(center.addObserver(forName: AVAudioSession.routeChangeNotification, object: nil, queue: .main) { [weak self] _ in
            if Thread.isMainThread {
                MainActor.assumeIsolated {
                    self?.lastRouteChange = Date()
                    self?.routeMayHaveChanged()
                    self?.keepLoopAfterRouteChange()
                }
            } else {
                Task { @MainActor in
                    self?.lastRouteChange = Date()
                    self?.routeMayHaveChanged()
                    self?.keepLoopAfterRouteChange()
                }
            }
        })
        // Back from the background (or from Siri): the route may have changed while suspended.
        observers.append(center.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in
            Task { @MainActor in
                guard let self else { return }
                self.routeMayHaveChanged()
                // iOS doesn't always say that a call or another app's sound has ended: the silent loop
                // starts again here, or Listening would look on while nothing keeps it running.
                if self.listening, !self.resting, !self.speaking, self.keepAlive?.isPlaying != true { self.startKeepAlive() }
                self.onInterruption?(.back)
            }
        })
        observers.append(center.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] note in
            let raw = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt ?? 0
            let ended = AVAudioSession.InterruptionType(rawValue: raw) == .ended
            let options = AVAudioSession.InterruptionOptions(rawValue: note.userInfo?[AVAudioSessionInterruptionOptionKey] as? UInt ?? 0)
            let reason = note.userInfo?[AVAudioSessionInterruptionReasonKey] as? UInt ?? 0
            Task { @MainActor in
                guard let self else { return }
                if ended {
                    self.interrupted = false
                    // After a call or Siri, start the silent loop again so listening continues
                    // (not while a paused reading keeps everything quiet).
                    if self.listening, !self.resting { self.startKeepAlive() }
                    self.onInterruption?(.ended(resume: options.contains(.shouldResume)))
                } else if reason == Self.routeGone {
                    self.keepLoopAfterRouteChange()      // (the route change itself pauses the reading)
                } else {
                    self.interrupted = true
                    self.onInterruption?(.began)
                }
            }
        })
        refreshRoute()
        reportedPrivate = isPrivateOutput
    }

    /// AVAudioSession.InterruptionReason.routeDisconnected: no "ended" ever follows it.
    private static let routeGone: UInt = 4

    /// iOS stops the silent loop when the headphones it played in go away, a moment after it says
    /// so: it starts again, or Listening (and the wait for the headphones) would stop with it.
    private func keepLoopAfterRouteChange() {
        Task { [weak self] in
            for wait in [100, 600, 1_500] as [UInt64] {
                try? await Task.sleep(nanoseconds: wait * 1_000_000)
                guard let self, self.listening, !self.resting, !self.interrupted else { return }
                if self.keepAlive?.isPlaying != true { self.startKeepAlive() }
            }
        }
    }

    func refreshRoute() {
        let outputs = AVAudioSession.sharedInstance().currentRoute.outputs
        routeName = outputs.first?.portName ?? ""
        isPrivateOutput = Self.isPrivate(outputs.map(\.portType))
    }

    /// Re-reads the route and reports a switch between private and not private since the last report.
    func routeMayHaveChanged() {
        refreshRoute()
        guard reportedPrivate != isPrivateOutput else { return }
        reportedPrivate = isPrivateOutput
        onPrivateOutputChange?(isPrivateOutput)
    }

    /// Speech is allowed only through Bluetooth (glasses, earbuds, speaker, car), wired or USB
    /// earphones, or CarPlay. Not the iPhone's speaker or earpiece, and not AirPlay, HDMI or a
    /// line-out dock either: those are loudspeakers in the room.
    nonisolated static func isPrivate(_ ports: [AVAudioSession.Port]) -> Bool {
        let allowed: Set<AVAudioSession.Port> = [.bluetoothA2DP, .bluetoothHFP, .bluetoothLE, .headphones, .usbAudio, .carAudio]
        return !ports.isEmpty && ports.allSatisfy { allowed.contains($0) }
    }

    /// True when audio goes to Bluetooth (glasses, earbuds) rather than the phone's speaker.
    var isBluetooth: Bool {
        AVAudioSession.sharedInstance().currentRoute.outputs.contains { output in
            [.bluetoothA2DP, .bluetoothHFP, .bluetoothLE].contains(output.portType)
        }
    }

    func setExclusive(_ on: Bool) {
        guard on != exclusive else { return }
        exclusive = on
        if speaking { configure(forSpeech: true) } else if listening { configure(forSpeech: false) }
    }

    /// False when the session can't be active now (a call has the sound).
    @discardableResult
    private func configure(forSpeech: Bool) -> Bool {
        let session = AVAudioSession.sharedInstance()
        var active = true
        do {
            if forSpeech {
                try session.setCategory(.playback, mode: .spokenAudio,
                                        options: exclusive ? [] : [.duckOthers, .interruptSpokenAudioAndMixWithOthers])
            } else {
                try session.setCategory(.playback, mode: .default, options: exclusive ? [] : [.mixWithOthers])
            }
            try session.setActive(true)
            interrupted = false
        } catch {
            active = false
            NSLog("Audio session error: %@", error.localizedDescription)
        }
        refreshRoute()
        return active
    }

    func startKeepAlive() {
        listening = true
        resting = false
        if !speaking { configure(forSpeech: false) }
        if keepAlive == nil {
            keepAlive = try? AVAudioPlayer(data: Self.silence())
            keepAlive?.numberOfLoops = -1
            keepAlive?.volume = 1          // the samples are silent; volume only keeps the loop "real"
            keepAlive?.prepareToPlay()
        }
        keepAlive?.play()
    }

    func stopKeepAlive() {
        listening = false
        keepAlive?.stop()
        keepAlive = nil
        if !speaking {
            try? AVAudioSession.sharedInstance().setActive(false, options: [.notifyOthersOnDeactivation])
        }
    }

    /// False when something else has the sound (a call): the reading has to wait.
    @discardableResult
    func beginSpeech() -> Bool {
        speaking = true
        resting = false
        let active = configure(forSpeech: true)
        if listening { keepAlive?.play() }      // (after a pause that stopped it)
        return active || !interrupted
    }

    /// A reading paused by a press: the silent loop stops too, so nothing at all plays and earbuds
    /// see the audio as paused (their own long press can then switch them off). The session stays
    /// active and Snap Aloud stays the app that gets the presses: iOS may suspend it meanwhile,
    /// and a press wakes it to go on. Reading again (beginSpeech) starts the loop again.
    func rest() {
        guard speaking else { return }
        resting = true
        keepAlive?.pause()
    }

    func endSpeech() {
        speaking = false
        resting = false
        if listening {
            configure(forSpeech: false)
            keepAlive?.play()
        } else {
            try? AVAudioSession.sharedInstance().setActive(false, options: [.notifyOthersOnDeactivation])
        }
    }

    /// One second of silence as a 16-bit mono WAV.
    static func silence(seconds: Double = 1, sampleRate: Int = 8_000) -> Data {
        let samples = Int(Double(sampleRate) * seconds)
        var data = Data()
        func append32(_ v: UInt32) { var x = v.littleEndian; data.append(Data(bytes: &x, count: 4)) }
        func append16(_ v: UInt16) { var x = v.littleEndian; data.append(Data(bytes: &x, count: 2)) }
        data.append(contentsOf: Array("RIFF".utf8)); append32(UInt32(36 + samples * 2))
        data.append(contentsOf: Array("WAVE".utf8)); data.append(contentsOf: Array("fmt ".utf8))
        append32(16); append16(1); append16(1); append32(UInt32(sampleRate)); append32(UInt32(sampleRate * 2))
        append16(2); append16(16)
        data.append(contentsOf: Array("data".utf8)); append32(UInt32(samples * 2))
        data.append(Data(count: samples * 2))
        return data
    }
}
