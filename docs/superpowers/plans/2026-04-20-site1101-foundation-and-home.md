# SITE 1101 Portfolio — Foundation + Home Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a deployed Home page at `https://<user>.github.io/SITE-1101/` with the full Tokyo Grid design system, global nav + footer, GitHub + Codecademy icon links, responsive layout, and Lighthouse mobile scores ≥ 90 / 95 / 95 / 95. This is Plan 1 of 3 covering spec Phases 0–3.

**Architecture:** Static site, HTML + CSS + vanilla JS (ES modules), no build step. CSS load order `reset → tokens → base → components/* → pages/*`. Relative paths throughout for portability across the `/SITE-1101` subpath. Self-hosted fonts (Latin subset). Responsive via `clamp()` + auto-fit grid, mobile-first.

**Tech Stack:** HTML5, CSS custom properties, vanilla ES modules, Fraunces 700 + Inter 400/500 + JetBrains Mono 400 (self-hosted, Latin subset). GitHub Pages hosting, `main` branch root.

**Reference documents:**
- Spec: `docs/superpowers/specs/2026-04-20-site1101-portfolio-design.md`
- Architecture source of truth: `C:\dev\Project\CLAUDE.md`

---

## Notes on TDD for this plan

Static HTML/CSS does not map cleanly to unit-test TDD. This plan adapts:

- **Pure JS logic** (e.g., `nav.js` active-link detection, `reveal.js` IntersectionObserver wiring) uses TDD where feasible — write a failing DOM-based assertion in a `tests/manual.html` page, then make it pass.
- **HTML structure** is verified by opening the page in a browser and visually confirming the rendered layout matches the spec's template.
- **CSS** is verified by the same browser check plus DevTools contrast inspection.
- **Performance + a11y** verified via Lighthouse at the deploy boundary.
- **Commits** happen at meaningful checkpoints per CLAUDE.md §15.

Where a step says "verify in browser", the exact checks are enumerated. No hand-waving.

---

## Pre-flight

Before Task 1, confirm:
- Student has a GitHub account.
- Student has authorized git to push to their account (SSH key or token).
- Working directory is `C:\dev\Project`.
- `C:\dev\Project\CLAUDE.md` exists.
- `C:\dev\Project\docs\superpowers\specs\2026-04-20-site1101-portfolio-design.md` exists.

---

## Task 1: Initialize repository and enable GitHub Pages

**Goal:** Fresh git repo, first commit on disk, GitHub remote created, Pages enabled, empty-but-live Home URL verifies the hosting pipeline before any real code lands.

**Files:**
- Create: `C:\dev\Project\.gitignore`
- Create: `C:\dev\Project\index.html` (temporary `Hello` content)
- Modify: none
- Test: manual browser check on published URL

- [ ] **Step 1: Create `.gitignore`**

Create `C:\dev\Project\.gitignore` with exactly:

```
# OS + editor
.DS_Store
Thumbs.db
.vscode/
.idea/

# Environment
.env
.env.local

# Logs
*.log
npm-debug.log*

# Node (unused on this project, defensive)
node_modules/

# Build output (none expected, defensive)
dist/
build/
.next/
.vercel/

# Image sources (delivered versions are checked in; sources stay local)
assets/img/source/

# Claude memory/plugin cache artifacts
.remember/
```

- [ ] **Step 2: Create temporary Home placeholder**

Create `C:\dev\Project\index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Hello — SITE 1101</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <p>Hello. Under construction.</p>
</body>
</html>
```

- [ ] **Step 3: Initialize git and make first commit**

Run (each line as its own command, in `C:\dev\Project`):

```bash
git init
git add .gitignore CLAUDE.md index.html
git add docs/superpowers/specs/2026-04-20-site1101-portfolio-design.md
git add docs/superpowers/plans/2026-04-20-site1101-foundation-and-home.md
git commit -m "chore(repo): initialize repository with spec, plan, and hello placeholder"
```

Expected: commit succeeds, `git log --oneline` shows one commit.

- [ ] **Step 4: Create GitHub remote and push**

Ask the student for:
- Their GitHub username (set as `<USER>` below).
- Confirm repository name `SITE-1101` (default) or override.

Then run (replace `<USER>`):

```bash
gh repo create <USER>/SITE-1101 --public --source=. --remote=origin --push
```

Or if `gh` CLI is not installed, student creates the empty public repo via GitHub UI, then:

```bash
git remote add origin https://github.com/<USER>/SITE-1101.git
git branch -M main
git push -u origin main
```

Expected: GitHub shows the repo with one commit containing `index.html`, `.gitignore`, `CLAUDE.md`, the spec, and this plan.

- [ ] **Step 5: Enable GitHub Pages**

Via GitHub UI: repo → Settings → Pages → Source: Deploy from a branch → Branch: `main` → Folder: `/ (root)` → Save.

Wait ~60 seconds for initial build.

- [ ] **Step 6: Verify live URL**

Visit `https://<USER>.github.io/SITE-1101/` in a browser.

Expected: page displays "Hello. Under construction." No 404.

If 404: wait another 60 seconds, hard-refresh. If still 404 after 5 minutes, check Pages settings match step 5.

- [ ] **Step 7: Tag the commit**

```bash
git tag phase-0-deploy-ok
git push --tags
```

This is a checkpoint marker — the hosting pipeline is proven working before any real code.

---

## Task 2: Scaffold directory tree and placeholder pages

**Goal:** Every route from spec §2.1 exists on disk as a placeholder `index.html`. Every asset folder exists. Subsequent tasks fill content; no task has to create directories ad hoc.

**Files:**
- Create: 7 `index.html` placeholder files (about + projects index + 5 project details). `index.html` at root already exists from Task 1.
- Create: all empty asset directories.

- [ ] **Step 1: Create route placeholder HTML**

Create each of these files with the same content below (adjust `<title>` and `<h1>` per route):

Paths:
- `C:\dev\Project\about\index.html`
- `C:\dev\Project\projects\index.html`
- `C:\dev\Project\projects\snake\index.html`
- `C:\dev\Project\projects\hour-of-code\index.html`
- `C:\dev\Project\projects\robotics\index.html`
- `C:\dev\Project\projects\2048\index.html`
- `C:\dev\Project\projects\flow-field\index.html`

Content template (replace `[PAGE_NAME]`):

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>[PAGE_NAME] — SITE 1101</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <h1>[PAGE_NAME]</h1>
  <p>Placeholder. Content lands in later tasks.</p>
