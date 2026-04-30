# Flow Field Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the existing passive Flow Field into an interactive sandbox — cursor becomes a magnet that attracts particles, clicks produce outward burst impulses, and particle color tracks each particle's own velocity.

**Architecture:** Retain the existing `Float32Array` particle pool + rAF loop + additive-blend canvas rendering. Extend `advect()` with a pure `computeParticleForces()` helper that's unit-testable. Extract the inline `<style>` block into `pages/flow-field.css` to match the project's CSS load order. Remove the `setInterval` resize-poll and consolidate re-seeding into the renderer's existing `ResizeObserver` callback. Wire Pointer Events for unified mouse / touch / pen input.

**Tech Stack:** Vanilla ES modules. Canvas 2D with `globalCompositeOperation = "lighter"` additive blending. `Float32Array` typed storage. Pointer Events API. CSS custom properties via existing `tokens.css`. No framework, no bundler, no build step.

**Reference documents:**
- Spec: `docs/superpowers/specs/2026-04-21-flow-field-redesign.md`
- Prior spec (superseded §6.3): `docs/superpowers/specs/2026-04-20-site1101-portfolio-design.md`
- Architecture rules: `C:\dev\Project\CLAUDE.md` (Appendix B.4 + §B.5 Canvas perf)

---

## Pre-flight

Before Task 1:
- Confirm on `main` branch, clean tree (`git status`).
- Confirm local server works: `python -m http.server 5500` from `C:\dev`.
- Confirm current Flow Field at `http://localhost:5500/SITE-1101/projects/flow-field/` still animates (single palette, no interaction).
- Confirm spec exists at `docs/superpowers/specs/2026-04-21-flow-field-redesign.md`.

---

## Notes on TDD for this plan

The physics in `advect()` is mostly pure given pointer + bursts state. The plan extracts a pure `computeParticleForces()` helper and unit-tests it via the existing `tests/_assert.js` harness plus a new `tests/flow.test.html`. Rendering code + event wiring are verified manually in the browser — there's no DOM rendering equivalent to the reducer-style tests used in Snake / 2048.

---

## File changes (summary)

| File | Action |
|---|---|
| `assets/css/pages/flow-field.css` | **CREATE** — move `.flow-canvas` from inline, add `.flow-hint` + `.flow-hint kbd` |
| `assets/js/game/flow-field/config.js` | **MODIFY** — add magnet/burst/damping/palette/render tunables |
| `assets/js/game/flow-field/particles.js` | **MODIFY** — velocity accumulation, extract `computeParticleForces` |
| `assets/js/game/flow-field/render.js` | **MODIFY** — 16-bucket palette batching, cursor ring, burst rings, `onResize` callback hook |
| `assets/js/game/flow-field/index.js` | **MODIFY** — pointer event wiring, burst queue, keyboard, remove `setInterval` |
| `projects/flow-field/index.html` | **MODIFY** — remove inline `<style>`, add `<link>` to new CSS, add `.flow-hint` row, update copy, add `tabindex="0"` |
| `tests/flow.test.html` | **CREATE** — unit tests for `computeParticleForces` |

No other files touched.

---

## Task 1: Extract CSS from inline `<style>` to `pages/flow-field.css`

**Goal:** Move the 8-line inline `<style>` block out of `projects/flow-field/index.html` into a new `pages/flow-field.css` file. Add the new `.flow-hint` styles. Link the new file from the HTML head. No visual regression.

**Files:**
- Create: `C:\dev\Project\assets\css\pages\flow-field.css`
- Modify: `C:\dev\Project\projects\flow-field\index.html`

- [ ] **Step 1: Create `pages/flow-field.css`**

Write `C:\dev\Project\assets\css\pages\flow-field.css`:

```css
/* pages/flow-field.css — Flow Field detail page styles */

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

- [ ] **Step 2: Replace inline `<style>` block in `projects/flow-field/index.html` with `<link>`**

Open `C:\dev\Project\projects\flow-field\index.html`. Find this block inside `<head>`:

```html
  <style>
    .flow-canvas {
      display: block;
      width: min(100%, 720px);
      aspect-ratio: 1 / 1;
      background: #0B0C14;
      border-radius: var(--radius-md);
      touch-action: none;
    }
  </style>
