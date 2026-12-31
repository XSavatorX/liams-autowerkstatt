// Liest den Text auf einem Simulator-Foto und meldet einen Fehler, wenn das Startbild des Spiels fehlt.
import AppKit
import Vision

let pfad = CommandLine.arguments[1]
guard let bild = NSImage(contentsOfFile: pfad)?.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    print("\(pfad): Foto fehlt"); exit(1)
}
let suche = VNRecognizeTextRequest()
suche.recognitionLanguages = ["de-DE"]
try VNImageRequestHandler(cgImage: bild).perform([suche])
let text = (suche.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator: " | ")
print("\(pfad): \(bild.width)x\(bild.height), Text: \(text)")
exit(text.lowercased().contains("werkstatt") ? 0 : 1)
