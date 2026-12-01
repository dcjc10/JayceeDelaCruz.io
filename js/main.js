// js/main.js
//
// Bootstrap for the site's behaviour modules. It renders nothing: all copy
// lives in index.html. Each module's init() runs inside its own try/catch, so
// one broken or missing module cannot prevent the rest from running.
(function () {
  "use strict";

  // Safety net for the reveal system. The `html.js` class in <head> gates
  // `[data-reveal] { opacity: 0 }`, so if the reveal module is missing or
  // throws, that content would stay invisible. This makes content visible
  // again — the same class of failure the old data-driven page had.
  function showAllContent() {
    var nodes = document.querySelectorAll("[data-reveal]");
    for (var i = 0; i < nodes.length; i++) {
      try { nodes[i].classList.add("is-visible"); } catch (err) { /* keep going */ }
    }
  }

  function run(name) {
    var module = window.PortfolioModules && window.PortfolioModules[name];
    if (!module || typeof module.init !== "function") {
      if (window.console && console.warn) console.warn("[main] module unavailable:", name);
      showAllContent();
      return;
    }
    try {
      module.init();
    } catch (err) {
      if (window.console && console.error) console.error("[main] module failed:", name, err);
      showAllContent();
    }
  }

  function boot() {
    run("reveal");
    run("nav");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
