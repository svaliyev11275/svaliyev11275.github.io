# SITE 1101 Portfolio — P1 Snake + Projects Baseline Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship P1 Neon Snake end-to-end (playable canvas game with mobile D-pad, score, high-score, pause, game-over, SFX, full Build/Broke/Learned project page) plus the About page (Three Dimensions framework) plus the full Projects index (5-card grid) plus P2 Hour of Code and P3 Robotics stub detail pages with placeholder content. This is Plan 2 of 3, covering spec Phases 4–5.

**Architecture:** Pure-reducer state for Snake (`(state, action) → state`); fixed-timestep accumulator loop in `assets/js/game/shared/loop.js`; unified action stream via `assets/js/game/shared/input.js` (keyboard + touch + on-screen D-pad). Render layer is canvas 2D, integer pixel coords, DPR-capped at 2. All games share the `loop` + `input` modules; `state` + `render` + `config` are per-game. Tests are browser-based — `tests/<game>.test.html` loads reducer + a tiny `_assert.js` helper, logs PASS/FAIL to console. Zero test-runner install.

**Tech Stack:** Vanilla ES modules, HTML Canvas 2D API, Web Audio API (OscillatorNode for SFX), IntersectionObserver / ResizeObserver, `localStorage` for high scores. No frameworks, no bundler, no build step. Reuses Plan 1 design system (`tokens.css`, `base.css`, `components/*`, fonts).

**Reference documents:**
- Spec: `docs/superpowers/specs/2026-04-20-site1101-portfolio-design.md`
- Plan 1 (foundation): `docs/superpowers/plans/2026-04-20-site1101-foundation-and-home.md`
- Architecture source of truth: `C:\dev\Project\CLAUDE.md` (Appendix A + Appendix B)

---

## Pre-flight

Before Task 1, confirm:
- Plan 1 fully merged on `main` (`git log --oneline | head -1` shows `c42702f` or later).
- Local server still works: `python -m http.server 5500` from `C:\dev`, browse `http://localhost:5500/SITE-1101/`. (The directory junction created during Plan 1 verification is still in place.)
- Working on `main` branch; no uncommitted changes (`git status` clean except for the unrelated PDF).

---

## TDD adaptation for static-site games

Vanilla site has no test runner installed. Plan adds one shared test harness file and a per-game test page:

- **`tests/_assert.js`** — micro-assert helper, ~20 lines, exports `assert(cond, msg)` which `console.log("PASS", msg)` or `console.error("FAIL", msg)`.
- **`tests/<game>.test.html`** — minimal HTML that imports the game's `state.js` plus assertions, runs in any browser. Engineer opens in browser, watches console.

Workflow per TDD cycle:
1. Add an assertion to `tests/<game>.test.html`.
2. Open the test page in the browser. Verify FAIL (red) in console.
3. Implement minimal code in `state.js`.
4. Refresh test page. Verify PASS (green) in console.
5. Commit.

Tests are checked into git but not deployed (the `tests/` folder is fine to leave public — no secrets, just adds discoverability for graders to see test discipline).

---

## File structure (new files this plan creates)

```
assets/css/pages/
  ├── about.css                          About page-specific layout
  ├── projects.css                       Projects index 5-card grid
  └── project-detail.css                 Project detail (Build/Broke/Learned) shared layout

assets/js/game/
  ├── shared/
  │   ├── loop.js                        Fixed-timestep accumulator
  │   └── input.js                       Action enum stream (keyboard + pointer)
  └── snake/
      ├── config.js                      Tunables (cols, tickHz, colors)
      ├── state.js                       Pure reducer
      ├── render.js                      Canvas drawing
      ├── index.js                       Wires loop + input + state + render + UI
      └── sfx.js                         WebAudio oscillator one-shot SFX

tests/
  ├── _assert.js                         Micro-assert helper
  └── snake.test.html                    Snake reducer assertions
```

Existing files modified by this plan:
- `index.html` — featured strip cover image swapped from placeholder SVG to real Snake screenshot (after game ships).
- `projects/snake/index.html` — full rewrite from placeholder stub to Build/Broke/Learned page with embedded canvas.
- `projects/index.html` — full rewrite from placeholder stub to 5-card grid.
- `about/index.html` — full rewrite from placeholder stub to Three Dimensions framework.
- `projects/hour-of-code/index.html` — rewrite from placeholder to Build/Broke/Learned shell.
- `projects/robotics/index.html` — rewrite from placeholder to Build/Broke/Learned shell.

---

## Task 1: Project-detail page CSS + Snake page HTML scaffold

**Goal:** A styled Snake project detail page with full chrome (nav + footer + skip-link), section labels, mono metadata row, empty `<canvas>`, on-screen D-pad, HUD shells. No game logic yet — visual scaffold only.

**Files:**
- Create: `C:\dev\Project\assets\css\pages\project-detail.css`
- Modify: `C:\dev\Project\projects\snake\index.html` (full rewrite from placeholder)

- [ ] **Step 1: Write `project-detail.css`**

Create `assets/css/pages/project-detail.css`:

```css
/* pages/project-detail.css — Build / Broke / Learned page layout
   Shared across Snake, 2048, Flow Field, Hour of Code, Robotics. */

.pd {
  padding-block: var(--s-section);
}

.pd__label {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  margin-bottom: var(--s-3);
}

.pd__title {
  font-family: var(--font-display);
  font-size: var(--step-5);
  line-height: var(--lh-tight);
  letter-spacing: var(--ls-display);
  margin-bottom: var(--s-3);
}

.pd__pitch {
  font-size: var(--step-1);
  color: var(--ink-muted);
  max-width: 52ch;
  margin-bottom: var(--s-6);
}

.pd__meta {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-5);
  padding-block: var(--s-3);
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
  margin-bottom: var(--s-6);
}

.pd__meta strong {
  color: var(--ink);
  font-weight: 400;
  margin-left: var(--s-2);
}

/* ---------- Game embed ---------- */

.pd__game {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--s-4);
  padding-block: var(--s-6);
}

.pd__canvas {
  display: block;
  width: min(100%, 512px);
  aspect-ratio: 1 / 1;
  background: var(--ink);
  border-radius: var(--radius-md);
  touch-action: none;
  outline: 2px solid transparent;
  outline-offset: 4px;
  transition: outline-color var(--dur-sm) var(--ease-out);
}

.pd__canvas:focus-visible {
  outline-color: var(--focus);
}

.pd__hud {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: min(100%, 512px);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-muted);
}

.pd__hud strong {
  color: var(--ink);
  font-weight: 500;
  margin-left: var(--s-2);
}

.pd__controls {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-areas:
    ".  up  ."
    "left . right"
    ".  down .";
  gap: var(--s-2);
  width: min(100%, 240px);
  margin-top: var(--s-3);
}

.pd__dpad-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: var(--step-2);
  background: var(--bg-elevated);
  border: 1px solid var(--rule);
  border-radius: var(--radius-md);
  padding: var(--s-3);
  color: var(--ink);
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  transition: background var(--dur-sm) var(--ease-out),
              border-color var(--dur-sm) var(--ease-out);
}

.pd__dpad-btn:active {
  background: var(--accent-soft);
  border-color: var(--accent);
}

.pd__dpad-btn[data-action="up"]    { grid-area: up; }
.pd__dpad-btn[data-action="down"]  { grid-area: down; }
.pd__dpad-btn[data-action="left"]  { grid-area: left; }
.pd__dpad-btn[data-action="right"] { grid-area: right; }

.pd__action-row {
  display: flex;
  gap: var(--s-3);
  flex-wrap: wrap;
  justify-content: center;
}

.pd__how {
  margin-top: var(--s-5);
  border-top: 1px solid var(--rule);
  padding-top: var(--s-4);
  max-width: 56ch;
  width: 100%;
}

.pd__how summary {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-muted);
  cursor: pointer;
  padding: var(--s-2) 0;
}

.pd__how[open] summary {
  color: var(--ink);
}

.pd__how p {
  font-size: var(--step--1);
  color: var(--ink-muted);
  margin-top: var(--s-2);
}

/* ---------- Body sections (Lead, What I built, etc.) ---------- */

.pd__section {
  padding-block: var(--s-6);
  border-top: 1px solid var(--rule);
}

.pd__section h2 {
  font-family: var(--font-display);
  font-size: var(--step-3);
  margin-bottom: var(--s-4);
}

.pd__section ul {
  list-style: disc;
  padding-left: 1.5em;
  max-width: 60ch;
}

.pd__section li {
  margin-bottom: var(--s-2);
  color: var(--ink-muted);
}

.pd__section li::marker {
  color: var(--accent);
}

.pd__placeholder {
  display: inline-block;
  padding: var(--s-1) var(--s-2);
  background: var(--accent-soft);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  color: var(--ink);
}

/* ---------- Per-game accent override (snake = teal default) ---------- */

.page-snake { --accent: var(--accent-snake); }
.page-2048  { --accent: var(--accent-2048); }
.page-flow  { --accent: var(--accent-flow); }
```

- [ ] **Step 2: Rewrite `projects/snake/index.html` as full scaffold**

