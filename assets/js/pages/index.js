/* Page 1: LEED v5 Guide (home). Intro text: Mary & Amelia (LEED intro & references). */
LEED.ready(function (credits) {
  var P = LEED.project, e = LEED.esc;
  var cats = Object.keys(P.categories).filter(function (k) { return P.categories[k].totalNC; });
  var byCat = {};
  credits.forEach(function (c) { (byCat[c.category] = byCat[c.category] || []).push(c); });
  var ex = 0, pr = 0, max = 0;
  credits.forEach(function (c) { var s = c.ia.score || {}; ex += s.existing || 0; pr += s.proposed || 0; max += c.points.nc || 0; });

  /* "What to look for" next to the 3D model: parts of the building linked to a credit's proposal. */
  var MODEL_NOTES = [
    { code: "EAc4", t: "Roof: room for about 40 kWp of solar panels." },
    { code: "MRc1", t: "Facade and structure: kept and reused instead of rebuilt." },
    { code: "SSc4", t: "East side: the link to the TR Building, checked for flood risk." },
    { code: "EQc3", t: "Street entrance and ramp: step-free access." }
  ];

  function card(href, title, text) {
    return '<a class="card part-card" href="' + href + '"><div class="name">' + e(title) + ' <span aria-hidden="true">→</span></div><div class="muted">' + e(text) + "</div></a>";
  }

  /* Score bar: one segment per credit, sized by its maximum points. Dark = points today, green = added by the proposal. */
  var segs = credits.map(function (c) {
    var s = c.ia.score || {}, m = c.points.nc || 0, a = s.existing || 0, b = Math.max(s.proposed || 0, a);
    return '<a class="seg" href="credit.html?c=' + e(c.code) + '#ia" style="flex-grow:' + m + '" title="' + e(c.code + " " + c.name + ": " + (s.existing == null ? "–" : s.existing) + " → " + (s.proposed == null ? "–" : s.proposed) + " of " + m + " points (" + c.owner + ")") + '">' +
      '<span class="gain" data-w="' + (m ? 100 * b / m : 0) + '"></span><span class="now" data-w="' + (m ? 100 * a / m : 0) + '"></span>' +
      '<span class="sr-only">' + e(c.code + " " + c.name + ": " + a + " to " + b + " of " + m) + "</span></a>";
  }).join("");

  document.getElementById("app").innerHTML =
    '<section class="hero"><div class="hero-text">' +
    '<p class="kicker">Green Building Rating Systems · Taiwan Tech · Fall 2026</p>' +
    "<h1>How green could the IA Building get?</h1>" +
    '<p class="lead">Ten students tested ' + credits.length + " LEED v5 credits on a real Taiwan Tech building. It earns " + ex + " of their " + max + " points today, and " + pr + " with our proposals. A partial course scorecard, not a full LEED rating.</p>" +
    '<div class="hero-ctas"><a class="btn lg" href="ia.html#scorecard">See the scorecard</a><a class="btn ghost lg" href="credits.html">Browse the ' + credits.length + " credits</a></div>" +
    '<div class="scorebar-wrap"><div class="scorebar" role="img" aria-label="IA Building: ' + ex + " points today, " + pr + " with the proposals, of " + max + ' available in these credits">' + segs + "</div>" +
    '<div class="scorebar-legend"><div><span class="v now-v" data-to="' + ex + '">' + ex + '</span><span class="l"><i class="dot now-dot"></i>today</span></div>' +
    '<div><span class="v gain-v" data-to="' + pr + '">' + pr + '</span><span class="l"><i class="dot gain-dot"></i>with our proposals</span></div>' +
    '<div><span class="v">' + max + '</span><span class="l">available in these ' + credits.length + " credits</span></div></div>" +
    '<p class="scorebar-hint"><span class="hint-wide">Each block is one credit, sized by its points. Select a block to open its credit.</span><span class="hint-narrow">Each block is one credit. See all ' + credits.length + ' in the <a href="ia.html#scorecard">scorecard</a>.</span></p></div></div>' +
    '<figure class="hero-img"><img src="assets/img/EQc3/ia-entrance-ramp.jpg" alt="Entrance and ramp of the IA Building, Taiwan Tech"></figure></section>' +

    '<section class="leed60" aria-labelledby="guide"><h2 id="guide">LEED in 60 seconds</h2>' +
    '<p class="lead-in"><strong>LEED (Leadership in Energy and Environmental Design)</strong> is the U.S. Green Building Council&rsquo;s rating system for green buildings. A building earns points credit by credit, and the total decides its certification level. This site uses ' + e(P.edition.name) + ".</p>" +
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
    "</section>" +

    '<section class="model-sec" aria-labelledby="model-h"><h2 id="model-h">Explore the IA Building in 3D</h2>' +
    '<p class="lead-sm">Minh&rsquo;s Rhino model, exterior only. Drag to turn it; click it, then scroll to zoom.</p>' +
    '<div class="model-grid"><figure class="hero-img model-fig"><img src="assets/img/IA/elev-1.jpg" alt="Elevations of the IA Building (shown when 3D is not available)"></figure>' +
    '<aside class="card model-notes"><h3 class="first">What to look for</h3><ul>' + MODEL_NOTES.map(function (n) {
      var c = LEED.get(n.code); if (!c) return "";
      return '<li><a href="credit.html?c=' + e(c.code) + '#ia">' + LEED.catBadge(c.category) + " " + e(c.code) + "</a> " + e(n.t) + "</li>";
    }).join("") + '</ul><p class="muted"><small>More credits will be marked on the model as the 3D team adds them.</small></p></aside></div></section>' +

    "<h2>Explore the site</h2>" +
    '<div class="grid cols-4 parts">' +
    card("credits.html", "Credit guide", "What each credit asks for and why it matters.") +
    card("ia.html", "IA case study", "Points today and with our proposals, with evidence and cost.") +
    card("tool.html", "Assessment tool", "Enter another building and get an estimate.") +
    card("maintain.html", "Maintain & expand", "How future classes update and add credits.") +
    "</div>" +

    "<h2>The credits in this project</h2>" +
    '<div class="table-scroll"><table><tr><th>Category</th><th class="num">Points in category (NC)</th><th>Credits we studied</th></tr>' +
    cats.map(function (k) {
      var c = P.categories[k];
      var links = (byCat[k] || []).map(function (cr) { return '<a href="credit.html?c=' + e(cr.code) + '">' + e(cr.code) + " " + e(cr.name) + "</a>"; }).join("<br>") || '<span class="muted">none this semester</span>';
      return "<tr><td>" + LEED.catBadge(k) + " " + e(c.name) + '</td><td class="num">' + c.totalNC + "</td><td>" + links + "</td></tr>";
    }).join("") + "</table></div>" +

    '<p class="muted"><small>Every page uses <a href="' + e(P.edition.url) + '" target="_blank" rel="noopener">' + e(P.edition.name) + "</a>. " + e(P.edition.note) + "</small></p>";

  /* Rotatable 3D model in its own section under the hero (keeps the drawing if 3D is unavailable). */
  if (LEED.hero3d) LEED.hero3d(document.querySelector(".model-fig"));

  /* Grow the score bar from 0 and count the numbers up (skipped if the visitor prefers reduced motion).
     Timers, not animation frames, so the final values always appear even in a background tab. */
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bars = document.querySelectorAll(".scorebar .seg span[data-w]");
  var nums = document.querySelectorAll(".scorebar-legend [data-to]");
  function finish() {
    bars.forEach(function (b) { b.style.width = b.dataset.w + "%"; });
    nums.forEach(function (el) { el.textContent = el.dataset.to; });
  }
  if (still) { finish(); }
  else {
    bars.forEach(function (b) { b.style.width = "0%"; });
    nums.forEach(function (el) { el.textContent = "0"; });
    setTimeout(function () { bars.forEach(function (b) { b.style.width = b.dataset.w + "%"; }); }, 80);
    var start = Date.now();
    var timer = setInterval(function () {
      var k = Math.min(1, (Date.now() - start) / 1200);
      nums.forEach(function (el) { el.textContent = Math.round(+el.dataset.to * k); });
      if (k >= 1) clearInterval(timer);
    }, 40);
    setTimeout(finish, 1400);
  }
});
