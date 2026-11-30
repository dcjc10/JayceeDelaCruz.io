# JayceeDelaCruz.io

A single-page, static developer portfolio for **Jaycee Dela Cruz** (`dcjc10`),
a full-stack TypeScript developer. One hand-written `index.html` — all CSS and
JS inline, no build step, no dependencies — served by GitHub Pages.

**Live:** https://dcjc10.github.io/JayceeDelaCruz.io/

## Contents

- **Selected work** — two entries: CapMatch (the thesis, featured, with an
  embedded demo video) and this site itself. A commented-out third slot is kept
  in the source for the next real project.
- **`assets/capmatch-poster.jpg`** — a still of the live CapMatch landing page,
  used as the featured entry's image. 57 KB, lazy-loaded.

## Editing

Everything lives in `index.html`.

- **Re-theme:** edit the `:root` variables at the top of the `<style>` block
  (palette, font stacks, type scale, spacing).
- **Content:** search for `PLACEHOLDER`. The one remaining swap point is the
  email address: replace `you@example.com` in the hero and the contact section,
  then delete the adjacent `<span class="ph">PLACEHOLDER</span>` marker.
- **Preview:** open `index.html` directly in a browser; it works from `file://`
  as well as from Pages. No server needed.

The site is a project page, so all asset references must stay relative or
inline (no leading-slash paths).

## Notes

- CapMatch's source is private. The portfolio links the live app
  (https://capmatch-self.vercel.app) and offers a source walkthrough on request.
- If you record a demo later, add it as `assets/capmatch-demo.mp4` and replace
  the poster `<img>` with `<video controls preload="metadata" poster="assets/capmatch-poster.jpg">`.
  The video currently in the CapMatch repo is from the CapsSync era and is
  branded CapsSync — do not publish it as-is.
