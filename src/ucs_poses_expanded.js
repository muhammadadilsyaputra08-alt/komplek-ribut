/**
 * UCS — Universal Character Studio
 * Expanded Pose & Clip Library (v1.0)
 *
 * Load AFTER ucs_engine.js.
 * Extends UG.POSES and UG.CLIPS with a broad set of animation forms
 * suitable for cartoon / procedural characters (game, short-form video, education).
 *
 * Categories:
 *   - Idle & breath variants
 *   - Locomotion (walk, run, sneak, limp…)
 *   - Gestures & social
 *   - Emotion reactions
 *   - Action / combat-lite
 *   - Interaction & prop
 *   - Sit / rest / floor
 *   - Special / exaggerated
 */
(function (UG) {
'use strict';

if (!UG || !UG.POSES) {
  console.error('[UCS] ucs_engine.js must be loaded first');
  return;
}

const E = UG.EMOTIONS || {};

/* ═══════════════════════════════════════════════════════════
   ADDITIONAL STATIC POSES
   ═══════════════════════════════════════════════════════════ */
const EXTRA_POSES = {
  /* ——— Idle family ——— */
  idle_breath: { torso: { lean: 2 }, head: { rot: -3 }, armL: { x: 8, y: 150, bend: 1.1 }, armR: { x: -6, y: 148, bend: 1.1 } },
  idle_shift_weight: { legL: { x: -40 }, legR: { x: 95 }, pelvis: { x: 18 }, torso: { lean: 4 }, head: { rot: 5 } },
  idle_arms_cross: { armL: { x: 70, y: 40, ex: 20, ey: 90, ew: 1, z: 'front', hand: 'fist' },
                     armR: { x: -70, y: 35, ex: -15, ey: 85, ew: 1, z: 'front', hand: 'fist' },
                     face: { smile: -.1, lidL: .45, lidR: .45 } },
  idle_hands_behind: { armL: { x: -30, y: 40, z: 'back', bend: 1.3 }, armR: { x: 30, y: 40, z: 'back', bend: 1.3 },
                       torso: { lean: -4 }, head: { rot: 6 } },
  idle_look_around: { head: { rot: 18, tilt: .2 }, face: { lookX: .7, lidL: .4, lidR: .35 } },

  /* ——— Locomotion extremes (single key) ——— */
  walk_contact_L: { legL: { x: -95 }, legR: { x: 70, lift: 8 }, armR: { x: 40, y: 90 }, armL: { x: -35, y: 100 }, torso: { lean: 3 } },
  walk_pass: { legL: { x: 0, lift: 40 }, legR: { x: 0 }, armL: { x: 50, y: 70 }, armR: { x: -50, y: 80 }, pelvis: { h: .98 } },
  run_flight: { legL: { x: -80, lift: 90 }, legR: { x: 110, lift: 20 }, armL: { x: 90, y: -20, z: 'front' }, armR: { x: -70, y: 60 }, torso: { lean: 18 }, stretch: .06 },
  sneak: { pelvis: { h: .72 }, torso: { lean: 12 }, head: { rot: -8, y: 6 },
           armL: { x: 30, y: 60, bend: 1.1, z: 'front' }, armR: { x: -40, y: 70, bend: 1.1, z: 'front' },
           legL: { x: -50, lift: 12 }, legR: { x: 55, lift: 4 }, face: { lidL: .5, lidR: .45, smile: -.2 } },
  limp_R: { legR: { x: 30, lift: 35, bend: 1.1 }, legL: { x: -70 }, pelvis: { x: -12 }, torso: { lean: -6 },
            armR: { x: 20, y: 120 }, armL: { x: -10, y: 90 }, face: { smile: -.4, browAng: 8 } },

  /* ——— Gestures & social ——— */
  wave_both: { armL: { x: -130, y: -60, elbow: -1, hand: 'open', z: 'front' },
               armR: { x: 130, y: -60, elbow: 1, hand: 'open', z: 'front' }, face: { smile: .9, skew: .3 } },
  thumbs_up: { view: 'q', armR: { x: 90, y: -40, hand: 'fist', z: 'front', bend: .4 },
               face: { smile: .85, eye: 'happy' } },
  facepalm: { armR: { x: 20, y: -90, ex: 40, ey: -40, ew: 1, z: 'top', hand: 'open', bend: 1.1 },
              head: { rot: -18, y: 12 }, face: { lidL: .7, lidR: .7, smile: -.5, browY: .05 } },
  clap_ready: { armL: { x: 40, y: 30, z: 'front', hand: 'open' }, armR: { x: -40, y: 30, z: 'front', hand: 'open' } },
  beckon: { view: 'q', armR: { x: 120, y: 20, elbow: 1, hand: 'open', z: 'front', bend: .7 },
            head: { rot: 4 }, face: { smile: .4, lookX: .5 } },
  stop_hand: { armR: { x: 100, y: -30, hand: 'open', z: 'front', bend: .3 }, face: { browAng: 12, smile: -.3, lidL: .3, lidR: .3 } },
  peace: { view: 'q', armR: { x: 80, y: -50, hand: 'open', z: 'front' }, face: { smile: .7, eye: 'happy' } },
  salute: { armR: { x: 55, y: -145, ex: 90, ey: -60, ew: .9, z: 'top', hand: 'open', bend: 1.15 },
            head: { rot: -4 }, face: { smile: .2, lidL: .35, lidR: .35 } },
  bow: { torso: { lean: 42 }, head: { rot: 28, y: 18 }, pelvis: { h: .95 },
         armL: { x: 10, y: 160 }, armR: { x: -10, y: 160 }, face: { smile: .3, lookY: .6 } },
  nod_yes: { head: { rot: 12 }, face: { smile: .5 } },
  shake_no: { head: { rot: -14 }, face: { smile: -.2, lidL: .4, lidR: .4 } },

  /* ——— Emotion reactions ——— */
  celebrate: { armL: { x: -140, y: -90, hand: 'open', z: 'front', stretch: 1.2 },
               armR: { x: 140, y: -90, hand: 'open', z: 'front', stretch: 1.2 },
               legL: { x: -40, lift: 20 }, legR: { x: 50 }, pelvis: { h: 1.06 },
               stretch: .08, face: Object.assign({}, E.tertawa || {}, { mouthOpen: .95 }) },
  defeat: { torso: { lean: 28 }, head: { rot: 22, y: 20 }, pelvis: { h: .88 },
            armL: { x: 15, y: 170, bend: 1.3 }, armR: { x: -20, y: 165, bend: 1.3 },
            face: Object.assign({}, E.sedih || {}, { lidL: .55, lidR: .55 }) },
  scared_back: { stretch: .05, head: { scale: 1.15, y: -10 },
                 armL: { x: -130, y: 20, hand: 'open', z: 'front' }, armR: { x: 130, y: 20, hand: 'open', z: 'front' },
                 legL: { x: -90 }, legR: { x: 90 }, face: Object.assign({}, E.kaget || {}) },
  angry_stance: { legL: { x: -80 }, legR: { x: 80 }, torso: { lean: -6 },
                  armL: { x: -70, y: 50, bend: 1.2, hand: 'fist', z: 'front' },
                  armR: { x: 70, y: 50, bend: 1.2, hand: 'fist', z: 'front' },
                  face: Object.assign({}, E.marah || {}) },
  blush_shy: { armL: { x: 40, y: 80, z: 'front', hand: 'fist' }, armR: { x: -30, y: 90, z: 'front' },
               head: { rot: -12, tilt: .15 }, face: Object.assign({}, E.malu || {}) },
  laugh_hold: { armL: { x: 50, y: 40, z: 'front', hand: 'open' }, armR: { x: -20, y: -10, z: 'top', hand: 'open' },
                torso: { lean: 8 }, face: Object.assign({}, E.tertawa || {}) },

  /* ——— Action / combat-lite ——— */
  punch_R: { view: 'q', torso: { lean: -12 }, armR: { x: 180, y: -10, hand: 'fist', z: 'front', bend: .25, stretch: 1.15 },
             armL: { x: -40, y: 90, bend: 1.2, hand: 'fist' }, legR: { x: 70 }, legL: { x: -60 }, face: { browAng: 14, smile: -.4 } },
  punch_L: { view: 'q', torso: { lean: 10 }, armL: { x: -180, y: -10, hand: 'fist', z: 'front', bend: .25, stretch: 1.15 },
             armR: { x: 40, y: 90, bend: 1.2, hand: 'fist' }, legL: { x: -70 }, legR: { x: 55 } },
  kick_R: { legR: { x: 160, lift: 40, bend: .4, dir: 1 }, legL: { x: -40 }, torso: { lean: -18 },
            armL: { x: -80, y: 40, z: 'front' }, armR: { x: 30, y: 100 }, face: { browAng: 10 } },
  block: { armL: { x: 60, y: -40, z: 'front', hand: 'open', bend: .6 }, armR: { x: -50, y: -30, z: 'front', hand: 'open', bend: .5 },
           torso: { lean: -8 }, head: { rot: -6 }, face: { lidL: .25, lidR: .25, browAng: 8 } },
  dodge_L: { pelvis: { x: -50 }, torso: { lean: 20 }, head: { rot: 15 },
             legL: { x: -30, lift: 25 }, legR: { x: 40 }, armL: { x: -90, y: 30 }, armR: { x: 60, y: 80 } },
  jump_apex: { pelvis: { h: 1.15 }, legL: { x: -30, lift: 80 }, legR: { x: 35, lift: 70 },
               armL: { x: -100, y: -60, hand: 'open' }, armR: { x: 100, y: -60, hand: 'open' },
               stretch: .1, face: { mouthOpen: .6, eye: 'wide' } },
  jump_land: { squash: .22, pelvis: { h: .78 }, legL: { x: -55, bend: 1.3 }, legR: { x: 55, bend: 1.3 },
               armL: { x: -40, y: 100 }, armR: { x: 40, y: 100 }, head: { y: 12 }, face: { lidL: .5, lidR: .5 } },
  crouch: { pelvis: { h: .55 }, legL: { x: -45, bend: 1.4 }, legR: { x: 45, bend: 1.4 },
            armL: { x: 20, y: 80, z: 'front' }, armR: { x: -20, y: 80, z: 'front' }, torso: { lean: 8 } },

  /* ——— Sit / rest / floor ——— */
  sit_chair: { pelvis: { h: .42 }, legL: { x: -35, bend: 1.35 }, legR: { x: 40, bend: 1.35 },
               armL: { x: 25, y: 70, z: 'front' }, armR: { x: -20, y: 75, z: 'front' }, torso: { lean: 4 } },
  sit_floor: { pelvis: { h: .18 }, legL: { x: 60, lift: 10, ex: -80, ey: 40, ew: 1, bend: .95, z: 'front' },
               legR: { x: -55, lift: 8, ex: 85, ey: 35, ew: 1, bend: .95, z: 'front' },
               armL: { x: 30, y: 110 }, armR: { x: -25, y: 105 } },
  lie_back: { view: 'q', torso: { lean: -70 }, pelvis: { h: .12, x: -20 }, head: { rot: -15 },
              armL: { x: -90, y: -40, hand: 'open' }, armR: { x: 100, y: -30, hand: 'open' },
              legL: { x: 40, lift: 20 }, legR: { x: 90, lift: 10 } },
  sleep_sit: { pelvis: { h: .4 }, head: { rot: 28, y: 25 }, armR: { x: 10, y: -30, z: 'top', hand: 'open' },
               armL: { x: 40, y: 90 }, face: { lidL: .95, lidR: .95, mouthOpen: .15 } },

  /* ——— Interaction / prop ——— */
  hold_phone: { view: 'q', armR: { x: 55, y: -55, ex: 70, ey: 10, ew: .8, z: 'front', hand: 'fist' },
                head: { rot: -8, tilt: .1 }, face: { lookY: -.4, smile: .2 } },
  drink: { armR: { x: 40, y: -95, z: 'top', hand: 'fist', bend: 1.1 }, head: { rot: -12, tilt: .15 },
           face: { mouthOpen: .5, smile: 0 } },
  carry_box: { armL: { x: 50, y: 40, bend: 1.1, hand: 'fist', z: 'front' }, armR: { x: -50, y: 40, bend: 1.1, hand: 'fist', z: 'front' },
               torso: { lean: 6 }, legL: { x: -50 }, legR: { x: 55 } },
  push: { torso: { lean: -22 }, armL: { x: 100, y: 20, hand: 'open', z: 'front', bend: .4 },
          armR: { x: 90, y: 30, hand: 'open', z: 'front', bend: .5 }, legL: { x: -70 }, legR: { x: 80, lift: 5 } },
  pull: { torso: { lean: 15 }, armL: { x: -110, y: 10, hand: 'fist', z: 'front' }, armR: { x: -100, y: 20, hand: 'fist', z: 'front' },
          legL: { x: -40, lift: 8 }, legR: { x: 60 } },
  present: { view: 'q', armR: { x: 140, y: 30, hand: 'open', z: 'front', bend: .35 },
             armL: { x: -20, y: 100 }, head: { rot: 4 }, face: { smile: .6, eye: 'happy' } },

  /* ——— Special / exaggerated ——— */
  power_up: { stretch: .15, head: { scale: 1.2, y: -18 }, armL: { x: -160, y: -80, hand: 'open', stretch: 1.3 },
              armR: { x: 160, y: -80, hand: 'open', stretch: 1.3 }, legL: { x: -70 }, legR: { x: 70 },
              face: { eye: 'wide', mouthOpen: .8, browY: -.1 } },
  dizzy: { head: { rot: 8, tilt: .4 }, armL: { x: -60, y: 60 }, armR: { x: 70, y: 50 },
           face: Object.assign({}, E.pusing || {}) },
  freeze: { armL: { x: -90, y: -20, hand: 'open' }, armR: { x: 95, y: -15, hand: 'open' },
            legL: { x: -60 }, legR: { x: 65 }, face: { eye: 'wide', mouthOpen: .4, lidL: .15, lidR: .15 } },
  dance_hip: { pelvis: { x: 25 }, torso: { lean: -8 }, armL: { x: -80, y: 20, z: 'front' }, armR: { x: 90, y: -30, z: 'front' },
               legL: { x: -40 }, legR: { x: 50, lift: 15 }, face: { smile: .8, skew: .3 } },
  stretch_arms_up: { armL: { x: -40, y: -170, hand: 'open', z: 'front', stretch: 1.25 },
                     armR: { x: 40, y: -170, hand: 'open', z: 'front', stretch: 1.25 },
                     head: { rot: -20 }, torso: { lean: -8 }, stretch: .08, face: { mouthOpen: .7 } }
};

/* Merge into UG.POSES (do not overwrite existing keys) */
Object.keys(EXTRA_POSES).forEach(k => {
  if (!UG.POSES[k]) UG.POSES[k] = EXTRA_POSES[k];
});

/* ═══════════════════════════════════════════════════════════
   ADDITIONAL CLIPS (timed animation sequences)
   ═══════════════════════════════════════════════════════════ */
const EXTRA_CLIPS = {
  /* Locomotion helpers (single-cycle friendly) */
  idle_breathe: {
    dur: 3.0, loop: true,
    keys: [
      [0, 'idle'],
      [.8, 'idle_breath', 'inOut'],
      [1.6, { torso: { lean: -1 }, head: { rot: 2 }, armL: { x: -4, y: 155 }, armR: { x: 6, y: 152 } }, 'inOut'],
      [2.4, 'idle_breath', 'inOut'],
      [3.0, 'idle']
    ]
  },
  look_around: {
    dur: 2.8, loop: false,
    keys: [
      [0, {}],
      [.4, { head: { rot: 16 }, face: { lookX: .6 } }, 'out'],
      [1.1, { head: { rot: -18 }, face: { lookX: -.7 } }, 'inOut'],
      [1.9, { head: { rot: 8 }, face: { lookX: .3 } }],
      [2.8, {}]
    ]
  },
  sneak_cycle: {
    dur: 1.4, loop: true,
    keys: [
      [0, 'sneak'],
      [.35, { legL: { x: 40, lift: 18 }, legR: { x: -35, lift: 4 }, pelvis: { x: -8 }, armR: { x: 25, y: 55 } }],
      [.7, { legL: { x: -45, lift: 6 }, legR: { x: 50, lift: 16 }, pelvis: { x: 10 }, armL: { x: -30, y: 50 } }],
      [1.05, { legL: { x: 30, lift: 14 }, legR: { x: -40 }, pelvis: { x: -6 } }],
      [1.4, 'sneak']
    ]
  },

  /* Gestures */
  wave_friendly: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.2, { armR: { x: 90, y: -40, hand: 'open', z: 'front' }, face: { smile: .6 } }],
      [.45, { armR: { x: 140, y: -70, elbow: 1, hand: 'open', z: 'front', wrist: 20 }, face: { smile: .85 } }, 'overshoot'],
      [.7, { armR: { x: 100, y: -50, hand: 'open', z: 'front' } }],
      [.95, { armR: { x: 145, y: -75, elbow: 1, hand: 'open', z: 'front', wrist: 25 } }],
      [1.3, { armR: { x: 80, y: -30, hand: 'open' } }],
      [1.6, {}]
    ]
  },
  thumbs_up_show: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.25, { armR: { x: 50, y: 40, hand: 'fist', z: 'front' } }],
      [.5, 'thumbs_up', 'overshoot'],
      [1.1, 'thumbs_up'],
      [1.4, {}]
    ]
  },
  facepalm_react: {
    dur: 1.8, loop: false,
    keys: [
      [0, {}],
      [.3, { armR: { x: 40, y: -40, z: 'front' }, head: { rot: -6 } }],
      [.55, 'facepalm', 'out'],
      [1.3, 'facepalm'],
      [1.8, {}]
    ]
  },
  bow_polite: {
    dur: 2.0, loop: false,
    keys: [
      [0, {}],
      [.4, { torso: { lean: 20 }, head: { rot: 12 } }, 'out'],
      [.8, 'bow', 'inOut'],
      [1.4, 'bow'],
      [2.0, {}, 'elastic']
    ]
  },
  salute_formal: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.25, { armR: { x: 40, y: -60, z: 'front' } }],
      [.5, 'salute', 'overshoot'],
      [1.2, 'salute'],
      [1.6, {}]
    ]
  },
  clap_once: {
    dur: 1.0, loop: false,
    keys: [
      [0, 'clap_ready'],
      [.25, { armL: { x: 15, y: 20, z: 'front' }, armR: { x: -15, y: 20, z: 'front' } }, 'out'],
      [.4, { armL: { x: 5, y: 25 }, armR: { x: -5, y: 25 }, face: { smile: .5 } }],
      [.7, 'clap_ready'],
      [1.0, {}]
    ]
  },

  /* Emotion sequences */
  celebrate_jump: {
    dur: 1.8, loop: false,
    keys: [
      [0, {}],
      [.2, { squash: .15, pelvis: { h: .85 } }, 'out'],
      [.45, 'jump_apex', 'overshoot'],
      [.7, 'celebrate'],
      [1.1, 'celebrate'],
      [1.4, { armL: { x: -80, y: -40 }, armR: { x: 80, y: -40 }, pelvis: { h: 1.0 } }],
      [1.8, {}]
    ]
  },
  scare_react: {
    dur: 1.5, loop: false,
    keys: [
      [0, {}],
      [.12, { squash: .12, face: 'kaget' }, 'out'],
      [.35, 'scared_back', 'overshoot'],
      [1.0, 'scared_back'],
      [1.5, { face: 'kaget' }]
    ]
  },
  angry_burst: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.2, { squash: .1 }],
      [.45, 'angry_stance', 'overshoot'],
      [1.0, 'angry_stance'],
      [1.4, {}]
    ]
  },
  shy_turn: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.4, 'blush_shy', 'out'],
      [1.1, 'blush_shy'],
      [1.6, {}]
    ]
  },

  /* Action */
  punch_combo: {
    dur: 1.5, loop: false,
    keys: [
      [0, {}],
      [.2, { armR: { x: -30, y: 60, hand: 'fist' }, torso: { lean: 6 } }],
      [.4, 'punch_R', 'out'],
      [.7, { armR: { x: 40, y: 80 }, armL: { x: -30, y: 50, hand: 'fist' } }],
      [.95, 'punch_L', 'out'],
      [1.3, { armL: { x: 20, y: 90 }, armR: { x: -10, y: 90 } }],
      [1.5, {}]
    ]
  },
  kick_front: {
    dur: 1.2, loop: false,
    keys: [
      [0, {}],
      [.2, { legR: { x: 20, lift: 30 }, torso: { lean: -8 } }],
      [.45, 'kick_R', 'overshoot'],
      [.85, { legR: { x: 40, lift: 10 } }],
      [1.2, {}]
    ]
  },
  jump_full: {
    dur: 1.6, loop: false,
    keys: [
      [0, {}],
      [.25, 'crouch', 'out'],
      [.4, { stretch: .12, pelvis: { h: 1.2 }, legL: { x: -20, lift: 40 }, legR: { x: 25, lift: 35 } }, 'out'],
      [.7, 'jump_apex'],
      [1.05, { pelvis: { h: .95 }, legL: { x: -40, lift: 20 }, legR: { x: 40, lift: 15 } }],
      [1.25, 'jump_land', 'out'],
      [1.6, {}, 'elastic']
    ]
  },
  block_hold: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.25, 'block', 'out'],
      [1.0, 'block'],
      [1.4, {}]
    ]
  },

  /* Rest / transition */
  sit_down: {
    dur: 1.4, loop: false,
    keys: [
      [0, {}],
      [.35, { pelvis: { h: .7 }, legL: { x: -40, bend: 1.1 }, legR: { x: 40, bend: 1.1 } }, 'out'],
      [.7, 'sit_chair', 'inOut'],
      [1.4, 'sit_chair']
    ]
  },
  stand_up: {
    dur: 1.3, loop: false,
    keys: [
      [0, 'sit_chair'],
      [.4, { pelvis: { h: .65 }, armL: { x: 30, y: 60 }, armR: { x: -25, y: 60 } }, 'out'],
      [.8, { pelvis: { h: .9 } }],
      [1.3, {}]
    ]
  },
  lie_down: {
    dur: 1.8, loop: false,
    keys: [
      [0, {}],
      [.4, { torso: { lean: -25 }, pelvis: { h: .5 } }, 'out'],
      [.9, 'lie_back', 'inOut'],
      [1.8, 'lie_back']
    ]
  },

  /* Interaction */
  phone_check: {
    dur: 2.2, loop: false,
    keys: [
      [0, {}],
      [.35, { armR: { x: 40, y: 20, hand: 'fist', z: 'front' } }],
      [.6, 'hold_phone', 'out'],
      [1.6, 'hold_phone'],
      [2.2, {}]
    ]
  },
  present_item: {
    dur: 1.5, loop: false,
    keys: [
      [0, {}],
      [.3, { armR: { x: 60, y: 40, hand: 'open', z: 'front' } }],
      [.55, 'present', 'overshoot'],
      [1.1, 'present'],
      [1.5, {}]
    ]
  },
  stretch_wake: {
    dur: 2.4, loop: false,
    keys: [
      [0, {}],
      [.4, { squash: .1 }],
      [.9, 'stretch_arms_up', 'overshoot'],
      [1.6, 'stretch_arms_up'],
      [2.0, { armL: { x: -60, y: -40 }, armR: { x: 60, y: -40 } }],
      [2.4, {}, 'elastic']
    ]
  },
  dance_step: {
    dur: 1.6, loop: true,
    keys: [
      [0, 'dance_hip'],
      [.4, { pelvis: { x: -22 }, armL: { x: 70, y: -20 }, armR: { x: -80, y: 30 }, legL: { x: 30, lift: 12 }, legR: { x: -35 } }],
      [.8, 'dance_hip'],
      [1.2, { pelvis: { x: -18 }, armR: { x: 60, y: 10 }, legR: { x: 40, lift: 18 } }],
      [1.6, 'dance_hip']
    ]
  }
};