Overwrite `C:\dev\Project\projects\snake\index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>Neon Snake — [NAME] · SITE 1101</title>
  <meta name="description" content="Grid-tick arcade in vanilla canvas. Fixed-timestep loop, pure-reducer state, mobile D-pad, localStorage high score.">
  <link rel="canonical" href="https://[USER].github.io/SITE-1101/projects/snake/">

  <meta property="og:title" content="Neon Snake — [NAME]">
  <meta property="og:description" content="Grid-tick arcade in vanilla canvas. Fixed-timestep loop, pure-reducer state.">
  <meta property="og:image" content="/SITE-1101/assets/img/projects/snake/cover-placeholder.svg">
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://[USER].github.io/SITE-1101/projects/snake/">
  <meta name="twitter:card" content="summary_large_image">

  <meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">

  <link rel="icon" href="/SITE-1101/favicon.svg" type="image/svg+xml">
  <link rel="alternate icon" href="/SITE-1101/favicon.ico">
  <link rel="apple-touch-icon" href="/SITE-1101/apple-touch-icon.png">

  <link rel="preload" as="font" href="/SITE-1101/assets/fonts/fraunces-700.woff2" type="font/woff2" crossorigin>

  <link rel="stylesheet" href="/SITE-1101/assets/css/reset.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/tokens.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/fonts.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/base.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/nav.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/footer.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/button.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/pages/project-detail.css">
</head>
<body class="page-snake">

  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-nav">
    <div class="container site-nav__inner">
      <a class="site-nav__wordmark" href="/SITE-1101/">[NAME]</a>
      <nav class="site-nav__links" aria-label="Primary">
        <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
      </nav>
      <div class="site-nav__icons">
        <a class="site-nav__icon" href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub repository">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
        </a>
        <a class="site-nav__icon" href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
        </a>
      </div>
      <details class="site-nav__menu">
        <summary class="site-nav__menu-summary" aria-label="Menu"></summary>
        <div class="site-nav__menu-panel">
          <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
        </div>
      </details>
    </div>
  </header>

  <main id="main" class="container pd">

    <p class="pd__label">01 / PROJECT · NEON SNAKE</p>
    <h1 class="pd__title">Neon Snake.</h1>
    <p class="pd__pitch">A grid-tick arcade in vanilla canvas.</p>

    <p class="pd__meta">
      <span>DATE <strong>2026-04</strong></span>
      <span>STACK <strong>HTML · CANVAS · ES MODULES</strong></span>
      <span>ROLE <strong>solo</strong></span>
    </p>

    <section class="pd__game" aria-labelledby="game-heading">
      <h2 id="game-heading" class="sr-only">Neon Snake game</h2>

      <canvas id="game"
              class="pd__canvas"
              width="480" height="480"
              tabindex="0"
              aria-label="Neon Snake game canvas. Use arrow keys, WASD, or on-screen D-pad to play."></canvas>

      <div class="pd__hud" aria-live="off">
        <span>SCORE <strong id="score">0</strong></span>
        <span>BEST <strong id="hiscore">0</strong></span>
      </div>

      <div class="pd__controls" role="group" aria-label="Game controls">
        <button class="pd__dpad-btn" data-action="up"    aria-label="Move up">↑</button>
        <button class="pd__dpad-btn" data-action="left"  aria-label="Move left">←</button>
        <button class="pd__dpad-btn" data-action="right" aria-label="Move right">→</button>
        <button class="pd__dpad-btn" data-action="down"  aria-label="Move down">↓</button>
      </div>

      <div class="pd__action-row">
        <button class="btn btn-secondary" id="pause-btn">Pause</button>
        <button class="btn btn-secondary" id="reset-btn">Reset</button>
      </div>

      <div class="sr-only" aria-live="polite" id="announcer"></div>

      <details class="pd__how">
        <summary>How to play</summary>
        <p>Arrow keys, WASD, or the on-screen D-pad on touch. Eat the food pellet to grow and score; collide with a wall or yourself to end the run. Press <kbd>P</kbd> or <kbd>Esc</kbd> to pause.</p>
      </details>
    </section>

    <section class="pd__section">
      <h2>02 / Lead</h2>
      <p>A tiny grid-tick arcade built end-to-end in vanilla JavaScript and HTML Canvas — no framework, no build step. The point of this project was to get the game architecture right (fixed-timestep loop, pure-reducer state, swappable input layer) so the same skeleton would carry the next four games on this site.</p>
    </section>

    <section class="pd__section">
      <h2>03 / What I built</h2>
      <ul>
        <li>A fixed-timestep loop with a delta-clamp to survive tab-blur (no <code>setInterval</code>).</li>
        <li>A pure-reducer state machine — every action returns a new state object; nothing mutates in place.</li>
        <li>A unified input layer that maps keyboard, on-screen D-pad, and pointer events into a single action enum.</li>
        <li>Per-cell collision detection with a buffered <code>pendingDir</code> to prevent self-kills from double-tap reversals.</li>
        <li>A high-score persisted to <code>localStorage</code>, an oscillator-based SFX layer, and reduced-motion handling.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>04 / What I tried that didn't work</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> — One thing about the game design or implementation that didn't work and why.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> — Another false-start, dead-end, or refactor — the honest record matters more than the polish.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>05 / What I learned</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> — A specific take-away about state management, canvas, or game loops.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> — Another lesson — concrete, not generic.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>06 / Links</h2>
      <p>
        <a href="https://github.com/[USER]/SITE-1101/tree/main/assets/js/game/snake" target="_blank" rel="noopener">Source on GitHub →</a><br>
        <a href="/SITE-1101/projects/">Back to projects →</a>
      </p>
    </section>

  </main>

  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="site-footer__col">
        <p class="site-footer__wordmark">[NAME]</p>
        <p class="site-footer__tagline">First-year [PROGRAM] at [UNIVERSITY]. Small things, shipped.</p>
      </div>
      <div class="site-footer__col">
        <h2>Site</h2>
        <nav class="site-footer__links" aria-label="Footer">
          <a href="/SITE-1101/">Home</a>
          <a href="/SITE-1101/about/">About</a>
          <a href="/SITE-1101/projects/">Projects</a>
        </nav>
      </div>
      <div class="site-footer__col">
        <h2>Profiles</h2>
        <div class="site-footer__icons">
          <a href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
          </a>
          <a href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
          </a>
        </div>
        <p class="site-footer__stamp">Last pushed: [YYYY-MM-DD]</p>
      </div>
      <div class="site-footer__col">
        <h2>Colophon</h2>
        <p class="site-footer__colophon">Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch in HTML, CSS, and vanilla JavaScript. Hosted on GitHub Pages.</p>
      </div>
    </div>
  </footer>

  <script type="module" src="/SITE-1101/assets/js/nav.js" defer></script>
  <script type="module" src="/SITE-1101/assets/js/game/snake/index.js" defer></script>
</body>
</html>
```

- [ ] **Step 3: Verify in browser**

Start local server:
```bash
cd /c/dev && python -m http.server 5500
```

Browse `http://localhost:5500/SITE-1101/projects/snake/`.

Confirm:
- Page renders with nav + footer + skip link.
- Empty black canvas visible (no game logic yet — script will 404 because `index.js` doesn't exist; that's expected this task).
- D-pad buttons styled as 3×3 grid (with `↑ ← → ↓` glyphs).
- HUD shows "SCORE 0" + "BEST 0".
- "How to play" details collapsed by default.
- Build / Broke / Learned sections render with placeholder pills.

Console will show one 404 for `index.js` — ignore for this task.

- [ ] **Step 4: Commit**

```bash
git add assets/css/pages/project-detail.css projects/snake/index.html
git commit -m "feat(snake): add project detail page scaffold + project-detail.css"
```

---

## Task 2: Shared `loop.js` (TDD)

**Goal:** Fixed-timestep accumulator loop module that consumers configure with `update`, `render`, `tickHz`, and `maxFrameMs`. Returns `{ start, stop, toggle }`. Pure logic — no DOM dependency, fully unit-testable.

**Files:**
- Create: `C:\dev\Project\tests\_assert.js`
- Create: `C:\dev\Project\tests\loop.test.html`
- Create: `C:\dev\Project\assets\js\game\shared\loop.js`

- [ ] **Step 1: Write `tests/_assert.js`**

Create `C:\dev\Project\tests\_assert.js`:

```js
/* _assert.js — micro test harness. Exports assert + deepEqual. */

let passes = 0;
let failures = 0;

export function assert(cond, msg) {
  if (cond) {
    passes++;
    console.log(`%cPASS%c ${msg}`, "color:#1E8A8A;font-weight:bold", "");
  } else {
    failures++;
    console.error(`%cFAIL%c ${msg}`, "color:#B4321E;font-weight:bold", "");
  }
}

export function eq(a, b, msg) {
  assert(JSON.stringify(a) === JSON.stringify(b), `${msg} — expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
}

export function summary() {
  const total = passes + failures;
  const fn = failures === 0 ? console.log : console.error;
  fn(`%c${passes}/${total} passed${failures ? `, ${failures} FAILED` : ""}`,
     `color:${failures === 0 ? "#1E8A8A" : "#B4321E"};font-weight:bold;font-size:14px`);
}

window.addEventListener("load", () => {
  setTimeout(summary, 100);
});
```

- [ ] **Step 2: Write `tests/loop.test.html` with FAILING test**

Create `C:\dev\Project\tests\loop.test.html`:

```html
<!doctype html>
<html>
<head><meta charset="utf-8"><title>loop.js tests</title></head>
<body>
  <h1>loop.js tests — open DevTools console</h1>
  <script type="module">
    import { assert, eq } from "./_assert.js";
    import { createLoop } from "../assets/js/game/shared/loop.js";

    // Test 1: createLoop returns an object with start/stop/toggle
    const loop = createLoop({ update: () => {}, render: () => {}, tickHz: 60 });
    assert(typeof loop.start === "function", "createLoop returns .start()");
    assert(typeof loop.stop === "function",  "createLoop returns .stop()");
    assert(typeof loop.toggle === "function", "createLoop returns .toggle()");

    // Test 2: update is called at the configured tick rate (~60 Hz over 200ms ≈ 12 ticks)
    let updateCount = 0;
    const l2 = createLoop({
      update: () => { updateCount++; },
      render: () => {},
      tickHz: 60,
    });
    l2.start();
    await new Promise(r => setTimeout(r, 220));
    l2.stop();
    assert(updateCount >= 10 && updateCount <= 16, `update called ~12 times in 220ms (got ${updateCount})`);

    // Test 3: stop() halts updates
    let count = 0;
    const l3 = createLoop({
      update: () => { count++; },
      render: () => {},
      tickHz: 60,
    });
    l3.start();
    await new Promise(r => setTimeout(r, 50));
    l3.stop();
    const countAtStop = count;
    await new Promise(r => setTimeout(r, 100));
    eq(count, countAtStop, "no updates after stop()");

    // Test 4: render is called per rAF with alpha in [0, 1)
    let alphas = [];
    const l4 = createLoop({
      update: () => {},
      render: (a) => { alphas.push(a); },
      tickHz: 60,
    });
    l4.start();
    await new Promise(r => setTimeout(r, 100));
    l4.stop();
    assert(alphas.length > 0, "render called at least once");
    assert(alphas.every(a => a >= 0 && a < 1), "all alpha values in [0,1)");
  </script>
</body>
</html>
```

Open `http://localhost:5500/SITE-1101/tests/loop.test.html` in a browser. DevTools console.

Expected: red FAIL on every assertion (and a 404 for `loop.js` itself).

- [ ] **Step 3: Implement `loop.js`**

Create `C:\dev\Project\assets\js\game\shared\loop.js`:

```js
/* shared/loop.js — fixed-timestep accumulator loop
   Decouples simulation from rendering, deterministic across frame rates,
   safe against tab-blur jumps via delta clamping.

   Reference: CLAUDE.md §B.2.

   Usage:
     const loop = createLoop({
       update: (dtSeconds) => { ... },
       render: (alpha) => { ... },
       tickHz: 60,           // simulation rate
       maxFrameMs: 250,      // delta clamp
     });
     loop.start();
*/

export function createLoop({ update, render, tickHz = 60, maxFrameMs = 250 }) {
  const stepMs = 1000 / tickHz;
  let last = 0;
  let acc = 0;
  let running = false;
  let rafId = 0;

  function frame(now) {
    if (!running) return;
    let delta = now - last;
    last = now;
    if (delta > maxFrameMs) delta = maxFrameMs;
    acc += delta;
    while (acc >= stepMs) {
      update(stepMs / 1000);
      acc -= stepMs;
    }
    render(acc / stepMs);
    rafId = requestAnimationFrame(frame);
  }

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(rafId);
    },
    toggle() {
      if (running) this.stop();
      else this.start();
    },
  };
}
```

