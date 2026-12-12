/* KOMPLEK RIBUT — audio: SFX/voice/musik hasil sintesis (assets/audio/*.ogg) + opsional TTS + haptik. */
const NAMES = ['hit_l','hit_m','hit_h','whoosh_l','whoosh_h','block','perfect','armor','clang','counter','grab','throw','throw_hit','thud','land','jump','deny','dash','slash','tongue','switch','powerup','rage','taunt','teleport','energy','beam','whistle','scream','spray','splash','slip','trap','cough','wind','engine','zone','barrier','break','stamp','boom','ult_cut','ult_grab','ko','ui_move','ui_ok','ui_back','ui_start','ui_select','bell','count','win','lose','v_atk','v_hit','v_ko','v_ult','v_win','v_guard','v_intro','marbles','splat','sling','chicken','motor','money','gossip','whip','belly','broom','v_laugh','bgm_battle','bgm_menu'];
export const settings = Object.assign({ music: .6, sfx: .9, voice: .9, tts: false, haptic: true, quality: 1, ctrlSize: 1, ctrlAlpha: .8, ctrlEdge: 44, lefty: false, boxes: false, fps: false, shake: true, diff: 2 }, (() => { try { return JSON.parse(localStorage.getItem('kr_settings') || '{}'); } catch (e) { return {}; } })());
export const saveSettings = () => { try { localStorage.setItem('kr_settings', JSON.stringify(settings)); } catch (e) {} };

class Sound {
  constructor() { this.ctx = null; this.buf = {}; this.last = {}; this.musicSrc = null; this.musicName = null; this.ready = false; this.loading = null; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
    this.gm = this.ctx.createGain(); this.gs = this.ctx.createGain(); this.gv = this.ctx.createGain(); this.gm.connect(this.master); this.gs.connect(this.master); this.gv.connect(this.master); this.apply();
    this.loading = this.loadAll();
  }
  apply() { if (!this.ctx) return; this.gm.gain.value = settings.music * .55; this.gs.gain.value = settings.sfx; this.gv.gain.value = settings.voice; }
  async loadAll() {
    await Promise.all(NAMES.map(async n => { try { const r = await fetch('assets/audio/' + n + '.ogg'); const b = await r.arrayBuffer(); this.buf[n] = await new Promise((res, rej) => this.ctx.decodeAudioData(b, res, rej)); } catch (e) { console.warn('audio gagal', n, e && e.message); } }));
    this.ready = true; if (this.pendingMusic) this.music(this.pendingMusic);
  }
  play(n, o) {
    if (!this.ctx || !this.buf[n]) return; o = o || {}; const now = this.ctx.currentTime;
    if (this.last[n] && now - this.last[n] < (o.gap != null ? o.gap : .035)) return; this.last[n] = now;
    const s = this.ctx.createBufferSource(); s.buffer = this.buf[n]; s.playbackRate.value = o.rate || 1; const g = this.ctx.createGain(); g.gain.value = o.vol != null ? o.vol : 1;
    s.connect(g); g.connect(o.voice ? this.gv : this.gs); s.start(); return s;
  }
  voice(kind, def, special) {
    const v = def.voice || { pitch: 1, rate: 1 }; const base = { atk: 'v_atk', hit: 'v_hit', ko: 'v_ko', ult: 'v_ult', win: 'v_win', guard: 'v_guard', intro: 'v_intro' }[kind]; if (!base) return;
    this.play(base, { voice: true, rate: v.pitch * (.96 + Math.random() * .08), vol: .85, gap: .12 });
    if (settings.tts && window.speechSynthesis && (kind === 'intro' || kind === 'win' || kind === 'ult' || (kind === 'atk' && special && Math.random() < .5))) this.speak(def, kind);
  }
  speak(def, kind) {
    try { const L = def.lines; let t = kind === 'intro' ? L.intro : kind === 'win' ? L.win : kind === 'ult' ? L.ult : L.atk[Math.random() * L.atk.length | 0]; const u = new SpeechSynthesisUtterance(t); u.lang = 'id-ID'; u.pitch = Math.min(2, def.voice.pitch * 1.1); u.rate = Math.min(2, def.voice.rate * 1.15); u.volume = settings.voice; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
  }
  music(n) {
    if (!this.ctx) { this.pendingMusic = n; return; } if (this.musicName === n) return; this.pendingMusic = n;
    if (!this.buf[n]) return; this.stopMusic(); const s = this.ctx.createBufferSource(); s.buffer = this.buf[n]; s.loop = true; const g = this.ctx.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(1, this.ctx.currentTime + .6);
    s.connect(g); g.connect(this.gm); s.start(); this.musicSrc = { s, g }; this.musicName = n;
  }
  stopMusic(fade) { if (this.musicSrc) { const { s, g } = this.musicSrc; try { g.gain.cancelScheduledValues(0); g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + (fade || .25)); s.stop(this.ctx.currentTime + (fade || .25) + .05); } catch (e) {} this.musicSrc = null; this.musicName = null; } }
  duck(on) { if (this.gm) this.gm.gain.linearRampToValueAtTime(settings.music * (on ? .2 : .55), this.ctx.currentTime + .15); }
}
export const sound = new Sound();
export function haptic(ms) {
  if (!settings.haptic) return;
  try { if (window.AndroidBridge && window.AndroidBridge.vibrate) window.AndroidBridge.vibrate(ms); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
}
