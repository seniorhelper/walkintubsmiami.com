(function () {
  "use strict";
  var art = document.getElementById("fill-art"), txt = document.getElementById("moment-txt"), play = document.getElementById("play");
  if (!art || !play) { return; }
  var btns = Array.prototype.slice.call(document.querySelectorAll(".moments button[data-s]"));
  var words = {
    1: "Open the door and step over a low sill instead of a tall tub wall.",
    2: "Sit down on the raised seat, then close and latch the door.",
    3: "You are seated the whole time the tub fills and drains, so allow for both."
  };
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cur = 3, timer = null;
  function show(n) {
    cur = n;
    art.setAttribute("class", "s" + n);
    txt.textContent = words[n];
    btns.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-s") === n)); });
  }
  function stop() { clearTimeout(timer); timer = null; play.textContent = "Play"; }
  function tick() { timer = setTimeout(function () { show(cur % 3 + 1); tick(); }, cur === 3 ? 6500 : 3200); }
  function start() { play.textContent = "Pause"; tick(); }
  btns.forEach(function (b) { b.addEventListener("click", function () { stop(); show(+b.getAttribute("data-s")); }); });
  play.addEventListener("click", function () { if (timer) { stop(); } else { show(cur % 3 + 1); start(); } });
  if (still) { play.hidden = true; return; }
  show(1); start();
})();
