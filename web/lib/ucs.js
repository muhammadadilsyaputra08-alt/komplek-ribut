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
/**
 * UCS — Universal Character Studio
 * Expanded Pose & Clip Library (v1.0)
 *
 * Load AFTER ucs_engine.js.
 * Extends UG.POSES and UG.CLIPS with a broad set of animation forms
 * suitable for cartoon / procedural characters (game, short-form video, education).
 *
 * Categories:
 *   - Idle & breath variants
 *   - Locomotion (walk, run, sneak, limp…)
 *   - Gestures & social
 *   - Emotion reactions
 *   - Action / combat-lite
 *   - Interaction & prop
 *   - Sit / rest / floor
 *   - Special / exaggerated
 */
(function (UG) {
'use strict';

if (!UG || !UG.POSES) {
  console.error('[UCS] ucs_engine.js must be loaded first');
  return;
}

const E = UG.EMOTIONS || {};

/* ═══════════════════════════════════════════════════════════
   ADDITIONAL STATIC POSES
   ═══════════════════════════════════════════════════════════ */
const EXTRA_POSES = {
  /* ——— Idle family ——— */
  idle_breath: { torso: { lean: 2 }, head: { rot: -3 }, armL: { x: 8, y: 150, bend: 1.1 }, armR: { x: -6, y: 148, bend: 1.1 } },
  idle_shift_weight: { legL: { x: -40 }, legR: { x: 95 }, pelvis: { x: 18 }, torso: { lean: 4 }, head: { rot: 5 } },
  idle_arms_cross: { armL: { x: 70, y: 40, ex: 20, ey: 90, ew: 1, z: 'front', hand: 'fist' },
                     armR: { x: -70, y: 35, ex: -15, ey: 85, ew: 1, z: 'front', hand: 'fist' },
                     face: { smile: -.1, lidL: .45, lidR: .45 } },
  idle_hands_behind: { armL: { x: -30, y: 40, z: 'back', bend: 1.3 }, armR: { x: 30, y: 40, z: 'back', bend: 1.3 },
                       torso: { lean: -4 }, head: { rot: 6 } },
  idle_look_around: { head: { rot: 18, tilt: .2 }, face: { lookX: .7, lidL: .4, lidR: .35 } },

  /* ——— Locomotion extremes (single key) ——— */
  walk_contact_L: { legL: { x: -95 }, legR: { x: 70, lift: 8 }, armR: { x: 40, y: 90 }, armL: { x: -35, y: 100 }, torso: { lean: 3 } },
  walk_pass: { legL: { x: 0, lift: 40 }, legR: { x: 0 }, armL: { x: 50, y: 70 }, armR: { x: -50, y: 80 }, pelvis: { h: .98 } },
  run_flight: { legL: { x: -80, lift: 90 }, legR: { x: 110, lift: 20 }, armL: { x: 90, y: -20, z: 'front' }, armR: { x: -70, y: 60 }, torso: { lean: 18 }, stretch: .06 },
  sneak: { pelvis: { h: .72 }, torso: { lean: 12 }, head: { rot: -8, y: 6 },
           armL: { x: 30, y: 60, bend: 1.1, z: 'front' }, armR: { x: -40, y: 70, bend: 1.1, z: 'front' },
           legL: { x: -50, lift: 12 }, legR: { x: 55, lift: 4 }, face: { lidL: .5, lidR: .45, smile: -.2 } },
  limp_R: { legR: { x: 30, lift: 35, bend: 1.1 }, legL: { x: -70 }, pelvis: { x: -12 }, torso: { lean: -6 },
            armR: { x: 20, y: 120 }, armL: { x: -10, y: 90 }, face: { smile: -.4, browAng: 8 } },

  /* ——— Gestures & social ——— */
  wave_both: { armL: { x: -130, y: -60, elbow: -1, hand: 'open', z: 'front' },
               armR: { x: 130, y: -60, elbow: 1, hand: 'open', z: 'front' }, face: { smile: .9, skew: .3 } },
  thumbs_up: { view: 'q', armR: { x: 90, y: -40, hand: 'fist', z: 'front', bend: .4 },
               face: { smile: .85, eye: 'happy' } },
  facepalm: { armR: { x: 20, y: -90, ex: 40, ey: -40, ew: 1, z: 'top', hand: 'open', bend: 1.1 },
              head: { rot: -18, y: 12 }, face: { lidL: .7, lidR: .7, smile: -.5, browY: .05 } },
  clap_ready: { armL: { x: 40, y: 30, z: 'front', hand: 'open' }, armR: { x: -40, y: 30, z: 'front', hand: 'open' } },
  beckon: { view: 'q', armR: { x: 120, y: 20, elbow: 1, hand: 'open', z: 'front', bend: .7 },
            head: { rot: 4 }, face: { smile: .4, lookX: .5 } },
  stop_hand: { armR: { x: 100, y: -30, hand: 'open', z: 'front', bend: .3 }, face: { browAng: 12, smile: -.3, lidL: .3, lidR: .3 } },
  peace: { view: 'q', armR: { x: 80, y: -50, hand: 'open', z: 'front' }, face: { smile: .7, eye: 'happy' } },
  salute: { armR: { x: 55, y: -145, ex: 90, ey: -60, ew: .9, z: 'top', hand: 'open', bend: 1.15 },
            head: { rot: -4 }, face: { smile: .2, lidL: .35, lidR: .35 } },
  bow: { torso: { lean: 42 }, head: { rot: 28, y: 18 }, pelvis: { h: .95 },
         armL: { x: 10, y: 160 }, armR: { x: -10, y: 160 }, face: { smile: .3, lookY: .6 } },
  nod_yes: { head: { rot: 12 }, face: { smile: .5 } },
  shake_no: { head: { rot: -14 }, face: { smile: -.2, lidL: .4, lidR: .4 } },

  /* ——— Emotion reactions ——— */
  celebrate: { armL: { x: -140, y: -90, hand: 'open', z: 'front', stretch: 1.2 },
               armR: { x: 140, y: -90, hand: 'open', z: 'front', stretch: 1.2 },
               legL: { x: -40, lift: 20 }, legR: { x: 50 }, pelvis: { h: 1.06 },
               stretch: .08, face: Object.assign({}, E.tertawa || {}, { mouthOpen: .95 }) },
  defeat: { torso: { lean: 28 }, head: { rot: 22, y: 20 }, pelvis: { h: .88 },
            armL: { x: 15, y: 170, bend: 1.3 }, armR: { x: -20, y: 165, bend: 1.3 },
            face: Object.assign({}, E.sedih || {}, { lidL: .55, lidR: .55 }) },
  scared_back: { stretch: .05, head: { scale: 1.15, y: -10 },
                 armL: { x: -130, y: 20, hand: 'open', z: 'front' }, armR: { x: 130, y: 20, hand: 'open', z: 'front' },
                 legL: { x: -90 }, legR: { x: 90 }, face: Object.assign({}, E.kaget || {}) },
  angry_stance: { legL: { x: -80 }, legR: { x: 80 }, torso: { lean: -6 },
                  armL: { x: -70, y: 50, bend: 1.2, hand: 'fist', z: 'front' },
                  armR: { x: 70, y: 50, bend: 1.2, hand: 'fist', z: 'front' },
                  face: Object.assign({}, E.marah || {}) },
  blush_shy: { armL: { x: 40, y: 80, z: 'front', hand: 'fist' }, armR: { x: -30, y: 90, z: 'front' },
               head: { rot: -12, tilt: .15 }, face: Object.assign({}, E.malu || {}) },
  laugh_hold: { armL: { x: 50, y: 40, z: 'front', hand: 'open' }, armR: { x: -20, y: -10, z: 'top', hand: 'open' },
                torso: { lean: 8 }, face: Object.assign({}, E.tertawa || {}) },

  /* ——— Action / combat-lite ——— */
  punch_R: { view: 'q', torso: { lean: -12 }, armR: { x: 180, y: -10, hand: 'fist', z: 'front', bend: .25, stretch: 1.15 },
             armL: { x: -40, y: 90, bend: 1.2, hand: 'fist' }, legR: { x: 70 }, legL: { x: -60 }, face: { browAng: 14, smile: -.4 } },
  punch_L: { view: 'q', torso: { lean: 10 }, armL: { x: -180, y: -10, hand: 'fist', z: 'front', bend: .25, stretch: 1.15 },
             armR: { x: 40, y: 90, bend: 1.2, hand: 'fist' }, legL: { x: -70 }, legR: { x: 55 } },
  kick_R: { legR: { x: 160, lift: 40, bend: .4, dir: 1 }, legL: { x: -40 }, torso: { lean: -18 },
            armL: { x: -80, y: 40, z: 'front' }, armR: { x: 30, y: 100 }, face: { browAng: 10 } },
  block: { armL: { x: 60, y: -40, z: 'front', hand: 'open', bend: .6 }, armR: { x: -50, y: -30, z: 'front', hand: 'open', bend: .5 },
           torso: { lean: -8 }, head: { rot: -6 }, face: { lidL: .25, lidR: .25, browAng: 8 } },
  dodge_L: { pelvis: { x: -50 }, torso: { lean: 20 }, head: { rot: 15 },
             legL: { x: -30, lift: 25 }, legR: { x: 40 }, armL: { x: -90, y: 30 }, armR: { x: 60, y: 80 } },
  jump_apex: { pelvis: { h: 1.15 }, legL: { x: -30, lift: 80 }, legR: { x: 35, lift: 70 },
               armL: { x: -100, y: -60, hand: 'open' }, armR: { x: 100, y: -60, hand: 'open' },
               stretch: .1, face: { mouthOpen: .6, eye: 'wide' } },
  jump_land: { squash: .22, pelvis: { h: .78 }, legL: { x: -55, bend: 1.3 }, legR: { x: 55, bend: 1.3 },
               armL: { x: -40, y: 100 }, armR: { x: 40, y: 100 }, head: { y: 12 }, face: { lidL: .5, lidR: .5 } },
  crouch: { pelvis: { h: .55 }, legL: { x: -45, bend: 1.4 }, legR: { x: 45, bend: 1.4 },
            armL: { x: 20, y: 80, z: 'front' }, armR: { x: -20, y: 80, z: 'front' }, torso: { lean: 8 } },

  /* ——— Sit / rest / floor ——— */
  sit_chair: { pelvis: { h: .42 }, legL: { x: -35, bend: 1.35 }, legR: { x: 40, bend: 1.35 },
               armL: { x: 25, y: 70, z: 'front' }, armR: { x: -20, y: 75, z: 'front' }, torso: { lean: 4 } },
  sit_floor: { pelvis: { h: .18 }, legL: { x: 60, lift: 10, ex: -80, ey: 40, ew: 1, bend: .95, z: 'front' },
               legR: { x: -55, lift: 8, ex: 85, ey: 35, ew: 1, bend: .95, z: 'front' },
               armL: { x: 30, y: 110 }, armR: { x: -25, y: 105 } },
  lie_back: { view: 'q', torso: { lean: -70 }, pelvis: { h: .12, x: -20 }, head: { rot: -15 },
              armL: { x: -90, y: -40, hand: 'open' }, armR: { x: 100, y: -30, hand: 'open' },
              legL: { x: 40, lift: 20 }, legR: { x: 90, lift: 10 } },
  sleep_sit: { pelvis: { h: .4 }, head: { rot: 28, y: 25 }, armR: { x: 10, y: -30, z: 'top', hand: 'open' },
               armL: { x: 40, y: 90 }, face: { lidL: .95, lidR: .95, mouthOpen: .15 } },

  /* ——— Interaction / prop ——— */
  hold_phone: { view: 'q', armR: { x: 55, y: -55, ex: 70, ey: 10, ew: .8, z: 'front', hand: 'fist' },
                head: { rot: -8, tilt: .1 }, face: { lookY: -.4, smile: .2 } },
  drink: { armR: { x: 40, y: -95, z: 'top', hand: 'fist', bend: 1.1 }, head: { rot: -12, tilt: .15 },
           face: { mouthOpen: .5, smile: 0 } },
  carry_box: { armL: { x: 50, y: 40, bend: 1.1, hand: 'fist', z: 'front' }, armR: { x: -50, y: 40, bend: 1.1, hand: 'fist', z: 'front' },
               torso: { lean: 6 }, legL: { x: -50 }, legR: { x: 55 } },
  push: { torso: { lean: -22 }, armL: { x: 100, y: 20, hand: 'open', z: 'front', bend: .4 },
          armR: { x: 90, y: 30, hand: 'open', z: 'front', bend: .5 }, legL: { x: -70 }, legR: { x: 80, lift: 5 } },
  pull: { torso: { lean: 15 }, armL: { x: -110, y: 10, hand: 'fist', z: 'front' }, armR: { x: -100, y: 20, hand: 'fist', z: 'front' },
          legL: { x: -40, lift: 8 }, legR: { x: 60 } },
  present: { view: 'q', armR: { x: 140, y: 30, hand: 'open', z: 'front', bend: .35 },
             armL: { x: -20, y: 100 }, head: { rot: 4 }, face: { smile: .6, eye: 'happy' } },

  /* ——— Special / exaggerated ——— */
  power_up: { stretch: .15, head: { scale: 1.2, y: -18 }, armL: { x: -160, y: -80, hand: 'open', stretch: 1.3 },
              armR: { x: 160, y: -80, hand: 'open', stretch: 1.3 }, legL: { x: -70 }, legR: { x: 70 },
              face: { eye: 'wide', mouthOpen: .8, browY: -.1 } },
  dizzy: { head: { rot: 8, tilt: .4 }, armL: { x: -60, y: 60 }, armR: { x: 70, y: 50 },
           face: Object.assign({}, E.pusing || {}) },
  freeze: { armL: { x: -90, y: -20, hand: 'open' }, armR: { x: 95, y: -15, hand: 'open' },
            legL: { x: -60 }, legR: { x: 65 }, face: { eye: 'wide', mouthOpen: .4, lidL: .15, lidR: .15 } },
  dance_hip: { pelvis: { x: 25 }, torso: { lean: -8 }, armL: { x: -80, y: 20, z: 'front' }, armR: { x: 90, y: -30, z: 'front' },
               legL: { x: -40 }, legR: { x: 50, lift: 15 }, face: { smile: .8, skew: .3 } },
  stretch_arms_up: { armL: { x: -40, y: -170, hand: 'open', z: 'front', stretch: 1.25 },
                     armR: { x: 40, y: -170, hand: 'open', z: 'front', stretch: 1.25 },
                     head: { rot: -20 }, torso: { lean: -8 }, stretch: .08, face: { mouthOpen: .7 } }
};

/* Merge into UG.POSES (do not overwrite existing keys) */
Object.keys(EXTRA_POSES).forEach(k => {
  if (!UG.POSES[k]) UG.POSES[k] = EXTRA_POSES[k];
});

/* ═══════════════════════════════════════════════════════════
   ADDITIONAL CLIPS (timed animation sequences)
   ═══════════════════════════════════════════════════════════ */
const EXTRA_CLIPS = {
  /* Locomotion helpers (single-cycle friendly) */
  idle_breathe: {
    dur: 3.0, loop: true,
    keys: [
      [0, 'idle'],
      [.8, 'idle_breath', 'inOut'],
      [1.6, { torso: { lean: -1 }, head: { rot: 2 }, armL: { x: -4, y: 155 }, armR: { x: 6, y: 152 } }, 'inOut'],
      [2.4, 'idle_breath', 'inOut'],
      [3.0, 'idle']
    ]
  },
  look_around: {
    dur: 2.8, loop: false,
    keys: [
      [0, {}],
      [.4, { head: { rot: 16 }, face: { lookX: .6 } }, 'out'],
      [1.1, { head: { rot: -18 }, face: { lookX: -.7 } }, 'inOut'],
      [1.9, { head: { rot: 8 }, face: { lookX: .3 } }],
      [2.8, {}]
    ]
  },
  sneak_cycle: {
    dur: 1.4, loop: true,
    keys: [
      [0, 'sneak'],
      [.35, { legL: { x: 40, lift: 18 }, legR: { x: -35, lift: 4 }, pelvis: { x: -8 }, armR: { x: 25, y: 55 } }],
      [.7, { legL: { x: -45, lift: 6 }, legR: { x: 50, lift: 16 }, pelvis: { x: 10 }, armL: { x: -30, y: 50 } }],
      [1.05, { legL: { x: 30, lift: 14 }, legR: { x: -40 }, pelvis: { x: -6 } }],
      [1.4, 'sneak']
    ]
  },

  /* Gestures */
  wave_friendly: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.2, { armR: { x: 90, y: -40, hand: 'open', z: 'front' }, face: { smile: .6 } }],
      [.45, { armR: { x: 140, y: -70, elbow: 1, hand: 'open', z: 'front', wrist: 20 }, face: { smile: .85 } }, 'overshoot'],
      [.7, { armR: { x: 100, y: -50, hand: 'open', z: 'front' } }],
      [.95, { armR: { x: 145, y: -75, elbow: 1, hand: 'open', z: 'front', wrist: 25 } }],
      [1.3, { armR: { x: 80, y: -30, hand: 'open' } }],
      [1.6, {}]
    ]
  },
  thumbs_up_show: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.25, { armR: { x: 50, y: 40, hand: 'fist', z: 'front' } }],
      [.5, 'thumbs_up', 'overshoot'],
      [1.1, 'thumbs_up'],
      [1.4, {}]
    ]
  },
  facepalm_react: {
    dur: 1.8, loop: false,
    keys: [
      [0, {}],
      [.3, { armR: { x: 40, y: -40, z: 'front' }, head: { rot: -6 } }],
      [.55, 'facepalm', 'out'],
      [1.3, 'facepalm'],
      [1.8, {}]
    ]
  },
  bow_polite: {
    dur: 2.0, loop: false,
    keys: [
      [0, {}],
      [.4, { torso: { lean: 20 }, head: { rot: 12 } }, 'out'],
      [.8, 'bow', 'inOut'],
      [1.4, 'bow'],
      [2.0, {}, 'elastic']
    ]
  },
  salute_formal: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.25, { armR: { x: 40, y: -60, z: 'front' } }],
      [.5, 'salute', 'overshoot'],
      [1.2, 'salute'],
      [1.6, {}]
    ]
  },
  clap_once: {
    dur: 1.0, loop: false,
    keys: [
      [0, 'clap_ready'],
      [.25, { armL: { x: 15, y: 20, z: 'front' }, armR: { x: -15, y: 20, z: 'front' } }, 'out'],
      [.4, { armL: { x: 5, y: 25 }, armR: { x: -5, y: 25 }, face: { smile: .5 } }],
      [.7, 'clap_ready'],
      [1.0, {}]
    ]
  },

  /* Emotion sequences */
  celebrate_jump: {
    dur: 1.8, loop: false,
    keys: [
      [0, {}],
      [.2, { squash: .15, pelvis: { h: .85 } }, 'out'],
      [.45, 'jump_apex', 'overshoot'],
      [.7, 'celebrate'],
      [1.1, 'celebrate'],
      [1.4, { armL: { x: -80, y: -40 }, armR: { x: 80, y: -40 }, pelvis: { h: 1.0 } }],
      [1.8, {}]
    ]
  },
  scare_react: {
    dur: 1.5, loop: false,
    keys: [
      [0, {}],
      [.12, { squash: .12, face: 'kaget' }, 'out'],
      [.35, 'scared_back', 'overshoot'],
      [1.0, 'scared_back'],
      [1.5, { face: 'kaget' }]
    ]
  },
  angry_burst: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.2, { squash: .1 }],
      [.45, 'angry_stance', 'overshoot'],
      [1.0, 'angry_stance'],
      [1.4, {}]
    ]
  },
  shy_turn: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.4, 'blush_shy', 'out'],
      [1.1, 'blush_shy'],
      [1.6, {}]
    ]
  },

  /* Action */
  punch_combo: {
    dur: 1.5, loop: false,
    keys: [
      [0, {}],
      [.2, { armR: { x: -30, y: 60, hand: 'fist' }, torso: { lean: 6 } }],
      [.4, 'punch_R', 'out'],
      [.7, { armR: { x: 40, y: 80 }, armL: { x: -30, y: 50, hand: 'fist' } }],
      [.95, 'punch_L', 'out'],
      [1.3, { armL: { x: 20, y: 90 }, armR: { x: -10, y: 90 } }],
      [1.5, {}]
    ]
  },
  kick_front: {
    dur: 1.2, loop: false,
    keys: [
      [0, {}],
      [.2, { legR: { x: 20, lift: 30 }, torso: { lean: -8 } }],
      [.45, 'kick_R', 'overshoot'],
      [.85, { legR: { x: 40, lift: 10 } }],
      [1.2, {}]
    ]
  },
  jump_full: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.25, 'crouch', 'out'],
      [.4, { stretch: .12, pelvis: { h: 1.2 }, legL: { x: -20, lift: 40 }, legR: { x: 25, lift: 35 } }, 'out'],
      [.7, 'jump_apex'],
      [1.05, { pelvis: { h: .95 }, legL: { x: -40, lift: 20 }, legR: { x: 40, lift: 15 } }],
      [1.25, 'jump_land', 'out'],
      [1.6, {}, 'elastic']
    ]
  },
  block_hold: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.25, 'block', 'out'],
      [1.0, 'block'],
      [1.4, {}]
    ]
  },

  /* Rest / transition */
  sit_down: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.35, { pelvis: { h: .7 }, legL: { x: -40, bend: 1.1 }, legR: { x: 40, bend: 1.1 } }, 'out'],
      [.7, 'sit_chair', 'inOut'],
      [1.4, 'sit_chair']
    ]
  },
  stand_up: {
    dur: 1.3, loop: false,
    keys: [
      [0, 'sit_chair'],
      [.4, { pelvis: { h: .65 }, armL: { x: 30, y: 60 }, armR: { x: -25, y: 60 } }, 'out'],
      [.8, { pelvis: { h: .9 } }],
      [1.3, {}]
    ]
  },
  lie_down: {
    dur: 1.8, loop: false,
    keys: [
      [0, {}],
      [.4, { torso: { lean: -25 }, pelvis: { h: .5 } }, 'out'],
      [.9, 'lie_back', 'inOut'],
      [1.8, 'lie_back']
    ]
  },

  /* Interaction */
  phone_check: {
    dur: 2.2, loop: false,
    keys: [
      [0, {}],
      [.35, { armR: { x: 40, y: 20, hand: 'fist', z: 'front' } }],
      [.6, 'hold_phone', 'out'],
      [1.6, 'hold_phone'],
      [2.2, {}]
    ]
  },
  present_item: {
    dur: 1.5, loop: false,
    keys: [
      [0, {}],
      [.3, { armR: { x: 60, y: 40, hand: 'open', z: 'front' } }],
      [.55, 'present', 'overshoot'],
      [1.1, 'present'],
      [1.5, {}]
    ]
  },
  stretch_wake: {
    dur: 2.4, loop: false,
    keys: [
      [0, {}],
      [.4, { squash: .1 }],
      [.9, 'stretch_arms_up', 'overshoot'],
      [1.6, 'stretch_arms_up'],
      [2.0, { armL: { x: -60, y: -40 }, armR: { x: 60, y: -40 } }],
      [2.4, {}, 'elastic']
    ]
  },
  dance_step: {
    dur: 1.6, loop: true,
    keys: [
      [0, 'dance_hip'],
      [.4, { pelvis: { x: -22 }, armL: { x: 70, y: -20 }, armR: { x: -80, y: 30 }, legL: { x: 30, lift: 12 }, legR: { x: -35 } }],
      [.8, 'dance_hip'],
      [1.2, { pelvis: { x: -18 }, armR: { x: 60, y: 10 }, legR: { x: 40, lift: 18 } }],
      [1.6, 'dance_hip']
    ]
  }
};

