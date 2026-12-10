/* UJUNG GANG — Director: scene, cue timeline, kamera, subtitle, dan ekspor video/frame/sprite.
 * Muat setelah raka_engine.js + cast_ujung_gang.js */
(function (UG) {
'use strict';

/* ── Scene: semua objek diurutkan berdasarkan depth (occlusion) ── */
class Scene {
  constructor(opt) {
    Object.assign(this, { width: 1920, height: 1080, groundY: 940, terrain: 'flat', actors: {}, props: [], background: null,
      showGround: false, showShadow: true, subtitle: '', camera: { x: 960, y: 540, zoom: 1 } }, opt || {});
  }
  get terrainFn() { return UG.TERRAIN[this.terrain] || UG.TERRAIN.flat; }
  add(id, charId, opt) {
    const a = UG.create(charId || id, Object.assign({ x: 960, groundY: this.groundY, scale: .8 }, opt));
    a.terrain = x => this.terrainFn(x); a.update(0); this.actors[id] = a; return a;
  }
  /** prop: {x, depth, draw(ctx, x, y)}; depth < depth aktor = berada di depan aktor. */
  addProp(p) { this.props.push(p); return p; }
  update(dt) { for (const a of Object.values(this.actors)) a.update(dt); }
  drawGround(ctx) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(-400, this.height + 400);
    for (let x = -400; x <= this.width + 400; x += 4) ctx.lineTo(x, this.groundY + this.terrainFn(x));
    ctx.lineTo(this.width + 400, this.height + 400); ctx.closePath();
    ctx.fillStyle = '#b9b2a8'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#6d665d'; ctx.stroke(); ctx.restore();
  }
  render(ctx, opt) {
    opt = opt || {}; const cam = this.camera;
    ctx.save(); ctx.clearRect(0, 0, this.width, this.height);
    ctx.translate(this.width / 2, this.height / 2); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x, -cam.y);
    if (this.background) ctx.drawImage(this.background, 0, 0, this.width, this.height);
    if (this.showGround) this.drawGround(ctx);
    const items = Object.values(this.actors).filter(a => !a.hidden).map(a => ({ d: a.depth, a }))
      .concat(this.props.map(p => ({ d: p.depth, p }))).sort((m, n) => n.d - m.d);
    for (const it of items) {
      if (it.a) { if (this.showShadow) it.a.drawShadow(ctx); it.a.draw(ctx); }
      else { ctx.save(); it.p.draw(ctx, it.p.x, this.groundY - it.p.depth * 120 + this.terrainFn(it.p.x)); ctx.restore(); }
    }
    ctx.restore();
    if (opt.subtitle !== false && this.subtitle) this.drawSubtitle(ctx);
  }
  drawSubtitle(ctx) {
    ctx.save(); ctx.font = '700 40px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    const words = this.subtitle.split(' '), lines = ['']; 
    for (const w of words) { const t = (lines[lines.length - 1] + ' ' + w).trim(); if (ctx.measureText(t).width > this.width * .8) lines.push(w); else lines[lines.length - 1] = t; }
    lines.forEach((l, i) => { const y = this.height - 40 - (lines.length - 1 - i) * 50; ctx.lineWidth = 9; ctx.strokeStyle = '#0d0b0b'; ctx.strokeText(l, this.width / 2, y); ctx.fillStyle = '#fff'; ctx.fillText(l, this.width / 2, y); });
    ctx.restore();
  }
}

