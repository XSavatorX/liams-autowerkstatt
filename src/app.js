/* Spielstand, Werkstatt, Geschenke, Elternbereich */
const $ = i => document.getElementById(i), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, rnd = Math.random;
const LEER = () => ({ autos: {}, n: 0, extras: [], aus: [], tiere: 0, sterne: 0, pokale: 0, musik: true, geraeusch: true, stimme: true, zeit: 0 });
let SP = LEER(), pausiert = false;
try { const a = window.LIAM_STAND || JSON.parse(localStorage.getItem('liam_werkstatt')); if (a && typeof a === 'object') SP = Object.assign(SP, a); } catch (e) { }
for (const k of ['extras', 'aus']) if (!Array.isArray(SP[k])) SP[k] = [];
const merke = () => { const s = JSON.stringify(SP); try { localStorage.setItem('liam_werkstatt', s); } catch (e) { } zurApp({ t: 'stand', s }); };
const hat = id => SP.extras.includes(id) && !SP.aus.includes(id);
const anbauen = u => { if (u.platz) EXTRAS.forEach(o => { if (o !== u && o.platz === u.platz && hat(o.id)) SP.aus.push(o.id); }); SP.aus = SP.aus.filter(i => i !== u.id); };
const fuehl = () => zurApp({ t: 'fuehl' });

/* Zeichen */
const PFEIL = '<svg viewBox="0 0 24 24"><path d="M4 12h15M12 5l7 7-7 7" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SCHL = '<path d="M14 82 52 46Q46 22 66 14L78 12 66 28 74 38 90 28Q92 50 74 58 66 62 60 58L26 94Q14 98 10 90Z" fill="#fff"/>';
const Z_SCHWAMM = `<g transform="translate(50 50) scale(.72)">`, HAND = `<path d="M-9 72Q-36 46-31 36T-11 38V6Q-11-6-1-6T9 6V32Q21 25 27 35 40 29 44 42 57 40 57 54 56 88 38 102H8Z" fill="#ffe0c2" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
const schwamm = B(-54, -34, 108, 66, 18, '#ffd23f') + '<g fill="#e3a21f"><circle cx="-26" cy="-10" r="8"/><circle cx="8" cy="-14" r="5"/><circle cx="30" cy="-2" r="8"/><circle cx="-4" cy="10" r="5"/></g><g fill="#fff" stroke="#8fd3f2" stroke-width="3"><circle cx="-36" cy="34" r="13"/><circle cx="-10" cy="40" r="16"/><circle cx="20" cy="38" r="14"/><circle cx="42" cy="32" r="10"/></g>';
const brause = an => `<g transform="translate(0 -120) scale(1.45)">${LN('M8-16Q70-40 74-150', 12, '#dfe5f0')}${P('M-58 4Q-54-40 0-40T58 4Z', '#ff6b5e')}${B(-64, 0, 128, 14, 7, '#dfe5f0')}${an ? [-46, -28, -9, 9, 28, 46].map((x, i) => `<ellipse class="tropf" cx="${x}" cy="30" rx="6" ry="13" fill="#5cc4ff" style="animation-delay:${-i * .13}s"/>`).join('') : ''}</g>`;
$('weiter').innerHTML = $('nochmal').innerHTML = PFEIL;
$('zurwerkstatt').innerHTML = `<svg viewBox="0 0 100 100">${SCHL}</svg>`;
$('heim').innerHTML = `<svg width="34" viewBox="0 0 24 24"><path d="M2 12 12 3l10 9h-3v9h-5v-6h-4v6H5v-9Z" fill="#ff5a5f" stroke="${I}" stroke-width="1.800" stroke-linejoin="round"/></svg>`;
$('schatz').innerHTML = `<svg width="38" viewBox="0 0 100 100">${P('M16 46H84V88H16Z', '#ff5a5f')}${P('M10 30H90V48H10Z', '#ff8a8a')}<path d="M50 30V88" stroke="#ffd23f" stroke-width="13"/><path d="M50 30Q18 30 26 14T50 30Q82 30 74 14T50 30Z" fill="#ffd23f" stroke="${I}" stroke-width="6"/></svg><b></b>`;
$('gas').innerHTML = PFEIL; $('gas').insertAdjacentHTML('beforeend', `<div id="gashand"><svg viewBox="-44 -26 110 140"><g class="hand">${HAND}</g></svg></div>`);
$('tut').innerHTML = `<svg viewBox="0 0 100 100">${P('M26 38H50L84 14V86L50 62H26Z', '#ff6b5e')}${K(20, 50, 14, '#fff')}</svg>`;
$('tut').insertAdjacentHTML('beforeend', `<div id="tuthand" hidden><svg viewBox="-44 -26 110 140"><g class="hand">${HAND}</g></svg></div>`);
$('sterne').innerHTML = `<svg width="30" viewBox="-18 -18 36 36"><path d="${stern}" fill="#ffd23f" stroke="${I}" stroke-width="2.500" stroke-linejoin="round"/></svg><span>0</span>`;
const lautBild = () => { const an = SP.geraeusch || SP.musik || SP.stimme; $('laut').innerHTML = `<svg width="36" viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9Z" fill="${I}"/>${an ? `<path d="M16 8.500q2.500 3.500 0 7M19 6q4.500 6 0 12" fill="none" stroke="${I}" stroke-width="2.200" stroke-linecap="round"/>` : '<path d="m16 9 6 6m0-6-6 6" stroke="#ff5a5f" stroke-width="3" stroke-linecap="round"/>'}</svg>`; };
$('laut').onclick = () => { const an = !(SP.geraeusch || SP.musik || SP.stimme); SP.geraeusch = SP.musik = SP.stimme = an; merke(); lautBild(); if (an) { wach(); ton('pop'); } else { schweig(); motorAus(); } };

