import AVFoundation
import SwiftUI

@main
struct WerkstattApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) private var delegate

    var body: some Scene {
        WindowGroup {
            SpielAnsicht()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .background(Color("Start").ignoresSafeArea())
        }
    }
}

final class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        // .ambient: Der Stummschalter am Gerät gilt auch für das Spiel, Musik der Eltern läuft weiter.
        try? AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default)
        return true
    }
}

struct SpielAnsicht: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> SpielController { SpielController() }
    func updateUIViewController(_ controller: SpielController, context: Context) {}
}
