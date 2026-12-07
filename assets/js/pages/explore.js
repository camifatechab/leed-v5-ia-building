/* Explore the IA Building in 3D (in the menu as "3D Explorer"; open explore.html or explore.html?c=EAc4).
   One screen: a row of credit chips on top, Minh's 3D model in the middle and the credit panel on the right
   (only the panel scrolls). The model, the 11 credit tools and their panels are Minh's (assets/js/minh-app.js);
   this file builds the page around them in the site's style. Keys: ← → step through the credits, T / P Today / Proposed. */
LEED.ready(function (credits) {
  var P = LEED.project, e = LEED.esc;
  var app = document.getElementById("app");
  app.classList.add("explore");
  document.body.classList.add("explore-page");
  var byCode = {};
  credits.forEach(function (c) { byCode[c.code] = c; });

  app.innerHTML =
    '<div class="ex-bar"><h1>3D Explorer</h1><span class="ex-kicker">3D model by Minh</span>' +
    '<a class="ex-open" id="ex-open" href="credits.html" hidden></a>' +
    '<details class="ex-info"><summary aria-label="About this page">i</summary><div class="ex-info-pop">' +
    "<p>Pick a credit to see where it happens on the building. Switch between the building today and with our proposal, or turn single strategies on and off in the panel: the points update as you go.</p>" +
    "<p>The 3D model, the tools for all 11 credits and their numbers are Minh&rsquo;s (Rhino model of 7 Dec 2026), built from each owner&rsquo;s notes and checked against the LEED v5 Reference Guide. Where his result differs from the credit page, the credit page is the team&rsquo;s current position. Map data &copy; OpenStreetMap contributors.</p>" +
    "<p><strong>Keys:</strong> ← → next credit · T today · P proposed. Drag to orbit, click the model then scroll to zoom.</p></div></details></div>" +
    '<nav class="ex-chips" aria-label="Credits"><div class="ex-seg" id="tabs" role="tablist"></div></nav>' +
    '<div class="ex-body">' +
    '<section class="ex-model" aria-label="3D model of the IA Building"><div class="ex-viewer">' +
    '<div id="gl" class="ex-gl"></div><div class="ex-tags" id="tags"></div>' +
    '<div class="ex-float" role="group" aria-label="Show the building"><div class="seg-switch ex-modesw"><button type="button" data-mode="today" aria-pressed="false">Today</button><button type="button" data-mode="proposed" aria-pressed="true">Proposed</button></div></div>' +
    '<div class="ex-toolbar">' +
    '<button type="button" class="ex-vbtn" data-view="overview">Overview</button><button type="button" class="ex-vbtn" data-view="credit">This credit</button>' +
    '<label class="ex-vbtn ex-cut">Cut above <select id="cut"></select></label>' +
    '<button type="button" class="ex-vbtn ex-ghost" id="ghost" aria-pressed="true">Grey out the rest</button></div>' +
    '<div class="ex-legend" id="legend" hidden></div><div class="ex-banner" id="banner" hidden></div>' +
    '<div class="ex-step"><button type="button" class="ex-vbtn" data-step="-1" aria-label="Previous credit">←<span class="ex-step-l"> Previous</span></button><button type="button" class="ex-vbtn" data-step="1" aria-label="Next credit"><span class="ex-step-l">Next </span>→</button></div>' +
    '<div class="ex-loading" id="load"><div><p>Loading the IA model…</p><div class="ex-prog"><i id="prog"></i></div><small id="progt"></small></div></div>' +
    "</div></section>" +
    '<aside class="ex-panel" id="panel" aria-live="polite"></aside></div>';

  /* The page fills the window below the site header. */
  function fit() {
    var h = document.querySelector(".site-header"), bar = document.querySelector(".class-bar");
    var top = (h ? h.offsetHeight : 0) + (bar ? bar.offsetHeight : 0);
    document.documentElement.style.setProperty("--ex-top", top + "px");
  }
  fit(); window.addEventListener("resize", fit);

  var c0 = LEED.param("c");
  window.IA_START = byCode[c0] ? c0 : null;

  function fail(msg) {
    document.getElementById("load").innerHTML = '<div class="ex-fail"><p>' + msg + "</p></div>";
    app.classList.add("ex-nogl");
  }
  var gl = null;
  try { var cv = document.createElement("canvas"); gl = cv.getContext("webgl") || cv.getContext("experimental-webgl"); } catch (x) {}
  if (!window.THREE || !gl) { fail("This browser cannot show 3D (WebGL is off). The credit pages have the same information."); return; }

  /* Open-credit link, chip separators between categories, URL kept in step. */
  var open = document.getElementById("ex-open");
  document.addEventListener("ia:credit", function (ev) {
    var code = ev.detail, c = byCode[code];
    if (c) { open.href = "credit.html?c=" + encodeURIComponent(code) + "#ia"; open.textContent = "Open the " + code + " credit page →"; open.hidden = false; }
    var q = new URLSearchParams(location.search); q.set("c", code);
    history.replaceState(null, "", location.pathname + "?" + q.toString() + location.hash);
    var b = document.querySelector('#tabs [data-c="' + code + '"]');
    if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "nearest" });
  });

  var sc = document.createElement("script");
  sc.src = "assets/js/minh-app.js?v=" + (document.querySelector('script[src*="explore.js"]').src.split("v=")[1] || "");
  sc.onload = function () {
    var last = null;
    document.querySelectorAll("#tabs .tab").forEach(function (t) {
      var c = byCode[t.getAttribute("data-c")], cat = c ? c.category : null;
      if (c) t.title = c.code + " " + c.name + " · " + (c.owner || "");
      if (last && cat && cat !== last) t.parentNode.insertBefore(Object.assign(document.createElement("span"), { className: "ex-seg-sep" }), t);
      last = cat || last;
    });
    var on = document.querySelector('#tabs .tab[aria-selected="true"]');
    if (on) on.parentNode.parentNode.scrollLeft = on.offsetLeft - 40;
  };
  sc.onerror = function () { fail("The 3D model could not load. Reload the page to try again."); };
  document.body.appendChild(sc);

  function step(d) {
    var tabs = Array.prototype.slice.call(document.querySelectorAll("#tabs .tab")); if (!tabs.length) return;
    var i = tabs.findIndex(function (t) { return t.getAttribute("aria-selected") === "true"; });
    tabs[(i + d + tabs.length) % tabs.length].click();
  }
  app.querySelectorAll("[data-step]").forEach(function (b) {
    b.addEventListener("click", function () { step(+b.getAttribute("data-step")); });
  });
  document.addEventListener("keydown", function (ev) {
    var t = ev.target, tag = (t && t.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || ev.altKey || ev.ctrlKey || ev.metaKey || document.body.classList.contains("search-open")) return;
    if (t && t.closest && t.closest("#tabs")) return;   /* Minh's tabs handle their own arrows */
    if (ev.key === "ArrowRight") { ev.preventDefault(); step(1); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); step(-1); }
    else if (ev.key === "t" || ev.key === "T") { var a = app.querySelector('[data-mode="today"]'); if (a) a.click(); }
    else if (ev.key === "p" || ev.key === "P") { var b = app.querySelector('[data-mode="proposed"]'); if (b) b.click(); }
  });
});
