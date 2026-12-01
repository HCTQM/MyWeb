/* ==========================================================================
   QT'S CINEMA — 交互脚本（原生 JavaScript，无第三方库）
   1. 移动端导航   2. 滚动进度条与返回顶部   3. 元素入场动画
   4. 台词筛选     5. 图集灯箱           6. 页脚年份
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- 1. 移动端导航 ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  /* ---------- 2. 滚动进度条与返回顶部 ---------- */
  var bar = document.querySelector(".scroll-progress");
  var toTop = document.querySelector(".to-top");

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var ratio = max > 0 ? h.scrollTop / max : 0;
    if (bar) bar.style.width = (ratio * 100).toFixed(2) + "%";
    if (toTop) toTop.classList.toggle("is-visible", h.scrollTop > 620);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 3. 元素入场动画 ---------- */
  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 70 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* ---------- 4. 台词筛选 ---------- */
  var filters = document.querySelectorAll(".filter-btn");
  var quotes = document.querySelectorAll("[data-film]");

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-filter");
      filters.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      quotes.forEach(function (card) {
        var match = key === "all" || card.getAttribute("data-film") === key;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ---------- 5. 图集灯箱 ---------- */
  var lightbox = document.querySelector(".lightbox");

  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCap = lightbox.querySelector(".lightbox__cap");
    var lbClose = lightbox.querySelector(".lightbox__close");
    var lastFocus = null;

    function openBox(src, cap) {
      lastFocus = document.activeElement;
      lbImg.setAttribute("src", src);
      lbImg.setAttribute("alt", cap);
      lbCap.textContent = cap;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      lbClose.focus();
    }

    function closeBox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      if (lastFocus) lastFocus.focus();
    }

    document.querySelectorAll("[data-full]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openBox(btn.getAttribute("data-full"), btn.getAttribute("data-cap") || "");
      });
    });

    lbClose.addEventListener("click", closeBox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeBox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeBox();
    });
  }

  /* ---------- 6. 页脚年份 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
