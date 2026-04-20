# SITE 1101 Portfolio — Design Spec

**Date:** 2026-04-20
**Course:** SITE 1101, Principles of Information Systems (Spring 2026)
**Deliverable:** Static personal portfolio site on GitHub Pages
**Status:** Approved by student on 2026-04-20, awaiting final spec review before implementation planning.

---

## 1. Overview and scope

The student is building a static personal portfolio on GitHub Pages for SITE 1101 Project 04. This spec consolidates the design decisions made during brainstorming and defines the contract that the implementation plan will execute against.

### 1.1 Primary goals

1. Satisfy every item on the SITE 1101 Project 04 grading rubric (100 pts base).
2. Earn the +10 pts bonus for a "nice interactive JS game".
3. Show range — three distinct playable JS games across the five project slots — without scope creep beyond the rubric.
4. Produce a codebase whose structure, discipline, and commit history credibly signal an engineering-minded first-year student.

### 1.2 Stack constraint (non-negotiable)

- HTML + CSS + vanilla JavaScript only.
- ES modules (`<script type="module">`) for code organization; no bundler, no build step, no framework.
- Self-hosted fonts, relative asset paths.
- GitHub Pages hosting at `https://<user>.github.io/SITE-1101` (project site, root preserved for future use).

### 1.3 Design direction

- **Preset (CLAUDE.md §2.4):** Tokyo Grid.
- **Accent (CLAUDE.md §3):** Teal `#1E8A8A`.
- **Display typeface (CLAUDE.md §4.1):** Fraunces 700, optical size 144.
- **Body typeface:** Inter 400/500.
- **Mono typeface:** JetBrains Mono 400.
- **Japanese-craft naming theme (CLAUDE.md §A.4.1):** Retained for the three game projects (Neon Snake, 2048 Origami, Flow Field).
- **Dark mode parity:** `prefers-color-scheme` at baseline, zero extra UI.
- **Bilingual EN/JA metadata tags:** Dropped — adds complexity without rubric lift.

### 1.4 Project slot layout (per PDF rubric, literal naming on P2/P3)

| Slot | Title | Type | Artifact |
|------|---------------------------|------------|---------------------------------------|
| P1   | Neon Snake                | Game       | Playable canvas game + project page   |
| P2   | Hour of Code              | Coursework | Project page, student-supplied content |
| P3   | Robotics                  | Coursework | Project page, student-supplied content |
| P4   | 2048 Origami              | Game       | Playable DOM/CSS Grid game + project page |
| P5   | Flow Field                | Game       | Playable generative canvas art + project page |

Rationale: P2 and P3 keep literal rubric names (zero interpretation risk). Three games (P1, P4, P5) provide breadth of mechanics — tick grid, tile puzzle, generative art — while reusing a shared architecture.

### 1.5 Out of scope for v1 (CLAUDE.md §20)

Blog with RSS, CMS, server-side anything, analytics, internationalization, comments or chat integrations, service workers, A/B testing, feature flags, resume page, contact page, standalone `/game/` route.

---

## 2. Information architecture

### 2.1 Route map

```
/                                   Home
/about/                             About
/projects/                          Projects index
/projects/snake/                    P1 Neon Snake detail + game
/projects/hour-of-code/             P2 Hour of Code detail
/projects/robotics/                 P3 Robotics detail
/projects/2048/                     P4 2048 Origami detail + game
/projects/flow-field/               P5 Flow Field detail + generative art
```

Eight URLs total. Every route corresponds to an `index.html` inside a named folder (clean URLs without `.html` extension).

### 2.2 File tree

