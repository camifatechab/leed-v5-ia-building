/* Page 1: LEED v5 Guide (home). Intro text: Mary & Amelia (LEED intro & references). */
LEED.ready(function (credits) {
  var P = LEED.project, e = LEED.esc;
  var cats = Object.keys(P.categories).filter(function (k) { return P.categories[k].totalNC; });
  var byCat = {};
  credits.forEach(function (c) { (byCat[c.category] = byCat[c.category] || []).push(c); });
  var ex = 0, pr = 0, max = 0;
  credits.forEach(function (c) { var s = c.ia.score || {}; ex += s.existing || 0; pr += s.proposed || 0; max += c.points.nc || 0; });

  function card(href, icon, title, text) {
    return '<a class="card part-card" href="' + href + '"><div class="part-icon" aria-hidden="true">' + icon + '</div><div class="name">' + e(title) + '</div><div class="muted">' + e(text) + "</div></a>";
  }

  document.getElementById("app").innerHTML =
    '<section class="hero"><div class="hero-text">' +
    "<h1>Learn LEED v5 through one real building</h1>" +
    '<p class="lead">LEED is the world\'s most used green building rating system. Our class took ' + credits.length + " of its credits, explained each one in plain language, and tested them on NTUST's IA Building.</p>" +
    '<div class="stats"><div class="stat"><div class="v">' + credits.length + '</div><div class="l">credits explained</div></div>' +
    '<div class="stat"><div class="v">' + ex + " → " + pr + '</div><div class="l">IA points today → with our proposals (of ' + max + ")</div></div>" +
    '<div class="stat"><div class="v">10</div><div class="l">students, Fall 2026</div></div></div></div>' +
    '<figure class="hero-img"><img src="assets/img/EQc3/ia-entrance-ramp.jpg" alt="Entrance of the IA Building, NTUST"><figcaption>IA Building entrance, NTUST campus</figcaption></figure></section>' +

    '<div class="grid cols-4 parts">' +
    card("credits.html", "1", "Credit guide", "What each credit asks for and why it matters.") +
    card("ia.html", "2", "IA case study", "Points today and with our proposals, with evidence and cost.") +
    card("tool.html", "3", "Assessment tool", "Enter another building and get an estimate.") +
    card("maintain.html", "4", "Maintain & expand", "How future classes update and add credits.") +
    "</div>" +

    "<h2>How LEED works</h2>" +
    '<div class="grid cols-2">' +
    '<div class="card"><ul class="facts">' +
    "<li><strong>Prerequisites</strong> are must-dos. They earn no points, but a project that misses one cannot be certified.</li>" +
    "<li><strong>Credits</strong> are optional and earn points. Most have several options, and the points from options add up to a cap.</li>" +
    "<li><strong>Categories</strong> group credits by topic, such as water or energy.</li>" +
    "<li>All credits together are worth <strong>" + P.totalPoints + " points</strong>. The total decides the certification level.</li>" +
    "<li><strong>New Construction (NC)</strong> covers a whole new or fully renovated building; <strong>Core and Shell (C&amp;S)</strong> covers only the base building, with tenants fitting out the inside. Some credits give different points for each.</li>" +
    "</ul></div>" +
    '<div class="card"><h3 class="first">Certification levels</h3><div class="levels">' +
    P.levels.map(function (l, i) { var n = P.levels[i + 1]; return '<div class="level"><div class="v">' + l.min + (n ? "–" + (n.min - 1) : "+") + '</div><div class="l">' + e(l.name) + "</div></div>"; }).join("") +
    '</div><p class="muted"><small>Points out of ' + P.totalPoints + ". LEED v5 Platinum (NC) also requires " + P.platinumNC.map(e).join("; ") + ".</small></p></div></div>" +

    "<h2>The credits in this project</h2>" +
    '<div class="table-scroll"><table><tr><th>Category</th><th class="num">Points in category (NC)</th><th>Credits we studied</th></tr>' +
    cats.map(function (k) {
      var c = P.categories[k];
      var links = (byCat[k] || []).map(function (cr) { return '<a href="credit.html?c=' + e(cr.code) + '">' + e(cr.code) + " " + e(cr.name) + "</a>"; }).join("<br>") || '<span class="muted">none this semester</span>';
      return "<tr><td>" + LEED.catBadge(k) + " " + e(c.name) + '</td><td class="num">' + c.totalNC + "</td><td>" + links + "</td></tr>";
    }).join("") + "</table></div>" +

    '<p class="muted"><small>Every page uses <a href="' + e(P.edition.url) + '" target="_blank" rel="noopener">' + e(P.edition.name) + "</a>. " + e(P.edition.note) + "</small></p>";
});
