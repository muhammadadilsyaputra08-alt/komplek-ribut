/* KOMPLEK RIBUT — input: sentuh (joystick + tombol jurus), keyboard, gamepad. Output: objek input per pemain. */
import { emptyIn } from './combat.js';
import { settings, haptic, sound } from './audio.js';

const KEYS = [
  { l: 'KeyA', r: 'KeyD', u: 'KeyW', d: 'KeyS', A: 'KeyF', B: 'KeyG', C: 'KeyH', D: 'KeyR', G: 'KeyT', U: 'KeyY' },
  { l: 'ArrowLeft', r: 'ArrowRight', u: 'ArrowUp', d: 'ArrowDown', A: 'KeyJ', B: 'KeyK', C: 'KeyL', D: 'KeyU', G: 'KeyI', U: 'KeyO' }
];
export class Input {
  constructor() {
    this.kb = [emptyIn(), emptyIn()]; this.touch = [emptyIn(), emptyIn()]; this.pad = [emptyIn(), emptyIn()]; this.codes = new Set(); this.enabled = [true, true]; this.onPause = null;
    addEventListener('keydown', e => { if (e.repeat) return; this.codes.add(e.code); if (e.code === 'Escape' || e.code === 'KeyP') this.onPause && this.onPause(); if (/Arrow|Space/.test(e.code)) e.preventDefault(); });
    addEventListener('keyup', e => this.codes.delete(e.code));
    addEventListener('blur', () => this.codes.clear());
  }
  poll(i) {
    const o = emptyIn(), k = KEYS[i];
    for (const b in k) if (this.codes.has(k[b])) o[b] = 1;
    // gamepad
    const gps = navigator.getGamepads ? navigator.getGamepads() : []; const gp = gps && gps[i];
    if (gp) { const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0, B = n => gp.buttons[n] && gp.buttons[n].pressed;
      if (ax < -.4 || B(14)) o.l = 1; if (ax > .4 || B(15)) o.r = 1; if (ay < -.5 || B(12)) o.u = 1; if (ay > .5 || B(13)) o.d = 1;
      if (B(2)) o.A = 1; if (B(3)) o.B = 1; if (B(1)) o.C = 1; if (B(0)) o.D = 1; if (B(4) || B(6)) o.G = 1; if (B(5) || B(7)) o.U = 1; }
    const t = this.touch[i]; for (const b in t) if (t[b]) o[b] = 1;
    return o;
  }
}

/* ───── kontrol sentuh ───── */
export function buildTouch(root, input, opt) {
  root.innerHTML = ''; const two = opt.players === 2, defs = opt.defs; // defs: [def1, def2] untuk label jurus
  const mkPad = (side) => {
    const st = input.touch[side], el = document.createElement('div'); el.className = 'pad pad' + side + (two ? ' compact' : '');
    const flip = settings.lefty !== (side === 1 && two ? false : false);
    el.style.setProperty('--cs', settings.ctrlSize); el.style.setProperty('--ca', settings.ctrlAlpha); el.style.setProperty('--edge', (two ? Math.min(24, settings.ctrlEdge) : settings.ctrlEdge) + 'px');
    const stickSide = (two ? (side === 0 ? 'left' : 'right') : (settings.lefty ? 'right' : 'left'));
    el.innerHTML = `<div class="stick ${stickSide}"><div class="base"></div><div class="knob"></div></div><div class="btns ${stickSide === 'left' ? 'right' : 'left'}"></div>`;
    const stick = el.querySelector('.stick'), knob = el.querySelector('.knob'), btns = el.querySelector('.btns');
    // stick
    let sp = null, cx = 0, cy = 0; const R = () => stick.getBoundingClientRect().width / 2;
    const upd = (e) => { const r = stick.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; let dx = (e.clientX - cx) / R(), dy = (e.clientY - cy) / R(); const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
      knob.style.transform = `translate(${dx * R() * .6}px,${dy * R() * .6}px)`; const prevU = st.u, prevD = st.d;
      st.l = dx < -.32 ? 1 : 0; st.r = dx > .32 ? 1 : 0; st.u = dy < -.5 ? 1 : 0; st.d = dy > .45 ? 1 : 0; if ((st.u && !prevU) || (st.d && !prevD)) haptic(8); };
    stick.addEventListener('pointerdown', e => { sp = e.pointerId; stick.setPointerCapture(sp); sound.init(); upd(e); e.preventDefault(); });
    stick.addEventListener('pointermove', e => { if (e.pointerId === sp) upd(e); });
    const end = e => { if (e.pointerId === sp) { sp = null; st.l = st.r = st.u = st.d = 0; knob.style.transform = ''; } };
    stick.addEventListener('pointerup', end); stick.addEventListener('pointercancel', end);
    // tombol
    const def = defs[side]; const mkBtn = (cls, label, sub, press, rel, ring) => {
      const b = document.createElement('button'); b.className = 'tb ' + cls; b.innerHTML = `<span class="l">${label}</span>${sub ? `<span class="s">${sub}</span>` : ''}${ring ? '<i class="cd"></i>' : ''}`; let pid = null;
      b.addEventListener('pointerdown', e => { pid = e.pointerId; b.setPointerCapture(pid); b.classList.add('on'); press(); haptic(10); sound.init(); e.preventDefault(); });
      const up = e => { if (e.pointerId === pid) { pid = null; b.classList.remove('on'); rel(); } }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
      btns.appendChild(b); return b;
    };
    const hold = k => [() => { st[k] = 1; }, () => { st[k] = 0; }];
    const sp1 = def.specials;
    const B = {};
    B.A = mkBtn('bA', 'A', 'Ringan', ...hold('A')); B.B = mkBtn('bB', 'B', 'Berat', ...hold('B'));
    B.S1 = mkBtn('bS1', 'C1', short(sp1[0].name), () => { st.C = 1; }, () => { st.C = 0; }, true);
    B.S2 = mkBtn('bS2', 'C2', short(sp1[1].name), () => { st.C = 1; st.F = 1; }, () => { st.C = 0; st.F = 0; }, true);
    B.S3 = mkBtn('bS3', 'C3', short(sp1[2].name), () => { st.C = 1; st.S3 = 1; }, () => { st.C = 0; st.S3 = 0; }, true);
    B.D = mkBtn('bD', 'D', 'Banting', ...hold('D')); B.G = mkBtn('bG', 'G', 'Jaga', ...hold('G')); B.U = mkBtn('bU', 'U', 'ULTI', ...hold('U'));
    el._btns = B; root.appendChild(el); return el;
  };
  const pads = [mkPad(0)]; if (two) pads.push(mkPad(1)); return pads;
}
const short = n => n.replace(/[!.?]+$/, '').toLowerCase().replace(/\b\w/g, c => c.toUpperCase()).slice(0, 14);
/* perbarui cooldown & meter ulti di tombol */
export function updateTouch(pads, M) {
  pads.forEach((el, i) => { const f = M.f[i], B = el._btns; if (!B) return;
    [B.S1, B.S2, B.S3].forEach((b, k) => { const c = f.cd[k] / f.cdMax[k]; b.style.setProperty('--cd', f.cd[k] > 0 ? c : 0); b.classList.toggle('cool', f.cd[k] > 0); });
    B.U.classList.toggle('ready', f.meter >= 100); B.U.style.setProperty('--m', f.meter / 100);
  });
}