- [ ] **Step 4: Refresh test page, verify all PASS**

Browse `http://localhost:5500/SITE-1101/tests/loop.test.html`. Hard refresh.

Expected console:
```
PASS createLoop returns .start()
PASS createLoop returns .stop()
PASS createLoop returns .toggle()
PASS update called ~12 times in 220ms (got 12 or 13 etc.)
PASS no updates after stop()
PASS render called at least once
PASS all alpha values in [0,1)
7/7 passed
```

If any FAIL, debug — do not proceed.

- [ ] **Step 5: Commit**

```bash
git add tests/_assert.js tests/loop.test.html assets/js/game/shared/loop.js
git commit -m "feat(game/shared): fixed-timestep loop with TDD test harness"
```

---

## Task 3: Shared `input.js`

**Goal:** Unified input action stream (`up | down | left | right | confirm | pause`) that maps from keyboard (`e.code`), on-screen `data-action` buttons (pointer events), and provides a `consume`/`has` interface so reducers can poll.

This module touches the DOM (event listeners) so it isn't unit-tested in isolation. Behavior is verified during Snake integration (Task 11). The implementation is small and direct.

**Files:**
- Create: `C:\dev\Project\assets\js\game\shared\input.js`

- [ ] **Step 1: Write `input.js`**

Create `C:\dev\Project\assets\js\game\shared\input.js`:

```js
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
```

- [ ] **Step 2: Commit**

```bash
git add assets/js/game/shared/input.js
git commit -m "feat(game/shared): unified input action stream (keyboard + pointer)"
```

---

## Task 4: Snake `config.js`

**Goal:** All Snake tunables centralized — board size, cell size, tick rate, colors. Zero magic numbers will appear in `state.js` or `render.js`.

**Files:**
- Create: `C:\dev\Project\assets\js\game\snake\config.js`

- [ ] **Step 1: Write `config.js`**

Create `C:\dev\Project\assets\js\game\snake\config.js`:

```js
/* snake/config.js — all tunables for Neon Snake.
   Reference: CLAUDE.md §A.6. */

export const CONFIG = {
  cols: 20,
  rows: 20,
  cellPx: 24,                 // logical canvas = cols*cellPx × rows*cellPx = 480×480

  tickHzStart: 8,             // initial moves per second
  tickHzMax:   16,            // hard cap
  tickHzStep:  0.5,           // increment per pelletsPerStep pellets
  pelletsPerStep: 5,          // accelerate every N pellets

  scorePerPellet: 10,

  storageKey: "snake:hiscore",

  colors: {
    bg:        "#0F1A1A",
    grid:      "#16282A",
    snake:     "#1E8A8A",
    snakeHead: "#3FB5B5",
    food:      "#D69A2E",
    text:      "#FAFAF7",
    ghost:     "rgba(250, 250, 247, 0.18)",
  },
};
```

- [ ] **Step 2: Commit**

```bash
git add assets/js/game/snake/config.js
git commit -m "feat(snake): add config tunables (board, ticks, colors)"
```

---

## Task 5: Snake `state.js` — initial state + turn action (TDD)

**Goal:** First slice of the reducer. `initial(config) → state` returns the seed state. Reducer handles `{ type: "turn", dir }` with a buffered `pendingDir` and a "no 180° reversal" rule.

**Files:**
- Create: `C:\dev\Project\tests\snake.test.html`
- Create: `C:\dev\Project\assets\js\game\snake\state.js`

- [ ] **Step 1: Write `tests/snake.test.html` with FAILING tests for initial + turn**

Create `C:\dev\Project\tests\snake.test.html`:

```html
<!doctype html>
<html>
<head><meta charset="utf-8"><title>snake state tests</title></head>
<body>
  <h1>snake state tests — open DevTools console</h1>
  <script type="module">
    import { assert, eq } from "./_assert.js";
    import { initial, update } from "../assets/js/game/snake/state.js";
    import { CONFIG } from "../assets/js/game/snake/config.js";

    // ---- initial(CONFIG) ----
    const s0 = initial(CONFIG);
    eq(s0.cols, 20, "initial cols = 20");
    eq(s0.rows, 20, "initial rows = 20");
    eq(s0.snake.length, 3, "initial snake length = 3");
    eq(s0.dir, { x: 1, y: 0 }, "initial dir = right");
    eq(s0.score, 0, "initial score = 0");
    eq(s0.status, "idle", "initial status = idle");
    assert(s0.food && Number.isInteger(s0.food.x) && Number.isInteger(s0.food.y), "initial food has integer x,y");

    // ---- turn ----
    const s1 = update(s0, { type: "turn", dir: "up" });
    eq(s1.pendingDir, { x: 0, y: -1 }, "turn up sets pendingDir.y = -1");

    const s2 = update(s0, { type: "turn", dir: "left" });
    eq(s2.pendingDir, { x: -1, y: 0 }, "turn left sets pendingDir.x = -1");

    // 180° reversal rejected — current dir is right, can't turn left immediately
    const s3 = update({ ...s0, dir: { x: 1, y: 0 } }, { type: "turn", dir: "left" });
    assert(!s3.pendingDir || s3.pendingDir.x !== -1, "180° reversal (right→left) ignored");

    // ---- start ----
    const s4 = update(s0, { type: "start" });
    eq(s4.status, "playing", "start transitions idle → playing");
  </script>
</body>
</html>
```

Open `http://localhost:5500/SITE-1101/tests/snake.test.html`. Expect FAIL on all assertions + 404 on `state.js`.

- [ ] **Step 2: Implement initial + turn + start in `state.js`**

Create `C:\dev\Project\assets\js\game\snake\state.js`:

```js
/* snake/state.js — pure reducer.
   Status FSM: "idle" | "playing" | "paused" | "over"
   Reference: CLAUDE.md §B.6, §A.6. */

const DIRS = {
  up:    { x: 0, y: -1 },
  down:  { x: 0, y:  1 },
  left:  { x: -1, y: 0 },
  right: { x: 1,  y: 0 },
};

function randEmptyCell(state) {
  const occupied = new Set(state.snake.map(s => `${s.x},${s.y}`));
  const empties = [];
  for (let y = 0; y < state.rows; y++) {
    for (let x = 0; x < state.cols; x++) {
      if (!occupied.has(`${x},${y}`)) empties.push({ x, y });
    }
  }
  return empties[Math.floor(Math.random() * empties.length)];
}

export function initial(config) {
  const cx = Math.floor(config.cols / 2);
  const cy = Math.floor(config.rows / 2);
  const snake = [
    { x: cx,     y: cy },
    { x: cx - 1, y: cy },
    { x: cx - 2, y: cy },
  ];
  const seed = {
    cols: config.cols,
    rows: config.rows,
    snake,
    dir: { x: 1, y: 0 },
    pendingDir: null,
    food: { x: 0, y: 0 },
    score: 0,
    hiscore: 0,
    status: "idle",
    tickHz: config.tickHzStart,
    pellets: 0,
  };
  seed.food = randEmptyCell(seed);
  return seed;
}

function isReversal(currentDir, nextDir) {
  return currentDir.x + nextDir.x === 0 && currentDir.y + nextDir.y === 0;
}

export function update(state, action) {
  switch (action.type) {
    case "turn": {
      const next = DIRS[action.dir];
      if (!next) return state;
      if (isReversal(state.dir, next)) return state;
      return { ...state, pendingDir: next };
    }

    case "start": {
      return { ...state, status: "playing" };
    }

    default:
      return state;
  }
}
```

- [ ] **Step 3: Refresh test page, verify all PASS**

Browse `http://localhost:5500/SITE-1101/tests/snake.test.html`. Hard refresh.

Expected: every assertion PASS. Total: 9/9 passed.

- [ ] **Step 4: Commit**

```bash
git add tests/snake.test.html assets/js/game/snake/state.js
git commit -m "feat(snake): state initial + turn + start (TDD)"
```

---

## Task 6: Snake `state.js` — tick + movement (TDD)

**Goal:** Reducer handles `{ type: "tick" }` — applies `pendingDir` to `dir`, advances head by `dir`, removes tail (unless food was just eaten in this tick — handled in Task 7).

**Files:**
- Modify: `C:\dev\Project\tests\snake.test.html` (append assertions)
- Modify: `C:\dev\Project\assets\js\game\snake\state.js` (add tick case)

- [ ] **Step 1: Append failing tick tests**

Open `C:\dev\Project\tests\snake.test.html`. Add **before** the closing `</script>` tag:

```js
    // ---- tick: pendingDir is applied ----
    const t0 = { ...initial(CONFIG), status: "playing", pendingDir: { x: 0, y: -1 } };
    const t1 = update(t0, { type: "tick" });
    eq(t1.dir, { x: 0, y: -1 }, "tick applies pendingDir to dir");
    eq(t1.pendingDir, null, "tick clears pendingDir");

    // ---- tick: head moves by dir ----
    const t2 = { ...initial(CONFIG), status: "playing" };
    const headBefore = t2.snake[0];
    const t3 = update(t2, { type: "tick" });
    eq(t3.snake[0], { x: headBefore.x + 1, y: headBefore.y }, "tick moves head by dir.x=1");

    // ---- tick: tail is dropped (length stays the same when no food eaten) ----
    eq(t3.snake.length, t2.snake.length, "snake length unchanged when no food eaten");

    // ---- tick: only fires when status === "playing" ----
    const idleState = { ...initial(CONFIG), status: "idle" };
    const idleAfter = update(idleState, { type: "tick" });
    eq(idleAfter.snake[0], idleState.snake[0], "tick is no-op when status=idle");
```

Refresh test page. Expect 4 new FAILs.

- [ ] **Step 2: Add `tick` case to `state.js`**

In `C:\dev\Project\assets\js\game\snake\state.js`, modify the `update` function — replace the `switch` body to add a `tick` case **before** the `default`:

```js
export function update(state, action) {
  switch (action.type) {
    case "turn": {
      const next = DIRS[action.dir];
      if (!next) return state;
      if (isReversal(state.dir, next)) return state;
      return { ...state, pendingDir: next };
    }

    case "start": {
      return { ...state, status: "playing" };
    }

    case "tick": {
      if (state.status !== "playing") return state;
      const dir = state.pendingDir || state.dir;
      const head = state.snake[0];
      const newHead = { x: head.x + dir.x, y: head.y + dir.y };
      const newSnake = [newHead, ...state.snake.slice(0, -1)];
      return { ...state, dir, pendingDir: null, snake: newSnake };
    }

    default:
      return state;
  }
}
```

- [ ] **Step 3: Refresh test page, verify all PASS**

Total now: 13/13.

- [ ] **Step 4: Commit**

```bash
git add tests/snake.test.html assets/js/game/snake/state.js
git commit -m "feat(snake): tick action — apply pendingDir, move head, drop tail (TDD)"
```

---

## Task 7: Snake `state.js` — food + grow (TDD)

