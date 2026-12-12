/* KOMPLEK RIBUT — aplikasi: layar UI, sesi pertandingan, mode (Versus/Story/Survival/Latihan/Turnamen), loop game. */
import { ROSTER, BY_ID, RIVAL, STORY, MODES, TUNE, EFFECT_TXT } from './data.js';
import { Match, mulberry32, DT } from './combat.js';
import { AI } from './ai.js';
import { Arena } from './arena3d.js';
import { Gfx } from './gfx.js';
import { sound, settings, saveSettings, haptic } from './audio.js';
import { Input, buildTouch, updateTouch } from './input.js';

const UG = window.UG, $ = s => document.querySelector(s);
const ui = $('#ui'), hudEl = $('#hud'), touchEl = $('#touch'), toastEl = $('#toast');
const input = new Input();
let arena, gfx, S = null, demo = null, screen = 'boot', lastT = 0, fpsT = 0, fpsN = 0, fpsV = 60, menuT = 0, pads = null;
const portraits = {}, SIZE = {};
const save = { best: 0, ...(() => { try { return JSON.parse(localStorage.getItem('kr_save') || '{}'); } catch (e) { return {}; } })() };
const persist = () => { try { localStorage.setItem('kr_save', JSON.stringify(save)); } catch (e) {} };
const toast = t => { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('on'), 1600); };
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];

/* ───────────────── BOOT ───────────────── */
async function boot() {
  const bar = $('#bootbar'), txt = $('#boottxt');
  const prog = (p, t) => { bar.style.width = p * 100 + '%'; if (t) txt.textContent = t; };
  try {
    prog(.05, 'Menyiapkan karakter…');
    for (const r of ROSTER) SIZE[r.id] = UG.CAST[r.id].size || 1;
    for (const r of ROSTER) portraits[r.id] = makePortrait(r.id);
    prog(.25, 'Membangun arena Gang Komplek…');
    arena = new Arena($('#gl')); gfx = new Gfx($('#fx'), arena); arena.onSfx = n => sound.play(n === 'horn' ? 'engine' : n, { vol: .5 });
    await gfx.loadFx('assets/fx/'); await arena.load('assets/arena/AR_GangKomplek.glb'); prog(.9, 'Hampir siap…');
    resize(); addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));
    input.onPause = () => { if (S && !S.demo) togglePause(); };
    startDemo(); prog(1, 'Siap!');
    requestAnimationFrame(t => { lastT = t; loop(t); });
    setTimeout(() => { $('#boot').style.opacity = 0; setTimeout(() => $('#boot').classList.add('hide'), 450); showSplash(); }, 250);
  } catch (e) { txt.textContent = 'Gagal memuat: ' + e.message; console.error(e); }
  if (settings.boxes) gfx.showBoxes = true;
}
function resize() {
  const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2) * [.6, .8, 1][settings.quality ?? 1];
  arena.setSize(w, h, dpr); gfx.resize(w, h, dpr);
}

/* ───────────────── PORTRAIT (dibuat dari engine UCS) ───────────────── */
function headFit(id, S) {
  const cfg = UG.CAST[id], size = cfg.size || 1, ry = cfg.proportions.headRy || 108, c = document.createElement('canvas'); c.width = 600; c.height = 1100; const x = c.getContext('2d');
  const a = UG.create(id, { x: 300, groundY: 1000, scale: 1, secondary: false }); a.autoIdle = false; a.update(.3); a.draw(x);
  const d = x.getImageData(0, 0, 600, 1100).data; let top = 1100; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) { top = (i >> 2) / 600 | 0; break; }
  const k = S * .56 / (2 * ry * size);                     // kepala ≈ 56% tinggi potret
  return { scale: k, groundY: S * .06 + (1000 - top) * k };
}
function makePortrait(id, S = 256) {
  const d = BY_ID[id], c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  const g = x.createRadialGradient(S * .5, S * .35, 10, S * .5, S * .5, S * .8); g.addColorStop(0, '#fff4d6'); g.addColorStop(.35, d.color); g.addColorStop(1, '#1a100c'); x.fillStyle = g; x.fillRect(0, 0, S, S);
  x.strokeStyle = 'rgba(255,255,255,.18)'; x.lineWidth = 6; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; x.beginPath(); x.moveTo(S / 2, S * .42); x.lineTo(S / 2 + Math.cos(a) * S, S * .42 + Math.sin(a) * S); x.stroke(); }
  const fit = headFit(id, S), a = UG.create(id, { x: S / 2, groundY: fit.groundY, scale: fit.scale, secondary: false });
  a.autoIdle = false; a.update(.3); a.setEmotion('santai'); a.update(.3); a.draw(x);
  x.lineWidth = 8; x.strokeStyle = '#0d0b0b'; x.strokeRect(0, 0, S, S); return c.toDataURL('image/png');
}

/* ───────────────── DEMO (latar menu: AI vs AI) ───────────────── */
function startDemo() {
  const a = pick(ROSTER).id; let b = pick(ROSTER).id; while (b === a) b = pick(ROSTER).id;
  demo = makeSession({ p1: a, p2: b, ai: [2, 2], demo: true, rounds: 1 });
  if (!S) S = demo;
}
function makeSession(cfg) {
  const M = new Match({ p1: cfg.p1, p2: cfg.p2, size: SIZE, seed: (Math.random() * 1e9) | 0, training: cfg.training, hp: cfg.hp, rounds: cfg.rounds });
  const rng = mulberry32((Math.random() * 1e9) | 0);
  const ais = [cfg.ai[0] ? new AI(cfg.ai[0], rng) : null, cfg.ai[1] ? new AI(cfg.ai[1], rng) : null];
  if (cfg.dummy) ais[1].dummy = cfg.dummy;
  const actors = [UG.create(cfg.p1, { secondary: true, inPlace: true }), UG.create(cfg.p2, { secondary: true, inPlace: true })];
  return { M, ais, cfg, acc: 0, demo: !!cfg.demo, actors, finished: false, endT: 0, paused: false, slowAcc: 0, comboTrail: [0, 0], hpTrail: [1, 1], lastMove: ['', ''] };
}

