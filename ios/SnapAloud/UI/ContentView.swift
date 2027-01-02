import SwiftUI
import PhotosUI

struct ContentView: View {
    @EnvironmentObject private var model: AppModel
    @State private var showSettings = false
    @State private var showCourses = false
    /// Typing a number in the options: the photo bar makes room for the keyboard.
    @State private var keyboardUp = false
    @State private var showCamera = false
    @State private var pickerItem: PhotosPickerItem?

    var body: some View {
        NavigationStack {
            ScrollView {
                cards.padding(16)
            }
            .scrollDismissesKeyboard(.interactively)
            .background(Color(.systemGroupedBackground))
            .navigationTitle(L10n.t("appName"))
            .navigationBarTitleDisplayMode(.inline)
            .numberPadDone()
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button { showSettings = true } label: { Image(systemName: "gearshape") }
                        .accessibilityLabel(L10n.t("settings"))
                }
            }
            .safeAreaInset(edge: .bottom) { if !keyboardUp { dock } }
            .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillShowNotification)) { _ in keyboardUp = true }
            .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillHideNotification)) { _ in keyboardUp = false }
            .sheet(isPresented: $showSettings) {
                SettingsView(settings: model.settings).environmentObject(model)
            }
            .sheet(isPresented: $showCourses) {
                CourseSheet().environmentObject(model)
            }
            .fullScreenCover(isPresented: $showCamera) {
                CameraPicker(onPhoto: { data in model.answer(imageData: data) }, onDone: { showCamera = false })
                    .ignoresSafeArea()
            }
            .onChange(of: pickerItem) { _, item in
                guard let item else { return }
                Task {
                    if let data = try? await item.loadTransferable(type: Data.self) { model.answer(imageData: data) } else { model.photoNotLoaded() }
                    pickerItem = nil
                }
            }
        }
    }

    /// The page: what needs attention, the answer, then everything else.
    private var cards: some View {
        VStack(alignment: .leading, spacing: 16) {
            if model.apiKey.isEmpty {
                Notice(text: L10n.t("noKey"), button: L10n.t("openSettings")) { showSettings = true }
            }
            if model.photosDenied {
                Notice(text: L10n.t("needPhotos"), button: L10n.t("openIOSSettings")) {
                    if let url = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(url) }
                }
            }
            AnswerCard()
            // Only basic voices on this iPhone: how to get a natural one (gone once one is downloaded).
            if !model.basicVoiceLangs.isEmpty && !model.settings.voiceTipHidden {
                Notice(text: VoiceHelp.notice(for: model.basicVoiceLangs), button: L10n.t("voiceGotIt")) {
                    model.settings.voiceTipHidden = true
                }
            }
            #if WHATSAPP
            WhatsAppCard()
            #endif
            ListeningCard()
            if model.glasses.isSetUp { GlassesCard(glasses: model.glasses) }
            if !model.history.isEmpty { HistoryList() }
            OptionsSection(settings: model.settings)
        }
    }

    /// What comes before a photo, always in sight: the course, the kind of answer, then the photo.
    private var dock: some View {
        VStack(spacing: 10) {
            HStack(spacing: 10) {
                CourseButton { showCourses = true }
                KindMenu(settings: model.settings)
            }
            photoButtons
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background(.bar)
    }

    /// A round-cornered button with its name under the picture.
    private func sideButton(_ icon: String, _ name: String) -> some View {
        VStack(spacing: 3) {
            Image(systemName: icon).font(.title3)
            Text(name).font(.caption2).lineLimit(1).minimumScaleFactor(0.7)
        }
        .frame(width: 60, height: 54)
        .background(Color(.secondarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: 16, style: .continuous))
    }

    private var photoButtons: some View {
        HStack(spacing: 10) {
            PhotosPicker(selection: $pickerItem, matching: .images) {
                sideButton("photo.on.rectangle", L10n.t("libraryShort"))
            }
            .accessibilityLabel(L10n.t("choosePhoto"))
            Button {
                showCamera = true
            } label: {
                Label(L10n.t("takePhoto"), systemImage: "camera.fill")
                    .font(.headline)
                    .lineLimit(1)
                    .minimumScaleFactor(0.8)
                    .frame(maxWidth: .infinity, minHeight: 40)
            }
            .buttonStyle(.borderedProminent)
            .buttonBorderShape(.capsule)
            .disabled(!UIImagePickerController.isSourceTypeAvailable(.camera))
            // Tap: the newest photo. Touch and hold: the last 2 or 3 photos together.
            Menu {
                Button { Task { await model.answerLatestPhotos(1) } } label: {
                    Label(L10n.t("latestPhoto"), systemImage: "photo")
                }
                Button { Task { await model.answerLatestPhotos(2) } } label: {
                    Label(L10n.t("lastTwo"), systemImage: "photo.stack")
                }
                Button { Task { await model.answerLatestPhotos(3) } } label: {
                    Label(L10n.t("lastThree"), systemImage: "photo.stack.fill")
                }
            } label: {
                sideButton("clock.arrow.circlepath", L10n.t("latestShort"))
            } primaryAction: {
                Task { await model.answerLatestPhoto() }
            }
            .accessibilityLabel(L10n.t("latestPhoto"))
            .accessibilityHint(L10n.t("latestPhotoHint"))
        }
    }
}