```
/
├── index.html                              Home
├── 404.html                                Custom 404 page
├── about/index.html                        About
├── projects/
│   ├── index.html                          Projects index
│   ├── snake/index.html                    P1 detail + playable game
│   ├── hour-of-code/index.html             P2 detail
│   ├── robotics/index.html                 P3 detail
│   ├── 2048/index.html                     P4 detail + playable game
│   └── flow-field/index.html               P5 detail + generative art
│
├── assets/
│   ├── css/
│   │   ├── reset.css                       Load order 1
│   │   ├── tokens.css                      Load order 2 — colors, type scale, spacing, motion
│   │   ├── base.css                        Load order 3 — element defaults, layout primitives
│   │   ├── components/                     Load order 4
│   │   │   ├── nav.css
│   │   │   ├── footer.css
│   │   │   ├── button.css
│   │   │   ├── card.css
│   │   │   └── hero.css
│   │   └── pages/                          Load order 5
│   │       ├── home.css
│   │       ├── about.css
│   │       ├── projects.css
│   │       └── project-detail.css
│   │
│   ├── js/
│   │   ├── nav.js                          Mobile hamburger + active-link highlighting
│   │   ├── reveal.js                       IntersectionObserver scroll fades
│   │   └── game/
│   │       ├── shared/
│   │       │   ├── loop.js                 Fixed-timestep accumulator
│   │       │   └── input.js                Keyboard + pointer + swipe + action enum
│   │       ├── snake/
│   │       │   ├── index.js                Entry point, wires modules
│   │       │   ├── state.js                Pure reducer
│   │       │   ├── render.js               Canvas drawing
│   │       │   └── config.js               Tunables
│   │       ├── 2048/
│   │       │   ├── index.js
│   │       │   ├── state.js                Merge reducer (moveLeft + rotate)
│   │       │   ├── render.js               DOM/CSS Grid renderer
│   │       │   └── config.js
│   │       └── flow-field/
│   │           ├── index.js
│   │           ├── particles.js            Float32Array pool
│   │           ├── render.js               Canvas additive blend
│   │           └── config.js
│   │
│   ├── img/
│   │   ├── source/                         Gitignored raw originals
│   │   ├── profile/                        Profile photo + fallback OG
│   │   ├── projects/
│   │   │   ├── snake/
│   │   │   ├── hour-of-code/               Student-supplied
│   │   │   ├── robotics/                   Student-supplied
│   │   │   ├── 2048/
│   │   │   └── flow-field/
│   │   └── og/                             1200×630 OG images per page
│   ├── fonts/                              Self-hosted Fraunces, Inter, JetBrains Mono (Latin subset)
│   └── files/                              Empty placeholder for future static assets
│
├── docs/
│   ├── ai-chat-log.md                      Rubric-critical; appended every session
│   ├── design-reference.png                Rubric-required; chosen design inspiration
│   └── superpowers/
│       └── specs/
│           └── 2026-04-20-site1101-portfolio-design.md   This document
│
├── .gitignore
├── README.md
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── favicon.ico
├── apple-touch-icon.png
└── CLAUDE.md                               Living contract; already present
```

### 2.3 Global chrome

**Navigation bar (every page):**
Sticky top, semi-opaque with `backdrop-filter: blur(12px)`. Layout left-to-right: wordmark → `Home` → `About` → `Projects` → GitHub icon → Codecademy icon. On mobile collapses to a hamburger opening a `<details>` slide-down.

**Footer (every page):**
Four columns on desktop, stacked on mobile. Columns: (1) wordmark plus tagline, (2) Home/About/Projects links, (3) GitHub and Codecademy icons plus "Last pushed: YYYY-MM-DD" stamp, (4) colophon reading "Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch."

**Skip link:**
First focusable element on every page. Hidden until focused, jumps to `#main`.

### 2.4 Student-content placeholders

Every location requiring student-supplied data is marked `[BRACKETED]` in HTML/copy. The student replaces these pre-ship. Key placeholders:
- `[NAME]`, `[PROGRAM]`, `[UNIVERSITY]`, `[CITY]`, `[GITHUB_USERNAME]`, `[CODECADEMY_URL]`
- `[PROFILE_PHOTO_PATH]` (grayscale square placeholder until supplied)
- P2 Hour of Code: `[TITLE]`, `[DATE]`, `[STACK]`, `[LEAD]`, `[BULLETS]`, `[GALLERY_IMAGES]`
- P3 Robotics: same placeholder set as P2
- "What I tried that didn't work" + "What I learned" bullet lists on every project detail page

---

## 3. Design system

### 3.1 Color tokens (`assets/css/tokens.css`)

```css
:root {
  --bg:           #FAFAF7;
  --bg-elevated:  #FFFFFF;
  --ink:          #111111;
  --ink-muted:    #4A4A48;
  --ink-subtle:   #8A8A85;
  --rule:         #E7E4DC;

  --accent:       #1E8A8A;
  --accent-soft:  #DCECEC;
  --accent-ink:   #FFFFFF;

  --focus:        #1E5FD6;
  --danger:       #B4321E;

  --accent-snake: #1E8A8A;
  --accent-2048:  #D69A2E;
  --accent-flow:  #8A6FD6;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg:          #111114;
    --bg-elevated: #17171B;
    --ink:         #F2F0EA;
    --ink-muted:   #B5B2AA;
    --ink-subtle:  #6E6B63;
    --rule:        #2A2A2F;
    --accent:      #3FB5B5;
    --accent-soft: #0F2A2A;
  }
}
```

Per-game accent overrides are scoped by body class on each project detail page (e.g., `.page-2048 { --accent: var(--accent-2048); }`). This flips every button, focus ring, and hover state in that page with a single cascaded override — no duplicate component styles.

### 3.2 Type scale and fonts (`assets/css/tokens.css`)

