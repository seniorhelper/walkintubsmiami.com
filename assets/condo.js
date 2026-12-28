(function () {
  "use strict";
  var box = document.getElementById("calc"), out = document.getElementById("fit-out");
  if (!box) { return; }
  function v(id) { return parseFloat(document.getElementById(id).value); }
  function diag(a, b) { return Math.sqrt(a * a + b * b); }
  function run() {
    var t = [v("t-l"), v("t-w"), v("t-h")], ew = v("e-w"), ed = v("e-d"), eh = v("e-h"), dw = v("d-w");
    if (t.concat([ew, ed, eh, dw]).some(function (n) { return !(n > 0); })) { out.textContent = "Fill in every box to see a result."; out.className = "fit"; return; }
    var s = t.slice().sort(function (a, b) { return a - b; });
    var door = s[0] < dw && s[1] <= eh;
    var flat = (s[2] <= ew && s[1] <= ed) || (s[2] <= ed && s[1] <= ew) || s[2] <= diag(ew, ed) - s[0];
    var upright = s[2] <= eh && ((s[0] <= ew && s[1] <= ed) || (s[1] <= ew && s[0] <= ed));
    if (!door) { out.textContent = "Stop: the narrowest door looks too tight for the tub, even turned on its side. Ask about a smaller model or a panel shower."; out.className = "fit no"; }
    else if (flat || upright) { out.textContent = "Possible: the sizes suggest the tub could ride the elevator " + (flat ? "lying down" : "standing on end") + ". Still confirm packaging, turns and weight limits."; out.className = "fit yes"; }
    else { out.textContent = "Tight: it does not appear to fit this cab. Ask about a freight elevator, stair carry or a smaller model."; out.className = "fit no"; }
  }
  box.addEventListener("input", run);
  run();
})();