```

Replace with:

```html
  <link rel="stylesheet" href="/SITE-1101/assets/css/pages/flow-field.css">
```

- [ ] **Step 3: Verify in browser**

Serve: `cd /c/dev && python -m http.server 5500` (if not running). Visit `http://localhost:5500/SITE-1101/projects/flow-field/`.

Expected:
- Canvas still displays at 720px max with 1:1 aspect, dark background, rounded corners.
- No console errors. Network tab shows `/SITE-1101/assets/css/pages/flow-field.css` returning 200.
- `<style>` block gone from page source.

- [ ] **Step 4: Commit**

```bash
git add assets/css/pages/flow-field.css projects/flow-field/index.html
git commit -m "refactor(flow): extract inline style to pages/flow-field.css + add .flow-hint rules"
```

---

## Task 2: Update `config.js` with new tunables

**Goal:** Add the magnet, burst, damping, palette, and render tunables per spec §4.3. Keep existing particle-count + flow-field constants.

**Files:**
- Modify: `C:\dev\Project\assets\js\game\flow-field\config.js`

- [ ] **Step 1: Replace file contents**

Overwrite `C:\dev\Project\assets\js\game\flow-field\config.js`:

```js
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
```

- [ ] **Step 2: Commit**

```bash
git add assets/js/game/flow-field/config.js
git commit -m "feat(flow): add magnet/burst/damping/palette/render tunables to config"
```

---

## Task 3: Extract pure `computeParticleForces` + unit tests (TDD)

**Goal:** Refactor force math out of `advect()` into a pure helper `computeParticleForces(x, y, vx, vy, pointer, bursts, t, config)` that returns `{ vx, vy }`. Deterministic: no mutation, no globals. Add tests that verify the three force types independently.

**Files:**
- Create: `C:\dev\Project\tests\flow.test.html`
- Modify: `C:\dev\Project\assets\js\game\flow-field\particles.js`

- [ ] **Step 1: Write the failing test harness**

Create `C:\dev\Project\tests\flow.test.html`:

