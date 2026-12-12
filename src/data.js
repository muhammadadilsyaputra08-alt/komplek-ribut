/* KOMPLEK RIBUT — data-driven roster & move definitions (PRD §4.3: angka tidak tersebar di kode).
 * Satuan: meter, frame @60fps. box = [x0,x1,y0,y1] relatif kaki petarung, x positif = depan. */
export const TUNE = {
  fps: 60, arenaHalf: 7.0, camHalf: 3.3, gravity: 26, jumpV: 9.2, bodyW: .55, bodyH: 1.7, crouchH: 1.05,
  hp: 1000, roundTime: 60, roundsToWin: 2, meterMax: 100, bufferFrames: 7, perfectGuardWin: 7,
  chipRatio: .1, rageHpRatio: .3, rageDur: 600, comboScale: .93, comboScaleMin: .4
};

/* ───── Normal bersama (diskala per karakter lewat mod) ───── */
export const BASE = {
  A:  { id: 'A',  rank: 1, anim: 'f_jab',    s: 5,  a: 3, r: 8,  dmg: 28, hs: 15, bs: 9,  kb: 1.6, box: [.3, 1.15, .9, 1.55], gain: 5,  sfx: 'hit_l', whiff: 'whoosh_l' },
  A2: { id: 'A',  rank: 1, anim: 'f_cross',  s: 5,  a: 3, r: 9,  dmg: 30, hs: 16, bs: 9,  kb: 2.0, box: [.3, 1.25, .9, 1.55], gain: 5,  sfx: 'hit_l', whiff: 'whoosh_l' },
  A3: { id: 'A',  rank: 1, anim: 'f_kick_l', s: 7,  a: 3, r: 12, dmg: 34, hs: 18, bs: 10, kb: 3.2, box: [.3, 1.45, .2, .9],  gain: 6,  sfx: 'hit_m', whiff: 'whoosh_l', kd: false },
  B:  { id: 'B',  rank: 2, anim: 'f_heavy',  s: 12, a: 4, r: 18, dmg: 62, hs: 22, bs: 13, kb: 4.4, box: [.3, 1.5, .8, 1.7],  gain: 9,  sfx: 'hit_h', whiff: 'whoosh_h' },
  BF: { id: 'B',  rank: 2, anim: 'f_kick_h', s: 14, a: 4, r: 18, dmg: 58, hs: 22, bs: 13, kb: 4.2, box: [.3, 1.6, 1.0, 1.95], gain: 9, sfx: 'hit_h', whiff: 'whoosh_h', high: true },
  BU: { id: 'B',  rank: 2, anim: 'f_upper',  s: 7,  a: 4, r: 24, dmg: 52, hs: 30, bs: 16, kb: 1.4, ky: 8.2, box: [.1, 1.0, .5, 2.2], gain: 9, sfx: 'hit_h', whiff: 'whoosh_h', launch: true },
  CA: { id: 'A',  rank: 1, anim: 'f_c_jab',  s: 5,  a: 3, r: 9,  dmg: 22, hs: 14, bs: 8,  kb: 1.2, box: [.3, 1.2, .3, .9],   gain: 4,  sfx: 'hit_l', whiff: 'whoosh_l' },
  CB: { id: 'B',  rank: 2, anim: 'f_c_sweep', s: 9, a: 4, r: 22, dmg: 44, hs: 24, bs: 12, kb: 3.4, box: [.3, 1.7, 0, .45],   gain: 8,  sfx: 'hit_m', whiff: 'whoosh_h', low: true, kd: true },
  JA: { id: 'A',  rank: 1, anim: 'f_air_a',  s: 5,  a: 8, r: 0,  dmg: 30, hs: 16, bs: 10, kb: 2.4, box: [.2, 1.2, .0, .9],   gain: 5,  sfx: 'hit_m', whiff: 'whoosh_l', air: true },
  JB: { id: 'B',  rank: 2, anim: 'f_air_b',  s: 8,  a: 7, r: 0,  dmg: 48, hs: 22, bs: 12, kb: 2.6, ky: -5, box: [.0, 1.1, -.1, .9], gain: 8, sfx: 'hit_h', whiff: 'whoosh_h', air: true, kd: true },
  D:  { id: 'D',  rank: 2, anim: 'f_grab',   s: 6,  a: 2, r: 22, dmg: 0,  box: [.1, 1.0, .3, 1.7], gain: 8, grab: true, throwDmg: 105, sfx: 'grab', whiff: 'whoosh_l' }
};

const seq = (n, total, gap, fx, sfx, first) => {            // urutan hit sinematik
  const o = []; for (let i = 0; i < n; i++) o.push({ t: (first || 14) + i * gap, dmg: Math.round(total / n), fx: fx[i % fx.length], sfx: sfx[i % sfx.length], shake: .15 + (i === n - 1 ? .6 : 0) });
  return o;
};

