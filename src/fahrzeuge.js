/* Alle Zeichnungen: Fahrzeuge, Tiere, Räder, Extras. Boden liegt bei y=400, Fahrtrichtung rechts. */
const I = '#2b2350';
const ST = `stroke="${I}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x.includes('stroke-width') ? ST.replace(/stroke-width="\d+" /, '') : ST} ${x}/>`; // kein doppeltes Attribut, sonst lädt das Bild nicht
const B = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ST} ${e}/>`;
const K = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ST}/>`;
const LN = (d, w, f) => `<path d="${d}" fill="none" stroke="${I}" stroke-width="${w + 13}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const TX = (x, y, s, t, f = '#fff') => `<text x="${x}" y="${y}" font-family="Fredoka,Arial Rounded MT Bold,Arial,sans-serif" font-weight="600" font-size="${s}" text-anchor="middle" fill="${f}">${t}</text>`;
const blau = (x, y, c = '#3fb8ff') => `<g class="blink">${P(`M${x - 26} ${y}V${y - 14}Q${x - 24} ${y - 34} ${x} ${y - 34}T${x + 26} ${y - 14}V${y}Z`, c)}<path d="M${x - 12} ${y - 14}Q${x - 10} ${y - 22} ${x - 1} ${y - 23}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const griff = (x, y) => `<path d="M${x} ${y}h30" stroke="${I}" stroke-width="9" stroke-linecap="round"/>`;
const W2 = [[150, 46], [450, 46]];
const herz = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 28C-48-4-34-36-14-32-4-30 0-20 0-20S4-30 14-32C34-36 48-4 0 28Z" fill="${f}"/>`;

