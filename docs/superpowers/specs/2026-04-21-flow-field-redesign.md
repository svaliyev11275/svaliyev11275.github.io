# Flow Field Redesign — Interactive Sandbox

**Date:** 2026-04-21
**Supersedes:** P5 Flow Field section of `2026-04-20-site1101-portfolio-design.md` §6.3
**Status:** Brainstormed and approved through six design sections. Ready for implementation plan.

---

## 1. Goal

Reshape the existing Flow Field generative piece into an **interactive sandbox** where visitors drive particles with their cursor. Keep the yuruyurau-style aesthetic. Keep the vanilla-canvas architecture. Replace passive viewing with tactile play.

## 2. Direction choices (locked through brainstorm)

- **Redesign scope:** full — all four weaknesses called out (boring, not interactive, no craft story, generic) are addressed together.
- **Primary direction:** **B · Interactive sandbox** (over gallery / breathing composition / editable code).
- **Cursor behavior:** **A · Magnet** — cursor attracts nearby particles via 1/r² pull.
- **Secondary gesture:** **A · Click/tap = burst repel** — decaying outward impulse queue; overlapping clicks stack.
- **Palette behavior:** **C · Velocity-reactive** — each particle's HSL color is keyed to its own speed; fast particles burn warm, slow stay cool.

## 3. Architecture

### 3.1 What stays

- `Float32Array` particle pool, 4 floats per particle (`x, y, vx, vy`).
- Canvas 2D with `globalCompositeOperation = "lighter"` additive-blend rendering.
- Trail via per-frame translucent `fillRect` (fade, not clear).
- Variable-timestep `requestAnimationFrame` loop.
- DPR-aware canvas setup + `ResizeObserver`.
- `prefers-reduced-motion` reduction to 800 particles, short trail.
- Pause on tab blur via `visibilitychange`.
- Build / Broke / Learned page template.
- Mobile particle cap of 2,000 via `navigator.hardwareConcurrency` heuristic.

### 3.2 What changes

- **Field + velocity accumulation** — `vx`/`vy` currently exist but are overwritten each tick with pure field direction. The redesign keeps them as accumulated velocity (field + magnet + burst + damping), giving particles momentum.
- **Cursor as magnet** — module-level `pointer` state; advect reads it each tick.
- **Burst queue** — clicks push `{x, y, strength, born}` entries; advect reads, per-frame decay prunes them.
- **Per-particle HSL** — derived from velocity magnitude, pre-built into 16 quantized palette buckets.
- **Expanding burst rings + subtle cursor ring** — drawn in `source-over` mode for visual confirmation of input.
- **Pointer Events API** — unified mouse / touch / pen; hover activates magnet on desktop, hold activates on touch.
- **Keyboard bindings** — `Space` = pause, `R` = reset (matches Snake convention).
- **Inline `<style>` block moved** to `assets/css/pages/flow-field.css` (addresses prior review finding H).
- **`setInterval` resize polling removed** — particles re-seeded from the renderer's existing `ResizeObserver` callback instead (addresses prior review finding H7).

### 3.3 File footprint (unchanged)

```
assets/js/game/flow-field/
  ├── config.js        — tunables incl. magnet/burst/damping/palette
  ├── particles.js     — seed() + advect(particles, W, H, t, config, pointer, bursts)
  ├── render.js        — drawFrame() + cursor ring + burst rings; 16-bucket palette
  └── index.js         — pointer event wiring, burst queue, keyboard, rAF loop

assets/css/pages/flow-field.css  (NEW — .flow-canvas + .flow-hint)

projects/flow-field/index.html   (modified — new hint row, updated copy, link to CSS)
```

No new files besides the CSS extraction. No new dependencies. No build step.

## 4. Particle physics

### 4.1 Per-tick advection

For each particle `i`, per tick:

```js
// 1. Base field
baseAngle = sin(x * k) * cos(y * k + t * timeScale) * 2 * PI
fieldVx   = cos(baseAngle) * FIELD_STRENGTH
fieldVy   = sin(baseAngle) * FIELD_STRENGTH

// 2. Magnet (active when pointer.active)
magnetVx = magnetVy = 0
if (pointer.active) {
  dx = pointer.x - x
  dy = pointer.y - y
  d2 = max(MIN_DIST_SQ, dx*dx + dy*dy)      // avoid singularity
  invD = 1 / sqrt(d2)
  pull = MAGNET_STRENGTH / d2               // 1/r^2 falloff
  magnetVx = dx * invD * pull
  magnetVy = dy * invD * pull
}

// 3. Bursts — sum over active queue
burstVx = burstVy = 0
for (b of bursts) {
  dx = x - b.x
  dy = y - b.y
  d2 = max(MIN_DIST_SQ, dx*dx + dy*dy)
  invD = 1 / sqrt(d2)
  push = b.strength / d2
  burstVx += dx * invD * push
  burstVy += dy * invD * push
}

// 4. Velocity integration with damping
vx = vx * DAMPING + fieldVx + magnetVx + burstVx
vy = vy * DAMPING + fieldVy + magnetVy + burstVy

// 5. Speed cap (prevents runaway on aggressive cursor drag)
s2 = vx*vx + vy*vy
if (s2 > V_MAX_SQ) {
  scale = V_MAX / sqrt(s2)
  vx *= scale; vy *= scale
}

// 6. Position integrate + edge wrap
x = (x + vx + W) % W
y = (y + vy + H) % H
```

### 4.2 Burst lifecycle

```js
// On click/tap:
bursts.push({ x, y, strength: BURST_STRENGTH_INIT, born: t })

// Per frame, after advect:
for (b of bursts) b.strength *= BURST_DECAY
bursts = bursts.filter(b => b.strength > MIN_BURST_STRENGTH)
```

Decay of 0.94 per frame at 60 fps gives ~0.85 s useful burst life. `MIN_BURST_STRENGTH = 0.5` prunes at the natural fade point without a hard frame count.

### 4.3 Tunables (`config.js`)

```js
export const CONFIG = {
  particleCountDesktop:       6000,
  particleCountMobile:        2000,
  particleCountReducedMotion: 800,

  // Base flow field
  flowScale:        0.008,
  timeScale:        0.3,
  FIELD_STRENGTH:   0.8,

  // Magnet
  MAGNET_STRENGTH:  1800,
  MIN_DIST_SQ:      64,          // 8 px clamp on 1/r^2

  // Bursts
  BURST_STRENGTH_INIT:  3000,
  BURST_DECAY:          0.94,
  MIN_BURST_STRENGTH:   0.5,

  // Velocity
  DAMPING:   0.90,
  V_MAX:     3.0,
  V_MAX_SQ:  9.0,
  V_NORM:    2.2,                // velocity that maps to full hue sweep

  // Palette
  BASE_HUE:       280,
  HUE_RANGE:      80,
  HUE_TIME_SCALE: 8,             // very slow background drift

  // Rendering
  fadeAlpha:       0.06,
  bgColor:         "#0B0C14",
  bgColorRGB:      "11,12,20",   // for fade rgba string
  cursorRingAlpha: 0.25,
  burstRingAlpha:  0.4,
};
```

Numbers are starting points; final tune happens during implementation by eye.

## 5. Rendering pipeline

### 5.1 Per-particle color derivation

```js
speed       = sqrt(vx*vx + vy*vy)
t           = min(1, speed / V_NORM)
hue         = (BASE_HUE + t * HUE_RANGE + timeShift) % 360
saturation  = 60 + t * 25           // 60..85 %
lightness   = 35 + t * 35           // 35..70 %
timeShift   = sin(t_seconds / HUE_TIME_SCALE) * 15
```