/* ───── ROSTER ───── */
export const ROSTER = [
  { id: 'pak_rt', name: 'Pak RT', title: 'The Authority', arch: 'Control / Zoner', color: '#c8a14b', accent: '#2f5d3a',
    stats: { power: 3, speed: 2, range: 4, defense: 3, tech: 4 }, hp: 1000, walk: 2.0, back: 1.7,
    mod: { A: { dmg: 1, s: 0, reach: 1 }, B: { dmg: 1.05, s: 2, reach: 1.05 } },
    unique: 'Kendalikan ruang & tempo: surat, kursi, jam malam.', rage: 'RAPAT DARURAT', voice: { pitch: .86, rate: 1 },
    lines: { intro: 'Warga harus tertib!', atk: ['Sesuai aturan!', 'Tertib!', 'Ini teguran!'], guard: 'Prosedur!', ult: 'SIDANG WARGA DIMULAI!', win: 'Rapat ditutup. Saya yang menang.', lose: 'Besok kita musyawarah...' },
    specials: [
      { id: 'surat', name: 'SURAT TEGURAN!', kind: 'proj', anim: 'f_throw', s: 14, a: 0, r: 16, cd: 50,
        spawns: [{ f: 14, ox: .7, oy: 1.25, vx: 8.5, vy: 0, g: 0, w: .5, h: .4, life: 70, dmg: 46, hs: 18, bs: 12, kb: 3, sprite: 'surat', sfx: 'throw', silence: 150 }] },
      { id: 'kursi', name: 'RAPAT MENDADAK!', kind: 'barrier', anim: 'f_slam', s: 12, a: 0, r: 16, cd: 150,
        barrier: { f: 14, ox: 1.7, w: .7, h: .95, hp: 2, life: 260, sprite: 'kursi' } },
      { id: 'jam', name: 'JAM MALAM!', kind: 'zone', anim: 'f_cast', s: 16, a: 0, r: 16, cd: 240,
        zone: { f: 16, ox: 2.3, w: 3.2, life: 170, effect: 'slow', sprite: 'jam', mag: .45, noJump: true } }],
    ult: { name: 'SIDANG WARGA', kind: 'cine', anim: 'f_cast', reach: 7, s: 30, r: 44, cut: '#3a2f12', total: 300,
      steps: seq(7, 300, 9, ['stamp', 'surat'], ['stamp', 'stamp', 'hit_h'], 18), launch: { kb: 6, ky: 7 }, after: { silence: 300, meterDrain: 100 } } },

  { id: 'satpam', name: 'Satpam', title: 'The Gatekeeper', arch: 'Defender / Counter', color: '#2c4f8a', accent: '#d94b3a',
    stats: { power: 3, speed: 3, range: 3, defense: 5, tech: 3 }, hp: 1050, walk: 2.3, back: 2.1, pgWin: 11,
    mod: { A: { dmg: 1, s: 0, reach: 1 }, B: { dmg: 1.1, s: 1, reach: 1.05 } },
    unique: 'Perfect Guard lebih longgar & counter kuat. Pertahanan kokoh.', rage: 'SIAGA SATU', voice: { pitch: .78, rate: 1.05 },
    lines: { intro: 'Ada keperluan apa, Pak?!', atk: ['Berhenti!', 'Dilarang masuk!', 'Tertib!'], guard: 'Tidak lolos!', ult: 'PEMERIKSAAN IDENTITAS!', win: 'Aman terkendali. Siap!', lose: 'Laporan... gagal jaga...' },
    specials: [
      { id: 'peluit', name: 'PELUIT DARURAT!', kind: 'proj', anim: 'f_shout', s: 16, a: 0, r: 16, cd: 70,
        spawns: [{ f: 16, ox: .8, oy: .95, vx: 6.2, vy: 0, g: 0, w: .8, h: 1.6, life: 42, dmg: 38, hs: 16, bs: 10, kb: 5.2, sprite: 'wave', sfx: 'whistle', pierce: true, erase: true }] },
      { id: 'portal', name: 'PORTAL TURUN!', kind: 'barrier', anim: 'f_slam', s: 12, a: 0, r: 16, cd: 200,
        barrier: { f: 14, ox: 1.9, w: .45, h: 1.55, hp: 3, life: 280, sprite: 'portal', recoil: true } },
      { id: 'patroli', name: 'PATROLI KILAT!', kind: 'dash', anim: 'f_dash_atk', s: 8, a: 14, r: 16, cd: 110, vx: 9.5, box: [.2, 1.0, .5, 1.7],
        dmg: 56, hs: 20, bs: 11, kb: 4, sfx: 'dash', sprite: 'flash', blind: 220 }],
    ult: { name: 'PEMERIKSAAN IDENTITAS', kind: 'cine', anim: 'f_grab', reach: 2.4, s: 28, r: 46, cut: '#0f2448', total: 290,
      steps: seq(6, 290, 12, ['flash', 'stamp'], ['hit_m', 'stamp', 'hit_h'], 16), launch: { kb: 8, ky: 6 }, after: { marked: 540 } } },

  { id: 'mak_ipeh', name: 'Mak Ipeh', title: 'The Resource Dealer', arch: 'Trapper / Setup', color: '#e1749c', accent: '#f0b83a',
    stats: { power: 2, speed: 4, range: 3, defense: 2, tech: 5 }, hp: 1000, walk: 2.4, back: 2.2,
    mod: { A: { dmg: 1.15, s: 0, reach: .95 }, B: { dmg: 1.2, s: 0, reach: .95 } },
    unique: 'Warung Inventory: 3 barang, masing-masing cooldown sendiri.', rage: 'WARUNG CHAOS', voice: { pitch: 1.32, rate: 1.25 },
    lines: { intro: 'Utang dulu, berantem belakangan!', atk: ['Beli dong!', 'Cepat cepat!', 'Hih!'], guard: 'Eits!', ult: 'WARUNG TUTUP!!', win: 'Hadiahnya buat warung!', lose: 'Rugi bandar...' },
    specials: [
      { id: 'sachet', name: 'LEMPAR SACHET!', kind: 'proj', anim: 'f_throw', s: 12, a: 0, r: 18, cd: 85,
        spawns: [14, 20, 26].map((f, i) => ({ f, ox: .6, oy: 1.15 + i * .12, vx: 7 - i * .3, vy: 1.6 + i * .5, g: 6, w: .35, h: .35, life: 60, dmg: 20, hs: 12, bs: 8, kb: 1.5, sprite: 'sachet', sfx: 'throw', stealMeter: 7 })) },
      { id: 'utang', name: 'UTANG DULU!', kind: 'zone', anim: 'f_throw', s: 12, a: 0, r: 14, cd: 180,
        zone: { f: 12, ox: 2.4, w: 1.0, life: 480, effect: 'trap', sprite: 'utang', dmg: 40, stun: 55, once: true, steal: 28 } },
      { id: 'rak', name: 'RAK WARUNG!', kind: 'barrier', anim: 'f_slam', s: 14, a: 0, r: 18, cd: 210,
        barrier: { f: 16, ox: 1.9, w: .95, h: 1.55, hp: 3, life: 210, sprite: 'rak', spawnHit: { dmg: 50, hs: 26, kb: 3, w: 1.2, launch: true, ky: 5 } } }],
    ult: { name: 'WARUNG TUTUP', kind: 'rain', anim: 'f_pose_up', s: 36, r: 34, cut: '#5a1f38', count: 20, spread: 4.2, gap: 4, dmg: 16, fall: 22, item: 'barang', hs: 18, stealMeter: 5 } },

  { id: 'bang_bogar', name: 'Bang Bogar', title: 'The Intimidator', arch: 'Heavy / Grappler', color: '#4a5568', accent: '#f4c95d',
    stats: { power: 5, speed: 1, range: 2, defense: 3, tech: 2 }, hp: 1150, walk: 1.9, back: 1.6,
    mod: { A: { dmg: 1.2, s: 2, reach: 1.1 }, B: { dmg: 1.35, s: 3, reach: 1.1 } },
    unique: 'Damage besar & super-armor, tapi mudah dibaca.', rage: 'SOK JAGO', voice: { pitch: .62, rate: .92 },
    lines: { intro: 'Maju sini kalau berani!', atk: ['HEAAH!', 'Rasain!', 'Sini lu!'], guard: 'Ah! Santai!', ult: 'PENGUASA GANG!', win: 'Gang ini punya gue!', lose: 'Gue... cuma ngantuk...' },
    specials: [
      { id: 'preman', name: 'GAYA PREMAN!', kind: 'melee', anim: 'f_heavy', s: 16, a: 4, r: 24, cd: 80, box: [.3, 1.8, .8, 1.9],
        dmg: 92, hs: 26, bs: 16, kb: 6.5, armor: [4, 16], sfx: 'hit_h' },
      { id: 'maju', name: 'MAJU SINI!', kind: 'dash', anim: 'f_dash_atk', s: 10, a: 18, r: 26, cd: 140, vx: 7.5, box: [.2, 1.3, .3, 1.9],
        dmg: 76, hs: 26, bs: 14, kb: 5, kd: true, sfx: 'dash', sprite: 'dust' },
      { id: 'tatapan', name: 'TATAPAN BOGAR!', kind: 'taunt', anim: 'f_flex', s: 10, a: 0, r: 24, cd: 300, range: 5, push: 1.2, debuff: 170, meter: 15 }],
    ult: { name: 'PENGUASA GANG', kind: 'cine', anim: 'f_flex', reach: 2.4, s: 34, r: 50, cut: '#242a33', total: 330,
      steps: seq(5, 330, 14, ['boom', 'stamp'], ['hit_h', 'hit_h', 'boom'], 20), launch: { kb: 9, ky: 6 }, after: { self: { rage: true } } } },

  { id: 'kang_cukur', name: 'Kang Cukur', title: 'The Precision Fighter', arch: 'Technical / Rushdown', color: '#c9302c', accent: '#2b2f3a',
    stats: { power: 2, speed: 5, range: 1, defense: 2, tech: 5 }, hp: 1000, walk: 3.2, back: 2.8,
    mod: { A: { dmg: 1.05, s: -1, reach: .95 }, B: { dmg: 1.05, s: -1, reach: .95 } },
    unique: 'Style Switch: Rapih (cepat) · Cepak (jarak dekat) · Gondrong (jangkauan).', rage: 'BARBER PROFESIONAL', voice: { pitch: 1.02, rate: 1.1 },
    lines: { intro: 'Tenang, Bang. Cuma dirapihin.', atk: ['Cekrek!', 'Sret sret!', 'Tipis aja!'], guard: 'Santai!', ult: 'POTONG CEPAT!', win: 'Rambut rapi, hati tenang.', lose: 'Gunting... tumpul...' },
    styles: [
      { name: 'RAPIH', a: { dmg: .95, s: -1, reach: 1 }, b: { dmg: .95, s: -2, reach: 1 }, color: '#4fc3f7' },
      { name: 'CEPAK', a: { dmg: 1.3, s: 1, reach: .8 }, b: { dmg: 1.25, s: 0, reach: .8 }, color: '#ef5350' },
      { name: 'GONDRONG', a: { dmg: 1, s: 2, reach: 1.4 }, b: { dmg: 1.05, s: 2, reach: 1.4 }, color: '#ab47bc' }],
    specials: [
      { id: 'tipis', name: 'CUKUR TIPIS!', kind: 'melee', anim: 'f_scissor', s: 7, a: 18, r: 18, cd: 70, box: [.2, 1.35, .7, 1.8],
        dmg: 22, hs: 14, bs: 8, kb: .8, rehit: [0, 6, 12], sfx: 'slash', sprite: 'slash', cdAdd: 50 },
      { id: 'semprot', name: 'SEMPROT AIR!', kind: 'proj', anim: 'f_cast', s: 12, a: 0, r: 18, cd: 100,
        spawns: [12, 15, 18, 21, 24].map((f, i) => ({ f, ox: .8, oy: 1.1 + (i % 2) * .1, vx: 9, vy: 0, g: 0, w: .5, h: .35, life: 36, dmg: 12, hs: 9, bs: 6, kb: 1.2, sprite: 'air', sfx: i === 0 ? 'spray' : null, wet: 200 })) },
      { id: 'model', name: 'MODEL BARU!', kind: 'style', anim: 'f_flex', s: 8, a: 0, r: 12, cd: 0, meter: 10 }],
    ult: { name: 'POTONG CEPAT', kind: 'cine', anim: 'f_scissor', reach: 2.0, s: 24, r: 42, cut: '#4a1210', total: 270,
      steps: seq(10, 270, 5, ['slash', 'slash', 'hair'], ['slash', 'slash', 'hit_l'], 14), launch: { kb: 5, ky: 8 }, after: { debuff: 480 } } },

  { id: 'anak_kos', name: 'Anak Kos', title: 'The Improviser', arch: 'Adaptive / Combo', color: '#6c7a89', accent: '#f2a33a',
    stats: { power: 3, speed: 3, range: 3, defense: 2, tech: 4 }, hp: 1000, walk: 2.8, back: 2.4,
    mod: { A: { dmg: 1.2, s: 0, reach: 1.05 }, B: { dmg: 1.25, s: 0, reach: 1.05 } },
    unique: 'Tanggal Tua: mode nekat (serang & lari naik, tahan banting turun).', rage: 'TANGGAL TUA', voice: { pitch: 1.0, rate: .88 },
    lines: { intro: 'Ntar ya... lagi nunggu kiriman.', atk: ['Yaelah...', 'Hup!', 'Nekat nih!'], guard: 'Ogah ah!', ult: 'KIRIMAN BELUM DATANG!', win: 'Hadiahnya buat bayar kos...', lose: 'Tanggal tua sih...' },
    specials: [
      { id: 'indomie', name: 'INDOMIE EXPRESS!', kind: 'proj', anim: 'f_throw', s: 12, a: 0, r: 16, cd: 45,
        spawns: [{ f: 13, ox: .6, oy: 1.4, vx: 6.5, vy: 3.8, g: 10, w: .5, h: .4, life: 80, dmg: 40, hs: 17, bs: 10, kb: 2.4, sprite: 'indomie', sfx: 'throw', heal: 35 }] },
      { id: 'tanggal', name: 'TANGGAL TUA!', kind: 'buff', anim: 'f_pose_up', s: 10, a: 0, r: 14, cd: 900, mode: 'tanggal_tua', dur: 480, mods: { dmg: 1.3, speed: 1.25, taken: 1.25 } },
      { id: 'kipas', name: 'KIPAS ANGIN KOS!', kind: 'zone', anim: 'f_cast', s: 14, a: 0, r: 16, cd: 200,
        zone: { f: 14, ox: 2.0, w: 3.8, life: 130, effect: 'wind', sprite: 'kipas', mag: 3.2, dmgTick: 3 } }],
    ult: { name: 'KIRIMAN BELUM DATANG', kind: 'rain', anim: 'f_pose_up', s: 34, r: 34, cut: '#2a3340', count: 18, spread: 3.2, gap: 4, dmg: 17, fall: 24, item: 'kiriman', hs: 18, noJump: 150 } },

  { id: 'wibu_akut', name: 'Wibu Akut', title: 'The Reality Bender', arch: 'Trickster / Mix-up', color: '#d63a8c', accent: '#6a4cc4',
    stats: { power: 3, speed: 4, range: 4, defense: 1, tech: 5 }, hp: 950, walk: 2.9, back: 2.5,
    mod: { A: { dmg: 1, s: 0, reach: 1.05 }, B: { dmg: .95, s: 0, reach: 1.1 } },
    unique: 'Nani?! teleport, gelombang energi, mode anime.', rage: 'ANIME AWAKENING', voice: { pitch: 1.18, rate: 1.15 },
    lines: { intro: 'Ini plot twist, Bang!', atk: ['Nani?!', 'Hiyaaa!', 'Ore wa!'], guard: 'Sugoi!', ult: 'POWER OF FRIENDSHIP!!', win: 'Protagonis selalu menang!', lose: 'Ini... bukan canon...' },
    specials: [
      { id: 'nani', name: 'NANI?!', kind: 'teleport', anim: 'f_flex', s: 10, a: 0, r: 14, cd: 100, behind: true, invuln: 14 },
      { id: 'pose', name: 'POSE ANIME!', kind: 'proj', anim: 'f_anime', s: 20, a: 0, r: 16, cd: 120,
        spawns: [{ f: 22, ox: .9, oy: 1.1, vx: 7.5, vy: 0, g: 0, w: 1.2, h: 1.4, life: 60, dmg: 72, hs: 24, bs: 14, kb: 5, sprite: 'energi', sfx: 'energy', chip: .35 }] },
      { id: 'opening', name: 'OPENING POWER!', kind: 'fxzone', anim: 'f_cast', s: 12, a: 0, r: 20, cd: 240, dur: 160, meter: 10, confuse: 200 }],
    ult: { name: 'POWER OF FRIENDSHIP', kind: 'beam', anim: 'f_anime', s: 44, a: 42, r: 40, cut: '#3b1f6e', box: [.5, 13, .1, 2.1], tick: 5, dmg: 28, hs: 16, kb: 2, finish: 70, finishConfuse: 240 } },

  { id: 'purnomo', name: 'Purnomo', title: 'The Lizard Master', arch: 'Stance / Counter', color: '#6aa84f', accent: '#e8e6e3',
    stats: { power: 3, speed: 3, range: 4, defense: 4, tech: 5 }, hp: 900, walk: 2.0, back: 1.9,
    mod: { A: { dmg: 1, s: 0, reach: 1 }, B: { dmg: 1.05, s: 1, reach: 1.1 } },
    unique: 'Lizard Stance: mode merayap rendah dengan serangan lain. Tidur Ayam = counter.', rage: 'KADAL SAKTI', voice: { pitch: .9, rate: .78 },
    lines: { intro: 'Pelan-pelan... kadal juga sampai.', atk: ['Hmm.', 'Cep!', 'Sret.'], guard: 'Nah.', ult: 'SILAT KADAL SAKTI!', win: 'Anak muda... sabar ya.', lose: 'Kadalnya... kabur...' },
    crawl: { walk: 1.5, A: { anim: 'f_crawl_atk', s: 6, a: 4, r: 12, dmg: 34, hs: 16, bs: 9, kb: 2.2, box: [.3, 1.9, 0, .9], low: true },
             B: { anim: 'f_c_sweep', s: 10, a: 5, r: 20, dmg: 56, hs: 24, bs: 12, kb: 3.8, box: [.3, 2.3, 0, .55], low: true, kd: true } },
    specials: [
      { id: 'lidah', name: 'LIDAH KADAL!', kind: 'melee', anim: 'f_c_jab', s: 14, a: 4, r: 22, cd: 60, box: [.4, 3.5, 1.0, 1.5], dmg: 54, hs: 20, bs: 12, kb: 1.2, sfx: 'tongue', sprite: 'tongue', pull: 2.4 },
      { id: 'kadal', name: 'JURUS KADAL!', kind: 'stance', anim: 'f_flex', s: 8, a: 0, r: 10, cd: 0 },
      { id: 'tidur', name: 'TIDUR AYAM...', kind: 'counter', anim: 'f_sleep', s: 4, a: 52, r: 26, cd: 150, counter: { dmg: 84, hs: 30, kb: 5, kd: true, anim: 'f_scissor' } }],
    ult: { name: 'SILAT KADAL SAKTI', kind: 'cine', anim: 'f_crawl_atk', reach: 2.7, s: 26, r: 46, cut: '#1f3a14', total: 280,
      steps: seq(9, 280, 8, ['slash', 'tongue', 'dust'], ['hit_m', 'slash', 'hit_l'], 14), launch: { kb: 5, ky: 8 }, after: { self: { stance: 'crawl', meter: 25 } } } },

  { id: 'kang_bengkel', name: 'Kang Bengkel', title: 'The Engineer', arch: 'Gadget / Setup', color: '#2e6fb0', accent: '#f2a33a',
    stats: { power: 4, speed: 2, range: 3, defense: 3, tech: 4 }, hp: 1000, walk: 2.4, back: 2.1,
    mod: { A: { dmg: 1.05, s: 0, reach: 1 }, B: { dmg: 1.1, s: 1, reach: 1.05 } },
    unique: 'Gadget Assembly: oli, asap & mesin menguasai lantai.', rage: 'OVERHAUL', voice: { pitch: .96, rate: 1 },
    lines: { intro: 'Brebet dikit, Bang. Tinggal diservis.', atk: ['Kencengin!', 'Klik!', 'Sini diservis!'], guard: 'Aman!', ult: 'TURUN MESIN!', win: 'Beres. Tinggal bayar.', lose: 'Businya mati...' },
    specials: [
      { id: 'kunci', name: 'KUNCI INGGRIS!', kind: 'melee', anim: 'f_wrench', s: 13, a: 4, r: 20, cd: 30, box: [.3, 1.95, .5, 1.95], dmg: 74, hs: 22, bs: 14, kb: 4.5, sfx: 'clang', guardBreak: true },
      { id: 'oli', name: 'OLI TUMPAH!', kind: 'zone', anim: 'f_throw', s: 12, a: 0, r: 14, cd: 220,
        zone: { f: 14, ox: 2.0, w: 2.7, life: 220, effect: 'slick', sprite: 'oli', dmg: 30 } },
      { id: 'brebet', name: 'MESIN BREBET!', kind: 'zone', anim: 'f_slam', s: 14, a: 0, r: 18, cd: 280,
        zone: { f: 16, ox: 1.5, w: 2.4, life: 250, effect: 'smoke', sprite: 'mesin_kecil', dmgTick: 4, tickEvery: 10, noGuard: true } }],
    ult: { name: 'TURUN MESIN', kind: 'machine', anim: 'f_slam', s: 34, r: 28, cut: '#12304f',
      spawn: { ox: -2.2, oy: 0, vx: 6.5, w: 2.2, h: 1.7, life: 160, dmg: 22, hs: 14, bs: 10, kb: 1.5, sprite: 'mesin', every: 6, noGuard: 50 } } },

  { id: 'emak_marpuah', name: 'Emak Marpuah', title: 'The Final Authority', arch: 'All-Rounder / Pressure', color: '#2aa198', accent: '#f08bb4',
    stats: { power: 3, speed: 3, range: 3, defense: 3, tech: 3 }, hp: 1000, walk: 2.5, back: 2.2,
    mod: { A: { dmg: .95, s: 0, reach: 1 }, B: { dmg: 1, s: 0, reach: 1 } },
    unique: 'Serba bisa: sandal melengkung, wajan penangkis-pantul, teriakan sonic.', rage: 'EMAK MENGAMUK', voice: { pitch: 1.12, rate: 1.1 },
    lines: { intro: 'Siapa yang berani lawan emak?!', atk: ['RASAKAN!', 'Nih sendal!', 'Dasar anak zaman now!'], guard: 'Heh! Gak mempan!', ult: 'INI JURUS TURUN-TEMURUN!', win: 'Makanya jangan macam-macam sama emak!', lose: 'Emak... cuma capek...' },
    specials: [
      { id: 'sendal', name: 'LEMPAR SENDAL!', kind: 'proj', anim: 'f_throw', s: 12, a: 0, r: 16, cd: 40,
        spawns: [{ f: 13, ox: .6, oy: 1.4, vx: 8, vy: 2.8, g: 8.5, w: .45, h: .35, life: 70, dmg: 46, hs: 18, bs: 11, kb: 2.4, sprite: 'sendal', sfx: 'throw', spin: true }] },
      { id: 'wajan', name: 'PERTAHANAN WAJAN!', kind: 'counter', anim: 'f_counter', s: 3, a: 30, r: 22, cd: 120, reflect: true, counter: { dmg: 56, hs: 24, kb: 5, kd: false, anim: 'f_heavy' } },
      { id: 'sonic', name: 'TERIAKAN SONIC!', kind: 'proj', anim: 'f_shout', s: 16, a: 0, r: 18, cd: 90,
        spawns: [{ f: 17, ox: .8, oy: 1.0, vx: 5.6, vy: 0, g: 0, w: 1.0, h: 1.9, life: 46, dmg: 32, hs: 17, bs: 12, kb: 7, sprite: 'sonic', sfx: 'scream', pierce: true, wallBonus: 45 }] }],
    ult: { name: 'MARPUAH MODE', kind: 'cine', anim: 'f_shout', reach: 4.2, s: 30, r: 46, cut: '#0f4a45', total: 290,
      steps: seq(8, 290, 9, ['sendal', 'stamp', 'sonic', 'boom'], ['hit_m', 'clang', 'scream', 'hit_h'], 16), launch: { kb: 7, ky: 7 }, after: { self: { heal: 140 } } } }
];

