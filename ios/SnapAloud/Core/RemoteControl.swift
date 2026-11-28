import MediaPlayer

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
    /// 1, 2 or 3 presses.
    var onPresses: ((Int) -> Void)?
    private(set) var enabled = false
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
            let weights: [(MPRemoteCommand, Int)] = [
                (center.togglePlayPauseCommand, 1), (center.playCommand, 1), (center.pauseCommand, 1),
                (center.nextTrackCommand, 2), (center.previousTrackCommand, 3),
            ]
            for (command, weight) in weights {
                command.isEnabled = true
                let target = command.addTarget { [weak self] _ in
                    Task { @MainActor in self?.press(weight) }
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
            absorbing = false
            MPNowPlayingInfoCenter.default().nowPlayingInfo = nil
        }
    }

    /// One press worth `weight` presses.
    func press(_ weight: Int) {
        guard weight > 0 else { return }
        timer?.cancel()
        if absorbing {
            // more presses right after a full count of 3: part of the same gesture, ignored
            settle()
            return
        }
        count = min(3, count + weight)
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
        timer = nil
        if total > 0 { onPresses?(total) }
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
