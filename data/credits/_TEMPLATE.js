/* TEMPLATE for a new credit. Copy this file to data/credits/<CODE>.js (e.g. EAc1.js),
   fill it in, then add "<CODE>" to data/manifest.js.
   Every fact is { "t": "text", "src": "where it came from", "low": true if uncertain }.
   Keep "src" filled in: the site shows it next to each fact. */
LEED.registerCredit({
  "code": "XXc0",
  "name": "Official credit name",
  "category": "EA",                 // one of IP, LT, SS, WE, EA, MR, EQ (see data/project.js)
  "owner": "Your name",
  "status": "draft",                // draft | reviewed | final
  "points": { "nc": 0, "cs": 0 },   // maximum points, New Construction and Core and Shell
  "official": {                     // shown first on the credit page, copied as written in the Reference Guide
    "range": "New Construction (1–2 points) · Core and Shell (1–2 points)",
    "intent": "Official intent text.",
    "impactLead": "XXc0 directly supports this LEED v5 impact area:",
    "impacts": [ { "area": "Decarbonization", "t": "How the credit supports it." } ],
    "src": "LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/...",
    "section": "Category > Credit, page"
  },
  "officialOptions": [ { "name": "Option 1. ...", "points": "1-2" } ],
  // Plain-language block shown first on the credit page. Short sentences, no unexplained abbreviations.
  "learn": {
    "oneLine": "What the credit asks for, in one sentence.",
    "why": "Why it matters, in one or two sentences.",
    "howPoints": [ { "name": "Option 1", "what": "What you do, in plain words.", "points": "1-2" } ],
    "cap": "How options combine, and the maximum.",
    "terms": [ { "term": "Term", "def": "Short definition." } ],
    "story": "Three sentences on the IA Building: today, what we propose, points and cost."
  },
  "intent": { "t": "What the credit is for, in plain English.", "src": "official: ..." },
  "requirements": [ { "t": "Requirement summary", "src": "official: ..." } ],
  "options": [],
  "v4v5": null,
  "ia": {
    "existing":   [ { "t": "Existing condition at the IA Building", "src": "photo / plan / site visit" } ],
    "locations":  [ { "t": "What", "where": "Floor / room / facade", "src": "..." } ],
    "proposals":  [ { "t": "Proposed improvement", "addresses": "Which requirement it meets", "src": "..." } ],
    "score":      { "existing": null, "proposed": null, "note": "How the points were estimated" },
    "evidence":   [],
    "costs":      [ { "item": "Item", "quantity": "120 m²", "unit_rate": "NT$1,500/m²", "total": "NT$180,000", "source": "Supplier quote, 2026-11" } ],
    "assumptions": [],
    "toVerify":   [],
    "boundary":   null,
    "figures":    [ { "img": "assets/img/XXc0/plan.jpg", "caption": "Caption", "src": "..." } ]
  },
  "team": { "floorPlan": [], "rhino": [], "notes": "" },
  // Shown in the "What's still needed" box at the top of the credit page. Remove items as they are resolved.
  // kind: "missing" (required, not provided) | "conflict" (contradiction to resolve) | "check" (provided, needs verifying)
  "openItems": [ { "kind": "missing", "t": "Cost in NTD for the proposed improvement" } ],
  "tool": {
    "inputs": [
      { "id": "area", "label": "Something to enter", "unit": "m²", "type": "number", "required": true, "help": "Optional hint" },
      { "id": "choice", "label": "A yes/no question", "unit": "yes/no", "type": "select", "options": ["", "yes", "no"], "required": false }
    ],
    "sample": { "area": null, "choice": "" },   // IA Building values for the sample button
    // v = entered values (null when blank); ctx = { projectType: "NC" | "CS", gfa, use }
    "evaluate": function (v, ctx) {
      var r = { points: 0, notes: [], flags: [] };
      if (v.area == null) { r.points = null; return r; }   // not enough information
      r.points = v.area >= 100 ? 1 : 0;
      r.notes.push("Area " + v.area + " m² → " + r.points + " pt");
      r.flags.push("Example rule only — replace with the real thresholds.");
      return r;
    }
  }
});
