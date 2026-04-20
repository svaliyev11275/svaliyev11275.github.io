/* flow-field/config.js — tunables for interactive Flow Field sandbox. */

export const CONFIG = {
  // ---------- Particle pool sizes ----------
  particleCountDesktop:       6000,
  particleCountMobile:        2000,
  particleCountReducedMotion: 800,

  // ---------- Base flow field ----------
  flowScale:      0.008,
  timeScale:      0.3,
  FIELD_STRENGTH: 0.8,

  // ---------- Cursor magnet ----------
  MAGNET_STRENGTH: 1800,
  MIN_DIST_SQ:     64,    // 8 px clamp on 1/r^2

  // ---------- Click/tap bursts ----------
  BURST_STRENGTH_INIT: 3000,
  BURST_DECAY:         0.94,
  MIN_BURST_STRENGTH:  0.5,

  // ---------- Velocity integration ----------
  DAMPING:  0.90,
  V_MAX:    3.0,
  V_MAX_SQ: 9.0,
  V_NORM:   2.2,          // velocity mapped to full hue sweep

  // ---------- Palette ----------
  BASE_HUE:       280,
  HUE_RANGE:      80,
  HUE_TIME_SCALE: 8,
  PALETTE_STEPS:  16,

  // ---------- Rendering ----------
  fadeAlpha:       0.06,
  bgColor:         "#0B0C14",
  bgColorRGB:      "11,12,20",
  cursorRingRadius: 24,
  cursorRingAlpha:  0.25,
  burstRingSpeed:   120,    // px per second expansion
  burstRingAlpha:   0.4,
};
