/* Page 3: manual-entry building assessment tool.
   The form is generated from each credit's "tool.inputs"; scoring comes from each credit's "tool.evaluate".
   Adding a credit to data/manifest.js adds it here automatically. */
LEED.ready(function (credits) {
  var e = LEED.esc, app = document.getElementById("app");
  var STORE = "leed-tool-inputs-v2";

  var PROJECT_INPUTS = [
    { id: "name", label: "Building name", type: "text", required: true },
    { id: "use", label: "Building use", type: "select", options: ["", "Office", "Education / classroom", "Research / laboratory", "Mixed use", "Residential", "Retail", "Other"], required: true },
    { id: "scope", label: "Scope of work", type: "select", options: ["", "New construction", "Major renovation", "Core and shell"], required: true },
    { id: "gfa", label: "Gross floor area", unit: "m²", type: "number", required: true },
    { id: "floors", label: "Floors above ground", unit: "floors", type: "number", required: false },
    { id: "windowArea", label: "Total window area", unit: "m²", type: "number", required: false }
  ];
  var IA_PROJECT = { name: "IA Building, Taiwan Tech (class sample)", use: "Mixed use", scope: "Major renovation", gfa: 7158.31, floors: 11, windowArea: null };

  /* Starting points: the IA sample (built from each credit's tool.sample), extra samples, and a blank form. */
  var STARTS = [{ id: "ia", label: "IA sample", note: "IA Building as it is today, from the class studies. Change any value and watch the estimate." }]
    .concat((window.LEED_SAMPLES || []).map(function (s) { return { id: s.id, label: s.label.replace(" (partial data)", " (partial)"), note: s.note + (s.source ? " Source: " + s.source + "." : ""), sample: s }; }))
    .concat([{ id: "blank", label: "Another building", note: "Assess another building: an empty form. Fill in The building first, then open any credit." }]);

  function startValues(id) {
    if (id === "blank") return {};
    if (id === "ia") {
      var v = { project: IA_PROJECT };
      credits.forEach(function (c) { v[c.code] = (c.tool && c.tool.sample) || {}; });
      return v;
    }
    var s = STARTS.filter(function (x) { return x.id === id; })[0].sample, out = { project: s.project };
    Object.keys(s.credits || {}).forEach(function (k) { out[k] = s.credits[k]; });
    return out;
  }

  function fieldHtml(prefix, f) {
    var id = prefix + "." + f.id, ctrl;
    if (f.type === "select") {
      ctrl = '<select id="' + e(id) + '">' + f.options.map(function (o) { return '<option value="' + e(o) + '">' + (o ? e(o) : "Choose…") + "</option>"; }).join("") + "</select>";
    } else {
      ctrl = '<input id="' + e(id) + '" type="' + (f.type === "number" ? "number" : "text") + '" step="any"' + (f.type === "number" ? ' inputmode="decimal"' : "") + ">";
    }
    var unit = f.unit && f.unit !== "yes/no" && f.unit !== "-" ? '<span class="unit">' + e(f.unit) + "</span>" : "";
    return '<div class="field' + (f.type === "text" ? " wide" : "") + '" data-key="' + e(id) + '"' + (f.required ? ' data-required="1"' : "") + ">" +
      '<label for="' + e(id) + '">' + e(f.label) + (f.required ? ' <span class="req" aria-hidden="true">*</span>' : "") + "</label>" +
      '<div class="ctl">' + ctrl + unit + "</div>" +
      (f.help ? '<span class="help">' + e(f.help) + "</span>" : "") +
      '<span class="need">Needed for an estimate</span></div>';
  }

  app.innerHTML =
    "<h1>Score Estimator</h1>" +
    '<p class="lead">Enter what you know. Get an estimate for ' + credits.length + " LEED v5 credits, see what is missing and what to improve.</p>" +
    '<div class="card tool-bar"><div class="start"><span class="start-label">Start from</span><div class="seg-switch" role="group" aria-label="Start from">' +
    STARTS.map(function (s) { return '<button type="button" data-start="' + e(s.id) + '" aria-pressed="false">' + e(s.label) + "</button>"; }).join("") +
    '</div><span class="edited" hidden>· edited</span></div>' +
    '<div class="bar-actions"><button type="button" class="btn ghost sm" id="reset" hidden>Reset sample</button><button type="button" class="btn link sm" id="undo" hidden>Undo</button></div>' +
    '<p class="start-note" id="start-note"></p></div>' +
    '<ol class="steps"><li><b>1</b> The building</li><li><b>2</b> Credit questions</li><li><b>3</b> Read the estimate</li></ol>' +
    '<p class="hint">Try it: delete a value and watch the estimate change. <span class="req">*</span> needed for an estimate.</p>' +
    '<div class="tool-layout"><form id="form" autocomplete="off">' +
    '<fieldset class="card"><legend>1 · The building</legend>' + PROJECT_INPUTS.map(function (f) { return fieldHtml("project", f); }).join("") + "</fieldset>" +
    '<h2 class="sec form-sec">2 · Credit questions</h2><p class="hint">Open a credit to see and answer its questions.</p>' +
    credits.map(function (c, i) {
      var inputs = (c.tool && c.tool.inputs) || [];
      return '<details class="credit-fields" data-code="' + e(c.code) + '"' + (i === 0 ? " open" : "") + '><summary><span class="badge cat" style="--cat:' + LEED.catColor(c.category) + '">' + e(c.code) + '</span><span class="cf-name">' + e(c.name) + '</span><span class="sum-score" id="sum-' + e(c.code) + '"></span></summary><div class="fields">' +
        (inputs.length ? inputs.map(function (f) { return fieldHtml(c.code, f); }).join("") : '<p class="empty">No questions defined yet for this credit.</p>') + "</div></details>";
    }).join("") +
    '</form><aside class="card tool-results" id="results" aria-label="Estimate"></aside></div>' +
    '<div class="res-dock" id="dock"></div>';

  var form = document.getElementById("form");
  var state = { start: "ia", edited: false, touched: {}, prev: null, lastChange: "", undo: null, deltas: {} };
  var openRows = {}; if (credits[0]) openRows[credits[0].code] = true; // result rows that are open, by credit code

  function read(prefix, inputs) {
    var v = {};
    inputs.forEach(function (f) {
      var el = document.getElementById(prefix + "." + f.id);
      var raw = el ? el.value.trim() : "";
      v[f.id] = raw === "" ? null : (f.type === "number" ? Number(raw) : raw);
    });
    return v;
  }
  function write(prefix, inputs, values) {
    inputs.forEach(function (f) {
      var el = document.getElementById(prefix + "." + f.id);
      if (el) el.value = values[f.id] == null ? "" : values[f.id];
    });
  }
  function hasAny(v) { return Object.keys(v).some(function (k) { return v[k] != null; }); }

  function chip(status) {
    return { ok: '<span class="chip ok">Estimated</span>', prov: '<span class="chip prov">Rough</span>', none: '<span class="chip none">Needs data</span>' }[status];
  }

  function compute(changedCode) {
    var proj = read("project", PROJECT_INPUTS);
    var ctx = { projectType: proj.scope === "Core and shell" ? "CS" : "NC", gfa: proj.gfa, use: proj.use };
    var saved = { project: proj, start: state.start, edited: state.edited };
    var total = 0, max = 0, counts = { ok: 0, prov: 0, none: 0 }, pts = {}, anyInput = false;

    // Field markers: only on sections that have at least one answer (so a blank form isn't all red).
    var projAny = hasAny(proj);
    form.querySelectorAll("fieldset .field").forEach(function (f) {
      var el = f.querySelector("input,select");
      f.classList.toggle("missing", !!f.dataset.required && el.value.trim() === "" && projAny);
    });

    var rows = credits.map(function (c) {
      var inputs = (c.tool && c.tool.inputs) || [];
      var v = read(c.code, inputs);
      saved[c.code] = v;
      var any = hasAny(v);
      if (any) anyInput = true;
      form.querySelectorAll('details[data-code="' + c.code + '"] .field').forEach(function (f) {
        var el = f.querySelector("input,select");
        f.classList.toggle("missing", !!f.dataset.required && el.value.trim() === "" && any);
      });
      var cap = ctx.projectType === "CS" && c.points.cs != null ? c.points.cs : c.points.nc;
      max += cap || 0;
      var missing = inputs.filter(function (f) { return f.required && v[f.id] == null; }).map(function (f) { return f.label; });
      var r = { points: null, notes: [], flags: [] };
      if (c.tool && typeof c.tool.evaluate === "function") {
        try { r = c.tool.evaluate(v, ctx) || r; }
        catch (err) { r = { points: null, notes: [], flags: ["Scoring rule has an error: " + err.message] }; console.error(c.code, err); }
      } else r.flags.push("No scoring rule written yet for this credit.");
      if (!any) r.points = null;                       // no answers at all: nothing to estimate
      var status = r.points == null ? "none" : missing.length ? "prov" : "ok";
      counts[status]++;
      if (r.points != null) total += r.points;
      pts[c.code] = r.points;
      var scoreTxt = (r.points == null ? "–" : (status === "prov" ? "~" : "") + r.points) + " / " + (cap == null ? "?" : cap);

      var sumEl = document.getElementById("sum-" + c.code);
      if (sumEl) sumEl.innerHTML = chip(status) + '<span class="sc">' + scoreTxt + "</span>";

      var ideas = r.points != null && cap != null && r.points < cap
        ? (c.ia.proposals || []).filter(function (p) { return !/^No construction|^No physical/i.test(p.t); }).slice(0, 2)
            .map(function (p) { return p.t.split(/(?<=\.)\s/)[0]; })
        : [];
      // A credit with no answers at all gets one line, not a list of every missing answer.
      var still = (status === "none" && missing.length > 2 ? [missing.length + " answers needed. Open the questions to see which."] : missing.map(function (m) { return "Missing: " + m; })).concat(r.flags);
      function group(title, list, cls) { return list.length ? '<div class="rc-group ' + cls + '"><div class="rc-label">' + title + "</div><ul>" + list.map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ul></div>" : ""; }
      var pct = cap ? Math.round(100 * (r.points || 0) / cap) : 0;
      if (c.code === changedCode) openRows[c.code] = true;
      var delta = state.deltas[c.code];
      return '<details class="rc" data-status="' + status + '" data-code="' + e(c.code) + '"' + (openRows[c.code] ? " open" : "") + ">" +
        '<summary><span class="badge cat" style="--cat:' + LEED.catColor(c.category) + '">' + e(c.code) + '</span><span class="rc-name">' + e(c.name) + "</span>" + chip(status) +
        (delta ? '<span class="delta ' + (delta > 0 ? "up" : "down") + '">' + (delta > 0 ? "+" : "−") + Math.abs(delta) + "</span>" : "") +
        '<span class="sc">' + scoreTxt + '</span><span class="rc-bar"><span class="' + status + '" style="width:' + pct + '%"></span></span></summary>' +
        '<div class="rc-body">' +
        (status === "prov" ? '<p class="rc-prov">Based on incomplete answers. Could change when the missing items are filled in.</p>' : "") +
        group("How it was scored", r.notes, "g-notes") + group("Still needed", still, "g-need") + group("Could improve", ideas, "g-ideas") +
        (status !== "ok" ? '<button type="button" class="btn sm goto" data-goto="' + e(c.code) + '">Answer the ' + e(c.code) + ' questions</button> ' : "") +
        '<a class="rc-link" href="credit.html?c=' + e(c.code) + '">Open the ' + e(c.code) + " credit page →</a></div></details>";
    }).join("");

    // What changed since the last compute.
    if (state.prev && changedCode && state.prev[changedCode] !== pts[changedCode]) {
      var a = state.prev[changedCode], b = pts[changedCode];
      var d = (b || 0) - (a || 0);
      state.lastChange = "Last change: " + changedCode + " " + (a == null ? "–" : a) + " → " + (b == null ? "–" : b) + (d ? " (" + (d > 0 ? "+" : "−") + Math.abs(d) + ")" : "");
      if (d) {
        state.deltas[changedCode] = d;
        setTimeout(function () { delete state.deltas[changedCode]; var el = document.querySelector('.rc[data-code="' + changedCode + '"] .delta'); if (el) el.remove(); }, 4000);
      }
    }
    state.prev = pts;

    try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (err) { /* storage unavailable */ }

    var pctTotal = max ? Math.round(100 * total / max) : 0;
    var nothing = !anyInput && !projAny;
    var head =
      '<div class="res-head"><div class="res-total" aria-live="polite"><span class="v">' + total + '</span><span class="of">/ ' + max + " points</span></div>" +
      '<div class="res-bar"><span style="width:' + pctTotal + '%"></span></div>' +
      '<div class="res-counts"><span class="chip ok">Estimated ' + counts.ok + '</span><span class="chip prov">Rough (inputs missing) ' + counts.prov + '</span><span class="chip none">Needs data ' + counts.none + "</span></div>" +
      (state.lastChange ? '<p class="res-change">' + e(state.lastChange) + "</p>" : "") +
      (state.start === "ia" && !state.edited ? '<p class="res-note"><strong>Why not 7, like the scorecard?</strong> EQc2&rsquo;s 1 point today (assumed daylight, sDA &ge; 55%) is not in the tool&rsquo;s IA sample.</p>' : "") + "</div>";

    var projMissing = PROJECT_INPUTS.filter(function (f) { return f.required && proj[f.id] == null; }).map(function (f) { return f.label; });
    var keepY = window.scrollY;
    document.getElementById("results").innerHTML =
      '<h2 class="sec">3 · Estimate</h2>' + head +
      (nothing ? '<div class="res-empty"><strong>No estimate yet.</strong> Fill in The building, then open any credit. Or start from the IA Building sample.</div>' : "") +
      (projMissing.length && projAny ? '<p class="res-warn">Building information missing: ' + projMissing.map(e).join(", ") + ".</p>" : "") +
      '<div class="rc-list">' + rows + "</div>" +
      '<p class="res-foot">Class estimate from simplified rules for ' + credits.length + " credits (" + (ctx.projectType === "CS" ? "Core and Shell" : "New Construction") + " caps). Not a LEED certification result.</p>";

    document.getElementById("dock").innerHTML =
      '<div class="dock-total"><b>' + total + "</b> / " + max + ' pts <span class="muted">· ' + counts.ok + " estimated, " + counts.prov + " rough</span></div>" +
      '<div class="res-bar"><span style="width:' + pctTotal + '%"></span></div>' +
      (state.lastChange ? '<div class="dock-change">' + e(state.lastChange) + "</div>" : "") +
      '<a href="#results">Jump to the estimate ↓</a>';
    // Re-drawing the results must not move the page.
    if (window.scrollY !== keepY) window.scrollTo(0, keepY);

    if (changedCode) {
      var row = document.querySelector('.rc[data-code="' + changedCode + '"]');
      if (row) {
        row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash");
        var d2 = state.deltas[changedCode], sc = row.querySelector("summary .sc");
        if (d2 && sc && !row.querySelector(".delta")) {
          var chipEl = document.createElement("span");
          chipEl.className = "delta " + (d2 > 0 ? "up" : "down");
          chipEl.textContent = (d2 > 0 ? "+" : "−") + Math.abs(d2);
          sc.parentNode.insertBefore(chipEl, sc);
        }
      }
    }
  }

  function load(values) {
    write("project", PROJECT_INPUTS, values.project || {});
    credits.forEach(function (c) { write(c.code, (c.tool && c.tool.inputs) || [], values[c.code] || {}); });
    state.prev = null; state.lastChange = ""; state.deltas = {};
    compute();
  }
  function snapshot() {
    var v = { project: read("project", PROJECT_INPUTS) };
    credits.forEach(function (c) { v[c.code] = read(c.code, (c.tool && c.tool.inputs) || []); });
    return v;
  }
  function setStart(id, values) {
    state.start = id; state.edited = false;
    app.querySelectorAll(".seg-switch button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.start === id ? "true" : "false"); });
    var s = STARTS.filter(function (x) { return x.id === id; })[0];
    document.getElementById("start-note").textContent = s ? s.note : "";
    markEdited(false);
    load(values || startValues(id));
  }
  function markEdited(on) {
    state.edited = on;
    app.querySelector(".tool-bar .edited").hidden = !on;
    document.getElementById("reset").hidden = !(on && state.start !== "blank");
  }

  app.querySelectorAll(".seg-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      var before = snapshot(), prevStart = state.start;
      setStart(b.dataset.start);
      if (b.dataset.start === "blank") {
        state.undo = { values: before, start: prevStart };
        var u = document.getElementById("undo");
        u.hidden = false; u.textContent = "Cleared. Undo";
        clearTimeout(state.undoTimer);
        state.undoTimer = setTimeout(function () { u.hidden = true; }, 6000);
      }
    });
  });
  document.getElementById("undo").addEventListener("click", function () {
    if (!state.undo) return;
    setStart(state.undo.start, state.undo.values);
    markEdited(true);
    document.getElementById("undo").hidden = true;
  });
  document.getElementById("reset").addEventListener("click", function () { setStart(state.start); });

  function onEdit(ev) {
    var key = ev.target.id || "", code = key.split(".")[0];
    if (state.start !== "blank" && !state.edited) markEdited(true);
    compute(code === "project" ? null : code);
  }
  form.addEventListener("input", onEdit);
  form.addEventListener("change", onEdit);
  // Opening a credit's questions also opens its result.
  form.querySelectorAll("details.credit-fields").forEach(function (d) {
    d.addEventListener("toggle", function () {
      openRows[d.dataset.code] = d.open;
      var r = document.querySelector('.rc[data-code="' + d.dataset.code + '"]');
      if (r) r.open = d.open;
    });
  });
  // "Answer the questions": open that credit's questions in the form and move there.
  document.getElementById("results").addEventListener("click", function (ev) {
    var b = ev.target.closest(".goto"); if (!b) return;
    var d = form.querySelector('details[data-code="' + b.dataset.goto + '"]'); if (!d) return;
    d.open = true; d.scrollIntoView({ block: "start" });
    var first = d.querySelector("input, select"); if (first) first.focus({ preventScroll: true });
  });
  // Phone: hide the bottom summary bar while the full estimate is on screen.
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
    document.getElementById("dock").classList.toggle("off", en[0].isIntersecting);
  }).observe(document.getElementById("results"));
  // Remember result rows the user opens or closes, so typing does not collapse them.
  document.getElementById("results").addEventListener("toggle", function (ev) {
    var r = ev.target;
    if (r.classList && r.classList.contains("rc")) openRows[r.dataset.code] = r.open;
  }, true);

  var stored = null;
  try { stored = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (err) { stored = null; }
  // Keep saved answers only if the user typed them; otherwise reload the sample fresh,
  // so an old saved copy never hides newer sample data (e.g. the LTc3 bus-stop walk).
  if (stored && stored.edited) { setStart(stored.start || "ia", stored); markEdited(true); }
  else setStart((stored && stored.start) || "ia");
});
