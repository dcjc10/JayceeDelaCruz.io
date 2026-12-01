// js/main.js
//
// Bootstrap for the site's behaviour modules. It renders nothing: all copy
// lives in index.html. Each module's init() runs inside its own try/catch, so
// one broken or missing module cannot prevent the rest from running.
(function () {
  "use strict";

  function run(name) {
    var module = window.PortfolioModules && window.PortfolioModules[name];
    if (!module || typeof module.init !== "function") {
      if (window.console && console.warn) console.warn("[main] module unavailable:", name);
      return;
    }
    try {
      module.init();
    } catch (err) {
      if (window.console && console.error) console.error("[main] module failed:", name, err);
    }
  }

  function boot() {
    run("reveal");
    run("nav");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