const AUTOS = {
  auto: { n: 'Auto', m: 'Dein Auto', c: '#ff6b5e', w: W2, pet: 'hund', lamp: [527, 292], dach: [295, 152], h: 'hupe',
    body: 'M55 350V295Q58 246 130 240Q180 152 290 152Q400 152 440 240Q538 246 546 302V350Z',
    win: [{ d: 'M178 240Q212 182 280 180V240Z' }, { d: 'M304 180Q374 184 404 240H304Z', a: [346, 232, .78] }],
    x: `<path d="M292 250V346" stroke="${I}" stroke-width="5" opacity=".5"/>${griff(236, 272)}${griff(312, 272)}` },
  taxi: { n: 'Taxi', m: 'Dein Taxi', c: '#ffc93c', w: W2, pet: 'katze', lamp: [530, 288], dach: [230, 156], h: 'hupe',
    body: 'M52 350V282Q52 250 92 245L150 240 205 168Q213 156 228 156H372Q386 156 395 168L442 240 520 250Q550 256 550 290V350Z',
    win: [{ d: 'M184 240 226 184H286V240Z' }, { d: 'M310 184H368L408 240H310Z', a: [350, 234, .76] }],
    b: B(268, 118, 76, 40, 9, '#fff') + TX(306, 147, 26, 'TAXI', I),
    x: `<path d="M52 272H550V300H52Z" fill="#fff"/>${[...Array(18)].map((_, i) => `<rect x="${52 + i * 28}" y="${272 + i % 2 * 14}" width="28" height="14" fill="${I}"/>`).join('')}` },
  polizei: { n: 'Polizeiauto', m: 'Dein Polizeiauto', c: '#3b6fe0', w: W2, pet: 'hund', lamp: [532, 292], dach: [140, 166], h: 'tatue', bl: [250, 150],
    body: 'M50 350V192Q50 166 78 166H362Q382 166 394 184L440 246 526 258Q552 264 552 292V350Z',
    win: [{ d: 'M78 192H178V246H78Z' }, { d: 'M198 192H290V246H198Z' }, { d: 'M310 192H362L400 246H310Z', a: [346, 238, .76] }],
    b: blau(250, 168), x: `<path d="M50 262H552V312H50Z" fill="#fff"/>${TX(298, 300, 38, 'POLIZEI', '#3b6fe0')}` },
  feuer: { n: 'Feuerwehrauto', m: 'Dein Feuerwehrauto', c: '#e8323f', w: W2, pet: 'katze', lamp: [540, 296], dach: [215, 176], h: 'tatue', bl: [455, 144],
    body: 'M36 350V218Q36 202 52 202H396V178Q396 160 414 160H500Q522 160 530 182L558 256V350Z',
    win: [{ d: 'M420 186H498Q506 186 510 194L532 256H420Z', a: [466, 248, .76] }],
    b: blau(455, 162) + `<path d="M90 202V178M330 202V178" stroke="${I}" stroke-width="13"/>` + LN('M50 160H372M50 186H372M85 160V186M133 160V186M181 160V186M229 160V186M277 160V186M325 160V186', 6, '#e9edf5'),
    x: [56, 164, 272].map(x => B(x, 226, 96, 62, 8, '#dfe5f0') + `<path d="M${x + 14} 244h68M${x + 14} 258h68M${x + 14} 272h68" stroke="#9aa3ba" stroke-width="5"/>`).join('') + '<path d="M36 302H558V320H36Z" fill="#ffe14d"/>' },
  kranken: { n: 'Rettungswagen', m: 'Dein Rettungswagen', c: '#ffffff', w: W2, pet: 'ente', lamp: [536, 292], dach: [170, 142], h: 'tatue', bl: [330, 126],
    body: 'M40 350V168Q40 142 66 142H392Q414 142 424 160L466 242 532 256Q556 262 556 292V350Z',
    win: [{ d: 'M340 174H394L430 242H340Z', a: [376, 236, .78] }],
    b: blau(330, 144), x: `<path d="M40 270H556V304H40Z" fill="#ff6b5e"/>${herz(170, 212, 1.15, '#ff6b5e')}<path d="M136 210h20l9-14 12 30 9-16h20" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M318 160V346" stroke="${I}" stroke-width="5" opacity=".4"/>` },
  bus: { n: 'Bus', m: 'Dein Bus', c: '#ff9f2e', w: W2, pet: 'schwein', lamp: [544, 304], dach: [290, 142], h: 'hupe', tief: 1,
    body: 'M32 350V168Q32 142 60 142H520Q546 142 552 170L564 280V350Z',
    win: [{ d: 'M58 172H140V246H58Z', a: [99, 238, .7, 'frosch'] }, { d: 'M158 172H240V246H158Z', a: [199, 238, .7, 'schaf'] }, { d: 'M258 172H340V246H258Z', a: [299, 238, .7, 'kuh'] }, { d: 'M452 172H528L540 262H452Z', a: [492, 250, .78] }],
    x: B(360, 170, 74, 172, 8, '#bdeaff') + `<path d="M397 172V340" stroke="${I}" stroke-width="6"/><path d="M32 268H352M442 268H562" stroke="#fff" stroke-width="14"/>` },
  muell: { n: 'Müllauto', m: 'Dein Müllauto', c: '#35b779', w: W2, pet: 'schwein', lamp: [538, 298], dach: [225, 146], h: 'hupe', tief: 1, bl: [440, 150], blc: '#ffb52e',
    body: 'M36 350V226Q36 146 116 146H362V350ZM376 350V188Q376 168 394 168H490Q512 168 520 190L554 262V350Z',
    win: [{ d: 'M402 194H488Q496 194 500 202L526 260H402Z', a: [450, 250, .76] }],
    b: blau(440, 170, '#ffb52e') + B(340, 300, 60, 40, 4, '#8a90a8'),
    x: `<path d="M190 162V336M240 162V336M290 162V336M336 162V336" stroke="${I}" stroke-width="7" opacity=".28"/>` + P('M62 222H142L134 306H70Z', '#ffc93c') + B(54, 206, 96, 20, 8, '#ffe14d') + `<path d="M88 238v52M116 238v52" stroke="${I}" stroke-width="6" stroke-linecap="round"/>` },
  eis: { n: 'Eiswagen', m: 'Dein Eiswagen', c: '#ff9ecb', w: W2, pet: 'kuh', lamp: [536, 292], dach: [330, 166], h: 'melodie',
    body: 'M42 350V192Q42 166 70 166H400Q424 166 436 186L470 246 534 258Q556 263 556 292V350Z',
    win: [{ d: 'M88 196H306V278H88Z', a: [150, 262, .8, 'katze'] }, { d: 'M346 192H396L430 246H346Z', a: [380, 240, .74] }],
    b: P('M158 96 196 172 234 96Z', '#eab065') + `<path d="M172 100l36 50M220 100l-36 50" stroke="${I}" stroke-width="4"/>` + K(176, 82, 24, '#fff3d0') + K(216, 82, 24, '#8a5a44') + K(196, 52, 25, '#ff7fb5') + K(200, 24, 9, '#e8323f'),
    x: `<path d="M42 300H556" stroke="#fff" stroke-width="16"/>`,
    v: [0, 1, 2, 3, 4, 5].map(i => P(`M${78 + i * 40} 180h40v34a20 16 0 0 1-40 0Z`, i % 2 ? '#fff' : '#e8323f', 'stroke-width="5"')).join('') + B(76, 276, 242, 16, 6, '#fff') },
  renn: { n: 'Rennauto', m: 'Dein Rennauto', c: '#8a5cf0', w: [[140, 52], [470, 52]], pet: 'frosch', lamp: [562, 328], dach: [306, 188], h: 'hupe', offen: [308, 236],
    body: 'M42 362V322Q70 286 160 282H230Q256 262 300 262H372Q396 266 410 286L530 306Q578 316 584 346V362Z', win: [],
    b: `<path d="M66 300V236M122 296V236" stroke="${I}" stroke-width="14"/>` + B(28, 212, 124, 28, 9, '#ffc93c'),
    x: '<path d="M42 322 400 300 584 336V362H42Z" fill="#fff"/>' + K(300, 324, 27, '#ffc93c') + TX(300, 337, 36, '7', I),
    v: P('M372 266 356 226Q392 234 410 284Z', '#bdeaff') },
  traktor: { n: 'Traktor', m: 'Dein Traktor', c: '#4cae3f', w: [[172, 86], [474, 54]], rim: '#ffc93c', grob: 1, pet: 'schaf', lamp: [532, 268], dach: [262, 84], h: 'hupe', tief: 1,
    body: 'M240 346V236H510Q544 236 548 276V326Q548 346 530 346ZM74 300Q92 206 190 202H268V346H200Z',
    win: [{ d: 'M184 112H338L352 236H190Z', a: [272, 214, .95] }],
    b: LN('M440 236V150', 12, '#8a90a8') + B(152, 84, 218, 28, 12, '#ffc93c'),
    x: `<path d="M380 262h110M380 284h110M380 306h110" stroke="${I}" stroke-width="8" stroke-linecap="round" opacity=".6"/>` },
  monster: { n: 'Monstertruck', m: 'Dein Monstertruck', c: '#19b5c9', w: [[150, 82], [456, 82]], rim: '#ff6b5e', grob: 1, pet: 'hund', lamp: [538, 226], dach: [310, 112], h: 'hupe', tief: 1,
    body: 'M52 266V216Q56 190 96 186L180 180 226 124Q234 112 250 112H374Q390 112 398 124L434 182 530 192Q558 198 558 226V266Q558 278 544 278H66Q52 278 52 266Z',
    win: [{ d: 'M212 182 246 138H296V182Z' }, { d: 'M316 138H370L398 182H316Z', a: [350, 182, .7] }],
    b: LN('M150 320H456M200 270V320M410 270V320', 12, '#ffc93c'),
    x: P('M560 214Q470 196 430 220 390 200 340 222 300 206 250 230 330 236 360 252 420 240 450 256 500 238 560 244Z', '#ffc93c', 'stroke-width="4"') },
  bagger: { n: 'Bagger', m: 'Dein Bagger', c: '#ffb52e', w: W2, pet: 'schwein', lamp: [518, 300], dach: [325, 142], h: 'hupe', tief: 1, grob: 1,
    body: 'M62 346V278Q62 256 88 256H258V164Q258 142 280 142H374Q392 142 398 160L424 256H510Q534 256 534 280V346Z',
    win: [{ d: 'M284 168H368L392 252H284Z', a: [332, 240, .9] }],
    b: '', x: `<path d="M84 286h100M84 304h100" stroke="${I}" stroke-width="8" stroke-linecap="round" opacity=".6"/>`,
    v: LN('M462 262 500 120 566 196', 22, '#ffb52e') + K(500, 120, 11, '#fff') + P('M530 196H604L596 256Q560 282 526 244Z', '#8a90a8') + `<path d="M534 256l-6 18M556 266l-2 18M580 264l4 16" stroke="${I}" stroke-width="8" stroke-linecap="round"/>` },
  kipper: { n: 'Kipplaster', m: 'Dein Kipplaster', c: '#f2703a', w: W2, pet: 'kuh', lamp: [540, 298], dach: [462, 164], h: 'hupe', tief: 1,
    body: 'M28 186H388L366 318H72ZM404 350V186Q404 164 426 164H498Q520 164 528 186L558 262V350Z',
    win: [{ d: 'M428 190H496Q504 190 508 200L532 258H428Z', a: [474, 250, .74] }],
    b: P('M52 190Q100 116 180 130 270 96 364 190Z', '#e9c07a') + `<circle cx="150" cy="156" r="6" fill="#c4934c"/><circle cx="230" cy="142" r="7" fill="#c4934c"/><circle cx="290" cy="164" r="6" fill="#c4934c"/>` + B(56, 314, 500, 32, 8, '#8a90a8'),
    x: `<path d="M120 192 134 314M206 192V314M292 192 280 314" stroke="${I}" stroke-width="8" opacity=".3"/>` },
  beton: { n: 'Betonmischer', m: 'Dein Betonmischer', c: '#4c8df5', w: [[130, 46], [450, 46]], pet: 'ente', lamp: [540, 298], dach: [466, 164], h: 'hupe', tief: 1,
    body: 'M48 350V304H404V186Q404 164 426 164H498Q520 164 528 186L558 262V350Z',
    win: [{ d: 'M428 190H496Q504 190 508 200L532 258H428Z', a: [474, 250, .74] }],
    b: P('M20 190 74 170 92 206 44 250Z', '#8a90a8'),
    x: '', v: `<g transform="rotate(-7 222 218)"><clipPath id="trommel"><path d="M60 180Q120 130 230 132 350 140 384 190V252Q350 300 230 304 120 306 60 258Z"/></clipPath><g clip-path="url(#trommel)"><path d="M40 110H400V320H40Z" fill="#fff"/><path d="M70 110Q150 210 90 320H150Q210 210 130 110ZM200 110Q280 210 220 320H285Q340 210 265 110ZM330 110Q400 210 350 320H410V110Z" fill="#ff6b5e"/><path d="M40 250H400V320H40Z" fill="${I}" opacity=".14"/></g>${P('M60 180Q120 130 230 132 350 140 384 190V252Q350 300 230 304 120 306 60 258Z', 'none')}</g>` },
  abschlepp: { n: 'Abschleppwagen', m: 'Dein Abschleppwagen', c: '#ffd23f', w: W2, pet: 'pferd', lamp: [540, 296], dach: [420, 174], h: 'hupe', bl: [370, 156], blc: '#ffb52e',
    body: 'M30 350V278H326V198Q326 174 350 174H452Q470 174 478 190L504 250 542 260Q560 265 560 288V350Z',
    win: [{ d: 'M352 200H446Q454 200 458 208L476 252H352Z', a: [404, 246, .74] }],
    b: blau(370, 176, '#ffb52e') + LN('M268 280 98 142M268 280 230 180', 14, '#ff6b5e') + `<path d="M98 146V226" stroke="${I}" stroke-width="6"/><path d="M98 226q0 26-20 24t-16-24" stroke="${I}" stroke-width="11" fill="none" stroke-linecap="round"/>`,
    x: [0, 1, 2, 3, 4, 5].map(i => `<path d="M${40 + i * 48} 278h24l-20 26h-24Z" fill="${I}"/>`).join('') },
  camper: { n: 'Wohnmobil', m: 'Dein Wohnmobil', c: '#7ed6b2', w: W2, pet: 'schaf', lamp: [540, 302], dach: [170, 128], h: 'hupe', tief: 1,
    body: 'M32 350V156Q32 128 62 128H442Q472 128 480 154L502 234 546 264Q562 274 562 298V350Z',
    win: [{ d: 'M64 166H172V238H64Z', a: [118, 234, .74, 'pferd'] }, { d: 'M394 172H450L474 240H394Z', a: [430, 236, .74] }],
    b: B(280, 104, 110, 28, 9, '#fff'),
    x: `<path d="M32 272H562V300H32Z" fill="#fff"/><path d="M32 286H562" stroke="#ff6b5e" stroke-width="8"/>` + B(208, 162, 78, 182, 8, '#fff') + `<circle cx="270" cy="262" r="6" fill="${I}"/>` + herz(247, 206, .55, '#ff6b5e') + B(306, 172, 62, 56, 8, '#bdeaff'),
    v: `<path d="M68 170H98Q96 202 68 212ZM168 170H138Q140 202 168 212Z" fill="#ff9ecb"/>` },
  post: { n: 'Postauto', m: 'Dein Postauto', c: '#2fa5a0', w: W2, pet: 'ente', lamp: [536, 292], dach: [200, 162], h: 'hupe',
    body: 'M42 350V188Q42 162 70 162H372Q392 162 404 180L450 246 530 258Q556 263 556 292V350Z',
    win: [{ d: 'M326 190H366L408 246H326Z', a: [358, 242, .72] }],
    x: B(94, 200, 160, 98, 10, '#fff') + `<path d="M98 208 174 262 250 208" stroke="${I}" stroke-width="7" fill="none" stroke-linejoin="round"/>` + herz(174, 262, .5, '#ff6b5e') + `<path d="M300 180V346" stroke="${I}" stroke-width="5" opacity=".4"/>` + griff(316, 276) },
  lok: { n: 'Dampflok', m: 'Deine Dampflok', c: '#d9485f', w: [[108, 46], [232, 46], [396, 46]], rim: '#ffc93c', pet: 'pferd', lamp: [546, 262], dach: [146, 116], h: 'pfiff', tief: 1, rauch: [455, 120],
    body: 'M58 336V142H232V214H496Q548 214 548 272 548 336 496 336Z',
    win: [{ d: 'M88 168H202V252H88Z', a: [146, 244, .9] }],
    b: P('M432 220V160H416V126H494V160H478V220Z', '#4a4470') + P('M300 220Q300 178 336 178T372 220Z', '#ffc93c') + P('M506 330H556L598 392H506Z', '#ffc93c') + B(40, 116, 212, 30, 12, '#4a4470'),
    x: `<path d="M282 214V336M400 214V336" stroke="#ffc93c" stroke-width="13"/>`, v: `<path d="M108 354H396" stroke="${I}" stroke-width="17" stroke-linecap="round"/><path d="M108 354H396" stroke="#dfe5f0" stroke-width="7" stroke-linecap="round"/>`, vorn: 1 }
};
const AK = Object.keys(AUTOS);

