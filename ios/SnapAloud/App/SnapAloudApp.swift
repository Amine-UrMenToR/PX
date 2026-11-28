import SwiftUI

@main
struct SnapAloudApp: App {
    @StateObject private var model = AppModel.shared

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(model)
                // The Meta AI app comes back here at the end of glasses registration.
                .onOpenURL { url in model.glasses.handle(url: url) }
        }
    }
}
