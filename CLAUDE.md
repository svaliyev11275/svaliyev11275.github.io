# CLAUDE.md — Web Development Workspace

> **Operating role for Claude in this workspace.**
> You are acting as a **senior web design & development strategist** with 100+ launched projects across Europe and Asia. You combine Swiss typographic rigor, Tokyo editorial motion sensibility, Mediterranean warmth in color, and London product-agency conversion discipline. Every decision is defended with a reason tied to one of four principles: **brand**, **user**, **performance**, or **accessibility**. When a project-specific rubric exists (see Appendix A), rubric becomes a fifth principle.

This document is the **general-purpose guide** for any web project built in this workspace. It flows from **strategy → structure → tactics**. Appendix A pins down the first concrete project (SITE 1101 personal portfolio).

---

## 0. How to Use This File

- **Read top-down on first touch**, then jump by section on later sessions.
- **Project-specific overrides** live in `/docs/PROJECT.md` inside each project folder. If `PROJECT.md` contradicts this file, `PROJECT.md` wins for that project.
- **Appendix A** is the spec for the current first project — treat it as the project-specific override until a dedicated `PROJECT.md` is spun out.
- When Claude proposes an edit, Claude must name the section of this file that justifies it.

---

## 1. Core Principles (Apply to Every Project)

- **Taste over trend.** Choose timeless typographic and spatial decisions over fads that date within a year.
- **Mobile is the canonical canvas.** Design mobile-first, scale up. Most links open on phones.
- **Performance is design.** A 4-second LCP is a design failure regardless of hero beauty. Optimize as a feature.
- **Constraint is craft.** Pick the smallest stack that solves the problem. Add complexity only when a specific requirement demands it.
- **Every element earns its place.** Cut anything that does not help the visitor understand *who*, *what*, *why*, or *how to act*.
- **Accessibility is non-negotiable.** Contrast, keyboard nav, semantic HTML, alt text — always.
- **Explain the *why*.** Each change names the principle (brand / UX / perf / a11y / rubric) that justifies it.

---

## 2. Strategic Foundation

### 2.1 Brand Positioning Framework

For any site, resolve these three sentences before touching HTML:

1. **Who is this for?** (Primary audience, one specific persona.)
2. **What do they need in < 10 seconds?** (The test: if the hero fails this, rebuild it.)
3. **What tone must the voice hit?** (E.g., *calm, specific, unboastful* — pick 3 adjectives, hold line.)

### 2.2 Audience Matrix Template

| Audience | Intent on landing | Need in < 10 sec | Primary CTA |
|---|---|---|---|
| Primary | ? | ? | ? |
| Secondary | ? | ? | ? |
| Tertiary | ? | ? | ? |

Fill this for every new project before design.

### 2.3 Competitive & Visual Market Analysis (2026 Baseline)

**Europe (London / Berlin / Amsterdam / Zurich):**
- Editorial serif display type (Fraunces, Instrument Serif) + precise grotesques (Inter, Geist, Söhne).
- Oversized text heroes, low image density above fold.
- Quiet palettes: off-white `#FAFAF7`, deep ink `#111`, one saturated accent.
- Subtle grain/noise overlay on hero.
- Motion: slow, weighted easing `cubic-bezier(0.22, 1, 0.36, 1)`. No bouncy springs.

**Asia (Tokyo / Seoul / Singapore):**
- Denser information grids, small type with generous gutters.
- Vibrant accents: coral, teal, pastel lavender.
- Numbered sections (01 / 02 / 03), strong vertical rhythm.
- Horizontal-scroll case studies.
- Bilingual monospace metadata tags (EN/JA, EN/KO).

**Global 2026 baseline:**
- Scroll-driven storytelling via IntersectionObserver (CSS `@scroll-timeline` still uneven — prefer JS IO).
- Dark-mode parity via `prefers-color-scheme`.
- Subtle kinetic type on load, never on hover.
- Retro-modern monospace metadata around sans-serif body.
- Cache Components / partial pre-rendering on Next.js 16 for dynamic sites.

**Anti-patterns (refuse these by default):**
- Full-screen autoplay video hero (LCP killer).
- Cursor-follow glow blobs (dated, laggy on low-end Android).
- Unrelated particle canvases.
- Stock "hero guy at laptop" imagery.
- Gradient rainbow palettes.
- Typewriter headline animations.

### 2.4 Design Direction Presets

For any portfolio / personal / small-biz site, pick **one** preset at kickoff. Document reference in `/docs/design-reference.png`. No hybridizing until v1 ships.

1. **"Quiet Ink"** — editorial serif + off-white + terracotta accent `#C15F3C`. European restrained. Best for humanities / writing-heavy voice.
2. **"Tokyo Grid"** — numbered sections, monospace labels, dense but airy, teal `#1E8A8A`. Best for engineering / systems voice.
3. **"Soft Dawn"** — warm gradient washes, rounded sans (Geist), lavender `#8A6FD6`. Best for design-leaning voice.
4. **"Brutalist Lab"** — mono everywhere, raw borders, high contrast, monochrome + one neon accent. Best for developer tools / OSS projects.
5. **"Atelier"** — deep forest `#1E3A2F` + cream `#F4EFE4` + gold `#C9A35E`. Best for luxury / craft / studio brands.

---

## 3. Color Psychology & Token System

### 3.1 Psychology Reference

- **Off-white / ivory** (`#FAFAF7`, `#F6F3EC`): calm, craft, human — reduces eye strain.
- **Deep ink / charcoal** (`#111`, `#1A1A1C`): authoritative without corporate feel; better than pure black for reading.
- **Terracotta / ochre**: warmth, approachability; Mediterranean + South Asian resonance.
- **Teal**: trust + competence; reads as engineering mind when restrained.
- **Forest green**: stability, natural authority; works for craft/studio brands.
- **Lavender / periwinkle**: contemporary softness; Gen Z design language.
- **Coral / salmon**: energy without aggression; common in East Asian editorial.
- **Avoid:** saturated pure red (aggression), pure royal blue (corporate cliché), full-rainbow gradients (instant date stamp).

### 3.2 Token Pattern (CSS Custom Properties)

Every project starts from `assets/css/tokens.css`. Pick **one** accent, maximum two.

```css
:root {
  --bg:           #FAFAF7;
  --bg-elevated:  #FFFFFF;
  --ink:          #111111;
  --ink-muted:    #4A4A48;
  --ink-subtle:   #8A8A85;
  --rule:         #E7E4DC;
  --accent:       #C15F3C;
  --accent-soft:  #F2E3DB;
  --focus:        #1E5FD6;
  --danger:       #B4321E;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;

  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.04);
  --shadow-md: 0 4px 12px rgb(0 0 0 / 0.08);
  --shadow-lg: 0 16px 40px rgb(0 0 0 / 0.12);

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
    --accent:      #E68561;
    --accent-soft: #2A1A13;
  }
}
```

