// js/modules/reveal.js
//
// Behaviour only: reveals [data-reveal] elements once as they scroll into
// view. It renders nothing, fetches nothing, and assumes no node exists.
//
// The initial opacity:0 lives in index.html behind `html.js [data-reveal]`;
// `html.js` is added by a tiny inline script in <head>. Without JS that rule
// never matches, so content stays visible instead of stranded at opacity:0.
(function () {
  "use strict";

  function reducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
    catch (err) { return false; }
  }

  function revealAll(nodes) {
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("is-visible");
  }

  function init() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes || !nodes.length) return;

    for (var i = 0; i < nodes.length; i++) {
      var count = 0;
      var prev = nodes[i].previousElementSibling;
      while (prev) {
        if (prev.hasAttribute && prev.hasAttribute("data-reveal")) count++;
        prev = prev.previousElementSibling;
      }
      try {
        nodes[i].style.setProperty("--i", String(count));
      } catch (err) {
        // Without a style object the node still reveals; stagger is cosmetic.
      }
    }

    if (reducedMotion() || !("IntersectionObserver" in window)) {
      revealAll(nodes);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      try {
        for (var j = 0; j < entries.length; j++) {
          var entry = entries[j];
          if (!entry || !entry.target || !entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      } catch (err) {
        // One bad node must not stop the remaining reveals.
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

    for (var k = 0; k < nodes.length; k++) {
      try {
        observer.observe(nodes[k]);
      } catch (err) {
        nodes[k].classList.add("is-visible");
      }
    }
  }

  window.PortfolioModules = window.PortfolioModules || {};
  window.PortfolioModules.reveal = { init: init };
})();
