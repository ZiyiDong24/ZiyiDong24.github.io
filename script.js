/* ===========================================================
   Ziyi Dong — personal homepage
   Three small behaviours, no dependencies:
     1. dark / light theme, remembered in localStorage
     2. a hairline under the header once the page is scrolled
     3. sections fade in the first time they enter the viewport
   =========================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "zd-theme";

  /* ---------- 1. theme ---------- */

  function preferredTheme() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      return saved;
    }
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    return media.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* storage may be unavailable, the page still works */
    }
  }

  applyTheme(preferredTheme());

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(root.classList.contains("dark") ? "light" : "dark");
    });
  }

  /* ---------- 2. header border on scroll ---------- */

  var header = document.querySelector(".site-header");

  function onScroll() {
    if (!header) {
      return;
    }
    if (window.scrollY > 8) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. reveal on first view ---------- */

  var targets = document.querySelectorAll(".section, .card, .hero > *");
  Array.prototype.forEach.call(targets, function (node) {
    node.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    Array.prototype.forEach.call(targets, function (node) {
      observer.observe(node);
    });
  } else {
    Array.prototype.forEach.call(targets, function (node) {
      node.classList.add("visible");
    });
  }

  /* ---------- footer year ---------- */

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}());
