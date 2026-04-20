/* flow-field/index.js — wire rAF loop, pointer events, burst queue, keyboard.
   No setInterval — resizes trigger re-seed via renderer's onResize callback. */

import { CONFIG }                      from "./config.js";
import { seed, advect }                from "./particles.js";
import { createRenderer }              from "./render.js";

const canvas   = document.getElementById("flow");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

const REQUIRED = { canvas, pauseBtn, resetBtn };
for (const [name, el] of Object.entries(REQUIRED)) {
  if (!el) throw new Error(`flow: required element missing: ${name}`);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cores = navigator.hardwareConcurrency || 4;
const particleCount = reduceMotion
  ? CONFIG.particleCountReducedMotion
  : (cores < 8 ? CONFIG.particleCountMobile : CONFIG.particleCountDesktop);

// ---------- Input state ----------
const pointer = { x: 0, y: 0, active: false };
const bursts  = [];
let running   = true;
let t_seconds = 0;
let rafId     = 0;

// ---------- Renderer — re-seed particles on canvas resize ----------
const renderer = createRenderer(canvas, CONFIG, (w, h) => {
  particles = seed(w, h, particleCount);
});
let particles = seed(renderer.width, renderer.height, particleCount);

// ---------- Coord conversion: client → logical canvas space ----------
function toLogicalCoord(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (renderer.width  / rect.width),
    y: (e.clientY - rect.top)  * (renderer.height / rect.height),
  };
}

// ---------- Pointer event wiring ----------
canvas.addEventListener("pointerenter", (e) => {
  if (e.pointerType === "mouse" || e.pointerType === "pen") pointer.active = true;
});

canvas.addEventListener("pointermove", (e) => {
  const p = toLogicalCoord(e);
  pointer.x = p.x;
  pointer.y = p.y;
});

canvas.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "mouse" || e.pointerType === "pen") pointer.active = false;
});

canvas.addEventListener("pointerdown", (e) => {
  const p = toLogicalCoord(e);
  pointer.x = p.x;
  pointer.y = p.y;
  pointer.active = true;
  bursts.push({ x: p.x, y: p.y, strength: CONFIG.BURST_STRENGTH_INIT, born: t_seconds });
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
  e.preventDefault();
});

canvas.addEventListener("pointerup", (e) => {
  if (e.pointerType === "touch") pointer.active = false;
});

canvas.addEventListener("pointercancel", () => { pointer.active = false; });

// ---------- Keyboard ----------
window.addEventListener("keydown", (e) => {
  if (e.target && e.target.closest && e.target.closest("input, textarea")) return;
  if (e.code === "Space") { togglePause(); e.preventDefault(); }
  if (e.code === "KeyR")  { reset(); }
});

// ---------- Pause + Reset ----------
function togglePause() {
  if (running) {
    running = false;
    cancelAnimationFrame(rafId);
    pauseBtn.textContent = "Resume";
  } else {
    running = true;
    rafId = requestAnimationFrame(frame);
    pauseBtn.textContent = "Pause";
  }
}

function reset() {
  particles = seed(renderer.width, renderer.height, particleCount);
  bursts.length = 0;
}

pauseBtn.addEventListener("click", togglePause);
resetBtn.addEventListener("click", reset);

document.addEventListener("visibilitychange", () => {
  if (document.hidden && running) {
    cancelAnimationFrame(rafId);
  } else if (!document.hidden && running) {
    rafId = requestAnimationFrame(frame);
  }
});

// ---------- Frame loop ----------
function frame(now) {
  if (!running) return;
  rafId = requestAnimationFrame(frame);   // schedule first

  t_seconds = now * 0.001;

  advect(particles, renderer.width, renderer.height, t_seconds, CONFIG, pointer, bursts);

  // Decay + prune bursts.
  for (let i = 0; i < bursts.length; i++) bursts[i].strength *= CONFIG.BURST_DECAY;
  for (let i = bursts.length - 1; i >= 0; i--) {
    if (bursts[i].strength < CONFIG.MIN_BURST_STRENGTH) bursts.splice(i, 1);
  }

  renderer.drawFrame(particles, t_seconds, pointer, bursts);
}

rafId = requestAnimationFrame(frame);