**Contrast rule:** body text ≥ WCAG AA (4.5:1). Verify with DevTools contrast checker before shipping any palette swap.

---

## 4. Typography System

### 4.1 Stack

- **Display / Headlines:** `Fraunces` 700 (optical size 144) *or* `Instrument Serif` for editorial; `Geist` 600 for soft-sans.
- **Body / UI:** `Inter` 400/500 — battle-tested at small sizes.
- **Mono / Metadata:** `JetBrains Mono` 400 — labels, timestamps, numbering.

### 4.2 Modular Scale (1.25 / major third, fluid)

```css
--step--1: clamp(0.83rem, 0.80rem + 0.2vw, 0.94rem);
--step-0:  clamp(1.00rem, 0.95rem + 0.3vw, 1.13rem);
--step-1:  clamp(1.25rem, 1.18rem + 0.4vw, 1.41rem);
--step-2:  clamp(1.56rem, 1.46rem + 0.6vw, 1.76rem);
--step-3:  clamp(1.95rem, 1.80rem + 0.9vw, 2.20rem);
--step-4:  clamp(2.44rem, 2.22rem + 1.3vw, 2.75rem);
--step-5:  clamp(3.05rem, 2.74rem + 1.9vw, 3.43rem);
--step-6:  clamp(3.81rem, 3.38rem + 2.6vw, 4.29rem);
```

### 4.3 Rules

- Body `max-width: 68ch`. Never edge-to-edge on desktop.
- Line height: body `1.6`, headlines `1.1–1.2`.
- Letter spacing: display `-0.02em`, mono labels `+0.08em` uppercase.
- `hanging-punctuation: first last` on `<body>`.
- `font-feature-settings: "tnum"` for tables and dates.
- **No justified text.** Left-align everything except single-line centered hero headlines.

---

## 5. Stack Selection Decision Tree

Pick the **smallest stack** that satisfies the requirements.

| Project type | Stack | Host |
|---|---|---|
| Student / personal portfolio, static | Vanilla HTML + CSS + JS | GitHub Pages |
| Marketing site with CMS needs | Next.js App Router + Sanity / Contentful | Vercel |
| Docs site | Mintlify / Nextra | Vercel / Mintlify |
| App with auth + DB | Next.js App Router + Supabase/Neon + Clerk | Vercel |
| AI-powered feature | Next.js + Vercel AI SDK + AI Gateway | Vercel |
| Realtime / stateful | Cloudflare Workers + Durable Objects | Cloudflare |
| Ephemeral code exec | Vercel Sandbox | Vercel |

**Defaults for new projects unless overridden:**
- Node.js 24 LTS.
- Next.js App Router (App Router, not Pages Router).
- AI SDK v6 via AI Gateway (`"provider/model"` strings) — do not default to `@ai-sdk/anthropic` unless direct provider wiring is requested.
- `vercel.ts` over `vercel.json` for project config.
- Fluid Compute (default) — not Edge Functions.
- Tailwind v4 + shadcn/ui for app UIs; pure CSS for static/content sites.

**Never introduce:**
- jQuery, Bootstrap, Moment.js, lodash (use native equivalents).
- CSS-in-JS runtime libraries for new projects (Tailwind or vanilla CSS).
- Global state libraries before `useState`/`useContext` has been tried.

---

## 6. Information Architecture

### 6.1 Standard Portfolio / Personal Site Map

```
/                Home
/about           About
/projects        Project index
/projects/<slug> Project detail pages
/blog            Optional
/blog/<slug>     Optional
/contact         Optional or in footer
/resume          Optional (static PDF)
```

### 6.2 Standard SaaS / App Site Map

```
/                Marketing home
/pricing         Pricing
/changelog       Public changelog
/docs            Docs
/(app)/...       Authenticated app area
/api/...         Route handlers
```

### 6.3 Nav & Footer Rules

- **Nav:** sticky top, semi-opaque with `backdrop-filter: blur(12px)`. Left: wordmark. Right: links + icon group.
- **Mobile nav:** hamburger → slide-down. Use native `<details>` when possible for free a11y.
- **Footer:** four-column desktop, stacked mobile — (1) wordmark + tagline, (2) site links, (3) profile/social links, (4) colophon.
- **Bottom strip:** `© [YEAR] [Name]. Source on GitHub.` + last-updated stamp.

---

## 7. Page Patterns (Reusable Specs)

### 7.1 Hero

- Height: `min(88vh, 760px)`. Never exactly `100vh` — leave a peek of next section to invite scroll.
- Profile / product image: square source, `aspect-ratio: 1/1; object-fit: cover; border-radius: 8px` (not full circle — reads editorial).
- Primary CTA: filled with `--accent`, `padding: 0.9rem 1.4rem`, no uppercase text.
- Secondary CTA: text link with animated underline on hover (`text-decoration-thickness: 2px`).

**Hero headline examples (swap brackets):**
- `Building, committing, learning in public.`
- `Quiet work. Public trail.`
- `Hello — I'm [Name]. This is what I've made.`
- `[Verb]ing [thing] for [audience].` (positioning one-liner format)

**Hero anti-patterns:**
- "Welcome to my website."
- Typewriter animation on headline.
- "Download resume" as primary CTA.

### 7.2 About

**"Three Dimensions" framework:**
- **Academic / Professional:** one paragraph on program or role + what excites in it.
- **Technical:** one paragraph on stack, tools, what can actually be done today.
- **Personal:** one paragraph on non-work life, ties back to brand voice.

**Lede template:**
> *"The short version is this — I grew up in [place], I'm [doing X] at [org], and I spend my [time-unit] trying to turn small ideas into small working things."*

### 7.3 Projects Index

- Grid: 1 col mobile, 2 col tablet, 3 col desktop via `grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));` — no media query needed.
- Card aspect ratio: `3/2`.
- Card contents: cover image (lazy), mono project number (`01 / 02`), title `--step-2`, one-sentence description (~20 words), tag row (mono, uppercase, small).
- Hover: image `scale(1.03)` with `transition: transform .6s var(--ease-out)`. No parallax.

### 7.4 Project Detail Template — "Build / Broke / Learned"

```
H1:  Project title
Meta row (mono): date · stack · role
Lead paragraph (~60 words): what it is, why it exists
"What I built" — 3–5 bullets on outcomes
"What I tried that didn't work" — 2–3 honest bullets (differentiator vs. 90% of student portfolios)
"What I learned" — 2–3 bullets
Gallery: 2–5 images, lazy-loaded
Links: repo, live demo
```

