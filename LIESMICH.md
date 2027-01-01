# Liams Autowerkstatt

Spiel für Kinder ab etwa 3 Jahren: Auto aussuchen, waschen, reparieren, anmalen, Geschenk auspacken, fahren.

- `dist/index.html`: das fertige Spiel in einer Datei. Doppelklick genügt, Internet ist nicht nötig.
- `docs/`: die Web-App für GitHub Pages. Eigenes Symbol, Vollbild, spielt nach dem ersten Öffnen auch ohne Internet. `node bau.mjs` erneuert sie.
- `src/`: Quelltext, Geräusche und Schrift. Nach Änderungen `node bau.mjs` ausführen, das erneuert das Spiel und die App-Fassung.
- `flitzer/`: zweites Spiel „Liams Flitzer“ (nur fahren), Web-App in `docs/flitzer/`.
- `ios/`: Xcode-Projekt für iPhone und iPad (ab iOS 16).
- `.github/workflows/ios.yml`: baut die App testweise auf einem Mac von GitHub.

## Aufs iPhone bringen (mit Mac)
1. `ios/LiamsAutowerkstatt.xcodeproj` in Xcode 26 oder neuer öffnen.
2. Beim Ziel „LiamsAutowerkstatt“ unter „Signing & Capabilities“ das eigene Team wählen und die Bundle-ID `de.beispiel.autowerkstatt` durch eine eigene ersetzen.
3. iPhone anschließen, auswählen und auf Start drücken.

## Vor dem App Store
- Mitgliedschaft im Apple Developer Program.
- Datenschutzerklärung als Webadresse. Inhalt: Die App sammelt und überträgt keine Daten.
- App-Name: Ein Kindername im Namen ist öffentlich sichtbar. Der Name auf dem iPhone ist deshalb nur „Autowerkstatt“. Im Spiel steht „Liams Autowerkstatt“ (in `src/index.html` änderbar).
- Kategorie „Kinder“: Das Spiel hat keine Links, Käufe, Werbung oder Analyse.

## Rechte
- Code, Zeichnungen und Musik wurden für dieses Spiel neu gemacht.
- Geräusche: CC0 1.0 (gemeinfrei), Quellen Kenney, OpenGameArt, Freesound, aus dem Paket `game-sound-effects` 0.2.6.
- Musik: eigene Stücke, mit dem SoundFont FluidR3 GM (Frank Wen, MIT-Lizenz) als `src/musik/*.mp3` aufgenommen.
- Vorlesestimme: computererzeugt mit Supertonic 3 (Supertone, Modell unter OpenRAIL-M). `src/stimme/saetze.json` ordnet jedem Satz seine Aufnahme zu.
- Motor: Schleife aus einer CC0-Aufnahme.
- Schrift Fredoka: SIL Open Font License 1.1, Text in `src/OFL-Fredoka.txt`.