/* Merge clips */
Object.keys(EXTRA_CLIPS).forEach(k => {
  if (!UG.CLIPS[k]) UG.CLIPS[k] = EXTRA_CLIPS[k];
});

/* ═══════════════════════════════════════════════════════════
   Pose catalog metadata (for studio UI & pack export)
   ═══════════════════════════════════════════════════════════ */
UG.POSE_CATALOG = {
  idle:          ['idle', 'santai', 'idle_breath', 'idle_shift_weight', 'idle_arms_cross', 'idle_hands_behind', 'idle_look_around'],
  locomotion:    ['walk_contact_L', 'walk_pass', 'run_flight', 'sneak', 'limp_R'],
  gesture:       ['wave', 'wave_both', 'point', 'thumbs_up', 'facepalm', 'clap_ready', 'beckon', 'stop_hand', 'peace', 'salute', 'bow', 'shrug', 'scratch_head', 'think'],
  emotion:       ['shock', 'celebrate', 'defeat', 'scared_back', 'angry_stance', 'blush_shy', 'laugh_hold'],
  action:        ['punch_R', 'punch_L', 'kick_R', 'block', 'dodge_L', 'jump_apex', 'jump_land', 'crouch'],
  rest:          ['sit_cross_legged', 'sit_chair', 'sit_floor', 'lie_back', 'sleep_sit'],
  interact:      ['hold', 'hold_phone', 'drink', 'carry_box', 'push', 'pull', 'present'],
  special:       ['fall_exaggerated', 'power_up', 'dizzy', 'freeze', 'dance_hip', 'stretch_arms_up', 'stretch_body']
};

