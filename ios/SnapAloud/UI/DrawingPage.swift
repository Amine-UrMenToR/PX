import SwiftUI
import WebKit

/// A UML drawing of the answer, to show on the whole screen.
struct Drawing: Identifiable, Equatable {
    /// Which drawing of the answer it is (0 for the first).
    let id: Int
    /// Its text (PlantUML), as the AI wrote it.
    let source: String
    let lang: String
    /// The step shown (-1: the whole drawing). It follows the voice.
    var step: Int
}

/// The drawing on the whole screen, with its steps, larger or smaller with two fingers or + and −.
struct DrawingSheet: View {
    let drawing: Drawing
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            DrawingPage(drawing: drawing)
                .ignoresSafeArea(.container, edges: .horizontal)
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .confirmationAction) { Button(L10n.t("done")) { dismiss() } }
                }
        }
    }
}

private struct DrawingPage: UIViewRepresentable {
    let drawing: Drawing

    func makeCoordinator() -> DrawingPageController { DrawingPageController() }
    func makeUIView(context: Context) -> WKWebView { context.coordinator.makeWebView() }
    func updateUIView(_ view: WKWebView, context: Context) { context.coordinator.show(drawing) }
    static func dismantleUIView(_ view: WKWebView, coordinator: DrawingPageController) { coordinator.close(view) }
}

/// Runs the answer page (Resources/answer.html) with one drawing in it.
@MainActor
final class DrawingPageController: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
    private(set) weak var webView: WKWebView?
    private var wanted: Drawing?
    private var shown: Drawing?
    private var ready = false

    func makeWebView() -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        configuration.userContentController.add(self, name: "answer")
        let view = WKWebView(frame: CGRect(x: 0, y: 0, width: 320, height: 480), configuration: configuration)
        view.navigationDelegate = self
        view.scrollView.isScrollEnabled = false                    // the drawing scrolls inside the page
        view.isOpaque = false
        view.backgroundColor = .clear
        webView = view
        load()
        return view
    }

    func close(_ view: WKWebView) {
        view.configuration.userContentController.removeScriptMessageHandler(forName: "answer")
        view.navigationDelegate = nil
    }

    func show(_ drawing: Drawing) {
        wanted = drawing
        update()
    }

    private func load() {
        ready = false
        shown = nil
        guard let url = AnswerPageController.pageURL else { return }
        webView?.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
    }

    private func update() {
        guard ready, let webView, let wanted, wanted != shown else { return }
        let same = shown?.id == wanted.id && shown?.source == wanted.source
        shown = wanted
        webView.callAsyncJavaScript(same ? "SnapAnswer.step(step); return true" : "SnapAnswer.zoom(source, lang, step); return true",
                                    arguments: ["source": wanted.source, "lang": wanted.lang, "step": wanted.step],
                                    in: nil, in: .page) { result in
            if case .failure(let error) = result { NSLog("Drawing page: %@", error.localizedDescription) }
        }
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], body["ready"] != nil else { return }
        ready = true
        shown = nil
        update()
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction) async -> WKNavigationActionPolicy {
        navigationAction.request.url?.isFileURL == true ? .allow : .cancel
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { load() }
}
