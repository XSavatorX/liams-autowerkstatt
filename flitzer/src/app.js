/* Garage, Fahrt-Knöpfe und Elternbereich */
const $ = i => document.getElementById(i), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const LEER = () => ({ fahrten: {}, gruppe: 0, tiere: 0, sterne: 0, musik: true, geraeusch: true, stimme: true, zeit: 0 });
let SP = LEER(), pausiert = false, BONUS = null;
try { const a = JSON.parse(localStorage.getItem('liam_flitzer')); if (a && typeof a === 'object') SP = Object.assign(SP, a); } catch (e) { }
if (!SP.fahrten || typeof SP.fahrten !== 'object') SP.fahrten = {};
const merke = () => { try { localStorage.setItem('liam_flitzer', JSON.stringify(SP)); } catch (e) { } };
const hat = id => id === BONUS;
const fuehl = () => zurApp({ t: 'fuehl' });

const PFEIL = '<svg viewBox="0 0 24 24"><path d="M4 12h15M12 5l7 7-7 7" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const HAND = `<path d="M-9 72Q-36 46-31 36T-11 38V6Q-11-6-1-6T9 6V32Q21 25 27 35 40 29 44 42 57 40 57 54 56 88 38 102H8Z" fill="#ffe0c2" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
const GARAGE = '<svg viewBox="0 0 100 100"><path d="M8 44 50 12 92 44V90H8Z" fill="#fff" stroke="#2b2350" stroke-width="8" stroke-linejoin="round"/><path d="M26 90V54H74V90M26 66H74M26 78H74" fill="none" stroke="#2b2350" stroke-width="7"/></svg>';
const WUERFEL = `<svg viewBox="0 0 100 100">${B(14, 14, 72, 72, 16, '#fff')}<g fill="#e8323f">${[[34, 34], [66, 34], [50, 50], [34, 66], [66, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join('')}</g></svg>`;
$('nochmal').innerHTML = PFEIL; $('andere').innerHTML = GARAGE;
$('heim').innerHTML = GARAGE;
$('gas').innerHTML = PFEIL; $('gas').insertAdjacentHTML('beforeend', `<div id="gashand"><svg viewBox="-44 -26 110 140"><g class="hand">${HAND}</g></svg></div>`);
$('tut').innerHTML = `<svg viewBox="0 0 100 100">${P('M26 38H50L84 14V86L50 62H26Z', '#ff6b5e')}${K(20, 50, 14, '#fff')}</svg>`;
$('tut').insertAdjacentHTML('beforeend', `<div id="tuthand" hidden><svg viewBox="-44 -26 110 140"><g class="hand">${HAND}</g></svg></div>`);
$('sterne').innerHTML = `<svg width="30" viewBox="-18 -18 36 36"><path d="${stern}" fill="#ffd23f" stroke="${I}" stroke-width="2.500" stroke-linejoin="round"/></svg><span>0</span>`;
const lautBild = () => { const an = SP.geraeusch || SP.musik || SP.stimme; $('laut').innerHTML = `<svg width="36" viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9Z" fill="${I}"/>${an ? `<path d="M16 8.500q2.500 3.500 0 7M19 6q4.500 6 0 12" fill="none" stroke="${I}" stroke-width="2.200" stroke-linecap="round"/>` : '<path d="m16 9 6 6m0-6-6 6" stroke="#ff5a5f" stroke-width="3" stroke-linecap="round"/>'}</svg>`; };
$('laut').onclick = () => { const an = !(SP.geraeusch || SP.musik || SP.stimme); SP.geraeusch = SP.musik = SP.stimme = an; merke(); lautBild(); if (an) { wach(); ton('pop'); } else { schweig(); motorAus(); } };

/* Seiten. neu() bricht alles ab, was zur alten Seite gehört. */
let runde = 0, Z = { auto: 'auto', o: {} };
const spaeter = (f, ms) => { const r = runde; setTimeout(() => r === runde && f(), ms); };
function neu() { runde++; motorAus(); F = null; BONUS = null; }
function zeige(s) { for (const i of ['menue', 'fahrt', 'eltern']) $(i).hidden = i !== s; $('heim').hidden = s === 'menue'; $('laut').hidden = s === 'eltern'; }

/* ---------- Garage ---------- */
const bildVon = k => `<svg viewBox="-30 -20 650 428" preserveAspectRatio="xMidYMax meet">${autoArt(k, { froh: true })}</svg>`;
let bilder = {};
const regal = g => {
  SP.gruppe = g;
  $('reiter').querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.g === g));
  $('autos').innerHTML = bilder[g] || (bilder[g] = GRUPPEN[g][2].map(k => `<button data-k="${k}">${bildVon(k)}<span>${AUTOS[k].n}</span></button>`).join(''));
  $('autos').scrollTop = 0;
};
$('reiter').innerHTML = GRUPPEN.map(([k, n], g) => `<button data-g="${g}" aria-label="${n}">${bildVon(k)}</button>`).join('') + `<button id="wuerfel" aria-label="Überraschungsauto">${WUERFEL}</button>`;
function menue() { neu(); schweig(); zeige('menue'); musik('fahrt'); const y = $('autos').scrollTop; regal(GRUPPEN[SP.gruppe] ? SP.gruppe : 0); $('autos').scrollTop = y; }
function los(k) { wach(); ton('pop'); Z = { auto: k, o: {} }; fahren(); }
$('reiter').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; wach();
  if (b.id === 'wuerfel') { const l = Object.keys(AUTOS).filter(k => k !== Z.auto); return los(l[Math.random() * l.length | 0]); }
  ton('tipp'); regal(+b.dataset.g); merke(); sag(GRUPPEN[SP.gruppe][1] + '!', false);
};
$('autos').onclick = e => { const b = e.target.closest('button'); if (b) los(b.dataset.k); };
$('heim').onclick = () => { ton('tipp'); menue(); };