private struct Notice: View {
    let text: String
    let button: String
    let action: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(text)
            Button(button, action: action).buttonStyle(.borderedProminent)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(Color.accentColor.opacity(0.12), in: RoundedRectangle(cornerRadius: 14))
    }
}

private struct GlassesCard: View {
    @EnvironmentObject private var model: AppModel
    @ObservedObject var glasses: GlassesLink

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Label(L10n.t("glassesTitle"), systemImage: "eyeglasses").font(.headline)
                Spacer()
                if glasses.phase == .ready {
                    Text(L10n.t("glassesReadyShort"))
                        .font(.caption.weight(.semibold))
                        .padding(.horizontal, 8).padding(.vertical, 3)
                        .background(Color.green.opacity(0.18), in: Capsule())
                }
            }
            switch glasses.phase {
            case .unavailable:
                Text(L10n.t("glassesUnavailable")).font(.subheadline).foregroundStyle(.secondary)
            case .notRegistered, .registering:
                Text(L10n.t("glassesSetupHint")).font(.subheadline).foregroundStyle(.secondary)
                Button(L10n.t("glassesConnect")) { Task { await glasses.register() } }
                    .buttonStyle(.borderedProminent)
                    .disabled(glasses.phase == .registering)
            case .idle, .connecting, .ready:
                Toggle(L10n.t("glassesMode"), isOn: Binding(
                    get: { glasses.enabled },
                    set: { on in Task { await model.setGlassesMode(on) } }
                ))
                Text(statusText).font(.subheadline).foregroundStyle(.secondary)
                if glasses.phase == .ready {
                    Button(L10n.t("glassesCapture")) { glasses.capture() }
                        .buttonStyle(.bordered)
                }
            }
            if !glasses.message.isEmpty {
                Text(glasses.message).font(.footnote).foregroundStyle(.orange)
            }
        }
        .card()
    }

    private var statusText: String {
        switch glasses.phase {
        case .ready:
            return L10n.t("glassesReady", ["name": glasses.deviceName.isEmpty ? L10n.t("glassesTitle") : glasses.deviceName])
        case .connecting:
            return L10n.t("glassesConnecting")
        default:
            return L10n.t("glassesOffHint")
        }
    }
}

private struct ListeningCard: View {
    @EnvironmentObject private var model: AppModel

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Toggle(isOn: Binding(
                get: { model.settings.listening },
                set: { on in Task { await model.setListening(on) } }
            )) {
                Label(L10n.t("listening"), systemImage: model.settings.listening ? "ear.fill" : "ear")
                    .font(.headline)
            }
            Text(model.settings.listening ? L10n.t("listeningOn") : L10n.t("listeningOff"))
                .font(.subheadline)
                .foregroundStyle(.secondary)
            if !model.audio.routeName.isEmpty {
                Label(L10n.t("audioTo", ["route": model.audio.routeName]),
                      systemImage: model.audio.isBluetooth ? "eyeglasses" : (model.audio.isPrivateOutput ? "headphones" : "speaker.slash"))
                    .font(.footnote)
                    .foregroundStyle(.secondary)
            }
            if !model.audio.isPrivateOutput && !model.settings.allowSpeaker {
                Text(L10n.t("speakerBlocked"))
                    .font(.footnote)
                    .foregroundStyle(.orange)
            }
            if model.settings.remoteButtons {
                Label(L10n.t("buttonsShort"), systemImage: "hand.tap")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
            }
        }
        .card()
    }
}