/* Seiten und Abläufe. neu() bricht alles ab, was zur alten Seite gehört. */
let runde = 0, Z = { auto: 'auto', o: {} }, akt = null, warte = 0;
const spaeter = (f, ms) => { const r = runde; setTimeout(() => r === runde && f(), ms); };
function neu() { runde++; akt = null; zeiger(); motorAus(); F = null; }
function zeige(s) { for (const i of ['menue', 'werkstatt', 'geschenk', 'fahrt', 'kiste', 'eltern']) $(i).hidden = i !== s; $('heim').hidden = s === 'menue'; $('schatz').hidden = s !== 'menue'; $('laut').hidden = s === 'eltern'; }
function gleite(ms, f, ende) { const r = runde, t0 = performance.now(); if (ruhig) ms = 1; const s = t => { if (r !== runde) return; const p = Math.min(1, Math.max(0, (t - t0) / ms)); f(p); p < 1 ? requestAnimationFrame(s) : ende && ende(); }; requestAnimationFrame(s); }

/* ---------- Regal ---------- */
const DRECK = d => [[110, 300, 24], [250, 285, 28], [370, 305, 24], [490, 300, 22]].map(([x, y, r], i) => `<g transform="translate(${x} ${y - (d === AUTOS.monster ? 70 : 0)})">${matsch(r, i + 1)}</g>`).join('');
function menue() {
  neu(); schweig(); zeige('menue'); musik('werk'); $('schatz').lastElementChild.textContent = SP.extras.length + SP.pokale;
  $('autos').innerHTML = AK.map(k => { const s = SP.autos[k] || {}; return `<button data-k="${k}" aria-label="${AUTOS[k].n}"><svg viewBox="-30 -10 650 415" preserveAspectRatio="xMidYMax meet">${autoArt(k, { froh: s.fertig, farbe: s.farbe, dreck: s.fertig ? '' : DRECK(AUTOS[k]) })}${s.fertig ? `<path transform="translate(560 60) scale(4)" d="${stern}" fill="#ffd23f" stroke="${I}" stroke-width="1.800" stroke-linejoin="round"/>` : ''}</svg></button>`; }).join('');
}
$('autos').onclick = e => { const b = e.target.closest('button'); if (b) { wach(); ton('pop'); starte(b.dataset.k); } };
$('heim').onclick = () => { ton('tipp'); menue(); };

/* Bildmaße. Das Spiel folgt der Drehung des Geräts: .hoch und .flach wählen die passende Anordnung. */
let BR = 800, HO = 400;
function masse() {
  const k = document.documentElement, klein = (a, b) => b > 0 ? Math.min(a, b) : a, w = klein(innerWidth || 800, k.clientWidth), h = klein(innerHeight || 400, k.clientHeight); // als Web-App meldet das iPhone innerHeight größer als die sichtbare Seite
  BR = w; HO = h;
  k.classList.toggle('hoch', BR <= HO); k.classList.toggle('flach', HO <= 480); k.style.setProperty('--w', BR / 100 + 'px'); k.style.setProperty('--h', HO / 100 + 'px');
}
masse();