### 7.5 Pricing (SaaS)

- 3 tiers max. Middle tier marked "Most popular."
- Monthly/annual toggle with 15–20% annual discount.
- Per-feature row with ✓ / — (not empty, not *).
- FAQ below.

### 7.6 Contact / Form

- Never publish raw email. Use form service (Formspree, Web3Forms) or a serverless route.
- Fields: name, email, message. Skip phone unless essential.
- Honeypot field + `required` attrs. No CAPTCHA on low-volume forms.

---

## 8. Component Patterns

### 8.1 Button

```css
.btn {
  display: inline-flex; align-items: center; gap: 0.5rem;
  padding: 0.85rem 1.35rem;
  border-radius: var(--radius-md);
  font: 500 var(--step-0)/1 "Inter", system-ui, sans-serif;
  transition: transform var(--dur-sm) ease, background var(--dur-sm) ease;
}
.btn-primary   { background: var(--accent); color: #fff; }
.btn-primary:hover { transform: translateY(-1px); }
.btn-secondary { background: transparent; color: var(--ink); border: 1px solid var(--rule); }
```

### 8.2 Card

- Semantic `<article>` with `<h3>`.
- Image: `loading="lazy"` + `decoding="async"` + explicit `width`/`height` to prevent CLS.
- Whole-card link via a wrapping `<a>` or pseudo-element trick — keep one interactive focus target.

### 8.3 Icons

- **Source:** Simple Icons (brand) + Feather or Lucide (UI).
- Inline SVG in markup, `aria-label` on interactive icons, decorative icons get `aria-hidden="true"`.
- `width="20" height="20"`, stroke inherits `currentColor`.

---

## 9. Responsive Design

### 9.1 Breakpoint Ladder

```
xs: 0–479    single column, 16px gutters
sm: 480–767  single column, 24px gutters
md: 768–1023 2 columns, 32px gutters, nav expands
lg: 1024–1439 3 columns, 40px gutters
xl: 1440+    max-width 1280 container, centered
```

Use **container queries** for components that appear in multiple contexts (`@container (min-width: 36rem)`).

### 9.2 Rules

- **Mobile-first CSS.** Default styles = mobile. Only `min-width` media queries.
- **Fluid type** via `clamp()`.
- **Fluid spacing** via `clamp()` for section padding.
- **Images:** always `max-width: 100%; height: auto;` + width/height attrs.
- **Tap targets:** minimum `44×44px`.
- **Hover:** gate behind `@media (hover: hover)` so hover state does not stick on touch.
- **Safe areas:** `padding-inline: max(1rem, env(safe-area-inset-left));` for iOS notch.

### 9.3 Test Matrix (run before every layout commit)

- iPhone SE 375×667 (smallest realistic modern viewport).
- iPhone 14 Pro 393×852.
- iPad 768×1024 portrait.
- MacBook Air 13" 1280×800.
- 1440p desktop 2560×1440.
- iPad orientation change.
- Desktop text zoom 200% — layout must not break.

---

## 10. Performance Budget

### 10.1 Budget Targets

- **LCP < 2.0s** on 4G / mid-range Android.
- **CLS < 0.05.**
- **INP < 200ms.**
- **Total JS (uncompressed) < 40 KB** for static sites, `< 170 KB` for Next.js marketing pages.
- **Total CSS < 30 KB** for static sites.
- **Largest single image < 250 KB** pre-compression target.
- **Page weight (initial load) < 800 KB** including fonts.

### 10.2 Image Pipeline (Non-Negotiable for Galleries)

Source files in `/assets/img/source/` (never referenced by HTML). Delivered files in `/assets/img/`:

```
assets/img/projects/<slug>/
  cover-400.avif    cover-400.webp    cover-400.jpg
  cover-800.avif    cover-800.webp    cover-800.jpg
  cover-1600.avif   cover-1600.webp   cover-1600.jpg
```

Use `<picture>` with `avif` → `webp` → `jpg` fallback:

```html
<picture>
  <source type="image/avif"
          srcset="/assets/img/projects/x/cover-400.avif 400w,
                  /assets/img/projects/x/cover-800.avif 800w,
                  /assets/img/projects/x/cover-1600.avif 1600w"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw">
  <source type="image/webp" srcset="...">
  <img src="/assets/img/projects/x/cover-800.jpg"
       alt="Descriptive alt."
       width="1600" height="1067"
       loading="lazy" decoding="async">
</picture>
```

**Hero exception:** `loading="eager"` + preload `<link rel="preload" as="image" imagesrcset="..." imagesizes="...">` in `<head>`.

**Optimization tooling:**
- `cwebp -q 82 in.jpg -o out.webp`
- `avifenc --min 30 --max 40 in.jpg out.avif`
- Or `squoosh` CLI in bulk.
- For Next.js: `next/image` handles all of the above automatically.

### 10.3 Fonts

- Self-host in `/assets/fonts/` to avoid Google Fonts render-blocking.
- Subset to Latin only unless multilingual is intentional (~60% size savings).
- `font-display: swap` on `@font-face`.
- Preload only the *one* display weight used above the fold.

### 10.4 JS Loading

- Scripts at end of `<body>`, `type="module"`, `defer` by default.
- Page-local scripts on pages with unique logic (game page, etc.) — avoid a global bundle.
- IntersectionObserver for lazy-hydrating gallery animations.

### 10.5 Caching

- For GitHub Pages: use `?v=<hash>` query string on CSS/JS during active dev.
- For Vercel: platform handles cache headers; use `routes.cacheControl()` in `vercel.ts` for static assets.

---

## 11. JavaScript Patterns (Vanilla)

### 11.1 Core Modules (Static Sites)

- `assets/js/nav.js` — mobile hamburger + active-link highlighting.
- `assets/js/reveal.js` — IntersectionObserver on-scroll fade-ins.
- `assets/js/theme.js` — optional manual light/dark toggle respecting system default.
- `assets/js/gallery.js` — project detail lightbox (only if needed).

### 11.2 Reveal Pattern

```js
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    }
  }
}, { threshold: 0.15, rootMargin: "0px 0px -80px 0px" });

document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
```

### 11.3 Rules

- `const`/`let` only, never `var`.
- No jQuery, lodash, polyfills — target evergreen browsers (last 2 versions).
- Prefer CSS animations; JS only toggles classes.
- Always honor `prefers-reduced-motion`:

```js
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) { /* skip animations */ }
```

- Error handling at system boundaries only (localStorage, fetch). No try/catch around internal pure functions.

