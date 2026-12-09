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
        XCTAssertEqual(settings.groupWaitSeconds, 20)
        XCTAssertTrue(settings.groupingOn)
        XCTAssertEqual(settings.groupLimit, 5)
        XCTAssertEqual(settings.recentWindow, 300)
        settings.groupWaitSeconds = 0
        XCTAssertFalse(settings.groupingOn)
        XCTAssertEqual(Settings(defaults: defaults).groupWaitSeconds, 0, "the choice is kept")
    }

    func testAnyNumberCanBeChosenWithinItsLimitsAndIsKept() {
        let defaults = UserDefaults(suiteName: "PhotoGrouperNumbers")!
        defaults.removePersistentDomain(forName: "PhotoGrouperNumbers")
        let settings = Settings(defaults: defaults)
        settings.groupWaitSeconds = 45
        settings.groupLimit = 7
        settings.recentMinutes = 12
        settings.resumeMinutes = 40
        settings.wordStep = 3
        let again = Settings(defaults: defaults)
        XCTAssertEqual([again.groupWaitSeconds, again.groupLimit, again.recentMinutes, again.resumeMinutes, again.wordStep],
                       [45, 7, 12, 40, 3])
        XCTAssertEqual(again.recentWindow, 12 * 60)
        XCTAssertEqual(again.headphonesWait, 40 * 60)

        settings.groupLimit = 50
        settings.wordStep = 0
        settings.groupWaitSeconds = -5
        XCTAssertEqual(settings.groupLimit, Settings.groupLimitRange.upperBound, "too many photos: the most allowed")
        XCTAssertEqual(settings.wordStep, 1)
        XCTAssertEqual(settings.groupWaitSeconds, 0)
        XCTAssertEqual(Settings(defaults: defaults).groupLimit, Settings.groupLimitRange.upperBound, "kept as corrected")
    }

    func testReceivedPhotosAreOffUntilChosen() {
        let defaults = UserDefaults(suiteName: "PhotoGrouperSources")!
        defaults.removePersistentDomain(forName: "PhotoGrouperSources")
        let settings = Settings(defaults: defaults)
        XCTAssertFalse(settings.allows(.unknown), "WhatsApp photos, downloads and screenshots carry no camera information")
        XCTAssertTrue(settings.allows(.glasses))
        XCTAssertTrue(settings.allows(.camera))
        settings.useUnknown = true
        XCTAssertTrue(Settings(defaults: defaults).allows(.unknown))
    }
}
