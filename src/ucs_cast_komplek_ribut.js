/* KOMPLEK RIBUT — Roster 10 petarung (UCS procedural cartoon, style DNA = Ujung Gang/Raka).
 * Load setelah ucs_engine.js, ucs_poses_expanded.js, ucs_register.js. Deterministik (seed dari id). */
(function (UG) {
'use strict';
const { blob, ellipsePts, paint, line, dot } = UG.draw;
const A = UG.PARTS.accessory, H = UG.PARTS.hair;
const pal = ch => ch.cfg.palette, O = ch => ch.cfg.proportions.outline;
const dims = ch => ({ rx: ch.cfg.proportions.headRx, ry: ch.cfg.proportions.headRy, T: ch.joints.T, s: ch.cfg.proportions.shoulderW, h: ch.cfg.proportions.hemW });
const shape = (ctx, ch, pts, fill, w) => paint(ctx, blob(pts, 1, ch.seed), fill, w === undefined ? O(ch) : w, pal(ch).outline);
const norm = (ch, arr) => arr.map(([x, y, t]) => [x * ch.cfg.proportions.headRx, y * ch.cfg.proportions.headRy, t]);
const hairShape = (ctx, ch, arr, fill) => shape(ctx, ch, norm(ch, arr), fill || pal(ch).hair);
const faceX = (ch, v) => (v === 'q' ? .17 : v === 'side' ? .55 : 0) * ch.cfg.proportions.headRx;

/* ───────── RAMBUT / PENUTUP KEPALA ───────── */
H.pakrt = { front(ctx, ch, v) {            // peci hitam + uban samping
  for (const s of [-1, 1]) hairShape(ctx, ch, [[s*.8,-.66],[s*1.06,-.3],[s*1.04,.12,1],[s*.86,-.2]], '#9a9a9a');
  hairShape(ctx, ch, [[-.9,-.5,1],[-.76,-1.32],[0,-1.46],[.76,-1.32],[.9,-.5,1],[0,-.7]], '#1b1918');
  shape(ctx, ch, norm(ch, [[-.9,-.62],[0,-.8],[.9,-.62],[.9,-.5],[0,-.68],[-.9,-.5]]), pal(ch).accent, 4);
} };
H.satpam = { front(ctx, ch, v) {           // topi satpam + lencana
  const C = pal(ch);
  hairShape(ctx, ch, [[-1.0,-.46,1],[-.92,-1.1],[-.3,-1.42],[.5,-1.4],[.96,-1.06],[1.02,-.46,1],[0,-.62]], C.hair);
  hairShape(ctx, ch, [[-1.16,-.46,1],[0,-.7],[1.5,-.5,1],[1.5,-.36,1],[0,-.56],[-1.16,-.34,1]], '#14213d');
  if (v !== 'back') shape(ctx, ch, ellipsePts(v === 'side' ? 40 : 0, -ch.cfg.proportions.headRy * .98, 15, 14, 8), '#f4c95d', 4);
} };
H.ipeh = {                                  // kerudung instan + jepit
  back(ctx, ch) { shape(ctx, ch, norm(ch, [[0,-1.2],[.9,-.9],[1.22,0],[1.2,.8],[1.4,1.4,1],[.4,1.3],[-.4,1.3],[-1.4,1.4,1],[-1.2,.8],[-1.22,0],[-.9,-.9]]), pal(ch).accent); },
  front(ctx, ch, v) {
    const rx = ch.cfg.proportions.headRx, ry = ch.cfg.proportions.headRy, p = new Path2D();
    p.ellipse(0, -4, rx * 1.12, ry * 1.13, 0, 0, Math.PI * 2);
    if (v !== 'back') { const q = new Path2D(); q.ellipse(v === 'q' ? 12 : v === 'side' ? 38 : 0, 13, rx * .86, ry * .86, 0, 0, Math.PI * 2); p.addPath(q); }
    ctx.fillStyle = pal(ch).accent; ctx.fill(p, 'evenodd'); ctx.lineWidth = O(ch); ctx.strokeStyle = pal(ch).outline; ctx.stroke(p);
    dot(ctx, rx * .7, -ry * .66, 13, 13, '#f4c95d'); dot(ctx, rx * .7, -ry * .66, 6, 6, pal(ch).outline);
  } };
H.bogar = { front(ctx, ch, v) {            // cepak botak, jambul tipis + bekas luka
  hairShape(ctx, ch, [[-.95,-.3,1],[-.85,-.86],[-.3,-1.08],[.4,-1.08],[.9,-.8],[.98,-.3,1],[.7,-.62],[0,-.7],[-.7,-.62]]);
  if (v !== 'back') line(ctx, [[ch.cfg.proportions.headRx*.28,-ch.cfg.proportions.headRy*.35],[ch.cfg.proportions.headRx*.5,ch.cfg.proportions.headRy*.05]], 6, pal(ch).outline);
} };
H.cukur = { front(ctx, ch, v) {             // pompadour klimis + sisir terselip
  const C = pal(ch);
  hairShape(ctx, ch, v === 'back' ? [[-1,-.2,1],[-.9,-1],[0,-1.3],[.9,-1],[1,-.2,1],[.5,.1],[-.5,.1]]
    : [[-1.05,.2,1],[-1.08,-.5],[-.8,-1.1],[-.1,-1.5],[.7,-1.62],[1.12,-1.2],[1.06,-.5],[1.02,.2,1],[.8,-.3],[.3,-.66],[-.3,-.62],[-.8,-.3]]);
  if (v !== 'back') { shape(ctx, ch, norm(ch, [[.72,-1.3],[1.02,-1.2],[1.0,-1.08],[.74,-1.14]]), C.accent, 4); }
} };
H.kos = { front(ctx, ch, v) {               // acak-acakan baru bangun
  hairShape(ctx, ch, v === 'back' ? [[-1,-.1,1],[-.8,-1],[-.2,-1.3],[.5,-1.2],[1,-.7],[1.04,-.1,1],[.4,.2],[-.4,.2]]
    : [[-1.08,.3,1],[-1.18,-.4],[-.9,-.95],[-.55,-1.28],[-.2,-1.12],[.1,-1.46],[.5,-1.18],[.9,-1.0],[1.18,-.4],[1.08,.3,1],[.9,-.3],[.5,-.52],[.2,-.7],[-.1,-.46],[-.5,-.6],[-.9,-.3]]);
} };
H.wibu = { front(ctx, ch, v) {              // spiky anime + ahoge
  const C = pal(ch);
  hairShape(ctx, ch, v === 'back' ? [[-1,-.1,1],[-.9,-1],[-.4,-1.5],[0,-1.2],[.4,-1.55],[.9,-1],[1,-.1,1],[.4,.2],[-.4,.2]]
    : [[-1.1,.25,1],[-1.28,-.5],[-.96,-.98],[-.86,-1.52],[-.4,-1.14],[-.15,-1.7],[.2,-1.2],[.58,-1.66],[.76,-1.1],[1.12,-1.32],[1.1,-.5],[1.2,.25,1],[.9,-.2],[.72,-.55],[.35,-.38],[.1,-.62],[-.2,-.4],[-.6,-.6],[-.88,-.2]]);
  if (v !== 'back') hairShape(ctx, ch, [[-.06,-1.12],[-.16,-1.7],[.08,-1.92],[.2,-1.7],[.08,-1.12]]);
} };
H.purnomo = { front(ctx, ch, v) {           // blangkon + uban
  for (const s of [-1, 1]) hairShape(ctx, ch, [[s*.86,-.5],[s*1.16,-.4,1],[s*1.04,-.2],[s*1.1,.12,1],[s*.88,-.02]], '#e8e6e3');
  hairShape(ctx, ch, [[-.96,-.5,1],[-.9,-1.08],[-.3,-1.32],[.5,-1.3],[.95,-1.06],[.96,-.5,1],[0,-.66]], '#2d2420');
  hairShape(ctx, ch, [[-.5,-1.12],[0,-1.34],[.5,-1.12],[.3,-.9],[-.3,-.9]], '#a8743a');
  if (v === 'back') hairShape(ctx, ch, [[-.6,-.4],[.6,-.4],[.5,.2],[-.5,.2]], '#2d2420');
} };
H.bengkel = { front(ctx, ch, v) {           // topi terbalik + rambut ikal belakang
  const C = pal(ch);
  hairShape(ctx, ch, [[-1.0,-.2,1],[-.92,-1.1],[-.3,-1.4],[.5,-1.38],[.96,-1.06],[1.0,-.2,1],[.6,-.62],[0,-.7],[-.6,-.62]], '#2c2c2c');
  hairShape(ctx, ch, [[-.9,-.7],[-.1,-.9],[-.12,-.7],[-.9,-.5]], '#f2a33a');
  if (v !== 'back') shape(ctx, ch, norm(ch, [[-.2,-1.3],[.5,-1.3],[.42,-1.1],[-.2,-1.1]]), '#f2a33a', 4);
} };
H.marpuah = {                               // sanggul besar + roll rambut
  back(ctx, ch) { shape(ctx, ch, ellipsePts(0, -ch.cfg.proportions.headRy * 1.42, 64, 54, 12), pal(ch).hair); dot(ctx, 0, -ch.cfg.proportions.headRy * 1.42, 22, 20, pal(ch).accent); },
  front(ctx, ch, v) {
    hairShape(ctx, ch, v === 'back' ? [[0,-1.1],[.9,-.7],[1.1,0],[.8,.65],[0,.8],[-.8,.65],[-1.1,0],[-.9,-.7]]
      : [[-1.06,.18,1],[-1.1,-.4],[-.75,-.95],[0,-1.12],[.75,-.95],[1.1,-.4],[1.06,.18,1],[.86,-.3],[.5,-.6],[0,-.66],[-.5,-.6],[-.86,-.3]]);
    if (v !== 'back') { shape(ctx, ch, ellipsePts(0, -ch.cfg.proportions.headRy * 1.42, 64, 54, 12), pal(ch).hair); dot(ctx, 0, -ch.cfg.proportions.headRy * 1.42, 22, 20, pal(ch).accent); line(ctx, [[-30,-ch.cfg.proportions.headRy*1.5],[30,-ch.cfg.proportions.headRy*1.34]], 6, pal(ch).outline); }
  } };

/* ───────── AKSESORI ───────── */
function glasses(ctx, ch, v, rd) {
  if (v === 'back') return;
  const fx = faceX(ch, v), xs = v === 'side' ? [fx] : [fx - 38, fx + 38];
  for (const x of xs) { ctx.lineWidth = 7; ctx.strokeStyle = pal(ch).outline; ctx.beginPath(); ctx.ellipse(x, 9, 31, 31, 0, 0, Math.PI * 2); ctx.stroke(); if (rd) dot(ctx, x - 10, -2, 6, 6, 'rgba(255,255,255,.7)'); }
  if (xs.length > 1) line(ctx, [[fx - 8, 6], [fx, 0], [fx + 8, 6]], 6, pal(ch).outline);
}
A.roundGlasses = { face: (c, ch, v) => glasses(c, ch, v, true) };
A.mustache = { face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v), y = .27 * ch.cfg.proportions.headRy;
  shape(ctx, ch, [[x,y-5],[x+24,y-11],[x+46,y+11,1],[x+18,y+9],[x,y+3],[x-18,y+9],[x-46,y+11,1],[x-24,y-11]], pal(ch).hair, 3); } };