export let BY_ID = Object.fromEntries(ROSTER.map(c => [c.id, c]));

/* ───── Rivalitas (PRD §9) ───── */
export const RIVAL = {
  'pak_rt|bang_bogar': ['Bogar! Ketertiban kompleks bukan mainan!', 'Ah, Pak RT bisanya ngatur doang!'],
  'satpam|anak_kos': ['Tamu nginep lewat jam malam! Lagi!', 'Pak, itu temen, bukan tamu...'],
  'mak_ipeh|anak_kos': ['Utang mie kemarin belum lunas!', 'Tanggal tua, Mak. Sabar ya!'],
  'kang_cukur|wibu_akut': ['Model rambut kamu itu... dosa!', 'Gaya anime! Kamu nggak ngerti seni!'],
  'purnomo|bang_bogar': ['Anak muda, silat itu bukan urusan otot.', 'Kakek jangan sok! Sini!'],
  'emak_marpuah|pak_rt': ['Pak RT! Selokan depan rumah mampet!', 'Bu... itu urusan Dinas...'],
  'emak_marpuah|bang_bogar': ['Bogar! Motor kamu ngalangin jemuran emak!', 'Ampun, Mak...'],
  'emak_marpuah|satpam': ['Pak Satpam! Sendal emak ilang!', 'Siap, Bu! Eh... lawan?!'],
  'kang_bengkel|anak_kos': ['Motor kamu belum dibayar servisnya!', 'Bang, bulan depan, janji.'],
  'mak_ipeh|pak_rt': ['Pak RT, iuran warung belum dibayar!', 'Hari ini saya lagi dinas!'],
  'satpam|bang_bogar': ['Bang, parkir sembarangan lagi?', 'Satpam bawel!'],
  'wibu_akut|anak_kos': ['Kamu karakter NPC kos-kosan!', 'Dibayar berapa sih jadi MC?']
};