Slow particles sit at deep lavender `hsl(280, 60 %, 35 %)`; fast burst-hit particles glow near `hsl(360, 85 %, 70 %)`.

### 5.2 Palette batching — 16 quantized buckets

Setting `fillStyle` 6 000× per frame would burn frame budget and fill the GC with short-lived strings. Instead:

```js
// Rebuild whenever timeShift crosses a threshold (~every 200 ms of real time):
const PALETTE = new Array(16);
for (let i = 0; i < 16; i++) {
  const t = i / 15;
  PALETTE[i] = `hsl(${(BASE_HUE + t*HUE_RANGE + timeShift) % 360}, ${60 + t*25}%, ${35 + t*35}%)`;
}

// Per frame — bucket + batch:
for (let b = 0; b < 16; b++) buckets[b].length = 0;      // clear in place
for (let i = 0; i < count; i++) {
  const s  = sqrt(vx*vx + vy*vy);
  const bi = min(15, (s / V_NORM * 15) | 0);
  buckets[bi].push(x, y);
}
for (let b = 0; b < 16; b++) {
  ctx.fillStyle = PALETTE[b];
  const pts = buckets[b];
  for (let p = 0; p < pts.length; p += 2) {
    ctx.fillRect(pts[p] | 0, pts[p+1] | 0, 1, 1);
  }
}
```

Sixteen `fillStyle` assignments per frame, not 6 000. Buckets pre-allocated outside the frame loop.

### 5.3 Trail fade — unchanged

```js
ctx.globalCompositeOperation = "source-over";
ctx.fillStyle = `rgba(${CONFIG.bgColorRGB}, ${CONFIG.fadeAlpha})`;
ctx.fillRect(0, 0, W, H);
ctx.globalCompositeOperation = "lighter";
```

### 5.4 Cursor ring (new)

When `pointer.active`:

```js
ctx.globalCompositeOperation = "source-over";
ctx.strokeStyle = `rgba(250, 250, 247, ${CONFIG.cursorRingAlpha})`;
ctx.lineWidth = 1;
ctx.beginPath();
ctx.arc(pointer.x, pointer.y, 24, 0, 2 * PI);
ctx.stroke();
```

### 5.5 Burst rings (new)

Per active burst, drawn after cursor ring:

```js
for (b of bursts) {
  const age    = t_seconds - b.born;
  const radius = age * 120;                              // 120 px/sec expansion
  const alpha  = (b.strength / BURST_STRENGTH_INIT) * CONFIG.burstRingAlpha;
  ctx.strokeStyle = `rgba(250, 250, 247, ${alpha})`;
  ctx.beginPath();
  ctx.arc(b.x, b.y, radius, 0, 2 * PI);
  ctx.stroke();
}
```

### 5.6 Frame order

```
1. fade overlay        (source-over, translucent rgba)
2. particles by bucket (lighter, 16 passes)
3. cursor ring         (source-over, stroke, if pointer.active)
4. burst rings         (source-over, stroke, per active burst)
```

Composite mode switches 3–4 times per frame (not per particle). Cheap.

## 6. Input handling

### 6.1 State

```js
const pointer = { x: W / 2, y: H / 2, active: false };
const bursts  = [];   // [{ x, y, strength, born }]
let running   = true; // pause state
```

### 6.2 Pointer events — unified mouse / touch / pen

Behavior differs by `pointerType`:

- **Mouse / pen:** hover activates magnet; `pointerleave` deactivates. Click = burst.
- **Touch:** `pointerdown` activates; `pointerup` deactivates. Tap = burst on `down`.

```js
function toLogicalCoord(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (W / rect.width),
    y: (e.clientY - rect.top)  * (H / rect.height),
  };
}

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
```

### 6.3 Keyboard

```js
window.addEventListener("keydown", (e) => {
  if (e.target.closest("input, textarea")) return;
  if (e.code === "Space") { togglePause(); e.preventDefault(); }
  if (e.code === "KeyR")  { reset(); }
});
```

