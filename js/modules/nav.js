// js/modules/nav.js
//
// All content is authored in index.html; this module only annotates state —
// the footer year, the current section in the nav, and a new-tab affordance.
// Each block runs in its own try/catch, so one failed block cannot stop the
// rest.
(function () {
  "use strict";

  function logError(label, err) {
    if (window.console && console.error) console.error("[nav] " + label + " failed:", err);
  }

  function setYear() {
    var node = document.getElementById("year");
    if (node) node.textContent = String(new Date().getFullYear());
  }

  function insideRegion(node) {
    return !!(node && node.closest && node.closest(".nav, .site-header"));
  }

  function setCurrent(pairs, active) {
    var chosen = null;
    for (var i = 0; i < pairs.length; i++) {
      pairs[i].link.removeAttribute("aria-current");
      if (active.indexOf(pairs[i].section.id) !== -1) chosen = pairs[i].link;
    }
    if (chosen) chosen.setAttribute("aria-current", "location");
  }

  function setScrollspy() {
    if (!("IntersectionObserver" in window)) return;
    var links = document.querySelectorAll('a[href^="#"]');
    if (!links || !links.length) return;

    var pairs = [];
    var sections = [];
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      if (!insideRegion(link)) continue;
      var href = link.getAttribute("href");
      if (!href || href === "#") continue;
      var section = document.getElementById(href.slice(1));
      // body/html never leave the viewport; tracking one would pin the state.
      if (!section || section === document.body || section === document.documentElement) continue;
      pairs.push({ link: link, section: section });
      if (sections.indexOf(section) === -1) sections.push(section);
    }
    if (!pairs.length) return;

    var active = [];
    var observer = new IntersectionObserver(function (entries) {
      try {
        for (var e = 0; e < entries.length; e++) {
          var entry = entries[e];
          var id = entry && entry.target ? entry.target.id : "";
          if (!id) continue;
          var pos = active.indexOf(id);
          if (entry.isIntersecting && pos === -1) active.push(id);
          if (!entry.isIntersecting && pos !== -1) active.splice(pos, 1);
        }
        setCurrent(pairs, active);
      } catch (err) {
        logError("scrollspy callback", err);
      }
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    for (var s = 0; s < sections.length; s++) observer.observe(sections[s]);
  }

  function addRelToken(link, token) {
    var rel = link.getAttribute("rel") || "";
    var parts = rel.split(/\s+/);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] && parts[i].toLowerCase() === token) return;
    }
    link.setAttribute("rel", rel ? rel + " " + token : token);
  }

  function setNewTabHints() {
    var links = document.querySelectorAll('a[target="_blank"]');
    if (!links || !links.length) return;
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var marked = false;
      var hints = link.querySelectorAll(".sr-only");
      for (var h = 0; h < hints.length; h++) {
        if (/opens in a new tab/i.test(hints[h].textContent || "")) marked = true;
      }
      if (!marked) {
        var span = document.createElement("span");
        span.className = "sr-only";
        span.textContent = " (opens in a new tab)";
        link.appendChild(span);
      }
      addRelToken(link, "noopener");
      addRelToken(link, "noreferrer");
    }
  }

  function init() {
    try { setYear(); } catch (err) { logError("footer year", err); }
    try { setScrollspy(); } catch (err) { logError("scrollspy", err); }
    try { setNewTabHints(); } catch (err) { logError("new-tab hints", err); }
  }

  window.PortfolioModules = window.PortfolioModules || {};
  window.PortfolioModules.nav = { init: init };
})();
