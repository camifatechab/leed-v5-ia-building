/* WEc2 — Enhanced Water Efficiency
   Owner: Amelia. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Scaffolded 2026-11-26 from the class deck. "src" = where a fact came from; "low": true = read off an image or inferred. */
LEED.registerCredit({
  "code": "WEc2",
  "name": "Enhanced Water Efficiency",
  "category": "WE",
  "owner": "Amelia",
  "status": "draft",
  "points": {
    "nc": 8,
    "cs": 7
  },
  "documentation": {
    "route": "Option 2 (fixtures and fittings)",
    "page": 201,
    "rows": [
      {
        "option": "Option 2 · Fixtures",
        "doc": "USGBC calculator",
        "status": "Partial",
        "have": "Worked example in a spreadsheet: 24.7% saving (5,333.5 → 4,013.5 L/day), based on 300 assumed users, not the USGBC calculator or real fixture counts.",
        "need": "Required"
      },
      {
        "option": "Option 2 · Fixtures",
        "doc": "Contract documents for any alternative water system (details, location, capacity)",
        "status": "Missing",
        "have": "Rainwater room source, storage, treatment and end uses unknown.",
        "need": "If used"
      },
      {
        "option": "Option 4 · Outdoor water",
        "doc": "Confirmation that no permanent irrigation is installed, or irrigation design",
        "status": "Missing",
        "have": "Planted area and irrigation plan unknown.",
        "need": "If pursued"
      }
    ],
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026)",
    "notCounted": "Options 1, 3, 5 and 6 are not assessed in the case study."
  },
  "official": {
    "range": "New Construction (1–8 points) · Core and Shell (1–7 points)",
    "intent": "To reduce potable water consumption and the associated energy consumption and carbon emissions required to treat and distribute water, and to reward use of alternative water sources that preserve potable water resources.",
    "impactLead": "WEc2 directly supports this LEED v5 impact area:",
    "impacts": [
      {
        "area": "Decarbonization",
        "t": "Cuts potable water demand and the energy and carbon emissions associated with pumping, treating, and distributing water."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Water Efficiency > WEc2, p. 62 ff.",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: WEc2 New Construction pp. 184–189; Core and Shell pp. 190–195; calculation pp. 196–200; documentation pp. 201–202",
      "WEp2 minimum requirements: pp. 167–170"
    ]
  },
  "officialOptions": [
    {
      "name": "Option 1. Whole-Project Water Use",
      "points": "1-8 NC / 1-7 CS"
    },
    {
      "name": "Option 2. Fixture and Fittings - Calculated Reduction",
      "points": "1-3"
    },
    {
      "name": "Option 3. Appliance and Process Water",
      "points": "1-2"
    },
    {
      "name": "Option 4. Outdoor Water Use (Path 1 No Irrigation; Path 2 Efficient Irrigation)",
      "points": "1-2 NC (No Irrigation = 2) / 1-3 CS (No Irrigation = 3)"
    },
    {
      "name": "Option 5. Optimize Process Water Use (Path 1 Limit Cooling Tower Cycles; Path 2 Optimize Water Use for Cooling; Path 3 Process Water Use)",
      "points": "1-2 NC / 1-3 CS"
    },
    {
      "name": "Option 6. Water Reuse (Path 1 Reuse-Ready System 1; Path 2 Alternative Water Sources 2)",
      "points": "1-2"
    }
  ],
  "intent": {
    "t": "Earn points for water savings beyond the WEp2 minimum.",
    "src": "deck:Amelia_WEp2_WEc2.pptx s3"
  },
  "requirements": [
    {
      "t": "Choose ONE route: Option 1 whole-project water use, OR a combination of Options 2-6 category scoring; cannot combine.",
      "src": "deck:Amelia_WEp2_WEc2.pptx s7"
    },
    {
      "t": "Compare LEED baseline reference case vs proposed design using the same occupants and operating times.",
      "src": "deck:Amelia_WEp2_WEc2.pptx s11"
    },
    {
      "t": "Total points capped by project type: NC 8, C&S 7.",
      "src": "deck:Amelia_WEp2_WEc2.pptx s8"
    }
  ],
  "options": [
    {
      "name": "Option 1 - Whole-project water use",
      "points": "NC 1-8 / C&S 1-7",
      "t": "30% reduction=1 pt, +1 per 5% up to 65%=8 (NC); C&S caps at 60%=7. With alternative water, +1 column (30%->2 ... NC 60%->8, 65% exemplary).",
      "src": "deck:Amelia_WEp2_WEc2.pptx s9; deck:Amelia_WEp2_WEc2.pptx s33"
    },
    {
      "name": "Option 2 - Fixtures & fittings",
      "points": "1-3",
      "t": "Indoor fixture savings; first point at 30% reduction (40% shown as next marker). USGBC calculator, fixture list, flow/flush proof.",
      "src": "deck:Amelia_WEp2_WEc2.pptx s10; deck:Amelia_WEp2_WEc2.pptx s20; deck:Amelia_WEp2_WEc2.pptx s27"
    },
    {
      "name": "Option 3 - Appliances & process water",
      "points": "1-2",
      "t": "1 pt per qualifying table met for newly installed equipment (laundry >=120,000 lb/yr, kitchens >=100 meals/day, lab/medical, municipal steam). Pantry sink alone doesn't qualify.",
      "src": "deck:Amelia_WEp2_WEc2.pptx s28"
    },
    {
      "name": "Option 4 - Outdoor water use",
      "points": "NC 1-2 / C&S 1-3",
      "t": "No permanent irrigation after <=2-yr establishment: NC 2, C&S 3; at 75% savings NC 1 pt.",
      "src": "deck:Amelia_WEp2_WEc2.pptx s23; deck:Amelia_WEp2_WEc2.pptx s29"
    },
    {
      "name": "Option 5 - Optimize process water",
      "points": "NC 1-2 / C&S 1-3",
      "t": "Cooling-tower cycles, reduce cooling water, or alternative water for non-cooling processes (>=10% of building water).",
      "src": "deck:Amelia_WEp2_WEc2.pptx s24; deck:Amelia_WEp2_WEc2.pptx s30"
    },
    {
      "name": "Option 6 - Water reuse",
      "points": "1-2",
      "t": "Reuse-ready system or active reuse (one method only); a tank/rainwater room alone does not qualify.",
      "src": "deck:Amelia_WEp2_WEc2.pptx s25; deck:Amelia_WEp2_WEc2.pptx s31"
    }
  ],
  "v4v5": null,
  "ia": {
    "existing": [
      {
        "t": "Project facts: ~7,158.31 m2 GFA, 618.7 m2 footprint, 11F + B2 + rooftop, mixed university / industry-academia use.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s14"
      },
      {
        "t": "Upper floors per completion drawings: 6F-8F business incubator; 9F-10F university research-centre offices; 11F two university-industry research rooms. Current uses not confirmed.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s15"
      },
      {
        "t": "Rainwater rooms appear in the original presentation; source/supply not verified.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s16"
      }
    ],
    "locations": [
      {
        "t": "Restrooms (Option 2 target - toilets ~72% of example indoor use)",
        "where": "all floors",
        "src": "deck:Amelia_WEp2_WEc2.pptx s16; deck:Amelia_WEp2_WEc2.pptx s21"
      },
      {
        "t": "Planted areas (Option 4)",
        "where": "site",
        "src": "deck:Amelia_WEp2_WEc2.pptx s21"
      },
      {
        "t": "Roof rainwater collection + tank (Option 6)",
        "where": "Roof and rainwater room (location to be marked on the plan)",
        "src": "deck:Amelia_WEp2_WEc2.pptx s21"
      }
    ],
    "proposals": [
      {
        "t": "Lower-flush toilets and lower-flow faucets; save ~280 L/day more (target ~3,733 L/day vs 4,014) to reach 30%",
        "addresses": "Option 2 - 1 pt at 30%",
        "src": "deck:Amelia_WEp2_WEc2.pptx s20; deck:Amelia_WEp2_WEc2.pptx s21"
      },
      {
        "t": "Climate-adapted/native planting grouped by water need; aim for no permanent irrigation",
        "addresses": "Option 4",
        "src": "deck:Amelia_WEp2_WEc2.pptx s21"
      },
      {
        "t": "Collect roof rainwater for toilet flushing / irrigation with tank, treatment, separate pipes; monthly supply-demand balance",
        "addresses": "Option 6",
        "src": "deck:Amelia_WEp2_WEc2.pptx s21"
      }
    ],
    "score": {
      "existing": 0,
      "proposed": 1,
      "note": "Worked example saves 24.7% (Option 2 needs 30% for 1 point). Proposed 1 point is a target.",
      "change": "Lower-flow toilets and taps, plus planting that needs no irrigation."
    },
    "evidence": [
      {
        "t": "Worked example: baseline 5,333.5 L/day vs proposed 4,013.5 L/day = 24.7% saving; 1,386,710 -> 1,043,510 L/yr (343,200 L/yr saved).",
        "src": "deck:Amelia_WEp2_WEc2.pptx s19; deck:Amelia_WEp2_WEc2.pptx s36"
      },
      {
        "t": "Breakdown L/day baseline->proposed: toilets 3,600->2,880; urinals 1,140->570; lavatories 427.5->427.5; kitchen/cafe 166->136.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s19; deck:Amelia_WEp2_WEc2.pptx s36"
      },
      {
        "t": "Example misses Option 2 first-point threshold (30%) -> 0 points.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s20"
      }
    ],
    "costs": [],
    "assumptions": [
      {
        "t": "300 assumed daily users (not a headcount); 260 days/yr; 50/50 M/F; kitchen faucet 20 min/day; outdoor, process, cooling and reuse excluded; showers excluded.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s17; deck:Amelia_WEp2_WEc2.pptx s18"
      },
      {
        "t": "Project type for caps (NC vs C&S) not chosen for IA.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s8",
        "low": true
      }
    ],
    "toVerify": [
      {
        "t": "Actual occupancy (FTE, visitors, peak), room uses, schedules.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s35"
      },
      {
        "t": "Installed fixture models and rated flows.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s16"
      },
      {
        "t": "Rainwater room source, storage, treatment, end uses.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s16"
      },
      {
        "t": "Planted area, plant types, irrigation plan.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s21"
      },
      {
        "t": "Cooling towers / process equipment existence.",
        "src": "deck:Amelia_WEp2_WEc2.pptx s24",
        "low": true
      }
    ],
    "boundary": null,
    "figures": [
      {
        "img": "assets/img/WEc2/4F-plan.jpg",
        "caption": "4F plan (typical floor): the restrooms (廁所) sit beside the stair cores and repeat on every floor, so fixture upgrades scale floor by floor.",
        "src": "Completion drawings (Hsiao Li-Jen Architect & Associates, 2019)"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "Mark restroom cores with WC/urinal/lav counts on each floor; highlight as Option 2 priority (toilets).",
      "Tag upper-floor uses: 6F-8F incubator, 9F-10F research-centre offices, 11F research rooms.",
      "Mark pantry/kitchen-cafe sink locations.",
      "Site plan: planted areas (Option 4) and roof drainage to rainwater room/tank (Option 6)."
    ],
    "rhino": [
      "Layer WE_Restrooms_Existing: stacked restroom cores.",
      "Layer WE_Proposed_Rainwater: roof catchment, downpipes, tank in rainwater room, separate supply riser to WCs.",
      "Layer WE_Proposed_Landscape: low-water planting zones at grade."
    ],
    "notes": "IA figures are illustrative (300 assumed users) until real fixture counts are available."
  },
  "openItems": [
    {
      "kind": "missing",
      "t": "Cost in NTD for the proposed fixtures, landscape or rainwater system."
    },
    {
      "kind": "missing",
      "t": "Real toilet, urinal and faucet counts per floor (from the floor plans or a site visit) instead of 300 assumed users."
    },
    {
      "kind": "conflict",
      "t": "Proposed 1 point is a target: the worked example reaches 24.7%, below the 30% needed. Show which changes reach 30%."
    },
    {
      "kind": "check",
      "t": "A floor plan is now shown; mark the exact locations on it, or add a site photo."
    }
  ],
  "learn": {
    "oneLine": "Use less drinking water than a standard building, or reuse rainwater.",
    "why": "Treating and pumping drinking water uses energy, and Taiwan has drought years. Efficient fixtures and rainwater reuse cut both water and energy.",
    "howPoints": [
      {
        "name": "Whole building",
        "what": "Compare the building's yearly water use with a standard building. 30% less earns 1 point, plus 1 point for each further 5%, up to 8 points at 65%.",
        "points": "1–8"
      },
      {
        "name": "Or by category",
        "what": "Add points from separate areas instead: efficient fixtures (30/35/40% = 1/2/3), appliances, outdoor watering, process water and water reuse.",
        "points": "1–8"
      }
    ],
    "cap": "Choose one route; maximum 8 points (New Construction).",
    "terms": [
      {
        "term": "Baseline",
        "def": "Water use of a standard building with code-minimum fixtures."
      },
      {
        "term": "Flow and flush rate",
        "def": "Litres per minute for taps, litres per flush for toilets."
      },
      {
        "term": "Alternative water",
        "def": "Rainwater or recycled water used instead of drinking water."
      }
    ],
    "story": "With the fixtures assumed today, IA saves about 25% compared with a standard building, just short of the 30% needed for the first point. Lower-flush toilets would close the gap, and rainwater reuse could add more. Real fixture counts and costs are still needed.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      {
        "id": "users",
        "label": "Daily building users",
        "unit": "persons",
        "type": "number",
        "required": false
      },
      {
        "id": "days",
        "label": "Operating days per year",
        "unit": "days",
        "type": "number",
        "required": false
      },
      {
        "id": "baseDaily",
        "label": "Baseline indoor fixture water use",
        "unit": "L/day",
        "type": "number",
        "required": true
      },
      {
        "id": "propDaily",
        "label": "Proposed indoor fixture water use",
        "unit": "L/day",
        "type": "number",
        "required": true
      }
    ],
    "sample": {"users": 300, "days": 260, "baseDaily": 5333.5, "propDaily": 4013.5},
    "evaluate": function (v, ctx) {
    var r = { points: 0, notes: [], flags: ['Fixture-only calculation (Option 2). Option 1 whole-project and Options 3–6 are not modelled yet.'] };
    if (!v.baseDaily || v.propDaily == null) { r.points = null; return r; }
    var s = (v.baseDaily - v.propDaily) / v.baseDaily * 100;
    r.points = s >= 40 ? 3 : s >= 35 ? 2 : s >= 30 ? 1 : 0;
    r.notes.push('Savings ' + s.toFixed(1) + '% → ' + r.points + ' pt (30% = 1, 35% = 2, 40% = 3)');
    if (s < 30) r.notes.push('Needs about ' + LEED.fmt(v.propDaily - v.baseDaily * 0.70) + ' L/day more savings for the first point.');
    if (v.users && v.days) r.notes.push('Annual saving ≈ ' + LEED.fmt((v.baseDaily - v.propDaily) * v.days) + ' L/yr');
    if (v.users == null) r.flags.push('Occupancy is assumed, not from building records.');
    return r;
  }
  }
});
