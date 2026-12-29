/* Vintage Tech: small behaviours. Pages work without this file; it only adds polish. */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* nav: edge line on scroll + phone menu */
  var nav = $("#nav"), btn = $("#menuBtn");
  if (nav) {
    var edge = function () { nav.classList.toggle("edge", scrollY > 8); };
    addEventListener("scroll", edge, { passive: true }); edge();
  }
  if (btn) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); } });
  }
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });

  /* catalogue filters */
  var chips = document.querySelectorAll(".fchip");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-f");
      chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
      document.querySelectorAll("#catalogue .prod").forEach(function (p) { p.classList.toggle("hide", f !== "all" && p.getAttribute("data-status") !== f); });
    });
  });

  /* reveal on scroll */
  var els = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !calm) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e, i) { e.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(e); });
  } else els.forEach(function (e) { e.classList.add("in"); });

  /* ads: if a visitor came from an ad link (?ad=name), tag WhatsApp messages with it so each chat shows which ad brought it */
  var ad = "";
  try { ad = (new URLSearchParams(location.search).get("ad") || "").replace(/[^\w-]/g, "").slice(0, 30); } catch (e) {}
  try { if (ad) sessionStorage.setItem("vt-ad", ad); else ad = sessionStorage.getItem("vt-ad") || ""; } catch (e) {}
  if (ad) document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
    try {
      var u = new URL(a.href), t = u.searchParams.get("text") || "";
      a.href = "https://wa.me" + u.pathname + "?text=" + encodeURIComponent(t + " (ref: " + ad + ")");
    } catch (e) {}
  });
})();
