/* KOMPLEK RIBUT — Fighting Core. Fixed timestep 60 Hz, deterministik (seeded RNG), data-driven (data.js).
 * Tidak memakai DOM → dapat diuji di Node (tools/simtest.mjs). */
import { TUNE as T, BASE, ROSTER, BY_ID } from './data.js';

export const DT = 1 / 60;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const emptyIn = () => ({ l: 0, r: 0, u: 0, d: 0, A: 0, B: 0, C: 0, D: 0, G: 0, U: 0 });
const BTN = ['A', 'B', 'C', 'D', 'U'];
const FXK = ['silence','stealMeter','blind','marked','noGuard','noJump','confuse','wet','cdAdd','cdRefund','heal','pull','lock','wallBonus','meterDrain','erase','guardBreak','chip'];
const STATUS_TXT = { silence: ['BISU!', '#ce93d8'], noGuard: ['GUARD RUSAK!', '#ef5350'], blind: ['SILAU!', '#fff176'], marked: ['DITANDAI!', '#ff8a65'], confuse: ['BINGUNG!', '#f48fb1'], wet: ['BASAH!', '#81d4fa'], noJump: ['KAKI BERAT!', '#aed581'] };
const ACTIONABLE = new Set(['idle', 'walk', 'crouch', 'guard', 'jump', 'land']);

export class Fighter {
  constructor(def, side, match) {
    this.def = def; this.side = side; this.m = match; this.id = def.id; this.size = def.size || 1;
    this.maxHp = def.hp; this.hp = def.hp; this.meter = 0; this.wins = 0;
    this.in = emptyIn(); this.prev = emptyIn(); this.buf = { A: 0, B: 0, C: 0, D: 0, U: 0 };
    this.stats = { dmg: 0, hits: 0, maxCombo: 0, blocks: 0, specials: 0 };
    this.reset(side ? 2.6 : -2.6, side ? -1 : 1);
  }
  reset(x, face, keepHp) {
    this.x = x; this.px = x; this.y = 0; this.vx = 0; this.vy = 0; this.face = face; this.state = 'idle'; this.stf = 0; this.stun = 0; this.stunMax = 1;
    this.hidden = false; this.silence = 0; this.noGuard = 0; this.blind = 0; this.marked = 0; this.confuse = 0; this.wet = 0; this.noJump = 0; this.move = null; this.mf = 0; this.hitSet = null; this.cancelUntil = -1; this.connected = false; this.chainA = 0; this.chainT = 0;
    this.cd = [0, 0, 0]; this.cdMax = [1, 1, 1]; this.invuln = 0; this.armor = false; this.crouch = false; this.airUsed = false;
    this.comboTaken = 0; this.comboDmg = 0; this.debuff = 0; this.slowF = 0; this.slickT = 0; this.fxF = 0; this.guardF = 99; this.counterOn = false;
    this.pending = []; this.anim = { name: 'f_stance', t: 0, loop: true }; this.walkV = 0; this.kdF = 0; this.lastMoveName = '';
    this.st = { style: 0, mode: null, modeF: 0, stance: 'stand', rage: false, rageF: 0, rageUsed: false };
    if (!keepHp) this.hp = this.maxHp;
    this.lastHitBy = null; this.stateOut = null;
  }
  get facingFwd() { return this.face; }
  get hurt() {
    const w = T.bodyW * this.size * (this.st.stance === 'crawl' ? 1.25 : 1), crawl = this.st.stance === 'crawl';
    const h = (crawl ? .85 : (this.crouch ? T.crouchH : T.bodyH)) * this.size;
    return { x0: this.x - w / 2, x1: this.x + w / 2, y0: this.y, y1: this.y + h };
  }
  get airborne() { return this.y > .001; }
  get dmgMul() { return (this.st.mode === 'tanggal_tua' ? 1.3 : 1) * (this.st.rage ? 1.15 : 1) * (this.debuff > 0 ? .65 : 1); }
  get takenMul() { return (this.st.mode === 'tanggal_tua' ? 1.25 : 1) * (this.marked > 0 ? 1.25 : 1); }
  get speedMul() { return (this.st.mode === 'tanggal_tua' ? 1.25 : 1) * (this.st.rage ? 1.08 : 1) * (this.slowF > 0 ? this.slowMag : 1) * (this.debuff > 0 ? .85 : 1) * (this.wet > 0 ? .85 : 1); }
  fwd() { return this.in.F ? 1 : (this.face > 0 ? this.in.r : this.in.l); }
  back() { return this.face > 0 ? this.in.l : this.in.r; }
  setInput(i) {
    this.prev = this.in; this.in = Object.assign(emptyIn(), i || {});
    if (this.confuse > 0) { const l = this.in.l; this.in.l = this.in.r; this.in.r = l; }
    for (const b of BTN) { if (this.in[b] && !this.prev[b]) this.buf[b] = T.bufferFrames; }
  }
  decBuf() { for (const b of BTN) if (this.buf[b] > 0) this.buf[b]--; }
}

export class Match {
  /** o: {p1,p2 (id), size:{id:n}, ai:[null|level,null|level], seed, training, rounds, hp:[hp1,hp2]} */
  constructor(o) {
    this.o = o; this.rng = mulberry32(o.seed || 1234); this.tick = 0; this.events = [];
    const d1 = Object.assign({}, BY_ID[o.p1]), d2 = Object.assign({}, BY_ID[o.p2]);
    d1.size = (o.size && o.size[o.p1]) || d1.size || 1; d2.size = (o.size && o.size[o.p2]) || d2.size || 1;
    this.f = [new Fighter(d1, 0, this), new Fighter(d2, 1, this)];
    if (o.hp) { if (o.hp[0] != null) this.f[0].hp = o.hp[0]; if (o.hp[1] != null) this.f[1].hp = o.hp[1]; }
    this.training = !!o.training; this.roundsToWin = o.rounds || T.roundsToWin;
    this.round = 1; this.phase = 'intro'; this.phaseF = 0; this.time = T.roundTime; this.timeF = 0; this.hitstop = 0; this.freeze = 0; this.slow = false;
    this.proj = []; this.barriers = []; this.zones = []; this.fx = []; this.rain = []; this.winner = -1; this.roundWinner = -2; this.shakeAmt = 0;
    this.keepHp = !!(o.hp); this.log = [];
    this.emit('intro', { round: this.round });
  }
  emit(type, d) { d = d || {}; d.type = type; this.events.push(d); return d; }
  drain() { const e = this.events; this.events = []; return e; }
  rand() { return this.rng(); }
  opp(f) { return this.f[1 - f.side]; }

  /* ───────────────── STEP ───────────────── */
  step(inputs) {
    this.tick++;
    for (let i = 0; i < 2; i++) this.f[i].setInput(inputs[i]);
    if (this.freeze > 0) { this.freeze--; return; }
    if (this.hitstop > 0) { this.hitstop--; return; }
    this.phaseF++;
    if (this.phase === 'intro') {
      for (const f of this.f) { f.anim = { name: f.def.introClip || 'f_intro', t: clamp(this.phaseF / 90, 0, 1), loop: false }; }
      if (this.phaseF === 70) this.emit('voice', { who: 0, kind: 'intro' });
      if (this.phaseF === 100) this.emit('voice', { who: 1, kind: 'intro' });
      if (this.phaseF >= 150) { this.phase = 'fight'; this.phaseF = 0; for (const f of this.f) f.state = 'idle'; this.emit('fight'); }
      return;
    }
    if (this.phase === 'fight' || this.phase === 'ko') this.fightStep();
    if (this.phase === 'ko') {
      if (this.phaseF > 110) this.endRound();
    } else if (this.phase === 'roundEnd') {
      for (const f of this.f) this.updateAnim(f);
      if (this.phaseF > 170) this.nextRound();
    } else if (this.phase === 'matchEnd') {
      for (const f of this.f) this.updateAnim(f);
    }
  }

  fightStep() {
    const [a, b] = this.f;
    for (const f of this.f) this.timers(f);
    for (const f of this.f) this.think(f);
    this.updateZones(); this.updateProj(); this.updateRain();
    for (const f of this.f) this.updateMoveHits(f);
    for (const f of this.f) this.physics(f);
    this.pushApart(a, b);
    for (const f of this.f) { f.px = f.x; f.decBuf(); this.updateAnim(f); }
    for (const f of this.f) this.checkRage(f);
    if (this.phase === 'fight') {
      if (!this.training) {
        this.timeF++; if (this.timeF >= 60) { this.timeF = 0; this.time--; if (this.time <= 0) { this.time = 0; this.timeOut(); } }
      } else this.trainingTick();
      if (a.hp <= 0 || b.hp <= 0) this.koRound();
    }
  }

