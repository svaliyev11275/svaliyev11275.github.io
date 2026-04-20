/* 2048/index.js — wire state + render + input.
   Event-driven, no game loop (2048 is per-move not per-tick). */

import { initial, update } from "./state.js";
import { createRenderer } from "./render.js";
import { CONFIG }         from "./config.js";

const board         = document.getElementById("board");
const tilesEl       = document.getElementById("tiles");
const scoreEl       = document.getElementById("score");
const hiEl          = document.getElementById("hiscore");
const announcer     = document.getElementById("announcer");
const resetBtn      = document.getElementById("reset-btn");
const overlayEl     = document.getElementById("overlay");
const overlayTitle  = document.getElementById("overlay-title");
const overlaySub    = document.getElementById("overlay-sub");
const overlayBtn    = document.getElementById("overlay-btn");

// Fail loud at entry if required UI elements are missing — better than silent no-ops deep in handlers.
const REQUIRED = { board, tilesEl, scoreEl, hiEl, announcer, resetBtn, overlayEl, overlayTitle, overlaySub, overlayBtn };
for (const [name, el] of Object.entries(REQUIRED)) {
  if (!el) throw new Error(`2048: required element missing: ${name}`);
}

let state = initial(CONFIG);
const stored = Number(localStorage.getItem(CONFIG.storageKey));
if (Number.isFinite(stored) && stored > 0) state = { ...state, hiscore: stored };

const renderer = createRenderer(tilesEl, overlayEl, overlayTitle, overlayBtn, overlaySub, CONFIG);

function announce(msg) { if (announcer) announcer.textContent = msg; }

function persistHiscore(value) {
  try {
    localStorage.setItem(CONFIG.storageKey, String(value));
  } catch (err) {
    // Safari private mode, disabled storage, quota exceeded — log and carry on.
    console.warn("2048: hiscore persist failed", err);
  }
}

function syncHUD() {
  scoreEl.textContent = String(state.score);
  hiEl.textContent    = String(state.hiscore);
  const onDisk = Number(localStorage.getItem(CONFIG.storageKey)) || 0;
  if (state.hiscore > onDisk) persistHiscore(state.hiscore);
}

function applyMove(dir) {
  // Block input while overlay is visible ("won" until user hits Continue, "over" terminal).
  if (state.status === "over" || state.status === "won") return;
  const before = state.board.slice();
  state = update(state, { type: "move", dir });
  const boardChanged = before.some((v, i) => v !== state.board[i]);
  if (!boardChanged) return;

  let newTileIndex = -1;
  for (let i = 0; i < state.board.length; i++) {
    if (before[i] === 0 && state.board[i] !== 0) { newTileIndex = i; break; }
  }
  state = update(state, { type: "checkGameOver" });
  renderer.render(state, { newTileIndex });
  syncHUD();

  if (state.status === "won")  announce(`You reached 2048. Score ${state.score}.`);
  if (state.status === "over") announce(`Game over. Score ${state.score}. Best ${state.hiscore}.`);
}

const KEYMAP = {
  ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
  KeyA: "left",      KeyD: "right",       KeyW: "up",    KeyS: "down",
};

window.addEventListener("keydown", (e) => {
  const dir = KEYMAP[e.code];
  if (!dir) return;
  applyMove(dir);
  e.preventDefault();
});

document.querySelectorAll(".pd__dpad-btn[data-action]").forEach((btn) => {
  const dir = btn.dataset.action;
  if (!["up", "down", "left", "right"].includes(dir)) return;
  btn.addEventListener("pointerdown", (e) => {
    applyMove(dir);
    e.preventDefault();
  });
});

let pointerStart = null;
board.addEventListener("pointerdown", (e) => {
  pointerStart = { x: e.clientX, y: e.clientY };
  board.setPointerCapture?.(e.pointerId);
});
board.addEventListener("pointerup", (e) => {
  if (!pointerStart) return;
  const dx = e.clientX - pointerStart.x;
  const dy = e.clientY - pointerStart.y;
  pointerStart = null;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (Math.max(absX, absY) < CONFIG.swipeThresholdPx) return;
  const dir = absX > absY ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
  applyMove(dir);
});
board.addEventListener("pointercancel", () => { pointerStart = null; });

resetBtn.addEventListener("click", () => {
  state = update(state, { type: "reset" });
  renderer.render(state);
  syncHUD();
  announce("Game reset");
  board.focus();
});

overlayBtn.addEventListener("click", () => {
  const action = overlayBtn.dataset.action;
  if (action === "continue") state = update(state, { type: "continue" });
  else if (action === "reset") state = update(state, { type: "reset" });
  renderer.render(state);
  syncHUD();
  board.focus();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) pointerStart = null;
});

board.tabIndex = 0;
board.focus();

renderer.render(state);
syncHUD();