/* ── Director: mainkan naskah JSON secara deterministik ── */
class Director {
  constructor(script, opt) { this.script = script; this.opt = opt || {}; this.reset(); }
  reset() {
    const s = this.script;
    this.scene = new Scene(Object.assign({ terrain: s.terrain || 'flat' }, this.opt));
    for (const a of s.actors) {
      const { id, char, ...o } = a, actor = this.scene.add(id, char || id, o);
      if (o.depth) actor.depth = o.depth;
    }
    this.t = 0; this.cues = s.cues.slice().sort((a, b) => a.t - b.t); this.i = 0; this.tweens = []; this.subEnd = 0;
    this.duration = s.duration || (this.cues.length ? this.cues[this.cues.length - 1].t + 3 : 5);
    this.scene.update(0);
  }
  _tween(obj, to, dur) {
    const from = {}; for (const k in to) from[k] = obj[k];
    this.tweens = this.tweens.filter(w => w.obj !== obj || !Object.keys(to).some(k => k in w.to));
    this.tweens.push({ obj, from, to, t: 0, dur: Math.max(dur || 0, 1e-3) });
  }
  _run(c) {
    const a = this.scene.actors[c.actor];
    if (c.do === 'camera') { const to = {}; for (const k of ['x', 'y', 'zoom']) if (c[k] !== undefined) to[k] = c[k]; return this._tween(this.scene.camera, to, c.dur); }
    if (c.do === 'narasi') { this.scene.subtitle = UG.cleanText(c.text); this.subEnd = c.t + (c.dur || UG.lipSync(c.text, null, c.marks).duration); return; }
    if (!a) throw new Error('Aktor tidak ada: ' + c.actor);
    if (c.do === 'walk') a.walkTo(c.x, c.kind);
    else if (c.do === 'play') a.playClip(c.clip, c.speed, c.loop);
    else if (c.do === 'pose') a.setPose(c.pose, { duration: c.dur });
    else if (c.do === 'emotion') a.setEmotion(c.name);
    else if (c.do === 'say') { const d = c.dur || UG.lipSync(c.text, null, c.marks).duration; a.say(c.text, d, c.marks); this.scene.subtitle = a.cfg.name + ': ' + UG.cleanText(c.text); this.subEnd = c.t + d; }
    else if (c.do === 'face') a.facing = c.facing;
    else if (c.do === 'depth') this._tween(a, { depth: c.to }, c.dur);
    else if (c.do === 'hold') a.hold(c.hand || 'right', c.item);
    else if (c.do === 'visible') a.hidden = !c.value;
    else throw new Error('Cue tidak dikenal: ' + c.do);
  }
  step(dt) {
    while (this.i < this.cues.length && this.cues[this.i].t <= this.t + 1e-6) this._run(this.cues[this.i++]);
    for (const w of this.tweens) {
      w.t += dt; const k = UG.EASE.inOut(Math.min(1, w.t / w.dur));
      for (const p in w.to) w.obj[p] = w.from[p] + (w.to[p] - w.from[p]) * k;
    }
    this.tweens = this.tweens.filter(w => w.t < w.dur);
    this.scene.update(dt); this.t += dt;
    if (this.scene.subtitle && this.t > this.subEnd) this.scene.subtitle = '';
  }
}

