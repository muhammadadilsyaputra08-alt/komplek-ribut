/* UJUNG GANG — Procedural Character Engine v1.0 (vanilla JS, tanpa library)
 * Modul: CONFIG · MATH/IK · TERRAIN · FACE · POSE · CLIPS · CHARACTER (solver) · RENDER
 * Ruang lokal: origin = tanah di bawah karakter, +x = depan, -y = atas (unit referensi, tinggi Raka ±780). */
(function (root) {
'use strict';
const UG = {};

/* ───────────── CONFIG ───────────── */
const PALETTE = {
  outline: '#0d0b0b', hair: '#2f211c', skin: '#fdfaf9', skinShade: '#e9e2df',
  shirt: '#1d9b7d', shirtShade: '#17806a', pants: '#313131', pantsShade: '#262626',
  shoeRed: '#e05759', shoeWhite: '#fcf7f2', limb: '#0d0b0b', mouth: '#8e2a2c', tongue: '#e86a6c',
  tear: '#9fd4f2', blush: 'rgba(224,87,89,.35)', shadow: 'rgba(20,16,24,.28)'
};
const RAKA_CONFIG = {
  id: 'raka', name: 'Raka', status: 'LOCKED — sesuai character sheet', palette: PALETTE,
  proportions: { headRx: 116, headRy: 112, neck: 125, torso: 185, shoulderW: 52, hipW: 33, waistW: 62, hemW: 66,
                 limbW: 17, outline: 7.5, hipHeight: 298, ankleH: 34, stanceW: 70, sleeve: 64, sleeveW: 38, pantLen: 0.68, pantW: 56, footLen: 1 },
  bones: { upperArm: 92, foreArm: 90, thigh: 136, shin: 136 },
  pivots: { pelvis: 'root+hipHeight', neck: 'torsoTop', shoulder: 'torso 0.84 ±shoulderW', hip: 'pelvis ±hipW', head: 'neck+neck' },
  limits: { /* derajat */ shoulder: [-75, 200], elbow: [0, 155], hip: [-110, 125], knee: [0, 158],
            wrist: [-80, 80], ankle: [-45, 45], torso: [-60, 100], neck: [-35, 35], head: [-45, 45] },
  style: { hair: 'raka', top: 'tee', bottom: 'shorts', shoes: 'sandal', accessories: [] }
};

/* ───────────── MATH & IK ───────────── */
const RAD = Math.PI / 180;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const V = (x, y) => ({ x, y });
const add = (a, b) => V(a.x + b.x, a.y + b.y);
const sub = (a, b) => V(a.x - b.x, a.y - b.y);
const mul = (a, s) => V(a.x * s, a.y * s);
const len = a => Math.hypot(a.x, a.y);
const rot = (p, deg) => { const c = Math.cos(deg * RAD), s = Math.sin(deg * RAD); return V(p.x * c - p.y * s, p.x * s + p.y * c); };
const noise = (i, seed) => { const s = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
const EASE = {
  linear: t => t,
  inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  overshoot: t => { const c = 1.9, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; },
  elastic: t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI / 3)) + 1
};

/** Two-bone IK. side=+1 → siku/lutut menekuk ke +x saat anggota badan menggantung. */
function solveIK(a, target, l1, l2, side, maxFlex, stretch) {
  let d = sub(target, a), dist = len(d) || 0.001;
  const reach = l1 + l2, s = clamp(dist / reach, 1, stretch || 1);   // stretch kartun
  l1 *= s; l2 *= s;
  const minD = Math.sqrt(Math.max(1, l1 * l1 + l2 * l2 + 2 * l1 * l2 * Math.cos((maxFlex || 155) * RAD)));
  const cd = clamp(dist, minD, l1 + l2 - 0.01);
  const base = Math.atan2(d.y, d.x);
  const A = Math.acos(clamp((l1 * l1 + cd * cd - l2 * l2) / (2 * l1 * cd), -1, 1));
  const j = V(a.x + Math.cos(base - side * A) * l1, a.y + Math.sin(base - side * A) * l1);
  const end = V(a.x + Math.cos(base) * cd, a.y + Math.sin(base) * cd);
  return { root: a, joint: j, end };
}
/** FABRIK untuk rantai >2 tulang (ekor, rambut panjang, dll). */
function fabrik(points, target, iter) {
  const p = points.map(q => V(q.x, q.y)), L = [], base = p[0];
  for (let i = 1; i < p.length; i++) L.push(len(sub(p[i], p[i - 1])));
  const pull = (from, to, l) => { const d = sub(to, from), n = len(d) || 1; return add(from, mul(d, l / n)); };
  for (let k = 0; k < (iter || 8); k++) {
    p[p.length - 1] = V(target.x, target.y);
    for (let i = p.length - 2; i >= 0; i--) p[i] = pull(p[i + 1], p[i], L[i]);
    p[0] = V(base.x, base.y);
    for (let i = 1; i < p.length; i++) p[i] = pull(p[i - 1], p[i], L[i - 1]);
  }
  return p;
}
function spring(s, tx, ty, dt, k, c) {          // secondary motion / overshoot
  if (s.x === undefined) { s.x = tx; s.y = ty; s.vx = 0; s.vy = 0; }
  const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
  for (let i = 0; i < n; i++) {
    s.vx += ((tx - s.x) * k - s.vx * c) * h; s.vy += ((ty - s.y) * k - s.vy * c) * h;
    s.x += s.vx * h; s.y += s.vy * h;
  }
  return s;
}

/* ───────────── TERRAIN (heightmap; negatif = lebih tinggi) ───────────── */
const TERRAIN = {
  flat:   () => 0,
  stairs: x => -Math.max(0, Math.min(6, Math.floor((x - 360) / 150) + 1)) * 34,
  slope:  x => -clamp((x - 250) * 0.22, 0, 210),
  wavy:   x => Math.sin(x / 95) * 22 + Math.sin(x / 41) * 6
};

/* ───────────── FACE ───────────── */
const FACE0 = { eye: 'dot', lidL: .38, lidR: .38, eyeSize: 1, lookX: 0, lookY: 0,
  browAng: 0, browY: 0, browAsym: 0, mouthOpen: 0, mouthW: 1, smile: .6, skew: .6, round: 0, mouthType: 'normal',
  blush: 0, sweat: 0, tears: 0, mark: '' };
const F = o => Object.assign({}, FACE0, o);
const EMOTIONS = {
  santai:  F({}),
  tertawa: F({ eye: 'happy', browY: -.04, mouthOpen: .85, mouthW: 1.25, smile: 1, skew: 0 }),
  kesal:   F({ lidL: .35, lidR: .35, browAng: 16, smile: -.6, skew: 0, mouthW: .7 }),
  marah:   F({ lidL: .15, lidR: .15, browAng: 26, browY: .03, mouthOpen: .8, mouthW: 1.2, smile: -.8, skew: 0 }),
  kaget:   F({ eye: 'wide', eyeSize: 1.15, browY: -.14, mouthOpen: 1, round: 1, mouthW: .9, smile: 0, skew: 0 }),
  datar:   F({ lidL: .5, lidR: .5, smile: 0, skew: 0, mouthW: .8 }),
  sedih:   F({ lidL: .3, lidR: .3, browAng: -18, smile: -.8, skew: 0, lookY: .4 }),
  nangis:  F({ lidL: .4, lidR: .4, browAng: -22, mouthOpen: .6, smile: -.9, skew: 0, tears: 1 }),
  curiga:  F({ lidL: .55, lidR: .4, browAng: 8, browAsym: .1, mouthOpen: .18, mouthW: .45, round: .6, smile: -.2, skew: .5, lookX: .8 }),
  malu:    F({ lidL: .25, lidR: .25, browAng: -8, smile: .4, skew: .2, mouthW: .6, lookX: -.7, lookY: .5, blush: 1 }),
  canggung:F({ lidL: .4, lidR: .4, smile: -.35, skew: 0, mouthW: .6, sweat: 1 }),
  naksir:  F({ eye: 'heart', browY: -.06, mouthOpen: .6, smile: 1, skew: 0, blush: 1 }),
  pusing:  F({ eye: 'spiral', browY: -.05, mouthType: 'wavy', skew: 0 }),
  bingung: F({ lidL: .45, lidR: .2, browAsym: .14, mouthOpen: .25, round: .7, mouthW: .5, smile: 0, skew: .6, mark: '?' })
};
/* Viseme Bahasa Indonesia: [bukaan, lebar, bulat, tipe] */
const VISEMES = { A: [.9, 1, .1, 'normal'], I: [.28, 1.2, 0, 'teeth'], U: [.4, .45, 1, 'normal'], E: [.45, 1.1, 0, 'normal'],
  O: [.75, .65, 1, 'normal'], MBP: [0, .8, 0, 'normal'], FV: [.2, .85, 0, 'fv'], L: [.5, .85, 0, 'tongue'], diam: null };
/** Teks → timeline viseme [{t, v}].
 *  PENANDA di teks (opsional):  "/" jeda pendek (.25s) · "//" jeda panjang (.6s) · "{jeda 0.8}" jeda eksplisit (detik).
 *  segments = [[mulai, selesai], ...] jendela BICARA dalam detik (relatif awal cue). Di luar jendela = JEDA (mulut menutup).
 *  Dengan segments, teks dipetakan ke jendela bicara sesuai bobot suku kata → durasi mengikuti VO.
 *  Hasil: array keyframe + .duration + .pauses (jeda terdeteksi, untuk debugging). */
function lipSync(text, duration, segments) {
  const src = String(text), toks = src.match(/\{\s*jeda\s*[\d.]+\s*\}|\/\/|\/|[^]/gi) || [], seq = [];
  const hasSeg = Array.isArray(segments) && segments.length;
  for (const tk of toks) {
    if (tk.length > 1 || tk === '/') {                      // penanda jeda
      const sec = tk === '//' ? .6 : tk === '/' ? .25 : parseFloat(tk.replace(/[^\d.]/g, '')) || .3;
      seq.push({ v: 'diam', w: 0, pause: sec }); continue;
    }
    const ch = tk.toLowerCase().replace(/[^\x00-\x7f]/g, ' ');
    let v = null, w = .7;
    if ('a'.includes(ch)) v = 'A', w = 1.4; else if ('iy'.includes(ch)) v = 'I', w = 1.2;
    else if ('uw'.includes(ch)) v = 'U', w = 1.2; else if (ch === 'e') v = 'E', w = 1.2; else if (ch === 'o') v = 'O', w = 1.3;
    else if ('mbp'.includes(ch)) v = 'MBP'; else if ('fv'.includes(ch)) v = 'FV'; else if (ch === 'l') v = 'L';
    else if (/[a-z]/.test(ch)) v = 'E', w = .5;
    else if (/[.,!?;:]/.test(ch)) v = 'diam', w = hasSeg ? .4 : 2.4; else v = 'diam', w = .5;
    seq.push({ v, w });
  }
  // gabung "ng"/"ny" tidak lagi lewat replace agar penanda tetap utuh: huruf n berurutan diperlakukan biasa
  const out = [], total = seq.reduce((a, b) => a + b.w, 0) || 1;
  if (hasSeg) {
    const win = segments.map(s => [Math.max(0, +s[0]), Math.max(0, +s[1])]).filter(s => s[1] > s[0]).sort((a, b) => a[0] - b[0]);
    const spk = win.reduce((a, s) => a + (s[1] - s[0]), 0) || 1e-3;
    const at = f => { let r = f * spk; for (const s of win) { const L = s[1] - s[0]; if (r < L - 1e-9) return s[0] + r; r -= L; } return win[win.length - 1][1]; };
    if (win.length && win[0][0] > 1e-3) out.push({ t: 0, v: 'diam' });
    let acc = 0;
    for (const q of seq) { if (q.w > 0) out.push({ t: at(acc / total), v: q.v }); acc += q.w; }
    for (const s of win) out.push({ t: s[1], v: 'diam' });
    out.sort((a, b) => a.t - b.t);
    const end = win.length ? win[win.length - 1][1] : 0, dur = Math.max(duration || 0, end);
    out.push({ t: dur, v: 'diam' }); out.duration = dur; out.pauses = win.slice(0, -1).map((s, i) => [s[1], win[i + 1][0]]);
    return out;
  }
  const fixed = seq.reduce((a, b) => a + (b.pause || 0), 0);
  const speech = duration ? Math.max(.1, duration - fixed) : total * 0.078, dur = duration || speech + fixed;
  let t = 0; out.pauses = [];
  for (const q of seq) {
    if (q.pause) { out.push({ t, v: 'diam' }); out.pauses.push([t, t + q.pause]); t += q.pause; }
    else { out.push({ t, v: q.v }); t += q.w / total * speech; }
  }
  out.push({ t: dur, v: 'diam' }); out.duration = dur; return out;
}

/** Deteksi jendela BICARA vs JEDA dari audio VO (AudioBuffer) berdasarkan energi RMS.
 *  opt: {thresh: dB (default -38), minPause: detik (.18), minSpeech: detik (.08), pad: detik (.03)}
 *  Hasil: [[mulai, selesai], ...] dalam detik absolut dari awal audio. */
function detectSpeech(buf, opt) {
  opt = Object.assign({ thresh: -38, minPause: .18, minSpeech: .08, pad: .03 }, opt || {});
  const sr = buf.sampleRate, hop = Math.max(1, Math.round(sr * .01)), n = Math.floor(buf.length / hop), ch = [];
  for (let c = 0; c < buf.numberOfChannels; c++) ch.push(buf.getChannelData(c));
  const lim = Math.pow(10, opt.thresh / 20), on = new Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let c = 0; c < ch.length; c++) for (let k = i * hop; k < (i + 1) * hop; k++) s += ch[c][k] * ch[c][k]; on[i] = Math.sqrt(s / (hop * ch.length)) > lim; }
  const segs = []; let st = -1;
  for (let i = 0; i <= n; i++) { if (i < n && on[i]) { if (st < 0) st = i; } else if (st >= 0) { segs.push([st * .01, i * .01]); st = -1; } }
  const merged = [];                                    // jeda lebih pendek dari minPause dianggap napas, bukan jeda
  for (const s of segs) { const l = merged[merged.length - 1]; if (l && s[0] - l[1] < opt.minPause) l[1] = s[1]; else merged.push(s.slice()); }
  const dur = buf.length / sr;
  return merged.filter(s => s[1] - s[0] >= opt.minSpeech).map(s => [Math.max(0, +(s[0] - opt.pad).toFixed(3)), Math.min(dur, +(s[1] + opt.pad).toFixed(3))]);
}

