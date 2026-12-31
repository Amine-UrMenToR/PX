import XCTest
import WebKit
@testable import SnapAloud

/// The answer shown in the app: formulas drawn, one heading per question, the sentence being read
/// marked. (The page itself is tested further in Chrome: tools/e2e-answer.mjs.)
@MainActor
final class AnswerPageTests: XCTestCase {
    private let markdown = """
    ### Exercice 1, question 1

    On a `$x^2 - 5x + 6 = 0$`, donc $\\Delta = b^2 - 4ac = 1$.

    ### Exercice 1, question 2

    On applique la formule :

    $$x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$$

    Réponse : $S = \\{2 ; 3\\}$.
    """

    private func content(current: Int) throws -> AnswerContent {
        let bridge = try XCTUnwrap(SpeechBridge())
        let pieces = bridge.pieces(of: markdown, lang: "fr").enumerated()
            .map { AnswerContent.Passage(id: $0.offset + 1, markdown: $0.element.markdown) }
        return AnswerContent(markdown: markdown, pieces: pieces, lang: "fr", arriving: false, current: current)
    }

    func testFormulasAreDrawnAndTheSentenceBeingReadIsMarked() async throws {
        XCTAssertNotNil(AnswerPageController.pageURL, "answer.html is in the app")
        let controller = AnswerPageController()
        let view = controller.makeWebView()
        let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        let window = UIWindow(windowScene: scene)
        window.rootViewController = UIViewController()
        window.rootViewController?.view.addSubview(view)
        window.isHidden = false
        defer { window.isHidden = true }

        let shown = XCTestExpectation(description: "the page says how tall it is")
        var done = false
        controller.onHeight = { height in
            if height > 150 && !done { done = true; shown.fulfill() }
        }
        controller.show(try content(current: 1))
        await fulfillment(of: [shown], timeout: 60)

        func page(_ script: String) async throws -> Any? {
            try await view.callAsyncJavaScript(script, arguments: [:], in: nil, contentWorld: .page)
        }
        let headings = try await page("return [...document.querySelectorAll('h3')].map(h => h.textContent)") as? [String]
        XCTAssertEqual(headings, ["Exercice 1, question 1", "Exercice 1, question 2"])
        let formulas = try await page("return document.querySelectorAll('.katex-html').length") as? Int
        XCTAssertEqual(formulas, 4)
        let text = try await page("""
        const copy = document.getElementById('answer').cloneNode(true);
        for (const el of copy.querySelectorAll('.katex-mathml')) el.remove();
        return copy.textContent;
        """) as? String
        XCTAssertFalse(try XCTUnwrap(text).contains("\\"), "no LaTeX left as code: \(text ?? "")")
        XCTAssertFalse(try XCTUnwrap(text).contains("$"))

        let marked = "return [...document.querySelectorAll('.now')].map(e => e.textContent).join('')"
        let first = try await page(marked) as? String
        XCTAssertEqual(first, "Exercice 1, question 1")
        controller.show(try content(current: 3))
        var second: String?
        for _ in 0..<50 where second != "Exercice 1, question 2" {
            try await Task.sleep(nanoseconds: 100_000_000)
            second = try await page(marked) as? String
        }
        XCTAssertEqual(second, "Exercice 1, question 2")
    }

    func testAUMLDiagramIsDrawnAndFollowsTheVoiceStepByStep() async throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let source = "```plantuml\n@startuml\nclass Livre {\n  - titre : String\n}\nclass Chapitre\nLivre \"1\" *-- \"1..*\" Chapitre\n@enduml\n```"
        let text = "### Question 1\n\n\(source)\n\nFin de la question."
        let parts = bridge.pieces(of: text, lang: "fr")
        // the heading, what the diagram is, its 4 steps, the last sentence
        XCTAssertEqual(parts.count, 7, "\(parts.map(\.text))")
        let passages = parts.enumerated().map { AnswerContent.Passage(id: $0.offset + 1, markdown: $0.element.markdown) }

