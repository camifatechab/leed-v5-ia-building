/* Explore the IA Building in 3D (demo page, not linked from the menu; open explore.html or explore.html?c=EAc4).
   One screen: a row of credit chips on top, Minh's 3D model in the middle (assets/js/minh-model.js) with a
   floating Today / Proposed switch, and the credit panel on the right (only the panel scrolls).
   Keys: ← → step through the credits, T / P switch Today / Proposed. */
LEED.ready(function (credits) {
  var P = LEED.project, e = LEED.esc;
  var app = document.getElementById("app");
  app.classList.add("explore");
  document.body.classList.add("explore-page");
  var byCode = {}, order = [];
  Object.keys(P.categories).forEach(function (k) {
    credits.forEach(function (c) { if (c.category === k) { byCode[c.code] = c; order.push(c.code); } });
  });

  function num(v) { return v == null ? "–" : v; }

  /* One segmented control: codes in their category colour, a thin divider between categories. */
  var lastCat = null;
  var chips = order.map(function (code) {
    var c = byCode[code], s = (c.ia && c.ia.score) || {};
    var sep = lastCat && lastCat !== c.category ? '<span class="ex-seg-sep" aria-hidden="true"></span>' : "";
    lastCat = c.category;
    return sep + '<button type="button" class="ex-chip" data-code="' + e(code) + '" aria-pressed="false" style="--cat:' + LEED.catColor(c.category) + '" title="' + e(code + " " + c.name + ": " + num(s.existing) + " today → " + num(s.proposed) + " proposed, of " + num(c.points && c.points.nc)) + '">' + e(code) + "</button>";
  }).join("");

  app.innerHTML =
    '<div class="ex-bar"><h1>Explore in 3D</h1><span class="ex-kicker">Demo · 3D model by Minh</span>' +
    '<details class="ex-info"><summary aria-label="About this page">i</summary><div class="ex-info-pop">' +
    "<p>Pick a credit to see where it happens on the building, then switch between the building today and with our proposal.</p>" +
    '<p>The 3D model is Minh&rsquo;s Rhino model of the IA Building, with his EAc4 / EAc6 calculator and Jenifer&rsquo;s EQc3 strategies (<a href="https://lycongminh197.github.io/ia-energy-model" target="_blank" rel="noopener">Minh&rsquo;s first version</a>). Credits still waiting for input show the parts of the model they concern; a few markers (bus stop, garage, flood level) are schematic, not surveyed.</p>' +
    "<p><strong>Keys:</strong> ← → next credit · T today · P proposed. Drag to orbit, click the model then scroll to zoom.</p></div></details></div>" +
    '<nav class="ex-chips" aria-label="Credits"><div class="ex-seg">' + chips + "</div></nav>" +
    '<div class="ex-body">' +
    '<section class="ex-model" aria-label="3D model of the IA Building"><div id="ex-stage" class="ex-stage"></div>' +
    '<div class="ex-float" role="group" aria-label="Show the building"><div class="seg-switch ex-modesw"><button type="button" data-mode="today" aria-pressed="false">Today</button><button type="button" data-mode="proposed" aria-pressed="true">Proposed</button></div>' +
    '<span class="ex-custom" hidden>Custom scenario</span></div>' +
    '<div class="ex-step"><button type="button" class="ex-vbtn" data-step="-1" aria-label="Previous credit">←<span class="ex-step-l"> Previous</span></button><button type="button" class="ex-vbtn" data-step="1" aria-label="Next credit"><span class="ex-step-l">Next </span>→</button></div>' +
    "</section>" +
    '<aside class="ex-panel" id="ex-panel" aria-live="polite"></aside></div>';

  var panel = document.getElementById("ex-panel");
  var stage = document.getElementById("ex-stage");
  var has3d = IAModel.mount(stage);
  var current = null, mode = LEED.param("mode") === "today" ? "today" : "proposed";

  /* The page fills the window below the site header. */
  function fit() {
    var h = document.querySelector(".site-header"), bar = document.querySelector(".class-bar");
    var top = (h ? h.offsetHeight : 0) + (bar ? bar.offsetHeight : 0);
    document.documentElement.style.setProperty("--ex-top", top + "px");
  }
  fit(); window.addEventListener("resize", fit);

  /* The orbit hint shows on the first visit only, then fades. */
  var hint = stage.querySelector(".ex-hint");
  if (hint) {
    var seen = false; try { seen = localStorage.getItem("exHintSeen") === "1"; } catch (x) {}
    if (seen) hint.classList.add("gone");
    else {
      var hide = function () { hint.classList.add("gone"); try { localStorage.setItem("exHintSeen", "1"); } catch (x) {} };
      setTimeout(hide, 7000); stage.addEventListener("pointerdown", hide, { once: true });
    }
  }

  function intro() {
    panel.innerHTML = '<div class="ex-p-head"><h2 class="ex-title">Choose a credit</h2></div><div class="ex-p-body">' +
      "<p>Click one of the " + credits.length + " credits above. The model turns to the part of the building it concerns and the points appear here.</p>" +
      '<p class="muted"><small>Tip: use ← → to step through all of them.</small></p></div>';
  }

  /* Minh's long EAc4 / EAc6 panel: keep the score on top, fold each control group into a section. */
  function foldMinh(root) {
    var mm = root && root.querySelector(".mm"); if (!mm) return;
    var kids = Array.prototype.slice.call(mm.children), first = true, swGroup = null;
    kids.forEach(function (k) {
      if (k.classList.contains("mm-field")) {
        var lab = k.querySelector(".mm-label");
        var d = document.createElement("details"); d.className = "ex-sec"; if (first) d.open = true; first = false;
        var s = document.createElement("summary");
        s.innerHTML = '<span class="ex-sec-t">' + e(lab ? lab.firstChild.textContent.trim() : "Settings") + "</span>";
        var val = lab && lab.querySelector("output, .mm-val");
        if (val) { var v = document.createElement("span"); v.className = "ex-sec-v"; v.setAttribute("data-mirror", "1"); s.appendChild(v); d._val = val; d._mirror = v; }
        d.appendChild(s); mm.insertBefore(d, k); d.appendChild(k);
        swGroup = null;
      } else if (k.classList.contains("mm-row")) {
        if (!swGroup) {
          swGroup = document.createElement("details"); swGroup.className = "ex-sec";
          swGroup.innerHTML = "<summary><span class=\"ex-sec-t\">" + (panelCode() === "EAc6" ? "Options 2–4 and power cut" : "Display") + "</span></summary>";
          mm.insertBefore(swGroup, k);
        }
        swGroup.appendChild(k);
      } else swGroup = null;
    });
    mirror();
  }
  function panelCode() { return current; }
  function mirror() {
    panel.querySelectorAll("details.ex-sec").forEach(function (d) { if (d._val) d._mirror.textContent = d._val.textContent; });
  }

  function showPanel(c) {
    var s = (c.ia && c.ia.score) || {};
    var energy = c.code === "EAc4" || c.code === "EAc6", tool = IAModel.hasTool(c.code);
    var i = order.indexOf(c.code);
    panel.innerHTML =
      '<div class="ex-p-head">' +
      '<div class="ex-p-top">' + LEED.catBadge(c.category) + ' <span class="muted ex-owner">' + e(c.owner || "") + '</span><span class="ex-count muted">' + (i + 1) + " of " + order.length + "</span></div>" +
      '<h2 class="ex-title">' + e(c.code) + " · " + e(c.name) + "</h2>" +
      '<div class="ex-score-row"><div class="ex-score" aria-label="Points: ' + num(s.existing) + " today, " + num(s.proposed) + " proposed, of " + num(c.points.nc) + '">' +
      '<div><small>Today</small><b>' + num(s.existing) + '</b></div><span class="ex-arrow" aria-hidden="true">→</span>' +
      '<div class="prop"><small>Proposed</small><b>' + num(s.proposed) + '</b></div><div class="max"><small>of</small><b>' + num(c.points.nc) + "</b></div></div>" +
      '<a class="ex-open" href="credit.html?c=' + encodeURIComponent(c.code) + '#ia">Open credit page →</a></div></div>' +
      '<div class="ex-p-body">' +
      (s.change ? '<p class="ex-change">' + e(s.change) + "</p>" : "") +
      '<p class="ex-what"><strong>In the model:</strong> ' + e(IAModel.describe(c.code)) + "</p>" +
      (c.code === "SSc6" ? '<div class="ex-extra"><div class="mm-row"><div class="mm-txt"><b>Night</b><span class="mm-help">Show the lights after dark.</span></div><button type="button" class="mm-switch" role="switch" data-ex="night" aria-label="Night"></button></div></div>' : "") +
      (c.code === "MRc1" ? '<p class="ex-note muted"><small>Today = existing building; Proposed = what is retained and reused.</small></p>' : "") +
      (tool ? '<div id="ex-minh" class="ex-minh"><p class="ex-minh-h">' + (energy ? "Minh&rsquo;s calculator" : "Jenifer&rsquo;s strategies, in Minh&rsquo;s model") + "</p></div>" : "") +
      "</div>";

    var night = panel.querySelector('[data-ex="night"]');
    if (night) night.addEventListener("click", function () { IAModel.set("night", !IAModel.get("night")); syncControls(); });
    if (tool) {
      var holder = document.createElement("div");
      document.getElementById("ex-minh").appendChild(holder);
      IAModel.renderPanel(c.code, holder);
      foldMinh(holder);
    } else IAModel.renderPanel(null, null);
  }

  function syncControls() {
    var m = mode;
    if (current && IAModel.hasTool(current)) m = IAModel.energyMode();
    app.querySelectorAll(".ex-float [data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === m)); });
    app.querySelector(".ex-custom").hidden = !current || !!m;
    app.querySelector(".ex-float").hidden = !current;
    var night = panel.querySelector('[data-ex="night"]');
    if (night) night.setAttribute("aria-checked", String(!!IAModel.get("night")));
    mirror();
  }

  function apply() {
    IAModel.highlight(current, mode);
    syncControls();
    var q = new URLSearchParams(location.search);
    if (current) q.set("c", current); else q.delete("c");
    if (mode === "today") q.set("mode", "today"); else q.delete("mode");
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q.toString() : "") + location.hash);
  }

  function select(code) {
    current = byCode[code] ? code : null;
    app.querySelectorAll(".ex-chip").forEach(function (b) {
      var on = b.getAttribute("data-code") === current;
      b.setAttribute("aria-pressed", String(on));
      if (on && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    if (current) showPanel(byCode[current]); else { IAModel.renderPanel(null, null); intro(); }
    panel.scrollTop = 0;
    apply();
  }
  function step(d) {
    var i = order.indexOf(current), n = order.length;
    select(order[i < 0 ? (d > 0 ? 0 : n - 1) : (i + d + n) % n]);
  }
  function setMode(m) {
    mode = m;
    if ((current === "EAc4" || current === "EAc6") && IAModel.energyMode() !== m) {
      // Minh's panel: Today = his Baseline preset, Proposed = strategy B
      var pre = panel.querySelector('[data-mm-group="preset"][data-v="' + (m === "today" ? "base" : "b") + '"]');
      if (pre) pre.click();
    }
    apply();
  }

  IAModel.onChange(syncControls);
  app.querySelector(".ex-chips").addEventListener("click", function (ev) {
    var b = ev.target.closest(".ex-chip"); if (b) select(b.getAttribute("data-code"));
  });
  app.querySelectorAll(".ex-float [data-mode]").forEach(function (b) {
    b.addEventListener("click", function () { setMode(b.getAttribute("data-mode")); });
  });
  app.querySelectorAll("[data-step]").forEach(function (b) {
    b.addEventListener("click", function () { step(+b.getAttribute("data-step")); });
  });
  document.addEventListener("keydown", function (ev) {
    var t = ev.target, tag = (t && t.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || ev.altKey || ev.ctrlKey || ev.metaKey || document.body.classList.contains("search-open")) return;
    if (ev.key === "ArrowRight") { ev.preventDefault(); step(1); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); step(-1); }
    else if ((ev.key === "t" || ev.key === "T") && current) setMode("today");
    else if ((ev.key === "p" || ev.key === "P") && current) setMode("proposed");
  });

  select(LEED.param("c"));
  if (!has3d) app.classList.add("ex-no3d");
});