/* ───────────── POSE ───────────── */
/* ex,ey,ew = petunjuk posisi siku/lutut (deformasi kartun) relatif bahu/pinggul, ew 0..1.
 * Lengan: x,y relatif bahu (x + = ke arah depan/kanan). Kaki: x relatif root, lift = tinggi dari tanah. */
const arm = (side, o) => Object.assign({ x: side * 46, y: 174, ex: 0, ey: 0, ew: 0, bend: .7, elbow: side, hand: 'mitt', z: 'back', wrist: 0, stretch: 1.12 }, o);
const leg = (side, o) => Object.assign({ x: side * 70, lift: 0, ex: 0, ey: 0, ew: 0, knee: side, bend: .55, foot: 0, dir: side, z: 'back' }, o);
function basePose() {
  return { view: 'front', head: { rot: -4, tilt: 0, x: 0, y: 0, scale: 1 }, torso: { lean: 0 },
    pelvis: { x: 0, h: 1, y: 0 }, armL: arm(-1), armR: arm(1), legL: leg(-1), legR: leg(1),
    face: F({}), squash: 0, stretch: 0, rootRot: 0, pantLen: 0, lift: 0 };
}
/** Gabungkan override parsial (termasuk mode angles / target) ke pose dasar. */
function makePose(partial, base, cfg) {
  const p = clonePose(base || basePose()), c = cfg || RAKA_CONFIG, B = c.bones, L = c.limits;
  const o = partial || {};
  for (const k in o) {
    if (k === 'face') p.face = Object.assign({}, p.face, typeof o.face === 'string' ? EMOTIONS[o.face] : o.face);
    else if (k === 'arms') { Object.assign(p.armL, o.arms); Object.assign(p.armR, o.arms); }
    else if (o[k] && typeof o[k] === 'object') {
      const src = Object.assign({}, o[k]);
      if (/^arm[LR]$/.test(k)) {
        const side = k.endsWith('L') ? -1 : 1;
        if (src.angles) {                       // FK: [bahu, siku]
          const a = clamp(src.angles[0], L.shoulder[0], L.shoulder[1]), e = clamp(src.angles[1], L.elbow[0], L.elbow[1]);
          const u = rot(V(0, B.upperArm), -side * a), f = rot(V(0, B.foreArm), -side * (a + e));
          src.x = u.x + f.x; src.y = u.y + f.y; src.elbow = side; delete src.angles;
        }
        if (src.target) { src.x = src.target[0]; src.y = src.target[1]; delete src.target; }
      }
      if (/^leg[LR]$/.test(k)) {
        const side = k.endsWith('L') ? -1 : 1;
        if (src.angles) {                       // FK: [pinggul (+depan), lutut]
          const a = clamp(src.angles[0], L.hip[0], L.hip[1]), n = clamp(src.angles[1], L.knee[0], L.knee[1]);
          const u = rot(V(0, B.thigh), -a), f = rot(V(0, B.shin), -(a - n));
          src.x = side * c.proportions.hipW + u.x + f.x;
          src.lift = Math.max(0, c.proportions.hipHeight - c.proportions.ankleH - (u.y + f.y)); src.knee = 1; delete src.angles;
        }
        if (src.target) { src.x = src.target[0]; src.lift = src.target[1]; delete src.target; }
      }
      p[k] = Object.assign({}, p[k], src);
    } else p[k] = o[k];
  }
  return p;
}
function clonePose(p) { const o = {}; for (const k in p) o[k] = (p[k] && typeof p[k] === 'object') ? Object.assign({}, p[k]) : p[k]; return o; }
function blendObj(a, b, t) {
  const o = {};
  for (const k in b) o[k] = typeof b[k] === 'number' && typeof a[k] === 'number'
    ? ((k === 'elbow' || k === 'knee' || k === 'dir') ? (t < .5 ? a[k] : b[k]) : lerp(a[k], b[k], t))
    : (b[k] && typeof b[k] === 'object') ? blendObj(a[k] || b[k], b[k], t) : (t < .5 && a[k] !== undefined ? a[k] : b[k]);
  return o;
}
const blendPoses = (a, b, t, easing) => blendObj(a, b, (typeof easing === 'function' ? easing : EASE[easing || 'inOut'])(clamp(t, 0, 1)));

