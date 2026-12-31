// Liest den Text auf einem Simulator-Foto und meldet einen Fehler, wenn das Startbild des Spiels fehlt.
import AppKit
import ImageIO
import Vision

let pfad = CommandLine.arguments[1]
guard let bild = NSImage(contentsOfFile: pfad)?.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    print("\(pfad): Foto fehlt"); exit(1)
}
// Im Querformat liegt das Bild im Foto auf der Seite, deshalb alle Richtungen versuchen.
var text = ""
for richtung in [CGImagePropertyOrientation.up, .left, .right] {
    let suche = VNRecognizeTextRequest()
    suche.recognitionLanguages = ["de-DE"]
    try VNImageRequestHandler(cgImage: bild, orientation: richtung).perform([suche])
    text = (suche.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator: " | ")
    print("\(pfad): \(bild.width)x\(bild.height), Richtung \(richtung.rawValue), Text: \(text)")
    if let treffer = (suche.results ?? []).first(where: { $0.topCandidates(1).first?.string.lowercased().contains("werkstatt") == true }) {
        // Liegt das Spiel quer, steht der Titel im hochkant gespeicherten Foto senkrecht (Rahmen höher als breit).
        let k = treffer.boundingBox, gedreht = richtung != .up
        let breit = k.width * CGFloat(gedreht ? bild.height : bild.width), hoch = k.height * CGFloat(gedreht ? bild.width : bild.height)
        let quer = (hoch > breit) != gedreht || bild.width > bild.height
        print("\(pfad): Titelrahmen \(Int(breit))x\(Int(hoch)), Querformat: \(quer ? "ja" : "NEIN")")
        exit(quer ? 0 : 1)
    }
}
exit(1)