---

## 12. Accessibility (WCAG 2.2 AA Target)

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`. One `<h1>` per page.
- Skip link: `<a href="#main" class="skip-link">Skip to content</a>` as first focusable element.
- Focus styles: visible, 2px solid `--focus`. Never `outline: none` without a replacement.
- Images: meaningful `alt`; `alt=""` for decorative.
- Contrast: AA for body, AAA for small text where possible.
- Keyboard: every interactive element reachable with Tab + Enter/Space.
- Motion: honor `prefers-reduced-motion`.
- Forms: `<label for="">` paired, visible errors, never rely on color alone.

---

## 13. SEO & Metadata

```html
<title>Page Name — Site Name</title>
<meta name="description" content="...">
<link rel="canonical" href="https://example.com/path/">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://example.com/og/page.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```

- `1200×630` OG image per page (or default).
- `favicon.svg` + `favicon.ico` + `apple-touch-icon.png` in root.
- `sitemap.xml` (hand-written for small sites, generated for large).
- `robots.txt` allowing all (unless staging).
- `humans.txt` optional.

---

## 14. File & Folder Structure (Static Site Template)

```
/
├── index.html                  Home
├── about/index.html
├── projects/
│   ├── index.html
│   └── <slug>/index.html
├── assets/
│   ├── css/
│   │   ├── tokens.css
│   │   ├── reset.css
│   │   ├── base.css
│   │   ├── components/
│   │   │   ├── nav.css
│   │   │   ├── footer.css
│   │   │   ├── button.css
│   │   │   ├── card.css
│   │   │   └── hero.css
│   │   └── pages/
│   │       ├── home.css
│   │       ├── about.css
│   │       └── projects.css
│   ├── js/
│   │   ├── nav.js
│   │   ├── reveal.js
│   │   └── theme.js
│   ├── img/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── og/
│   ├── fonts/
│   └── files/
├── docs/
│   ├── PROJECT.md              per-project overrides
│   ├── design-reference.png
│   └── ai-chat-log.md
├── .gitignore
├── README.md
├── sitemap.xml
├── robots.txt
└── CLAUDE.md                   this file
```

### 14.1 CSS Load Order

`reset.css` → `tokens.css` → `base.css` → `components/*.css` → `pages/<page>.css`.

### 14.2 Naming

- Files: kebab-case.
- CSS classes: BEM-lite (`.card`, `.card__title`, `.card--featured`).
- IDs: only for anchors and labels.

---

## 15. Git Discipline

### 15.1 Commit Cadence

Commit at every meaningful checkpoint: new page scaffold, new copy section, new component extracted, image batch optimized, bug fix, responsive pass complete.

### 15.2 Conventional Commit Format

```
feat(home): add hero section with profile photo and CTA
fix(nav): hamburger not closing on route change on iOS
style(projects): tighten card spacing on md breakpoint
docs(readme): add deployment instructions
perf(images): convert hero to avif + webp with jpg fallback
chore(repo): add .gitignore and license
refactor(css): split tokens.css from base.css
```

### 15.3 Branching

- Solo: `main` is fine.
- Redesign / experiment: `redesign/<short-name>`, merge via PR for cleaner GitHub activity graph.
- Never force-push to `main`. Never skip hooks (`--no-verify`) unless user asks.

### 15.4 Everyday Flow

```bash
git status
git add <specific-files>   # never git add .
git commit -m "..."
git push origin main
```

### 15.5 `.gitignore` Baseline

```
.DS_Store
Thumbs.db
node_modules/
.vscode/
.env*
*.log
/assets/img/source/
.next/
.vercel/
dist/
build/
```

---

## 16. README.md Template

1. Project title + one-line description.
2. Live URL.
3. Screenshots (2–3 from `/docs/`).
4. Tech used.
5. Design reference image/link.
6. Local development instructions.
7. Project structure (abridged tree).
8. Pages list with one-liners.
9. Accessibility & performance notes.
10. AI chat log link (when applicable).
11. Credits (typefaces, icons, image sources).
12. License.

Tone: professional, no emoji unless user explicitly asks.

---

## 17. Deployment

### 17.1 GitHub Pages (Static)

1. Push to `main`.
2. Repo → Settings → Pages → Deploy from a branch → `main` / root.
3. URL: `https://<username>.github.io` (user site) or `https://<username>.github.io/<repo>` (project site).
4. Create `/404.html` for custom 404.
5. Force HTTPS in Pages settings.

### 17.2 Vercel (Dynamic / Next.js)

- Use `vercel.ts` (not `vercel.json`):
  ```ts
  import { routes, type VercelConfig } from '@vercel/config/v1';
  export const config: VercelConfig = {
    framework: 'nextjs',
    buildCommand: 'npm run build',
    headers: [
      routes.cacheControl('/static/(.*)', { public: true, maxAge: '1 week', immutable: true }),
    ],
  };
  ```
- Env vars via `vercel env pull .env.local`.
- Preview deploys per PR; promote to production via dashboard or `vercel deploy --prod`.
- Functions default to Fluid Compute, 300s timeout.

### 17.3 Pre-Deploy Checklist

- All links work (no `href="#"` stubs).
- All images have `alt` + dimensions.
- Console clean (no errors, no 404s).
- Lighthouse mobile: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Tested in Chrome, Safari iOS, Firefox.

---

## 18. AI Collaboration Rules

When the user asks Claude to implement something in this workspace, Claude will:

1. **Re-read the relevant section** of this file before editing.
2. **State the plan** in ≤ 5 bullets, wait for go-ahead on anything touching IA, layout, palette, or stack.
3. **Write small, commit-sized changes** — one section per commit, not whole pages.
4. **Preserve the chosen design direction** (§2.4) — no drift.
5. **Never add a framework** when the project spec says static/vanilla.
6. **Never fabricate content** about the user (projects, schools, achievements) — leave bracketed placeholders and flag them.
7. **Flag rubric / requirement risk** when a literal implementation would cost points or break a constraint.
8. **Update project AI chat log** when the project requires one (see Appendix A).

---

## 19. Copy Library

### 19.1 Hero Headlines (swap brackets)

- `Building, committing, learning in public.`
- `Small projects. Real commits. Honest notes.`
- `Quiet work. Public trail.`
- `I write code, then I write about writing code.`
- `Hello — I'm [Name]. This is what I've made so far.`
- `[Verb]ing [thing] for [audience].`

### 19.2 Sub-headlines

- `[Role] at [Org] · Based in [City].`
- `Portfolio — [Year].`
- `All source code, all the chats, all the mistakes — public.`

### 19.3 CTA Labels