  timers(f) {
    for (let i = 0; i < 3; i++) if (f.cd[i] > 0) f.cd[i]--;
    if (f.invuln > 0) f.invuln--; if (f.debuff > 0) f.debuff--; if (f.fxF > 0) f.fxF--;
    if (f.slowF > 0) f.slowF--; if (f.guardF < 99) f.guardF++;
    for (const k of ['silence', 'noGuard', 'blind', 'marked', 'confuse', 'wet', 'noJump']) if (f[k] > 0) f[k]--;
    if (f.st.modeF > 0) { f.st.modeF--; if (f.st.modeF === 0) { f.st.mode = null; this.emit('banner', { who: f.side, text: 'MODE SELESAI', color: '#bbb' }); } }
    if (f.st.rage) { f.st.rageF--; if (f.st.rageF <= 0) f.st.rage = false; }
    if (f.chainT > 0) { f.chainT--; if (f.chainT === 0) f.chainA = 0; }
    f.stf++;
    if (f.meter > T.meterMax) f.meter = T.meterMax;
    if (this.training) f.meter = Math.max(f.meter, 100);
  }

  checkRage(f) {
    if (f.st.rageUsed || f.hp <= 0 || this.phase !== 'fight') return;
    if (f.hp <= f.maxHp * T.rageHpRatio) {
      f.st.rageUsed = true; f.st.rage = true; f.st.rageF = T.rageDur; f.meter = Math.min(T.meterMax, f.meter + 35);
      this.emit('rage', { who: f.side, text: f.def.rage }); this.emit('sfx', { name: 'rage' });
    }
  }
  trainingTick() {
    for (const f of this.f) {
      if (f.hp < f.maxHp && f.state === 'idle' && f.stf > 90) f.hp = Math.min(f.maxHp, f.hp + 20);
      if (f.state === 'ko') { f.hp = f.maxHp; f.reset(f.x, f.face, false); }
    }
  }

  /* ───────────────── Think (input → state) ───────────────── */
  think(f) {
    const o = this.opp(f), I = f.in;
    const st = f.state;
    // pending timed actions (spawns / sequence)
    if (f.pending.length) { f.pending = f.pending.filter(p => { if (--p.t <= 0) { p.fn(); return false; } return true; }); }
    switch (st) {
      case 'idle': case 'walk': case 'crouch': case 'guard': case 'land': this.groundThink(f, o); break;
      case 'jump': this.airThink(f, o); break;
      case 'atk': this.tickAtk(f, o); break;
      case 'hit': case 'block': if (--f.stun <= 0) { f.stun = 0; this.toIdle(f); f.comboTaken = 0; f.comboDmg = 0; } break;
      case 'launched': case 'thrown': break; // physics handles landing
      case 'down': if (--f.kdF <= 0) { f.state = 'getup'; f.stf = 0; f.kdF = 24; f.invuln = Math.max(f.invuln, 26); } break;
      case 'getup': if (--f.kdF <= 0) { this.toIdle(f); f.comboTaken = 0; f.comboDmg = 0; } break;
      case 'cine': this.tickCine(f, o); break;
      case 'locked': if (--f.stun <= 0) { this.toIdle(f); } break;
      case 'ult_pose': this.tickUltPose(f, o); break;
      case 'counter': this.tickCounter(f, o); break;
      case 'ko': case 'win': break;
    }
  }
  toIdle(f) { f.state = 'idle'; f.stf = 0; f.move = null; f.armor = false; f.counterOn = false; f.crouch = false; }

  faceOpp(f) { const o = this.opp(f); if (Math.abs(o.x - f.x) > .05) f.face = o.x > f.x ? 1 : -1; }

  groundThink(f, o) {
    const I = f.in, D = f.def;
    if (f.state !== 'land') this.faceOpp(f); else if (f.stf >= 4) f.state = 'idle';
    f.crouch = false; f.walkV = 0;
    const crawl = f.st.stance === 'crawl';
    // 1) buffered actions
    if (this.tryAction(f, o)) return;
    // 2) guard
    if (f.noGuard <= 0 && (I.G || (f.back() && o.state === 'atk' && Math.abs(o.x - f.x) < 3.2))) {
      if (f.state !== 'guard') { f.guardF = 0; }
      f.state = 'guard'; f.crouch = !!I.d || crawl; f.vx = 0; f.walkV = 0; return;
    }
    // 3) jump / crouch / move
    if (I.u && !crawl && f.state !== 'land' && f.noJump <= 0) { this.jump(f); return; }
    if (I.d) { f.crouch = true; f.state = 'crouch'; f.vx = 0; return; }
    const dir = (I.r ? 1 : 0) - (I.l ? 1 : 0);
    if (dir && f.stun <= 0) {
      const fwd = dir === f.face; let sp = (crawl && D.crawl ? D.crawl.walk : (fwd ? D.walk : D.back)) * f.speedMul;
      f.walkV = dir * sp; f.vx = f.walkV; f.state = 'walk'; f.crouch = crawl;
      if (f.slickT > 0) f.vx *= 1.4;
    } else { f.state = f.state === 'land' ? 'land' : 'idle'; f.vx = 0; f.crouch = crawl; }
    f.crouch = f.crouch || crawl;
  }
  jump(f) {
    f.state = 'jump'; f.stf = 0; f.vy = T.jumpV; f.y = .01; f.airUsed = false;
    const dir = (f.in.r ? 1 : 0) - (f.in.l ? 1 : 0);
    f.vx = dir * f.def.walk * 1.15 * f.speedMul; this.emit('sfx', { name: 'jump' }); this.emit('dust', { x: f.x, y: 0 });
  }
  airThink(f, o) {
    this.faceOpp(f);
    if (this.tryAction(f, o)) return;
  }

  /* pilih aksi dari buffer. return true jika aksi dimulai */
  tryAction(f, o, fromCancel) {
    const b = f.buf, I = f.in, air = f.airborne;
    if (f.silence > 0 && (b.U > 0 || b.C > 0)) { if (b.U === T.bufferFrames || b.C === T.bufferFrames) this.emit('sfx', { name: 'deny' }); b.U = 0; b.C = 0; }
    const fwd = f.fwd(), crawl = f.st.stance === 'crawl';
    if (b.U > 0 && !air && f.meter >= T.meterMax && f.def.ult) { b.U = 0; this.startUlt(f, o); return true; }
    if (b.D > 0 && !air && !fromCancel) { b.D = 0; return this.startMove(f, this.mk(f, 'D')); }
    if (b.C > 0 && !air) {
      const i = fwd ? 1 : (I.d || I.S3) ? 2 : 0; const sp = f.def.specials[i];
      if (f.cd[i] <= 0) { b.C = 0; return this.startSpecial(f, i, sp); }
      else if (b.C === T.bufferFrames) { this.emit('sfx', { name: 'deny' }); b.C = 0; }
    }
    if (b.B > 0) {
      b.B = 0; let key;
      if (air) key = f.airUsed ? null : 'JB';
      else if (crawl) key = 'CRAWL_B'; else if (I.d) key = 'CB'; else if (I.u) key = 'BU'; else if (fwd && f.state === 'walk') key = 'BF'; else key = 'B';
      if (key) return this.startMove(f, this.mk(f, key));
    }
    if (b.A > 0) {
      b.A = 0; let key;
      if (air) key = f.airUsed ? null : 'JA';
      else if (crawl) key = 'CRAWL_A'; else if (I.d) key = 'CA'; else key = f.chainA === 0 ? 'A' : f.chainA === 1 ? 'A2' : 'A3';
      if (key) return this.startMove(f, this.mk(f, key));
    }
    return false;
  }

  /* bangun data jurus final (mod karakter, style, mode) */
  mk(f, key) {
    const D = f.def; let b;
    if (key === 'CRAWL_A') b = Object.assign({}, BASE.CA, D.crawl.A, { id: 'A', rank: 1 });
    else if (key === 'CRAWL_B') b = Object.assign({}, BASE.CB, D.crawl.B, { id: 'B', rank: 2 });
    else b = Object.assign({}, BASE[key]);
    b.key = key; b.name = key;
    const g = b.id === 'D' ? 'A' : b.id;
    let mod = Object.assign({ dmg: 1, s: 0, reach: 1 }, D.mod[g] || {});
    if (D.styles && b.id !== 'D') { const sm = D.styles[f.st.style][g.toLowerCase()]; mod = { dmg: mod.dmg * sm.dmg, s: mod.s + sm.s, reach: mod.reach * sm.reach }; }
    b.s = Math.max(3, b.s + mod.s); b.dmg = Math.round(b.dmg * mod.dmg * f.dmgMul);
    if (b.throwDmg) b.throwDmg = Math.round(b.throwDmg * f.dmgMul);
    if (f.blind > 0) mod.reach *= .7;
    b.box = [b.box[0] * f.size, b.box[1] * f.size * mod.reach, b.box[2] * f.size, b.box[3] * f.size];
    if (b.air) { b.r = 0; }
    b.kind = b.grab ? 'grab' : 'melee';
    return b;
  }

  startMove(f, m) {
    if (!m) return false;
    f.state = 'atk'; f.stf = 0; f.move = m; f.mf = 0; f.hitSet = new Set(); f.connected = false; f.cancelUntil = -1; f.crouch = m.key === 'CA' || m.key === 'CB' || (f.st.stance === 'crawl');
    if (m.air) f.airUsed = true; else f.vx = 0;
    if (m.id === 'A' && !m.air && !f.crouch) { f.chainA = Math.min(2, f.chainA + 1); f.chainT = 28; } else if (m.id !== 'A') f.chainA = 0;
    this.emit('sfx', { name: m.whiff || 'whoosh_l' });
    if (m.id === 'B' || m.kind === 'grab') this.emit('voice', { who: f.side, kind: 'atk' });
    f.lastMoveName = m.key; return true;
  }

