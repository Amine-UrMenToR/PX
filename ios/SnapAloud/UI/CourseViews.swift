import SwiftUI

/// The yellow of the app's icon, for small touches (the blue is the accent colour).
extension Color {
    static let snapYellow = Color(red: 1, green: 0.83, blue: 0.23)
}

/// A picture on a soft square of the accent colour.
struct IconTile: View {
    let icon: String
    var size: CGFloat = 40

    var body: some View {
        Image(systemName: icon)
            .font(.system(size: size * 0.45, weight: .semibold))
            .foregroundStyle(.tint)
            .frame(width: size, height: size)
            .background(Color.accentColor.opacity(0.12), in: RoundedRectangle(cornerRadius: size * 0.3, style: .continuous))
            .accessibilityHidden(true)
    }
}

/// The courses of a semester as tiles to tap, with "All subjects" last.
struct CourseGrid: View {
    @EnvironmentObject private var model: AppModel
    @ObservedObject var settings: Settings
    /// Called after a tap (the sheet closes; the introduction stays).
    var onPick: () -> Void = {}

    private var semesters: [String] {
        var seen: [String] = []
        for course in model.courses where !seen.contains(course.semester) { seen.append(course.semester) }
        return seen
    }

    private let columns = [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)]

    var body: some View {
        VStack(spacing: 14) {
            Picker(L10n.t("semester"), selection: $settings.semester) {
                ForEach(semesters, id: \.self) { Text($0).tag($0) }
            }
            .pickerStyle(.segmented)
            LazyVGrid(columns: columns, spacing: 12) {
                ForEach(model.courses.filter { $0.semester == settings.semester }) { course in
                    CourseTile(icon: course.icon, name: course.name, selected: settings.course == course.id) { pick(course.id) }
                }
                CourseTile(icon: "square.grid.2x2", name: L10n.t("courseAny"), selected: model.course == nil) { pick("") }
            }
        }
        .onAppear {
            // opens on the semester of the chosen course
            if let semester = model.course?.semester { settings.semester = semester }
            if !semesters.contains(settings.semester), let first = semesters.first { settings.semester = first }
        }
    }

    private func pick(_ id: String) {
        settings.course = id
        UISelectionFeedbackGenerator().selectionChanged()
        onPick()
    }
}

private struct CourseTile: View {
    let icon: String
    let name: String
    let selected: Bool
    let action: () -> Void

    private let shape = RoundedRectangle(cornerRadius: 18, style: .continuous)

    var body: some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 10) {
                HStack(alignment: .top) {
                    IconTile(icon: icon)
                    Spacer(minLength: 4)
                    if selected {
                        Image(systemName: "checkmark.circle.fill").font(.title3).foregroundStyle(.tint)
                    }
                }
                Text(name)
                    .font(.subheadline.weight(.semibold))
                    .multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 0)
            }
            .padding(12)
            .frame(maxWidth: .infinity, minHeight: 108, alignment: .topLeading)
            .background(Color(.secondarySystemGroupedBackground), in: shape)
            .overlay(shape.strokeBorder(selected ? Color.accentColor : Color.primary.opacity(0.06), lineWidth: selected ? 2 : 1))
            .contentShape(shape)
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(selected ? .isSelected : [])
    }
}

/// The sheet to choose a course, opened from the main page.
struct CourseSheet: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    CourseGrid(settings: model.settings) { dismiss() }
                    Text(L10n.t("courseHint")).font(.footnote).foregroundStyle(.secondary)
                }
                .padding(16)
            }
            .background(Color(.systemGroupedBackground))
            .navigationTitle(L10n.t("courseTitle"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) { Button(L10n.t("done")) { dismiss() } }
            }
        }
        .presentationDetents([.fraction(0.8), .large])
        .presentationDragIndicator(.visible)
    }
}

/// The course the next photos are for, always in sight above the photo buttons.
struct CourseButton: View {
    @EnvironmentObject private var model: AppModel
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 10) {
                IconTile(icon: model.course?.icon ?? "square.grid.2x2", size: 34)
                VStack(alignment: .leading, spacing: 0) {
                    Text(caption).font(.caption2).foregroundStyle(.secondary)
                    Text(model.course?.name ?? L10n.t("courseAny"))
                        .font(.subheadline.weight(.semibold))
                        .lineLimit(1)
                        .minimumScaleFactor(0.75)
                }
                Spacer(minLength: 0)
                Image(systemName: "chevron.up.chevron.down").font(.caption.weight(.semibold)).foregroundStyle(.secondary)
            }
            .padding(.leading, 8)
            .padding(.trailing, 12)
            .frame(maxWidth: .infinity, minHeight: 48)
            .background(Color(.secondarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: 16, style: .continuous))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityHint(L10n.t("courseTitle"))
    }

    private var caption: String {
        guard let course = model.course else { return L10n.t("course") }
        return "\(L10n.t("course")) · \(course.semester)"
    }
}

/// Direct (formulas, steps, results) or explained; or just read or describe the photo.
struct KindMenu: View {
    @ObservedObject var settings: Settings

    var body: some View {
        Menu {
            KindPicker(settings: settings)
        } label: {
            VStack(alignment: .leading, spacing: 0) {
                Text(L10n.t("kindShort")).font(.caption2).foregroundStyle(.secondary)
                HStack(spacing: 4) {
                    Text(settings.mode.label).font(.subheadline.weight(.semibold)).foregroundStyle(Color.primary).lineLimit(1)
                    Image(systemName: "chevron.up.chevron.down").font(.caption2.weight(.semibold)).foregroundStyle(.secondary)
                }
            }
            .padding(.horizontal, 12)
            .frame(minHeight: 48)
            .background(Color(.secondarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: 16, style: .continuous))
            .fixedSize(horizontal: true, vertical: false)
        }
        .accessibilityLabel("\(L10n.t("kind")): \(settings.mode.label)")
    }
}

/// The kinds of answer, for the menu of the main page and for Settings.
struct KindPicker: View {
    @ObservedObject var settings: Settings

    var body: some View {
        Picker(L10n.t("kind"), selection: $settings.mode) {
            ForEach([AnswerMode.auto, .explain, .solve, .read, .describe]) { mode in
                Label(mode.label, systemImage: mode.icon).tag(mode)
            }
        }
    }
}

extension AnswerMode {
    var label: String {
        switch self {
        case .auto: return L10n.t("kindAuto")
        case .explain: return L10n.t("kindExplain")
        case .solve: return L10n.t("kindSolve")
        case .read: return L10n.t("kindRead")
        case .describe: return L10n.t("kindDescribe")
        }
    }

    var icon: String {
        switch self {
        case .auto: return "bolt"
        case .explain: return "lightbulb"
        case .solve: return "checklist"
        case .read: return "text.viewfinder"
        case .describe: return "eye"
        }
    }
}
