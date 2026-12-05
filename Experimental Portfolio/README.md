# Experimental portfolio build

A static build of the one-screen portfolio, published inside the existing
`JayceeDelaCruz.io` project site so it can be seen online before it replaces
anything.

- **Preview URL:** <https://dcjc10.github.io/JayceeDelaCruz.io/Experimental%20Portfolio/>
- **Source:** `dcjc10/RetroRepo.io`, branch `one-screen-terminal`
- **Status:** experiment. The site at the repository root is unchanged.

## What this build is

One fixed screen containing one terminal. The page never scrolls: the six
commands in the deck (`whoami`, `projects`, `stack`, `timeline`, `contact`,
`help`) replace the console output, older output collapses to clickable rows,
and the prompt accepts the same commands plus `open <project>`, `clear`,
`boot`, `date`, `pwd` and a few in-character failures. Long copy opens in a
dossier window with tabs and pages that each fit the frame, so no part of the
portfolio requires scrolling.

`whoami` is the opening view. Rebooting or clearing the session returns to it,
so the viewer always lands on the identity view. `about` and the project rows
open dossiers; `#/about`, `#/projects/capmatch` and `#/projects/retrorepo` are
shareable.

## This directory is generated

Everything here is build output from the RetroRepo.io project. Edit the source
in that repository, not these files. The build that produced this folder:

```sh
VITE_ROUTER=hash npm run build -- --base="/JayceeDelaCruz.io/Experimental%20Portfolio/"
```

then `dist/` was copied here, with two post-processing steps:

1. asset URLs in `index.html` had the raw space in the folder name encoded to
   `%20`, because the folder name contains a space;
2. `<meta name="robots" content="noindex, nofollow">` was added so the preview
   cannot compete with the real site in search results.

## Why the URLs contain `#`

GitHub Pages uploads one site per repository and honours a single custom 404
page at the root, so a browser cannot deep-link into a nested static app: a
reload of `/Experimental%20Portfolio/projects/capmatch` would be answered by
the root 404 page instead of this app. Building with `VITE_ROUTER=hash` makes
the app use hash routing, so every route lives after the `#` and always
resolves to this folder's `index.html`:

```text
/Experimental%20Portfolio/#/projects/capmatch
/Experimental%20Portfolio/#/projects/retrorepo
/Experimental%20Portfolio/#/about
```

The production build in RetroRepo.io uses clean URLs, because there the
repository root *is* the app and `dist/404.html` handles deep links.

## Verifying it

From the RetroRepo.io checkout, `npm run qa` drives local Chrome across nine
viewports and fails if the page or a dossier content box ever scrolls. The
preview build can be smoke-tested by serving this folder at the base path above
and loading `#/projects/capmatch`.

## Removing it

Delete this directory. Nothing at the repository root references it.