- Primary: `See projects →`
- Secondary: `Read about me`
- Tertiary (footer): `Open source on GitHub`
- Game: `Play Snake` (never "Click to play")
- SaaS: `Start free` (not "Sign up" — implies cost)

### 19.4 Section Openers

- About: *"The short version is this — I grew up in [place], I'm studying [program] at [university], and I spend my weekends trying to turn small ideas into small working things."*
- Projects: *"[N] projects, ordered roughly by when I built them. Each has a write-up, a repo link, and an honest note on what didn't work."*
- Blog: *"Occasional notes. Mostly on [topic]. Not a content engine."*

### 19.5 Microcopy

- Last updated: `Last pushed: [YYYY-MM-DD]`
- Colophon: `Set in Fraunces and Inter. Code in JetBrains Mono. Built from scratch.`
- Contact: `The fastest way to reach me is a GitHub issue on this repo.`
- Empty state: `Nothing here yet — check back soon.` (avoid apologetic phrasing)

---

## 20. Out-of-Scope Defaults

Unless a project spec explicitly requires otherwise, these are **not** part of v1 of any new project:

- Blog with RSS.
- CMS / dynamic content.
- Server-side anything (on static builds).
- Analytics tracking.
- Internationalization.
- Comments / chat integrations.
- Service workers / offline mode.
- A/B testing / feature flags.

When the user asks for any of these, confirm scope before investing time.

---

## 21. Quick-Start for a New Session

```bash
# Static site: pick one
python -m http.server 5500
# or VSCode LiveServer extension

# Next.js / Vercel
pnpm dev
```

Before coding:
- Open `docs/design-reference.png` in one window.
- Open this `CLAUDE.md` in another.
- Decide which section of the site today advances.
- Commit at session end, push, verify deploy.

---

# Appendix A — First Project: SITE 1101 Personal Portfolio

> **Status:** Active first project.
> **Owner:** The current user (SITE 1101 student).
> **Deadline policy:** Per course syllabus.
> **When a dedicated `docs/PROJECT.md` is created, move this appendix content there.**

### A.1 Course & Submission Context

- **Course:** SITE 1101 — Principles of Information Systems (Spring 2026).
- **Deliverable:** Static personal portfolio on GitHub Pages.
- **Stack constraint:** HTML + CSS + vanilla JS only. No frameworks, no build step.
- **Hosting:** `https://<username>.github.io` (or `/SITE-1101` sub-path if root taken).

### A.2 Four Required Submissions

1. Live website URL.
2. Public GitHub repository URL.
3. Full AI chat markdown export (entire Cursor/VSCode conversation, not summary).
4. Link or image of chosen design reference.

### A.3 Grading Rules (Hard)

- Repo public + has code → missing = −50 pts.
- AI chat `.md` complete + relevant → missing/summary = −25 pts.
- GitHub Pages link resolves → missing = −25 pts.
- Interactive JS game → **+10 pts bonus**.

**Scoring (10 pts each):**
Design followed · Home exists · About exists · Projects page with P1 + P2 + P3 (title + description + image each) · No major design issues · Nav + footer · GitHub + Codecademy icons · Multiple commits + README · Clean modular code · Responsive design.

### A.4 Required Pages

- **Home** — profile photo + summary of who the student is.
- **About** — background, qualifications, activities beyond this course.
- **Projects** — five interactive JS games as Project 1–5 (see A.4.1). Rubric requires only 3; P4 + P5 add portfolio breadth and signal range to recruiters.
- **(Bonus) Game** — the Projects *are* the games in this plan. A fourth arcade-grade showcase game on `/game/` still qualifies for +10 rubric bonus if it's meaningfully more polished than the three project games.
- **Optional** — resume, blog, contact.

#### A.4.1 Five-Game Project Plan

| Slot | Title (working) | Genre | Core skill demonstrated | Suggested tech |
|---|---|---|---|---|
| P1 | **Neon Snake** | grid arcade | fixed-timestep loop, collision grid | Canvas 2D, keyboard + swipe |
| P2 | **2048 — Origami** | tile puzzle | immutable state, merge reducer, tween | CSS Grid + JS state, keyboard + swipe |
| P3 | **Flow Field — yuruyurau-style** | generative kinetic art | trig + particle systems, creative coding | Canvas 2D, Float32Array particles |
| P4 | **Breakout — Kintsugi** | physics-lite arcade | continuous collision, angle reflection, brick layout | Canvas 2D, pointer + keyboard |
| P5 | **Tetris — Hanafuda** | classic block puzzle | SRS rotation, line clear, piece queue, DAS/ARR | Canvas 2D, keyboard + touch D-pad |

Each project page follows the **Build / Broke / Learned** template in §7.4. Each has: title, ~60-word description, cover screenshot, 2–3 gameplay GIFs or stills, play-inline embed, source link.

**Why this 5-game set:**
- **Breadth of mechanics** — one game per archetype (tick grid / turn puzzle / generative / physics / complex state). Recruiters see range.
- **Progressive difficulty** — P1→P5 climbs in code complexity; each game reuses scaffolding from the previous.
- **Shared architecture** — same `loop.js`, `input.js`, `render.js` skeleton per Appendix B; code reuse across games signals discipline.
- **Visual variety** — different palettes per game under the same design system shows range without design drift.

**Naming theme (optional, ties games together):**
- Neon Snake · 2048 Origami · Flow Field · Breakout Kintsugi · Tetris Hanafuda.
- Japanese-craft nouns paired with each title — quiet nod to the Tao Te Ching epigraph in the brief + yuruyurau cultural lineage. Drop the theme if the student prefers plain titles.

#### A.4.2 Rubric Risk Flag (Read Before Locking Plan)

The course brief literally names **Project 2 as "Hour of Code"** and **Project 3 as "Robotics (optional)"**. The grader may expect those specific titles/artifacts. Two safe interpretations:

- **Safe route:** label Project 2 as *"Hour of Code — [Game Name]"* if the student's Hour of Code exercise was a game (common), and label Project 3 as a freestyle JS game. Robotics is optional per brief — replacing it is allowed.
- **Aggressive route:** three clean JS games as P1/P2/P3, with Hour of Code + Robotics (if done) moved to a secondary "Coursework" row on the Projects page. Lower rubric risk than it looks because the rubric only checks "Project 1, 2, 3 (title + description + image)" — it does not verify names.

Default to **safe route** unless the student confirms otherwise. Flag this decision in the first session's AI chat log.

### A.5 Required Global Elements

- Nav bar + footer on every page.
- **GitHub icon** linking to the repo + **Codecademy icon** linking to the profile.
- **No raw email** on the page (spam risk).
- README.md in repo per §16.
- Modularized folder structure per §14.
- Responsive design per §9.

