/* EAc4 — Renewable Energy
   Owner: Minh. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Built 2026-11-27 from Minh's deck "LEED v5 Renewable Energy & Grid Interactive — IA Building" (4 Nov 2026).
   "src" = where a fact came from; "low": true = estimate or illustrative figure. */
LEED.registerCredit({
  "code": "EAc4",
  "name": "Renewable Energy",
  "category": "EA",
  "owner": "Minh",
  "status": "draft",
  "points": {
    "nc": 5,
    "cs": 4
  },
  "documentation": {
    "route": "New Construction, Tier 1 on-site PV (capacity and % of annual site energy)",
    "page": 333,
    "rows": [
      {
        "option": "All tiers",
        "doc": "USGBC calculator",
        "status": "Missing",
        "have": "The study uses its own estimate, not the calculator.",
        "need": "Required"
      },
      {
        "option": "All tiers",
        "doc": "Confirmation of renewable attribute ownership and tier criteria",
        "status": "Missing",
        "have": "Not confirmed.",
        "need": "Required"
      },
      {
        "option": "Tier 1",
        "doc": "Plans confirming the renewable systems and rated capacity (DC and AC)",
        "status": "Partial",
        "have": "Roof areas measured on the 3D massing model (2019 drawings). No PV layout; roof structure and shading not checked.",
        "need": "Required"
      },
      {
        "option": "Tier 1 · % of energy",
        "doc": "Inputs and method for annual renewable generation",
        "status": "Partial",
        "have": "PV yield 1,005 kWh/kWp·yr (Taipower 2025). Building energy uses an EUI of 79–158 kWh/m²·yr, not meter data.",
        "need": "Required"
      },
      {
        "option": "Tier 1 · % of energy",
        "doc": "Summary of measured data for annual generation",
        "status": "Missing",
        "have": "No meter data for IA yet.",
        "need": "Required"
      },
      {
        "option": "Tier 2",
        "doc": "Evidence that energy attribute certificates are Green-e or equivalent",
        "status": "Missing",
        "have": "T-REC equivalence not confirmed.",
        "need": "If pursued"
      },
      {
        "option": "Third-party systems",
        "doc": "Purchase letter or contract (PPA) for the targeted threshold",
        "status": "Missing",
        "have": "Whether Taiwan Tech can sign a PPA for IA is unknown; no price.",
        "need": "If pursued"
      }
    ],
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026)",
    "notCounted": "Core and Shell Option 2 (solar-ready roof) and the social-impact project path."
  },
  "official": {
    "range": "New Construction (1–5 points) · Core and Shell (1–4 points)",
    "platinum": "Platinum: 100% of site energy use (New Construction) or base building energy use (Core and Shell) from any combination of Tier 1, Tier 2, and Tier 3 renewable energy is required.",
    "intent": "To encourage and recognize the use of renewable energy to reduce environmental and economic impacts associated with fossil fuel energy use and increase the supply of new renewable energy within the electrical grid, thereby fostering a just transition to a green economy.",
    "impactLead": "EAc4 directly supports this LEED v5 impact area:",
    "impacts": [
      {
        "area": "Decarbonization",
        "t": "Supplies or procures renewable energy and expands clean generation capacity to displace fossil-fuel-based power."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Energy and Atmosphere > EAc4, p. 109; Appendix I",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: tiers pp. 319–322; capacity method pp. 324–326; eligibility and contracts pp. 320–329; documentation pp. 334–335",
      "Taipower; Green-e; Chang et al. (2025); Wang (2016)"
    ]
  },
  "officialOptions": [
    {
      "name": "Option 1. Renewable Energy Supply or Procurement (Tier 1/2/3 points add together)",
      "points": "1-5 NC / 1-4 CS"
    },
    {
      "name": "Option 2. Renewable Energy Readiness (Core and Shell only)",
      "points": "1 (CS)"
    }
  ],
  "intent": {
    "t": "Run the building on renewable energy: generate it on site, contract new renewable plants, or buy certified renewable energy, with points for the share of the building's annual energy it covers.",
    "src": "deck:Minh EAc4+6 s5"
  },
  "requirements": [
    {
      "t": "Tier 1: on-site generation (PV, solar thermal, wind) on the site, the campus or a social impact project. Only usable energy counts (after inverter and other losses).",
      "src": "deck:Minh EAc4+6 s5, s8"
    },
    {
      "t": "Tier 2: new off-site supply, i.e. a long-term contract (PPA) with a plant built within 5 years before the contract or starting within 2 years of occupancy.",
      "src": "deck:Minh EAc4+6 s11"
    },
    {
      "t": "Tier 3: certified off-site energy (Green-e or equivalent, plants up to 15 years old). On its own it earns at most 2 points.",
      "src": "deck:Minh EAc4+6 s12"
    },
    {
      "t": "Points from the three tiers add up, capped at 5 (NC). Contracts are counted over 10 years, certificates must be retired for the project, energy must be generated no earlier than 18 months before submission, and Tier 2–3 must be in the same country.",
      "src": "deck:Minh EAc4+6 s5, s15"
    },
    {
      "t": "Annual site energy = all energy the building uses (electricity, fuel, district energy); separately metered EV charging is left out.",
      "src": "deck:Minh EAc4+6 s14"
    }
  ],
  "options": [
    {
      "name": "Tier 1 capacity method",
      "points": "1-2",
      "t": "Rated PV capacity ≥ A × 10.8 W/m² = 1 pt, A × 21.6 W/m² = 2 pts, where A = gross floor area of the three largest floors. Above 2 points the % of site energy method is required.",
      "src": "deck:Minh EAc4+6 s7, s9"
    },
    {
      "name": "% of annual site energy",
      "points": "1-5",
      "t": "Tier 1: 5% / 10% / 20% / 35% = 1–4 pts. Tier 2: 20% / 40% / 60% / 80% = 1–4 pts. Tier 3: 50% / 100% = 1–2 pts. 100% from Tier 1 and/or Tier 2 = 5 pts.",
      "src": "deck:Minh EAc4+6 s7"
    }
  ],
  "v4v5": {
    "t": "In LEED v4 this was two credits scored by energy cost; v5 combines them, scores by share of site energy and favours new renewable supply.",
    "src": "drive:LEED-DOC-INFORMATION.docx"
  },
  "ia": {
    "existing": [
      {
        "t": "No renewable energy on site or contracted.",
        "src": "deck:Minh EAc4+6 s33"
      },
      {
        "t": "11 storeys on a small footprint: A (three largest floors, 4F–6F) = 1,840 m², so 2 points need 39.8 kWp of PV.",
        "src": "deck:Minh EAc4+6 s9"
      },
      {
        "t": "Usable roofs: main roof PV zone 125 m² (+48.30 m), 11F terrace paving 128 m² (+43.00 m), planting beds 215 m².",
        "src": "deck:Minh EAc4+6 s30"
      },
      {
        "t": "Estimated annual site energy 566–1,131 MWh (EUI 79–158 kWh/m²·yr × 7,158 m²).",
        "src": "deck:Minh EAc4+6 s29",
        "low": true
      },
      {
        "t": "The ground-floor café cooks with electricity only, so renewable electricity alone can reach 100%.",
        "src": "deck:Minh EAc4+6 s14"
      }
    ],
    "locations": [
      {
        "t": "Rooftop PV, main roof zone (125 m²)",
        "where": "Roof, +48.30 m",
        "src": "deck:Minh EAc4+6 s30"
      },
      {
        "t": "PV on 11F terrace paving (128 m²)",
        "where": "11F terrace, +43.00 m",
        "src": "deck:Minh EAc4+6 s30"
      },
      {
        "t": "Optional PV pergola over planting (215 m²)",
        "where": "11F terrace planting beds",
        "src": "deck:Minh EAc4+6 s30"
      }
    ],
    "proposals": [
      {
        "t": "Rooftop PV on the main roof + 11F terrace, about 40 kWp (39.8 kWp needed for 2 points by the capacity method).",
        "addresses": "Tier 1 capacity method, 2 pts",
        "src": "deck:Minh EAc4+6 s30, s34"
      },
      {
        "t": "Wheeled corporate PPA with a new wind or solar plant covering about 93–97% of site energy, so Tier 1 + Tier 2 = 100%.",
        "addresses": "Tier 2; 100% renewable = 5 pts and the Platinum requirement",
        "src": "deck:Minh EAc4+6 s34"
      },
      {
        "t": "Alternative: Taiwan T-RECs, if Green-e equivalence can be shown (Tier 3, max 2 points).",
        "addresses": "Tier 3",
        "src": "deck:Minh EAc4+6 s12"
      }
    ],
    "score": {
      "existing": 0,
      "proposed": 5,
      "note": "Recommended strategy B: ≈40 kWp PV + new-plant PPA for 100% = 5/5 and meets the LEED v5 Platinum 100% renewable requirement. On-site PV alone = 2/5. Estimates use assumed energy use.",
      "change": "About 40 kWp of rooftop solar, plus a renewable power contract for the rest."
    },
    "evidence": [
      {
        "t": "Roof areas measured on the 3D massing model built from the 2019 completion drawings.",
        "src": "deck:Minh EAc4+6 s28"
      },
      {
        "t": "PV yield 1,005 kWh/kWp·yr (Taipei average 2025, Taipower).",
        "src": "deck:Minh EAc4+6 s29"
      }
    ],
    "costs": [
      {
        "item": "Rooftop PV, 40 kWp",
        "quantity": "40 kWp",
        "unit_rate": "≈ NT$60,000 per kWp",
        "total": "≈ NT$2,400,000",
        "source": "Illustrative figure (Minh, IA Model Credit Brief)",
        "src": "3D model/IA_Model_Credit_Brief.xlsx"
      },
      {
        "item": "New-plant PPA (Tier 2)",
        "quantity": "≈ 93–97% of 566–1,131 MWh/yr",
        "unit_rate": "",
        "total": "",
        "source": "No reliable rate yet: contract price to be quoted"
      }
    ],
    "assumptions": [
      {
        "t": "EUI 79 (university average) to 158 kWh/m²·yr (office mid-point); annual load factor 0.35.",
        "src": "deck:Minh EAc4+6 s29",
        "low": true
      },
      {
        "t": "Modules 210 W/m² covering 75% of each roof zone; shading from the roof screen not modelled.",
        "src": "deck:Minh EAc4+6 s29, s30",
        "low": true
      }
    ],
    "toVerify": [
      {
        "t": "Measured annual energy use of IA (meter data) to replace the EUI estimate.",
        "src": "deck:Minh EAc4+6 s29"
      },
      {
        "t": "Structural capacity and shading of the roof and terrace.",
        "src": "deck:Minh EAc4+6 s30"
      },
      {
        "t": "Whether Taiwan Tech can sign a wheeled PPA for IA; T-REC Green-e equivalence.",
        "src": "deck:Minh EAc4+6 s11, s12"
      }
    ],
    "boundary": {
      "t": "Roof area (boundary 4) for on-site PV.",
      "src": "Howard, D2_credit_legend.png"
    },
    "figures": [
      {
        "img": "assets/img/EAc4/roof-plan.jpg",
        "caption": "Roof plan: the main roof and rooftop structures where the solar panels would go.",
        "src": "Completion drawings (Hsiao Li-Jen Architect & Associates, 2019)"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "Roof plan: main roof PV zone (125 m²), 11F terrace (128 m²), planting beds (215 m²), water tanks, stair B structure"
    ],
    "rhino": [
      "Minh's interactive model already shows PV layouts: https://lycongminh197.github.io/ia-energy-model"
    ],
    "notes": "Minh presents EAc4 and EAc6 together (7 points max)."
  },
  "openItems": [
    {
      "kind": "missing",
      "t": "Price of the renewable power purchase agreement (Tier 2), or mark it 'no reliable estimate'."
    },
    {
      "kind": "check",
      "t": "Uses the low energy case (566 MWh); confirm with meter data or show both cases."
    }
  ],
  "learn": {
    "oneLine": "Cover the building's energy use with renewable energy, made on site or bought.",
    "why": "Renewable supply cuts the carbon from the electricity a building uses. LEED v5 Platinum now requires 100% renewable energy.",
    "howPoints": [
      {
        "name": "On-site (Tier 1)",
        "what": "Solar panels on the roof or campus. Points by panel capacity (up to 2) or by share of the building's energy (5–35% = 1–4).",
        "points": "1–4"
      },
      {
        "name": "New off-site (Tier 2)",
        "what": "A long-term contract with a newly built wind or solar plant: 20/40/60/80% of energy = 1–4 points.",
        "points": "1–4"
      },
      {
        "name": "Certificates (Tier 3)",
        "what": "Certified renewable energy from existing plants: 50% = 1 point, 100% = 2.",
        "points": "1–2"
      },
      {
        "name": "100% from Tier 1 + 2",
        "what": "Covering all energy with on-site and new off-site supply.",
        "points": "5"
      }
    ],
    "cap": "Tiers add up, to a maximum of 5 points.",
    "terms": [
      {
        "term": "PV",
        "def": "Photovoltaic: solar panels that make electricity."
      },
      {
        "term": "PPA",
        "def": "Power purchase agreement: a long-term contract to buy a plant's power."
      },
      {
        "term": "T-REC",
        "def": "Taiwan Renewable Energy Certificate."
      }
    ],
    "story": "IA's roof is small, so solar panels alone cover only about 4–7% of its energy, worth 2 points. A contract with a new wind or solar plant for the rest reaches 100% renewables, the full 5 points and the Platinum requirement. The panels cost about NT$2.4 million; the contract price is still unknown.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      { "id": "areaA", "label": "A: gross floor area of the three largest floors", "unit": "m²", "type": "number", "required": false, "help": "All floors if the building has three or fewer." },
      { "id": "pvKW", "label": "On-site PV rated capacity (DC)", "unit": "kWp", "type": "number", "required": false },
      { "id": "siteEnergy", "label": "Annual site energy use", "unit": "MWh/yr", "type": "number", "required": false },
      { "id": "pvYield", "label": "PV yield", "unit": "kWh/kWp·yr", "type": "number", "required": false, "help": "Taipei average ≈ 1,005." },
      { "id": "tier2", "label": "New off-site supply (Tier 2) share of site energy", "unit": "%", "type": "number", "required": false },
      { "id": "tier3", "label": "Certified off-site energy (Tier 3) share", "unit": "%", "type": "number", "required": false }
    ],
    "sample": { "areaA": 1840, "pvKW": 0, "siteEnergy": 566, "pvYield": 1005, "tier2": 0, "tier3": null },
    "evaluate": function (v, ctx) {
      var r = { points: 0, notes: [], flags: [] };
      if (v.pvKW == null && v.tier2 == null && v.tier3 == null) { r.points = null; return r; }
      var cap = ctx.projectType === "CS" ? 4 : 5;
      var pvCap = 0, t1 = 0, t1pct = 0;
      if (v.pvKW != null) {
        if (v.areaA) {
          var wm2 = v.pvKW * 1000 / v.areaA;
          pvCap = wm2 >= 21.6 ? 2 : wm2 >= 10.8 ? 1 : 0;
          r.notes.push("PV " + v.pvKW + " kWp = " + wm2.toFixed(1) + " W/m² of A → " + pvCap + " pt by capacity (10.8 = 1, 21.6 = 2)");
        } else r.flags.push("Enter A (three largest floors) to use the capacity method.");
        if (v.siteEnergy && v.pvYield) {
          t1pct = v.pvKW * v.pvYield / 1000 / v.siteEnergy * 100;
          var byPct = t1pct >= 35 ? 4 : t1pct >= 20 ? 3 : t1pct >= 10 ? 2 : t1pct >= 5 ? 1 : 0;
          r.notes.push("PV covers " + t1pct.toFixed(1) + "% of site energy → " + byPct + " pt by %");
          t1 = Math.max(pvCap, byPct);
        } else t1 = pvCap;
      }
      var p2 = v.tier2 || 0, t2 = p2 >= 80 ? 4 : p2 >= 60 ? 3 : p2 >= 40 ? 2 : p2 >= 20 ? 1 : 0;
      var p3 = v.tier3 || 0, t3 = p3 >= 100 ? 2 : p3 >= 50 ? 1 : 0;
      if (v.tier2 != null) r.notes.push("Tier 2 " + p2 + "% → " + t2 + " pt");
      if (v.tier3 != null) r.notes.push("Tier 3 " + p3 + "% → " + t3 + " pt");
      var total = t1 + t2 + t3;
      var renewable = t1pct + p2 + p3;
      if (t1pct + p2 >= 100) { total = 5; r.notes.push("Tier 1 + Tier 2 cover 100% → 5 pt"); }
      r.points = Math.min(total, cap);
      if (v.siteEnergy == null) r.flags.push("Annual site energy unknown: % shares cannot be checked.");
      if (renewable < 100) r.flags.push("LEED v5 Platinum requires 100% renewables under EAc4 (now ≈ " + renewable.toFixed(0) + "%).");
      r.flags.push("Energy use is an estimate unless taken from meter data.");
      return r;
    }
  }
});