/* ---------- Bühne ---------- */
const bu = $('buehne'), V = {};
function mass() { const a = BR / HO; V.quer = a > 1; V.h = V.quer ? 540 : Math.max(660, 640 / a); V.b = V.h * a; V.x = 300 - V.b / 2; V.y = 400 - V.h * (V.quer ? .77 : .58); bu.setAttribute('viewBox', `${V.x} ${V.y} ${V.b} ${V.h}`); V.platz = V.quer ? [300 + Math.min(V.b / 2 - 80, 400), 330] : [300, 400 + V.h * .2]; if (V.quer && V.b < 860) V.platz = [300 + V.b / 2 - 74, 400]; }
function raum(nass) {
  V.nass = nass;
  const o = V.y - 20, u = V.y + V.h + 20, wand = nass ? '#a9def5' : '#bde7d6', linie = nass ? '#8fcdea' : '#a5dac6'; let t = `<path d="M-1500 ${o}H2100V372H-1500Z" fill="${wand}"/>`;
  if (nass) { for (let y = 372; y > o; y -= 62) t += `<path d="M-1500 ${y}H2100" stroke="${linie}" stroke-width="5"/>`; for (let x = -900; x < 1500; x += 62) t += `<path d="M${x} ${o}V372" stroke="${linie}" stroke-width="5"/>`; t += [[-60, 60, 20], [20, 130, 12], [590, 40, 24], [650, 130, 14], [780, 80, 20], [-220, 110, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".5" stroke="#fff" stroke-width="4"/>`).join(''); }
  else {
    for (let x = -900; x < 1500; x += 100) t += `<path d="M${x} ${o}V372" stroke="${linie}" stroke-width="5"/>`;
    const tafel = x => `<g transform="translate(${x} ${V.h < 600 ? 190 : 96})">${B(-85, -60, 170, 150, 12, '#f0b478')}<path d="M-46-26 -46 56" stroke="${I}" stroke-width="21" stroke-linecap="round"/><path d="M-46-26-46 56" stroke="#dfe5f0" stroke-width="10" stroke-linecap="round"/>${K(-46, -28, 15, '#dfe5f0')}${B(-14, -34, 40, 24, 6, '#8a90a8')}<path d="M6-8V58" stroke="${I}" stroke-width="17" stroke-linecap="round"/><path d="M6-8V58" stroke="#ff6b5e" stroke-width="6" stroke-linecap="round"/><path d="M56-30V10" stroke="${I}" stroke-width="13" stroke-linecap="round"/>${B(45, 6, 22, 54, 10, '#ffc93c')}</g>`;
    t += V.b > 900 ? tafel(-150) + tafel(750) : ''; t += `<g>${LN(`M100 ${o}V${V.y + V.h * .16}M500 ${o}V${V.y + V.h * .16}`, 0, I)}${[100, 500].map(x => P(`M${x - 48} ${V.y + V.h * .16 + 34}Q${x - 44} ${V.y + V.h * .16 - 6} ${x} ${V.y + V.h * .16 - 6}T${x + 48} ${V.y + V.h * .16 + 34}Z`, '#ff6b5e')).join('')}</g>`;
  }
  $('hinter').innerHTML = t + `<path d="M-1500 372H2100V${u}H-1500Z" fill="${nass ? '#7fb9d6' : '#e9b27a'}"/>${[430, 500, 580, 670].map(y => `<path d="M-1500 ${y}H2100" stroke="${nass ? '#6ca9c9' : '#d99c60'}" stroke-width="5"/>`).join('')}<path d="M-1500 372H2100" stroke="${I}" stroke-width="8"/>`;
}
const qa = c => $('auto').querySelector(c);
function auto(o = {}) { Object.assign(Z.o, o); $('auto').innerHTML = autoArt(Z.auto, Z.o); }
const STAND = [`<svg viewBox="-70 -60 140 130">${schwamm}</svg>`, `<svg viewBox="0 0 100 100">${SCHL.replace('#fff', I)}</svg>`, `<svg viewBox="0 0 100 100"><path d="M50 8Q84 52 74 74 66 92 50 92 34 92 26 74 16 52 50 8Z" fill="#ff6b5e" stroke="${I}" stroke-width="7"/></svg>`, `<svg viewBox="0 0 100 100">${P('M14 44H86V90H14Z', '#ff5a5f')}<path d="M50 44V90M50 44Q20 40 28 20T50 44Q80 40 72 20T50 44Z" fill="#ffd23f" stroke="${I}" stroke-width="7"/></svg>`];
const stand = n => $('stand').innerHTML = STAND.map((s, i) => `<i class="${i < n ? 'ok' : i === n ? 'an' : ''}">${s}</i>`).join('');
function funken(x, y, n = 8, f = ['#fff', '#ffd23f']) { if (ruhig) return; const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), a = [...Array(n)].map(() => [rnd() * 6.3, 50 + rnd() * 100]); g.innerHTML = a.map((_, i) => `<path d="${stern}" fill="${f[i % f.length]}" stroke="${I}" stroke-width="2"/>`).join(''); $('funken').append(g); gleite(700, p => [...g.children].forEach((e, i) => e.setAttribute('transform', `translate(${x + Math.cos(a[i][0]) * a[i][1] * p} ${y + Math.sin(a[i][0]) * a[i][1] * p}) scale(${1.5 * (1 - p) + .1})`)), () => g.remove()); }
function zeiger(p) { $('zeiger').innerHTML = p ? `<g transform="translate(${p[0]} ${p[1]})"><g class="hand">${HAND}</g></g>` : ''; }
function aktion(a) { akt = a; warte = 0; zeiger(); if (a) spaeter(() => akt === a && !a.zu && zeiger(a.wo()), 700); }
setInterval(() => { if (!akt || akt.zu || pausiert || $('werkstatt').hidden) return; warte++; if (warte >= 3) zeiger(akt.wo()); if (warte === 13) { warte = -14; sag(letzterSatz); } }, 1000);
const nah = (p, q, r) => Math.hypot(p.x - q[0], p.y - q[1]) < r;
$('satz').onclick = () => { wach(); sag(letzterSatz); };

function starte(k) {
  const s = SP.autos[k] || {}; neu(); mass(); Z = { auto: k, o: { farbe: s.farbe, froh: false } }; if (s.fertig) return fahren();
  zeige('werkstatt'); musik('werk'); $('funken').innerHTML = $('werkzeug').innerHTML = $('leiste').innerHTML = ''; $('leiste').className = ''; $('weiter').hidden = true; raum(true); auto(); stand(0); Z.flecken = flecken(9, 78); dreckAuf();
  $('leiste').innerHTML = `<button class="wahl" data-w="anlage" aria-label="Waschanlage"><svg viewBox="0 0 120 120">${P('M12 112V22Q12 10 24 10H96Q108 10 108 22V112H88V40H32V112Z', '#4c8df5', 'stroke-width="5"')}<path d="M60 98a16 16 0 0 0 16-16Q76 68 60 50 44 68 44 82a16 16 0 0 0 16 16Z" fill="#5cc4ff" stroke="${I}" stroke-width="5"/><circle cx="60" cy="25" r="6" fill="#ffd23f"/></svg></button><button class="wahl" style="background:#ffe9a8" data-w="hand" aria-label="Schwamm"><svg viewBox="-72 -62 144 130">${schwamm}</svg></button>`;
  sag(AUTOS[k].m + ' ist schmutzig! Womit waschen wir?');
}
$('leiste').onclick = e => { const w = e.target.closest('[data-w]'), f = e.target.closest('[data-f]'); if (w) { wach(); ton('pop'); $('leiste').innerHTML = ''; w.dataset.w === 'hand' ? waschen() : anlage(); } if (f) malen(f.dataset.f, f.getAttribute('aria-label')); };

/* ---------- Waschen ---------- */
function flecken(n, abstand, ab = 0) { const b = qa('.bd'), g = b.getBBox(), a = []; for (let i = 0; i < 900 && a.length < n; i++) { const x = g.x + 24 + rnd() * (g.width - 48), y = g.y + 20 + rnd() * (g.height - 40), p = bu.createSVGPoint(); p.x = x; p.y = y; if (y > g.y + g.height * ab && b.isPointInFill(p) && AUTOS[Z.auto].w.every(w => Math.hypot(w[0] - x, 400 - w[1] - y) > w[1] + 14) && a.every(o => Math.hypot(o.x - x, o.y - y) > abstand)) a.push({ x, y, r: 25 + rnd() * 9, s: rnd() * 9, l: 1 }); } return a; }
const dreckAuf = () => qa('.dreck').innerHTML = Z.flecken.map(o => `<g transform="translate(${o.x} ${o.y})">${matsch(o.r, o.s)}</g>`).join('');
const sauber = () => { Z.flecken = null; const s = SP.autos[Z.auto]; if (s) s.dreck = []; auto({ dreck: '' }); ton('win1', .7); funken(300, 250, 14); stand(1); sag('Blitzblank!'); spaeter(reparieren, 1900); };
function waschen(spuel) {
  const a = Z.flecken, D = qa('.dreck'), S = qa('.drauf'); a.forEach(o => o.l = 1); if (!spuel) S.innerHTML = a.map(o => `<g transform="translate(${o.x} ${o.y})" opacity="0">${schaum}</g>`).join('');
  sag(spuel ? 'Jetzt den Schaum abduschen!' : 'Wisch den Matsch weg!'); const setz = (p, an) => $('werkzeug').innerHTML = `<g transform="translate(${p.x} ${p.y})">${spuel ? brause(an) : schwamm}</g>`, ruh = () => setz({ x: V.platz[0], y: V.platz[1] + (spuel ? 70 : 0) }); ruh();
  const reib = (p, m) => { let t = 0; const rest = a.filter(o => o.l > 0).length <= 2; a.forEach((o, i) => { // Der Strahl trifft breit. Die letzten zwei Flecken gehen überall mit weg, damit niemand suchen muss.
    const da = Math.hypot(o.x - p.x, o.y - p.y) < (spuel ? 175 : 115); if (o.l > 0 && (da || rest)) { t = 1; o.l -= da ? m * (spuel ? 1.4 : 1) : m * .5; const v = o.l > 0 ? .5 + .5 * o.l : 0; /* Reste bleiben gut sichtbar */ if (spuel) S.children[i].setAttribute('opacity', v); else { D.children[i].setAttribute('opacity', v); S.children[i].setAttribute('opacity', 1 - v); } if (o.l <= 0) { ton('pop', .6); fuehl(); } } }); if (spuel) dauer('wasser', .5); else if (t && rnd() < .16) ton('schwamm', .55); if (a.every(o => o.l <= 0)) { akt = null; zeiger(); $('werkzeug').innerHTML = ''; if (spuel) sauber(); else { ton('blubber', .6); spaeter(() => waschen(true), 700); } } };
  let l; aktion({ wo: () => { const o = a.find(o => o.l > 0); return [o.x, o.y]; }, runter(p) { l = p; setz(p, 1); reib(p, .4); }, zieh(p) { setz(p, 1); reib(p, Math.min(.35, Math.hypot(p.x - l.x, p.y - l.y) / 130)); l = p; }, hoch: ruh, drehen: ruh, hilf() { const o = a.find(o => o.l > 0); setz(o, 1); reib(o, 1); } });
}
/* Waschanlage: ein Tipp, und das Tor fährt einmal übers Auto */
function anlage() {
  const g = flecken(24, 48).map(o => ({ ...o })), D = qa('.dreck'), S = qa('.drauf'), sch = `<g transform="translate(X Y)" opacity="0">${schaum}</g>`; S.innerHTML = g.map(o => sch.replace('X', o.x).replace('Y', o.y)).join('');
  const T = [['Tippe! Dann kommt der Schaum.', '#ff9ecb', 'blubber'], ['Tippe! Jetzt kommen die Bürsten.', '#ffd23f', 'schwamm'], ['Tippe! Jetzt Wasser und Föhn.', '#5cc4ff', 'wasser']]; let i = 0, x = -60, dreh = 0;
  const tor = () => { const geraet = [
    [-40, -14, 14, 40].map((a, j) => `<circle class="tropf" cx="${a}" cy="${70 + j % 2 * 40}" r="13" fill="#fff" stroke="#ff9ecb" stroke-width="4" style="animation-delay:${-j * .14}s"/>`).join(''),
    [-32, 32].map((a, j) => `<g transform="translate(${a} 0)">${B(-25, 66, 50, 316, 20, j ? '#ff6b5e' : '#ffc93c')}${[0, 1, 2, 3, 4, 5, 6].map(m => `<path d="M-20 ${88 + (m * 42 + dreh * 2) % 290}q20 18 40 0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}</g>`).join(''),
    [-46, -23, 0, 23, 46].map((a, j) => `<ellipse class="tropf" cx="${a}" cy="${74 + j % 2 * 90}" rx="6" ry="17" fill="#5cc4ff" stroke="#fff" stroke-width="2" style="animation-delay:${-j * .11}s"/><ellipse class="tropf" cx="${a}" cy="${220 + j % 2 * 40}" rx="6" ry="17" fill="#5cc4ff" style="animation-delay:${-j * .17}s"/>`).join('')][i];
    $('werkzeug').innerHTML = `<g transform="translate(${x} 0)">${geraet || ''}${B(-96, 30, 26, 372, 8, '#4c8df5')}${B(70, 30, 26, 372, 8, '#4c8df5')}${B(-108, 4, 216, 58, 20, '#4c8df5')}${T.map((t, j) => `<circle cx="${-46 + j * 46}" cy="33" r="14" fill="${j <= i ? t[1] : '#fff'}" stroke="${I}" stroke-width="5"/>`).join('')}</g>`; };
  const los = () => { if (me.zu) return; me.zu = true; zeiger(); ton('pop'); fuehl(); const a = x, b = x < 300 ? 660 : -60; gleite(2600, p => { x = a + (b - a) * (p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2); dreh = p * 900; tor(); dauer(i === 2 && p > .5 ? 'foen' : 'wasser', i === 1 ? .3 : .5); if (i === 1 && rnd() < .12) ton('schwamm', .6); const drueber = o => b > a ? o.x < x : o.x > x; if (i === 0) g.forEach((o, j) => drueber(o) && S.children[j].setAttribute('opacity', 1)); if (i === 1) Z.flecken.forEach((o, j) => drueber(o) && D.children[j].setAttribute('opacity', 0)); if (i === 2) g.forEach((o, j) => drueber(o) && S.children[j].setAttribute('opacity', 0)); }, () => { ton('glocke', .5); i++; if (i < 3) { me.zu = false; tor(); sag(T[i][0]); aktion(me); } else { $('werkzeug').innerHTML = ''; akt = null; sauber(); } }); };
  const me = { wo: () => [Math.max(V.x + 60, Math.min(V.x + V.b - 80, x)), 200], runter: los, hilf: los }; tor(); sag(T[0][0]); aktion(me);
}

/* ---------- Reparieren ---------- */
function reparieren() { raum(false); Z.jobs = Object.keys(JOBS).sort(() => rnd() - .5).slice(0, 3); weiterJob(); }
function weiterJob() { const j = Z.jobs.shift(); if (j) JOBS[j](); else { stand(2); farben(); } }
const heil = () => { akt = null; zeiger(); $('werkzeug').innerHTML = ''; ton('win1', .7); fuehl(); spaeter(weiterJob, 1100); };
/* Ding zum Auto bringen: ziehen oder einfach antippen */
function bring(ding, ziel, satz, klang_, fertig) {
  let pos = [...V.platz], zieht = false; sag(satz); $('werkzeug').innerHTML = `<circle class="glueh" cx="${ziel[0]}" cy="${ziel[1]}" r="58" fill="#ffd23f" fill-opacity=".55" stroke="#fff" stroke-width="9" stroke-dasharray="22 14"/><g class="ding"><g class="wackel">${ding}</g></g>`; const m = $('werkzeug').querySelector('.ding'), set = () => m.setAttribute('transform', `translate(${pos})`); set();
  const hin = () => { me.zu = true; zeiger(); const a = [...pos]; ton('tipp'); gleite(420, p => { pos = [a[0] + (ziel[0] - a[0]) * p, a[1] + (ziel[1] - a[1]) * p - Math.sin(p * 3.14) * 60]; set(); }, () => { ton(klang_, .8); fertig(); funken(ziel[0], ziel[1], 9); heil(); }); };
  const me = { wo: () => pos, runter(p) { if (me.zu) return; if (nah(p, pos, 110)) zieht = true; else if (nah(p, ziel, 95)) hin(); }, zieh(p) { if (!zieht || me.zu) return; pos = [p.x, p.y]; set(); if (nah(p, ziel, 80)) { zieht = false; hin(); } }, hoch() { if (zieht) { zieht = false; hin(); } }, hilf() { me.zu || hin(); }, drehen() { zieht = false; pos = [...V.platz]; set(); } }; aktion(me);
}
/* Mehrere Stellen antippen */
function tippe(stellen, kunst, satz, treffer) {
  const a = stellen.map(p => ({ p, da: 1 })); sag(satz); const mal = () => $('werkzeug').innerHTML = a.map((o, i) => o.da ? `<g transform="translate(${o.p})"><g class="wackel">${kunst(i)}</g></g>` : '').join(''); mal();
  const weg = o => { o.da = 0; zeiger(); mal(); treffer(o.p); fuehl(); funken(o.p[0], o.p[1], 7); if (a.every(o => !o.da)) { me.zu = true; spaeter(heil, 500); } };
  const me = { wo: () => a.find(o => o.da).p, runter(p) { if (me.zu) return; const o = a.filter(o => o.da).sort((m, n) => Math.hypot(m.p[0] - p.x, m.p[1] - p.y) - Math.hypot(n.p[0] - p.x, n.p[1] - p.y))[0]; if (o && nah(p, o.p, 90)) weg(o); }, hilf() { me.zu || weg(a.find(o => o.da)); } }; aktion(me);
}
const JOBS = {
  rad() { const d = AUTOS[Z.auto], w = d.w[0], l = d.w[d.w.length - 1]; auto({ raeder: [null], kipp: `rotate(-3 ${l[0]} ${400 - l[1]})` }); bring(rad(w[1], hat('goldrad') ? '#ffc93c' : d.rim, d.grob), [w[0], 400 - w[1]], 'Ein Rad fehlt! Bring das Rad zum Auto.', 'ratsche', () => auto({ raeder: null, kipp: '' })); },
  lampe() { auto({ lampe: false }); bring(`<g transform="scale(1.300)">${P('M-13 26Q-13 14-24 4A32 32 0 1 1 24 4Q13 14 13 26Z', '#ffe98a')}<path d="M-7 22V4L0 10 7 4V22" stroke="#ff9f2e" stroke-width="5" fill="none"/>${B(-13, 26, 26, 20, 5, '#dfe5f0')}</g>`, AUTOS[Z.auto].lamp, 'Das Licht ist aus! Bring die Lampe hin.', 'klack', () => auto({ lampe: true })); },
  tank() { const d = AUTOS[Z.auto], w = d.w, t = [(w[0][0] + w[1][0]) / 2 + (d.vorn ? 100 : -30), Z.auto === 'monster' ? 236 : 306]; bring(LN('M34 10Q110 40 120 170', 9, '#4a4470') + P('M-60 4Q-34 4-24-18L-14-34H28Q42-34 42-20V10Q42 22 30 22H22V48Q22 58 12 58H4Q-6 58-6 48V10L-14 4Q-30 24-60 22Z', '#35b779'), t, 'Der Tank ist leer! Bring den Tankschlauch.', 'tanken', () => { }); $('werkzeug').insertAdjacentHTML('afterbegin', K(t[0], t[1], 20, '#4a4470')); },
  luft() {
    const d = AUTOS[Z.auto], w = d.w[1]; let h = V.platz, n = 0; const platt = () => { const p = n / 4; auto({ raeder: [, `translate(0 ${w[1] * .42 * (1 - p)}) scale(${1.12 - .12 * p} ${.58 + .42 * p})`], kipp: `rotate(${2.5 * (1 - p)} ${d.w[0][0]} ${400 - d.w[0][1]})` }); };
    const mal = t => $('werkzeug').innerHTML = `${LN(`M${h[0]} ${h[1] + 36}Q${(h[0] + w[0]) / 2} ${Math.max(430, h[1] + 60)} ${w[0]} 396`, 5, '#4a4470')}<g transform="translate(${h[0]} ${h[1]})">${LN(`M0 ${-74 + t}V10`, 8, '#dfe5f0')}${B(-44, -86 + t, 88, 22, 11, '#ff5a5f')}${B(-24, -26, 48, 72, 10, '#ffc93c')}${B(-46, 44, 92, 18, 8, '#4a4470')}</g>`;
    platt(); mal(0); sag('Der Reifen ist platt! Tippe auf die Pumpe.');
    const pump = () => { if (me.zu) return; n++; zeiger(); ton('zisch', .5, .8 + n * .12); fuehl(); mal(38); platt(); if (n >= 4) { me.zu = true; spaeter(() => { auto({ raeder: null, kipp: '' }); ton('pop'); funken(w[0], 400 - w[1]); heil(); }, 350); } else spaeter(() => akt === me && mal(0), 170); };
    const me = { wo: () => [h[0], h[1] - 66], runter(p) { if (nah(p, h, 130) || nah(p, [w[0], 400 - w[1]], 100)) pump(); }, hilf: pump, drehen() { h = V.platz; mal(0); } }; aktion(me);
  },
  schrauben() { const w = AUTOS[Z.auto].w[1], y = 400 - w[1], r = Math.max(40, w[1] * .8); tippe([[w[0] - r, y - r], [w[0] + r, y - r], [w[0] + r, y + r * .8], [w[0] - r, y + r * .8]], () => P('M-19-11 0-22 19-11V11L0 22-19 11Z', '#ffc93c', 'stroke-width="6"') + `<circle r="7" fill="${I}"/>`, 'Die Schrauben sind locker! Tippe sie fest.', () => ton('ratsche', .7)); },
  rauch() { const l = AUTOS[Z.auto].lamp; tippe([[l[0] - 60, l[1] - 80], [l[0], l[1] - 135], [l[0] - 130, l[1] - 150]], () => '<g fill="#6d6893" stroke="#2b2350" stroke-width="6"><circle cx="-26" cy="8" r="24"/><circle cx="26" cy="8" r="25"/><circle cy="-14" r="28"/></g><g fill="#6d6893"><circle cy="4" r="26"/></g>', 'Der Motor raucht! Puste die Wolken weg.', () => ton('zisch', .6)); },
  beulen() { let l = flecken(3, 105, .42).map(o => [o.x, o.y]); if (!l.length) l = [[300, 280]]; tippe(l, () => `<path d="M-36 0-18-9-24-32-4-18 10-36 14-14 36-12 20 4 32 22 10 16 2 34-8 16-30 24-20 8Z" fill="#4a4470" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`, 'Oh, Beulen! Klopf sie glatt.', p => { ton('hammer', .8); const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = `<g transform="translate(${p[0]} ${p[1]}) rotate(-40)">${LN('M0 0V110', 9, '#e39a5b')}${B(-42, -26, 84, 42, 10, '#dfe5f0')}</g>`; $('funken').append(g); spaeter(() => g.remove(), 260); }); }
};

/* ---------- Anmalen ---------- */
const FARBEN = [['Rot', '#ff5a5f'], ['Orange', '#ff9f2e'], ['Gelb', '#ffd23f'], ['Grün', '#3cc46f'], ['Blau', '#3b8df0'], ['Lila', '#9a5cf0'], ['Rosa', '#ff8fc4'], ['Weiß', '#ffffff'], ['Gold', 'gold'], ['Regenbogen', 'bunt']];
function farben() { akt = null; $('leiste').className = 'farben'; $('leiste').innerHTML = FARBEN.filter(f => f[1][0] === '#' || hat(f[1])).map(([n, f]) => `<button class="farbe" data-f="${f}" aria-label="${n}" style="background:${f === 'gold' ? 'linear-gradient(135deg,#fff3b0,#ffc31f 45%,#b87a08)' : f === 'bunt' ? `conic-gradient(${RB},${RB[0]})` : f}"></button>`).join(''); sag('Welche Farbe magst du?'); }
function malen(f, n) { ton('spray', .7); fuehl(); auto({ farbe: f, froh: true }); funken(300, 260, 12, f === 'bunt' ? RB : [f === 'gold' ? '#ffd23f' : f, '#fff']); sag(n + '!'); $('weiter').hidden = false; }
$('weiter').onclick = () => { wach(); neu(); stand(3); schenken(); };

/* ---------- Geschenk ---------- */
const PAKET = `<svg viewBox="0 0 220 220">${B(28, 92, 164, 112, 10, '#ff5a5f')}<path d="M94 92H126V204H94Z" fill="#fff"/>${B(14, 62, 192, 40, 10, '#ff8a8a')}<path d="M94 66H126V98H94Z" fill="#fff"/>${P('M110 62Q42 66 50 28T110 62Q178 66 170 28T110 62Z', '#fff')}</svg>`;
function schenken() {
  const u = EXTRAS.find(u => !SP.extras.includes(u.id)); SP.n++; SP.autos[Z.auto] = { farbe: Z.o.farbe, fertig: 1, dreck: [] }; if (u) { SP.extras.push(u.id); anbauen(u); if (u.welt) weltNeu = u.id; } else SP.pokale++; merke();
  zeige('geschenk'); ton('win2', .8); sag('Super repariert! Ein Geschenk für dich!'); $('inhalt').innerHTML = `<p>Ein Geschenk!</p><button id="paket" aria-label="Auspacken">${PAKET}</button>`;
  $('paket').onclick = () => { ton('pop'); ton('magie', .6, 1, .1); fuehl(); const n = u ? u.n : SP.pokale + '. Pokal'; $('inhalt').innerHTML = `<p>${n}</p><div id="neu">${u ? u.b() : pokal()}</div><svg id="zeig" viewBox="-50 -10 700 430">${autoArt(Z.auto, { farbe: Z.o.farbe, froh: true })}</svg><button id="los" class="gross" aria-label="Losfahren">${PFEIL}</button>`; sag(u ? n + '! Los, fahr eine Runde!' : 'Ein Pokal für dich!'); $('los').onclick = fahren; };
}
/* ---------- Geschenke ansehen ---------- */
$('schatz').onclick = () => { wach(); ton('pop'); neu(); zeige('kiste'); const z = (b, n, l) => `<span aria-label="${l}: ${n}">${b}${n}</span>`; $('zahlen').innerHTML = z(`<svg viewBox="0 0 100 100">${SCHL.replace('#fff', I)}</svg>`, SP.n, 'Reparierte Autos') + z(`<svg viewBox="-50 -56 100 100">${tier('hund', 0, 0)}</svg>`, SP.tiere, 'Mitgefahrene Tiere') + z(`<svg viewBox="-18 -18 36 36"><path d="${stern}" fill="#ffd23f" stroke="${I}" stroke-width="2.500"/></svg>`, SP.sterne, 'Sterne') + (SP.pokale ? z(pokal(), SP.pokale, 'Pokale') : ''); regal(); };
const regal = () => $('regal').innerHTML = EXTRAS.map((u, i) => SP.extras.includes(u.id) ? `<button data-u="${i}" class="${hat(u.id) ? 'an' : ''}" aria-pressed="${hat(u.id)}" aria-label="${u.n}">${u.b()}</button>` : `<button class="zu" disabled aria-label="Noch eingepackt"><svg viewBox="0 0 220 220" opacity=".35"><path d="M28 104H192V204H28ZM14 62H206V98H14ZM110 62Q42 66 50 28T110 62Q178 66 170 28T110 62Z" fill="${I}"/></svg></button>`).join('');
$('regal').onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return; const u = EXTRAS[b.dataset.u]; if (hat(u.id)) { SP.aus.push(u.id); ton('tipp'); } else { anbauen(u); ton('pop'); sag(u.n + '!'); } merke(); regal(); };

/* ---------- Fahrt: Knöpfe ---------- */
const finger = new Set(), gib = () => { wach(); if (!F || F.ende) return; F.gas = true; F.nach = .45; $('gas').classList.add('an'); $('gashand').hidden = true; motorAn(AUTOS[Z.auto].tief); }, lass = () => { if (F) F.gas = false; $('gas').classList.remove('an'); };
for (const e of [$('gas'), $('leinwand')]) e.addEventListener('pointerdown', v => { v.preventDefault(); finger.add(v.pointerId); gib(); });
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, v => { if (finger.delete(v.pointerId) && !finger.size) lass(); });
addEventListener('blur', () => { finger.clear(); lass(); });
$('tut').addEventListener('pointerdown', e => { e.preventDefault(); wach(); if (F && !F.ende) { F.hupe(); fuehl(); } });
$('nochmal').onclick = fahren; $('zurwerkstatt').onclick = () => starte(Z.auto);
addEventListener('keydown', e => { if (!F || F.ende || $('fahrt').hidden) return; if (/^( |ArrowRight|ArrowUp)$/.test(e.key)) { e.preventDefault(); gib(); } if (e.key === 'h' && !e.repeat) F.hupe(); });
addEventListener('keyup', () => { if (!finger.size) lass(); });

