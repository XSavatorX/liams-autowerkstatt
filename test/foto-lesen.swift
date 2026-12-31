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
        print("\(pfad): Titel gefunden bei \(treffer.boundingBox)")
        exit(0)
    }
}
exit(1)