/* Pose library (partial di atas basePose). */
const POSES = {
  idle: {},
  santai: { head: { rot: -7 }, armL: { x: 4, y: 160, hand: 'pocket', bend: 1.2 }, armR: { x: -4, y: 160, hand: 'pocket', bend: 1.2 },
            legL: { x: -74 }, legR: { x: 82 } },
  point: { view: 'q', head: { rot: 3 }, armR: { x: 176, y: -24, hand: 'point', z: 'front', bend: .5 },
           armL: { x: -48, y: 112, elbow: -1, hand: 'fist' }, face: { mouthOpen: .6, smile: -.2, skew: 0, browAng: 10 } },
  wave: { armR: { x: 112, y: -70, elbow: 1, hand: 'open', z: 'front' }, face: { smile: .8, skew: .2 } },
  shrug: { head: { rot: 10, y: 8 }, armL: { x: -126, y: 44, elbow: -1, hand: 'open', z: 'front' },
           armR: { x: 126, y: 44, elbow: 1, hand: 'open', z: 'front' }, face: { browY: -.1, smile: -.3, skew: .4, lidL: .5, lidR: .5 } },
  scratch_head: { head: { rot: -10 }, armR: { x: 72, y: -168, ex: 128, ey: -42, ew: 1, z: 'top', bend: 1, hand: 'fist' },
                  face: { lidL: .45, lidR: .2, browAsym: .1, mouthW: .6, smile: -.2, lookY: -.5 } },
  think: { view: 'q', head: { rot: 8 }, armR: { x: -6, y: -26, ex: 66, ey: 68, ew: 1, z: 'top', hand: 'fist' },
           armL: { x: 92, y: 96, ex: -6, ey: 100, ew: 1, z: 'front' }, face: { lookY: -.8, lookX: .6, smile: 0, skew: .5, browAsym: .1 } },
  hold: { view: 'q', armR: { x: 82, y: 70, hand: 'fist', z: 'front' } },
  sit_cross_legged: { pelvis: { h: .23 }, pantLen: .98,
    legL: { x: 48, lift: 0, ex: -126, ey: 24, ew: 1, bend: .9, dir: 1, z: 'front', foot: -6 },
    legR: { x: -52, lift: 14, ex: 126, ey: 20, ew: 1, bend: .9, dir: -1, z: 'front', foot: 6 },
    armL: { x: 20, y: 148, ex: -52, ey: 90, ew: 1, z: 'front' }, armR: { x: -12, y: -20, ex: 66, ey: 70, ew: 1, z: 'top', hand: 'fist' },
    face: { smile: -.3, skew: .3, lidL: .45, lidR: .45 } },
  shock: { stretch: .08, head: { scale: 1.34, rot: 0, y: -22 }, pelvis: { h: 1.02 },
    armL: { x: -150, y: -50, elbow: -1, hand: 'open', z: 'front', stretch: 1.3 }, armR: { x: 150, y: -50, elbow: 1, hand: 'open', z: 'front', stretch: 1.3 },
    legL: { x: -112 }, legR: { x: 112 }, face: Object.assign({}, EMOTIONS.kaget, { mouthW: 1.25 }) },
  fall_exaggerated: { view: 'q', torso: { lean: -58 }, pelvis: { h: .24, x: -40 }, head: { rot: -22, scale: 1.08 }, pantLen: .8,
    armL: { x: -150, y: -80, hand: 'open', stretch: 1.4 }, armR: { x: 140, y: -105, hand: 'open', z: 'front', stretch: 1.4 },
    legL: { x: 150, lift: 150, knee: -1, foot: -40, dir: 1 }, legR: { x: 205, lift: 65, knee: -1, foot: -25, dir: 1 },
    face: { eye: 'spiral', mouthOpen: .8, round: .7, smile: -.5, skew: 0 } },
  stretch_body: { stretch: .24, head: { rot: 0, tilt: -.5 },
    armL: { x: -112, y: -222, ex: -122, ey: -88, ew: 1, elbow: -1, hand: 'open' }, armR: { x: 112, y: -222, ex: 122, ey: -88, ew: 1, elbow: 1, hand: 'open' },
    face: { eye: 'happy', mouthOpen: .7, round: .8, smile: 0, skew: 0 } },
  rebahan: { view: 'q', torso: { lean: 88 }, pelvis: { h: .17, x: -95 }, head: { rot: -34, y: 34, x: 14 }, pantLen: .85,
    legL: { x: -310, lift: 0, knee: 1, dir: -1, foot: 20 }, legR: { x: -290, lift: 55, knee: 1, dir: -1, foot: 30 },
    armL: { x: 78, y: 52, ex: 10, ey: 72, ew: 1, z: 'top', hand: 'fist' }, armR: { x: 150, y: 48, ex: 84, ey: 76, ew: 1, z: 'top', hand: 'fist' },
    face: { lidL: .5, lidR: .5 } }
};

/* ───────────── ANIMASI PROSEDURAL & KEYFRAME ───────────── */
const GAIT = { walk: { stride: 270, period: 1.08, duty: .6, lift: 52, bob: 8, lean: 3, arm: 74 },
               run:  { stride: 400, period: .64, duty: .34, lift: 104, bob: 24, lean: 15, arm: 105 } };
/** Pose gait pada fase 0..1. Kaki stance bergerak tepat -stride per siklus → tanpa foot sliding. */
function gaitPose(kind, phase, cfg) {
  const G = GAIT[kind], run = kind === 'run', k = cfg.bones.thigh / 136, stride = G.stride * k;
  const foot = off => {
    const u = ((phase + off) % 1 + 1) % 1, half = G.duty * stride / 2;
    if (u < G.duty) return { x: half - u * stride, lift: 0, foot: u > G.duty - .12 ? 18 * (u - G.duty + .12) / .12 : 0 };
    const s = (u - G.duty) / (1 - G.duty);
    return { x: lerp(-half, half, EASE.inOut(s)), lift: Math.sin(Math.PI * s) * G.lift * k, foot: lerp(28, -14, s) };
  };
  const swing = Math.cos(phase * 2 * Math.PI), bob = -Math.cos(phase * 4 * Math.PI) * G.bob;
  const armAt = s => run
    ? { x: s * G.arm * .9 + 14, y: 100 - Math.abs(s) * 40 - Math.max(0, s) * 30, elbow: -1, hand: 'fist', bend: 1 }
    : { x: s * G.arm, y: 165 - Math.abs(s) * 18, elbow: -1, hand: 'mitt', bend: .8 };
  return makePose({
    view: run ? 'side' : 'q', torso: { lean: G.lean }, head: { rot: -2 + Math.sin(phase * 4 * Math.PI) * 2.5, y: Math.cos(phase * 4 * Math.PI) * 3 },
    pelvis: { h: run ? .96 : .985, y: bob },
    legL: Object.assign({ knee: 1, dir: 1, bend: .6 }, foot(0)), legR: Object.assign({ knee: 1, dir: 1, bend: .6 }, foot(.5)),
    armL: Object.assign({ z: 'front' }, armAt(-swing)), armR: Object.assign({ z: 'back' }, armAt(swing)),   // berlawanan dengan kaki
    face: run ? { mouthOpen: .25, smile: -.2, skew: 0, lidL: .2, lidR: .2 } : {}
  }, null, cfg);
}
/* Clip keyframe: [waktu, pose(nama|partial), easing] — "hand-drawn pose" digabung pivot. */
const CLIPS = {
  talk: { dur: 2.4, loop: true, keys: [[0, {}], [.5, { armR: { x: 96, y: 78, hand: 'open', z: 'front' }, head: { rot: 3 } }],
    [1.1, { armR: { x: 70, y: 112, hand: 'open', z: 'front' }, head: { rot: -5 } }, 'overshoot'], [1.7, { armL: { x: -92, y: 84, hand: 'open', z: 'front' }, head: { rot: 4 } }], [2.4, {}]] },
  wave: { dur: 1.2, loop: true, keys: [[0, 'wave'], [.3, { armR: { x: 150, y: -48, elbow: 1, hand: 'open', z: 'front', wrist: 25 }, face: { smile: .8, skew: .2 } }],
    [.6, 'wave'], [.9, { armR: { x: 150, y: -48, elbow: 1, hand: 'open', z: 'front', wrist: 25 }, face: { smile: .8, skew: .2 } }], [1.2, 'wave']] },
  scratch_head: { dur: .5, loop: true, keys: [[0, 'scratch_head'], [.25, { head: { rot: -12 }, armR: { x: 44, y: -134, elbow: 1, z: 'top', bend: 1.2, stretch: 1.4, hand: 'fist' }, face: POSES.scratch_head.face }], [.5, 'scratch_head']] },
  shock: { dur: 1.5, loop: false, keys: [[0, {}], [.16, { squash: .2, head: { y: 24 }, face: 'datar' }, 'out'], [.36, 'shock', 'overshoot'], [1.2, 'shock'], [1.5, { face: 'kaget' }, 'inOut']] },
  fall_exaggerated: { dur: 1.7, loop: false, keys: [[0, {}], [.18, { squash: .18, face: 'kaget' }],
    [.48, { lift: 150, view: 'q', torso: { lean: -35 }, stretch: .18, armL: { x: -140, y: -120, hand: 'open' }, armR: { x: 140, y: -130, hand: 'open', z: 'front' }, legL: { x: 100, lift: 120 }, legR: { x: 160, lift: 70 }, face: 'kaget' }, 'out'],
    [.78, 'fall_exaggerated', 'in'], [.9, Object.assign({}, POSES.fall_exaggerated, { squash: .26 }), 'out'], [1.15, 'fall_exaggerated', 'elastic'], [1.7, 'fall_exaggerated']] },
  stretch_body: { dur: 2.2, loop: false, keys: [[0, {}], [.3, { squash: .12 }], [.9, 'stretch_body', 'overshoot'], [1.7, 'stretch_body'], [2.2, {}, 'elastic']] },
  shrug: { dur: 1.6, loop: false, keys: [[0, {}], [.15, { squash: .08 }], [.45, 'shrug', 'overshoot'], [1.2, 'shrug'], [1.6, {}]] },
  point: { dur: .8, loop: false, keys: [[0, { view: 'q' }], [.18, { view: 'q', armR: { x: -10, y: 90, z: 'front' }, torso: { lean: -6 } }], [.45, 'point', 'overshoot'], [.8, 'point']] }
};
function clipPose(clip, t, cfg) {
  const K = clip.keys, resolve = d => makePose(typeof d === 'string' ? POSES[d] : d, null, cfg);
  t = clip.loop ? t % clip.dur : Math.min(t, clip.dur);
  let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1];
  return blendPoses(resolve(a[1]), resolve(b[1]), (t - a[0]) / (b[0] - a[0]), b[2]);
}

