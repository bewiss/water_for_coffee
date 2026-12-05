---
title: Roasts
parent: Cupping Log
nav_order: 2
---

# Roasts

Every roast by logfile number. "Cupped" and "Avg" come from the [cupping sessions](index.md). DEV is the development time from first crack (FC) to the end of the roast, and DEV % is its share of the total roast time.

<div id="wc-roasts" markdown="0"><p>Loading…</p></div>

{% include gh_connect.html %}

<form id="wc-roast-form" class="wc-calc" markdown="0" autocomplete="off">
  <fieldset class="wc-calc-box">
    <legend id="wc-roast-title">Add a roast</legend>
    <div class="wc-calc-row">
      <label>Logfile<input name="logfile" type="number" min="1" step="1" required inputmode="numeric"></label>
      <label>Roast date<input name="date" type="date" required></label>
    </div>
    <div class="wc-calc-row">
      <label>Country<input name="country" type="text" list="wc-dl-country"></label>
      <label>Bean<input name="bean" type="text" list="wc-dl-bean"></label>
      <label>Profile<input name="profile" type="text" list="wc-dl-profile"></label>
    </div>
    <div class="wc-calc-row">
      <label>FC time (mm:ss)<input name="fc_time" type="text" placeholder="mm:ss" inputmode="numeric"></label>
      <label>FC temp (°C)<input name="fc_temp" type="text" inputmode="decimal"></label>
      <label>END time (mm:ss)<input name="end_time" type="text" placeholder="mm:ss" inputmode="numeric"></label>
      <label>END temp (°C)<input name="end_temp" type="text" inputmode="decimal"></label>
    </div>
    <div class="wc-calc-row">
      <label>DEV time (mm:ss)<input name="dev_time" type="text" inputmode="numeric"></label>
      <label>DEV %<input name="dev_percent" type="text" inputmode="decimal"></label>
    </div>
    <p class="wc-calc-help">DEV time and DEV % fill in automatically from FC and END time. You can overwrite them, e.g. when logging stopped.</p>
    <div class="wc-calc-row">
      <label>Notes<textarea name="notes" rows="2"></textarea></label>
    </div>
    <datalist id="wc-dl-country"></datalist><datalist id="wc-dl-bean"></datalist><datalist id="wc-dl-profile"></datalist>
    <p><button type="submit" class="btn btn-primary" id="wc-roast-save">Save roast to GitHub</button></p>
    <p id="wc-roast-status" class="wc-calc-help" aria-live="polite"></p>
  </fieldset>
</form>

{% include cupping_data.html %}
