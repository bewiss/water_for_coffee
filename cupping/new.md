---
title: New Session
parent: Cupping Log
nav_order: 1
---

# <span id="wc-form-title">New cupping session</span>

{% include gh_connect.html %}

<form id="wc-session-form" class="wc-calc" markdown="0" autocomplete="off">
  <fieldset class="wc-calc-box">
    <legend>Session</legend>
    <div class="wc-calc-row">
      <label>Date<input name="date" type="date" required></label>
      <label>Water
        <select name="water"><option value="">–</option></select>
      </label>
      <label hidden>Other water<input name="water_other" type="text" placeholder="e.g. E0 + 10 ppm CaCl2"></label>
    </div>
    <div class="wc-calc-row">
      <label>Coffee per bowl (g)<input name="dose_g" type="number" step="0.05" min="0" inputmode="decimal"></label>
      <label>Water per bowl (g)<input name="water_g" type="number" step="1" min="0" inputmode="decimal"></label>
      <label>Water temp (°C)<input name="temp_c" type="number" step="0.5" min="0" inputmode="decimal"></label>
    </div>
    <div class="wc-calc-row">
      <label>Grind setting (DF64V)<input name="grind" type="text"></label>
      <label>RPM<input name="rpm" type="number" step="10" min="0" inputmode="numeric"></label>
    </div>
    <div class="wc-calc-row">
      <label>Session notes<textarea name="notes" rows="2"></textarea></label>
    </div>
  </fieldset>

  <div id="wc-bowls"></div>
  <p><button type="button" class="btn" id="wc-add-bowl">+ Add bowl</button></p>

  <p><button type="submit" class="btn btn-primary" id="wc-save">Save to GitHub</button></p>
  <p id="wc-save-status" class="wc-calc-help" aria-live="polite"></p>
</form>

The form keeps an unsaved draft in this browser while you type, so a closed tab or a failed save loses nothing. A roast that isn't in the list yet can be added on the [Roasts](roasts.html) page first.

{% include cupping_data.html %}
