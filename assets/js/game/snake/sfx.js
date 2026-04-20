/* snake/sfx.js — WebAudio oscillator one-shots. No asset files.
   AudioContext lazily created on first .play() (browser autoplay policy). */

let ctx = null;

function ensureCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone({ freq, duration = 0.08, type = "sine", endFreq = null, gain = 0.08 }) {
  const c = ensureCtx();
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime);
  if (endFreq != null) osc.frequency.exponentialRampToValueAtTime(endFreq, c.currentTime + duration);
  g.gain.setValueAtTime(gain, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
  osc.connect(g).connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + duration);
}

export const SFX = {
  pellet() { tone({ freq: 660, duration: 0.06 }); },
  over()   { tone({ freq: 220, endFreq: 90, duration: 0.45, type: "sawtooth" }); },
};