A.beard = { face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v) * .6, ry = ch.cfg.proportions.headRy;
  shape(ctx, ch, [[x-92,ry*.34,1],[x-52,ry*.68],[x,ry*.74],[x+52,ry*.68],[x+92,ry*.34,1],[x+64,ry*.98],[x,ry*1.14],[x-64,ry*.98]], pal(ch).hair, 4); } };
const goat = fillFn => ({ face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v) * .6, ry = ch.cfg.proportions.headRy;
  shape(ctx, ch, [[x-30,ry*.7,1],[x+30,ry*.7,1],[x+18,ry*1.1],[x,ry*1.3],[x-18,ry*1.1]], fillFn(ch), 4); } });
A.goatee = goat(ch => pal(ch).hair); A.goateeW = goat(() => '#f2f0ee');
A.stubble = { face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v) * .6, ry = ch.cfg.proportions.headRy;
  for (let i = 0; i < 14; i++) dot(ctx, x + (i % 7 - 3) * 22, ry * (.62 + (i / 7 | 0) * .18), 3.5, 3.5, pal(ch).outline); } };
A.scar = { face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v), ry = ch.cfg.proportions.headRy; line(ctx, [[x + 30, -ry * .1], [x + 60, ry * .3]], 5, '#b8454a'); line(ctx, [[x + 36, ry * .02], [x + 52, -ry * .02]], 4, '#b8454a'); } };
A.hachimaki = { head(ctx, ch, v) { const ry = ch.cfg.proportions.headRy, rx = ch.cfg.proportions.headRx;
  shape(ctx, ch, [[-rx*1.02,-ry*.5,1],[0,-ry*.7],[rx*1.02,-ry*.5,1],[rx*1.02,-ry*.28,1],[0,-ry*.48],[-rx*1.02,-ry*.28,1]], '#f2f0ee', 5);
  dot(ctx, 0, -ry * .58, 9, 9, '#d63a3a');
  line(ctx, [[-rx, -ry*.4], [-rx*1.5 - Math.sin(ch.time * 6) * 6, -ry*.1]], 7, '#f2f0ee'); } };
