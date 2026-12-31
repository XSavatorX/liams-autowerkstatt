/* Ton: Geräusche (CC0, fest eingebaut), selbst komponierte Musik, Motor, Stimme.
   Alles läuft über einen Kompressor, damit es nie laut wird. */
const App = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.app;
const zurApp = m => { try { App && App.postMessage(m); } catch (e) { } };
let ac, busT, busM, busS, puffer = {}, laedt = {}, schleifen = {}, motorT, musikT, letzteT = {};
const daten = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++)a[i] = b.charCodeAt(i); return a.buffer; };
/* Lädt einen Klang genau einmal. fertig() läuft, sobald er bereit ist. */
function hole(n, quelle, fertig) {
  if (puffer[n]) return fertig && fertig(puffer[n]); if (laedt[n]) { if (fertig) laedt[n].push(fertig); return; } laedt[n] = fertig ? [fertig] : [];
  ac.decodeAudioData(daten(quelle), b => { puffer[n] = b; laedt[n].forEach(f => f(b)); delete laedt[n]; }, () => { delete laedt[n]; });
}
const laeuft = () => ac && ac.state === 'running';
/* Auf dem iPhone soll das Spiel auch bei stummgeschaltetem Klingelton zu hören sein, wie ein Video. Leise machen geht mit dem Knopf im Spiel. */
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
let probe = null, takt = 0;
/* Nach Anrufen oder langem Hintergrund meldet das iPhone manchmal "läuft", bleibt aber stumm. Dann das Ton-System neu starten. */
function haengt() { if (!laeuft()) { probe = null; return false; } const j = performance.now(), c = ac.currentTime; if (!probe || probe.a !== ac) { probe = { a: ac, j, c }; return false; } if (j - probe.j < 1500) return false; const fest = c - probe.c < .1; probe = { a: ac, j, c }; return fest; }
function wach() {
  try {
    if (ac && (ac.state === 'closed' || haengt())) { try { ac.close().catch(() => { }); } catch (e) { } ac = null; motorT = musikT = redet = null; musikZiel = -1; schleifen = {}; letzteT = {}; laedt = {}; }
    if (!ac) {
      const K_ = window.AudioContext || window.webkitAudioContext; try { ac = new K_({ latencyHint: 'balanced' }); } catch (e) { ac = new K_(); }
      const l = ac.createDynamicsCompressor(), aus = ac.createGain(); l.threshold.value = -10; l.knee.value = 12; l.ratio.value = 6; l.attack.value = .004; l.release.value = .25;
      aus.gain.value = .8; l.connect(aus).connect(ac.destination); busT = ac.createGain(); busM = ac.createGain(); busS = ac.createGain(); for (const b of [busT, busM, busS]) b.connect(l); busM.gain.value = 0;
      for (const k in TOENE) hole(k, TOENE[k]);
      ac.onstatechange = () => { probe = null; musikTakt(); }; if (!takt) takt = setInterval(musikTakt, 200);
    }
    if (ac.state !== 'running') ac.resume().catch(() => { });
  } catch (e) { }
}
/* name ohne Ziffer wählt zufällig eine Variante: ton('pop') spielt pop1..pop3 */
const varianten = n => TOENE[n] ? [n] : [1, 2, 3].map(i => n + i).filter(k => TOENE[k]);
function ton(n, v = .7, tempo = 1, spaeter = 0) {
  if (!SP.geraeusch || !ac) return; const l = varianten(n), k = l[Math.random() * l.length | 0], b = puffer[k];
  if (!b) { if (laedt[k] && !spaeter) laedt[k].push(() => ton(k, v, tempo)); return; } // beim allerersten Tippen noch nicht fertig geladen
  if (!laeuft() && ac.currentTime > 0) return; const jetzt = ac.currentTime + spaeter; if (Math.abs(jetzt - (letzteT[n] ?? -9)) < .05) return; letzteT[n] = jetzt; // nicht doppelt übereinander
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = tempo; g.gain.value = v; s.connect(g).connect(busT); s.start(ac.currentTime + spaeter);
}
/* Dauergeräusch: klingt weiter, solange es immer wieder aufgerufen wird */
function dauer(n, v = .5) {
  if (!SP.geraeusch || !laeuft() || !puffer[n]) return; let o = schleifen[n], t = ac.currentTime;
  if (!o) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = puffer[n]; s.loop = true; s.loopStart = .15; s.loopEnd = puffer[n].duration - .2; g.gain.value = 0; s.connect(g).connect(busT); s.start(); o = schleifen[n] = { s, g }; }
  o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(v, t, .04); o.g.gain.setTargetAtTime(0, t + .16, .07);
  clearTimeout(o.t); o.t = setTimeout(() => { o.s.stop(); delete schleifen[n]; }, 900);
}
const note = m => 440 * 2 ** ((m - 69) / 12);
function klang(m, dauerS, start = 0, v = .2, art = 'triangle') {
  if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = Math.max(ac.currentTime, start || 0); o.type = art; o.frequency.value = note(m);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + dauerS); o.connect(g).connect(busT); o.start(t); o.stop(t + dauerS + .02);
}
const leiter = i => { if (SP.geraeusch && ac) { const m = [72, 74, 76, 79, 81, 84, 86, 88][i % 8]; klang(m, .35, 0, .22); klang(m + 12, .18, 0, .07, 'sine'); } };
const melodieHupe = () => SP.geraeusch && ac && [79, 76, 79, 84, 83, 79, 84].forEach((m, i) => klang(m, .3, ac.currentTime + i * .13, .2));