/* Bildmaße. Das Spiel folgt der Drehung des Geräts: .hoch und .flach wählen die passende Anordnung. */
let BR = 800, HO = 400;
function masse() {
  const k = document.documentElement, klein = (a, b) => b > 0 ? Math.min(a, b) : a, w = klein(innerWidth || 800, k.clientWidth), h = klein(innerHeight || 400, k.clientHeight); // als Web-App meldet das iPhone innerHeight größer als die sichtbare Seite
  BR = w; HO = h;
  k.classList.toggle('hoch', BR <= HO); k.classList.toggle('flach', HO <= 480); k.style.setProperty('--w', BR / 100 + 'px'); k.style.setProperty('--h', HO / 100 + 'px');
}
masse();

/* ---------- Fahrt: Knöpfe ---------- */
const finger = new Set(), gib = () => { wach(); if (!F || F.ende) return; F.gas = true; F.nach = .45; $('gas').classList.add('an'); $('gashand').hidden = true; motorAn(AUTOS[Z.auto].tief); }, lass = () => { if (F) F.gas = false; $('gas').classList.remove('an'); };
for (const e of [$('gas'), $('leinwand')]) e.addEventListener('pointerdown', v => { v.preventDefault(); finger.add(v.pointerId); gib(); });
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, v => { if (finger.delete(v.pointerId) && !finger.size) lass(); });
addEventListener('blur', () => { finger.clear(); lass(); });
$('tut').addEventListener('pointerdown', e => { e.preventDefault(); wach(); if (F && !F.ende) { F.hupe(); fuehl(); } });
$('nochmal').onclick = () => { wach(); fahren(); }; $('andere').onclick = () => { wach(); ton('tipp'); menue(); };
addEventListener('keydown', e => { if (!F || F.ende || $('fahrt').hidden) return; if (/^( |ArrowRight|ArrowUp)$/.test(e.key)) { e.preventDefault(); gib(); } if (e.key === 'h' && !e.repeat) F.hupe(); });
addEventListener('keyup', () => { if (!finger.size) lass(); });

/* ---------- Eltern: 2 Sekunden halten ---------- */
function halten(knopf, fertig) { let id; const stop = () => { clearInterval(id); knopf.style.setProperty('--p', '0%'); }, an = e => { if (e.type === 'keydown' && (e.repeat || !/^(Enter| )$/.test(e.key))) return; e.preventDefault(); stop(); const t0 = performance.now(); id = setInterval(() => { const p = (performance.now() - t0) / 2000; knopf.style.setProperty('--p', Math.min(100, p * 100) + '%'); if (p >= 1) { stop(); fertig(); } }, 40); }; for (const t of ['pointerdown', 'keydown']) knopf.addEventListener(t, an); for (const t of ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur']) knopf.addEventListener(t, stop); }
let gespielt = 0;
function elternSeite() {
  neu(); zeige('eltern'); $('schalterliste').innerHTML = [['musik', 'Musik'], ['geraeusch', 'Geräusche'], ['stimme', 'Stimme']].map(([k, n]) => `<div class="zeile"><span>${n}</span><button class="schalter" role="switch" data-s="${k}" aria-checked="${!!SP[k]}" aria-label="${n}"></button></div>`).join('');
  $('zeiten').innerHTML = [0, 10, 20, 30].map(m => `<button data-m="${m}" class="${SP.zeit === m ? 'an' : ''}">${m ? m + ' min' : 'Aus'}</button>`).join('');
}
halten($('elternknopf'), elternSeite);
$('eltern').onclick = e => { const s = e.target.closest('[data-s]'), m = e.target.closest('[data-m]'); if (s) { SP[s.dataset.s] = !SP[s.dataset.s]; if (!SP.stimme) schweig(); } else if (m) { SP.zeit = +m.dataset.m; gespielt = 0; } else return; wach(); merke(); lautBild(); elternSeite(); };
setInterval(() => { if (document.hidden || pausiert || !SP.zeit) return; if (++gespielt < SP.zeit * 60 || !$('fahrt').hidden && F && !F.ende) return; pausiert = true; lass(); motorAus(); $('pausebild').innerHTML = `<svg viewBox="-50 -10 700 430">${autoArt(Z.auto, { froh: true, lampe: false })}<g fill="#fff" font-family="Fredoka" font-weight="600"><text x="430" y="110" font-size="60">z</text><text x="480" y="66" font-size="80">Z</text></g></svg>`; $('pause').hidden = false; sag('Das Auto schläft jetzt. Zeit für eine Pause!', false); }, 1000);
halten($('pausehalt'), () => { pausiert = false; gespielt = 0; $('pause').hidden = true; if (F && F.ende) return; menue(); });

addEventListener('contextmenu', e => e.preventDefault()); for (const t of ['pointerdown', 'pointerup', 'touchend', 'click']) addEventListener(t, wach, true); // das iPhone gibt den Ton erst beim Loslassen frei
document.addEventListener('visibilitychange', () => { if (document.hidden) { lass(); schweig(); merke(); still && still.pause(); ac && ac.suspend(); } else if (ac) { probe = null; ac.resume().catch(() => { }); } });
const neuMessen = () => { masse(); if (F) F.mass(); }; addEventListener('resize', neuMessen); addEventListener('orientationchange', () => setTimeout(neuMessen, 350));
lautBild(); menue();