### 6.4 Coordinate conversion rationale

`e.clientX/Y` are CSS-pixel relative to viewport. Renderer uses logical canvas dimensions (`W`, `H`) after `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`. The ratio `W / rect.width` converts CSS pixels into logical canvas pixels, regardless of element size or device pixel ratio.

### 6.5 CSS — `.flow-canvas { touch-action: none }` already present; preserved.

## 7. Page composition

### 7.1 New markup inside `.pd__game`

```html
<section class="pd__game">
  <canvas id="flow" class="flow-canvas" tabindex="0"
          aria-label="Flow Field — drag to pull particles, click to burst, space to pause">
  </canvas>

  <p class="flow-hint">
    <span>drag to pull</span>
    <span aria-hidden="true">·</span>
    <span>click to burst</span>
    <span aria-hidden="true">·</span>
    <span><kbd>space</kbd> pause</span>
    <span aria-hidden="true">·</span>
    <span><kbd>r</kbd> reset</span>
  </p>

  <div class="pd__action-row">
    <button class="btn btn-secondary" id="pause-btn">Pause</button>
    <button class="btn btn-secondary" id="reset-btn">Reset</button>
  </div>

  <details class="pd__how">
    <summary>About this piece</summary>
    <p>
      Every particle obeys three forces each tick: (1) the base flow field,
      <code>sin(x·k)·cos(y·k + t·s)</code>; (2) a magnet pulling toward the cursor if
      you're hovering; (3) a stack of decaying burst impulses from your clicks.
      Particle color is HSL, keyed to the particle's own velocity — fast ones burn warm,
      slow ones stay cool. No noise library, no physics engine; ~180 lines of
      vanilla JS. Aesthetic after
      <a href="https://x.com/yuruyurau" target="_blank" rel="noopener">@yuruyurau</a>.
    </p>
  </details>
</section>
```

### 7.2 `assets/css/pages/flow-field.css` (new file)

```css
/* pages/flow-field.css — Flow Field detail page */

.flow-canvas {
  display: block;
  width: min(100%, 720px);
  aspect-ratio: 1 / 1;
  background: #0B0C14;
  border-radius: var(--radius-md);
  touch-action: none;
  outline: 2px solid transparent;
  outline-offset: 4px;
  transition: outline-color var(--dur-sm) var(--ease-out);
}

.flow-canvas:focus-visible {
  outline-color: var(--focus);
}

.flow-hint {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: var(--s-3);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: lowercase;
  color: var(--ink-subtle);
  margin-block: var(--s-3);
  max-width: 720px;
  text-align: center;
}

.flow-hint kbd {
  display: inline-block;
  padding: 1px 6px;
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.85em;
  color: var(--ink-muted);
  background: var(--bg-elevated);
}
```

### 7.3 Pitch line update

**Before:** `6,000 particles drifting through a sine-wave flow field. Generative, not a game.`

**After:** `Drag to pull 6,000 particles through a sine-wave flow field. Click to burst. Generative, interactive, vanilla canvas.`

### 7.4 Body copy — 02 / Lead (updated)

> A generative kinetic art piece built with nothing but `requestAnimationFrame`, `Math.sin`, `Math.cos`, a typed array of 24,000 floats, and your cursor. The earlier version drifted on its own; this one responds — particles accumulate velocity, drag toward wherever you point, and burst outward when you click. Still no Perlin noise, no physics library, no framework. ~180 lines of vanilla JS, the same architecture skeleton that runs Snake and 2048 on this site.

### 7.5 Body copy — 03 / What I built (updated bullets)