private struct AnswerCard: View {
    @EnvironmentObject private var model: AppModel

    /// The answer as it is written: formulas drawn, one part per question.
    private var written: AnswerContent {
        AnswerContent(markdown: model.answerMarkdown,
                      pieces: model.pieces.map { AnswerContent.Passage(id: $0.id, markdown: $0.markdown) },
                      lang: model.pieces.last?.lang ?? L10n.language,
                      arriving: model.busy,
                      current: model.speaker.currentId ?? -1)
    }

    /// Every word as the voice says it ("X au carré").
    private var spokenWords: some View {
        ForEach(model.pieces) { piece in
            Text(piece.text)
                .font(.system(.body, design: .serif))
                .fontWeight(piece.isHeading ? .semibold : .regular)
                .padding(.top, piece.isHeading ? 10 : 4)
                .padding(.bottom, 4)
                .padding(.horizontal, 8)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(model.speaker.currentId == piece.id ? Color.yellow.opacity(0.35) : Color.clear,
                            in: RoundedRectangle(cornerRadius: 8))
        }
    }

    /// Nothing yet: what to do, in three lines.
    private var isEmpty: Bool {
        model.photo == nil && model.answerMarkdown.isEmpty && model.errorText.isEmpty && !model.busy
    }

    private var emptyState: some View {
        VStack(alignment: .leading, spacing: 14) {
            Label(L10n.t("emptyTitle"), systemImage: "sparkles").font(.headline)
            NumberedLine(number: 1, text: model.course.map { L10n.t("empty1Done", ["name": $0.name]) } ?? L10n.t("empty1"),
                         done: model.course != nil)
            NumberedLine(number: 2, text: L10n.t(model.settings.listening && model.settings.useIPhone ? "empty2Auto" : "empty2"))
            NumberedLine(number: 3, text: L10n.t("empty3"))
            // "Skipped a photo…", "2 photos received…"
            if !model.status.isEmpty {
                Text(model.status).font(.footnote).foregroundStyle(.secondary)
            }
        }
    }

    var body: some View {
        Group {
            if isEmpty { emptyState } else { answer }
        }
        .card()
    }

    /// Asks again, after an error or once another course was chosen.
    private func againButton(_ title: String) -> some View {
        Button { model.answerAgain() } label: { Label(title, systemImage: "arrow.clockwise") }
            .buttonStyle(.borderedProminent)
            .buttonBorderShape(.capsule)
            .controlSize(.small)
    }