/* ───────────────── SESI PERTANDINGAN ───────────────── */
function startMatch(cfg) {
  hideAll(); const s = makeSession(cfg); S = s; s.cfg = cfg; arena.resetProps(); arena.camX = 0; gfx.parts = []; gfx.texts = []; gfx.swings = []; gfx.cut = null; gfx.rainItems = [];
  gfx.setActors(...s.actors); buildHud(s);
  const humans = [!cfg.ai[0], !cfg.ai[1]];
  touchEl.innerHTML = ''; pads = null;
  if (humans[0] || humans[1]) pads = buildTouch(touchEl, input, { players: humans[0] && humans[1] ? 2 : 1, defs: [s.M.f[0].def, s.M.f[1].def] });
  sound.music('bgm_battle'); screen = 'game';
  for (const r of ['hp1', 'hp2']) ;
}
function hideAll() { ui.innerHTML = ''; hudEl.innerHTML = ''; touchEl.innerHTML = ''; touchEl.style.display = ''; pads = null; }
function clearHeld() { for (const t of input.touch) for (const k in t) t[k] = 0; input.codes.clear(); touchEl.querySelectorAll('.tb.on').forEach(b => b.classList.remove('on')); touchEl.querySelectorAll('.knob').forEach(k => k.style.transform = ''); }
function endMatchToMenu() { hideAll(); S = demo = null; startDemo(); sound.music('bgm_menu'); }

function buildHud(s) {
  const M = s.M, L = (f, side) => `<div class="hp ${side ? 'r' : ''}" id="hp${side}"><div class="top"><img src="${portraits[f.id]}"><div class="bars"><div class="nm t">${f.def.name}</div><div class="bar"><u></u><i></i></div><div class="mt"><i></i></div></div></div>
    <div class="sub"><div class="pips">${s.cfg.training ? '' : Array.from({ length: Math.min(M.roundsToWin, 3) }, () => '<b></b>').join('')}</div><div class="mode hide"></div></div><div class="spw">${f.def.specials.map((sp, k) => `<div class="sl"><b>C${k + 1}</b> ${sp.name.replace(/[!.?]+$/, '')}<i></i></div>`).join('')}</div></div>`;
  hudEl.innerHTML = `<div class="hud">${L(M.f[0], 0)}<div class="mid t"><div class="tm">${s.cfg.training ? '∞' : M.time}</div><div class="rd">RONDE 1</div>${s.demo ? '' : '<button class="btn sm ghost pausebtn" data-act="pause" aria-label="Jeda">❚❚</button>'}</div>${L(M.f[1], 1)}</div>
    <div class="combo l t hide"></div><div class="combo r t hide"></div><div class="tinfo hide"></div><div class="fps ${settings.fps ? '' : 'hide'}"></div>`;
  s.hud = { hp: [0, 1].map(i => $('#hp' + i)), tm: $('.mid .tm'), rd: $('.mid .rd'), combo: [$('.combo.l'), $('.combo.r')], tinfo: $('.tinfo'), fps: $('.fps') };
  if (s.demo) hudEl.style.display = 'none'; else hudEl.style.display = '';
}
function updateHud(s) {
  const M = s.M, H = s.hud; if (!H || s.demo) return;
  for (let i = 0; i < 2; i++) {
    const f = M.f[i], el = H.hp[i], p = f.hp / f.maxHp; s.hpTrail[i] += (p - s.hpTrail[i]) * (p < s.hpTrail[i] ? .04 : 1);
    const bar = el.querySelector('.bar'); bar.querySelector('i').style.transform = `scaleX(${p})`; bar.querySelector('i').classList.toggle('lo', p < .3); bar.querySelector('u').style.transform = `scaleX(${Math.max(p, s.hpTrail[i])})`;
    const mt = el.querySelector('.mt'); mt.querySelector('i').style.transform = `scaleX(${f.meter / 100})`; mt.classList.toggle('full', f.meter >= 100);
    el.querySelectorAll('.pips b').forEach((b, k) => b.classList.toggle('w', k < f.wins));
    el.querySelectorAll('.sl').forEach((sl, k) => { sl.querySelector('i').style.transform = `scaleX(${f.cd[k] / f.cdMax[k]})`; });
    const mo = el.querySelector('.mode'); let t = '';
    if (f.def.styles) t = 'GAYA ' + f.def.styles[f.st.style].name; if (f.st.stance === 'crawl') t = 'STANCE KADAL'; if (f.st.mode) t = 'TANGGAL TUA ' + Math.ceil(f.st.modeF / 60) + 's'; if (f.st.rage) t = f.def.rage; if (f.debuff > 0) t = 'CIUT'; 
    mo.textContent = t; mo.classList.toggle('hide', !t);
    const cb = M.f[i].comboHits, ce = H.combo[i]; const cmb = gfx.combo[i]; if (cmb && cmb.t > 0) { cmb.t--; ce.innerHTML = `${cmb.n} HIT!<small>${cmb.dmg} damage</small>`; ce.classList.remove('hide'); } else ce.classList.add('hide');
  }
  H.tm.textContent = s.cfg.training ? '∞' : M.time; H.rd.textContent = s.cfg.training ? 'LATIHAN' : 'RONDE ' + M.round;
  if (s.cfg.training) { const f = M.f[0]; if (f.state === 'atk' && f.move && f.mf === 1) { const m = f.move; s.lastMove = [`${m.name && m.special ? f.def.specials[m.slot].name : m.key}: startup ${m.s}f · aktif ${m.a || 0}f · recovery ${m.r || 0}f · dmg ${m.dmg || m.throwDmg || '-'}`, '']; } H.tinfo.textContent = s.lastMove[0] || 'Coba serang boneka latihan'; H.tinfo.classList.remove('hide'); }
  if (pads) updateTouch(pads, M);
}

