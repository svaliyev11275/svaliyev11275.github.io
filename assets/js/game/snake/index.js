/* snake/index.js — wire shared/loop + shared/input + state + render + UI.
   No game logic in here — pure orchestration. */

import { createLoop }     from "../shared/loop.js";
import { createInput }    from "../shared/input.js";
import { initial, update } from "./state.js";
import { createRenderer } from "./render.js";
import { CONFIG }         from "./config.js";
import { SFX }            from "./sfx.js";

const canvas    = document.getElementById("game");
const scoreEl   = document.getElementById("score");
const hiEl      = document.getElementById("hiscore");
const announcer = document.getElementById("announcer");
const pauseBtn  = document.getElementById("pause-btn");
const resetBtn  = document.getElementById("reset-btn");

if (!canvas) throw new Error("snake: #game canvas missing");

let state = initial(CONFIG);
const stored = Number(localStorage.getItem(CONFIG.storageKey));
if (Number.isFinite(stored) && stored > 0) state = { ...state, hiscore: stored };

const renderer = createRenderer(canvas, CONFIG);
const input    = createInput(window);

canvas.focus();

let lastAnnounced = 0;

function announce(msg) {
  if (!announcer) return;
  announcer.textContent = msg;
}

function applyDirection() {
  // Use consume — one tap = one turn dispatch; held key fires via OS key-repeat.
  let dirPressed = null;
  if (input.consume("up"))    { dirPressed = "up"; }
  if (input.consume("down"))  { dirPressed = "down"; }
  if (input.consume("left"))  { dirPressed = "left"; }
  if (input.consume("right")) { dirPressed = "right"; }
  if (dirPressed) state = update(state, { type: "turn", dir: dirPressed });
  return dirPressed;
}

function autoStart(dirPressed) {
  if (state.status === "idle" && dirPressed) {
    state = update(state, { type: "start" });
    announce("Game started");
  }
}

let tickAcc = 0;
const SECONDS_PER_TICK = () => 1 / state.tickHz;

const loop = createLoop({
  update: (dt) => {
    if (input.consume("pause")) {
      state = update(state, { type: "pause" });
      announce(state.status === "paused" ? "Paused" : "Resumed");
    }

    const dirPressed = applyDirection();
    autoStart(dirPressed);

    if (state.status === "playing") {
      tickAcc += dt;
      while (tickAcc >= SECONDS_PER_TICK()) {
        const before = state.status;
        const beforeScore = state.score;
        state = update(state, { type: "tick" });
        tickAcc -= SECONDS_PER_TICK();

        if (state.score > beforeScore) {
          SFX.pellet();
        }

        if (before === "playing" && state.status === "over") {
          const onDisk = Number(localStorage.getItem(CONFIG.storageKey)) || 0;
          if (state.hiscore > onDisk) {
            try {
              localStorage.setItem(CONFIG.storageKey, String(state.hiscore));
            } catch (err) {
              // Safari private mode, disabled storage, quota exceeded — log and carry on.
              console.warn("snake: hiscore persist failed", err);
            }
          }
          announce(`Game over. Score ${state.score}. Best ${state.hiscore}.`);
          SFX.over();
          canvas.classList.add("is-shaking");
          setTimeout(() => canvas.classList.remove("is-shaking"), 200);
        }

        if (state.score > 0 && state.score % 50 === 0 && state.score !== lastAnnounced) {
          announce(`Score ${state.score}`);
          lastAnnounced = state.score;
        }
      }
    }

    scoreEl.textContent = String(state.score);
    hiEl.textContent    = String(state.hiscore);
  },
  render: (alpha) => renderer.render(state, alpha),
  tickHz: 60,
});

loop.start();

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.status === "playing") {
    state = update(state, { type: "pause" });
  }
});

pauseBtn?.addEventListener("click", () => {
  state = update(state, { type: "pause" });
  announce(state.status === "paused" ? "Paused" : "Resumed");
  canvas.focus();
});

resetBtn?.addEventListener("click", () => {
  state = update(state, { type: "reset" });
  tickAcc = 0;
  announce("Game reset");
  canvas.focus();
});