export const STORY = {
  premise: 'Turnamen Warga menjelang ulang tahun kompleks. Piala Warga Teladan jadi rebutan!',
  reason: {
    pak_rt: 'Pak RT ingin mempertahankan wibawa.', satpam: 'Satpam ingin membuktikan kedisiplinannya.', bang_bogar: 'Bang Bogar merasa dirinya penguasa gang.',
    mak_ipeh: 'Mak Ipeh mengincar hadiah utama.', anak_kos: 'Anak Kos ingin hadiah uang tunai.', emak_marpuah: 'Emak Marpuah memastikan tidak ada yang macam-macam.',
    kang_cukur: 'Kang Cukur mau membuktikan gaya rambut terbaik.', wibu_akut: 'Wibu Akut yakin ini episode finalnya.', purnomo: 'Purnomo ingin silat tua dihormati lagi.', kang_bengkel: 'Kang Bengkel butuh dana buka cabang.'
  },
  ending: 'Piala Warga Teladan diangkat. Kompleks tetap rukun... sampai tahun depan.'
};

export const EFFECT_TXT = {
  surat: 'Bisukan jurus lawan 2,5 dtk', kursi: 'Penghalang pemblokir proyektil', jam: 'Lambat + tak bisa lompat', peluit: 'Menghapus proyektil lawan', portal: 'Lawan yang memukulnya mental',
  patroli: 'Lawan silau: jangkauan -30%', sachet: 'Curi Rage Meter lawan', utang: 'Kunci + curi 28 meter', rak: 'Menimpa & melempar lawan', preman: 'Super-armor', maju: 'Tabrak & banting',
  tatapan: 'Lawan ciut: damage -35%, lambat', tipis: 'Cooldown jurus lawan bertambah', semprot: 'Lawan basah: meter terkunci & lambat', model: 'Ganti gaya (+10 meter)',
  indomie: 'Pulihkan HP saat kena', tanggal: 'Mode nekat', kipas: 'Menerbangkan balik proyektil + dorong', nani: 'Teleport ke belakang', pose: 'Tembus guard (chip 35%)', opening: 'Kontrol arah lawan terbalik',
  lidah: 'Menarik lawan mendekat', kadal: 'Ganti stance merayap', tidur: 'Counter', kunci: 'Menembus guard', oli: 'Lawan terpeleset', brebet: 'Asap: lawan tak bisa menjaga',
  sendal: 'Mengenai pergi & pulang', wajan: 'Tangkis & pantulkan', sonic: 'Hajar ke tembok: +45 damage',
  kelereng: 'Jebakan: lawan yang BERGERAK terjungkal', telur: 'Stun lama', slide: 'Slide jauh, lawan terpental',
  sapu: 'Sapu bersih penghalang, zona & proyektil', uang: 'Tiap hit potong cooldown Emak', sarung: 'Lawan terlilit (kunci 0,5 dtk)', perut: 'Mendarat: gelombang kejut area', ayam: 'Serbuan ayam dari atas'
};
export const MODES = [
  { id: 'versus', name: 'VERSUS', sub: 'Lawan AI / teman satu layar' },
  { id: 'story', name: 'STORY', sub: 'Konflik Komplek' },
  { id: 'survival', name: 'SURVIVAL', sub: 'Menang beruntun' },
  { id: 'training', name: 'LATIHAN', sub: 'Asah gerak & kombo' },
  { id: 'tournament', name: 'TURNAMEN', sub: 'Bracket warga' }
];