/* Merge clips */
Object.keys(EXTRA_CLIPS).forEach(k => {
  if (!UG.CLIPS[k]) UG.CLIPS[k] = EXTRA_CLIPS[k];
});

/* ═══════════════════════════════════════════════════════════
   Pose catalog metadata (for studio UI & pack export)
   ═══════════════════════════════════════════════════════════ */
UG.POSE_CATALOG = {
  idle:          ['idle', 'santai', 'idle_breath', 'idle_shift_weight', 'idle_arms_cross', 'idle_hands_behind', 'idle_look_around'],
  locomotion:    ['walk_contact_L', 'walk_pass', 'run_flight', 'sneak', 'limp_R'],
  gesture:       ['wave', 'wave_both', 'point', 'thumbs_up', 'facepalm', 'clap_ready', 'beckon', 'stop_hand', 'peace', 'salute', 'bow', 'shrug', 'scratch_head', 'think'],
  emotion:       ['shock', 'celebrate', 'defeat', 'scared_back', 'angry_stance', 'blush_shy', 'laugh_hold'],
  action:        ['punch_R', 'punch_L', 'kick_R', 'block', 'dodge_L', 'jump_apex', 'jump_land', 'crouch'],
  rest:          ['sit_cross_legged', 'sit_chair', 'sit_floor', 'lie_back', 'sleep_sit'],
  interact:      ['hold', 'hold_phone', 'drink', 'carry_box', 'push', 'pull', 'present'],
  special:       ['fall_exaggerated', 'power_up', 'dizzy', 'freeze', 'dance_hip', 'stretch_arms_up', 'stretch_body']
};

