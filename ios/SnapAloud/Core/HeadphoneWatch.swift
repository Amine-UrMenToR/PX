import Foundation

/// Headphones that go away and come back while an answer is read: the reading pauses by itself, is never heard
/// from the iPhone meanwhile (even when its speaker is allowed), and goes on by itself when they are back.
/// Only the decisions are here, without any sound, so that they can be tested.
struct HeadphoneWatch {
    /// Earbuds that are switched off often send "pause" (or a last touch) just before they disconnect.
    static let pauseBeforeLoss: TimeInterval = 3
    static let touchBeforeLoss: TimeInterval = 1.5
    /// A press that arrives this soon after they went away is their last touch, not somebody asking for sound.
    static let pressAfterLoss: TimeInterval = 3
    /// Once connected, earbuds say so themselves and open the sound slowly: the first words would be lost.
    static let settle: TimeInterval = 1.5
    /// Words said again when the reading goes on (a dictation group is said again whole).
    static let wordsBack = 3

    /// They went away, and nobody asked for the sound since.
    private(set) var lost = false
    private var lostAt: Date?
    private var pause: (at: Date, window: TimeInterval)?
    /// A play/pause press acted on this soon after the reading went on by itself was meant to start it. (Presses
    /// are counted for 0.7 second before they are acted on.)
    static let pressAfterReturn: TimeInterval = 1.2
    private var wentOnAt: Date?

    /// May an answer be heard where the sound goes now?
    func mayPlay(isPrivate: Bool, speakerAllowed: Bool) -> Bool {
        isPrivate || (speakerAllowed && !lost)
    }

    mutating func wentAway(at now: Date = Date()) {
        lost = true
        lostAt = now
    }

    mutating func cameBack() {
        lost = false
        lostAt = nil
        pause = nil
    }

    /// Somebody pressed play: from now on the iPhone's speaker may be used, if it is allowed.
    mutating func askedToPlay() { cameBack() }

    /// The reading was paused by a press. `sentAlone`: a lone "pause", which earbuds send by themselves.
    mutating func paused(sentAlone: Bool, at now: Date = Date()) {
        pause = (now, sentAlone ? Self.pauseBeforeLoss : Self.touchBeforeLoss)
    }

    /// Was that pause only the earbuds going away?
    func pauseWasTheLoss(at now: Date = Date()) -> Bool {
        guard let pause else { return false }
        return (0...pause.window).contains(now.timeIntervalSince(pause.at))
    }

    /// The reading went on by itself.
    mutating func wentOn(at now: Date = Date()) { wentOnAt = now }

    /// Was a press that is acted on now meant to start the reading that just went on by itself?
    func pressWasToGoOn(at now: Date = Date()) -> Bool {
        guard let wentOnAt else { return false }
        return (0..<Self.pressAfterReturn).contains(now.timeIntervalSince(wentOnAt))
    }

    /// Is a press that arrives now the last touch of earbuds that just went away?
    func pressIsTheLoss(at now: Date = Date()) -> Bool {
        guard lost, let lostAt else { return false }
        return now.timeIntervalSince(lostAt) < Self.pressAfterLoss
    }
}