  startSpecial(f, i, sp) {
    const m = Object.assign({}, sp, { key: 'S' + i, special: true, id: 'C', rank: 3, slot: i });
    m.dmg = Math.round((sp.dmg || 0) * f.dmgMul);
    if (sp.box) m.box = [sp.box[0] * f.size, sp.box[1] * f.size, sp.box[2] * f.size, sp.box[3] * f.size];
    m.total = m.s + (m.a || 0) + m.r; m.gain = 6;
    f.cd[i] = sp.cd || 0; f.cdMax[i] = Math.max(1, sp.cd || 1);
    f.stats.specials++;
    f.state = 'atk'; f.stf = 0; f.move = m; f.mf = 0; f.hitSet = new Set(); f.connected = false; f.cancelUntil = -1; f.vx = 0; f.crouch = false; f.chainA = 0;
    f.armor = false;
    this.emit('banner', { who: f.side, text: sp.name, color: f.def.color });
    this.emit('voice', { who: f.side, kind: 'atk', special: true });
    if (sp.kind === 'teleport') f.invuln = Math.max(f.invuln, sp.invuln + sp.s);
    if (sp.kind === 'counter') { f.state = 'counter'; f.stf = 0; f.counterOn = false; }
    return true;
  }

  /* ───────────── ATTACK STATE ───────────── */
  tickAtk(f, o) {
    const m = f.move; if (!m) { this.toIdle(f); return; }
    const mf = f.mf, act = mf >= m.s && mf < m.s + (m.a || 0);
    f.armor = !!(m.armor && mf >= m.armor[0] && mf < m.armor[1]);
    // cancel
    if (f.connected && f.mf <= f.cancelUntil && !m.air && m.kind !== 'ult') {
      const b = f.buf;
      let ok = false;
      if (b.U > 0 && f.meter >= T.meterMax && f.def.ult) ok = true;
      else if (b.C > 0 && m.rank < 3) { const i = f.fwd() ? 1 : (f.in.d || f.in.S3) ? 2 : 0; ok = f.cd[i] <= 0; }
      else if (b.B > 0 && m.rank < 2) ok = true;
      else if (b.A > 0 && m.id === 'A' && f.chainA < 3 && m.key !== 'CA') ok = f.chainA < 3 && m.key.startsWith('A');
      else if (b.B > 0 && m.id === 'A' && m.rank === 1) ok = true;
      if (ok) { f.cancelUntil = -1; this.emit('cancel', { who: f.side }); if (this.tryAction(f, o, true)) return; }
    }
    if (m.sow && mf === m.s) this.emit('sow', { who: f.side });
    if (m.swing && mf === m.s) { this.emit('swing', { who: f.side, sw: m.swing, len: m.box ? m.box[1] : 2 }); this.emit('sfx', { name: m.swing === 'sarung' ? 'whip' : 'broom' }); }
    // jenis jurus
    switch (m.kind) {
      case 'proj': for (const sp of m.spawns) if (sp.f === mf) this.spawnProj(f, sp); break;
      case 'barrier': if (m.barrier.f === mf) this.spawnBarrier(f, m); break;
      case 'zone': if (m.zone.f === mf) this.spawnZone(f, m); break;
      case 'dash': if (m.hop && mf === m.s) { f.vy = m.hop; f.y = .02; } if (act) { f.vx = f.face * m.vx; if (mf % 3 === 0) this.emit('dust', { x: f.x, y: 0 }); } else if (mf === m.s + m.a) f.vx = 0; break;
      case 'taunt': if (mf === m.s) this.doTaunt(f, o, m); break;
      case 'style': if (mf === m.s) { f.st.style = (f.st.style + 1) % f.def.styles.length; const sn = f.def.styles[f.st.style]; f.meter = Math.min(100, f.meter + (m.meter || 0)); this.emit('banner', { who: f.side, text: 'GAYA ' + sn.name, color: sn.color }); this.emit('sfx', { name: 'switch' }); } break;
      case 'teleport': if (mf === m.s) this.doTeleport(f, o, m); break;
      case 'buff': if (mf === m.s) { f.st.mode = m.mode; f.st.modeF = m.dur; this.emit('sfx', { name: 'powerup' }); this.emit('burst', { x: f.x, y: 1, color: f.def.accent }); } break;
      case 'stance': if (mf === m.s) { f.st.stance = f.st.stance === 'crawl' ? 'stand' : 'crawl'; this.emit('sfx', { name: 'switch' }); } break;
      case 'fxzone': if (mf === m.s) { o.fxF = m.dur; if (m.confuse) this.setStatus(o, 'confuse', m.confuse); f.meter = Math.min(T.meterMax, f.meter + m.meter); this.emit('sfx', { name: 'energy' }); } break;
      case 'beam': this.tickBeam(f, o, m); break;
      case 'machine': if (mf === m.s) this.spawnMachine(f, m); break;
      case 'rain': if (mf === m.s) this.startRain(f, o, m); break;
    }
    f.mf++;
    const end = m.s + (m.a || 0) + (m.r || 0);
    if (f.mf >= end) {
      if (m.air && f.airborne) { f.state = 'jump'; f.move = null; return; }
      if (m.kind === 'dash') f.vx = 0;
      this.toIdle(f);
    }
    if (m.air && !f.airborne && f.state === 'atk') { f.state = 'land'; f.stf = 0; f.move = null; f.vx = 0; }
  }

  updateMoveHits(f) {
    if (f.state !== 'atk' || !f.move) return;
    const m = f.move, mf = f.mf - 1; if (mf < 0) return;
    if (!m.box || (m.kind !== 'melee' && m.kind !== 'dash' && m.kind !== 'grab')) return;
    if (mf < m.s || mf >= m.s + (m.a || 0)) return;
    const o = this.opp(f);
    let key = 0;
    if (m.rehit) { const off = mf - m.s; if (!m.rehit.includes(off)) return; key = off; }
    if (f.hitSet.has(key)) return;
    const hb = this.worldBox(f, m.box);
    // barrier
    for (const br of this.barriers) if (br.owner !== f && this.overlapBarrier(hb, br)) { if (!f.hitSet.has('b' + br.id)) { f.hitSet.add('b' + br.id); this.hitBarrier(br, f, true); } }
    if (m.sweep && !f.hitSet.has('sw')) { f.hitSet.add('sw'); let n = 0; const sw = z => z.x - (z.w || 1) / 2 < hb.x1 && z.x + (z.w || 1) / 2 > hb.x0;
      for (const br of this.barriers) if (br.owner !== f && this.overlapBarrier(hb, br)) { br.life = 0; n++; this.emit('burst', { x: br.x, y: .8, color: '#fff' }); }
      for (const z of this.zones) if (z.owner !== f && sw(z)) { z.life = 0; n++; }
      for (const q of this.proj) if (q.owner !== f && q.x > hb.x0 - .3 && q.x < hb.x1 + .3) { q.life = 0; n++; }
      if (n) { this.emit('banner', { who: f.side, text: 'BERSIH!', color: '#ffe082' }); this.emit('sfx', { name: 'break' }); } }
    if (m.kind === 'grab') { if (this.boxHit(hb, o.hurt) && this.canBeGrabbed(o)) { f.hitSet.add(key); this.doThrow(f, o, m); } return; }
    if (this.boxHit(hb, o.hurt)) {
      f.hitSet.add(key);
      this.resolveHit(f, o, m, { x: clamp(o.x - f.face * .15, Math.min(hb.x0, hb.x1), Math.max(hb.x0, hb.x1)), y: (hb.y0 + hb.y1) / 2 });
    }
  }

  worldBox(f, b) { const x0 = f.x + f.face * b[0], x1 = f.x + f.face * b[1]; return { x0: Math.min(x0, x1), x1: Math.max(x0, x1), y0: f.y + b[2], y1: f.y + b[3] }; }
  boxHit(a, b) { return a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0; }
  overlapBarrier(hb, br) { return hb.x0 < br.x + br.w / 2 && hb.x1 > br.x - br.w / 2 && hb.y0 < br.h; }
  canBeGrabbed(o) { return !o.airborne && ['idle', 'walk', 'crouch', 'guard', 'block', 'land', 'atk'].includes(o.state) && o.invuln <= 0; }