/* ───────────── CHARACTER: state + solver ───────────── */
class Character {
  constructor(config, opt) {
    this.cfg = config || RAKA_CONFIG;
    Object.assign(this, { x: 0, groundY: 0, depth: 0, scale: 1, facing: 1, terrain: TERRAIN.flat, lightX: -1,
      boil: false, secondary: true, autoIdle: true, speed: 1, inPlace: false }, opt || {});
    this.time = 0; this.springs = {}; this.ik = {}; this.holding = {}; this.emotion = null; this.speech = null; this.viseme = null;
    this.clip = { name: 'idle', t: 0, loop: true, speed: 1 }; this.phase = 0; this.fadeFrom = null; this.fade = 1; this.fadeDur = .22;
    this.goal = null; this.seed = 1 + (this.cfg.id || '').length * 7;
    Object.assign(this.holding, this.cfg.holding);
    this.pose = makePose(this.cfg.rest, null, this.cfg); this.target = clonePose(this.pose);
    this.update(0);
  }
  _transition(dur) { this.fadeFrom = clonePose(this.pose); this.fade = 0; this.fadeDur = dur === undefined ? .22 : dur; }
  /** Pose manual/parsial. opts: {duration, from:'current'|'base'} */
  setPose(partial, opts) {
    opts = opts || {};
    const base = opts.from === 'current' ? this.target : makePose(this.cfg.rest, null, this.cfg);
    this._transition(opts.duration);
    this.target = makePose(typeof partial === 'string' ? POSES[partial] : partial, base, this.cfg);
    this.clip = null; this.goal = null; return this;
  }
  playClip(name, speed, loop) {
    if (!GAIT[name] && name !== 'idle' && !CLIPS[name]) return POSES[name] ? this.setPose(name) : this;
    this._transition();
    this.clip = { name, t: 0, speed: speed || 1, loop: loop === undefined ? (CLIPS[name] ? CLIPS[name].loop : true) : loop };
    this.goal = null; return this;
  }
  /** Berjalan/berlari ke posisi x (koordinat scene) lalu idle. */
  walkTo(x, kind) { this.facing = x >= this.x ? 1 : -1; this.playClip(kind || 'walk'); this.goal = x; return this; }
  setEmotion(name) { this.emotion = name && EMOTIONS[name] ? name : null; return this; }
  say(text, duration, segments) { this.speech = { tl: lipSync(text, duration, segments), t: 0 }; return this; }
  /** Target IK koordinat scene untuk armL/armR/legL/legR; null = lepas. */
  ikTarget(limb, pt) { if (pt) this.ik[limb] = { x: pt.x, y: pt.y }; else delete this.ik[limb]; return this; }
  hold(hand, item) { this.holding[hand] = item || null; return this; }
  get worldScale() { return this.scale * (this.cfg.size || 1) / (1 + this.depth * .6); }
  originY() { return this.groundY - this.depth * 120 + this.terrain(this.x); }
  toLocal(p) { const s = this.worldScale; return V((p.x - this.x) / s * this.facing, (p.y - this.originY()) / s); }
  toWorld(p) { const s = this.worldScale; return V(this.x + p.x * s * this.facing, this.originY() + p.y * s); }
  groundAt(lx) { const s = this.worldScale; return (this.terrain(this.x + lx * s * this.facing) - this.terrain(this.x)) / s; }

  update(dt) {
    this.time += dt; const cfg = this.cfg; let p;
    const c = this.clip;
    if (c && GAIT[c.name]) {
      const G = GAIT[c.name], stride = G.stride * cfg.bones.thigh / 136, d = dt * c.speed * this.speed;
      this.phase = (this.phase + d / G.period) % 1;
      if (!this.inPlace) {
        this.x += this.facing * d / G.period * stride * this.worldScale;
        if (this.goal !== null && (this.goal - this.x) * this.facing <= 0) { this.x = this.goal; this.playClip('idle'); }
      }
    }
    const cc = this.clip;
    if (!cc) p = clonePose(this.target);
    else if (GAIT[cc.name]) p = gaitPose(cc.name, this.phase, cfg);
    else if (cc.name === 'idle') p = makePose(cfg.rest, null, cfg);
    else {
      cc.t += dt * cc.speed * this.speed;
      const def = Object.assign({}, CLIPS[cc.name], { loop: cc.loop });
      p = clipPose(def, cc.t, cfg);
    }
    if (this.fade < 1 && this.fadeFrom) {
      this.fade = Math.min(1, this.fade + (this.fadeDur > 0 ? dt / this.fadeDur : 1));
      p = blendPoses(this.fadeFrom, p, this.fade, 'inOut');
    }
    this.pose = clonePose(p);
    // bawa bahasa tubuh khas karakter (wajah & postur rest) ke gait/clip
    if (cc && cc.name !== 'idle' && cfg.rest) {
      const rf = cfg.rest.face || {};
      p.face = Object.assign({}, p.face);
      for (const k in rf) if (p.face[k] === FACE0[k]) p.face[k] = rf[k];
      p.torso = { lean: p.torso.lean + ((cfg.rest.torso || {}).lean || 0) };
    } else p.torso = Object.assign({}, p.torso);
    p.head = Object.assign({}, p.head);
    // lapisan hidup: napas, kedip, emosi, lip-sync
    if (this.autoIdle && (!cc || !GAIT[cc.name])) {
      const br = Math.sin(this.time * 2.3);
      p.stretch += br * .006; p.head.y += br * 2.2; p.head.rot += Math.sin(this.time * .9) * 1.1;
    }
    if (this.emotion) p.face = Object.assign({}, EMOTIONS[this.emotion]);
    else p.face = Object.assign({}, p.face);
    let vis = this.viseme;
    if (this.speech) {
      this.speech.t += dt;
      const tl = this.speech.tl;
      if (this.speech.t >= tl.duration) this.speech = null;
      else { let i = 0; while (i < tl.length - 1 && tl[i + 1].t <= this.speech.t) i++; vis = tl[i].v; p.head.y += Math.sin(this.time * 11) * 1.6; }
    }
    if (vis && VISEMES[vis]) { const m = VISEMES[vis]; Object.assign(p.face, { mouthOpen: m[0], mouthW: m[1], round: m[2], mouthType: m[3], skew: 0, smile: p.face.smile * .35 }); }
    if (this.autoIdle && (this.time + this.seed) % 3.4 < .13 && p.face.eye === 'dot') p.face.eye = 'closed';
    this._solve(p, dt);
    return this;
  }

