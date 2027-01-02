import SwiftUI
import AVFoundation

struct SettingsView: View {
    @ObservedObject var settings: Settings
    @EnvironmentObject private var model: AppModel
    @Environment(\.dismiss) private var dismiss
    @State private var keyDraft = ""
    @State private var keyStatus = ""

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    SecureField(L10n.t("keyPlaceholder"), text: $keyDraft)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .font(.system(.body, design: .monospaced))
                        .submitLabel(.done)
                        .onSubmit(saveDraft)
                    HStack {
                        Button(L10n.t("keySave"), action: saveDraft)
                        Spacer()
                        Button(L10n.t("keyCheck")) {
                            keyStatus = L10n.t("keyChecking")
                            let draft = keyDraft
                            Task {
                                let result = await model.checkKey(draft.isEmpty ? model.apiKey : draft)
                                keyStatus = result.message
                                if result.works && !draft.isEmpty { model.saveKey(draft) }   // a key that works is kept
                            }
                        }
                        Spacer()
                        Button(L10n.t("keyRemove"), role: .destructive) {
                            keyDraft = ""
                            model.saveKey("")
                            keyStatus = L10n.t("keyRemoved")
                        }
                    }
                    .buttonStyle(.borderless)
                    if !keyStatus.isEmpty { Text(keyStatus).font(.footnote).foregroundStyle(.secondary) }
                } header: {
                    Text(L10n.t("sectionKey"))
                } footer: {
                    Text(L10n.t("keyHelp"))
                }

                Section(L10n.t("sectionAnswer")) {
                    Picker(L10n.t("language"), selection: $settings.lang) {
                        Text(L10n.t("langAuto")).tag(AnswerLanguage.auto)
                        Text("Français").tag(AnswerLanguage.fr)
                        Text("English").tag(AnswerLanguage.en)
                    }
                    Picker(L10n.t("model"), selection: $settings.tier) {
                        Text(L10n.t("fast")).tag(ModelTier.fast)
                        Text(L10n.t("smart")).tag(ModelTier.smart)
                    }
                    .pickerStyle(.segmented)
                    Text(settings.tier == .smart ? L10n.t("smartHint") : L10n.t("fastHint"))
                        .font(.footnote).foregroundStyle(.secondary)
                    if settings.tier == .smart {
                        Toggle(L10n.t("doubleCheck"), isOn: $settings.doubleCheck)
                        Text(L10n.t("doubleCheckHint")).font(.footnote).foregroundStyle(.secondary)
                    }
                    KindPicker(settings: settings)
                    Text(L10n.t("kindHint")).font(.footnote).foregroundStyle(.secondary)
                }

                Section {
                    SourceToggles(settings: settings)
                    Picker(L10n.t("whileBusy"), selection: $settings.whileBusy) {
                        Text(L10n.t("whileBusyIgnore")).tag(WhileBusy.ignore)
                        Text(L10n.t("whileBusyInterrupt")).tag(WhileBusy.interrupt)
                        Text(L10n.t("whileBusyQueue")).tag(WhileBusy.queue)
                    }
                } header: {
                    Text(L10n.t("sectionSources"))
                } footer: {
                    Text(["srcUnknownHint", "whileBusyHint", "sourcesHint"].map { L10n.t($0) }.joined(separator: "\n\n"))
                }

                Section {
                    TimingRows(settings: settings)
                } header: {
                    Text(L10n.t("sectionTiming"))
                } footer: {
                    Text(["groupWaitHint", "resumeHint", "savedHint"].map { L10n.t($0) }.joined(separator: "\n\n"))
                }

                Section {
                    Toggle(L10n.t("remoteButtons"), isOn: $settings.remoteButtons)
                    ButtonChoices(settings: settings)
                } header: {
                    Text(L10n.t("sectionButtons"))
                } footer: {
                    Text(["remoteButtonsHint", "earbudsOffHint", "volumeHint"].map { L10n.t($0) }.joined(separator: "\n\n"))
                }

                Section {
                    if !model.basicVoiceLangs.isEmpty {
                        Text(VoiceHelp.notice(for: model.basicVoiceLangs))
                            .font(.footnote)
                            .foregroundStyle(.orange)
                    }
                    VoicePicker(title: L10n.t("voiceFr"), lang: "fr", version: model.voicesVersion, selection: $settings.voiceFr) {
                        model.testVoice(lang: "fr")
                    }
                    VoicePicker(title: L10n.t("voiceEn"), lang: "en", version: model.voicesVersion, selection: $settings.voiceEn) {
                        model.testVoice(lang: "en")
                    }
                    VStack(alignment: .leading) {
                        Text("\(L10n.t("speed")): \(settings.rate, specifier: "%.1f")×")
                        Slider(value: $settings.rate, in: 0.7...1.5, step: 0.1)
                    }
                    WordPauseRow(settings: settings)
                    Toggle(L10n.t("allowSpeaker"), isOn: $settings.allowSpeaker)
                    Toggle(L10n.t("simpleSymbols"), isOn: $settings.simpleSymbols)
                    Toggle(L10n.t("dictation"), isOn: $settings.dictation)
                    if settings.dictation {
                        Picker(L10n.t("writingPace"), selection: $settings.writingPace) {
                            Text(L10n.t("paceSlow")).tag(WritingPace.slow)
                            Text(L10n.t("paceNormal")).tag(WritingPace.normal)
                            Text(L10n.t("paceFast")).tag(WritingPace.fast)
                        }
                    }
                    if settings.dictation || settings.simpleSymbols {
                        Picker(L10n.t("asidePace"), selection: $settings.asidePace) {
                            Text(L10n.t("asideSame")).tag(AsidePace.same)
                            Text(L10n.t("asideFaster")).tag(AsidePace.faster)
                            Text(L10n.t("asideFast")).tag(AsidePace.fast)
                            Text(L10n.t("asideOnce")).tag(AsidePace.once)
                        }
                    }
                    Picker(L10n.t("codeVoice"), selection: $settings.codeVoice) {
                        Text(L10n.t("codeVoiceMixed")).tag(CodeVoice.mixed)
                        Text(L10n.t("codeVoiceAnswer")).tag(CodeVoice.answer)
                        Text(L10n.t("codeVoiceEnglish")).tag(CodeVoice.english)
                    }
                    Button(L10n.t("codeSample")) { model.testCodeVoice() }
                    Picker(L10n.t("termVoice"), selection: $settings.termVoice) {
                        Text(L10n.t("termVoiceAnswer")).tag(TermVoice.answer)
                        Text(L10n.t("termVoiceEnglish")).tag(TermVoice.english)
                    }
                    Picker(L10n.t("repeat"), selection: $settings.repeatMode) {
                        Text(L10n.t("repeatOff")).tag(RepeatMode.off)
                        Text(L10n.t("repeatOnce")).tag(RepeatMode.once)
                        Text(L10n.t("repeatLoop")).tag(RepeatMode.loop)
                    }
                } header: {
                    Text(L10n.t("sectionVoice"))
                } footer: {
                    Text(voiceFooter)
                }

                Section {
                    Button(L10n.t("welcomeAgain")) {
                        if keyDraft != model.apiKey { model.saveKey(keyDraft) }
                        dismiss()
                        model.restartWelcome()
                    }
                    Text(L10n.t("privacy")).font(.footnote).foregroundStyle(.secondary)
                }
            }
            .scrollDismissesKeyboard(.interactively)
            .numberPadDone()
            .navigationTitle(L10n.t("settings"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(L10n.t("done")) {
                        // a key pasted but not saved is saved now; a malformed one keeps the sheet open
                        if keyDraft != model.apiKey, let problem = model.saveKey(keyDraft) { keyStatus = problem; return }
                        dismiss()
                    }
                }
            }
            .onAppear { keyDraft = model.apiKey }
            .onDisappear { if keyDraft != model.apiKey { model.saveKey(keyDraft) } }   // swiped down
            .onChange(of: settings.rate) { _, _ in model.applyVoiceSettings() }
            .onChange(of: settings.writingPace) { _, _ in model.applyVoiceSettings() }
            .onChange(of: settings.asidePace) { _, _ in model.applyVoiceSettings() }
            .onChange(of: settings.voiceFr) { _, _ in model.applyVoiceSettings() }
            .onChange(of: settings.voiceEn) { _, _ in model.applyVoiceSettings() }
        }
    }

    /// The voice section's notes, then how to get a natural voice (or that one is there).
    /// (one joined list: a chain of + is too slow for the compiler to type-check)
    private var voiceFooter: String {
        var notes = ["wordPauseHint", "allowSpeakerHint", "simpleSymbolsHint", "dictationHint", "asideHint", "codeVoiceHint", "termVoiceHint", "repeatHint"]
            .map { L10n.t($0) }
        notes.append(model.basicVoiceLangs.isEmpty ? L10n.t("voiceTip") : VoiceHelp.notice(for: model.basicVoiceLangs))
        return notes.joined(separator: "\n\n")
    }

    private func saveDraft() {
        if let problem = model.saveKey(keyDraft) { keyStatus = problem; return }
        keyStatus = keyDraft.isEmpty ? L10n.t("keyRemoved") : L10n.t("keySaved")
    }
}