/* ---------- Eltern: 2 Sekunden halten ---------- */
function halten(knopf, fertig) { let t0 = 0, id; const stop = () => { t0 = 0; clearInterval(id); knopf.style.setProperty('--p', '0%'); }, an = e => { if (e.type === 'keydown' && (e.repeat || !/^(Enter| )$/.test(e.key))) return; e.preventDefault(); stop(); t0 = performance.now(); id = setInterval(() => { const p = (performance.now() - t0) / 2000; knopf.style.setProperty('--p', Math.min(100, p * 100) + '%'); if (p >= 1) { stop(); fertig(); } }, 40); }; for (const t of ['pointerdown', 'keydown']) knopf.addEventListener(t, an); for (const t of ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur']) knopf.addEventListener(t, stop); }
function elternSeite() {
  neu(); zeige('eltern'); $('schalterliste').innerHTML = [['musik', 'Musik'], ['geraeusch', 'Geräusche'], ['stimme', 'Stimme']].map(([k, n]) => `<div class="zeile"><span>${n}</span><button class="schalter" role="switch" data-s="${k}" aria-checked="${!!SP[k]}" aria-label="${n}"></button></div>`).join('');
  $('zeiten').innerHTML = [0, 10, 20, 30].map(m => `<button data-m="${m}" class="${SP.zeit === m ? 'an' : ''}">${m ? m + ' min' : 'Aus'}</button>`).join(''); $('loesch').textContent = 'Löschen'; loeschSicher = 0;
}
let loeschSicher = 0, gespielt = 0;
halten($('elternknopf'), elternSeite);
$('eltern').onclick = e => { const s = e.target.closest('[data-s]'), m = e.target.closest('[data-m]'); if (s) { SP[s.dataset.s] = !SP[s.dataset.s]; if (!SP.stimme) schweig(); } else if (m) { SP.zeit = +m.dataset.m; gespielt = 0; } else return; wach(); merke(); lautBild(); elternSeite(); };
$('loesch').onclick = () => { if (!loeschSicher) { loeschSicher = 1; $('loesch').textContent = 'Wirklich alles löschen?'; return; } const a = SP; SP = Object.assign(LEER(), { musik: a.musik, geraeusch: a.geraeusch, stimme: a.stimme, zeit: a.zeit }); merke(); menue(); };
setInterval(() => { if (document.hidden || pausiert || !SP.zeit) return; if (++gespielt < SP.zeit * 60 || !$('fahrt').hidden && F && !F.ende) return; pausiert = true; lass(); motorAus(); $('pausebild').innerHTML = `<svg viewBox="-50 -10 700 430">${autoArt(Z.auto, { farbe: Z.o.farbe, froh: true, lampe: false })}<g fill="#fff" font-family="Fredoka" font-weight="600"><text x="430" y="110" font-size="60">z</text><text x="480" y="66" font-size="80">Z</text></g></svg>`; $('pause').hidden = false; sag('Das Auto schläft jetzt. Zeit für eine Pause!', false); }, 1000);
halten($('pausehalt'), () => { pausiert = false; gespielt = 0; $('pause').hidden = true; if (F && F.ende) return; menue(); });

/* ---------- Eingabe auf der Bühne ---------- */
let pid = null; const ort = e => { return { x: V.x + e.clientX / BR * V.b, y: V.y + e.clientY / HO * V.h }; };
bu.addEventListener('pointerdown', e => { e.preventDefault(); wach(); if (pid !== null) return; pid = e.pointerId; try { bu.setPointerCapture(pid); } catch (x) { } warte = 0; zeiger(); akt && akt.runter(ort(e)); });
bu.addEventListener('pointermove', e => { if (e.pointerId === pid) { warte = 0; akt && akt.zieh && akt.zieh(ort(e)); } });
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) bu.addEventListener(t, e => { if (e.pointerId === pid) { pid = null; akt && akt.hoch && akt.hoch(); } });
bu.addEventListener('keydown', e => { if (/^(Enter| )$/.test(e.key)) { e.preventDefault(); wach(); warte = 0; akt && akt.hilf(); } });
addEventListener('contextmenu', e => e.preventDefault()); for (const t of ['pointerdown', 'pointerup', 'touchend', 'click']) addEventListener(t, wach, true); // das iPhone gibt den Ton erst beim Loslassen frei
document.addEventListener('visibilitychange', () => { if (document.hidden) { lass(); schweig(); merke(); ac && ac.suspend(); } else if (ac) { probe = null; ac.resume().catch(() => { }); } });
/* Beim Drehen: Raum neu zeichnen und das Werkzeug wieder ins Bild holen */
const neuMessen = () => { masse(); mass(); if (F) F.mass(); if (!$('werkstatt').hidden) { raum(V.nass); if (akt) { if (akt.drehen && !akt.zu) akt.drehen(); if ($('zeiger').innerHTML) zeiger(akt.wo()); } } }; addEventListener('resize', neuMessen); addEventListener('orientationchange', () => setTimeout(neuMessen, 350));
lautBild(); mass(); menue();
