import XCTest
@testable import SnapAloud

/// Presses on earbuds or a ring: counted, then handed over once they stop.
@MainActor
final class RemoteControlTests: XCTestCase {
    private func presses(_ weights: [Int], window: TimeInterval = 0.15) async -> [Int] {
        let remote = RemoteControl(window: window)
        var received: [Int] = []
        let done = expectation(description: "presses counted")
        remote.onPresses = { count, _ in
            received.append(count)
            done.fulfill()
        }
        for weight in weights { remote.press(weight) }
        await fulfillment(of: [done], timeout: 2)
        try? await Task.sleep(nanoseconds: UInt64(window * 3 * 1_000_000_000))   // nothing else arrives
        return received
    }

    func testOnePressIsOne() async {
        let got = await presses([1])
        XCTAssertEqual(got, [1])
    }

    func testQuickPressesAddUp() async {
        let got = await presses([1, 1])
        XCTAssertEqual(got, [2])
    }

    func testThreeIsTheMostAndComesAtOnce() async {
        let got = await presses([1, 1, 1, 1])
        XCTAssertEqual(got, [3], "a 4th quick press must not pause the answer it just asked for")
    }

    func testAPressAfterAPauseCountsAgainAfterThree() async {
        let remote = RemoteControl(window: 0.1)
        var received: [Int] = []
        let done = expectation(description: "3, then 1 later")
        done.expectedFulfillmentCount = 2
        remote.onPresses = { count, _ in
            received.append(count)
            done.fulfill()
        }
        remote.press(3)
        try? await Task.sleep(nanoseconds: 400_000_000)
        remote.press(1)
        await fulfillment(of: [done], timeout: 2)
        XCTAssertEqual(received, [3, 1])
    }

    func testNextTrackCountsTwoAndPreviousThree() async {
        let next = await presses([2])
        XCTAssertEqual(next, [2], "AirPods double squeeze")
        let previous = await presses([3])
        XCTAssertEqual(previous, [3], "AirPods triple squeeze")
    }

    func testNextSentTwiceIsNotThreePresses() async {
        let twice = await presses([2, 2])
        XCTAssertEqual(twice, [2])
        let mixed = await presses([1, 2])
        XCTAssertEqual(mixed, [2], "some earbuds send play/pause before \"next\"")
    }

    func testNextSetToSkipAheadSkipsEachTime() async {
        let remote = RemoteControl(window: 0.1)
        remote.atOnce = [2]
        var received: [Int] = []
        remote.onPresses = { count, _ in received.append(count) }
        remote.press(2)
        remote.press(2)
        XCTAssertEqual(received, [2, 2])
        remote.press(1)
        remote.press(1)
        XCTAssertEqual(received, [2, 2], "presses of play/pause are still counted")
        try? await Task.sleep(nanoseconds: 400_000_000)
        XCTAssertEqual(received, [2, 2, 2])
    }

    func testASinglePressSaysWhetherItWasPlayPauseOrToggle() async {
        let remote = RemoteControl(window: 0.05)
        var kinds: [RemoteControl.Kind] = []
        let done = expectation(description: "a play, then a pause")
        done.expectedFulfillmentCount = 2
        remote.onPresses = { _, kind in
            kinds.append(kind)
            done.fulfill()
        }
        remote.press(1, kind: .play)          // AirPods put back in
        try? await Task.sleep(nanoseconds: 300_000_000)
        remote.press(1, kind: .pause)         // AirPods taken out
        await fulfillment(of: [done], timeout: 2)
        XCTAssertEqual(kinds, [.play, .pause])
    }

    func testPressesFarApartAreSeparate() async {
        let remote = RemoteControl(window: 0.1)
        var received: [Int] = []
        let done = expectation(description: "two separate presses")
        done.expectedFulfillmentCount = 2
        remote.onPresses = { count, _ in
            received.append(count)
            done.fulfill()
        }
        remote.press(1)
        try? await Task.sleep(nanoseconds: 400_000_000)
        remote.press(1)
        await fulfillment(of: [done], timeout: 2)
        XCTAssertEqual(received, [1, 1])
    }
}

@MainActor
final class SettingsDefaultsTests: XCTestCase {
    func testFirstLaunchDefaults() throws {
        let suite = "SnapAloudTests.defaults"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defaults.removePersistentDomain(forName: suite)
        let settings = Settings(defaults: defaults)
        XCTAssertEqual(settings.whileBusy, .ignore, "a new photo doesn't cut the answer being read")
        XCTAssertTrue(settings.remoteButtons)
        XCTAssertTrue(settings.listening, "open the app and new photos are answered")
        XCTAssertFalse(settings.allowSpeaker, "never out loud unless asked")
        settings.whileBusy = .queue
        XCTAssertEqual(Settings(defaults: defaults).whileBusy, .queue, "the choice is kept")
        defaults.removePersistentDomain(forName: suite)
    }
}