UG.CLIP_CATALOG = {
  idle:       ['idle_breathe', 'look_around'],
  locomotion: ['sneak_cycle'],
  gesture:    ['wave_friendly', 'thumbs_up_show', 'facepalm_react', 'bow_polite', 'salute_formal', 'clap_once', 'talk', 'wave', 'scratch_head', 'point', 'shrug'],
  emotion:    ['celebrate_jump', 'scare_react', 'angry_burst', 'shy_turn', 'shock'],
  action:     ['punch_combo', 'kick_front', 'jump_full', 'block_hold', 'fall_exaggerated'],
  rest:       ['sit_down', 'stand_up', 'lie_down'],
  interact:   ['phone_check', 'present_item', 'stretch_wake'],
  special:    ['dance_step', 'stretch_body']
};

/** Helper: list all available pose / clip names */
UG.listPoses = () => Object.keys(UG.POSES);
UG.listClips = () => Object.keys(UG.CLIPS);
UG.listCatalog = () => ({ poses: UG.POSE_CATALOG, clips: UG.CLIP_CATALOG });

console.info('[UCS] Expanded poses & clips loaded. Total poses:', Object.keys(UG.POSES).length, '| clips:', Object.keys(UG.CLIPS).length);
})(typeof window !== 'undefined' ? window.UG : globalThis.UG);
/**
 * UCS — Universal Character Registration
 * Load after ucs_engine.js (+ optional ucs_poses_expanded.js)
 *
 * Provides a clean data-driven way to register any character
 * from a JSON-compatible config without touching the engine core.
 *
 * Usage:
 *   UG.registerCharacter(configObject);
 *   const hero = UG.create('hero_id', { x: 600, groundY: 900, scale: 0.9 });
 */
(function (UG) {
'use strict';

if (!UG) { console.error('[UCS] engine missing'); return; }

UG.CAST = UG.CAST || {};

/**
 * Validate minimal character config shape.
 * Returns { ok: true } or { ok: false, errors: [...] }
 */
UG.validateConfig = function (cfg) {
  const errors = [];
  if (!cfg || typeof cfg !== 'object') return { ok: false, errors: ['config must be object'] };
  if (!cfg.id || typeof cfg.id !== 'string') errors.push('id (string) required');
  if (!cfg.palette || typeof cfg.palette !== 'object') errors.push('palette object required');
  if (!cfg.proportions || typeof cfg.proportions !== 'object') errors.push('proportions object required');
  if (!cfg.bones || typeof cfg.bones !== 'object') errors.push('bones object required');
  const reqPal = ['outline', 'skin', 'hair', 'shirt', 'pants'];
  reqPal.forEach(k => { if (!cfg.palette[k]) errors.push('palette.' + k + ' missing'); });
  return { ok: errors.length === 0, errors };
};

/**
 * Register a character config into UG.CAST.
 * Overwrites existing id of the same name.
 * Returns the registered config (or null on failure).
 */
UG.registerCharacter = function (cfg) {
  const v = UG.validateConfig(cfg);
  if (!v.ok) {
    console.warn('[UCS] registerCharacter failed:', v.errors);
    return null;
  }
  // Deep-ish clone so later mutation of source does not poison CAST
  const copy = JSON.parse(JSON.stringify(cfg));
  // Ensure sensible defaults
  copy.limits = copy.limits || (UG.RAKA_CONFIG && UG.RAKA_CONFIG.limits) || {};
  copy.pivots = copy.pivots || (UG.RAKA_CONFIG && UG.RAKA_CONFIG.pivots) || {};
  copy.style  = copy.style  || { hair: 'default', top: 'tee', bottom: 'shorts', shoes: 'default', accessories: [] };
  copy.status = copy.status || 'custom';
  copy.name   = copy.name   || copy.id;
  UG.CAST[copy.id] = copy;
  return copy;
};

/**
 * Register many characters from an array or map.
 */
UG.registerCast = function (listOrMap) {
  const out = [];
  if (Array.isArray(listOrMap)) {
    listOrMap.forEach(c => { const r = UG.registerCharacter(c); if (r) out.push(r.id); });
  } else if (listOrMap && typeof listOrMap === 'object') {
    Object.keys(listOrMap).forEach(k => {
      const c = Object.assign({ id: k }, listOrMap[k]);
      const r = UG.registerCharacter(c);
      if (r) out.push(r.id);
    });
  }
  return out;
};

/**
 * Ensure UG.create exists and is data-driven.
 * Prefer CAST lookup; fall back to RAKA_CONFIG for 'raka' or unknown.
 */
if (!UG.create) {
  UG.create = function (id, opt) {
    const cfg = (UG.CAST && UG.CAST[id]) || (id === 'raka' ? UG.RAKA_CONFIG : UG.RAKA_CONFIG);
    return new UG.Character(cfg, opt);
  };
} else {
  // Wrap existing create so CAST is always preferred when present
  const _orig = UG.create;
  UG.create = function (id, opt) {
    if (UG.CAST && UG.CAST[id]) return new UG.Character(UG.CAST[id], opt);
    return _orig(id, opt);
  };
}

/**
 * Build a minimal starter config from a few high-level choices.
 * Useful when the agent only has a brief description.
 */
UG.makeStarterConfig = function (opts) {
  opts = opts || {};
  const base = JSON.parse(JSON.stringify(UG.RAKA_CONFIG || {}));
  base.id = opts.id || 'char_' + Math.random().toString(36).slice(2, 8);
  base.name = opts.name || base.id;
  base.status = 'generated';
  if (opts.palette) Object.assign(base.palette, opts.palette);
  if (opts.proportions) Object.assign(base.proportions, opts.proportions);
  if (opts.bones) Object.assign(base.bones, opts.bones);
  if (opts.style) Object.assign(base.style, opts.style);
  if (opts.hair) base.style.hair = opts.hair;
  if (opts.top) base.style.top = opts.top;
  if (opts.bottom) base.style.bottom = opts.bottom;
  return base;
};

/**
 * Proportion presets (quick body types).
 */
UG.PROPORTION_PRESETS = {
  teen_slim:   { headRx: 110, headRy: 106, neck: 118, torso: 170, shoulderW: 46, hipW: 28, waistW: 54, hemW: 58, limbW: 15, hipHeight: 280, stanceW: 62 },
  adult_avg:   { headRx: 116, headRy: 112, neck: 125, torso: 185, shoulderW: 52, hipW: 33, waistW: 62, hemW: 66, limbW: 17, hipHeight: 298, stanceW: 70 },
  adult_tall:  { headRx: 112, headRy: 108, neck: 135, torso: 210, shoulderW: 54, hipW: 32, waistW: 60, hemW: 64, limbW: 16, hipHeight: 340, stanceW: 72 },
  adult_stocky:{ headRx: 120, headRy: 116, neck: 118, torso: 175, shoulderW: 62, hipW: 42, waistW: 78, hemW: 80, limbW: 20, hipHeight: 275, stanceW: 78 },
  child:       { headRx: 130, headRy: 126, neck: 90,  torso: 130, shoulderW: 42, hipW: 30, waistW: 55, hemW: 58, limbW: 16, hipHeight: 210, stanceW: 55 },
  elder:       { headRx: 114, headRy: 110, neck: 115, torso: 175, shoulderW: 50, hipW: 36, waistW: 70, hemW: 72, limbW: 16, hipHeight: 285, stanceW: 68 }
};

UG.applyProportionPreset = function (cfg, presetName) {
  const p = UG.PROPORTION_PRESETS[presetName];
  if (!p) return cfg;
  Object.assign(cfg.proportions, p);
  return cfg;
};

console.info('[UCS] Registration helpers ready. CAST size:', Object.keys(UG.CAST).length);
})(typeof window !== 'undefined' ? window.UG : globalThis.UG);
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
/**
 * KOMPLEK RIBUT — UCS Fight Clip Library (stage 06 Processing: Animation)
 * Memperluas UG.POSES & UG.CLIPS dengan animasi pertarungan.
 * Semua klip berdurasi dur=1 (ternormalisasi). Game memetakan frame-data ke waktu klip:
 *   FIGHT_MARKS[nama] = [tPukul, tAkhirAktif]  → startup→[0,tPukul], active→[tPukul,tAkhirAktif], recovery→[tAkhirAktif,1]
 * Klip reaksi / loop (marks null) dipetakan linear ke durasi state.
 */
