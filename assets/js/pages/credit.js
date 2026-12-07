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
  var prevW = prev || credits[credits.length - 1], nextW = next || credits[0];
  var ia = c.ia || {}, sc = ia.score || {}, L = c.learn || {};
  var cat = LEED.project.categories[c.category] || {};
  var max = c.points.nc == null ? "?" : c.points.nc;

  function val(v) { return v == null ? '<span class="todo" title="Not assessed yet">–</span>' : v; }
  function slug(t) { return "sec-" + String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  /* A section that starts folded (click the heading to open). Jump links open it too. */
  function fold(title, body, n) { return '<details class="block fold" id="' + slug(title) + '"><summary><h2 class="sec">' + e(title) + (n ? ' <span class="fold-n">(' + n + ")</span>" : "") + "</h2></summary>" + body + "</details>"; }
  function section(title, body, cls) { return '<section class="block' + (cls ? " " + cls : "") + '" id="' + slug(title) + '"><h2 class="sec">' + e(title) + "</h2>" + body + "</section>"; }

  /* ---------- Credit guide tab ---------- */
  var howTable = (L.howPoints || []).length
    ? '<div class="table-scroll"><table class="how"><tr><th>Step or option</th><th>What you do</th><th class="num">Points</th></tr>' +
      L.howPoints.map(function (o) { var req = /^\s*(—|-|–|0)?\s*$/.test(String(o.points == null ? "" : o.points));
        return "<tr" + (req ? ' class="req-step"' : "") + "><td><strong>" + e(o.name) + "</strong>" + (req ? '<br><span class="step-tag">Required step, no points</span>' : "") + "</td><td>" + e(o.what) + '</td><td class="num">' + e(o.points) + "</td></tr>"; }).join("") +
      "</table></div>" + (L.cap ? '<p class="muted"><small>' + e(L.cap) + "</small></p>" : "")
    : "";

  /* Extra detail, collapsed: the requirement notes and the official options table. (The class-presentation
     summaries and "Key terms" were removed after the 2 Dec review; the data stays in the credit files.) */
  var detail =
    ((c.requirements || []).length ? "<h4>Requirement notes</h4>" + LEED.list(c.requirements) : "") +
    ((c.officialOptions || []).length ? "<h4>Official options (" + e(LEED.project.edition.name) + ")</h4>" +
      '<div class="table-scroll"><table><tr><th>Option</th><th class="num">Points</th></tr>' +
      c.officialOptions.map(function (o) { return "<tr><td>" + e(o.name) + '</td><td class="num">' + e(o.points || "") + "</td></tr>"; }).join("") + "</table></div>" : "") +
    (c.v4v5 ? "<h4>What changed from LEED v4</h4><p>" + LEED.fact(c.v4v5) + "</p>" : "");

  /* Official intro: intent and impact areas as written in the Reference Guide, then the short explanation. */
  var O = c.official;
  var intro = O
    ? '<div class="intent-box"><p class="intent-label">Intent</p><p class="intent-text">' + e(O.intent) + LEED.src(O.src) + "</p>" +
      '<p class="intent-range">' + e(O.range) + "</p>" + (O.platinum ? '<p class="intent-plat">' + e(O.platinum) + "</p>" : "") + "</div>" +
      section("Why it matters", "<p>" + e(O.impactLead) + '</p><ul class="impacts">' + O.impacts.map(function (m) {
        return '<li><span class="impact-tag">' + e(m.area) + "</span> " + e(m.t) + "</li>"; }).join("") + "</ul>" +
        (L.why ? '<p class="muted">' + e(L.why) + "</p>" : ""))
    : (L.oneLine ? '<p class="lead">' + e(L.oneLine) + "</p>" : "") + (L.why ? section("Why it matters", "<p>" + e(L.why) + "</p>") : "");

  var guide =
    intro +
    (howTable ? section("How you earn points", howTable) : "") +
    (c.extraTables || []).map(function (t) {
      return section(t.title, (t.intro ? "<p>" + e(t.intro) + "</p>" : "") + '<div class="table-scroll"><table class="units-table"><tr>' + t.head.map(function (h) { return "<th>" + e(h) + "</th>"; }).join("") + "</tr>" +
        t.groups.map(function (g) { return '<tr class="subtotal"><td colspan="' + t.head.length + '">' + e(g.name) + "</td></tr>" + g.rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + e(x) + "</td>"; }).join("") + "</tr>"; }).join(""); }).join("") +
        "</table></div>" + (t.src ? '<p class="muted"><small>' + LEED.src(t.src) + "</small></p>" : ""));
    }).join("") +
    section("Source", '<p><a href="' + e(c.source.url) + '" target="_blank" rel="noopener">' + e(c.source.edition) + "</a>" +
      (c.source.section ? " — " + e(c.source.section) : "") + "</p>" +
      ((c.source.references || []).length ? '<ul class="facts">' + c.source.references.map(function (r) { return "<li>" + e(r) + "</li>"; }).join("") + "</ul>" : "")) +
    (detail ? '<details class="more"><summary>More detail: requirement notes and official options</summary>' + detail + "</details>" : "") +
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
    return '<figure><a href="' + e(f.img) + '" target="_blank"><img src="' + e(f.img) + '" alt="' + e(f.caption) + '" loading="lazy"></a><figcaption>' +
      (f.label ? '<strong class="fig-label">' + e(f.label) + "</strong>" : "") + e(f.caption) + LEED.src(f.src) + "</figcaption></figure>";
  }).join("");
  /* When photos are shown, places already pictured (source "photo…") are named under their photo instead of in the list. */
  var locs = (ia.locations || []).filter(function (l) { return !(figures && /^photo/i.test(l.src || "")); });
  var todayImg = ia.existingImg ? '<figure class="today-img"><a href="' + e(ia.existingImg.img) + '" target="_blank"><img src="' + e(ia.existingImg.img) + '" alt="' + e(ia.existingImg.caption) + '" loading="lazy"></a><figcaption>' + e(ia.existingImg.caption) + LEED.src(ia.existingImg.src) + "</figcaption></figure>" : "";

  var unsure = (ia.assumptions || []).concat(ia.toVerify || []);

  var iaHtml =
    (L.story ? '<div class="story"><h3>In short</h3><p>' + e(L.story) + "</p></div>" : "") +
    '<div class="score-row" id="sec-points">' +
    '<div class="score"><small>Today</small><div class="big">' + val(sc.existing) + ' <span class="of">/ ' + max + "</span></div></div>" +
    '<div class="arrow" aria-hidden="true">→</div>' +
    '<div class="score proposed"><small>With our proposals</small><div class="big">' + val(sc.proposed) + ' <span class="of">/ ' + max + "</span></div></div>" +
    '<p class="score-note">' + e(sc.note || "") + "</p></div>" +
    '<div class="compare"><div class="card"><h3>Today (existing condition)</h3>' + todayImg + LEED.list(ia.existing) + "</div>" +
    '<div class="card"><h3>What we propose</h3>' + LEED.list(ia.proposals, "No improvement proposed yet.") + "</div></div>" +
    docHtml() +
    section("Cost estimate (NTD)", costs) +
    section("Where it is on the building", (figures ? '<div class="grid cols-2">' + figures + "</div>" : "") +
      (locs.length ? (figures ? '<details class="more"><summary>Also on the building (' + locs.length + ")</summary>" + LEED.list(locs) + "</details>" : LEED.list(locs)) : "") + boundaryHtml()) +
    fold("Evidence", LEED.list(ia.evidence), (ia.evidence || []).length) +
    fold("Assumptions and open questions", LEED.list(unsure, "Nothing listed."), unsure.length) +
    (ia.boundary ? fold("Boundary and TR link", "<p>" + LEED.fact(ia.boundary) + "</p>") : "");

  /* Required / Available / Missing documentation (data: c.documentation, from the Reference Guide's Documentation table) */
  function docHtml() {
    var D = c.documentation;
    if (!D || !D.rows || !D.rows.length) return "";
    var groups = [["Available", "Available", "In hand"], ["Partial", "Partly available", "Some of it is in hand; the rest is missing or assumed"], ["Missing", "Missing", "Not in the class files yet"]];
    var count = function (s) { return D.rows.filter(function (r) { return r.status === s; }).length; };
    var chips = groups.map(function (g) { return '<span class="doc-chip ' + g[0].toLowerCase() + '"><b>' + count(g[0]) + "</b> " + e(g[1].toLowerCase()) + "</span>"; }).join("");
    var body = groups.map(function (g) {
      var rows = D.rows.filter(function (r) { return r.status === g[0]; });
      if (!rows.length) return "";
      return '<div class="doc-group ' + g[0].toLowerCase() + '"><h4>' + e(g[1]) + ' <span class="muted">· ' + e(g[2]) + "</span></h4><ul>" +
        rows.map(function (r) {
          return '<li><div class="doc-name">' + e(r.doc) + (r.need && r.need !== "Required" ? ' <span class="doc-need">' + e(r.need) + "</span>" : "") +
            '</div><div class="doc-meta"><span class="doc-opt">' + e(r.option) + "</span> " + e(r.have || "") + "</div>" +
            (r.link ? ' <a class="doc-link" href="' + e(r.link) + '" target="_blank" rel="noopener">' + e(r.linkLabel || "Open the document") + " ↗</a>" : "") +
            (r.img ? '<details class="doc-img"><summary>' + e(r.imgLabel || "Show the document") + '</summary><a href="' + e(r.img) + '" target="_blank"><img src="' + e(r.img) + '" alt="' + e(r.imgAlt || r.doc) + '" loading="lazy"></a></details>' : "") + "</li>";
        }).join("") + "</ul></div>";
    }).join("");
    var lib = "https://www.usgbc.org/credits?Version=%22v5%22&Rating+System=%22New+Construction%22";
    return '<section class="block docbox" id="documentation"><h2 class="sec">Documentation: required, available, missing</h2>' +
      '<p class="doc-route"><strong>Required for our route:</strong> ' + e(D.route) + ". " + D.rows.length + " documents from the Documentation table of the LEED v5 BD+C Reference Guide (July 2026), p. " + e(D.page) + ".</p>" +
      '<div class="doc-chips">' + chips + "</div>" + body +
      (D.notCounted ? '<p class="muted doc-na"><strong>Not counted here:</strong> ' + e(D.notCounted) + "</p>" : "") +
      '<p class="muted doc-foot">Available means we have it; it does not mean USGBC would accept it. ' +
      '<a href="' + lib + '" target="_blank" rel="noopener">USGBC credit library (v5)</a>' + LEED.src(D.src) + "</p></section>";
  }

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
      '</ul><div class="foot">' + e(c.owner) + ": please upload what's missing to the class Drive folder, or send it to the coordinator (Camila).</div></details>";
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
  var pts = '<div class="points-box"><div class="big">' + max + '</div><small>points available (New Construction)</small>' +
    (c.points.cs != null && c.points.cs !== c.points.nc ? '<small class="cs">Core &amp; Shell max: ' + c.points.cs + "</small>" : "") + "</div>";

  /* Sticky bar: back to the list, the two tabs, jump links for the open tab, 3D, previous / next. */
  var JUMPS = {
    guide: [["sec-why-it-matters", "Why it matters"], ["sec-how-you-earn-points", "How to earn points"], ["sec-source", "Source"]],
    ia: [["sec-points", "Points"], ["documentation", "Documents"], ["sec-cost-estimate-ntd", "Cost"], ["sec-where-it-is-on-the-building", "Where"], ["sec-evidence", "Evidence"]]
  };
  var bar =
    '<div class="credit-bar"><div class="cb-row">' +
    '<a class="cb-back" href="credits.html">← Credits</a><span class="cb-title">' + e(c.code) + " " + e(c.name) + "</span>" +
    '<span class="cb-pn"><a href="credit.html?c=' + e(prevW.code) + '" data-pager title="Previous: ' + e(prevW.code + " " + prevW.name) + '">‹ ' + e(prevW.code) + '</a><a href="credit.html?c=' + e(nextW.code) + '" data-pager title="Next: ' + e(nextW.code + " " + nextW.name) + '">' + e(nextW.code) + " ›</a></span>" +
    '<a class="btn ghost sm cb-3d" href="explore.html?c=' + e(c.code) + '">See it in 3D</a></div>' +
    '<div class="cb-row cb-tabs"><div class="tabs" role="tablist">' + tabs.map(function (x, k) { return '<button role="tab" id="t-' + x[0] + '" aria-controls="tab-' + x[0] + '" data-tab="' + x[0] + '"' + (k ? ' aria-selected="false"' : ' class="active" aria-selected="true"') + ">" + x[1] + "</button>"; }).join("") + "</div>" +
    '<nav class="cb-jumps" aria-label="On this tab"></nav>' +
    "</div></div>";

  app.innerHTML =
    '<div class="credit-head"><div>' +
    "<div>" + LEED.catBadge(c.category) + ' <span class="muted">' + e(cat.name || "") + "</span></div>" +
    "<h1>" + e(c.code) + " " + e(c.name) + "</h1>" +
    '<div class="muted">Prepared by ' + e(c.owner) + (CV ? " · " + LEED.statusBadge(c.status) : "") + "</div></div>" + pts + "</div>" +
    bar +
    needsHtml() +
    '<section class="panel" role="tabpanel" aria-labelledby="t-guide" id="tab-guide">' + guide + "</section>" +
    '<section class="panel" role="tabpanel" aria-labelledby="t-ia" id="tab-ia" hidden>' + iaHtml + "</section>" +
    (CV ? '<section class="panel" id="tab-team" hidden>' + teamHtml + "</section>" : "") +
    LEED.refList() +
    '<nav class="pager"><span>' + (prev ? '<a class="pager-link" data-pager href="credit.html?c=' + e(prev.code) + '">← ' + e(prev.code) + " " + e(prev.name) + "</a>" : "") + "</span>" +
    "<span>" + (next ? '<a class="pager-link" data-pager href="credit.html?c=' + e(next.code) + '">' + e(next.code) + " " + e(next.name) + " →</a>" : "") + "</span></nav>";

  function show(tab) {
    if (!document.getElementById("tab-" + tab)) tab = "guide";
    app.querySelectorAll(".tabs button").forEach(function (b) { b.classList.toggle("active", b.dataset.tab === tab); b.setAttribute("aria-selected", b.dataset.tab === tab ? "true" : "false"); });
    app.classList.toggle("on-ia", tab === "ia");
    app.querySelectorAll(".panel").forEach(function (p) { p.hidden = p.id !== "tab-" + tab; });
    app.querySelectorAll("[data-pager]").forEach(function (a) { a.href = a.href.split("#")[0] + (tab === "guide" ? "" : "#" + tab); });
    var J = app.querySelector(".cb-jumps");
    if (J) J.innerHTML = (JUMPS[tab] || []).filter(function (j) { return document.getElementById(j[0]); }).map(function (j) { return '<button type="button" data-jump="' + j[0] + '">' + j[1] + "</button>"; }).join("");
  }
  app.querySelectorAll(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      show(b.dataset.tab); history.replaceState(null, "", "?c=" + c.code + "#" + b.dataset.tab);
      var cb = app.querySelector(".credit-bar"), y = cb.getBoundingClientRect().top + window.scrollY - 1;
      if (window.scrollY > y) window.scrollTo({ top: y });
    });
  });
  app.querySelector(".cb-jumps").addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-jump]"); if (!b) return;
    var t = document.getElementById(b.getAttribute("data-jump")); if (!t) return;
    if (t.tagName === "DETAILS") t.open = true;
    t.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  show(location.hash ? location.hash.slice(1) : "guide");
  // Links such as "#ia" on the same page switch the tab too.
  window.addEventListener("hashchange", function () { show(location.hash ? location.hash.slice(1) : "guide"); });
});
