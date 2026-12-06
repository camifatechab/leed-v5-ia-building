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
    ["explore.html", "3D Explorer", "3D"],
    ["tool.html", "Score Estimator", "Estimator"],
    ["maintain.html", "For next year", "Next year", "secondary"]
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
      var cls = (n[3] === "secondary" ? "nav-secondary" : "") + (n[0] === here ? " active" : "");
      return '<a href="' + n[0] + '"' + (cls.trim() ? ' class="' + cls.trim() + '"' : "") + (n[0] === here ? ' aria-current="page"' : "") + (n[3] === "secondary" ? ' title="Maintain and expand: how next year’s class updates this site"' : "") + '><span class="nav-full">' + n[1] + '</span><span class="nav-short">' + n[2] + "</span></a>";
    }).join("");
    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = '<a class="skip" href="#app">Skip to content</a><div class="wrap"><a class="brand" href="index.html">LEED v5 · IA Building<span>GBRS Fall 2026</span></a><nav class="nav" aria-label="Main">' + nav + '</nav></div>';
    document.body.insertBefore(header, document.body.firstChild);
    var footer = document.createElement("footer");
    footer.className = "site-footer";
    var toggle = location.pathname.split("/").pop() || "index.html";
    var q = new URLSearchParams(location.search); q.set("class", classView ? "0" : "1");
    footer.innerHTML = '<div class="wrap">' + esc(P.course) + " · Source edition: <a href=\"" + esc(P.edition.url) + '" target="_blank" rel="noopener">' + esc(P.edition.name) + "</a> (checked " + esc(P.edition.checked) + ")<br>" + esc(P.scopeNote) +
      '<br><a class="class-toggle" href="' + esc(toggle + "?" + q.toString() + location.hash) + '">' + (classView ? "Hide class working notes" : "Show class working notes") + "</a></div>";
    document.body.appendChild(footer);
    /* Back to top: appears after one screen of scrolling. */
    var top = document.createElement("button");
    top.type = "button"; top.className = "to-top"; top.hidden = true;
    top.setAttribute("aria-label", "Back to top"); top.innerHTML = "↑";
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    document.body.appendChild(top);
    window.addEventListener("scroll", function () { top.hidden = window.scrollY < window.innerHeight; }, { passive: true });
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
        // The page is drawn after load, so jump to #section links ourselves.
        var id = decodeURIComponent(location.hash.slice(1));
        var target = id && document.getElementById(id);
        if (target && target.tagName !== "SECTION") target.scrollIntoView();
      });
    });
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
