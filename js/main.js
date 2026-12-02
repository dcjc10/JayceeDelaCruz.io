// js/main.js
//
// Bootstrap for the site's behaviour modules. It renders nothing: all copy
// lives in index.html. Each module's init() runs inside its own try/catch, so
// one broken or missing module cannot prevent the rest from running.
//
// Motion is owned by js/modules/motion.js (GSAP + ScrollTrigger, vendored in
// js/vendor). The CSS fallback in components.css hides [data-reveal] only
// while `has-motion` is absent, so this failsafe removes that class, clears
// any inline motion styles and marks content visible. That keeps a partial
// GSAP setup — or a missing motion module — from stranding anything at
// opacity:0.
(function () {
  "use strict";

  function clearMotionStyles(node) {
    if (!node || !node.style) return;
    try {
      node.style.opacity = "";
      node.style.transform = "";
      node.style.visibility = "";
      node.style.clipPath = "";
      node.style.webkitClipPath = "";
      node.style.transition = "";
    } catch (err) {
      // A node without a writable style is already at its default state.
    }
  }

  function showAllContent() {
    try { document.documentElement.classList.remove("has-motion"); } catch (err) { /* ignore */ }

    // [data-reveal] is the authored contract; [data-motion] covers the extra
    // rows and hero pieces the motion module opts in at runtime.
    var nodes = document.querySelectorAll("[data-reveal], [data-motion]");
    for (var i = 0; i < nodes.length; i++) {
      clearMotionStyles(nodes[i]);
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
    run("motion");
    run("nav");
    run("progress");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
