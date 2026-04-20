/* shared/input.js — unified action stream for games.
   Sources: keyboard (e.code), on-screen [data-action] buttons (pointer).
   Reference: CLAUDE.md §B.3.

   Two action sets:
     held    — actions currently held down. Drives has().
     pressed — actions pressed since last consume(). Drives consume().
                Survives a fast keydown+keyup pair so a single tap is never lost.

   Returned API:
     has(action)     — boolean: is the action currently held?
     consume(action) — boolean: was action pressed since last consume? Clears it.
*/

const KEYMAP = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  KeyW: "up",    KeyS: "down",       KeyA: "left",     KeyD: "right",
  Enter: "confirm", Space: "confirm", KeyP: "pause",   Escape: "pause",
};

export function createInput(keyTarget = window) {
  const held = new Set();
  const pressed = new Set();

  keyTarget.addEventListener("keydown", (e) => {
    const a = KEYMAP[e.code];
    if (!a) return;
    if (e.repeat) { pressed.add(a); return; }   // OS key-repeat: count as new press
    held.add(a);
    pressed.add(a);
    e.preventDefault();
  });

  keyTarget.addEventListener("keyup", (e) => {
    const a = KEYMAP[e.code];
    if (!a) return;
    held.delete(a);
  });

  document.querySelectorAll("[data-action]").forEach((btn) => {
    const a = btn.dataset.action;
    btn.addEventListener("pointerdown", (e) => {
      held.add(a);
      pressed.add(a);
      e.preventDefault();
    });
    btn.addEventListener("pointerup",     () => held.delete(a));
    btn.addEventListener("pointercancel", () => held.delete(a));
    btn.addEventListener("pointerleave",  () => held.delete(a));
  });

  return {
    has(a) { return held.has(a); },
    consume(a) {
      const wasPressed = pressed.has(a);
      pressed.delete(a);
      return wasPressed;
    },
  };
}
