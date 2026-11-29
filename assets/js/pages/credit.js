/* The shared credit template. Every credit page is drawn by this one file from data/credits/<CODE>.js.
   Public view: learning content first, then the IA assessment. Class view (?class=1) adds the to-do box,
   draft status and team notes. */
LEED.ready(function (credits) {
  var e = LEED.esc, app = document.getElementById("app"), CV = LEED.classView;
  var code = LEED.param("c") || (credits[0] && credits[0].code);
  var c = LEED.get(code);
  if (!c) { app.innerHTML = '<div class="banner error">No credit called "' + e(code) + '". <a href="credits.html">Back to the list</a>.</div>'; return; }
  document.title = c.code + " " + c.name + " · LEED v5 on the IA Building";

  var i = credits.indexOf(c), prev = credits[i - 1], next = credits[i + 1];
  var ia = c.ia || {}, sc = ia.score || {}, L = c.learn || {};
  var cat = LEED.project.categories[c.category] || {};
  var max = c.points.nc == null ? "?" : c.points.nc;

  function val(v) { return v == null ? '<span class="todo" title="Not assessed yet">?</span>' : v; }
  function section(title, body, cls) { return '<section class="block' + (cls ? " " + cls : "") + '"><h2 class="sec">' + e(title) + "</h2>" + body + "</section>"; }

  /* ---------- Credit guide tab ---------- */
  var howTable = (L.howPoints || []).length
    ? '<div class="table-scroll"><table class="how"><tr><th>Step or option</th><th>What you do</th><th class="num">Points</th></tr>' +
      L.howPoints.map(function (o) { var req = /^\s*(—|-|–|0)?\s*$/.test(String(o.points == null ? "" : o.points));
        return "<tr" + (req ? ' class="req-step"' : "") + "><td><strong>" + e(o.name) + "</strong>" + (req ? '<br><span class="step-tag">Required step, no points</span>' : "") + "</td><td>" + e(o.what) + '</td><td class="num">' + e(o.points) + "</td></tr>"; }).join("") +
      "</table></div>" + (L.cap ? '<p class="muted"><small>' + e(L.cap) + "</small></p>" : "")
    : "";

  var detail =
    (c.intent ? "<h4>Intent (as presented)</h4><p>" + LEED.fact(c.intent) + "</p>" : "") +
    ((c.requirements || []).length ? "<h4>Requirement notes</h4>" + LEED.list(c.requirements) : "") +
    ((c.officialOptions || []).length ? "<h4>Official options (" + e(LEED.project.edition.name) + ")</h4>" +
      '<div class="table-scroll"><table><tr><th>Option</th><th class="num">Points</th></tr>' +
      c.officialOptions.map(function (o) { return "<tr><td>" + e(o.name) + '</td><td class="num">' + e(o.points || "") + "</td></tr>"; }).join("") + "</table></div>" : "") +
    ((c.options || []).length ? "<h4>How the options work (class presentation)</h4>" + LEED.list(c.options.map(function (o) {
      return { t: o.name + (o.points ? " (" + o.points + " pts)" : "") + (o.t ? ": " + o.t : ""), src: o.src };
    })) : "") +
    (c.v4v5 ? "<h4>What changed from LEED v4</h4><p>" + LEED.fact(c.v4v5) + "</p>" : "");

  var guide =
    (L.oneLine ? '<p class="lead"><span class="lead-label">Intent, in plain English:</span> ' + e(L.oneLine) + "</p>" : "") +
    (L.why ? section("Why it matters", "<p>" + e(L.why) + "</p>") : "") +
    (howTable ? section("How you earn points", howTable) : "") +
    ((L.terms || []).length ? section("Key terms", '<dl class="terms">' + L.terms.map(function (t) { return "<dt>" + e(t.term) + "</dt><dd>" + e(t.def) + "</dd>"; }).join("") + "</dl>") : "") +
    section("Source", '<p><a href="' + e(c.source.url) + '" target="_blank" rel="noopener">' + e(c.source.edition) + "</a>" +
      (c.source.section ? " — " + e(c.source.section) : "") + "</p>" +
      ((c.source.references || []).length ? '<ul class="facts">' + c.source.references.map(function (r) { return "<li>" + e(r) + "</li>"; }).join("") + "</ul>" : "")) +
    (detail ? '<details class="more"><summary>More detail from the class presentation</summary>' + detail + "</details>" : "") +
    (CV && L.status ? '<p class="class-note">Plain-language text: ' + e(L.status) + ".</p>" : "");

  /* ---------- IA Building assessment tab ---------- */
  var costRows = ia.costs || [];
  var totalRow = LEED.costTotal(costRows);
  var costs = costRows.length
    ? (totalRow ? '<p class="cost-total">' + (totalRow.avoided ? "Avoided cost (a saving, not an extra cost): " : "Estimated cost: ") + "<strong>" + e(totalRow.total) + "</strong></p>" : "") +
      (ia.costNote ? '<div class="banner scope">' + e(ia.costNote) + "</div>" : "") +
      '<div class="table-scroll"><table><tr><th>Item</th><th>Quantity</th><th>Unit rate</th><th class="num">Total (NTD)</th><th>Source</th></tr>' +
      costRows.map(function (k) {
        var isTotal = k === totalRow;
        return "<tr" + (isTotal ? ' class="total"' : k.subtotal ? ' class="subtotal"' : "") + "><td>" + e(k.item) + "</td><td>" + e(k.quantity || "") + "</td><td>" + e(k.unit_rate || "") + '</td><td class="num">' + (k.total ? e(k.total) : '<span class="muted">no reliable estimate</span>') + "</td><td><small>" + e(k.source || "") + "</small>" + LEED.src(k.src) + "</td></tr>";
      }).join("") + "</table></div>"
    : '<p class="empty">No reliable cost estimate yet (flagged as missing).</p>';

  var figures = (ia.figures || []).map(function (f) {
    return '<figure><a href="' + e(f.img) + '" target="_blank"><img src="' + e(f.img) + '" alt="' + e(f.caption) + '" loading="lazy"></a><figcaption>' + e(f.caption) + LEED.src(f.src) + "</figcaption></figure>";
  }).join("");

  var unsure = (ia.assumptions || []).concat(ia.toVerify || []);

  var iaHtml =
    (L.story ? '<div class="story"><h3>In short</h3><p>' + e(L.story) + "</p></div>" : "") +
    '<div class="score-row">' +
    '<div class="score"><small>Today</small><div class="big">' + val(sc.existing) + ' <span class="of">/ ' + max + "</span></div></div>" +
    '<div class="arrow" aria-hidden="true">→</div>' +
    '<div class="score proposed"><small>With our proposals</small><div class="big">' + val(sc.proposed) + ' <span class="of">/ ' + max + "</span></div></div>" +
    '<p class="score-note">' + e(sc.note || "") + "</p></div>" +
    '<div class="compare"><div class="card"><h3>Today (existing condition)</h3>' + LEED.list(ia.existing) + "</div>" +
    '<div class="card"><h3>What we propose</h3>' + LEED.list(ia.proposals, "No improvement proposed yet.") + "</div></div>" +
    section("Cost estimate (NTD)", costs) +
    section("Where it is on the building", LEED.list(ia.locations) +
      (figures ? '<div class="grid cols-2">' + figures + "</div>" : "") + boundaryHtml()) +
    section("Evidence", LEED.list(ia.evidence)) +
    section("Assumptions and open questions", LEED.list(unsure, "Nothing listed.")) +
    (ia.boundary ? section("Boundary and TR link", "<p>" + LEED.fact(ia.boundary) + "</p>") : "");

  function boundaryHtml() {
    var B = LEED.project.building, n = (B.boundaryByCredit || {})[c.code], img = (B.boundaryImages || [])[0];
    if (!n || !img) return "";
    return '<details class="more"><summary>Assessment boundary: ' + n + ", " + e(B.boundaryNames[n]) + '</summary><figure><a href="' + e(img.img) + '" target="_blank"><img src="' + e(img.img) + '" alt="' + e(img.caption) + '" loading="lazy"></a>' +
      "<figcaption>" + e(img.caption) + LEED.src(img.src) + "</figcaption></figure></details>";
  }

  /* ---------- Class view only ---------- */
  function needsHtml() {
    if (!CV) return "";
    var items = c.openItems || [];
    var when = LEED.project.openItemsUpdated ? " (as of " + e(LEED.project.openItemsUpdated) + ")" : "";
    if (!items.length) return '<div class="needs done"><h3>✓ Nothing open for this credit' + when + "</h3></div>";
    var label = { missing: "Missing", conflict: "Contradiction", check: "To check" };
    var order = { conflict: 1, missing: 2, check: 3 };
    var sorted = items.slice().sort(function (a, b) { return (order[a.kind] || 9) - (order[b.kind] || 9); });
    return '<details class="needs" open><summary>What\'s still needed for this credit: ' + items.length + " item" + (items.length > 1 ? "s" : "") + when + "</summary><ul>" +
      sorted.map(function (x) { return '<li><span class="kind ' + e(x.kind) + '">' + e(label[x.kind] || x.kind) + "</span><span>" + e(x.t) + "</span></li>"; }).join("") +
      '</ul><div class="foot">' + e(c.owner) + ": please upload what's missing to the class Drive folder, or send it to the coordinators (Camila, Yelly).</div></details>";
  }
  var t = c.team || {};
  var teamHtml =
    '<p class="muted">Working notes for the class team.</p>' +
    section("For the floor-plan team", LEED.list(t.floorPlan)) +
    section("For the 3D model team", LEED.list(t.rhino)) +
    section("Notes", t.notes ? "<p>" + e(t.notes) + "</p>" : '<p class="empty">None.</p>');

  /* ---------- Page ---------- */
  var tabs = [["guide", "What the credit is"], ["ia", "On the IA Building"]];
  if (CV) tabs.push(["team", "Team notes"]);
  var pts = '<div class="points-box"><div class="big">' + max + '</div><small>points available (NC)</small>' +
    (c.points.cs != null && c.points.cs !== c.points.nc ? '<small class="cs">Core &amp; Shell max: ' + c.points.cs + "</small>" : "") + "</div>";

  app.innerHTML =
    '<div class="crumbs"><a class="btn ghost sm" href="credits.html">← All credits</a>' +
    '<a class="btn link sm" href="ia.html#scorecard" title="See this credit next to the others in the IA Building scorecard">View in IA scorecard →</a></div>' +
    '<div class="credit-head"><div>' +
    "<div>" + LEED.catBadge(c.category) + ' <span class="muted">' + e(cat.name || "") + "</span></div>" +
    "<h1>" + e(c.code) + " " + e(c.name) + "</h1>" +
    '<div class="muted">Prepared by ' + e(c.owner) + (CV ? " · " + LEED.statusBadge(c.status) : "") + "</div></div>" + pts + "</div>" +
    needsHtml() +
    '<div class="tabs" role="tablist">' + tabs.map(function (x, k) { return '<button role="tab" id="t-' + x[0] + '" aria-controls="tab-' + x[0] + '" data-tab="' + x[0] + '"' + (k ? ' aria-selected="false"' : ' class="active" aria-selected="true"') + ">" + x[1] + "</button>"; }).join("") + "</div>" +
    '<section class="panel" role="tabpanel" aria-labelledby="t-guide" id="tab-guide">' + guide + "</section>" +
    '<section class="panel" role="tabpanel" aria-labelledby="t-ia" id="tab-ia" hidden>' + iaHtml + "</section>" +
    (CV ? '<section class="panel" id="tab-team" hidden>' + teamHtml + "</section>" : "") +
    LEED.refList() +
    '<nav class="pager"><span>' + (prev ? '<a class="btn ghost sm" data-pager href="credit.html?c=' + e(prev.code) + '">← ' + e(prev.code) + " " + e(prev.name) + "</a>" : "") + "</span>" +
    "<span>" + (next ? '<a class="btn ghost sm" data-pager href="credit.html?c=' + e(next.code) + '">' + e(next.code) + " " + e(next.name) + " →</a>" : "") + "</span></nav>";

  function show(tab) {
    if (!document.getElementById("tab-" + tab)) tab = "guide";
    app.querySelectorAll(".tabs button").forEach(function (b) { b.classList.toggle("active", b.dataset.tab === tab); b.setAttribute("aria-selected", b.dataset.tab === tab ? "true" : "false"); });
    app.classList.toggle("on-ia", tab === "ia");
    app.querySelectorAll(".panel").forEach(function (p) { p.hidden = p.id !== "tab-" + tab; });
    app.querySelectorAll("[data-pager]").forEach(function (a) { a.href = a.href.split("#")[0] + (tab === "guide" ? "" : "#" + tab); });
  }
  app.querySelectorAll(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () { show(b.dataset.tab); history.replaceState(null, "", "?c=" + c.code + "#" + b.dataset.tab); });
  });
  show(location.hash ? location.hash.slice(1) : "guide");
  // Links such as "#ia" on the same page switch the tab too.
  window.addEventListener("hashchange", function () { show(location.hash ? location.hash.slice(1) : "guide"); });
});