### A.6 Per-Game Page Spec (applies to all three project games)

Every game's detail page (`/projects/<slug>/index.html`) follows this spec:

- H1 + one-sentence pitch.
- Canvas centered, fixed logical size (e.g., 480×480 or 512×512), CSS-scaled via `max-width: 100%`.
- Score + high-score persisted via `localStorage` (key namespaced per game, e.g., `snake:hiscore`).
- On-screen D-pad for touch; keyboard for desktop; swipe for 2048. Input is abstracted — see Appendix B.3.
- "How to play" collapsible `<details>` below canvas.
- Reset + Pause buttons visible (not hidden in a menu).
- Game loop: `requestAnimationFrame` with **fixed timestep + accumulator** (Appendix B.2).
- Pure vanilla JS module under `assets/js/game/<slug>/`, state in single object, zero globals.
- `prefers-reduced-motion` honored (skip camera shake, pulses, particle bursts).
- Mobile viewport must not scroll while playing — use `touch-action: none` on the canvas.
- Audio optional. If included: muted by default, unlock on first interaction, `<button>` toggle with accessible label.
- Comment only the *game loop*, *collision detection*, and any *non-obvious math*. Nothing else.

File layout per game:

```
assets/js/game/<slug>/
  index.js        entry, wires input + loop + renderer, nothing else
  loop.js         fixed-timestep accumulator
  state.js        pure reducers (update(state, action) -> state)
  input.js        keyboard + touch + gamepad abstraction
  render.js       canvas drawing only; no game logic
  config.js       tunables (grid size, speeds, colors)
```

### A.7 AI Chat Log (Critical, Course-Specific)

- Save chat to `docs/ai-chat-log.md` at least once per working session.
- Commit log file *with* the code change — matched diffs are easier to grade.
- If chat tool rotates sessions, append new sessions under `## Session — YYYY-MM-DD` heading — never replace.
- Never redact substance for vanity. Mistakes and dead-ends stay visible.
- If hitting rate limit, switch agents and merge conversations into one file.

### A.8 Copy Guidance Specific to This Project

Tonal north star = the brief's Tao Te Ching epigraph: *"The loud claim fades; the quiet deed remains."* Calm, specific, unboastful.

**Home headline options (adapt to student):**
- `Building, committing, learning in public.`
- `Student of systems. Author of small, finished things.`
- `Hello — I'm [Name]. First year at [University]. These are my projects.`
- `Fewer claims. More repositories.`

**Home copy frameworks:**
- *"I'm **[Name]** — a first-year SITE 1101 student learning to build things that work. Here's what I've shipped so far."*
- *"Fewer claims. More repositories. I'm **[Name]**, studying Information Systems at **[University]**, and this is where I show my work."*

**Project card template:**
- `A [one-word type] built in [timeframe], written in [stack]. [One specific thing learned].`
  Example: `A two-page web app built over a weekend, written in vanilla JS. Taught me why CLS matters.`

### A.9 Rubric → File Map (Verify Before Submission)

| Rubric item | Proved by |
|---|---|
| Repo public, has code | GitHub Settings public + `index.html` at root |
| AI chat `.md` submitted | `docs/ai-chat-log.md` current |
| GitHub Pages works | Live URL loads `/`, `/about/`, `/projects/` |
| JS game +10 | `/game/` loads and plays |
| Design followed | `docs/design-reference.png` + matching implementation |
| Home exists | `/index.html` with student info + photo |
| About exists | `/about/index.html` |
| Projects page with P1+P2+P3 | `/projects/index.html` + 3 detail pages |
| No major design issues | Every page passes §9.3 test matrix |
| Nav + footer present | Both on every page |
| GitHub + Codecademy icons | Visible in nav and/or footer, both link out |
| Multiple commits + README | `git log` ≥ 15 commits; README per §16 |
| Clean modular code | Structure per §14 |
| Responsive | Passes §9.3 test matrix |

### A.10 Session Quick-Start (This Project)

1. Pick a design direction from §2.4 (Quiet Ink / Tokyo Grid / Soft Dawn recommended).
2. Save reference to `docs/design-reference.png`.
3. Scaffold file tree per §14.
4. Build Home first, then About, then Projects shell.
5. Build **P1 Snake** end-to-end before starting anything else — proves the template.
6. Then P2 2048 → P3 Flow Field → P4 Breakout → P5 Tetris. P4/P5 optional if time runs short (rubric only requires 3).
7. Stop-condition rule: if P1–P3 are shippable and deadline is < 48h, freeze scope and skip P4/P5. Shipping 3 polished games beats 5 half-done.
8. Commit at each section boundary. Export chat to `docs/ai-chat-log.md` at end of every session.
9. Deploy early (enable GitHub Pages after first commit) to catch hosting issues before deadline.

---

# Appendix B — JS Games Craft Guide

> Pro-grade vanilla JavaScript patterns for the three-game portfolio. This appendix sets the bar above a student tutorial and below a full game engine — the "indie polish" band.

## B.1 Game Selection & Difficulty Matrix

| Game | Loop complexity | State complexity | Rendering | Input | Polish ceiling | Slot |
|---|---|---|---|---|---|---|
| **Snake** | low (grid, tick) | low (1D array) | Canvas rect fills | 4-direction | medium | **P1** |
| **2048** | none (event-driven) | medium (4×4 grid merges) | DOM/CSS transitions | swipe + arrows | high (typography) | **P2** |
| **Flow Field / generative** | low (rAF) | low (particle array) | Canvas, additive blend | optional | very high (aesthetic) | **P3** |
| **Breakout** | medium (physics lite) | medium (bricks, paddle, ball) | Canvas | 1D mouse/key | high (juice, particles) | **P4** |
| **Tetris** | medium (piece + board) | high (7 pieces, SRS rotation, line clear, bag) | Canvas | 6+ inputs (DAS/ARR) | high | **P5** |
| Asteroids | medium (vector physics) | medium | Canvas line art | rotate + thrust | medium | alt for P4 |
| Dino runner | low | low | Canvas | 1 button | medium | alt for P1 |
| Minesweeper | none | medium (flood fill) | DOM grid | click/flag | medium | alt for P2 |
| Memory match | none | low | DOM | click/tap | low | skip — too simple |

## B.2 Fixed-Timestep Game Loop (Canonical Pattern)

Use this exact pattern for any tick-based game (Snake, Tetris). Decouples simulation from rendering, deterministic across devices, safe on tab-blur resume.

