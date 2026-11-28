import Foundation
import Photos
import ImageIO
import UIKit

/// Where a photo came from, read from the camera make/model inside the image (EXIF/TIFF).
enum PhotoSource: String {
    case glasses, camera, iphone, unknown

    static func classify(make: String, model: String) -> PhotoSource {
        let m = make.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        let all = "\(m) \(model.lowercased())"
        if ["meta", "ray-ban", "rayban", "oakley", "luxottica", "stories"].contains(where: { all.contains($0) }) { return .glasses }
        if m == "apple" { return .iphone }
        if m.isEmpty && model.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { return .unknown }
        return .camera
    }

    var label: String {
        switch self {
        case .glasses: return L10n.t("sourceGlasses")
        case .camera: return L10n.t("sourceCamera")
        case .iphone: return L10n.t("sourceIPhone")
        case .unknown: return L10n.t("sourceUnknown")
        }
    }
}

/// A photo ready to send: a downscaled JPEG and where it came from.
struct PreparedPhoto {
    let jpeg: Data
    let thumbnail: UIImage?
    let source: PhotoSource
    let cameraName: String
}

enum PhotoLoader {
    /// Camera make/model and a JPEG no larger than `maxEdge`, with orientation applied.
    static func prepare(imageData: Data, maxEdge: Int = 2048) -> PreparedPhoto? {
        guard let source = CGImageSourceCreateWithData(imageData as CFData, nil) else { return nil }
        var make = "", model = ""
        if let props = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any],
           let tiff = props[kCGImagePropertyTIFFDictionary] as? [CFString: Any] {
            make = tiff[kCGImagePropertyTIFFMake] as? String ?? ""
            model = tiff[kCGImagePropertyTIFFModel] as? String ?? ""
        }
        let options: [CFString: Any] = [
            kCGImageSourceCreateThumbnailFromImageAlways: true,
            kCGImageSourceCreateThumbnailWithTransform: true,
            kCGImageSourceThumbnailMaxPixelSize: maxEdge,
        ]
        guard let cgImage = CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary) else { return nil }
        let image = UIImage(cgImage: cgImage)
        guard let jpeg = image.jpegData(compressionQuality: 0.85) else { return nil }
        // The screen and the history only show a small picture: keep a small one (20 history
        // entries of decoded 2048 px images would hold about 250 MB).
        let small: [CFString: Any] = [
            kCGImageSourceCreateThumbnailFromImageAlways: true,
            kCGImageSourceCreateThumbnailWithTransform: true,
            kCGImageSourceThumbnailMaxPixelSize: 400,
        ]
        let thumbnail = CGImageSourceCreateThumbnailAtIndex(source, 0, small as CFDictionary).map { UIImage(cgImage: $0) } ?? image
        let name = [make, model].filter { !$0.isEmpty }.joined(separator: " ")
        return PreparedPhoto(jpeg: jpeg, thumbnail: thumbnail, source: PhotoSource.classify(make: make, model: model), cameraName: name)
    }

    /// Where a photo came from, read from its camera make and model without decoding the image.
    static func source(of imageData: Data) -> PhotoSource {
        guard let source = CGImageSourceCreateWithData(imageData as CFData, nil),
              let props = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any],
              let tiff = props[kCGImagePropertyTIFFDictionary] as? [CFString: Any] else { return .unknown }
        return PhotoSource.classify(make: tiff[kCGImagePropertyTIFFMake] as? String ?? "",
                                    model: tiff[kCGImagePropertyTIFFModel] as? String ?? "")
    }

    /// The original file of a library photo (downloads it from iCloud if needed).
    static func data(for asset: PHAsset) async -> Data? {
        await withCheckedContinuation { continuation in
            let options = PHImageRequestOptions()
            options.isNetworkAccessAllowed = true
            options.deliveryMode = .highQualityFormat
            options.version = .current
            PHImageManager.default().requestImageDataAndOrientation(for: asset, options: options) { data, _, _, _ in
                continuation.resume(returning: data)
            }
        }
    }

    /// The newest photos in the library, newest first.
    static func latestAssets(_ count: Int) -> [PHAsset] {
        let options = PHFetchOptions()
        options.sortDescriptors = [NSSortDescriptor(key: "creationDate", ascending: false)]
        options.fetchLimit = max(1, count)
        let result = PHAsset.fetchAssets(with: .image, options: options)
        return (0..<result.count).map { result.object(at: $0) }
    }
}

/// Tells the app when photos are added to the library (by the Meta AI app importing glasses
/// photos, a camera app saving its shots, or the iPhone camera). The app must be running:
/// "Listening" keeps it alive in the background.
@MainActor
final class PhotoWatcher: NSObject, PHPhotoLibraryChangeObserver {
    var onNewPhotos: (([PHAsset]) -> Void)?
    private var fetchResult: PHFetchResult<PHAsset>?
    private(set) var isRunning = false

    static var hasFullAccess: Bool {
        PHPhotoLibrary.authorizationStatus(for: .readWrite) == .authorized
    }

    static func requestAccess() async -> Bool {
        let status = await PHPhotoLibrary.requestAuthorization(for: .readWrite)
        return status == .authorized
    }

    func start() {
        guard !isRunning else { return }
        let options = PHFetchOptions()
        options.sortDescriptors = [NSSortDescriptor(key: "creationDate", ascending: false)]
        fetchResult = PHAsset.fetchAssets(with: .image, options: options)
        PHPhotoLibrary.shared().register(self)
        isRunning = true
    }

    func stop() {
        guard isRunning else { return }
        PHPhotoLibrary.shared().unregisterChangeObserver(self)
        fetchResult = nil
        isRunning = false
    }

    nonisolated func photoLibraryDidChange(_ changeInstance: PHChange) {
        Task { @MainActor in
            guard let current = self.fetchResult,
                  let details = changeInstance.changeDetails(for: current) else { return }
            self.fetchResult = details.fetchResultAfterChanges
            let added = details.insertedObjects.filter { asset in
                asset.mediaType == .image && !asset.mediaSubtypes.contains(.photoScreenshot)
            }
            if !added.isEmpty { self.onNewPhotos?(added) }
        }
    }
}
