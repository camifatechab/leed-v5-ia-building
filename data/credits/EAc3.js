/* EAc3 — Enhanced Energy Efficiency
   Owner: Howard. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Scaffolded 2026-11-26 from the class deck. "src" = where a fact came from; "low": true = read off an image or inferred. */
LEED.registerCredit({
  "code": "EAc3",
  "name": "Enhanced Energy Efficiency",
  "category": "EA",
  "owner": "Howard",
  "status": "draft",
  "points": {
    "nc": 10,
    "cs": 7
  },
  "documentation": {
    "route": "Option 2, energy simulation (ASHRAE 90.1 Appendix G), New Construction",
    "page": 316,
    "rows": [
      {
        "option": "Link to EAp2",
        "doc": "EAp2 compliance demonstration (PI at or below PIt, or prescriptive)",
        "status": "Missing",
        "have": "Check PI against PIt once the energy model exists. Energy modeler.",
        "need": "Required"
      },
      {
        "option": "Option 2",
        "doc": "USGBC LEED v5 Energy Simulation Report",
        "status": "Missing",
        "have": "Export from the finished model. Energy modeler.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Baseline and proposed Appendix G models and input file",
        "status": "Missing",
        "have": "Build after the envelope, HVAC and lighting inputs arrive. Energy modeler.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Envelope: U-values, SHGC, insulation, thermal bridges",
        "status": "Missing",
        "have": "Request wall, roof and glazing specs, or survey on site. Architect.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "HVAC system types, capacities, efficiencies",
        "status": "Missing",
        "have": "Request MEP drawings or nameplate data. MEP consultant.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Lighting power density and controls",
        "status": "Missing",
        "have": "Request the lighting schedule, or count fixtures on site. MEP consultant.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Floor plans and elevations",
        "status": "Available",
        "have": "In hand; used for geometry and window ratio.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Gross area, number of floors, height",
        "status": "Partial",
        "have": "GFA 7,158.31 m², 11 floors + 2 basements, height about 49.9 m from elevations. No area split by space type.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Occupancy and operating schedules",
        "status": "Partial",
        "have": "Mixed use known; hours and term calendar not confirmed.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Assessed boundary drawing",
        "status": "Partial",
        "have": "Draft from the ground-floor plan; bridge to TR assumed.",
        "need": "Required"
      },
      {
        "option": "Option 2 · model input",
        "doc": "Utility bills or meter data since 2020",
        "status": "Missing",
        "have": "Ask the facility office.",
        "need": "Optional"
      },
      {
        "option": "Option 1 · Path 2",
        "doc": "Plug and process load extras: IT policy, plug-load dashboard, ISO 25745 lifts, kitchen cut sheets, ENERGY STAR evidence, equipment table",
        "status": "Missing",
        "have": "None collected; these can add points on top of Option 2.",
        "need": "Optional"
      }
    ],
    "src": "Howard, IA_EAc3_documentation_supplement.docx (2 Dec 2026), following the LEED v5 BD+C Reference Guide, July 2026",
    "notCounted": "Option 1 Path 1 (only if the prescriptive EAp2 path is chosen); data-room electrical loss, refrigerated warehouse, baggage handling and preconditioned air documents; Case 3 exceptional calculation."
  },
  "official": {
    "range": "New Construction (1–10 points) · Core and Shell (1–7 points)",
    "platinum": "Platinum: 8 points are required for LEED BD+C: New Construction Platinum projects; 5 points for Core and Shell Platinum projects.",
    "intent": "To design buildings that minimize energy use to reduce the environmental damage caused by resource extraction, air pollution, and greenhouse gas emissions and to facilitate the transition to a clean energy future.",
    "impactLead": "EAc3 directly supports this LEED v5 impact area:",
    "impacts": [
      {
        "area": "Decarbonization",
        "t": "Lowers building energy consumption across regulated and plug/process loads, reducing greenhouse gas emissions and supporting the transition to clean energy."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Energy and Atmosphere > EAc3, p. 97 ff.; Appendix I",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: EAc3 pp. 291–317; EAp2 pp. 220–233",
      "ASHRAE 90.1-2019 with Addendum cr and ASHRAE 90.1-2022: compliance paths, Section 11 and Appendix G"
    ]
  },
  "officialOptions": [
    {
      "name": "Option 1. Prescriptive Path",
      "points": "1-10 NC / 1-7 CS"
    },
    {
      "name": "Option 2. Energy Simulation (Path 1 excluding on-site renewables: 3%-30% improvement; Path 2 including on-site renewables: 10%-100% improvement)",
      "points": "1-10 NC / 1-7 CS"
    }
  ],
  "intent": {
    "t": "A points ladder for energy efficiency beyond the EAp2 minimum, through prescriptive measures or energy simulation.",
    "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s1",
    "low": true
  },
  "requirements": [
    {
      "t": "Option 1 Path 1 (regulated loads, Section 11 credits): Case 1 (90.1-2019) every 25 credits = 1 pt, max 5; Case 2 (90.1-2022) passing EAp2 prescriptively earns 4 pts, ECinc = min(eligible, total - required), each 25 adds 1, max 7.",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s12"
    },
    {
      "t": "Eligible Section 11 measures: HVAC H01-H07, water heating W01-W09, lighting L01-L06, G07 thermal storage or night ventilation. Ceilings depend on building type and climate zone (guide Table 13).",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s12"
    },
    {
      "t": "Option 1 Path 2 (plug & process): Case 1 management (dashboard + IT idle-shutdown policy) 1 pt; Case 2 efficient equipment (90% meets Table 2; 1/2/3+ categories = 1/2/3 pts) or process-intensive 0.5 W/sf = 3, 1.0 W/sf = 4; Case 3 exceptional calc (NC) 10/20/30/40% = 1-4. Cases 1+2 combine; Case 3 stands alone.",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s11"
    },
    {
      "t": "Option 2 simulation: Path 1 (no renewables) 1 pt per 3% below PIt, 10 pts at 30%; Path 2 (with renewables) 1 pt per 10%, 10 at 100%. NC uses guide Table 5 (2019-equivalent BPFs) whatever version EAp2 used. Metric future source energy; renovated areas BPF x 1.05.",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s10"
    },
    {
      "t": "Path 1 + Path 2 capped at 10 pts (NC) or 7 (C&S). Platinum floor: 8 EAc3 points NC (24% on Path 1), 5 in C&S.",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s8"
    },
    {
      "t": "Choosing ECB in EAp2 locks EAc3 to Path 2 only (max 4 points).",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s14"
    }
  ],
  "options": [
    {
      "name": "Option 1 Path 1 Case 1 (90.1-2019)",
      "points": "1-5",
      "t": "25 Section 11 credits per point",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s8"
    },
    {
      "name": "Option 1 Path 1 Case 2 (90.1-2022)",
      "points": "4-7",
      "t": "4 pts at the minimum, +1 per 25 extra credits",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s8"
    },
    {
      "name": "Option 1 Path 2 plug & process",
      "points": "1-4",
      "t": "Load management 1; efficient equipment 1-4; exceptional calculation 1-4",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s8"
    },
    {
      "name": "Option 2 Energy simulation",
      "points": "1-10",
      "t": "Percent improvement below PIt (3%/pt without renewables; 10%/pt with)",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s8"
    }
  ],
  "v4v5": {
    "t": "v4 EAc2 Optimize Energy Performance: max 18 (Schools 16, Healthcare 20), ~1 pt per 2% up to 50% vs full baseline (6%=1, 14%=5, 20%=8, 24%=10, 50%=18). v5 EAc3: max 10 (C&S 7), 1 pt per 3% up to 30% below PIt (already below baseline); plug loads get their own Path 2; prescriptive Path 1 lets teams without models earn points.",
    "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s16"
  },
  "ia": {
    "existing": [
      {
        "t": "The energy study uses a classroom-building example whose site plan matches IA (Keelung Road Sec. 3 Lane 155, sports facilities and the research building next door).",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s20",
        "low": true
      },
      {
        "t": "Use treated as classroom/instructional (BPF row 'School'), although the sheets label mostly office, meeting and research rooms.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s21"
      },
      {
        "t": "Climate zone ASHRAE 2A (verify in Standard 169); area about 6,000 m² from the plans (rough).",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s20"
      },
      {
        "t": "In use since April 2020; hypothetical 2027 BD+C New Construction registration; LEED O+M or a GBCI consultation would come first in reality.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s20"
      },
      {
        "t": "Ground floor: entrance hall, core and stairs; landscaped site next to sports facilities and a research building. Plan shows massing and circulation only; no envelope or equipment data.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s21"
      },
      {
        "t": "Typical 4F-5F: six bays across about 37 m, depth about 14.9 m; stairs, lifts and toilets at the ends; open office, meeting rooms, open discussion area; intermittent occupancy. Plan only tags window positions.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s22"
      },
      {
        "t": "B2: water tanks, fire pool, rainwater storage, toilets, monitoring room (service/plant). B1: two dining areas with support space (possible kitchen load).",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s23"
      },
      {
        "t": "6F-11F repeat the 37 m x 15 m plate with end cores; many small rooms on 7F-8F, research-centre offices on 9F-10F, multi-function lab and roof terrace on 11F.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s24"
      }
    ],
    "locations": [
      {
        "t": "Entrance hall, core and stairs",
        "where": "Ground floor",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s21"
      },
      {
        "t": "Open floor plates (37 m x 14.9 m, 6 bays), cores at both ends",
        "where": "4F-5F",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s22"
      },
      {
        "t": "Water tanks, fire pool, rainwater storage, monitoring room",
        "where": "B2",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s23"
      },
      {
        "t": "Two dining areas (possible kitchen process load)",
        "where": "B1",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s23"
      },
      {
        "t": "Cellular rooms with many thermal zones; multi-function lab and roof terrace",
        "where": "7F-11F (lab and terrace on 11F)",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s24"
      }
    ],
    "proposals": [
      {
        "t": "Reduce PBP from 60 to about 52 (PI ≤ 0.52, 24% below PIt) to reach 8 pts / Platinum floor.",
        "addresses": "Option 2 Path 1",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s27"
      },
      {
        "t": "Plug-load dashboard + campus IT idle-shutdown policy (+1).",
        "addresses": "Path 2 Case 1",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s28"
      },
      {
        "t": "Efficient equipment: displays, computers, vending and lab-style equipment (+1 to +3).",
        "addresses": "Path 2 Case 2",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s28"
      },
      {
        "t": "Lighting and HVAC control/ventilation measures suited to long vacancy periods.",
        "addresses": "Path 1 Section 11 credits",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s28"
      }
    ],
    "score": {
      "existing": null,
      "proposed": 4,
      "note": "Illustrative estimate: 12.4% better than the LEED target gives 4 points. LEED v5 Platinum needs at least 8 (about 24% better). No energy model of IA exists yet.",
      "change": "Cut energy use about 12% below the LEED target with efficient equipment and plug-load control."
    },
    "evidence": [
      {
        "t": "Worksheet: EAc3 NC uses Table 5 School 2A BPF 0.55 → PIt 0.685; PBP 60 → PI 0.60 → 12.4% → 4 pts.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s26"
      }
    ],
    "costs": [],
    "assumptions": [
      {
        "t": "Energy figures are illustrative until an energy model of IA is built.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s27"
      },
      {
        "t": "Path: Appendix G PRM for EAp2 and EAc3 Option 2; hypothetical 2027 BD+C NC registration.",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s20"
      }
    ],
    "toVerify": [
      {
        "t": "Rating system (BD+C vs O+M) and registration year",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s30"
      },
      {
        "t": "90.1 version and path (PRM assumed)",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s30"
      },
      {
        "t": "Envelope, HVAC, lighting, power and elevator data for mandatory provisions",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s30"
      },
      {
        "t": "Glazing ratio, U-values, SHGC, thermal bridges for envelope backstop",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s30"
      },
      {
        "t": "Calibrated baseline and proposed energy models (BBUE, BBRE, BBP, PBP)",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s30"
      },
      {
        "t": "Equipment lists, IT policy, dashboard plan for EAc3 levers",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s30"
      },
      {
        "t": "Window sizes and HVAC layout (plan only tags window positions)",
        "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s22"
      },
      {
        "t": "Cost of the energy measures.",
        "src": "TODO"
      }
    ],
    "boundary": {
      "t": "Building boundary: all floors of IA.",
      "src": "deck:LEED v5 Energy Efficiency EAp2 and EAc3.pdf s21",
      "low": true
    },
    "figures": [
      {
        "img": "assets/img/EAc3/4F-plan.jpg",
        "caption": "4F plan (typical floor): open office floor with windows along both long facades, the main area for lighting, shading and HVAC upgrades.",
        "src": "Completion drawings (Hsiao Li-Jen Architect & Associates, 2019)"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "Floor plans: no energy measures are located; mark B2 plant/service rooms (water tanks, fire pool, rainwater storage, monitoring room) as energy-relevant service space (s23)",
      "B1: mark the two dining areas as possible kitchen/process load (s23)",
      "Split gross floor area by space type (classroom/office/meeting/research/dining/service) for BPF rows; total about 6,000 m² rough (s20, s23)",
      "4F-5F: window positions are tagged; note the missing window sizes, U-values and SHGC (s22)"
    ],
    "rhino": [
      "Layer EA_Envelope: 37 m x ~15 m floor plates and window openings; glazing ratio is needed for the envelope backstop (s22, s30)",
      "Layer EA_ThermalZones: open plates on 4F-5F vs cellular rooms on 7F-11F (s22, s24)",
      "Layer EA_BelowGrade: B1/B2 as a separate thermal boundary (s23)",
      "No proposed physical intervention is drawn in the deck"
    ],
    "notes": "Shares a presentation with EAp2 Minimum Energy Efficiency (a prerequisite)."
  },
  "openItems": [
    {
      "kind": "conflict",
      "t": "The deck never names IA and uses a school baseline and about 6,000 m²; IA is offices and research rooms, about 7,158 m². Tie the assessment to IA."
    },
    {
      "kind": "missing",
      "t": "Existing score for IA today."
    },
    {
      "kind": "missing",
      "t": "Cost in NTD for the envelope, lighting and HVAC upgrades."
    },
    {
      "kind": "conflict",
      "t": "Proposed 4 points is an illustrative teaching figure; the class Platinum scenario needs EAc3 ≥ 8. Show how IA could reach 8."
    },
    {
      "kind": "check",
      "t": "A floor plan is now shown; mark the exact locations on it, or add a site photo."
    }
  ],
  "learn": {
    "oneLine": "Design the building to use less energy than a standard one.",
    "why": "Energy for cooling, lighting and equipment is the largest part of a building's carbon footprint, and it is paid for every year.",
    "howPoints": [
      {
        "name": "Energy model",
        "what": "Simulate a year of energy use on a computer. Each 3% better than the LEED target earns 1 point, up to 10.",
        "points": "1–10"
      },
      {
        "name": "Or prescriptive",
        "what": "Follow listed efficiency measures from the ASHRAE 90.1 standard, plus extra measures for more points.",
        "points": "1–7"
      },
      {
        "name": "Equipment and plug loads",
        "what": "Efficient appliances and computers, and an energy dashboard, can add points.",
        "points": "1–4"
      }
    ],
    "cap": "Maximum 10 points. LEED v5 Platinum needs at least 8.",
    "terms": [
      {
        "term": "Energy model",
        "def": "A computer simulation of a building's yearly energy use."
      },
      {
        "term": "ASHRAE 90.1",
        "def": "The energy standard used as the 'standard building' baseline."
      },
      {
        "term": "PI / PIt",
        "def": "The building's energy index compared with the LEED target index."
      }
    ],
    "story": "No energy model of IA exists yet, so today's score is not assessed yet. The class example improves on the target by about 12% for 4 points; Platinum needs 8, which means roughly 24% better. Better glazing and shading, efficient lighting with controls and more efficient air conditioning are the candidate upgrades.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      {
        "id": "pit",
        "label": "Performance index target, PIt (from the BPF table)",
        "unit": "ratio",
        "type": "number",
        "required": true
      },
      {
        "id": "pi",
        "label": "Proposed performance index, PI = PBP / BBP",
        "unit": "ratio",
        "type": "number",
        "required": true,
        "help": "Comes from an Appendix G energy model."
      },
      {
        "id": "renew",
        "label": "Renewables included in the model (Path 2)?",
        "unit": "yes/no",
        "type": "select",
        "options": [
          "",
          "yes",
          "no"
        ],
        "required": false
      }
    ],
    "sample": {"pit": 0.685, "pi": null, "renew": ""},
    "evaluate": function (v, ctx) {
    var r = { points: 0, notes: [], flags: ['Needs an Appendix G energy model; class values are illustrative.'] };
    if (!v.pit || v.pi == null) { r.points = null; return r; }
    var cap = ctx.projectType === 'CS' ? 7 : 10, plat = ctx.projectType === 'CS' ? 5 : 8;
    var imp = (1 - v.pi / v.pit) * 100;
    var p = v.renew === 'yes' ? Math.floor(imp / 10) : Math.floor(imp / 3);
    r.points = Math.max(0, Math.min(p, cap));
    r.notes.push('Improvement ' + imp.toFixed(1) + '% below PIt → ' + r.points + ' pt (' + (v.renew === 'yes' ? '1 per 10%' : '1 per 3%') + ', cap ' + cap + ')');
    if (r.points < plat) r.flags.push('LEED v5 Platinum requires EAc3 ≥ ' + plat + ' points.');
    return r;
  }
  }
});