**Goal:** When the head lands on food, snake grows (don't drop tail), score += `config.scorePerPellet`, food respawns to a random empty cell, pellets++ and `tickHz` accelerates per `config.pelletsPerStep`.

**Files:**
- Modify: `C:\dev\Project\tests\snake.test.html`
- Modify: `C:\dev\Project\assets\js\game\snake\state.js`

- [ ] **Step 1: Append failing food/grow tests**

Append to `tests/snake.test.html` before `</script>`:

```js
    // ---- tick: eat food → grow + score ----
    const f0 = { ...initial(CONFIG), status: "playing" };
    // Place food directly in front of the head
    const headF = f0.snake[0];
    const foodPos = { x: headF.x + f0.dir.x, y: headF.y + f0.dir.y };
    const f1 = update({ ...f0, food: foodPos }, { type: "tick" });
    eq(f1.snake.length, f0.snake.length + 1, "snake grows by 1 when food eaten");
    eq(f1.score, CONFIG.scorePerPellet, "score += scorePerPellet on eat");
    eq(f1.pellets, 1, "pellets count incremented");
    assert(f1.food.x !== foodPos.x || f1.food.y !== foodPos.y, "food respawns to a different cell");

    // ---- tick speed accelerates after pelletsPerStep pellets ----
    let speedState = { ...initial(CONFIG), status: "playing", pellets: CONFIG.pelletsPerStep - 1 };
    const headSp = speedState.snake[0];
    speedState = { ...speedState, food: { x: headSp.x + 1, y: headSp.y } };
    const sped = update(speedState, { type: "tick" });
    assert(sped.tickHz > CONFIG.tickHzStart, `tickHz increases after ${CONFIG.pelletsPerStep} pellets (got ${sped.tickHz})`);

    // ---- tickHz capped at tickHzMax ----
    let cap = { ...initial(CONFIG), status: "playing", tickHz: CONFIG.tickHzMax, pellets: 999 };
    const headCap = cap.snake[0];
    cap = { ...cap, food: { x: headCap.x + 1, y: headCap.y } };
    const capped = update(cap, { type: "tick" });
    eq(capped.tickHz, CONFIG.tickHzMax, "tickHz capped at tickHzMax");
```

Refresh — 5 new FAILs expected.

- [ ] **Step 2: Update `initial` to carry config constants on state**

To keep the reducer pure (no module-level imports of CONFIG), the `initial(config)` function attaches the config-derived numbers to the state itself under `_`-prefixed fields. The reducer reads `state._scorePerPellet`, `state._pelletsPerStep`, etc., instead of importing CONFIG.

Replace the `initial` function body in `C:\dev\Project\assets\js\game\snake\state.js`:

```js
export function initial(config) {
  const cx = Math.floor(config.cols / 2);
  const cy = Math.floor(config.rows / 2);
  const snake = [
    { x: cx,     y: cy },
    { x: cx - 1, y: cy },
    { x: cx - 2, y: cy },
  ];
  const seed = {
    cols: config.cols,
    rows: config.rows,
    snake,
    dir: { x: 1, y: 0 },
    pendingDir: null,
    food: { x: 0, y: 0 },
    score: 0,
    hiscore: 0,
    status: "idle",
    tickHz: config.tickHzStart,
    pellets: 0,
    // config carry-along for reducer purity
    _scorePerPellet: config.scorePerPellet,
    _pelletsPerStep: config.pelletsPerStep,
    _tickHzStart:    config.tickHzStart,
    _tickHzMax:      config.tickHzMax,
    _tickHzStep:     config.tickHzStep,
  };
  seed.food = randEmptyCell(seed);
  return seed;
}
```

Then update the `tick` case to handle food eating, growth, and speed acceleration. Replace the existing `tick` case in the `update` switch:

```js
    case "tick": {
      if (state.status !== "playing") return state;
      const dir = state.pendingDir || state.dir;
      const head = state.snake[0];
      const newHead = { x: head.x + dir.x, y: head.y + dir.y };

      const ate = newHead.x === state.food.x && newHead.y === state.food.y;
      const newSnake = ate
        ? [newHead, ...state.snake]
        : [newHead, ...state.snake.slice(0, -1)];

      let next = { ...state, dir, pendingDir: null, snake: newSnake };

      if (ate) {
        next.score   = state.score + state._scorePerPellet;
        next.pellets = state.pellets + 1;
        next.food    = randEmptyCell(next);
        const steps  = Math.floor(next.pellets / state._pelletsPerStep);
        const speed  = state._tickHzStart + steps * state._tickHzStep;
        next.tickHz  = Math.min(speed, state._tickHzMax);
      }

      return next;
    }
```

- [ ] **Step 3: Refresh test page, verify all PASS**

Total: 18/18.

- [ ] **Step 4: Commit**

```bash
git add tests/snake.test.html assets/js/game/snake/state.js
git commit -m "feat(snake): eat food, grow, accelerate tickHz (TDD)"
```

---

## Task 8: Snake `state.js` — collision + game over (TDD)

**Goal:** Wall collision (head outside `[0..cols)`/`[0..rows)`) and self-collision (head overlaps body) end the game by setting `status = "over"` and updating `hiscore` if score exceeds it.

**Files:**
- Modify: `C:\dev\Project\tests\snake.test.html`
- Modify: `C:\dev\Project\assets\js\game\snake\state.js`

- [ ] **Step 1: Append collision tests**

Append to `tests/snake.test.html` before `</script>`:

```js
    // ---- wall collision: head leaves grid → status=over ----
    let wall = { ...initial(CONFIG), status: "playing" };
    // Place head one step from right wall, dir=right
    wall = { ...wall, snake: [{ x: wall.cols - 1, y: 5 }, { x: wall.cols - 2, y: 5 }] };
    const wallAfter = update(wall, { type: "tick" });
    eq(wallAfter.status, "over", "wall collision (right) → status=over");

    // ---- self collision ----
    let selfC = { ...initial(CONFIG), status: "playing" };
    selfC = { ...selfC, snake: [
      { x: 5, y: 5 }, { x: 5, y: 6 }, { x: 6, y: 6 }, { x: 6, y: 5 }, { x: 7, y: 5 }
    ], dir: { x: -1, y: 0 } }; // head at (5,5), dir=left → next will land on... (4,5) which is empty
    // Force collision: dir down, snake bends back into itself
    selfC = { ...selfC, dir: { x: 0, y: 1 } }; // head moves to (5,6) which IS in body
    const selfAfter = update(selfC, { type: "tick" });
    eq(selfAfter.status, "over", "self collision → status=over");

    // ---- hiscore updates on game over if score > hiscore ----
    let hiTest = { ...initial(CONFIG), status: "playing", score: 50, hiscore: 30 };
    hiTest = { ...hiTest, snake: [{ x: hiTest.cols - 1, y: 5 }] };
    const hiAfter = update(hiTest, { type: "tick" });
    eq(hiAfter.hiscore, 50, "hiscore promoted to score on game over");

    // ---- hiscore not lowered if score < existing hiscore ----
    let hi2 = { ...initial(CONFIG), status: "playing", score: 10, hiscore: 100 };
    hi2 = { ...hi2, snake: [{ x: hi2.cols - 1, y: 5 }] };
    const hi2After = update(hi2, { type: "tick" });
    eq(hi2After.hiscore, 100, "hiscore preserved when score < hiscore");
```

Refresh — 4 new FAILs.

- [ ] **Step 2: Add collision detection to `tick` case**

Replace the `tick` case in `state.js` with the collision-aware version. The full updated `tick` case:

```js
    case "tick": {
      if (state.status !== "playing") return state;
      const dir = state.pendingDir || state.dir;
      const head = state.snake[0];
      const newHead = { x: head.x + dir.x, y: head.y + dir.y };

      // Wall collision
      const hitWall =
        newHead.x < 0 || newHead.x >= state.cols ||
        newHead.y < 0 || newHead.y >= state.rows;

      // Self collision (check against body — newHead vs all current segments except the tail
      // which will move out of the way unless we're growing)
      const ate = !hitWall && newHead.x === state.food.x && newHead.y === state.food.y;
      const bodyToCheck = ate ? state.snake : state.snake.slice(0, -1);
      const hitSelf = !hitWall && bodyToCheck.some(s => s.x === newHead.x && s.y === newHead.y);

      if (hitWall || hitSelf) {
        return {
          ...state,
          status: "over",
          hiscore: Math.max(state.hiscore, state.score),
        };
      }

      const newSnake = ate
        ? [newHead, ...state.snake]
        : [newHead, ...state.snake.slice(0, -1)];

      let next = { ...state, dir, pendingDir: null, snake: newSnake };

      if (ate) {
        next.score   = state.score + state._scorePerPellet;
        next.pellets = state.pellets + 1;
        next.food    = randEmptyCell(next);
        const steps  = Math.floor(next.pellets / state._pelletsPerStep);
        const speed  = state._tickHzStart + steps * state._tickHzStep;
        next.tickHz  = Math.min(speed, state._tickHzMax);
      }

      return next;
    }
```

- [ ] **Step 3: Refresh test page, verify all PASS**

Total: 22/22.

- [ ] **Step 4: Commit**

```bash
git add tests/snake.test.html assets/js/game/snake/state.js
git commit -m "feat(snake): wall + self collision, hiscore promotion (TDD)"
```

---

## Task 9: Snake `state.js` — pause + reset (TDD)

**Goal:** Pause toggles between `"playing"` and `"paused"`. Reset returns to a fresh `initial(config)` state, preserving `hiscore`.

**Files:**
- Modify: `C:\dev\Project\tests\snake.test.html`
- Modify: `C:\dev\Project\assets\js\game\snake\state.js`

- [ ] **Step 1: Append pause + reset tests**

```js
    // ---- pause toggles ----
    const p0 = { ...initial(CONFIG), status: "playing" };
    const p1 = update(p0, { type: "pause" });
    eq(p1.status, "paused", "pause: playing → paused");
    const p2 = update(p1, { type: "pause" });
    eq(p2.status, "playing", "pause: paused → playing (toggle)");

    // ---- pause is no-op when status=over ----
    const overState = { ...initial(CONFIG), status: "over" };
    const overP = update(overState, { type: "pause" });
    eq(overP.status, "over", "pause is no-op when over");

    // ---- reset preserves hiscore ----
    const r0 = { ...initial(CONFIG), status: "over", score: 70, hiscore: 70, snake: [{ x: 0, y: 0 }] };
    const r1 = update(r0, { type: "reset" });
    eq(r1.status, "idle", "reset → status=idle");
    eq(r1.score, 0, "reset → score=0");
    eq(r1.hiscore, 70, "reset preserves hiscore");
    eq(r1.snake.length, 3, "reset → snake length=3");
```

Refresh — 6 new FAILs.

- [ ] **Step 2: Add `pause` and `reset` cases**

In `C:\dev\Project\assets\js\game\snake\state.js`, add inside the `switch` before `default`:

```js
    case "pause": {
      if (state.status === "playing") return { ...state, status: "paused" };
      if (state.status === "paused")  return { ...state, status: "playing" };
      return state;
    }

    case "reset": {
      const fresh = initial({
        cols:           state.cols,
        rows:           state.rows,
        scorePerPellet: state._scorePerPellet,
        pelletsPerStep: state._pelletsPerStep,
        tickHzStart:    state._tickHzStart,
        tickHzMax:      state._tickHzMax,
        tickHzStep:     state._tickHzStep,
      });
      return { ...fresh, hiscore: state.hiscore };
    }
```

- [ ] **Step 3: Refresh test page, verify all PASS**

Total: 28/28.

- [ ] **Step 4: Commit**

```bash
git add tests/snake.test.html assets/js/game/snake/state.js
git commit -m "feat(snake): pause toggle + reset preserving hiscore (TDD)"
```

---

## Task 10: Snake `render.js` — canvas drawing

**Goal:** Pure draw function that takes `(state, alpha)` and paints a grid + snake + food onto the canvas. DPR-aware setup, integer coordinates, batched fills.

**Files:**
- Create: `C:\dev\Project\assets\js\game\snake\render.js`

- [ ] **Step 1: Write `render.js`**

Create `C:\dev\Project\assets\js\game\snake\render.js`:

```js
/* snake/render.js — canvas drawing only. No game logic.
   DPR-aware setup, integer pixel coords, batched fills. */

export function createRenderer(canvas, config) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = config.cols * config.cellPx;
  const cssH = config.rows * config.cellPx;

  canvas.width  = cssW * dpr;
  canvas.height = cssH * dpr;
  canvas.style.width  = "100%";
  canvas.style.height = "auto";

  const ctx = canvas.getContext("2d", { willReadFrequently: false });
  ctx.scale(dpr, dpr);

  const c = config.colors;
  const cell = config.cellPx;

  function drawGrid() {
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, cssW, cssH);

    ctx.fillStyle = c.grid;
    for (let y = 0; y <= config.rows; y++) {
      ctx.fillRect(0, y * cell - 0.5, cssW, 1);
    }
    for (let x = 0; x <= config.cols; x++) {
      ctx.fillRect(x * cell - 0.5, 0, 1, cssH);
    }
  }

  function drawFood(food) {
    ctx.fillStyle = c.food;
    const pad = 4;
    ctx.fillRect(
      Math.floor(food.x * cell + pad),
      Math.floor(food.y * cell + pad),
      cell - pad * 2,
      cell - pad * 2,
    );
  }

  function drawSnake(snake) {
    for (let i = 0; i < snake.length; i++) {
      const seg = snake[i];
      ctx.fillStyle = i === 0 ? c.snakeHead : c.snake;
      const pad = i === 0 ? 1 : 2;
      ctx.fillRect(
        Math.floor(seg.x * cell + pad),
        Math.floor(seg.y * cell + pad),
        cell - pad * 2,
        cell - pad * 2,
      );
    }
  }

  function drawOverlay(text, sub) {
    ctx.fillStyle = "rgba(15, 26, 26, 0.78)";
    ctx.fillRect(0, 0, cssW, cssH);

    ctx.fillStyle = c.text;
    ctx.font = `700 28px "Fraunces", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.fillText(text, cssW / 2, cssH / 2 - 8);

    if (sub) {
      ctx.font = `400 12px "JetBrains Mono", monospace`;
      ctx.fillStyle = c.ghost;
      ctx.fillText(sub, cssW / 2, cssH / 2 + 18);
    }
  }

  return {
    render(state /*, alpha */) {
      drawGrid();
      drawFood(state.food);
      drawSnake(state.snake);

      if (state.status === "idle")    drawOverlay("Press a direction", "ARROWS · WASD · TAP A D-PAD");
      if (state.status === "paused")  drawOverlay("Paused", "P · ESC TO RESUME");
      if (state.status === "over")    drawOverlay("Game over", `SCORE ${state.score} · BEST ${state.hiscore}`);
    },
  };
}
```

- [ ] **Step 2: Commit**

```bash
git add assets/js/game/snake/render.js
git commit -m "feat(snake): canvas renderer (dpr-aware, integer coords, overlays)"
```

---

## Task 11: Snake `index.js` — wire it all + HUD + localStorage

**Goal:** The 50-line entry point that wires loop + input + state + render + HUD + localStorage hi-score. First action arms `status=playing`. Pause + Reset buttons hooked. Pause-on-blur. ARIA-live announcer fired on score milestones + game-over.

**Files:**
- Create: `C:\dev\Project\assets\js\game\snake\index.js`

- [ ] **Step 1: Write `index.js`**

Create `C:\dev\Project\assets\js\game\snake\index.js`:

```js
/* snake/index.js — wire shared/loop + shared/input + state + render + UI.
   No game logic in here — pure orchestration. */