    private var answer: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(alignment: .center, spacing: 12) {
                Group {
                    if let image = model.photo {
                        Image(uiImage: image).resizable().scaledToFill()
                    } else {
                        Image(systemName: "photo").font(.title2).foregroundStyle(.secondary)
                    }
                }
                .frame(width: 64, height: 64)
                .background(Color(.tertiarySystemGroupedBackground))
                .clipShape(RoundedRectangle(cornerRadius: 12))
                .overlay(alignment: .bottomTrailing) {
                    if model.photoCount > 1 && model.photo != nil { PhotoCountBadge(count: model.photoCount) }
                }
                VStack(alignment: .leading, spacing: 4) {
                    if let course = model.answerCourse {
                        Label(course.name, systemImage: course.icon).font(.subheadline.weight(.semibold)).foregroundStyle(.tint)
                    }
                    Text(model.status).font(.subheadline).foregroundStyle(.secondary)
                    if model.busy { ProgressView().controlSize(.small) }
                }
                Spacer(minLength: 0)
            }
            if model.waitingPhotos > 0 {
                VStack(alignment: .leading, spacing: 8) {
                    Text(model.waitingPhotos == 1 ? L10n.t("waitingOne") : L10n.t("waitingMany", ["n": "\(model.waitingPhotos)"]))
                        .font(.footnote)
                    HStack(spacing: 8) {
                        Button(L10n.t("answerNewest")) { Task { await model.answerLatestPhotos(1) } }
                        Button(L10n.t("lastTwo")) { Task { await model.answerLatestPhotos(2) } }
                        Button(L10n.t("lastThree")) { Task { await model.answerLatestPhotos(3) } }
                    }
                    .buttonStyle(.bordered)
                    .controlSize(.small)
                }
                .padding(10)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Color.accentColor.opacity(0.10), in: RoundedRectangle(cornerRadius: 12))
            }
            if !model.errorText.isEmpty {
                Text(model.errorText)
                    .padding(12)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(Color.red.opacity(0.12), in: RoundedRectangle(cornerRadius: 12))
                if model.canAnswerAgain { againButton(L10n.t("retry")) }
            } else if model.canAnswerAgain && model.answerCourse?.id != model.course?.id {
                againButton(L10n.t("answerAgain", ["name": model.course?.name ?? L10n.t("courseAny")]))
            }
            if !model.answerMarkdown.isEmpty {
                Picker(L10n.t("answerView"), selection: Binding(
                    get: { model.settings.answerView },
                    set: { model.settings.answerView = $0 }
                )) {
                    Text(L10n.t("answerWritten")).tag(AnswerView.written)
                    Text(L10n.t("answerSpoken")).tag(AnswerView.spoken)
                }
                .pickerStyle(.segmented)
                .labelsHidden()
                if model.settings.answerView == .written && AnswerPageController.pageURL != nil {
                    FormattedAnswer(content: written)
                } else {
                    spokenWords
                }
                Button {
                    UIPasteboard.general.string = model.answerMarkdown
                } label: {
                    Label(L10n.t("copyAnswer"), systemImage: "doc.on.doc")
                }
                .buttonStyle(.bordered)
                .controlSize(.small)
            }
            if !model.warning.isEmpty {
                Label(model.warning, systemImage: "exclamationmark.triangle.fill").font(.footnote.weight(.medium)).foregroundStyle(.orange)
            }
            if !model.checkedNote.isEmpty {
                Label(model.checkedNote, systemImage: "checkmark.seal.fill").font(.footnote).foregroundStyle(.green)
            }
            if !model.note.isEmpty {
                Text(model.note).font(.footnote).foregroundStyle(.secondary)
            }
            if !model.headphoneNote.isEmpty {
                Text(model.headphoneNote).font(.footnote).foregroundStyle(.secondary)
            }
            if !model.pieces.isEmpty {
                HStack(spacing: 12) {
                    // nothing being read: play reads the answer (from the start)
                    Button { if model.speaker.isSpeaking || model.speaker.isPaused { model.togglePause() } else { model.replay() } } label: {
                        Image(systemName: model.speaker.isSpeaking && !model.speaker.isPaused ? "pause.fill" : "play.fill")
                    }
                    .accessibilityLabel(L10n.t(model.speaker.isSpeaking && !model.speaker.isPaused ? "pause" : "play"))
                    Button { model.goBack() } label: { Image(systemName: "gobackward") }
                        .accessibilityLabel(L10n.t("actBack"))
                    Button { model.skipAhead() } label: { Image(systemName: "goforward") }
                        .disabled(!model.speaker.isSpeaking)
                        .accessibilityLabel(L10n.t("actForward"))
                    Button { model.stopAll() } label: { Image(systemName: "stop.fill") }
                        .accessibilityLabel(L10n.t("stop"))
                    Button { model.replay() } label: { Image(systemName: "arrow.counterclockwise") }
                        .accessibilityLabel(L10n.t("replay"))
                    Spacer()
                }
                .buttonStyle(.bordered)
                .font(.title3)
            }
        }
    }
}