  /* ───────────── RESOLVE HIT ───────────── */
  resolveHit(att, def, m, pt) {
    if (def.invuln > 0 || def.state === 'ko' || def.state === 'down' || def.state === 'getup' || def.state === 'cine') return false;
    pt = pt || { x: def.x, y: def.y + 1 };
    const isProj = !!m.isProj;
    // counter / reflect
    if (def.state === 'counter' && def.counterOn && !m.noCounter) {
      const sp = def.move;
      if (sp.reflect && isProj && m.hit) { this.reflectProj(def, m); return true; }
      this.doCounter(def, att, sp); return true;
    }
    // armor
    if (def.armor && !m.grab) {
      const dm = Math.round(m.dmg * .5 * def.takenMul); this.damage(def, dm, att); this.hitstop = Math.max(this.hitstop, 5);
      this.emit('hit', { x: pt.x, y: pt.y, power: 2, armor: true, who: def.side }); this.emit('sfx', { name: 'armor' }); att.meter = Math.min(100, att.meter + 3); def.meter = Math.min(100, def.meter + dm * .1);
      return true;
    }
    // guard
    const inFront = (att.x - def.x) * def.face >= -.2;
    const canGuard = def.noGuard <= 0 && !def.airborne && inFront && ['idle', 'walk', 'crouch', 'guard', 'block', 'land'].includes(def.state) && !m.grab && !m.unblockable;
    const wantsGuard = def.in.G || def.back();
    if (canGuard && wantsGuard && m.guardBreak) { this.emit('banner', { who: def.side, text: 'GUARD BREAK!', color: '#ff7043' }); this.emit('sfx', { name: 'break' }); }
    else if (canGuard && wantsGuard) {
      const needLow = m.low, needHigh = m.high;
      const guardOK = !(needLow && !def.crouch) && !(needHigh && def.crouch && !def.in.G);
      if (guardOK) return this.blocked(att, def, m, pt);
    }
    return this.landed(att, def, m, pt);
  }

  blocked(att, def, m, pt) {
    const pg = def.guardF <= (def.def.pgWin || T.perfectGuardWin) && def.in.G;
    const chip = Math.round(m.dmg * (m.chip != null ? m.chip : T.chipRatio) * def.takenMul);
    if (chip > 0 && def.hp - chip > 1) this.damage(def, chip, att, true);
    def.state = 'block'; def.stun = pg ? Math.max(3, Math.floor(m.bs * .4)) : m.bs + (att.st.rage ? 2 : 0); def.stunMax = def.stun; def.stf = 0; def.vx = -def.face * clamp(m.kb * (pg ? .4 : .7), .4, 4);
    def.crouch = def.crouch;
    att.vx = att.state === 'atk' && !m.isProj ? -att.face * (pg ? 2.8 : 1.2) : att.vx;
    att.connected = !pg; att.cancelUntil = att.mf + 12;
    if (pg) { att.pendingStun = 0; this.stunAttacker(att, def, m); def.meter = Math.min(100, def.meter + 10); this.emit('perfect', { x: pt.x, y: pt.y, who: def.side }); this.emit('sfx', { name: 'perfect' }); }
    else { this.emit('block', { x: pt.x, y: pt.y, who: def.side }); this.emit('sfx', { name: 'block' }); }
    def.meter = Math.min(100, def.meter + 3); att.meter = Math.min(100, att.meter + 2); def.stats.blocks++;
    this.hitstop = Math.max(this.hitstop, pg ? 8 : 4); this.emit('voice', { who: def.side, kind: 'guard' });
    return true;
  }
  stunAttacker(att, def, m) {
    if (att.state === 'atk' && att.move && !m.isProj) { att.mf = Math.min(att.mf + 0, att.move.s + (att.move.a || 0)); att.move.r = (att.move.r || 0) + 14; }
  }

  landed(att, def, m, pt) {
    const scale = Math.max(T.comboScaleMin, Math.pow(T.comboScale, def.comboTaken));
    let dmg = Math.round((m.dmg || 0) * scale * def.takenMul);
    if (m.wallBonus && Math.abs(def.x) > T.arenaHalf - 1.5) { dmg += m.wallBonus; this.emit('banner', { who: def.side, text: 'TEMBOK!', color: '#ffcc80' }); }
    const wasAir = def.airborne;
    this.damage(def, dmg, att);
    def.comboTaken++; def.comboDmg += dmg; att.comboHits = def.comboTaken; att.stats.hits++; att.stats.maxCombo = Math.max(att.stats.maxCombo, def.comboTaken);
    att.meter = Math.min(100, att.meter + (m.gain || 5) * (att.st.rage ? 1.4 : 1)); if (def.wet <= 0) def.meter = Math.min(100, def.meter + dmg * .12);
    att.connected = true; att.cancelUntil = att.mf + 14; def.lastHitBy = att;
    // tembus aksi lawan
    if (def.state === 'atk') { def.move = null; def.armor = false; }
    def.counterOn = false; def.stun = m.hs || 14; def.stunMax = def.stun; def.stf = 0; def.crouch = false;
    const launch = m.launch || wasAir || m.kd || m.ky;
    const power = dmg >= 55 || launch ? 3 : dmg >= 30 ? 2 : 1;
    if (launch) {
      def.state = 'launched'; def.vy = m.ky != null ? (m.ky < 0 ? m.ky : Math.max(m.ky, 3)) : (m.kd ? 4.5 : 3.2); def.y = Math.max(def.y, .02); def.vx = att.face * (m.kb || 2.5); def.kdOnLand = !!(m.kd || m.launch || wasAir && def.comboTaken > 4);
      if (m.ky && m.ky < 0) { def.vy = m.ky; def.vx = att.face * 1.5; def.kdOnLand = true; }
      if (def.state === 'launched') def.kdOnLand = def.kdOnLand || m.kd;
    } else { def.state = 'hit'; def.vx = att.face * (m.kb || 1.5) * 1.0; }
    if (def.state === 'hit' && !def.airborne) def.vy = 0;
    this.hitstop = Math.max(this.hitstop, power === 3 ? 9 : power === 2 ? 6 : 4);
    this.emit('hit', { x: pt.x, y: pt.y, power, who: def.side, sprite: m.sprite, fx: m.fx });
    this.emit('sfx', { name: m.sfx || (power === 3 ? 'hit_h' : power === 2 ? 'hit_m' : 'hit_l') });
    if (power >= 2) this.emit('voice', { who: def.side, kind: 'hit' });
    if (power === 3) this.shakeAmt = Math.max(this.shakeAmt, .5);
    this.applyOnHit(att, def, m);
    if (def.comboTaken >= 3) this.emit('combo', { who: att.side, n: def.comboTaken, dmg: def.comboDmg });
    if (def.hp <= 0) { /* ko ditangani di fightStep */ }
    return true;
  }
  /* efek status jurus (bobot gameplay tiap skill) */
  setStatus(def, k, frames) { if (!(frames > 0)) return; const was = def[k] > 0; def[k] = Math.max(def[k], frames); if (!was && STATUS_TXT[k]) this.emit('banner', { who: def.side, text: STATUS_TXT[k][0], color: STATUS_TXT[k][1] }); }
  applyOnHit(att, def, m) {
    for (const k of ['silence', 'noGuard', 'blind', 'marked', 'confuse', 'wet', 'noJump']) if (m[k]) this.setStatus(def, k, m[k]);
    if (m.stealMeter) { const n = Math.min(def.meter, m.stealMeter); def.meter -= n; att.meter = Math.min(100, att.meter + n); }
    if (m.meterDrain) def.meter = Math.max(0, def.meter - m.meterDrain);
    if (m.cdAdd) for (let i = 0; i < 3; i++) if (def.cd[i] > 0 || def.cdMax[i] > 1) def.cd[i] = Math.min(600, def.cd[i] + m.cdAdd);
    if (m.cdRefund) for (let i = 0; i < 3; i++) att.cd[i] = Math.max(0, att.cd[i] - m.cdRefund);
    if (m.heal) att.hp = Math.min(att.maxHp, att.hp + m.heal);
    if (m.pull && !def.airborne) { def.x = clamp(att.x + att.face * Math.max(.9 * att.size, Math.abs(def.x - att.x) - m.pull), -T.arenaHalf, T.arenaHalf); this.emit('banner', { who: def.side, text: 'DITARIK!', color: '#a5d6a7' }); }
    if (m.lock) { def.state = 'locked'; def.stun = m.lock; def.stunMax = m.lock; def.vx = 0; def.vy = 0; def.y = 0; this.emit('banner', { who: def.side, text: 'TERLILIT!', color: '#90caf9' }); }
  }
  applyAfter(f, o, u) {
    const a = u.after; if (!a) return;
    for (const k of ['silence', 'noGuard', 'blind', 'marked', 'confuse', 'wet', 'noJump']) if (a[k]) this.setStatus(o, k, a[k]);
    if (a.meterDrain) o.meter = Math.max(0, o.meter - a.meterDrain);
    if (a.debuff) { o.debuff = Math.max(o.debuff, a.debuff); this.emit('banner', { who: o.side, text: 'MALU!', color: '#b39ddb' }); }
    const sf = a.self; if (sf) {
      if (sf.heal) f.hp = Math.min(f.maxHp, f.hp + sf.heal); if (sf.meter) f.meter = Math.min(100, f.meter + sf.meter); if (sf.stance) f.st.stance = sf.stance;
      if (sf.rage && !f.st.rage) { f.st.rage = true; f.st.rageUsed = true; f.st.rageF = T.rageDur; this.emit('rage', { who: f.side, text: f.def.rage }); this.emit('sfx', { name: 'rage' }); }
    }
  }
  damage(def, n, att, chip) {
    if (this.training && def.hp - n < 1) n = def.hp - 1;
    def.hp = Math.max(0, def.hp - n); if (att) att.stats.dmg += n;
    if (n > 0) this.emit('dmg', { who: def.side, n, chip: !!chip });
  }

