/* flow-field/index.js — wire rAF loop, particle pool, renderer, UI buttons. */

import { CONFIG }         from "./config.js";
import { seed, advect }   from "./particles.js";
import { createRenderer } from "./render.js";

const canvas   = document.getElementById("flow");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

// Fail loud at entry if required UI elements are missing.
const REQUIRED = { canvas, pauseBtn, resetBtn };
for (const [name, el] of Object.entries(REQUIRED)) {
  if (!el) throw new Error(`flow: required element missing: ${name}`);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cores = navigator.hardwareConcurrency || 4;

const particleCount = reduceMotion
  ? CONFIG.particleCountReducedMotion
  : (cores < 8 ? CONFIG.particleCountMobile : CONFIG.particleCountDesktop);

const renderer = createRenderer(canvas, CONFIG);
let particles = seed(renderer.width, renderer.height, particleCount);

let t = 0;
let running = true;
let rafId = 0;

function frame(now) {
  if (!running) return;
  // Schedule next frame FIRST so one bad frame doesn't kill the animation.
  rafId = requestAnimationFrame(frame);
  t = now * 0.001;
  advect(particles, renderer.width, renderer.height, t, CONFIG);
  renderer.drawFrame(particles, t);
}

function start() {
  if (running) return;
  running = true;
  rafId = requestAnimationFrame(frame);
}

function stop() {
  running = false;
  cancelAnimationFrame(rafId);
}

rafId = requestAnimationFrame(frame);

pauseBtn.addEventListener("click", () => {
  if (running) { stop(); pauseBtn.textContent = "Resume"; }
  else         { start(); pauseBtn.textContent = "Pause"; }
});

resetBtn.addEventListener("click", () => {
  particles = seed(renderer.width, renderer.height, particleCount);
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stop();
  else if (pauseBtn.textContent !== "Resume") start();
});

let prevW = renderer.width;
let prevH = renderer.height;
setInterval(() => {
  if (renderer.width !== prevW || renderer.height !== prevH) {
    particles = seed(renderer.width, renderer.height, particleCount);
    prevW = renderer.width;
    prevH = renderer.height;
  }
}, 500);