```css
:root {
  --step--1: clamp(0.83rem, 0.80rem + 0.20vw, 0.94rem);
  --step-0:  clamp(1.00rem, 0.95rem + 0.30vw, 1.13rem);
  --step-1:  clamp(1.25rem, 1.18rem + 0.40vw, 1.41rem);
  --step-2:  clamp(1.56rem, 1.46rem + 0.60vw, 1.76rem);
  --step-3:  clamp(1.95rem, 1.80rem + 0.90vw, 2.20rem);
  --step-4:  clamp(2.44rem, 2.22rem + 1.30vw, 2.75rem);
  --step-5:  clamp(3.05rem, 2.74rem + 1.90vw, 3.43rem);
  --step-6:  clamp(3.81rem, 3.38rem + 2.60vw, 4.29rem);

  --font-display: "Fraunces", Georgia, serif;
  --font-body:    "Inter", system-ui, -apple-system, sans-serif;
  --font-mono:    "JetBrains Mono", ui-monospace, "SF Mono", monospace;

  --lh-tight:   1.1;
  --lh-body:    1.6;
  --ls-display: -0.02em;
  --ls-mono:    0.08em;
}
```

**Typography rules (enforced in `base.css`):**
- Body width capped at `max-width: 68ch` on prose columns.
- Display line-height `1.1–1.2`, body `1.6`.
- `hanging-punctuation: first last` on `<body>`.
- `font-feature-settings: "tnum"` on tables and date strings.
- Mono metadata labels: uppercase with `letter-spacing: var(--ls-mono)` at `var(--step--1)` size.
- No justified text anywhere.

### 3.3 Spacing, radius, shadow (`assets/css/tokens.css`)

```css
:root {
  --s-1: 0.25rem; --s-2: 0.5rem;  --s-3: 0.75rem; --s-4: 1rem;
  --s-5: 1.5rem;  --s-6: 2rem;    --s-7: 3rem;    --s-8: 4rem;
  --s-section: clamp(3rem, 6vw, 6rem);

  --container:        1280px;
  --container-narrow: 68ch;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;

  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.04);
  --shadow-md: 0 4px 12px rgb(0 0 0 / 0.08);
  --shadow-lg: 0 16px 40px rgb(0 0 0 / 0.12);
}
```

### 3.4 Motion tokens and reduced-motion

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-sm: 180ms;
  --dur-md: 360ms;
  --dur-lg: 600ms;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 3.5 Tokyo Grid signature moves

- **Numbered section labels:** mono uppercase tags such as `01 / PROJECTS`, `02 / ABOUT`, sized `var(--step--1)` with `color: var(--ink-subtle)`, positioned top-left of each section band.
- **Rule lines:** `1px solid var(--rule)` between section bands for Japanese editorial rhythm.
- **Vertical gutter numbers:** `01 / 05`, `02 / 05`, etc. on each project card in the Projects index.
- **Dense-airy balance:** information density comes from mono metadata rows; breathing room comes from generous `--s-section` vertical rhythm.

---

## 4. Page templates

### 4.1 Home (`/`)

Hero above the fold: mono section label `01 / INTRO`, editorial headline in Fraunces at `--step-6`, profile photo as square with `border-radius: var(--radius-md)` (not circle), lead paragraph at `--step-1`, primary teal CTA `See projects →`, secondary animated-underline link `Read about me`. Hero height `min(88vh, 760px)` — never exactly `100vh`, so a slice of the next section peeks below.

Featured section `02 / FEATURED` shows three project cards (P1, P4, P5 by default — games sell the portfolio), followed by a `View all projects →` link to the index.

Forbidden: "Welcome to my website", typewriter animations, full-screen autoplay video, cursor-follow glow, stock hero imagery.

### 4.2 About (`/about/`)

Three Dimensions framework (CLAUDE.md §7.2):
- `01 / ABOUT` — lede paragraph.
- `02 / ACADEMIC` — program, current courses, areas of interest, activities beyond this course.
- `03 / TECHNICAL` — stack, tools, current learning focus.
- `04 / PERSONAL` — non-work life, ties back to brand voice.
- `05 / LINKS` — GitHub and Codecademy profile links.

All bracketed content replaced by the student pre-ship.

### 4.3 Projects index (`/projects/`)

Five-card grid using `grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));` — self-responsive at 1 / 2 / 3 columns without media queries.

Each card is an `<article>` with `<h3>`, containing:
- Cover image `aspect-ratio: 3/2`, `loading="lazy"`, `decoding="async"`, explicit `width`/`height` attributes.
- Mono project number `01 / 05` top-left.
- Title at `--step-2` in Fraunces.
- ~20-word description.
- Tag row (mono, uppercase, `+0.08em` letter-spacing).
- Hover state: image `transform: scale(1.03)` over `var(--dur-lg) var(--ease-out)`, gated behind `@media (hover: hover)`.
- Whole-card link via wrapping `<a>` for single focus target.