        let controller = AnswerPageController()
        let view = controller.makeWebView()
        let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        let window = UIWindow(windowScene: scene)
        window.rootViewController = UIViewController()
        window.rootViewController?.view.addSubview(view)
        window.isHidden = false
        defer { window.isHidden = true }
        var steps: [Int] = []
        var enlarged: Drawing?
        controller.onStep = { _, step in steps.append(step) }
        controller.onEnlarge = { enlarged = $0 }
        func value(_ script: String) async throws -> Int? {
            try await view.callAsyncJavaScript("return " + script, arguments: [:], in: nil, contentWorld: .page) as? Int
        }
        func content(_ current: Int) -> AnswerContent {
            AnswerContent(markdown: text, pieces: passages, lang: "fr", arriving: false, current: current)
        }
        let shown = XCTestExpectation(description: "drawn")
        var done = false
        controller.onHeight = { if $0 > 200 && !done { done = true; shown.fulfill() } }
        controller.show(content(1))
        await fulfillment(of: [shown], timeout: 60)
        let boxes = try await value("document.querySelectorAll('svg.uml [data-k^=\"n:\"]').length")
        XCTAssertEqual(boxes, 2)
        for id in [2, 3, 6, 7] {
            controller.show(content(id))
            try await Task.sleep(nanoseconds: 400_000_000)
        }
        XCTAssertEqual(steps, [0, 3, -1], "each step with the voice, then the whole drawing")
        _ = try await value("(document.querySelector('[data-uml=zoom]').click(), 1)")
        try await Task.sleep(nanoseconds: 300_000_000)
        XCTAssertEqual(enlarged?.id, 0)
        XCTAssertEqual(enlarged?.source.contains("class Livre"), true)
    }

    func testAGraphIsDrawnUnderItsStepsAndFollowsTheVoice() async throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let text = """
        ### Question 1

        ```graph
        type: bars
        x: k
        y: P(X = k)
        0 : 1/4
        1 : 1/2
        2 : 1/4
        ```

        Fin de la question.
        """
        let parts = bridge.pieces(of: text, lang: "fr")
        // the heading, what the drawing is, its 5 steps (two axes, three bars), the last sentence
        XCTAssertEqual(parts.count, 8, "\(parts.map(\.text))")
        let passages = parts.enumerated().map { AnswerContent.Passage(id: $0.offset + 1, markdown: $0.element.markdown) }

        let controller = AnswerPageController()
        let view = controller.makeWebView()
        let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        let window = UIWindow(windowScene: scene)
        window.rootViewController = UIViewController()
        window.rootViewController?.view.addSubview(view)
        window.isHidden = false
        defer { window.isHidden = true }
        var steps: [Int] = []
        controller.onStep = { _, step in steps.append(step) }
        func value(_ script: String) async throws -> Int? {
            try await view.callAsyncJavaScript("return " + script, arguments: [:], in: nil, contentWorld: .page) as? Int
        }
        func content(_ current: Int) -> AnswerContent {
            AnswerContent(markdown: text, pieces: passages, lang: "fr", arriving: false, current: current)
        }
        let shown = XCTestExpectation(description: "drawn")
        var done = false
        controller.onHeight = { if $0 > 200 && !done { done = true; shown.fulfill() } }
        controller.show(content(1))
        await fulfillment(of: [shown], timeout: 60)
        let written = try await value("document.querySelectorAll('.graph-card .uml-steps li').length")
        XCTAssertEqual(written, 5)
        let bars = try await value("new Set([...document.querySelectorAll('.graph-card svg [data-k^=\"b:\"]')].map(e => e.dataset.k)).size")
        XCTAssertEqual(bars, 3)
        let under = try await value("""
        document.querySelector('.graph-card svg').getBoundingClientRect().top
            >= document.querySelector('.graph-card .uml-steps').getBoundingClientRect().bottom ? 1 : 0
        """)
        XCTAssertEqual(under, 1, "the drawing is under the text")
        for id in [2, 3, 7, 8] {
            controller.show(content(id))
            try await Task.sleep(nanoseconds: 400_000_000)
        }
        XCTAssertEqual(steps, [0, 4, -1], "each step with the voice, then the whole drawing")
    }

    func testTheNameOfAQuestionIsAHeadingAndCodeIsNot() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let parts = bridge.pieces(of: "### Exercice 2, question 1 a)\n\nOn a `\\frac{1}{2}`.\n\n```c\n#include <stdio.h>\n```", lang: "fr")
        XCTAssertEqual(parts.prefix(2).map(\.text), ["Exercice 2, question 1 a).", "On a un demi."])
        let pieces = parts.enumerated().map { SpokenPiece(id: $0.offset, markdown: $0.element.markdown, text: $0.element.text, lang: "fr") }
        XCTAssertEqual(pieces.map(\.isHeading), [true, false, false])
    }

    func testTheAIIsAskedToAnswerEachQuestionOnItsOwn() throws {
        let bridge = try XCTUnwrap(SpeechBridge())
        let solve = bridge.buildPrompt(mode: "auto", lang: "fr", uiLang: "fr", photos: 2)
        XCTAssertTrue(solve.system.contains("### Exercice 2, question 1 a)"))
        XCTAssertTrue(solve.user.contains("Leave none out."))
        XCTAssertFalse(bridge.buildPrompt(mode: "read", lang: "fr", uiLang: "fr").user.contains("one by one"))
    }

    #if WHATSAPP
    func testPhotosAreKeptAsFilesForTheShareSheetForAnHour() throws {
        let defaults = UserDefaults(suiteName: "PhotoShareTests")!
        defaults.removePersistentDomain(forName: "PhotoShareTests")
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("photo-share-tests-\(UUID().uuidString)")
        let share = PhotoShare(defaults: defaults, folder: folder)
        XCTAssertTrue(share.automatic)
        share.automatic = false
        XCTAssertFalse(PhotoShare(defaults: defaults, folder: folder).automatic, "the choice is kept")

        share.save([Data([1]), Data([2])])
        let before = share.files
        XCTAssertEqual(try before.map { try Data(contentsOf: $0) }, [Data([1]), Data([2])], "in the order they were sent")
        XCTAssertTrue(before.allSatisfy { $0.pathExtension == "jpg" })
        share.save([Data([3])])
        XCTAssertEqual(try share.files.map { try Data(contentsOf: $0) }, [Data([3])])
        XCTAssertTrue(before.allSatisfy { FileManager.default.fileExists(atPath: $0.path) }, "a sheet still open needs them")
        share.save([Data([4])], now: Date().addingTimeInterval(2 * PhotoShare.keptFor))
        XCTAssertFalse(before.contains { FileManager.default.fileExists(atPath: $0.path) })
        XCTAssertEqual(try share.files.map { try Data(contentsOf: $0) }, [Data([4])])
    }
    #endif
}