A.headphones = { body(ctx, ch) { const { T } = dims(ch), C = pal(ch);
  line(ctx, [[-42,-T+2],[0,-T+44],[42,-T+2]], 13, C.outline); for (const s of [-1, 1]) shape(ctx, ch, ellipsePts(s * 48, -T + 8, 20, 27, 8), C.accent, 6); } };
A.nametag = { body(ctx, ch, v) { if (v !== 'back') shape(ctx, ch, [[18,-126,1],[56,-126,1],[56,-106,1],[18,-106,1]], '#fcf7f2', 5); } };
A.sash = { body(ctx, ch, v) { if (v === 'back') return; const { T, s, h } = dims(ch);   // selempang RT
  shape(ctx, ch, [[-s+6,-T+4,1],[-s+34,-T-4,1],[h-6,-22,1],[h-34,-8,1]], '#c9302c', 5); dot(ctx, 4, -T*.45, 9, 9, '#f4c95d'); } };
A.whistle = { body(ctx, ch, v) { if (v === 'back') return; const { T } = dims(ch);
  line(ctx, [[-20,-T+10],[8,-T*.6],[30,-T+10]], 4, '#222'); shape(ctx, ch, ellipsePts(8, -T*.55, 13, 11, 8), '#c0c0c8', 4); } };
A.beltBaton = { body(ctx, ch, v) { const { h } = dims(ch);
  line(ctx, [[-h, -12], [h, -12]], 14, '#14213d'); dot(ctx, 0, -12, 13, 11, '#f4c95d'); if (v !== 'back') shape(ctx, ch, [[h-8,-8,1],[h+16,-6,1],[h+26,70],[h+4,72]], '#222', 5); } };
A.apron = { body(ctx, ch, v) { if (v === 'back') return; const { T, h } = dims(ch), C = pal(ch);
  shape(ctx, ch, [[-38,-T*.66,1],[38,-T*.66,1],[h*.8,34,1],[0,42],[-h*.8,34,1]], C.accent);
  line(ctx, [[-38,-T*.66],[-24,-T+6]], 8, C.outline); line(ctx, [[38,-T*.66],[24,-T+6]], 8, C.outline); } };
A.pouch = { body(ctx, ch) { shape(ctx, ch, [[8,-36,1],[58,-36,1],[54,6],[12,6]], '#8a5a3b', 6); line(ctx, [[-60,-48],[10,-34]], 7, pal(ch).outline); } };
A.sachets = { body(ctx, ch, v) { if (v === 'back') return; const { T } = dims(ch);
  [['#e63946',-40],['#f4c95d',-12],['#2a9d8f',16]].forEach(([c, x]) => shape(ctx, ch, [[x,-T*.5,1],[x+24,-T*.5,1],[x+24,-T*.5+34,1],[x,-T*.5+34,1]], c, 4)); } };