### 4.4 Project detail — Build / Broke / Learned

The `/projects/<slug>/index.html` template (CLAUDE.md §7.4 + §A.6):

1. Mono section label `01 / PROJECT · <TITLE>`.
2. H1 title plus one-sentence pitch.
3. Mono metadata row: `DATE YYYY-MM · STACK … · ROLE solo`.
4. For game projects: centered canvas (or DOM board for 2048) at fixed logical size (480–512 px), CSS-scaled via `max-width: 100%`; on-screen D-pad + Pause + Reset buttons; Score and Best HUD; collapsible `<details> How to play` block.
5. For coursework projects (P2, P3): hero image in place of canvas, same surrounding structure.
6. `02 / LEAD` — ~60-word paragraph on what it is and why.
7. `03 / WHAT I BUILT` — 3-5 bullets on outcomes.
8. `04 / WHAT I TRIED THAT DIDN'T WORK` — 2-3 honest bullets. This is the differentiator vs. 90% of student portfolios.
9. `05 / WHAT I LEARNED` — 2-3 bullets.
10. `06 / GALLERY` — 2-5 images, lazy-loaded, `<picture>` avif→webp→jpg fallback chain.
11. `07 / LINKS` — GitHub source link + `Back to projects →`.

### 4.5 Responsive baseline (every template)

- Mobile-first CSS; only `min-width` media queries.
- Fluid type and spacing via `clamp()`.
- Tap targets minimum 44×44 px.
- Canvas elements: `max-width: 100%; height: auto; touch-action: none`.
- iOS safe-area padding: `padding-inline: max(var(--s-4), env(safe-area-inset-left))`.
- Breakpoint ladder: xs 0–479, sm 480–767, md 768–1023, lg 1024–1439, xl 1440+ (CLAUDE.md §9.1).

---

## 5. Game architecture

### 5.1 Shared skeleton

Every game uses the same five-file structure (per CLAUDE.md §A.6):

| File          | Responsibility                                          |
|---------------|---------------------------------------------------------|
| `index.js`    | Wire input + loop + state + render. ~15 lines.          |
| `state.js`    | Pure `(state, action) → state` reducer. No I/O.         |
| `render.js`   | Read state, draw. No logic. No state mutation.          |
| `config.js`   | All tunables. No logic. No magic numbers elsewhere.     |
| `loop.js`*    | Shared fixed-timestep module in `game/shared/loop.js`.  |

(*Flow Field uses a bare `requestAnimationFrame` with variable timestep — generative art exception per CLAUDE.md §B.2. It does not import `loop.js`.)

### 5.2 Shared loop module (`game/shared/loop.js`)

Fixed-timestep accumulator (CLAUDE.md §B.2):

```js
export function createLoop({ update, render, tickHz = 60, maxFrameMs = 250 }) {
  // returns { start(), stop(), toggle() }
  // - update(dtSeconds): called at fixed rate, dt in seconds
  // - render(alpha): called per rAF, alpha ∈ [0,1) for interpolation
  // - delta clamped to maxFrameMs — safe tab-blur resume
}
```

Used by Snake at `tickHz: 10`; 2048 is event-driven and only uses this if tile-tween interpolation is added later.

### 5.3 Shared input module (`game/shared/input.js`)

Unified action stream (CLAUDE.md §B.3):

```js
export function createInput(target = window) {
  // returns { has(action), consume(action) }
  // actions: "up" | "down" | "left" | "right" | "confirm" | "pause"
  // keyboard: e.code via KEYMAP (physical keys, layout-independent)
  // touch:    data-action="up" buttons via pointerdown/up/cancel
  // swipe:    pointerdown start + pointerup end, 20px threshold (2048)
}
```

### 5.4 State shape discipline

Every game's state is a single plain object. The `status` field is an enumerated finite state machine (`"idle" | "playing" | "paused" | "over"` for Snake; analogous for others). Reducers are pure — no `Date.now()`, no `Math.random()` (inject an RNG parameter instead). This enables unit tests and seeded replays.

### 5.5 Render layer swappability

P1 Snake and P5 Flow Field use HTML Canvas. P4 2048 uses DOM + CSS Grid. Both consume identically-shaped state from their reducers. This proves the architecture is not canvas-coupled — the render layer is a pluggable concern. The grader reading `git log` and the `render.js` file pair sees the discipline immediately.

### 5.6 Cross-cutting rules (every game)

