import MediaPlayer
import UIKit

/// Presses from earbuds (AirPods squeezes or taps), a Bluetooth ring or remote in its music mode,
/// the glasses' touchpad or the lock screen. iOS sends them to the app that is playing audio; while
/// the buttons are on, Snap Aloud's audio doesn't mix with other apps so that app is Snap Aloud
/// (see AudioSessionManager.exclusive).
///
/// Presses are counted: play/pause counts 1, "next track" 2 (what iOS sends for an AirPods double
/// squeeze) and "previous track" 3 (a triple squeeze). Once no press has come for `window` seconds,
/// `onPresses` gets the total, at most 3.
@MainActor
final class RemoteControl {
    /// What a single press asked for. The lock screen and AirPods ear detection send "play" or
    /// "pause" (taking AirPods out pauses, putting them back plays); a ring's or earbud's
    /// play/pause button usually sends "toggle".
    enum Kind { case toggle, play, pause }

    /// 1, 2 or 3 presses, and the kind of the last one (what matters for a single press).
    var onPresses: ((Int, Kind) -> Void)?
    private var lastKind = Kind.toggle
    private(set) var enabled = false
    /// False: each press is handed over at once on its own (one press set to "go back": pressing
    /// again goes back further, it doesn't count as 2). "Next" still counts 2 and "previous" 3.
    var countsPresses = true
    /// Of 2 ("next") and 3 ("previous"), those set to skip ahead or go back: such a command is handed over at
    /// once, so that sending it again skips further.
    var atOnce: Set<Int> = []
    /// "Next" or "previous" is among the presses being counted.
    private var counted = false
    private let window: TimeInterval
    private var count = 0
    private var timer: Task<Void, Never>?
    private var targets: [(MPRemoteCommand, Any)] = []

    init(window: TimeInterval = 0.7) {
        self.window = window
    }

    func setEnabled(_ on: Bool) {
        guard on != enabled else { return }
        enabled = on
        let center = MPRemoteCommandCenter.shared()
        if on {
            let weights: [(MPRemoteCommand, Int, Kind)] = [
                (center.togglePlayPauseCommand, 1, .toggle), (center.playCommand, 1, .play), (center.pauseCommand, 1, .pause),
                (center.nextTrackCommand, 2, .toggle), (center.previousTrackCommand, 3, .toggle),
            ]
            for (command, weight, kind) in weights {
                command.isEnabled = true
                let target = command.addTarget { [weak self] _ in
                    Task { @MainActor in self?.press(weight, kind: kind) }
                    return .success
                }
                targets.append((command, target))
            }
            // Seconds-based skipping and seeking mean nothing here; without them the lock screen
            // shows the previous and next buttons.
            let unused: [MPRemoteCommand] = [center.skipForwardCommand, center.skipBackwardCommand,
                                             center.seekForwardCommand, center.seekBackwardCommand,
                                             center.changePlaybackPositionCommand]
            for command in unused { command.isEnabled = false }
        } else {
            for (command, target) in targets {
                command.removeTarget(target)
                command.isEnabled = false
            }
            targets = []
            timer?.cancel()
            timer = nil
            count = 0
            counted = false
            absorbing = false
            MPNowPlayingInfoCenter.default().nowPlayingInfo = nil
        }
    }

    /// A press can wake the app from the background, where nothing kept it running (a paused
    /// reading plays no sound at all): it stays awake while the presses are counted and the
    /// reading starts again.
    private var awake: UIBackgroundTaskIdentifier = .invalid
    private var sleepTimer: Task<Void, Never>?

    private func stayAwake() {
        sleepTimer?.cancel()
        if awake == .invalid {
            awake = UIApplication.shared.beginBackgroundTask(withName: "Snap Aloud button press") { [weak self] in
                MainActor.assumeIsolated { self?.letSleep() }
            }
        }
        sleepTimer = Task { [weak self] in
            try? await Task.sleep(nanoseconds: 5_000_000_000)
            guard !Task.isCancelled else { return }
            self?.letSleep()
        }
    }

    private func letSleep() {
        sleepTimer?.cancel()
        sleepTimer = nil
        guard awake != .invalid else { return }
        UIApplication.shared.endBackgroundTask(awake)
        awake = .invalid
    }

    /// One press worth `weight` presses.
    func press(_ weight: Int, kind: Kind = .toggle) {
        guard weight > 0 else { return }
        stayAwake()
        if !countsPresses {
            onPresses?(min(weight, 3), kind)
            return
        }
        if weight > 1 && atOnce.contains(weight) {
            timer?.cancel()
            absorbing = false
            fire()                               // (a press still being counted came first)
            onPresses?(weight, kind)
            return
        }
        timer?.cancel()
        if absorbing {
            // more presses right after a full count of 3: part of the same gesture, ignored
            settle()
            return
        }
        lastKind = kind
        // (they are whole gestures already: "next" sent twice isn't 3 presses)
        if weight > 1 { counted = true }
        count = counted ? max(count, min(3, weight)) : min(3, count + weight)
        if count >= 3 {
            fire()
            absorbing = true
            settle()
            return
        }
        let wait = UInt64(window * 1_000_000_000)
        timer = Task { [weak self] in
            try? await Task.sleep(nanoseconds: wait)
            guard !Task.isCancelled else { return }
            self?.fire()
        }
    }

    /// After 3 presses, presses keep being ignored until none has come for `window` seconds.
    private var absorbing = false

    private func settle() {
        let wait = UInt64(window * 1_000_000_000)
        timer = Task { [weak self] in
            try? await Task.sleep(nanoseconds: wait)
            guard !Task.isCancelled else { return }
            self?.absorbing = false
            self?.timer = nil
        }
    }

    private func fire() {
        let total = count
        count = 0
        counted = false
        timer = nil
        if total > 0 { onPresses?(total, lastKind) }
    }

    /// What the lock screen and Control Center show. `playing` decides whether the button there
    /// (and an AirPods press) is "pause" or "play"; both count as one press.
    func showNowPlaying(title: String, detail: String, playing: Bool) {
        guard enabled else { return }
        MPNowPlayingInfoCenter.default().nowPlayingInfo = [
            MPMediaItemPropertyTitle: title,
            MPMediaItemPropertyArtist: detail,
            MPNowPlayingInfoPropertyPlaybackRate: playing ? 1.0 : 0.0,
            MPNowPlayingInfoPropertyMediaType: MPNowPlayingInfoMediaType.audio.rawValue,
        ]
    }
}
