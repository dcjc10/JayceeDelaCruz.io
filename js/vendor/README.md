# Vendored GSAP

This directory holds the official UMD builds of GSAP and ScrollTrigger so the
site never depends on a CDN at runtime.

- **Version:** 3.13.0
- **Files:**
  - `gsap.min.js`
  - `ScrollTrigger.min.js`
- **Upstream downloads:**
  - <https://unpkg.com/gsap@3.13.0/dist/gsap.min.js>
  - <https://unpkg.com/gsap@3.13.0/dist/ScrollTrigger.min.js>

The files are committed exactly as published by GreenSock. Do not edit the
minified builds by hand; replace them with the matching official files when
upgrading.

## License

GSAP is copyright GreenSock (GreenSock, Inc.) and is distributed under the GSAP
standard "no charge" license. The standard license permits free use for most
sites and apps, with separate commercial licensing for certain products and
resale scenarios. The full terms live at
<https://gsap.com/standard-license/>.

The minified files retain their original license banner. GreenSock owns the
code; this repository only vendors it.

## Updating

1. Download both files from the same GSAP version on unpkg (or the official
   npm package).
2. Replace `gsap.min.js` and `ScrollTrigger.min.js` together so the core and
   the plugin cannot drift out of sync.
3. Update the version at the top of this file and the upstream URLs.
4. Run `node --check js/vendor/gsap.min.js` and
   `node --check js/vendor/ScrollTrigger.min.js` to confirm both files parsed.
5. Exercise the hero entrance, a scroll reveal and the reduced-motion path
   before committing.
