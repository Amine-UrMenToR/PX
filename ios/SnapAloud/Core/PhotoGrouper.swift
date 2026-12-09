import Foundation

/// Photos taken one after another (the pages of one exercise sheet) are answered together, with
/// no button to press: a new photo starts a short wait, every photo that comes in during it joins
/// the group and starts the wait again, and once `wait` seconds pass with no new photo the whole
/// group goes out as one question, oldest first. A group that reaches `limit` goes out at once.
@MainActor
final class PhotoGrouper {
    /// Seconds without a new photo before the group goes out.
    var wait: TimeInterval
    /// The most photos in one question.
    var limit: Int
    /// The group, oldest first.
    var onGroup: (([PhotoItem]) -> Void)?
    /// A photo joined: how many there are now.
    var onGathering: ((Int) -> Void)?

    private(set) var items: [PhotoItem] = []
    private var timer: Task<Void, Never>?

    init(wait: TimeInterval = 20, limit: Int = 5) {
        self.wait = wait
        self.limit = limit
    }

    var isGathering: Bool { !items.isEmpty }

    /// New photos (one arrival can carry several): they join the group and the wait starts again.
    func add(_ new: [PhotoItem]) {
        for item in new where !items.contains(where: { $0.key == item.key }) { items.append(item) }
        guard !items.isEmpty else { return }
        items.sort { $0.date < $1.date }
        if items.count >= limit {
            items = Array(items.suffix(limit))
            flush()
            return
        }
        onGathering?(items.count)
        timer?.cancel()
        let nanos = UInt64(max(0, wait) * 1_000_000_000)
        timer = Task { [weak self] in
            try? await Task.sleep(nanoseconds: nanos)
            guard !Task.isCancelled else { return }
            self?.flush()
        }
    }

    /// Sends the group now (a press on the ring, or the limit reached).
    func flush() {
        timer?.cancel()
        timer = nil
        let group = items
        items = []
        if !group.isEmpty { onGroup?(group) }
    }

    /// Drops the group without sending it.
    func cancel() {
        timer?.cancel()
        timer = nil
        items = []
    }
}
