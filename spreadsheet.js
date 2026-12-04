/* =========================================================================
   Mini-spreadsheet with a small formula engine.
   Supports: numbers, text, and formulas beginning with "=".
   Formulas: + - * / ( ), cell refs (A1, with optional $ like $B$8),
   ranges, and functions SUM, AVERAGE/AVG, MIN, MAX, COUNT.
   Each instance serializes to a plain {cell: raw} object for saving.
   ========================================================================= */
(function () {
  "use strict";

  var COLS = 8;          // A..H
  var ROWS = 16;
  function colLetter(i) { return String.fromCharCode(65 + i); }
  function norm(ref) { return ref.replace(/\$/g, "").toUpperCase(); }

  function parseRef(ref) {
    var m = /^([A-Z]+)(\d+)$/.exec(norm(ref));
    if (!m) return null;
    var col = 0, s = m[1];
    for (var i = 0; i < s.length; i++) col = col * 26 + (s.charCodeAt(i) - 64);
    return { col: col - 1, row: parseInt(m[2], 10) - 1 };
  }
  function expandRange(a, b) {
    var pa = parseRef(a), pb = parseRef(b), out = [];
    if (!pa || !pb) return out;
    var r1 = Math.min(pa.row, pb.row), r2 = Math.max(pa.row, pb.row);
    var c1 = Math.min(pa.col, pb.col), c2 = Math.max(pa.col, pb.col);
    for (var r = r1; r <= r2; r++)
      for (var c = c1; c <= c2; c++)
        out.push(colLetter(c) + (r + 1));
    return out;
  }

  function Sheet(container, opts) {
    opts = opts || {};
    var rows = opts.rows || ROWS;
    var raw = {};                 // {A1: "rawstring"}
    var self = this;

    // ---- evaluation ----
    function evalRef(ref, seen) {
      ref = norm(ref);
      var v = raw[ref];
      if (v == null || v === "") return 0;
      if (v.charAt(0) === "=") return evalFormula(v, ref, seen);
      var n = parseFloat(String(v).replace(/[$,]/g, ""));
      return isNaN(n) ? 0 : n;
    }
    function evalFormula(formula, selfRef, seen) {
      seen = seen || {};
      if (selfRef) {
        if (seen[selfRef]) throw new Error("cycle");
        seen[selfRef] = true;
      }
      var expr = formula.slice(1);
      // functions (non-nested): SUM(...), AVERAGE(...), MIN, MAX, COUNT
      var fnRe = /\b(SUM|AVERAGE|AVG|MIN|MAX|COUNT)\(([^()]*)\)/i;
      var guard = 0;
      while (fnRe.test(expr)) {
        if (++guard > 100) break;
        expr = expr.replace(fnRe, function (_, name, args) {
          var nums = [];
          args.split(",").forEach(function (arg) {
            arg = arg.trim();
            if (arg === "") return;
            if (arg.indexOf(":") >= 0) {
              var parts = arg.split(":");
              expandRange(parts[0], parts[1]).forEach(function (c) {
                nums.push(evalRef(c, Object.assign({}, seen)));
              });
            } else if (/^\$?[A-Z]+\$?\d+$/i.test(arg)) {
              nums.push(evalRef(arg, Object.assign({}, seen)));
            } else {
              var n = parseFloat(arg.replace(/[$,]/g, ""));
              if (!isNaN(n)) nums.push(n);
            }
          });
          name = name.toUpperCase();
          if (name === "SUM") return "(" + nums.reduce(function (a, b) { return a + b; }, 0) + ")";
          if (name === "COUNT") return "(" + nums.length + ")";
          if (name === "MIN") return "(" + (nums.length ? Math.min.apply(null, nums) : 0) + ")";
          if (name === "MAX") return "(" + (nums.length ? Math.max.apply(null, nums) : 0) + ")";
          // AVERAGE / AVG
          var s = nums.reduce(function (a, b) { return a + b; }, 0);
          return "(" + (nums.length ? s / nums.length : 0) + ")";
        });
      }
      // replace remaining cell refs with values
      expr = expr.replace(/\$?[A-Z]+\$?\d+/gi, function (ref) {
        return "(" + evalRef(ref, Object.assign({}, seen)) + ")";
      });
      // sanitize + evaluate arithmetic
      var cleaned = expr.replace(/,/g, "").trim();
      if (cleaned === "") return 0;
      if (!/^[0-9+\-*/().\s]+$/.test(cleaned)) throw new Error("syntax");
      // eslint-disable-next-line no-new-func
      var val = Function('"use strict";return (' + cleaned + ")")();
      if (typeof val !== "number" || !isFinite(val)) throw new Error("nan");
      return val;
    }
    function display(ref) {
      ref = norm(ref);
      var v = raw[ref];
      if (v == null || v === "") return "";
      if (v.charAt(0) !== "=") return v;
      try {
        var n = evalFormula(v, ref, {});
        var r = Math.round((n + Number.EPSILON) * 1e6) / 1e6;
        return r.toLocaleString("en-US", { maximumFractionDigits: 4 });
      } catch (e) { return "#ERR"; }
    }

    // ---- build grid ----
    var table = document.createElement("table");
    table.className = "sheet";
    var thead = document.createElement("thead");
    var hr = document.createElement("tr");
    hr.appendChild(document.createElement("th"));
    for (var c = 0; c < COLS; c++) {
      var th = document.createElement("th");
      th.textContent = colLetter(c);
      hr.appendChild(th);
    }
    thead.appendChild(hr);
    table.appendChild(thead);
    var tbody = document.createElement("tbody");
    var inputs = {};
    for (var r = 0; r < rows; r++) {
      var tr = document.createElement("tr");
      var rh = document.createElement("th");
      rh.textContent = r + 1;
      tr.appendChild(rh);
      for (var cc = 0; cc < COLS; cc++) {
        var ref = colLetter(cc) + (r + 1);
        var td = document.createElement("td");
        var inp = document.createElement("input");
        inp.type = "text";
        inp.className = "cell";
        inp.setAttribute("data-ref", ref);
        inp.autocomplete = "off";
        td.appendChild(inp);
        tr.appendChild(td);
        inputs[ref] = inp;
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    container.innerHTML = "";
    container.appendChild(table);

    function refreshAll(exceptFocused) {
      Object.keys(inputs).forEach(function (ref) {
        if (ref === exceptFocused) return;
        inputs[ref].value = display(ref);
        inputs[ref].classList.toggle("formula", (raw[ref] || "").charAt(0) === "=");
      });
    }
    function move(ref, dc, dr) {
      var p = parseRef(ref);
      var nc = Math.max(0, Math.min(COLS - 1, p.col + dc));
      var nr = Math.max(0, Math.min(rows - 1, p.row + dr));
      var target = inputs[colLetter(nc) + (nr + 1)];
      if (target) target.focus();
    }

    Object.keys(inputs).forEach(function (ref) {
      var inp = inputs[ref];
      inp.addEventListener("focus", function () {
        inp.value = raw[ref] || "";       // show raw formula while editing
        inp.select();
      });
      inp.addEventListener("blur", function () {
        inp.value = display(ref);
      });
      inp.addEventListener("input", function () {
        raw[ref] = inp.value;
        refreshAll(ref);                  // update everyone else live
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); move(ref, 0, e.shiftKey ? -1 : 1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); move(ref, 0, -1); }
        else if (e.key === "ArrowDown") { e.preventDefault(); move(ref, 0, 1); }
        // Left/Right/Tab behave normally (edit within cell / native tab)
      });
    });

    // ---- public API ----
    this.serialize = function () { return JSON.parse(JSON.stringify(raw)); };
    this.load = function (data) {
      raw = {};
      if (data) Object.keys(data).forEach(function (k) { raw[norm(k)] = data[k]; });
      refreshAll(null);
    };
    this.setReadOnly = function (ro) {
      Object.keys(inputs).forEach(function (ref) { inputs[ref].readOnly = !!ro; });
      table.classList.toggle("readonly", !!ro);
    };
  }

  window.Spreadsheet = { create: function (container, opts) { return new Sheet(container, opts); } };
})();