/* Musik: zwei eigene Stücke, vorab mit echten Instrumentenklängen aufgenommen. Sie laufen als nahtlose Schleife im
   Ton-System des Geräts und können deshalb nicht mehr stocken, wenn das Spiel gerade viel zeichnet. */
const MUSIKLAENGE = { werk: 38.4, fahrt: 24 * 240 / 126 };
let stueck = 'werk', musikLeise = 0, musikZiel = -1;
function musik(n) { if (n !== stueck) { stueck = n; musikTakt(); } }
function musikTakt() {
  if (!laeuft()) return; const t = ac.currentTime, an = SP.musik && !pausiert, soll = an ? (t < musikLeise ? .16 : .42) : 0;
  if (soll !== musikZiel) { musikZiel = soll; busM.gain.cancelScheduledValues(t); busM.gain.setTargetAtTime(soll, t, .18); }
  if (!an || musikT && musikT.n === stueck) return; const n = stueck, b = puffer['m_' + n]; if (!b) return hole('m_' + n, MUSIK[n], musikTakt);
  if (musikT) { const a = musikT; a.g.gain.setTargetAtTime(0, t, .15); a.s.stop(t + 1); }
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = .1; s.loopEnd = .1 + MUSIKLAENGE[n]; g.gain.value = 1; s.connect(g).connect(busM); s.start(t + .05, .1); musikT = { n, s, g };
}
/* Motor: Schleife aus einer echten Aufnahme, das Tempo macht die Drehzahl */
function motorAn(tief) { if (!laeuft() || motorT || !SP.geraeusch || !puffer.motor) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = puffer.motor; s.loop = true; s.loopStart = .12; s.loopEnd = 2.62; g.gain.value = 0; s.playbackRate.value = .8; s.connect(g).connect(busT); s.start(); motorT = { s, g, k: tief ? .74 : 1, r: .8, l: 0 }; }
function motor(v, gas, dt) { const m = motorT; if (!m) return; const p = Math.min(1, dt * 7); m.r += ((.78 + v * .0011 + (gas ? .1 : 0)) * m.k - m.r) * p; m.l += ((SP.geraeusch ? gas ? .3 : v > 15 ? .2 : .13 : 0) - m.l) * p; m.s.playbackRate.value = m.r; m.g.gain.value = m.l; }
function motorAus() { if (motorT) { const m = motorT, t = ac.currentTime; motorT = null; m.g.gain.setTargetAtTime(0, t, .08); m.s.stop(t + .6); } }

/* Stimme: fertig aufgenommene Sätze (STIMMEN). Fehlt einer, spricht nur eine gute Stimme des Geräts, nie die einfache Roboterstimme. */
let letzterSatz = '', redet = null;
function schweig() { if (redet) { try { redet.stop(); } catch (e) { } redet = null; } zurApp({ t: 'still' }); try { speechSynthesis.cancel(); } catch (e) { } }
function sag(s, zeigen = true) {
  letzterSatz = s; if (zeigen) $('satz').textContent = s; if (!SP.stimme) return; if (redet) { try { redet.stop(); } catch (e) { } redet = null; }
  if (STIMMEN[s]) { if (ac) hole('s_' + s, STIMMEN[s], b => { if (letzterSatz !== s || !SP.stimme || redet || !laeuft()) return; const q = ac.createBufferSource(); q.buffer = b; q.connect(busS); q.onended = () => { if (redet === q) redet = null; }; q.start(); redet = q; delete puffer['s_' + s]; musikLeise = ac.currentTime + b.duration + .2; }); return; }
  if (App) { if (ac) musikLeise = ac.currentTime + 1 + s.length * .065; return zurApp({ t: 'sag', s }); }
  try { const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('de') && v.localService && /premium|enhanced|erweitert|natural|siri/i.test(v.name + v.voiceURI)); speechSynthesis.cancel(); if (!v) return; if (ac) musikLeise = ac.currentTime + 1 + s.length * .065; const u = new SpeechSynthesisUtterance(s); u.voice = v; u.lang = 'de-DE'; u.rate = .95; speechSynthesis.speak(u); } catch (e) { }
}
try { speechSynthesis.getVoices(); } catch (e) { }