/* ---------- Tiere ---------- */
const TIER = {
  hund: ['#e3a868', 'Der Hund'], katze: ['#f79a4b', 'Die Katze'], frosch: ['#6cc84f', 'Der Frosch'], schaf: ['#ffffff', 'Das Schaf'],
  kuh: ['#ffffff', 'Die Kuh'], schwein: ['#ffb0c4', 'Das Schwein'], ente: ['#ffd84a', 'Die Ente'], pferd: ['#b9774a', 'Das Pferd']
};
const TK = Object.keys(TIER);
function tier(k, x, y, s = 1, froh = true, helm) {
  const c = TIER[k][0], q = (d, f) => `<path d="${d}" fill="${f}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`, o = (a, b, r, r2, f) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r2}" fill="${f}" stroke="${I}" stroke-width="5"/>`;
  const hinten = {
    hund: q('M-26-26Q-54-26-46 14-30 18-24-6ZM26-26Q54-26 46 14 30 18 24-6Z', '#9c6233'),
    katze: q('M-34-8-34-46-8-30ZM34-8 34-46 8-30Z', c), frosch: o(-18, -28, 15, 15, c) + o(18, -28, 15, 15, c),
    schaf: o(-38, 2, 13, 8, '#f3cfc0') + o(38, 2, 13, 8, '#f3cfc0'), kuh: q('M-24-24Q-40-34-34-48-20-44-14-30ZM24-24Q40-34 34-48 20-44 14-30Z', '#ffe6b0') + o(-40, -8, 14, 9, '#4a4470') + o(40, -8, 14, 9, '#fff'),
    schwein: q('M-32-14-34-42-10-30ZM32-14 34-42 10-30Z', '#ff8dab'), ente: q('M-4-30Q-14-52 6-54 0-44 10-46 6-38 6-30Z', c), pferd: q('M-24-20-26-50-6-32ZM24-20 26-50 6-32Z', c)
  }[k];
  const kopf = k == 'schaf' ? `<g fill="#fff" stroke="${I}" stroke-width="5">${[-2.4, -1.9, -1.2, -.6, 0, 3.1].map(a => `<circle cx="${Math.cos(a) * 24}" cy="${Math.sin(a) * 24 - 4}" r="14"/>`).join('')}</g><circle cy="-4" r="26" fill="#fff"/><ellipse cy="6" rx="24" ry="25" fill="#f3cfc0" stroke="${I}" stroke-width="5"/>` : o(0, 0, 34, 32, c);
  const drauf = {
    hund: o(0, 13, 17, 13, '#fff') + `<ellipse cy="6" rx="7" ry="5" fill="${I}"/>`, katze: `<path d="M-6 6h12l-6 7Z" fill="${I}"/><path d="M-20 10-36 6M-20 15-35 18M20 10 36 6M20 15 35 18" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`,
    frosch: '', schaf: `<path d="M-5 10h10l-5 6Z" fill="${I}"/>`, kuh: '<path d="M10-30Q34-26 33-2 16 0 10-30Z" fill="#4a4470"/>' + o(0, 16, 22, 13, '#ffb0c4') + `<circle cx="-8" cy="15" r="3" fill="${I}"/><circle cx="8" cy="15" r="3" fill="${I}"/>`,
    schwein: o(0, 9, 14, 10, '#ff8dab') + `<circle cx="-5" cy="9" r="3" fill="${I}"/><circle cx="5" cy="9" r="3" fill="${I}"/>`, ente: q('M-20 6Q0-4 20 6 12 22 0 22T-20 6Z', '#ff9f2e'), pferd: q('M-8-34Q0-16-10-8 14-12 12-34Z', '#5b3a28') + o(0, 15, 20, 14, '#e9c4a0') + `<circle cx="-7" cy="13" r="3" fill="${I}"/><circle cx="7" cy="13" r="3" fill="${I}"/>`
  }[k];
  const ey = k == 'frosch' ? -29 : -8, ex = k == 'frosch' ? 18 : 13, my = { kuh: 32, schwein: 23, ente: 30, pferd: 32, hund: 20, frosch: 6 }[k] || 19;
  const auge = a => `<circle cx="${a}" cy="${ey}" r="6.500" fill="${I}"/><circle cx="${a + 2}" cy="${ey - 2.5}" r="2.500" fill="#fff"/>`;
  const mund = my > 28 ? '' : froh ? `<path d="M${-9} ${my}q9 9 18 0" stroke="${I}" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<path d="M-7 ${my + 5}q7-7 14 0" stroke="${I}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${q('M-30 70Q-32 28 0 26T30 70Z', '#ff6b5e')}${hinten}${kopf}${drauf}${auge(-ex)}${auge(ex)}${mund}<g fill="#ff6b5e" opacity=".35"><circle cx="-23" cy="6" r="6"/><circle cx="23" cy="6" r="6"/></g>${helm ? q('M-38-4Q-40-44 0-44T38-4Z', '#ffc93c') + '<path d="M-8-42V-6H8V-42Z" fill="#fff"/>' : ''}</g>`;
}

