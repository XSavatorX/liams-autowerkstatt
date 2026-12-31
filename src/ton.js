/* Ton: Geräusche (CC0, fest eingebaut), selbst komponierte Musik, Motor, Stimme.
   Alles läuft über einen Limiter, damit es nie laut wird. */
const App = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.app;
const zurApp = m => { try { App && App.postMessage(m); } catch (e) { } };
let ac, ausgang, busT, busM, puffer = {}, schleifen = {}, motorT;
function wach() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const l = ac.createDynamicsCompressor(); l.threshold.value = -16; l.ratio.value = 14; l.attack.value = .003; l.release.value = .2;
      ausgang = ac.createGain(); ausgang.gain.value = .75; l.connect(ausgang).connect(ac.destination);
      busT = ac.createGain(); busT.connect(l); busM = ac.createGain(); busM.gain.value = 0; busM.connect(l);
      for (const k in TOENE) { const s = atob(TOENE[k]), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++)a[i] = s.charCodeAt(i); ac.decodeAudioData(a.buffer, b => puffer[k] = b, () => { }); }
      setInterval(musikTakt, 90);
    }
    if (ac.state !== 'running') ac.resume().catch(() => { });
  } catch (e) { }
}
/* name ohne Ziffer wählt zufällig eine Variante: ton('pop') spielt pop1..pop3 */
const varianten = n => TOENE[n] ? [n] : [1, 2, 3].map(i => n + i).filter(k => TOENE[k]);
function ton(n, v = .7, tempo = 1, spaeter = 0) {
  if (!SP.geraeusch || !ac) return; const l = varianten(n), b = puffer[l[Math.random() * l.length | 0]]; if (!b) return;
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = tempo; g.gain.value = v; s.connect(g).connect(busT); s.start(ac.currentTime + spaeter);
}
/* Dauergeräusch: klingt weiter, solange es immer wieder aufgerufen wird */
function dauer(n, v = .5) {
  if (!SP.geraeusch || !ac || !puffer[n]) return; let o = schleifen[n], t = ac.currentTime;
  if (!o) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = puffer[n]; s.loop = true; s.loopStart = .15; s.loopEnd = puffer[n].duration - .2; g.gain.value = 0; s.connect(g).connect(busT); s.start(); o = schleifen[n] = { s, g }; }
  o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(v, t, .04); o.g.gain.setTargetAtTime(0, t + .16, .07);
  clearTimeout(o.t); o.t = setTimeout(() => { o.s.stop(); delete schleifen[n]; }, 900);
}
const note = m => 440 * 2 ** ((m - 69) / 12);
function klang(m, dauerS, start = 0, v = .2, art = 'triangle', ziel) {
  if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = Math.max(ac.currentTime, start || 0); o.type = art; o.frequency.value = note(m);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + dauerS); o.connect(g).connect(ziel || busT); o.start(t); o.stop(t + dauerS + .02);
}
const leiter = i => { if (SP.geraeusch && ac) { const m = [72, 74, 76, 79, 81, 84, 86, 88][i % 8]; klang(m, .35, 0, .22); klang(m + 12, .18, 0, .07, 'sine'); } };
const melodieHupe = () => SP.geraeusch && ac && [79, 76, 79, 84, 83, 79, 84].forEach((m, i) => klang(m, .3, ac.currentTime + i * .13, .2));