/// How to get a natural voice: where iOS keeps them (the menu was renamed in iOS 26).
enum VoiceHelp {
    static var path: String {
        let ios26 = ProcessInfo.processInfo.isOperatingSystemAtLeast(OperatingSystemVersion(majorVersion: 26, minorVersion: 0, patchVersion: 0))
        return L10n.t(ios26 ? "voicePath26" : "voicePathOld")
    }

    /// The note for languages ("fr", "en") that only have basic voices.
    static func notice(for langs: [String]) -> String {
        let both = langs.contains("fr") && langs.contains("en")
        let key = both ? "Both" : (langs.first == "fr" ? "Fr" : "En")
        return L10n.t("voiceBasicNotice", ["langs": L10n.t("voiceLang" + key), "menu": L10n.t("voiceMenu" + key), "path": path])
    }

    /// "Thomas (France) · Enhanced"
    static func label(_ voice: AVSpeechSynthesisVoice) -> String {
        let quality: String
        switch VoiceTier.of(voice) {
        case .premium: quality = L10n.t("qualityPremium")
        case .enhanced: quality = L10n.t("qualityEnhanced")
        default: quality = L10n.t("qualityStandard")
        }
        let region = voice.language.split(separator: "-").dropFirst().first.map(String.init) ?? ""
        let place = Locale(identifier: L10n.language).localizedString(forRegionCode: region) ?? voice.language
        return "\(voice.name) (\(place)) · \(quality)"
    }
}

private struct VoicePicker: View {
    let title: String
    let lang: String
    /// AppModel.voicesVersion: changes when voices are downloaded or deleted, to list them again.
    let version: Int
    @Binding var selection: String
    let onTest: () -> Void

    var body: some View {
        let voices = Speaker.voices(for: lang)
        let best = Speaker.bestVoice(for: lang, preferred: nil)
        HStack {
            Picker(title, selection: $selection) {
                Text(best.map { L10n.t("voiceBestNamed", ["name": VoiceHelp.label($0)]) } ?? L10n.t("voiceBest")).tag("")
                ForEach(voices, id: \.identifier) { voice in
                    Text(VoiceHelp.label(voice)).tag(voice.identifier)
                }
            }
            Button(L10n.t("testVoice"), action: onTest).buttonStyle(.bordered)
        }
        // A voice that was deleted, or a robotic one chosen before: back to the best available
        // (not while iOS is still loading its list of voices).
        .onAppear { if !selection.isEmpty && !voices.isEmpty && Speaker.chosenVoice(selection) == nil { selection = "" } }
        .id(version)
    }
}