```html
<!doctype html>
<html>
<head><meta charset="utf-8"><title>flow-field force tests</title></head>
<body>
  <h1>flow-field computeParticleForces tests — open DevTools console</h1>
  <script type="module">
    import { assert, eq } from "./_assert.js";
    import { computeParticleForces } from "../assets/js/game/flow-field/particles.js";
    import { CONFIG } from "../assets/js/game/flow-field/config.js";

    // ---------- 1. No pointer, no bursts: only base field applied ----------
    const a = computeParticleForces(
      100, 100, 0, 0,                                  // x, y, vx, vy
      { x: 0, y: 0, active: false },                   // pointer inactive
      [],                                              // no bursts
      0,                                               // t
      CONFIG
    );
    assert(typeof a.vx === "number" && typeof a.vy === "number", "returns numeric vx/vy");
    // With vx=0, vy=0 and pointer inactive and no bursts, result is pure field
    // Magnitude should equal FIELD_STRENGTH (since cos^2 + sin^2 = 1 on the resulting angle)
    const mag = Math.sqrt(a.vx * a.vx + a.vy * a.vy);
    assert(Math.abs(mag - CONFIG.FIELD_STRENGTH) < 0.001, `field-only magnitude ≈ FIELD_STRENGTH (got ${mag.toFixed(3)})`);

    // ---------- 2. Active pointer pulls particle toward cursor ----------
    // Particle at (100, 100), cursor at (200, 100) → pull direction is +x
    const b = computeParticleForces(
      100, 100, 0, 0,
      { x: 200, y: 100, active: true },
      [],
      0,
      CONFIG
    );
    assert(b.vx > 0, `magnet pulls +x toward cursor (vx=${b.vx.toFixed(3)})`);
    assert(Math.abs(b.vy) < Math.abs(b.vx), `pull is primarily along x axis (|vy|=${Math.abs(b.vy).toFixed(3)} < |vx|=${Math.abs(b.vx).toFixed(3)})`);

    // ---------- 3. Burst pushes particle away ----------
    // Particle at (100, 100), burst at (100, 150) → push direction is -y (up on canvas)
    const c = computeParticleForces(
      100, 100, 0, 0,
      { x: 0, y: 0, active: false },
      [{ x: 100, y: 150, strength: CONFIG.BURST_STRENGTH_INIT, born: 0 }],
      0,
      CONFIG
    );
    assert(c.vy < 0, `burst pushes -y away from burst (vy=${c.vy.toFixed(3)})`);

    // ---------- 4. Damping reduces existing velocity ----------
    const d = computeParticleForces(
      100, 100, 10, 0,                                 // incoming vx = 10
      { x: 0, y: 0, active: false },
      [],
      0,
      CONFIG
    );
    // Damped velocity should be less than incoming velocity
    assert(d.vx < 10, `damping reduces incoming velocity (10 → ${d.vx.toFixed(3)})`);
    assert(d.vx > 10 * CONFIG.DAMPING - 1, `damping roughly preserves velocity × DAMPING (expected ≈ ${10*CONFIG.DAMPING})`);

    // ---------- 5. Velocity cap applies on huge cursor pull ----------
    // Force cursor very close to particle — without cap, magnet force would be huge
    const e = computeParticleForces(
      100, 100, 0, 0,
      { x: 103, y: 100, active: true },                // 3 px away, very close
      [],
      0,
      CONFIG
    );
    const eMag = Math.sqrt(e.vx * e.vx + e.vy * e.vy);
    assert(eMag <= CONFIG.V_MAX + 0.01, `velocity capped at V_MAX (got ${eMag.toFixed(3)}, cap ${CONFIG.V_MAX})`);

    // ---------- 6. Singularity guard: pointer exactly on particle doesn't explode ----------
    const f = computeParticleForces(
      100, 100, 0, 0,
      { x: 100, y: 100, active: true },                // pointer on particle
      [],
      0,
      CONFIG
    );
    assert(Number.isFinite(f.vx) && Number.isFinite(f.vy), "no NaN/Infinity when pointer on particle");
    const fMag = Math.sqrt(f.vx * f.vx + f.vy * f.vy);
    assert(fMag <= CONFIG.V_MAX + 0.01, `still capped when pointer on particle (got ${fMag.toFixed(3)})`);
  </script>
</body>
</html>
```

- [ ] **Step 2: Run test to verify it fails**

