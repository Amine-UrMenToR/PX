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
                    Picker(L10n.t("mode"), selection: $settings.mode) {
                        Text(L10n.t("modeAuto")).tag(AnswerMode.auto)
                        Text(L10n.t("modeRead")).tag(AnswerMode.read)
                        Text(L10n.t("modeSolve")).tag(AnswerMode.solve)
                        Text(L10n.t("modeExplain")).tag(AnswerMode.explain)
                        Text(L10n.t("modeDescribe")).tag(AnswerMode.describe)
                    }
                }

                Section {
                    Toggle(L10n.t("srcGlasses"), isOn: $settings.useGlasses)
                    Toggle(L10n.t("srcCamera"), isOn: $settings.useCameras)
                    Toggle(L10n.t("srcIPhone"), isOn: $settings.useIPhone)
                    Toggle(L10n.t("srcUnknown"), isOn: $settings.useUnknown)
                    Toggle(L10n.t("recentOnly"), isOn: $settings.recentOnly)
                    Picker(L10n.t("groupWait"), selection: $settings.groupWait) {
                        Text(L10n.t("groupWaitOff")).tag(GroupWait.off)
                        ForEach([GroupWait.short, GroupWait.normal, GroupWait.long]) { wait in
                            Text(L10n.t("groupWaitSeconds", ["s": String(wait.rawValue)])).tag(wait)
                        }
                    }
                    Picker(L10n.t("whileBusy"), selection: $settings.whileBusy) {
                        Text(L10n.t("whileBusyIgnore")).tag(WhileBusy.ignore)
                        Text(L10n.t("whileBusyInterrupt")).tag(WhileBusy.interrupt)
                        Text(L10n.t("whileBusyQueue")).tag(WhileBusy.queue)
                    }
                } header: {
                    Text(L10n.t("sectionSources"))
                } footer: {
                    Text(["groupWaitHint", "whileBusyHint", "sourcesHint"].map { L10n.t($0) }.joined(separator: "\n\n"))
                }

                Section {
                    Toggle(L10n.t("remoteButtons"), isOn: $settings.remoteButtons)
                    ButtonChoices(settings: settings)
                    Toggle(L10n.t("resumeOnReconnect"), isOn: $settings.resumeOnReconnect)
                } header: {
                    Text(L10n.t("sectionButtons"))
                } footer: {
                    Text(["remoteButtonsHint", "volumeHint", "resumeHint"].map { L10n.t($0) }.joined(separator: "\n\n"))
                }

                Section {
                    VoicePicker(title: L10n.t("voiceFr"), lang: "fr", selection: $settings.voiceFr) { model.testVoice(lang: "fr") }
                    VoicePicker(title: L10n.t("voiceEn"), lang: "en", selection: $settings.voiceEn) { model.testVoice(lang: "en") }
                    VStack(alignment: .leading) {
                        Text("\(L10n.t("speed")): \(settings.rate, specifier: "%.1f")×")
                        Slider(value: $settings.rate, in: 0.7...1.5, step: 0.1)
                    }
                    Toggle(L10n.t("allowSpeaker"), isOn: $settings.allowSpeaker)
                    Toggle(L10n.t("dictation"), isOn: $settings.dictation)
                    if settings.dictation {
                        Picker(L10n.t("writingPace"), selection: $settings.writingPace) {
                            Text(L10n.t("paceSlow")).tag(WritingPace.slow)
                            Text(L10n.t("paceNormal")).tag(WritingPace.normal)
                            Text(L10n.t("paceFast")).tag(WritingPace.fast)
                        }
                    }
                    Picker(L10n.t("codeVoice"), selection: $settings.codeVoice) {
                        Text(L10n.t("codeVoiceMixed")).tag(CodeVoice.mixed)
                        Text(L10n.t("codeVoiceAnswer")).tag(CodeVoice.answer)
                        Text(L10n.t("codeVoiceEnglish")).tag(CodeVoice.english)
                    }
                    Button(L10n.t("codeSample")) { model.testCodeVoice() }
                    Picker(L10n.t("repeat"), selection: $settings.repeatMode) {
                        Text(L10n.t("repeatOff")).tag(RepeatMode.off)
                        Text(L10n.t("repeatOnce")).tag(RepeatMode.once)
                        Text(L10n.t("repeatLoop")).tag(RepeatMode.loop)
                    }
                } header: {
                    Text(L10n.t("sectionVoice"))
                } footer: {
                    // (one joined list: a chain of + is too slow for the compiler to type-check)
                    Text(["allowSpeakerHint", "dictationHint", "codeVoiceHint", "repeatHint", "voiceTip"]
                        .map { L10n.t($0) }
                        .joined(separator: "\n\n"))
                }

                Section {
                    Text(L10n.t("privacy")).font(.footnote).foregroundStyle(.secondary)
                }
            }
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
            .onChange(of: settings.voiceFr) { _, _ in model.applyVoiceSettings() }
            .onChange(of: settings.voiceEn) { _, _ in model.applyVoiceSettings() }
        }
    }

    private func saveDraft() {
        if let problem = model.saveKey(keyDraft) { keyStatus = problem; return }
        keyStatus = keyDraft.isEmpty ? L10n.t("keyRemoved") : L10n.t("keySaved")
    }
}

private struct VoicePicker: View {
    let title: String
    let lang: String
    @Binding var selection: String
    let onTest: () -> Void

    var body: some View {
        HStack {
            Picker(title, selection: $selection) {
                Text(L10n.t("voiceBest")).tag("")
                ForEach(Speaker.voices(for: lang), id: \.identifier) { voice in
                    Text("\(voice.name) · \(voice.language)").tag(voice.identifier)
                }
            }
            Button(L10n.t("testVoice"), action: onTest).buttonStyle(.bordered)
        }
    }
}
