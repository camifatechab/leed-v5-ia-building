/* Page 2: IA Building case study. Order: the building, the scorecard (the main answer),
   boundaries and TR link, 3D model, drawings (collapsed). */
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
    if (totalRow && totalRow.avoided) costCell += '<br><small class="muted">avoided cost (saving)</small>';
    else if (!totalRow && priced.length && priced.length < all.length) costCell += '<br><small class="muted">+ ' + (all.length - priced.length) + " unpriced</small>";
    if (all.length) tot.costs++;
    var pct = c.points.nc ? Math.round(100 * (s.proposed || 0) / c.points.nc) : 0;
    return '<tr><td class="cr"><a href="credit.html?c=' + e(c.code) + '#ia">' + LEED.catBadge(c.category) + " " + e(c.code) + "</a></td>" +
      '<td class="nm">' + e(c.name) + '<br><small class="muted">' + e(c.owner) + "</small></td>" +
      '<td class="num">' + val(s.existing) + "</td>" +
      '<td class="num"><strong>' + val(s.proposed) + '</strong> <span class="muted">/ ' + (c.points.nc == null ? "?" : c.points.nc) + '</span><div class="meter" aria-hidden="true"><span style="width:' + pct + '%"></span></div></td>' +
      '<td class="cost">' + costCell + "</td>" +
      '<td class="note">' + e(s.note || "") + "</td></tr>";
  }).join("");
  /* One format for scorecard costs: "NT$2.4 M" style. Ranges and text are kept as written. */
  function costShort(t) {
    var m = String(t).replace(/^≈\s*/, "").match(/^NT\$\s*([\d,]+)$/);
    if (!m) return String(t).replace(/^≈\s*/, "≈ ");
    var n = +m[1].replace(/,/g, "");
    return n >= 1e6 ? "≈ NT$" + (n / 1e6).toFixed(1).replace(/\.0$/, "") + " M" : n >= 1e3 ? "≈ NT$" + Math.round(n / 1e3) + " k" : "NT$" + n;
  }
  function val(v) { return v == null ? '<span class="muted" title="Not assessed yet">–</span>' : v; }
  function unknown(n) { return n ? ' <small class="muted">(' + n + " not assessed)</small>" : ""; }
  function fig(f) {
    return '<figure><a href="' + e(f.img) + '" target="_blank"><img src="' + e(f.img) + '" alt="' + e(f.caption) + '" loading="lazy"></a><figcaption>' + e(f.caption) + LEED.src(f.src) + "</figcaption></figure>";
  }

  var photoFig = (B.boundaryImages || [])[0];
  var M = B.model3d;

  document.getElementById("app").innerHTML =
    "<h1>IA Building case study</h1>" +
    '<p class="lead">How far could a renovation of NTUST\'s IA Building go on the ' + credits.length + " credits we studied? Points today, points with our proposals, and what it would cost.</p>" +

    '<div class="grid cols-2 top">' +
    '<div class="card"><h3 class="first">The building today</h3><ul class="facts">' +
    "<li><strong>" + e(B.name) + "</strong>, " + e(B.campus) + "</li>" +
    "<li>Gross floor area ≈ " + LEED.fmt(B.gfa, 0) + " m²; footprint ≈ " + LEED.fmt(B.footprint, 0) + " m²</li>" +
    "<li>" + B.floorsAbove + " floors above ground, " + B.floorsBelow + " basement levels</li>" +
    "<li>" + e(B.uses) + "</li>" +
    "<li>Assessed with " + e(B.framework) + "</li></ul></div>" +
    (photoFig ? fig(photoFig) : "") + "</div>" +

    '<h2 id="scorecard">Partial course scorecard</h2>' +
    '<div class="stats"><div class="stat"><div class="v">' + tot.ex + '</div><div class="l">points today' + unknown(tot.exUnknown) + "</div></div>" +
    '<div class="stat accent"><div class="v">' + tot.pr + '</div><div class="l">points with our proposals' + unknown(tot.prUnknown) + "</div></div>" +
    '<div class="stat"><div class="v">' + tot.max + '</div><div class="l">points available in these credits</div></div>' +
    '<div class="stat"><div class="v">' + tot.costs + " / " + credits.length + '</div><div class="l">credits with a cost estimate</div></div></div>' +
    '<div class="table-scroll"><table class="scorecard"><tr><th>Credit</th><th>Name</th><th class="num">Today</th><th class="num">Proposed</th><th>Cost (NTD)</th><th>How it was estimated</th></tr>' +
    rows +
    '<tr class="total"><td colspan="2">Total</td><td class="num">' + tot.ex + '</td><td class="num">' + tot.pr + " / " + tot.max + "</td><td colspan=\"2\"></td></tr>" +
    "</table></div>" +
    '<p class="muted"><small>Points are the students\' estimates; maximum points are checked against ' + e(P.edition.name) + '. "–" = not assessed yet. ' +
    "This is a partial course scorecard: the selected credits are worth " + tot.max + " of " + P.totalPoints + " points, so it cannot show a certification level. LEED v5 Platinum (NC) also requires " + P.platinumNC.map(e).join("; ") + ".</small></p>" +

    "<h2>Assessment boundaries</h2>" +
    '<div class="grid cols-2"><div><p>' + e(B.boundary) + "</p><h3>Link to the TR Building</h3><p>" + e(B.trLink) + "</p></div>" +
    ((B.boundaryImages || [])[2] ? fig(B.boundaryImages[2]) : "") + "</div>" +
    ((B.boundaryImages || [])[1] ? '<details class="more"><summary>Which credits use which boundary</summary>' + fig(B.boundaryImages[1]) + "</details>" : "") +

    "<h2>3D model</h2>" +
    (M ? '<div class="card"><p>' + e(M.note) + '</p><p><a class="btn" href="' + e(M.url) + '" target="_blank" rel="noopener">Open the interactive 3D model</a> <small class="muted">by ' + e(M.by) + " · opens in a new tab, needs internet</small></p></div>"
       : '<div class="placeholder">Rotatable 3D model goes here.</div>') +

    '<details class="more"><summary>Drawings (' + (B.drawings || []).length + " sheets)</summary>" +
    '<p class="muted"><small>' + e(B.drawingsSource || "") + ". Click a sheet to open it full size.</small></p>" +
    '<div class="grid cols-3">' + (B.drawings || []).map(function (d) {
      return '<figure><a href="' + e(d.img) + '" target="_blank"><img src="' + e(d.img) + '" alt="' + e(d.caption) + '" loading="lazy"></a><figcaption>' + e(d.caption) + "</figcaption></figure>";
    }).join("") + "</div></details>" +
    LEED.refList();
});