Open `http://localhost:5500/SITE-1101/tests/flow.test.html`. Expected: import error for `computeParticleForces` (doesn't exist yet) → all 10 assertions fail or page errors in console.

- [ ] **Step 3: Implement `computeParticleForces` + refactor `advect`**

Overwrite `C:\dev\Project\assets\js\game\flow-field\particles.js`:

```js
/* flow-field/particles.js — Float32Array particle pool + force computation.
   Layout: 4 floats per particle (x, y, vx, vy).
   advect() is the mutating driver; computeParticleForces() is the pure helper
   that can be unit-tested without a canvas. */

export function seed(width, height, count) {
  const arr = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const base = i * 4;
    arr[base + 0] = Math.random() * width;
    arr[base + 1] = Math.random() * height;
    arr[base + 2] = 0;
    arr[base + 3] = 0;
  }
  return arr;
}

// Pure helper — given particle state + world state, return next velocity.
// No mutation. No globals. Deterministic.
export function computeParticleForces(x, y, vx, vy, pointer, bursts, t, config) {
  // 1. Base field
  const baseAngle = Math.sin(x * config.flowScale)
                  * Math.cos(y * config.flowScale + t * config.timeScale)
                  * Math.PI * 2;
  let fvx = Math.cos(baseAngle) * config.FIELD_STRENGTH;
  let fvy = Math.sin(baseAngle) * config.FIELD_STRENGTH;

  // 2. Magnet — attracts toward pointer.
  if (pointer.active) {
    const dx = pointer.x - x;
    const dy = pointer.y - y;
    const d2 = Math.max(config.MIN_DIST_SQ, dx * dx + dy * dy);
    const invD = 1 / Math.sqrt(d2);
    const pull = config.MAGNET_STRENGTH / d2;
    fvx += dx * invD * pull;
    fvy += dy * invD * pull;
  }

  // 3. Bursts — push outward from each active burst point.
  for (let bi = 0; bi < bursts.length; bi++) {
    const b = bursts[bi];
    const dx = x - b.x;
    const dy = y - b.y;
    const d2 = Math.max(config.MIN_DIST_SQ, dx * dx + dy * dy);
    const invD = 1 / Math.sqrt(d2);
    const push = b.strength / d2;
    fvx += dx * invD * push;
    fvy += dy * invD * push;
  }

  // 4. Integrate velocity with damping.
  let nvx = vx * config.DAMPING + fvx;
  let nvy = vy * config.DAMPING + fvy;

  // 5. Speed cap.
  const s2 = nvx * nvx + nvy * nvy;
  if (s2 > config.V_MAX_SQ) {
    const scale = config.V_MAX / Math.sqrt(s2);
    nvx *= scale;
    nvy *= scale;
  }

  return { vx: nvx, vy: nvy };
}

// advect() — mutating driver. Wraps computeParticleForces() for the whole pool.
export function advect(particles, width, height, t, config, pointer, bursts) {
  const count = particles.length / 4;
  for (let i = 0; i < count; i++) {
    const base = i * 4;
    const x  = particles[base + 0];
    const y  = particles[base + 1];
    const vx = particles[base + 2];
    const vy = particles[base + 3];

    const f = computeParticleForces(x, y, vx, vy, pointer, bursts, t, config);

    // Integrate position with edge wrap.
    let nx = x + f.vx;
    let ny = y + f.vy;
    if (nx < 0) nx += width;
    else if (nx >= width) nx -= width;
    if (ny < 0) ny += height;
    else if (ny >= height) ny -= height;

    particles[base + 0] = nx;
    particles[base + 1] = ny;
    particles[base + 2] = f.vx;
    particles[base + 3] = f.vy;
  }
}
```

- [ ] **Step 4: Run tests to verify all PASS**

Hard-refresh `http://localhost:5500/SITE-1101/tests/flow.test.html`. Expected console output:

```
PASS returns numeric vx/vy
PASS field-only magnitude ≈ FIELD_STRENGTH
PASS magnet pulls +x toward cursor
PASS pull is primarily along x axis
PASS burst pushes -y away from burst
PASS damping reduces incoming velocity
PASS damping roughly preserves velocity × DAMPING
PASS velocity capped at V_MAX
PASS no NaN/Infinity when pointer on particle
PASS still capped when pointer on particle
10/10 passed
```

- [ ] **Step 5: Commit**

```bash
git add tests/flow.test.html assets/js/game/flow-field/particles.js
git commit -m "feat(flow): velocity-accumulating advect with pure computeParticleForces helper (TDD 10/10)"
```

---

## Task 4: Rewrite `render.js` — 16-bucket palette + batched draw

**Goal:** Replace the single-color particle draw with a 16-bucket HSL palette indexed by particle speed. Each frame, particles are bucketed by speed and each bucket drawn in a single `fillStyle` assignment. Also add an `onResize` callback hook so index.js can re-seed particles from the ResizeObserver rather than polling.

**Files:**
- Modify: `C:\dev\Project\assets\js\game\flow-field\render.js`

- [ ] **Step 1: Replace file contents**

Overwrite `C:\dev\Project\assets\js\game\flow-field\render.js`:

```js
/* flow-field/render.js — canvas setup + additive-blend draw.
   Velocity-reactive palette with 16 quantized buckets for batching.
   Renders cursor ring + expanding burst rings for input feedback. */

export function createRenderer(canvas, config, onResize) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const bucketPool = Array.from({ length: config.PALETTE_STEPS }, () => []);
  let palette = new Array(config.PALETTE_STEPS);
  let lastPaletteShift = -Infinity;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) {
      console.error("flow: 2d context unavailable");
      return null;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  let rs = resize();
  if (!rs) throw new Error("flow: initial resize failed");
  let { ctx, w, h } = rs;
  ctx.fillStyle = config.bgColor;
  ctx.fillRect(0, 0, w, h);

  function rebuildPalette(timeShift) {
    const steps = config.PALETTE_STEPS;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const hue        = ((config.BASE_HUE + t * config.HUE_RANGE + timeShift) % 360 + 360) % 360;
      const saturation = 60 + t * 25;
      const lightness  = 35 + t * 35;
      palette[i] = `hsl(${hue.toFixed(1)}, ${saturation.toFixed(1)}%, ${lightness.toFixed(1)}%)`;
    }
  }

  function drawFrame(particles, t, pointer, bursts) {
    // Rebuild palette no more than ~5x/sec (time shift drifts slowly).
    const timeShift = Math.sin(t / config.HUE_TIME_SCALE) * 15;
    if (Math.abs(timeShift - lastPaletteShift) > 0.5) {
      rebuildPalette(timeShift);
      lastPaletteShift = timeShift;
    }

    // 1. Fade overlay — source-over, translucent rgba.
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgba(${config.bgColorRGB}, ${config.fadeAlpha})`;
    ctx.fillRect(0, 0, w, h);

    // 2. Bucket particles by speed.
    for (let b = 0; b < bucketPool.length; b++) bucketPool[b].length = 0;
    const count = particles.length / 4;
    const steps = config.PALETTE_STEPS;
    const vNorm = config.V_NORM;
    for (let i = 0; i < count; i++) {
      const base = i * 4;
      const vx = particles[base + 2];
      const vy = particles[base + 3];
      const speed = Math.sqrt(vx * vx + vy * vy);
      let bi = (speed / vNorm * (steps - 1)) | 0;
      if (bi < 0) bi = 0;
      else if (bi >= steps) bi = steps - 1;
      bucketPool[bi].push(particles[base + 0], particles[base + 1]);
    }

    // 3. Draw each bucket in one fillStyle pass (lighter / additive).
    ctx.globalCompositeOperation = "lighter";
    for (let b = 0; b < steps; b++) {
      const pts = bucketPool[b];
      if (pts.length === 0) continue;
      ctx.fillStyle = palette[b];
      for (let p = 0; p < pts.length; p += 2) {
        ctx.fillRect(pts[p] | 0, pts[p + 1] | 0, 1, 1);
      }
    }

    // 4. Cursor ring (source-over stroke) — only if pointer active.
    ctx.globalCompositeOperation = "source-over";
    if (pointer.active) {
      ctx.strokeStyle = `rgba(250, 250, 247, ${config.cursorRingAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, config.cursorRingRadius, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. Burst rings — expanding outward, fading with burst strength.
    for (let bi = 0; bi < bursts.length; bi++) {
      const bu = bursts[bi];
      const age = t - bu.born;
      const radius = age * config.burstRingSpeed;
      const alpha = (bu.strength / config.BURST_STRENGTH_INIT) * config.burstRingAlpha;
      if (alpha < 0.005) continue;
      ctx.strokeStyle = `rgba(250, 250, 247, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(bu.x, bu.y, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function handleResize() {
    const next = resize();
    if (!next) return;
    ({ ctx, w, h } = next);
    ctx.fillStyle = config.bgColor;
    ctx.fillRect(0, 0, w, h);
    lastPaletteShift = -Infinity;  // force palette rebuild on next frame
    if (typeof onResize === "function") onResize(w, h);
  }

  window.addEventListener("resize", handleResize);
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(handleResize);
    ro.observe(canvas);
  }

  return {
    get width()  { return w; },
    get height() { return h; },
    drawFrame,
  };
}
```

- [ ] **Step 2: Do NOT verify or commit yet**

`index.js` still calls `renderer.drawFrame(particles, t)` with the old signature; the new render expects 4 args including `pointer` and `bursts`. Browser will throw a runtime error at this task boundary. **Expected and normal.** Hold render.js as an uncommitted change; Task 5 commits render.js + index.js together once both speak the new contract.

---

## Task 5: Rewrite `index.js` — pointer events, burst queue, keyboard, coord conversion

**Goal:** Replace the current index.js with the full interactive driver: pointer tracking, burst queue with decay + pruning, keyboard (Space/R), coordinate conversion, pause/reset button wiring. Remove the `setInterval` resize-poll; re-seed from the renderer's `onResize` callback instead.

**Files:**
- Modify: `C:\dev\Project\assets\js\game\flow-field\index.js`

- [ ] **Step 1: Replace file contents**

Overwrite `C:\dev\Project\assets\js\game\flow-field\index.js`:

```js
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
    // Intentionally keep running=true so we resume automatically on return,
    // unless user explicitly paused.
  } else if (!document.hidden && running) {
    rafId = requestAnimationFrame(frame);
  }
});

