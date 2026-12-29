import XCTest
@testable import SnapAloud

@MainActor
final class GeminiClientTests: XCTestCase {
    private func body(_ status: String, _ message: String, reason: String? = nil) -> String {
        var error: [String: Any] = ["code": 0, "status": status, "message": message]
        if let reason { error["details"] = [["reason": reason]] }
        return jsonString(["error": error])
    }

    func testErrorsAreSortedIntoActionableKinds() {
        XCTAssertEqual(GeminiClient.classify(status: 400, body: body("INVALID_ARGUMENT", "API key not valid. Please pass a valid API key.", reason: "API_KEY_INVALID")).kind, .keyInvalid)
        XCTAssertEqual(GeminiClient.classify(status: 400, body: body("FAILED_PRECONDITION", "User location is not supported for the API use.")).kind, .location)
        XCTAssertEqual(GeminiClient.classify(status: 403, body: body("PERMISSION_DENIED", "Permission denied on the service.")).kind, .keyPermission)
        XCTAssertEqual(GeminiClient.classify(status: 404, body: body("NOT_FOUND", "models/x is not found")).kind, .modelMissing)
        XCTAssertEqual(GeminiClient.classify(status: 429, body: body("RESOURCE_EXHAUSTED", "Quota exceeded for metric: generate_content_free_tier_requests, limit: 20 per day")).kind, .quotaDaily)
        XCTAssertEqual(GeminiClient.classify(status: 429, body: body("RESOURCE_EXHAUSTED", "Quota exceeded: requests per minute")).kind, .rate)
        XCTAssertEqual(GeminiClient.classify(status: 503, body: body("UNAVAILABLE", "The model is overloaded.")).kind, .overloaded)
        XCTAssertEqual(GeminiClient.classify(status: 400, body: body("INVALID_ARGUMENT", "Unknown name \"mediaResolution\"")).kind, .badRequest)
        XCTAssertEqual(GeminiClient.classify(status: 502, body: "Bad gateway").kind, .server)
        XCTAssertEqual(GeminiClient.classify(status: 403, body: body("PERMISSION_DENIED", "This project must be verified before using the free tier.", reason: "FREE_TIER_VERIFICATION_REQUIRED")).kind, .verify)
        XCTAssertEqual(GeminiClient.classify(status: 400, body: body("FAILED_PRECONDITION", "Gemini is not available in your country.")).kind, .location)
    }

    func testRetryDelayIsRead() {
        let raw = #"{"error":{"code":429,"status":"RESOURCE_EXHAUSTED","message":"Too many requests","details":[{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"7s"}]}}"#
        let error = GeminiClient.classify(status: 429, body: raw)
        XCTAssertEqual(error.kind, .rate)
        XCTAssertEqual(error.retryAfter, 7)
    }

    func testPastedKeysAreCleaned() throws {
        XCTAssertEqual(try GeminiClient.cleanKey("  \"AIzaSyA-123_abc\"\u{200B} "), "AIzaSyA-123_abc")
        XCTAssertEqual(try GeminiClient.cleanKey("«AIzaSyB»"), "AIzaSyB")
        XCTAssertThrowsError(try GeminiClient.cleanKey("AIza Sy")) { error in
            XCTAssertEqual((error as? GeminiError)?.kind, .keyInvalid)
        }
        XCTAssertThrowsError(try GeminiClient.cleanKey("AIzaé"))
    }