import { createLoop }     from "../shared/loop.js";
import { createInput }    from "../shared/input.js";
import { initial, update } from "./state.js";
import { createRenderer } from "./render.js";
import { CONFIG }         from "./config.js";

const canvas    = document.getElementById("game");
const scoreEl   = document.getElementById("score");
const hiEl      = document.getElementById("hiscore");
const announcer = document.getElementById("announcer");
const pauseBtn  = document.getElementById("pause-btn");
const resetBtn  = document.getElementById("reset-btn");

if (!canvas) throw new Error("snake: #game canvas missing");

// Restore hiscore
let state = initial(CONFIG);
const stored = Number(localStorage.getItem(CONFIG.storageKey));
if (Number.isFinite(stored) && stored > 0) state = { ...state, hiscore: stored };

const renderer = createRenderer(canvas, CONFIG);
const input    = createInput(window);

// Focus canvas to receive keys without first click on desktop
canvas.focus();

let lastAnnounced = 0;

function announce(msg) {
  if (!announcer) return;
  announcer.textContent = msg;
}

function applyDirection() {
  if (input.has("up"))    state = update(state, { type: "turn", dir: "up" });
  if (input.has("down"))  state = update(state, { type: "turn", dir: "down" });
  if (input.has("left"))  state = update(state, { type: "turn", dir: "left" });
  if (input.has("right")) state = update(state, { type: "turn", dir: "right" });
}

function autoStartOnFirstInput() {
  if (state.status !== "idle") return;
  if (input.has("up") || input.has("down") || input.has("left") || input.has("right")) {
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

    autoStartOnFirstInput();
    applyDirection();

    if (state.status === "playing") {
      tickAcc += dt;
      while (tickAcc >= SECONDS_PER_TICK()) {
        const before = state.status;
        state = update(state, { type: "tick" });
        tickAcc -= SECONDS_PER_TICK();

        // Persist hiscore + announce on game over
        if (before === "playing" && state.status === "over") {
          if (state.hiscore > stored) {
            localStorage.setItem(CONFIG.storageKey, String(state.hiscore));
          }
          announce(`Game over. Score ${state.score}. Best ${state.hiscore}.`);
        }

        // Announce score milestones (every 50 pts)
        if (state.score > 0 && state.score % 50 === 0 && state.score !== lastAnnounced) {
          announce(`Score ${state.score}`);
          lastAnnounced = state.score;
        }
      }
    }

    // HUD
    scoreEl.textContent = String(state.score);
    hiEl.textContent    = String(state.hiscore);
  },
  render: (alpha) => renderer.render(state, alpha),
  tickHz: 60,            // render at 60 Hz; game tick rate handled internally above
});

loop.start();

// Pause on tab blur
document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.status === "playing") {
    state = update(state, { type: "pause" });
  }
});

// Pause + Reset buttons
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
```

- [ ] **Step 2: Verify in browser**

Browse `http://localhost:5500/SITE-1101/projects/snake/`. Hard refresh.

Manual checks:
- Canvas shows "Press a direction" overlay.
- Press Arrow keys: snake starts moving, overlay clears.
- Eat food: snake grows, score increments, food respawns elsewhere.
- Hit wall: "Game over" overlay shows score + best.
- Press the on-screen D-pad: works on touch.
- Press Reset: returns to "Press a direction".
- Press P: toggles paused overlay.
- Tab away from browser tab: returns paused.

If anything fails, debug before committing. Watch DevTools console for errors.

- [ ] **Step 3: Commit**

```bash
git add assets/js/game/snake/index.js
git commit -m "feat(snake): wire loop + input + state + render, hiscore persistence, hud, aria-live"
```

---

## Task 12: SFX + screen shake polish

**Goal:** Web Audio oscillator-based SFX (no asset files): short sine on pellet eat, falling sweep on game over. CSS-driven 120ms screen shake on game over, gated by `prefers-reduced-motion`.

**Files:**
- Create: `C:\dev\Project\assets\js\game\snake\sfx.js`
- Modify: `C:\dev\Project\assets\js\game\snake\index.js`
- Modify: `C:\dev\Project\assets\css\pages\project-detail.css`

- [ ] **Step 1: Write `sfx.js`**

Create `C:\dev\Project\assets\js\game\snake\sfx.js`:

```js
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
```

- [ ] **Step 2: Add screen-shake CSS**

Append to `C:\dev\Project\assets\css\pages\project-detail.css`:

```css
/* ---------- Game-over screen shake ---------- */

@keyframes pd-shake {
  0%, 100% { transform: translate(0, 0); }
  20% { transform: translate(-3px, 2px); }
  40% { transform: translate( 3px, -2px); }
  60% { transform: translate(-2px, 3px); }
  80% { transform: translate( 2px, -3px); }
}

.pd__canvas.is-shaking {
  animation: pd-shake 120ms var(--ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .pd__canvas.is-shaking { animation: none; }
}
```

- [ ] **Step 3: Wire SFX + shake into `index.js`**

Open `C:\dev\Project\assets\js\game\snake\index.js`. Add the import at the top:

```js
import { SFX } from "./sfx.js";
```

Then within the `update:` callback's tick loop (where game over is detected), add SFX + shake hooks. Replace the existing block:

```js
        // Persist hiscore + announce on game over
        if (before === "playing" && state.status === "over") {
          if (state.hiscore > stored) {
            localStorage.setItem(CONFIG.storageKey, String(state.hiscore));
          }
          announce(`Game over. Score ${state.score}. Best ${state.hiscore}.`);
        }
```

with:

```js
        // Detect food eaten this tick (snake length grew)
        if (state.score > before_score) {
          SFX.pellet();
        }

        // Persist hiscore + announce + SFX + shake on game over
        if (before === "playing" && state.status === "over") {
          if (state.hiscore > stored) {
            localStorage.setItem(CONFIG.storageKey, String(state.hiscore));
          }
          announce(`Game over. Score ${state.score}. Best ${state.hiscore}.`);
          SFX.over();
          canvas.classList.add("is-shaking");
          setTimeout(() => canvas.classList.remove("is-shaking"), 200);
        }
```

And add `before_score` capture earlier in the same tick block — change:

```js
        const before = state.status;
        state = update(state, { type: "tick" });
```

to:

```js
        const before = state.status;
        const before_score = state.score;
        state = update(state, { type: "tick" });
```