  _solve(p, dt) {
    const P = this.cfg.proportions, B = this.cfg.bones, LIM = this.cfg.limits;
    const wf = { front: 1, back: 1, q: .82, side: .55 }[p.view];
    const sy = 1 + p.stretch - p.squash;
    const lg = {}, reach = B.thigh + B.shin;
    for (const k of ['legL', 'legR']) {
      const l = p[k]; let x = l.x, lift = l.lift;
      if (this.ik[k]) { const t = this.toLocal(this.ik[k]); x = t.x; lift = Math.max(0, this.groundAt(t.x) - t.y - P.ankleH); }
      const g = this.groundAt(x), grounded = lift < 1;
      const slope = clamp(Math.atan2(this.groundAt(x + 26) - this.groundAt(x - 26), 52) / RAD, -LIM.ankle[1], LIM.ankle[1]);
      // raycast ujung sepatu agar tidak tenggelam di anak tangga
      const sole = Math.min(g, (this.groundAt(x + l.dir * 40) + g) / 2);
      lg[k] = { cfg: l, ankle: V(x, sole - lift - P.ankleH), ground: g, grounded, slope: grounded && Math.abs(slope) < 30 ? slope : 0 };
    }
    // pinggul mengikuti kaki penyangga, dibatasi jangkauan IK
    const support = Math.max(lg.legL.ground, lg.legR.ground);
    let hy = support - P.hipHeight * p.pelvis.h * (1 + (p.stretch - p.squash) * .5) + p.pelvis.y - p.lift;
    const hx = p.pelvis.x;
    if (p.pelvis.h > .6 && p.lift < 1) for (const [k, side] of [['legL', -1], ['legR', 1]]) {
      const L = lg[k]; if (!L.grounded) continue;
      const dx = L.ankle.x - (hx + side * P.hipW * wf), d = Math.min(Math.abs(dx), reach * .9);
      hy = Math.max(hy, L.ankle.y - Math.sqrt(reach * reach - d * d) + 1);
    }
    const oy = this.originY() / this.worldScale;
    if (this.secondary && dt > 0) { const s = spring(this.springs.hip || (this.springs.hip = {}), 0, hy + oy, dt, 900, 52); hy = clamp(s.y - oy, hy - 14, hy + 14); }
    else delete this.springs.hip;
    const pelvis = V(hx, hy);
    const lean = clamp(p.torso.lean, LIM.torso[0], LIM.torso[1]);
    const T = P.torso * sy, tp = (x, y) => add(pelvis, rot(V(x, y), lean));
    const neck = tp(0, -T);
    const headRot = lean * .35 + clamp(p.head.rot, -95, 95);
    const head = add(neck, add(rot(V(0, -P.neck * (1 + (p.stretch - p.squash) * .3) * (.75 + .25 * p.head.scale)), lean * .6), V(p.head.x, p.head.y)));
    const J = { pelvis, neck, head, headRot, lean, T, view: p.view, wf, legs: {}, arms: {} };
    for (const [k, side] of [['legL', -1], ['legR', 1]]) {
      const L = lg[k], hip = tp(side * P.hipW * wf, 4);
      const r = solveIK(hip, L.ankle, B.thigh, B.shin, L.cfg.knee, LIM.knee[1], 1.15);
      if (L.cfg.ew > 0) { r.joint = V(lerp(r.joint.x, hip.x + L.cfg.ex, L.cfg.ew), lerp(r.joint.y, hip.y + L.cfg.ey, L.cfg.ew)); r.end = L.ankle; }
      J.legs[k] = Object.assign(r, { cfg: L.cfg, footRot: L.slope + L.cfg.foot });
    }
    for (const [k, side] of [['armL', -1], ['armR', 1]]) {
      const a = p[k], sh = tp(side * P.shoulderW * wf, -T * .84);
      const out = side * (P.armOut || 0) * (a.hand === 'mitt' ? 1 : 0);
      let tx = sh.x + a.x + out, ty = sh.y + a.y;
      if (a.hand === 'pocket') { const q = tp(side * P.hemW * wf * .82, 4); tx = q.x; ty = q.y; }
      let stretch = a.stretch, hand = a.hand;
      if (this.ik[k]) { const t = this.toLocal(this.ik[k]); tx = t.x; ty = t.y; stretch = 1.5; }
      if (this.secondary && dt > 0) {          // overshoot relatif bahu
        const s = spring(this.springs[k] || (this.springs[k] = {}), tx - sh.x, ty - sh.y, dt, 420, 27);
        tx = sh.x + s.x; ty = sh.y + s.y;
      } else delete this.springs[k];
      if (ty > this.groundAt(tx) - 12) ty = this.groundAt(tx) - 12;     // tangan tidak menembus tanah
      const r = solveIK(sh, V(tx, ty), B.upperArm, B.foreArm, a.elbow, LIM.elbow[1], stretch);
      if (a.ew > 0 && !this.ik[k]) { r.joint = V(lerp(r.joint.x, sh.x + a.ex, a.ew), lerp(r.joint.y, sh.y + a.ey, a.ew)); r.end = V(lerp(r.end.x, tx, a.ew), lerp(r.end.y, ty, a.ew)); }
      J.arms[k] = Object.assign(r, { cfg: a, hand });
    }
    const hair = spring(this.springs.hair || (this.springs.hair = {}), head.x * this.facing + this.x / this.worldScale * 1, head.y + oy, dt || 0, 170, 13);
    J.hairLag = (dt > 0 && this.secondary) ? V(clamp((hair.x - (head.x * this.facing + this.x / this.worldScale)) * this.facing, -16, 16), clamp(hair.y - (head.y + oy), -14, 14)) : V(0, 0);
    this.joints = J; this.render = p;
  }

  /** Data rig untuk port ke Godot/Unity/Spine: posisi (y ke bawah) + rotasi tulang (derajat). */
  exportRig() {
    const J = this.joints, r = v => ({ x: +v.x.toFixed(2), y: +v.y.toFixed(2) }), ang = (a, b) => +(Math.atan2(b.y - a.y, b.x - a.x) / RAD).toFixed(2);
    const out = { root: { x: 0, y: 0 }, pelvis: r(J.pelvis), torso: { rot: +J.lean.toFixed(2) }, neck: r(J.neck), head: Object.assign(r(J.head), { rot: +J.headRot.toFixed(2) }) };
    for (const [k, l] of Object.entries(Object.assign({}, J.arms, J.legs)))
      out[k] = { root: r(l.root), joint: r(l.joint), end: r(l.end), rot1: ang(l.root, l.joint), rot2: ang(l.joint, l.end) };
    return out;
  }
  draw(ctx) { UG.drawCharacter(ctx, this); return this; }
  drawShadow(ctx) { UG.drawShadow(ctx, this); return this; }
}

Object.assign(UG, { PALETTE, RAKA_CONFIG, TERRAIN, EMOTIONS, VISEMES, POSES, CLIPS, GAIT, EASE, Character,
  makePose, basePose, blendPoses, clonePose, gaitPose, clipPose, lipSync, detectSpeech, cleanText: t => String(t).replace(/\{\s*jeda\s*[\d.]+\s*\}|\/\//g, ' ').replace(/\s*\/\s*/g, ' ').replace(/\s{2,}/g, ' ').trim(), solveIK, fabrik, spring,
  math: { V, add, sub, mul, len, rot, clamp, lerp, noise, RAD } });
root.UG = UG;
if (typeof module !== 'undefined') module.exports = UG;
})(typeof window !== 'undefined' ? window : globalThis);

/* ═════════════ RENDERER (Canvas 2D, vektor, background transparan) ═════════════ */
(function (UG) {
'use strict';
const { V, add, sub, mul, len, rot, clamp, lerp, noise, RAD } = UG.math;
const PARTS = { hair: {}, accessory: {} };   // registry: karakter lain menambah di sini

/* Bentuk organik: titik [x,y,tajam?] → Path2D halus dengan jitter. */
function blob(pts, jit, seed, closed) {
  const q = pts.map((p, i) => [p[0] + noise(i, seed) * jit, p[1] + noise(i + 57, seed) * jit, p[2]]);
  const path = new Path2D(), n = q.length;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = q[0][2] ? q[0] : mid(q[n - 1], q[0]);
  path.moveTo(start[0], start[1]);
  for (let i = 0; i < n; i++) {
    const p = q[i], nx = q[(i + 1) % n];
    if (p[2]) { path.lineTo(p[0], p[1]); if (!nx[2]) { const m = mid(p, nx); path.lineTo(m[0], m[1]); } }
    else { const m = nx[2] ? nx : mid(p, nx); path.quadraticCurveTo(p[0], p[1], m[0], m[1]); }
  }
  path.closePath(); return path;
}
function ellipsePts(cx, cy, rx, ry, n) {
  const a = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; a.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); } return a;
}
/* Rambut berjumbai: segmen melengkung tipis di antara titik tajam. */
function spiky(pts, curl) {
  const path = new Path2D(); path.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1];
    path.quadraticCurveTo((a[0] + b[0]) / 2 + dy * curl, (a[1] + b[1]) / 2 - dx * curl, b[0], b[1]);
  }
  path.closePath(); return path;
}
function paint(ctx, path, fill, w, color) {
  ctx.fillStyle = fill; ctx.fill(path);
  if (w) { ctx.lineWidth = w; ctx.strokeStyle = color; ctx.stroke(path); }
}
/* Outline gabungan: stroke semua dulu, baru fill semua. */
function union(ctx, paths, fill, w, color) {
  ctx.lineWidth = w * 2; ctx.strokeStyle = color; paths.forEach(p => ctx.stroke(p));
  ctx.fillStyle = fill; paths.forEach(p => ctx.fill(p));
}
function line(ctx, pts, w, color) {
  ctx.lineWidth = w; ctx.strokeStyle = color; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  if (pts.length === 3) ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
  else if (pts.length === 4) ctx.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
  else for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}
const dot = (ctx, x, y, rx, ry, color, r) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), r || 0, 0, Math.PI * 2); ctx.fill(); };

/* Anggota badan: satu kurva halus melewati siku/lutut, tebal konstan. bend 0 = lurus, 1 = melewati sendi. */
function limbCurve(l, bend) {
  const m = mul(add(l.root, l.end), .5), through = sub(mul(l.joint, 2), m);
  return { a: l.root, c: V(m.x + (through.x - m.x) * bend * .92, m.y + (through.y - m.y) * bend * .92), b: l.end };
}
function drawLimb(ctx, l, w, color) {
  const q = limbCurve(l, l.cfg.bend);
  line(ctx, [[q.a.x, q.a.y], [q.c.x, q.c.y], [q.b.x, q.b.y]], w, color);
  return q;
}

function drawHand(ctx, ch, a) {
  const C = ch.cfg.palette, w = ch.cfg.proportions.limbW, h = a.hand;
  if (h === 'pocket') return;
  const q = limbCurve(a, a.cfg.bend), dir = Math.atan2(q.b.y - q.c.y, q.b.x - q.c.x) / RAD + a.cfg.wrist * a.cfg.elbow;
  ctx.save(); ctx.translate(a.end.x, a.end.y); ctx.rotate(dir * RAD); ctx.scale(w / 17, w / 17);
  const side = a.cfg.elbow;
  if (h === 'open') {
    dot(ctx, 8, 0, 17, 16, C.limb);
    for (const g of [-38, -8, 22]) { const e = rot(V(34, 0), g); line(ctx, [[8, 0], [8 + e.x, e.y]], 10, C.limb); }
    line(ctx, [[6, 0], [12, side * 27]], 10, C.limb);
  } else if (h === 'point') {
    dot(ctx, 8, 0, 18, 17, C.limb); line(ctx, [[10, -4], [46, -6]], 11, C.limb); line(ctx, [[4, -8], [14, -22]], 10, C.limb);
  } else {
    dot(ctx, 10, 0, h === 'fist' ? 18 : 22, h === 'fist' ? 19 : 17, C.limb); dot(ctx, 6, -side * 13, 8, 10, C.limb);
  }
  const item = ch.holding[a === ch.joints.arms.armR ? 'right' : 'left'];
  if (item) { ctx.rotate(-dir * RAD); drawItem(ctx, item, C); }
  ctx.restore();
}
function drawItem(ctx, item, C) {
  const R = (x, y, w, h, r, f) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); paint(ctx, p, f, 5, C.outline); };
  if (item === 'hp') { R(-2, -42, 32, 56, 7, '#3b4252'); R(3, -36, 22, 40, 3, '#9fd4f2'); }
  else if (item === 'senter') { R(0, -12, 62, 24, 6, '#6b7280'); R(56, -18, 20, 36, 5, '#f4c95d'); }
  else if (item === 'kopi') { R(-4, -30, 38, 40, 6, '#fcf7f2'); line(ctx, [[34, -20], [50, -14], [34, -2]], 5, C.outline); }
  else if (item === 'buku') { R(-8, -38, 46, 58, 4, '#e0a04f'); line(ctx, [[2, -38], [2, 20]], 4, C.outline); }
  else if (item === 'gunting') { line(ctx, [[0, -6], [48, -26]], 6, C.outline); line(ctx, [[0, -20], [48, 0]], 6, C.outline); }
  else if (item === 'plastik') { R(-14, 4, 48, 50, 18, 'rgba(120,190,240,.9)'); }
}

