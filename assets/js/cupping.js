// Cupping Log: renders sessions and roasts, and drives the session and roast forms.
// Data comes from window.WC_CUP (rendered from _data/roasts/ and _data/cupping/).
(function () {
  var D = window.WC_CUP, S = window.WCStore;
  if (!D || !S) return;

  var ATTRS = [["aroma", "Aroma"], ["flavor", "Flavor"], ["acidity", "Acidity"], ["body", "Body"], ["sweetness", "Sweetness"], ["overall", "Overall"]];
  var DESCRIPTORS = ["floral", "citrus", "berry", "stone fruit", "tropical", "tea-like", "caramel", "chocolate", "nutty", "spicy", "roasty", "green/grassy", "papery/woody"];
  var DEFAULT_SCORE = 7;

  // ---------- helpers ----------
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function values(o) { return o ? Object.keys(o).map(function (k) { return o[k]; }) : []; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function fmtDate(iso) { if (!iso) return ""; var p = iso.split("-"); return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : iso; }
  function today() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  function daysBetween(a, b) { if (!a || !b) return null; return Math.round((Date.parse(b) - Date.parse(a)) / 86400000); }
  function num(v) { if (v == null || v === "") return null; var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : null; }
  function fmt1(x) { return x == null ? "–" : (Math.round(x * 10) / 10).toFixed(1); }
  // "06:13" or "6:13" -> 373 s. "06:13:00" (from the roast table) is read as mm:ss too.
  function toSec(t) {
    if (!t) return null;
    var p = String(t).trim().split(":");
    if (p.length === 3 && p[2] === "00") p = p.slice(0, 2);
    if (p.length !== 2) return null;
    var m = parseInt(p[0], 10), s = parseInt(p[1], 10);
    return isFinite(m) && isFinite(s) ? m * 60 + s : null;
  }
  function toMmss(sec) { if (sec == null || sec < 0) return ""; var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }
  function bowlScore(b) {
    var v = ATTRS.map(function (a) { return num(b[a[0]]); }).filter(function (x) { return x != null; });
    return v.length ? v.reduce(function (s, x) { return s + x; }, 0) / v.length : null;
  }

  // ---------- data merged with saves that are not on the site yet ----------
  // After a save, GitHub Pages needs about a minute to rebuild. Until the built data
  // contains the saved version, it is kept here and shown with a "publishing" badge.
  var PENDING = "wc-cup-pending";
  function pending() { return store(PENDING) || {}; }
  function addPending(kind, key, obj) { var p = pending(); p[kind + ":" + key] = obj; store(PENDING, p); }
  function merged(kind, base, keyOf) {
    var out = {}, p = pending(), changed = false;
    values(base).forEach(function (o) { out[keyOf(o)] = o; });
    Object.keys(p).forEach(function (k) {
      if (k.indexOf(kind + ":") !== 0) return;
      var obj = p[k], key = k.slice(kind.length + 1), cur = out[key];
      if (cur && (cur.updated || "") >= (obj.updated || "")) { delete p[k]; changed = true; return; }
      out[key] = Object.assign({}, obj, { _pending: true });
    });
    if (changed) store(PENDING, p);
    return out;
  }
  var roasts = merged("roast", D.roasts, function (r) { return String(r.logfile); });
  var sessions = merged("session", D.sessions, function (s) { return s.id; });
  function roastList() { return values(roasts).sort(function (a, b) { return b.logfile - a.logfile; }); }
  function sessionList() { return values(sessions).sort(function (a, b) { return (b.date + b.id).localeCompare(a.date + a.id); }); }
  function roastLabel(r) { return "#" + r.logfile + " · " + [r.country, r.bean].filter(Boolean).join(" ") + (r.profile ? " · " + r.profile : "") + (r.date ? " · " + fmtDate(r.date) : ""); }
  var pendingBadge = '<span class="wc-status wc-status-testing" title="Saved to GitHub; the site shows it after its next rebuild (about a minute)">publishing…</span>';

  // ---------- connect box ----------
  function renderConnect() {
    var box = $("#wc-connect");
    if (!box) return;
    if (S.connected()) {
      box.innerHTML = '<span class="wc-ok">✓ Connected to GitHub' + (S.user() ? " as " + esc(S.user()) : "") + '</span> <button type="button" class="btn btn-outline wc-small-btn" id="wc-disconnect">Disconnect</button>';
      $("#wc-disconnect").onclick = function () { S.disconnect(); renderConnect(); };
    } else {
      box.innerHTML = '<span>Not connected: you can read everything, but saving needs your GitHub token.</span> <button type="button" class="btn btn-primary wc-small-btn" id="wc-connect-open">Connect to GitHub</button>' +
        '<div id="wc-connect-form" hidden><label>Token<input id="wc-token" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"></label>' +
        '<button type="button" class="btn btn-primary wc-small-btn" id="wc-connect-go">Connect</button> <span id="wc-connect-msg" class="wc-calc-help"></span></div>';
      $("#wc-connect-open").onclick = function () { $("#wc-connect-form").hidden = false; $("#wc-token").focus(); };
      $("#wc-connect-go").onclick = async function () {
        var msg = $("#wc-connect-msg");
        msg.textContent = "Checking with GitHub…";
        try { await S.connect($("#wc-token").value); renderConnect(); }
        catch (e) { msg.innerHTML = '<span class="wc-warn">' + esc(e.message) + "</span>"; }
      };
    }
  }

  // ---------- session log ----------
  function bowlHtml(b, sessionDate) {
    var r = roasts[String(b.roast)];
    var rest = r ? daysBetween(r.date, sessionDate) : null;
    var score = bowlScore(b);
    var bars = ATTRS.map(function (a) {
      var v = num(b[a[0]]);
      return '<div class="wc-attr"><span>' + a[1] + '</span><span class="wc-bar"><span style="width:' + (v == null ? 0 : v * 10) + '%"></span></span><span class="wc-attr-v">' + (v == null ? "–" : v) + "</span></div>";
    }).join("");
    var desc = (b.descriptors || []).map(function (d) { return '<span class="wc-chip wc-chip-on">' + esc(d) + "</span>"; }).join(" ");
    return '<div class="wc-bowl">' +
      '<div class="wc-bowl-head"><div><strong>' + (r ? esc(roastLabel(r)) : "#" + esc(b.roast) + " (roast not found)") + "</strong>" +
      (rest != null ? '<div class="wc-small">' + rest + " days after roast</div>" : "") + "</div>" +
      '<div class="wc-bowl-score"><span class="wc-num">' + fmt1(score) + '</span><span class="wc-unit">of 10</span></div></div>' +
      '<div class="wc-attrs">' + bars + "</div>" +
      (desc ? '<div class="wc-chips">' + desc + "</div>" : "") +
      (b.notes ? '<div class="wc-taste">' + esc(b.notes) + "</div>" : "") +
      "</div>";
  }

  function renderLog() {
    var host = $("#wc-log");
    if (!host) return;
    var list = sessionList();
    if (!list.length) {
      host.innerHTML = '<p>No cupping sessions yet. <a href="' + D.urls.form + '">Start the first one →</a></p>';
      return;
    }
    host.innerHTML = list.map(function (s) {
      var meta = [s.water ? "Water: " + esc(s.water) : "", s.dose_g ? esc(s.dose_g) + " g coffee" : "", s.water_g ? esc(s.water_g) + " g water" : "",
        s.temp_c ? esc(s.temp_c) + " °C" : "", s.grind ? "Grind " + esc(s.grind) + (s.rpm ? " @ " + esc(s.rpm) + " rpm" : "") : ""].filter(Boolean).join(" · ");
      return '<div class="wc-card wc-session">' +
        '<div class="wc-card-head"><span class="wc-id">' + esc(fmtDate(s.date)) + "</span>" + (s._pending ? pendingBadge : "") +
        '<a class="wc-small" href="' + D.urls.form + "?edit=" + encodeURIComponent(s.id) + '">Edit</a></div>' +
        (meta ? '<div class="wc-small">' + meta + "</div>" : "") +
        (s.notes ? '<div class="wc-taste">' + esc(s.notes) + "</div>" : "") +
        (s.bowls || []).map(function (b) { return bowlHtml(b, s.date); }).join("") +
        "</div>";
    }).join("");
  }

  // ---------- session form ----------
  function initSessionForm() {
    var form = $("#wc-session-form");
    if (!form) return;
    var editId = new URLSearchParams(location.search).get("edit");
    var draftKey = "wc-cup-draft:" + (editId || "new");
    var bowlsHost = $("#wc-bowls", form);
    var status = $("#wc-save-status");

    // water options: recipe IDs + other
    var water = form.elements.water;
    (D.recipes || []).forEach(function (id) { var o = document.createElement("option"); o.value = id; o.textContent = id; water.appendChild(o); });
    var oOther = document.createElement("option"); oOther.value = "__other"; oOther.textContent = "Other…"; water.appendChild(oOther);
    function syncWater() { form.elements.water_other.parentNode.hidden = water.value !== "__other"; }
    water.addEventListener("change", syncWater);

    function roastOptions(selected) {
      return '<option value="">Pick a roast…</option>' + roastList().map(function (r) {
        return '<option value="' + r.logfile + '"' + (String(selected) === String(r.logfile) ? " selected" : "") + ">" + esc(roastLabel(r)) + "</option>";
      }).join("");
    }

    function addBowl(b) {
      b = b || {};
      var el = document.createElement("div");
      el.className = "wc-calc-box wc-bowl-form";
      el.innerHTML =
        '<div class="wc-bowl-form-head"><strong class="wc-bowl-title">Bowl</strong><span class="wc-bowl-live"></span>' +
        '<button type="button" class="btn btn-outline wc-small-btn wc-remove">Remove</button></div>' +
        '<div class="wc-calc-row"><label>Roast<select class="wc-roast">' + roastOptions(b.roast) + "</select></label></div>" +
        '<p class="wc-calc-help wc-rest"></p>' +
        ATTRS.map(function (a) {
          var v = num(b[a[0]]); if (v == null) v = DEFAULT_SCORE;
          return '<label class="wc-slider"><span>' + a[1] + '</span><input type="range" min="1" max="10" step="0.5" data-attr="' + a[0] + '" value="' + v + '"><output>' + v + "</output></label>";
        }).join("") +
        '<div class="wc-label">Descriptors</div><div class="wc-chips">' +
        DESCRIPTORS.map(function (d) { var on = (b.descriptors || []).indexOf(d) >= 0; return '<button type="button" class="wc-chip' + (on ? " wc-chip-on" : "") + '" aria-pressed="' + on + '" data-d="' + esc(d) + '">' + esc(d) + "</button>"; }).join(" ") +
        "</div>" +
        '<div class="wc-calc-row"><label>More descriptors (comma separated)<input type="text" class="wc-desc-extra" value="' +
        esc((b.descriptors || []).filter(function (d) { return DESCRIPTORS.indexOf(d) < 0; }).join(", ")) + '"></label></div>' +
        '<div class="wc-calc-row"><label>Notes<textarea class="wc-bowl-notes" rows="2">' + esc(b.notes || "") + "</textarea></label></div>";
      bowlsHost.appendChild(el);
      $(".wc-remove", el).onclick = function () { el.remove(); refresh(); };
      $$(".wc-chip", el).forEach(function (c) {
        c.onclick = function () { var on = !c.classList.contains("wc-chip-on"); c.classList.toggle("wc-chip-on", on); c.setAttribute("aria-pressed", on); refresh(); };
      });
      refresh();
    }

    function readBowl(el) {
      var b = { roast: num($(".wc-roast", el).value) };
      $$("input[type=range]", el).forEach(function (r) { b[r.dataset.attr] = num(r.value); });
      var d = $$(".wc-chip-on", el).map(function (c) { return c.dataset.d; });
      $(".wc-desc-extra", el).value.split(",").map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (x) { if (d.indexOf(x) < 0) d.push(x); });
      b.descriptors = d;
      b.notes = $(".wc-bowl-notes", el).value.trim();
      return b;
    }

    function readForm() {
      var f = form.elements;
      return {
        date: f.date.value,
        water: f.water.value === "__other" ? f.water_other.value.trim() : f.water.value,
        dose_g: num(f.dose_g.value), water_g: num(f.water_g.value), temp_c: num(f.temp_c.value),
        grind: f.grind.value.trim(), rpm: num(f.rpm.value), notes: f.notes.value.trim(),
        bowls: $$(".wc-bowl-form", bowlsHost).map(readBowl)
      };
    }

    function fillForm(s) {
      var f = form.elements;
      f.date.value = s.date || today();
      var known = (D.recipes || []).indexOf(s.water) >= 0;
      f.water.value = !s.water ? "" : known ? s.water : "__other";
      f.water_other.value = known ? "" : (s.water || "");
      ["dose_g", "water_g", "temp_c", "grind", "rpm", "notes"].forEach(function (k) { if (s[k] != null) f[k].value = s[k]; });
      bowlsHost.innerHTML = "";
      (s.bowls && s.bowls.length ? s.bowls : [{}]).forEach(addBowl);
      syncWater();
    }

    function refresh() {
      var date = form.elements.date.value;
      $$(".wc-bowl-form", bowlsHost).forEach(function (el, i) {
        $(".wc-bowl-title", el).textContent = "Bowl " + (i + 1);
        $$("input[type=range]", el).forEach(function (r) { r.nextElementSibling.textContent = r.value; });
        var b = readBowl(el), r = roasts[String(b.roast)];
        $(".wc-bowl-live", el).textContent = "Score " + fmt1(bowlScore(b)) + " / 10";
        var rest = r ? daysBetween(r.date, date) : null;
        $(".wc-rest", el).textContent = r ? "Roasted " + fmtDate(r.date) + (rest != null ? ", " + rest + " days before this cupping" : "") + (r.notes ? ". " + r.notes : "") : "";
      });
    }

    function saveDraft() { store(draftKey, readForm()); }

    // initial content: draft > existing session > defaults
    var existing = editId ? sessions[editId] : null;
    if (editId && !existing) { status.innerHTML = '<span class="wc-warn">Session "' + esc(editId) + '" was not found. Saving creates it as a new session.</span>'; editId = null; }
    var draft = store(draftKey);
    if (draft) {
      fillForm(draft);
      status.innerHTML = 'Unsaved draft restored. <a href="#" id="wc-discard">Discard draft</a>';
      $("#wc-discard").onclick = function (e) { e.preventDefault(); store(draftKey, null); location.reload(); };
    } else if (existing) {
      fillForm(existing);
    } else {
      fillForm({ date: today(), dose_g: 13.75, water_g: 250, temp_c: 93 });
    }
    $("#wc-form-title").textContent = editId ? "Edit session " + fmtDate(existing.date) : "New cupping session";

    $("#wc-add-bowl").onclick = function () { addBowl(); saveDraft(); };
    form.addEventListener("input", function () { refresh(); saveDraft(); });
    form.addEventListener("change", function () { refresh(); saveDraft(); });

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var s = readForm();
      if (!s.date) { status.innerHTML = '<span class="wc-warn">Please set the date.</span>'; return; }
      s.bowls = s.bowls.filter(function (b) { return b.roast != null; });
      if (!s.bowls.length) { status.innerHTML = '<span class="wc-warn">Pick a roast for at least one bowl.</span>'; return; }
      s.updated = new Date().toISOString();
      var btn = $("#wc-save"); btn.disabled = true;
      status.textContent = "Saving to GitHub…";
      try {
        var res;
        if (editId) {
          s.id = editId;
          res = await S.putJson("_data/cupping/" + s.id + ".json", s, "Update cupping session " + s.id);
        } else {
          var n = 1 + sessionList().filter(function (x) { return x.date === s.date; }).length;
          for (var tries = 0; tries < 20; tries++, n++) {
            s.id = s.date + "-" + n;
            res = await S.putJson("_data/cupping/" + s.id + ".json", s, "Add cupping session " + s.id, { mustNotExist: true });
            if (!res.exists) break;
          }
        }
        addPending("session", s.id, s);
        sessions[s.id] = s;
        store(draftKey, null);
        editId = s.id; draftKey = "wc-cup-draft:" + editId;
        history.replaceState(null, "", "?edit=" + encodeURIComponent(editId));
        $("#wc-form-title").textContent = "Edit session " + fmtDate(s.date);
        status.innerHTML = '<span class="wc-ok">Saved ✓</span> It appears in the <a href="' + D.urls.log + '">log</a> right away and on the published site in about a minute.' +
          (res && res.commitUrl ? ' <a href="' + esc(res.commitUrl) + '" target="_blank" rel="noopener">View commit</a>' : "");
      } catch (err) {
        status.innerHTML = '<span class="wc-warn">' + esc(err.message) + "</span> Your entry is kept as a draft in this browser.";
      } finally { btn.disabled = false; }
    });
  }

  // ---------- roasts ----------
  function cupStats() {
    var st = {};
    sessionList().forEach(function (s) {
      (s.bowls || []).forEach(function (b) {
        var k = String(b.roast), sc = bowlScore(b);
        st[k] = st[k] || { n: 0, sum: 0 };
        st[k].n++; if (sc != null) st[k].sum += sc;
      });
    });
    return st;
  }

  function renderRoasts() {
    var host = $("#wc-roasts");
    if (!host) return;
    var st = cupStats(), list = roastList();
    if (!list.length) { host.innerHTML = "<p>No roasts yet.</p>"; return; }
    var head = ["Log", "Date", "Country", "Bean", "Profile", "FC", "END", "DEV", "Cupped", "Avg", ""];
    host.innerHTML = '<div class="wc-table-scroll"><table class="wc-roast-table"><thead><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
      list.map(function (r) {
        var s = st[String(r.logfile)];
        var t = function (time, temp) { return time ? esc(time) + (temp != null ? ' <span class="wc-small">' + esc(temp) + "°</span>" : "") : "–"; };
        return "<tr><td><strong>#" + esc(r.logfile) + "</strong>" + (r._pending ? " " + pendingBadge : "") + "</td><td>" + esc(fmtDate(r.date)) + "</td><td>" + esc(r.country) + "</td><td>" + esc(r.bean) + "</td><td>" + esc(r.profile) +
          (r.notes ? '<div class="wc-small">' + esc(r.notes) + "</div>" : "") + "</td><td>" + t(r.fc_time, r.fc_temp) + "</td><td>" + t(r.end_time, r.end_temp) + "</td><td>" +
          (r.dev_time ? esc(r.dev_time) : "–") + (r.dev_percent != null ? ' <span class="wc-small">' + esc(r.dev_percent) + "%</span>" : "") + "</td><td>" +
          (s ? s.n : 0) + "</td><td>" + (s ? fmt1(s.sum / s.n) : "–") + '</td><td><a href="?edit=' + encodeURIComponent(r.logfile) + '#wc-roast-form">Edit</a></td></tr>';
      }).join("") + "</tbody></table></div>";
  }

  function initRoastForm() {
    var form = $("#wc-roast-form");
    if (!form) return;
    var f = form.elements, status = $("#wc-roast-status");
    var editLf = new URLSearchParams(location.search).get("edit");
    var existing = editLf ? roasts[editLf] : null;

    // suggestions from earlier roasts
    [["country", "wc-dl-country"], ["bean", "wc-dl-bean"], ["profile", "wc-dl-profile"]].forEach(function (p) {
      var seen = {};
      $("#" + p[1]).innerHTML = roastList().map(function (r) { var v = r[p[0]]; if (!v || seen[v]) return ""; seen[v] = 1; return '<option value="' + esc(v) + '">'; }).join("");
    });

    var FIELDS = ["logfile", "country", "bean", "date", "profile", "fc_time", "fc_temp", "end_time", "end_temp", "dev_time", "dev_percent", "notes"];
    if (existing) {
      FIELDS.forEach(function (k) { f[k].value = existing[k] == null ? "" : existing[k]; });
      f.logfile.readOnly = true;
      $("#wc-roast-title").textContent = "Edit roast #" + existing.logfile;
    } else {
      var max = roastList().reduce(function (m, r) { return Math.max(m, r.logfile || 0); }, 0);
      f.logfile.value = max + 1;
      f.date.value = today();
      $("#wc-roast-title").textContent = "Add a roast";
    }

    function calcDev() {
      var fc = toSec(f.fc_time.value), end = toSec(f.end_time.value);
      if (fc == null || end == null || end <= fc) return;
      f.dev_time.value = toMmss(end - fc);
      f.dev_percent.value = fmt1(((end - fc) / end) * 100);
    }
    f.fc_time.addEventListener("input", calcDev);
    f.end_time.addEventListener("input", calcDev);

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var lf = parseInt(f.logfile.value, 10);
      if (!isFinite(lf) || lf <= 0) { status.innerHTML = '<span class="wc-warn">Logfile must be a positive number.</span>'; return; }
      var badTime = ["fc_time", "end_time", "dev_time"].filter(function (k) { return f[k].value.trim() && toSec(f[k].value) == null; });
      if (badTime.length) { status.innerHTML = '<span class="wc-warn">Times must look like mm:ss, e.g. 06:13.</span>'; return; }
      var r = {
        logfile: lf, country: f.country.value.trim(), bean: f.bean.value.trim(), date: f.date.value, profile: f.profile.value.trim(),
        fc_time: f.fc_time.value.trim() ? toMmss(toSec(f.fc_time.value)) : "", fc_temp: num(f.fc_temp.value),
        end_time: f.end_time.value.trim() ? toMmss(toSec(f.end_time.value)) : "", end_temp: num(f.end_temp.value),
        dev_time: f.dev_time.value.trim() ? toMmss(toSec(f.dev_time.value)) : "", dev_percent: num(f.dev_percent.value),
        notes: f.notes.value.trim(), updated: new Date().toISOString()
      };
      var btn = $("#wc-roast-save"); btn.disabled = true;
      status.textContent = "Saving to GitHub…";
      try {
        var res = await S.putJson("_data/roasts/" + lf + ".json", r, (existing ? "Update" : "Add") + " roast #" + lf, { mustNotExist: !existing });
        if (res.exists) { status.innerHTML = '<span class="wc-warn">Roast #' + lf + ' already exists. Use its Edit link in the table instead.</span>'; return; }
        addPending("roast", String(lf), r);
        roasts[String(lf)] = r;
        renderRoasts();
        status.innerHTML = '<span class="wc-ok">Saved roast #' + lf + ' ✓</span> It can be picked in the cupping form right away (in this browser), and on the published site in about a minute.' +
          (res.commitUrl ? ' <a href="' + esc(res.commitUrl) + '" target="_blank" rel="noopener">View commit</a>' : "");
        if (!existing) { existing = r; f.logfile.readOnly = true; $("#wc-roast-title").textContent = "Edit roast #" + lf; history.replaceState(null, "", "?edit=" + lf + "#wc-roast-form"); }
      } catch (err) {
        status.innerHTML = '<span class="wc-warn">' + esc(err.message) + "</span>";
      } finally { btn.disabled = false; }
    });
  }

  renderConnect();
  renderLog();
  initSessionForm();
  renderRoasts();
  initRoastForm();
})();