A.chain = { body(ctx, ch, v) { if (v === 'back') return; const { T } = dims(ch);
  line(ctx, [[-34,-T+8],[0,-T*.62],[34,-T+8]], 7, '#f4c95d'); dot(ctx, 0, -T*.56, 12, 13, '#f4c95d'); dot(ctx, 0, -T*.56, 5, 5, pal(ch).outline); } };
A.tattoo = { body(ctx, ch, v) { if (v === 'back') return; const { T, s } = dims(ch); line(ctx, [[-s+6,-T*.4],[-s+22,-T*.3],[-s+10,-T*.2]], 5, '#2c5d7a'); line(ctx, [[s-6,-T*.4],[s-20,-T*.28]], 5, '#2c5d7a'); } };
A.barberCape = { behind(ctx, ch) { const { T, s } = dims(ch); shape(ctx, ch, [[-s-14,-T+30],[s+14,-T+30],[s+40,-10],[-s-40,-10]], '#e8e6e3'); } };
A.scissorsBelt = { body(ctx, ch, v) { const { h } = dims(ch); line(ctx, [[-h, -12], [h, -12]], 10, '#5b3a29');
  if (v !== 'back') { line(ctx, [[h-26,-12],[h-20,40]], 6, '#c0c0c8'); line(ctx, [[h-14,-12],[h-26,40]], 6, '#c0c0c8'); } } };
A.sandalHold = { body(ctx, ch, v) { if (v === 'back') return; const { h } = dims(ch); shape(ctx, ch, [[h-14,-4,1],[h+30,-8,1],[h+34,32],[h-6,36]], '#2a9d8f', 5); line(ctx, [[h+2,-4],[h+14,22]], 5, '#fcf7f2'); } };
A.wajan = { behind(ctx, ch) { const { T, s } = dims(ch); shape(ctx, ch, ellipsePts(s + 26, -T * .5, 66, 66, 14), '#3a3a40', 8); line(ctx, [[s - 30, -T * .35], [s - 74, -T * .06]], 14, '#6b3f26'); dot(ctx, s + 26, -T * .5, 34, 34, '#4b4b54'); } };
A.kadal = { body(ctx, ch, v) { const { T, s } = dims(ch); if (v === 'back') return;
  shape(ctx, ch, [[s-34,-T-8,1],[s+30,-T-18,1],[s+52,-T+2],[s+20,-T+16],[s-30,-T+8]], '#6aa84f', 4);
  line(ctx, [[s+48,-T+6],[s+78,-T+22],[s+84,-T+48]], 6, '#6aa84f'); dot(ctx, s-20, -T-6, 5, 5, pal(ch).outline); } };
A.sarungBelt = { body(ctx, ch, v) { const { T, s, h } = dims(ch); shape(ctx, ch, [[-h-4,-T*.12,1],[h+4,-T*.12,1],[h+6,14,1],[-h-6,14,1]], '#6b3f26', 5); } };
A.oilStain = { body(ctx, ch, v) { if (v === 'back') return; const { T } = dims(ch); dot(ctx, -24, -T*.4, 16, 10, 'rgba(20,20,20,.55)'); dot(ctx, 22, -T*.2, 10, 7, 'rgba(20,20,20,.55)'); dot(ctx, 0, -T*.62, 7, 5, 'rgba(20,20,20,.55)'); } };
A.towel = { body(ctx, ch, v) { const { T, s } = dims(ch); shape(ctx, ch, [[-s+4,-T+6,1],[-s+30,-T-4,1],[-s+34,-T*.4],[-s+10,-T*.38]], '#d9d6cf', 5); } };
A.wrenchBelt = { body(ctx, ch, v) { if (v === 'back') return; const { h } = dims(ch); line(ctx, [[-h, -12], [h, -12]], 10, '#3a3a3a'); line(ctx, [[-h+14,-12],[-h+8,50]], 9, '#9aa0a6'); dot(ctx, -h+7, 56, 11, 11, '#9aa0a6'); } };
A.galon = { behind(ctx, ch) { const { T, s } = dims(ch); shape(ctx, ch, [[-s-52,-T+40,1],[-s-8,-T+40,1],[-s-4,-T*.35],[-s-56,-T*.35]], 'rgba(122,196,240,.9)', 6); } };
A.katana = { behind(ctx, ch) { const { T, s } = dims(ch); line(ctx, [[-s-6,-T*.1],[s+30,-T-60]], 10, '#8c8c96'); line(ctx, [[-s-6,-T*.1],[-s-24,10]], 12, '#2b2b33'); } };
A.eyeBags = { face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v); for (const s of [-1, 1]) line(ctx, [[x + s*34 - 16, 52], [x + s*34 + 16, 52]], 4, '#9b7aa0'); } };
A.cheekBlush = { face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v); for (const s of [-1, 1]) dot(ctx, x + s*56, 52, 18, 10, 'rgba(224,87,89,.4)'); } };