/* ── Ekspor ── */
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const toBlob = (c, type) => new Promise(r => c.toBlob(r, type || 'image/png'));
function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
/** Render satu karakter ke canvas transparan, dipotong pas pada gambar. */
function renderCharacter(ch, opt) {
  opt = Object.assign({ shadow: false, pad: 16, size: 2000 }, opt);
  const c = canvas(opt.size, opt.size), g = c.getContext('2d', { willReadFrequently: true });
  const keep = { x: ch.x, groundY: ch.groundY, scale: ch.scale, depth: ch.depth, terrain: ch.terrain };
  Object.assign(ch, { x: opt.size / 2, groundY: opt.size * .78, scale: opt.scale || 1.2, depth: 0, terrain: UG.TERRAIN.flat });
  if (opt.shadow) ch.drawShadow(g); ch.draw(g); Object.assign(ch, keep);
  const d = g.getImageData(0, 0, opt.size, opt.size).data;
  let x0 = opt.size, y0 = opt.size, x1 = 0, y1 = 0;
  for (let y = 0; y < opt.size; y++) for (let x = 0; x < opt.size; x++) if (d[(y * opt.size + x) * 4 + 3] > 4) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const out = canvas(Math.max(1, x1 - x0 + 1 + opt.pad * 2), Math.max(1, y1 - y0 + 1 + opt.pad * 2));
  out.getContext('2d').drawImage(c, opt.pad - x0, opt.pad - y0); return out;
}
/** Spritesheet loop (idle/walk/run, atau clip lain) + metadata. */
function spritesheet(charId, clip, opt) {
  opt = Object.assign({ frames: 16, cell: 512, columns: 4 }, opt);
  const n = opt.frames, cols = opt.columns, rows = Math.ceil(n / cols), W = opt.cell, H = opt.cell;
  const sheet = canvas(W * cols, H * rows), g = sheet.getContext('2d');
  const bird = charId === 'jimbo', scale = bird ? 1.5 : .50, px = W / 2, py = H - 40;
  const ch = UG.create(charId, { x: px, groundY: py, scale, inPlace: true, secondary: false, autoIdle: false });
  const dur = UG.GAIT[clip] ? UG.GAIT[clip].period : UG.CLIPS[clip] ? UG.CLIPS[clip].dur : 2.4;
  ch.playClip(clip); ch.fade = 1;
  for (let i = 0; i < n; i++) {
    if (bird) { ch.phase = i / n; ch.t = ch.time = i / n * dur; }
    else if (UG.GAIT[clip]) { ch.phase = i / n; ch.update(0); }
    else if (clip === 'idle') { const br = Math.sin(i / n * Math.PI * 2); ch.setPose(UG.makePose({ stretch: br * .012, head: { y: br * 3 } }, UG.makePose(ch.cfg.rest, null, ch.cfg), ch.cfg), { duration: 0 }); ch.update(0); }
    else { ch.clip.t = i / n * dur; ch.update(0); }
    g.save(); g.translate((i % cols) * W, Math.floor(i / cols) * H); g.beginPath(); g.rect(0, 0, W, H); g.clip(); ch.draw(g); g.restore();
  }
  const meta = { character: charId, clip, frameWidth: W, frameHeight: H, columns: cols, frames: n, fps: +(n / dur).toFixed(3), pivot: { x: px, y: py },
    rootMotionPerCycle: UG.GAIT[clip] ? +(UG.GAIT[clip].stride * ch.cfg.bones.thigh / 136 * ch.worldScale).toFixed(2) : 0 };
  return { canvas: sheet, meta };
}
/** Data tulang per frame untuk port ke Godot/Unity/Spine. */
function bake(charId, clip, fps) {
  fps = fps || 24;
  const ch = UG.create(charId, { inPlace: true, secondary: false, autoIdle: false }); ch.playClip(clip); ch.fade = 1;
  const dur = UG.GAIT[clip] ? UG.GAIT[clip].period : UG.CLIPS[clip] ? UG.CLIPS[clip].dur : 2.4, frames = [];
  const n = Math.round(dur * fps);
  for (let i = 0; i < n; i++) { ch.update(i ? 1 / fps : 0); frames.push(ch.exportRig()); }
  return { character: charId, clip, fps, units: 'lokal, y ke bawah, derajat', bones: ch.cfg.bones, frames };
}
/* ZIP tanpa kompresi (tanpa library). */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u) { let c = 0xffffffff; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function zip(files) {
  const parts = [], central = [], enc = new TextEncoder(); let offset = 0;
  const head = (len, fields) => { const b = new DataView(new ArrayBuffer(len)); for (const [o, v, s] of fields) s === 2 ? b.setUint16(o, v, true) : b.setUint32(o, v, true); return new Uint8Array(b.buffer); };
  for (const f of files) {
    const name = enc.encode(f.name), data = f.data, crc = crc32(data);
    const local = head(30, [[0, 0x04034b50, 4], [4, 20, 2], [12, 33, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, name.length, 2]]);
    central.push(head(46, [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [14, 33, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [42, offset, 4]]), name);
    parts.push(local, name, data); offset += 30 + name.length + data.length;
  }
  const size = central.reduce((a, b) => a + b.length, 0);
  const end = head(22, [[0, 0x06054b50, 4], [8, files.length, 2], [10, files.length, 2], [12, size, 4], [16, offset, 4]]);
  return new Blob(parts.concat(central, [end]), { type: 'application/zip' });
}
/** Urutan PNG (frame-akurat, alpha utuh) dalam satu ZIP. */
async function renderSequence(script, opt, onProgress) {
  opt = Object.assign({ fps: 24, subtitle: false }, opt);
  const d = new Director(script, opt.scene), c = canvas(d.scene.width, d.scene.height), g = c.getContext('2d'), files = [];
  const total = Math.round(d.duration * opt.fps);
  for (let i = 0; i < total; i++) {
    d.step(i ? 1 / opt.fps : 0); d.scene.render(g, { subtitle: opt.subtitle });
    files.push({ name: 'frame_' + String(i + 1).padStart(5, '0') + '.png', data: new Uint8Array(await (await toBlob(c)).arrayBuffer()) });
    if (onProgress) onProgress((i + 1) / total);
  }
  return zip(files);
}
Object.assign(UG, { Scene, Director, exporter: { canvas, toBlob, download, renderCharacter, spritesheet, bake, zip, renderSequence } });
})(typeof window !== 'undefined' ? window.UG : globalThis.UG);