- [ ] **Step 4: Verify in browser**

Refresh Snake page. Play one round.

- Eating a pellet emits a short blip.
- Game over emits a falling sweep.
- Canvas briefly shakes on game over.
- Set system reduced-motion ON (macOS: System Settings → Accessibility → Display → Reduce motion; Windows: Settings → Accessibility → Visual effects → Animation effects). Reload, play to game over — no shake.

- [ ] **Step 5: Commit**

```bash
git add assets/js/game/snake/sfx.js assets/css/pages/project-detail.css assets/js/game/snake/index.js
git commit -m "polish(snake): oscillator sfx + 120ms screen shake on game-over (reduced-motion safe)"
```

---

## Task 13: About page

**Goal:** Full About page using the Three Dimensions framework (Academic / Technical / Personal) per CLAUDE.md §7.2 + §A.8. Tokyo Grid styling. Placeholders for student bio.

**Files:**
- Create: `C:\dev\Project\assets\css\pages\about.css`
- Modify: `C:\dev\Project\about\index.html` (full rewrite)

- [ ] **Step 1: Write `about.css`**

Create `C:\dev\Project\assets\css\pages\about.css`:

```css
/* pages/about.css — Three Dimensions framework layout */

.about {
  padding-block: var(--s-section);
}

.about__label {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  margin-bottom: var(--s-3);
}

.about__lede {
  font-family: var(--font-display);
  font-size: var(--step-3);
  line-height: var(--lh-tight);
  letter-spacing: var(--ls-display);
  max-width: 28ch;
  margin-bottom: var(--s-section);
}

.about__dim {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--s-4);
  padding-block: var(--s-6);
  border-top: 1px solid var(--rule);
}

.about__dim h2 {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  font-weight: 400;
}

.about__dim p {
  color: var(--ink-muted);
  max-width: 60ch;
}

@media (min-width: 768px) {
  .about__dim {
    grid-template-columns: 200px 1fr;
    gap: var(--s-6);
  }
}

.about__links {
  margin-top: var(--s-section);
  padding-top: var(--s-6);
  border-top: 1px solid var(--rule);
}

.about__links h2 {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  margin-bottom: var(--s-4);
  font-weight: 400;
}

.about__links ul {
  display: flex;
  flex-direction: column;
  gap: var(--s-3);
}

.about__links a {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 0.3em;
}
```

- [ ] **Step 2: Rewrite `about/index.html`**

Overwrite `C:\dev\Project\about\index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>About — [NAME] · SITE 1101</title>
  <meta name="description" content="About [NAME] — first-year [PROGRAM] at [UNIVERSITY], current focus, technical interests, and what I do beyond the classroom.">
  <link rel="canonical" href="https://[USER].github.io/SITE-1101/about/">

  <meta property="og:title" content="About — [NAME]">
  <meta property="og:description" content="First-year [PROGRAM] at [UNIVERSITY].">
  <meta property="og:image" content="/SITE-1101/assets/img/og/about.jpg">
  <meta property="og:type" content="profile">
  <meta property="og:url" content="https://[USER].github.io/SITE-1101/about/">
  <meta name="twitter:card" content="summary_large_image">

  <meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">

  <link rel="icon" href="/SITE-1101/favicon.svg" type="image/svg+xml">
  <link rel="alternate icon" href="/SITE-1101/favicon.ico">
  <link rel="apple-touch-icon" href="/SITE-1101/apple-touch-icon.png">

  <link rel="preload" as="font" href="/SITE-1101/assets/fonts/fraunces-700.woff2" type="font/woff2" crossorigin>

  <link rel="stylesheet" href="/SITE-1101/assets/css/reset.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/tokens.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/fonts.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/base.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/nav.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/footer.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/pages/about.css">
</head>
<body>

  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-nav">
    <div class="container site-nav__inner">
      <a class="site-nav__wordmark" href="/SITE-1101/">[NAME]</a>
      <nav class="site-nav__links" aria-label="Primary">
        <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
      </nav>
      <div class="site-nav__icons">
        <a class="site-nav__icon" href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub repository">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
        </a>
        <a class="site-nav__icon" href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
        </a>
      </div>
      <details class="site-nav__menu">
        <summary class="site-nav__menu-summary" aria-label="Menu"></summary>
        <div class="site-nav__menu-panel">
          <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
        </div>
      </details>
    </div>
  </header>

  <main id="main" class="container about">

    <p class="about__label">01 / ABOUT</p>

    <h1 class="about__lede">
      The short version is this — I grew up in [CITY], I'm studying
      [PROGRAM] at [UNIVERSITY], and I spend my weekends trying to turn
      small ideas into small working things.
    </h1>

    <section class="about__dim">
      <h2>02 / Academic</h2>
      <p>
        Currently taking SITE 1101 alongside [OTHER COURSES]. Interested in
        [TOPICS]. Beyond the classroom: [CLUBS / VOLUNTEERING / SIDE-PROJECTS].
      </p>
    </section>

    <section class="about__dim">
      <h2>03 / Technical</h2>
      <p>
        Stack: HTML, CSS, vanilla JavaScript. Tools: VSCode / Cursor, git, GitHub Pages.
        Currently learning: [LANGUAGE / FRAMEWORK / LIBRARY]. Currently reading:
        [BOOK / COURSE / DOC].
      </p>
    </section>

    <section class="about__dim">
      <h2>04 / Personal</h2>
      <p>
        [ONE PARAGRAPH ON HOBBIES, ORIGIN, OR WHAT TIES IT TOGETHER. Keep it specific
        and unboastful — the tone you want is calm and concrete, not a personal
        marketing page.]
      </p>
    </section>

    <section class="about__links">
      <h2>05 / Links</h2>
      <ul>
        <li><a href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener">GitHub repository for this site →</a></li>
        <li><a href="https://github.com/[USER]" target="_blank" rel="noopener">GitHub profile →</a></li>
        <li><a href="[CODECADEMY_URL]" target="_blank" rel="noopener">Codecademy profile →</a></li>
      </ul>
    </section>

  </main>

  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="site-footer__col">
        <p class="site-footer__wordmark">[NAME]</p>
        <p class="site-footer__tagline">First-year [PROGRAM] at [UNIVERSITY]. Small things, shipped.</p>
      </div>
      <div class="site-footer__col">
        <h2>Site</h2>
        <nav class="site-footer__links" aria-label="Footer">
          <a href="/SITE-1101/">Home</a>
          <a href="/SITE-1101/about/">About</a>
          <a href="/SITE-1101/projects/">Projects</a>
        </nav>
      </div>
      <div class="site-footer__col">
        <h2>Profiles</h2>
        <div class="site-footer__icons">
          <a href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
          </a>
          <a href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
          </a>
        </div>
        <p class="site-footer__stamp">Last pushed: [YYYY-MM-DD]</p>
      </div>
      <div class="site-footer__col">
        <h2>Colophon</h2>
        <p class="site-footer__colophon">Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch in HTML, CSS, and vanilla JavaScript. Hosted on GitHub Pages.</p>
      </div>
    </div>
  </footer>

  <script type="module" src="/SITE-1101/assets/js/nav.js" defer></script>
</body>
</html>
```

- [ ] **Step 3: Verify in browser**

Browse `http://localhost:5500/SITE-1101/about/`.

Confirm: lede + 3 dimension blocks + links section render, nav + footer present, no console errors.

- [ ] **Step 4: Commit**

```bash
git add assets/css/pages/about.css about/index.html
git commit -m "feat(about): three-dimensions framework page with placeholder bio"
```

---

## Task 14: Projects index — full 5-card grid

**Goal:** Full `/projects/` page with auto-fit 5-card grid (P1 Snake, P2 Hour of Code, P3 Robotics, P4 2048, P5 Flow Field). Cards link to detail pages. Tokyo Grid section header.

**Files:**
- Create: `C:\dev\Project\assets\css\pages\projects.css`
- Create: `C:\dev\Project\assets\img\projects\hour-of-code\cover-placeholder.svg`
- Create: `C:\dev\Project\assets\img\projects\robotics\cover-placeholder.svg`
- Modify: `C:\dev\Project\projects\index.html` (full rewrite)

- [ ] **Step 1: Write `projects.css`**

Create `C:\dev\Project\assets\css\pages\projects.css`:

```css
/* pages/projects.css — 5-card grid index */

.projects {
  padding-block: var(--s-section);
}

.projects__label {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  margin-bottom: var(--s-3);
}

.projects__title {
  font-family: var(--font-display);
  font-size: var(--step-4);
  margin-bottom: var(--s-4);
}

.projects__intro {
  color: var(--ink-muted);
  max-width: 60ch;
  margin-bottom: var(--s-7);
}

.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: var(--s-5);
}
```

- [ ] **Step 2: Create HoC + Robotics placeholder covers**

Create `C:\dev\Project\assets\img\projects\hour-of-code\cover-placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <rect width="600" height="400" fill="#4A4A48"/>
  <text x="300" y="200" text-anchor="middle" font-family="monospace" font-size="36" fill="#FAFAF7" dominant-baseline="middle">HOUR OF CODE</text>
  <text x="300" y="250" text-anchor="middle" font-family="monospace" font-size="14" fill="#FAFAF7" dominant-baseline="middle">P2 · PLACEHOLDER COVER</text>
</svg>
```

Create `C:\dev\Project\assets\img\projects\robotics\cover-placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <rect width="600" height="400" fill="#1E5FD6"/>
  <text x="300" y="200" text-anchor="middle" font-family="monospace" font-size="36" fill="#FAFAF7" dominant-baseline="middle">ROBOTICS</text>
  <text x="300" y="250" text-anchor="middle" font-family="monospace" font-size="14" fill="#FAFAF7" dominant-baseline="middle">P3 · PLACEHOLDER COVER</text>
</svg>
```

- [ ] **Step 3: Rewrite `projects/index.html`**

