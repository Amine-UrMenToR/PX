import AVFoundation
import MediaPlayer
import UIKit

/// The volume buttons — the iPhone's own, and the volume taps of earbuds (one tap on many models) —
/// as reading controls. iOS has no button event for them: the app sees the volume change, acts,
/// and puts the volume back where it was.
///
/// Limits: the volume is only seen while the app's audio is active (Listening, Glasses mode or a
/// reading); at full volume "up" changes nothing and at zero "down" changes nothing, so after an
/// action the volume is put back no higher than one step below the top and no lower than one step
/// above zero. A change in the first moments after headphones connect or disconnect is the new
/// device's own volume, not a press, and is ignored.
@MainActor
final class VolumeButtons {
    enum Direction { case up, down }

    /// A press: true when it was used (the volume is then put back).
    var onPress: ((Direction) -> Bool)?

    private(set) var enabled = false
    private var observation: NSKeyValueObservation?
    private var last: Float = 0
    /// The level the app is putting back: the change that brings it there is not a press.
    private var restoring: Float?
    private var restoringSince = Date.distantPast
    /// Off screen: the only way an app can set the volume is the slider inside one of these.
    private lazy var volumeView = MPVolumeView(frame: CGRect(x: -1000, y: -1000, width: 100, height: 40))

    /// One step of the volume buttons.
    nonisolated static let step: Float = 1.0 / 16

    func setEnabled(_ on: Bool) {
        guard on != enabled else { return }
        enabled = on
        if on {
            let session = AVAudioSession.sharedInstance()
            last = session.outputVolume
            observation = session.observe(\.outputVolume, options: [.new]) { [weak self] _, change in
                guard let value = change.newValue else { return }
                Task { @MainActor in self?.changed(to: value) }
            }
        } else {
            observation?.invalidate()
            observation = nil
            restoring = nil
        }
    }

    private func changed(to value: Float) {
        let previous = last
        last = value
        if let target = restoring {
            if abs(value - target) < 0.01 || Date().timeIntervalSince(restoringSince) > 1 { restoring = nil }
            if abs(value - target) < 0.01 { return }
        }
        // a new device's own volume, not a press
        if Date().timeIntervalSince(AudioSessionManager.shared.lastRouteChange) < 1.5 { return }
        guard let direction = Self.direction(from: previous, to: value) else { return }
        if onPress?(direction) == true { putBack(previous) }
    }

    /// A press up or down, or nil for a change that isn't one step (a new device, a slider).
    nonisolated static func direction(from old: Float, to new: Float) -> Direction? {
        let delta = new - old
        guard abs(delta) > 0.02, abs(delta) < 0.1 else { return nil }
        return delta > 0 ? .up : .down
    }

    /// The level to put back after a press: where it was, kept a step away from the ends so the
    /// next press in either direction still changes it.
    nonisolated static func levelToPutBack(_ level: Float) -> Float {
        min(max(level, step), 1 - step)
    }

    private func putBack(_ level: Float) {
        let target = Self.levelToPutBack(level)
        if volumeView.superview == nil {
            let window = UIApplication.shared.connectedScenes
                .compactMap { ($0 as? UIWindowScene)?.windows.first }
                .first
            window?.addSubview(volumeView)
        }
        restoring = target
        restoringSince = Date()
        // (a moment later: a value set while the view is just being added is ignored)
        let view = volumeView
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.05) {
            guard let slider = view.subviews.compactMap({ $0 as? UISlider }).first else { return }
            slider.setValue(target, animated: false)
            slider.sendActions(for: .valueChanged)
        }
    }
}
