import SwiftUI
import UIKit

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

/// A number to type, or to change with − and +. Settings keeps it within its range.
struct NumberRow: View {
    let title: String
    let unit: String
    let range: ClosedRange<Int>
    /// What − and + change it by (any number can be typed).
    var step = 1
    @Binding var value: Int

    var body: some View {
        HStack(spacing: 8) {
            Text(title)
            Spacer(minLength: 4)
            TextField(title, value: $value, format: .number)
                .keyboardType(.numberPad)
                .multilineTextAlignment(.trailing)
                .textFieldStyle(.roundedBorder)
                .frame(width: 58)
            Text(unit).foregroundStyle(.secondary)
            Stepper(title, value: $value, in: range, step: step).labelsHidden()
        }
    }
}

extension View {
    /// The white (or dark grey) card most of the main page is made of.
    func card() -> some View {
        frame(maxWidth: .infinity, alignment: .leading)
            .padding(16)
            .background(Color(.secondarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: 20, style: .continuous))
    }

    /// A Done button above the number pad, which has no return key.
    func numberPadDone() -> some View {
        toolbar {
            ToolbarItemGroup(placement: .keyboard) {
                Spacer()
                Button(L10n.t("done")) {
                    UIApplication.shared.sendAction(#selector(UIResponder.resignFirstResponder), to: nil, from: nil, for: nil)
                }
            }
        }
    }
}

/// Which photos are answered automatically, by where they came from.
struct SourceToggles: View {
    @ObservedObject var settings: Settings

    var body: some View {
        Toggle(L10n.t("srcIPhone"), isOn: $settings.useIPhone)
        Toggle(L10n.t("srcGlasses"), isOn: $settings.useGlasses)
        Toggle(L10n.t("srcCamera"), isOn: $settings.useCameras)
        Toggle(L10n.t("srcUnknown"), isOn: $settings.useUnknown)
    }
}

/// The silence after each word, in milliseconds, with what it means in seconds.
struct WordPauseRow: View {
    @ObservedObject var settings: Settings

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            NumberRow(title: L10n.t("wordPause"), unit: L10n.t("unitMs"),
                      range: Settings.wordPauseRange, step: 50, value: $settings.wordPause)
            Text(Self.meaning(settings.wordPause)).font(.footnote).foregroundStyle(.secondary)
        }
    }

    static func meaning(_ ms: Int) -> String {
        guard ms > 0 else { return L10n.t("wordPauseOff") }
        let seconds = (Double(ms) / 1000).formatted(.number.precision(.fractionLength(0...3)).locale(Locale(identifier: L10n.language)))
        return L10n.t("wordPauseOn", ["s": seconds])
    }
}

/// The waits and amounts: any number, typed or with − and +.
struct TimingRows: View {
    @ObservedObject var settings: Settings

    var body: some View {
        NumberRow(title: L10n.t("groupWaitShort"), unit: L10n.t("unitSeconds"),
                  range: Settings.groupWaitRange, value: $settings.groupWaitSeconds)
        NumberRow(title: L10n.t("groupLimit"), unit: L10n.t("unitPhotos"),
                  range: Settings.groupLimitRange, value: $settings.groupLimit)
        Toggle(L10n.t("recentOnly"), isOn: $settings.recentOnly)
        if settings.recentOnly {
            NumberRow(title: L10n.t("recentMinutes"), unit: L10n.t("unitMinutes"),
                      range: Settings.recentRange, value: $settings.recentMinutes)
        }
        NumberRow(title: L10n.t("wordStep"), unit: L10n.t("unitWords"),
                  range: Settings.wordStepRange, value: $settings.wordStep)
        Toggle(L10n.t("resumeOnReconnect"), isOn: $settings.resumeOnReconnect)
        if settings.resumeOnReconnect {
            NumberRow(title: L10n.t("resumeMinutes"), unit: L10n.t("unitMinutes"),
                      range: Settings.resumeRange, value: $settings.resumeMinutes)
        }
    }
}

/// What the earbud, ring and volume buttons do.
struct ButtonChoices: View {
    @ObservedObject var settings: Settings

    private var back: Choice<ButtonAction> { Choice(L10n.t("actBack"), .back) }
    private var ahead: Choice<ButtonAction> { Choice(L10n.t("actForward"), .forward) }
    private var pause: Choice<ButtonAction> { Choice(L10n.t("actPause"), .playPause) }
    private var nothing: Choice<ButtonAction> { Choice(L10n.t("actNothing"), .nothing) }

    var body: some View {
        ChoiceRow(title: L10n.t("press1"),
                  options: [Choice(L10n.t("actPress1"), ButtonAction.usual), back, ahead],
                  selection: $settings.press1)
        ChoiceRow(title: L10n.t("press2"),
                  options: [Choice(L10n.t("lastTwo"), ButtonAction.usual), pause, back, ahead, nothing],
                  selection: $settings.press2)
        ChoiceRow(title: L10n.t("press3"),
                  options: [Choice(L10n.t("lastThree"), ButtonAction.usual), pause, back, ahead, nothing],
                  selection: $settings.press3)
        ChoiceRow(title: L10n.t("volumeDown"),
                  options: [Choice(L10n.t("actVolume"), ButtonAction.usual), pause, back, ahead],
                  selection: $settings.volumeDown)
        ChoiceRow(title: L10n.t("volumeUp"),
                  options: [Choice(L10n.t("actVolume"), ButtonAction.usual), pause, back, ahead],
                  selection: $settings.volumeUp)
    }
}
