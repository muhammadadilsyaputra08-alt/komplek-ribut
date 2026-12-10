/**
 * UCS — Universal Character Registration
 * Load after ucs_engine.js (+ optional ucs_poses_expanded.js)
 *
 * Provides a clean data-driven way to register any character
 * from a JSON-compatible config without touching the engine core.
 *
 * Usage:
 *   UG.registerCharacter(configObject);
 *   const hero = UG.create('hero_id', { x: 600, groundY: 900, scale: 0.9 });
 */
(function (UG) {
'use strict';

if (!UG) { console.error('[UCS] engine missing'); return; }

UG.CAST = UG.CAST || {};

/**
 * Validate minimal character config shape.
 * Returns { ok: true } or { ok: false, errors: [...] }
 */
UG.validateConfig = function (cfg) {
  const errors = [];
  if (!cfg || typeof cfg !== 'object') return { ok: false, errors: ['config must be object'] };
  if (!cfg.id || typeof cfg.id !== 'string') errors.push('id (string) required');
  if (!cfg.palette || typeof cfg.palette !== 'object') errors.push('palette object required');
  if (!cfg.proportions || typeof cfg.proportions !== 'object') errors.push('proportions object required');
  if (!cfg.bones || typeof cfg.bones !== 'object') errors.push('bones object required');
  const reqPal = ['outline', 'skin', 'hair', 'shirt', 'pants'];
  reqPal.forEach(k => { if (!cfg.palette[k]) errors.push('palette.' + k + ' missing'); });
  return { ok: errors.length === 0, errors };
};

/**
 * Register a character config into UG.CAST.
 * Overwrites existing id of the same name.
 * Returns the registered config (or null on failure).
 */
UG.registerCharacter = function (cfg) {
  const v = UG.validateConfig(cfg);
  if (!v.ok) {
    console.warn('[UCS] registerCharacter failed:', v.errors);
    return null;
  }
  // Deep-ish clone so later mutation of source does not poison CAST
  const copy = JSON.parse(JSON.stringify(cfg));
  // Ensure sensible defaults
  copy.limits = copy.limits || (UG.RAKA_CONFIG && UG.RAKA_CONFIG.limits) || {};
  copy.pivots = copy.pivots || (UG.RAKA_CONFIG && UG.RAKA_CONFIG.pivots) || {};
  copy.style  = copy.style  || { hair: 'default', top: 'tee', bottom: 'shorts', shoes: 'default', accessories: [] };
  copy.status = copy.status || 'custom';
  copy.name   = copy.name   || copy.id;
  UG.CAST[copy.id] = copy;
  return copy;
};

/**
 * Register many characters from an array or map.
 */
UG.registerCast = function (listOrMap) {
  const out = [];
  if (Array.isArray(listOrMap)) {
    listOrMap.forEach(c => { const r = UG.registerCharacter(c); if (r) out.push(r.id); });
  } else if (listOrMap && typeof listOrMap === 'object') {
    Object.keys(listOrMap).forEach(k => {
      const c = Object.assign({ id: k }, listOrMap[k]);
      const r = UG.registerCharacter(c);
      if (r) out.push(r.id);
    });
  }
  return out;
};

/**
 * Ensure UG.create exists and is data-driven.
 * Prefer CAST lookup; fall back to RAKA_CONFIG for 'raka' or unknown.
 */
if (!UG.create) {
  UG.create = function (id, opt) {
    const cfg = (UG.CAST && UG.CAST[id]) || (id === 'raka' ? UG.RAKA_CONFIG : UG.RAKA_CONFIG);
    return new UG.Character(cfg, opt);
  };
} else {
  // Wrap existing create so CAST is always preferred when present
  const _orig = UG.create;
  UG.create = function (id, opt) {
    if (UG.CAST && UG.CAST[id]) return new UG.Character(UG.CAST[id], opt);
    return _orig(id, opt);
  };
}

/**
 * Build a minimal starter config from a few high-level choices.
 * Useful when the agent only has a brief description.
 */
UG.makeStarterConfig = function (opts) {
  opts = opts || {};
  const base = JSON.parse(JSON.stringify(UG.RAKA_CONFIG || {}));
  base.id = opts.id || 'char_' + Math.random().toString(36).slice(2, 8);
  base.name = opts.name || base.id;
  base.status = 'generated';
  if (opts.palette) Object.assign(base.palette, opts.palette);
  if (opts.proportions) Object.assign(base.proportions, opts.proportions);
  if (opts.bones) Object.assign(base.bones, opts.bones);
  if (opts.style) Object.assign(base.style, opts.style);
  if (opts.hair) base.style.hair = opts.hair;
  if (opts.top) base.style.top = opts.top;
  if (opts.bottom) base.style.bottom = opts.bottom;
  return base;
};

/**
 * Proportion presets (quick body types).
 */
UG.PROPORTION_PRESETS = {
  teen_slim:   { headRx: 110, headRy: 106, neck: 118, torso: 170, shoulderW: 46, hipW: 28, waistW: 54, hemW: 58, limbW: 15, hipHeight: 280, stanceW: 62 },
  adult_avg:   { headRx: 116, headRy: 112, neck: 125, torso: 185, shoulderW: 52, hipW: 33, waistW: 62, hemW: 66, limbW: 17, hipHeight: 298, stanceW: 70 },
  adult_tall:  { headRx: 112, headRy: 108, neck: 135, torso: 210, shoulderW: 54, hipW: 32, waistW: 60, hemW: 64, limbW: 16, hipHeight: 340, stanceW: 72 },
  adult_stocky:{ headRx: 120, headRy: 116, neck: 118, torso: 175, shoulderW: 62, hipW: 42, waistW: 78, hemW: 80, limbW: 20, hipHeight: 275, stanceW: 78 },
  child:       { headRx: 130, headRy: 126, neck: 90,  torso: 130, shoulderW: 42, hipW: 30, waistW: 55, hemW: 58, limbW: 16, hipHeight: 210, stanceW: 55 },
  elder:       { headRx: 114, headRy: 110, neck: 115, torso: 175, shoulderW: 50, hipW: 36, waistW: 70, hemW: 72, limbW: 16, hipHeight: 285, stanceW: 68 }
};

UG.applyProportionPreset = function (cfg, presetName) {
  const p = UG.PROPORTION_PRESETS[presetName];
  if (!p) return cfg;
  Object.assign(cfg.proportions, p);
  return cfg;
};

console.info('[UCS] Registration helpers ready. CAST size:', Object.keys(UG.CAST).length);
})(typeof window !== 'undefined' ? window.UG : globalThis.UG);