/* ───────── CONFIG ───────── */
const B = UG.RAKA_CONFIG;
function define(id, name, role, o) {
  const cfg = { id, name, role, game: 'KOMPLEK RIBUT', status: 'DESAIN v01 — menunggu Design Approval', size: o.size || 1,
    archetype: o.archetype, tagline: o.tagline,
    palette: Object.assign({}, B.palette, o.palette), proportions: Object.assign({}, B.proportions, o.proportions),
    bones: Object.assign({}, B.bones, o.bones), pivots: B.pivots, limits: B.limits,
    style: Object.assign({}, B.style, o.style), rest: o.rest || {}, holding: o.holding || {}, voice: o.voice || '' };
  UG.CAST[id] = cfg; return cfg;
}
UG.CAST = UG.CAST || { raka: UG.RAKA_CONFIG };
Object.keys(UG.CAST).forEach(k => { if (k !== 'raka') delete UG.CAST[k]; });
const skin = (s, sh) => ({ skin: s, skinShade: sh });
const col = (shirt, shade, pants, hair, accent, shoe, sk) => Object.assign({ shirt, shirtShade: shade, pants, hair, accent, shoeRed: shoe || '#e05759' }, sk || {});
const fighter = { legL: { x: -62 }, legR: { x: 62 } };

define('pak_rt', 'Pak RT', 'The Authority — Control / Zoner', { size: 1.02, archetype: 'Control / Zoner', tagline: 'Rapat dimulai. Anda terlambat.',
  palette: col('#8b4a2f', '#733a22', '#2b2b2b', '#151312', '#e8b765', '#2b2b2b', skin('#fbe3cd', '#e6c3a3')),
  proportions: { shoulderW: 64, hemW: 82, belly: 20, waistW: 74, armOut: 12, pantW: 58 },
  style: { hair: 'pakrt', top: 'batik', bottom: 'trousers', shoes: 'sneaker', accessories: ['mustache', 'sash', 'nametag'] },
  rest: { face: { lidL: .25, lidR: .25, smile: .2, skew: 0, browAng: 8 }, torso: { lean: -2 }, legL: { x: -54 }, legR: { x: 54 } }, holding: { right: 'buku' }, voice: 'tegas, formal, berwibawa' });
define('satpam', 'Satpam', 'The Gatekeeper — Defender / Counter', { size: 1.1, archetype: 'Defender / Counter', tagline: 'Maaf, identitasnya?',
  palette: col('#2f4a7a', '#233a62', '#1b2a45', '#1b2a45', '#f4c95d', '#1a1a1a', skin('#f6d9be', '#dcb893')),
  proportions: { shoulderW: 74, hemW: 78, waistW: 72, torso: 200, neck: 120, hipW: 38, limbW: 19, armW: 30, sleeveW: 48, armOut: 20, pantW: 60, footLen: 1.1 }, bones: { thigh: 138, shin: 138 },
  style: { hair: 'satpam', top: 'shirt', bottom: 'trousers', shoes: 'sneaker', accessories: ['stubble', 'beltBaton', 'whistle', 'nametag'] },
  rest: Object.assign({ face: { lidL: .15, lidR: .15, smile: -.1, skew: 0, browAng: 10, mouthW: .8 } }, fighter), voice: 'serius dan lantang' });
define('mak_ipeh', 'Mak Ipeh', 'The Resource Dealer — Trapper / Setup', { size: .88, archetype: 'Trapper / Setup', tagline: 'Utang dulu, bayarnya nanti!',
  palette: col('#e0a03a', '#c4872a', '#8a3b3b', '#2b1d18', '#d9425c', '#3f9c8c', skin('#f7dcc3', '#deb99a')),
  proportions: { headRx: 118, headRy: 108, shoulderW: 56, hemW: 76, belly: 14, waistW: 70 }, bones: { thigh: 116, shin: 116 },
  style: { hair: 'ipeh', top: 'plain', bottom: 'daster', shoes: 'sandal', accessories: ['apron', 'pouch', 'sachets'] },
  rest: { head: { rot: 6 }, legL: { x: -46 }, legR: { x: 46 }, face: { lidL: .1, lidR: .1, browAsym: .06, smile: .8, skew: .3, mouthW: 1.1 } }, voice: 'cerewet dan cepat' });
define('bang_bogar', 'Bang Bogar', 'The Intimidator — Heavy / Grappler', { size: 1.16, archetype: 'Heavy / Grappler', tagline: 'Maju sini kalau berani!',
  palette: col('#2b2b2f', '#1d1d21', '#4a5568', '#141211', '#f4c95d', '#c0392b', skin('#f1cba8', '#d6a981')),
  proportions: { headRx: 104, headRy: 106, shoulderW: 112, hemW: 86, waistW: 86, torso: 210, neck: 104, hipW: 46, limbW: 26, armW: 44, sleeveW: 60, armOut: 40, pantW: 70, footLen: 1.2, outline: 8.5 }, bones: { upperArm: 96, foreArm: 96 },
  style: { hair: 'bogar', top: 'tank', bottom: 'trousers', shoes: 'sneaker', accessories: ['scar', 'chain', 'tattoo'] },
  rest: { face: { lidL: .3, lidR: .3, smile: -.25, skew: 0, browAng: 18, mouthW: .8 }, legL: { x: -84 }, legR: { x: 84 }, torso: { lean: -4 } }, voice: 'berat, sok garang' });
