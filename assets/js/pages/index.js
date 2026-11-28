/* Page 1: Home. Hero with the IA scoreboard, then the LEED basics. Intro text: Mary & Amelia. */
LEED.ready(function (credits) {
  var P = LEED.project, e = LEED.esc;
  var catOrder = Object.keys(P.categories);
  var cats = catOrder.filter(function (k) { return P.categories[k].totalNC; });
  var byCat = {};
  credits.forEach(function (c) { (byCat[c.category] = byCat[c.category] || []).push(c); });
  var ex = 0, pr = 0, max = 0, mmax = 0;
  credits.forEach(function (c) {
    var s = c.ia.score || {};
    ex += s.existing || 0; pr += s.proposed || 0; max += c.points.nc || 0; mmax = Math.max(mmax, c.points.nc || 0);
  });

  function card(href, title, text) {
    return '<a class="card part-card" href="' + href + '"><div class="name">' + e(title) + ' <span aria-hidden="true">→</span></div><div class="muted">' + e(text) + "</div></a>";
  }

  /* Scoreboard: one block per credit (sorted by category), width = maximum points, one cell per point.
     Dark fill = points today, green = added by the proposal. */
  var sorted = credits.slice().sort(function (a, b) { return catOrder.indexOf(a.category) - catOrder.indexOf(b.category); });
  var items = sorted.map(function (c) {
    var s = c.ia.score || {}, m = c.points.nc || 0;
    var a = s.existing || 0, b = Math.max(s.proposed || 0, a);
    var exTxt = s.existing == null ? "–" : s.existing, prTxt = s.proposed == null ? "–" : s.proposed;
    var tip = c.code + " " + c.name + " · " + c.owner + " · " + (s.existing == null ? "not yet assessed today" : exTxt + " today") + " → " + prTxt + " with the proposal, of " + m;
    return '<li style="--m:' + m + ";--cat:" + LEED.catColor(c.category) + ";--now:" + (m ? 100 * a / m : 0) + "%;--gain:" + (m ? 100 * b / m : 0) + '%">' +
      '<a class="seg" href="credit.html?c=' + e(c.code) + '#ia" aria-label="' + e(tip) + '" data-tip="' + e(tip) + '">' +
      '<span class="seg-track"><span class="gain"></span><span class="now"></span></span>' +
      '<span class="seg-code">' + e(c.code) + '</span><span class="seg-name">' + e(c.name) + '</span><span class="seg-pts">' + exTxt + "→" + prTxt + '<span class="seg-max"> of ' + m + "</span></span></a></li>";
  }).join("");

  document.getElementById("app").innerHTML =
    '<section class="hero">' +
    '<div class="hero-text"><p class="kicker">Green Building Rating Systems · Taiwan Tech · Fall 2026</p>' +
    "<h1>IA Building scores " + ex + " LEED points today. Our proposals could take it to " + pr + ".</h1>" +
    '<p class="lead">Ten students explain ' + credits.length + " LEED v5 credits in plain language and test each one on a real NTUST building.</p>" +
    '<div class="hero-ctas"><a class="btn lg" href="ia.html#scorecard">See the IA scorecard</a><a class="btn ghost lg" href="credits.html">Browse the ' + credits.length + " credits</a></div></div>" +
    '<figure class="hero-img"><img src="assets/img/EQc3/ia-entrance-ramp.jpg" alt="Entrance and ramp of the IA Building, NTUST"></figure>' +

    '<div class="scoreboard" data-view="proposed">' +
    '<div class="score-head"><div class="score-nums">' +
    '<div><span class="v now-v" data-to="' + ex + '">' + ex + '</span><span class="l"><i class="dot now-dot"></i>today</span></div>' +
    '<div class="arrow" aria-hidden="true">→</div>' +
    '<div><span class="v gain-v" data-to="' + pr + '">' + pr + '</span><span class="l"><i class="dot gain-dot"></i>with our proposals</span></div>' +
    '<div><span class="v max-v">/ ' + max + '</span><span class="l">available in these ' + credits.length + " credits</span></div></div>" +
    '<div class="score-toggle" role="group" aria-label="Show points"><button type="button" aria-pressed="false" data-view="today">Today</button><button type="button" aria-pressed="true" data-view="proposed">With proposals</button></div></div>' +
    '<ol class="scorebar" style="--mmax:' + mmax + '" aria-label="IA Building points per credit">' + items + "</ol>" +
    '<p class="score-readout" aria-hidden="true">Each block is one credit; each cell is one point. Point at a block to see it, click to open the credit.</p></div>' +
    "</section>" +

    "<h2>Explore the site</h2>" +
    '<div class="grid cols-4 parts">' +
    card("credits.html", "Credit guide", "What each credit asks for and why it matters.") +
    card("ia.html", "IA case study", "Points today and with our proposals, with evidence and cost.") +
    card("tool.html", "Assessment tool", "Enter another building and get an estimate.") +
    card("maintain.html", "Maintain & expand", "How future classes update and add credits.") +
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

  /* ---------- Scoreboard behaviour ---------- */
  var board = document.querySelector(".scoreboard");
  var readout = board.querySelector(".score-readout");
  var defaultText = readout.textContent;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nums = board.querySelectorAll("[data-to]");

  // Fill the bar (CSS transitions do the animation) and count the numbers up.
  // Timers, not animation frames, so the final state always appears even in a background tab.
  function finish() { board.classList.add("is-in"); nums.forEach(function (el) { el.textContent = el.dataset.to; }); }
  if (still) finish();
  else {
    nums.forEach(function (el) { el.textContent = "0"; });
    setTimeout(function () { board.classList.add("is-in"); }, 80);
    var start = Date.now();
    var timer = setInterval(function () {
      var k = Math.min(1, (Date.now() - start) / 1300);
      nums.forEach(function (el) { el.textContent = Math.round(+el.dataset.to * k); });
      if (k >= 1) clearInterval(timer);
    }, 40);
    setTimeout(finish, 1600);
  }

  // Today / With proposals switch.
  board.querySelectorAll(".score-toggle button").forEach(function (b) {
    b.addEventListener("click", function () {
      board.dataset.view = b.dataset.view;
      board.querySelectorAll(".score-toggle button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    });
  });

  // Readout line: shows the block under the pointer or keyboard focus.
  function show(ev) { var s = ev.target.closest(".seg"); if (s) { readout.textContent = s.dataset.tip; readout.classList.add("on"); } }
  function hide() { readout.textContent = defaultText; readout.classList.remove("on"); }
  var bar = board.querySelector(".scorebar");
  bar.addEventListener("mouseover", show);
  bar.addEventListener("focusin", show);
  bar.addEventListener("mouseleave", hide);
  bar.addEventListener("focusout", hide);
});