/* ───── KELUARGA KOMPLEK (Bocil · Emak · Bapak) ───── */
ROSTER.push(
  { id: 'bocil', name: 'Bocil Komplek', title: 'The Little Menace', arch: 'Rushdown / Trapper', color: '#4a90d9', accent: '#e05759',
    stats: { power: 2, speed: 5, range: 3, defense: 1, tech: 3 }, hp: 950, walk: 3.6, back: 3.2,
    mod: { A: { dmg: 1.15, s: -1, reach: 1.35 }, B: { dmg: 1.2, s: -1, reach: 1.35 } },
    unique: 'Cepat & menyebalkan: kelereng, ketapel telur, slide kick, dan bantuan Emak.', rage: 'TANTRUM', voice: { pitch: 1.55, rate: 1.25 },
    idleClip: 'f_stance_bocil', introClip: 'f_intro_bocil', winClip: 'f_win_bocil',
    lines: { intro: 'Aku paling jago di kompleks!', atk: ['Hehehe!', 'Cupu!', 'Kena deh!'], guard: 'Eh eh eh!', ult: 'EMAAAAK!!', win: 'Wleee! Aku menang!', lose: 'Huhuhu... aku panggil Emak...' },
    specials: [
      { id: 'kelereng', name: 'SERBUAN KELERENG!', kind: 'zone', anim: 'f_marbles', s: 12, a: 0, r: 16, cd: 170,
        zone: { f: 14, ox: 3.0, w: 3.4, life: 300, effect: 'marbles', sprite: 'kelereng', dmg: 42 } },
      { id: 'telur', name: 'KETAPEL TELUR!', kind: 'proj', anim: 'f_sling', s: 16, a: 0, r: 16, cd: 70,
        spawns: [{ f: 17, ox: 1.5, oy: 1.55, vx: 8.5, vy: 1.4, g: 2.2, w: .5, h: .5, life: 70, dmg: 30, hs: 40, bs: 10, kb: .6, sprite: 'telur', sfx: 'sling', fx: 'splat', hitSfx: 'splat' }] },
      { id: 'slide', name: 'TENDANGAN BOCIL!', kind: 'dash', anim: 'f_slide_kick', s: 8, a: 16, r: 22, cd: 95, vx: 10.5, box: [.4, 2.9, .0, 1.3],
        dmg: 50, hs: 22, bs: 12, kb: 5.5, launch: true, ky: 3.6, sfx: 'dash', sprite: 'dust', trail: 'slide_trail' }],
    ult: { name: 'EMAK IS COMING!', kind: 'cine', anim: 'f_call', assist: 'emak', reach: 14, s: 40, r: 40, cut: '#1b3f7a', total: 270,
      steps: seq(9, 270, 8, ['broom', 'stamp'], ['broom', 'hit_m', 'broom'], 26), launch: { kb: 6, ky: 6 }, after: { self: { meter: 35 } } } },

  { id: 'emak', name: 'Emak', title: 'The Neighborhood Commander', arch: 'Zoner / Controller', color: '#d9578a', accent: '#f4c95d',
    stats: { power: 3, speed: 2, range: 5, defense: 3, tech: 4 }, hp: 1000, walk: 2.3, back: 2.0,
    mod: { A: { dmg: .95, s: 1, reach: 1.15 }, B: { dmg: 1, s: 2, reach: 1.25 } },
    unique: 'Kuasai jarak & area: sandal bumerang, sapu, uang arisan, dan gibah beruntun.', rage: 'EMAK MURKA', voice: { pitch: 1.2, rate: 1.2 },
    idleClip: 'f_stance_emak', introClip: 'f_intro_emak', winClip: 'f_win_emak',
    lines: { intro: 'EH, KAMU TAHU GAK?!', atk: ['Astaga!', 'Dasar kamu!', 'Sini sini!'], guard: 'Ih apaan sih!', ult: 'KATANYA DIA...!', win: 'Makanya dengerin Emak!', lose: 'Emak... pegel...' },
    specials: [
      { id: 'sandal', name: 'BUMERANG SANDAL!', kind: 'proj', anim: 'f_throw', s: 12, a: 0, r: 16, cd: 65,
        spawns: [{ f: 13, ox: .7, oy: 1.4, vx: 9, vy: 0, g: 0, w: .55, h: .4, life: 110, boom: 34, dmg: 36, hs: 16, bs: 10, kb: 2, sprite: 'sandal_emak', sfx: 'throw', pierce: true }] },
      { id: 'sapu', name: 'RODOKAN SAPU!', kind: 'melee', anim: 'f_broom_thrust', s: 13, a: 4, r: 30, cd: 45, box: [.3, 2.7, .4, 1.7],
        dmg: 60, hs: 22, bs: 14, kb: 7, sfx: 'broom', swing: 'sapu', sweep: true },
      { id: 'uang', name: 'UANG ARISAN!', kind: 'rain', anim: 'f_money', s: 14, a: 0, r: 22, cd: 230, count: 10, spread: 2.4, gap: 5, dmg: 11, fall: 18, item: 'uang', hs: 12, cdRefund: 22 }],
    ult: { name: 'JURUS GIBAH', kind: 'proj', anim: 'f_gossip', s: 26, a: 52, r: 30, cut: '#7a1f4e',
      spawns: Array.from({ length: 11 }, (_, i) => ({ f: 30 + i * 4, ox: .9, oy: 1.0 + (i % 3) * .35, vx: 7.6, vy: 0, g: 0, w: 1.0, h: .55, life: 60, dmg: 20, hs: 18, bs: 8, kb: 1.3, sprite: 'gibah' + (i % 5), sfx: i % 2 ? null : 'gossip', fx: 'tampar', meterDrain: 9 })) } },

  { id: 'bapak', name: 'Bapak', title: 'The Relaxed Heavyweight', arch: 'Heavy / Summoner', color: '#3d5a80', accent: '#c9a05a',
    stats: { power: 5, speed: 1, range: 3, defense: 4, tech: 3 }, hp: 1100, walk: 1.8, back: 1.6,
    mod: { A: { dmg: 1.15, s: 2, reach: 1.05 }, B: { dmg: 1.3, s: 3, reach: 1.05 } },
    unique: 'Santai tapi berat: sarung, tumbukan perut, ayam peliharaan & touring motor.', rage: 'BAPAK SERIUS', voice: { pitch: .72, rate: .85 },
    idleClip: 'f_stance_bapak', introClip: 'f_intro_bapak', winClip: 'f_win_bapak',
    lines: { intro: 'Lha, terus sekarang disuruh berantem?', atk: ['Hmm.', 'Santai...', 'Ya sudah.'], guard: 'Waduh.', ult: 'AYO TOURING!', win: 'Ya... begitulah.', lose: 'Bapak ngantuk...' },
    specials: [
      { id: 'sarung', name: 'TAMPARAN SARUNG!', kind: 'melee', anim: 'f_whip', s: 14, a: 4, r: 22, cd: 40, box: [.3, 3.0, .5, 1.9],
        dmg: 56, hs: 20, bs: 12, kb: 1.2, sfx: 'whip', swing: 'sarung', lock: 30 },
      { id: 'perut', name: 'TUMBUKAN PERUT!', kind: 'dash', anim: 'f_belly', s: 14, a: 24, r: 26, cd: 130, vx: 7.5, hop: 6.0, box: [.1, 1.7, -.3, 2.0],
        dmg: 80, hs: 28, bs: 15, kb: 6.5, kd: true, sfx: 'belly', sprite: 'dust', shockDmg: 46, shockR: 2.5 },
      { id: 'ayam', name: 'PAKAN AYAM!', kind: 'proj', sow: true, anim: 'f_sow', s: 14, a: 0, r: 22, cd: 250,
        spawns: [[20, 1.1], [26, 2.1], [32, 1.6], [38, 2.6], [44, .9]].map(([f, ox], i) => ({ f, atOpp: true, ox, oy: 3.4 + (i % 2) * .5, vx: 5.2, vy: -7, g: 0, floor: .42, w: .8, h: .7, life: 70, dmg: 26, hs: 15, bs: 8, kb: 1.8, sprite: 'ayam', sfx: i === 0 ? 'chicken' : null, fx: 'bulu' })) }],
    ult: { name: 'TOURING BAPAK', kind: 'ride', anim: 'f_ride', s: 26, r: 40, cut: '#233a57',
      spawn: { vx: 10.5, w: 2.1, h: 1.3, life: 110, dmg: 80, hs: 18, bs: 10, kb: 3.2, every: 7, kdEvery: 2, sprite: 'motor' }, after: { self: { heal: 90, meter: 20 } } } }
);
Object.assign(RIVAL, {
  'bocil|emak': ['Emak! Itu orangnya yang ganggu aku!', 'HAH?! SINI KAMU!'],
  'bocil|bapak': ['Pak! Belikan jajan dulu!', 'Lah, duitnya habis buat bensin.'],
  'emak|bapak': ['Bapak! Dari tadi cuma duduk saja!', 'Lha, terus sekarang disuruh berantem?'],
  'bapak|bocil': ['Main yang benar, jangan nangis.', 'Aku panggil Emak nanti!'],
  'emak|bocil': ['Kamu lagi?! Jajan mulu!', 'Emak jangan marah-marah dong...']
});
Object.assign(STORY.reason, { bocil: 'Bocil ingin jadi yang paling jago di kompleks.', emak: 'Emak mau memastikan lomba berjalan tertib.', bapak: 'Bapak cuma ikut karena diajak... dan ada hadiahnya.' });
BY_ID = Object.fromEntries(ROSTER.map(c => [c.id, c]));