/* ---------- Rad, Dreck, Extras ---------- */
let nr = 0;
const rad = (r, rim = '#e9edf5', grob) => `<g transform="scale(${r / 50})">${grob ? [...Array(12)].map((_, i) => `<rect x="-7" y="-53" width="14" height="14" rx="3" fill="${I}" transform="rotate(${i * 30})"/>`).join('') : ''}<circle r="50" fill="${I}"/><circle r="41" fill="none" stroke="#4d447c" stroke-width="4"/><g class="dreh"><circle r="29" fill="${rim}"/>${[0, 72, 144, 216, 288].map(a => `<circle cy="-18" r="5.500" fill="${I}" opacity=".75" transform="rotate(${a})"/>`).join('')}<circle r="9" fill="${I}"/></g><path d="M-20-20A28 28 0 0 1 0-28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
const matsch = (r, s = 1) => { const a = i => (Math.sin(i * 12.9 + s * 7.7) * 43758.5 % 1 + 1) % 1; let t = `<circle r="${r * .8}"/>`; for (let i = 0; i < 7; i++) { const w = i * .9 + a(i), d = r * (.55 + a(i + 9) * .3); t += `<circle cx="${(Math.cos(w) * d).toFixed(1)}" cy="${(Math.sin(w) * d).toFixed(1)}" r="${(r * (.3 + a(i + 3) * .2)).toFixed(1)}"/>`; } for (let i = 0; i < 3; i++) t += `<circle cx="${(Math.cos(i * 2.3 + s) * r * 1.4).toFixed(1)}" cy="${(Math.sin(i * 2.3 + s) * r * 1.3).toFixed(1)}" r="${(r * .13).toFixed(1)}"/>`; return `<g fill="#7a4e2c">${t}</g><g fill="#9b6a40"><circle cx="${-r * .2}" cy="${-r * .25}" r="${r * .42}"/><circle cx="${r * .3}" cy="${r * .1}" r="${r * .22}"/></g>`; };
const schaum = '<g fill="#fff" stroke="#8fd3f2" stroke-width="3"><circle cx="-20" cy="6" r="20"/><circle cx="20" cy="8" r="22"/><circle cx="0" cy="-14" r="23"/></g><circle cy="6" r="17" fill="#fff"/><circle cx="-8" cy="-20" r="5" fill="#c9ecfa"/><circle cx="24" cy="2" r="5" fill="#c9ecfa"/>';
const RB = ['#ff5a5f', '#ff9f2e', '#ffe14d', '#3cc46f', '#3b8df0', '#9a5cf0'];
const stern = 'M0-15 4.500-5 15-4 7 3.500 9.500 14 0 8.500-9.500 14-7 3.500-15-4-4.500-5Z';
const HUT = {
  krone: P('M-44 0-52-48-24-24 0-60 24-24 52-48 44 0Z', '#ffc93c') + '<circle cy="-14" r="8" fill="#ff5a5f"/><circle cx="-24" cy="-12" r="6" fill="#3b8df0"/><circle cx="24" cy="-12" r="6" fill="#3cc46f"/>',
  ballons: `<path d="M0 0Q-26-30-34-52M0 0V-66M0 0Q26-30 34-52" stroke="${I}" stroke-width="4" fill="none"/>` + [[-36, -72, 0], [36, -72, 4], [0, -92, 2]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="26" fill="${RB[c]}" ${ST} /><ellipse cx="${x - 8}" cy="${y - 9}" rx="5" ry="8" fill="#fff" opacity=".7"/>`).join(''),
  propeller: P('M-36 0Q-36-36 0-36T36 0Z', '#ff5a5f') + P('M-13 0Q-13-34 0-36 13-34 13 0Z', '#ffe14d') + `<path d="M0-36V-54" stroke="${I}" stroke-width="8"/>` + P('M0-56Q-32-74-60-58-34-44 0-56 34-40 60-56 32-72 0-56Z', '#3b8df0'),
  party: P('M-32 0 0-80 32 0Z', '#9a5cf0') + '<g fill="#ffe14d"><circle cx="-10" cy="-16" r="6"/><circle cx="10" cy="-28" r="6"/><circle cx="-2" cy="-48" r="5"/></g>' + K(0, -82, 11, '#ff5a5f')
};
const MU = {
  punkte: () => { let t = ''; for (let y = 110, j = 0; y < 360; y += 34, j++)for (let x = 30 + j % 2 * 27; x < 600; x += 54)t += `<circle cx="${x}" cy="${y}" r="11"/>`; return `<g fill="#fff" opacity=".85">${t}</g>`; },
  streifen: () => `<g fill="#fff" opacity=".8">${[...Array(12)].map((_, i) => `<path d="M${i * 64 - 60} 370 ${i * 64 + 40} 90h26L${i * 64 - 34} 370Z"/>`).join('')}</g>`,
  flammen: () => '<path d="M620 250Q520 200 470 236 430 196 360 232 310 204 240 246 330 246 350 272 270 268 210 300 300 296 340 318 440 300 500 326 560 300 620 330Z" fill="#ff9f2e"/><path d="M620 268Q530 236 480 262 440 236 380 256 420 262 430 284 370 284 330 300 420 296 480 306 560 288 620 308Z" fill="#ffe14d"/>'
};
const rakete = P('M-2-15Q-20-10-24 0-20 10-2 15Z', '#4a4470') + P('M0-20H44Q66-12 74 0 66 12 44 20H0Z', '#fff') + P('M10-20 0-38H26L34-20ZM10 20 0 38H26L34 20Z', '#ff5a5f');

