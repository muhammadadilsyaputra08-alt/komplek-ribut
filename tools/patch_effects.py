import sys
miss=[]
def load(p): return open(p).read()
s=load('src/combat.js')
def rep(a,b,c=1):
    global s
    if a not in s: miss.append('combat: '+a[:70]); return
    s=s.replace(a,b,c)
FX="['silence','stealMeter','blind','marked','noGuard','noJump','confuse','wet','cdAdd','cdRefund','heal','pull','lock','wallBonus','meterDrain','erase','guardBreak','chip']"
rep("const BTN = ['A', 'B', 'C', 'D', 'U'];","const BTN = ['A', 'B', 'C', 'D', 'U'];\nconst FXK = "+FX+";\nconst STATUS_TXT = { silence: ['BISU!', '#ce93d8'], noGuard: ['GUARD RUSAK!', '#ef5350'], blind: ['SILAU!', '#fff176'], marked: ['DITANDAI!', '#ff8a65'], confuse: ['BINGUNG!', '#f48fb1'], wet: ['BASAH!', '#81d4fa'], noJump: ['KAKI BERAT!', '#aed581'] };")
rep("this.hidden = false; this.move = null;","this.hidden = false; this.silence = 0; this.noGuard = 0; this.blind = 0; this.marked = 0; this.confuse = 0; this.wet = 0; this.noJump = 0; this.move = null;")
rep("(this.debuff > 0 ? .85 : 1); }","(this.debuff > 0 ? .65 : 1); }")
rep("get takenMul() { return this.st.mode === 'tanggal_tua' ? 1.25 : 1; }","get takenMul() { return (this.st.mode === 'tanggal_tua' ? 1.25 : 1) * (this.marked > 0 ? 1.25 : 1); }")
rep("(this.st.rage ? 1.08 : 1) * (this.slowF > 0 ? this.slowMag : 1); }","(this.st.rage ? 1.08 : 1) * (this.slowF > 0 ? this.slowMag : 1) * (this.debuff > 0 ? .85 : 1) * (this.wet > 0 ? .85 : 1); }")
rep("    this.prev = this.in; this.in = Object.assign(emptyIn(), i || {});","    this.prev = this.in; this.in = Object.assign(emptyIn(), i || {});\n    if (this.confuse > 0) { const l = this.in.l; this.in.l = this.in.r; this.in.r = l; }")
rep("    if (f.slowF > 0) f.slowF--; if (f.guardF < 99) f.guardF++;","    if (f.slowF > 0) f.slowF--; if (f.guardF < 99) f.guardF++;\n    for (const k of ['silence', 'noGuard', 'blind', 'marked', 'confuse', 'wet', 'noJump']) if (f[k] > 0) f[k]--;")
rep("    const b = f.buf, I = f.in, air = f.airborne;","    const b = f.buf, I = f.in, air = f.airborne;\n    if (f.silence > 0 && (b.U > 0 || b.C > 0)) { if (b.U === T.bufferFrames || b.C === T.bufferFrames) this.emit('sfx', { name: 'deny' }); b.U = 0; b.C = 0; }")
rep("    if (I.G || (f.back() && o.state === 'atk' && Math.abs(o.x - f.x) < 3.2)) {","    if (f.noGuard <= 0 && (I.G || (f.back() && o.state === 'atk' && Math.abs(o.x - f.x) < 3.2))) {")
rep("    if (I.u && !crawl && f.state !== 'land') { this.jump(f); return; }","    if (I.u && !crawl && f.state !== 'land' && f.noJump <= 0) { this.jump(f); return; }")
rep("    b.box = [b.box[0] * f.size, b.box[1] * f.size * mod.reach,","    if (f.blind > 0) mod.reach *= .7;\n    b.box = [b.box[0] * f.size, b.box[1] * f.size * mod.reach,")
rep("    const canGuard = !def.airborne && inFront","    const canGuard = def.noGuard <= 0 && !def.airborne && inFront")
rep("    if (canGuard && wantsGuard) {\n      const needLow","    if (canGuard && wantsGuard && m.guardBreak) { this.emit('banner', { who: def.side, text: 'GUARD BREAK!', color: '#ff7043' }); this.emit('sfx', { name: 'break' }); }\n    else if (canGuard && wantsGuard) {\n      const needLow")
rep("const chip = Math.round(m.dmg * T.chipRatio * def.takenMul);","const chip = Math.round(m.dmg * (m.chip != null ? m.chip : T.chipRatio) * def.takenMul);")
rep("    if (m.isProj && m.dmg) dmg = Math.round(dmg);\n    const wasAir = def.airborne;","    if (m.wallBonus && Math.abs(def.x) > T.arenaHalf - 1.5) { dmg += m.wallBonus; this.emit('banner', { who: def.side, text: 'TEMBOK!', color: '#ffcc80' }); }\n    const wasAir = def.airborne;")
rep("att.meter = Math.min(100, att.meter + (m.gain || 5) * (att.st.rage ? 1.4 : 1)); def.meter = Math.min(100, def.meter + dmg * .12);","att.meter = Math.min(100, att.meter + (m.gain || 5) * (att.st.rage ? 1.4 : 1)); if (def.wet <= 0) def.meter = Math.min(100, def.meter + dmg * .12);")
rep("    if (def.comboTaken >= 3) this.emit('combo'","    this.applyOnHit(att, def, m);\n    if (def.comboTaken >= 3) this.emit('combo'")
rep("  damage(def, n, att, chip) {","""  /* efek status jurus (bobot gameplay tiap skill) */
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
  damage(def, n, att, chip) {""")
