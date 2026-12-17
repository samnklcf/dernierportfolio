/* Samuel NK. — interactions légères, sans dépendance hormis Lucide */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Icônes Lucide */
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIcons);
  } else {
    initIcons();
  }
  window.addEventListener("load", initIcons);

  document.addEventListener("DOMContentLoaded", function () {
    /* Année du pied de page */
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();

    /* Révélations au scroll */
    var revealEls = document.querySelectorAll(".reveal, .title-rule");
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }

    /* Compteurs animés */
    var counters = document.querySelectorAll("[data-count]");
    function runCounter(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduce || isNaN(target)) { el.textContent = target + suffix; return; }
      var start = null, dur = 1400;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (c) { co.observe(c); });
    } else {
      counters.forEach(runCounter);
    }

    /* En-tête, progression de lecture */
    var header = document.getElementById("site-header");
    var bar = document.getElementById("progress");
    var ticking = false;
    function onScroll() {
      var st = window.scrollY || document.documentElement.scrollTop;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle("is-scrolled", st > 12);
      if (bar && max > 0) bar.style.transform = "scaleX(" + Math.min(st / max, 1) + ")";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    /* Lien actif selon la section visible */
    var links = document.querySelectorAll("[data-nav]");
    var map = {};
    links.forEach(function (l) { map[l.getAttribute("href").slice(1)] = map[l.getAttribute("href").slice(1)] || []; map[l.getAttribute("href").slice(1)].push(l); });
    if ("IntersectionObserver" in window) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            links.forEach(function (l) { l.classList.remove("is-active"); });
            (map[e.target.id] || []).forEach(function (l) { l.classList.add("is-active"); });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(map).forEach(function (id) {
        var s = document.getElementById(id);
        if (s) so.observe(s);
      });
    }

    /* Menu mobile */
    var btn = document.getElementById("menu-btn");
    var menu = document.getElementById("mobile-menu");
    var iconOpen = document.getElementById("menu-icon-open");
    var iconClose = document.getElementById("menu-icon-close");
    function setMenu(open) {
      if (!btn || !menu) return;
      menu.setAttribute("data-open", open ? "true" : "false");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      if (iconOpen) iconOpen.classList.toggle("hidden", open);
      if (iconClose) iconClose.classList.toggle("hidden", !open);
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (btn && menu) {
      btn.addEventListener("click", function () { setMenu(menu.getAttribute("data-open") !== "true"); });
      menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    }
  });
})();
