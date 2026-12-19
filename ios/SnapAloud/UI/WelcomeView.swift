import SwiftUI

/// The pages of the introduction, in order.
enum WelcomeStep: String, CaseIterable, Identifiable {
    case hello, course, key, photos, sound
    var id: String { rawValue }

    /// What is left to do: everything for a newcomer. Someone who already had the app only chooses a
    /// course, and allows the photos if new ones should be answered by themselves and can't be yet.
    static func needed(hasKey: Bool, photosReady: Bool) -> [WelcomeStep] {
        if hasKey { return photosReady ? [.course] : [.course, .photos] }
        return allCases
    }
}

/// The introduction: one thing at a time, each of them can be left for later.
struct WelcomeView: View {
    @EnvironmentObject private var model: AppModel
    // kept from the start: the list must not change while the key or the access is being given
    @State private var steps: [WelcomeStep]
    @State private var index: Int
    @State private var asking = false
    @State private var photosRefused = false
    private let onFinish: () -> Void

    init(steps: [WelcomeStep], startAt: WelcomeStep? = nil, onFinish: @escaping () -> Void) {
        let list = steps.isEmpty ? [WelcomeStep.course] : steps
        _steps = State(initialValue: list)
        _index = State(initialValue: startAt.flatMap { list.firstIndex(of: $0) } ?? 0)
        self.onFinish = onFinish
    }

    private var step: WelcomeStep { steps[min(index, steps.count - 1)] }
    private var isLast: Bool { index >= steps.count - 1 }

    var body: some View {
        VStack(spacing: 0) {
            if steps.count > 1 { progress }
            ScrollView {
                page
                    .padding(.horizontal, 24)
                    .padding(.top, 20)
                    .padding(.bottom, 24)
                    .frame(maxWidth: 560)
                    .frame(maxWidth: .infinity)
            }
            .id(step)                                        // each page starts at its top
            .scrollDismissesKeyboard(.interactively)
            buttons
        }
        .background(Color(.systemGroupedBackground))
    }

    private var progress: some View {
        HStack(spacing: 12) {
            Button { withAnimation { index -= 1 } } label: {
                Image(systemName: "chevron.left").font(.body.weight(.semibold)).frame(width: 32, height: 32)
            }
            .opacity(index > 0 ? 1 : 0)
            .disabled(index == 0)
            .accessibilityLabel(L10n.t("back"))
            HStack(spacing: 6) {
                ForEach(steps.indices, id: \.self) { i in
                    Capsule().fill(i <= index ? Color.accentColor : Color.primary.opacity(0.12)).frame(height: 5)
                }
            }
            .accessibilityElement()
            .accessibilityLabel("\(index + 1)/\(steps.count)")
            Color.clear.frame(width: 32, height: 32)         // the bar stays centred
        }
        .padding(.horizontal, 16)
        .padding(.top, 8)
    }

    @ViewBuilder private var page: some View {
        switch step {
        case .hello: HelloPage()
        case .course: CoursePage(settings: model.settings)
        case .key: KeyPage()
        case .photos: PhotosPage(settings: model.settings, refused: photosRefused)
        case .sound: SoundPage(settings: model.settings)
        }
    }

    // MARK: the buttons at the bottom

    private var buttons: some View {
        VStack(spacing: 6) {
            Button(action: primary) {
                Text(primaryTitle).font(.headline).frame(maxWidth: .infinity, minHeight: 34)
            }
            .buttonStyle(.borderedProminent)
            .buttonBorderShape(.capsule)
            .controlSize(.large)
            .disabled(asking || (step == .key && model.apiKey.isEmpty))
            if let title = secondaryTitle {
                Button(title, action: secondary).font(.subheadline).frame(minHeight: 36).disabled(asking)
            }
        }
        .frame(maxWidth: 560)
        .padding(.horizontal, 24)
        .padding(.top, 10)
        .padding(.bottom, 8)
    }

    private var mustAllowPhotos: Bool { step == .photos && !photosRefused && !PhotoWatcher.hasFullAccess }

    private var primaryTitle: String {
        if mustAllowPhotos { return L10n.t("welcomePhotosAllow") }
        if step == .hello { return L10n.t("start") }
        return L10n.t(isLast ? "finish" : "next")
    }

    private var secondaryTitle: String? {
        if step == .key && model.apiKey.isEmpty { return L10n.t("later") }
        if step == .photos && !photosRefused { return L10n.t("welcomePhotosNo") }
        return nil
    }