/// Everything that is set once and rarely touched, folded under one line (and remembered).
private struct OptionsSection: View {
    @EnvironmentObject private var model: AppModel
    @ObservedObject var settings: Settings

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Button { withAnimation { settings.optionsOpen.toggle() } } label: {
                HStack(spacing: 12) {
                    IconTile(icon: "slider.horizontal.3", size: 34)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(L10n.t("optionsTitle")).font(.headline)
                        Text(L10n.t("optionsHint")).font(.footnote).foregroundStyle(.secondary).multilineTextAlignment(.leading)
                    }
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.down")
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(.secondary)
                        .rotationEffect(.degrees(settings.optionsOpen ? 180 : 0))
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .card()
            if settings.optionsOpen {
                QuickCard(settings: settings)
                SourcesCard(settings: settings)
                if !model.glasses.isSetUp { GlassesCard(glasses: model.glasses) }
            }
        }
    }
}

/// Which photos are answered automatically: the iPhone's camera, glasses, other cameras, and
/// photos received or saved from other apps (WhatsApp…), each on or off.
private struct SourcesCard: View {
    @ObservedObject var settings: Settings

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label(L10n.t("srcTitle"), systemImage: "photo.on.rectangle.angled").font(.headline)
            VStack(alignment: .leading, spacing: 6) {
                SourceToggles(settings: settings)
            }
            .font(.subheadline)
            Text(L10n.t("srcUnknownHint")).font(.footnote).foregroundStyle(.secondary)
        }
        .card()
    }
}

/// The choices used most, right on the page: the waits and amounts (any number) and what the
/// buttons do.
private struct QuickCard: View {
    @ObservedObject var settings: Settings

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label(L10n.t("quickTitle"), systemImage: "slider.horizontal.3").font(.headline)
            VStack(alignment: .leading, spacing: 8) {
                WordPauseRow(settings: settings)
                Divider()
                TimingRows(settings: settings)
                Divider()
                ButtonChoices(settings: settings)
                Divider()
                Toggle(L10n.t("simpleSymbols"), isOn: $settings.simpleSymbols)
            }
            .font(.subheadline)
            Text(L10n.t("quickHint")).font(.footnote).foregroundStyle(.secondary)
        }
        .card()
    }
}

/// "×3" on a thumbnail: the answer is about the last 3 photos.
private struct PhotoCountBadge: View {
    let count: Int

    var body: some View {
        Text("×\(count)")
            .font(.caption2.weight(.bold))
            .padding(.horizontal, 5).padding(.vertical, 2)
            .background(.ultraThinMaterial, in: Capsule())
            .padding(3)
            .accessibilityLabel(L10n.t("photosCount", ["n": "\(count)"]))
    }
}

private struct HistoryList: View {
    @EnvironmentObject private var model: AppModel

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(L10n.t("history")).font(.headline)
            ForEach(model.history) { entry in
                Button { model.replay(entry.pieces) } label: {
                    HStack(spacing: 12) {
                        if let image = entry.thumbnail {
                            Image(uiImage: image).resizable().scaledToFill()
                                .frame(width: 44, height: 44)
                                .clipShape(RoundedRectangle(cornerRadius: 8))
                                .overlay(alignment: .bottomTrailing) {
                                    if entry.photoCount > 1 { PhotoCountBadge(count: entry.photoCount) }
                                }
                        }
                        VStack(alignment: .leading, spacing: 2) {
                            Text(entry.pieces.first?.text ?? "").lineLimit(2).font(.subheadline)
                            HStack(spacing: 4) {
                                if !entry.course.isEmpty { Text("\(entry.course) ·") }
                                Text(entry.date, style: .time)
                            }
                            .font(.caption)
                            .foregroundStyle(.secondary)
                            .lineLimit(1)
                            if !entry.warning.isEmpty {
                                Label(entry.warning, systemImage: "exclamationmark.triangle")
                                    .font(.caption)
                                    .foregroundStyle(.orange)
                                    .lineLimit(2)
                            }
                        }
                        Spacer(minLength: 0)
                        Image(systemName: "play.circle").foregroundStyle(.tint)
                    }
                }
                .buttonStyle(.plain)
            }
        }
        .card()
    }
}