function drawShoe(ctx, ch, l) {
  const C = ch.cfg.palette, P = ch.cfg.proportions, o = P.outline, kind = ch.cfg.style.shoes;
  const dir = ch.joints.view === 'side' || ch.joints.view === 'q' ? 1 : l.cfg.dir;
  ctx.save(); ctx.translate(l.end.x, l.end.y); ctx.rotate(l.footRot * RAD); ctx.scale(dir * P.footLen * (ch.joints.view === 'back' ? .8 : 1), P.footLen);
  const k = P.ankleH / 34; ctx.translate(0, 34 * (k - 1));
  const sole = blob([[-34, 20, 1], [20, 17], [70, 19], [76, 28], [66, 35], [10, 36], [-30, 35], [-38, 28]], .8, 3);
  const top = blob([[-32, 22, 1], [-28, 2], [-6, -8], [24, -5], [54, 3], [72, 14], [71, 22, 1]], .8, 4);
  paint(ctx, top, kind === 'sandal' ? C.shoeWhite : C.shoeRed, o * 1.6, C.outline);
  ctx.save(); ctx.clip(top);
  if (kind === 'sandal') paint(ctx, blob([[-12, -16], [30, -14], [44, 26], [4, 28]], 0, 1), C.shoeRed, o * .7, C.outline);
  else if (kind === 'sneaker') { dot(ctx, 62, 16, 24, 17, C.shoeWhite); line(ctx, [[-4, 2], [22, 10]], 5, C.shoeWhite); line(ctx, [[-10, 12], [16, 20]], 5, C.shoeWhite); }
  ctx.restore(); ctx.lineWidth = o * .9; ctx.strokeStyle = C.outline; ctx.stroke(top);
  paint(ctx, sole, C.shoeWhite, o, C.outline);
  ctx.restore();
}

/* Frame torso: origin pinggul, rotasi = lean. */
function inTorso(ctx, J, fn) { ctx.save(); ctx.translate(J.pelvis.x, J.pelvis.y); ctx.rotate(J.lean * RAD); fn(); ctx.restore(); }
function torsoPath(ch) {
  const P = ch.cfg.proportions, J = ch.joints, T = J.T, w = J.view === 'side' ? .72 : J.view === 'q' ? .88 : 1;
  const s = P.shoulderW * w, h = P.hemW * w, belly = P.belly || 0;
  return blob([[-24 * w, -T], [24 * w, -T], [s + 6, -T + 20], [s + 8, -T * .55], [h + belly, -T * .18], [h + 2, 10, 1],
    [0, 17], [-h - 2, 10, 1], [-h, -T * .18], [-s - 8, -T * .55], [-s - 6, -T + 20]], 1.4, ch._seed + 5);
}
function sleevePath(ch, a) {
  const P = ch.cfg.proportions, J = ch.joints, q = limbCurve(a, a.cfg.bend), side = a === J.arms.armL ? -1 : 1;
  const w = J.view === 'side' ? .55 : J.view === 'q' ? .84 : 1;
  const mid = V(.42 * q.a.x + .455 * q.c.x + .125 * q.b.x, .42 * q.a.y + .455 * q.c.y + .125 * q.b.y);
  let d = sub(mid, q.a); if (len(d) < 6) d = sub(q.b, q.a);
  const u = mul(d, 1 / (len(d) || 1)), n = V(-u.y, u.x), L = P.sleeve, hw = P.sleeveW / 2;
  const e1 = V(q.a.x + u.x * L + n.x * hw, q.a.y + u.y * L + n.y * hw), e2 = V(q.a.x + u.x * L - n.x * hw, q.a.y + u.y * L - n.y * hw);
  const body = (x, y) => add(J.pelvis, rot(V(x, y), J.lean));
  const top = body(side * (P.shoulderW * w - 14), -J.T + 8), pit = body(side * (P.shoulderW * w - 3), -J.T * .66);
  const outer = len(sub(e1, pit)) > len(sub(e2, pit)) ? e1 : e2, inner = outer === e1 ? e2 : e1;
  const puff = add(mul(add(top, outer), .5), V(side * 9, -7));
  return blob([[top.x, top.y, 1], [puff.x, puff.y], [outer.x, outer.y, 1], [inner.x, inner.y, 1], [pit.x, pit.y, 1]], .7, ch._seed + 9);
}
function pantLegPath(ch, l, frac) {
  const P = ch.cfg.proportions, q = limbCurve(l, l.cfg.bend), w = P.pantW / 2 * (ch.joints.view === 'side' ? .85 : 1);
  const pt = t => V((1 - t) * (1 - t) * q.a.x + 2 * (1 - t) * t * q.c.x + t * t * q.b.x, (1 - t) * (1 - t) * q.a.y + 2 * (1 - t) * t * q.c.y + t * t * q.b.y);
  const left = [], right = [], steps = 5;
  for (let i = 0; i <= steps; i++) {
    const t = frac * i / steps, p = pt(t), d = sub(pt(t + .03), pt(Math.max(0, t - .03))), u = mul(d, 1 / (len(d) || 1)), n = V(-u.y, u.x);
    const ww = w * (1 + (i / steps) * .06);
    left.push([p.x + n.x * ww, p.y + n.y * ww, i === steps ? 1 : 0]); right.unshift([p.x - n.x * ww, p.y - n.y * ww, i === steps ? 1 : 0]);
  }
  return blob(left.concat(right), .7, ch._seed + 13);
}
function drawBottom(ctx, ch, front) {
  const C = ch.cfg.palette, P = ch.cfg.proportions, J = ch.joints, o = P.outline, p = ch.render, style = ch.cfg.style.bottom;
  const w = J.view === 'side' ? .72 : J.view === 'q' ? .88 : 1, W = P.waistW * w;
  if (style === 'skirt' || style === 'daster') return;      // digambar sebagai bagian atasan
  const f = style === 'trousers' ? .93 : p.pantLen > 0 ? p.pantLen * .62 : P.pantLen * .5;   // fraksi kurva kaki yang tertutup
  const waist = new Path2D();
  const c = Math.cos(J.lean * RAD), s = Math.sin(J.lean * RAD);
  const m = new DOMMatrix([c, s, -s, c, J.pelvis.x, J.pelvis.y]);
  waist.addPath(blob([[-W, -22, 1], [W, -22, 1], [W + 2, 16], [W * .55, 34], [0, 27], [-W * .55, 34], [-W - 2, 16]], 1, ch._seed + 11), m);
  const legs = ['legL', 'legR'].filter(k => (J.legs[k].cfg.z === 'front') === front).map(k => pantLegPath(ch, J.legs[k], f));
  if (!front) union(ctx, [waist].concat(legs), C.pants, o, C.outline);
  else legs.forEach(x => union(ctx, [x], C.pants, o, C.outline));
  if (!front) inTorso(ctx, J, () => line(ctx, [[6 * w, 4], [3 * w, 22], [8 * w, 36]], o * .6, C.outline));
}