/* ───────────────── LOOP ───────────────── */
function loop(t) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (t - lastT) / 1000); lastT = t; menuT += dt;
  fpsN++; fpsT += dt; if (fpsT >= .5) { fpsV = fpsN / fpsT; fpsN = 0; fpsT = 0; if (S && S.hud && settings.fps) S.hud.fps.textContent = Math.round(fpsV) + ' fps'; }
  let s = S; if (!s) return;
  if (s.demo && s.M.phase === 'matchEnd') { startDemo(); S = demo; s = S; }
  if (!s.paused) {
    const M = s.M, rate = M.slow ? .35 : 1; s.acc += dt * rate; let n = 0;
    while (s.acc >= DT && n < 5) { s.acc -= DT; n++; stepSession(s); }
    if (n === 5) s.acc = 0;
  }
  const M = s.M;
  // kamera
  const a = M.f[0], b = M.f[1], mid = (a.x + b.x) / 2, sep = Math.abs(a.x - b.x);
  let tx = Math.max(-3.3, Math.min(3.3, mid)), td = 10.6 + Math.min(1, Math.max(0, (sep - 1.5) / 8.5)) * 5.6;
  if (screen !== 'game' && !(s.cfg && s.cfg.training)) { }
  arena.shake = settings.shake ? M.shakeAmt * 1.4 : 0; M.shakeAmt *= .9; gfx.shake = Math.max(gfx.shake, arena.shake * 4) * 1;
  const k = 1 - Math.pow(.0008, dt); arena.camX += (tx - arena.camX) * k; arena.dist += (td - (arena.dist)) * k;
  arena.camera(arena.camX, arena.dist); arena.update(dt); arena.render();
  gfx.draw(M, s.paused ? 0 : dt, {}, s.paused);
  if (!s.demo) updateHud(s);
  if (M.phase === 'matchEnd' && !s.finished && !s.demo) { s.endT += dt; if (s.endT > 1.2) { s.finished = true; onMatchEnd(s); } }
}
function stepSession(s) {
  const M = s.M, ins = [null, null];
  for (let i = 0; i < 2; i++) {
    const me = M.f[i], op = M.f[1 - i];
    if (s.ais[i]) ins[i] = s.ais[i].think(M, me, op);
    else { const humans = !s.cfg.ai[0] && !s.cfg.ai[1]; const p = input.poll(i); if (!humans) { const q = input.poll(1 - i); for (const k in q) if (q[k]) p[k] = 1; } ins[i] = p; }
  }
  M.step(ins);
  for (const e of M.drain()) handleEvent(s, e);
}
function handleEvent(s, e) {
  const M = s.M; gfx.onEvent(e, M);
  if (s.demo) return;
  switch (e.type) {
    case 'sfx': sound.play(e.name, { vol: e.name.startsWith('hit') ? 1 : .9 }); break;
    case 'voice': sound.voice(e.kind, M.f[e.who].def, e.special); break;
    case 'fight': sound.play('bell'); break;
    case 'intro': sound.play('count'); break;
    case 'cutin': sound.duck(true); setTimeout(() => sound.duck(false), 1400); break;
    case 'ko': if (e.winner >= 0) sound.voice('ko', M.f[1 - e.winner].def); break;
    case 'matchEnd': { const hw = !s.cfg.ai[e.winner]; sound.play(hw ? 'win' : 'lose'); break; }
    case 'hit': { const hs = [!s.cfg.ai[0], !s.cfg.ai[1]]; if (e.who >= 0 && hs[e.who]) haptic(e.power * 14); else if (e.who >= 0 && hs[1 - e.who]) haptic(8); break; }
    case 'rage': haptic(60); break;
    case 'cine_start': if (M.f[e.who].def.ult.assist) sound.play('v_laugh', { voice: true, rate: M.f[e.who].def.voice.pitch * .7 }); break;
  }
}