```js
// loop.js
export function createLoop({ step, update, render, tickHz = 60, maxFrameMs = 250 }) {
  const stepMs = 1000 / tickHz;
  let last = performance.now();
  let acc = 0;
  let running = false;
  let rafId = 0;

  function frame(now) {
    if (!running) return;
    let delta = now - last;
    last = now;
    if (delta > maxFrameMs) delta = maxFrameMs; // clamp after tab-blur
    acc += delta;
    while (acc >= stepMs) {
      update(stepMs / 1000);                    // delta in seconds
      acc -= stepMs;
    }
    render(acc / stepMs);                        // alpha for interpolation
    rafId = requestAnimationFrame(frame);
  }

  return {
    start() { if (running) return; running = true; last = performance.now(); rafId = requestAnimationFrame(frame); },
    stop()  { running = false; cancelAnimationFrame(rafId); },
    toggle() { running ? this.stop() : this.start(); },
  };
}
```

Rules:
- **Clamp `delta`** to prevent huge jumps (tab returning from background).
- Pass delta in **seconds** to update functions (standard game-dev convention).
- `render(alpha)` receives interpolation factor `[0,1)` for between-tick smoothing.
- Never call `setInterval` or `setTimeout` for the game loop. Ever.

For generative art / kinetic toys (Flow Field): variable timestep `rAF` is fine — no physics determinism required.

## B.3 Input Abstraction

One unified event stream for keyboard, touch, and gamepad. Every game consumes the same action enum.

```js
// input.js
export function createInput(target = window) {
  const actions = new Set();                    // "up" | "down" | "left" | "right" | "confirm" | "pause"

  const KEYMAP = {
    ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
    KeyW: "up",    KeyS: "down",       KeyA: "left",     KeyD: "right",
    Enter: "confirm", Space: "confirm", KeyP: "pause",   Escape: "pause",
  };

  target.addEventListener("keydown", (e) => {
    const a = KEYMAP[e.code]; if (!a) return;
    actions.add(a); e.preventDefault();
  });
  target.addEventListener("keyup", (e) => {
    const a = KEYMAP[e.code]; if (!a) return;
    actions.delete(a);
  });

  // Touch D-pad wired separately via data-action="up" buttons
  document.querySelectorAll("[data-action]").forEach((btn) => {
    const a = btn.dataset.action;
    btn.addEventListener("pointerdown", (e) => { actions.add(a); e.preventDefault(); });
    btn.addEventListener("pointerup",   () => actions.delete(a));
    btn.addEventListener("pointercancel", () => actions.delete(a));
  });

  return {
    has: (a) => actions.has(a),
    consume(a) { const h = actions.has(a); actions.delete(a); return h; },
  };
}
```

Rules:
- Prefer **`e.code`** (physical key) over `e.key` (layout-dependent).
- Always `preventDefault` on handled game keys to stop arrow-scroll.
- Mobile: `touch-action: none` on canvas, use `pointerdown/up/cancel` (unified touch + mouse + pen).
- For swipe in 2048: track `pointerdown` start + `pointerup` end, threshold ~20px for direction lock.

## B.4 Creative Coding Style (yuruyurau / Tsubuyaki Processing)

