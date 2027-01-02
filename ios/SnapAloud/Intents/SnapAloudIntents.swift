import AppIntents

/// "Hey Siri, answer my latest photo with Snap Aloud" — also usable from the Action Button,
/// Back Tap or a Control Center control. Runs without opening the app.
struct AnswerLatestPhotoIntent: AppIntent {
    static var title: LocalizedStringResource = "Answer my latest photo"
    static var description = IntentDescription("Sends your most recent photo to the AI and reads the answer aloud.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        await AppModel.shared.answerLatestPhotos(1, handsFree: true)
        return .result()
    }
}

/// "Answer my last two photos": the 2 newest photos go to the AI together (pages of one sheet).
struct AnswerLastTwoPhotosIntent: AppIntent {
    static var title: LocalizedStringResource = "Answer my last 2 photos"
    static var description = IntentDescription("Sends your 2 most recent photos to the AI together and reads the answer aloud.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        await AppModel.shared.answerLatestPhotos(2, handsFree: true)
        return .result()
    }
}

struct AnswerLastThreePhotosIntent: AppIntent {
    static var title: LocalizedStringResource = "Answer my last 3 photos"
    static var description = IntentDescription("Sends your 3 most recent photos to the AI together and reads the answer aloud.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        await AppModel.shared.answerLatestPhotos(3, handsFree: true)
        return .result()
    }
}

struct StartListeningIntent: AppIntent {
    static var title: LocalizedStringResource = "Start listening for new photos"
    static var description = IntentDescription("New photos from your glasses and cameras are answered aloud automatically.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        await AppModel.shared.setListening(true)
        return .result()
    }
}

struct StopListeningIntent: AppIntent {
    static var title: LocalizedStringResource = "Stop listening for new photos"
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        await AppModel.shared.setListening(false)
        AppModel.shared.stopAll()
        return .result()
    }
}

/// Goes back a few words in the answer being read (Settings › go back by) — for Back Tap, the
/// Action Button or Siri. Run again quickly, it goes back further.
struct GoBackIntent: AppIntent {
    static var title: LocalizedStringResource = "Go back in the reading"
    static var description = IntentDescription("Goes back a few words in the answer being read. With nothing being read, reads the end of the last answer again.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        AppModel.shared.goBack()
        return .result()
    }
}

struct PauseResumeIntent: AppIntent {
    static var title: LocalizedStringResource = "Pause or resume the reading"
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        AppModel.shared.pauseOrResumeAsked()
        return .result()
    }
}

/// "Symboles simples" on or off: maths symbols are also said by what they look like ("appartient à
/// (signe E arrondi)"), for writing them down without knowing them. Says which it is now.
struct ToggleSimpleSymbolsIntent: AppIntent {
    static var title: LocalizedStringResource = "Turn simple symbols on or off"
    static var description = IntentDescription("Maths symbols are also said by what they look like (a rounded E, an upside-down A), so you can write them down.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult & ProvidesDialog {
        let settings = AppModel.shared.settings
        settings.simpleSymbols.toggle()
        let text = L10n.t(settings.simpleSymbols ? "symbolsOn" : "symbolsOff")
        return .result(dialog: IntentDialog(stringLiteral: text))
    }
}

struct SnapAloudShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: AnswerLatestPhotoIntent(),
            // French phrases live in Resources/fr.lproj/AppShortcuts.strings (Siri in French).
            phrases: [
                "Answer my latest photo with \(.applicationName)",
                "Read my last photo with \(.applicationName)",
            ],
            shortTitle: "Latest photo",
            systemImageName: "text.viewfinder"
        )
        AppShortcut(
            intent: AnswerLastTwoPhotosIntent(),
            phrases: [
                "Answer my last two photos with \(.applicationName)",
            ],
            shortTitle: "Last 2 photos",
            systemImageName: "photo.stack"
        )
        AppShortcut(
            intent: AnswerLastThreePhotosIntent(),
            phrases: [
                "Answer my last three photos with \(.applicationName)",
            ],
            shortTitle: "Last 3 photos",
            systemImageName: "photo.stack.fill"
        )
        AppShortcut(
            intent: StartListeningIntent(),
            phrases: [
                "Start listening with \(.applicationName)",
            ],
            shortTitle: "Start listening",
            systemImageName: "ear"
        )
        AppShortcut(
            intent: StopListeningIntent(),
            phrases: [
                "Stop listening with \(.applicationName)",
            ],
            shortTitle: "Stop listening",
            systemImageName: "stop.circle"
        )
        AppShortcut(
            intent: GoBackIntent(),
            phrases: [
                "Go back with \(.applicationName)",
            ],
            shortTitle: "Go back",
            systemImageName: "gobackward"
        )
        AppShortcut(
            intent: PauseResumeIntent(),
            phrases: [
                "Pause or resume \(.applicationName)",
            ],
            shortTitle: "Pause / resume",
            systemImageName: "playpause"
        )
        AppShortcut(
            intent: ToggleSimpleSymbolsIntent(),
            phrases: [
                "Simple symbols with \(.applicationName)",
            ],
            shortTitle: "Simple symbols",
            systemImageName: "textformat.abc"
        )
    }
}
