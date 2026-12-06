/* Page 2: IA Building case study. Order: the building, the scorecard (the main answer),
   boundaries and TR link, drawings (collapsed). The 3D model is in the home page hero. */
LEED.ready(function (credits) {
  var P = LEED.project, B = P.building, e = LEED.esc;

  var tot = { max: 0, ex: 0, pr: 0, exUnknown: 0, prUnknown: 0, costs: 0 };
  var rows = credits.map(function (c) {
    var s = (c.ia && c.ia.score) || {};
    tot.max += c.points.nc || 0;
    if (s.existing == null) tot.exUnknown++; else tot.ex += s.existing;
    if (s.proposed == null) tot.prUnknown++; else tot.pr += s.proposed;
    var all = c.ia.costs || [];
    var priced = all.filter(function (k) { return k.total; });
    var totalRow = LEED.costTotal(all) || (priced.length === 1 ? priced[0] : null);
    var costCell = !all.length ? '<span class="muted" title="No cost estimate yet">–</span>'
      : totalRow ? e(costShort(totalRow.total))
      : priced.length ? priced.map(function (k) { return e(costShort(k.total)); }).join(" + ")
      : '<span class="muted" title="Items listed, no price yet">–</span>';
    if (totalRow && totalRow.avoided) costCell = '<span class="saving">Saving ' + costCell + '</span><br><small class="muted">avoided cost, not spending</small>';
    else if (!totalRow && priced.length && priced.length < all.length) costCell += '<br><small class="muted">+ ' + (all.length - priced.length) + " unpriced</small>";
    if (all.length) tot.costs++;
    var pct = c.points.nc ? Math.round(100 * (s.proposed || 0) / c.points.nc) : 0;
    return '<tr><td class="cr"><a href="credit.html?c=' + e(c.code) + '#ia">' + LEED.catBadge(c.category) + " " + e(c.code) + "</a></td>" +
      '<td class="nm">' + e(c.name) + '<br><small class="muted">' + e(c.owner) + "</small></td>" +
      '<td class="num" data-label="Today">' + val(s.existing) + "</td>" +
      '<td class="num" data-label="With proposals"><strong>' + val(s.proposed) + '</strong> <span class="muted">/ ' + (c.points.nc == null ? "?" : c.points.nc) + '</span><div class="meter" aria-hidden="true"><span style="width:' + pct + '%"></span></div></td>' +
      '<td class="cost" data-label="Cost (NTD)">' + costCell + "</td>" +
      '<td class="note" data-label="What changes">' + (s.change ? '<span class="sc-change">' + e(s.change) + "</span>" : "") +
      (s.note ? (s.change ? '<details><summary>How it was estimated</summary>' + e(s.note) + "</details>" : e(s.note)) : "") + "</td></tr>";
  }).join("");
  /* One format for scorecard costs: "NT$2.4 M" style. Ranges and text are kept as written. */
  function costShort(t) {
    var m = String(t).replace(/^≈\s*/, "").match(/^NT\$\s*([\d,]+)$/);
    if (!m) return String(t).replace(/^≈\s*/, "≈ ");
    var n = +m[1].replace(/,/g, "");
    return n >= 1e6 ? "≈ NT$" + (n / 1e6).toFixed(1).replace(/\.0$/, "") + " M" : n >= 1e3 ? "≈ NT$" + Math.round(n / 1e3) + " k" : "NT$" + n;
  }
  function val(v) { return v == null ? '<span class="muted" title="Not assessed yet">–</span>' : v; }

  /* Platinum scenario: what the class estimate means against the Platinum threshold and its extra conditions.
     Class estimates come from the credit files; anything beyond them is labelled hypothetical. */
  var byCode = {};
  credits.forEach(function (c) { byCode[c.code] = c; });
  function proposed(code) { var c = byCode[code]; return c && c.ia && c.ia.score ? c.ia.score.proposed : null; }
  var platMin = (P.levels.filter(function (l) { return l.name === "Platinum"; })[0] || { min: 80 }).min;
  function platinumHtml() {
    var gap = platMin - tot.pr, ours = tot.max - tot.pr, notStudied = P.totalPoints - tot.max;
    var eac3 = proposed("EAc3"), eac4 = proposed("EAc4");
    function st(kind, text) { return '<span class="plat-st ' + kind + '">' + text + "</span>"; }
    var conds = [
      ["All LEED v5 prerequisites", "Every prerequisite must be met, or the building cannot be certified at any level.", st("open", "Not assessed in this course")],
      ["EAc3 Enhanced Energy Efficiency: at least 8 points", "Our proposal reaches " + (eac3 == null ? "–" : eac3) + " points (about 12% better than the LEED target). Platinum needs about 24% better.", eac3 != null && eac3 >= 8 ? st("met", "Met by our proposal") : st("no", "Not met yet")],
      ["EAc4 Renewable Energy: 100% renewables", "Our proposal: rooftop PV plus a power purchase agreement (PPA) covering 100% of electricity, " + (eac4 == null ? "–" : eac4) + " of 5 points.", eac4 === 5 ? st("met", "Met by our proposal") : st("no", "Not met yet")],
      ["EAc1: at least 5 points", "Not one of the 11 credits studied this semester.", st("open", "Not studied")],
      ["MRc2: at least 20% embodied-carbon reduction", "Not one of the 11 credits studied this semester.", st("open", "Not studied")]
    ];
    return '<h2 id="platinum">Platinum scenario</h2>' +
      '<p>Could the IA Building reach Platinum? Platinum needs <strong>' + platMin + " of " + P.totalPoints + " points</strong> plus the conditions below. Our proposals reach <strong>" + tot.pr + "</strong>, so the gap is <strong>" + gap + " points</strong>.</p>" +
      '<div class="stats plat-stats">' +
      '<div class="stat accent"><div class="v">' + tot.pr + '</div><div class="l">class estimate with our proposals</div></div>' +
      '<div class="stat"><div class="v">+' + ours + '</div><div class="l">still possible in our ' + credits.length + " credits (if every one reached its maximum)</div></div>" +
      '<div class="stat"><div class="v">+' + (platMin - tot.max) + '</div><div class="l">would still have to come from the ' + notStudied + " points in credits we did not study</div></div>" +
      '<div class="stat"><div class="v">' + platMin + '</div><div class="l">needed for Platinum</div></div></div>' +
      '<p class="muted"><small>Hypothetical: the last two figures are arithmetic, not class estimates. Even with full marks on all ' + credits.length + " credits we studied (" + tot.max + " points), Platinum would need at least " + (platMin - tot.max) + " more points from other credits.</small></p>" +
      '<h3>Platinum conditions</h3><div class="table-scroll"><table class="plat"><tr><th>Condition</th><th>Where the IA Building stands</th><th>Status</th></tr>' +
      conds.map(function (r) { return "<tr><td><strong>" + e(r[0]) + "</strong></td><td>" + e(r[1]) + "</td><td>" + r[2] + "</td></tr>"; }).join("") +
      "</table></div>" +
      '<p class="plat-take"><strong>What it would take:</strong> raise the energy-efficiency proposal from about 12% to about 24% better than the LEED target, keep the 100% renewable supply, and assess the prerequisites, EAc1, MRc2 and the other credits we did not study.</p>';
  }
  function unknown(n) { return n ? ' <small class="muted">(' + n + " not assessed)</small>" : ""; }
  function fig(f) {
    return '<figure><a href="' + e(f.img) + '" target="_blank"><img src="' + e(f.img) + '" alt="' + e(f.caption) + '" loading="lazy"></a><figcaption>' + e(f.caption) + LEED.src(f.src) + "</figcaption></figure>";
  }

  /* "Intro: (1) a; (2) b. After." → intro paragraph, numbered list, closing paragraph. */
  function numbered(t) {
    var parts = String(t || "").split(/\s*\(\d+\)\s*/);
    if (parts.length < 3) return "<p>" + e(t || "") + "</p>";
    var intro = parts.shift(), last = parts.pop(), cut = last.indexOf(". ");
    var after = cut > -1 ? last.slice(cut + 2) : "";
    parts.push(cut > -1 ? last.slice(0, cut) : last);
    return "<p>" + e(intro) + '</p><ol class="facts">' + parts.map(function (x) { return "<li>" + e(x.replace(/[;,.]\s*$/, "")) + "</li>"; }).join("") + "</ol>" + (after ? "<p>" + e(after) + "</p>" : "");
  }
  /* Photo gallery: the building photo first, then every site photo in the credit files
     (figures whose source starts with "photo"), so photos a future class adds appear here too. */
  var photos = [{ img: "assets/img/EQc3/ia-entrance-ramp.jpg", caption: "The IA Building today, with the entrance ramp and railings at street level", src: "photo, Jenifer", code: "" }];
  credits.forEach(function (c) {
    ((c.ia && c.ia.figures) || []).forEach(function (f) {
      if (/^photo/i.test(f.src || "") && f.img !== photos[0].img) photos.push({ img: f.img, caption: f.caption, src: f.src, code: c.code, cat: c.category });
    });
  });
  photos.forEach(function (p) { p.ref = LEED.src(p.src); });
  /* What we know and what is missing (2 Dec review: "Data missing -> mention it"). Verified facts are project data;
     everything else is an assumption or a gap that a credit depends on. */
  var MISSING = [
    ["Energy use, utility bills and an energy model", "EAc3, EAc4, EAc6", "Points for energy are illustrative until a model exists."],
    ["Envelope, HVAC and lighting specifications (MEP drawings)", "EAc3", "Needed as model inputs."],
    ["Climate-risk assessment (IPp1) and flood depth at the entrances", "SSc4", "The 2 points depend on it."],
    ["Campus parking inventory for the shared TR garage", "LTc5", "Confirms the 30-space baseline."],
    ["Check against the local accessibility code", "EQc3", "Strategies only count beyond code."],
    ["Level and ownership of the IA–TR link", "boundaries", "Reported by the client, not surveyed."],
    ["Building height (about 49.9 m) and operating hours", "several credits", "Read from the elevations or assumed."]
  ];


  /* Documentation status of every credit (from each credit file's "documentation" rows). */
  function docOverviewHtml() {
    var rows = credits.filter(function (c) { return c.documentation && c.documentation.rows; });
    if (!rows.length) return "";
    var tot = { Available: 0, Partial: 0, Missing: 0 };
    var lines = rows.map(function (c) {
      var n = { Available: 0, Partial: 0, Missing: 0 };
      c.documentation.rows.forEach(function (r) { if (n[r.status] != null) { n[r.status]++; tot[r.status]++; } });
      var all = n.Available + n.Partial + n.Missing || 1;
      var seg = function (k, cls) { return n[k] ? '<span class="ds-' + cls + '" style="flex-grow:' + n[k] + '" title="' + n[k] + " " + k.toLowerCase() + '"></span>' : ""; };
      return '<a class="ds-row" href="credit.html?c=' + e(c.code) + '#ia" title="Open the ' + e(c.code) + ' documents">' +
        '<span class="ds-code">' + LEED.catBadge(c.category) + " " + e(c.code) + '</span><span class="ds-bar">' + seg("Available", "a") + seg("Partial", "p") + seg("Missing", "m") + "</span>" +
        '<span class="ds-num">' + n.Available + " · " + n.Partial + " · " + n.Missing + "</span></a>";
    }).join("");
    return '<h2 id="documents">Documentation status</h2>' +
      '<p class="muted">For each credit, the documents the LEED v5 Reference Guide asks for on our route: <span class="ds-key ds-a"></span> available, <span class="ds-key ds-p"></span> partly available, <span class="ds-key ds-m"></span> missing. ' +
      "In total " + tot.Available + " available, " + tot.Partial + " partly, " + tot.Missing + " missing. Select a credit to see its list.</p>" +
      '<div class="ds-list">' + lines + "</div>";
  }

  function factsHtml() {
    var F = P.facts || [];
    if (!F.length) return "";
    var cls = function (st) { return st.toLowerCase().replace(/[^a-z]+/g, "-"); };
    var mm = P.mismatches || [];
    return '<h2 id="facts">Shared project facts</h2>' +
      '<p class="muted">Every credit uses these values, so the numbers on the site agree. Assumptions are marked so they are not read as verified information.</p>' +
      '<div class="table-wrap"><table class="facts-table"><thead><tr><th>Item</th><th>Value used</th><th>Status</th><th>Basis</th></tr></thead><tbody>' +
      F.map(function (f) { return "<tr><td><strong>" + e(f.item) + '</strong></td><td data-label="Value used">' + e(f.value) + '</td><td data-label="Status"><span class="fact-status ' + cls(f.status) + '">' + e(f.status) + '</span></td><td class="muted" data-label="Basis">' + e(f.basis) + "</td></tr>"; }).join("") +
      "</tbody></table></div>" + '<p class="muted"><small>' + LEED.src(P.factsSource) + " Each credit page also lists its required, available and missing documents (tab “On the IA Building”).</small></p>" +
      (LEED.classView && mm.length ? '<details class="needs" open><summary>Numbers to reconcile: ' + mm.length + " (as of " + e(P.mismatchesUpdated) + ")</summary><ul>" +
        mm.map(function (m) { return '<li><span class="kind conflict">' + e(m.who) + "</span><span>" + e(m.t) + "</span></li>"; }).join("") + "</ul></details>" : "");
  }

  function dataHtml() {
    return '<div class="card data-card"><h3 class="first">What we know, and what is missing</h3>' +
      '<p class="muted"><small>The facts on the left are project data from the drawings and the owner. Many documents for the IA Building are not available, so the credits work with assumptions. These are the main gaps:</small></p>' +
      '<ul class="gaps">' + MISSING.map(function (m) { return '<li><span class="gap-tag">Missing</span> <strong>' + e(m[0]) + '</strong> <span class="muted">· ' + e(m[1]) + "</span><br><small class=\"muted\">" + e(m[2]) + "</small></li>"; }).join("") +
      '</ul><p class="muted"><small>Each credit page lists its own assumptions under &ldquo;Assumptions and open questions&rdquo;.</small></p></div>';
  }
  function galleryHtml() {
    return '<figure class="gallery" aria-roledescription="carousel" aria-label="Photos of the IA Building">' +
      '<div class="g-main"><a id="g-link" href="' + e(photos[0].img) + '" target="_blank"><img id="g-img" src="' + e(photos[0].img) + '" alt=""></a>' +
      (photos.length > 1 ? '<button type="button" class="g-btn g-prev" aria-label="Previous photo">‹</button><button type="button" class="g-btn g-next" aria-label="Next photo">›</button>' : "") +
      '<span class="g-count" id="g-count"></span></div>' +
      '<figcaption id="g-cap" aria-live="polite"></figcaption>' +
      (photos.length > 1 ? '<div class="g-thumbs">' + photos.map(function (p, i) {
        return '<button type="button" class="g-thumb" data-i="' + i + '" aria-label="Photo ' + (i + 1) + ": " + e(p.caption) + '"><img src="' + e(p.img) + '" alt="" loading="lazy"></button>';
      }).join("") + "</div>" : "") + "</figure>";
  }

  document.getElementById("app").innerHTML =
    "<h1>IA Building case study</h1>" +
    '<p class="lead">How far could a renovation of Taiwan Tech\'s IA Building go on the ' + credits.length + " credits we studied? Points today, points with our proposals, and what it would cost.</p>" +
    '<nav class="jump" aria-label="On this page"><a href="#facts">Project facts</a><a href="#scorecard">Scorecard</a><a href="#platinum">Platinum scenario</a><a href="#boundaries">Boundaries</a><a href="#documents">Documents</a><a href="explore.html">3D explorer →</a></nav>' +

    '<div class="grid cols-2 top">' +
    '<div class="card"><h3 class="first">The building today</h3><ul class="facts">' +
    "<li><strong>" + e(B.name) + "</strong>, " + e(B.campus) + "</li>" +
    "<li>Gross floor area ≈ " + LEED.fmt(B.gfa, 0) + " m²; footprint ≈ " + LEED.fmt(B.footprint, 0) + " m²</li>" +
    "<li>" + B.floorsAbove + " floors above ground, " + B.floorsBelow + " basement levels</li>" +
    "<li>" + e(B.uses) + "</li>" +
    "<li>Assessed with " + e(B.framework) + "</li></ul></div>" +
    dataHtml() + "</div>" +
    factsHtml() +
    docOverviewHtml() +

    '<h2 id="scorecard">Partial course scorecard</h2>' +
    '<div class="stats"><div class="stat"><div class="v">' + tot.ex + '</div><div class="l">points today' + unknown(tot.exUnknown) + "</div></div>" +
    '<div class="stat accent"><div class="v">' + tot.pr + '</div><div class="l">points with our proposals' + unknown(tot.prUnknown) + "</div></div>" +
    '<div class="stat"><div class="v">' + tot.max + '</div><div class="l">points available in these credits</div></div>' +
    '<div class="stat"><div class="v">' + tot.costs + " / " + credits.length + '</div><div class="l">credits with a cost estimate</div></div></div>' +
    '<p class="legend"><strong>Today</strong> and <strong>With proposals</strong> are the students\' estimates for these ' + credits.length + ' credits only. <span class="muted">–</span> = not assessed yet. <span class="saving">Saving</span> = cost avoided, not money spent.</p>' +
    '<div class="table-scroll"><table class="scorecard"><tr><th>Credit</th><th>Name</th><th class="num">Today</th><th class="num">With proposals</th><th>Cost (NTD)</th><th>What changes</th></tr>' +
    rows +
    '<tr class="total"><td colspan="2">Total</td><td class="num" data-label="Today">' + tot.ex + '</td><td class="num" data-label="With proposals">' + tot.pr + " / " + tot.max + "</td><td colspan=\"2\"></td></tr>" +
    "</table></div>" +
    '<p class="muted"><small>Points are the students\' estimates; maximum points are checked against ' + e(P.edition.name) + '. "–" = not assessed yet. ' +
    "This is a partial course scorecard: the selected credits are worth " + tot.max + " of " + P.totalPoints + " points, so it cannot show a certification level.</small></p>" +
    platinumHtml() +

    '<h2 id="boundaries">Assessment boundaries</h2>' +
    '<div class="grid cols-2"><div>' + numbered(B.boundary) + "<h3>Link to the TR Building</h3>" +
    "<p><strong>How we treat it for now:</strong> not decided yet. No credit counts the link inside its boundary. SSc4 adds flood isolation at both ends of the link, and LTc5 uses the shared TR garage. A site check must confirm the link&rsquo;s level and ownership.</p>" +
    '<p class="muted">' + e(B.trLink) + "</p></div>" +
    ((B.boundaryImages || [])[0] ? fig(B.boundaryImages[0]) : "") + "</div>" +
    ((B.boundaryImages || [])[1] ? '<details class="more"><summary>Which credits use which boundary (Howard)</summary>' + fig(B.boundaryImages[1]) + "</details>" : "") +

    '<details class="more"><summary>Drawings (' + (B.drawings || []).length + " sheets)</summary>" +
    '<p class="muted"><small>' + e(B.drawingsSource || "") + ". Click a sheet to open it full size.</small></p>" +
    '<div class="grid cols-3">' + (B.drawings || []).map(function (d) {
      return '<figure><a href="' + e(d.img) + '" target="_blank"><img src="' + e(d.img) + '" alt="' + e(d.caption) + '" loading="lazy"></a><figcaption>' + e(d.caption) + "</figcaption></figure>";
    }).join("") + "</div></details>" +
    LEED.refList();

  /* ---------- Gallery behaviour: arrows, thumbnails, keyboard ---------- */
  var cur = 0, gal = document.querySelector(".gallery");
  function show(i) {
    cur = (i + photos.length) % photos.length;
    var p = photos[cur];
    var img = document.getElementById("g-img");
    img.src = p.img; img.alt = p.caption;
    document.getElementById("g-link").href = p.img;
    document.getElementById("g-count").textContent = (cur + 1) + " / " + photos.length;
    document.getElementById("g-cap").innerHTML = (p.code ? '<a class="badge cat" style="--cat:' + LEED.catColor(p.cat) + '" href="credit.html?c=' + e(p.code) + '#ia">' + e(p.code) + "</a> " : "") + e(p.caption) + p.ref;
    gal.querySelectorAll(".g-thumb").forEach(function (t) {
      var on = +t.dataset.i === cur;
      t.classList.toggle("on", on); t.setAttribute("aria-current", on ? "true" : "false");
      if (on && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollLeft = t.offsetLeft - t.parentNode.clientWidth / 2 + t.clientWidth / 2;
    });
  }
  if (gal) {
    gal.addEventListener("click", function (ev) {
      if (ev.target.closest(".g-prev")) show(cur - 1);
      else if (ev.target.closest(".g-next")) show(cur + 1);
      else { var t = ev.target.closest(".g-thumb"); if (t) show(+t.dataset.i); }
    });
    gal.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") { show(cur - 1); ev.preventDefault(); }
      if (ev.key === "ArrowRight") { show(cur + 1); ev.preventDefault(); }
    });
    show(0);
  }
});
