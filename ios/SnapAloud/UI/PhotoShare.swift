// Only in the WhatsApp version of the app (the build setting SNAP_FEATURES=WHATSAPP).
#if WHATSAPP
import SwiftUI
import UIKit

/// The photos of the last question, offered to WhatsApp in the iPhone's share sheet. An iPhone app
/// can't send a WhatsApp message by itself, and links to a chat only carry text: the share sheet is
/// the way WhatsApp gives for photos. The person taps a contact there, then Send.
@MainActor
final class PhotoShare: ObservableObject {
    static let shared = PhotoShare()

    /// The photos as files, in the order they were sent to the AI.
    @Published private(set) var files: [URL] = []
    /// Open the share sheet as soon as photos go to the AI.
    @Published var automatic: Bool { didSet { defaults.set(automatic, forKey: "whatsAppAutomatic") } }

    /// Photos that went to the AI while another app was on screen are offered on the way back, for this long.
    static let offerWithin: TimeInterval = 600
    /// Photos stay on disk this long: a share sheet that is still open needs its files.
    static let keptFor: TimeInterval = 3600

    private let defaults: UserDefaults
    private let folder: URL
    private var offeredKeys: [String] = []
    private var waitingSince: Date?
    /// New photos came while the sheet was open: they are offered when it closes.
    private var offerNext = false
    private var observer: NSObjectProtocol?

    init(defaults: UserDefaults = .standard,
         folder: URL = FileManager.default.temporaryDirectory.appendingPathComponent("photos-to-share", isDirectory: true)) {
        self.defaults = defaults
        self.folder = folder
        automatic = defaults.object(forKey: "whatsAppAutomatic") == nil ? true : defaults.bool(forKey: "whatsAppAutomatic")
        observer = NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil,
                                                          queue: .main) { [weak self] _ in
            Task { @MainActor in self?.cameBack() }
        }
    }

    /// New photos went to the AI. The same ones asked about again aren't offered twice.
    func received(_ photos: [PreparedPhoto], keys: [String]) {
        save(photos.map(\.jpeg))
        guard automatic, !files.isEmpty, keys != offeredKeys else { return }
        offeredKeys = keys
        if UIApplication.shared.applicationState == .active { open() } else { waitingSince = Date() }
    }

    /// Writes the photos as files, and removes the ones from more than an hour ago.
    func save(_ jpegs: [Data], now: Date = Date()) {
        let manager = FileManager.default
        try? manager.createDirectory(at: folder, withIntermediateDirectories: true)
        let kept = (try? manager.contentsOfDirectory(at: folder, includingPropertiesForKeys: [.contentModificationDateKey])) ?? []
        for file in kept {
            let written = (try? file.resourceValues(forKeys: [.contentModificationDateKey]))?.contentModificationDate
            if let written, now.timeIntervalSince(written) > Self.keptFor { try? manager.removeItem(at: file) }
        }
        let batch = UUID().uuidString.prefix(8)
        files = jpegs.enumerated().compactMap { index, data in
            let url = folder.appendingPathComponent("photo-\(index + 1)-\(batch).jpg")
            do { try data.write(to: url, options: .atomic) } catch { return nil }
            return url
        }
    }

    /// Opens the share sheet with the photos, over whatever is on screen.
    func open() {
        guard !files.isEmpty else { return }
        waitingSince = nil
        let items = files
        Task {
            for _ in 0..<30 {                                       // the camera or the photo picker may still be closing
                if let top = Self.topController() {
                    if top is UIActivityViewController { offerNext = true; return }
                    let sheet = UIActivityViewController(activityItems: items, applicationActivities: nil)
                    sheet.completionWithItemsHandler = { [weak self] _, _, _, _ in
                        Task { @MainActor in self?.sheetClosed() }
                    }
                    sheet.popoverPresentationController?.sourceView = top.view
                    top.present(sheet, animated: true)
                    return
                }
                try? await Task.sleep(nanoseconds: 150_000_000)
            }
        }
    }

    private func sheetClosed() {
        guard offerNext else { return }
        offerNext = false
        open()
    }

    private func cameBack() {
        guard let since = waitingSince else { return }
        waitingSince = nil
        if Date().timeIntervalSince(since) < Self.offerWithin { open() }
    }

    /// The screen on top, or nil while one is opening or closing.
    private static func topController() -> UIViewController? {
        let scene = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
            .first { $0.activationState == .foregroundActive }
        guard var top = scene?.keyWindow?.rootViewController else { return nil }
        while let next = top.presentedViewController {
            if next.isBeingDismissed || next.isBeingPresented { return nil }
            top = next
        }
        return top
    }
}

struct WhatsAppCard: View {
    @ObservedObject var share = PhotoShare.shared

    private var french: Bool { L10n.language == "fr" }

    private var buttonTitle: String {
        let n = share.files.count
        if n > 1 { return french ? "Envoyer les \(n) photos…" : "Send the \(n) photos…" }
        return french ? "Envoyer la photo…" : "Send the photo…"
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label(french ? "Envoyer les photos sur WhatsApp" : "Send the photos on WhatsApp", systemImage: "paperplane")
                .font(.headline)
            Toggle(french ? "Proposer dès qu'une photo part à l'IA" : "Offer as soon as a photo goes to the AI", isOn: $share.automatic)
                .font(.subheadline)
            Button { share.open() } label: { Label(buttonTitle, systemImage: "square.and.arrow.up") }
                .buttonStyle(.bordered)
                .disabled(share.files.isEmpty)
            Text(french
                 ? "La feuille de partage de l'iPhone s'ouvre avec les photos : touchez votre contact WhatsApp (ou WhatsApp, puis le contact), puis Envoyer. Une app iPhone ne peut pas envoyer un message WhatsApp toute seule : ce dernier geste reste le vôtre. Si Snap Aloud n'est pas à l'écran, elle s'ouvre à votre retour dans l'app, dans les 10 minutes."
                 : "The iPhone's share sheet opens with the photos: tap your WhatsApp contact (or WhatsApp, then the contact), then Send. An iPhone app can't send a WhatsApp message by itself, so that last tap is always yours. If Snap Aloud isn't on screen, the sheet opens when you come back to it, within 10 minutes.")
                .font(.footnote)
                .foregroundStyle(.secondary)
        }
        .padding(16)
        .background(Color(.secondarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: 18))
    }
}
#endif