Overwrite `C:\dev\Project\projects\index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>Projects — [NAME] · SITE 1101</title>
  <meta name="description" content="Five projects built for SITE 1101 — three playable JavaScript games and two coursework write-ups. Each has a build / broke / learned page.">
  <link rel="canonical" href="https://[USER].github.io/SITE-1101/projects/">

  <meta property="og:title" content="Projects — [NAME]">
  <meta property="og:description" content="Three playable JavaScript games and two coursework write-ups.">
  <meta property="og:image" content="/SITE-1101/assets/img/og/projects.jpg">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://[USER].github.io/SITE-1101/projects/">
  <meta name="twitter:card" content="summary_large_image">

  <meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">

  <link rel="icon" href="/SITE-1101/favicon.svg" type="image/svg+xml">
  <link rel="alternate icon" href="/SITE-1101/favicon.ico">
  <link rel="apple-touch-icon" href="/SITE-1101/apple-touch-icon.png">

  <link rel="preload" as="font" href="/SITE-1101/assets/fonts/fraunces-700.woff2" type="font/woff2" crossorigin>

  <link rel="stylesheet" href="/SITE-1101/assets/css/reset.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/tokens.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/fonts.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/base.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/nav.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/footer.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/card.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/pages/projects.css">
</head>
<body>

  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-nav">
    <div class="container site-nav__inner">
      <a class="site-nav__wordmark" href="/SITE-1101/">[NAME]</a>
      <nav class="site-nav__links" aria-label="Primary">
        <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
      </nav>
      <div class="site-nav__icons">
        <a class="site-nav__icon" href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub repository">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
        </a>
        <a class="site-nav__icon" href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
        </a>
      </div>
      <details class="site-nav__menu">
        <summary class="site-nav__menu-summary" aria-label="Menu"></summary>
        <div class="site-nav__menu-panel">
          <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
        </div>
      </details>
    </div>
  </header>

  <main id="main" class="container projects">

    <p class="projects__label">01 / PROJECTS</p>
    <h1 class="projects__title">Five projects.</h1>
    <p class="projects__intro">
      Three playable JavaScript games (P1, P4, P5) and two coursework write-ups (P2 Hour of Code, P3 Robotics). Each has a write-up, a repo link, and an honest note on what didn't work.
    </p>

    <div class="projects__grid">

      <article class="card">
        <div class="card__cover">
          <img src="/SITE-1101/assets/img/projects/snake/cover-placeholder.svg"
               alt="Neon Snake cover — teal grid arcade"
               width="600" height="400" loading="lazy" decoding="async">
        </div>
        <p class="card__number">01 / 05</p>
        <h3 class="card__title"><a href="/SITE-1101/projects/snake/">Neon Snake</a></h3>
        <p class="card__desc">Grid-tick arcade in vanilla canvas. Fixed-timestep loop, pure-reducer state, mobile D-pad.</p>
        <div class="card__tags">
          <span class="card__tag">Canvas</span>
          <span class="card__tag">Game</span>
          <span class="card__tag">Arcade</span>
        </div>
      </article>

      <article class="card">
        <div class="card__cover">
          <img src="/SITE-1101/assets/img/projects/hour-of-code/cover-placeholder.svg"
               alt="Hour of Code cover"
               width="600" height="400" loading="lazy" decoding="async">
        </div>
        <p class="card__number">02 / 05</p>
        <h3 class="card__title"><a href="/SITE-1101/projects/hour-of-code/">Hour of Code</a></h3>
        <p class="card__desc">Coursework — [STUDENT FILLS pitch in ~20 words once Hour of Code artifact details are in].</p>
        <div class="card__tags">
          <span class="card__tag">Coursework</span>
          <span class="card__tag">[STACK]</span>
        </div>
      </article>

      <article class="card">
        <div class="card__cover">
          <img src="/SITE-1101/assets/img/projects/robotics/cover-placeholder.svg"
               alt="Robotics cover"
               width="600" height="400" loading="lazy" decoding="async">
        </div>
        <p class="card__number">03 / 05</p>
        <h3 class="card__title"><a href="/SITE-1101/projects/robotics/">Robotics</a></h3>
        <p class="card__desc">Coursework — [STUDENT FILLS once Robotics artifact details are in. If skipped, replace card with alternate coursework].</p>
        <div class="card__tags">
          <span class="card__tag">Coursework</span>
          <span class="card__tag">[STACK]</span>
        </div>
      </article>

      <article class="card">
        <div class="card__cover">
          <img src="/SITE-1101/assets/img/projects/2048/cover-placeholder.svg"
               alt="2048 Origami cover — warm ochre tiles"
               width="600" height="400" loading="lazy" decoding="async">
        </div>
        <p class="card__number">04 / 05</p>
        <h3 class="card__title"><a href="/SITE-1101/projects/2048/">2048 Origami</a></h3>
        <p class="card__desc">Tile puzzle rendered in DOM + CSS Grid — proves the state reducer is render-independent.</p>
        <div class="card__tags">
          <span class="card__tag">DOM</span>
          <span class="card__tag">Puzzle</span>
          <span class="card__tag">Swipe</span>
        </div>
      </article>

      <article class="card">
        <div class="card__cover">
          <img src="/SITE-1101/assets/img/projects/flow-field/cover-placeholder.svg"
               alt="Flow Field cover — lavender particles drifting"
               width="600" height="400" loading="lazy" decoding="async">
        </div>
        <p class="card__number">05 / 05</p>
        <h3 class="card__title"><a href="/SITE-1101/projects/flow-field/">Flow Field</a></h3>
        <p class="card__desc">Generative kinetic art — 6,000 particles advect through a sine-wave flow field.</p>
        <div class="card__tags">
          <span class="card__tag">Canvas</span>
          <span class="card__tag">Generative</span>
          <span class="card__tag">Art</span>
        </div>
      </article>

    </div>

  </main>

  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="site-footer__col">
        <p class="site-footer__wordmark">[NAME]</p>
        <p class="site-footer__tagline">First-year [PROGRAM] at [UNIVERSITY]. Small things, shipped.</p>
      </div>
      <div class="site-footer__col">
        <h2>Site</h2>
        <nav class="site-footer__links" aria-label="Footer">
          <a href="/SITE-1101/">Home</a>
          <a href="/SITE-1101/about/">About</a>
          <a href="/SITE-1101/projects/">Projects</a>
        </nav>
      </div>
      <div class="site-footer__col">
        <h2>Profiles</h2>
        <div class="site-footer__icons">
          <a href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
          </a>
          <a href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
          </a>
        </div>
        <p class="site-footer__stamp">Last pushed: [YYYY-MM-DD]</p>
      </div>
      <div class="site-footer__col">
        <h2>Colophon</h2>
        <p class="site-footer__colophon">Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch in HTML, CSS, and vanilla JavaScript. Hosted on GitHub Pages.</p>
      </div>
    </div>
  </footer>

  <script type="module" src="/SITE-1101/assets/js/nav.js" defer></script>
</body>
</html>
```

- [ ] **Step 4: Verify in browser**

Browse `http://localhost:5500/SITE-1101/projects/`.

Confirm: 5 cards in grid (3 cols desktop, 2 cols ~tablet, 1 col mobile). Snake card link works → Snake page. Test resize to iPhone SE 375 width.

- [ ] **Step 5: Commit**

```bash
git add assets/css/pages/projects.css assets/img/projects/hour-of-code/cover-placeholder.svg assets/img/projects/robotics/cover-placeholder.svg projects/index.html
git commit -m "feat(projects): full 5-card grid index linking p1-p5"
```

---

## Task 15: HoC + Robotics stub detail pages

**Goal:** Both project detail pages get the Build/Broke/Learned skeleton with `[STUDENT TO FILL]` placeholder pills throughout. Same chrome (nav + footer) as Snake. No game canvas — hero image + content sections only.

**Files:**
- Modify: `C:\dev\Project\projects\hour-of-code\index.html` (full rewrite)
- Modify: `C:\dev\Project\projects\robotics\index.html` (full rewrite)

- [ ] **Step 1: Rewrite `hour-of-code/index.html`**

Overwrite `C:\dev\Project\projects\hour-of-code\index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>Hour of Code — [NAME] · SITE 1101</title>
  <meta name="description" content="[STUDENT FILLS — short summary of the Hour of Code exercise, what was built, what was learned].">
  <link rel="canonical" href="https://[USER].github.io/SITE-1101/projects/hour-of-code/">

  <meta property="og:title" content="Hour of Code — [NAME]">
  <meta property="og:description" content="[STUDENT FILLS]">
  <meta property="og:image" content="/SITE-1101/assets/img/projects/hour-of-code/cover-placeholder.svg">
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://[USER].github.io/SITE-1101/projects/hour-of-code/">
  <meta name="twitter:card" content="summary_large_image">

  <meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">

  <link rel="icon" href="/SITE-1101/favicon.svg" type="image/svg+xml">
  <link rel="alternate icon" href="/SITE-1101/favicon.ico">
  <link rel="apple-touch-icon" href="/SITE-1101/apple-touch-icon.png">

  <link rel="preload" as="font" href="/SITE-1101/assets/fonts/fraunces-700.woff2" type="font/woff2" crossorigin>

  <link rel="stylesheet" href="/SITE-1101/assets/css/reset.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/tokens.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/fonts.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/base.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/nav.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/footer.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/button.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/pages/project-detail.css">
</head>
<body>

  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-nav">
    <div class="container site-nav__inner">
      <a class="site-nav__wordmark" href="/SITE-1101/">[NAME]</a>
      <nav class="site-nav__links" aria-label="Primary">
        <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
      </nav>
      <div class="site-nav__icons">
        <a class="site-nav__icon" href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub repository">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
        </a>
        <a class="site-nav__icon" href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
        </a>
      </div>
      <details class="site-nav__menu">
        <summary class="site-nav__menu-summary" aria-label="Menu"></summary>
        <div class="site-nav__menu-panel">
          <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
        </div>
      </details>
    </div>
  </header>

  <main id="main" class="container pd">

    <p class="pd__label">02 / PROJECT · HOUR OF CODE</p>
    <h1 class="pd__title">[HOUR OF CODE PROJECT TITLE]</h1>
    <p class="pd__pitch">[ONE-SENTENCE PITCH — what the Hour of Code exercise built and the language/platform used.]</p>

    <p class="pd__meta">
      <span>DATE <strong>[YYYY-MM]</strong></span>
      <span>STACK <strong>[SCRATCH / PYTHON / JAVASCRIPT / OTHER]</strong></span>
      <span>ROLE <strong>solo</strong></span>
    </p>

    <section class="pd__game">
      <img src="/SITE-1101/assets/img/projects/hour-of-code/cover-placeholder.svg"
           alt="Hour of Code project cover (placeholder)"
           width="600" height="400"
           style="border-radius: var(--radius-md); width: min(100%, 600px); height: auto;">
    </section>

    <section class="pd__section">
      <h2>02 / Lead</h2>
      <p><span class="pd__placeholder">[STUDENT TO FILL]</span> ~60 words on what the Hour of Code exercise was, what platform you used (Code.org / Khan Academy / etc.), and what you ended up building.</p>
    </section>

    <section class="pd__section">
      <h2>03 / What I built</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Specific outcome 1.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Specific outcome 2.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Specific outcome 3.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>04 / What I tried that didn't work</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Honest false-start 1.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Honest false-start 2.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>05 / What I learned</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Take-away 1.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Take-away 2.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>06 / Links</h2>
      <p>
        <a href="[HOUR_OF_CODE_LINK]" target="_blank" rel="noopener">Hour of Code exercise →</a><br>
        <a href="/SITE-1101/projects/">Back to projects →</a>
      </p>
    </section>

  </main>

  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="site-footer__col">
        <p class="site-footer__wordmark">[NAME]</p>
        <p class="site-footer__tagline">First-year [PROGRAM] at [UNIVERSITY]. Small things, shipped.</p>
      </div>
      <div class="site-footer__col">
        <h2>Site</h2>
        <nav class="site-footer__links" aria-label="Footer">
          <a href="/SITE-1101/">Home</a>
          <a href="/SITE-1101/about/">About</a>
          <a href="/SITE-1101/projects/">Projects</a>
        </nav>
      </div>
      <div class="site-footer__col">
        <h2>Profiles</h2>
        <div class="site-footer__icons">
          <a href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
          </a>
          <a href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
          </a>
        </div>
        <p class="site-footer__stamp">Last pushed: [YYYY-MM-DD]</p>
      </div>
      <div class="site-footer__col">
        <h2>Colophon</h2>
        <p class="site-footer__colophon">Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch in HTML, CSS, and vanilla JavaScript. Hosted on GitHub Pages.</p>
      </div>
    </div>
  </footer>

  <script type="module" src="/SITE-1101/assets/js/nav.js" defer></script>
</body>
</html>
```

