/* Geschenke. Reihenfolge = Reihenfolge des Auspackens. platz: nur eins davon ist gleichzeitig dran. */
const bild = (f, s) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${f}" stroke="${I}" stroke-width="5"/>${s}</svg>`;
const hutB = (k, s = .6, y = 74) => `<g transform="translate(50 ${y}) scale(${s})">${HUT[k]}</g>`;
const EXTRAS = [
  { id: 'regenbogen', n: 'Regenbogenspur', platz: 'spur', b: () => bild('#d8f1ff', RB.map((c, i) => `<path d="M${18 + i * 5} 70a${32 - i * 5} ${32 - i * 5} 0 0 1 ${64 - i * 10} 0" stroke="${c}" stroke-width="5.500" fill="none"/>`).join('')) },
  { id: 'krone', n: 'Krone', platz: 'hut', b: () => bild('#9a5cf0', hutB('krone', .62, 70)) },
  { id: 'rakete', n: 'Raketenantrieb', b: () => bild('#2b3f8f', `<path d="M26 50Q10 40 6 50 10 60 26 50Z" fill="#ff9f2e"/><g transform="translate(28 50) scale(.8)">${rakete}</g>`) },
  { id: 'dino', n: 'Dino-Land', welt: 1, b: () => bild('#ffd98a', '<g transform="translate(14 20) scale(.31)">' + D_DINO + '</g>') },
  { id: 'troete', n: 'Lustige Hupe', platz: 'hupe', b: () => bild('#bdeaff', `<g transform="scale(.9) translate(6 6)">${P('M18 44H40L78 20V80L40 56H18Z', '#ffc93c')}${K(18, 50, 12, '#ff5a5f')}</g>`) },
  { id: 'punkte', n: 'Punkte', platz: 'muster', b: () => bild('#ff5a5f', '<g fill="#fff"><circle cx="34" cy="34" r="9"/><circle cx="66" cy="34" r="9"/><circle cx="50" cy="54" r="9"/><circle cx="30" cy="70" r="8"/><circle cx="70" cy="70" r="8"/></g>') },
  { id: 'magnet', n: 'Sternenmagnet', b: () => bild('#ffe9a8', P('M26 26V54a24 24 0 0 0 48 0V26H58V54a8 8 0 0 1-16 0V26Z', '#ff5a5f', 'stroke-width="5"') + '<path d="M28 28h12v10H28ZM60 28h12v10H60Z" fill="#fff"/>') },
  { id: 'ballons', n: 'Luftballons', platz: 'hut', b: () => bild('#d8f1ff', hutB('ballons', .6, 90)) },
  { id: 'meer', n: 'Unterwasserwelt', welt: 1, b: () => bild('#2f9fe0', '<g transform="translate(18 28) scale(.58)">' + D_FISCH + '</g>') },
  { id: 'goldrad', n: 'Goldene Räder', b: () => bild('#4c8df5', `<g transform="translate(50 50) scale(.62)">${rad(50, '#ffc93c')}</g>`) },
  { id: 'blasen', n: 'Seifenblasen', platz: 'spur', b: () => bild('#6b8cff', '<g fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="4"><circle cx="38" cy="58" r="20"/><circle cx="68" cy="36" r="13"/><circle cx="70" cy="68" r="8"/></g>') },
  { id: 'flammen', n: 'Flammen', platz: 'muster', b: () => bild('#4a4470', '<path d="M50 14Q78 42 72 64 66 86 50 86 34 86 28 64 26 50 38 42 40 52 46 52 40 32 50 14Z" fill="#ff9f2e"/><path d="M50 46Q64 60 60 72 56 82 50 82 42 82 40 70 42 60 50 46Z" fill="#ffe14d"/>') },
  { id: 'gold', n: 'Goldfarbe', farbe: 1, b: () => bild('#8a5a44', topf('#ffc93c')) },
  { id: 'propeller', n: 'Propellermütze', platz: 'hut', b: () => bild('#c8f2d4', hutB('propeller', .62, 76)) },
  { id: 'all', n: 'Weltraum', welt: 1, b: () => bild('#251a5e', '<g transform="translate(14 28) scale(.36)">' + D_PLANET + '</g><g fill="#fff"><circle cx="24" cy="26" r="3"/><circle cx="76" cy="24" r="3"/><circle cx="74" cy="78" r="2"/></g>') },
  { id: 'melodie', n: 'Musikhupe', platz: 'hupe', b: () => bild('#ffc93c', `<path d="M38 70V30L74 22V62" stroke="${I}" stroke-width="7" fill="none"/><ellipse cx="30" cy="70" rx="11" ry="8" fill="${I}"/><ellipse cx="66" cy="62" rx="11" ry="8" fill="${I}"/>`) },
  { id: 'streifen', n: 'Streifen', platz: 'muster', b: () => bild('#35b779', '<g fill="#fff"><path d="M20 72 48 14h12L32 82ZM46 88 78 24l8 8L58 92Z"/></g>') },
  { id: 'herzen', n: 'Herzchenspur', platz: 'spur', b: () => bild('#ffd3e6', herz(38, 48, .75, '#ff5a8f') + herz(70, 66, .45, '#ff5a8f')) },
  { id: 'party', n: 'Partyhut', platz: 'hut', b: () => bild('#ffe9a8', hutB('party', .7, 82)) },
  { id: 'bunt', n: 'Regenbogenfarbe', farbe: 1, b: () => bild('#fff', RB.map((c, i) => `<path d="M50 50L${50 + 34 * Math.cos(i * 1.0472)} ${50 + 34 * Math.sin(i * 1.0472)}A34 34 0 0 1 ${50 + 34 * Math.cos(i * 1.0472 + 1.0472)} ${50 + 34 * Math.sin(i * 1.0472 + 1.0472)}Z" fill="${c}"/>`).join('')) },
  { id: 'feuerwerk', n: 'Feuerwerk', b: () => bild('#2b2350', [...Array(12)].map((_, i) => `<path d="M${50 + 12 * Math.cos(i * .5236)} ${50 + 12 * Math.sin(i * .5236)}L${50 + 33 * Math.cos(i * .5236)} ${50 + 33 * Math.sin(i * .5236)}" stroke="${RB[i % 6]}" stroke-width="6" stroke-linecap="round"/>`).join('')) }
];
const topf = f => P('M24 40H76L70 84H30Z', '#e9edf5', 'stroke-width="5"') + `<ellipse cx="50" cy="40" rx="26" ry="9" fill="${f}" stroke="${I}" stroke-width="5"/><path d="M36 44V62q4 7 8 0V46Z" fill="${f}"/>`;
const pokal = () => bild('#4c8df5', P('M30 22H70V42Q70 62 50 62T30 42Z', '#ffc93c', 'stroke-width="5"') + `<path d="M30 28H18Q18 46 32 48M70 28H82Q82 46 68 48" fill="none" stroke="${I}" stroke-width="5"/><path d="M50 62V76M34 80H66" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`);