</body>
</html>
```

Pairs:
- `about/index.html` → `[PAGE_NAME] = About`
- `projects/index.html` → `[PAGE_NAME] = Projects`
- `projects/snake/index.html` → `[PAGE_NAME] = Neon Snake`
- `projects/hour-of-code/index.html` → `[PAGE_NAME] = Hour of Code`
- `projects/robotics/index.html` → `[PAGE_NAME] = Robotics`
- `projects/2048/index.html` → `[PAGE_NAME] = 2048 Origami`
- `projects/flow-field/index.html` → `[PAGE_NAME] = Flow Field`

- [ ] **Step 2: Create asset directory skeleton with `.gitkeep` files**

Empty directories do not commit to git. Create a `.gitkeep` file in each:

Directories to create (each gets an empty `.gitkeep` file inside):

```
assets/css/components/
assets/css/pages/
assets/js/game/shared/
assets/js/game/snake/
assets/js/game/2048/
assets/js/game/flow-field/
assets/img/profile/
assets/img/projects/snake/
assets/img/projects/hour-of-code/
assets/img/projects/robotics/
assets/img/projects/2048/
assets/img/projects/flow-field/
assets/img/og/
assets/fonts/
assets/files/
docs/
```

Use the Write tool to create `C:\dev\Project\<path>\.gitkeep` as an empty file in each listed directory.

- [ ] **Step 3: Verify the tree**

Run `ls -R` or browse `C:\dev\Project`. Confirm tree matches spec §2.2. Eight `index.html` files total (root + about + projects index + 5 project details).

- [ ] **Step 4: Commit**

```bash
git add about/ projects/ assets/ docs/
git commit -m "chore(repo): scaffold directory tree and placeholder pages per spec §2.2"
```

---

## Task 3: Write `reset.css`

**Goal:** Modern minimal CSS reset that normalizes browser defaults without being prescriptive. No opinions about body font, colors, or sizes — those come in tokens.css + base.css.

**Files:**
- Create: `C:\dev\Project\assets\css\reset.css`

- [ ] **Step 1: Write the reset**

Create `assets/css/reset.css`:

```css
/* reset.css — modern minimal reset
   Rationale: zero-out browser defaults that fight typography and layout.
   Keep it small — no opinionated styling here. */

*, *::before, *::after {
  box-sizing: border-box;
}

* {
  margin: 0;
}

html {
  -webkit-text-size-adjust: 100%;
  -moz-text-size-adjust: 100%;
  text-size-adjust: 100%;
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}

body {
  min-height: 100dvh;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}

input, button, textarea, select {
  font: inherit;
  color: inherit;
}

button {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}

p, h1, h2, h3, h4, h5, h6 {
  overflow-wrap: break-word;
}