// ---------- Frame loop ----------
function frame(now) {
  if (!running) return;
  // Schedule next frame FIRST so one bad frame doesn't kill the animation.
  rafId = requestAnimationFrame(frame);

  t_seconds = now * 0.001;

  // Advect particles under field + magnet + bursts.
  advect(particles, renderer.width, renderer.height, t_seconds, CONFIG, pointer, bursts);

  // Decay + prune bursts.
  for (let i = 0; i < bursts.length; i++) bursts[i].strength *= CONFIG.BURST_DECAY;
  for (let i = bursts.length - 1; i >= 0; i--) {
    if (bursts[i].strength < CONFIG.MIN_BURST_STRENGTH) bursts.splice(i, 1);
  }

  renderer.drawFrame(particles, t_seconds, pointer, bursts);
}

rafId = requestAnimationFrame(frame);
```

- [ ] **Step 2: Verify in browser**

Hard-refresh `http://localhost:5500/SITE-1101/projects/flow-field/`. Expected behavior:

- Particles drift with base flow field (background motion even when idle).
- **Hover canvas with mouse** → small white ring appears at cursor; nearby particles curve toward cursor.
- **Move mouse quickly** → particles stream toward pointer with visible warm color trails.
- **Click on canvas** → expanding white ring visible; particles push outward from click point; overlapping clicks layer waves.
- **Touch device / touch-emulated**: tap activates magnet at touch point + fires burst; release ends magnet.
- **Press Space** → "Pause" button text flips to "Resume", animation stops. Press again to resume.
- **Press R** → particles re-seed (visible sudden reset).
- **Resize window** → canvas reflows, particles reseed automatically, no stutter.
- No console errors.

