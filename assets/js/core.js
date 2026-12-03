/* Shared code for every page: loads the credit data files, draws the header/footer,
   and offers small helpers. Pages call LEED.ready(function (credits) { ... }).
   Works when index.html is opened straight from a folder (no server needed). */
window.LEED = (function () {
  var registry = {};
  /* Version tag from this script's own link (core.js?v=...), reused for the credit files so
     browsers never mix old and new copies. Change it in every .html file when you publish an update. */
  var VERSION = (function () {
    var s = document.currentScript && document.currentScript.src;
    var m = s && s.match(/[?&]v=([^&]+)/);
    return m ? m[1] : "";
  })();
  var P = window.LEED_PROJECT;

  /* [page, full label, short label used on phones] */
  var NAV = [
    ["index.html", "Home", "Home"],
    ["credits.html", "Credit guide", "Credits"],
    ["ia.html", "IA Case Study", "Case study"],
    ["tool.html", "Assessment Tool", "Tool"],
    ["maintain.html", "Maintain & Expand", "Maintain"]
  ];

  /* The cost total of a credit: a row marked isTotal wins; otherwise the last priced row named
     "Total…" (never "Subtotal"); otherwise null. Used by the credit page and the IA scorecard. */
  function costTotal(rows) {
    rows = rows || [];
    var marked = rows.filter(function (k) { return k.isTotal && k.total; });
    if (marked.length) return marked[marked.length - 1];
    var named = rows.filter(function (k) { return k.total && /^\s*(estimated |grand )?total\b/i.test(k.item || ""); });
    return named.length ? named[named.length - 1] : null;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n, d) {
    if (n == null || isNaN(n)) return "–";
    return Number(n).toLocaleString("en-US", { maximumFractionDigits: d == null ? 0 : d });
  }
  /* Class view: extra working information for team members (to-do boxes, draft status, team notes).
     Turn on with ?class=1, off with ?class=0; remembered in this browser. */
  var classView = (function () {
    var p = new URLSearchParams(location.search).get("class");
    try {
      if (p === "1") localStorage.setItem("leedClassView", "1");
      if (p === "0") localStorage.removeItem("leedClassView");
      return localStorage.getItem("leedClassView") === "1";
    } catch (e) { return p === "1"; }
  })();

  /* Sources: each distinct source on a page gets a number [n]; refList() prints them.
     File names are shown as readable labels (see SOURCE_NAMES), not raw file names. */
  var SOURCE_NAMES = [
    [/IA_Presentation\.pdf/, "LTc3 class presentation (Camila)"],
    [/Marc[ _]LTC7 IA\.pptx/, "LTc5 class presentation (Marc)"],
    [/Marc[ _]LTC7 TR\.pptx/, "LTc5 TR Building study (Marc)"],
    [/Marc\s+LTc7\/LEEDv5 credit of Ev[^ ;]*/, "LTc5 summary (Marc)"],
    [/(Yelly_)?Naphatsanan_SSc4\.pdf/, "SSc4 class presentation (Yelly)"],
    [/Yelly, IA CASE STUDY SSc4\.pdf/, "SSc4 case study summary (Yelly)"],
    [/Yelly_SSc4_Cost_QtyxRate\.xlsx/, "SSc4 cost sheet (Yelly)"],
    [/Yelly, IA_TR_Linking_Plan\.png/, "IA–TR linking plan (Yelly)"],
    [/Jens SSc6\/SSc6_Summary\.pdf/, "SSc6 summary (Jens)"],
    [/Jens_SSc6\.pdf/, "SSc6 class presentation (Jens)"],
    [/Amelia_WEp2_WEc2\.pptx/, "WEc2 class presentation (Amelia)"],
    [/LEED v5 Energy Efficiency EAp2 and EAc3\.pdf/, "EAc3 class presentation (Howard)"],
    [/Minh EAc4\+6/, "EAc4 and EAc6 class presentation (Minh)"],
    [/Su Myat_MRc1\.pdf/, "MRc1 class presentation (Mary)"],
    [/Vincent_EQc2 Revision 2\.pdf/, "EQc2 presentation, revision 2 (Vincent)"],
    [/Vincent_EQc2 Revision 1\.pdf/, "EQc2 presentation, revision 1 (Vincent)"],
    [/Vincent_EQc2\.pdf/, "EQc2 class presentation (Vincent)"],
    [/Vincent, Notes for Minh\.txt/, "EQc2 model notes (Vincent)"],
    [/Khaing Thinzar_EQc3_EQc4\.pdf/, "EQc3 class presentation (Jenifer)"],
    [/Jenifer, IA_Building_EQc3_Proposal_and_Quotation\.docx/, "EQc3 proposal and quotation (Jenifer)"],
    [/Jenifer, IA Building Accessibility & Inclusion Analysis\.xlsx/, "EQc3 accessibility check (Jenifer)"],
    [/Jenifer, IMAGES folder|photo, Jenifer/, "Site photos (Jenifer)"],
    [/Howard, D1_plan_boundaries\.png/, "Boundary plan (Howard)"],
    [/Howard, D2_credit_legend\.png/, "Boundary legend (Howard)"],
    [/(3D model\/)?IA_Model_Credit_Brief\.xlsx/, "IA 3D model brief"],
    [/LEED-DOC-INFORMATION\.docx[^;]*/, "Class credit summaries"]
  ];
  function prettySource(s) {
    var out = String(s).replace(/(^|;\s*)(deck|drive):/g, "$1").replace(/^official:\s*/, "USGBC: ");
    SOURCE_NAMES.forEach(function (m) { out = out.replace(new RegExp(m[0].source, "g"), m[1]); });
    return out.replace(/ s(\d+)/g, ", slide $1").replace(/ p(\d+)/g, ", p. $1");
  }
  var refs = [];
  function src(s) {
    if (!s || s === "TODO") return "";
    s = prettySource(s);
    var i = refs.indexOf(s);
    if (i < 0) { refs.push(s); i = refs.length - 1; }
    return '<sup class="ref" title="Source: ' + esc(s) + '">[' + (i + 1) + "]</sup>";
  }
  function refList(title) {
    if (!refs.length) return "";
    return '<details class="refs"><summary>' + esc(title || "Sources on this page") + " (" + refs.length + ")</summary><ol>" +
      refs.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") +
      "</ol></details>";
  }
  /* One fact {t, src, low, where, addresses} -> HTML */
  function fact(f) {
    if (f == null) return "";
    if (typeof f === "string") return esc(f);
    var h = esc(f.t);
    if (f.where) h += ' <span class="muted">— ' + esc(f.where) + "</span>";
    if (f.addresses) h += '<br><small class="muted">Credit requirement: ' + esc(f.addresses) + "</small>";
    if (f.low) h += ' <span class="badge low" title="Estimated, assumed or read off an image">estimated</span>';
    return h + src(f.src);
  }
  function list(items, emptyText) {
    if (!items || !items.length) return '<p class="empty">' + esc(emptyText || "Not provided yet.") + "</p>";
    return '<ul class="facts">' + items.map(function (i) { return "<li>" + fact(i) + "</li>"; }).join("") + "</ul>";
  }
  function catColor(cat) { return (P.categories[cat] || {}).color || "var(--accent)"; }
  function catBadge(cat) {
    return '<span class="badge cat" style="--cat:' + catColor(cat) + '">' + esc(cat) + "</span>";
  }
  function statusBadge(s) { return '<span class="badge ' + esc(s) + '">' + esc(s) + "</span>"; }
  function param(name) { return new URLSearchParams(location.search).get(name); }

  function chrome() {
    var here = location.pathname.split("/").pop() || "index.html";
    if (here === "credit.html") here = "credits.html";
    var nav = NAV.map(function (n) {
      return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="active" aria-current="page"' : "") + '><span class="nav-full">' + n[1] + '</span><span class="nav-short">' + n[2] + "</span></a>";
    }).join("");
    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = '<a class="skip" href="#app">Skip to content</a><div class="wrap"><a class="brand" href="index.html">LEED v5 · IA Building<span>GBRS Fall 2026</span></a><nav class="nav" aria-label="Main">' + nav + '<button type="button" class="search-btn" aria-label="Search the site (press /)" title="Search the site (press /)"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="nav-full">Search</span></button></nav></div>';
    document.body.insertBefore(header, document.body.firstChild);
    var footer = document.createElement("footer");
    footer.className = "site-footer";
    var toggle = location.pathname.split("/").pop() || "index.html";
    var q = new URLSearchParams(location.search); q.set("class", classView ? "0" : "1");
    footer.innerHTML = '<div class="wrap">' + esc(P.course) + " · Source edition: <a href=\"" + esc(P.edition.url) + '" target="_blank" rel="noopener">' + esc(P.edition.name) + "</a> (checked " + esc(P.edition.checked) + ")<br>" + esc(P.scopeNote) +
      '<br><a class="class-toggle" href="' + esc(toggle + "?" + q.toString() + location.hash) + '">' + (classView ? "Hide class working notes" : "Show class working notes") + "</a></div>";
    document.body.appendChild(footer);
    if (classView) {
      document.body.classList.add("class-view");
      var bar = document.createElement("div");
      bar.className = "class-bar";
      bar.innerHTML = '<div class="wrap">Class view is on: showing to-do boxes, draft status and team notes. <a href="' + esc(toggle + "?" + q.toString() + location.hash) + '">Turn off</a></div>';
      document.body.insertBefore(bar, header.nextSibling);
    }
  }

  function loadScript(url) {
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = url;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }

  /* Loads every credit listed in data/manifest.js, in order. A broken file never breaks the site:
     it is reported in a red banner instead. */
  function loadCredits() {
    var codes = (window.LEED_MANIFEST && window.LEED_MANIFEST.credits) || [];
    var problems = [];
    return codes.reduce(function (p, code) {
      return p.then(function () {
        return loadScript("data/credits/" + code + ".js" + (VERSION ? "?v=" + VERSION : "")).then(function (ok) {
          if (!ok) problems.push(code + ".js could not be found in data/credits/.");
          else if (!registry[code]) problems.push(code + ".js loaded but did not register (check for a typo or a missing comma; open the browser console for the line number).");
        });
      });
    }, Promise.resolve()).then(function () {
      return { credits: codes.filter(function (c) { return registry[c]; }).map(function (c) { return registry[c]; }), problems: problems };
    });
  }

  function ready(fn) {
    document.addEventListener("DOMContentLoaded", function () {
      chrome();
      loadCredits().then(function (res) {
        var main = document.querySelector("main");
        if (res.problems.length && main) {
          var b = document.createElement("div");
          b.className = "banner error";
          b.innerHTML = "<strong>Some credit files have problems:</strong><ul>" + res.problems.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
          main.insertBefore(b, main.firstChild);
        }
        fn(res.credits);
        initSearch(res.credits);
        // The page is drawn after load, so jump to #section links ourselves.
        var id = decodeURIComponent(location.hash.slice(1));
        var target = id && document.getElementById(id);
        if (target && target.tagName !== "SECTION") target.scrollIntoView();
      });
    });
  }


  /* ---------- Site search ----------
     Searches every text in the credit files (guide, IA case study, documentation) plus the page names.
     Opens with the header button or the "/" key. No server needed: the index is built in the browser. */
  var SEARCH_SKIP = { src: 1, img: 1, url: 1, code: 1, category: 1, status: 1, kind: 1, low: 1, option: 1, need: 1 };
  function initSearch(credits) {
    var btn = document.querySelector(".search-btn");
    if (!btn) return;
    var idx = [];
    function tabOf(path) {
      if (/^(team|openItems)/.test(path)) return classView ? "team" : null;
      if (/^documentation/.test(path)) return "ia";
      if (/^ia/.test(path)) return "ia";
      return "guide";
    }
    var LABEL = { guide: "What the credit is", ia: "On the IA Building", team: "Team notes" };
    credits.forEach(function (c) {
      idx.push({ c: c, tab: "guide", where: "Credit", t: c.code + " " + c.name + " · prepared by " + c.owner, title: 1 });
      (function walk(o, path) {
        if (o == null) return;
        if (typeof o === "string") {
          var tab = tabOf(path);
          if (tab && o.length > 2) idx.push({ c: c, tab: tab, where: /^documentation/.test(path) ? "Documentation" : LABEL[tab], t: o });
          return;
        }
        if (typeof o !== "object") return;
        Object.keys(o).forEach(function (k) { if (!SEARCH_SKIP[k]) walk(o[k], path ? path + "." + k : k); });
      })(c, "");
    });
    NAV.forEach(function (n) { idx.push({ page: n[0], where: "Page", t: n[1], title: 1 }); });

    var box = document.createElement("div");
    box.className = "search-overlay"; box.hidden = true;
    box.innerHTML = '<div class="search-panel" role="dialog" aria-modal="true" aria-label="Search the site">' +
      '<div class="search-top"><input type="search" placeholder="Search credits, documents, places… (e.g. flood, EV, daylight)" aria-label="Search text" autocomplete="off">' +
      '<button type="button" class="btn ghost sm search-close">Close</button></div><div class="search-results" aria-live="polite"></div>' +
      '<p class="search-help muted">Tip: type two words to narrow it down. Press Esc to close.</p></div>';
    document.body.appendChild(box);
    var input = box.querySelector("input"), out = box.querySelector(".search-results");
    function open() { box.hidden = false; document.body.classList.add("search-open"); input.focus(); input.select(); run(); }
    function close() { box.hidden = true; document.body.classList.remove("search-open"); btn.focus(); }
    btn.addEventListener("click", open);
    box.querySelector(".search-close").addEventListener("click", close);
    box.addEventListener("click", function (ev) { if (ev.target === box) close(); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !box.hidden) close();
      else if (ev.key === "/" && box.hidden && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) { ev.preventDefault(); open(); }
    });
    function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
    function snippet(t, words) {
      var low = norm(t), i = low.indexOf(words[0]), start = Math.max(0, i - 60);
      var s = (start ? "…" : "") + t.slice(start, start + 220) + (t.length > start + 220 ? "…" : "");
      var h = esc(s);
      words.forEach(function (w) {
        if (w.length < 2) return;
        h = h.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
      });
      return h;
    }
    function run() {
      var q = norm(input.value.trim());
      if (q.length < 2) { out.innerHTML = '<p class="muted">Type at least 2 letters.</p>'; return; }
      var words = q.split(/\s+/).filter(Boolean);
      var hits = idx.filter(function (x) { var t = norm(x.t); return words.every(function (w) { return t.indexOf(w) >= 0; }); });
      var RANK = { Credit: 0, Page: 0, "What the credit is": 1, "On the IA Building": 2, Documentation: 3, "Team notes": 4 };
      hits.forEach(function (x, k) { x.k = k; });
      hits.sort(function (a, b) { return (RANK[a.where] - RANK[b.where]) || (a.k - b.k); });
      if (!hits.length) { out.innerHTML = '<p class="muted">Nothing found for “' + esc(input.value) + '”.</p>'; return; }
      var groups = [], byKey = {};
      hits.forEach(function (x) {
        var key = x.page || x.c.code;
        if (!byKey[key]) { byKey[key] = { x: x, items: [] }; groups.push(byKey[key]); }
        var g = byKey[key];
        if (g.items.length < 4 && !g.items.some(function (y) { return y.t === x.t; })) g.items.push(x);
        g.n = (g.n || 0) + 1;
      });
      out.innerHTML = '<p class="muted search-count">' + hits.length + " match" + (hits.length > 1 ? "es" : "") + " in " + groups.length + " place" + (groups.length > 1 ? "s" : "") + "</p>" +
        groups.slice(0, 15).map(function (g) {
          if (g.x.page) return '<div class="search-group"><a class="search-head" href="' + esc(g.x.page) + '">' + esc(g.x.t) + ' <span class="muted">· page</span></a></div>';
          var c = g.x.c;
          return '<div class="search-group"><a class="search-head" href="credit.html?c=' + esc(c.code) + '">' + catBadge(c.category) + " " + esc(c.code + " " + c.name) + "</a><ul>" +
            g.items.filter(function (x) { return !x.title; }).map(function (x) {
              return '<li><a href="credit.html?c=' + esc(c.code) + "#" + x.tab + '"><span class="search-where">' + esc(x.where) + "</span> " + snippet(x.t, words) + "</a></li>";
            }).join("") + (g.n > 4 ? '<li class="muted">+ ' + (g.n - g.items.length) + " more in this credit</li>" : "") + "</ul></div>";
        }).join("");
    }
    out.addEventListener("click", function (ev) { if (ev.target.closest("a")) { box.hidden = true; document.body.classList.remove("search-open"); } });
    var timer;
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 120); });
  }

  function registerCredit(c) {
    if (!c || !c.code) { console.error("registerCredit called without a code", c); return; }
    registry[c.code] = c;
  }

  return {
    registerCredit: registerCredit, ready: ready, get: function (code) { return registry[code]; },
    classView: classView, refList: refList, prettySource: prettySource,
    esc: esc, fmt: fmt, src: src, fact: fact, list: list, catColor: catColor, catBadge: catBadge,
    statusBadge: statusBadge, param: param, project: P, costTotal: costTotal
  };
})();
