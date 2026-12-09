import SwiftUI

/// One entry of a menu: what it says and the value it picks.
struct Choice<Value: Hashable> {
    let label: String
    let value: Value
    init(_ label: String, _ value: Value) {
        self.label = label
        self.value = value
    }
}

/// A titled menu of choices: the same look on the main page and in Settings.
struct ChoiceRow<Value: Hashable>: View {
    let title: String
    let options: [Choice<Value>]
    @Binding var selection: Value

    var body: some View {
        HStack {
            Text(title)
            Spacer(minLength: 8)
            Picker(title, selection: $selection) {
                ForEach(options.indices, id: \.self) { i in
                    Text(options[i].label).tag(options[i].value)
                }
            }
            .labelsHidden()
            .pickerStyle(.menu)
        }
    }
}

/// What the earbud, ring and volume buttons do, and how far "go back" goes.
struct ButtonChoices: View {
    @ObservedObject var settings: Settings

    private var back: Choice<ButtonAction> { Choice(L10n.t("actBack"), .back) }
    private var ahead: Choice<ButtonAction> { Choice(L10n.t("actForward"), .forward) }
    private var pause: Choice<ButtonAction> { Choice(L10n.t("actPause"), .playPause) }

    private var wordSteps: [Choice<WordStep>] {
        WordStep.allCases.map { step in Choice(L10n.t("words", ["n": String(step.rawValue)]), step) }
    }

    var body: some View {
        ChoiceRow(title: L10n.t("press1"),
                  options: [Choice(L10n.t("actPress1"), ButtonAction.usual), back, ahead],
                  selection: $settings.press1)
        ChoiceRow(title: L10n.t("press2"),
                  options: [Choice(L10n.t("lastTwo"), ButtonAction.usual), pause, back, ahead],
                  selection: $settings.press2)
        ChoiceRow(title: L10n.t("press3"),
                  options: [Choice(L10n.t("lastThree"), ButtonAction.usual), pause, back, ahead],
                  selection: $settings.press3)
        ChoiceRow(title: L10n.t("volumeDown"),
                  options: [Choice(L10n.t("actVolume"), ButtonAction.usual), pause, back, ahead],
                  selection: $settings.volumeDown)
        ChoiceRow(title: L10n.t("volumeUp"),
                  options: [Choice(L10n.t("actVolume"), ButtonAction.usual), pause, back, ahead],
                  selection: $settings.volumeUp)
        ChoiceRow(title: L10n.t("wordStep"), options: wordSteps, selection: $settings.wordStep)
    }
}

/// How long to wait for more photos before answering.
struct GroupWaitChoice: View {
    @ObservedObject var settings: Settings

    private var waits: [Choice<GroupWait>] {
        let timed = [GroupWait.short, .normal, .long].map { wait in
            Choice(L10n.t("seconds", ["s": String(wait.rawValue)]), wait)
        }
        return [Choice(L10n.t("groupWaitOff"), GroupWait.off)] + timed
    }

    var body: some View {
        ChoiceRow(title: L10n.t("groupWaitShort"), options: waits, selection: $settings.groupWait)
    }
}
