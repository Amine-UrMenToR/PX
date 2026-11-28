import AppIntents

/// "Hey Siri, answer my latest photo with Snap Aloud" — also usable from the Action Button,
/// Back Tap or a Control Center control. Runs without opening the app.
struct AnswerLatestPhotoIntent: AppIntent {
    static var title: LocalizedStringResource = "Answer my latest photo"
    static var description = IntentDescription("Sends your most recent photo to the AI and reads the answer aloud.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        await AppModel.shared.answerLatestPhoto()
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
        await AppModel.shared.answerLatestPhotos(2)
        return .result()
    }
}

struct AnswerLastThreePhotosIntent: AppIntent {
    static var title: LocalizedStringResource = "Answer my last 3 photos"
    static var description = IntentDescription("Sends your 3 most recent photos to the AI together and reads the answer aloud.")
    static var openAppWhenRun: Bool = false

    @MainActor
    func perform() async throws -> some IntentResult {
        await AppModel.shared.answerLatestPhotos(3)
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
    }
}
