import XCTest
import SwiftUI
import UIKit
@testable import SnapAloud

/// Draws each screen in a real window. In the cloud build they are also saved as pictures
/// (SHOTS_DIR), to look at the design.
@MainActor
final class ScreensTests: XCTestCase {
    private var model: AppModel { AppModel.shared }

    private func shoot<V: View>(_ name: String, dark: Bool = false, height: CGFloat? = nil, wait: TimeInterval = 0.8, _ view: V) async throws {
        let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        let window = UIWindow(windowScene: scene)
        if let height { window.frame = CGRect(x: 0, y: 0, width: window.bounds.width, height: height) }
        window.overrideUserInterfaceStyle = dark ? .dark : .light
        window.rootViewController = UIHostingController(rootView: view.environmentObject(model))
        window.makeKeyAndVisible()
        defer { window.isHidden = true }
        try await Task.sleep(nanoseconds: UInt64(wait * 1_000_000_000))
        window.layoutIfNeeded()
        let format = UIGraphicsImageRendererFormat()
        format.scale = 2
        let image = UIGraphicsImageRenderer(bounds: window.bounds, format: format).image { _ in
            window.drawHierarchy(in: window.bounds, afterScreenUpdates: true)
        }
        XCTAssertGreaterThan(image.size.width, 300)
        guard let folder = ProcessInfo.processInfo.environment["SHOTS_DIR"], let png = image.pngData() else { return }
        try? FileManager.default.createDirectory(atPath: folder, withIntermediateDirectories: true)
        try? png.write(to: URL(fileURLWithPath: folder).appendingPathComponent("\(name).png"))
    }

    /// The choices are put back: the other tests, and the app the tests run in, use the same ones.
    private func withSettings(_ work: () async throws -> Void) async throws {
        let settings = model.settings
        let before = (settings.lang, settings.course, settings.semester, settings.optionsOpen, settings.voiceTipHidden)
        defer {
            (settings.lang, settings.course, settings.semester, settings.optionsOpen, settings.voiceTipHidden) = before
            model.answerMarkdown = ""
            model.pieces = []
            model.photo = nil
            model.checkedNote = ""
            model.warning = ""
            model.answerCourse = nil
            model.status = ""
        }
        try await work()
    }

    func testTheIntroduction() async throws {
        try await withSettings {
            model.settings.lang = .fr
            for step in WelcomeStep.allCases {
                model.settings.course = step == .course ? "proba" : ""
                try await shoot("welcome-fr-\(step.rawValue)", WelcomeView(steps: WelcomeStep.allCases, startAt: step) {})
            }
            try await shoot("welcome-fr-key-dark", dark: true, WelcomeView(steps: WelcomeStep.allCases, startAt: .key) {})
            model.settings.lang = .en
            try await shoot("welcome-en-hello", WelcomeView(steps: WelcomeStep.allCases) {})
        }
    }

    func testTheMainPageAndTheCourses() async throws {
        try await withSettings {
            model.settings.lang = .fr
            model.settings.optionsOpen = false
            model.settings.voiceTipHidden = true              // as after the introduction
            model.settings.course = ""
            try await shoot("home-fr-empty", ContentView())
            model.settings.course = "architecture"
            try await shoot("home-fr-course", ContentView())
            model.settings.course = "ro"
            try await shoot("courses-fr-s5", CourseSheet())

            model.settings.course = "proba"
            model.answerCourse = model.course
            model.photo = UIImage(systemName: "doc.text.image")
            model.status = "Réponse en 14,2 s · Gemini 3.8 Flash"
            model.answerMarkdown = """
            ### Exercice 1, question 1 a)

            $X \\sim \\mathcal{B}(10 ; 0{,}2)$ (10 tirages indépendants, avec remise)

            $P(X = 3) = C_{10}^{3} \\times 0{,}2^3 \\times 0{,}8^7$

            Réponse : $P(X = 3) \\approx 0{,}2013$

            ### Exercice 1, question 1 b)

            $E(X) = np = 10 \\times 0{,}2 = 2$

            Réponse : $E(X) = 2$
            """
            let bridge = try XCTUnwrap(model.bridge)
            model.pieces = bridge.pieces(of: model.answerMarkdown, lang: "fr").enumerated().map {
                SpokenPiece(id: 9000 + $0.offset, markdown: $0.element.markdown, text: $0.element.text, lang: "fr")
            }
            model.checkedNote = L10n.t("checkConfirmed", ["model": "Gemini 4 Hydrogen"])
            try await shoot("home-fr-answer", wait: 4, ContentView())
            try await shoot("home-fr-answer-dark", dark: true, wait: 4, ContentView())
            model.settings.course = "ro"                      // another course chosen since: offers to answer again
            try await shoot("home-fr-other-course", wait: 4, ContentView())
            model.settings.optionsOpen = true
            try await shoot("home-fr-options", height: 2600, wait: 4, ContentView())
        }
    }

    func testAUMLAnswer() async throws {
        try await withSettings {
            model.settings.lang = .fr
            model.settings.optionsOpen = false
            model.settings.voiceTipHidden = true
            model.settings.course = "uml"
            model.answerCourse = model.course
            model.photo = UIImage(systemName: "doc.text.image")
            model.warning = L10n.t("checkDoubtful")
            let source = """
            ```plantuml
            @startuml
            actor "Client" as C
            actor "Banque" as B <<secondaire>>
            rectangle "Boutique" {
              usecase "Passer une commande" as UC1
              usecase "S'authentifier" as UC2
              usecase "Payer" as UC3
            }
            C -- UC1
            UC1 ..> UC2 : <<include>>
            UC1 ..> UC3 : <<include>>
            UC3 -- B
            @enduml
            ```
            """
            model.answerMarkdown = "### Exercice 1, question 1\n\n\(source)"
            try await shoot("home-fr-uml", height: 1100, wait: 4, ContentView())
            try await shoot("uml-full", wait: 4, DrawingSheet(drawing: Drawing(id: 0, source: source, lang: "fr", step: 4)))
            try await shoot("uml-full-dark", dark: true, wait: 4, DrawingSheet(drawing: Drawing(id: 0, source: source, lang: "fr", step: -1)))
        }
    }

    func testTheSettings() async throws {
        try await withSettings {
            model.settings.lang = .fr
            try await shoot("settings-fr", height: 1600, SettingsView(settings: model.settings))
        }
    }
}
