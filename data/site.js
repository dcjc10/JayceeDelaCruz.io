// data/site.js — non-authoritative site facets.
//
// All visible copy is authored in index.html. This file holds only ids,
// flags and URLs that Phase 2+ can read as structured data. It contains no
// prose, and deleting it must not remove any visible content.
//
// Deliberate placeholders: email.address and linkedin.url are NOT real
// contact details. Replace them only with verified values, and flip the
// matching `available` flag at the same time. Never invent an address.
window.PORTFOLIO_SITE = {
  handle: "dcjc10",
  name: { first: "Jaycee", last: "Dela Cruz" },
  canonical: "https://dcjc10.github.io/JayceeDelaCruz.io/",
  links: {
    github: "https://github.com/dcjc10",
    capmatch: "https://capmatch-self.vercel.app",
    repository: "https://github.com/dcjc10/JayceeDelaCruz.io"
  },
  email: { available: false, address: "you@example.com", marker: "PLACEHOLDER" },
  linkedin: { available: false, url: null, marker: "PLACEHOLDER" },
  resume: { available: false, url: null }
};
