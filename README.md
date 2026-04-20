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
