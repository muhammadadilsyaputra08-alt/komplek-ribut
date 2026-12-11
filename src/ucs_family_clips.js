/**
 * KOMPLEK RIBUT — UCS Family Clips (Bocil · Emak · Bapak)
 * Animasi khusus: idle/intro/menang per karakter + animasi skill (kelereng, ketapel, slide, sapu, uang, gibah, sarung, perut, pakan, touring).
 * Dibangun di atas poses/clip dari ucs_fight_clips.js. Marks = [tPukul, tAkhirAktif] seperti klip tarung.
 */
(function (UG) {
'use strict';
if (!UG || !UG.POSES || !UG.FIGHT_MARKS) { console.error('[family clips] butuh ucs_fight_clips'); return; }
const P = UG.POSES, C = UG.CLIPS, M = UG.FIGHT_MARKS;
const fist = { hand: 'fist', z: 'front' }, open = { hand: 'open', z: 'front' };
const A = 'f_stanceA';
const POSE = {
  /* — idle khas — */
  fb_bocil_a: { view: 'q', pelvis: { h: .9 }, torso: { lean: 2 }, head: { rot: -6 }, legL: { x: -50, bend: 1.2 }, legR: { x: 50, bend: 1.2 },
    armL: Object.assign({ x: 50, y: 50, bend: 1.2 }, fist), armR: Object.assign({ x: 36, y: 60, bend: 1.2 }, fist), face: { smile: 1, skew: .4, browAng: -6, lidL: 0, lidR: 0, mouthOpen: .3, mouthW: 1 } },
  fb_bocil_b: { view: 'q', pelvis: { h: .82 }, torso: { lean: 5 }, head: { rot: 4 }, legL: { x: -56, bend: 1.35 }, legR: { x: 56, bend: 1.35 },
    armL: Object.assign({ x: 60, y: 30, bend: 1.2 }, fist), armR: Object.assign({ x: 30, y: 70, bend: 1.2 }, fist), face: { smile: 1, skew: .5, browAng: -8, mouthOpen: .45, mouthW: 1.1 } },
  fb_emak_a: { view: 'q', pelvis: { h: .96 }, torso: { lean: -2 }, head: { rot: 3 }, legL: { x: -58, bend: 1.05 }, legR: { x: 58, bend: 1.05 },
    armL: Object.assign({ x: -8, y: 70, bend: 1.75 }, fist), armR: Object.assign({ x: 80, y: 60, bend: 1.7 }, fist), face: { lidL: .1, lidR: .1, smile: -.6, browAng: 26, mouthW: 1.1 } },
  fb_emak_b: { view: 'q', pelvis: { h: .94 }, torso: { lean: -3 }, head: { rot: -2, y: 4 }, legL: { x: -60, bend: 1.05 }, legR: { x: 60, bend: 1.05 },
    armL: Object.assign({ x: -4, y: 74, bend: 1.8 }, fist), armR: Object.assign({ x: 84, y: 64, bend: 1.75 }, fist), face: { lidL: .15, lidR: .15, smile: -.7, browAng: 28, mouthW: 1.2, mouthOpen: .15 } },
  fb_bapak_a: { view: 'q', pelvis: { h: .98 }, torso: { lean: -4 }, head: { rot: -3 }, legL: { x: -68, bend: 1.05 }, legR: { x: 68, bend: 1.05 },
    armL: { x: 34, y: 100, bend: 1.15, hand: 'open', z: 'front' }, armR: { x: 26, y: 108, bend: 1.15, hand: 'open', z: 'front' }, face: { lidL: .8, lidR: .8, smile: .3, skew: .1, mouthW: .8 } },
  fb_bapak_b: { view: 'q', pelvis: { h: .96 }, torso: { lean: -5 }, stretch: .015, head: { rot: -2, y: 4 }, legL: { x: -70, bend: 1.1 }, legR: { x: 70, bend: 1.1 },
    armL: { x: 30, y: 104, bend: 1.2, hand: 'open', z: 'front' }, armR: { x: 22, y: 112, bend: 1.2, hand: 'open', z: 'front' }, face: { lidL: .85, lidR: .85, smile: .35, skew: .1, mouthW: .8 } },
  /* — skill Bocil — */
  fb_marbles_w: { view: 'q', pelvis: { h: .6 }, torso: { lean: 16 }, legL: { x: -50, bend: 1.45 }, legR: { x: 54, bend: 1.45 }, armR: Object.assign({ x: -10, y: 100, bend: 1.2 }, open),
    armL: Object.assign({ x: 50, y: 40 }, fist), face: { smile: 1, skew: .5, lidL: .2, lidR: .2, mouthOpen: .4 } },
  fb_marbles_h: { view: 'q', pelvis: { h: .58 }, torso: { lean: -12 }, legL: { x: -54, bend: 1.45 }, legR: { x: 60, bend: 1.45 }, armR: Object.assign({ x: 160, y: 104, bend: .3, stretch: 1.1 }, open),
    armL: Object.assign({ x: -20, y: 80 }, fist), face: { smile: 1, skew: .5, eye: 'happy', mouthOpen: .8 } },
  fb_sling_w: { view: 'q', torso: { lean: -6 }, armL: Object.assign({ x: 160, y: -16, bend: .15, stretch: 1.1 }, fist), armR: Object.assign({ x: 20, y: -12, bend: 1.9 }, fist),
    legL: { x: -60 }, legR: { x: 64, bend: 1.2 }, head: { rot: -4 }, face: { lidL: .4, lidR: 0, smile: .8, skew: .5, mouthOpen: .1 } },
  fb_sling_h: { view: 'q', torso: { lean: -10 }, armL: Object.assign({ x: 164, y: -20, bend: .15, stretch: 1.1 }, fist), armR: Object.assign({ x: 120, y: -6, bend: .7 }, open),
    legL: { x: -64 }, legR: { x: 70, bend: 1.2 }, face: { smile: 1, skew: .5, eye: 'happy', mouthOpen: .6 } },
  fb_slide_w: { view: 'q', pelvis: { h: .7 }, torso: { lean: 14 }, armL: { x: -60, y: 40, hand: 'fist' }, armR: { x: -40, y: 60, hand: 'fist' }, legL: { x: -70, bend: 1.4 }, legR: { x: 50, bend: 1.4 },
    face: { browAng: 18, smile: .6, mouthOpen: .5 } },
  fb_slide_h: { view: 'side', pelvis: { h: .26, x: -10 }, torso: { lean: -78 }, head: { rot: -14, y: 6 }, armL: { x: -130, y: 30, hand: 'fist', z: 'front' }, armR: { x: -90, y: 70, hand: 'fist' },
    legL: { x: -90, lift: 6, bend: 1.5 }, legR: { x: 215, lift: 22, bend: .1, dir: 1 }, face: { browAng: 22, smile: .8, mouthOpen: .8, eye: 'happy' } },
  fb_call: { view: 'q', torso: { lean: -14 }, head: { rot: -18, y: -6, scale: 1.04 }, armL: { x: 46, y: -150, bend: 1.9, hand: 'open', z: 'front' }, armR: { x: 62, y: -138, bend: 1.9, hand: 'open', z: 'front' },
    legL: { x: -60 }, legR: { x: 60 }, face: { eye: 'wide', mouthOpen: 1, mouthW: 1.2, browAng: -14 } },
  fb_laugh_a: { view: 'q', torso: { lean: -16 }, head: { rot: -22, y: -4, scale: 1.03 }, armL: Object.assign({ x: 30, y: 60, bend: 1.5 }, open), armR: Object.assign({ x: 130, y: -20, bend: .3 }, open),
    legL: { x: -58 }, legR: { x: 62 }, face: { eye: 'happy', mouthOpen: 1, mouthW: 1.3, smile: 1, skew: 0 } },
  fb_laugh_b: { view: 'q', torso: { lean: -8 }, head: { rot: -12, y: 2, scale: 1.0 }, armL: Object.assign({ x: 36, y: 66, bend: 1.5 }, open), armR: Object.assign({ x: 124, y: -10, bend: .3 }, open),
    legL: { x: -60 }, legR: { x: 60 }, face: { eye: 'happy', mouthOpen: .8, mouthW: 1.2, smile: 1, skew: 0 } },
  /* — skill Emak — */
  fb_broom_w: { view: 'q', torso: { lean: 12 }, armL: Object.assign({ x: -10, y: 50, bend: 1.5 }, fist), armR: Object.assign({ x: 20, y: 40, bend: 1.6 }, fist), legL: { x: -70, bend: 1.2 }, legR: { x: 60, bend: 1.2 },
    face: { lidL: .1, lidR: .1, browAng: 28, smile: -.8, mouthOpen: .3 } },
  fb_broom_h: { view: 'q', torso: { lean: -24 }, armL: Object.assign({ x: 150, y: 30, bend: .3, stretch: 1.1 }, fist), armR: Object.assign({ x: 190, y: 34, bend: .2, stretch: 1.15 }, fist), legL: { x: -90, bend: 1.2 }, legR: { x: 100, bend: 1.1 },
    face: { lidL: .1, lidR: .1, browAng: 30, smile: -.9, mouthOpen: .8 } },
  fb_money_w: { view: 'q', torso: { lean: 10 }, armL: Object.assign({ x: 20, y: 70, bend: 1.4 }, open), armR: Object.assign({ x: 40, y: 80, bend: 1.4 }, open), legL: { x: -60 }, legR: { x: 60 },
    face: { lidL: .4, lidR: .4, smile: 0, browAng: 10, mouthW: .6 }, head: { rot: 8, y: 10 } },
  fb_money_h: { view: 'q', stretch: .1, torso: { lean: -10 }, armL: Object.assign({ x: -70, y: -170, bend: .3, stretch: 1.15 }, open), armR: Object.assign({ x: 90, y: -176, bend: .3, stretch: 1.15 }, open),
    legL: { x: -62 }, legR: { x: 62 }, face: { eye: 'wide', mouthOpen: .5, browAng: 16, smile: .2 } },
  fb_gossip_w: { view: 'q', torso: { lean: 8 }, head: { rot: 10 }, armL: Object.assign({ x: 60, y: -120, bend: 1.8 }, open), armR: Object.assign({ x: 20, y: 60, bend: 1.5 }, open), legL: { x: -56 }, legR: { x: 60 },
    face: { lidL: .3, lidR: .3, smile: .5, skew: .7, mouthOpen: .4, lookX: .6 } },
  fb_gossip_h: { view: 'q', torso: { lean: -16 }, head: { rot: -8 }, armL: Object.assign({ x: 70, y: -110, bend: 1.7 }, open), armR: Object.assign({ x: 160, y: 10, bend: .3, stretch: 1.1 }, open), legL: { x: -66 }, legR: { x: 74, bend: 1.1 },
    face: { eye: 'wide', mouthOpen: 1, mouthW: 1.3, browAng: 14, smile: .3 } },
  /* — skill Bapak — */
  fb_whip_w: { view: 'q', torso: { lean: 8 }, armR: Object.assign({ x: -90, y: -110, bend: 1.4 }, fist), armL: { x: 40, y: 80, hand: 'open', z: 'front' }, legL: { x: -70 }, legR: { x: 72, bend: 1.15 },
    face: { lidL: .8, lidR: .8, smile: .3, mouthW: .8 } },
  fb_whip_h: { view: 'q', torso: { lean: -16 }, armR: Object.assign({ x: 180, y: 20, bend: .25, stretch: 1.1 }, fist), armL: { x: -30, y: 80, hand: 'open', z: 'front' }, legL: { x: -80 }, legR: { x: 84, bend: 1.15 },
    face: { lidL: .8, lidR: .8, smile: .3, mouthW: .8 } },
  fb_belly_w: { view: 'q', torso: { lean: 16 }, stretch: -.02, pelvis: { h: .86 }, armL: { x: -70, y: 70, hand: 'open', z: 'front' }, armR: { x: -60, y: 76, hand: 'open', z: 'front' }, legL: { x: -80, bend: 1.3 }, legR: { x: 70, bend: 1.3 },
    face: { lidL: .6, lidR: .6, smile: .2, mouthW: .9 } },
  fb_belly_l: { view: 'q', torso: { lean: -44 }, stretch: .08, pelvis: { h: 1.04, x: 24 }, armL: { x: -110, y: -30, hand: 'open', z: 'front' }, armR: { x: -90, y: -50, hand: 'open', z: 'front' }, legL: { x: -60, lift: 50, bend: 1.4 }, legR: { x: 40, lift: 70, bend: 1.4 },
    face: { lidL: .6, lidR: .6, mouthOpen: .5, smile: .4 } },
  fb_belly_s: { view: 'q', squash: .26, torso: { lean: -22 }, pelvis: { h: .66, x: 20 }, armL: { x: -80, y: 70, hand: 'open', z: 'front' }, armR: { x: -60, y: 80, hand: 'open', z: 'front' }, legL: { x: -80, bend: 1.5 }, legR: { x: 90, bend: 1.5 },
    face: { lidL: .7, lidR: .7, mouthOpen: .3 } },
  fb_sow_w: { view: 'q', torso: { lean: 10 }, armL: { x: -50, y: 60, hand: 'fist', z: 'front', bend: 1.4 }, armR: Object.assign({ x: 10, y: 80, bend: 1.3 }, fist), legL: { x: -66 }, legR: { x: 68, bend: 1.2 },
    face: { lidL: .8, lidR: .8, smile: .3 } },
  fb_sow_h: { view: 'q', torso: { lean: -14 }, armL: { x: -50, y: 60, hand: 'fist', z: 'front', bend: 1.4 }, armR: Object.assign({ x: 130, y: -70, bend: .3, stretch: 1.1 }, open), legL: { x: -70 }, legR: { x: 76, bend: 1.15 },
    face: { lidL: .8, lidR: .8, smile: .5, mouthOpen: .2 } },
  fb_ride: { view: 'q', pelvis: { h: .46 }, torso: { lean: 8 }, legL: { x: 36, bend: 1.5 }, legR: { x: 58, bend: 1.5 }, armL: Object.assign({ x: 120, y: 30, bend: .6 }, fist), armR: Object.assign({ x: 130, y: 36, bend: .5 }, fist),
    face: { lidL: .8, lidR: .8, smile: .8, skew: .3, mouthW: 1 } },
  fb_shades: { view: 'q', torso: { lean: -4 }, armR: { x: 56, y: -150, bend: 1.9, hand: 'open', z: 'front' }, armL: { x: 20, y: 90, hand: 'open', z: 'front' }, legL: { x: -64 }, legR: { x: 66 },
    face: { lidL: .8, lidR: .8, smile: .7, skew: .4, mouthW: 1 } },
  /* — intro / menang — */
  fb_intro_bocil: { view: 'q', torso: { lean: -4 }, head: { rot: -14 }, armL: Object.assign({ x: 40, y: -120, bend: 1.8 }, open), armR: Object.assign({ x: 50, y: -118, bend: 1.8 }, open), legL: { x: -56 }, legR: { x: 56 },
    face: { smile: 1, skew: .6, mouthOpen: .7, eye: 'happy' } },
  fb_intro_emak: { view: 'q', torso: { lean: -8 }, armR: Object.assign({ x: 150, y: -40, bend: .4 }, open), armL: Object.assign({ x: -8, y: 70, bend: 1.75 }, fist), legL: { x: -60 }, legR: { x: 66 },
    face: { lidL: .1, lidR: .1, smile: -.8, browAng: 30, mouthOpen: .6 } },
  fb_intro_bapak: { view: 'q', stretch: .08, torso: { lean: -8 }, armL: { x: -80, y: -150, hand: 'open', z: 'front', stretch: 1.1 }, armR: { x: 80, y: -150, hand: 'open', z: 'front', stretch: 1.1 }, legL: { x: -68 }, legR: { x: 68 },
    face: { lidL: .9, lidR: .9, mouthOpen: .8, mouthW: 1.1 } },
  fb_win_bocil: { view: 'q', stretch: .12, pelvis: { h: 1.1 }, armL: Object.assign({ x: -100, y: -170, stretch: 1.1 }, fist), armR: Object.assign({ x: 100, y: -170, stretch: 1.1 }, fist), legL: { x: -40, lift: 30 }, legR: { x: 40, lift: 24 },
    face: { eye: 'happy', mouthOpen: 1, smile: 1, skew: 0 } },
  fb_win_emak: { view: 'q', torso: { lean: -6 }, head: { rot: 8 }, armL: Object.assign({ x: -8, y: 70, bend: 1.75 }, fist), armR: Object.assign({ x: 80, y: 60, bend: 1.7 }, fist), legL: { x: -60 }, legR: { x: 60 },
    face: { eye: 'happy', smile: .6, skew: .3, mouthOpen: .3 } },
  fb_win_bapak: { view: 'q', torso: { lean: -4 }, armR: Object.assign({ x: 110, y: -60, bend: .6 }, { hand: 'fist', z: 'front' }), armL: { x: 20, y: 90, hand: 'open', z: 'front' }, legL: { x: -68 }, legR: { x: 68 },
    face: { lidL: .8, lidR: .8, smile: .9, skew: .3 } }
};
Object.keys(POSE).forEach(k => { P[k] = POSE[k]; });
const atk = (w, h, wt, mid, base) => ({ dur: 1, loop: false, keys: [[0, base || A], [wt, w, 'out'], [mid, h, 'overshoot'], [.68, h], [1, base || A, 'inOut']] });
const CL = {
  f_stance_bocil: { dur: .55, loop: true, keys: [[0, 'fb_bocil_a'], [.5, 'fb_bocil_b'], [1, 'fb_bocil_a']] },
  f_stance_emak: { dur: 1.1, loop: true, keys: [[0, 'fb_emak_a'], [.5, 'fb_emak_b'], [1, 'fb_emak_a']] },
  f_stance_bapak: { dur: 1.6, loop: true, keys: [[0, 'fb_bapak_a'], [.5, 'fb_bapak_b'], [1, 'fb_bapak_a']] },
  f_marbles: atk('fb_marbles_w', 'fb_marbles_h', .4, .52),
  f_sling: atk('fb_sling_w', 'fb_sling_h', .42, .55),
  f_slide_kick: { dur: 1, loop: false, keys: [[0, A], [.2, 'fb_slide_w', 'out'], [.34, 'fb_slide_h', 'overshoot'], [.82, 'fb_slide_h'], [1, A, 'inOut']] },
  f_call: { dur: 1, loop: false, keys: [[0, A], [.3, 'fb_call', 'overshoot'], [.85, 'fb_call'], [1, 'fb_call']] },
  f_laugh: { dur: .36, loop: true, keys: [[0, 'fb_laugh_a'], [.5, 'fb_laugh_b'], [1, 'fb_laugh_a']] },
  f_broom_thrust: atk('fb_broom_w', 'fb_broom_h', .4, .52),
  f_money: atk('fb_money_w', 'fb_money_h', .36, .5),
  f_gossip: { dur: 1, loop: false, keys: [[0, A], [.25, 'fb_gossip_w', 'out'], [.4, 'fb_gossip_h', 'overshoot'], [.55, 'fb_gossip_w'], [.7, 'fb_gossip_h', 'overshoot'], [.85, 'fb_gossip_w'], [1, A, 'inOut']] },
  f_whip: atk('fb_whip_w', 'fb_whip_h', .42, .54, 'fb_bapak_a'),
  f_belly: { dur: 1, loop: false, keys: [[0, 'fb_bapak_a'], [.3, 'fb_belly_w', 'out'], [.4, 'fb_belly_l', 'overshoot'], [.7, 'fb_belly_l'], [.78, 'fb_belly_s', 'overshoot'], [.92, 'fb_belly_w'], [1, 'fb_bapak_a', 'inOut']] },
  f_sow: atk('fb_sow_w', 'fb_sow_h', .36, .5, 'fb_bapak_a'),
  f_ride: { dur: 1, loop: true, keys: [[0, 'fb_ride'], [.5, { pelvis: { h: .48 }, torso: { lean: 10 } }], [1, 'fb_ride']] },
  f_shades: { dur: 1, loop: false, keys: [[0, 'fb_bapak_a'], [.3, 'fb_shades', 'overshoot'], [.85, 'fb_shades'], [1, 'fb_shades']] },
  f_intro_bocil: { dur: 1, loop: false, keys: [[0, 'fb_bocil_a'], [.3, 'fb_intro_bocil', 'overshoot'], [.7, 'fb_intro_bocil'], [1, 'fb_bocil_a', 'inOut']] },
  f_intro_emak: { dur: 1, loop: false, keys: [[0, 'fb_emak_a'], [.3, 'fb_intro_emak', 'overshoot'], [.75, 'fb_intro_emak'], [1, 'fb_emak_a', 'inOut']] },
  f_intro_bapak: { dur: 1, loop: false, keys: [[0, 'fb_bapak_a'], [.4, 'fb_intro_bapak', 'overshoot'], [.75, 'fb_intro_bapak'], [1, 'fb_bapak_a', 'inOut']] },
  f_win_bocil: { dur: .6, loop: true, keys: [[0, 'fb_win_bocil'], [.5, { pelvis: { h: .96 }, stretch: 0 }], [1, 'fb_win_bocil']] },
  f_win_emak: { dur: 1.2, loop: true, keys: [[0, 'fb_win_emak'], [.5, { head: { rot: -4 }, torso: { lean: -2 } }], [1, 'fb_win_emak']] },
  f_win_bapak: { dur: 1.4, loop: true, keys: [[0, 'fb_win_bapak'], [.5, { armR: { x: 114, y: -66, hand: 'fist', z: 'front' } }], [1, 'fb_win_bapak']] }
};
Object.keys(CL).forEach(k => { C[k] = CL[k]; });
Object.assign(M, { f_marbles: [.52, .7], f_sling: [.55, .68], f_slide_kick: [.34, .82], f_call: [.3, .85], f_broom_thrust: [.52, .68], f_money: [.5, .68], f_gossip: [.4, .85],
  f_whip: [.54, .68], f_belly: [.4, .78], f_sow: [.5, .68], f_ride: null, f_shades: null });
UG.FAMILY_CLIPS = Object.keys(CL);
console.info('[KOMPLEK RIBUT] family clips', UG.FAMILY_CLIPS.length);
})(window.UG);