  /* ───────────── GRAB / THROW ───────────── */
  doThrow(f, o, m) {
    f.connected = true; this.hitstop = Math.max(this.hitstop, 6);
    o.state = 'locked'; o.stun = 26; o.stunMax = 26; o.vx = 0; o.crouch = false; o.armor = false; o.move = null; o.counterOn = false;
    f.vx = 0; f.move = Object.assign({}, m, { kind: 'throw', s: 0, a: 0, r: 26, anim: 'f_grab_throw', box: null, key: 'throw' }); f.mf = 0; f.state = 'atk';
    this.emit('sfx', { name: 'grab' }); this.emit('voice', { who: f.side, kind: 'atk' });
    f.pending.push({ t: 18, fn: () => {
      if (o.state !== 'locked') return;
      const dm = Math.round(m.throwDmg * Math.max(T.comboScaleMin, Math.pow(T.comboScale, o.comboTaken)) * o.takenMul);
      this.damage(o, dm, f); f.stats.hits++;
      o.state = 'launched'; o.vy = 5.2; o.y = .05; o.vx = f.face * 5.5; o.kdOnLand = true; o.stun = 0; o.comboTaken++; 
      f.meter = Math.min(100, f.meter + 10); o.meter = Math.min(100, o.meter + 10);
      this.hitstop = Math.max(this.hitstop, 8); this.shakeAmt = .6;
      this.emit('hit', { x: o.x, y: 1, power: 3, who: o.side }); this.emit('sfx', { name: 'throw_hit' }); this.emit('voice', { who: o.side, kind: 'hit' });
    } });
  }

  /* ───────────── TAUNT / TELEPORT ───────────── */
  doTaunt(f, o, m) {
    this.emit('sfx', { name: 'taunt' }); this.emit('burst', { x: f.x, y: 1, color: f.def.accent, ring: true });
    if (Math.abs(o.x - f.x) <= m.range && o.state !== 'ko') {
      o.debuff = m.debuff; if (!o.airborne && ACTIONABLE.has(o.state)) { o.vx = f.face * m.push * 2.5; }
      this.emit('banner', { who: o.side, text: 'CIUT!', color: '#ff9' });
    }
    f.meter = Math.min(100, f.meter + m.meter);
  }
  doTeleport(f, o, m) {
    this.emit('smoke', { x: f.x, y: 1 });
    const bx = o.x + f.face * 1.15;
    f.x = clamp(bx, -T.arenaHalf + .3, T.arenaHalf - .3); f.px = f.x; f.face = o.x > f.x ? 1 : -1;
    this.emit('smoke', { x: f.x, y: 1 }); this.emit('sfx', { name: 'teleport' });
  }

  /* ───────────── PROJECTILES / BARRIER / ZONE ───────────── */
  spawnProj(f, sp) {
    if (sp.sfx) this.emit('sfx', { name: sp.sfx });
    const o = this.opp(f); let x = f.x + f.face * sp.ox * f.size, y = f.y + sp.oy * f.size, vx = sp.vx * f.face, vy = sp.vy;
    if (sp.atOpp) { x = clamp(o.x - f.face * sp.ox, -T.arenaHalf + .3, T.arenaHalf - .3); y = sp.oy; }
    this.proj.push({ owner: f, x, y, vx, vy, g: sp.g || 0, w: sp.w, h: sp.h, life: sp.life,
      dmg: Math.round(sp.dmg * f.dmgMul), hs: sp.hs, bs: sp.bs, kb: sp.kb, sprite: sp.sprite, pierce: !!sp.pierce, hit: new Set(), rehit: sp.rehit, age: 0, spin: !!sp.spin, face: f.face, isProj: true, gain: 5, sfx: sp.hitSfx || null, low: !!sp.low, kd: !!sp.kd, ky: sp.ky,
      floor: sp.floor, boom: sp.boom, fx: sp.fx });
    const pj = this.proj[this.proj.length - 1]; for (const k of FXK) if (sp[k] != null) pj[k] = sp[k];
  }
  updateProj() {
    for (const p of this.proj) {
      p.age++; p.life--; p.vy -= p.g * DT; p.x += p.vx * DT; p.y += p.vy * DT;
      if (p.floor != null && p.y <= p.floor) { p.y = p.floor; p.vy = 0; }
      if (p.boom && p.age === p.boom) { p.vx = -p.vx; p.face = -p.face; p.hit.clear(); p.turned = true; }
      if (p.turned && (p.owner.x - p.x) * Math.sign(p.vx) <= 0.2) p.life = 0;
      if (p.rehit && p.age % p.rehit === 0) p.hit.clear();
      if (p.y < 0 && p.g > 0) p.life = 0;
      if (p.x < -T.arenaHalf - 3 || p.x > T.arenaHalf + 3) p.life = 0;
      if (p.life <= 0) continue;
      if (p.erase) for (const q of this.proj) if (q.owner !== p.owner && q.life > 0 && Math.abs(q.x - p.x) < (p.w + q.w) / 2 && Math.abs(q.y - p.y) < (p.h + q.h) / 2 + .4) { q.life = 0; this.emit('burst', { x: q.x, y: q.y, color: '#fff' }); this.emit('sfx', { name: 'clang' }); }
      const hb = { x0: p.x - p.w / 2, x1: p.x + p.w / 2, y0: p.y - p.h / 2, y1: p.y + p.h / 2 };
      for (const br of this.barriers) if (br.owner !== p.owner && this.overlapBarrier(hb, br) && !p.hit.has('b' + br.id)) { p.hit.add('b' + br.id); this.hitBarrier(br, p.owner); if (!p.pierce) p.life = 0; }
      if (p.life <= 0) continue;
      const o = this.opp(p.owner);
      if (!p.hit.has('o') && this.boxHit(hb, o.hurt)) {
        if (p.kdEvery) { p.hitN = (p.hitN || 0) + 1; p.kd = p.launch = p.hitN % p.kdEvery === 0; if (p.kd) p.ky = 5; }
        const r = this.resolveHit(p.owner, o, p, { x: p.x, y: p.y });
        if (r) { p.hit.add('o'); if (!p.pierce && !p.rehit) p.life = 0; }
      }
    }
    this.proj = this.proj.filter(p => p.life > 0);
  }
  reflectProj(def, p) {
    p.owner = def; p.vx = -p.vx * 1.25; p.face = -p.face; p.hit.clear(); p.life = Math.max(p.life, 50); p.dmg = Math.round(p.dmg * 1.1);
    this.emit('sfx', { name: 'clang' }); this.emit('hit', { x: p.x, y: p.y, power: 2, who: def.side, reflect: true }); this.emit('banner', { who: def.side, text: 'PANTUL!', color: '#fff' });
    this.hitstop = Math.max(this.hitstop, 5);
  }
  spawnBarrier(f, m) {
    const b = m.barrier; this.barriers = this.barriers.filter(x => !(x.owner === f && x.slot === m.slot));
    const bx = clamp(f.x + f.face * b.ox * f.size, -T.arenaHalf, T.arenaHalf);
    const br = { id: ++this.uid || (this.uid = 1), owner: f, slot: m.slot, x: bx, w: b.w, h: b.h * f.size, hp: b.hp, life: b.life, sprite: b.sprite, age: 0, shake: 0, recoil: !!b.recoil };
    this.barriers.push(br); this.emit('sfx', { name: 'barrier' }); this.emit('dust', { x: bx, y: 0 });
    if (b.spawnHit) {
      const o = this.opp(f); const hb = { x0: bx - b.spawnHit.w / 2, x1: bx + b.spawnHit.w / 2, y0: 0, y1: b.h };
      if (this.boxHit(hb, o.hurt)) this.resolveHit(f, o, Object.assign({ gain: 6, isProj: true, sfx: 'hit_h' }, b.spawnHit, { bs: 12, dmg: Math.round(b.spawnHit.dmg * f.dmgMul), launch: !!b.spawnHit.launch }), { x: bx, y: 1 });
    }
    // dorong lawan keluar bila terjepit
    const o = this.opp(f); if (Math.abs(o.x - bx) < br.w / 2 + .25 && !o.airborne) o.x = bx + (o.x >= bx ? 1 : -1) * (br.w / 2 + .3);
  }
  hitBarrier(br, hitter, melee) { br.hp--; br.shake = 8; if (br.recoil && melee && hitter && hitter.state === 'atk') { hitter.state = 'hit'; hitter.stun = 18; hitter.stunMax = 18; hitter.vx = -hitter.face * 3; hitter.move = null; this.emit('banner', { who: hitter.side, text: 'MENTAL!', color: '#90caf9' }); } this.emit('hit', { x: br.x, y: br.h * .6, power: 1, who: -1 }); this.emit('sfx', { name: 'clang' }); if (br.hp <= 0) { br.life = 0; this.emit('burst', { x: br.x, y: br.h / 2, color: '#fff' }); this.emit('sfx', { name: 'break' }); } }
  spawnZone(f, m) {
    const z = m.zone; this.zones = this.zones.filter(x => !(x.owner === f && x.slot === m.slot));
    const zx = clamp(f.x + f.face * z.ox * f.size, -T.arenaHalf, T.arenaHalf);
    this.zones.push(Object.assign({}, z, { owner: f, slot: m.slot, x: zx, age: 0, life: z.life, tick: 0, used: false, dmgMul: f.dmgMul, left: z.effect === 'marbles' ? 8 : 0, cool: 0 }));
    this.emit('sfx', { name: z.sprite === 'kelereng' ? 'marbles' : z.effect === 'slick' ? 'splash' : z.effect === 'smoke' ? 'engine' : z.effect === 'wind' ? 'wind' : 'zone' });
  }
  updateZones() {
    for (const z of this.zones) {
      z.age++; z.life--; if (z.life <= 0) continue;
      const o = this.opp(z.owner), inside = Math.abs(o.x - z.x) < z.w / 2 + T.bodyW / 2 && o.y < 1.2 && o.state !== 'ko';
      switch (z.effect) {
        case 'slow': if (inside) { o.slowF = 3; o.slowMag = z.mag; if (z.noJump) { o.noJump = Math.max(o.noJump, 3); } } break;
        case 'marbles': if (z.cool > 0) z.cool--; if (inside && z.cool <= 0 && !o.airborne && ACTIONABLE.has(o.state) && Math.abs(o.vx) > .3) { z.cool = 36; z.left--; o.state = 'launched'; o.vy = 3.4; o.y = .05; o.vx = Math.sign(o.vx) * 2.4; o.kdOnLand = true; o.crouch = false; this.damage(o, Math.round(z.dmg * z.dmgMul), z.owner); this.emit('hit', { x: o.x, y: .3, power: 2, who: o.side }); this.emit('banner', { who: o.side, text: 'KEPELESET KELERENG!', color: '#ffd54f' }); this.emit('sfx', { name: 'marbles' }); if (z.left <= 0) z.life = Math.min(z.life, 20); } break;
        case 'slick':
          if (inside && !o.airborne && ACTIONABLE.has(o.state) && o.state !== 'jump') {
            o.slickT++; if (o.state === 'walk') o.vx *= 1.5;
            if (o.slickT === 1) this.emit('sfx', { name: 'slip' });
            if (o.slickT >= 26) { o.slickT = 0; o.state = 'launched'; o.vy = 4.2; o.y = .05; o.vx = (o.x >= z.x ? 1 : -1) * 3; o.kdOnLand = true; o.crouch = false; this.damage(o, Math.round(z.dmg * z.dmgMul), z.owner); this.emit('hit', { x: o.x, y: .3, power: 2, who: o.side }); this.emit('banner', { who: o.side, text: 'KEPELESET!', color: '#ffd54f' }); }
          } else if (o.slickT > 0) o.slickT = Math.max(0, o.slickT - 2);
          break;
        case 'wind': for (const q of this.proj) if (q.owner !== z.owner && q.life > 0 && Math.abs(q.x - z.x) < z.w / 2 && !q.big) { q.owner = z.owner; q.vx = -q.vx * 1.15; q.face = -q.face; q.hit.clear(); this.emit('banner', { who: z.owner.side, text: 'TERTIUP BALIK!', color: '#b3e5fc' }); this.emit('sfx', { name: 'wind' }); }
          if (inside || Math.abs(o.x - z.x) < z.w / 2 + 1) { const dir = o.x >= z.owner.x ? 1 : -1; if (!o.airborne || true) o.x = clamp(o.x + dir * z.mag * DT, -T.arenaHalf, T.arenaHalf); if (z.age % 20 === 0 && z.dmgTick) this.damage(o, z.dmgTick, z.owner, true); } break;
        case 'trap': if (inside && !z.used && !o.airborne) { z.used = true; z.life = 12; o.state = 'locked'; o.stun = z.stun; o.stunMax = z.stun; o.vx = 0; this.damage(o, Math.round(z.dmg * z.dmgMul), z.owner); if (z.steal) { const n = Math.min(o.meter, z.steal); o.meter -= n; z.owner.meter = Math.min(100, z.owner.meter + n); } o.crouch = false; this.emit('banner', { who: o.side, text: 'KENA UTANG!', color: '#ffd54f' }); this.emit('hit', { x: o.x, y: .8, power: 2, who: o.side }); this.emit('sfx', { name: 'trap' }); z.owner.meter = Math.min(100, z.owner.meter + 8); } break;
        case 'smoke': if (inside && z.noGuard) o.noGuard = Math.max(o.noGuard, 3); if (inside && z.age % (z.tickEvery || 10) === 0) { this.damage(o, z.dmgTick, z.owner, true); o.meter = Math.min(100, o.meter + .6); if (z.age % 30 === 0) this.emit('sfx', { name: 'cough' }); } break;
      }
    }
    this.zones = this.zones.filter(z => z.life > 0);
    for (const b of this.barriers) { b.age++; b.life--; if (b.shake > 0) b.shake--; }
    this.barriers = this.barriers.filter(b => b.life > 0);
  }