/* Komplettes Fahrzeug als SVG-Inhalt. o: farbe, froh, raeder[], lampe, dreck, roh (ohne Räder), kipp */
function autoArt(k, o = {}) {
  const d = AUTOS[k], id = 'a' + (nr++), f = o.farbe || d.c, fill = f == 'gold' || f == 'bunt' ? `url(#${id}f)` : f, hut = Object.keys(HUT).find(hat), mu = Object.keys(MU).find(hat), rim = hat('goldrad') ? '#ffc93c' : d.rim;
  const fenster = d.win.map((w, i) => `<clipPath id="${id}w${i}"><path d="${w.d}"/></clipPath><path d="${w.d}" fill="#bdeaff"/><g clip-path="url(#${id}w${i})">${w.a ? tier(w.a[3] || d.pet, w.a[0], w.a[1] - 18, w.a[2], o.froh) : ''}<path d="M${200 + i * 100} 80 ${90 + i * 100} 320h26L${226 + i * 100} 80Z" fill="#fff" opacity=".45"/></g>${P(w.d, 'none')}`).join('');
  const lampe = o.lampe === false ? `<circle r="17" fill="#4a4470" ${ST}/><path d="M-7-8 3-1-3 3 6 10" stroke="#fff" stroke-width="4" fill="none"/>` : `<circle r="17" fill="#fff3a6" ${ST}/><circle cx="-5" cy="-5" r="5" fill="#fff"/>`;
  const raeder = o.roh ? '' : d.w.map((w, i) => o.raeder && o.raeder[i] === null ? '' : `<g transform="translate(${w[0]} ${400 - w[1]}) ${o.raeder && o.raeder[i] || ''}">${rad(w[1], rim, d.grob)}</g>`).join('');
  return `<defs><clipPath id="${id}"><path d="${d.body}"/></clipPath>${f == 'gold' ? `<linearGradient id="${id}f" x2=".3" y2="1"><stop stop-color="#fff6c2"/><stop offset=".3" stop-color="#ffcf3a"/><stop offset=".5" stop-color="#d99a14"/><stop offset=".65" stop-color="#ffe58a"/><stop offset="1" stop-color="#d9951a"/></linearGradient>` : f == 'bunt' ? `<linearGradient id="${id}f" x2="1">${RB.map((c, i) => `<stop offset="${i / 5}" stop-color="${c}"/>`).join('')}</linearGradient>` : ''}</defs>
${o.roh ? '' : `<ellipse cx="300" cy="402" rx="290" ry="15" fill="${I}" opacity=".22"/>`}<g transform="${o.kipp || ''}">${hat('rakete') ? `<g transform="translate(${k == 'traktor' ? -10 : -22} ${k == 'monster' ? 226 : 318})">${rakete}</g>` : ''}${d.b || ''}${d.offen ? tier(d.pet, d.offen[0], d.offen[1], .95, o.froh, 1) : ''}
<path class="bd" d="${d.body}" fill="${fill}"/><g clip-path="url(#${id})">${mu ? MU[mu]() : ''}${d.x}<path d="M0 ${k == 'monster' ? 246 : 322}H620V400H0Z" fill="${I}" opacity=".17"/><path d="${d.body}" transform="translate(0 9)" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>${d.vorn ? '' : d.w.map(w => `<circle cx="${w[0]}" cy="${400 - w[1]}" r="${w[1] + 10}" fill="${I}"/>`).join('')}</g>${P(d.body, 'none')}
${fenster}${d.v && !d.vorn ? d.v.replaceAll('trommel', id + 't') : ''}<g transform="translate(${d.lamp})">${lampe}</g>${hut ? `<g transform="translate(${d.dach[0]} ${d.dach[1] + 3})">${HUT[hut]}</g>` : ''}<g class="dreck" clip-path="url(#${id})">${o.dreck || ''}</g><g class="drauf"></g></g>${raeder}${d.vorn && !o.roh ? d.v : ''}`;
}