/* Musik: eigene kleine Stücke, Achtel-Raster, 0 = Pause */
const STUECK = {
  werk: { bpm: 96, v: .5, b: [48, 53, 45, 43], a: [[60, 64, 67], [60, 65, 69], [60, 64, 69], [59, 62, 67]],
    m: [76, 0, 79, 0, 76, 74, 72, 0, 77, 0, 81, 0, 79, 77, 76, 0, 76, 0, 72, 0, 74, 76, 69, 0, 71, 74, 79, 0, 74, 0, 0, 0,
      79, 0, 76, 0, 79, 84, 79, 0, 81, 0, 77, 0, 81, 79, 77, 0, 76, 0, 72, 76, 81, 0, 76, 0, 74, 0, 71, 0, 72, 0, 0, 0] },
  fahrt: { bpm: 128, v: .55, b: [43, 48, 50, 43], a: [[59, 62, 67], [60, 64, 67], [57, 62, 66], [59, 62, 67]],
    m: [74, 0, 71, 74, 79, 0, 74, 0, 76, 0, 72, 76, 79, 0, 76, 0, 78, 0, 74, 78, 81, 0, 78, 0, 79, 78, 76, 74, 71, 0, 0, 0,
      67, 71, 74, 0, 74, 76, 74, 0, 72, 76, 79, 0, 79, 81, 79, 0, 81, 0, 78, 0, 74, 76, 78, 0, 79, 0, 74, 0, 79, 0, 0, 0] }
};
let stueck = 'werk', schritt = 0, naechste = 0, musikLeise = 0;
function musik(n) { if (n !== stueck) { stueck = n; schritt = 0; naechste = 0; } }
function musikTakt() {
  if (!ac || ac.state !== 'running') return; const s = STUECK[stueck], t = ac.currentTime, an = SP.musik && !pausiert;
  busM.gain.setTargetAtTime(an ? (t < musikLeise ? .16 : .42) * s.v : 0, t, .15); if (!an) { naechste = 0; return; }
  if (naechste < t) naechste = t + .06; const d = 30 / s.bpm;
  while (naechste < t + .3) {
    const i = schritt % s.m.length, takt = (i >> 3) % 4, r = i % 8, m = s.m[i];
    if (m) { klang(m, .5, naechste, .3, 'triangle', busM); klang(m + 12, .16, naechste, .08, 'sine', busM); }
    if (r % 4 === 0) klang(s.b[takt] + (r ? 7 : 0), .45, naechste, .42, 'sine', busM);
    if (r % 2 === 1) klang(s.a[takt][(r >> 1) % 3], .22, naechste, .13, 'triangle', busM);
    naechste += d; schritt++;
  }
}
/* Motor */
function motorAn(tief) { if (!ac || motorT || !SP.geraeusch) return; const a = ac.createOscillator(), b = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); a.type = 'sawtooth'; b.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = 240; g.gain.value = 0; a.connect(f); b.connect(f); f.connect(g).connect(busT); a.start(); b.start(); motorT = { a, b, f, g, k: tief ? .72 : 1 }; }
function motor(v, gas) { if (!motorT) return; const t = ac.currentTime, h = (52 + v * .13 + (gas ? 10 : 0)) * motorT.k; motorT.a.frequency.setTargetAtTime(h, t, .07); motorT.b.frequency.setTargetAtTime(h / 2, t, .07); motorT.f.frequency.setTargetAtTime(230 + v * .55, t, .1); motorT.g.gain.setTargetAtTime(SP.geraeusch ? (gas ? .13 : v > 15 ? .06 : .035) : 0, t, .1); }
function motorAus() { if (motorT) { const m = motorT; motorT = null; m.g.gain.setTargetAtTime(0, ac.currentTime, .05); m.a.stop(ac.currentTime + .4); m.b.stop(ac.currentTime + .4); } }

/* Stimme: in der App die iOS-Stimme, im Browser nur Stimmen, die auf dem Gerät selbst liegen */
let letzterSatz = '';
function schweig() { zurApp({ t: 'still' }); try { speechSynthesis.cancel(); } catch (e) { } }
function sag(s, zeigen = true) {
  letzterSatz = s; if (zeigen) $('satz').textContent = s; if (!SP.stimme) return; if (ac) musikLeise = ac.currentTime + 1 + s.length * .065;
  if (App) return zurApp({ t: 'sag', s });
  try { const l = speechSynthesis.getVoices().filter(v => v.lang.startsWith('de') && v.localService); speechSynthesis.cancel(); if (!l.length) return; const u = new SpeechSynthesisUtterance(s); u.voice = l.find(v => /anna|petra|helena|katja|premium|enhanced/i.test(v.name)) || l[0]; u.lang = 'de-DE'; u.rate = .92; u.pitch = 1.1; u.volume = .9; speechSynthesis.speak(u); } catch (e) { }
}
try { speechSynthesis.getVoices(); } catch (e) { }
