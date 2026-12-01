# Self-hosted webfonts

The site ships its own webfonts rather than loading them from a CDN such as
Google Fonts. Only **latin subsets** in **woff2** format are used, so there is
no third-party request, no render-blocking stylesheet from another origin and
no visitor tracking through font delivery.

The `.woff2` binaries are **not in this repository yet**. They are added in a
later phase; this note records what is expected and where.

## Expected files

These filenames are the ones `css/base.css` will reference with `@font-face`:

| File | Family | Weights/axes | Use |
| --- | --- | --- | --- |
| `newsreader-latin-var.woff2` | Newsreader | variable, roman | Display headlines, hero name |
| `newsreader-italic-latin-var.woff2` | Newsreader | variable, italic | Hero lede |
| `instrument-sans-latin-var.woff2` | Instrument Sans | variable | Body copy, navigation |
| `jetbrains-mono-latin-var.woff2` | JetBrains Mono | variable | Labels, spec rows, chips |

All four are variable fonts, so one file per family covers the full weight
range instead of separate static cuts.

## Licence

All four typefaces are released under the **SIL Open Font License 1.1**. A copy
of `OFL.txt` must accompany the font binaries and be added at the same time as
the `.woff2` files. It is not present yet because the binaries are not present
either.

## Payload budget

- Keep the four files at or under **180 KB combined**.
- Latin subset only; no Cyrillic, Greek or Vietnamese coverage.
- Declare `font-display: swap` on every `@font-face` so text paints
  immediately in the fallback face.

## Pending state

Until the binaries land, the site still renders correctly: `css/tokens.css`
already declares the `font-family` stacks, `css/base.css` will carry the
`@font-face` rules once the files exist, and each stack ends in a system
fallback, so the typography degrades cleanly without any network request.