    func testStreamedEventsGiveVisibleTextOnly() throws {
        let line = #"data: {"candidates":[{"content":{"parts":[{"text":"plan","thought":true},{"text":"Answer"}]},"finishReason":"STOP"}]}"#
        let event = try XCTUnwrap(GeminiClient.readEvent(line))
        XCTAssertEqual(event.text, "Answer")
        XCTAssertEqual(event.finishReason, "STOP")
        XCTAssertNil(GeminiClient.readEvent(""))
        XCTAssertNil(GeminiClient.readEvent(": keep-alive"))
        let blocked = try XCTUnwrap(GeminiClient.readEvent(#"data: {"promptFeedback":{"blockReason":"SAFETY"}}"#))
        XCTAssertEqual(blocked.blockReason, "SAFETY")
    }

    func testOnlyAFinishedAnswerIsWhole() {
        func result(_ reason: String?) -> GeminiResult { GeminiResult(text: "x", finishReason: reason, model: "m", fellBack: false) }
        XCTAssertTrue(result("STOP").isWhole)
        XCTAssertFalse(result("MAX_TOKENS").isWhole)
        XCTAssertFalse(result(nil).isWhole, "the connection stopped before the end")
    }

    func testRequestBodyFollowsTheDocumentedShape() throws {
        let body = GeminiClient.requestBody(system: "SYS", prompt: "P", imagesBase64: ["AAA"], thinkingLevel: "low", lean: false)
        let contents = try XCTUnwrap(body["contents"] as? [[String: Any]])
        let parts = try XCTUnwrap(contents.first?["parts"] as? [[String: Any]])
        let inline = try XCTUnwrap(parts.first?["inlineData"] as? [String: String])
        XCTAssertEqual(inline["mimeType"], "image/jpeg")
        XCTAssertEqual(inline["data"], "AAA")
        XCTAssertNotNil(parts.first?["mediaResolution"])
        let config = try XCTUnwrap(body["generationConfig"] as? [String: Any])
        let thinking = try XCTUnwrap(config["thinkingConfig"] as? [String: Any])
        XCTAssertEqual(thinking["thinkingLevel"] as? String, "low")
        XCTAssertEqual(thinking["includeThoughts"] as? Bool, true, "the sign that it is still working")
        XCTAssertNil(config["temperature"], "temperature is deprecated on Gemini 3")
        XCTAssertNil(config["maxOutputTokens"], "thinking counts inside that cap: a hard problem could end with no answer")
        let lean = GeminiClient.requestBody(system: "S", prompt: "P", imagesBase64: ["A"], thinkingLevel: "low", lean: true)
        XCTAssertNil(lean["generationConfig"], "the stripped-down retry sends only the required fields")
    }

    func testSeveralPhotosGoInOneRequestOldestFirstThenTheTask() throws {
        let body = GeminiClient.requestBody(system: "S", prompt: "TASK", imagesBase64: ["ONE", "TWO", "THREE"], thinkingLevel: nil, lean: false)
        let contents = try XCTUnwrap(body["contents"] as? [[String: Any]])
        let parts = try XCTUnwrap(contents.first?["parts"] as? [[String: Any]])
        XCTAssertEqual(parts.count, 4)
        let images = parts.prefix(3).compactMap { ($0["inlineData"] as? [String: String])?["data"] }
        XCTAssertEqual(images, ["ONE", "TWO", "THREE"])
        XCTAssertEqual(parts.last?["text"] as? String, "TASK")
    }

    func testTheDaysFreeRequestsComeBackAtMidnightInCalifornia() throws {
        let parse = ISO8601DateFormatter()
        let evening = try XCTUnwrap(parse.date(from: "2026-12-18T20:30:00Z"))        // 12:30 there
        XCTAssertEqual(GeminiClient.nextQuotaReset(after: evening), parse.date(from: "2026-12-19T08:00:00Z"))
        let lateNight = try XCTUnwrap(parse.date(from: "2026-12-19T07:59:00Z"))      // 23:59 there
        XCTAssertEqual(GeminiClient.nextQuotaReset(after: lateNight), parse.date(from: "2026-12-19T08:00:00Z"))
    }

    func testModelNamesAreShownNicely() {
        XCTAssertEqual(AppModel.prettyModel("gemini-3.5-flash-lite"), "Gemini 3.5 Flash-Lite")
        XCTAssertEqual(AppModel.prettyModel("gemini-3.8-flash"), "Gemini 3.8 Flash")
        XCTAssertEqual(AppModel.prettyModel("gemini-flash-latest"), "gemini-flash-latest")
    }
}

final class AudioRouteTests: XCTestCase {
    func testSpeechOnlyGoesToPrivateOutputs() {
        XCTAssertTrue(AudioSessionManager.isPrivate([.bluetoothA2DP]), "glasses / earbuds")
        XCTAssertTrue(AudioSessionManager.isPrivate([.bluetoothHFP]))
        XCTAssertTrue(AudioSessionManager.isPrivate([.headphones]), "wired earphones")
        XCTAssertTrue(AudioSessionManager.isPrivate([.usbAudio]))
        XCTAssertFalse(AudioSessionManager.isPrivate([.builtInSpeaker]), "the iPhone's loudspeaker")
        XCTAssertFalse(AudioSessionManager.isPrivate([.builtInReceiver]))
        XCTAssertFalse(AudioSessionManager.isPrivate([]))
        XCTAssertTrue(AudioSessionManager.isPrivate([.carAudio]), "CarPlay")
        XCTAssertFalse(AudioSessionManager.isPrivate([.airPlay]), "a HomePod or Apple TV is a loudspeaker in the room")
        XCTAssertFalse(AudioSessionManager.isPrivate([.HDMI]))
        XCTAssertFalse(AudioSessionManager.isPrivate([.bluetoothA2DP, .builtInSpeaker]))
    }
}

final class PhotoSourceTests: XCTestCase {
    func testCameraMakeTellsWhereAPhotoCameFrom() {
        XCTAssertEqual(PhotoSource.classify(make: "Meta", model: "Ray-Ban Meta Smart Glasses"), .glasses)
        XCTAssertEqual(PhotoSource.classify(make: "Apple", model: "iPhone 16 Pro"), .iphone)
        XCTAssertEqual(PhotoSource.classify(make: "GoPro", model: "HERO13 Black"), .camera)
        XCTAssertEqual(PhotoSource.classify(make: "DJI", model: "Osmo Pocket 3"), .camera)
        XCTAssertEqual(PhotoSource.classify(make: "", model: ""), .unknown)
    }
}