- DPR-aware canvas setup; cap DPR at 2 for fillrate.
- `ResizeObserver` on canvas for rotation/resize.
- Pause-on-blur via `document.addEventListener("visibilitychange", ...)`.
- High scores persisted to `localStorage` with game-namespaced keys (`snake:hiscore`, `2048:hiscore`, `flow:settings`).
- `aria-live="polite"` region per game announces game-over and high-score milestones (throttled to avoid spam).
- `prefers-reduced-motion` honored — skip shake, pulse, particle bursts; keep gameplay intact.
- `touch-action: none` on canvas elements.
- Canvas `tabIndex=0` with visible focus ring on keyboard focus.
- JSDoc types on public APIs; no TypeScript build.
- File length cap 200 lines, function length cap 30 lines, nesting cap 3 levels.

---

## 6. Per-game specifics

### 6.1 P1 Neon Snake

**State:**
```js
{
  cols, rows,
  snake: [{x, y}, ...],
  dir: {x, y},
  pendingDir,
  food: {x, y},
  score,
  hiscore,
  status: "idle" | "playing" | "paused" | "over"
}
```

**Tunables:**
- `cols: 20, rows: 20, cellPx: 24` — 480×480 logical canvas.
- `tickHz: 10` starting, increments +0.5 per 5 pellets, cap at 18.
- Colors: snake teal, food warm, bg off-white, grid rule.

**Mechanics:**
- `pendingDir` buffered on input; applied at next tick — prevents self-collision from double-tap reversal.
- Food spawns on any empty cell (filter grid, pick uniform random).
- Wall collision → game over. Self-collision → game over.
- Growth: +1 segment per food, +10 score.

**Polish:**
- WebAudio `OscillatorNode` SFX: 80Hz short sine on pellet, 220→110Hz sweep on game over.
- 120ms screen shake on game over (skipped under reduced-motion).
- 400ms accent pulse on new-high-score event.

**Copy:**
- Pitch: "Grid-tick arcade. Eat, grow, don't hit yourself."
- Controls hint: "Arrows or WASD. Swipe on touch."

### 6.2 P4 2048 Origami

**State:**
```js
{
  board: Array(16),         // flat, indexed r*4 + c; 0 or power-of-2
  score,
  hiscore,
  status,
  lastMove,
  spawning: {index, value}  // for spawn animation
}
```

**Tunables:**
- `size: 4`, `winTile: 2048` (show "You win" overlay, allow continue).
- `tileColors`: mapped by value, warm palette (cream → ochre → burnt sienna) — origami-paper read.
- `tween: 140ms var(--ease-out)` on tile movement.
- `spawnProbs: { 2: 0.9, 4: 0.1 }`.

**Reducer (move):**
1. Rotate board to canonical orientation (0°/90°/180°/270° based on dir).
2. Call `moveLeft(board)`: slide non-zeros left, merge adjacent equal pairs once, slide remaining zeros right.
3. Rotate back.
4. Spawn new tile at random empty cell.
5. Check win condition (any 2048 tile) and game-over condition (no moves available).

**Render:**
- DOM: 16 absolutely-positioned `<div class="tile">` inside a CSS Grid container.
- Movement: `transform: translate(...)` with CSS `transition`.
- Merge animation: `scale 1 → 1.08 → 1` pulse, 120ms.
- Spawn animation: `scale 0 → 1` + `opacity 0 → 1`, 140ms.

**Polish:**
- No timer, no pressure — contemplative feel matches naming theme.

**Copy:**
- Pitch: "Tile puzzle. Merge pairs, reach 2048."
- Controls hint: "Arrows, WASD, or swipe."

### 6.3 P5 Flow Field

**State:**
```js
{
  particles: Float32Array(PARTICLE_COUNT * 4),   // x, y, vx, vy interleaved
  t: 0,
  settings: { density, speed, hueShift, trail }  // user-tunable, persisted
}
```

**Tunables:**
- `PARTICLE_COUNT`: desktop 6000, mobile 2000 (detect via `navigator.hardwareConcurrency < 8`).
- `FADE_ALPHA: 0.06` — trail length.
- `FLOW_SCALE: 0.008` — noise frequency.
- `SPEED: 1.2` px/frame.
- `HUE_BASE: 280` (lavender), `HUE_RANGE: 60` (sweep through blues).

**Field function (no Perlin):**
```js
angleAt(x, y, t) = Math.sin(x * FLOW_SCALE) * Math.cos(y * FLOW_SCALE + t * 0.3) * (Math.PI * 2);
```

**Render per frame:**
1. `ctx.fillStyle = "rgba(17,17,20, FADE_ALPHA)"; ctx.fillRect(0,0,W,H)` — fade, no clear.
2. `ctx.globalCompositeOperation = "lighter"` — additive blend.
3. For each particle: advect by field angle, wrap on edges, draw 2×2 rect with HSL color based on `t + hueShift`.

