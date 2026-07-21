/* Agentic Work Automation — Forschungsseite. Vanilla JS, keine Dependencies,
   keine externen Requests. Reveal-on-scroll, Zähl-Animationen, orthogonaler
   Scroll (Act 2). prefers-reduced-motion wird respektiert. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  /* ---------- Count-up numbers (Ganzzahl + Dezimal, deutsches Komma) ---------- */
  function fmt(v, dec) { return dec > 0 ? v.toFixed(dec).replace(".", ",") : String(Math.round(v)); }
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    if (reduce) { el.textContent = fmt(target, dec) + suffix; return; }
    var t0 = null;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1300, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)), dec) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var numObs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); numObs.unobserve(e.target); } });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(function (el) { numObs.observe(el); });

  /* ---------- Footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  if (reduce) return; /* orthogonaler Scroll wird per CSS zum vertikalen Stapel */

  /* ---------- Orthogonaler Scroll (Act 2): runter -> rechts -> runter ---------- */
  var otr = document.getElementById("otr");
  if (!otr) return;
  var track = document.getElementById("otrTrack");
  var count = document.getElementById("otrCount");
  var dot = document.getElementById("ldot");
  var prog = document.getElementById("lprog");
  var lp = document.querySelector(".lpath .track");
  var pathLen = lp ? lp.getTotalLength() : 0;
  var panels = track ? track.children.length : 5;
  if (prog && pathLen) { prog.style.strokeDasharray = pathLen; prog.style.strokeDashoffset = pathLen; }

  var T_START = 0.16, T_END = 0.84, ticking = false;
  function render() {
    ticking = false;
    var top = otr.getBoundingClientRect().top;
    var span = otr.offsetHeight - window.innerHeight;
    var p = span > 0 ? (-top) / span : 0;
    p = Math.max(0, Math.min(1, p));
    var h = (p - T_START) / (T_END - T_START);
    h = Math.max(0, Math.min(1, h));
    var maxX = track.scrollWidth - track.parentElement.clientWidth;
    if (maxX < 0) maxX = 0;
    track.style.transform = "translate3d(" + (-h * maxX) + "px,0,0)";
    if (dot && pathLen) {
      var pt = lp.getPointAtLength(p * pathLen);
      dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
      if (prog) prog.style.strokeDashoffset = pathLen * (1 - p);
    }
    var n = Math.min(panels, 1 + Math.floor(h * panels * 0.999));
    if (count) count.innerHTML = "<b>" + (n < 10 ? "0" + n : n) + "</b>&nbsp;/&nbsp;0" + panels;
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", render);
  render();
})();