function drawTop(ctx, ch) {
  const C = ch.cfg.palette, P = ch.cfg.proportions, J = ch.joints, o = P.outline, st = ch.cfg.style, T = J.T;
  const w = J.view === 'side' ? .72 : J.view === 'q' ? .88 : 1, back = J.view === 'back';
  inTorso(ctx, J, () => {          // leher
    const n = blob([[-14, -T - 34, 1], [14, -T - 34, 1], [14, -T + 8, 1], [-14, -T + 8, 1]], 0, 1);
    paint(ctx, n, C.skin, o, C.outline);
  });
  if (st.bottom === 'skirt' || st.bottom === 'daster') inTorso(ctx, J, () => {
    const L = st.bottom === 'daster' ? 150 : 105, h = P.hemW * w;
    paint(ctx, blob([[-h + 4, -30, 1], [h - 4, -30, 1], [h * 1.45, L, 1], [0, L + 12], [-h * 1.45, L, 1]], 1.5, ch._seed + 17),
      st.bottom === 'daster' ? C.shirt : C.pants, o * 1.7, C.outline);
    if (st.bottom === 'daster') for (let i = 0; i < 9; i++) dot(ctx, noise(i, 5) * h, 20 + (i % 4) * 30, 6, 6, C.shirtShade);
  });
  const tp = torsoPath(ch);
  inTorso(ctx, J, () => {
    paint(ctx, tp, C.shirt, o * 2, C.outline); ctx.fillStyle = C.shirt; ctx.fill(tp);
    ctx.lineWidth = o; ctx.strokeStyle = C.outline; ctx.stroke(tp);
    ctx.save(); ctx.clip(tp);      // cel shade sesuai arah cahaya
    const sx = -ch.lightX * ch.facing;
    dot(ctx, sx * (P.hemW * w + 22), -T * .35, 34, T * .75, C.shirtShade);
    line(ctx, [[-P.hemW * w, -4], [-8, 8], [P.hemW * w, -8]], 8, C.shirtShade);
    if (st.top === 'batik') for (let i = 0; i < 24; i++) { const x = ((i % 5) - 2) * 30 + ((i / 5 | 0) % 2) * 15, y = -T + 22 + (i / 5 | 0) * 33; dot(ctx, x, y, 8, 11, C.accent, .7); dot(ctx, x, y, 3, 3, C.shirt); }
    if (st.top === 'stripes') for (let y = -T + 40; y < 0; y += 34) line(ctx, [[-120, y], [120, y]], 11, C.accent);
    if (st.top === 'tank') for (const d of [-1, 1]) line(ctx, [[d * (P.shoulderW * w - 42), -T], [d * (P.shoulderW * w - 52), -T + 40], [d * (P.shoulderW * w + 10), -T + 62]], o, C.outline);
    ctx.restore(); ctx.lineWidth = o; ctx.strokeStyle = C.outline; ctx.stroke(tp);
    const cx = J.view === 'q' ? 10 : J.view === 'side' ? 14 : 0;
    if (!back && st.top === 'hoodie') { line(ctx, [[cx - 34, -T + 6], [cx, -T + 40], [cx + 34, -T + 6]], o, C.outline); line(ctx, [[cx - 10, -T + 32], [cx - 13, -T + 78]], 5, C.accent); line(ctx, [[cx + 10, -T + 32], [cx + 13, -T + 78]], 5, C.accent); line(ctx, [[-36, -48], [36, -48], [46, -12]], o * .8, C.outline); }
    else line(ctx, [[cx - 25 * w, -T + 3], [cx, -T + 22], [cx + 25 * w, -T + 3]], o * .8, C.outline);
    if (!back && (st.top === 'batik' || st.top === 'shirt')) { line(ctx, [[cx, -T + 14], [cx, 12]], o * .7, C.outline); for (let i = 1; i < 4; i++) dot(ctx, cx + 9, -T + 14 + i * 42, 4, 4, C.outline); }
    if (!back && st.top === 'tee') {
      const px = (J.view === 'side' ? 6 : 20) , py = -T * .66, pw = J.view === 'side' ? 22 : 30;
      paint(ctx, blob([[px, py, 1], [px + pw, py - 1, 1], [px + pw - 1, py + 28], [px + pw / 2, py + 40, 1], [px + 1, py + 29]], .5, 8), C.shirt, o * .65, C.outline);
    }
  });
}

function drawFace(ctx, ch, f, view) {
  const C = ch.cfg.palette, P = ch.cfg.proportions, rx = P.headRx, ry = P.headRy, o = P.outline, side = view === 'side';
  const fx = (view === 'q' ? .17 : side ? .55 : 0) * rx, fy = ch.render.head.tilt * ry * .16;
  const eyeGap = (view === 'q' ? .29 : .33) * rx, eyes = side ? [[fx + .02 * rx, 1]] : [[fx - eyeGap, 0], [fx + eyeGap, 1]];
  const ey = .08 * ry + fy;
  for (const [x, i] of eyes) {
    const s = f.eyeSize, lid = i ? f.lidR : f.lidL, flip = i ? 1 : -1;
    const lx = x + f.lookX * 6, ly = ey + f.lookY * 6;
    if (f.eye === 'happy' || f.eye === 'closed') line(ctx, f.eye === 'happy' ? [[x - 20, ey + 6], [x, ey - 18], [x + 20, ey + 6]] : [[x - 19, ey], [x, ey + 7], [x + 19, ey]], o * 1.05, C.outline);
    else if (f.eye === 'wide') { const e = blob(ellipsePts(x, ey, 27 * s, 29 * s, 12), .7, i + 2); paint(ctx, e, '#fff', o * .9, C.outline); dot(ctx, lx, ly, 6, 6, C.outline); }
    else if (f.eye === 'heart') { const h = new Path2D(); h.moveTo(x, ey + 22); h.bezierCurveTo(x - 38, ey - 2, x - 18, ey - 34, x, ey - 10); h.bezierCurveTo(x + 18, ey - 34, x + 38, ey - 2, x, ey + 22); paint(ctx, h, C.shoeRed, o * .7, C.outline); }
    else if (f.eye === 'spiral') { dot(ctx, x, ey, 28, 28, '#fff'); ctx.beginPath(); for (let a = 0; a < 15; a += .25) { const r = a * 1.85; ctx.lineTo(x + Math.cos(a + ch.time * 7 * flip) * r, ey + Math.sin(a + ch.time * 7 * flip) * r); } ctx.lineWidth = 4.5; ctx.strokeStyle = C.outline; ctx.stroke(); }
    else {
      const w = 12.5 * s, h = 16 * s;
      ctx.save(); const cut = ly - h + lid * h * 2 * .72;
      ctx.beginPath(); ctx.rect(lx - 40, cut, 80, 80); ctx.clip(); dot(ctx, lx, ly, w, h, C.outline); ctx.restore();
      if (lid > .08) line(ctx, [[x - 24 * flip * -1 - 0, cut + 2 + (i ? 1 : -1) * 1], [x + 24 * -1 * flip, cut - 1]], o, C.outline);
    }
    if (!side || i) {
      const inner = i ? -1 : 1, by = -.25 * ry + fy + f.browY * ry - (i ? f.browAsym : 0) * ry;
      const dy = Math.tan(f.browAng * RAD) * 20;
      line(ctx, [[x - inner * 22, by - dy * .5], [x, by - 5 - dy * .1], [x + inner * 20, by + dy]], o * 1.1, C.outline);
    }
  }
  // mulut
  const mx = side ? .64 * rx : fx + (view === 'q' ? .02 * rx : 0), my = .46 * ry + fy;
  const hw = 36 * f.mouthW * (side ? .55 : 1), sm = f.smile * 17, sk = f.skew * 11;
  if (f.mouthType === 'wavy') line(ctx, [[mx - 26, my], [mx - 17, my - 8], [mx - 8, my + 2], [mx + 1, my - 8], [mx + 10, my + 2], [mx + 19, my - 7], [mx + 26, my]], o, C.outline);
  else if (f.mouthOpen < .08) line(ctx, [[mx - hw, my - sm * .35 + sk * .4], [mx, my + sm + sk * .3], [mx + hw, my - sm * .6 - sk]], o * 1.05, C.outline);
  else {
    const h = 8 + f.mouthOpen * 40, w = lerp(hw, hw * .55, f.round);
    const top = my - h * (.18 + .3 * f.round) - f.smile * 3, bot = my + h * (.7 + .1 * f.round);
    const m = new Path2D(), cy = top - sm * .5;
    m.moveTo(mx - w, cy);
    m.bezierCurveTo(mx - w * .5, top - f.round * h * .35 + sm * .2, mx + w * .5, top - f.round * h * .35 + sm * .2, mx + w, cy);
    m.bezierCurveTo(mx + w * (1 - .1 * f.round), bot, mx - w * (1 - .1 * f.round), bot, mx - w, cy);
    m.closePath();
    paint(ctx, m, C.mouth, 0);
    ctx.save(); ctx.clip(m);
    if (f.mouthOpen > .3) dot(ctx, mx, bot - h * .12, w * .72, h * .36, C.tongue);
    if (f.mouthType === 'teeth' || f.mouthType === 'fv') { ctx.fillStyle = '#fff'; ctx.fillRect(mx - w, top - 12, w * 2, 19); }
    if (f.mouthType === 'tongue') dot(ctx, mx, top + 6, w * .35, 9, C.tongue);
    ctx.restore(); ctx.lineWidth = o * .9; ctx.strokeStyle = C.outline; ctx.stroke(m);
  }
  if (f.blush) for (const [x, i] of eyes) dot(ctx, x + (i ? 24 : -24), ey + 38, 23, 11, C.blush);
  if (f.tears) for (const [x] of eyes) { const k = Math.sin(ch.time * 9) * 3; line(ctx, [[x + 4, ey + 20], [x + 14 + k, ey + 55], [x + 6, ry * .93]], 15, C.tear); }
  if (f.sweat) { const x = (side ? .1 : .68) * rx, y = -.06 * ry + (ch.time * 18 % 14); paint(ctx, blob([[x, y - 24, 1], [x + 11, y + 2], [x, y + 11], [x - 11, y + 2]], 0, 1), C.tear, 4, C.outline); }
}