ul, ol {
  list-style: none;
  padding: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
```

- [ ] **Step 2: Commit**

```bash
git add assets/css/reset.css
git commit -m "feat(css): add modern minimal reset"
```

---

## Task 4: Write `tokens.css`

**Goal:** Design tokens — colors (light + dark), type scale, spacing, radius, shadow, motion. One file, one source of truth. No component-specific values.

**Files:**
- Create: `C:\dev\Project\assets\css\tokens.css`

- [ ] **Step 1: Write the tokens file**

Create `assets/css/tokens.css`:

```css
/* tokens.css — design tokens per spec §3
   Every visual constant lives here. Components and pages consume these. */

:root {
  /* ---------- Color ---------- */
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

  /* Per-game overrides applied via body class on project detail pages */
  --accent-snake: #1E8A8A;
  --accent-2048:  #D69A2E;
  --accent-flow:  #8A6FD6;

  /* ---------- Type scale (fluid major-third) ---------- */
  --step--1: clamp(0.83rem, 0.80rem + 0.20vw, 0.94rem);
  --step-0:  clamp(1.00rem, 0.95rem + 0.30vw, 1.13rem);
  --step-1:  clamp(1.25rem, 1.18rem + 0.40vw, 1.41rem);
  --step-2:  clamp(1.56rem, 1.46rem + 0.60vw, 1.76rem);
  --step-3:  clamp(1.95rem, 1.80rem + 0.90vw, 2.20rem);
  --step-4:  clamp(2.44rem, 2.22rem + 1.30vw, 2.75rem);
  --step-5:  clamp(3.05rem, 2.74rem + 1.90vw, 3.43rem);
  --step-6:  clamp(3.81rem, 3.38rem + 2.60vw, 4.29rem);

  --font-display: "Fraunces", Georgia, serif;
  --font-body:    "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono:    "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  --lh-tight:   1.15;
  --lh-body:    1.6;
  --ls-display: -0.02em;
  --ls-mono:    0.08em;

  /* ---------- Spacing (4/8 rhythm, fluid at section level) ---------- */
  --s-1: 0.25rem;
  --s-2: 0.5rem;
  --s-3: 0.75rem;
  --s-4: 1rem;
  --s-5: 1.5rem;
  --s-6: 2rem;
  --s-7: 3rem;
  --s-8: 4rem;
  --s-section: clamp(3rem, 6vw, 6rem);

  --container:        1280px;
  --container-narrow: 68ch;

  /* ---------- Radius ---------- */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;

  /* ---------- Shadow ---------- */
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.04);
  --shadow-md: 0 4px 12px rgb(0 0 0 / 0.08);
  --shadow-lg: 0 16px 40px rgb(0 0 0 / 0.12);

  /* ---------- Motion ---------- */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-sm: 180ms;
  --dur-md: 360ms;
  --dur-lg: 600ms;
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

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add assets/css/tokens.css
git commit -m "feat(css): add design tokens (tokyo grid, teal accent, fluid type scale)"
```

---

## Task 5: Self-host fonts

**Goal:** Fraunces 700, Inter 400 + 500, JetBrains Mono 400 delivered from `assets/fonts/`, Latin-subset, WOFF2, `font-display: swap`, single-weight preload for Fraunces 700.

**Files:**
- Create: `assets/fonts/fraunces-700.woff2`
- Create: `assets/fonts/inter-400.woff2`
- Create: `assets/fonts/inter-500.woff2`
- Create: `assets/fonts/jetbrains-mono-400.woff2`
- Create: `assets/css/fonts.css`

- [ ] **Step 1: Acquire font files**

Download Latin-subset WOFF2 files from the following sources:

- **Fraunces (700):** https://fonts.google.com/specimen/Fraunces → Download family → extract WOFF2 at weight 700. Or use `google-webfonts-helper` (gwfh.mranftl.com) → choose Fraunces → charsets: Latin → styles: 700 regular → download.
- **Inter (400, 500):** same source, Inter family, weights 400 + 500, Latin.
- **JetBrains Mono (400):** same source, JetBrains Mono family, weight 400, Latin.

Licensing: all three are SIL Open Font License 1.1 — free to self-host and redistribute. Include the license file `assets/fonts/OFL.txt` (download from any source listed in the family).

Rename files to:
- `fraunces-700.woff2`
- `inter-400.woff2`
- `inter-500.woff2`
- `jetbrains-mono-400.woff2`

Place all four in `C:\dev\Project\assets\fonts\`.

- [ ] **Step 2: Write `fonts.css`**

Create `C:\dev\Project\assets\css\fonts.css`:

```css
/* fonts.css — self-hosted @font-face declarations
   Loaded before tokens.css consumes the font stacks.
   Latin subset only; file sizes target ~15–25 KB each. */

@font-face {
  font-family: "Fraunces";
  src: url("../fonts/fraunces-700.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Inter";
  src: url("../fonts/inter-400.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Inter";
  src: url("../fonts/inter-500.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "JetBrains Mono";
  src: url("../fonts/jetbrains-mono-400.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

- [ ] **Step 3: Verify file sizes**

Run:

```bash
ls -la assets/fonts/
```

Expected: all four `.woff2` files exist and each is smaller than 40 KB. If any are larger, the Latin subset was not applied — re-download via `google-webfonts-helper` with Latin charset only.

- [ ] **Step 4: Commit**

```bash
git add assets/fonts/ assets/css/fonts.css
git commit -m "feat(fonts): self-host fraunces, inter, jetbrains mono (latin subset)"
```

---

## Task 6: Write `base.css`

**Goal:** Element-level defaults that consume tokens — body font stack, heading weights, link styling, skip-link, `.sr-only`, `.container`, prose column. One file, no components yet.

**Files:**
- Create: `C:\dev\Project\assets\css\base.css`

- [ ] **Step 1: Write the base styles**

Create `assets/css/base.css`:

```css
/* base.css — element defaults + layout primitives
   Consumes tokens; components override where needed. */

body {
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: var(--step-0);
  line-height: var(--lh-body);
  hanging-punctuation: first last;
  font-feature-settings: "tnum";
}

/* ---------- Typography ---------- */

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  font-weight: 700;
  line-height: var(--lh-tight);
  letter-spacing: var(--ls-display);
  color: var(--ink);
}

h1 { font-size: var(--step-4); }
h2 { font-size: var(--step-3); }
h3 { font-size: var(--step-2); }
h4 { font-size: var(--step-1); }

p {
  max-width: var(--container-narrow);
}

p + p {
  margin-top: var(--s-4);
}

a {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
  transition: color var(--dur-sm) var(--ease-out);
}

a:hover {
  color: var(--ink);
}

strong {
  font-weight: 500;
}

code, kbd, samp, pre {
  font-family: var(--font-mono);
  font-size: 0.95em;
}

/* ---------- Mono label utility (Tokyo Grid signature) ---------- */

.mono-label {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
}

/* ---------- Layout primitives ---------- */

.container {
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding-inline: max(var(--s-4), env(safe-area-inset-left));
}

.container-narrow {
  width: 100%;
  max-width: var(--container-narrow);
  margin-inline: auto;
  padding-inline: var(--s-4);
}

.section {
  padding-block: var(--s-section);
}

.stack > * + * {
  margin-top: var(--s-4);
}

.stack-lg > * + * {
  margin-top: var(--s-6);
}

/* ---------- Rule line ---------- */

hr, .rule {
  border: 0;
  border-top: 1px solid var(--rule);
  margin-block: var(--s-6);
}

/* ---------- Accessibility primitives ---------- */

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  top: -100px;
  left: var(--s-4);
  background: var(--ink);
  color: var(--bg);
  padding: var(--s-3) var(--s-5);
  border-radius: var(--radius-sm);
  text-decoration: none;
  z-index: 1000;
  transition: top var(--dur-sm) var(--ease-out);
}

.skip-link:focus {
  top: var(--s-4);
  color: var(--bg);
}

:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* ---------- Images (CLS prevention) ---------- */

img {
  height: auto;
}

/* ---------- Hover gating (don't stick on touch) ---------- */

@media (hover: none) {
  a:hover { color: var(--accent); }
}
```

- [ ] **Step 2: Commit**

```bash
git add assets/css/base.css
git commit -m "feat(css): add base element defaults, layout primitives, skip link"
```

---

## Task 7: Build nav component

**Goal:** Sticky nav with backdrop blur, wordmark, three text links, GitHub + Codecademy icon links. Mobile: hamburger via `<details>`. Active-link highlighting via `nav.js` that compares `location.pathname`. Inline SVG icons with accessible labels.

**Files:**
- Create: `C:\dev\Project\assets\css\components\nav.css`
- Create: `C:\dev\Project\assets\js\nav.js`

- [ ] **Step 1: Write `nav.css`**

Create `assets/css/components/nav.css`:

```css
/* components/nav.css — sticky top nav
   Mobile: hamburger via <details>. Desktop: inline links. */

.site-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--rule);
}

.site-nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--s-4);
  padding-block: var(--s-3);
}

.site-nav__wordmark {
  font-family: var(--font-display);
  font-size: var(--step-1);
  font-weight: 700;
  letter-spacing: var(--ls-display);
  color: var(--ink);
  text-decoration: none;
}

.site-nav__wordmark:hover {
  color: var(--accent);
}

.site-nav__links {
  display: none;                 /* hidden on mobile */
  align-items: center;
  gap: var(--s-5);
}

.site-nav__link {
  font-family: var(--font-body);
  font-size: var(--step-0);
  color: var(--ink-muted);
  text-decoration: none;
  padding-block: var(--s-2);
  border-bottom: 2px solid transparent;
  transition: color var(--dur-sm) var(--ease-out),
              border-color var(--dur-sm) var(--ease-out);
}

.site-nav__link:hover,
.site-nav__link[aria-current="page"] {
  color: var(--ink);
  border-bottom-color: var(--accent);
}

.site-nav__icons {
  display: flex;
  align-items: center;
  gap: var(--s-3);
}

.site-nav__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: var(--ink-muted);
  border-radius: var(--radius-sm);
  transition: color var(--dur-sm) var(--ease-out),
              background var(--dur-sm) var(--ease-out);
}

.site-nav__icon:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.site-nav__icon svg {
  width: 20px;
  height: 20px;
}

/* ---------- Mobile hamburger via <details> ---------- */

.site-nav__menu {
  display: block;
}

.site-nav__menu[open] .site-nav__menu-summary::after {
  content: "✕";
}

.site-nav__menu-summary {
  list-style: none;
  cursor: pointer;
  padding: var(--s-3);
  font-size: var(--step-1);
  color: var(--ink);
}

.site-nav__menu-summary::-webkit-details-marker {
  display: none;
}

.site-nav__menu-summary::after {
  content: "☰";
  font-family: var(--font-mono);
}

.site-nav__menu-panel {
  position: absolute;
  inset: 100% 0 auto 0;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--rule);
  padding: var(--s-5) var(--s-4);
  display: flex;
  flex-direction: column;
  gap: var(--s-4);
  box-shadow: var(--shadow-md);
}

.site-nav__menu-panel .site-nav__link {
  font-size: var(--step-1);
  padding-block: var(--s-3);
}

/* ---------- Desktop: show inline links, hide hamburger ---------- */

@media (min-width: 768px) {
  .site-nav__menu {
    display: none;
  }
  .site-nav__links {
    display: flex;
  }
}
```

- [ ] **Step 2: Write `nav.js`**

Create `assets/js/nav.js`:

```js
/* nav.js — active-link highlighting + hamburger close on route change
   Loaded as <script type="module" defer> on every page. */

const path = window.location.pathname.replace(/\/+$/, "") || "/";

document.querySelectorAll("[data-nav-link]").forEach((link) => {
  const href = link.getAttribute("href");
  if (!href) return;
  const linkPath = new URL(href, window.location.href).pathname.replace(/\/+$/, "") || "/";
  if (linkPath === path) {
    link.setAttribute("aria-current", "page");
  }
});

// Close mobile hamburger on navigation
document.querySelectorAll(".site-nav__menu .site-nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    const details = link.closest("details");
    if (details) details.open = false;
  });
});
```

- [ ] **Step 3: Note — HTML partial written in Task 10**

The nav markup is added to Home (and every other page) in Task 10. The nav CSS + JS are in place; the markup is applied once in context.

- [ ] **Step 4: Commit**

```bash
git add assets/css/components/nav.css assets/js/nav.js
git commit -m "feat(nav): add sticky nav styles and active-link script"
```

---

## Task 8: Build footer component

**Goal:** Four-column footer (stacked on mobile) with wordmark + tagline, nav links, icon row + last-pushed stamp, colophon.

**Files:**
- Create: `C:\dev\Project\assets\css\components\footer.css`

- [ ] **Step 1: Write `footer.css`**

Create `assets/css/components/footer.css`:

```css
/* components/footer.css — four-column footer, stacked on mobile. */

.site-footer {
  background: var(--bg-elevated);
  border-top: 1px solid var(--rule);
  padding-block: var(--s-7);
  margin-top: var(--s-8);
}

.site-footer__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--s-6);
}

.site-footer__col h2 {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  margin-bottom: var(--s-3);
  font-weight: 400;
}

.site-footer__wordmark {
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: 700;
  color: var(--ink);
}

.site-footer__tagline {
  color: var(--ink-muted);
  font-size: var(--step--1);
  margin-top: var(--s-2);
}

.site-footer__links {
  display: flex;
  flex-direction: column;
  gap: var(--s-2);
}

.site-footer__links a {
  color: var(--ink-muted);
  text-decoration: none;
}

.site-footer__links a:hover {
  color: var(--accent);
}

.site-footer__icons {
  display: flex;
  gap: var(--s-3);
  margin-bottom: var(--s-3);
}

.site-footer__icons a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--ink-muted);
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  transition: color var(--dur-sm) var(--ease-out),
              border-color var(--dur-sm) var(--ease-out);
}

.site-footer__icons a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.site-footer__icons svg {
  width: 18px;
  height: 18px;
}

.site-footer__stamp {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  color: var(--ink-subtle);
}

.site-footer__colophon {
  color: var(--ink-subtle);
  font-size: var(--step--1);
  line-height: 1.5;
}

@media (min-width: 768px) {
  .site-footer__grid {
    grid-template-columns: 2fr 1fr 1fr 2fr;
    gap: var(--s-5);
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add assets/css/components/footer.css
git commit -m "feat(footer): add 4-column footer styles (stacked on mobile)"
```

---

## Task 9: Build button, card, hero components

**Goal:** Three reusable components consumed by Home (and later the Projects index). Button comes in primary + secondary variants. Card supports cover image + mono number + title + description + tag row. Hero holds the headline + profile photo + CTAs.

**Files:**
- Create: `C:\dev\Project\assets\css\components\button.css`
- Create: `C:\dev\Project\assets\css\components\card.css`
- Create: `C:\dev\Project\assets\css\components\hero.css`

- [ ] **Step 1: Write `button.css`**

Create `assets/css/components/button.css`:

```css
/* components/button.css — primary + secondary variants. */

.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--s-2);
  padding: 0.85rem 1.35rem;
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: var(--step-0);
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  transition: transform var(--dur-sm) var(--ease-out),
              background var(--dur-sm) var(--ease-out),
              color var(--dur-sm) var(--ease-out);
  cursor: pointer;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-ink);
}

.btn-primary:hover {
  transform: translateY(-1px);
  color: var(--accent-ink);
}

.btn-secondary {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--rule);
}

.btn-secondary:hover {
  border-color: var(--ink);
  color: var(--ink);
}

.btn-link {
  display: inline-flex;
  align-items: center;
  gap: var(--s-2);
  color: var(--ink);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.3em;
  transition: text-decoration-thickness var(--dur-sm) var(--ease-out),
              text-underline-offset var(--dur-sm) var(--ease-out);
}

.btn-link:hover {
  text-decoration-thickness: 2px;
  text-underline-offset: 0.4em;
  color: var(--ink);
}
```

- [ ] **Step 2: Write `card.css`**

Create `assets/css/components/card.css`:

```css
/* components/card.css — project card with cover + mono number + title + tags */

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--s-3);
  padding: var(--s-4);
  background: var(--bg-elevated);
  border: 1px solid var(--rule);
  border-radius: var(--radius-md);
  transition: border-color var(--dur-md) var(--ease-out),
              transform var(--dur-md) var(--ease-out);
}

@media (hover: hover) {
  .card:has(a:hover),
  .card:focus-within {
    border-color: var(--accent);
  }

  .card:has(a:hover) .card__cover img,
  .card:focus-within .card__cover img {
    transform: scale(1.03);
  }
}

.card__cover {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: var(--rule);
}

.card__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--dur-lg) var(--ease-out);
}

.card__number {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
}

.card__title {
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: 700;
  letter-spacing: var(--ls-display);
  line-height: var(--lh-tight);
}

.card__title a {
  color: var(--ink);
  text-decoration: none;
}

.card__title a::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: var(--radius-md);
}

.card__desc {
  color: var(--ink-muted);
  font-size: var(--step--1);
  line-height: 1.5;
  max-width: none;
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-2);
  margin-top: auto;
}

.card__tag {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
  padding: var(--s-1) var(--s-2);
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
}
```

- [ ] **Step 3: Write `hero.css`**

Create `assets/css/components/hero.css`:

```css
/* components/hero.css — home hero with headline, photo, CTAs */

.hero {
  min-height: min(88vh, 760px);
  padding-block: var(--s-section);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--s-6);
}

.hero__label {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: var(--ls-mono);
  text-transform: uppercase;
  color: var(--ink-subtle);
}

.hero__headline {
  font-family: var(--font-display);
  font-size: var(--step-6);
  font-weight: 700;
  line-height: var(--lh-tight);
  letter-spacing: var(--ls-display);
  color: var(--ink);
  max-width: 20ch;
}

.hero__lead {
  font-size: var(--step-1);
  color: var(--ink-muted);
  max-width: 52ch;
  line-height: 1.5;
}

.hero__photo {
  width: min(100%, 360px);
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-md);
  object-fit: cover;
  background: var(--rule);
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-4);
  align-items: center;
}

@media (min-width: 768px) {
  .hero {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    align-items: center;
    gap: var(--s-7);
  }

  .hero__body {
    display: flex;
    flex-direction: column;
    gap: var(--s-5);
  }

  .hero__photo {
    justify-self: end;
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add assets/css/components/button.css assets/css/components/card.css assets/css/components/hero.css
git commit -m "feat(components): add button, card, hero component styles"
```

---

## Task 10: Build the Home page

**Goal:** Full `index.html` with hero, featured-projects strip (3 cards using placeholder covers), rendered nav + footer. All component CSS is linked; scroll reveal wired. GitHub + Codecademy icons are inline SVGs.

**Files:**
- Modify: `C:\dev\Project\index.html` (replace the Task 1 placeholder)
- Create: `C:\dev\Project\assets\css\pages\home.css`
- Create: `C:\dev\Project\assets\js\reveal.js`
- Create: `C:\dev\Project\assets\img\profile\placeholder.svg`
- Create: `C:\dev\Project\assets\img\projects\snake\cover-placeholder.svg`
- Create: `C:\dev\Project\assets\img\projects\2048\cover-placeholder.svg`
- Create: `C:\dev\Project\assets\img\projects\flow-field\cover-placeholder.svg`

- [ ] **Step 1: Write `reveal.js`**

Create `assets/js/reveal.js`:

```js
/* reveal.js — IntersectionObserver-based fade-in for [data-reveal] elements */

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -80px 0px" });

  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
} else {
  document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
}
```

- [ ] **Step 2: Write `pages/home.css`**

Create `assets/css/pages/home.css`:

```css
/* pages/home.css — home-specific layout (hero + featured strip) */

[data-reveal] {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity var(--dur-lg) var(--ease-out),
              transform var(--dur-lg) var(--ease-out);
}

[data-reveal].is-visible {
  opacity: 1;
  transform: none;
}

.home-featured {
  padding-block: var(--s-section);
  border-top: 1px solid var(--rule);
}

.home-featured__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--s-6);
  gap: var(--s-4);
  flex-wrap: wrap;
}

.home-featured__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: var(--s-5);
}

.home-featured__more {
  margin-top: var(--s-6);
  text-align: right;
}
```

- [ ] **Step 3: Create placeholder images (SVG)**

Create each file with a simple colored SVG so the layout renders before real images arrive.

`C:\dev\Project\assets\img\profile\placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360">
  <rect width="360" height="360" fill="#E7E4DC"/>
  <circle cx="180" cy="140" r="52" fill="#8A8A85"/>
  <rect x="80" y="220" width="200" height="100" rx="12" fill="#8A8A85"/>
  <text x="180" y="340" text-anchor="middle" font-family="monospace" font-size="14" fill="#4A4A48">[PROFILE PHOTO]</text>
</svg>
```

`C:\dev\Project\assets\img\projects\snake\cover-placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <rect width="600" height="400" fill="#1E8A8A"/>
  <text x="300" y="200" text-anchor="middle" font-family="monospace" font-size="36" fill="#FAFAF7" dominant-baseline="middle">NEON SNAKE</text>
  <text x="300" y="250" text-anchor="middle" font-family="monospace" font-size="14" fill="#FAFAF7" dominant-baseline="middle">P1 · PLACEHOLDER COVER</text>
</svg>
```

`C:\dev\Project\assets\img\projects\2048\cover-placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <rect width="600" height="400" fill="#D69A2E"/>
  <text x="300" y="200" text-anchor="middle" font-family="monospace" font-size="36" fill="#FAFAF7" dominant-baseline="middle">2048 ORIGAMI</text>
  <text x="300" y="250" text-anchor="middle" font-family="monospace" font-size="14" fill="#FAFAF7" dominant-baseline="middle">P4 · PLACEHOLDER COVER</text>
</svg>
```

`C:\dev\Project\assets\img\projects\flow-field\cover-placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <rect width="600" height="400" fill="#8A6FD6"/>
  <text x="300" y="200" text-anchor="middle" font-family="monospace" font-size="36" fill="#FAFAF7" dominant-baseline="middle">FLOW FIELD</text>
  <text x="300" y="250" text-anchor="middle" font-family="monospace" font-size="14" fill="#FAFAF7" dominant-baseline="middle">P5 · PLACEHOLDER COVER</text>
</svg>
```

- [ ] **Step 4: Rewrite `index.html`**

Overwrite `C:\dev\Project\index.html` with:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>[NAME] — SITE 1101 Portfolio</title>
  <meta name="description" content="Personal portfolio by [NAME], first-year [PROGRAM] at [UNIVERSITY]. Five projects built for SITE 1101 in vanilla HTML, CSS, and JavaScript.">
  <link rel="canonical" href="https://[USER].github.io/SITE-1101/">

  <!-- OG -->
  <meta property="og:title" content="[NAME] — SITE 1101 Portfolio">
  <meta property="og:description" content="Five projects built for SITE 1101 in vanilla HTML, CSS, and JavaScript.">
  <meta property="og:image" content="/SITE-1101/assets/img/og/home.jpg">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://[USER].github.io/SITE-1101/">
  <meta name="twitter:card" content="summary_large_image">

  <!-- Theme color tracks system mode -->
  <meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">

  <!-- Favicons -->
  <link rel="icon" href="/SITE-1101/favicon.svg" type="image/svg+xml">
  <link rel="alternate icon" href="/SITE-1101/favicon.ico">
  <link rel="apple-touch-icon" href="/SITE-1101/apple-touch-icon.png">

  <!-- Font preload: single display weight above fold -->
  <link rel="preload" as="font" href="/SITE-1101/assets/fonts/fraunces-700.woff2" type="font/woff2" crossorigin>

  <!-- CSS load order: reset → tokens → fonts → base → components → pages -->
  <link rel="stylesheet" href="/SITE-1101/assets/css/reset.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/tokens.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/fonts.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/base.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/nav.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/footer.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/button.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/card.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/components/hero.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/pages/home.css">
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
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>
          </svg>
        </a>
        <a class="site-nav__icon" href="[CODECADEMY_URL]" target="_blank" rel="noopener" aria-label="Codecademy profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3"/>
            <path d="M8 14h8"/>
            <path d="M8 10h5"/>
          </svg>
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

  <main id="main">

    <section class="hero container" aria-labelledby="hero-headline">
      <div class="hero__body">
        <p class="hero__label">01 / INTRO</p>
        <h1 class="hero__headline" id="hero-headline">Building, committing, learning in public.</h1>
        <p class="hero__lead">
          Hello — I'm <strong>[NAME]</strong>. First-year <strong>[PROGRAM]</strong> at <strong>[UNIVERSITY]</strong>.
          This is what I've made so far — five small projects, a short trail of commits, and honest notes on what didn't work.
        </p>
        <div class="hero__ctas">
          <a class="btn btn-primary" href="/SITE-1101/projects/">See projects →</a>
          <a class="btn-link" href="/SITE-1101/about/">Read about me</a>
        </div>
      </div>
      <img class="hero__photo"
           src="/SITE-1101/assets/img/profile/placeholder.svg"
           alt="Portrait placeholder for [NAME]"
           width="360" height="360">
    </section>

    <section class="home-featured container" aria-labelledby="featured-heading">
      <div class="home-featured__header">
        <div>
          <p class="hero__label">02 / FEATURED</p>
          <h2 id="featured-heading">Recent projects</h2>
        </div>
      </div>

      <div class="home-featured__grid" data-reveal>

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

      <p class="home-featured__more">
        <a class="btn-link" href="/SITE-1101/projects/">View all projects →</a>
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
        <p class="site-footer__colophon">
          Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch in HTML, CSS, and vanilla JavaScript. Hosted on GitHub Pages.
        </p>
      </div>
    </div>
  </footer>

  <script type="module" src="/SITE-1101/assets/js/nav.js" defer></script>
  <script type="module" src="/SITE-1101/assets/js/reveal.js" defer></script>
</body>
</html>
```

- [ ] **Step 5: Serve locally and verify**

Run (in `C:\dev\Project`):

```bash
python -m http.server 5500
```

Open `http://localhost:5500/` in a browser.

Visual checks:
- Hero headline "Building, committing, learning in public." renders in Fraunces 700.
- Three cards in a row on desktop (≥ 1024px), two or one on narrower viewports.
- Nav sticky at top with wordmark, three links, GitHub + Codecademy icons.
- Footer four-column on desktop, stacked below 768px.
- Skip link visible on Tab press before nav focuses.
- No console errors.
- No missing assets (Network panel, 404 count = 0).

Responsive checks (DevTools device toolbar):
- iPhone SE (375 × 667): one card per row, hamburger visible, hero photo below text.
- iPad (768 × 1024): two cards per row.
- 1440p: three cards per row with comfortable gutters.

Keyboard check: Tab through nav → hero CTA → featured cards → footer links. Every stop has a visible focus ring.

Note: On local `http://localhost:5500/`, the `/SITE-1101/` prefix in absolute paths breaks images. This is expected — those paths resolve correctly on the deployed GitHub Pages URL. For local dev you can run:

```bash
python -m http.server 5500 --directory .
```

and navigate to `http://localhost:5500/SITE-1101/` — but that requires the repo to live in a folder named `SITE-1101`. Alternative: temporarily run from the repo root and accept the broken image paths during local dev, or add a tiny `base-href` switch. For this project, deploying to the GitHub Pages URL is the authoritative visual check.

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/pages/home.css assets/js/reveal.js assets/img/profile/placeholder.svg assets/img/projects/
git commit -m "feat(home): scaffold hero, featured strip, nav, footer with placeholder art"
```

---

## Task 11: Create favicons and root artifacts

**Goal:** Favicon set (SVG + ICO + apple-touch), custom `404.html`, `sitemap.xml`, `robots.txt`.

**Files:**
- Create: `C:\dev\Project\favicon.svg`
- Create: `C:\dev\Project\favicon.ico` (generated, see step 2)
- Create: `C:\dev\Project\apple-touch-icon.png` (generated, see step 3)
- Create: `C:\dev\Project\404.html`
- Create: `C:\dev\Project\sitemap.xml`
- Create: `C:\dev\Project\robots.txt`

- [ ] **Step 1: Create `favicon.svg`**

Theme-aware SVG — monogram on teal square that inverts in dark mode via CSS media query on the SVG itself.

Create `C:\dev\Project\favicon.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <style>
    .bg { fill: #1E8A8A; }
    .fg { fill: #FAFAF7; font-family: "Fraunces", Georgia, serif; font-size: 20px; font-weight: 700; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #3FB5B5; }
      .fg { fill: #111114; }
    }
  </style>
  <rect class="bg" width="32" height="32" rx="6"/>
  <text class="fg" x="16" y="22" text-anchor="middle">S</text>
</svg>
```

(Replace `S` with the student's initial when they supply their name. Placeholder for now.)

- [ ] **Step 2: Generate `favicon.ico`**

Use `https://realfavicongenerator.net` or `https://www.favicon-generator.org`:
1. Upload `favicon.svg`.
2. Download the generated `favicon.ico` (16×16, 32×32, 48×48 multi-resolution).
3. Save to `C:\dev\Project\favicon.ico`.

If no internet access: create a trivial `favicon.ico` using ImageMagick:

```bash
magick convert -background "#1E8A8A" -resize 32x32 favicon.svg favicon.ico
```

- [ ] **Step 3: Generate `apple-touch-icon.png`**

180×180 PNG rendering of the SVG.

```bash
magick convert -background "#1E8A8A" -resize 180x180 favicon.svg apple-touch-icon.png
```

Or use realfavicongenerator.net and extract the `apple-touch-icon.png` file.

- [ ] **Step 4: Write `404.html`**

Create `C:\dev\Project\404.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>404 — Not found</title>
  <meta name="description" content="Page not found.">
  <meta name="theme-color" content="#1E8A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#3FB5B5" media="(prefers-color-scheme: dark)">
  <link rel="icon" href="/SITE-1101/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/SITE-1101/assets/css/reset.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/tokens.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/fonts.css">
  <link rel="stylesheet" href="/SITE-1101/assets/css/base.css">
  <style>
    body { display: grid; place-items: center; min-height: 100dvh; padding: var(--s-6); }
    .e404 { text-align: center; max-width: 40ch; }
    .e404__code { font-family: var(--font-mono); font-size: var(--step--1); letter-spacing: var(--ls-mono); text-transform: uppercase; color: var(--ink-subtle); margin-bottom: var(--s-4); }
    .e404__headline { font-family: var(--font-display); font-size: var(--step-5); line-height: var(--lh-tight); letter-spacing: var(--ls-display); margin-bottom: var(--s-5); }
    .e404__link { color: var(--accent); text-decoration: underline; text-underline-offset: 0.3em; }
  </style>
</head>
<body>
  <main class="e404">
    <p class="e404__code">404 / NOT FOUND</p>
    <h1 class="e404__headline">Nothing lives at this URL.</h1>
    <p><a class="e404__link" href="/SITE-1101/">Back to home →</a></p>
  </main>
</body>
</html>
```

- [ ] **Step 5: Write `sitemap.xml`**

Create `C:\dev\Project\sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://[USER].github.io/SITE-1101/</loc><priority>1.0</priority></url>
  <url><loc>https://[USER].github.io/SITE-1101/about/</loc><priority>0.8</priority></url>
  <url><loc>https://[USER].github.io/SITE-1101/projects/</loc><priority>0.8</priority></url>
  <url><loc>https://[USER].github.io/SITE-1101/projects/snake/</loc><priority>0.7</priority></url>
  <url><loc>https://[USER].github.io/SITE-1101/projects/hour-of-code/</loc><priority>0.7</priority></url>
  <url><loc>https://[USER].github.io/SITE-1101/projects/robotics/</loc><priority>0.7</priority></url>
  <url><loc>https://[USER].github.io/SITE-1101/projects/2048/</loc><priority>0.7</priority></url>
  <url><loc>https://[USER].github.io/SITE-1101/projects/flow-field/</loc><priority>0.7</priority></url>
</urlset>
```

- [ ] **Step 6: Write `robots.txt`**

Create `C:\dev\Project\robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://[USER].github.io/SITE-1101/sitemap.xml
```

- [ ] **Step 7: Commit**

```bash
git add favicon.svg favicon.ico apple-touch-icon.png 404.html sitemap.xml robots.txt
git commit -m "feat(root): add favicon set, 404, sitemap, robots"
```

---

## Task 12: Write `README.md`

**Goal:** README per CLAUDE.md §16 — title, live URL, screenshots slot, tech list, design reference, local dev instructions, structure, pages, a11y/perf notes, AI chat log link, credits, license.

**Files:**
- Create: `C:\dev\Project\README.md`

- [ ] **Step 1: Write the README**

Create `C:\dev\Project\README.md`:

```markdown
# SITE 1101 Personal Portfolio

First-year personal portfolio for SITE 1101 (Principles of Information Systems, Spring 2026). Static site, HTML + CSS + vanilla JavaScript, hosted on GitHub Pages.

**Live URL:** https://[USER].github.io/SITE-1101/

## Screenshots

_Screenshots land here once Home + Projects pages are stable._

- `docs/screens/home.png`
- `docs/screens/projects.png`
- `docs/screens/snake.png`

## Tech

- HTML5, CSS (custom properties, fluid typography, auto-fit grid).
- Vanilla ES modules — no framework, no bundler, no build step.
- Self-hosted fonts: Fraunces 700, Inter 400/500, JetBrains Mono 400 (Latin subset, SIL OFL 1.1).
- GitHub Pages for hosting.

## Design reference

Chosen direction: **Tokyo Grid** (see `docs/design-reference.png`). Numbered section labels, monospace metadata, teal accent (`#1E8A8A`), Fraunces serif headlines over Inter body.

## Local development

```bash
# 1. Clone
git clone https://github.com/[USER]/SITE-1101.git
cd SITE-1101

# 2. Serve
python -m http.server 5500
# or open with VSCode Live Server extension

# 3. Visit
open http://localhost:5500/
```

Deployed to GitHub Pages on every push to `main`.

## Project structure

```
/
├── index.html                  Home
├── about/                      About
├── projects/
│   ├── index.html              Projects index
│   ├── snake/                  P1 Neon Snake (playable)
│   ├── hour-of-code/           P2 Hour of Code
│   ├── robotics/               P3 Robotics
│   ├── 2048/                   P4 2048 Origami (playable)
│   └── flow-field/             P5 Flow Field (generative art)
├── assets/
│   ├── css/                    reset, tokens, base, components/, pages/
│   ├── js/                     nav, reveal, game/shared/*, game/<slug>/*
│   ├── img/
│   └── fonts/
├── docs/
│   ├── ai-chat-log.md          Full AI conversation used to build this site
│   └── design-reference.png    Tokyo Grid reference board
├── 404.html
├── sitemap.xml
├── robots.txt
└── README.md
```

## Pages

- **Home** — hero, short positioning statement, three featured projects.
- **About** — program, stack, activities, personal.
- **Projects** — five-card grid leading to per-project detail pages.
- **P1 Neon Snake** — grid-tick arcade in vanilla canvas, fixed-timestep loop.
- **P2 Hour of Code** — coursework write-up.
- **P3 Robotics** — coursework write-up.
- **P4 2048 Origami** — tile puzzle rendered in DOM + CSS Grid.
- **P5 Flow Field** — generative art after @yuruyurau, 6,000 particles in a sine-wave flow field.

## Accessibility

Target: WCAG 2.2 AA.

- Semantic landmarks, single `<h1>` per page.
- Skip link first focusable on every page.
- Visible focus rings throughout.
- `prefers-reduced-motion` honored globally.
- `prefers-color-scheme` dark-mode parity.
- Keyboard-only nav tested at each commit boundary.

## Performance

Targets (Lighthouse mobile):

- Performance ≥ 90
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO ≥ 95

Image pipeline: `<picture>` with AVIF → WebP → JPG fallback, explicit `width`/`height` for zero CLS, `loading="lazy"` on everything below the fold.

## AI chat log

The complete raw conversation with the AI agent used to build this site is at `docs/ai-chat-log.md`. Required by SITE 1101 Project 04 rubric — includes every request, every response, every dead end.

## Credits

- Typefaces: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://www.jetbrains.com/mono/) — all SIL OFL 1.1.
- GitHub + Codecademy icons: inline SVG, [Simple Icons](https://simpleicons.org) derivatives, CC0.
- Design inspiration: yuruyurau on X, tsubuyaki-processing community (referenced in Project 5).

## License

Source code: MIT. Content (text, images): © 2026 [NAME], all rights reserved unless noted.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs(readme): write project overview per claude.md §16"
```

---

## Task 13: Seed AI chat log and design reference

**Goal:** Rubric-critical artifacts in place — `docs/ai-chat-log.md` seeded with Session 1 content, `docs/design-reference.png` placed (student supplies after picking a reference).

**Files:**
- Create: `C:\dev\Project\docs\ai-chat-log.md`
- Request from student: `C:\dev\Project\docs\design-reference.png`

- [ ] **Step 1: Write the chat log seed**

Create `C:\dev\Project\docs\ai-chat-log.md`:

```markdown
# AI Chat Log — SITE 1101 Portfolio

> Required artifact for SITE 1101 Project 04 submission.
> Raw conversation only — no summaries. Append every working session.

---

## Session — 2026-04-20

**Agent:** Claude Opus 4.7 via Claude Code CLI
**Goal of session:** Brainstorm scope + write implementation plan for Phases 0–3 (foundation + Home page).

### Transcript

[PASTE THE ENTIRE RAW CONVERSATION FROM THE CURSOR/VSCODE AI PANEL HERE.
Including: every user message, every AI response, every tool call summary shown in the UI.
Do not summarize. Do not redact dead ends. Do not abbreviate. Preserve formatting.]

---

## Session — [NEXT DATE]

**Agent:**
**Goal of session:**

### Transcript

[PASTE RAW CONVERSATION]

---
```

- [ ] **Step 2: Request design reference from student**

Ask the student:
> "Pick a design reference image — something that inspired the look of your site. It can be a screenshot of another portfolio, a Pinterest mood board image, a Figma community file thumbnail, or a photo of a print layout. Save it as `docs/design-reference.png` (PNG preferred). Rubric requires either an image or a URL — image is safer."

If the student chooses a Tokyo Grid reference example, any of these work:
- A screenshot from a Japanese editorial magazine layout.
- A screenshot of a landing page using numbered section labels.
- A photo of a grid-system graphic design textbook page.

Until the student supplies it, place a temporary SVG placeholder so the README link doesn't 404. Create `C:\dev\Project\docs\design-reference.png` (PNG, ~800×600) — for now use an image-generation tool or placeholder service. If none available, create the file as a plain text note file instead and rename on student supply.

Simplest placeholder that satisfies git + rubric deferral: create `C:\dev\Project\docs\design-reference.md` reading:

```markdown
# Design reference

Placeholder. Student to replace with `design-reference.png` showing the Tokyo Grid inspiration board.

Draft direction:
- Numbered section labels (01 / 02 / 03).
- Monospace metadata.
- Editorial serif headlines (Fraunces) over sans body (Inter).
- Teal accent (#1E8A8A) on off-white canvas.
- Japanese craft aesthetic cue in project naming (Neon Snake, 2048 Origami, Flow Field).
```

Once student supplies the real PNG, delete this markdown placeholder.

- [ ] **Step 3: Commit**

```bash
git add docs/ai-chat-log.md docs/design-reference.md
git commit -m "docs: seed ai chat log and design reference placeholder"
```

---

## Task 14: Final deployment + verification

**Goal:** Push everything, verify live URL renders Home correctly, run Lighthouse mobile audit, confirm all metrics hit targets. This is the exit gate for Plan 1.

- [ ] **Step 1: Push to GitHub**

```bash
git push origin main
```

Expected: GitHub repo now shows ~14 commits total.

- [ ] **Step 2: Wait for Pages deploy**

GitHub Actions tab → Pages build and deployment should be green within 60–120 seconds.

- [ ] **Step 3: Verify live Home URL**

Visit `https://[USER].github.io/SITE-1101/` in Chrome (mobile + desktop emulation).

Confirm:
- Hero headline renders in Fraunces 700.
- Profile placeholder SVG visible.
- Three featured cards visible.
- Nav sticky with GitHub + Codecademy icons.
- Footer four-column on desktop, stacked on mobile.
- Skip link appears on first Tab.
- No console errors.
- No 404s in Network tab.

- [ ] **Step 4: Run Lighthouse mobile**

In Chrome DevTools → Lighthouse → Device: Mobile → Categories: all → Analyze.

Expected (all scores mobile):
- Performance: ≥ 90
- Accessibility: ≥ 95
- Best Practices: ≥ 95
- SEO: ≥ 95

If any score misses target, diagnose via the Opportunities + Diagnostics panels:

| Common miss | Fix |
|--|--|
| LCP > 2s | Ensure Fraunces 700 preload is present + `<img>` has explicit width/height |
| CLS > 0.05 | Check every `<img>` has width + height attrs; fonts use `font-display: swap` |
| Contrast failures | DevTools → Inspect → Contrast ratio badge; adjust token if needed |
| Missing meta description | Verify `<meta name="description">` on `<head>` |
| Missing `lang` attr | `<html lang="en">` present |
| Links without accessible name | Check nav + footer icon `aria-label`s |

Re-deploy and re-test until targets met.

- [ ] **Step 5: Run responsive matrix (CLAUDE.md §9.3)**

In Chrome DevTools device toolbar, test each:

- iPhone SE (375 × 667): one-column hero, hamburger nav, one card per row.
- iPhone 14 Pro (393 × 852): same posture.
- iPad (768 × 1024): two-column hero, desktop nav, two cards per row.
- MacBook Air 13" (1280 × 800): full desktop layout, three cards per row.
- 1440p (2560 × 1440): content centered in 1280px container.
- iPad rotation 1024 × 768: reflows cleanly.
- Desktop 200% text zoom: layout does not break, text remains readable, no horizontal scroll.

Every viewport passes or list blockers for next iteration.

- [ ] **Step 6: Tag the deploy**

```bash
git tag phase-3-home-live
git push --tags
```

- [ ] **Step 7: Append Session 1 chat log**

Student exports the Cursor/VSCode chat for Session 1 and pastes raw content into `docs/ai-chat-log.md` under the `## Session — 2026-04-20` heading.

Commit:

```bash
git add docs/ai-chat-log.md
git commit -m "docs(chat): append session 1 raw transcript"
git push
```

---

## Plan 1 exit criteria

Plan 1 is complete when all of the following are true. Verify each with the command/check shown.

| Criterion | Verify via |
|--|--|
| Repo public, live on GitHub | Visit `https://github.com/[USER]/SITE-1101` |
| Home URL loads with no errors | Browser at `https://[USER].github.io/SITE-1101/` |
| All component CSS loaded in correct order | DevTools Network tab, 7 CSS files, all 200 |
| Fonts render (Fraunces in hero headline) | Visual check of "Building, committing..." headline |
| Nav + footer present on Home | DOM inspect |
| GitHub + Codecademy icons link out | Hover → confirm `https://github.com/...` + Codecademy URL |
| Skip link reachable on Tab | Keyboard Tab → focus ring on "Skip to content" |
| Lighthouse mobile all ≥ 90/95/95/95 | DevTools → Lighthouse report |
| Responsive matrix passes | Device toolbar sweep |
| `docs/ai-chat-log.md` has Session 1 transcript | Line count > 50, contains raw Q&A |
| `docs/design-reference.md` or `.png` present | File exists |
| README.md exists | Open + scan |
| Favicon visible in browser tab | Visual check |
| ≥ 14 commits on `main` | `git log --oneline \| wc -l` |
| `phase-0-deploy-ok` + `phase-3-home-live` tags present | `git tag` |

---

## Handoff to Plan 2

After Plan 1 exits cleanly, proceed to **Plan 2: P1 Snake end-to-end + Projects baseline** which will cover:

- Projects index full build (5-card grid with placeholder covers for P2/P3).
- About page build with Three Dimensions framework.
- P2 Hour of Code + P3 Robotics stub detail pages (placeholder content, flagged for student fill).
- P1 Neon Snake: shared `loop.js` (TDD), shared `input.js` (TDD), `snake/state.js` (TDD), `snake/render.js`, `snake/index.js`, HUD, hiscore, SFX, screen shake, reduced-motion handling, full `projects/snake/index.html` with Build/Broke/Learned page.
- Session 2 chat log append.

---

## Notes for the student

Several `[BRACKETED]` placeholders need replacement before submission. Keep track:

- `[NAME]` — your full name (appears ~8 times across site chrome).
- `[PROGRAM]` — your degree/program.
- `[UNIVERSITY]` — your school name.
- `[USER]` — your GitHub username (appears in ~12 places: every absolute URL).
- `[CODECADEMY_URL]` — full URL to your Codecademy profile.
- `[YYYY-MM-DD]` — last-pushed stamp in footer (consider auto-updating via a tiny build script later, or update manually per push).
- `[PASTE THE ENTIRE RAW CONVERSATION...]` in `docs/ai-chat-log.md` — paste the Cursor/VSCode chat at session end.

A global find/replace on the repository before final submission is the cleanest way to handle these — open your editor, Search & Replace in Files, run on `[USER]` first, then `[NAME]`, then `[PROGRAM]`, then `[UNIVERSITY]`, then `[CODECADEMY_URL]`.

**If repository name is not `SITE-1101`:** every absolute URL in this plan uses the literal string `/SITE-1101/...` as the Pages base path. If the student picks a different repo name (e.g., `portfolio`, `my-site`), run a global find/replace on the string `SITE-1101` across the entire repo before final deploy — it appears ~60 times in HTML, CSS, sitemap, robots, and README.

**If hosting on the user-site URL** `<user>.github.io` (not a project site), replace every occurrence of `/SITE-1101/` with `/` — absolute paths then root from the domain, and no prefix is needed.

---

*End of Plan 1. 14 tasks, ~70 steps, ~14 commits at completion.*
