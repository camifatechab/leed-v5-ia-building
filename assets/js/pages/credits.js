/* Credit catalogue, grouped by category. Each card: what the credit is about in one line, and the IA result. */
LEED.ready(function (credits) {
  var P = LEED.project, e = LEED.esc, CV = LEED.classView;
  var html = "<h1>Credit guide: " + credits.length + " LEED v5 credits</h1>" +
    '<p class="lead">' + credits.length + " LEED v5 credits, each explained in plain language and applied to the IA Building. Pick one to learn how it works.</p>";
  Object.keys(P.categories).forEach(function (k) {
    var list = credits.filter(function (c) { return c.category === k; });
    if (!list.length) return;
    html += "<h2>" + LEED.catBadge(k) + " " + e(P.categories[k].name) + '</h2><div class="grid cols-3">' +
      list.map(function (c) {
        var s = c.ia.score || {};
        var result = (s.existing == null ? "not assessed" : s.existing) + " → " + (s.proposed == null ? "–" : s.proposed) + " of " + (c.points.nc == null ? "?" : c.points.nc) + " pts";
        return '<a class="card credit-card" style="--cat:' + LEED.catColor(c.category) + '" href="credit.html?c=' + e(c.code) + '">' +
          '<div><span class="code">' + e(c.code) + "</span>" + (CV ? " " + LEED.statusBadge(c.status) : "") + "</div>" +
          '<div class="name">' + e(c.name) + "</div>" +
          (c.learn && c.learn.oneLine ? '<div class="one">' + e(c.learn.oneLine) + "</div>" : "") +
          '<div class="meta"><span class="badge result" title="IA Building: points today → with the proposal">IA ' + e(result) + "</span><span>" + e(c.owner) + "</span></div>" +
          (CV && (c.openItems || []).length ? '<div class="open-count">' + c.openItems.length + " open item" + (c.openItems.length > 1 ? "s" : "") + "</div>" : "") + "</a>";
      }).join("") + "</div>";
  });
  document.getElementById("app").innerHTML = html;
});