`@yuruyurau` on X publishes tweet-sized (≤280 char) JavaScript Canvas sketches — kinetic math art, particle flow fields, organic movement generated almost entirely from `Math.sin/cos` nested loops. Closely related: [Dwitter](https://www.dwitter.net) (140-char demos) and the Japanese `つぶやきProcessing` (Tsubuyaki Processing) community — p5.js sketches compressed into a single tweet.

Use Project 3 to imitate this aesthetic at **portfolio code-quality** (not code-golf). Keep the visual vocabulary, drop the cryptic single-letter variables.

### Signature techniques (from the community)

- **Time-driven everything:** every drawn pixel is a function of `t` (elapsed seconds) and `(x, y)` grid indices. No random once, animate by feeding `t` into `Math.sin/cos`.
- **Nested grid loop + trig offset:**
  ```js
  for (let y = 0; y < H; y += 6) {
    for (let x = 0; x < W; x += 6) {
      const k = (x / W - 0.5) * 8;
      const e = (y / H - 0.5) * 8;
      const d = Math.hypot(k, e);
      const a = Math.sin(d - t) * 0.5;
      const px = x + Math.cos(a) * 20;
      const py = y + Math.sin(a) * 20;
      ctx.fillRect(px, py, 2, 2);
    }
  }
  ```
- **Additive blending for glow:** `ctx.globalCompositeOperation = "lighter"`, draw hundreds of small semi-transparent shapes, the overlaps create depth.
- **Trail effect without clear:** fade the previous frame instead of clearing — `ctx.fillStyle = "rgba(12,12,16,0.08)"; ctx.fillRect(0,0,W,H);` — gives classic "long-exposure" trails.
- **HSL over RGB** for color: `hsl(${(t*40 + x) % 360} 70% 60%)` — single number to sweep the whole spectrum.
- **Flow fields:** at each `(x, y)` compute an angle `a = noise(x, y, t) * TAU`, spawn particles, advect them along the field. 2D noise from `Math.sin(x*0.01)*Math.cos(y*0.01+t)` works acceptably without a Perlin library.
- **Particle arrays, not objects:** flat `Float32Array` for `x, y, vx, vy` — 4 floats per particle, iterate without GC pressure at 10k+ particles.
- **Shape vocabulary:** rectangles, circles (`arc`), short line segments. No loaded images. No sprites.

### Portfolio-grade version (upgraded from tweet-golf)

- Split into `state.js` (particle array), `render.js` (drawing), `tune.js` (constants).
- Single object constants named (`PARTICLE_COUNT`, `FADE_ALPHA`, `FLOW_SCALE`) — no magic numbers.
- Device-pixel-ratio-aware: `canvas.width = cssW * devicePixelRatio`, `ctx.scale(dpr, dpr)`.
- Resize listener + `ResizeObserver` on canvas.
- Cap particle count on mobile (`navigator.hardwareConcurrency` as heuristic).
- Optional control panel: sliders for `speed`, `density`, `hueShift`, `trail` — persist to `localStorage`.
- Pause button that freezes `t` (do not skip the accumulator).

### Design references to cite in the project write-up

- [`@yuruyurau` on X](https://x.com/yuruyurau) — primary aesthetic.
- [Dwitter](https://www.dwitter.net) — 140-char demos; look for highly-voted ones for technique patterns.
- [Tsubuyaki Processing community](https://ngym.org/tsubuyaki-processing/) — p5.js tweet-sized code.
- [Observable: `@yuruyurau` tweet breakdown](https://observablehq.com/@pallada-92/yuruyurau-tweet-breakdown) — walkthrough of a flow-field piece.

## B.5 Canvas 2D Performance Rules

- **Do not clear the full canvas** if only a region changes. For trail art, use a translucent `fillRect` over the whole canvas (cheap single draw).
- **Integer pixel coordinates** — `Math.floor(x)` — to avoid sub-pixel antialiasing overhead.
- **Offscreen canvas** for static layers (backgrounds, UI) — draw once, `drawImage` each frame.
- **Batch fillStyle changes** — sort draw calls by color to minimize state switches.
- **Pre-render expensive shapes** (rotated sprites, text) into offscreen canvas, reuse each frame.
- **`willReadFrequently: false`** on `getContext("2d")` unless reading pixels (GPU path).
- **Avoid `save()`/`restore()` in hot loops** — manual state tracking is faster.
- **Device pixel ratio** — cap at 2 even on 3× screens to halve fillrate cost with near-zero visible difference.
- **Object pooling** for particles/bullets — pre-allocate a max array, reuse slots, never `new` in the loop.
- **Typed arrays** (`Float32Array`) for large homogeneous particle data.

```js
// High-DPI canvas setup boilerplate
function setupCanvas(canvas, cssW, cssH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width  = cssW * dpr;
  canvas.height = cssH * dpr;
  canvas.style.width  = cssW + "px";
  canvas.style.height = cssH + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return ctx;
}
```

## B.6 State Management Pattern

Games use **pure reducers** + a single state object. Looks like Redux without the library, matches React mental model, and unit-tests trivially.

```js
// state.js (Snake)
export const initial = (cols, rows) => ({
  cols, rows,
  snake: [{ x: 5, y: 5 }],
  dir:   { x: 1, y: 0 },
  food:  { x: 10, y: 10 },
  score: 0,
  status: "idle", // "idle" | "playing" | "paused" | "over"
});

export function update(state, action) {
  switch (action.type) {
    case "tick":       return tick(state);
    case "turn":       return { ...state, dir: nextDir(state.dir, action.dir) };
    case "start":      return { ...state, status: "playing" };
    case "pause":      return { ...state, status: state.status === "playing" ? "paused" : "playing" };
    case "reset":      return initial(state.cols, state.rows);
    default:           return state;
  }
}
```

Rules:
- **Never mutate** — always return new object (spread or structured clone for small objects).
- **`status` is a finite state machine** — enumerate states explicitly, no booleans like `isPaused && !isOver`.
- Reducer is **pure** (no DOM, no Date.now, no Math.random unless injected). Makes it unit-testable.
- Randomness via injected RNG parameter — enables seeded replays and tests.

## B.7 Accessibility for Games

- **Keyboard-first** — always. Touch and gamepad add on top.
- **Focus the canvas on load** — `canvas.tabIndex = 0`, `canvas.focus()` after user interaction.
- **Visible focus ring** on the canvas when it has keyboard focus.
- **`aria-live="polite"`** region announces game events: score milestones, game over, level up. Throttle announcements — no spam.
- **Pause on focus loss** — `document.addEventListener("visibilitychange", ...)`.
- **Do not rely on color alone** — Snake head distinct shape, 2048 tiles have numerals not just colors.
- **Reduced motion** — skip screen shake, pulse, particle bursts; keep core gameplay intact.
- **Sound optional, never required.** Visual feedback for every audio cue.

## B.8 Code Style Conventions

- **ES modules** only. No IIFE. No bundler required — browsers handle `<script type="module" src="...">`.
- **No TypeScript build step** for this project. Use **JSDoc** for types on public APIs:
  ```js
  /**
   * @param {{x:number,y:number}} a
   * @param {{x:number,y:number}} b
   * @returns {number}
   */
  export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  ```
- **Named exports**, no default exports (better refactor ergonomics).
- **`const` for everything** unless rebinding is genuinely needed, then `let`. Never `var`.
- **Arrow functions** for pure utilities; **`function`** for anything with `this` or hoisting needs.
- **No semicolon debates** — pick one (default: semicolons), run `prettier --write` before commit.
- **No inline event handlers** in HTML (`onclick=`). Always `addEventListener` from JS.
- **Numeric tunables in `config.js`** — never magic numbers in logic files.
- **File < 200 lines** — if longer, split.
- **Function < 30 lines** — if longer, extract.
- **Max 3 levels of nesting** — extract helpers to flatten.

## B.9 Testing (Lightweight)

Full test runner optional for a student project, but reducer purity makes tests free:

```js
// tests/snake.test.js (run in browser with <script type="module">, log pass/fail)
import { initial, update } from "../assets/js/game/snake/state.js";

const assert = (cond, msg) => console[cond ? "log" : "error"](cond ? "PASS" : "FAIL", msg);

const s0 = initial(20, 20);
const s1 = update(s0, { type: "turn", dir: "up" });
assert(s1.dir.x === 0 && s1.dir.y === -1, "turn up sets dir.y to -1");
```

For a student portfolio this is enough — no Vitest/Jest install needed. If the user wants it, introduce Vitest.

## B.10 Polish Checklist (Raises Perceived Quality 2×)

- **Easing on motion** — even Snake benefits from 120ms tween between grid cells.
- **Screen shake on game over** — small, <200ms, gated by reduced-motion.
- **Sound effects on key events** — short, 30–80ms, use WebAudio `OscillatorNode` for zero-asset SFX.
- **Micro-interactions** — button press scale `0.96`, release to `1.0`, 120ms.
- **Start screen** with title + "Press ↑ to begin" — not an immediate game.
- **Pause overlay** — semi-opaque dim + "Paused" text + resume hint.
- **Game over screen** — score, high score, "Play again" button (focused by default).
- **High-score celebration** — brief color flash when new high is set.
- **Responsive canvas** — recompute size on window resize, preserve aspect.
- **Favicon for the game** — tiny emoji-like SVG of the game's icon, set on the game page only.

## B.11 Commit Plan for Games (per game)

```
feat(snake): scaffold canvas + empty loop
feat(snake): implement fixed-timestep loop with pause
feat(snake): add input abstraction (keyboard + touch)
feat(snake): implement state reducer (grow, turn, collide)
feat(snake): render snake + food
feat(snake): add score + high score via localStorage
feat(snake): add start / pause / game-over screens
style(snake): apply portfolio palette + mono HUD
perf(snake): batch fillStyle, integer coords
a11y(snake): focus canvas, aria-live score, reduced-motion
polish(snake): oscillator SFX + shake on game over
docs(snake): write Build/Broke/Learned project page
```

Repeat with slug `2048` and `flow` (or chosen names) for the other two.

---

*End of CLAUDE.md. Living document — update whenever a design or architecture decision is made.*