  /* ───────────── COUNTER STANCE (Tidur Ayam / Pertahanan Wajan) ───────────── */
  tickCounter(f, o) {
    const m = f.move; this.faceOpp(f);
    f.counterOn = f.stf >= m.s && f.stf < m.s + m.a; f.vx = 0;
    if (f.stf >= m.s + m.a + m.r) this.toIdle(f);
  }
  doCounter(def, att, sp) {
    const c = sp.counter; def.counterOn = false; this.hitstop = 10;
    this.emit('banner', { who: def.side, text: 'COUNTER!', color: '#fff' }); this.emit('sfx', { name: 'counter' });
    def.state = 'atk'; def.stf = 0; def.mf = 0; def.hitSet = new Set([0]); def.connected = true; def.cancelUntil = -1;
    def.move = { kind: 'melee', key: 'counter', anim: c.anim, s: 2, a: 1, r: 26, box: null, id: 'C', rank: 3, special: true };
    const dm = Math.round(c.dmg * def.dmgMul);
    att.pending = []; const m = { dmg: dm, hs: c.hs, kb: c.kb, kd: c.kd, launch: c.kd, bs: 12, gain: 10, sfx: 'hit_h', unblockable: true, noCounter: true };
    att.invuln = 0; att.armor = false; att.counterOn = false;
    this.landed(def, att, m, { x: att.x, y: 1 }); def.meter = Math.min(100, def.meter + 10);
  }

