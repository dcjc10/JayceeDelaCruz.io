// data/projects.js — non-authoritative project facets (ids, status, links).
//
// No visible copy lives here; descriptions, stacks and summaries are authored
// in index.html. Deleting this file must not remove any visible content.
//
// Rules:
// - Allowed status values: "in-progress", "complete", "prototype", "studying".
//   No others.
// - year: null means unconfirmed. Do NOT invent a year for CapMatch.
// - No prose fields: no summary, description, stack or note. The human-facing
//   string "private thesis repo · walkthrough on request" is authored in
//   index.html. Here, sourcePrivate is only a flag.
// - No image fields: this project has no screenshots by decision, so do not
//   add image or alt.
// - Projects that are not verified must be absent from this array.
window.PORTFOLIO_PROJECTS = [
  {
    id: "capmatch",
    status: "in-progress",
    year: null,
    links: { live: "https://capmatch-self.vercel.app", source: null },
    sourcePrivate: true
  },
  {
    id: "this-site",
    status: "in-progress",
    year: 2026,
    links: { live: null, source: "https://github.com/dcjc10/JayceeDelaCruz.io" },
    sourcePrivate: false
  }
];
