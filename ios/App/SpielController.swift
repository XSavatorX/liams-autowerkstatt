import AVFoundation
import UIKit
import WebKit

/// Zeigt das fest eingebaute Spiel. Es gibt keinen Weg ins Internet:
/// jede http(s)-Anfrage wird gesperrt und jede fremde Seite abgelehnt.
final class SpielController: UIViewController, WKNavigationDelegate, WKScriptMessageHandler {
    private static let standSchluessel = "spielstand"
    private var webView: WKWebView?
    private let stimme = AVSpeechSynthesizer()
    private let tippen = UIImpactFeedbackGenerator(style: .light)

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "Start")
        stimme.usesApplicationAudioSession = true

        let regeln = #"[{"trigger":{"url-filter":"^https?://"},"action":{"type":"block"}},{"trigger":{"url-filter":"^wss?://"},"action":{"type":"block"}}]"#
        WKContentRuleListStore.default().compileContentRuleList(
            forIdentifier: "KeinInternet", encodedContentRuleList: regeln
        ) { [weak self] liste, _ in
            DispatchQueue.main.async { self?.starten(mit: liste) }
        }
    }

    private func starten(mit liste: WKContentRuleList?) {
        let inhalt = WKUserContentController()
        if let liste { inhalt.add(liste) }
        inhalt.add(SchwacherEmpfaenger(self), name: "app")

        let einstellung = WKWebViewConfiguration()
        einstellung.userContentController = inhalt
        einstellung.mediaTypesRequiringUserActionForPlayback = []
        einstellung.allowsInlineMediaPlayback = true
        einstellung.dataDetectorTypes = []

        let web = WKWebView(frame: view.bounds, configuration: einstellung)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsLinkPreview = false
        web.allowsBackForwardNavigationGestures = false
        view.addSubview(web)
        webView = web
        laden()
    }

    private func laden() {
        guard let webView, let seite = Bundle.main.url(forResource: "index", withExtension: "html") else { return }
        // Gespeicherten Spielstand vor dem Start des Spiels bereitstellen.
        let inhalt = webView.configuration.userContentController
        inhalt.removeAllUserScripts()
        if let stand = UserDefaults.standard.string(forKey: Self.standSchluessel), Self.istGueltig(stand) {
            inhalt.addUserScript(WKUserScript(source: "window.LIAM_STAND = \(stand);",
                                              injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        webView.loadFileURL(seite, allowingReadAccessTo: seite)
    }

    private static func istGueltig(_ text: String) -> Bool {
        guard let daten = text.data(using: .utf8) else { return false }
        return (try? JSONSerialization.jsonObject(with: daten)) is [String: Any]
    }

    // MARK: Nachrichten aus dem Spiel

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame,
              let nachricht = message.body as? [String: Any],
              let art = nachricht["t"] as? String else { return }
        switch art {
        case "sag":
            if let satz = nachricht["s"] as? String { sprich(String(satz.prefix(200))) }
        case "still":
            stimme.stopSpeaking(at: .immediate)
        case "fuehl":
            tippen.impactOccurred(intensity: 0.7)
        case "stand":
            if let stand = nachricht["s"] as? String, stand.utf8.count < 200_000, Self.istGueltig(stand) {
                UserDefaults.standard.set(stand, forKey: Self.standSchluessel)
            }
        default:
            break
        }
    }

    private func sprich(_ satz: String) {
        stimme.stopSpeaking(at: .immediate)
        let aeusserung = AVSpeechUtterance(string: satz)
        // Eine bessere deutsche Stimme nehmen, falls sie schon auf dem Gerät liegt, sonst die normale.
        aeusserung.voice = AVSpeechSynthesisVoice.speechVoices()
            .filter { $0.language == "de-DE" && $0.quality != .default }
            .max { $0.quality.rawValue < $1.quality.rawValue } ?? AVSpeechSynthesisVoice(language: "de-DE")
        aeusserung.rate = AVSpeechUtteranceDefaultSpeechRate * 0.92
        aeusserung.pitchMultiplier = 1.1
        stimme.speak(aeusserung)
    }

    // MARK: Nur die eingebaute Seite

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let ziel = navigationAction.request.url
        let erlaubt = ziel?.isFileURL == true && ziel?.lastPathComponent == "index.html"
        decisionHandler(erlaubt ? .allow : .cancel)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        laden()
    }
}

/// Verhindert, dass WebKit den Controller dauerhaft festhält.
private final class SchwacherEmpfaenger: NSObject, WKScriptMessageHandler {
    private weak var ziel: WKScriptMessageHandler?
    init(_ ziel: WKScriptMessageHandler) { self.ziel = ziel }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        ziel?.userContentController(userContentController, didReceive: message)
    }
}