**UI (optional collapsible panel):**
- Sliders for `density`, `speed`, `trail`, `hueShift`.
- Settings persisted to `localStorage` under `flow:settings`.

**Polish:**
- Pause freezes `t` without resetting — resume is seamless.
- Status machine: only `"running" | "paused"` (no win/lose).
- Reduced-motion: halve particle count, near-zero trail (static-feeling).

**Copy:**
- Pitch: "Generative kinetic art — 6,000 particles drift through a sine-wave flow field."
- Credits row: "Aesthetic after @yuruyurau on X and the tsubuyaki-processing community."

### 6.4 P2 Hour of Code and P3 Robotics (coursework)

Same Build/Broke/Learned project-detail skeleton as the games, with no canvas/HUD/how-to-play block. Placeholder content throughout for student to fill:

- `[PROJECT TITLE]`
- `[ONE-SENTENCE PITCH]`
- `[DATE YYYY-MM]`, `[STACK]`, `[ROLE]`
- `[~60-WORD LEAD]`
- `[3-5 WHAT-I-BUILT BULLETS]`
- `[2-3 WHAT-DIDN'T-WORK BULLETS]`
- `[2-3 WHAT-I-LEARNED BULLETS]`
- `[GALLERY IMAGES]`
- `[LINKS]`

If the student did not complete a Robotics activity, `docs/PROJECT.md` documents the swap and the P3 slot is replaced with an alternate coursework artifact (flagged for decision during implementation).

---

## 7. Accessibility, performance, SEO

### 7.1 Accessibility (WCAG 2.2 AA target)

**Global:**
- Semantic landmarks: one `<h1>` per page, `<header><nav>`, `<main id="main">`, `<footer>`.
- Skip link as first focusable element on every page.
- Focus styling: `outline: 2px solid var(--focus); outline-offset: 2px`; never remove outline without replacement.
- All images carry meaningful `alt` (or `alt=""` for decorative).
- Body text contrast ≥ 4.5:1; small text targets AAA where possible.
- Keyboard-only nav verified on every page before ship.
- `prefers-reduced-motion` enforced globally via `tokens.css`.

**Games-specific:**
- Canvas elements carry `tabIndex=0` with visible focus ring.
- `<div aria-live="polite" class="sr-only">` beside each game canvas announces game-over and new-high milestones, throttled.
- Pause-on-blur via `visibilitychange`.
- No color-only signaling: Snake head distinct shape; 2048 tiles carry numerals, not just colors.
- Audio optional, muted by default, unlocked on first user gesture. Every audio cue has visual feedback.
- `touch-action: none` on canvas.
- On-screen D-pad buttons have `aria-label`s.

### 7.2 Performance budget

**Targets (mobile mid-range Android on 4G):**
- LCP < 2.0s, CLS < 0.05, INP < 200ms.
- Total JS < 40 KB uncompressed (static site cap).
- Total CSS < 30 KB.
- Largest single image < 250 KB.
- Page weight (initial load, incl. fonts) < 800 KB.

**Image pipeline:**
- Sources in `assets/img/source/` (gitignored).
- Delivered in triple format per size: `.avif`, `.webp`, `.jpg` at widths 400, 800, 1600.
- `<picture>` tag with avif → webp → jpg fallback, `srcset` + `sizes`.
- Hero image only: `loading="eager"` + `<link rel="preload" as="image" imagesrcset="..." imagesizes="...">` in `<head>`.
- All other images: `loading="lazy"`, `decoding="async"`.
- Every `<img>` has explicit `width` + `height` — zero CLS.
- Tooling: `cwebp -q 82`, `avifenc --min 30 --max 40`, or Squoosh CLI.

**Font pipeline:**
- Self-hosted in `assets/fonts/`, Latin-subset only (≈60% size savings).
- `font-display: swap` on every `@font-face`.
- Preload exactly one weight above the fold (Fraunces 700).

**JS loading:**
- `<script type="module" defer>` at end of `<body>`.
- Page-local JS only on pages that need it (game pages). No global bundle.
- Zero third-party scripts.

**Canvas performance:**
- Integer pixel coords.
- DPR capped at 2.
- `willReadFrequently: false` on `getContext("2d")`.
- Batch `fillStyle` changes; sort draws by color.
- Object pooling and `Float32Array` for particle data.

**Per-commit verification:**
- Lighthouse mobile on every layout-touching commit: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Test matrix (CLAUDE.md §9.3): iPhone SE 375×667, iPhone 14 Pro 393×852, iPad 768×1024, MacBook Air 13" 1280×800, 1440p desktop, iPad rotation change, desktop at 200% text zoom.

### 7.3 SEO and metadata

