/* MRc1 — Building and Materials Reuse
   Owner: Mary. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Scaffolded 2026-11-26 from the class deck. "src" = where a fact came from; "low": true = read off an image or inferred. */
LEED.registerCredit({
  "code": "MRc1",
  "name": "Building and Materials Reuse",
  "category": "MR",
  "owner": "Mary",
  "status": "draft",
  "points": {
    "nc": 3,
    "cs": 5
  },
  "documentation": {
    "route": "Option 1 (building reuse), assuming a major renovation",
    "page": 387,
    "rows": [
      {
        "option": "All",
        "doc": "USGBC calculator",
        "status": "Available",
        "have": "USGBC Materials Reuse Calculator filled in by Mary (7 Dec): structure and enclosure kept 86.4% by area (11,665 of 13,500 m²) = 3 points (Option 1); ceilings 15.6% and interior walls 15.2% reused = 2 points (Option 2); capped at 3. Areas are estimates from the drawings.",
        "img": "assets/img/MRc1/usgbc-calculator-summary.jpg",
        "imgLabel": "Show the calculator summary",
        "link": "https://docs.google.com/spreadsheets/d/1LkSA6j7lAbQep_fPLr-BocA9NLpuyWlwfNf3r08H0Cw/htmlview",
        "linkLabel": "Open the calculator",
        "imgAlt": "USGBC LEED v5 Materials Reuse Calculator summary for the IA Building: 86.4% of structure and enclosure reused, Option 1 3 points, Option 2 2 points",
        "need": "Required"
      },
      {
        "option": "Option 1",
        "doc": "Evidence of the existing structure, decking and enclosure to be retained",
        "status": "Available",
        "have": "Mary's plan and elevation markups (north elevation, B1–B2, 6F–11F) show what is kept; they are under \u201cWhere it is on the building\u201d. Areas are estimated from the drawings, not surveyed.",
        "need": "Required"
      },
    ],
    "notCounted": "Salvage assessment before deconstruction: not proposed for the IA Building (Mary, 7 Dec). The walls and ceilings are reused in place, not taken down and salvaged.",
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026; USGBC calculator 7 Dec 2026)"
  },
  "official": {
    "range": "New Construction (1–3 points) · Core and Shell (1–5 points)",
    "intent": "To incorporate reused materials into new building design, thereby reducing embodied carbon, keeping materials in circularity, reducing demand for virgin material sourcing, preserving resources and histories, and increasing demand for reused materials.",
    "impactLead": "MRc1 directly supports two LEED v5 impact areas:",
    "impacts": [
      {
        "area": "Decarbonization",
        "t": "Reduces emissions associated with producing and transporting new construction materials."
      },
      {
        "area": "Ecological Conservation and Restoration",
        "t": "Lowers demand for virgin resource extraction and landfill disposal by keeping buildings and materials in circular use."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Materials and Resources > MRc1, p. 130",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: MRc1 starts p. 381",
      "Case studies: Everitt Laboratory (University of Illinois), Pizitz (KPS Group), Fay House (Harvard)"
    ]
  },
  "extraTables": [
    {
      "title": "Reuse material types and their units",
      "intro": "Option 2 measures each material type in its own unit. Targeted materials count more than other materials.",
      "head": ["Material type", "Unit"],
      "groups": [
        {"name": "Targeted materials", "rows": [["Carpeting", "Surface area"], ["Ceilings", "Surface area"], ["Furniture (ancillary and systems)", "Pieces, weight, volume or floor area"], ["Interior walls", "Linear or surface area"]]},
        {"name": "Other materials", "rows": [["Dimensional lumber", "Board foot or linear"], ["Doors", "Count"], ["Casework", "Linear"], ["Floor-covering materials (not including carpet)", "Surface area"], ["Lighting fixtures", "Count"], ["Plumbing fixtures", "Count"], ["Mechanical equipment", "Count"], ["Door hardware", "Count"], ["Project defined other", "Project defined"]]}
      ],
      "src": "LEED v5 BD+C Reference Guide, July 2026, MRc1 (via Mary's notes and the USGBC Materials Reuse Calculator)"
    }
  ],
  "officialOptions": [
    {
      "name": "Option 1. Building Reuse",
      "points": "1-3 NC (20/35/50% reuse) / 1-5 CS (10-50% reuse)"
    },
    {
      "name": "Option 2. Materials Reuse",
      "points": "1-2"
    }
  ],
  "intent": {
    "t": "Preserve existing building resources and extend the useful life of existing products instead of using newly manufactured materials.",
    "src": "deck:Su Myat_MRc1.pdf s4; deck:Su Myat_MRc1.pdf s6"
  },
  "requirements": [
    {
      "t": "Option 1 Building Reuse: maintain existing structure (incl. floor & roof decking) and enclosure; % reused by project area; exclude structurally unsound/hazardous portions; window assemblies and roofing membranes excluded.",
      "src": "deck:Su Myat_MRc1.pdf s4; deck:Su Myat_MRc1.pdf s5"
    },
    {
      "t": "Option 2 Materials Reuse: reuse on-site or procure salvaged materials; Reuse % = amount reused / total amount per material type.",
      "src": "deck:Su Myat_MRc1.pdf s6; deck:Su Myat_MRc1.pdf s8"
    },
    {
      "t": "Options can be combined; total cannot exceed the rating-system max.",
      "src": "deck:Su Myat_MRc1.pdf s3"
    },
    {
      "t": "Salvage sent off-site counts to MRc5, not MRc1.",
      "src": "deck:Su Myat_MRc1.pdf s6"
    }
  ],
  "options": [
    {
      "name": "Option 1 - Building Reuse",
      "points": "NC 1-3 / C&S 1-5",
      "t": "NC: 20%=1, 35%=2, 50%=3. C&S: 10%=1, 20%=2, 30%=3, 40%=4, 50%=5.",
      "src": "deck:Su Myat_MRc1.pdf s5"
    },
    {
      "name": "Option 2 - Materials Reuse",
      "points": "1-2",
      "t": "1 pt: >=15% of 1 targeted type, or >=15% of 2 other types, or equivalent weighted avg. 2 pts: >=30% of 1 targeted, or >=15% of 2 targeted, or >=15% of 4 other types, or weighted avg. Targeted: carpeting, ceilings, furniture, interior walls. Other: lumber, doors, casework, floor coverings, lighting, plumbing fixtures, mech equipment, door hardware, project-defined.",
      "src": "deck:Su Myat_MRc1.pdf s7; deck:Su Myat_MRc1.pdf s8"
    }
  ],
  "v4v5": {
    "t": "v4: 4 options under Building Life-Cycle Impact Reduction (historic reuse, abandoned/blighted, building & material reuse, WBLCA); v4.1: 2 options; v5: dedicated credit with Building Reuse + Materials Reuse, WBLCA moved to MRc2. NC points: v4 2-4, v4.1 1-4, v5 1-3; C&S v4 2-5, v4.1 2-5, v5 1-5.",
    "src": "deck:Su Myat_MRc1.pdf s9; deck:Su Myat_MRc1.pdf s10"
  },
  "ia": {
    "existing": [
      {
        "t": "Assessment based on drawing observations (elevation + typical 2F/3F plan) under New Construction.",
        "src": "deck:Su Myat_MRc1.pdf s14"
      },
      {
        "t": "Existing building is relatively new (foundations 'under 10 years').",
        "src": "deck:Su Myat_MRc1.pdf s15",
        "low": true
      }
    ],
    "locations": [
      {
        "t": "Foundations, basement walls and slabs (100% kept)",
        "src": "Mary, MRc1 plan and elevation note",
        "where": "B1–B2"
      },
      {
        "t": "Columns, beams, floor and roof slabs (90% kept)",
        "src": "Mary, MRc1 plan and elevation note",
        "where": "All floors, grid lines 1–6"
      },
      {
        "t": "Opaque cladding panels MT1–MT4 (75% kept; windows excluded)",
        "src": "Mary, MRc1 plan and elevation note",
        "where": "All facades"
      },
      {
        "t": "Reused partitions, about 320 m² per floor (1,600 m² total); wet cores and fire-rated stairs excluded",
        "src": "Mary, MRc1 plan and elevation note",
        "where": "6F–10F, grid lines 2–5"
      },
      {
        "t": "Reused modular ceilings, about 237 m² per floor (950 m² total)",
        "src": "Mary, MRc1 plan and elevation note",
        "where": "6F–9F offices, incubation rooms and corridors"
      }
    ],
    "proposals": [
      {
        "t": "Retain 90% of the structural elements, 100% of the foundations and 75% of the exterior walls, for 86.4% overall reuse (11,665 of 13,500 m²): 3 points under the New Construction Building Reuse option.",
        "addresses": "Option 1 - target 3 pts (NC, >=50%)",
        "src": "deck:Su Myat_MRc1.pdf s15"
      },
      {
        "t": "Reuse 15% of the interior walls (1,600 / 10,494 m²) and 15% of the ceiling materials (950 / 6,072 m²): 2 points under the Materials Reuse option.",
        "addresses": "Option 2 - 2 pts (15% of 2 targeted types)",
        "src": "deck:Su Myat_MRc1.pdf s16"
      }
    ],
    "score": {
      "existing": 0,
      "proposed": 3,
      "note": "86.4% retention of the existing structural and enclosure elements (area, excluding windows), combined with 15% reuse of interior walls and 15% of ceilings, targets up to 3 points under the New Construction (NC) pathway (USGBC calculator).",
      "change": "Keep about 86% of the structure and facade, and reuse 15% of interior walls and ceilings."
    },
    "evidence": [
      {
        "t": "USGBC Materials Reuse Calculator (BD+C New Construction, Options 1 + 2): floor decking 5,580 of 6,200 m², roof decking 585 of 650 m², load-bearing walls 1,080 of 1,200 m², columns 360 of 400 m², beams 810 of 900 m², foundation and slab 550 of 550 m², exterior wall 2,700 of 3,600 m² = 86.4% kept; ceilings 950 of 6,072 m² (15.6%) and interior walls 1,600 of 10,494 m² (15.2%) reused. Result: Option 1 3 points, Option 2 2 points, credit capped at 3.",
        "src": "Mary, USGBC LEED v5 Materials Reuse Calculator for IA (Dec 2026)",
        "low": true
      },
      {
        "t": "Interior wall total 10,494 m2 (midpoint estimate of 8,625-12,363 m2 range).",
        "src": "deck:Su Myat_MRc1.pdf s16",
        "low": true
      },
      {
        "t": "Ceiling total 6,072 m2 (above-ground floors).",
        "src": "deck:Su Myat_MRc1.pdf s16",
        "low": true
      }
    ],
    "costs": [
      {
        "item": "Reused interior partitions",
        "quantity": "1,600 m²",
        "unit_rate": "NT$965–1,300/m²",
        "total": "NT$1.54–2.08 M",
        "source": "Low: gypsum-board light partition (PCCES reference); high: double-sided calcium silicate with acoustic wool",
        "subtotal": true,
        "avoided": true
      },
      {
        "item": "Reused modular ceilings",
        "quantity": "950 m²",
        "unit_rate": "NT$700–880/m²",
        "total": "NT$0.67–0.84 M",
        "source": "Low: exposed T-bar modular ceiling; high: semi-exposed rock-wool acoustic ceiling (public tender references)",
        "subtotal": true,
        "avoided": true
      },
      {
        "item": "Total avoided cost (new materials and installation not needed)",
        "quantity": "",
        "unit_rate": "",
        "total": "NT$2.21–2.92 M",
        "source": "Taiwan public-construction price references (Mary, LEED-DOC-INFORMATION, Dec 2026). Kept in place, so the real outlay is about NT$0 plus minor touch-up work.",
        "avoided": true
      }
    ],
    "assumptions": [
      {
        "t": "Element areas in the calculator (for example floor decking 6,200 m², exterior wall 3,600 m²) are estimates from the drawings, not a survey. The presentation's 88% was a simple average; the calculator replaces it with 86.4% by area.",
        "src": "Mary, USGBC LEED v5 Materials Reuse Calculator for IA (Dec 2026)"
      },
      {
        "t": "Scored as New Construction; if no qualifying major renovation, project is O+M and MRc1 is unavailable.",
        "src": "deck:Su Myat_MRc1.pdf s14; deck:Su Myat_MRc1.pdf s17"
      }
    ],
    "toVerify": [
      {
        "t": "Existing-building survey / structural assessment and area calculation.",
        "src": "deck:Su Myat_MRc1.pdf s17"
      },
      {
        "t": "Material schedule and quantity take-off by material type (no salvage assessment: nothing is taken down for salvage).",
        "src": "deck:Su Myat_MRc1.pdf s17"
      },
      {
        "t": "Supplier/salvage invoices, chain of custody, delivery tickets, photos, as-built schedule.",
        "src": "deck:Su Myat_MRc1.pdf s17"
      },
      {
        "t": "Whether a major renovation of IA is actually planned.",
        "src": "deck:Su Myat_MRc1.pdf s17"
      }
    ],
    "boundary": null,
    "figures": [
      {
        "img": "assets/img/MRc1/markup-north-elevation.jpg",
        "caption": "North elevation: foundation (blue, 100% kept), structure (green, 90%) and opaque cladding (orange, 75%); windows are excluded from the calculation.",
        "src": "Mary, MRc1 plan and elevation note"
      },
      {
        "img": "assets/img/MRc1/markup-6F-7F.jpg",
        "caption": "6F and 7F: structure kept (green), enclosure kept (orange), reused partitions (purple) and reused modular ceilings (blue hatch).",
        "src": "Mary, MRc1 plan and elevation note"
      },
      {
        "img": "assets/img/MRc1/markup-8F-9F.jpg",
        "caption": "8F and 9F: reused partitions and ceilings in the incubation and research offices.",
        "src": "Mary, MRc1 plan and elevation note"
      },
      {
        "img": "assets/img/MRc1/markup-10F-11F.jpg",
        "caption": "10F: reused partitions only (no ceilings); 11F structure kept.",
        "src": "Mary, MRc1 plan and elevation note"
      },
      {
        "img": "assets/img/MRc1/markup-B1-B2.jpg",
        "caption": "B1 and B2: foundations, retaining walls and slabs kept in full; columns and cores kept.",
        "src": "Mary, MRc1 plan and elevation note"
      }
    ],
    "costNote": "For MRc1 the figures are avoided costs: the value of new materials and installation that reuse makes unnecessary. They are savings, not an extra cost like the other credits, so they are not added to the project cost."
  },
  "team": {
    "floorPlan": [
      "Hatch retained structure (columns, cores, slabs) on typical floors; mark proposed new stair/elevator openings (TODO location).",
      "Mark interior walls proposed as salvaged demountable partitions and rooms receiving salvaged modular ceilings (above-ground floors).",
      "Basement plans: foundation/basement slabs 100% retained."
    ],
    "rhino": [
      "Layer MR1_Retained_Structure: foundations, columns, beams, slabs.",
      "Layer MR1_Retained_Enclosure: cladding panels, mullions, aluminium framing (exclude glazing).",
      "Layer MR1_Proposed_Reused_Interiors: demountable partitions + ceilings (indicative)."
    ],
    "notes": "Applies only if a major renovation of IA is the scenario. Retention recalculated by area in the USGBC calculator (86.4%, windows excluded)."
  },
  "openItems": [
    {
      "kind": "check",
      "t": "Resolved 7 Dec: Mary's USGBC calculator gives 86.4% by area (was a simple 88% average). The element areas are estimated from drawings; confirm them if a survey becomes available."
    },
    {
      "kind": "check",
      "t": "Points assume a major renovation of IA; state this as the scenario."
    }
  ],
  "learn": {
    "oneLine": "Keep the existing structure and reuse materials instead of building new.",
    "why": "Making concrete, steel and finishes produces a large share of a building's lifetime carbon. Reusing what already exists avoids most of it.",
    "howPoints": [
      {
        "name": "Building reuse",
        "what": "Keep part of the existing structure and enclosure, measured by area: 20/35/50% = 1/2/3 points (New Construction).",
        "points": "1–3"
      },
      {
        "name": "Materials reuse",
        "what": "Reuse 15–30% of selected materials, such as partitions or ceilings.",
        "points": "1–2"
      }
    ],
    "cap": "Options add up, to a maximum of 3 points for New Construction and 5 points for Core and Shell.",
    "terms": [
      {
        "term": "Structure",
        "def": "Foundations, columns, beams and floor slabs."
      },
      {
        "term": "Enclosure",
        "def": "The walls and roof that separate inside from outside."
      },
      {
        "term": "Salvaged material",
        "def": "A material taken from a building and used again."
      }
    ],
    "story": "Renovating the IA Building preserves part of its existing structural and enclosure elements, targeting 3 points under Option 1. Alternatively, reusing two targeted interior material categories (ceilings and partitions) targets 2 points under Option 2.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      {
        "id": "retained",
        "label": "Existing structure + enclosure retained (area-weighted)",
        "unit": "%",
        "type": "number",
        "required": true,
        "help": "Exclude window assemblies and roofing membranes."
      },
      {
        "id": "matA",
        "label": "Targeted material 1 reused (e.g. interior walls)",
        "unit": "%",
        "type": "number",
        "required": false
      },
      {
        "id": "matB",
        "label": "Targeted material 2 reused (e.g. ceilings)",
        "unit": "%",
        "type": "number",
        "required": false
      }
    ],
    "sample": {"retained": null, "matA": null, "matB": null},
    "evaluate": function (v, ctx) {
    var r = { points: 0, notes: [], flags: [] };
    var cs = ctx.projectType === 'CS', cap = cs ? 5 : 3, o1 = 0, o2 = 0;
    if (v.retained != null) {
      var steps = cs ? [10, 20, 30, 40, 50] : [20, 35, 50];
      steps.forEach(function (s) { if (v.retained >= s) o1++; });
      r.notes.push('Option 1: ' + v.retained + '% retained → ' + o1 + ' pt');
    }
    var a = v.matA || 0, b = v.matB || 0;
    o2 = (a >= 30 || b >= 30 || (a >= 15 && b >= 15)) ? 2 : (a >= 15 || b >= 15) ? 1 : 0;
    if (v.matA != null || v.matB != null) r.notes.push('Option 2: ' + a + '% / ' + b + '% reused → ' + o2 + ' pt');
    r.points = Math.min(o1 + o2, cap);
    if (o1 + o2 > cap) r.notes.push('Capped at ' + cap + ' (' + (cs ? 'Core and Shell' : 'New Construction') + ')');
    r.flags.push('Retention % must be area-weighted from a building survey, excluding windows and roofing membranes.');
    return r;
  }
  }
});
