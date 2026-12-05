// Dosing calculator. Data comes from window.WC_CALC (rendered from _data/*.yml).
(function () {
  var D = window.WC_CALC;
  var root = document.getElementById("wc-calc");
  if (!D || !root) return;

  var EQ = 50.045; // mg CaCO3 per mmol of charge
  var $ = function (id) { return document.getElementById(id); };
  var num = function (id) { var v = parseFloat($(id).value); return isFinite(v) && v >= 0 ? v : 0; };

  var bottles = {};
  D.bottles.forEach(function (b) {
    bottles[b.id] = {
      id: b.id, salt: b.salt, raises: b.raises, mw: b.molar_mass,
      factor: b.raises === "GH" ? 2 : 1,
      mgPerMl: (b.grams * 1000) / b.volume_ml
    };
  });
  var salts = {};
  D.salts.forEach(function (s) { salts[s.key] = s; });

  // ppm as CaCO3 contributed by 1 mg of salt in 1 L of water
  function ppmPerMgL(mw, factor) { return (factor * EQ) / mw; }

  function fmt(x, digits) {
    if (!isFinite(x)) return "–";
    return x.toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }
  // "Epsom salt (MgSO4·7H2O)" -> "MgSO4·7H2O"
  function formula(name) { var m = /\(([^)]+)\)\s*$/.exec(name); return m ? m[1] : name; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------- presets ----------
  var preset = $("wc-preset");
  var presets = [];
  (D.recipes.own || []).forEach(function (r) { presets.push({ label: r.id + " – " + r.name, gh: r.gh, kh: r.kh }); });
  (D.recipes.barista_hustle || []).forEach(function (b) { presets.push({ label: "BH " + b.n + " – " + b.name, gh: b.gh, kh: b.kh }); });
  presets.forEach(function (p, i) {
    var o = document.createElement("option");
    o.value = i; o.textContent = p.label + " (" + p.gh + " / " + p.kh + ")";
    preset.appendChild(o);
  });
  preset.addEventListener("change", function () {
    var p = presets[preset.value];
    if (p) { $("wc-gh").value = p.gh; $("wc-kh").value = p.kh; }
    update();
  });
  ["wc-gh", "wc-kh"].forEach(function (id) {
    $(id).addEventListener("input", function () { preset.value = ""; });
  });

  // ---------- salt selects for raw mode ----------
  D.salts.forEach(function (s) {
    var o = document.createElement("option");
    o.value = s.key; o.textContent = s.name;
    $(s.raises === "GH" ? "wc-raw-gh" : "wc-raw-kh").appendChild(o);
  });
  $("wc-raw-kh").value = "khco3";

  // ---------- tabs ----------
  var mode = "brew";
  var tabs = root.querySelectorAll(".wc-calc-tabs button");
  function setMode(m) {
    mode = m;
    tabs.forEach(function (t) { t.setAttribute("aria-selected", t.dataset.mode === m ? "true" : "false"); });
    root.querySelectorAll(".wc-calc-mode").forEach(function (p) { p.hidden = p.dataset.mode !== m; });
    save();
    update();
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { setMode(t.dataset.mode); }); });

  // ---------- remembered settings (per browser, optional) ----------
  var KEEP = ["wc-brew-vol", "wc-brew-kh", "wc-cup-mass", "wc-cup-drop", "wc-cup-gh", "wc-cup-kh", "wc-raw-gh", "wc-raw-kh", "wc-raw-vol", "wc-raw-cvol", "wc-raw-dose"];
  function save() {
    try {
      var s = { mode: mode };
      KEEP.forEach(function (id) { s[id] = $(id).value; });
      localStorage.setItem("wc-calc", JSON.stringify(s));
    } catch (e) {}
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem("wc-calc") || "null");
      if (!s) return null;
      KEEP.forEach(function (id) { if (s[id] != null) $(id).value = s[id]; });
      return s.mode;
    } catch (e) { return null; }
  }

  // ---------- range check ----------
  function rangeNote(gh, kh) {
    var sca = gh >= 50 && gh <= 175 && kh >= 40 && kh <= 70;
    var esp = gh >= 20 && gh <= 175 && kh >= 40 && kh <= 150;
    if (sca) return '<span class="wc-ok">Inside the SCA standard</span> (GH 50–175, KH 40–70).';
    if (esp) return '<span class="wc-ok">Inside the wider espresso range</span> (GH 20–175, KH 40–150), outside the SCA standard.';
    return '<span class="wc-warn">Outside both the SCA standard and the wider espresso range.</span>';
  }

  // ---------- output ----------
  function table(head, rows) {
    var h = "<table class='wc-calc-table'><thead><tr>" + head.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr></thead><tbody>";
    rows.forEach(function (r) { h += "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; });
    return h + "</tbody></table>";
  }

  function update() {
    var gh = num("wc-gh"), kh = num("wc-kh");
    $("wc-range").innerHTML = rangeNote(gh, kh);
    var out = "";

    if (mode === "brew") {
      var vol = num("wc-brew-vol");
      var A = bottles.A, K = bottles[$("wc-brew-kh").value];
      var mlA = (gh * vol) / (A.mgPerMl * ppmPerMgL(A.mw, A.factor));
      var mlK = (kh * vol) / (K.mgPerMl * ppmPerMgL(K.mw, K.factor));
      var ro = vol * 1000 - mlA - mlK;
      out = table(["Add", "Amount"], [
        ["Bottle A · " + esc(formula(A.salt)), "<strong>" + fmt(mlA, 1) + " mL</strong>"],
        ["Bottle " + K.id + " · " + esc(formula(K.salt)), "<strong>" + fmt(mlK, 1) + " mL</strong>"],
        ["RO water, top up to " + fmt(vol * 1000, 0) + " mL", fmt(ro, 0) + " mL"]
      ]);
      if (ro < 0) out += "<p class='wc-warn'>The concentrates alone exceed the batch volume. Targets this high need stronger bottles.</p>";
    }

    if (mode === "cup") {
      var M = num("wc-cup-mass"), drop = num("wc-cup-drop") || 58.8;
      var rows = [];
      [[bottles[$("wc-cup-gh").value], gh], [bottles[$("wc-cup-kh").value], kh]].forEach(function (pair) {
        var b = pair[0], target = pair[1];
        // grams of concentrate (≈ mL) so that the salt in M grams of beverage hits the target
        var g = (target * (M / 1000)) / (b.mgPerMl * ppmPerMgL(b.mw, b.factor));
        var drops = (g * 1000) / drop;
        rows.push(["Bottle " + b.id + " · " + esc(formula(b.salt)), "<strong>" + fmt(g, 2) + " g</strong>", "≈ " + fmt(drops, 0) + " drops"]);
      });
      out = table(["Add", "Weigh", "or count"], rows);
      out += "<p class='wc-calc-help'>A completely filled pipette is about 1.5 g. Weighing grams on a 0.01 g scale is more reliable than counting drops.</p>";
    }

    if (mode === "raw") {
      var V = num("wc-raw-vol"), cvol = num("wc-raw-cvol"), dose = num("wc-raw-dose");
      var rowsR = [], rowsC = [];
      [[salts[$("wc-raw-gh").value], gh], [salts[$("wc-raw-kh").value], kh]].forEach(function (pair) {
        var s = pair[0], target = pair[1];
        var mgL = target / ppmPerMgL(s.molar_mass, s.factor);
        rowsR.push([esc(s.name), "<strong>" + fmt(mgL * V, 1) + " mg</strong>"]);
        if (dose > 0) rowsC.push([esc(s.name), "<strong>" + fmt((mgL / dose) * cvol / 1000, 3) + " g</strong>"]);
      });
      out = "<h4>Straight into " + fmt(V, 2) + " L of RO water</h4>" + table(["Salt", "Amount"], rowsR);
      if (dose > 0 && cvol > 0) {
        out += "<h4>As a concentrate: dissolve in RO water, top up to " + fmt(cvol, 0) + " mL</h4>" + table(["Salt", "Amount"], rowsC);
        out += "<p class='wc-calc-help'>Then dose <strong>" + fmt(dose, 0) + " g of concentrate per 1 L</strong> of finished water. The bottle makes about " + fmt(cvol / dose, 1) + " L.</p>";
      }
    }

    $("wc-out").innerHTML = out;
  }

  root.addEventListener("input", function () { save(); update(); });
  root.addEventListener("change", function () { save(); update(); });
  setMode(load() || "brew");
})();
