/* Page 3: manual-entry building assessment tool.
   The form is generated from each credit's "tool.inputs"; scoring comes from each credit's "tool.evaluate".
   Adding a credit to data/manifest.js adds it here automatically. */
LEED.ready(function (credits) {
  var e = LEED.esc, app = document.getElementById("app");
  var STORE = "leed-tool-inputs-v1";

  var PROJECT_INPUTS = [
    { id: "name", label: "Building name", type: "text", required: true },
    { id: "use", label: "Building use", type: "select", options: ["", "Office", "Education / classroom", "Research / laboratory", "Mixed use", "Residential", "Retail", "Other"], required: true },
    { id: "scope", label: "Scope of work", type: "select", options: ["", "New construction", "Major renovation", "Core and shell"], required: true },
    { id: "gfa", label: "Gross floor area", unit: "m²", type: "number", required: true },
    { id: "floors", label: "Floors above ground", unit: "floors", type: "number", required: false },
    { id: "windowArea", label: "Total window area", unit: "m²", type: "number", required: false }
  ];
  var IA_PROJECT = { name: "IA Building, NTUST (class sample)", use: "Office", scope: "Major renovation", gfa: 7158.31, floors: 11, windowArea: null };

  function fieldHtml(prefix, f) {
    var id = prefix + "." + f.id, ctrl;
    if (f.type === "select") {
      ctrl = '<select id="' + e(id) + '">' + f.options.map(function (o) { return '<option value="' + e(o) + '">' + (o ? e(o) : "— not answered —") + "</option>"; }).join("") + "</select>";
    } else {
      ctrl = '<input id="' + e(id) + '" type="' + (f.type === "number" ? "number" : "text") + '" step="any"' + (f.type === "number" ? ' inputmode="decimal"' : "") + ">";
    }
    return '<div class="field" data-key="' + e(id) + '"' + (f.required ? ' data-required="1"' : "") + '><label for="' + e(id) + '">' + e(f.label) +
      (f.unit ? ' <span class="unit">(' + e(f.unit) + ")</span>" : "") + (f.help ? '<span class="help">' + e(f.help) + "</span>" : "") + "</label>" + ctrl + "</div>";
  }

  app.innerHTML =
    "<h1>Building assessment tool</h1>" +
    '<p class="lead">Enter what you know about a building. The tool estimates points for each of the ' + credits.length + " credits, shows what information is missing and suggests improvements.</p>" +
    '<p class="muted"><small>Open a credit below to answer its questions. Results use the class\'s simplified rules and must be checked against the LEED v5 guide.</small></p>' +
    '<div class="toolbar"><button class="btn" id="load-ia">Load sample: IA Building</button>' +
    (window.LEED_SAMPLES || []).map(function (s) { return '<button class="btn ghost" data-sample="' + e(s.id) + '">Load sample: ' + e(s.label) + "</button>"; }).join("") +
    '<button class="btn ghost" id="clear">Clear all</button></div>' +
    '<p class="muted" id="sample-note"><small>Your entries are kept in this browser. Try deleting a value to see how results change.</small></p>' +
    '<div class="tool-layout"><form id="form" autocomplete="off">' +
    '<fieldset><legend>The building</legend>' + PROJECT_INPUTS.map(function (f) { return fieldHtml("project", f); }).join("") + "</fieldset>" +
    credits.map(function (c) {
      var inputs = (c.tool && c.tool.inputs) || [];
      return '<details class="credit-fields" data-code="' + e(c.code) + '"><summary><span class="badge cat" style="--cat:' + LEED.catColor(c.category) + '">' + e(c.code) + "</span> " + e(c.name) + ' <span class="sum-score" id="sum-' + e(c.code) + '"></span></summary><div class="fields">' +
        (inputs.length ? inputs.map(function (f) { return fieldHtml(c.code, f); }).join("") : '<p class="empty">No questions defined yet for this credit.</p>') + "</div></details>";
    }).join("") +
    '</form><aside class="card tool-results" id="results"></aside></div>';

  var form = document.getElementById("form");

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

  function compute() {
    var proj = read("project", PROJECT_INPUTS);
    var ctx = { projectType: proj.scope === "Core and shell" ? "CS" : "NC", gfa: proj.gfa, use: proj.use };
    var saved = { project: proj };
    var total = 0, max = 0, assessed = 0;

    form.querySelectorAll(".field").forEach(function (f) {
      var el = f.querySelector("input,select");
      f.classList.toggle("missing", !!f.dataset.required && el.value.trim() === "");
    });
    var projMissing = PROJECT_INPUTS.filter(function (f) { return f.required && proj[f.id] == null; }).map(function (f) { return f.label; });

    var out = credits.map(function (c) {
      var inputs = (c.tool && c.tool.inputs) || [];
      var v = read(c.code, inputs);
      saved[c.code] = v;
      var cap = ctx.projectType === "CS" && c.points.cs != null ? c.points.cs : c.points.nc;
      max += cap || 0;
      var missing = inputs.filter(function (f) { return f.required && v[f.id] == null; }).map(function (f) { return f.label; });
      var r = { points: null, notes: [], flags: [] };
      if (c.tool && typeof c.tool.evaluate === "function") {
        try { r = c.tool.evaluate(v, ctx) || r; }
        catch (err) { r = { points: null, notes: [], flags: ["Scoring rule has an error: " + err.message] }; console.error(c.code, err); }
      } else r.flags.push("No scoring rule written yet for this credit.");
      if (r.points != null) { total += r.points; assessed++; }
      var sumEl = document.getElementById("sum-" + c.code);
      if (sumEl) sumEl.innerHTML = (r.points == null ? "–" : r.points) + " / " + (cap == null ? "?" : cap) + (missing.length ? ' <span class="miss-dot" title="Missing information">' + missing.length + " missing</span>" : "");
      var status = r.points == null ? "Not enough information" : missing.length ? "Provisional" : "Estimated";
      var ideas = r.points != null && cap != null && r.points < cap
        ? (c.ia.proposals || []).filter(function (p) { return !/^No construction|^No physical/i.test(p.t); }).slice(0, 2)
            .map(function (p) { return { t: p.t.split(/(?<=\.)\s/)[0] }; })
        : [];
      return '<div class="result-credit"><div class="row"><span><a href="credit.html?c=' + e(c.code) + '">' + e(c.code) + "</a> " + e(c.name) + "</span>" +
        "<span>" + (r.points == null ? '<span class="muted">–</span>' : r.points) + " / " + (cap == null ? "?" : cap) + "</span></div>" +
        '<small class="muted">' + status + "</small><ul>" +
        r.notes.map(function (n) { return "<li>" + e(n) + "</li>"; }).join("") +
        missing.map(function (m) { return '<li class="miss">Missing: ' + e(m) + "</li>"; }).join("") +
        r.flags.map(function (m) { return '<li class="flag">⚠ ' + e(m) + "</li>"; }).join("") +
        ideas.map(function (i) { return '<li class="idea">Idea (from the IA study): ' + e(i.t) + "</li>"; }).join("") +
        "</ul></div>";
    }).join("");

    try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (err) { /* storage unavailable */ }

    document.getElementById("results").innerHTML =
      '<h3 style="margin-top:0">Estimated result</h3>' +
      '<div style="font-size:2rem;font-weight:700;color:var(--accent)">' + total + ' <small class="muted" style="font-size:1rem">/ ' + max + " points</small></div>" +
      '<small class="muted">' + assessed + " of " + credits.length + " credits could be estimated · " + (ctx.projectType === "CS" ? "Core and Shell" : "New Construction") + " caps</small>" +
      (projMissing.length ? '<div class="banner warn" style="margin:10px 0 0">Project information missing: ' + projMissing.map(e).join(", ") + "</div>" : "") +
      '<div class="banner scope" style="margin:10px 0">Partial course scope (selected credits only). Not a LEED certification result.</div>' +
      out;
  }

  function load(values) {
    write("project", PROJECT_INPUTS, values.project || {});
    credits.forEach(function (c) { write(c.code, (c.tool && c.tool.inputs) || [], values[c.code] || {}); });
    compute();
  }
  function sample() {
    var v = { project: IA_PROJECT };
    credits.forEach(function (c) { v[c.code] = (c.tool && c.tool.sample) || {}; });
    return v;
  }

  var defaultNote = document.getElementById("sample-note").innerHTML;
  function note(html) { document.getElementById("sample-note").innerHTML = html; }
  document.getElementById("load-ia").addEventListener("click", function () {
    load(sample());
    note("<small>IA Building as it is today, using values from the class studies. Change or delete a value to see how results change. The tool gives 6 points here while the IA scorecard says 8: the 2 points EQc2 earns today come from options the tool does not model yet.</small>");
  });
  (window.LEED_SAMPLES || []).forEach(function (s) {
    app.querySelector('[data-sample="' + s.id + '"]').addEventListener("click", function () {
      var v = { project: s.project };
      Object.keys(s.credits || {}).forEach(function (k) { v[k] = s.credits[k]; });
      load(v);
      note("<small>" + e(s.note) + (s.source ? " Source: " + e(s.source) + "." : "") + "</small>");
    });
  });
  document.getElementById("clear").addEventListener("click", function () { load({}); note(defaultNote); });
  form.addEventListener("input", compute);
  form.addEventListener("change", compute);

  var stored = null;
  try { stored = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (err) { stored = null; }
  load(stored || sample());
});
