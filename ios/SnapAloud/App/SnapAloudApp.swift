import SwiftUI

@main
struct SnapAloudApp: App {
    @StateObject private var model = AppModel.shared

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(model)
                // The Meta AI app comes back here at the end of glasses registration.
                .onOpenURL { url in model.glasses.handle(url: url) }
        }
    }
}

/// The introduction until it's done (the first launch, or Settings › show it again), then the app.
struct RootView: View {
    @EnvironmentObject private var model: AppModel

    var body: some View {
        if model.settings.welcomed {
            ContentView()
        } else {
            WelcomeView(steps: model.welcomeSteps) { withAnimation { model.finishWelcome() } }
        }
    }
}
