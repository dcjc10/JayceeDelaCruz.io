# JayceeDelaCruz.io

A single-page, static developer portfolio for **Jaycee Dela Cruz** (`dcjc10`),
a full-stack development student at Pampanga State University. Hand-authored
markup in `index.html`, a five-file stylesheet system in `css/`, and small
behaviour modules in `js/` — no framework, no build step, no tracking — served
by GitHub Pages.

**Live:** https://dcjc10.github.io/JayceeDelaCruz.io/

## Contents

- **Hero** — the name, lede, a compact spec list and jump links to the two
  featured projects.
- **About** — thesis and CapMatch prose, plus an at-a-glance spec list.
- **Skills ledger** — grouped evidence lists (frontend, backend, database,
  infrastructure, developer tools) tagged thesis / this site / studying, with
  proof links back to the projects.
- **Projects** — CapMatch and this site, each a full-width card with stack
  chips, architecture notes and links; CapMatch also carries a three-up
  highlight of the algorithms behind its matching.
- **Education timeline** — an ordered timeline: university, CapMatch, and this
  portfolio.
- **Contact** — GitHub, email, LinkedIn and CapMatch rows.
- **Colophon** — the footer's build, hosting, tracking and source rows, plus
  the current year.

## Editing content

All copy lives in `index.html`; nothing is fetched at runtime. Projects are
`<article class="project-card">` blocks in the Projects section, and the skills
ledger is a set of grouped `<dl>` lists — edit them in place. To add a project,
copy an existing card, give its heading a unique `id`, and update the title,
summary, stack and links.

`data.js` and `data/` are legacy content files from the earlier build.
`index.html` does not load either one, so edits there do not affect the page.

- **Email:** the contact row uses `delacruzjaycee28@gmail.com`. LinkedIn is not
  listed; add a row when a profile URL exists.
- **Footer year:** set by `js/modules/nav.js`, with `2026` as the static
  fallback.
- **Preview:** open `index.html` directly in a browser; it works from
  `file://` as well as from Pages. No server needed.

## Editing the design

- **Tokens:** `css/tokens.css` is the single source of truth. The palette is
  dark ink with a blue accent (`--accent: #4C8DFF`) and a secondary
  `--violet: #A78BFA`, alongside the type scale, spacing, layout measures and
  motion durations.
- **Layers:** the cascade order is declared once at the top of `tokens.css` —
  tokens, base, layout, components, print. Put rules in the matching file;
  `print.css` is loaded with `media="print"`.
- **Type:** Newsreader for display, Instrument Sans for body copy and JetBrains
  Mono for labels and metadata. The stacks in `tokens.css` end in system
  fallbacks; the self-hosted `.woff2` files belong in `assets/fonts` but are not
  committed yet (its README lists the filenames and the rules for adding them).

## Motion

Motion is owned by `js/modules/motion.js`, which drives GSAP 3.13.0 and
ScrollTrigger from `js/vendor/gsap.min.js` and
`js/vendor/ScrollTrigger.min.js`. Both are vendored and loaded with `defer` —
no CDN at runtime and no build step.

- **Choreography:** a staggered hero entrance; scroll reveals for groups,
  staggered and run once; a `clip-path` ink-wipe on section titles; row reveals
  for the ledger, timeline and contact; and project-card reveals.
- **Reading position:** a sticky header that marks its scrolled state with a
  stronger rule and dimmed handle, a nav underline that slides to the
  `aria-current` link, and a 2px progress rule across the top of the viewport.
  These cues are owned by `js/modules/progress.js`, which uses layout geometry
  and plain scroll maths, so they keep working without GSAP.
- **No layout shift:** only `transform`, `opacity` and `clip-path` animate, plus
  the marker's own width on an absolutely positioned element. Header height is
  constant, so nothing below it moves while scrolling.
- **Reduced motion:** `prefers-reduced-motion: reduce` disables the entrance and
  scroll animations and shows content immediately; the reading-position cues
  still update, but their transitions are removed so motion is never animated.
- **Failure paths:** without JavaScript the content is always visible; if GSAP
  fails to load, the CSS fallback reveals the content.

## Updating GSAP

Replace both files in `js/vendor/`, bump the version note in
`js/vendor/README.md`, then test reduced-motion and keyboard navigation before
committing.

## Notes

- CapMatch's source is private. The portfolio links the live app
  (https://capmatch-self.vercel.app) and offers a source walkthrough on request.
- Analytics: none. There are no external runtime requests — GSAP is served from
  this repository and no webfont is fetched — and all paths stay relative for
  the GitHub Pages project page.
- If a demo video is added later, keep it out of this repo unless it reflects
  the current product — the video currently in the CapMatch repo is from the
  CapsSync era and is branded CapsSync.
