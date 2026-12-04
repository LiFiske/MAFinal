/* =========================================================================
   Floating calculator — keyboard / numpad driven.
   Type an expression and press Enter (or =) to evaluate. The on-screen keys
   are optional; everything works from the keyboard.
   ========================================================================= */
(function () {
  "use strict";

  function safeEval(expr) {
    // allow only digits, operators, parens, decimal point, spaces, %, commas
    var cleaned = String(expr).replace(/,/g, "").trim();
    if (cleaned === "") return "";
    if (!/^[0-9+\-*/().%\s]+$/.test(cleaned)) throw new Error("bad");
    // percent: turn "50%" into (50/100)
    cleaned = cleaned.replace(/(\d+(\.\d+)?)\s*%/g, "($1/100)");
    // eslint-disable-next-line no-new-func
    var val = Function('"use strict";return (' + cleaned + ")")();
    if (typeof val !== "number" || !isFinite(val)) throw new Error("bad");
    return val;
  }
  function fmt(n) {
    if (n === "") return "";
    var r = Math.round((n + Number.EPSILON) * 1e6) / 1e6;
    return r.toLocaleString("en-US", { maximumFractionDigits: 6 });
  }

  var KEYS = [
    ["C", "(", ")", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "%", "="]
  ];

  function build() {
    var wrap = document.getElementById("calcPanel");
    if (!wrap) return;
    var html =
      '<div class="calc-head"><span>Calculator</span>' +
      '<button class="calc-x" id="calcClose" aria-label="Close">&times;</button></div>' +
      '<div class="calc-history" id="calcHistory"></div>' +
      '<input class="calc-display" id="calcInput" inputmode="decimal" autocomplete="off" ' +
      'aria-label="Calculator expression" placeholder="type, then Enter =">' +
      '<div class="calc-keys">';
    KEYS.forEach(function (row) {
      row.forEach(function (k) {
        var cls = /[0-9.]/.test(k) ? "num" : k === "=" ? "eq" : "op";
        if (k === "C") cls = "clr";
        html += '<button class="calc-key ' + cls + '" data-k="' + k + '">' + k + "</button>";
      });
    });
    html += "</div>";
    wrap.innerHTML = html;

    var input = document.getElementById("calcInput");
    var history = document.getElementById("calcHistory");

    function evaluate() {
      try {
        var v = safeEval(input.value);
        if (v === "") return;
        history.textContent = input.value + " =";
        input.value = String(v);
      } catch (e) {
        history.textContent = "—";
        input.classList.add("err");
        setTimeout(function () { input.classList.remove("err"); }, 300);
      }
    }
    function press(k) {
      if (k === "C") { input.value = ""; history.textContent = ""; }
      else if (k === "=") evaluate();
      else { input.value += k; }
      input.focus();
    }

    wrap.querySelectorAll(".calc-key").forEach(function (b) {
      b.addEventListener("click", function () { press(b.getAttribute("data-k")); });
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === "=") { e.preventDefault(); evaluate(); }
      else if (e.key === "Escape") { input.value = ""; history.textContent = ""; }
    });
    document.getElementById("calcClose").addEventListener("click", function () {
      window.Calc.toggle(false);
    });
  }

  var built = false;
  window.Calc = {
    toggle: function (show) {
      var panel = document.getElementById("calcPanel");
      var btn = document.getElementById("calcToggle");
      if (!panel) return;
      if (!built) { build(); built = true; }
      var willShow = (typeof show === "boolean") ? show : panel.hidden;
      panel.hidden = !willShow;
      if (btn) btn.classList.toggle("active", willShow);
      if (willShow) {
        var i = document.getElementById("calcInput");
        if (i) i.focus();
      }
    }
  };
})();