    private func primary() {
        guard mustAllowPhotos else {
            if step == .photos { model.settings.listening = PhotoWatcher.hasFullAccess }
            forward()
            return
        }
        asking = true
        Task {
            let allowed = await PhotoWatcher.requestAccess()
            asking = false
            if allowed {
                model.settings.listening = true
                forward()
            } else {
                withAnimation { photosRefused = true }
            }
        }
    }

    private func secondary() {
        if step == .photos { model.settings.listening = false }
        forward()
    }

    private func forward() {
        if isLast { onFinish() } else { withAnimation { index += 1 } }
    }
}

// MARK: - The pages

/// The picture, the title and the sentence at the top of a page.
private struct PageHead: View {
    let icon: String
    let title: String
    let text: String

    var body: some View {
        VStack(spacing: 14) {
            ZStack {
                Circle().fill(Color.accentColor.opacity(0.12)).frame(width: 96, height: 96)
                Image(systemName: icon).font(.system(size: 40, weight: .semibold)).foregroundStyle(.tint)
                Circle().fill(Color.snapYellow).frame(width: 18, height: 18).offset(x: 36, y: -30)
            }
            .accessibilityHidden(true)
            Text(title)
                .font(.title.weight(.bold))
                .multilineTextAlignment(.center)
                .accessibilityAddTraits(.isHeader)
            Text(text).font(.body).foregroundStyle(.secondary).multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity)
    }
}

/// "1  Open Google AI Studio…"
struct NumberedLine: View {
    let number: Int
    let text: String
    var detail = ""
    var done = false

    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            ZStack {
                Circle().fill(done ? Color.accentColor : Color.accentColor.opacity(0.12)).frame(width: 28, height: 28)
                if done {
                    Image(systemName: "checkmark").font(.caption.weight(.bold)).foregroundStyle(Color.white)
                } else {
                    Text("\(number)").font(.subheadline.weight(.bold)).foregroundStyle(.tint)
                }
            }
            .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 2) {
                Text(text).font(detail.isEmpty ? .subheadline : .headline)
                if !detail.isEmpty { Text(detail).font(.subheadline).foregroundStyle(.secondary) }
            }
            .frame(maxWidth: .infinity, minHeight: 28, alignment: .leading)
        }
        .accessibilityElement(children: .combine)
    }
}

private struct HelloPage: View {
    var body: some View {
        VStack(spacing: 24) {
            PageHead(icon: "camera.viewfinder", title: L10n.t("helloTitle"), text: L10n.t("helloText"))
            VStack(alignment: .leading, spacing: 18) {
                NumberedLine(number: 1, text: L10n.t("hello1"), detail: L10n.t("hello1Text"))
                NumberedLine(number: 2, text: L10n.t("hello2"), detail: L10n.t("hello2Text"))
                NumberedLine(number: 3, text: L10n.t("hello3"), detail: L10n.t("hello3Text"))
            }
            .card()
        }
    }
}

private struct CoursePage: View {
    @ObservedObject var settings: Settings

    var body: some View {
        VStack(spacing: 20) {
            VStack(spacing: 8) {
                Text(L10n.t("helloCourseTitle")).font(.title.weight(.bold)).multilineTextAlignment(.center)
                    .accessibilityAddTraits(.isHeader)
                Text(L10n.t("helloCourseText")).font(.subheadline).foregroundStyle(.secondary).multilineTextAlignment(.center)
            }
            .frame(maxWidth: .infinity)
            CourseGrid(settings: settings)
        }
    }
}

private struct KeyPage: View {
    @EnvironmentObject private var model: AppModel
    @State private var draft = ""
    @State private var status = ""
    @State private var works = false
    @State private var checking = false

