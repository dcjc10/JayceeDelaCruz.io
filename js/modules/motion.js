// js/modules/motion.js
//
// Entrance and scroll motion for the portfolio, owned by one module so the
// rest of the site only has to expose state. GSAP and ScrollTrigger are
// vendored in js/vendor and loaded before this file; nothing is fetched at
// runtime.
//
// Contract:
// - With GSAP available and motion allowed, GSAP owns inline opacity,
//   transform, visibility and clip-path while `html.has-motion` is present.
// - Without GSAP, with reduced motion, or after an error, revealAll() clears
//   those inline styles and falls back to the CSS-only `.is-visible` path.
// - Content is never hidden permanently: every target is either triggered or
//   explicitly revealed.
(function () {
  "use strict";

  var tracked = [];
  var claimed = [];
  var createdTimelines = [];

  function logError(label, err) {
    if (window.console && console.error) console.error("[motion] " + label + " failed:", err);
  }

  function reducedMotion() {
    try {
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (err) {
      return false;
    }
  }

  function isRendered(node) {
    if (!node) return false;
    try {
      if (node.getClientRects && node.getClientRects().length) return true;
      return !!(node.offsetWidth || node.offsetHeight);
    } catch (err) {
      return true;
    }
  }

  function closest(node, selector) {
    if (!node) return null;
    try {
      if (node.closest) return node.closest(selector);
      var current = node;
      while (current && current.nodeType === 1) {
        if (current.matches && current.matches(selector)) return current;
        current = current.parentElement;
      }
    } catch (err) {
      // Fall through to null; callers treat a missing ancestor as "not in it".
    }
    return null;
  }

  function hasClass(node, name) {
    try {
      return !!(node && node.classList && node.classList.contains(name));
    } catch (err) {
      return false;
    }
  }

  function mark(node) {
    if (!node) return;
    for (var i = 0; i < tracked.length; i++) {
      if (tracked[i] === node) return;
    }
    tracked.push(node);
    try { node.setAttribute("data-motion", ""); } catch (err) { /* cosmetic */ }
  }

  function clearStyles(node) {
    if (!node || !node.style) return;
    try {
      node.style.opacity = "";
      node.style.transform = "";
      node.style.visibility = "";
      node.style.clipPath = "";
      node.style.webkitClipPath = "";
      node.style.transition = "";
    } catch (err) {
      // A node with no writable style still shows its default state.
    }
  }

  function killTimelines() {
    for (var i = 0; i < createdTimelines.length; i++) {
      try {
        if (createdTimelines[i].scrollTrigger && createdTimelines[i].scrollTrigger.kill) {
          createdTimelines[i].scrollTrigger.kill();
        }
        if (createdTimelines[i].kill) createdTimelines[i].kill();
      } catch (err) {
        // Continue killing the rest; this is already the error path.
      }
    }
    createdTimelines = [];
  }

  function revealAll() {
    try { document.documentElement.classList.remove("has-motion"); } catch (err) { /* ignore */ }
    var nodes = document.querySelectorAll("[data-reveal]");
    for (var i = 0; i < nodes.length; i++) {
      clearStyles(nodes[i]);
      try { nodes[i].classList.add("is-visible"); } catch (err) { /* keep going */ }
    }
    for (var j = 0; j < tracked.length; j++) clearStyles(tracked[j]);
  }

  function isClaimed(node) {
    for (var i = 0; i < claimed.length; i++) {
      if (claimed[i] === node) return true;
    }
    return false;
  }

  function addGroup(groups, key, kind, candidates) {
    var group = { key: key, kind: kind, items: [] };
    for (var i = 0; i < candidates.length; i++) {
      var node = candidates[i];
      if (!node || isClaimed(node) || closest(node, "#hero") || !isRendered(node)) continue;
      group.items.push(node);
      claimed.push(node);
    }
    if (group.items.length) groups.push(group);
  }

  function findBucket(buckets, parent, kind) {
    for (var i = 0; i < buckets.length; i++) {
      if (buckets[i].parent === parent && buckets[i].kind === kind) return buckets[i];
    }
    return null;
  }

  function collectDataRevealGroups(groups) {
    var nodes = document.querySelectorAll("[data-reveal]");
    var buckets = [];
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (closest(node, "#hero")) continue;
      var parent = node.parentElement || node.parentNode;
      if (!parent) continue;
      var kind = "default";
      if (hasClass(node, "project-card")) kind = "projects";
      else if (hasClass(node, "section-head")) kind = "section-head";
      var bucket = findBucket(buckets, parent, kind);
      if (!bucket) {
        bucket = { parent: parent, kind: kind, items: [] };
        buckets.push(bucket);
      }
      bucket.items.push(node);
    }
    for (var b = 0; b < buckets.length; b++) {
      addGroup(groups, buckets[b].parent, buckets[b].kind, buckets[b].items);
    }
  }

  function collectByParent(nodes, groups) {
    var buckets = [];
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var parent = node.parentElement || node.parentNode;
      if (!parent) continue;
      var bucket = findBucket(buckets, parent, "default");
      if (!bucket) {
        bucket = { parent: parent, kind: "default", items: [] };
        buckets.push(bucket);
      }
      bucket.items.push(node);
    }
    for (var b = 0; b < buckets.length; b++) {
      addGroup(groups, buckets[b].parent, buckets[b].kind, buckets[b].items);
    }
  }

  function collectSingle(nodes, groups) {
    for (var i = 0; i < nodes.length; i++) {
      addGroup(groups, nodes[i], "default", [nodes[i]]);
    }
  }

  function collectSupplementalGroups(groups) {
    // Ledger groups reveal title + rows together, in reading order.
    var ledgerGroups = document.querySelectorAll(".ledger-group");
    for (var i = 0; i < ledgerGroups.length; i++) {
      var ledger = ledgerGroups[i];
      var items = [];
      var title = ledger.querySelector(".ledger-title");
      if (title) items.push(title);
      var rows = ledger.querySelectorAll(".ledger-row");
      for (var r = 0; r < rows.length; r++) items.push(rows[r]);
      addGroup(groups, ledger, "ledger", items);
    }

    collectSingle(document.querySelectorAll(".ledger-legend"), groups);
    collectSingle(document.querySelectorAll(".notes"), groups);
    collectByParent(document.querySelectorAll(".timeline-entry"), groups);
    collectByParent(document.querySelectorAll(".contact .spec-row"), groups);
  }

  function collectGroups() {
    var groups = [];
    collectDataRevealGroups(groups);
    collectSupplementalGroups(groups);
    return groups;
  }

  function prepareRevealStates(gsap, groups) {
    var all = [];
    for (var g = 0; g < groups.length; g++) {
      var group = groups[g];
      for (var i = 0; i < group.items.length; i++) {
        all.push(group.items[i]);
        mark(group.items[i]);
        try {
          group.items[i].style.setProperty("--i", String(i));
        } catch (err) {
          // The reveal still works without the CSS stagger variable.
        }
      }
    }

    if (all.length) {
      gsap.set(all, { autoAlpha: 0, y: 14, transition: "none" });
      for (var h = 0; h < groups.length; h++) {
        if (groups[h].kind === "ledger") gsap.set(groups[h].items, { y: 10 });
        else if (groups[h].kind === "projects") gsap.set(groups[h].items, { y: 24 });
      }
    }

    // Only section titles get the ink wipe. A 100% clip is applied up front,
    // while the head is still hidden, so the title cannot flash unclipped.
    var titles = document.querySelectorAll(".section-title");
    for (var t = 0; t < titles.length; t++) {
      if (!isRendered(titles[t])) continue;
      mark(titles[t]);
      gsap.set(titles[t], { clipPath: "inset(0 100% 0 0)" });
    }
  }

  function collectHero() {
    var hero = document.getElementById("hero");
    if (!hero) return null;

    var els = {
      all: [],
      brand: null,
      nav: [],
      rail: null,
      display: null,
      lede: null,
      paras: [],
      rows: [],
      links: []
    };

    function add(node, bucket) {
      if (!isRendered(node)) return;
      els.all.push(node);
      if (bucket) bucket.push(node);
    }

    var brand = document.querySelector(".site-header .brand") || document.querySelector(".brand");
    if (isRendered(brand)) { els.brand = brand; els.all.push(brand); }

    var nav = document.querySelectorAll(".site-header .nav-link");
    for (var n = 0; n < nav.length; n++) add(nav[n], els.nav);

    var rail = hero.querySelector(".rail-label");
    if (isRendered(rail)) { els.rail = rail; els.all.push(rail); }

    var display = hero.querySelector(".display");
    if (isRendered(display)) { els.display = display; els.all.push(display); }

    var lede = hero.querySelector(".hero-lede");
    if (isRendered(lede)) { els.lede = lede; els.all.push(lede); }

    var paras = hero.querySelectorAll(".content > p:not(.hero-lede)");
    for (var p = 0; p < paras.length; p++) add(paras[p], els.paras);

    var rows = hero.querySelectorAll(".spec-row");
    for (var r = 0; r < rows.length; r++) add(rows[r], els.rows);

    var links = hero.querySelectorAll(".project-link");
    for (var l = 0; l < links.length; l++) add(links[l], els.links);

    return els;
  }

  function pageIsAtTop() {
    try {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      return y <= 8;
    } catch (err) {
      return true;
    }
  }

  function prepareHeroState(gsap, els, animate) {
    if (!els || !els.all.length) return;
    for (var i = 0; i < els.all.length; i++) mark(els.all[i]);

    if (animate) {
      gsap.set(els.all, { autoAlpha: 0, y: 16, transition: "none" });
      if (els.display) gsap.set(els.display, { y: 10, clipPath: "inset(0 100% 0 0)" });
    } else {
      // Loaded at an anchor: no entrance, but keep the same final state.
      gsap.set(els.all, { autoAlpha: 1, y: 0, transition: "none" });
      if (els.display) gsap.set(els.display, { clipPath: "none" });
    }
  }

  function clearHero(gsap, els) {
    if (!els || !els.all.length) return;
    try {
      gsap.set(els.all, { clearProps: "transform,opacity,visibility,clipPath,transition" });
    } catch (err) {
      logError("hero clear", err);
    }
  }

  function playHero(gsap, els, animate) {
    if (!els || !els.all.length) return;

    if (!animate) {
      clearHero(gsap, els);
      return;
    }

    var tl = gsap.timeline({
      delay: 0.05,
      onComplete: function () { clearHero(gsap, els); }
    });
    createdTimelines.push(tl);

    if (els.brand) {
      tl.to(els.brand, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0);
    }
    if (els.nav.length) {
      tl.to(els.nav, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.045
      }, 0.03);
    }
    if (els.rail) {
      tl.to(els.rail, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.08);
    }
    if (els.display) {
      tl.to(els.display, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.09);
      tl.to(els.display, { clipPath: "inset(0 0% 0 0)", duration: 0.65, ease: "power2.inOut" }, 0.09);
    }
    if (els.lede) {
      tl.to(els.lede, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" }, 0.2);
    }
    if (els.paras.length) {
      tl.to(els.paras, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" }, 0.25);
    }
    if (els.rows.length) {
      tl.to(els.rows, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.045
      }, 0.3);
    }
    if (els.links.length) {
      tl.to(els.links, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.045
      }, 0.38);
    }
  }

  function buildGroupTimelines(gsap, groups) {
    for (var i = 0; i < groups.length; i++) {
      var group = groups[i];
      var first = group.items[0];
      var duration = 0.55;
      var stagger = 0.05;

      if (group.kind === "ledger") stagger = 0.04;
      else if (group.kind === "projects") {
        stagger = 0.08;
        duration = 0.65;
      }

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: first,
          start: "top 88%",
          once: true
        }
      });
      createdTimelines.push(tl);

      tl.to(group.items, {
        autoAlpha: 1,
        y: 0,
        duration: duration,
        ease: "power2.out",
        stagger: stagger,
        clearProps: "transform,opacity,visibility,transition"
      });

      if (group.kind === "section-head" && first.querySelector) {
        var title = first.querySelector(".section-title");
        if (title) {
          tl.fromTo(title,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 0.7,
              ease: "power2.inOut",
              clearProps: "clipPath",
              immediateRender: false
            }
          );
        }
      }
    }
  }

  function bindRefresh(ScrollTrigger) {
    function refresh() {
      try {
        ScrollTrigger.refresh();
      } catch (err) {
        logError("refresh", err);
        killTimelines();
        revealAll();
      }
    }

    if (document.readyState === "complete") refresh();
    else {
      try { window.addEventListener("load", refresh); } catch (err) { logError("load listener", err); }
    }

    try {
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(function () { refresh(); }, function () { /* ignore */ });
      }
    } catch (err) {
      logError("font refresh", err);
    }

    var timer = null;
    try {
      window.addEventListener("resize", function () {
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          timer = null;
          refresh();
        }, 200);
      });
    } catch (err) {
      logError("resize listener", err);
    }
  }

  function init() {
    var reduce = false;
    try { reduce = reducedMotion(); } catch (err) { reduce = false; }

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;

    if (reduce || !gsap || !ScrollTrigger) {
      revealAll();
      return;
    }

    try {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });

      var groups = collectGroups();
      var hero = collectHero();
      var animateHero = pageIsAtTop();

      // Initial states must land before `has-motion` switches the CSS from
      // the hidden fallback to the visible contract, otherwise the handoff
      // would flash every reveal target.
      prepareRevealStates(gsap, groups);
      prepareHeroState(gsap, hero, animateHero);

      document.documentElement.classList.add("has-motion");

      buildGroupTimelines(gsap, groups);
      playHero(gsap, hero, animateHero);
      bindRefresh(ScrollTrigger);

      // Let the outer catch reveal everything if this throws.
      ScrollTrigger.refresh();
    } catch (err) {
      logError("setup", err);
      killTimelines();
      revealAll();
    }
  }

  window.PortfolioModules = window.PortfolioModules || {};
  window.PortfolioModules.motion = { init: init };
})();
