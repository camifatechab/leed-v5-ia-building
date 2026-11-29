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
      '<td class="num" data-label="Proposed"><strong>' + val(s.proposed) + '</strong> <span class="muted">/ ' + (c.points.nc == null ? "?" : c.points.nc) + '</span><div class="meter" aria-hidden="true"><span style="width:' + pct + '%"></span></div></td>' +
      '<td class="cost" data-label="Cost (NTD)">' + costCell + "</td>" +
      '<td class="note" data-label="How it was estimated">' + e(s.note || "") + "</td></tr>";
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
  var photos = [{ img: "assets/img/EQc3/ia-entrance-ramp.jpg", caption: "The IA Building today: main entrance and ramp", src: "photo, Jenifer", code: "" }];
  credits.forEach(function (c) {
    ((c.ia && c.ia.figures) || []).forEach(function (f) {
      if (/^photo/i.test(f.src || "") && f.img !== photos[0].img) photos.push({ img: f.img, caption: f.caption, src: f.src, code: c.code, cat: c.category });
    });
  });
  photos.forEach(function (p) { p.ref = LEED.src(p.src); });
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

  /* Boundaries section: Howard's plan, a colour-matched legend with the credits that use each boundary,
     then how to read it and the TR link. */
  /* "Intro: (1) a; (2) b. After." → "Intro. After." (the list itself is shown as the legend). */
  function readNote(t) {
    t = String(t || "");
    var i = t.search(/:\s*\(1\)/); if (i < 0) return t;
    var rest = t.slice(i), cut = rest.lastIndexOf(". ");
    return t.slice(0, i) + "." + (cut > -1 ? " " + rest.slice(cut + 2) : "");
  }
  function boundariesHtml() {
    var names = B.boundaryNames || {}, style = B.boundaryStyle || {}, notes = B.boundaryNotes || {}, by = B.boundaryByCredit || {};
    var plan = (B.boundaryImages || [])[0], legendImg = (B.boundaryImages || [])[1], trImg = (B.boundaryImages || [])[2];
    var rows = Object.keys(names).map(function (n) {
      var st = style[n] || { color: "#666", line: "none" };
      var users = credits.filter(function (c) { return String(by[c.code]) === n; });
      return '<li class="bnd" style="--bc:' + st.color + '"><span class="bnd-num">' + n + '</span><span class="bnd-line ' + st.line + '" aria-hidden="true"></span>' +
        '<div class="bnd-body"><div class="bnd-name">' + e(names[n]) + "</div>" +
        (notes[n] ? '<div class="bnd-note">' + e(notes[n]) + "</div>" : "") +
        '<div class="bnd-credits">' + (users.length ? users.map(function (c) {
          return '<a class="badge cat" style="--cat:' + LEED.catColor(c.category) + '" href="credit.html?c=' + e(c.code) + '#ia" title="' + e(c.name) + '">' + e(c.code) + "</a>";
        }).join("") : '<span class="muted">No credit uses it yet</span>') + "</div></div></li>";
    }).join("");
    return '<section class="bnd-sec" aria-labelledby="boundaries"><h2 id="boundaries">Assessment boundaries</h2>' +
      '<p class="lead-sm">Every credit is assessed inside one boundary. Howard marked six on the ground-floor plan; the colours below match the drawing.</p>' +
      '<div class="bnd-grid">' +
      (plan ? '<figure class="bnd-plan"><a href="' + e(plan.img) + '" target="_blank"><img src="' + e(plan.img) + '" alt="' + e(plan.caption) + '"></a><figcaption>' + e(plan.caption) + LEED.src(plan.src) + " · click to open full size</figcaption></figure>" : "") +
      '<ol class="bnd-list" aria-label="Boundaries and the credits that use them">' + rows + "</ol></div>" +
      '<div class="grid cols-2 top bnd-more">' +
      '<div class="card"><h3 class="first">How to read it</h3><p>' + e(readNote(B.boundary)) + "</p><p>Each credit page shows its own boundary on the IA Building assessment tab.</p></div>" +
      '<div class="card"><h3 class="first">Link to the TR Building</h3><p>' + e(B.trLink) + "</p>" +
      (trImg ? '<details class="more"><summary>IA–TR link drawing (Yelly, SSc4 flood review)</summary>' + fig(trImg) + "</details>" : "") + "</div></div>" +
      (legendImg ? '<details class="more"><summary>Howard&rsquo;s original legend: which credits use which boundary</summary>' + fig(legendImg) + "</details>" : "") +
      "</section>";
  }

  document.getElementById("app").innerHTML =
    "<h1>IA Building case study</h1>" +
    '<p class="lead">How far could a renovation of NTUST\'s IA Building go on the ' + credits.length + " credits we studied? Points today, points with our proposals, and what it would cost.</p>" +
    '<nav class="jump" aria-label="On this page"><a href="#scorecard">Scorecard</a><a href="#platinum">Platinum scenario</a><a href="#boundaries">Boundaries</a></nav>' +

    '<div class="grid cols-2 top">' +
    '<div class="card"><h3 class="first">The building today</h3><ul class="facts">' +
    "<li><strong>" + e(B.name) + "</strong>, " + e(B.campus) + "</li>" +
    "<li>Gross floor area ≈ " + LEED.fmt(B.gfa, 0) + " m²; footprint ≈ " + LEED.fmt(B.footprint, 0) + " m²</li>" +
    "<li>" + B.floorsAbove + " floors above ground, " + B.floorsBelow + " basement levels</li>" +
    "<li>" + e(B.uses) + "</li>" +
    "<li>Assessed with " + e(B.framework) + "</li></ul></div>" +
    galleryHtml() + "</div>" +

    '<h2 id="scorecard">Partial course scorecard</h2>' +
    '<div class="stats"><div class="stat"><div class="v">' + tot.ex + '</div><div class="l">points today' + unknown(tot.exUnknown) + "</div></div>" +
    '<div class="stat accent"><div class="v">' + tot.pr + '</div><div class="l">points with our proposals' + unknown(tot.prUnknown) + "</div></div>" +
    '<div class="stat"><div class="v">' + tot.max + '</div><div class="l">points available in these credits</div></div>' +
    '<div class="stat"><div class="v">' + tot.costs + " / " + credits.length + '</div><div class="l">credits with a cost estimate</div></div></div>' +
    '<p class="legend"><strong>Today</strong> and <strong>Proposed</strong> are the students\' estimates for these ' + credits.length + ' credits only. <span class="muted">–</span> = not assessed yet. <span class="saving">Saving</span> = cost avoided, not money spent.</p>' +
    '<div class="table-scroll"><table class="scorecard"><tr><th>Credit</th><th>Name</th><th class="num">Today</th><th class="num">Proposed</th><th>Cost (NTD)</th><th>How it was estimated</th></tr>' +
    rows +
    '<tr class="total"><td colspan="2">Total</td><td class="num" data-label="Today">' + tot.ex + '</td><td class="num" data-label="Proposed">' + tot.pr + " / " + tot.max + "</td><td colspan=\"2\"></td></tr>" +
    "</table></div>" +
    '<p class="muted"><small>Points are the students\' estimates; maximum points are checked against ' + e(P.edition.name) + '. "–" = not assessed yet. ' +
    "This is a partial course scorecard: the selected credits are worth " + tot.max + " of " + P.totalPoints + " points, so it cannot show a certification level.</small></p>" +
    platinumHtml() +

    boundariesHtml() +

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
