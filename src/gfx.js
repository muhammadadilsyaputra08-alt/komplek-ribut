/* KOMPLEK RIBUT — lapisan 2D di atas arena 3D: karakter UCS (kartun vektor), bayangan kontak, proyektil, VFX, cut-in ultimate. */
const UGx = () => window.UG;
const REF_H = 790;          // tinggi sprite UCS pada scale 1 (px), size=1
const CHAR_M = 1.7;         // tinggi acuan karakter (m)

/* ───────── sprite item (digambar sekali ke canvas kecil, gaya outline hitam UCS) ───────── */
const SPR = {};
function mk(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.lineJoin = 'round'; x.lineCap = 'round'; x.lineWidth = 5; x.strokeStyle = '#0d0b0b'; fn(x, w, h); return c; }
const st = (x, f) => { x.fillStyle = f; x.fill(); x.stroke(); };
function buildSprites() {
  SPR.surat = mk(96, 72, (x) => { x.beginPath(); x.rect(10, 12, 76, 48); st(x, '#fffdf2'); x.beginPath(); x.moveTo(10, 12); x.lineTo(48, 40); x.lineTo(86, 12); x.stroke(); x.beginPath(); x.arc(70, 46, 9, 0, 7); st(x, '#d94b3a'); });
  SPR.kursi = mk(96, 128, (x) => { x.beginPath(); x.roundRect(14, 8, 68, 50, 10); st(x, '#e8453c'); x.beginPath(); x.roundRect(8, 56, 80, 18, 6); st(x, '#e8453c'); for (const lx of [16, 70]) { x.beginPath(); x.moveTo(lx, 74); x.lineTo(lx + (lx < 40 ? -4 : 4), 120); x.lineWidth = 9; x.stroke(); x.strokeStyle = '#e8453c'; x.lineWidth = 4; x.stroke(); x.strokeStyle = '#0d0b0b'; x.lineWidth = 5; } });
  SPR.portal = mk(256, 80, (x) => { x.beginPath(); x.roundRect(6, 22, 244, 34, 8); st(x, '#f4f0e6'); for (let i = 0; i < 6; i++) { x.beginPath(); x.rect(30 + i * 38, 22, 18, 34); x.fillStyle = '#d94b3a'; x.fill(); } x.beginPath(); x.roundRect(6, 22, 244, 34, 8); x.stroke(); x.beginPath(); x.arc(20, 64, 9, 0, 7); st(x, '#d94b3a'); });
  SPR.jam = mk(160, 160, (x) => { x.beginPath(); x.arc(80, 80, 66, 0, 7); st(x, 'rgba(255,230,120,.35)'); x.beginPath(); x.arc(80, 80, 40, 0, 7); st(x, '#fffdf2'); x.lineWidth = 6; x.beginPath(); x.moveTo(80, 80); x.lineTo(80, 52); x.moveTo(80, 80); x.lineTo(100, 86); x.stroke(); });
  SPR.sachet = mk(48, 64, (x) => { x.beginPath(); x.moveTo(8, 8); x.lineTo(40, 8); x.lineTo(40, 56); x.lineTo(8, 56); st(x, '#f0b83a'); x.beginPath(); x.rect(14, 24, 20, 14); st(x, '#d94b3a'); });
  SPR.utang = mk(120, 70, (x) => { x.beginPath(); x.roundRect(10, 10, 100, 52, 6); st(x, '#7a4a28'); x.beginPath(); x.rect(26, 20, 68, 32); st(x, '#fffdf2'); x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(34, 28 + i * 9); x.lineTo(86, 28 + i * 9); x.stroke(); } });
  SPR.rak = mk(160, 240, (x) => { x.beginPath(); x.rect(10, 10, 140, 226); st(x, '#a86a3a'); for (let i = 0; i < 4; i++) { x.beginPath(); x.rect(10, 20 + i * 54, 140, 12); st(x, '#7a4a28'); const cols = ['#d94b3a', '#f0b83a', '#4aa3df', '#6bbf59']; for (let j = 0; j < 4; j++) { x.beginPath(); x.rect(20 + j * 33, i * 54 - 14 + 40, 24, 30); st(x, cols[(i + j) % 4]); } } });
  SPR.indomie = mk(72, 56, (x) => { x.beginPath(); x.roundRect(6, 8, 60, 40, 8); st(x, '#f2a33a'); x.beginPath(); x.arc(36, 28, 11, 0, 7); st(x, '#fffdf2'); });
  SPR.kipas = mk(150, 150, (x) => { x.beginPath(); x.arc(75, 75, 64, 0, 7); st(x, 'rgba(210,240,255,.5)'); for (let i = 0; i < 4; i++) { x.save(); x.translate(75, 75); x.rotate(i * Math.PI / 2); x.beginPath(); x.ellipse(0, -30, 14, 30, 0, 0, 7); st(x, '#8fd0f0'); x.restore(); } x.beginPath(); x.arc(75, 75, 9, 0, 7); st(x, '#fffdf2'); });
  SPR.sendal = mk(80, 44, (x) => { x.beginPath(); x.ellipse(40, 22, 32, 14, 0, 0, 7); st(x, '#2a9d8f'); x.beginPath(); x.moveTo(30, 10); x.lineTo(50, 22); x.lineTo(30, 34); x.stroke(); });
  SPR.energi = mk(200, 170, (x) => { const g = x.createRadialGradient(100, 85, 8, 100, 85, 80); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ffd1f3'); g.addColorStop(.7, '#c46bff'); g.addColorStop(1, 'rgba(100,60,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(100, 85, 80, 0, 7); x.fill(); });
  SPR.wave = mk(150, 220, (x) => { for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(30 + i * 34, 110, 40 + i * 14, -1.1, 1.1); x.lineWidth = 12 - i * 2; x.strokeStyle = i ? 'rgba(255,255,255,.9)' : '#0d0b0b'; x.stroke(); } });
  SPR.sonic = mk(180, 250, (x) => { for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(20 + i * 36, 125, 48 + i * 18, -1.2, 1.2); x.lineWidth = 14 - i * 2; x.strokeStyle = '#0d0b0b'; x.stroke(); x.lineWidth = 7 - i; x.strokeStyle = ['#fff', '#ffd1e8', '#f08bb4', '#fff'][i]; x.stroke(); } });
  SPR.air = mk(56, 40, (x) => { x.beginPath(); x.ellipse(28, 20, 22, 12, 0, 0, 7); st(x, '#7fd3ff'); });
  SPR.oli = mk(240, 60, (x) => { x.beginPath(); x.ellipse(120, 32, 108, 22, 0, 0, 7); x.fillStyle = 'rgba(30,24,20,.78)'; x.fill(); x.lineWidth = 3; x.stroke(); x.beginPath(); x.ellipse(90, 26, 34, 7, 0, 0, 7); x.fillStyle = 'rgba(140,200,255,.35)'; x.fill(); });
  SPR.mesin_kecil = mk(120, 100, (x) => { x.beginPath(); x.roundRect(10, 30, 100, 62, 8); st(x, '#d94b3a'); x.beginPath(); x.rect(70, 8, 18, 26); st(x, '#555'); x.beginPath(); x.arc(40, 60, 14, 0, 7); st(x, '#222'); });
  SPR.mesin = mk(260, 200, (x) => { x.beginPath(); x.roundRect(14, 50, 232, 130, 14); st(x, '#2e6fb0'); x.beginPath(); x.rect(160, 8, 34, 50); st(x, '#555'); x.beginPath(); x.arc(70, 116, 38, 0, 7); st(x, '#222'); x.beginPath(); x.arc(70, 116, 14, 0, 7); st(x, '#f2a33a'); x.beginPath(); x.rect(116, 80, 100, 60); st(x, '#f2a33a'); for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(40 + i * 80, 188, 18, 0, 7); st(x, '#222'); } });
  SPR.barang = mk(64, 64, (x) => { x.beginPath(); x.roundRect(8, 8, 48, 48, 6); st(x, '#c88a4a'); x.beginPath(); x.rect(8, 26, 48, 10); x.fillStyle = '#f0e0b0'; x.fill(); x.stroke(); });
  SPR.kiriman = mk(72, 64, (x) => { x.beginPath(); x.roundRect(6, 10, 60, 48, 6); st(x, '#d9a860'); x.beginPath(); x.moveTo(36, 10); x.lineTo(36, 58); x.stroke(); x.beginPath(); x.rect(10, 20, 20, 12); st(x, '#fffdf2'); });
  SPR.flash = mk(160, 90, (x) => { const g = x.createLinearGradient(0, 0, 160, 0); g.addColorStop(0, 'rgba(255,255,200,.9)'); g.addColorStop(1, 'rgba(255,255,200,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 45); x.lineTo(160, 0); x.lineTo(160, 90); x.fill(); });
  SPR.slash = mk(120, 120, (x) => { x.beginPath(); x.arc(20, 60, 78, -.9, .9); x.lineWidth = 16; x.strokeStyle = '#fff'; x.stroke(); });
  SPR.stamp = mk(100, 100, (x) => { x.beginPath(); x.roundRect(14, 14, 72, 72, 8); st(x, '#d94b3a'); x.fillStyle = '#fff'; x.font = '900 22px system-ui'; x.textAlign = 'center'; x.fillText('LUNAS', 50, 56); });
}

/* ───────── VFX ───────── */
class Part { constructor(o) { Object.assign(this, { x: 0, y: 0, vx: 0, vy: 0, g: 0, life: 30, age: 0, size: 10, color: '#fff', type: 'dot', rot: 0, vr: 0, a: 1, grow: 0 }, o); } }

export class Gfx {
  constructor(canvas, arena) {
    this.cv = canvas; this.x = canvas.getContext('2d'); this.arena = arena; this.parts = []; this.texts = []; this.actors = [null, null];
    this.cut = null; this.w = 1; this.h = 1; this.dpr = 1; this.shake = 0; this.flash = 0; this.slowT = 0; this.hitFlash = [0, 0]; this.bubbles = []; this.combo = [null, null]; this.tint = null; this.speedLines = 0;
    this.showBoxes = false; this.fxSmoke = []; this.portraits = {}; this.rainItems = [];
    buildSprites(); this.fx = {}; this.swings = []; this.npcs = {};
  }
  async loadFx(base) {
    try { const m = await (await fetch(base + 'fx_manifest.json')).json();
      await Promise.all(Object.keys(m).map(n => new Promise(res => { const im = new Image(); im.onload = () => { this.fx[n] = Object.assign({ img: im }, m[n]); res(); }; im.onerror = () => res(); im.src = base + n + '.png'; }))); } catch (e) { console.warn('fx gagal', e); }
  }
  /* gambar frame strip FX: anchor (ax,ay) dalam fraksi frame, lebar tujuan w (px) */
  drawStrip(x, name, frame, cx, cy, w, flip, ax, ay, rot) {
    const F = this.fx[name]; if (!F) return false; frame = Math.max(0, Math.min(F.n - 1, frame | 0)); const h = w * F.fh / F.fw; ax = ax == null ? .5 : ax; ay = ay == null ? .5 : ay;
    x.save(); x.translate(cx, cy); if (rot) x.rotate(rot); if (flip) x.scale(-1, 1); x.drawImage(F.img, frame * F.fw, 0, F.fw, F.fh, -ax * w, -ay * h, w, h); x.restore(); return true;
  }
  fxAnim(name, wx, wy, wm, o) { const F = this.fx[name]; if (!F) return; const p = this.arena.project(wx, wy, 0), s = this.arena.ppm(wx); this.parts.push(new Part(Object.assign({ x: p.x, y: p.y, type: 'fxanim', fxn: name, life: Math.max(4, Math.round(F.n * 60 / Math.max(1, F.fps))), size: wm * s }, o || {}))); }
  getNpc(id) { return this.npcs[id] || (this.npcs[id] = UGx().create(id, { secondary: true, inPlace: true })); }
  resize(w, h, dpr) { this.w = w; this.h = h; this.dpr = dpr; this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); }
  setActors(a0, a1) { this.actors = [a0, a1]; }

  /* sinkronkan animasi UCS dari state sim */
  poseActor(f, actor, dt) { this.poseAnim(f.anim, f.face, actor, dt); }
  poseAnim(a, face, actor, dt) {
    const UG = UGx();
    actor.facing = face; actor.inPlace = true; actor.autoIdle = true;
    const prev = actor._an;
    if (a.name === 'walk' || a.name === 'run') {
      if (!actor.clip || actor.clip.name !== a.name) actor.playClip(a.name, 1, true);
      const G = 270 * actor.cfg.bones.thigh / 136; const ws = actor.worldScale; const base = G * ws / 1.08;   // px/s @ speed=1
      const mps = a.speed, pxs = mps * this.ppm; actor.clip.speed = clamp(pxs / base, .3, 3) * (a.back ? -1 : 1);
    } else if (a.t != null) {
      if (!actor.clip || actor.clip.name !== a.name) { actor.playClip(a.name, 0, false); }
      actor.clip.t = a.t; actor.clip.speed = 0; actor.clip.loop = false;
    } else {
      if (!actor.clip || actor.clip.name !== a.name) actor.playClip(a.name, 1, true);
      actor.clip.loop = true; actor.clip.speed = 1;
    }
    actor._an = a.name; actor.update(dt);
  }

  burst(x, y, n, o) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = (o.spd || 300) * (.4 + Math.random() * .8); this.parts.push(new Part(Object.assign({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (o.up || 0), life: (o.life || 24) * (.6 + Math.random() * .8), size: (o.size || 10) * (.6 + Math.random()), g: o.g || 0 }, o, { spd: 0 }))); } }
  /* event dari sim → VFX */
  onEvent(e, M) {
    const S = this.arena;
    switch (e.type) {
      case 'hit': {
        const p = this.world(e.x, e.y), pw = e.power || 1; if (e.who >= 0) this.hitFlash[e.who] = 5;
        this.parts.push(new Part({ x: p.x, y: p.y, type: 'star', life: 12 + pw * 3, size: 34 + pw * 22, color: pw === 3 ? '#fff176' : pw === 2 ? '#ffffff' : '#ffe0b2', rot: Math.random() * 6 }));
        this.burst(p.x, p.y, 4 + pw * 4, { spd: 260 + pw * 120, life: 18, size: 7 + pw * 2, color: '#fff7c2', type: 'spark' });
        if (e.reflect) this.parts.push(new Part({ x: p.x, y: p.y, type: 'ring', life: 14, size: 20, grow: 14, color: '#fff' }));
        if (e.fx === 'splat') this.fxAnim('telur_splat', e.x, e.y, 1.5); else if (e.fx === 'tampar') this.fxAnim('tampar', e.x, e.y, 1.4); else if (e.fx === 'bulu') this.fxAnim('bulu', e.x, e.y, 1.1);
        if (e.fx === 'stamp') this.stampFx(p); if (e.fx === 'hair') this.burst(p.x, p.y, 8, { spd: 220, life: 36, size: 8, color: '#2b1d18', g: 600, type: 'dot' });
        S.react(e.x, pw); break;
      }
      case 'block': { const p = this.world(e.x, e.y); this.parts.push(new Part({ x: p.x, y: p.y, type: 'shield', life: 12, size: 50, color: '#8fd0ff' })); this.burst(p.x, p.y, 5, { spd: 200, life: 14, size: 6, color: '#bfe6ff', type: 'spark' }); break; }
      case 'perfect': { const p = this.world(e.x, e.y); this.parts.push(new Part({ x: p.x, y: p.y, type: 'ring', life: 18, size: 20, grow: 18, color: '#ffe082' })); this.burst(p.x, p.y, 12, { spd: 380, life: 22, size: 8, color: '#ffe082', type: 'spark' }); this.text('PERFECT!', p.x, p.y - 40, '#ffe082', 34); break; }
      case 'dust': { const p = this.world(e.x, e.y); this.burst(p.x, p.y, 5, { spd: 140, life: 22, size: 16, color: 'rgba(220,205,180,.8)', type: 'puff', up: 40 }); break; }
      case 'smoke': { const p = this.world(e.x, e.y); this.burst(p.x, p.y, 9, { spd: 160, life: 30, size: 26, color: 'rgba(235,230,255,.9)', type: 'puff' }); break; }
      case 'burst': { const p = this.world(e.x, e.y); this.burst(p.x, p.y, 16, { spd: 330, life: 30, size: 10, color: e.color || '#fff', type: 'spark' }); if (e.ring) this.parts.push(new Part({ x: p.x, y: p.y, type: 'ring', life: 24, size: 20, grow: 14, color: e.color || '#fff' })); break; }
      case 'banner': { const f = M.f[e.who]; const p = this.world(f.x, f.y + 2.15 * f.size); this.text(e.text, p.x, p.y, e.color || '#fff', 30, 56, true); break; }
      case 'dmg': { if (e.n >= 1) { const f = M.f[e.who]; const p = this.world(f.x, f.y + 1.9 * f.size); this.text(String(e.n), p.x + (Math.random() - .5) * 40, p.y, e.chip ? '#9ecfff' : '#fff', e.n > 60 ? 38 : 28, 34); } break; }
      case 'combo': this.combo[e.who] = { n: e.n, dmg: e.dmg, t: 90 }; break;
      case 'rage': { this.flash = 1; const f = M.f[e.who]; const p = this.world(f.x, f.y + 1); this.parts.push(new Part({ x: p.x, y: p.y, type: 'ring', life: 30, size: 30, grow: 22, color: '#ff5252' })); this.bigText(e.text + '!', f.def.color); break; }
      case 'cutin': this.cut = { who: e.who, title: e.title, color: e.color, accent: e.accent, t: 0, dur: 46 }; this.flash = 1; break;
      case 'ko': this.bigText('K.O.!', '#ff5252', 90); this.flash = 1; break;
      case 'timeout': this.bigText('WAKTU HABIS', '#ffd54f', 80); break;
      case 'fight': this.bigText('MULAI!', '#fff', 70); break;
      case 'intro': this.bigText('RONDE ' + e.round, '#fff', 80); break;
      case 'ultfx': { const p = this.world(e.x, 1.1); if (e.fx === 'broom') this.fxAnim('sapu_fx', e.x, 1.1, 2.2, { flip: M.f[e.who].face < 0 }); if (e.fx === 'tampar') this.fxAnim('tampar', e.x, 1.2, 1.4); if (e.fx === 'slash') for (let i = 0; i < 2; i++) this.parts.push(new Part({ x: p.x + (Math.random() - .5) * 120, y: p.y + (Math.random() - .5) * 140, type: 'slash', life: 8, size: 90 + Math.random() * 60, rot: Math.random() * 3, color: '#fff' })); if (e.fx === 'boom') this.parts.push(new Part({ x: p.x, y: p.y, type: 'ring', life: 16, size: 30, grow: 30, color: '#ff9800' })); break; }
      case 'beamfx': this.speedLines = 6; break;
      case 'swing': this.swings.push({ who: e.who, type: e.sw, len: e.len, age: 0 }); break;
      case 'shock': this.fxAnim('shock', e.x, .05, 3.4, { ay: .72 }); this.shake = Math.max(this.shake, 10); break;
      case 'sow': { const f = M.f[e.who]; this.fxAnim('pakan', f.x + f.face * 1.1 * f.size, 1.6 * f.size, 1.6, { flip: f.face < 0 }); break; }
      case 'rain_spawn': this.rainItems.push({ x: e.x, t: 0, fall: e.fall, item: e.item, seed: Math.random() * 3 }); break;
      case 'rain_hit': { const p = this.world(e.x, 0); this.burst(p.x, p.y, 6, { spd: 200, life: 20, size: 9, color: '#e8d4a0', type: 'dot', g: 700 }); break; }
      case 'matchEnd': break;
    }
    if (e.type === 'hit' && e.power === 3) this.shake = Math.max(this.shake, 14);
  }
  stampFx(p) { this.parts.push(new Part({ x: p.x, y: p.y, type: 'stampspr', life: 16, size: 80, rot: (Math.random() - .5) * .8 })); }
  bigText(t, c, size) { this.texts.push({ big: true, t, c, size: size || 64, life: 70, age: 0 }); }
  text(t, x, y, c, size, life, pop) { this.texts.push({ t, x, y, c, size, life: life || 40, age: 0, pop }); }
  world(x, y) { const p = this.arena.project(x, y, 0); return p; }

  /* ───────── DRAW ───────── */
  draw(M, dt, opt, frozen) {
    this.frozen = !!frozen; const x = this.x, A = this.arena; opt = opt || {};
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.shadowBlur = 0; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.clearRect(0, 0, this.w, this.h);
    this.shake *= .82; this.flash *= .86; this.speedLines *= .85;
    const sx = this.shake ? (Math.random() - .5) * this.shake : 0, sy = this.shake ? (Math.random() - .5) * this.shake : 0;
    x.save(); x.translate(sx, sy);
    this.ppm = A.ppm(0);
    // bayangan kontak
    for (const f of M.f) { if (f.hidden) continue; const p = A.project(f.x, 0, 0), s = A.ppm(f.x); const k = 1 / (1 + f.y * .5); x.fillStyle = 'rgba(30,20,30,.38)'; x.beginPath(); x.ellipse(p.x, p.y + 2, s * .52 * f.size * k, s * .13 * f.size * k, 0, 0, 7); x.fill(); }
    // zona & barrier belakang
    this.drawZones(M); this.drawBarriers(M);
    // petarung (urut x agar yang jatuh/ult tampil di depan)
    const order = M.f.slice().sort((a, b) => (a.state === 'cine' || a.state === 'ult_pose') - (b.state === 'cine' || b.state === 'ult_pose'));
    for (const f of order) this.drawFighter(M, f, dt);
    for (const f of M.f) if (f.state === 'cine' && f.cineM && f.cineM.assist) this.drawAssist(M, f, dt);
    this.drawProj(M); this.drawRain(M); this.drawSwings(M);
    this.drawParts(dt);
    if (this.showBoxes) this.drawBoxes(M);
    x.restore();
    this.drawOverlays(M, dt);
  }
  buf(side, w, h) {
    const d = this.dpr; this.bufs = this.bufs || [null, null]; let b = this.bufs[side];
    const W = Math.ceil(w * d), H = Math.ceil(h * d);
    if (!b || b.c.width !== W || b.c.height !== H) { const c = document.createElement('canvas'); c.width = W; c.height = H; b = this.bufs[side] = { c, x: c.getContext('2d', { willReadFrequently: true }), w, h }; }
    b.w = w; b.h = h; return b;
  }
  /* gambar aktor UCS ke buffer offscreen slot lalu blit ke layar. wy = tinggi tapak dari tanah (m) */
  blitActor(slot, actor, anim, face, wx, wy, size, dt, tint, alpha, ox) {
    const x = this.x, A = this.arena, pg = A.project(wx, 0, 0), s = A.ppm(wx);
    const bw = Math.max(64, s * size * 4.8), bh = Math.max(64, s * size * 2.7), gy = bh * .92, B = this.buf(slot, bw, bh), bx = B.x;
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.clearRect(0, 0, B.c.width, B.c.height); bx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    bx.globalAlpha = 1; bx.globalCompositeOperation = 'source-over'; bx.shadowBlur = 0;
    actor.x = bw / 2; actor.groundY = gy; actor.scale = s * CHAR_M / REF_H;
    this.poseAnim(anim, face, actor, dt); actor.draw(bx);
    if (tint) { bx.save(); bx.setTransform(1, 0, 0, 1, 0, 0); bx.globalCompositeOperation = 'source-atop'; bx.fillStyle = tint; bx.fillRect(0, 0, B.c.width, B.c.height); bx.restore(); }
    x.save(); x.globalAlpha = alpha == null ? 1 : alpha; x.globalCompositeOperation = 'source-over'; x.shadowBlur = 0;
    x.drawImage(B.c, pg.x - bw / 2 + (ox || 0), pg.y - wy * s - gy, bw, bh); x.restore();
  }
  drawFighter(M, f, dt) {
    const x = this.x, A = this.arena, actor = this.actors[f.side]; if (!actor || f.hidden) return;
    const p = A.project(f.x, f.y, 0), pg = A.project(f.x, 0, 0), s = A.ppm(f.x), sz = f.size;
    let tint = null;
    if (this.hitFlash[f.side] > 0) { this.hitFlash[f.side]--; tint = 'rgba(255,255,255,.5)'; } else if (f.debuff > 0) tint = 'rgba(126,87,194,.28)';
    if (f.st.mode === 'tanggal_tua' || f.st.rage) {
      const cy = pg.y - f.y * s - s * sz * .85, r = s * sz * 1.25, c = f.st.rage ? '255,80,30' : '255,200,40', pu = .75 + Math.sin(M.tick * .25) * .25;
      const gr = x.createRadialGradient(pg.x, cy, r * .2, pg.x, cy, r); gr.addColorStop(0, `rgba(${c},${.28 * pu})`); gr.addColorStop(1, `rgba(${c},0)`); x.fillStyle = gr; x.fillRect(pg.x - r, cy - r, r * 2, r * 2);
    }
    // jejak kecepatan (mis. slide kick)
    if (f.state === 'atk' && f.move && f.move.trail && f.mf > f.move.s && f.mf <= f.move.s + f.move.a + 4) this.drawStrip(x, f.move.trail, (f.mf >> 1) % 4, pg.x - f.face * s * sz * .9, pg.y - s * .45, s * sz * 3.2, f.face < 0, .5, .5);
    let ox = 0; if (f.state === 'block' && f.anim.shake) ox = Math.sin(M.tick * 2) * 3 * f.anim.shake;
    this.blitActor(f.side, actor, f.anim, f.face, f.x, f.y, sz, dt, tint, (f.state === 'getup' && Math.floor(f.stf / 3) % 2) ? .6 : 1, ox);
    if (f.fxF > 0) this.drawOpening(f);
    this.drawBadges(f, pg, s, sz);
    if (f.st.rage && M.tick % 4 === 0) this.parts.push(new Part({ x: p.x + (Math.random() - .5) * s * .6, y: p.y - s * .2, vy: -120, life: 20, size: 12, color: '#ff7043', type: 'dot', a: .8 }));
    if (f.st.mode === 'tanggal_tua' && M.tick % 6 === 0) this.parts.push(new Part({ x: p.x + (Math.random() - .5) * s * .6, y: p.y - s * 1.2, vy: -60, life: 20, size: 10, color: '#ffe082', type: 'star' }));
  }
  /* lencana status di atas kepala (BISU, SILAU, DITANDAI, ...) */
  drawBadges(f, pg, s, sz) {
    const L = []; if (f.silence > 0) L.push(['BISU', '#ab47bc', f.silence]); if (f.noGuard > 0) L.push(['GUARD RUSAK', '#e53935', f.noGuard]); if (f.blind > 0) L.push(['SILAU', '#f9a825', f.blind]); if (f.marked > 0) L.push(['DITANDAI', '#ef6c00', f.marked]);
    if (f.confuse > 0) L.push(['BINGUNG', '#d81b60', f.confuse]); if (f.wet > 0) L.push(['BASAH', '#0288d1', f.wet]); if (f.noJump > 0) L.push(['KAKI BERAT', '#689f38', f.noJump]); if (f.debuff > 0) L.push(['CIUT', '#5e35b1', f.debuff]);
    if (!L.length) return; const x = this.x, fs = Math.max(9, Math.min(15, s * .12)); x.save(); x.font = `800 ${fs}px system-ui,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    let y = pg.y - f.y * s - (1.78 * sz) * s - fs * 1.2;
    for (const [t, col, fr] of L.slice(0, 3)) { const w = x.measureText(t).width + fs * 1.1, h = fs * 1.5; x.globalAlpha = fr < 40 && Math.floor(fr / 4) % 2 ? .45 : 1; x.fillStyle = col; x.strokeStyle = '#0d0b0b'; x.lineWidth = 3; x.beginPath(); x.roundRect(pg.x - w / 2, y - h / 2, w, h, h / 2); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.fillText(t, pg.x, y + 1); y -= h + 3; }
    x.restore();
  }
  /* Emak datang membantu Bocil (ultimate) — aktor UCS NPC */
  drawAssist(M, f, dt) {
    const o = M.f[1 - f.side], T = f.cineT || 0, E = f.cineEnd || 80, npc = this.getNpc(f.cineM.assist), dir = f.face, sz = npc.cfg.size || 1;
    const stand = o.x - dir * 1.1, edge = clamp(f.x - dir * 9, -12, 12); let wx, anim, face = dir;
    const IN = 22, OUT = 26;
    if (T < IN) { const k = 1 - Math.pow(1 - T / IN, 2); wx = edge + (stand - edge) * k; anim = { name: 'run', speed: Math.abs(stand - edge) / (IN / 60) * .9, loop: true }; }
    else if (T < E - OUT) { wx = stand; anim = { name: 'f_broom_thrust', t: .3 + ((T - IN) % 12) / 12 * .3 }; }
    else { const k = Math.min(1, (T - (E - OUT)) / OUT); wx = stand + (edge - stand) * k * k; face = -dir; anim = { name: 'run', speed: Math.abs(stand - edge) / (OUT / 60) * .8, loop: true }; }
    this.blitActor(2, npc, anim, face, wx, 0, sz, dt, null, 1);
    const hp = this.arena.project(f.x, 2.0 * f.size, 0), s = this.arena.ppm(f.x);
    this.drawStrip(this.x, 'haha', Math.floor(T / 7) % 3, hp.x, hp.y - s * .15, s * 1.9, false, .5, .5);
  }
  drawOpening(f) {   // Opening Power: efek visual pada lawan (tanpa mengubah hitbox)
    const x = this.x, p = this.arena.project(f.x, 1, 0), t = performance.now() / 120;
    x.save(); x.globalAlpha = .55; for (let i = 0; i < 10; i++) { const a = i * .63 + t * .2; x.strokeStyle = ['#ff80ab', '#80d8ff', '#ffff8d'][i % 3]; x.lineWidth = 3; x.beginPath(); x.moveTo(p.x + Math.cos(a) * 60, p.y + Math.sin(a) * 90); x.lineTo(p.x + Math.cos(a) * 190, p.y + Math.sin(a) * 260); x.stroke(); } x.restore();
  }
  drawZones(M) {
    const x = this.x, A = this.arena;
    for (const z of M.zones) {
      const a = A.project(z.x, 0, 0), s = A.ppm(z.x), w = z.w * s, fade = Math.min(1, z.life / 20, z.age / 8), sp = SPR[z.sprite];
      x.save(); x.globalAlpha = fade * .92;
      if (z.sprite === 'kelereng') { const F = this.fx.kelereng; if (F) { const kk = Math.min(1, z.age / 10); x.globalAlpha = Math.min(1, z.life / 25) ; for (let i = 0; i < Math.max(2, Math.min(16, (z.left == null ? 8 : z.left) * 2)); i++) { const u = ((i * 7919) % 97) / 97, v = ((i * 104729) % 89) / 89, ms = s * (.13 + (i % 3) * .02); this.drawStrip(x, 'kelereng', i % 6, a.x + (u - .5) * w * kk, a.y - s * .02 + v * s * .12, ms * 2, false, .5, .6); } } }
      else if (z.sprite === 'jam') { x.drawImage(sp, a.x - w / 2, a.y - s * .35, w, s * .5); x.globalAlpha = fade * .25; x.fillStyle = '#ffeb3b'; x.beginPath(); x.ellipse(a.x, a.y, w / 2, s * .13, 0, 0, 7); x.fill(); }
      else if (z.sprite === 'oli') x.drawImage(sp, a.x - w / 2, a.y - s * .1, w, s * .25);
      else if (z.sprite === 'utang') x.drawImage(sp, a.x - s * .4, a.y - s * .3, s * .8, s * .46);
      else if (z.sprite === 'kipas') { const rot = M.tick * .5; x.translate(a.x - z.owner.face * 0, a.y - s * .8); x.rotate(rot); x.drawImage(sp, -s * .45, -s * .45, s * .9, s * .9); x.rotate(-rot); for (let i = 0; i < 5; i++) { x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3; const yy = -s * .5 + i * s * .25, off = ((M.tick * 14 + i * 40) % (w)) - w / 2; x.beginPath(); x.moveTo(off * (z.owner.x < z.x ? 1 : -1), yy); x.lineTo(off * (z.owner.x < z.x ? 1 : -1) + 40, yy); x.stroke(); } }
      else if (z.sprite === 'mesin_kecil') { x.drawImage(sp, a.x - s * .4, a.y - s * .75, s * .8, s * .67); if (M.tick % 5 === 0) this.parts.push(new Part({ x: a.x + (Math.random() - .5) * w * .7, y: a.y - s * .7, vy: -90, vx: (Math.random() - .5) * 60, life: 40, size: 34, color: 'rgba(70,70,75,.75)', type: 'puff', grow: .8 })); }
      x.restore();
    }
  }
  drawBarriers(M) {
    const x = this.x, A = this.arena;
    for (const b of M.barriers) {
      const a = A.project(b.x, 0, 0), s = A.ppm(b.x), sp = SPR[b.sprite], h = b.h * s, w = h * sp.width / sp.height * (b.sprite === 'portal' ? .5 : 1), fade = Math.min(1, b.life / 15, b.age / 6);
      x.save(); x.globalAlpha = fade; x.translate(a.x + (b.shake ? (Math.random() - .5) * 8 : 0), a.y);
      if (b.sprite === 'portal') { x.drawImage(sp, -w / 2 * 3.6, -h * 1.1, w * 3.6, h * 1.1 * .9); }
      else x.drawImage(sp, -w / 2, -h, w, h);
      x.restore();
    }
  }
  drawProj(M) {
    const x = this.x, A = this.arena;
    for (const p of M.proj) {
      const a = A.project(p.x, p.y, 0), s = A.ppm(p.x), sp = SPR[p.sprite];
      if (this.drawFxProj(M, p, a, s)) continue; if (!sp) continue;
      let w = Math.max(p.w * s * (p.sprite === 'sonic' || p.sprite === 'wave' ? 1.5 : 1.4), 26), h = w * sp.height / sp.width;
      if (p.big) { w = p.w * s; h = w * sp.height / sp.width; }
      x.save(); x.translate(a.x, a.y); x.scale(p.vx >= 0 ? 1 : -1, 1);
      if (p.spin || p.sprite === 'surat' || p.sprite === 'indomie' || p.sprite === 'sachet') x.rotate(p.age * .35 * (p.spin ? 1 : .4));
      if (p.sprite === 'energi') { x.rotate(0); const k = 1 + Math.sin(p.age * .6) * .08; x.scale(k, k); }
      x.drawImage(sp, -w / 2, -h / 2, w, h); x.restore();
      if (p.age % 3 === 0 && !p.big) this.parts.push(new Part({ x: a.x, y: a.y, life: 12, size: Math.max(8, w * .2), color: p.sprite === 'energi' ? '#d9a4ff' : 'rgba(255,255,255,.55)', type: 'dot' }));
      if (p.big && p.age % 3 === 0) this.parts.push(new Part({ x: a.x - Math.sign(p.vx) * w * .5, y: a.y - h * .3, vy: -80, life: 30, size: 40, color: 'rgba(60,60,60,.7)', type: 'puff' }));
    }
  }
  drawSwings(M) {
    const x = this.x, A = this.arena;
    for (const w of this.swings) {
      if (!this.frozen) w.age++; const f = M.f[w.who], F = this.fx[w.type === 'sarung' ? 'sarung' : 'sapu_fx']; if (!F || !f) { w.dead = true; continue; }
      const k = Math.floor(w.age * F.fps / 60); if (k >= F.n) { w.dead = true; continue; }
      const o = A.project(f.x + f.face * .4 * f.size, f.y + (w.type === 'sarung' ? 1.12 : 1.0) * f.size, 0), s = A.ppm(f.x);
      if (w.type === 'sarung') this.drawStrip(x, 'sarung', k, o.x, o.y, w.len * s * 1.04 * (384 / 360) , f.face < 0, 10 / 384, .5);
      else this.drawStrip(x, 'sapu_fx', k, o.x, o.y, w.len * s * 1.1, f.face < 0, 30 / 256, .5);
    }
    this.swings = this.swings.filter(w => !w.dead);
  }
  drawFxProj(M, p, a, s) {
    const x = this.x, sp = p.sprite, fl = p.vx < 0; let name = null, frame = 0, w = 0, ay = .5;
    if (sp === 'telur') { name = 'telur'; frame = Math.floor(p.age * .25) % 6; w = s * .62; }
    else if (sp === 'sandal_emak') { name = 'sandal_emak'; frame = Math.floor(p.age * .3) % 4; w = s * .95; }
    else if (sp === 'ayam') { name = 'ayam'; const air = p.y > (p.floor || 0) + .08; frame = air ? 8 + (Math.floor(p.age / 4) % 2) : Math.floor(p.age * .45) % 8; w = s * 1.45; ay = .55; }
    else if (/^gibah\d$/.test(sp)) { name = 'gibah'; frame = +sp.slice(5); w = s * 1.5; }
    else if (sp === 'motor') {
      const F = this.fx.motor; if (!F) return false; const dir = p.vx >= 0 ? 1 : -1, ground = this.arena.project(p.x, 0, 0), W = p.w * s * 1.2, H = W * F.fh / F.fw;
      this.drawStrip(x, 'motor', Math.floor(p.age * .5) % 4, ground.x, ground.y + H * .06, W, dir < 0, .5, 1);
      if (p.rider && this.actors[p.owner.side]) { const sx = (F.seat ? F.seat[0] : .43) - .5; this.blitActor(p.owner.side, this.actors[p.owner.side], { name: 'f_ride', loop: true }, dir, p.x + dir * sx * p.w * 1.2, .28, p.owner.size, 1 / 60, null, 1); }
      if (p.age % 4 === 0) this.parts.push(new Part({ x: ground.x - dir * W * .5, y: ground.y - H * .1, vy: -40, life: 24, size: 26, color: 'rgba(120,120,125,.7)', type: 'puff', grow: .8 }));
      return true;
    } else return false;
    const F = this.fx[name]; if (!F) return false;
    this.drawStrip(x, name, frame, a.x, a.y, w, fl && !/^gibah/.test(sp), .5, ay);
    if (p.age % 4 === 0 && sp !== 'gibah' && !/^gibah/.test(sp)) this.parts.push(new Part({ x: a.x, y: a.y, life: 10, size: Math.max(6, w * .08), color: 'rgba(255,255,255,.5)', type: 'dot' }));
    return true;
  }
  drawRain(M) {
    const x = this.x, A = this.arena;
    for (const r of this.rainItems) { if (!this.frozen) r.t++; const k = r.t / r.fall; if (k >= 1) { r.dead = true; continue; } const gy = A.project(r.x, 0, 0), s = A.ppm(r.x), top = -1.2 * this.h / s * 0 - this.h * .6;
      const y = gy.y - s * 4.2 * (1 - k * k) , sp = SPR[r.item]; if (r.item === 'uang' && this.fx.uang) { x.save(); x.globalAlpha = .35 + k * .3; x.fillStyle = '#000'; x.beginPath(); x.ellipse(gy.x, gy.y + 2, s * .3 * k, s * .07 * k, 0, 0, 7); x.fill(); x.restore(); this.drawStrip(x, 'uang', Math.floor(r.t * .3 + r.seed * 3) % 6, gy.x + Math.sin(r.t * .3 + r.seed) * s * .15, y, s * .75, false); continue; } x.save(); x.globalAlpha = .35 + k * .3; x.fillStyle = '#000'; x.beginPath(); x.ellipse(gy.x, gy.y + 2, s * .4 * k, s * .09 * k, 0, 0, 7); x.fill(); x.restore();
      x.save(); x.translate(gy.x, y); x.rotate(r.t * .2 + r.seed); const w = s * .7; x.drawImage(sp, -w / 2, -w / 2, w, w * sp.height / sp.width); x.restore(); }
    this.rainItems = this.rainItems.filter(r => !r.dead);
  }
  drawParts(dt) {
    const x = this.x;
    for (const p of this.parts) {
      if (!this.frozen) p.age++; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.rot += p.vr; if (p.grow) p.size += p.grow; const k = 1 - p.age / p.life;
      if (k <= 0) continue; x.save(); x.globalAlpha = Math.max(0, p.a * (p.type === 'puff' ? k * .8 : Math.min(1, k * 2)));
      x.translate(p.x, p.y); x.rotate(p.rot);
      switch (p.type) {
        case 'dot': x.fillStyle = p.color; x.beginPath(); x.arc(0, 0, p.size * k, 0, 7); x.fill(); break;
        case 'puff': x.fillStyle = p.color; x.beginPath(); x.arc(0, 0, p.size * (1.3 - k * .5), 0, 7); x.fill(); break;
        case 'spark': x.strokeStyle = p.color; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(-p.vx * dt * 3, -p.vy * dt * 3); x.stroke(); break;
        case 'ring': x.strokeStyle = p.color; x.lineWidth = 8 * k; x.beginPath(); x.arc(0, 0, p.size, 0, 7); x.stroke(); break;
        case 'shield': x.strokeStyle = p.color; x.lineWidth = 7 * k; x.beginPath(); x.arc(0, 0, p.size * (1.2 - k * .3), -1.3, 1.3); x.stroke(); break;
        case 'star': { const R = p.size * (.6 + .4 * k), r = R * .42; x.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r : R; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fillStyle = p.color; x.fill(); x.lineWidth = 5; x.strokeStyle = '#0d0b0b'; x.stroke(); break; }
        case 'slash': x.strokeStyle = p.color; x.lineWidth = 9 * k; x.beginPath(); x.moveTo(-p.size, p.size * .5); x.lineTo(p.size, -p.size * .5); x.stroke(); break;
        case 'fxanim': { const F = this.fx[p.fxn]; if (F) { const k = Math.min(F.n - 1, Math.floor(p.age * F.fps / 60)); x.rotate(-p.rot); this.drawStrip(x, p.fxn, k, 0, 0, p.size, !!p.flip, .5, p.ay == null ? .5 : p.ay); } break; }
        case 'stampspr': { const sp = SPR.stamp, s = p.size * (1.4 - k * .4); x.drawImage(sp, -s / 2, -s / 2, s, s); break; }
      }
      x.restore();
    }
    this.parts = this.parts.filter(p => p.age < p.life);
  }
  drawBoxes(M) {
    const x = this.x, A = this.arena; x.save(); x.lineWidth = 2;
    for (const f of M.f) { const h = f.hurt, a = A.project(h.x0, h.y1, 0), b = A.project(h.x1, h.y0, 0); x.strokeStyle = '#4caf50'; x.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
      const m = f.move; if (f.state === 'atk' && m && m.box && f.mf > m.s && f.mf <= m.s + (m.a || 0)) { const x0 = f.x + f.face * m.box[0], x1 = f.x + f.face * m.box[1]; const c = A.project(Math.min(x0, x1), f.y + m.box[3], 0), d = A.project(Math.max(x0, x1), f.y + m.box[2], 0); x.strokeStyle = '#f44336'; x.strokeRect(c.x, c.y, d.x - c.x, d.y - c.y); } }
    x.restore();
  }
  drawOverlays(M, dt) {
    const x = this.x, W = this.w, H = this.h;
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.speedLines > .5) { x.save(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 3; for (let i = 0; i < 24; i++) { const y = Math.random() * H, l = 80 + Math.random() * 240, xx = Math.random() * W; x.beginPath(); x.moveTo(xx, y); x.lineTo(xx + l, y); x.stroke(); } x.restore(); }
    // teks melayang
    for (const t of this.texts) {
      if (!this.frozen) t.age++; const k = t.age / t.life; if (k >= 1) continue;
      x.save(); x.textAlign = 'center'; x.lineJoin = 'round';
      if (t.big) { const sc = k < .15 ? .4 + k / .15 * .8 : 1.2 - (k - .15) * .25; x.translate(W / 2, H * .38); x.scale(sc, sc); x.globalAlpha = k > .8 ? (1 - k) * 5 : 1; x.font = `900 ${t.size}px "Impact","Arial Black",system-ui`; x.lineWidth = t.size * .22; x.strokeStyle = '#0d0b0b'; x.strokeText(t.t, 0, 0); x.fillStyle = t.c; x.fillText(t.t, 0, 0); }
      else { const rise = t.age * (t.pop ? .5 : 1.2); x.globalAlpha = k > .6 ? (1 - k) / .4 : 1; const pop = t.pop && t.age < 8 ? 1 + (8 - t.age) * .06 : 1; x.translate(t.x, t.y - rise); x.scale(pop, pop); x.font = `900 ${t.size}px "Impact","Arial Black",system-ui`; x.lineWidth = t.size * .2; x.strokeStyle = '#0d0b0b'; x.strokeText(t.t, 0, 0); x.fillStyle = t.c; x.fillText(t.t, 0, 0); }
      x.restore();
    }
    this.texts = this.texts.filter(t => t.age < t.life);
    if (this.flash > .05) { x.fillStyle = `rgba(255,255,255,${this.flash * .5})`; x.fillRect(0, 0, W, H); }
    // cut-in ultimate
    if (this.cut) this.drawCut(M);
    // vignette karena rage
    for (const f of M.f) if (f.st.rage && f.hp > 0) { const g = x.createRadialGradient(W / 2, H / 2, H * .5, W / 2, H / 2, H * 1.1); g.addColorStop(0, 'rgba(255,0,0,0)'); g.addColorStop(1, 'rgba(255,40,0,.16)'); x.fillStyle = g; x.fillRect(0, 0, W, H); break; }
  }
  drawCut(M) {
    const c = this.cut, x = this.x, W = this.w, H = this.h; if (!this.frozen) c.t++; const k = c.t / c.dur; if (k >= 1) { this.cut = null; return; }
    const f = M.f[c.who], actor = this.actors[c.who], slide = k < .2 ? k / .2 : 1, out = k > .85 ? (k - .85) / .15 : 0, dir = c.who === 0 ? 1 : -1;
    x.save(); x.globalAlpha = 1 - out;
    x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(0, 0, W, H);
    const bh = H * .46, by = H * .27; x.save(); x.beginPath(); x.rect(0, by, W, bh); x.clip();
    const g = x.createLinearGradient(0, by, W, by + bh); g.addColorStop(0, c.color); g.addColorStop(1, c.accent); x.fillStyle = g; x.fillRect(0, by, W, bh);
    x.globalAlpha *= .35; x.strokeStyle = '#fff'; x.lineWidth = 4; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.28 + c.t * .01, cx = W * (c.who ? .3 : .7), cy = H / 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * 80, cy + Math.sin(a) * 80); x.lineTo(cx + Math.cos(a) * W, cy + Math.sin(a) * W); x.stroke(); }
    x.restore();
    // karakter besar (pose ult) + judul
    const ease = 1 - Math.pow(1 - slide, 3), off = (1 - ease) * W * .6 * dir * -1;
    x.save(); const prevS = [actor.x, actor.groundY, actor.scale, actor.facing]; actor.facing = dir; actor.x = W * (c.who ? .78 : .22) + off; actor.groundY = by + bh * 1.42; actor.scale = bh * 1.55 / REF_H / (actor.cfg.size || 1);
    if (!actor.clip || actor.clip.name !== 'f_ult') actor.playClip('f_ult', 1, true); actor.update(.016); actor.draw(x); [actor.x, actor.groundY, actor.scale, actor.facing] = prevS; x.restore();
    x.save(); x.beginPath(); x.rect(0, by, W, bh); x.clip();
    x.textAlign = c.who ? 'left' : 'right'; x.lineJoin = 'round'; const tx = c.who ? W * .05 : W * .95, ty = by + bh * .55; x.translate(-off * 1.4, 0);
    let fs = Math.min(H * .15, W * .085); x.font = `900 ${fs}px Poppins,Impact,"Arial Black",system-ui`; while (x.measureText(c.title).width > W * .56 && fs > 12) { fs -= 2; x.font = `900 ${fs}px Poppins,Impact,"Arial Black",system-ui`; }
    x.lineWidth = fs * .22; x.strokeStyle = '#0d0b0b'; x.strokeText(c.title, tx, ty); x.fillStyle = '#fff'; x.fillText(c.title, tx, ty);
    x.font = `800 ${H * .05}px Poppins,system-ui`; x.lineWidth = 6; x.strokeText(f.def.name + ' · ULTIMATE', tx, ty + H * .08); x.fillStyle = '#ffe082'; x.fillText(f.def.name + ' · ULTIMATE', tx, ty + H * .08);
    x.restore();
    x.restore();
  }
}
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