/* ───────────────── PAUSE ───────────────── */
function togglePause() {
  if (!S || S.demo) return; S.paused = !S.paused;
  if (S.paused) {
    const tr = S.cfg.training;
    ui.innerHTML = `<div class="screen shade" id="pause" style="align-items:center;justify-content:center"><div class="panel" style="padding:12px 24px;display:flex;flex-direction:column;gap:8px;min-width:min(60vw,360px);max-height:94vh;overflow:auto;touch-action:pan-y">
      <div class="t" style="font-size:clamp(20px,6vh,36px);color:var(--yel);text-align:center">JEDA</div>
      <button class="btn" data-act="resume">Lanjut</button>
      ${tr ? `<div class="sr" style="border:0"><span>Boneka</span><div class="seg" id="dummySeg">${[['stand', 'Diam'], ['crouch', 'Jongkok'], ['jump', 'Lompat'], ['guard', 'Jaga'], ['cpu', 'CPU']].map(([v, l]) => `<button data-act="dummy" data-v="${v}" class="${(S.ais[1].dummy || 'cpu') === v || (v === 'stand' && S.ais[1].dummy === 'stand') ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <div class="sr" style="border:0"><span>Tampilkan hitbox</span><div class="sw ${gfx.showBoxes ? 'on' : ''}" data-act="boxes"></div></div><button class="btn sm ghost" data-act="resetpos">Reset posisi & HP</button>` : ''}
      <button class="btn ghost" data-act="moves">Daftar Jurus</button><button class="btn ghost" data-act="settings-p">Pengaturan</button>
      <button class="btn" data-act="restart">Ulangi</button><button class="btn red" data-act="quit">Keluar ke Menu</button></div></div>`;
    sound.duck(true); clearHeld(); touchEl.style.display = 'none';
  } else { ui.innerHTML = ''; sound.duck(false); clearHeld(); touchEl.style.display = ''; }
}

/* ───────────────── LAYAR ───────────────── */
function show(id, html, cls) { screen = id; ui.innerHTML = `<div class="screen ${cls || ''}" id="${id}">${html}</div>`; }
function showSplash() {
  show('splash', `<img class="logo" src="assets/ui/logo.png"><div class="t" style="color:var(--yel);font-size:clamp(11px,3vh,20px)">Warga Boleh Ribut, Kompleks Tetap Rukun.</div><div class="blink">SENTUH UNTUK MULAI</div>`, 'splash');
  ui.firstChild.addEventListener('pointerdown', () => { sound.init(); sound.music('bgm_menu'); sound.play('ui_start'); showMenu(); }, { once: true });
}
function showMenu() {
  show('menu', `<div style="display:flex;flex-direction:column;align-items:center;gap:1vh;flex:1.1"><img class="logo" src="assets/ui/logo.png"><div class="tag">Comedy Fighting 1 vs 1 · 2.5D</div></div>
    <div class="col">${MODES.map(m => `<button class="btn" data-act="mode" data-m="${m.id}">${m.name}<small>${m.sub}</small></button>`).join('')}
    <div class="row" style="gap:8px;flex-wrap:nowrap"><button class="btn sm ghost" style="flex:1" data-act="moves">Cara Main</button><button class="btn sm ghost" style="flex:1" data-act="settings">Pengaturan</button></div></div>`);
}
let selState = null;
function showSelect(mode, humans2) {
  selState = { mode, two: !!humans2, turn: 0, p: [null, null], cur: 0, diff: settings.diff || 2 };
  const title = { versus: humans2 ? 'VERSUS 2 PEMAIN' : 'VERSUS CPU', story: 'STORY — KONFLIK KOMPLEK', survival: 'SURVIVAL', training: 'LATIHAN', tournament: 'TURNAMEN WARGA' }[mode];
  show('sel', `<div class="top"><button class="btn sm ghost" data-act="back">‹ Kembali</button><h2 class="t">${title}</h2><div class="bar2" id="diffbar">${mode === 'training' || humans2 ? '' : `<div class="seg">${['Mudah', 'Normal', 'Sulit'].map((l, i) => `<button data-act="diff" data-v="${i + 1}" class="${selState.diff === i + 1 ? 'on' : ''}">${l}</button>`).join('')}</div>`}<button class="btn sm teal" id="go" data-act="go" disabled>MULAI</button></div></div>
    <div class="body"><div class="pv panel" id="pv0"></div><div class="grid panel">${ROSTER.map((r, i) => `<button class="cell" data-act="pickc" data-i="${i}"><img src="${portraits[r.id]}"><span class="n">${r.name}</span></button>`).join('')}<button class="cell rnd" data-act="pickc" data-i="-1"><b>?</b><span class="n">ACAK</span></button></div><div class="pv panel" id="pv1"></div></div>
    <div class="t" id="hint" style="text-align:center;font-size:clamp(10px,2.4vh,15px);color:var(--yel)"></div>`);
  refreshSel(); selPreviewLoop(true);
}
function pvHtml(i, who) {
  const r = who != null ? ROSTER[who] : null;
  if (!r) return `<div class="nm t" style="color:var(--yel)">${i === 0 ? 'PEMAIN 1' : (selState.two ? 'PEMAIN 2' : 'LAWAN')}</div><div class="tt">${selState && selState.turn === i ? 'Pilih petarung…' : (i === 1 && !selState.two ? 'Dipilih acak / sesuai mode' : '—')}</div><canvas></canvas>`;
  const st = r.stats, lab = { power: 'Tenaga', speed: 'Cepat', range: 'Jarak', defense: 'Tahan', tech: 'Teknik' };
  return `<div class="nm t">${r.name}</div><div class="tt">${r.title} · ${r.arch}</div><canvas data-id="${r.id}"></canvas><div class="st">${Object.keys(lab).map(k => `<span>${lab[k]}</span><i><b style="width:${st[k] * 20}%"></b></i>`).join('')}</div><div class="un">${r.unique}</div>
    <div class="mv">${r.specials.map((s, k) => `<span>${['C1', 'C2', 'C3'][k]}</span> ${s.name.replace(/[!.?]+$/, '')}`).join(' · ')}<br><span>ULTI</span> ${r.ult.name}</div>`;
}
function refreshSel() {
  const s = selState; if (!s) return;
  for (let i = 0; i < 2; i++) $('#pv' + i).innerHTML = pvHtml(i, s.p[i]);
  document.querySelectorAll('.cell').forEach((c, idx) => { c.classList.toggle('p0', s.p[0] === idx); c.classList.toggle('p1', s.p[1] === idx); c.querySelectorAll('.tag').forEach(t => t.remove()); if (s.p[0] === idx) c.insertAdjacentHTML('beforeend', '<span class="tag a">P1</span>'); if (s.p[1] === idx) c.insertAdjacentHTML('beforeend', `<span class="tag b">${s.two ? 'P2' : 'CPU'}</span>`); });
  const ready = s.p[0] != null && (!s.two || s.p[1] != null); $('#go').disabled = !ready;
  $('#hint').textContent = s.two ? (s.p[0] == null ? 'Pemain 1: pilih karakter' : s.p[1] == null ? 'Pemain 2: pilih karakter' : 'Tekan MULAI') : (s.p[0] == null ? 'Pilih karakter petarungmu' : s.mode === 'versus' ? 'Ketuk karakter lain untuk memilih lawan, atau MULAI (lawan acak)' : 'Tekan MULAI');
  s.actors = {}; document.querySelectorAll('.pv canvas[data-id]').forEach(c => { const id = c.dataset.id, a = UG.create(id, { secondary: true, inPlace: true, facing: c.closest('#pv1') ? -1 : 1 }); a.playClip('f_taunt', 1, false); s.actors[c.closest('.pv').id] = { c, a, t: 0 }; });
}
let selRAF = 0;
function selPreviewLoop(start) {
  cancelAnimationFrame(selRAF); if (!start) return; let last = performance.now();
  const f = (now) => { if (screen !== 'sel') return; const dt = Math.min(.05, (now - last) / 1000); last = now; const s = selState;
    for (const k in (s && s.actors) || {}) { const o = s.actors[k], c = o.c, r = c.getBoundingClientRect(); const W = Math.max(40, r.width * 1.5 | 0), H = Math.max(40, r.height * 1.5 | 0); if (c.width !== W) { c.width = W; c.height = H; }
      const x = c.getContext('2d'), a = o.a, size = a.cfg.size || 1; x.clearRect(0, 0, W, H); o.t += dt;
      a.scale = H * .86 / (790 * size); a.x = W / 2; a.groundY = H * .95; if (o.t > 2.4 && o.t < 2.5) { a.playClip('f_stance', 1, true); } if (o.t > 4.5) { o.t = 0; a.playClip(pick(['f_taunt', 'f_intro', 'f_pose_up']), 1, false); }
      a.update(dt); a.drawShadow && a.drawShadow(x); a.draw(x); }
    selRAF = requestAnimationFrame(f); };
  selRAF = requestAnimationFrame(f);
}
function movesHtml(r) {
  return `<div class="nm t" style="font-size:clamp(16px,4vh,26px);color:var(--yel)">${r.name} <small style="font-size:.5em">${r.arch}</small></div>
  <div class="mv" style="font-size:clamp(10px,2.3vh,14px);line-height:1.45"><span>A</span> Ringan (rantai A-A-A) · <span>B</span> Berat · <span>↓+A/B</span> Jongkok · <span>↑+B</span> Uppercut (launcher) · <span>→+B</span> Tendangan atas · <span>Lompat+A/B</span> Udara · <span>D</span> Banting (tembus jaga) · <span>G</span> Jaga (tahan, atau tahan arah belakang) · tap G tepat saat kena = <b>Perfect Guard</b><br>
  ${r.specials.map((s, k) => `<span>${['C1 (C)', 'C2 (→+C)', 'C3 (↓+C)'][k]}</span> ${s.name} — ${specialDesc(s)}`).join('<br>')}<br><span>ULTI (U)</span> ${r.ult.name} — butuh Rage Meter penuh<br><span>Mode</span> ${r.rage}: otomatis aktif saat HP &lt; 30% (damage +15%, meter lebih cepat)<br><span>Unik</span> ${r.unique}</div>`;
}
const specialDesc = s => (EFFECT_TXT[s.id] ? '<b>' + EFFECT_TXT[s.id] + '</b> · ' : '') + ({ proj: 'proyektil', barrier: 'penghalang sementara', zone: 'zona area', dash: 'dash menyerang', melee: 'serangan dekat', taunt: 'intimidasi', style: 'ganti gaya', teleport: 'teleportasi', buff: 'mode nekat', stance: 'ganti stance', counter: 'counter/penangkis', fxzone: 'efek visual + meter' }[s.kind] || '') + (s.cd ? ` · cooldown ${(s.cd / 60).toFixed(1)}d` : '');
function showMoves(back, pid) {
  const idx = pid != null ? ROSTER.findIndex(r => r.id === pid) : 9;
  const render = i => { ui.querySelector('.mvbody').innerHTML = movesHtml(ROSTER[i]); ui.querySelectorAll('.mvtabs button').forEach((b, k) => b.classList.toggle('on', k === i)); };
  show('moves', `<div style="display:flex;flex-direction:column;gap:8px;width:100%"><div class="top" style="display:flex;justify-content:space-between;align-items:center"><button class="btn sm ghost" data-act="${back}">‹ Kembali</button><h2 class="t" style="margin:0;color:var(--yel);font-size:clamp(16px,4vh,28px)">CARA MAIN & DAFTAR JURUS</h2><span></span></div>
  <div class="panel" style="padding:8px 12px;font-size:clamp(10px,2.3vh,14px);line-height:1.4">🎮 <b>Joystick kiri</b> gerak/lompat/jongkok · <b>A</b> ringan · <b>B</b> berat · <b>C1/C2/C3</b> jurus khusus (ada cooldown) · <b>D</b> banting · <b>G</b> jaga · <b>U</b> ulti (Rage Meter penuh). Keyboard P1: WASD + F G H R T Y · P2: panah + J K L U I O.</div>
  <div class="seg mvtabs" style="flex-wrap:wrap">${ROSTER.map((r, i) => `<button data-act="mvtab" data-i="${i}" class="${i === idx ? 'on' : ''}">${r.name}</button>`).join('')}</div><div class="panel mvbody" style="padding:10px 14px;overflow:auto;flex:1;touch-action:pan-y">${movesHtml(ROSTER[idx])}</div></div>`);
  ui._mvRender = render;
}
function showSettings(back) {
  const sl = (k, l) => `<div class="sr"><span>${l}</span><input type="range" min="0" max="1" step=".05" value="${settings[k]}" data-k="${k}"></div>`;
  const sw = (k, l) => `<div class="sr"><span>${l}</span><div class="sw ${settings[k] ? 'on' : ''}" data-act="sw" data-k="${k}"></div></div>`;
  show('set', `<div class="panel"><div class="top" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><button class="btn sm ghost" data-act="${back}">‹ Kembali</button><h2 class="t" style="margin:0;color:var(--yel);font-size:clamp(16px,4vh,28px)">PENGATURAN</h2><span></span></div>
    ${sl('music', 'Musik')}${sl('sfx', 'Efek suara')}${sl('voice', 'Suara karakter')}${sw('tts', 'Dialog bersuara (Text-to-Speech perangkat)')}${sw('haptic', 'Getar (haptik)')}${sw('shake', 'Guncangan layar')}
    <div class="sr"><span>Kualitas grafis</span><div class="seg">${['Rendah', 'Sedang', 'Tinggi'].map((l, i) => `<button data-act="q" data-v="${i}" class="${(settings.quality ?? 1) === i ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <div class="sr"><span>Ukuran kontrol</span><input type="range" min=".7" max="1.4" step=".05" value="${settings.ctrlSize}" data-k="ctrlSize"></div><div class="sr"><span>Opasitas kontrol</span><input type="range" min=".3" max="1" step=".05" value="${settings.ctrlAlpha}" data-k="ctrlAlpha"></div><div class="sr"><span>Jarak kontrol dari tepi layar</span><input type="range" min="0" max="100" step="4" value="${settings.ctrlEdge}" data-k="ctrlEdge"></div>
    ${sw('lefty', 'Mode kidal (joystick di kanan)')}${sw('boxes', 'Tampilkan hitbox (debug)')}${sw('fps', 'Tampilkan FPS')}<div style="text-align:center;font-size:11px;opacity:.6;margin-top:8px">KOMPLEK RIBUT v1.0 · Aset: arena GLB & karakter UCS · Audio hasil sintesis</div></div>`);
}
function showVS(cfg, next) {
  const a = BY_ID[cfg.p1], b = BY_ID[cfg.p2], key = a.id + '|' + b.id, rk = b.id + '|' + a.id; let la = a.lines.intro, lb = b.lines.intro;
  if (RIVAL[key]) [la, lb] = RIVAL[key]; else if (RIVAL[rk]) [lb, la] = RIVAL[rk];
  show('vs', `<div class="side"><img src="${portraits[a.id]}"><div class="nm t" style="font-size:clamp(16px,5vh,34px)">${a.name}</div><div class="q">“${la}”</div></div><div class="v t">VS</div><div class="side r"><img src="${portraits[b.id]}"><div class="nm t" style="font-size:clamp(16px,5vh,34px)">${b.name}</div><div class="q">“${lb}”</div></div><div class="arena t">ARENA 01 · GANG KOMPLEK</div>`);
  sound.play('ui_select'); let done = false; const go = () => { if (done) return; done = true; next(); }; ui.firstChild.addEventListener('pointerdown', go); setTimeout(go, 3200);
}
function showResult(s) {
  const M = s.M, w = M.winner, f = M.f[w], hw = !s.cfg.ai[w], c = s.cfg, mode = c.mode; const L = M.f[0], R = M.f[1];
  const st = f2 => `<div><b>${f2.def.name}</b><br>Damage ${f2.stats.dmg} · Hit ${f2.stats.hits}<br>Kombo maks ${f2.stats.maxCombo} · Jurus ${f2.stats.specials}</div>`;
  let btns = '';
  if (mode === 'story') btns = hw ? (storyState.i >= storyState.order.length - 1 ? '<button class="btn" data-act="story-end">Lanjut</button>' : '<button class="btn" data-act="story-next">Lawan Berikutnya ▶</button>') : '<button class="btn" data-act="rematch">Coba Lagi</button><button class="btn red" data-act="quit">Menu</button>';
  else if (mode === 'survival') btns = hw ? '<button class="btn" data-act="surv-next">Lawan Berikutnya ▶</button>' : '<button class="btn" data-act="surv-over">Selesai</button>';
  else if (mode === 'tournament') btns = hw ? '<button class="btn" data-act="tour-next">Lanjut Bracket ▶</button>' : '<button class="btn" data-act="tour-out">Selesai</button>';
  else btns = '<button class="btn" data-act="rematch">Ulangi</button><button class="btn ghost" data-act="again">Ganti Karakter</button><button class="btn red" data-act="quit">Menu</button>';
  hideAll(); show('res', `<img src="${portraits[f.id]}"><h1 class="t">${f.def.name.toUpperCase()} MENANG!</h1><div class="t" style="font-size:clamp(11px,3vh,20px)">“${f.def.lines.win}”</div><div class="stats panel" style="padding:8px 16px">${st(L)}${st(R)}</div><div class="row">${btns}</div>`, 'shade');
  S = demo = null; startDemo(); sound.music('bgm_menu');
}

/* ───────────────── MODE ───────────────── */
let storyState = null, survState = null, tourState = null, lastCfg = null;
const dl = () => selState ? selState.diff : (settings.diff || 2);
function launch(cfg) { lastCfg = cfg; const next = () => startMatch(cfg); if (cfg.skipVS || cfg.training) next(); else showVS(cfg, next); }
function onMatchEnd(s) { if (s.cfg.mode === 'survival') { const w = s.M.winner; survCarry = w === 0 ? Math.min(s.M.f[0].maxHp, Math.round(s.M.f[0].hp + s.M.f[0].maxHp * .25)) : null; } showResult(s); }
function begin() {
  const s = selState, mode = s.mode, a = ROSTER[s.p[0]].id; settings.diff = s.diff; saveSettings(); selPreviewLoop(false);
  const others = ROSTER.filter(r => r.id !== a).map(r => r.id);
  if (mode === 'versus') { const b = s.p[1] != null ? ROSTER[s.p[1]].id : pick(ROSTER).id; launch({ mode, p1: a, p2: b, ai: [null, s.two ? null : s.diff] }); }
  else if (mode === 'training') launch({ mode, p1: a, p2: s.p[1] != null ? ROSTER[s.p[1]].id : pick(others), ai: [null, 1], training: true, dummy: 'stand', skipVS: true, rounds: 99 });
  else if (mode === 'story') { const boss = a === 'emak_marpuah' ? 'pak_rt' : 'emak_marpuah'; const order = others.filter(x => x !== boss).sort(() => Math.random() - .5).slice(0, 8); order.push(boss); storyState = { a, order, i: 0, diff: s.diff }; storyDialog(); }
  else if (mode === 'survival') { survState = { a, wins: 0, hp: null, diff: s.diff }; survNext(); }
  else if (mode === 'tournament') { const pool = others.slice().sort(() => Math.random() - .5).slice(0, 7); const slots = [a, ...pool].sort(() => Math.random() - .5); tourState = { a, rounds: [slots], r: 0, diff: s.diff }; tourShow(); }
}
function storyDialog() {
  const st = storyState, opp = st.order[st.i], A = BY_ID[st.a], B = BY_ID[opp], key = st.a + '|' + opp, rk = opp + '|' + st.a;
  const rv = RIVAL[key] || RIVAL[rk]; const lineA = RIVAL[key] ? RIVAL[key][0] : RIVAL[rk] ? RIVAL[rk][1] : A.lines.intro, lineB = RIVAL[key] ? RIVAL[key][1] : RIVAL[rk] ? RIVAL[rk][0] : B.lines.intro;
  show('story', `<div class="box panel"><img src="${portraits[A.id]}"><div style="flex:1"><div class="who t">${st.i === 0 ? 'TURNAMEN WARGA' : `PERTARUNGAN ${st.i + 1}/${st.order.length}`}</div>${st.i === 0 ? `<p>${STORY.premise}</p>` : ''}<p><b>${A.name}:</b> “${lineA}”</p><p><b>${B.name}:</b> “${lineB}”</p><p style="opacity:.75">${STORY.reason[opp]}</p><button class="btn teal" data-act="story-fight">LAWAN ${B.name.toUpperCase()}</button></div><img src="${portraits[B.id]}"></div>`, 'story shade');
}
function survNext() { const s = survState, pool = ROSTER.filter(r => r.id !== s.a), b = pick(pool).id; const hp = s.hp; launch({ mode: 'survival', p1: s.a, p2: b, ai: [null, Math.min(3, Math.max(1, s.diff + (s.wins >= 4 ? 1 : 0)))], hp: [hp, null], rounds: 1, skipVS: false }); }
function simulate(a, b) {
  const rng = mulberry32((Math.random() * 1e9) | 0), M = new Match({ p1: a, p2: b, size: SIZE, seed: (Math.random() * 1e9) | 0 }), ai = [new AI(2, rng), new AI(2, rng)]; let n = 0;
  while (M.phase !== 'matchEnd' && n++ < 60 * 60 * 5) { M.step([ai[0].think(M, M.f[0], M.f[1]), ai[1].think(M, M.f[1], M.f[0])]); M.events.length = 0; }
  return M.winner >= 0 ? M.winner : (M.f[0].hp >= M.f[1].hp ? 0 : 1);
}
function tourShow(msg) {
  const t = tourState, names = ['PEREMPAT FINAL', 'SEMI FINAL', 'FINAL']; const R = t.rounds;
  const col = (arr, ri) => `<div class="rd">${Array.from({ length: arr.length / 2 }, (_, i) => { const x = arr[i * 2], y = arr[i * 2 + 1], nxt = R[ri + 1]; const win = nxt ? nxt[i] : null; const me = id => id === t.a ? 'me' : ''; return `<div class="m"><div class="${me(x)} ${win === x ? 'w' : ''}">${BY_ID[x].name}</div><div class="${me(y)} ${win === y ? 'w' : ''}">${BY_ID[y].name}</div></div>`; }).join('')}</div>`;
  const champ = R[3] ? R[3][0] : null;
  show('tour', `<h2 class="t" style="color:var(--yel);margin:0;font-size:clamp(18px,5vh,32px)">TURNAMEN WARGA — ${champ ? 'JUARA!' : names[t.r]}</h2><div class="bk">${R.slice(0, 3).map((arr, i) => col(arr, i)).join('')}${R[3] ? `<div class="rd"><div class="m"><div class="w me">🏆 ${BY_ID[R[3][0]].name}</div></div></div>` : ''}</div>${msg ? `<div class="t">${msg}</div>` : ''}<div class="row">${champ ? '<button class="btn" data-act="quit">Menu Utama</button>' : '<button class="btn teal" data-act="tour-play">MAIN PERTANDINGAN</button>'}</div>`, 'br shade');
}
function tourPlay() {
  const t = tourState, arr = t.rounds[t.r]; const me = arr.indexOf(t.a); if (me < 0) return; const opp = arr[me ^ 1];
  const next = []; for (let i = 0; i < arr.length; i += 2) { if (i === (me & ~1)) next.push(null); else next.push(arr[i + (simulate(arr[i], arr[i + 1]))]); }
  t.pendingNext = next; t.me = me; launch({ mode: 'tournament', p1: t.a, p2: opp, ai: [null, t.diff] });
}

/* ───────────────── EVENT UI (delegasi) ───────────────── */
const onAct = e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const act = b.dataset.act; sound.init(); sound.play(act === 'back' || act === 'resume' ? 'ui_back' : 'ui_ok', { vol: .7 });
  switch (act) {
    case 'mode': { const m = b.dataset.m; if (m === 'versus') { show('vsmode', `<div style="display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;width:100%"><h2 class="t" style="color:var(--yel)">VERSUS</h2><button class="btn" data-act="vs1">Lawan CPU</button><button class="btn teal" data-act="vs2">2 Pemain (satu layar)</button><button class="btn ghost sm" data-act="menu">‹ Kembali</button></div>`); } else showSelect(m, false); break; }
    case 'vs1': showSelect('versus', false); break; case 'vs2': showSelect('versus', true); break;
    case 'menu': case 'back': showMenu(); selPreviewLoop(false); break;
    case 'pickc': { let i = +b.dataset.i; if (i < 0) i = rnd(ROSTER.length); const s = selState; if (s.two) { if (s.p[0] == null || s.turn === 0) { s.p[0] = i; s.turn = 1; } else { s.p[1] = i; } } else if (s.p[0] == null || s.mode !== 'versus') s.p[0] = i; else s.p[1] = i; if (!s.two && s.mode === 'versus' && s.p[0] != null && s.p[0] !== i && s.p[1] == null && false) {} refreshSel(); sound.play('ui_select'); sound.voice('intro', ROSTER[i]); break; }
    case 'diff': selState.diff = +b.dataset.v; b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); break;
    case 'go': begin(); break;
    case 'moves': showMoves(screen === 'menu' || screen === 'sel' ? 'menu' : 'pause-back'); if (S && S.paused) ui._mvBack = 'pause-back'; break;
    case 'mvtab': ui._mvRender(+b.dataset.i); break;
    case 'settings': showSettings('menu'); break; case 'settings-p': showSettings('pause-back'); break;
    case 'pause-back': S.paused = false; togglePause(); break;
    case 'sw': { const k = b.dataset.k; settings[k] = !settings[k]; b.classList.toggle('on', settings[k]); saveSettings(); if (k === 'boxes') gfx.showBoxes = settings[k]; sound.apply(); break; }
    case 'q': settings.quality = +b.dataset.v; saveSettings(); resize(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); break;
    case 'pause': togglePause(); break; case 'resume': togglePause(); break;
    case 'dummy': { const v = b.dataset.v; S.ais[1].dummy = v === 'cpu' ? null : v; S.ais[1].L = { react: 15, aggr: .5, block: .5, combo: .6, special: .4, think: 12 }; b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); break; }
    case 'boxes': gfx.showBoxes = !gfx.showBoxes; settings.boxes = gfx.showBoxes; b.classList.toggle('on', gfx.showBoxes); break;
    case 'resetpos': { const M = S.M; M.f[0].reset(-2.6, 1); M.f[1].reset(2.6, -1); M.proj = []; M.zones = []; M.barriers = []; M.rain = []; togglePause(); break; }
    case 'restart': { const c = S.cfg; S.paused = false; sound.duck(false); if (c.mode === 'story' || c.mode === 'survival' || c.mode === 'tournament' || true) startMatch(c); break; }
    case 'quit': S && (S.paused = false); sound.duck(false); endMatchToMenu(); showMenu(); break;
    case 'rematch': launch(Object.assign({}, lastCfg, { skipVS: true })); break;
    case 'again': showSelect(lastCfg.mode, !lastCfg.ai[1]); break;
    case 'story-fight': { const st = storyState; launch({ mode: 'story', p1: st.a, p2: st.order[st.i], ai: [null, Math.min(3, st.diff + (st.i >= 6 ? 1 : 0))], skipVS: false }); break; }
    case 'story-next': storyState.i++; storyDialog(); break;
    case 'story-end': show('story', `<div class="box panel"><img src="${portraits[storyState.a]}"><div style="flex:1"><div class="who t">🏆 JUARA KOMPLEK!</div><p>${STORY.ending}</p><button class="btn" data-act="quit">Menu Utama</button></div></div>`, 'story shade'); sound.play('win'); break;
    case 'surv-next': { survState.wins++; survState.hp = survCarry; survNext(); break; }
    case 'surv-over': { const w = survState.wins; if (w > save.best) { save.best = w; persist(); } show('res', `<h1 class="t">SURVIVAL SELESAI</h1><div class="t" style="font-size:clamp(14px,4vh,26px)">Menang beruntun: ${w} · Rekor: ${save.best}</div><div class="row"><button class="btn" data-act="mode" data-m="survival">Main Lagi</button><button class="btn red" data-act="quit">Menu</button></div>`, 'shade'); break; }
    case 'tour-play': tourPlay(); break;
    case 'tour-next': { const t = tourState; t.rounds[t.r + 1] = t.pendingNext.map((x, i) => x == null ? t.a : x); t.r++; if (t.r === 3 || t.rounds[t.r].length === 1) { t.rounds[3] = [t.a]; t.r = 3; sound.play('win'); } tourShow(); break; }
    case 'tour-out': show('res', `<h1 class="t">TERSINGKIR</h1><div class="t">Kamu kalah di ${['perempat final', 'semi final', 'final'][tourState.r]}.</div><div class="row"><button class="btn" data-act="mode" data-m="tournament">Coba Lagi</button><button class="btn red" data-act="quit">Menu</button></div>`, 'shade'); break;
  }
};
ui.addEventListener('click', onAct); hudEl.addEventListener('click', onAct);
let survCarry = null;
ui.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; settings[k] = parseFloat(e.target.value); saveSettings(); sound.apply(); if (k === 'ctrlSize' || k === 'ctrlAlpha' || k === 'ctrlEdge') toast('Berlaku saat pertandingan berikutnya'); });
Object.defineProperty(window, '__KR', { value: { get S() { return S; }, startMatch, ROSTER, showSelect, showMenu, begin, togglePause, portraits, launch, get arena() { return arena; }, get gfx() { return gfx; } } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (S && !S.demo && !S.paused && screen === 'game') togglePause(); if (sound.ctx) sound.ctx.suspend(); } else if (sound.ctx) sound.ctx.resume(); });
window.__KRback = () => {   // tombol Back Android: true = ditangani
  if (S && !S.demo && screen === 'game') { togglePause(); return true; }
  const b = ui.querySelector('[data-act=pause-back],[data-act=back],[data-act=menu]'); if (b && screen !== 'menu' && screen !== 'splash') { b.click(); return true; }
  if (screen === 'res' || screen === 'story' || screen === 'tour' || screen === 'vsmode') { endMatchToMenu(); showMenu(); return true; }
  return false;
};
boot();
