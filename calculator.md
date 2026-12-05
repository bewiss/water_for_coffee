---
title: Calculator
nav_order: 3
---

# Dosing Calculator

Set a target hardness (GH) and alkalinity (KH), pick how you dose, and get the amounts. All ppm are **as CaCO3**. Bottle strengths come from [Bottles A–H](ingredients/bottles.md).

<div class="wc-calc" id="wc-calc" markdown="0">

  <fieldset class="wc-calc-box">
    <legend>1. Target water</legend>
    <div class="wc-calc-row">
      <label>Start from a recipe
        <select id="wc-preset"><option value="">Custom…</option></select>
      </label>
    </div>
    <div class="wc-calc-row">
      <label>GH (ppm)<input id="wc-gh" type="number" min="0" step="0.1" value="87.5" inputmode="decimal"></label>
      <label>KH (ppm)<input id="wc-kh" type="number" min="0" step="0.1" value="40.5" inputmode="decimal"></label>
    </div>
    <p class="wc-calc-range" id="wc-range"></p>
  </fieldset>

  <fieldset class="wc-calc-box">
    <legend>2. How you dose</legend>
    <div class="wc-calc-tabs" role="tablist">
      <button type="button" role="tab" data-mode="brew" aria-selected="true">Brew water (A/B/C)</button>
      <button type="button" role="tab" data-mode="cup" aria-selected="false">Into the cup (D–H)</button>
      <button type="button" role="tab" data-mode="raw" aria-selected="false">Raw salts</button>
    </div>

    <div class="wc-calc-mode" data-mode="brew">
      <p class="wc-calc-help">Concentrate is part of the finished batch: measure the bottles into a jug, then top up with RO water to the batch volume.</p>
      <div class="wc-calc-row">
        <label>Batch volume (L)<input id="wc-brew-vol" type="number" min="0" step="0.05" value="1" inputmode="decimal"></label>
        <label>KH bottle
          <select id="wc-brew-kh"><option value="C">C (KHCO3)</option><option value="B">B (NaHCO3)</option></select>
        </label>
      </div>
    </div>

    <div class="wc-calc-mode" data-mode="cup" hidden>
      <p class="wc-calc-help">Brew with plain RO water, then add the concentrates. Beverage mass is the final mass in the cup (e.g. 60 g for 30 g espresso + 30 g water, or 17 g for a straight shot).</p>
      <div class="wc-calc-row">
        <label>Beverage mass (g)<input id="wc-cup-mass" type="number" min="0" step="1" value="60" inputmode="decimal"></label>
        <label>Drop mass (mg)<input id="wc-cup-drop" type="number" min="1" step="0.1" value="58.8" inputmode="decimal"></label>
      </div>
      <div class="wc-calc-row">
        <label>GH bottle
          <select id="wc-cup-gh"><option value="D">D (Epsom)</option><option value="G">G (MgCl2)</option><option value="F">F (CaCl2)</option></select>
        </label>
        <label>KH bottle
          <select id="wc-cup-kh"><option value="E">E (KHCO3)</option><option value="H">H (NaHCO3)</option></select>
        </label>
      </div>
    </div>

    <div class="wc-calc-mode" data-mode="raw" hidden>
      <p class="wc-calc-help">Salt masses for dissolving straight into the brew water, and optionally for a new concentrate that you dose at a fixed rate.</p>
      <div class="wc-calc-row">
        <label>GH salt<select id="wc-raw-gh"></select></label>
        <label>KH salt<select id="wc-raw-kh"></select></label>
      </div>
      <div class="wc-calc-row">
        <label>Final water (L)<input id="wc-raw-vol" type="number" min="0" step="0.05" value="1" inputmode="decimal"></label>
      </div>
      <div class="wc-calc-row">
        <label>Concentrate volume (mL)<input id="wc-raw-cvol" type="number" min="0" step="10" value="1000" inputmode="decimal"></label>
        <label>Dose (g concentrate per L)<input id="wc-raw-dose" type="number" min="0" step="1" value="100" inputmode="decimal"></label>
      </div>
    </div>
  </fieldset>

  <fieldset class="wc-calc-box wc-calc-out" aria-live="polite">
    <legend>3. Amounts</legend>
    <div id="wc-out"></div>
  </fieldset>
</div>

<script>
window.WC_CALC = {
  bottles: {{ site.data.bottles | jsonify }},
  salts: {{ site.data.salts | jsonify }},
  recipes: {{ site.data.recipes | jsonify }}
};
</script>
<script src="{{ '/assets/js/calculator.js' | relative_url }}"></script>

## How it calculates

ppm as CaCO3 = salt (mg/L) ÷ molar mass × 50.045, times 2 for magnesium and calcium salts (GH). This is the formula from [Experiment 1](experiments/exp1.md#alkalinity-kh--verifying-the-numbers-from-first-principles).

- **Brew water:** Bottles A/B/C hold about 1000 ppm, so X mL per liter ≈ X ppm. The calculator uses each bottle's exact salt mass.
- **Into the cup:** Bottles D–H give about 20 ppm per 1 g in 100 g of beverage. Weighing grams on a 0.01 g scale is more reliable than counting drops. The calculator treats the concentrate as part of the beverage mass. If you add it on top, the cup ends up slightly heavier and a little weaker; see the [dilution caveat](methods/drop_dosing.md#dilution-caveat).
- **Raw salts:** one salt per axis. To combine two GH salts, split the GH target between them and run each part separately.