define('kang_cukur', 'Kang Cukur', 'The Precision Fighter — Technical / Rushdown', { size: .98, archetype: 'Technical / Rushdown', tagline: 'Tenang, Bang. Cuma dirapihin sedikit.',
  palette: col('#e8e6e3', '#c9c6c2', '#2b2f3a', '#1d1411', '#c9302c', '#222', skin('#f9e0c9', '#e0bd9d')),
  proportions: { shoulderW: 44, hemW: 56, waistW: 52, hipW: 28, limbW: 14, headRy: 108, neck: 128, torso: 188, pantW: 46, hipHeight: 304 }, bones: { thigh: 142, shin: 142 },
  style: { hair: 'cukur', top: 'stripes', bottom: 'trousers', shoes: 'sneaker', accessories: ['scissorsBelt', 'goatee'] },
  rest: { face: { lidL: .35, lidR: .35, smile: .9, skew: .5, browAng: -4 }, torso: { lean: 5 }, legL: { x: -52 }, legR: { x: 58 } }, holding: { right: 'gunting' }, voice: 'santai dan percaya diri' });
define('anak_kos', 'Anak Kos', 'The Improviser — Adaptive / Combo', { size: .96, archetype: 'Adaptive / Combo', tagline: 'Tanggal tua, Bang. Nggak ada tenaga.',
  palette: col('#6c7a89', '#566371', '#3d4a5c', '#201814', '#f2a33a', '#fcf7f2', skin('#f8dcc4', '#dfbb9b')),
  proportions: { shoulderW: 46, hemW: 62, waistW: 56, headRx: 112, headRy: 106, limbW: 15, sleeve: 150, pantW: 46 }, bones: { thigh: 128, shin: 128 },
  style: { hair: 'kos', top: 'hoodie', bottom: 'shorts', shoes: 'sandal', longSleeve: true, accessories: ['eyeBags', 'headphones', 'galon'] },
  rest: { torso: { lean: 8 }, head: { rot: -7, y: 5 }, face: { lidL: .55, lidR: .55, smile: .1, skew: .3, mouthW: .7 }, legL: { x: -50 }, legR: { x: 50 } }, voice: 'lemas dan banyak alasan' });
define('wibu_akut', 'Wibu Akut', 'The Reality Bender — Trickster / Mix-up', { size: .98, archetype: 'Trickster / Mix-up', tagline: 'Nani?! Ini plot twist!',
  palette: col('#d63a8c', '#b02a72', '#2a2f4a', '#6a4cc4', '#f2f0ee', '#f2f0ee', skin('#fdeee0', '#ecd0b8')),
  proportions: { shoulderW: 44, hemW: 58, waistW: 52, hipW: 28, headRx: 114, headRy: 110, limbW: 14, sleeve: 150, pantW: 46 }, bones: { thigh: 132, shin: 132 },
  style: { hair: 'wibu', top: 'hoodie', bottom: 'trousers', shoes: 'sneaker', longSleeve: true, accessories: ['roundGlasses', 'hachimaki', 'katana', 'cheekBlush'] },
  rest: { torso: { lean: -3 }, head: { rot: 5 }, face: { lidL: 0, lidR: 0, smile: 1, skew: 0, browAng: -8, eyeSize: 1.1 }, legL: { x: -56 }, legR: { x: 56 } }, voice: 'dramatis ala anime' });
define('purnomo', 'Purnomo', 'The Lizard Master — Stance / Counter', { size: .86, archetype: 'Stance / Counter', tagline: 'Pelan-pelan... kadal juga sampai.',
  palette: col('#1f1f24', '#141417', '#2a2a30', '#e8e6e3', '#6aa84f', '#6b3f26', skin('#efc9a3', '#d4a67e')),
  proportions: { headRx: 108, headRy: 108, shoulderW: 46, hemW: 62, waistW: 60, torso: 168, neck: 112, limbW: 13, belly: 6, pantW: 50, hipHeight: 268 }, bones: { thigh: 120, shin: 120 },
  style: { hair: 'purnomo', top: 'shirt', bottom: 'trousers', shoes: 'sandal', accessories: ['goateeW', 'sarungBelt', 'kadal'] },
  rest: { torso: { lean: 12 }, head: { rot: -4, y: 8 }, face: { lidL: .6, lidR: .6, smile: .2, skew: .1, mouthW: .7 }, legL: { x: -66 }, legR: { x: 66 } }, voice: 'tenang dan misterius' });
define('kang_bengkel', 'Kang Bengkel', 'The Engineer — Gadget / Setup', { size: 1.04, archetype: 'Gadget / Setup', tagline: 'Brebet dikit, Bang. Tinggal diservis.',
  palette: col('#2e6fb0', '#235a92', '#38404d', '#2c2c2c', '#f2a33a', '#3a3a3a', skin('#f0c8a2', '#d5a67c')),
  proportions: { shoulderW: 58, hemW: 70, waistW: 66, torso: 188, limbW: 18, armW: 24, sleeveW: 44, pantW: 54, footLen: 1.1 },
  style: { hair: 'bengkel', top: 'tee', bottom: 'trousers', shoes: 'sneaker', accessories: ['stubble', 'oilStain', 'wrenchBelt', 'towel'] },
  rest: { face: { lidL: .3, lidR: .3, smile: .5, skew: .4 }, torso: { lean: 3 }, legL: { x: -58 }, legR: { x: 58 } }, voice: 'santai dan teknis' });
