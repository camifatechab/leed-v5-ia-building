/* Page 4: maintenance and expansion guide for future classes. */
LEED.ready(function (credits) {
  var CV = LEED.classView;
  var P = LEED.project, e = LEED.esc;
  document.getElementById("app").innerHTML =
    "<h1>Maintain &amp; expand this website</h1>" +
    '<p class="lead">For future GBRS classes. Always review the latest official USGBC requirements before updating content or adding credits.</p>' +
    '<nav class="toc" aria-label="On this page"><ol><li><a href="#open">Open the site</a></li><li><a href="#files">How the files are organised</a></li><li><a href="#edit">Edit a credit</a></li><li><a href="#add">Add a credit or category</a></li><li><a href="#revise">When USGBC releases a revision</a></li><li><a href="#model">The 3D model</a></li><li><a href="#tool">Score Estimator rules</a></li><li><a href="#credits">Credits on the site now</a></li><li><a href="#team">Team</a></li><li><a href="#refs">References</a></li></ol></nav>' +

    "<h2 id=\"open\">1. Open the site</h2>" +
    "<p>Double-click <code>index.html</code>. No installation and no internet connection are needed. It works in Chrome, Edge, Firefox and Safari. The 3D Explorer then uses the offline copy of the model (<code>assets/models/ia-model.glb.js</code>).</p>" +

    "<h2 id=\"files\">2. How the files are organised</h2>" +
    "<pre>website/\n" +
    "  index.html  credits.html  credit.html  ia.html  explore.html  tool.html  maintain.html   ← pages (rarely edited)\n" +
    "  assets/css/style.css        ← colours, fonts, layout for every page (explore.css: 3D Explorer only)\n" +
    "  assets/js/core.js           ← loads the data, header/footer, helpers\n" +
    "  assets/js/pages/*.js        ← one script per page (credit.js is the shared credit template)\n" +
    "  assets/js/minh-app.js       ← Minh's 3D model and its 11 credit tools (3D Explorer)\n" +
    "  assets/vendor/              ← three.js r128, the 3D library (do not edit)\n" +
    "  assets/img/&lt;CODE&gt;/          ← images for each credit\n" +
    "  assets/models/              ← 3D model (ia-model.glb, plus ia-model.glb.js for double-click opening)\n" +
    "  data/project.js             ← LEED edition, categories, levels, IA Building facts, team\n" +
    "  data/manifest.js            ← which credits are shown, in order\n" +
    "  data/credits/&lt;CODE&gt;.js       ← ONE FILE PER CREDIT: content, IA assessment, tool rules\n" +
    "  data/credits/_TEMPLATE.js   ← copy this to add a credit</pre>" +
    "<p>All content lives in <code>data/</code>. Pages never contain credit text, so one template draws every credit the same way.</p>" +

    "<p>Also in the folder: <code>README.md</code> (what the site is), <code>HOW TO OPEN.txt</code> (opening it by double-click) and <code>CHANGELOG.md</code> (what changed, by date).</p>" +
    "<h2 id=\"edit\">3. Edit a credit</h2><ol>" +
    "<li>Open <code>data/credits/&lt;CODE&gt;.js</code> in any text editor (VS Code recommended: it highlights mistakes).</li>" +
    "<li>Each fact is <code>{ \"t\": \"text\", \"src\": \"source\" }</code>. Add <code>\"low\": true</code> when a value is uncertain.</li>" +
    "<li>Update <code>ia.score</code> (existing / proposed points) and <code>ia.costs</code> (quantity, unit rate, total, source).</li>" +
    "<li><code>learn</code> holds the plain-language part: one-line summary (shown in the credit list), a short explanation under “Why it matters”, how to earn points and the short IA story. The official intent, point ranges and LEED v5 impact areas go in <code>official</code>, copied as written in the Reference Guide. Keep it short and jargon-free; detailed notes go in <code>requirements</code>, <code>options</code> and <code>ia</code>.</li>" +
    "<li>Update <code>openItems</code>: the list shown in the \"What's still needed\" box at the top of the page. Remove an item once it is resolved; an empty list shows \"Nothing open\". Update the date in <code>data/project.js → openItemsUpdated</code>.</li>" +
    "<li>Change <code>status</code> from <code>draft</code> to <code>reviewed</code> or <code>final</code>.</li>" +
    "<li>Reload the page. If the file has a typo, a red banner names the file; press F12 → Console for the line number.</li><li>After every edit, check three places: the credit page (both tabs), the IA scorecard row and totals, and the Score Estimator with the IA sample.</li></ol>" +

    "<h3>Class view</h3><p>Add <code>?class=1</code> to any address (or use \"Show class working notes\" in the footer) to see the team's working information: the \"What's still needed\" box, draft status and team notes. <code>?class=0</code> turns it off. Visitors never see these unless they turn class view on.</p>" +
    "<h2 id=\"add\">4. Add a new credit or category</h2><ol>" +
    "<li>Copy <code>data/credits/_TEMPLATE.js</code> to <code>data/credits/&lt;CODE&gt;.js</code> and fill it in.</li>" +
    "<li>Add <code>\"&lt;CODE&gt;\"</code> to the list in <code>data/manifest.js</code>.</li>" +
    "<li>A new category only needs one line in <code>data/project.js → categories</code> (and a colour in <code>style.css</code>).</li>" +
    "<li>The credit list, IA scorecard and Score Estimator pick it up automatically.</li></ol>" +

    "<h2 id=\"revise\">5. When USGBC releases a revision</h2><ol>" +
    "<li>Update <code>data/project.js → edition</code> (name, link, date checked).</li>" +
    "<li>For each credit, compare intent, requirements, options and points with the new text; update the credit file and its <code>source.section</code>.</li>" +
    "<li>Update the tool rules in <code>tool.evaluate</code> if thresholds changed. Test with the IA sample.</li>" +
    "<li>Record what changed and when in <code>CHANGELOG.md</code>.</li>" +
    "<li>Change the version tag <code>?v=…</code> on every script and stylesheet link in the seven <code>.html</code> files (search and replace), so visitors' browsers load the new files instead of old cached copies.</li></ol>" +
    "<p>Current edition: <strong>" + e(P.edition.name) + "</strong> (checked " + e(P.edition.checked) + ").</p>" +

    '<h2 id="model">6. The 3D model</h2>' +
    "<p>The <a href=\"explore.html\">3D Explorer</a> page runs Minh's interactive model: <code>assets/js/minh-app.js</code> (his <code>app.js</code> of 7 Dec 2026, with three.js in <code>assets/vendor/</code>). It holds the 3D scene and the tool for every credit (strategies, switches, scores). " +
    "The page around it is <code>assets/js/pages/explore.js</code>, and <code>assets/css/explore.css</code> gives his panels the site's look. The building is <code>assets/models/ia-model.glb</code> (plus <code>ia-model.glb.js</code> for double-click opening); every part keeps its Rhino layer name. " +
    "To update: take Minh's new <code>site/app.js</code> from his Drive folder (3D model › interactive model), re-apply the few site changes marked <code>/* SITE</code> in the current file, and replace both model files (see the note at the top of <code>minh-app.js</code>).</p>" +
    "<p>The older Rhino export (<code>assets/models/ia-building.glb.js</code>, viewer <code>assets/js/hero3d.js</code>) is no longer shown on the home page; it is kept in case it is needed again.</p>" +

    "<h2 id=\"tool\">7. Score Estimator rules</h2>" +
    "<p>Each credit file has a <code>tool</code> block: <code>inputs</code> (questions with labels and units), <code>sample</code> (IA values for the sample button) and <code>evaluate(v, ctx)</code>, which returns <code>{ points, notes, flags }</code>. " +
    "Return <code>points: null</code> when there is not enough information. Use <code>flags</code> for uncertainty and assumptions, so users can see why a result is provisional.</p>" +

    "<h2 id=\"credits\">8. Credits on the site now</h2>" +
    '<div class="table-scroll"><table><tr><th>Credit</th><th>Owner</th>' + (CV ? "<th>Status</th>" : "") + "<th>File</th></tr>" +
    credits.map(function (c) {
      return '<tr><td><a href="credit.html?c=' + e(c.code) + '">' + e(c.code) + " " + e(c.name) + "</a></td><td>" + e(c.owner) + "</td>" + (CV ? "<td>" + LEED.statusBadge(c.status) + "</td>" : "") + "<td><code>data/credits/" + e(c.code) + ".js</code></td></tr>";
    }).join("") + "</table></div>" +

    "<h2 id=\"team\">9. Team (Fall 2026)</h2>" +
    '<div class="table-scroll"><table><tr><th>Role</th><th>Who</th></tr>' +
    P.team.filter(function (t) { return t.who && t.who !== "(open)"; }).map(function (t) { return "<tr><td>" + e(t.role) + "</td><td>" + e(t.who) + "</td></tr>"; }).join("") + "</table></div>" +

    "<h2 id=\"refs\">10. References</h2>" +
    '<p>Rating system used on every page: <a href="' + e(P.edition.url) + '" target="_blank" rel="noopener">' + e(P.edition.name) + "</a>. " + e(P.edition.note) + "</p>" +
    '<ul class="facts refs">' + credits.map(function (c) {
      var src = c.source || {};
      return "<li><strong>" + e(c.code) + " " + e(c.name) + "</strong>: " + e(src.edition || "") + (src.section ? ", " + e(String(src.section).replace(/\.+$/, "")) : "") +
        ((src.references || []).length ? ". Also: " + src.references.map(e).join("; ") : "") + "</li>";
    }).join("") + "</ul>";
});
