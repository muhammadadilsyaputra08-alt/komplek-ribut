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