/* Rambut Raka — dijiplak dari character sheet, koordinat ternormalisasi radius kepala. */
const RAKA_HAIR = {
  front: [[-1.2,.28],[-1.23,.02],[-1.44,-.04],[-1.24,-.3],[-1.15,-.56],[-1.36,-.82],[-1.06,-.8],[-1.1,-1.07],[-.95,-1.25],[-.9,-1.12],[-.54,-1.3],[-.4,-1.46],[-.2,-1.39],[.12,-1.38],[.34,-1.54],[.5,-1.32],[.56,-1.17],[.93,-1.25],[.8,-1.08],[1.04,-.9],[1.15,-.66],[1.3,-.46],[1.12,-.46],[1.17,-.28],[1.22,-.04],[1.07,-.14],[.98,.02],[.93,-.12],[.85,-.02],[.74,-.3],[.45,-.58],[.36,-.45],[.3,-.64],[-.03,-.31],[.06,-.5],[-.4,-.25],[-.31,-.46],[-.83,-.12],[-.76,-.32],[-.98,-.03],[-1.0,.18],[-1.08,.12]],
  side: [[.9,-.5],[.99,-.8],[.74,-.98],[.77,-1.17],[.42,-1.15],[.34,-1.43],[.1,-1.27],[-.3,-1.45],[-.34,-1.25],[-.74,-1.3],[-.72,-1.07],[-1.12,-.98],[-.98,-.76],[-1.28,-.5],[-1.07,-.34],[-1.3,-.02],[-1.02,0],[-1.12,.34],[-.88,.28],[-.84,.62],[-.6,.44],[-.4,.7],[-.28,.3],[-.02,.46],[0,.05],[.2,.2],[.16,-.24],[.46,-.14],[.42,-.46],[.72,-.28],[.68,-.56]],
  back: [[0,-1.36],[.2,-1.22],[.46,-1.36],[.54,-1.13],[.92,-1.14],[.9,-.88],[1.22,-.74],[1.04,-.52],[1.28,-.26],[1.07,-.1],[1.2,.26],[.96,.24],[.98,.62],[.7,.55],[.64,.9],[.4,.76],[.24,1.04],[.02,.86],[-.2,1.05],[-.38,.8],[-.68,.9],[-.68,.58],[-1.0,.58],[-.94,.24],[-1.22,.18],[-1.06,-.14],[-1.3,-.4],[-1.04,-.55],[-1.2,-.86],[-.88,-.9],[-.84,-1.18],[-.5,-1.12],[-.42,-1.37],[-.16,-1.2]]
};
function hairPath(ch, norm, curl, shift) {
  const P = ch.cfg.proportions, lag = ch.joints.hairLag;
  return spiky(norm.map(([x, y], i) => {
    const free = clamp(Math.hypot(x, y) - .85, 0, 1);         // follow-through hanya di ujung
    return [x * P.headRx + (shift || 0) - lag.x * free * 1.5 + noise(i, ch._seed) * 1.2, y * P.headRy - lag.y * free * 1.5 + noise(i + 9, ch._seed) * 1.2];
  }), curl === undefined ? .07 : curl);
}
PARTS.hair.raka = {
  front(ctx, ch, view) {
    const C = ch.cfg.palette, o = ch.cfg.proportions.outline;
    const key = view === 'back' ? 'back' : view === 'side' ? 'side' : 'front';
    paint(ctx, hairPath(ch, RAKA_HAIR[key], key === 'front' ? .06 : .09, view === 'q' ? 6 : 0), C.hair, o, C.outline);
  }
};

function drawHead(ctx, ch) {
  const C = ch.cfg.palette, P = ch.cfg.proportions, J = ch.joints, p = ch.render, o = P.outline, view = J.view;
  const hair = PARTS.hair[ch.cfg.style.hair], acc = (ch.cfg.style.accessories || []).map(a => PARTS.accessory[a]).filter(Boolean);
  ctx.save(); ctx.translate(J.head.x, J.head.y); ctx.rotate(J.headRot * RAD);
  const hs = p.head.scale; ctx.scale(hs, hs);
  if (hair && hair.back) hair.back(ctx, ch, view);
  const head = blob(ellipsePts(0, 0, P.headRx, P.headRy, 16), 1.5, ch._seed + 1);
  paint(ctx, head, C.skin, 0);
  ctx.save(); ctx.clip(head);
  const lx = ch.lightX * ch.facing;
  const sh = new Path2D(); sh.rect(-200, -200, 400, 400); sh.ellipse(lx * 15, -9, P.headRx, P.headRy, 0, 0, Math.PI * 2);
  ctx.fillStyle = C.skinShade; ctx.fill(sh, 'evenodd');
  ctx.restore();
  ctx.lineWidth = o * 1.1; ctx.strokeStyle = C.outline; ctx.stroke(head);
  if (view !== 'back') drawFace(ctx, ch, p.face, view);
  acc.forEach(a => a.face && a.face(ctx, ch, view));
  if (hair && hair.front) hair.front(ctx, ch, view);
  acc.forEach(a => a.head && a.head(ctx, ch, view));
  if (p.face.mark) { ctx.save(); ctx.scale(ch.facing, 1); ctx.font = '900 92px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 12; ctx.strokeStyle = '#fff'; ctx.fillStyle = C.outline; const mx = ch.facing * P.headRx * 1.34; ctx.strokeText(p.face.mark, mx, -P.headRy * .7); ctx.fillText(p.face.mark, mx, -P.headRy * .7); ctx.restore(); }
  ctx.restore();
}

function drawCharacter(ctx, ch) {
  const J = ch.joints; if (!J) return;
  const C = ch.cfg.palette, P = ch.cfg.proportions, p = ch.render, st = ch.cfg.style;
  ch._seed = ch.seed + (ch.boil ? Math.floor(ch.time * 8) % 3 * 31 : 0);
  const s = ch.worldScale;
  ctx.save();
  ctx.translate(ch.x, ch.originY()); ctx.scale(s * ch.facing, s);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (p.rootRot) { ctx.translate(0, J.pelvis.y); ctx.rotate(p.rootRot * RAD); ctx.translate(0, -J.pelvis.y); }
  const acc = (st.accessories || []).map(a => PARTS.accessory[a]).filter(Boolean);
  const arms = Object.values(J.arms), legs = Object.values(J.legs);
  const limbW = P.limbW, armW = P.armW || limbW;
  const fullArm = a => {
    if (st.longSleeve) { drawLimb(ctx, a, armW + P.outline * 2.2, C.outline); drawLimb(ctx, a, armW + 3, C.shirt); }
    else drawLimb(ctx, a, armW, C.limb);
    drawHand(ctx, ch, a);
  };
  const sleeve = a => { if (st.top !== 'tank') paint(ctx, sleevePath(ch, a), C.shirt, P.outline, C.outline); };
  acc.forEach(a => a.behind && inTorso(ctx, J, () => a.behind(ctx, ch, J.view)));
  const turned = J.view === 'q' || J.view === 'side';      // sleeve sisi jauh tersembunyi di balik torso
  arms.filter(a => a.cfg.z === 'back').forEach(a => { fullArm(a); if (turned) sleeve(a); });
  const backLegs = legs.filter(l => l.cfg.z !== 'front'), frontLegs = legs.filter(l => l.cfg.z === 'front');
  backLegs.forEach(l => { drawLimb(ctx, l, limbW * 1.04, C.limb); drawShoe(ctx, ch, l); });
  drawBottom(ctx, ch, false);
  drawTop(ctx, ch);
  acc.forEach(a => a.body && inTorso(ctx, J, () => a.body(ctx, ch, J.view)));
  if (!turned) arms.filter(a => a.cfg.z === 'back').forEach(sleeve);
  frontLegs.forEach(l => drawLimb(ctx, l, limbW * 1.04, C.limb));
  if (frontLegs.length) drawBottom(ctx, ch, true);
  frontLegs.forEach(l => drawShoe(ctx, ch, l));
  arms.filter(a => a.cfg.z === 'front').forEach(a => { fullArm(a); sleeve(a); });
  drawHead(ctx, ch);
  arms.filter(a => a.cfg.z === 'top').forEach(a => { sleeve(a); fullArm(a); });
  ctx.restore();
}

/* Bayangan kontak mengikuti kaki + pinggul, miring sesuai tanah & arah cahaya. */
function drawShadow(ctx, ch) {
  const J = ch.joints; if (!J) return;
  const s = ch.worldScale, color = ch.cfg.palette.shadow;
  const blobAt = (lx, rx, ry, alpha) => {
    const w = ch.toWorld(V(lx, 0)), base = ch.groundY - ch.depth * 120;
    const y = base + ch.terrain(w.x), a = Math.atan2(ch.terrain(w.x + 20) - ch.terrain(w.x - 20), 40);
    ctx.save(); ctx.globalAlpha = alpha; dot(ctx, w.x - ch.lightX * 14 * s, y + 2, rx * s, ry * s, color, Math.abs(a) < .6 ? a : 0); ctx.restore();
  };
  blobAt(J.pelvis.x, 128, 19, .65);
  for (const l of Object.values(J.legs)) {
    const h = ch.groundAt(l.end.x) - l.end.y - ch.cfg.proportions.ankleH;
    const k = clamp(1 - h / 140, 0, 1);
    if (k > 0) blobAt(l.end.x + 18, 62 * (.5 + k * .5), 11, k);
  }
}
function drawSkeleton(ctx, ch) {
  const J = ch.joints, W = p => ch.toWorld(p);
  const seg = (a, b) => { const A = W(a), B = W(b); line(ctx, [[A.x, A.y], [B.x, B.y]], 2, '#2f7bff'); };
  const pt = (p, c) => { const A = W(p); dot(ctx, A.x, A.y, 4.5, 4.5, c || '#ff2fa8'); };
  seg(J.pelvis, J.neck); seg(J.neck, J.head);
  for (const l of [...Object.values(J.arms), ...Object.values(J.legs)]) { seg(l.root, l.joint); seg(l.joint, l.end); pt(l.root); pt(l.joint); pt(l.end, '#ffb000'); }
  seg(J.arms.armL.root, J.arms.armR.root); seg(J.legs.legL.root, J.legs.legR.root);
  pt(J.pelvis, '#00b894'); pt(J.neck); pt(J.head, '#00b894');
}
Object.assign(UG, { PARTS, drawCharacter, drawShadow, drawSkeleton,
  draw: { blob, ellipsePts, spiky, paint, union, line, dot, hairPath, inTorso } });
})(typeof window !== 'undefined' ? window.UG : globalThis.UG);