- [ ] **Step 3: Commit render.js + index.js together**

```bash
git add assets/js/game/flow-field/render.js assets/js/game/flow-field/index.js
git commit -m "feat(flow): interactive sandbox — pointer magnet + burst clicks + velocity palette + cursor/burst rings"
```

---

## Task 6: Update HTML — hint row, updated copy, `tabindex`

**Goal:** Replace inline `<style>` (already done in Task 1), add the `.flow-hint` markup below canvas, update pitch + Lead + What-I-built copy, add `tabindex="0"` to canvas so keyboard works without a prior click.

**Files:**
- Modify: `C:\dev\Project\projects\flow-field\index.html`

- [ ] **Step 1: Update canvas element + add hint row**

In `C:\dev\Project\projects\flow-field\index.html`, find the `<section class="pd__game">` block. Replace its existing content with:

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
        <p>Every particle obeys three forces each tick: (1) the base flow field, <code>sin(x·k)·cos(y·k + t·s)</code>; (2) a magnet pulling toward the cursor if you're hovering; (3) a stack of decaying burst impulses from your clicks. Particle color is HSL, keyed to the particle's own velocity — fast ones burn warm, slow ones stay cool. No noise library, no physics engine; ~180 lines of vanilla JS. Aesthetic after <a href="https://x.com/yuruyurau" target="_blank" rel="noopener">@yuruyurau</a> on X.</p>
      </details>
    </section>
```

- [ ] **Step 2: Update pitch line**

Find:

```html
    <p class="pd__pitch">6,000 particles drifting through a sine-wave flow field. Generative, not a game.</p>
```

Replace with:

```html
    <p class="pd__pitch">Drag to pull 6,000 particles through a sine-wave flow field. Click to burst. Generative, interactive, vanilla canvas.</p>
```

- [ ] **Step 3: Update 02 / Lead paragraph**

Find the `<section class="pd__section">` containing `<h2>02 / Lead</h2>` and replace its `<p>` with:

```html
      <p>A generative kinetic art piece built with nothing but <code>requestAnimationFrame</code>, <code>Math.sin</code>, <code>Math.cos</code>, a typed array of 24,000 floats, and your cursor. The earlier version drifted on its own; this one responds — particles accumulate velocity, drag toward wherever you point, and burst outward when you click. Still no Perlin noise, no physics library, no framework. ~180 lines of vanilla JS, the same architecture skeleton that runs Snake and 2048 on this site.</p>
