# Experimental portfolio build

A static build of the new portfolio design, published inside the existing
`JayceeDelaCruz.io` project site so it can be seen online before it replaces
anything.

- **Preview URL:** <https://dcjc10.github.io/JayceeDelaCruz.io/Experimental%20Portfolio/>
- **Source:** `dcjc10/RetroRepo.io`, branch `feat/industrial-retro-portfolio`
- **Status:** experiment. The site at the repository root is unchanged.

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
```

The production build in RetroRepo.io uses clean URLs, because there the
repository root *is* the app and `dist/404.html` handles deep links.

## Removing it

Delete this directory. Nothing at the repository root references it.