**Per-page `<head>` template:**
```html
<title>[PAGE] — [NAME]</title>
<meta name="description" content="[~155 char page-specific summary]">
<link rel="canonical" href="https://[user].github.io/SITE-1101/[path]/">

<meta property="og:title" content="[PAGE] — [NAME]">
<meta property="og:description" content="...">
<meta property="og:image" content="/assets/img/og/[slug].jpg">
<meta property="og:type" content="website">
<meta property="og:url" content="https://[user].github.io/SITE-1101/[path]/">

<meta name="twitter:card" content="summary_large_image">

<meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">
```

**Root artifacts:**
- `favicon.svg` (theme-aware), `favicon.ico` (legacy), `apple-touch-icon.png` (180×180).
- `sitemap.xml` — hand-written, 8 URLs.
- `robots.txt` — allow all, reference sitemap.
- `404.html` — custom, Tokyo Grid styled, back-to-home CTA.
- OG images at 1200×630 per page where possible (game screenshots double as OG).

---

## 8. Build and commit plan

Build order: vertical slice first (CLAUDE.md §A.10 step 5). Ship Home + P1 Snake end-to-end before touching other pages.

### Phase 0 — Repo init (session 1, ~30 min)

Commits:
- `chore(repo): initialize repository`
- `chore(pages): enable github pages, verify URL loads`

First deploy is a one-word `Hello` in `index.html`. Proves hosting pipeline works before any real code exists. Unlocks: repo URL + Pages URL — avoids -50/-25 rubric floor immediately.

### Phase 1 — Scaffold and design system (session 1–2, ~3 hrs)

Commits:
- `chore(repo): scaffold file tree, .gitignore`
- `feat(css): add reset, tokens, base (tokyo grid system)`
- `feat(fonts): self-host fraunces, inter, jetbrains mono (latin subset)`
- `docs(chat): add ai-chat-log session 1`
- `docs(design): add design reference image`

Unlocks: design reference rubric item.

### Phase 2 — Global components (session 2, ~2 hrs)

Commits:
- `feat(nav): add sticky nav with github + codecademy icons`
- `feat(footer): add 4-col footer with colophon + last-pushed stamp`
- `feat(a11y): add skip link, focus styles`

Unlocks: nav + footer + GitHub + Codecademy icon rubric items across all pages at once.

### Phase 3 — Home page end-to-end (session 3, ~3 hrs)

Commits:
- `feat(home): scaffold hero + featured strip (tokyo grid)`
- `feat(home): wire reveal on scroll, focus management`
- `perf(images): hero avif+webp+jpg pipeline + preload`
- `feat(seo): per-page title, description, canonical, og tags`
- `docs(readme): write project overview per claude.md §16`

Unlocks: Home page + README + visible multi-commit trail.

### Phase 4 — P1 Neon Snake end-to-end (session 4–5, ~5 hrs)

Commits (CLAUDE.md §B.11 pattern):
- `feat(snake): scaffold canvas + empty loop (shared/loop.js)`
- `feat(snake): fixed-timestep loop with pause-on-blur`
- `feat(snake): input abstraction (shared/input.js) — keyboard + touch`
- `feat(snake): state reducer — grow, turn, collide, pendingDir buffer`
- `feat(snake): canvas renderer — integer coords, dpr-aware`
- `feat(snake): score + high score via localStorage`
- `feat(snake): start / pause / game-over screens`
- `a11y(snake): focus canvas, aria-live score, reduced-motion`
- `polish(snake): oscillator sfx + shake on game over`
- `docs(snake): write build/broke/learned project page`

Unlocks: +10 game bonus + first full project card.

### Phase 5 — About and Projects index (session 6, ~2 hrs)

Commits:
- `feat(about): three-dimensions framework, placeholder bio`
- `feat(projects): card grid index with 5 tiles`
- `feat(projects-hoc): stub page, placeholder content`
- `feat(projects-robotics): stub page, placeholder content`

Unlocks: About page + Projects index + P1/P2/P3 cards with title/desc/image — entire rubric baseline landed after this phase.

### Phase 6 — P4 2048 (session 7, ~4 hrs)

Commits:
- `feat(2048): dom/css grid board scaffold (render-layer swap)`
- `feat(2048): moveLeft reducer + rotate trick`
- `feat(2048): swipe input via pointerdown/up threshold`
- `feat(2048): tile spawn, merge pulse, tween animations`
- `feat(2048): score + hiscore + you-win overlay`
- `a11y(2048): keyboard nav, aria-live score`
- `docs(2048): build/broke/learned page`

### Phase 7 — P5 Flow Field (session 8, ~4 hrs)

