// js/modules/progress.js
//
// Reading-position cues: the header's condensed state, the sliding nav
// marker and the top reading-progress bar. All three only annotate state
// that is already authored in index.html; nothing is rendered here.
//
// This module is deliberately independent of GSAP: it uses layout geometry
// (offsetLeft/offsetTop, which ignore in-flight transforms) and plain scroll
// maths, so it keeps working when js/vendor fails to load. Each block runs
// in its own try/catch, so one failed block cannot stop the rest.
(function () {
  "use strict";

  function logError(label, err) {
    if (window.console && console.error) console.error("[progress] " + label + " failed:", err);
  }

  function schedule(fn) {
    if (window.requestAnimationFrame) window.requestAnimationFrame(fn);
    else window.setTimeout(fn, 16);
  }

  function pageY() {
    return window.pageYOffset || document.documentElement.scrollTop || 0;
  }

  // Add `is-scrolled` once the page has left the top; remove it back at the
  // top. Passive scroll listener, coalesced to one update per frame.
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var queued = false;

    function update() {
      queued = false;
      try {
        if (pageY() > 12) header.classList.add("is-scrolled");
        else header.classList.remove("is-scrolled");
      } catch (err) {
        logError("header state", err);
      }
    }

    function onScroll() {
      if (queued) return;
      queued = true;
      schedule(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Position the marker on the active nav link's underline. The active link
  // is owned by nav.js (`aria-current="location"`); this module only watches
  // that attribute and re-measures, never reads layout every frame.
  function initMarker() {
    var nav = document.querySelector(".site-header .nav");
    if (!nav) return;
    var marker = nav.querySelector(".nav-marker");
    if (!marker) return;
    var links = document.querySelectorAll(".site-header .nav-link");
    if (!links.length) return;

    var measured = false;
    var readyQueued = false;
    var resizeTimer = null;

    function currentLink() {
      for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute("aria-current") === "location") return links[i];
      }
      return null;
    }

    function place() {
      var link = currentLink();
      if (!link) {
        marker.setAttribute("data-active", "false");
        return;
      }

      var width = link.offsetWidth;
      var height = link.offsetHeight;
      // A hidden or unrendered link has no geometry to follow.
      if (!width || !height) {
        marker.setAttribute("data-active", "false");
        return;
      }

      var x = link.offsetLeft;
      var y = link.offsetTop + height - 9; // 0.5625rem above the link's bottom
      var first = !measured;

      // The first placement must not slide in from the nav's origin; only
      // later position changes should transition.
      if (first) marker.classList.remove("is-ready");

      marker.style.transform = "translate(" + x + "px," + y + "px)";
      marker.style.width = width + "px";
      marker.setAttribute("data-active", "true");
      measured = true;

      // Only once a position exists does the marker replace the static
      // per-link underline (html.has-marker in components.css).
      try { document.documentElement.classList.add("has-marker"); } catch (err) { /* cosmetic */ }

      if (first && !readyQueued) {
        readyQueued = true;
        schedule(function () {
          readyQueued = false;
          marker.classList.add("is-ready");
        });
      }
    }

    function measureSafely() {
      try {
        place();
      } catch (err) {
        logError("marker measure", err);
      }
    }

    // nav.js rewrites aria-current; watch that attribute rather than
    // re-measuring on every scroll frame. Without MutationObserver, fall
    // back to a passive, rAF-throttled scroll listener.
    function watchCurrent() {
      if (!("MutationObserver" in window)) {
        var queued = false;
        window.addEventListener("scroll", function () {
          if (queued) return;
          queued = true;
          schedule(function () {
            queued = false;
            measureSafely();
          });
        }, { passive: true });
        return;
      }

      var observer = new MutationObserver(measureSafely);
      for (var i = 0; i < links.length; i++) {
        observer.observe(links[i], { attributes: true, attributeFilter: ["aria-current"] });
      }
    }

    // Place before adding html.has-marker, so an active link never flashes
    // the static underline first.
    measureSafely();
    watchCurrent();

    // Wrapping and font swaps move the links, not their aria-current state.
    window.addEventListener("resize", function () {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeTimer = null;
        measureSafely();
      }, 150);
    });

    try {
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(measureSafely, function () { /* ignore */ });
      }
    } catch (err) {
      logError("marker fonts", err);
    }
  }

  // Scale the top bar with document scroll. Only scrollTop, scrollHeight and
  // innerHeight are read, and only once per frame.
  function initReadProgress() {
    var bar = document.querySelector(".read-progress-bar");
    if (!bar) return;

    var queued = false;

    function root() {
      return document.scrollingElement || document.documentElement;
    }

    function update() {
      queued = false;
      try {
        var el = root();
        if (!el) return;
        var max = Math.max(1, el.scrollHeight - window.innerHeight);
        var p = el.scrollTop / max;
        if (!(p >= 0)) p = 0; // also catches NaN
        if (p > 1) p = 1;
        bar.style.transform = "scaleX(" + p + ")";
      } catch (err) {
        logError("read progress", err);
      }
    }

    function onScroll() {
      if (queued) return;
      queued = true;
      schedule(update);
    }

    try { bar.style.transformOrigin = "0 50%"; } catch (err) { /* CSS already sets it */ }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  function init() {
    try { initHeader(); } catch (err) { logError("header", err); }
    try { initMarker(); } catch (err) { logError("marker", err); }
    try { initReadProgress(); } catch (err) { logError("read progress block", err); }
  }

  window.PortfolioModules = window.PortfolioModules || {};
  window.PortfolioModules.progress = { init: init };
})();