(function (UG) {
'use strict';
if (!UG || !UG.POSES) { console.error('[fight clips] UCS missing'); return; }
const P = UG.POSES, C = UG.CLIPS;
const F = { browAng: 14, smile: -.5, lidL: .28, lidR: .28 };            // wajah tegang
const fist = { hand: 'fist', z: 'front' };

/* ───────── POSE DASAR TARUNG ───────── */
const POSE = {
  f_stanceA: { view: 'q', pelvis: { h: .93 }, torso: { lean: -4 }, legL: { x: -58, bend: 1.1 }, legR: { x: 62, bend: 1.1 },
    armL: Object.assign({ x: 62, y: 22, bend: 1.15 }, fist), armR: Object.assign({ x: 30, y: 34, bend: 1.2 }, fist), face: F },
  f_stanceB: { view: 'q', pelvis: { h: .9 }, torso: { lean: -6 }, legL: { x: -62, bend: 1.15 }, legR: { x: 66, bend: 1.15 },
    armL: Object.assign({ x: 56, y: 30, bend: 1.2 }, fist), armR: Object.assign({ x: 36, y: 26, bend: 1.15 }, fist), face: F },
  f_crouchA: { view: 'q', pelvis: { h: .58 }, torso: { lean: 4 }, legL: { x: -50, bend: 1.4 }, legR: { x: 54, bend: 1.4 },
    armL: Object.assign({ x: 60, y: 10, bend: 1.2 }, fist), armR: Object.assign({ x: 28, y: 30, bend: 1.2 }, fist), face: F },
  f_guard: { view: 'q', pelvis: { h: .92 }, torso: { lean: 4 }, legL: { x: -50, bend: 1.15 }, legR: { x: 52, bend: 1.15 },
    armL: { x: 62, y: -26, z: 'front', hand: 'open', bend: .7 }, armR: { x: 44, y: -4, z: 'front', hand: 'open', bend: .8 },
    head: { rot: -8, y: 10 }, face: { lidL: .22, lidR: .22, browAng: 10, smile: -.3 } },
  f_guard_low: { view: 'q', pelvis: { h: .56 }, torso: { lean: 8 }, legL: { x: -48, bend: 1.4 }, legR: { x: 50, bend: 1.4 },
    armL: { x: 60, y: 8, z: 'front', hand: 'open', bend: .7 }, armR: { x: 42, y: 40, z: 'front', hand: 'open', bend: .8 },
    head: { rot: -8, y: 14 }, face: { lidL: .22, lidR: .22, browAng: 10, smile: -.3 } },
  f_jump_up: { view: 'q', lift: 0, pelvis: { h: 1.12 }, stretch: .1, legL: { x: -22, lift: 60 }, legR: { x: 30, lift: 46 },
    armL: { x: -60, y: -80, hand: 'open', z: 'front' }, armR: { x: 70, y: -70, hand: 'open', z: 'front' }, face: { mouthOpen: .5, eye: 'wide' } },
  f_jump_down: { view: 'q', pelvis: { h: 1 }, legL: { x: -36, lift: 26 }, legR: { x: 40, lift: 18 }, stretch: .06,
    armL: { x: -80, y: -20, hand: 'open', z: 'front' }, armR: { x: 90, y: -10, hand: 'open', z: 'front' }, face: { mouthOpen: .3 } },
  f_land: { view: 'q', squash: .2, pelvis: { h: .8 }, legL: { x: -56, bend: 1.3 }, legR: { x: 56, bend: 1.3 },
    armL: { x: -40, y: 100 }, armR: { x: 40, y: 100 }, head: { y: 12 }, face: { lidL: .5, lidR: .5 } },
  /* serangan */
  f_windR: { view: 'q', torso: { lean: 8 }, armR: Object.assign({ x: -34, y: 50, bend: 1.3 }, fist), armL: Object.assign({ x: 70, y: 12, bend: 1.1 }, fist),
    legL: { x: -58 }, legR: { x: 62 }, face: F },
  f_hay_wind: { view: 'q', torso: { lean: 18 }, pelvis: { h: .88 }, armR: Object.assign({ x: -70, y: -90, bend: 1.2 }, fist),
    armL: Object.assign({ x: 50, y: 20, bend: 1.1 }, fist), legL: { x: -70, bend: 1.2 }, legR: { x: 72, bend: 1.2 }, head: { rot: 6 }, face: { browAng: 22, smile: -.7, mouthOpen: .3 } },
  f_hay_hit: { view: 'q', torso: { lean: -26 }, pelvis: { h: .86 }, armR: Object.assign({ x: 188, y: 54, bend: .2, stretch: 1.18 }, fist),
    armL: Object.assign({ x: -50, y: 60, bend: 1.2 }, fist), legL: { x: -80, bend: 1.2 }, legR: { x: 96, bend: .9 }, head: { rot: -6 }, face: { browAng: 24, smile: -.8, mouthOpen: .8 } },
  f_kick_wind: { view: 'q', torso: { lean: 10 }, legR: { x: -20, lift: 36, bend: 1.4 }, legL: { x: -30 },
    armL: Object.assign({ x: 50, y: 30 }, fist), armR: Object.assign({ x: 10, y: 60 }, fist), face: F },
  f_kick_low: { view: 'q', torso: { lean: -10 }, legR: { x: 170, lift: 14, bend: .3, dir: 1 }, legL: { x: -50 },
    armL: Object.assign({ x: -70, y: 40 }, fist), armR: Object.assign({ x: 40, y: 80 }, fist), face: F },
  f_kick_high: { view: 'q', torso: { lean: -26 }, legR: { x: 150, lift: 120, bend: .2, dir: 1 }, legL: { x: -40 }, pelvis: { h: 1.02 },
    armL: Object.assign({ x: -100, y: 10 }, fist), armR: Object.assign({ x: 50, y: 70 }, fist), face: F },
  f_upper_wind: { view: 'q', pelvis: { h: .6 }, torso: { lean: 14 }, armR: Object.assign({ x: -10, y: 130, bend: 1.2 }, fist),
    legL: { x: -56, bend: 1.4 }, legR: { x: 60, bend: 1.4 }, face: F },
  f_upper_hit: { view: 'q', pelvis: { h: 1.1 }, stretch: .12, torso: { lean: -12 }, armR: Object.assign({ x: 70, y: -190, bend: .1, stretch: 1.2 }, fist),
    armL: { x: -50, y: 70 }, legL: { x: -40, lift: 14 }, legR: { x: 40, lift: 30 }, face: { browAng: 24, mouthOpen: .8, smile: -.8 } },
  f_throw_wind: { view: 'q', torso: { lean: 16 }, armR: { x: -80, y: -70, z: 'top', hand: 'open', bend: 1.1 }, armL: { x: 70, y: -10, z: 'front', hand: 'open', bend: .8 },
    legL: { x: -60 }, legR: { x: 60 }, face: F },
  f_throw_hit: { view: 'q', torso: { lean: -20 }, armR: { x: 150, y: -50, z: 'front', hand: 'open', bend: .25, stretch: 1.1 },
    armL: { x: -50, y: 60 }, legL: { x: -70 }, legR: { x: 90, bend: 1.2 }, face: { browAng: 16, mouthOpen: .5 } },
  f_cast_wind: { view: 'q', torso: { lean: 12 }, armL: { x: -40, y: 20, bend: 1.2, hand: 'fist', z: 'front' }, armR: { x: -30, y: 30, bend: 1.2, hand: 'fist', z: 'front' },
    legL: { x: -70, bend: 1.2 }, legR: { x: 70, bend: 1.2 }, face: { browAng: 18, mouthOpen: .3, smile: -.6 } },
  f_cast_hit: { view: 'q', torso: { lean: -24 }, stretch: .06, armL: { x: 160, y: -20, hand: 'open', z: 'front', bend: .2, stretch: 1.1 },
    armR: { x: 170, y: 6, hand: 'open', z: 'front', bend: .2, stretch: 1.1 }, legL: { x: -90 }, legR: { x: 96, bend: 1.2 }, face: { browAng: 22, mouthOpen: .9, smile: -.7 } },
  f_shout_wind: { view: 'q', torso: { lean: 14 }, head: { scale: 1.06, rot: 8, y: 6 }, armL: { x: -30, y: 60 }, armR: { x: -20, y: 70 }, pelvis: { h: .92 },
    legL: { x: -60 }, legR: { x: 64 }, face: { eye: 'wide', mouthOpen: .1, browAng: 20 } },
  f_shout_hit: { view: 'q', torso: { lean: -20 }, stretch: .08, head: { scale: 1.34, rot: -10, y: -20 }, armL: { x: -90, y: 30, hand: 'fist' }, armR: { x: 110, y: 30, hand: 'fist', z: 'front' },
    legL: { x: -80 }, legR: { x: 84 }, face: { eye: 'wide', mouthOpen: 1, mouthW: 1.3, browAng: 26 } },
  f_slam_wind: { view: 'q', stretch: .1, torso: { lean: 10 }, armL: { x: 30, y: -180, hand: 'fist', z: 'top', stretch: 1.2 }, armR: { x: 50, y: -176, hand: 'fist', z: 'top', stretch: 1.2 },
    legL: { x: -50 }, legR: { x: 60 }, face: { browAng: 22, mouthOpen: .4 } },
  f_slam_hit: { view: 'q', squash: .14, torso: { lean: -32 }, pelvis: { h: .8 }, armL: { x: 150, y: 100, hand: 'fist', z: 'front', bend: .3 },
    armR: { x: 160, y: 120, hand: 'fist', z: 'front', bend: .3 }, legL: { x: -70, bend: 1.3 }, legR: { x: 90, bend: 1.3 }, face: { browAng: 24, mouthOpen: .9 } },
  f_dash: { view: 'side', torso: { lean: -30 }, pelvis: { h: .85 }, legL: { x: -110, lift: 20 }, legR: { x: 130, lift: 4 },
    armL: Object.assign({ x: 140, y: 20, bend: .6 }, fist), armR: Object.assign({ x: -90, y: 10, bend: 1 }, fist), face: { browAng: 22, mouthOpen: .6, smile: -.6 } },
  f_spin_a: { view: 'q', rootRot: 0, torso: { lean: 0 }, armL: { x: -130, y: 10, hand: 'open', z: 'front' }, armR: { x: 130, y: 10, hand: 'open', z: 'front' }, legL: { x: -50 }, legR: { x: 50, lift: 20 }, face: F },
  f_grab_wind: { view: 'q', torso: { lean: -10 }, armL: { x: 120, y: 10, hand: 'open', z: 'front', bend: .5 }, armR: { x: 130, y: 20, hand: 'open', z: 'front', bend: .5 },
    legL: { x: -50 }, legR: { x: 70, bend: 1.1 }, face: F },
  f_grab_hit: { view: 'q', torso: { lean: -20 }, armL: { x: 90, y: 40, hand: 'fist', z: 'front', bend: 1 }, armR: { x: 96, y: 50, hand: 'fist', z: 'front', bend: 1 },
    legL: { x: -60 }, legR: { x: 80, bend: 1.2 }, face: { browAng: 22, mouthOpen: .5, smile: -.5 } },
  f_grab_throw: { view: 'q', torso: { lean: 18 }, armL: { x: -90, y: -40, hand: 'fist', z: 'front' }, armR: { x: -70, y: -20, hand: 'fist', z: 'front' },
    legL: { x: -70 }, legR: { x: 60 }, face: { browAng: 26, mouthOpen: .9, smile: -.7 } },
  f_flex: { view: 'front', stretch: .06, pelvis: { h: .96 }, armL: { x: -80, y: -60, bend: 1.5, hand: 'fist', z: 'front' }, armR: { x: 80, y: -60, bend: 1.5, hand: 'fist', z: 'front' },
    legL: { x: -80 }, legR: { x: 80 }, head: { scale: 1.06 }, face: { lidL: .2, lidR: .2, browAng: 24, smile: -.2, mouthW: .9 } },
  f_crawl: { view: 'side', torso: { lean: -62 }, pelvis: { h: .42 }, legL: { x: -80, bend: 1.5 }, legR: { x: 90, bend: 1.5 },
    armL: { x: 130, y: 150, hand: 'open', z: 'front', bend: .5 }, armR: { x: 90, y: 160, hand: 'open', z: 'front', bend: .5 }, head: { rot: -22, y: -10 },
    face: { lidL: .3, lidR: .3, browAng: 6, mouthW: .5 } },
  f_crawl_lunge: { view: 'side', torso: { lean: -75 }, pelvis: { h: .46, x: 40 }, legL: { x: -120, bend: 1.2 }, legR: { x: 150, lift: 10, bend: 1.2 },
    armL: { x: 200, y: 110, hand: 'open', z: 'front', bend: .2, stretch: 1.1 }, armR: { x: 160, y: 130, hand: 'open', z: 'front' }, head: { rot: -26 }, face: { browAng: 18, mouthOpen: .4 } },
  f_sleep: { view: 'q', pelvis: { h: .5 }, torso: { lean: 16 }, head: { rot: 30, y: 28 }, legL: { x: -40, bend: 1.45 }, legR: { x: 44, bend: 1.45 },
    armL: { x: 40, y: 90, z: 'front' }, armR: { x: 10, y: 80, z: 'front' }, face: { lidL: .98, lidR: .98, mouthOpen: .15, smile: 0 } },
  f_wrench_wind: { view: 'q', torso: { lean: 14 }, armR: Object.assign({ x: -60, y: -110, bend: 1.2 }, fist), armL: { x: 60, y: 20, bend: 1.1, hand: 'fist', z: 'front' },
    legL: { x: -64 }, legR: { x: 70, bend: 1.2 }, face: F },
  f_wrench_hit: { view: 'q', torso: { lean: -22 }, armR: Object.assign({ x: 170, y: 80, bend: .3, stretch: 1.1 }, fist), armL: { x: -60, y: 50, hand: 'fist' },
    legL: { x: -80 }, legR: { x: 92, bend: 1.15 }, face: { browAng: 18, mouthOpen: .6, smile: -.5 } },
  f_scissor_a: { view: 'q', torso: { lean: -10 }, armR: Object.assign({ x: 120, y: -30, bend: .5 }, fist), armL: { x: -40, y: 60, hand: 'fist' }, legL: { x: -56 }, legR: { x: 66 }, face: F },
  f_scissor_b: { view: 'q', torso: { lean: -16 }, armR: Object.assign({ x: 150, y: 50, bend: .35 }, fist), armL: Object.assign({ x: 110, y: 0, bend: .6 }, fist), legL: { x: -60 }, legR: { x: 80 }, face: F },
  f_anime: { view: 'front', stretch: .1, head: { scale: 1.1, rot: 6, y: -8 }, armL: { x: -60, y: -140, hand: 'open', z: 'front', stretch: 1.1 }, armR: { x: 120, y: 30, hand: 'open', z: 'front', stretch: 1.1 },
    legL: { x: -90 }, legR: { x: 110, lift: 10 }, face: { eye: 'wide', eyeSize: 1.2, mouthOpen: .9, browAng: 24 } },
  f_counter: { view: 'q', pelvis: { h: .9 }, torso: { lean: 6 }, armR: { x: 82, y: -30, z: 'front', hand: 'fist', bend: .6 }, armL: { x: 40, y: -10, z: 'front', hand: 'open', bend: .8 },
    legL: { x: -60 }, legR: { x: 66 }, head: { rot: -8 }, face: { lidL: .2, lidR: .2, browAng: 16, smile: -.2 } },
  /* reaksi */
  f_hurt_a: { view: 'q', squash: .12, torso: { lean: 16 }, head: { rot: -22, y: 10 }, armL: { x: -50, y: 70 }, armR: { x: -30, y: 80 }, legL: { x: -74 }, legR: { x: 50 }, face: 'kaget' },
  f_hurt_b: { view: 'q', squash: .22, torso: { lean: 30 }, pelvis: { h: .88 }, head: { rot: -32, y: 16 }, armL: { x: -90, y: 30, hand: 'open' }, armR: { x: -60, y: 40, hand: 'open' },
    legL: { x: -88, bend: 1.1 }, legR: { x: 40 }, face: { eye: 'wide', mouthOpen: .9, browAng: -10 } },
  f_stun: { view: 'q', head: { rot: 10, tilt: .4 }, armL: { x: -60, y: 70 }, armR: { x: 60, y: 60 }, legL: { x: -50 }, legR: { x: 54 }, face: 'pusing' },
  f_air_hurt: { view: 'q', torso: { lean: 40 }, pelvis: { h: .9 }, head: { rot: -26 }, armL: { x: -120, y: -40, hand: 'open' }, armR: { x: 100, y: -70, hand: 'open' },
    legL: { x: -70, lift: 60 }, legR: { x: 60, lift: 90 }, face: { eye: 'wide', mouthOpen: 1 } },
  f_air_hurt2: { view: 'q', rootRot: -40, torso: { lean: 60 }, pelvis: { h: .6 }, armL: { x: -130, y: -20, hand: 'open' }, armR: { x: 120, y: -90, hand: 'open' },
    legL: { x: -30, lift: 110 }, legR: { x: 90, lift: 40 }, face: { eye: 'spiral', mouthOpen: .6 } },
  f_down: { view: 'q', torso: { lean: -86 }, pelvis: { h: .16, x: -30 }, head: { rot: -12, y: 6 }, armL: { x: -110, y: -10, hand: 'open' }, armR: { x: 110, y: 0, hand: 'open' },
    legL: { x: 56, lift: 14 }, legR: { x: 100, lift: 6 }, face: { eye: 'spiral', mouthType: 'wavy' } },
  f_getup_b: { view: 'q', torso: { lean: -30 }, pelvis: { h: .5 }, armL: { x: 60, y: 120, hand: 'open' }, armR: { x: 30, y: 130, hand: 'open' }, legL: { x: -50, bend: 1.4 }, legR: { x: 56, bend: 1.4 }, face: { lidL: .5, lidR: .5 } },
  f_victory: { view: 'q', stretch: .1, pelvis: { h: 1.06 }, armL: { x: -120, y: -150, hand: 'fist', z: 'front', stretch: 1.15 }, armR: { x: 130, y: -80, hand: 'open', z: 'front' },
    legL: { x: -50, lift: 16 }, legR: { x: 54 }, face: { eye: 'happy', mouthOpen: .9, smile: 1, skew: 0 } },
  f_taunt: { view: 'q', torso: { lean: -6 }, armR: { x: 120, y: -20, z: 'front', hand: 'open', bend: .5 }, armL: { x: -40, y: 90 }, head: { rot: 8 }, legL: { x: -60 }, legR: { x: 60 },
    face: { lidL: .3, lidR: .3, smile: .9, skew: .5, browAng: 8 } }
};
Object.keys(POSE).forEach(k => { if (!P[k]) P[k] = POSE[k]; });

/* ───────── KLIP ───────── */
const A = 'f_stanceA', Bs = 'f_stanceB';
const atk = (wind, hit, wt, mid) => ({ dur: 1, loop: false, keys: [[0, A], [wt || .28, wind, 'out'], [mid || .42, hit, 'overshoot'], [.68, hit], [1, A, 'inOut']] });
const CL = {
  f_stance: { dur: .9, loop: true, keys: [[0, A], [.45, Bs], [.9, A]] },
  f_crouch: { dur: 1, loop: true, keys: [[0, 'f_crouchA'], [.5, 'f_crouchA'], [1, 'f_crouchA']] },
  f_guard: { dur: 1, loop: true, keys: [[0, 'f_guard'], [1, 'f_guard']] },
  f_guard_low: { dur: 1, loop: true, keys: [[0, 'f_guard_low'], [1, 'f_guard_low']] },
  f_jump: { dur: 1, loop: false, keys: [[0, A], [.12, 'f_jump_up', 'out'], [.5, 'f_jump_up'], [.62, 'f_jump_down'], [1, 'f_jump_down']] },
  f_land: { dur: 1, loop: false, keys: [[0, 'f_land', 'out'], [1, A, 'inOut']] },
  /* normal */
  f_jab: atk('f_windR', 'punch_R', .3, .4),
  f_cross: { dur: 1, loop: false, keys: [[0, A], [.28, { view: 'q', torso: { lean: -6 }, armL: Object.assign({ x: -30, y: 60, bend: 1.3 }, fist) }, 'out'], [.42, 'punch_L', 'overshoot'], [.68, 'punch_L'], [1, A, 'inOut']] },
  f_heavy: { dur: 1, loop: false, keys: [[0, A], [.4, 'f_hay_wind', 'out'], [.52, 'f_hay_hit', 'overshoot'], [.72, 'f_hay_hit'], [1, A, 'inOut']] },
  f_kick_l: atk('f_kick_wind', 'f_kick_low', .3, .42),
  f_kick_h: atk('f_kick_wind', 'f_kick_high', .36, .5),
  f_upper: { dur: 1, loop: false, keys: [[0, A], [.3, 'f_upper_wind', 'out'], [.46, 'f_upper_hit', 'overshoot'], [.7, 'f_upper_hit'], [1, A, 'inOut']] },
  f_c_jab: { dur: 1, loop: false, keys: [[0, 'f_crouchA'], [.3, { armR: Object.assign({ x: -20, y: 70 }, fist) }, 'out'], [.42, { armR: Object.assign({ x: 170, y: 40, stretch: 1.1, bend: .3 }, fist) }, 'overshoot'], [.7, { armR: Object.assign({ x: 170, y: 40, stretch: 1.1, bend: .3 }, fist) }], [1, 'f_crouchA', 'inOut']] },
  f_c_sweep: { dur: 1, loop: false, keys: [[0, 'f_crouchA'], [.3, { pelvis: { h: .5 }, legR: { x: -10, lift: 10, bend: 1.4 } }, 'out'], [.46, { pelvis: { h: .5 }, torso: { lean: -14 }, legR: { x: 190, lift: 4, bend: .2 } }, 'overshoot'], [.72, { pelvis: { h: .5 }, legR: { x: 190, lift: 4, bend: .2 } }], [1, 'f_crouchA', 'inOut']] },
  f_air_a: { dur: 1, loop: false, keys: [[0, 'f_jump_up'], [.3, { legR: { x: 20, lift: 70, bend: 1.3 }, torso: { lean: 6 } }, 'out'], [.45, { legR: { x: 160, lift: 62, bend: .25 }, torso: { lean: -14 }, view: 'q' }, 'overshoot'], [.75, { legR: { x: 160, lift: 62, bend: .25 }, torso: { lean: -14 } }], [1, 'f_jump_down', 'inOut']] },
  f_air_b: { dur: 1, loop: false, keys: [[0, 'f_jump_up'], [.35, { armL: { x: 40, y: -120, hand: 'fist', z: 'top' }, armR: { x: 60, y: -120, hand: 'fist', z: 'top' }, legL: { x: -40, lift: 70 }, legR: { x: 44, lift: 70 } }, 'out'], [.5, { torso: { lean: -22 }, armL: { x: 90, y: 150, hand: 'fist', z: 'front', bend: .3 }, armR: { x: 110, y: 150, hand: 'fist', z: 'front', bend: .3 } }, 'overshoot'], [.8, { torso: { lean: -22 }, armL: { x: 90, y: 150, hand: 'fist', z: 'front', bend: .3 }, armR: { x: 110, y: 150, hand: 'fist', z: 'front', bend: .3 } }], [1, 'f_jump_down', 'inOut']] },
  f_grab: { dur: 1, loop: false, keys: [[0, A], [.3, 'f_grab_wind', 'out'], [.45, 'f_grab_hit', 'overshoot'], [.75, 'f_grab_hit'], [1, A, 'inOut']] },
  f_grab_throw: { dur: 1, loop: false, keys: [[0, 'f_grab_hit'], [.4, 'f_grab_throw', 'out'], [.6, 'f_cast_hit', 'overshoot'], [1, A, 'inOut']] },
  /* special */
  f_throw: atk('f_throw_wind', 'f_throw_hit', .35, .5),
  f_cast: atk('f_cast_wind', 'f_cast_hit', .4, .55),
  f_shout: atk('f_shout_wind', 'f_shout_hit', .38, .5),
  f_slam: atk('f_slam_wind', 'f_slam_hit', .42, .56),
  f_dash_atk: { dur: 1, loop: false, keys: [[0, A], [.18, { view: 'q', torso: { lean: 12 }, armR: { x: -60, y: 40 } }, 'out'], [.3, 'f_dash', 'out'], [.8, 'f_dash'], [1, A, 'inOut']] },
  f_spin: { dur: 1, loop: false, keys: [[0, A], [.2, { rootRot: 0, pelvis: { h: .8 }, armL: { x: -100, y: 20 }, armR: { x: 100, y: 20 } }, 'out'], [.55, { rootRot: 360, view: 'front', armL: { x: -150, y: 0, hand: 'fist' }, armR: { x: 150, y: 0, hand: 'fist' }, legL: { x: -90, lift: 30 }, legR: { x: 90, lift: 30 } }, 'inOut'], [.8, { rootRot: 360 }], [1, A, 'inOut']] },
  f_scissor: { dur: 1, loop: false, keys: [[0, A], [.2, 'f_windR', 'out'], [.34, 'f_scissor_a', 'overshoot'], [.5, 'f_scissor_b', 'overshoot'], [.68, 'f_scissor_a', 'overshoot'], [.8, 'f_scissor_b'], [1, A, 'inOut']] },
  f_wrench: atk('f_wrench_wind', 'f_wrench_hit', .4, .52),
  f_anime: { dur: 1, loop: false, keys: [[0, A], [.35, { view: 'front', rootRot: 0, armL: { x: -30, y: -160, hand: 'open', z: 'top' }, armR: { x: 30, y: 20 }, torso: { lean: 10 } }, 'out'], [.5, 'f_anime', 'overshoot'], [.85, 'f_anime'], [1, A, 'inOut']] },
  f_flex: { dur: 1, loop: false, keys: [[0, A], [.3, 'f_flex', 'overshoot'], [.8, 'f_flex'], [1, A, 'inOut']] },
  f_crawl: { dur: 1, loop: true, keys: [[0, 'f_crawl'], [.5, { pelvis: { h: .44, y: 4 }, armL: { x: 100, y: 160 }, armR: { x: 130, y: 150 } }], [1, 'f_crawl']] },
  f_crawl_atk: { dur: 1, loop: false, keys: [[0, 'f_crawl'], [.28, { torso: { lean: -60 }, pelvis: { h: .4, x: -20 }, armL: { x: 20, y: 140 }, armR: { x: 20, y: 150 } }, 'out'], [.44, 'f_crawl_lunge', 'overshoot'], [.7, 'f_crawl_lunge'], [1, 'f_crawl', 'inOut']] },
  f_sleep: { dur: 1, loop: true, keys: [[0, 'f_sleep'], [.5, { head: { rot: 34, y: 32 }, stretch: .02 }], [1, 'f_sleep']] },
  f_counter: { dur: 1, loop: false, keys: [[0, A], [.2, 'f_counter', 'out'], [1, 'f_counter']] },
  f_taunt: { dur: 1, loop: false, keys: [[0, A], [.25, 'f_taunt', 'overshoot'], [.8, 'f_taunt'], [1, A]] },
  f_pose_up: { dur: 1, loop: false, keys: [[0, A], [.3, 'power_up', 'overshoot'], [.85, 'power_up'], [1, 'power_up']] },
  /* reaksi (linear ke durasi state) */
  f_hurt_a: { dur: 1, loop: false, keys: [[0, A], [.18, 'f_hurt_a', 'out'], [.7, 'f_hurt_a'], [1, A, 'inOut']] },
  f_hurt_b: { dur: 1, loop: false, keys: [[0, A], [.16, 'f_hurt_b', 'out'], [.72, 'f_hurt_b'], [1, A, 'inOut']] },
  f_stun: { dur: 1, loop: true, keys: [[0, 'f_stun'], [.5, { head: { rot: -10, tilt: -.4 } }], [1, 'f_stun']] },
  f_launch: { dur: 1, loop: false, keys: [[0, 'f_air_hurt', 'out'], [.5, 'f_air_hurt2'], [1, { view: 'q', rootRot: -170, torso: { lean: 60 }, legL: { x: -30, lift: 90 }, legR: { x: 90, lift: 40 }, face: { eye: 'spiral' } }]] },
  f_knockdown: { dur: 1, loop: false, keys: [[0, 'f_air_hurt2'], [.3, 'f_down', 'out'], [.45, { squash: .18, torso: { lean: -86 }, pelvis: { h: .16, x: -30 } }], [1, 'f_down']] },
  f_getup: { dur: 1, loop: false, keys: [[0, 'f_down'], [.5, 'f_getup_b', 'out'], [1, A, 'inOut']] },
  f_ko: { dur: 1, loop: false, keys: [[0, 'f_air_hurt'], [.4, 'f_air_hurt2'], [.7, 'f_down', 'out'], [1, 'f_down']] },
  f_win: { dur: 1, loop: true, keys: [[0, 'f_victory'], [.5, { pelvis: { h: 1.0 }, armL: { x: -110, y: -120, hand: 'fist', z: 'front' } }], [1, 'f_victory']] },
  f_intro: { dur: 1, loop: false, keys: [[0, A], [.3, 'angry_stance', 'overshoot'], [.7, 'angry_stance'], [1, A, 'inOut']] },
  f_ult: { dur: 1, loop: true, keys: [[0, 'power_up'], [.5, { head: { scale: 1.28, y: -22 }, stretch: .2 }], [1, 'power_up']] }
};
Object.keys(CL).forEach(k => { C[k] = CL[k]; });

/* [tPukul, tAkhirAktif] — null = klip dipetakan linear */
UG.FIGHT_MARKS = {
  f_jab: [.4, .68], f_cross: [.42, .68], f_heavy: [.52, .72], f_kick_l: [.42, .68], f_kick_h: [.5, .68], f_upper: [.46, .7],
  f_c_jab: [.42, .7], f_c_sweep: [.46, .72], f_air_a: [.45, .75], f_air_b: [.5, .8], f_grab: [.45, .75],
  f_throw: [.5, .68], f_cast: [.55, .68], f_shout: [.5, .68], f_slam: [.56, .68], f_dash_atk: [.3, .8], f_spin: [.4, .8],
  f_scissor: [.34, .8], f_wrench: [.52, .68], f_anime: [.5, .85], f_flex: [.3, .8], f_crawl_atk: [.44, .7], f_counter: [.2, .9], f_taunt: [.25, .8], f_pose_up: [.3, .85]
};
UG.FIGHT_CLIPS = Object.keys(CL);
console.info('[KOMPLEK RIBUT] fight clips', UG.FIGHT_CLIPS.length);
})(window.UG);
/**
 * KOMPLEK RIBUT — UCS Family Clips (Bocil · Emak · Bapak)
 * Animasi khusus: idle/intro/menang per karakter + animasi skill (kelereng, ketapel, slide, sapu, uang, gibah, sarung, perut, pakan, touring).
 * Dibangun di atas poses/clip dari ucs_fight_clips.js. Marks = [tPukul, tAkhirAktif] seperti klip tarung.
 */