```

- [ ] **Step 4: Update 03 / What I built bullets**

Find the `<section class="pd__section">` containing `<h2>03 / What I built</h2>` and replace its `<ul>` with:

```html
      <ul>
        <li>A <code>Float32Array</code> pool of 6,000 particles with real velocity accumulation — each tick sums the base field, a magnet force toward cursor, and any active burst impulses, then damps velocity at 0.90 per frame.</li>
        <li>Cursor as magnet: 1/r² pull clamped at an 8&nbsp;px minimum distance to avoid singularities.</li>
        <li>Click-burst queue — each click pushes an outward impulse that decays at 0.94 per frame; overlapping clicks stack into layered pressure waves.</li>
        <li>Velocity-reactive HSL palette — fast particles burn warm, slow stay cool. 16 pre-built quantized color buckets, so per-particle color doesn't mean 6,000 <code>fillStyle</code> string allocs per frame.</li>
        <li>Unified Pointer Events API for mouse / touch / pen — hover-activate on desktop, hold-activate on touch.</li>
        <li>Expanding burst rings + subtle cursor ring give visual confirmation that input registered.</li>
        <li>Mobile particle cap (2,000) + <code>prefers-reduced-motion</code> handling (800, minimal trail) preserved from the original.</li>
      </ul>
```

- [ ] **Step 5: Verify in browser**

Hard-refresh `http://localhost:5500/SITE-1101/projects/flow-field/`. Expected:

- Hint row visible below canvas: `drag to pull · click to burst · [space] pause · [r] reset`.
- Pitch text reads the new interactive version.
- Lead paragraph reads the new version.
- "What I built" lists 7 bullets matching the spec.
- Tabbing into the page from browser address bar eventually focuses the canvas (visible focus ring); Space pauses, R resets.

- [ ] **Step 6: Commit**

```bash
git add projects/flow-field/index.html
git commit -m "feat(flow): new hint row, updated pitch/lead/built copy, tabindex on canvas"
```

---

## Task 7: Empirical tuning pass

**Goal:** Open the page and play with the piece. Adjust tunables in `config.js` if any of the following feel off. This is a single commit at the end collecting all tuned values.

**Files:**
- Modify: `C:\dev\Project\assets\js\game\flow-field\config.js`

- [ ] **Step 1: Test magnet strength**

Drag cursor slowly across canvas. Particles should visibly bend toward cursor within ~60 px radius. If too weak (particles ignore cursor): raise `MAGNET_STRENGTH` to 2500. If too strong (particles rubber-band violently): lower to 1200.

- [ ] **Step 2: Test burst strength**

Click once. Expanding ring + particle push should be clearly visible but not nuclear. If explosion is underwhelming: raise `BURST_STRENGTH_INIT` to 5000. If it looks like a nuke: lower to 2000.

- [ ] **Step 3: Test burst decay**

Click 3 times rapidly at different points. Each burst should fade within ~1 second but overlap visibly during that window. If bursts die too fast: raise `BURST_DECAY` to 0.96. If they linger: lower to 0.92.

- [ ] **Step 4: Test damping**

Stop interacting and watch. Particles should settle into pure-flow motion within 2-3 seconds of no input. If they freeze too fast after cursor leaves: raise `DAMPING` to 0.93. If they take forever to calm down: lower to 0.87.

- [ ] **Step 5: Test palette range**

Drag cursor fast across canvas. Fast-moving particles should clearly shift color (warmer/brighter). If palette range is too subtle: raise `HUE_RANGE` to 120. If the fast colors are harsh: lower to 50.

- [ ] **Step 6: Test on mobile**

Open DevTools device emulator (iPhone SE 375×667). Touch + drag → particles pull. Tap → burst. No scroll when dragging on canvas. Expected: all interactions work; particle count is automatically 2000.

- [ ] **Step 7: Test reduced motion**