rep("      floor: sp.floor, boom: sp.boom, fx: sp.fx });\n  }","      floor: sp.floor, boom: sp.boom, fx: sp.fx });\n    const pj = this.proj[this.proj.length - 1]; for (const k of FXK) if (sp[k] != null) pj[k] = sp[k];\n  }")
rep("      if (p.life <= 0) continue;\n      const hb = { x0: p.x - p.w / 2,","      if (p.life <= 0) continue;\n      if (p.erase) for (const q of this.proj) if (q.owner !== p.owner && q.life > 0 && Math.abs(q.x - p.x) < (p.w + q.w) / 2 && Math.abs(q.y - p.y) < (p.h + q.h) / 2 + .4) { q.life = 0; this.emit('burst', { x: q.x, y: q.y, color: '#fff' }); this.emit('sfx', { name: 'clang' }); }\n      const hb = { x0: p.x - p.w / 2,")
rep("sprite: b.sprite, age: 0, shake: 0 };","sprite: b.sprite, age: 0, shake: 0, recoil: !!b.recoil };")
rep("{ bs: 12, dmg: Math.round(b.spawnHit.dmg * f.dmgMul), launch: false }","{ bs: 12, dmg: Math.round(b.spawnHit.dmg * f.dmgMul), launch: !!b.spawnHit.launch }")
rep("  hitBarrier(br, hitter) { br.hp--; br.shake = 8;","  hitBarrier(br, hitter, melee) { br.hp--; br.shake = 8; if (br.recoil && melee && hitter && hitter.state === 'atk') { hitter.state = 'hit'; hitter.stun = 18; hitter.stunMax = 18; hitter.vx = -hitter.face * 3; hitter.move = null; this.emit('banner', { who: hitter.side, text: 'MENTAL!', color: '#90caf9' }); }")
rep("{ f.hitSet.add('b' + br.id); this.hitBarrier(br, f); }","{ f.hitSet.add('b' + br.id); this.hitBarrier(br, f, true); }")
rep("    if (m.kind === 'grab') { if (this.boxHit(hb, o.hurt)","    if (m.sweep && !f.hitSet.has('sw')) { f.hitSet.add('sw'); let n = 0; const sw = z => z.x - (z.w || 1) / 2 < hb.x1 && z.x + (z.w || 1) / 2 > hb.x0;\n      for (const br of this.barriers) if (br.owner !== f && this.overlapBarrier(hb, br)) { br.life = 0; n++; this.emit('burst', { x: br.x, y: .8, color: '#fff' }); }\n      for (const z of this.zones) if (z.owner !== f && sw(z)) { z.life = 0; n++; }\n      for (const q of this.proj) if (q.owner !== f && q.x > hb.x0 - .3 && q.x < hb.x1 + .3) { q.life = 0; n++; }\n      if (n) { this.emit('banner', { who: f.side, text: 'BERSIH!', color: '#ffe082' }); this.emit('sfx', { name: 'break' }); } }\n    if (m.kind === 'grab') { if (this.boxHit(hb, o.hurt)")
rep("life: z.life, tick: 0, used: false, dmgMul: f.dmgMul }));","life: z.life, tick: 0, used: false, dmgMul: f.dmgMul, left: z.effect === 'marbles' ? 8 : 0, cool: 0 }));")
rep("        case 'slow': if (inside) { o.slowF = 3; o.slowMag = z.mag; } break;","        case 'slow': if (inside) { o.slowF = 3; o.slowMag = z.mag; if (z.noJump) { o.noJump = Math.max(o.noJump, 3); } } break;\n        case 'marbles': if (z.cool > 0) z.cool--; if (inside && z.cool <= 0 && !o.airborne && ACTIONABLE.has(o.state) && Math.abs(o.vx) > .3) { z.cool = 36; z.left--; o.state = 'launched'; o.vy = 3.4; o.y = .05; o.vx = Math.sign(o.vx) * 2.4; o.kdOnLand = true; o.crouch = false; this.damage(o, Math.round(z.dmg * z.dmgMul), z.owner); this.emit('hit', { x: o.x, y: .3, power: 2, who: o.side }); this.emit('banner', { who: o.side, text: 'KEPELESET KELERENG!', color: '#ffd54f' }); this.emit('sfx', { name: 'marbles' }); if (z.left <= 0) z.life = Math.min(z.life, 20); } break;")
rep("        case 'wind': if (inside || Math.abs(o.x - z.x) < z.w / 2 + 1) {","        case 'wind': for (const q of this.proj) if (q.owner !== z.owner && q.life > 0 && Math.abs(q.x - z.x) < z.w / 2 && !q.big) { q.owner = z.owner; q.vx = -q.vx * 1.15; q.face = -q.face; q.hit.clear(); this.emit('banner', { who: z.owner.side, text: 'TERTIUP BALIK!', color: '#b3e5fc' }); this.emit('sfx', { name: 'wind' }); }\n          if (inside || Math.abs(o.x - z.x) < z.w / 2 + 1) {")
rep("this.damage(o, Math.round(z.dmg * z.dmgMul), z.owner); o.crouch = false; this.emit('banner', { who: o.side, text: 'KENA UTANG!'","this.damage(o, Math.round(z.dmg * z.dmgMul), z.owner); if (z.steal) { const n = Math.min(o.meter, z.steal); o.meter -= n; z.owner.meter = Math.min(100, z.owner.meter + n); } o.crouch = false; this.emit('banner', { who: o.side, text: 'KENA UTANG!'")
rep("        case 'smoke': if (inside && z.age % (z.tickEvery || 10) === 0) {","        case 'smoke': if (inside && z.noGuard) o.noGuard = Math.max(o.noGuard, 3); if (inside && z.age % (z.tickEvery || 10) === 0) {")
rep("case 'fxzone': if (mf === m.s) { o.fxF = m.dur;","case 'fxzone': if (mf === m.s) { o.fxF = m.dur; if (m.confuse) this.setStatus(o, 'confuse', m.confuse);")
rep("this.emit('banner', { who: f.side, text: 'GAYA ' + sn.name, color: sn.color });","f.meter = Math.min(100, f.meter + (m.meter || 0)); this.emit('banner', { who: f.side, text: 'GAYA ' + sn.name, color: sn.color });")
rep("if (this.boxHit(hb, o.hurt)) this.resolveHit(r.owner, o, { dmg: r.m.dmg, hs: r.m.hs, bs: 9, kb: .6, gain: 2, isProj: true, sfx: 'hit_m' }, { x: r.x, y: 1.0 });","if (this.boxHit(hb, o.hurt)) { const d = { dmg: r.m.dmg, hs: r.m.hs, bs: 9, kb: .6, gain: 2, isProj: true, sfx: 'hit_m' }; for (const k of FXK) if (r.m[k] != null) d[k] = r.m[k]; this.resolveHit(r.owner, o, d, { x: r.x, y: 1.0 }); }")
rep("pierce: true, hit: new Set(), rehit: s.every, age: 0, face: f.face, isProj: true, gain: 3, big: true });","pierce: true, hit: new Set(), rehit: s.every, age: 0, face: f.face, isProj: true, gain: 3, big: true, noGuard: s.noGuard });")
rep("{ dmg: m.finish, hs: 30, bs: 14, kb: 8, kd: true, launch: true, gain: 0, isProj: true, sfx: 'hit_h' }","{ dmg: m.finish, hs: 30, bs: 14, kb: 8, kd: true, launch: true, gain: 0, isProj: true, sfx: 'hit_h', confuse: m.finishConfuse || 0 }")
rep("      f.cineM = null; this.toIdle(f);","      this.applyAfter(f, o, f.cineM); f.cineM = null; this.toIdle(f);")
rep("      m.rideDone = true; m.rideEnd = f.mf;","      this.applyAfter(f, this.opp(f), m); m.rideDone = true; m.rideEnd = f.mf;")
rep("this.emit('shock', { x: f.x }); this.emit('sfx', { name: 'thud' }); this.shakeAmt = Math.max(this.shakeAmt, .5); }","this.emit('shock', { x: f.x }); this.emit('sfx', { name: 'thud' }); this.shakeAmt = Math.max(this.shakeAmt, .5); const oo = this.opp(f); if (f.move.shockDmg && !oo.airborne && Math.abs(oo.x - f.x) < f.move.shockR) this.resolveHit(f, oo, { dmg: Math.round(f.move.shockDmg * f.dmgMul), hs: 24, bs: 12, kb: 3.4, gain: 5, isProj: true, sfx: 'hit_h' }, { x: oo.x, y: .3 }); }")
open('src/combat.js','w').write(s)

