# SITE 1101 Personal Portfolio

First-year personal portfolio for SITE 1101 (Principles of Information Systems, Spring 2026). Static site, HTML + CSS + vanilla JavaScript, hosted on GitHub Pages.

**Live URL:** https://svaliyev11275.github.io/SITE-1101/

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
git clone https://github.com/svaliyev11275/SITE-1101.git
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

- **Home** (`/`) — hero, short positioning statement, three featured projects.
- **About** (`/about/`) — academic, technical, personal (three-dimensions framework).
- **Projects** (`/projects/`) — five-card grid.
- **P1 Neon Snake** (`/projects/snake/`) — playable grid-tick arcade in vanilla canvas, fixed-timestep loop, pure-reducer state, mobile D-pad, oscillator SFX, reduced-motion safe.
- **P2 Hour of Code** (`/projects/hour-of-code/`) — coursework write-up. Replace `[STUDENT TO FILL]` pills with real content.
- **P3 Robotics** (`/projects/robotics/`) — coursework write-up (optional per brief — replace with alternate coursework if not completed).
- **P4 2048 Origami** (`/projects/2048/`) — playable tile puzzle rendered in DOM + CSS Grid, swipe + keyboard input, `moveLeft + rotate` reducer.
- **P5 Flow Field** (`/projects/flow-field/`) — generative art, 6,000 particles in a sine/cos flow field, Canvas additive blend, `Float32Array` particle pool.

All games persist high scores (where applicable) to `localStorage` under game-namespaced keys (`snake:hiscore`, `2048:hiscore`).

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

## Pre-deploy checklist

Before pushing to `main` for the final graded deploy, verify each:

### Student-fill placeholders

Global find/replace across the repo, in this order:

1. `svaliyev11275` → your GitHub username (appears in ~60 places).
2. `Shamir Valiyev` → your full name.
3. `BSIT` → your degree/program.
4. `ADA University` → your school name.
5. `Baku` → your home city.
6. `https://www.codecademy.com/profiles/ShamirValiyev` → full URL of your Codecademy profile.
7. `2026-04-21` → last-pushed stamp in each footer (8 files).
8. About-page bio blocks (`[OTHER COURSES]`, `[TOPICS]`, `[CLUBS / VOLUNTEERING / SIDE-PROJECTS]`, `[LANGUAGE / FRAMEWORK / LIBRARY]`, `[BOOK / COURSE / DOC]`, `[ONE PARAGRAPH ...]`).
9. `[STUDENT TO FILL]` pills on each project detail page (Snake, Hour of Code, Robotics, 2048, Flow Field) — 2-6 pills per page.
10. Hour of Code specifics: `[HOUR OF CODE PROJECT TITLE]`, `[ONE-SENTENCE PITCH]`, `[DATE]`, `[STACK]`, `[HOUR_OF_CODE_LINK]`.
11. Robotics specifics: `[ROBOTICS PROJECT TITLE]`, `[ROBOTICS PLATFORM / KIT]`, `[ROBOTICS_PROJECT_LINK]`.

### Binary assets

- [ ] `favicon.ico` at repo root (generate from `favicon.svg` via realfavicongenerator.net or ImageMagick).
- [ ] `apple-touch-icon.png` (180×180) at repo root.
- [ ] Four WOFF2 files in `assets/fonts/`: `fraunces-700.woff2`, `inter-400.woff2`, `inter-500.woff2`, `jetbrains-mono-400.woff2` (Latin subset, from `gwfh.mranftl.com`).

### Images

- [ ] Replace `assets/img/profile/placeholder.svg` with your real portrait (square preferred).
- [ ] Replace each `cover-placeholder.svg` under `assets/img/projects/<slug>/` with a real screenshot.

### Design reference

- [ ] Place `docs/design-reference.png`. Delete `docs/design-reference.md`.

### AI chat log

- [ ] Paste the full raw Claude Code / Cursor transcript into `docs/ai-chat-log.md`, replacing the `[PASTE THE ENTIRE RAW CONVERSATION ...]` placeholder. Missing or summarized log is **-25 points** per rubric. Do not redact.

### Repository + hosting

- [ ] Repo public on GitHub.
- [ ] Settings → Pages → Source: Deploy from a branch → Branch: `main` → `/ (root)`.
- [ ] Hard-refresh `https://<user>.github.io/SITE-1101/` after ~60 seconds; Home loads.
- [ ] Walk all 8 URLs: Home, About, Projects, Snake, Hour of Code, Robotics, 2048, Flow Field.
- [ ] DevTools Network tab on every page: zero 404 responses.
- [ ] DevTools Console: zero errors.

### Lighthouse mobile

| URL | Perf | A11y | BP | SEO |
|-----|-----:|-----:|---:|---:|
| `/` | ≥ 90 | ≥ 95 | ≥ 95 | ≥ 95 |
| `/about/` | ≥ 90 | ≥ 95 | ≥ 95 | ≥ 95 |
| `/projects/` | ≥ 90 | ≥ 95 | ≥ 95 | ≥ 95 |
| `/projects/snake/` | ≥ 85 | ≥ 95 | ≥ 95 | ≥ 95 |
| `/projects/2048/` | ≥ 85 | ≥ 95 | ≥ 95 | ≥ 95 |
| `/projects/flow-field/` | ≥ 85 | ≥ 95 | ≥ 90 | ≥ 95 |

### Responsive

Test each page at iPhone SE 375×667, iPad 768×1024, 1440p desktop. Zero horizontal scroll. Text readable at 200% text zoom.

### Commit discipline

- [ ] `git log --oneline | wc -l` ≥ 30 (Plans 1 + 2 + 3 produce ~44 total).
- [ ] All commits use Conventional Commit format.
- [ ] Tag the final commit `v1.0-submission`, push tags.

### Final submission artifacts (per rubric)

1. Live URL — `https://<user>.github.io/SITE-1101/`
2. Repo URL — `https://github.com/<user>/SITE-1101`
3. AI chat log URL — raw link to `docs/ai-chat-log.md` on GitHub
4. Design reference — link to `docs/design-reference.png` on GitHub

## Credits

- Typefaces: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://www.jetbrains.com/mono/) — all SIL OFL 1.1.
- GitHub + Codecademy icons: inline SVG, [Simple Icons](https://simpleicons.org) derivatives, CC0.
- Design inspiration: yuruyurau on X, tsubuyaki-processing community (referenced in Project 5).

## License

Source code: MIT. Content (text, images): © 2026 Shamir Valiyev, all rights reserved unless noted.
