// Draws the GH vs KH chart from window.WC_RECIPES (rendered from _data/recipes.yml).
(function () {
  var host = document.getElementById("wc-chart-svg");
  if (!host || !window.WC_RECIPES) return;
  var data = window.WC_RECIPES;
  var NS = "http://www.w3.org/2000/svg";

  var W = 640, H = 520, m = { top: 20, right: 24, bottom: 52, left: 60 };
  var X_MAX = 160, Y_MAX = 200;
  var pw = W - m.left - m.right, ph = H - m.top - m.bottom;
  function sx(kh) { return m.left + (kh / X_MAX) * pw; }
  function sy(gh) { return m.top + ph - (gh / Y_MAX) * ph; }

  function el(name, attrs, parent, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    (parent || svg).appendChild(e);
    return e;
  }

  var svg = el("svg", { viewBox: "0 0 " + W + " " + H, class: "wc-svg" }, host);

  // Zones: wider espresso tolerance, then the SCA standard on top.
  function zone(gh0, gh1, kh0, kh1, cls, label) {
    var r = el("rect", { x: sx(kh0), y: sy(gh1), width: sx(kh1) - sx(kh0), height: sy(gh0) - sy(gh1), class: cls });
    el("title", {}, r, label);
  }
  zone(20, 175, 40, 150, "wc-zone-esp", "Espresso tolerance: GH 20–175, KH 40–150 ppm");
  zone(50, 175, 40, 70, "wc-zone-sca", "SCA standard: GH 50–175, KH 40–70 ppm");
  el("text", { x: sx(68.5), y: sy(54), class: "wc-zone-label", "text-anchor": "end" }, null, "SCA");
  el("text", { x: sx(148), y: sy(24), class: "wc-zone-label", "text-anchor": "end" }, null, "espresso");

  // Grid and axes.
  for (var kh = 0; kh <= X_MAX; kh += 20) {
    el("line", { x1: sx(kh), x2: sx(kh), y1: sy(0), y2: sy(Y_MAX), class: "wc-grid" });
    el("text", { x: sx(kh), y: sy(0) + 18, class: "wc-tick", "text-anchor": "middle" }, null, kh);
  }
  for (var gh = 0; gh <= Y_MAX; gh += 25) {
    el("line", { x1: sx(0), x2: sx(X_MAX), y1: sy(gh), y2: sy(gh), class: "wc-grid" });
    el("text", { x: sx(0) - 8, y: sy(gh) + 4, class: "wc-tick", "text-anchor": "end" }, null, gh);
  }
  el("line", { x1: sx(0), x2: sx(X_MAX), y1: sy(0), y2: sy(0), class: "wc-axis" });
  el("line", { x1: sx(0), x2: sx(0), y1: sy(0), y2: sy(Y_MAX), class: "wc-axis" });
  el("text", { x: m.left + pw / 2, y: H - 10, class: "wc-axis-label", "text-anchor": "middle" }, null, "KH: alkalinity (ppm as CaCO3)");
  el("text", { x: 16, y: m.top + ph / 2, class: "wc-axis-label", "text-anchor": "middle", transform: "rotate(-90 16 " + (m.top + ph / 2) + ")" }, null, "GH: general hardness (ppm as CaCO3)");

  // Barista Hustle recipes: small numbered markers.
  (data.barista_hustle || []).forEach(function (b) {
    var g = el("g", { class: "wc-pt-bh" });
    el("circle", { cx: sx(b.kh), cy: sy(b.gh), r: 8 }, g);
    el("text", { x: sx(b.kh), y: sy(b.gh) + 3.5, "text-anchor": "middle" }, g, b.n);
    el("title", {}, g, "Barista Hustle " + b.n + " – " + b.name + ": GH " + b.gh + " / KH " + b.kh);
  });

  // Own recipes: merge points that sit on the same spot (e.g. E2-130 and E3-KHCO3).
  var groups = [];
  (data.own || []).forEach(function (r) {
    if (r.chart === false) return;
    var g = groups.find(function (x) { return Math.abs(x.gh - r.gh) < 1 && Math.abs(x.kh - r.kh) < 1; });
    if (g) g.items.push(r); else groups.push({ gh: r.gh, kh: r.kh, items: [r], label: r.label });
  });
  groups.forEach(function (gr) {
    var g = el("g", { class: "wc-pt-own" });
    var cx = sx(gr.kh), cy = sy(gr.gh);
    el("circle", { cx: cx, cy: cy, r: 6.5 }, g);
    var left = gr.label === "left";
    var name = gr.items.map(function (r) { return r.id; }).join(" / ");
    el("text", { x: cx + (left ? -12 : 12), y: cy + 4, "text-anchor": left ? "end" : "start" }, g, name);
    el("title", {}, g, gr.items.map(function (r) { return r.id + " – " + r.name + ": GH " + r.gh + " / KH " + r.kh; }).join("\n"));
  });
})();
