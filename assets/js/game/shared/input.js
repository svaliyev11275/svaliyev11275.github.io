/* shared/input.js — unified action stream for games.
   Sources: keyboard (e.code), on-screen [data-action] buttons (pointer).
   Reference: CLAUDE.md §B.3.

   Returned API:
     has(action)     — boolean: is the action currently held?
     consume(action) — boolean: was it set, then clear it (for one-shot like "pause").
*/

const KEYMAP = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  KeyW: "up",    KeyS: "down",       KeyA: "left",     KeyD: "right",
  Enter: "confirm", Space: "confirm", KeyP: "pause",   Escape: "pause",
};

export function createInput(keyTarget = window) {
  const actions = new Set();

  keyTarget.addEventListener("keydown", (e) => {
    const a = KEYMAP[e.code];
    if (!a) return;
    actions.add(a);
    e.preventDefault();
  });

  keyTarget.addEventListener("keyup", (e) => {
    const a = KEYMAP[e.code];
    if (!a) return;
    actions.delete(a);
  });

  document.querySelectorAll("[data-action]").forEach((btn) => {
    const a = btn.dataset.action;
    btn.addEventListener("pointerdown", (e) => {
      actions.add(a);
      e.preventDefault();
    });
    btn.addEventListener("pointerup",     () => actions.delete(a));
    btn.addEventListener("pointercancel", () => actions.delete(a));
    btn.addEventListener("pointerleave",  () => actions.delete(a));
  });

  return {
    has(a) { return actions.has(a); },
    consume(a) {
      const held = actions.has(a);
      if (held) actions.delete(a);
      return held;
    },
  };
}