Commits:
- `feat(flow): canvas setup + float32array particle pool`
- `feat(flow): sine/cos flow field + advection`
- `feat(flow): additive blend trail + hsl color sweep`
- `feat(flow): user controls — density, speed, trail, hue (localStorage)`
- `perf(flow): cap particle count on mobile via hardwareConcurrency`
- `a11y(flow): pause-on-blur, reduced-motion halves count`
- `docs(flow): build/broke/learned page`

### Phase 8 — Final pass (session 9, ~3 hrs)

Commits:
- `perf(site): compress all images, verify lighthouse targets`
- `a11y(site): keyboard walk-through pass, contrast audit`
- `seo(site): sitemap, robots, 404, favicon set`
- `docs(chat): append final session, verify no summaries`
- `chore(release): v1.0 — submission-ready`

### Commit count

Phases 0–8 produce approximately 40 commits. Rubric requires "multiple commits showing progress". Target is ≥ 15; planned delivery far exceeds.

### Stop conditions

- If < 48 hours before deadline and P1 + About + Projects are shippable: freeze scope. Ship P4/P5 as placeholder cards.
- If P4 done but P5 blocked: ship P5 as "coming soon" card in Projects index; keep its route unlinked until complete.

### AI chat log discipline (rubric −25 pts if missed)

- End of every session: export Cursor/VSCode chat into `docs/ai-chat-log.md` under a new `## Session — YYYY-MM-DD` heading.
- Never overwrite — always append.
- Never summarize — raw conversation required.
- On agent rotation mid-session: switch agents, note the switch in the log, continue.
- Commit the chat log alongside the code from that session so diffs align.

---

## 9. Pre-submission checklist (CLAUDE.md §A.9)

| Rubric item                                           | Verified via                                        |
|--------------------------------------------------------|------------------------------------------------------|
| Repo public and has code                               | GitHub repository settings                           |
| AI chat markdown file complete and relevant            | Session headings and line count in `docs/ai-chat-log.md` |
| GitHub Pages URL resolves                              | `curl` + browser check on all 8 URLs                 |
| Interactive JS game (+10 bonus)                        | `/projects/snake/` playable on mobile and desktop    |
| Design image exists and site follows it                | Side-by-side comparison vs. `docs/design-reference.png` |
| Home page exists with student info + photo             | `/index.html` URL walkthrough                        |
| About page exists                                      | `/about/index.html` URL walkthrough                  |
| Projects page with P1 + P2 + P3 (title, desc, image)   | `/projects/index.html` + 3 detail pages              |
| No major design issues                                 | §9.3 test matrix pass                                |
| Nav and footer on every page                           | `grep` 8 HTML files for `<nav>` and `<footer>`       |
| GitHub + Codecademy icons                              | `grep` for both icon SVGs in nav and footer          |
| Multiple commits + README                              | `git log --oneline \| wc -l` ≥ 15; README matches §16 |
| Clean modular code                                     | File tree matches §14                                |
| Responsive                                             | Lighthouse mobile + §9.3 test matrix                 |

---

## 10. Open questions and placeholders

Items requiring student input before v1 ship:

1. Student name, program, university, home city.
2. Profile photo (path or upload); grayscale square placeholder used in the meantime.
3. GitHub username + repository name (default `SITE-1101`).
4. Codecademy profile URL.
5. Hour of Code exercise — title, date, stack, ~60-word lead, 3–5 what-I-built bullets, 2–3 what-didn't-work bullets, 2–3 what-I-learned bullets, 2–5 gallery images.
6. Robotics activity — same placeholder set as Hour of Code, or confirmation to swap slot for alternate coursework.
7. "What I tried that didn't work" + "What I learned" bullets for each game project.
8. Hour of Code link (if public).
9. Repository visibility confirmed public.

Items deferred to `docs/PROJECT.md` if project-specific overrides emerge later:

- Any CLAUDE.md rule the student wants to override for this specific project.
- P3 Robotics swap details if not completed.

---

## 11. Success criteria

This design is considered implementation-ready when all of the following hold:

- [ ] Every CLAUDE.md §A.9 rubric row maps to a concrete deliverable in §8 of this spec.
- [ ] File tree in §2.2 is unambiguous and matches CLAUDE.md §14 structure.
- [ ] Design tokens in §3 cover every visual decision required by the page templates in §4.
- [ ] Game architecture in §5 covers loop, input, state, render, config concerns without leaving implementation choices ambiguous.
- [ ] Per-game specifics in §6 define the state shape and tunables precisely enough that `state.js` and `config.js` can be written from this spec alone.
- [ ] Placeholders in §10 are explicit about what the student must supply; nothing fabricated.
- [ ] Commit plan in §8 shows a credible path to ≥ 15 commits with rubric coverage landing in Phase 5 at latest.

---

*End of spec. Handoff to `writing-plans` skill after student review.*
