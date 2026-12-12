/* KOMPLEK RIBUT — AI lawan. Memakai state pertandingan yang sama dengan pemain (tanpa cheat input). */
import { emptyIn } from './combat.js';

const LEVELS = {
  1: { react: 26, aggr: .35, block: .25, combo: .35, special: .25, think: 18, rest: [70, 120], comboMax: 1, burst: 2 },
  2: { react: 15, aggr: .55, block: .5, combo: .6, special: .4, think: 12, rest: [42, 85], comboMax: 2, burst: 2 },
  3: { react: 8, aggr: .75, block: .75, combo: .85, special: .55, think: 8, rest: [26, 55], comboMax: 3, burst: 3 }
};

export class AI {
  constructor(level, rng) { this.L = LEVELS[level] || LEVELS[2]; this.rng = rng; this.hold = emptyIn(); this.t = 0; this.plan = 'wait'; this.pulse = null; this.seeBlock = 0; this.lastOppF = -1; this.dummy = null; this.wasAtk = false; this.restT = 0; this.comboLeft = 0; this.atkN = 0; this.wasHit = false; }
  /* dummy: null | 'stand' | 'crouch' | 'jump' | 'guard' | 'guardlow' */
  think(m, me, opp) {
    const I = emptyIn(), L = this.L, r = this.rng;
    if (this.dummy) return this.dummyInput(me, I);
    if (m.phase !== 'fight') return I;
    this.t++;
    const dx = opp.x - me.x, dist = Math.abs(dx), toward = dx > 0 ? 'r' : 'l', away = dx > 0 ? 'l' : 'r';
    const actionable = ['idle', 'walk', 'crouch', 'guard', 'land', 'jump'].includes(me.state);
    // reaksi bertahan: lawan sedang menyerang (startup/aktif) & dekat
    const oppAtk = opp.state === 'atk' && opp.move && opp.mf <= (opp.move.s || 0) + (opp.move.a || 0) + 2;
    const threat = oppAtk && dist < (opp.move.box ? Math.max(1.6, opp.move.box[1] + .8) : 3.5);
    const projThreat = m.proj.some(p => p.owner !== me && Math.abs(p.x - me.x) < 2.6 && (p.vx * (me.x - p.x) > 0));
    if (threat || projThreat) { this.seeBlock++; } else this.seeBlock = 0;
    if ((threat || projThreat) && this.seeBlock === L.react && r() < L.block && !me.airborne) { this.guardT = 14 + (r() * 14 | 0); this.guardLow = opp.move && opp.move.low; }
    // ── JEDA SERANGAN: setelah menyerang AI mundur/menjaga sebentar → pemain punya celah membalas
    if (me.state === 'atk') this.wasAtk = true;
    else if (this.wasAtk) { this.wasAtk = false; this.atkN++; this.comboLeft = L.comboMax; const long = this.atkN % L.burst === 0; this.restT = Math.round(L.rest[0] + r() * (L.rest[1] - L.rest[0]) * (long ? 1.6 : 1)); }
    if (me.state === 'hit' || me.state === 'launched') { this.wasHit = true; }
    else if (this.wasHit && ['idle', 'walk', 'guard'].includes(me.state)) { this.wasHit = false; this.restT = Math.max(this.restT, 14 + (r() * 16 | 0)); }
    if (this.restT > 0 && ['idle', 'walk', 'crouch', 'guard', 'land'].includes(me.state)) { this.restT--; return this.restInput(me, opp, I, dist, away, toward, threat || projThreat); }
    if (this.guardT > 0) { this.guardT--; I.G = 1; if (this.guardLow) I.d = 1; I[away] = 0; return I; }
    if (!actionable) {
      // cancel dalam combo
      if (me.state === 'atk' && me.connected && this.comboLeft > 0 && r() < L.combo * .25) { this.comboLeft--; return this.comboPress(me, opp, I); }
      return I;
    }
    if (me.state === 'jump') { if (r() < .06 && !me.airUsed) I[r() < .5 ? 'A' : 'B'] = 1; return I; }
    // ulti
    if (me.meter >= 100 && me.def.ult && r() < .06) {
      const u = me.def.ult, reach = u.reach || 8;
      if (dist < reach * .85 || u.kind !== 'cine') { I.U = 1; return I; }
    }
    // keputusan berkala
    if (this.t % L.think === 0 || this.plan === 'wait') this.decide(m, me, opp, dist);
    switch (this.plan) {
      case 'approach': I[toward] = 1; break;
      case 'retreat': I[away] = 1; break;
      case 'crouch': I.d = 1; break;
      case 'jumpin': I.u = 1; I[toward] = 1; this.plan = 'wait'; break;
      case 'poke': this.pokeInput(me, opp, I, dist); break;
      case 'special': this.specialInput(me, opp, I, dist); break;
      case 'grab': I.D = 1; this.plan = 'wait'; break;
      case 'guard': I.G = 1; break;
    }
    return I;
  }
  /* perilaku saat jeda: tidak menyerang; jaga jarak/menjaga/menunggu */
  restInput(me, opp, I, dist, away, toward, danger) {
    const r = this.rng;
    if (danger && r() < this.L.block) { I.G = 1; return I; }
    if (dist < 1.7) { if (r() < .6) I[away] = 1; return I; }
    if (dist > 5.5 && r() < .5) I[toward] = 1;
    if (this.restT % 40 === 0 && r() < .15) I.d = 1;
    return I;
  }
  decide(m, me, opp, dist) {
    const L = this.L, r = this.rng, hasProj = me.def.specials.some((s, i) => s.kind === 'proj' && me.cd[i] <= 0);
    const crawl = me.st.stance === 'crawl';
    const preferRange = ['pak_rt', 'mak_ipeh', 'wibu_akut', 'anak_kos', 'emak_marpuah', 'satpam', 'emak'].includes(me.id);
    if (opp.state === 'down' || opp.state === 'getup') { this.plan = dist > 1.4 ? 'approach' : 'poke'; return; }
    if (r() < .06 && !crawl) { this.plan = 'jumpin'; return; }
    if (dist > 5 && hasProj && r() < L.special) { this.plan = 'special'; return; }
    if (dist > 4.2) { this.plan = preferRange && r() < .35 ? 'special' : 'approach'; return; }
    if (dist > 2.0) {
      const v = r();
      if (v < L.special * .6) this.plan = 'special'; else if (v < L.aggr + .3) this.plan = 'approach'; else if (preferRange) this.plan = 'retreat'; else this.plan = 'wait'; return;
    }
    // jarak dekat
    const v = r();
    if (v < L.aggr) this.plan = 'poke'; else if (v < L.aggr + .12) this.plan = 'grab'; else if (v < L.aggr + .2) this.plan = 'guard'; else if (v < L.aggr + .3) this.plan = 'retreat'; else this.plan = 'wait';
  }
  pokeInput(me, opp, I, dist) {
    const r = this.rng, mod = me.def.mod; const reach = 1.4 * (me.size);
    if (dist > reach + .5) { I[opp.x > me.x ? 'r' : 'l'] = 1; this.plan = 'wait'; return; }
    const v = r();
    if (v < .5) I.A = 1; else if (v < .75) I.B = 1; else if (v < .85) { I.d = 1; I.B = 1; } else if (v < .92) { I.u = 1; I.B = 1; } else I.C = 1;
    this.plan = 'wait';
  }
  specialInput(me, opp, I, dist) {
    const r = this.rng; const c = [];
    me.def.specials.forEach((s, i) => {
      if (me.cd[i] > 0) return;
      let w = 1;
      if (s.kind === 'proj') w = dist > 3 ? 4 : .5; else if (s.kind === 'barrier') w = dist < 4 ? 1.5 : .5; else if (s.kind === 'zone') w = dist > 1.5 && dist < 4.5 ? 2 : .3;
      else if (s.kind === 'dash') w = dist > 1.5 && dist < 5 ? 3 : .3; else if (s.kind === 'melee') w = dist < (s.box ? s.box[1] * me.size : 2) ? 3 : .2;
      else if (s.kind === 'teleport') w = dist > 2.5 ? 2 : .5; else if (s.kind === 'buff') w = me.st.mode ? 0 : 1; else if (s.kind === 'counter') w = dist < 2.5 ? 1.2 : .1;
      else if (s.kind === 'style') w = r() < .2 ? 1 : 0; else if (s.kind === 'stance') w = r() < .1 ? 1 : 0; else if (s.kind === 'taunt') w = dist < 5 ? 1 : 0; else if (s.kind === 'fxzone') w = .6;
      for (let k = 0; k < w * 4; k++) c.push(i);
    });
    if (!c.length) { this.plan = 'wait'; return; }
    const i = c[r() * c.length | 0];
    if (i === 1) I[me.face > 0 ? 'r' : 'l'] = 1; else if (i === 2) I.d = 1;
    I.C = 1; this.plan = 'wait';
  }
  comboPress(me, opp, I) {
    const r = this.rng, m = me.move;
    if (m && m.rank < 2 && r() < .5) I.B = 1; else if (m && m.rank < 3 && r() < .4) { I.C = 1; if (r() < .4) I[me.face > 0 ? 'r' : 'l'] = 1; } else I.A = 1;
    return I;
  }
  dummyInput(me, I) {
    const mode = this.dummy;
    if (mode === 'crouch') I.d = 1; else if (mode === 'jump' && me.state === 'idle') I.u = 1; else if (mode === 'guard') { I.G = 1; } else if (mode === 'guardlow') { I.G = 1; I.d = 1; }
    return I;
  }
}