UG.CLIP_CATALOG = {
  idle:       ['idle_breathe', 'look_around'],
  locomotion: ['sneak_cycle'],
  gesture:    ['wave_friendly', 'thumbs_up_show', 'facepalm_react', 'bow_polite', 'salute_formal', 'clap_once', 'talk', 'wave', 'scratch_head', 'point', 'shrug'],
  emotion:    ['celebrate_jump', 'scare_react', 'angry_burst', 'shy_turn', 'shock'],
  action:     ['punch_combo', 'kick_front', 'jump_full', 'block_hold', 'fall_exaggerated'],
  rest:       ['sit_down', 'stand_up', 'lie_down'],
  interact:   ['phone_check', 'present_item', 'stretch_wake'],
  special:    ['dance_step', 'stretch_body']
};

/** Helper: list all available pose / clip names */
UG.listPoses = () => Object.keys(UG.POSES);
UG.listClips = () => Object.keys(UG.CLIPS);
UG.listCatalog = () => ({ poses: UG.POSE_CATALOG, clips: UG.CLIP_CATALOG });

console.info('[UCS] Expanded poses & clips loaded. Total poses:', Object.keys(UG.POSES).length, '| clips:', Object.keys(UG.CLIPS).length);
})(typeof window !== 'undefined' ? window.UG : globalThis.UG);
