# JayceeDelaCruz.io

A single-page, static developer portfolio for **Jaycee Dela Cruz** (`dcjc10`),
a full-stack TypeScript developer. One hand-written `index.html` plus one
content file, `data.js` — all CSS and behaviour inline, no build step, no
dependencies, no tracking — served by GitHub Pages.

**Live:** https://dcjc10.github.io/JayceeDelaCruz.io/

## Contents

- **Hero and stats** — the name, italic lede and identity rows, then four
  CapMatch counters, all read from `data.js`.
- **Tech marquee** — the skills list in a full-bleed brass strip with a
  keyboard pause/play control.
- **Selected work** — two entries, each a full-width link card: CapMatch (the
  thesis, linking to the live app) and this site (linking to the repository).
  The old CapMatch landing-page poster and the `assets/` directory have been
  removed; the page ships no images.
- **About and contact** — hand-written prose, then contact rows driven by
  `data.js`.

## Editing content: data.js

`data.js` is the single content file. It is a plain script that sets
`window.PORTFOLIO`, not JSON fetched at runtime, so the page still opens from
`file://` as well as from Pages.

- **Email:** the address is still `you@example.com`, with the visible
  `PLACEHOLDER` marker supplied by `email.marker`. Replace `email.address`
  with the real address and set `placeholder: false`; the marker disappears.
- **Footer:** the year is set by a tiny script, with 2026 as the static
  fallback.
- **Syntax check:** `node --check data.js` is a quick check after editing.

### Adding a project

Add one object to the `projects` array; the page renders it in order. The
first link becomes the whole card's destination, `tag` is optional, and
`featured` gives the title more weight.

```js
{
  id: "my-project",
  title: "My project",
  tag: "side project",
  featured: false,
  summary: "One or two sentences on what it does and why it exists.",
  stack: ["TypeScript", "React"],
  links: [{ label: "live", href: "https://example.com" }],
  meta: [{ label: "source", text: "private repo · walkthrough on request" }]
}
```

A commented-out third entry at the bottom of `data.js` shows the same shape.
If `data.js` is missing or `window.PORTFOLIO` is undefined, the page shows a
short fallback message with the two direct project links instead of throwing.

## Editing the design

- **Theme:** the `:root` tokens at the top of the `<style>` block — the
  ink-and-brass palette, Bodoni Moda and IBM Plex Mono, type scale, rail width
  and reading measure.
- **Copy in the markup:** the About prose, section headings and footer are
  hand-written in `index.html`; project, skill, stat, identity and contact
  data lives in `data.js`.
- **Preview:** open `index.html` directly in a browser; it works from `file://`
  as well as from Pages. No server needed.

## Motion

- Scroll reveals use IntersectionObserver (threshold .15, bottom root margin
  -10%), run once, animate only opacity and transform, and stagger 60ms per
  child via a `--i` custom property.
- Stats count from zero once they enter the viewport, over 900ms with
  easeOutCubic, using tabular figures.
- A brass cursor glow follows fine pointers at a lerp of 0.12 and fades in on
  the first pointer move. It is not created for coarse pointers.
- The tech marquee is a duplicated track looping over 28s; it pauses on hover
  and focus-within, and has a keyboard pause/play button with `aria-pressed`.

`prefers-reduced-motion: reduce` removes all of it: content is visible at once,
counters show their final values, the glow is not created, and the marquee is
static and wraps with its pause button hidden.

## Notes

- CapMatch's source is private. The portfolio links the live app
  (https://capmatch-self.vercel.app) and offers a source walkthrough on request.
- The repository is a project page, so all asset references stay relative or
  inline (no leading-slash paths). There are no images, no analytics and no
  external JavaScript.
- If a demo video is added later, keep it out of this repo unless it reflects
  the current product — the video currently in the CapMatch repo is from the
  CapsSync era and is branded CapsSync.
