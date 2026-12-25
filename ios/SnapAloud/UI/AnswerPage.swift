import SwiftUI
import UIKit
import WebKit

/// What the answer page shows.
struct AnswerContent: Equatable {
    /// A piece read aloud: its number and the part of the answer it was made from.
    struct Passage: Equatable {
        let id: Int
        let markdown: String
    }

    var markdown = ""
    var pieces: [Passage] = []
    var lang = "en"
    /// The answer is still being written: a formula that isn't complete yet waits.
    var arriving = false
    /// The piece being read aloud (-1: none), highlighted.
    var current = -1

    func hasSameText(as other: AnswerContent) -> Bool {
        markdown == other.markdown && pieces == other.pieces && lang == other.lang && arriving == other.arriving
    }
}

/// The answer written properly: formulas drawn, questions with their headings, code in blocks, and
/// the sentence being read highlighted. A small web page inside the app (Resources/answer.html, with
/// KaTeX and its fonts), so it needs no internet.
struct FormattedAnswer: View {
    let content: AnswerContent
    @State private var height: CGFloat = 40
    /// A UML drawing shown on the whole screen.
    @State private var enlarged: Drawing?

    var body: some View {
        AnswerPage(content: content, height: $height, enlarged: $enlarged)
            .frame(maxWidth: .infinity)
            .frame(height: height)
            .fullScreenCover(item: $enlarged) { DrawingSheet(drawing: $0) }
    }
}

private struct AnswerPage: UIViewRepresentable {
    let content: AnswerContent
    @Binding var height: CGFloat
    @Binding var enlarged: Drawing?

    func makeCoordinator() -> AnswerPageController { AnswerPageController() }

    func makeUIView(context: Context) -> WKWebView { context.coordinator.makeWebView() }

    func updateUIView(_ view: WKWebView, context: Context) {
        let binding = $height
        context.coordinator.onHeight = { newHeight in
            if abs(binding.wrappedValue - newHeight) >= 1 { binding.wrappedValue = newHeight }
        }
        let drawing = $enlarged
        context.coordinator.onEnlarge = { drawing.wrappedValue = $0 }
        context.coordinator.onStep = { number, step in                   // the voice went on to another step
            if drawing.wrappedValue?.id == number { drawing.wrappedValue?.step = step }
        }
        context.coordinator.show(content)
    }

    static func dismantleUIView(_ view: WKWebView, coordinator: AnswerPageController) { coordinator.close(view) }
}

/// Runs the answer page: sends it the newest content, one update at a time (an answer arrives in
/// many small parts, and only the latest state matters), and reports its height.
@MainActor
final class AnswerPageController: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
    static var pageURL: URL? { Bundle.main.url(forResource: "answer", withExtension: "html") }

    var onHeight: ((CGFloat) -> Void)?
    var onEnlarge: ((Drawing) -> Void)?
    var onStep: ((Int, Int) -> Void)?
    private(set) weak var webView: WKWebView?
    private var wanted = AnswerContent()
    private var shown: AnswerContent?
    private var ready = false
    private var working = false

    func makeWebView() -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        configuration.userContentController.add(self, name: "answer")
        let view = WKWebView(frame: CGRect(x: 0, y: 0, width: 320, height: 40), configuration: configuration)
        view.navigationDelegate = self
        // the page is as tall as its content: the screen around it scrolls
        view.scrollView.isScrollEnabled = false
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.isOpaque = false
        view.backgroundColor = .clear
        view.scrollView.backgroundColor = .clear
        webView = view
        load()
        return view
    }

    func close(_ view: WKWebView) {
        view.configuration.userContentController.removeScriptMessageHandler(forName: "answer")
        view.navigationDelegate = nil
        onHeight = nil
        onEnlarge = nil
        onStep = nil
    }

    func show(_ content: AnswerContent) {
        wanted = content
        update()
    }

    private func load() {
        ready = false
        working = false
        shown = nil
        guard let url = Self.pageURL else { return }
        webView?.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
    }

    private func update() {
        guard ready, !working, let webView, shown != wanted else { return }
        let next = wanted
        let script: String
        var values: [String: Any] = ["now": next.current]
        if let shown, shown.hasSameText(as: next) {
            script = "SnapAnswer.mark(now); return true"
        } else {
            script = "SnapAnswer.show(markdown, pieces, lang, arriving, now); return true"
            values["markdown"] = next.markdown
            values["pieces"] = next.pieces.map { ["id": $0.id, "md": $0.markdown] as [String: Any] }
            values["lang"] = next.lang
            values["arriving"] = next.arriving
        }
        working = true
        webView.callAsyncJavaScript(script, arguments: values, in: nil, in: .page) { [weak self] result in
            if case .failure(let error) = result { NSLog("Answer page: %@", error.localizedDescription) }
            Task { @MainActor in
                guard let self else { return }
                self.working = false
                self.shown = next
                self.update()
            }
        }
    }

    // MARK: messages from the page

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any] else { return }
        if body["ready"] != nil {
            ready = true
            working = false
            shown = nil
            update()
        }
        if let height = body["height"] as? NSNumber { onHeight?(max(CGFloat(height.doubleValue), 24)) }
        if let number = (body["drawing"] as? NSNumber)?.intValue, let step = (body["step"] as? NSNumber)?.intValue {
            if let source = body["zoom"] as? String {
                onEnlarge?(Drawing(id: number, source: source, lang: body["lang"] as? String ?? "en", step: step))
            } else {
                onStep?(number, step)
            }
        }
    }

    // MARK: navigation

    /// Only the page itself loads here; a link in an answer opens in the browser.
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let url = navigationAction.request.url else { return .cancel }
        if navigationAction.navigationType == .linkActivated {
            if let scheme = url.scheme?.lowercased(), scheme == "https" || scheme == "http" { await UIApplication.shared.open(url) }
            return .cancel
        }
        return url.isFileURL ? .allow : .cancel
    }

    /// iOS ended the page's process to free memory: start it again and show the answer again.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { load() }
}