  /* ───────────── ULTIMATE ───────────── */
  startUlt(f, o) {
    const u = f.def.ult; f.meter = 0;
    this.freeze = 46; this.shakeAmt = .3;
    this.emit('cutin', { who: f.side, title: u.name, color: u.cut, accent: f.def.color }); this.emit('sfx', { name: 'ult_cut' }); this.emit('voice', { who: f.side, kind: 'ult' });
    const m = Object.assign({}, u, { key: 'ULT', special: true, id: 'U', rank: 4, a: u.a || 3, total: u.s + (u.a || 3) + u.r, box: u.box ? u.box : (u.reach ? [.1 * f.size, u.reach, 0, 2.1] : null) });
    f.state = 'ult_pose'; f.stf = 0; f.move = m; f.mf = 0; f.vx = 0; f.invuln = Math.max(f.invuln, 50); f.crouch = false; f.counterOn = false; f.armor = false;
    f.hitSet = new Set(); f.connected = false; f.cancelUntil = -1; f.stats.specials++;
    // lawan: berhenti dari serangan? tidak; hanya freeze waktu.
  }
  tickUltPose(f, o) {
    const m = f.move; f.mf++; this.faceOpp(f);
    if (m.kind === 'cine') {
      // aktif setelah startup
      if (f.mf >= m.s && f.mf < m.s + m.a && !f.hitSet.has('u')) {
        const hb = this.worldBox(f, m.box);
        if (this.boxHit(hb, o.hurt) && o.invuln <= 0 && !o.airborne && o.state !== 'ko' && o.state !== 'cine') { f.hitSet.add('u'); this.startCine(f, o, m); return; }
      }
    } else if (m.kind === 'beam') { this.tickBeam(f, o, m); }
    else if (m.kind === 'machine') { if (f.mf === m.s) this.spawnMachine(f, m); }
    else if (m.kind === 'rain') { if (f.mf === m.s) this.startRain(f, o, m); }
    else if (m.kind === 'proj') { for (const sp of m.spawns) if (sp.f === f.mf) this.spawnProj(f, sp); }
    else if (m.kind === 'ride') this.tickRide(f, o, m);
    let end = m.s + m.a + m.r + (m.kind === 'rain' ? m.count * m.gap + m.fall : 0);
    if (m.kind === 'ride') end = m.rideEnd != null ? m.rideEnd + m.r : 99999;
    if (f.mf >= end) { this.toIdle(f); }
  }
  tickRide(f, o, m) {
    const half = T.arenaHalf;
    if (f.mf === m.s) {
      const s = m.spawn, x0 = f.x - f.face * 2.4;
      const p = { owner: f, x: x0, y: s.h / 2, vx: s.vx * f.face, vy: 0, g: 0, w: s.w, h: s.h, life: s.life, dmg: Math.round(s.dmg * f.dmgMul), hs: s.hs, bs: s.bs, kb: s.kb, sprite: s.sprite, pierce: true, hit: new Set(), rehit: s.every, age: 0, face: f.face, isProj: true, gain: 4, big: true, rider: true, kdEvery: s.kdEvery };
      this.proj.push(p); m.rideProj = p; f.hidden = true; f.invuln = 9999; this.emit('sfx', { name: 'motor' }); this.emit('smoke', { x: f.x, y: .6 });
    }
    if (m.rideProj && !m.rideDone && (!this.proj.includes(m.rideProj) || f.mf > m.s + 240)) {
      this.applyAfter(f, this.opp(f), m); m.rideDone = true; m.rideEnd = f.mf; f.hidden = false; f.invuln = 12; f.x = clamp(m.rideProj.x - f.face * 0, -half + .6, half - .6); f.face = this.opp(f).x > f.x ? 1 : -1;
      this.emit('smoke', { x: f.x, y: .8 }); this.emit('sfx', { name: 'taunt' });
    }
  }
  startCine(f, o, m) {
    o.state = 'cine'; o.stf = 0; o.vx = 0; o.vy = 0; o.y = 0; o.crouch = false; o.move = null; o.armor = false; o.counterOn = false; o.pending = [];
    f.state = 'cine'; f.stf = 0; f.cineT = 0; f.cineM = m; f.vx = 0; o.cineT = 0;
    f.x = clamp(f.x, -T.arenaHalf, T.arenaHalf);
    this.emit('sfx', { name: 'ult_grab' }); this.hitstop = 6; this.emit('cine_start', { who: f.side });
    f.cineSteps = m.steps.map(s => Object.assign({}, s)); f.cineEnd = m.steps[m.steps.length - 1].t + 36;
  }
  tickCine(f, o) {
    if (!f.cineM) { this.toIdle(f); return; }
    f.cineT++; o.cineT = f.cineT;
    for (const s of f.cineSteps) if (!s.done && f.cineT >= s.t) {
      s.done = true; const dm = Math.round(s.dmg * f.dmgMul * o.takenMul);
      this.damage(o, dm, f); f.stats.hits++; o.meter = Math.min(100, o.meter + dm * .05);
      this.emit('hit', { x: o.x + (this.rand() - .5) * .5, y: .7 + this.rand() * .9, power: 2, who: o.side, fx: s.fx, ult: true });
      this.emit('sfx', { name: s.sfx }); this.emit('ultfx', { fx: s.fx, x: o.x, who: f.side }); this.shakeAmt = Math.max(this.shakeAmt, s.shake); this.hitstop = Math.max(this.hitstop, 2);
      if (o.hp <= 0 && !this.training) { /* biarkan selesai lalu KO */ }
    }
    if (f.cineT >= f.cineEnd) {
      const L = f.cineM.launch || { kb: 6, ky: 6 };
      o.state = 'launched'; o.vy = L.ky; o.y = .05; o.vx = f.face * L.kb; o.kdOnLand = true; o.comboTaken = 3; this.emit('sfx', { name: 'throw_hit' }); this.shakeAmt = .8; this.hitstop = 8;
      this.emit('hit', { x: o.x, y: 1, power: 3, who: o.side });
      this.applyAfter(f, o, f.cineM); f.cineM = null; this.toIdle(f);
    }
    if (o.hp <= 0 && f.cineM) { /* kill awal: hentikan */ o.hp = Math.max(0, o.hp); }
  }
  tickBeam(f, o, m) {
    const rel = f.state === 'ult_pose' ? f.mf - m.s : -1;
    if (f.state === 'ult_pose') {
      if (rel === 0) { this.emit('sfx', { name: 'beam' }); }
      if (rel >= 0 && rel < m.a) {
        if (rel % m.tick === 0) {
          const hb = this.worldBox(f, m.box); this.emit('beamfx', { who: f.side });
          if (this.boxHit(hb, o.hurt)) { this.resolveHit(f, o, { dmg: m.dmg, hs: m.hs, bs: 8, kb: m.kb, gain: 2, isProj: true, sfx: 'hit_m', noCounter: false }, { x: o.x, y: 1.1 }); }
        }
        if (rel === m.a - 1) {
          const hb = this.worldBox(f, m.box);
          if (this.boxHit(hb, o.hurt)) { this.resolveHit(f, o, { dmg: m.finish, hs: 30, bs: 14, kb: 8, kd: true, launch: true, gain: 0, isProj: true, sfx: 'hit_h', confuse: m.finishConfuse || 0 }, { x: o.x, y: 1.1 }); this.shakeAmt = .8; }
        }
      }
    }
  }
  spawnMachine(f, m) {
    const s = m.spawn; const x0 = f.x - f.face * 1.8;
    this.proj.push({ owner: f, x: x0, y: s.h / 2, vx: s.vx * f.face, vy: 0, g: 0, w: s.w, h: s.h, life: s.life, dmg: Math.round(s.dmg * f.dmgMul), hs: s.hs, bs: s.bs, kb: s.kb, sprite: s.sprite, pierce: true, hit: new Set(), rehit: s.every, age: 0, face: f.face, isProj: true, gain: 3, big: true, noGuard: s.noGuard });
    this.emit('sfx', { name: 'engine' });
  }
  startRain(f, o, m) {
    if (m.item === 'uang') this.emit('sfx', { name: 'money' });
    for (let i = 0; i < m.count; i++) this.rain.push({ owner: f, t: i * m.gap, fall: m.fall, spawned: false, x: 0, m, item: m.item, i });
  }
  updateRain() {
    for (const r of this.rain) {
      r.t--;
      if (r.t === 0 && !r.spawned) { const o = this.opp(r.owner); r.spawned = true; r.x = clamp(o.x + (this.rand() * 2 - 1) * r.m.spread, -T.arenaHalf, T.arenaHalf); r.ft = r.fall; this.emit('rain_spawn', { x: r.x, fall: r.fall, item: r.item, i: r.i }); }
      if (r.spawned) { r.ft--; if (r.ft === 0) {
        const o = this.opp(r.owner); r.done = true;
        this.emit('rain_hit', { x: r.x, item: r.item });
        const hb = { x0: r.x - .55, x1: r.x + .55, y0: 0, y1: 2.2 };
        if (this.boxHit(hb, o.hurt)) { const d = { dmg: r.m.dmg, hs: r.m.hs, bs: 9, kb: .6, gain: 2, isProj: true, sfx: 'hit_m' }; for (const k of FXK) if (r.m[k] != null) d[k] = r.m[k]; this.resolveHit(r.owner, o, d, { x: r.x, y: 1.0 }); }
        else this.emit('dust', { x: r.x, y: 0 });
      } }
    }
    this.rain = this.rain.filter(r => !r.done);
  }

  /* ───────────── PHYSICS ───────────── */
  physics(f) {
    const half = T.arenaHalf;
    if (f.state === 'launched' || f.state === 'thrown') {
      f.vy -= T.gravity * DT; f.y += f.vy * DT; f.x += f.vx * DT;
      if (f.y <= 0 && f.vy < 0) { f.y = 0; f.vy = 0; this.land(f); }
    } else if (f.state === 'jump' || (f.state === 'atk' && f.airborne) || (f.state === 'hit' && f.airborne)) {
      f.vy -= T.gravity * DT; f.y += f.vy * DT; f.x += f.vx * DT;
      if (f.y <= 0) { f.y = 0; f.vy = 0; if (f.state === 'atk' && f.move && f.move.hop && !f.move.landed) { f.move.landed = true; this.emit('shock', { x: f.x }); this.emit('sfx', { name: 'thud' }); this.shakeAmt = Math.max(this.shakeAmt, .5); const oo = this.opp(f); if (f.move.shockDmg && !oo.airborne && Math.abs(oo.x - f.x) < f.move.shockR) this.resolveHit(f, oo, { dmg: Math.round(f.move.shockDmg * f.dmgMul), hs: 24, bs: 12, kb: 3.4, gain: 5, isProj: true, sfx: 'hit_h' }, { x: oo.x, y: .3 }); } if (f.state === 'jump') { f.state = 'land'; f.stf = 0; f.vx = 0; this.emit('dust', { x: f.x, y: 0 }); this.emit('sfx', { name: 'land' }); } else if (f.state === 'hit') { f.state = 'hit'; } }
    } else {
      f.x += f.vx * DT;
      if (f.state === 'hit' || f.state === 'block' || f.state === 'down' || f.state === 'getup') f.vx *= .86;
      else if (f.state === 'atk') { if (f.move && f.move.kind !== 'dash') f.vx *= .8; }
      else if (f.state === 'cine' || f.state === 'locked') f.vx = 0;
    }
    // barrier solid untuk lawan pemilik
    for (const br of this.barriers) if (br.owner !== f && f.y < br.h) {
      const hw = br.w / 2 + T.bodyW * f.size / 2;
      if (Math.abs(f.x - br.x) < hw) { const dir = f.px <= br.x ? -1 : 1; f.x = br.x + dir * hw; f.vx = 0; }
    }
    f.x = clamp(f.x, -half, half);
    if (f.state !== 'ko' && f.state !== 'launched' && f.y < 0) f.y = 0;
  }
  land(f) {
    this.emit('dust', { x: f.x, y: 0 }); this.emit('sfx', { name: 'thud' });
    if (f.kdOnLand || f.hp <= 0) { f.state = f.hp <= 0 ? 'ko' : 'down'; f.stf = 0; f.kdF = 36; f.vx = 0; f.kdOnLand = false; f.stun = 0; this.shakeAmt = Math.max(this.shakeAmt, .3); if (f.hp <= 0 && this.phase === 'fight') this.koRound(); }
    else { f.state = 'hit'; f.stun = 14; f.stunMax = 14; f.vx *= .3; }
  }
  pushApart(a, b) {
    if (a.state === 'cine' || b.state === 'cine') { if (a.state === 'cine' && b.state === 'cine') return; }
    if (a.state === 'ko' || b.state === 'ko' || a.hidden || b.hidden) return;
    const ha = a.hurt, hb = b.hurt; const ov = Math.min(ha.y1, hb.y1) - Math.max(ha.y0, hb.y0);
    const minD = (T.bodyW * a.size + T.bodyW * b.size) / 2 * .9;
    const dx = b.x - a.x; if (Math.abs(dx) < minD && ov > .4 && !(a.state === 'launched' || b.state === 'launched')) {
      const push = (minD - Math.abs(dx)); const dir = dx >= 0 ? 1 : -1;
      let pa = -dir * push / 2, pb = dir * push / 2;
      const half = T.arenaHalf;
      if (a.x + pa < -half) { pb += (-half - (a.x + pa)); pa = -half - a.x; } if (a.x + pa > half) { pb -= (a.x + pa - half); pa = half - a.x; }
      if (b.x + pb < -half) { pa += (-half - (b.x + pb)); pb = -half - b.x; } if (b.x + pb > half) { pa -= (b.x + pb - half); pb = half - b.x; }
      a.x = clamp(a.x + pa, -half, half); b.x = clamp(b.x + pb, -half, half);
    }
  }