    var body: some View {
        VStack(spacing: 20) {
            PageHead(icon: "key.fill", title: L10n.t("welcomeKeyTitle"), text: L10n.t("welcomeKeyText"))
            VStack(alignment: .leading, spacing: 14) {
                NumberedLine(number: 1, text: L10n.t("welcomeKey1"))
                if let url = URL(string: "https://aistudio.google.com/apikey") {
                    Link(destination: url) {
                        Label(L10n.t("welcomeKeyOpen"), systemImage: "arrow.up.right.square").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.bordered)
                    .buttonBorderShape(.capsule)
                }
                NumberedLine(number: 2, text: L10n.t("welcomeKey2"))
                NumberedLine(number: 3, text: L10n.t("welcomeKey3"), done: works)
                HStack(spacing: 10) {
                    SecureField(L10n.t("keyPlaceholder"), text: $draft)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .font(.system(.body, design: .monospaced))
                        .submitLabel(.done)
                        .onSubmit(check)
                        .padding(.horizontal, 12)
                        .frame(minHeight: 40)
                        .background(Color(.tertiarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    PasteButton(payloadType: String.self) { strings in
                        guard let pasted = strings.first else { return }
                        Task { @MainActor in
                            draft = pasted
                            check()
                        }
                    }
                    .labelStyle(.iconOnly)
                    .buttonBorderShape(.capsule)
                }
                if checking {
                    HStack(spacing: 8) {
                        ProgressView().controlSize(.small)
                        Text(L10n.t("keyChecking")).font(.footnote).foregroundStyle(.secondary)
                    }
                } else if !status.isEmpty {
                    Label(status, systemImage: works ? "checkmark.circle.fill" : "exclamationmark.triangle.fill")
                        .font(.footnote)
                        .foregroundStyle(works ? Color.green : Color.orange)
                }
                if !checking && !draft.isEmpty && !works {
                    Button(L10n.t("welcomeKeyCheck"), action: check).font(.subheadline.weight(.semibold))
                }
            }
            .card()
        }
        .onAppear {
            guard !model.apiKey.isEmpty, draft.isEmpty else { return }
            draft = model.apiKey
            works = true
            status = L10n.t("keySaved")
        }
        .onChange(of: draft) { _, now in
            if now != model.apiKey { works = false; status = "" }
        }
    }

    /// A key that works is kept; one that couldn't be checked (no internet) is kept too, and says so.
    private func check() {
        let typed = draft.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !typed.isEmpty, !checking else { return }
        checking = true
        Task {
            let result = await model.checkKey(typed)
            checking = false
            works = result.works
            status = result.message
            guard !result.rejected else { return }
            if let problem = model.saveKey(typed) {
                works = false
                status = problem
                return
            }
            draft = model.apiKey
            if !result.works { status = "\(result.message) \(L10n.t("welcomeKeyKept"))" }
        }
    }
}

private struct PhotosPage: View {
    @ObservedObject var settings: Settings
    let refused: Bool

    var body: some View {
        VStack(spacing: 20) {
            PageHead(icon: "photo.badge.checkmark", title: L10n.t("welcomePhotosTitle"), text: L10n.t("welcomePhotosText"))
            VStack(alignment: .leading, spacing: 12) {
                Toggle(L10n.t("welcomePhotosIPhone"), isOn: $settings.useIPhone)
                Toggle(L10n.t("welcomePhotosGlasses"), isOn: $settings.useGlasses)
                Toggle(L10n.t("welcomePhotosCamera"), isOn: $settings.useCameras)
                Divider()
                Text(L10n.t("welcomePhotosNote")).font(.footnote).foregroundStyle(.secondary)
            }
            .card()
            if refused {
                VStack(alignment: .leading, spacing: 10) {
                    Text(L10n.t("welcomePhotosRefused")).font(.subheadline)
                    Button(L10n.t("openIOSSettings")) {
                        if let url = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(url) }
                    }
                    .buttonStyle(.bordered)
                }
                .card()
            } else if !PhotoWatcher.hasFullAccess {
                Label(L10n.t("welcomePhotosFull"), systemImage: "info.circle")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading)
            }
        }
    }
}

private struct SoundPage: View {
    @EnvironmentObject private var model: AppModel
    @ObservedObject var settings: Settings

    private var canHear: Bool { model.audio.isPrivateOutput || settings.allowSpeaker }

    var body: some View {
        VStack(spacing: 20) {
            PageHead(icon: "headphones", title: L10n.t("welcomeSoundTitle"), text: L10n.t("welcomeSoundText"))
            VStack(alignment: .leading, spacing: 14) {
                Toggle(L10n.t("allowSpeaker"), isOn: $settings.allowSpeaker)
                Divider()
                Button { model.testVoice(lang: L10n.language) } label: {
                    Label(L10n.t("welcomeSoundTest"), systemImage: "play.fill").frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
                .buttonBorderShape(.capsule)
                .disabled(!canHear)
                if !canHear { Text(L10n.t("welcomeSoundNone")).font(.footnote).foregroundStyle(.secondary) }
            }
            .card()
            if model.basicVoiceLangs.contains(L10n.language) {
                Label(VoiceHelp.notice(for: [L10n.language]), systemImage: "waveform")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
                    .card()
                    // read here, it doesn't come back on the main page (it stays in Settings)
                    .onDisappear { settings.voiceTipHidden = true }
            }
        }
    }
}