- `Float32Array` pool of 6,000 particles with real velocity accumulation — each tick sums the base field, a magnet force toward cursor, and any active burst impulses, then damps velocity at 0.90 per frame.
- Cursor as magnet: 1/r² pull clamped at an 8 px minimum distance to avoid singularities.
- Click-burst queue — each click pushes an outward impulse that decays at 0.94 per frame; overlapping clicks stack into layered pressure waves.
- Velocity-reactive HSL palette — fast particles burn warm, slow stay cool. 16 pre-built quantized color buckets, so per-particle color doesn't mean 6,000 `fillStyle` string allocs per frame.
- Unified Pointer Events API for mouse / touch / pen — hover-activate on desktop, hold-activate on touch.
- Expanding burst rings + subtle cursor ring give visual confirmation that input registered.
- Mobile particle cap (2,000) + `prefers-reduced-motion` handling (800, minimal trail) preserved from the original.

### 7.6 Body copy — 04 & 05 unchanged

`[STUDENT TO FILL]` pills per rubric convention.

## 8. Accessibility + performance

- **Focus + keyboard:** canvas gets `tabindex="0"`; Space + R work once canvas is focused. `<kbd>` elements announce as keyboard keys to screen readers.
- **`prefers-reduced-motion`:** particle count drops to 800, trail `fadeAlpha` raised to 0.20 for near-static feel. Cursor ring + burst rings still render (static info, not motion).
- **Performance targets:** 60 fps on desktop at 6 000 particles; 30+ fps on mid-range Android at 2 000 particles. 16-bucket batching is the dominant perf decision.
- **Memory:** particles `Float32Array(24 000)` = 96 KB; buckets 16 × `Array` reused frame to frame, no GC pressure; bursts array rarely exceeds 20 entries.
- **No network, no fetch, no async.** Pure local compute.

## 9. Scope non-goals (YAGNI)

- No settings panel / density slider / speed slider (spec §6.3 of original design scoped these as optional; they remain unimplemented). A single-input, single-gesture piece reads more confidently than a piece buried in controls.
- No sound / audio. The interaction is already multimodal with ring + trail feedback.
- No multi-touch multi-attractor mode. Single cursor, single magnet, single last-move-wins.
- No time-of-day palette or theme-adaptive canvas background. Canvas stays `#0B0C14` regardless of site light/dark theme — the piece is intentionally dark-mode art.
- No "gallery of presets" mode. That was explored and explicitly rejected in favor of the single interactive sandbox.

## 10. Open items / placeholders

- **04 / What I tried that didn't work:** 2 × `[STUDENT TO FILL]` pills.
- **05 / What I learned:** 2 × `[STUDENT TO FILL]` pills.
- Empirical tuning of `MAGNET_STRENGTH`, `BURST_STRENGTH_INIT`, `DAMPING`, and `V_NORM` — starting values listed in §4.3 are best guesses; final values are picked by eye during implementation verification.

## 11. Success criteria

The redesign is done when:

- [ ] Hovering over canvas on desktop visibly bends particles toward cursor.
- [ ] Clicking anywhere on canvas produces an expanding ring and pushes particles outward.
- [ ] Touch on mobile: holding finger attracts; release stops attracting; tap bursts.
- [ ] Particle color varies with motion — visible difference between cursor-grabbed trails (warm) and background drift (cool).
- [ ] `Space` pauses/resumes; `R` re-seeds; Pause/Reset buttons still work.
- [ ] `prefers-reduced-motion: reduce` produces a static-feeling field with drastically shorter trails.
- [ ] No `fillStyle` assignment in hot loop (outside the 16-bucket palette pass).
- [ ] `assets/css/pages/flow-field.css` exists and is loaded; no inline `<style>` block in `projects/flow-field/index.html`.
- [ ] The `setInterval` resize-poll from the original implementation is gone.
- [ ] Lighthouse mobile on `/projects/flow-field/` stays within spec §7.2 targets: Perf ≥ 85, A11y ≥ 95, BP ≥ 90, SEO ≥ 95.

---

*End of spec. Handoff to `writing-plans` after student review.*