define('emak_marpuah', 'Emak Marpuah', 'The Final Authority — All-Rounder / Pressure', { size: 1.0, archetype: 'All-Rounder / Pressure', tagline: 'Siapa yang berani lawan emak?!',
  palette: col('#2aa198', '#1f8279', '#6d4150', '#2b1d18', '#f08bb4', '#2a9d8f', skin('#f8dcc4', '#dfb99a')),
  proportions: { headRx: 116, headRy: 108, shoulderW: 66, hemW: 84, belly: 22, waistW: 80, armOut: 16 }, bones: { thigh: 118, shin: 118 },
  style: { hair: 'marpuah', top: 'plain', bottom: 'daster', shoes: 'sandal', accessories: ['sandalHold', 'wajan'] },
  rest: { head: { rot: 4 }, torso: { lean: -3 }, face: { lidL: .05, lidR: .05, smile: -.4, skew: 0, browAng: 20, mouthW: 1 }, legL: { x: -60 }, legR: { x: 60 } }, voice: 'lantang dan penuh emosi' });


/* ───────── TAMBAHAN: KELUARGA KOMPLEK (Bocil, Emak, Bapak) ───────── */
H.bocil = { front(ctx, ch, v) {
  hairShape(ctx, ch, v === 'back' ? [[-1,-.1,1],[-.9,-1],[-.2,-1.25],[.6,-1.1],[1,-.5],[1.04,-.1,1],[.4,.2],[-.4,.2]]
    : [[-1.06,.2,1],[-1.12,-.5],[-.8,-1.0],[-.3,-1.2],[0,-1.34],[.4,-1.14],[.9,-.95],[1.14,-.4],[1.06,.2,1],[.86,-.34],[.4,-.6],[0,-.5],[-.4,-.62],[-.86,-.3]]);
} };
H.emakbun = {
  back(ctx, ch) { shape(ctx, ch, ellipsePts(0, -ch.cfg.proportions.headRy * 1.38, 56, 48, 12), pal(ch).hair); },
  front(ctx, ch, v) {
    hairShape(ctx, ch, v === 'back' ? [[0,-1.1],[.9,-.7],[1.1,0],[.8,.65],[0,.8],[-.8,.65],[-1.1,0],[-.9,-.7]]
      : [[-1.04,.2,1],[-1.08,-.4],[-.75,-.95],[0,-1.1],[.75,-.95],[1.08,-.4],[1.04,.2,1],[.84,-.3],[.4,-.62],[0,-.7],[-.4,-.62],[-.84,-.3]]);
    shape(ctx, ch, ellipsePts(0, -ch.cfg.proportions.headRy * 1.38, 56, 48, 12), pal(ch).hair);
    if (v !== 'back') { line(ctx, [[-34, -ch.cfg.proportions.headRy*1.55], [34, -ch.cfg.proportions.headRy*1.2]], 6, '#f4c95d'); dot(ctx, 34, -ch.cfg.proportions.headRy*1.2, 7, 7, '#e05759'); }
  } };
H.bapak = { front(ctx, ch, v) {
  hairShape(ctx, ch, v === 'back' ? [[-1,-.1,1],[-.9,-1],[0,-1.2],[.9,-1],[1,-.1,1],[.4,.2],[-.4,.2]]
    : [[-1.04,.15,1],[-1.08,-.5],[-.75,-1.0],[0,-1.2],[.75,-1.0],[1.08,-.5],[1.04,.15,1],[.82,-.4],[0,-.72],[-.82,-.4]]);
} };
A.tongue = { face(ctx, ch, v) { if (v === 'back') return; const x = faceX(ch, v), ry = ch.cfg.proportions.headRy;
  shape(ctx, ch, [[x-6,.42*ry,1],[x+26,.42*ry,1],[x+26,.66*ry],[x+10,.76*ry],[x-6,.66*ry]], '#ee7f93', 4); } };
A.starTee = { body(ctx, ch, v) { if (v === 'back') return; const { T } = dims(ch), c = [0, -T * .5], pts = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 11 : 26; pts.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, 1]); }
  shape(ctx, ch, pts, '#f4c95d', 4); } };
A.ketapel = { body(ctx, ch, v) { if (v === 'back') return; const { h } = dims(ch);
  line(ctx, [[h-26,-8],[h-16,34]], 8, '#6b3f26'); line(ctx, [[h-16,34],[h-34,54]], 7, '#6b3f26'); line(ctx, [[h-16,34],[h+4,54]], 7, '#6b3f26'); line(ctx, [[h-34,54],[h+4,54]], 4, '#e05759'); } };
A.snackBag = { body(ctx, ch, v) { const { T } = dims(ch); line(ctx, [[-30,-T+4],[24,-T*.3]], 7, pal(ch).outline);
  shape(ctx, ch, [[8,-T*.34,1],[46,-T*.34,1],[44,-T*.34+34],[10,-T*.34+34]], '#e05759', 5); dot(ctx, 27, -T*.34+16, 7, 7, '#f4c95d'); } };
A.florals = { body(ctx, ch, v) { if (v === 'back') return; const { T } = dims(ch);
  [[-30,-T*.5,'#f4c95d'],[24,-T*.34,'#fdfaf9'],[-6,-T*.16,'#f4c95d'],[34,-T*.7,'#f4c95d'],[-36,-T*.2,'#fdfaf9'],[10,-T*.62,'#fdfaf9']].forEach(([x,y,c]) => { dot(ctx, x, y, 9, 9, c); dot(ctx, x, y, 3.5, 3.5, '#d9425c'); }); } };
A.sapu = { behind(ctx, ch) { const { T, s } = dims(ch);
  line(ctx, [[s+22,-T*.1],[s+74,-T-70]], 9, '#8a5a3b'); shape(ctx, ch, [[s+6,-T*.1-6,1],[s+44,-T*.1-14,1],[s+52,40],[s-4,40]], '#d9b36a', 5); } };
