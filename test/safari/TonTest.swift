import XCTest

/// Öffnet das Spiel in Safari, tippt wie ein Kind und liest den angezeigten Tonpegel ab.
final class TonTest: XCTestCase {
    func testTon() throws {
        let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
        for seite in ["alt.html", "neu.html"] {
            safari.launch()
            safari.open(URL(string: "http://localhost:8123/\(seite)")!)
            let auto = safari.webViews.buttons["Auto"].firstMatch
            if !auto.waitForExistence(timeout: 40) { print("ERGEBNIS \(seite) Auto fehlt: \(safari.debugDescription.prefix(3000))"); continue }
            sleep(2)
            func lies(_ wann: String) {
                let t = safari.webViews.staticTexts.containing(NSPredicate(format: "label CONTAINS 'TONTEST'")).firstMatch
                print("ERGEBNIS \(seite) \(wann): \(t.exists ? t.label : "kein Text")")
            }
            lies("vor dem Tippen")
            auto.tap(); sleep(4); lies("nach dem Tippen")
            let schwamm = safari.webViews.buttons["Waschanlage"].firstMatch
            if schwamm.exists { schwamm.tap() }
            sleep(4); lies("Waschanlage")
            XCUIDevice.shared.press(.home); sleep(4); safari.activate(); sleep(3); lies("zurück aus dem Hintergrund")
            safari.webViews.firstMatch.coordinate(withNormalizedOffset: CGVector(dx: 0.4, dy: 0.5)).tap(); sleep(4); lies("nach erneutem Tippen")
        }
    }
}