d=load('src/data.js')
def dr(a,b):
    global d
    if a not in d: miss.append('data: '+a[:70]); return
    d=d.replace(a,b,1)
dr("sprite: 'surat', sfx: 'throw' }]","sprite: 'surat', sfx: 'throw', silence: 150 }]")
dr("effect: 'slow', sprite: 'jam', mag: .45 } }],","effect: 'slow', sprite: 'jam', mag: .45, noJump: true } }],")
dr("['stamp', 'stamp', 'hit_h'], 18), launch: { kb: 6, ky: 7 } } },","['stamp', 'stamp', 'hit_h'], 18), launch: { kb: 6, ky: 7 }, after: { silence: 300, meterDrain: 100 } } },")
dr("sprite: 'wave', sfx: 'whistle', pierce: true }]","sprite: 'wave', sfx: 'whistle', pierce: true, erase: true }]")
dr("hp: 3, life: 280, sprite: 'portal' } },","hp: 3, life: 280, sprite: 'portal', recoil: true } },")
dr("sfx: 'dash', sprite: 'flash' }],","sfx: 'dash', sprite: 'flash', blind: 220 }],")
dr("['hit_m', 'stamp', 'hit_h'], 16), launch: { kb: 8, ky: 6 } } },","['hit_m', 'stamp', 'hit_h'], 16), launch: { kb: 8, ky: 6 }, after: { marked: 540 } } },")
dr("sprite: 'sachet', sfx: 'throw' })) },","sprite: 'sachet', sfx: 'throw', stealMeter: 7 })) },")
dr("dmg: 40, stun: 55, once: true } },","dmg: 40, stun: 55, once: true, steal: 28 } },")
dr("spawnHit: { dmg: 50, hs: 26, kb: 3, w: 1.2 } } }],","spawnHit: { dmg: 50, hs: 26, kb: 3, w: 1.2, launch: true, ky: 5 } } }],")
dr("item: 'barang', hs: 18 },","item: 'barang', hs: 18, stealMeter: 5 },")
dr("['hit_h', 'hit_h', 'boom'], 20), launch: { kb: 9, ky: 6 } } },","['hit_h', 'hit_h', 'boom'], 20), launch: { kb: 9, ky: 6 }, after: { self: { rage: true } } } },")
dr("rehit: [0, 6, 12], sfx: 'slash', sprite: 'slash' },","rehit: [0, 6, 12], sfx: 'slash', sprite: 'slash', cdAdd: 50 },")
dr("sfx: i === 0 ? 'spray' : null })) },","sfx: i === 0 ? 'spray' : null, wet: 200 })) },")
dr("kind: 'style', anim: 'f_flex', s: 8, a: 0, r: 12, cd: 0 }],","kind: 'style', anim: 'f_flex', s: 8, a: 0, r: 12, cd: 0, meter: 10 }],")
dr("['slash', 'slash', 'hit_l'], 14), launch: { kb: 5, ky: 8 } } },","['slash', 'slash', 'hit_l'], 14), launch: { kb: 5, ky: 8 }, after: { debuff: 480 } } },")
dr("sprite: 'indomie', sfx: 'throw' }] },","sprite: 'indomie', sfx: 'throw', heal: 35 }] },")
dr("item: 'kiriman', hs: 18 } },","item: 'kiriman', hs: 18, noJump: 150 } },")
dr("sprite: 'energi', sfx: 'energy' }] },","sprite: 'energi', sfx: 'energy', chip: .35 }] },")
dr("cd: 240, dur: 160, meter: 10 }],","cd: 240, dur: 160, meter: 10, confuse: 200 }],")
dr("dmg: 28, hs: 16, kb: 2, finish: 70 } },","dmg: 28, hs: 16, kb: 2, finish: 70, finishConfuse: 240 } },")
dr("kb: 3.5, sfx: 'tongue', sprite: 'tongue' },","kb: 1.2, sfx: 'tongue', sprite: 'tongue', pull: 2.4 },")
dr("['hit_m', 'slash', 'hit_l'], 14), launch: { kb: 5, ky: 8 } } },","['hit_m', 'slash', 'hit_l'], 14), launch: { kb: 5, ky: 8 }, after: { self: { stance: 'crawl', meter: 25 } } } },")
dr("kb: 4.5, sfx: 'clang' },","kb: 4.5, sfx: 'clang', guardBreak: true },")
dr("dmgTick: 4, tickEvery: 10 } }],","dmgTick: 4, tickEvery: 10, noGuard: true } }],")
dr("sprite: 'mesin', every: 6 } } },","sprite: 'mesin', every: 6, noGuard: 50 } } },")
dr("sprite: 'sonic', sfx: 'scream', pierce: true }] }],","sprite: 'sonic', sfx: 'scream', pierce: true, wallBonus: 45 }] }],")
dr("['hit_m', 'clang', 'scream', 'hit_h'], 16), launch: { kb: 7, ky: 7 } } }","['hit_m', 'clang', 'scream', 'hit_h'], 16), launch: { kb: 7, ky: 7 }, after: { self: { heal: 140 } } } }")
dr("effect: 'slick', sprite: 'kelereng', dmg: 30 } },","effect: 'marbles', sprite: 'kelereng', dmg: 42, life: 300 } },")
dr("['broom', 'hit_m', 'broom'], 26), launch: { kb: 6, ky: 6 } } },","['broom', 'hit_m', 'broom'], 26), launch: { kb: 6, ky: 6 }, after: { self: { meter: 35 } } } },")
dr("sfx: 'broom', swing: 'sapu' },","sfx: 'broom', swing: 'sapu', sweep: true },")
dr("item: 'uang', hs: 12 }],","item: 'uang', hs: 12, cdRefund: 22 }],")
dr("fx: 'tampar' })) } },","fx: 'tampar', meterDrain: 9 })) } },")
dr("dmg: 68, hs: 20, bs: 12, kb: 3.6, sfx: 'whip', swing: 'sarung' },","dmg: 56, hs: 20, bs: 12, kb: 1.2, sfx: 'whip', swing: 'sarung', lock: 30 },")
dr("dmg: 86, hs: 28, bs: 15, kb: 6.5, kd: true, sfx: 'belly', sprite: 'dust' },","dmg: 80, hs: 28, bs: 15, kb: 6.5, kd: true, sfx: 'belly', sprite: 'dust', shockDmg: 46, shockR: 2.5 },")
dr("every: 7, kdEvery: 2, sprite: 'motor' } } }","every: 7, kdEvery: 2, sprite: 'motor' }, after: { self: { heal: 90, meter: 20 } } } }")
dr("export const MODES","""export const EFFECT_TXT = {
  surat: 'Bisukan jurus lawan 2,5 dtk', kursi: 'Penghalang pemblokir proyektil', jam: 'Lambat + tak bisa lompat', peluit: 'Menghapus proyektil lawan', portal: 'Lawan yang memukulnya mental',
  patroli: 'Lawan silau: jangkauan -30%', sachet: 'Curi Rage Meter lawan', utang: 'Kunci + curi 28 meter', rak: 'Menimpa & melempar lawan', preman: 'Super-armor', maju: 'Tabrak & banting',
  tatapan: 'Lawan ciut: damage -35%, lambat', tipis: 'Cooldown jurus lawan bertambah', semprot: 'Lawan basah: meter terkunci & lambat', model: 'Ganti gaya (+10 meter)',
  indomie: 'Pulihkan HP saat kena', tanggal: 'Mode nekat', kipas: 'Menerbangkan balik proyektil + dorong', nani: 'Teleport ke belakang', pose: 'Tembus guard (chip 35%)', opening: 'Kontrol arah lawan terbalik',
  lidah: 'Menarik lawan mendekat', kadal: 'Ganti stance merayap', tidur: 'Counter', kunci: 'Menembus guard', oli: 'Lawan terpeleset', brebet: 'Asap: lawan tak bisa menjaga',
  sendal: 'Mengenai pergi & pulang', wajan: 'Tangkis & pantulkan', sonic: 'Hajar ke tembok: +45 damage',
  kelereng: 'Jebakan: lawan yang BERGERAK terjungkal', telur: 'Stun lama', slide: 'Slide jauh, lawan terpental',
  sapu: 'Sapu bersih penghalang, zona & proyektil', uang: 'Tiap hit potong cooldown Emak', sarung: 'Lawan terlilit (kunci 0,5 dtk)', perut: 'Mendarat: gelombang kejut area', ayam: 'Serbuan ayam dari atas'
};
export const MODES""")
open('src/data.js','w').write(d)
print('MISSING:',miss)
