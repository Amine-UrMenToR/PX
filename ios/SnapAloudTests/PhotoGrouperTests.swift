import XCTest
@testable import SnapAloud

/// Photos taken one after another wait for each other, then go out together as one question.
@MainActor
final class PhotoGrouperTests: XCTestCase {
    private func photo(_ key: String, _ second: TimeInterval) -> PhotoItem {
        PhotoItem(key: key, date: Date(timeIntervalSince1970: 1_000 + second), data: nil, asset: nil)
    }

    func testPhotosTakenOneAfterAnotherGoOutTogetherOldestFirst() async {
        let grouper = PhotoGrouper(wait: 1.0)
        var groups: [[String]] = []
        let done = expectation(description: "one group")
        grouper.onGroup = { items in groups.append(items.map(\.key)); done.fulfill() }
        grouper.add([photo("b", 2)])
        try? await Task.sleep(nanoseconds: 300_000_000)      // less than the wait: joins, wait starts again
        grouper.add([photo("a", 1)])
        try? await Task.sleep(nanoseconds: 300_000_000)
        grouper.add([photo("c", 3)])
        await fulfillment(of: [done], timeout: 5)
        try? await Task.sleep(nanoseconds: 1_200_000_000)    // nothing else goes out
        XCTAssertEqual(groups, [["a", "b", "c"]])
    }

    func testAPhotoAfterTheWaitStartsANewGroup() async {
        let grouper = PhotoGrouper(wait: 0.2)
        var groups: [[String]] = []
        let done = expectation(description: "two groups")
        done.expectedFulfillmentCount = 2
        grouper.onGroup = { items in groups.append(items.map(\.key)); done.fulfill() }
        grouper.add([photo("a", 1)])
        try? await Task.sleep(nanoseconds: 1_000_000_000)
        grouper.add([photo("b", 2)])
        await fulfillment(of: [done], timeout: 5)
        XCTAssertEqual(groups, [["a"], ["b"]])
    }

    func testTheLimitSendsAtOnceAndKeepsTheNewest() {
        let grouper = PhotoGrouper(wait: 60, limit: 3)
        var groups: [[String]] = []
        grouper.onGroup = { items in groups.append(items.map(\.key)) }
        grouper.add([photo("a", 1), photo("b", 2)])
        XCTAssertTrue(groups.isEmpty)
        grouper.add([photo("c", 3), photo("d", 4)])
        XCTAssertEqual(groups, [["b", "c", "d"]])
        XCTAssertFalse(grouper.isGathering)
    }

    func testTheSamePhotoTwiceCountsOnce() {
        let grouper = PhotoGrouper(wait: 60)
        var counts: [Int] = []
        grouper.onGathering = { counts.append($0) }
        grouper.add([photo("a", 1)])
        grouper.add([photo("a", 1)])
        XCTAssertEqual(grouper.items.count, 1)
        XCTAssertEqual(counts, [1, 1])
        grouper.cancel()
    }

    func testFlushSendsNowAndCancelDrops() {
        let grouper = PhotoGrouper(wait: 60)
        var groups: [[String]] = []
        grouper.onGroup = { items in groups.append(items.map(\.key)) }
        grouper.add([photo("a", 1)])
        grouper.flush()
        XCTAssertEqual(groups, [["a"]])
        grouper.add([photo("b", 2)])
        grouper.cancel()
        grouper.flush()
        XCTAssertEqual(groups, [["a"]], "a cancelled group never goes out")
    }

    func testTogetherWithTwentySecondsIsTheDefaultAndRecentMeansFiveMinutes() {
        let defaults = UserDefaults(suiteName: "PhotoGrouperTests")!
        defaults.removePersistentDomain(forName: "PhotoGrouperTests")
        let settings = Settings(defaults: defaults)
        XCTAssertEqual(settings.groupWait, .normal)
        XCTAssertEqual(settings.groupWait.seconds, 20)
        XCTAssertEqual(Settings.recentWindow, 300)
        settings.groupWait = .off
        XCTAssertEqual(Settings(defaults: defaults).groupWait, .off, "the choice is kept")
    }
}