  /* ───────────── ANIM MAPPING ───────────── */
  updateAnim(f) {
    const marks = (typeof UG !== 'undefined' && UG.FIGHT_MARKS) ? UG.FIGHT_MARKS : (this.marks || {});
    let a;
    switch (f.state) {
      case 'idle': a = { name: f.def.idleClip || 'f_stance', loop: true }; if (f.st.stance === 'crawl') a = { name: 'f_crawl', loop: true }; break;
      case 'walk': a = f.st.stance === 'crawl' ? { name: 'f_crawl', loop: true } : { name: 'walk', speed: Math.abs(f.vx), back: f.vx * f.face < 0, loop: true }; break;
      case 'crouch': a = { name: 'f_crouch', loop: true }; break;
      case 'guard': a = { name: f.crouch ? 'f_guard_low' : 'f_guard', loop: true }; if (f.st.stance === 'crawl') a = { name: 'f_crawl', loop: true }; break;
      case 'land': a = { name: 'f_land', t: clamp(f.stf / 5, 0, 1) }; break;
      case 'jump': { const k = clamp((T.jumpV - f.vy) / (2 * T.jumpV), 0, 1); a = { name: 'f_jump', t: clamp(.12 + k * .88, .12, 1) }; break; }
      case 'atk': case 'counter': case 'ult_pose': case 'cine': a = this.moveAnim(f, marks); break;
      case 'hit': a = { name: f.stunMax > 22 || f.comboTaken > 3 ? 'f_hurt_b' : 'f_hurt_a', t: clamp(1 - f.stun / f.stunMax, 0, 1) * .85 + .1 }; if (f.airborne) a = { name: 'f_air_hurt_clip', t: .3 }; break;
      case 'block': a = { name: f.crouch ? 'f_guard_low' : 'f_guard', loop: true, shake: f.stun / Math.max(1, f.stunMax) }; break;
      case 'locked': a = { name: 'f_stun', loop: true }; break;
      case 'launched': case 'thrown': { const k = clamp(f.stf / 40, 0, 1); a = { name: 'f_launch', t: k }; break; }
      case 'down': a = { name: 'f_knockdown', t: clamp(f.stf / 10, 0, 1) }; break;
      case 'getup': a = { name: 'f_getup', t: clamp(f.stf / 24, 0, 1) }; break;
      case 'ko': a = { name: 'f_ko', t: clamp(f.stf / 24, 0, 1) }; break;
      case 'win': a = { name: f.def.winClip || 'f_win', loop: true }; break;
      default: a = { name: 'f_stance', loop: true };
    }
    if (a.name === 'f_air_hurt_clip') a = { name: 'f_launch', t: .1 };
    f.anim = a;
  }
  moveAnim(f, marks) {
    const m = f.move; if (f.state === 'cine') { const o = f.cineM || { anim: 'f_cast' }; if (o.assist) return { name: 'f_laugh', loop: true }; return { name: o.anim === 'f_grab' ? 'f_grab_throw' : (o.anim || 'f_cast'), t: clamp(((f.cineT || 0) % 14) / 14, .3, .8) }; }
    if (!m) return { name: 'f_stance', loop: true };
    if (f.state === 'ult_pose') {
      if (f.mf < 14) return { name: 'f_ult', loop: true };
      if (m.kind === 'ride') return m.rideDone ? { name: 'f_shades', t: clamp((f.mf - m.rideEnd) / Math.max(1, m.r * .6), 0, 1) } : { name: 'f_ride', loop: true };
      const nm = m.anim; const mk = marks[nm]; const tot = m.s + m.a + m.r; return { name: nm, t: this.phaseT(f.mf - 14, tot - 14, m.s - 14, m.a, mk) };
    }
    if (f.state === 'counter') { const nm = m.anim; return { name: nm, t: nm === 'f_sleep' ? 0 : clamp(f.stf / Math.max(1, m.s + 6), 0, 1), loop: nm === 'f_sleep' }; }
    const nm = m.anim, mk = marks[nm];
    if (m.kind === 'throw') return { name: nm, t: clamp(f.mf / 26, 0, 1) };
    const tot = m.s + (m.a || 0) + (m.r || 0);
    if (m.air) { return { name: nm, t: this.phaseT(f.mf, m.s + m.a + 8, m.s, m.a, mk) }; }
    return { name: nm, t: this.phaseT(f.mf, tot, m.s, m.a || 0, mk) };
  }
  phaseT(mf, tot, s, a, mk) {
    if (!mk) return clamp(mf / Math.max(1, tot), 0, 1);
    const [t1, t2] = mk;
    if (mf < s) return s <= 0 ? t1 : clamp(mf / s, 0, 1) * t1;
    if (mf < s + a) return a <= 0 ? t1 : t1 + clamp((mf - s) / a, 0, 1) * (t2 - t1) * .6;
    const r = tot - s - a; return t2 + clamp((mf - s - a) / Math.max(1, r), 0, 1) * (1 - t2);
  }

  /* ───────────── ROUND FLOW ───────────── */
  timeOut() {
    const [a, b] = this.f; const pa = a.hp / a.maxHp, pb = b.hp / b.maxHp;
    this.roundWinner = pa === pb ? -1 : pa > pb ? 0 : 1; this.emit('timeout'); this.phase = 'ko'; this.phaseF = 0; this.slow = false;
    for (const f of this.f) { f.vx = 0; if (!['launched', 'down'].includes(f.state)) this.toIdle(f); }
  }
  koRound() {
    if (this.phase !== 'fight') return;
    const [a, b] = this.f;
    for (const f of this.f) if (f.hp <= 0 && f.state !== 'ko') { f.state = f.airborne || f.state === 'launched' ? 'launched' : 'ko'; f.kdOnLand = true; if (f.state === 'launched') { f.vy = Math.max(f.vy, 4); f.vx = -f.face * 3; } f.stf = 0; }
    this.roundWinner = a.hp <= 0 && b.hp <= 0 ? -1 : a.hp <= 0 ? 1 : 0;
    this.phase = 'ko'; this.phaseF = 0; this.slow = true; this.emit('ko', { winner: this.roundWinner }); this.emit('sfx', { name: 'ko' }); this.hitstop = 10; this.shakeAmt = 1;
    for (const f of this.f) f.pending = [];
    this.proj = []; this.rain = [];
  }
  endRound() {
    this.slow = false; this.phase = 'roundEnd'; this.phaseF = 0;
    const w = this.roundWinner;
    if (w === -1) { this.f[0].wins++; this.f[1].wins++; } else this.f[w].wins++;
    for (const f of this.f) { if (f.hp > 0 && f.state !== 'ko') { f.state = 'win'; } f.vx = 0; f.pending = []; }
    if (w >= 0 && this.f[w].state !== 'ko') { this.f[w].state = 'win'; this.f[w].move = null; this.emit('voice', { who: w, kind: 'win' }); }
    this.emit('roundEnd', { winner: w, wins: [this.f[0].wins, this.f[1].wins] });
    const need = this.roundsToWin; const w0 = this.f[0].wins >= need, w1 = this.f[1].wins >= need;
    if (w0 || w1) { this.winner = w0 && w1 ? (this.f[0].hp >= this.f[1].hp ? 0 : 1) : w0 ? 0 : 1; this.matchOver = true; }
  }
  nextRound() {
    if (this.matchOver) { this.phase = 'matchEnd'; this.phaseF = 0; this.emit('matchEnd', { winner: this.winner }); return; }
    this.round++; this.time = T.roundTime; this.timeF = 0; this.proj = []; this.barriers = []; this.zones = []; this.rain = [];
    this.f[0].reset(-2.6, 1, this.keepHp); this.f[1].reset(2.6, -1, this.keepHp);
    this.phase = 'intro'; this.phaseF = 0; this.emit('intro', { round: this.round });
  }
}