- [ ] **Step 2: Rewrite `robotics/index.html`**

Overwrite `C:\dev\Project\projects\robotics\index.html` with the same content as Hour of Code, with these substitutions:

- Title: `Robotics — [NAME] · SITE 1101`
- All meta `description`, `og:description`: `[STUDENT FILLS — short summary of the robotics activity, what was built, what was learned].`
- All `canonical`/`og:url`: `https://[USER].github.io/SITE-1101/projects/robotics/`
- `og:image`: `/SITE-1101/assets/img/projects/robotics/cover-placeholder.svg`
- Section label: `03 / PROJECT · ROBOTICS`
- Title: `[ROBOTICS PROJECT TITLE]`
- Hero `<img>` `src` + `alt`: robotics placeholder
- Stack placeholder: `[ROBOTICS PLATFORM / KIT]`
- Last link: `[ROBOTICS_PROJECT_LINK]` → `Robotics project artifact →`
- Add a comment block at the top of `<body>`:

```html
  <!--
    NOTE TO STUDENT: Robotics is "optional" per the SITE 1101 rubric. If you did
    not complete a robotics activity, two options:
    1. Replace this entire page's content with an alternate coursework artifact
       (any second project from the term works).
    2. Leave page as-is — graders may dock 0 pts since P3 is parenthetically
       optional in the brief — but document the swap in docs/PROJECT.md.
  -->
```

The full file contents (copy directly, do not abbreviate):

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>Robotics — [NAME] · SITE 1101</title>
  <meta name="description" content="[STUDENT FILLS — short summary of the robotics activity, what was built, what was learned].">
  <link rel="canonical" href="https://[USER].github.io/SITE-1101/projects/robotics/">

  <meta property="og:title" content="Robotics — [NAME]">
  <meta property="og:description" content="[STUDENT FILLS]">
  <meta property="og:image" content="/SITE-1101/assets/img/projects/robotics/cover-placeholder.svg">
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://[USER].github.io/SITE-1101/projects/robotics/">
  <meta name="twitter:card" content="summary_large_image">

  <meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">

  <link rel="icon" href="/SITE-1101/favicon.svg" type="image/svg+xml">
  <link rel="alternate icon" href="/SITE-1101/favicon.ico">
  <link rel="apple-touch-icon" href="/SITE-1101/apple-touch-icon.png">

  <link rel="preload" as="font" href="/SITE-1101/assets/fonts/fraunces-700.woff2" type="font/woff2" crossorigin>

  <link rel="stylesheet" href="/SITE-1101/assets/css/reset.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/tokens.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/fonts.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/base.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/nav.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/footer.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/button.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/pages/project-detail.css">
</head>
<body>
  <!--
    NOTE TO STUDENT: Robotics is "optional" per the SITE 1101 rubric. If you did
    not complete a robotics activity, two options:
    1. Replace this entire page's content with an alternate coursework artifact
       (any second project from the term works).
    2. Leave page as-is — graders may not dock points since P3 is parenthetically
       optional in the brief — but document the swap in docs/PROJECT.md.
  -->

  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-nav">
    <div class="container site-nav__inner">
      <a class="site-nav__wordmark" href="/SITE-1101/">[NAME]</a>
      <nav class="site-nav__links" aria-label="Primary">
        <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
        <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
      </nav>
      <div class="site-nav__icons">
        <a class="site-nav__icon" href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub repository">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
        </a>
        <a class="site-nav__icon" href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
        </a>
      </div>
      <details class="site-nav__menu">
        <summary class="site-nav__menu-summary" aria-label="Menu"></summary>
        <div class="site-nav__menu-panel">
          <a class="site-nav__link" data-nav-link href="/SITE-1101/">Home</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/about/">About</a>
          <a class="site-nav__link" data-nav-link href="/SITE-1101/projects/">Projects</a>
        </div>
      </details>
    </div>
  </header>

  <main id="main" class="container pd">

    <p class="pd__label">03 / PROJECT · ROBOTICS</p>
    <h1 class="pd__title">[ROBOTICS PROJECT TITLE]</h1>
    <p class="pd__pitch">[ONE-SENTENCE PITCH — what the robotics activity built or accomplished and what kit/platform.]</p>

    <p class="pd__meta">
      <span>DATE <strong>[YYYY-MM]</strong></span>
      <span>STACK <strong>[ROBOTICS PLATFORM / KIT]</strong></span>
      <span>ROLE <strong>solo / team</strong></span>
    </p>

    <section class="pd__game">
      <img src="/SITE-1101/assets/img/projects/robotics/cover-placeholder.svg"
           alt="Robotics project cover (placeholder)"
           width="600" height="400"
           style="border-radius: var(--radius-md); width: min(100%, 600px); height: auto;">
    </section>

    <section class="pd__section">
      <h2>02 / Lead</h2>
      <p><span class="pd__placeholder">[STUDENT TO FILL]</span> ~60 words on what the robotics activity was, what platform/kit you used, and what you ended up building.</p>
    </section>

    <section class="pd__section">
      <h2>03 / What I built</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Specific outcome 1.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Specific outcome 2.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Specific outcome 3.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>04 / What I tried that didn't work</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Honest false-start 1.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Honest false-start 2.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>05 / What I learned</h2>
      <ul>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Take-away 1.</li>
        <li><span class="pd__placeholder">[STUDENT TO FILL]</span> Take-away 2.</li>
      </ul>
    </section>

    <section class="pd__section">
      <h2>06 / Links</h2>
      <p>
        <a href="[ROBOTICS_PROJECT_LINK]" target="_blank" rel="noopener">Robotics project artifact →</a><br>
        <a href="/SITE-1101/projects/">Back to projects →</a>
      </p>
    </section>

  </main>

  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="site-footer__col">
        <p class="site-footer__wordmark">[NAME]</p>
        <p class="site-footer__tagline">First-year [PROGRAM] at [UNIVERSITY]. Small things, shipped.</p>
      </div>
      <div class="site-footer__col">
        <h2>Site</h2>
        <nav class="site-footer__links" aria-label="Footer">
          <a href="/SITE-1101/">Home</a>
          <a href="/SITE-1101/about/">About</a>
          <a href="/SITE-1101/projects/">Projects</a>
        </nav>
      </div>
      <div class="site-footer__col">
        <h2>Profiles</h2>
        <div class="site-footer__icons">
          <a href="https://github.com/[USER]/SITE-1101" target="_blank" rel="noopener" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
          </a>
          <a href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 14h8"/><path d="M8 10h5"/></svg>
          </a>
        </div>
        <p class="site-footer__stamp">Last pushed: [YYYY-MM-DD]</p>
      </div>
      <div class="site-footer__col">
        <h2>Colophon</h2>
        <p class="site-footer__colophon">Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch in HTML, CSS, and vanilla JavaScript. Hosted on GitHub Pages.</p>
      </div>
    </div>
  </footer>

  <script type="module" src="/SITE-1101/assets/js/nav.js" defer></script>
</body>
</html>
```

- [ ] **Step 3: Verify both pages in browser**

Browse:
- `http://localhost:5500/SITE-1101/projects/hour-of-code/`
- `http://localhost:5500/SITE-1101/projects/robotics/`

Both should render styled with all chrome, hero placeholder cover, and Build/Broke/Learned sections each containing `[STUDENT TO FILL]` pills.

- [ ] **Step 4: Commit**

```bash
git add projects/hour-of-code/index.html projects/robotics/index.html
git commit -m "feat(projects): hoc + robotics stub detail pages with student-fill placeholders"
```

---

## Plan 2 exit criteria

| Criterion | Verify via |
|--|--|
| `/projects/snake/` is playable on desktop + mobile | Manual play session in browser |
| Snake state reducer tests all PASS | Open `/tests/snake.test.html`, console shows 28/28 |
| Loop tests all PASS | Open `/tests/loop.test.html`, console shows 7/7 |
| Snake hi-score persists across reload | Play, reload, verify "BEST" stays |
| Snake game-over emits SFX + 120ms shake | Play to game over, observe |
| `prefers-reduced-motion` removes shake | Toggle OS setting, replay |
| `/about/` renders Three Dimensions | Visit, see lede + 3 dimension blocks + links |
| `/projects/` renders 5-card grid | Visit, count 5 cards, click each → respective detail |
| `/projects/hour-of-code/` renders styled with placeholders | Visit |
| `/projects/robotics/` renders styled with placeholders + note | Visit |
| Lighthouse mobile on Snake page ≥ 85 / 95 / 95 / 95 | DevTools Lighthouse |
| ≥ 15 commits added by Plan 2 | `git log --oneline | wc -l` |

(Snake page Lighthouse Perf may dip slightly below 90 due to canvas + audio context init — 85 is acceptable; investigate if below.)

---

## Handoff to Plan 3

Plan 3 will cover spec Phases 6–8:

- P4 2048 Origami: DOM/CSS Grid render, moveLeft + rotate reducer, swipe input, tile spawn + merge animations.
- P5 Flow Field: canvas additive blend, Float32Array particle pool, sine/cos flow field, user controls.
- Final pass: image pipeline (real covers replace SVG placeholders if student supplies game screenshots), full Lighthouse audit, AI chat log final append, submission tag.

---

## Notes for the student

After Plan 2 completes:

- Replace all `[STUDENT TO FILL]` pills with real content on Snake project page (4–6 places), Hour of Code page (~10 places), Robotics page (~10 places).
- Replace `[BRACKETED]` placeholders carried from Plan 1 (`[NAME]`, `[USER]`, `[PROGRAM]`, `[UNIVERSITY]`, `[CODECADEMY_URL]`, `[YYYY-MM-DD]`).
- Capture a Snake gameplay screenshot — replace `assets/img/projects/snake/cover-placeholder.svg` with `cover-800.jpg` + `.webp` + `.avif` per spec §10.2 image pipeline.
- Capture Hour of Code screenshot — replace placeholder cover.
- Capture Robotics screenshot — replace placeholder cover (or swap project per Robotics note).
- Append Session 2 chat log to `docs/ai-chat-log.md`.

---

*End of Plan 2. 15 tasks, ~95 steps, ~15 commits at completion.*