In DevTools → Rendering → Emulate CSS media feature prefers-reduced-motion → reduce. Refresh. Expected: particle count 800, trail nearly static. No distracting motion.

- [ ] **Step 8: Commit tuned values (if any changed)**

```bash
git add assets/js/game/flow-field/config.js
git commit -m "tune(flow): adjust magnet/burst/damping strengths by eye"
```

If no values changed, skip the commit.

---

## Task 8: Final verify + Flow Field test harness regression

**Goal:** Sanity-check everything still works. Previous tests (Snake + 2048) still pass. Flow tests still pass. Page renders cleanly.

- [ ] **Step 1: Run all test harnesses**

- `http://localhost:5500/SITE-1101/tests/_assert.js` (imported by all test pages)
- `http://localhost:5500/SITE-1101/tests/loop.test.html` → 7/7 PASS
- `http://localhost:5500/SITE-1101/tests/snake.test.html` → 33/33 PASS
- `http://localhost:5500/SITE-1101/tests/2048.test.html` → 34/34 PASS
- `http://localhost:5500/SITE-1101/tests/flow.test.html` → 10/10 PASS

Expected total: 84/84 PASS across 4 harness pages.

- [ ] **Step 2: Walk the routes that changed**

- Home: `/SITE-1101/` — featured cards still load including Flow trailer (on Home this is a separate mini-demo in `assets/js/home-demos.js`, unaffected by this redesign).
- Projects index: `/SITE-1101/projects/` — Flow Field card still links out.
- Flow Field detail: `/SITE-1101/projects/flow-field/` — full interactive experience per Task 5 Step 2 checks.

- [ ] **Step 3: Confirm removed files / patterns**

```bash
# No inline <style> in flow-field HTML
grep -n '<style>' projects/flow-field/index.html || echo "OK — no inline style"

# No setInterval in flow index.js
grep -n 'setInterval' assets/js/game/flow-field/index.js || echo "OK — no setInterval"
```

Both should print "OK".

- [ ] **Step 4: Confirm commit trail**

```bash
git log --oneline | head -10
```

Expected commits (newest first) related to this plan:
- `tune(flow): adjust magnet/burst/damping strengths by eye` (if any tuning applied)
- `feat(flow): new hint row, updated pitch/lead/built copy, tabindex on canvas`
- `feat(flow): interactive sandbox — pointer magnet + burst clicks + velocity palette + cursor/burst rings`
- `feat(flow): velocity-accumulating advect with pure computeParticleForces helper (TDD 10/10)`
- `feat(flow): add magnet/burst/damping/palette/render tunables to config`
- `refactor(flow): extract inline style to pages/flow-field.css + add .flow-hint rules`

6–7 commits for the redesign.

---

## Plan exit criteria

| Criterion | Verify via |
|--|--|
| Hovering canvas on desktop pulls particles toward cursor | Manual play |
| Clicking fires a visible burst ring + pushes particles | Manual play |
| Touch: hold to pull, tap to burst | Mobile / DevTools emulator |
| Particle color tracks speed (warm fast / cool slow) | Drag fast vs idle, observe |
| `Space` pauses; `R` re-seeds; buttons still work | Keyboard + click each |
| `prefers-reduced-motion` produces static-feeling field | DevTools emulation |
| No `fillStyle` assignment inside the particle hot loop | Read render.js |
| Inline `<style>` block removed from `projects/flow-field/index.html` | `grep '<style>'` returns empty |
| `setInterval` removed from flow index.js | `grep 'setInterval'` returns empty |
| `tests/flow.test.html` → 10/10 PASS | Browser console |
| All other test harnesses still pass | Browser consoles |

---

## Notes for the student

This plan **replaces** the Flow Field implementation entirely. It does not touch the Home featured-strip Flow trailer (`assets/js/home-demos.js`) — that stays as a simple static-feeling loop since it's a tiny preview, not the full piece. The Home trailer could optionally be rewritten to share the new interactive-style aesthetic later, but it's out of scope for this plan.

The `[STUDENT TO FILL]` pills in the "What I tried that didn't work" and "What I learned" sections remain as-is — they're rubric-required student content.

---

*End of plan. 8 tasks, ~50 steps, 6–7 commits at completion.*