(function (UG) {
'use strict';
if (!UG || !UG.POSES || !UG.FIGHT_MARKS) { console.error('[family clips] butuh ucs_fight_clips'); return; }
const P = UG.POSES, C = UG.CLIPS, M = UG.FIGHT_MARKS;
const fist = { hand: 'fist', z: 'front' }, open = { hand: 'open', z: 'front' };
const A = 'f_stanceA';
const POSE = {
  /* — idle khas — */
  fb_bocil_a: { view: 'q', pelvis: { h: .9 }, torso: { lean: 2 }, head: { rot: -6 }, legL: { x: -50, bend: 1.2 }, legR: { x: 50, bend: 1.2 },
    armL: Object.assign({ x: 50, y: 50, bend: 1.2 }, fist), armR: Object.assign({ x: 36, y: 60, bend: 1.2 }, fist), face: { smile: 1, skew: .4, browAng: -6, lidL: 0, lidR: 0, mouthOpen: .3, mouthW: 1 } },
  fb_bocil_b: { view: 'q', pelvis: { h: .82 }, torso: { lean: 5 }, head: { rot: 4 }, legL: { x: -56, bend: 1.35 }, legR: { x: 56, bend: 1.35 },
    armL: Object.assign({ x: 60, y: 30, bend: 1.2 }, fist), armR: Object.assign({ x: 30, y: 70, bend: 1.2 }, fist), face: { smile: 1, skew: .5, browAng: -8, mouthOpen: .45, mouthW: 1.1 } },
  fb_emak_a: { view: 'q', pelvis: { h: .96 }, torso: { lean: -2 }, head: { rot: 3 }, legL: { x: -58, bend: 1.05 }, legR: { x: 58, bend: 1.05 },
    armL: Object.assign({ x: -8, y: 70, bend: 1.75 }, fist), armR: Object.assign({ x: 80, y: 60, bend: 1.7 }, fist), face: { lidL: .1, lidR: .1, smile: -.6, browAng: 26, mouthW: 1.1 } },
  fb_emak_b: { view: 'q', pelvis: { h: .94 }, torso: { lean: -3 }, head: { rot: -2, y: 4 }, legL: { x: -60, bend: 1.05 }, legR: { x: 60, bend: 1.05 },
    armL: Object.assign({ x: -4, y: 74, bend: 1.8 }, fist), armR: Object.assign({ x: 84, y: 64, bend: 1.75 }, fist), face: { lidL: .15, lidR: .15, smile: -.7, browAng: 28, mouthW: 1.2, mouthOpen: .15 } },
  fb_bapak_a: { view: 'q', pelvis: { h: .98 }, torso: { lean: -4 }, head: { rot: -3 }, legL: { x: -68, bend: 1.05 }, legR: { x: 68, bend: 1.05 },
    armL: { x: 34, y: 100, bend: 1.15, hand: 'open', z: 'front' }, armR: { x: 26, y: 108, bend: 1.15, hand: 'open', z: 'front' }, face: { lidL: .8, lidR: .8, smile: .3, skew: .1, mouthW: .8 } },
  fb_bapak_b: { view: 'q', pelvis: { h: .96 }, torso: { lean: -5 }, stretch: .015, head: { rot: -2, y: 4 }, legL: { x: -70, bend: 1.1 }, legR: { x: 70, bend: 1.1 },
    armL: { x: 30, y: 104, bend: 1.2, hand: 'open', z: 'front' }, armR: { x: 22, y: 112, bend: 1.2, hand: 'open', z: 'front' }, face: { lidL: .85, lidR: .85, smile: .35, skew: .1, mouthW: .8 } },
  /* — skill Bocil — */
  fb_marbles_w: { view: 'q', pelvis: { h: .6 }, torso: { lean: 16 }, legL: { x: -50, bend: 1.45 }, legR: { x: 54, bend: 1.45 }, armR: Object.assign({ x: -10, y: 100, bend: 1.2 }, open),
    armL: Object.assign({ x: 50, y: 40 }, fist), face: { smile: 1, skew: .5, lidL: .2, lidR: .2, mouthOpen: .4 } },
  fb_marbles_h: { view: 'q', pelvis: { h: .58 }, torso: { lean: -12 }, legL: { x: -54, bend: 1.45 }, legR: { x: 60, bend: 1.45 }, armR: Object.assign({ x: 160, y: 104, bend: .3, stretch: 1.1 }, open),
    armL: Object.assign({ x: -20, y: 80 }, fist), face: { smile: 1, skew: .5, eye: 'happy', mouthOpen: .8 } },
  fb_sling_w: { view: 'q', torso: { lean: -6 }, armL: Object.assign({ x: 160, y: -16, bend: .15, stretch: 1.1 }, fist), armR: Object.assign({ x: 20, y: -12, bend: 1.9 }, fist),
    legL: { x: -60 }, legR: { x: 64, bend: 1.2 }, head: { rot: -4 }, face: { lidL: .4, lidR: 0, smile: .8, skew: .5, mouthOpen: .1 } },
  fb_sling_h: { view: 'q', torso: { lean: -10 }, armL: Object.assign({ x: 164, y: -20, bend: .15, stretch: 1.1 }, fist), armR: Object.assign({ x: 120, y: -6, bend: .7 }, open),
    legL: { x: -64 }, legR: { x: 70, bend: 1.2 }, face: { smile: 1, skew: .5, eye: 'happy', mouthOpen: .6 } },
  fb_slide_w: { view: 'q', pelvis: { h: .7 }, torso: { lean: 14 }, armL: { x: -60, y: 40, hand: 'fist' }, armR: { x: -40, y: 60, hand: 'fist' }, legL: { x: -70, bend: 1.4 }, legR: { x: 50, bend: 1.4 },
    face: { browAng: 18, smile: .6, mouthOpen: .5 } },
  fb_slide_h: { view: 'side', pelvis: { h: .26, x: -10 }, torso: { lean: -78 }, head: { rot: -14, y: 6 }, armL: { x: -130, y: 30, hand: 'fist', z: 'front' }, armR: { x: -90, y: 70, hand: 'fist' },
    legL: { x: -90, lift: 6, bend: 1.5 }, legR: { x: 215, lift: 22, bend: .1, dir: 1 }, face: { browAng: 22, smile: .8, mouthOpen: .8, eye: 'happy' } },
  fb_call: { view: 'q', torso: { lean: -14 }, head: { rot: -18, y: -6, scale: 1.04 }, armL: { x: 46, y: -150, bend: 1.9, hand: 'open', z: 'front' }, armR: { x: 62, y: -138, bend: 1.9, hand: 'open', z: 'front' },
    legL: { x: -60 }, legR: { x: 60 }, face: { eye: 'wide', mouthOpen: 1, mouthW: 1.2, browAng: -14 } },
  fb_laugh_a: { view: 'q', torso: { lean: -16 }, head: { rot: -22, y: -4, scale: 1.03 }, armL: Object.assign({ x: 30, y: 60, bend: 1.5 }, open), armR: Object.assign({ x: 130, y: -20, bend: .3 }, open),
    legL: { x: -58 }, legR: { x: 62 }, face: { eye: 'happy', mouthOpen: 1, mouthW: 1.3, smile: 1, skew: 0 } },
  fb_laugh_b: { view: 'q', torso: { lean: -8 }, head: { rot: -12, y: 2, scale: 1.0 }, armL: Object.assign({ x: 36, y: 66, bend: 1.5 }, open), armR: Object.assign({ x: 124, y: -10, bend: .3 }, open),
    legL: { x: -60 }, legR: { x: 60 }, face: { eye: 'happy', mouthOpen: .8, mouthW: 1.2, smile: 1, skew: 0 } },
  /* — skill Emak — */
  fb_broom_w: { view: 'q', torso: { lean: 12 }, armL: Object.assign({ x: -10, y: 50, bend: 1.5 }, fist), armR: Object.assign({ x: 20, y: 40, bend: 1.6 }, fist), legL: { x: -70, bend: 1.2 }, legR: { x: 60, bend: 1.2 },
    face: { lidL: .1, lidR: .1, browAng: 28, smile: -.8, mouthOpen: .3 } },
  fb_broom_h: { view: 'q', torso: { lean: -24 }, armL: Object.assign({ x: 150, y: 30, bend: .3, stretch: 1.1 }, fist), armR: Object.assign({ x: 190, y: 34, bend: .2, stretch: 1.15 }, fist), legL: { x: -90, bend: 1.2 }, legR: { x: 100, bend: 1.1 },
    face: { lidL: .1, lidR: .1, browAng: 30, smile: -.9, mouthOpen: .8 } },
  fb_money_w: { view: 'q', torso: { lean: 10 }, armL: Object.assign({ x: 20, y: 70, bend: 1.4 }, open), armR: Object.assign({ x: 40, y: 80, bend: 1.4 }, open), legL: { x: -60 }, legR: { x: 60 },
    face: { lidL: .4, lidR: .4, smile: 0, browAng: 10, mouthW: .6 }, head: { rot: 8, y: 10 } },
  fb_money_h: { view: 'q', stretch: .1, torso: { lean: -10 }, armL: Object.assign({ x: -70, y: -170, bend: .3, stretch: 1.15 }, open), armR: Object.assign({ x: 90, y: -176, bend: .3, stretch: 1.15 }, open),
    legL: { x: -62 }, legR: { x: 62 }, face: { eye: 'wide', mouthOpen: .5, browAng: 16, smile: .2 } },
  fb_gossip_w: { view: 'q', torso: { lean: 8 }, head: { rot: 10 }, armL: Object.assign({ x: 60, y: -120, bend: 1.8 }, open), armR: Object.assign({ x: 20, y: 60, bend: 1.5 }, open), legL: { x: -56 }, legR: { x: 60 },
    face: { lidL: .3, lidR: .3, smile: .5, skew: .7, mouthOpen: .4, lookX: .6 } },
  fb_gossip_h: { view: 'q', torso: { lean: -16 }, head: { rot: -8 }, armL: Object.assign({ x: 70, y: -110, bend: 1.7 }, open), armR: Object.assign({ x: 160, y: 10, bend: .3, stretch: 1.1 }, open), legL: { x: -66 }, legR: { x: 74, bend: 1.1 },
    face: { eye: 'wide', mouthOpen: 1, mouthW: 1.3, browAng: 14, smile: .3 } },
  /* — skill Bapak — */
  fb_whip_w: { view: 'q', torso: { lean: 8 }, armR: Object.assign({ x: -90, y: -110, bend: 1.4 }, fist), armL: { x: 40, y: 80, hand: 'open', z: 'front' }, legL: { x: -70 }, legR: { x: 72, bend: 1.15 },
    face: { lidL: .8, lidR: .8, smile: .3, mouthW: .8 } },
  fb_whip_h: { view: 'q', torso: { lean: -16 }, armR: Object.assign({ x: 180, y: 20, bend: .25, stretch: 1.1 }, fist), armL: { x: -30, y: 80, hand: 'open', z: 'front' }, legL: { x: -80 }, legR: { x: 84, bend: 1.15 },
    face: { lidL: .8, lidR: .8, smile: .3, mouthW: .8 } },
  fb_belly_w: { view: 'q', torso: { lean: 16 }, stretch: -.02, pelvis: { h: .86 }, armL: { x: -70, y: 70, hand: 'open', z: 'front' }, armR: { x: -60, y: 76, hand: 'open', z: 'front' }, legL: { x: -80, bend: 1.3 }, legR: { x: 70, bend: 1.3 },
    face: { lidL: .6, lidR: .6, smile: .2, mouthW: .9 } },
  fb_belly_l: { view: 'q', torso: { lean: -44 }, stretch: .08, pelvis: { h: 1.04, x: 24 }, armL: { x: -110, y: -30, hand: 'open', z: 'front' }, armR: { x: -90, y: -50, hand: 'open', z: 'front' }, legL: { x: -60, lift: 50, bend: 1.4 }, legR: { x: 40, lift: 70, bend: 1.4 },
    face: { lidL: .6, lidR: .6, mouthOpen: .5, smile: .4 } },
  fb_belly_s: { view: 'q', squash: .26, torso: { lean: -22 }, pelvis: { h: .66, x: 20 }, armL: { x: -80, y: 70, hand: 'open', z: 'front' }, armR: { x: -60, y: 80, hand: 'open', z: 'front' }, legL: { x: -80, bend: 1.5 }, legR: { x: 90, bend: 1.5 },
    face: { lidL: .7, lidR: .7, mouthOpen: .3 } },
  fb_sow_w: { view: 'q', torso: { lean: 10 }, armL: { x: -50, y: 60, hand: 'fist', z: 'front', bend: 1.4 }, armR: Object.assign({ x: 10, y: 80, bend: 1.3 }, fist), legL: { x: -66 }, legR: { x: 68, bend: 1.2 },
    face: { lidL: .8, lidR: .8, smile: .3 } },
  fb_sow_h: { view: 'q', torso: { lean: -14 }, armL: { x: -50, y: 60, hand: 'fist', z: 'front', bend: 1.4 }, armR: Object.assign({ x: 130, y: -70, bend: .3, stretch: 1.1 }, open), legL: { x: -70 }, legR: { x: 76, bend: 1.15 },
    face: { lidL: .8, lidR: .8, smile: .5, mouthOpen: .2 } },
  fb_ride: { view: 'q', pelvis: { h: .46 }, torso: { lean: 8 }, legL: { x: 36, bend: 1.5 }, legR: { x: 58, bend: 1.5 }, armL: Object.assign({ x: 120, y: 30, bend: .6 }, fist), armR: Object.assign({ x: 130, y: 36, bend: .5 }, fist),
    face: { lidL: .8, lidR: .8, smile: .8, skew: .3, mouthW: 1 } },
  fb_shades: { view: 'q', torso: { lean: -4 }, armR: { x: 56, y: -150, bend: 1.9, hand: 'open', z: 'front' }, armL: { x: 20, y: 90, hand: 'open', z: 'front' }, legL: { x: -64 }, legR: { x: 66 },
    face: { lidL: .8, lidR: .8, smile: .7, skew: .4, mouthW: 1 } },
  /* — intro / menang — */
  fb_intro_bocil: { view: 'q', torso: { lean: -4 }, head: { rot: -14 }, armL: Object.assign({ x: 40, y: -120, bend: 1.8 }, open), armR: Object.assign({ x: 50, y: -118, bend: 1.8 }, open), legL: { x: -56 }, legR: { x: 56 },
    face: { smile: 1, skew: .6, mouthOpen: .7, eye: 'happy' } },
  fb_intro_emak: { view: 'q', torso: { lean: -8 }, armR: Object.assign({ x: 150, y: -40, bend: .4 }, open), armL: Object.assign({ x: -8, y: 70, bend: 1.75 }, fist), legL: { x: -60 }, legR: { x: 66 },
    face: { lidL: .1, lidR: .1, smile: -.8, browAng: 30, mouthOpen: .6 } },
  fb_intro_bapak: { view: 'q', stretch: .08, torso: { lean: -8 }, armL: { x: -80, y: -150, hand: 'open', z: 'front', stretch: 1.1 }, armR: { x: 80, y: -150, hand: 'open', z: 'front', stretch: 1.1 }, legL: { x: -68 }, legR: { x: 68 },
    face: { lidL: .9, lidR: .9, mouthOpen: .8, mouthW: 1.1 } },
  fb_win_bocil: { view: 'q', stretch: .12, pelvis: { h: 1.1 }, armL: Object.assign({ x: -100, y: -170, stretch: 1.1 }, fist), armR: Object.assign({ x: 100, y: -170, stretch: 1.1 }, fist), legL: { x: -40, lift: 30 }, legR: { x: 40, lift: 24 },
    face: { eye: 'happy', mouthOpen: 1, smile: 1, skew: 0 } },
  fb_win_emak: { view: 'q', torso: { lean: -6 }, head: { rot: 8 }, armL: Object.assign({ x: -8, y: 70, bend: 1.75 }, fist), armR: Object.assign({ x: 80, y: 60, bend: 1.7 }, fist), legL: { x: -60 }, legR: { x: 60 },
    face: { eye: 'happy', smile: .6, skew: .3, mouthOpen: .3 } },
  fb_win_bapak: { view: 'q', torso: { lean: -4 }, armR: Object.assign({ x: 110, y: -60, bend: .6 }, { hand: 'fist', z: 'front' }), armL: { x: 20, y: 90, hand: 'open', z: 'front' }, legL: { x: -68 }, legR: { x: 68 },
    face: { lidL: .8, lidR: .8, smile: .9, skew: .3 } }
};
Object.keys(POSE).forEach(k => { P[k] = POSE[k]; });
const atk = (w, h, wt, mid, base) => ({ dur: 1, loop: false, keys: [[0, base || A], [wt, w, 'out'], [mid, h, 'overshoot'], [.68, h], [1, base || A, 'inOut']] });
const CL = {
  f_stance_bocil: { dur: .55, loop: true, keys: [[0, 'fb_bocil_a'], [.5, 'fb_bocil_b'], [1, 'fb_bocil_a']] },
  f_stance_emak: { dur: 1.1, loop: true, keys: [[0, 'fb_emak_a'], [.5, 'fb_emak_b'], [1, 'fb_emak_a']] },
  f_stance_bapak: { dur: 1.6, loop: true, keys: [[0, 'fb_bapak_a'], [.5, 'fb_bapak_b'], [1, 'fb_bapak_a']] },
  f_marbles: atk('fb_marbles_w', 'fb_marbles_h', .4, .52),
  f_sling: atk('fb_sling_w', 'fb_sling_h', .42, .55),
  f_slide_kick: { dur: 1, loop: false, keys: [[0, A], [.2, 'fb_slide_w', 'out'], [.34, 'fb_slide_h', 'overshoot'], [.82, 'fb_slide_h'], [1, A, 'inOut']] },
  f_call: { dur: 1, loop: false, keys: [[0, A], [.3, 'fb_call', 'overshoot'], [.85, 'fb_call'], [1, 'fb_call']] },
  f_laugh: { dur: .36, loop: true, keys: [[0, 'fb_laugh_a'], [.5, 'fb_laugh_b'], [1, 'fb_laugh_a']] },
  f_broom_thrust: atk('fb_broom_w', 'fb_broom_h', .4, .52),
  f_money: atk('fb_money_w', 'fb_money_h', .36, .5),
  f_gossip: { dur: 1, loop: false, keys: [[0, A], [.25, 'fb_gossip_w', 'out'], [.4, 'fb_gossip_h', 'overshoot'], [.55, 'fb_gossip_w'], [.7, 'fb_gossip_h', 'overshoot'], [.85, 'fb_gossip_w'], [1, A, 'inOut']] },
  f_whip: atk('fb_whip_w', 'fb_whip_h', .42, .54, 'fb_bapak_a'),
  f_belly: { dur: 1, loop: false, keys: [[0, 'fb_bapak_a'], [.3, 'fb_belly_w', 'out'], [.4, 'fb_belly_l', 'overshoot'], [.7, 'fb_belly_l'], [.78, 'fb_belly_s', 'overshoot'], [.92, 'fb_belly_w'], [1, 'fb_bapak_a', 'inOut']] },
  f_sow: atk('fb_sow_w', 'fb_sow_h', .36, .5, 'fb_bapak_a'),
  f_ride: { dur: 1, loop: true, keys: [[0, 'fb_ride'], [.5, { pelvis: { h: .48 }, torso: { lean: 10 } }], [1, 'fb_ride']] },
  f_shades: { dur: 1, loop: false, keys: [[0, 'fb_bapak_a'], [.3, 'fb_shades', 'overshoot'], [.85, 'fb_shades'], [1, 'fb_shades']] },
  f_intro_bocil: { dur: 1, loop: false, keys: [[0, 'fb_bocil_a'], [.3, 'fb_intro_bocil', 'overshoot'], [.7, 'fb_intro_bocil'], [1, 'fb_bocil_a', 'inOut']] },
  f_intro_emak: { dur: 1, loop: false, keys: [[0, 'fb_emak_a'], [.3, 'fb_intro_emak', 'overshoot'], [.75, 'fb_intro_emak'], [1, 'fb_emak_a', 'inOut']] },
  f_intro_bapak: { dur: 1, loop: false, keys: [[0, 'fb_bapak_a'], [.4, 'fb_intro_bapak', 'overshoot'], [.75, 'fb_intro_bapak'], [1, 'fb_bapak_a', 'inOut']] },
  f_win_bocil: { dur: .6, loop: true, keys: [[0, 'fb_win_bocil'], [.5, { pelvis: { h: .96 }, stretch: 0 }], [1, 'fb_win_bocil']] },
  f_win_emak: { dur: 1.2, loop: true, keys: [[0, 'fb_win_emak'], [.5, { head: { rot: -4 }, torso: { lean: -2 } }], [1, 'fb_win_emak']] },
  f_win_bapak: { dur: 1.4, loop: true, keys: [[0, 'fb_win_bapak'], [.5, { armR: { x: 114, y: -66, hand: 'fist', z: 'front' } }], [1, 'fb_win_bapak']] }
};
Object.keys(CL).forEach(k => { C[k] = CL[k]; });
Object.assign(M, { f_marbles: [.52, .7], f_sling: [.55, .68], f_slide_kick: [.34, .82], f_call: [.3, .85], f_broom_thrust: [.52, .68], f_money: [.5, .68], f_gossip: [.4, .85],
  f_whip: [.54, .68], f_belly: [.4, .78], f_sow: [.5, .68], f_ride: null, f_shades: null });
UG.FAMILY_CLIPS = Object.keys(CL);
console.info('[KOMPLEK RIBUT] family clips', UG.FAMILY_CLIPS.length);
})(window.UG);