A.shades = { face(ctx, ch, v) { if (v === 'back') return; const fx = faceX(ch, v), xs = v === 'side' ? [fx] : [fx - 38, fx + 38];
  for (const x of xs) shape(ctx, ch, ellipsePts(x, 6, 36, 24, 10), '#161616', 5);
  if (xs.length > 1) line(ctx, [[fx - 8, 2], [fx + 8, 2]], 6, pal(ch).outline); } };
A.sarungPlaid = { body(ctx, ch, v) { const { h } = dims(ch);
  shape(ctx, ch, [[-h-2,-16,1],[h+2,-16,1],[h+12,128],[-h-12,128]], '#3d5a80', 6);
  if (v === 'back') return;
  for (let i = -3; i <= 3; i++) line(ctx, [[i * h * .28, -10], [i * h * .34, 122]], 4, 'rgba(255,255,255,.5)');
  for (const y of [28, 76]) line(ctx, [[-h, y], [h, y]], 4, 'rgba(255,255,255,.5)'); } };
A.feedPouch = { body(ctx, ch, v) { const { h } = dims(ch); if (v === 'back') return;
  shape(ctx, ch, [[-h-30,-8,1],[-h+14,-8,1],[-h+16,36],[-h-30,38]], '#c9a05a', 5); dot(ctx, -h-8, 12, 6, 5, '#f4c95d'); dot(ctx, -h-16, 22, 4, 4, '#f4c95d'); } };

define('bocil', 'Bocil Komplek', 'The Little Menace — Rushdown / Trapper', { size: .68, archetype: 'Rushdown / Trapper', tagline: 'Aku panggil Emak nanti!',
  palette: col('#4a90d9', '#3a74b0', '#d9a43a', '#2a1d18', '#e05759', '#e05759', skin('#fbe0c8', '#e5bd9b')),
  proportions: { headRx: 124, headRy: 114, shoulderW: 36, hemW: 46, waistW: 42, torso: 120, neck: 92, hipW: 24, limbW: 12, armW: 16, sleeveW: 28, pantW: 34, footLen: .85, outline: 7 }, bones: { thigh: 86, shin: 86, upperArm: 72, foreArm: 72 },
  style: { hair: 'bocil', top: 'tee', bottom: 'shorts', shoes: 'sandal', accessories: ['cheekBlush', 'tongue', 'starTee', 'snackBag', 'ketapel'] },
  rest: { head: { rot: -6 }, torso: { lean: 4 }, face: { lidL: 0, lidR: 0, smile: 1, skew: .3, browAng: -6, mouthW: 1 }, legL: { x: -34 }, legR: { x: 34 } }, voice: 'cempreng, sombong, mudah panik' });
define('emak', 'Emak', 'The Neighborhood Commander — Zoner / Controller', { size: 1.0, archetype: 'Zoner / Controller', tagline: 'EH, KAMU TAHU GAK?!',
  palette: col('#d9578a', '#b8426f', '#7a3b52', '#1f1612', '#f4c95d', '#7aa6d9', skin('#f8dcc4', '#dfb99a')),
  proportions: { headRx: 116, headRy: 108, shoulderW: 62, hemW: 86, belly: 18, waistW: 76, armOut: 14 }, bones: { thigh: 118, shin: 118 },
  style: { hair: 'emakbun', top: 'plain', bottom: 'daster', shoes: 'sandal', accessories: ['florals', 'pouch', 'sapu'] },
  rest: { head: { rot: 3 }, torso: { lean: -2 }, face: { lidL: .1, lidR: .1, smile: -.6, skew: 0, browAng: 26, mouthW: 1.1 }, legL: { x: -54 }, legR: { x: 54 } }, voice: 'cerewet, galak, suka gibah' });
define('bapak', 'Bapak', 'The Relaxed Heavyweight — Heavy / Summoner', { size: 1.1, archetype: 'Heavy / Summoner', tagline: 'Lha, terus sekarang disuruh berantem?',
  palette: col('#f2f0ee', '#d4d0cb', '#3d5a80', '#1a1512', '#c9a05a', '#7a5a3b', skin('#f1cba8', '#d6a981')),
  proportions: { headRx: 110, headRy: 104, shoulderW: 76, hemW: 94, belly: 40, waistW: 92, torso: 196, neck: 100, limbW: 20, armW: 30, sleeveW: 46, armOut: 24, pantW: 64, footLen: 1.15, outline: 8 }, bones: { thigh: 112, shin: 112 },
  style: { hair: 'bapak', top: 'tee', bottom: 'shorts', shoes: 'sandal', accessories: ['shades', 'sarungPlaid', 'feedPouch', 'stubble'] },
  rest: { torso: { lean: -5 }, head: { rot: -3 }, face: { lidL: .8, lidR: .8, smile: .3, skew: .1, mouthW: .8 }, legL: { x: -62 }, legR: { x: 62 } }, voice: 'berat, tenang, singkat' });

UG.KOMPLEK_ROSTER = ['pak_rt','satpam','mak_ipeh','bang_bogar','kang_cukur','anak_kos','wibu_akut','purnomo','kang_bengkel','emak_marpuah','bocil','emak','bapak'];
console.info('[KOMPLEK RIBUT] cast', UG.KOMPLEK_ROSTER.length);
})(window.UG);
