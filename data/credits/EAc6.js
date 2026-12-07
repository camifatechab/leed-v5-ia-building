/* EAc6 — Grid Interactive
   Owner: Minh. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Built 2026-11-27 from Minh's deck "LEED v5 Renewable Energy & Grid Interactive — IA Building" (4 Nov 2026).
   "src" = where a fact came from; "low": true = estimate or illustrative figure. */
LEED.registerCredit({
  "code": "EAc6",
  "name": "Grid Interactive",
  "category": "EA",
  "owner": "Minh",
  "status": "draft",
  "points": {
    "nc": 2,
    "cs": 2
  },
  "documentation": {
    "route": "Option 1 (energy storage / load flexibility) and Option 2 (demand response program)",
    "page": 354,
    "rows": [
      {
        "option": "All",
        "doc": "Description of the grid-interactive measures and grid context",
        "status": "Partial",
        "have": "Taipower time-of-use peak (16:00–22:00) and DR program described. Battery of about 150 kWh proposed.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Confirmation of interval meters and equipment that accept an external signal",
        "status": "Missing",
        "have": "Metering at IA not checked.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Documentation and affirmation of the storage and DR technology and controls",
        "status": "Missing",
        "have": "No battery or control design yet.",
        "need": "Required"
      },
      {
        "option": "Option 1",
        "doc": "Calculation showing the point threshold (energy use, peak demand, storage capacity)",
        "status": "Partial",
        "have": "Peak demand 184–369 kW estimated from EUI and an assumed load factor of 0.35, not measured.",
        "need": "Required"
      },
      {
        "option": "Option 1",
        "doc": "Narrative of the automatic load management controls",
        "status": "Missing",
        "have": "Not written.",
        "need": "Required"
      },
      {
        "option": "Option 2",
        "doc": "Proof of enrollment in a demand response program",
        "status": "Missing",
        "have": "IA's eligibility for Taipower DR through the campus account is unknown.",
        "need": "Required"
      }
    ],
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026)",
    "notCounted": "Option 3 (automatic DR controls) and Option 4 (islanding) are not pursued; Core and Shell rows."
  },
  "official": {
    "range": "New Construction (1–2 points) · Core and Shell (1–2 points)",
    "intent": "To enhance power resilience and position buildings as active partners contributing to grid decarbonization, reliability, and power affordability through integrated management of building loads in response to variable grid conditions.",
    "impactLead": "EAc6 directly supports this LEED v5 impact area:",
    "impacts": [
      {
        "area": "Decarbonization",
        "t": "Uses storage, demand response, load management, and power resilience to shift or shed loads during peak periods or high-carbon grid intervals, aiding grid decarbonization and reliability."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Energy and Atmosphere > EAc6, p. 120",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: options pp. 349–355; documentation pp. 355–356",
      "Taiwan Power Company: time-of-use and demand response programs"
    ]
  },
  "officialOptions": [
    {
      "name": "Option 1. Energy Storage",
      "points": "1-2"
    },
    {
      "name": "Option 2. Demand Response Program",
      "points": "1"
    },
    {
      "name": "Option 3. Automated Demand-Side Management (Path 1 System-Level Controls OR Path 2 Building Automation System)",
      "points": "1"
    },
    {
      "name": "Option 4. Power Resilience",
      "points": "1"
    }
  ],
  "intent": {
    "t": "Help the electricity grid: store energy, cut demand when the grid is stressed, and keep essential loads running during an outage.",
    "src": "deck:Minh EAc4+6 s4, s17"
  },
  "requirements": [
    {
      "t": "Required for every option: evaluate grid-interactive measures against the current and forecast grid, and install interval-recording meters and equipment that can accept an external signal.",
      "src": "deck:Minh EAc4+6 s17, s20"
    },
    {
      "t": "Option 1 Storage: battery 0.2 kWh per kW of peak electric demand = 1 pt, 0.4 = 2 pts (thermal: 1.0 / 2.0 kWh per kW of thermal peak), charged automatically off-peak.",
      "src": "deck:Minh EAc4+6 s19, s21"
    },
    {
      "t": "Option 2 Demand response: a DR contract of at least 1 year with a qualified provider, naming the systems that curtail.",
      "src": "deck:Minh EAc4+6 s19, s22"
    },
    {
      "t": "Option 3 Automated demand-side management: automate 2+ systems (Path 1) or a BAS that sheds ≥ 10% of peak for 1 h (Path 2).",
      "src": "deck:Minh EAc4+6 s19, s23"
    },
    {
      "t": "Option 4 Power resilience: on-site renewables + storage run critical loads for ≥ 72 h, islanded with an automatic transfer switch.",
      "src": "deck:Minh EAc4+6 s19, s24"
    },
    {
      "t": "On-site generation (including PV) cannot count toward Options 2 and 3. Options add up to a maximum of 2.",
      "src": "deck:Minh EAc4+6 s19"
    }
  ],
  "options": [],
  "v4v5": {
    "t": "LEED v4 Demand Response had two cases built around a contract and a 10% peak cut; v5 adds storage and resilience and asks for real automation.",
    "src": "drive:LEED-DOC-INFORMATION.docx"
  },
  "ia": {
    "existing": [
      {
        "t": "No storage, demand response contract or automated load shedding.",
        "src": "deck:Minh EAc4+6 s33"
      },
      {
        "t": "B2 is entirely mechanical, electrical and pump rooms, a natural place for controls and storage.",
        "src": "drive:LEED-DOC-INFORMATION.docx"
      },
      {
        "t": "Estimated peak electric demand 184–369 kW.",
        "src": "deck:Minh EAc4+6 s29",
        "low": true
      },
      {
        "t": "Taiwan's grid peak is now 16:00–22:00 (Taipower time-of-use), which overlaps IA's late afternoon.",
        "src": "deck:Minh EAc4+6 s2, s20"
      }
    ],
    "locations": [
      {
        "t": "Battery storage",
        "where": "Outdoor cabinet on a raised plinth, east end of the site",
        "src": "Minh, 7 Dec 2026"
      },
      {
        "t": "Interval meter and automatic transfer switch",
        "where": "Main electrical service",
        "src": "deck:Minh EAc4+6 s25"
      }
    ],
    "proposals": [
      {
        "t": "About 150 kWh battery (2 points need 74–148 kWh at 0.4 kWh/kW of a 184–369 kW peak). In an outdoor cabinet on a raised plinth at the east end of the site: vented gas goes straight to open air, so no exhaust shaft, explosion venting or room sprinklers are needed, and firefighters reach it from the lane. The cheapest and easiest option to approve (Minh, 7 Dec 2026). Alternative: ice storage, which Taipower rewards with a preferential rate.",
        "addresses": "Option 1, 2 pts",
        "src": "deck:Minh EAc4+6 s31"
      },
      {
        "t": "Enrol in Taipower's Demand Response & Load Management Program through the Taiwan Tech campus account.",
        "addresses": "Option 2, 1 pt",
        "src": "deck:Minh EAc4+6 s22, s31"
      },
      {
        "t": "Automate HVAC and lighting (≥ 50% each); a 10% shed is only 18–37 kW.",
        "addresses": "Option 3, 1 pt",
        "src": "deck:Minh EAc4+6 s23, s31"
      }
    ],
    "score": {
      "existing": 0,
      "proposed": 2,
      "note": "≥ 75 kWh battery + Taipower DR already reaches the 2-point cap; ≈150 kWh battery and automated controls add margin. Islanding (Option 4) is not needed.",
      "change": "A battery of about 150 kWh and Taipower demand response."
    },
    "evidence": [
      {
        "t": "Peak demand estimated from EUI and an assumed annual load factor of 0.35.",
        "src": "deck:Minh EAc4+6 s29",
        "low": true
      },
      {
        "t": "Taipower DR program: 3,146 customers, about 2,750 MW contracted reduction (Aug 2023).",
        "src": "deck:Minh EAc4+6 s22"
      }
    ],
    "costs": [
      {
        "item": "Battery storage, 150 kWh",
        "quantity": "150 kWh",
        "unit_rate": "≈ NT$20,000 per kWh",
        "total": "≈ NT$3,000,000",
        "source": "Illustrative figure (Minh, IA Model Credit Brief)",
        "src": "3D model/IA_Model_Credit_Brief.xlsx"
      },
      {
        "item": "Taipower demand response enrolment",
        "quantity": "1 contract",
        "unit_rate": "",
        "total": "",
        "source": "No reliable estimate yet (program may pay incentives)"
      }
    ],
    "assumptions": [
      {
        "t": "Peak demand 184 kW (low) to 369 kW (high), from an assumed load factor.",
        "src": "deck:Minh EAc4+6 s29",
        "low": true
      },
      {
        "t": "Both cases are kept, as in EAc4: the 150 kWh battery gives 0.41 kWh/kW at the high peak and 0.82 at the low peak, so 2 points either way.",
        "src": "Minh, 7 Dec 2026"
      }
    ],
    "toVerify": [
      {
        "t": "Measured peak demand (Taipower bills / interval data).",
        "src": "deck:Minh EAc4+6 s29"
      },
      {
        "t": "IA's eligibility for Taipower DR through the campus electricity account.",
        "src": "deck:Minh EAc4+6 s22"
      },
      {
        "t": "Space for the battery cabinet and plinth at the east end of the site, and the cable route to the B2 electrical rooms.",
        "src": "Minh, 7 Dec 2026"
      }
    ],
    "boundary": {
      "t": "Building boundary, all floors (boundary 2).",
      "src": "Howard, D2_credit_legend.png"
    },
    "figures": [
      {
        "img": "assets/img/EAc6/B2-plan.jpg",
        "caption": "B2 plan: the Taipower substation (台電變電室), fire pump, air-handling and RO water rooms, where the grid controls and the battery cable would connect. The battery itself is in an outdoor cabinet at the east end of the site.",
        "src": "Completion drawings (Hsiao Li-Jen Architect & Associates, 2019)"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "Site plan: mark the outdoor battery cabinet at the east end; B2: mark the electrical rooms"
    ],
    "rhino": [
      "Minh's interactive model already shows battery, DR and islanding: https://lycongminh197.github.io/ia-energy-model"
    ],
    "notes": "Minh presents EAc4 and EAc6 together (7 points max)."
  },
  "openItems": [
    {
      "kind": "check",
      "t": "Space for the outdoor battery cabinet at the east end of the site (Minh moved it out of B2 on 7 Dec)."
    }
  ],
  "learn": {
    "oneLine": "Help the power grid at peak times and keep essential loads running in an outage.",
    "why": "Taiwan's grid is most stretched on summer evenings. Buildings that store energy or cut demand at peak times reduce blackouts and the need for new power plants.",
    "howPoints": [
      {
        "name": "Required first",
        "what": "Study how the building could help the grid, and install meters and equipment that can respond to a grid signal.",
        "points": "—"
      },
      {
        "name": "Energy storage",
        "what": "A battery or thermal storage sized to the building's peak demand.",
        "points": "1–2"
      },
      {
        "name": "Demand response",
        "what": "A contract with the power company to cut load when asked.",
        "points": "1"
      },
      {
        "name": "Automatic load shedding",
        "what": "Controls that automatically cut at least 10% of peak demand.",
        "points": "1"
      },
      {
        "name": "Power resilience",
        "what": "Solar plus storage running critical loads for 72 hours in a blackout.",
        "points": "1"
      }
    ],
    "cap": "Options add up, to a maximum of 2 points.",
    "terms": [
      {
        "term": "Peak demand",
        "def": "The highest power the building draws at one time."
      },
      {
        "term": "Demand response",
        "def": "Reducing power use when the grid asks."
      },
      {
        "term": "Islanding",
        "def": "Running the building on its own power when the grid is down."
      }
    ],
    "story": "IA has no battery or demand-response contract today. A battery of about 150 kWh plus Taipower's demand-response program would earn both points. The battery is estimated at about NT$3 million.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      { "id": "peakKW", "label": "Peak electric demand", "unit": "kW", "type": "number", "required": true },
      { "id": "batteryKWh", "label": "Battery storage capacity", "unit": "kWh", "type": "number", "required": false },
      { "id": "dr", "label": "Demand response contract (≥ 1 year)?", "unit": "yes/no", "type": "select", "options": ["", "yes", "no"], "required": false },
      { "id": "auto", "label": "Automated demand-side management (2+ systems or BAS shedding ≥ 10%)?", "unit": "yes/no", "type": "select", "options": ["", "yes", "no"], "required": false },
      { "id": "island", "label": "On-site renewables + storage run critical loads ≥ 72 h?", "unit": "yes/no", "type": "select", "options": ["", "yes", "no"], "required": false }
    ],
    "sample": { "peakKW": 369, "batteryKWh": 0, "dr": "no", "auto": "no", "island": "no" },
    "evaluate": function (v, ctx) {
      var r = { points: 0, notes: [], flags: ["Requires the grid evaluation, interval meters and signal-capable equipment for any option."] };
      var p = 0, s = 0;
      if (v.batteryKWh != null) {
        if (!v.peakKW) r.flags.push("Peak demand needed to size storage.");
        else {
          var ratio = v.batteryKWh / v.peakKW;
          s = ratio >= 0.4 ? 2 : ratio >= 0.2 ? 1 : 0;
          r.notes.push("Storage " + v.batteryKWh + " kWh = " + ratio.toFixed(2) + " kWh/kW → " + s + " pt (0.2 = 1, 0.4 = 2)");
        }
      }
      p += s;
      if (v.dr === "yes") { p += 1; r.notes.push("Demand response contract → 1 pt"); }
      if (v.auto === "yes") { p += 1; r.notes.push("Automated demand-side management → 1 pt"); }
      if (v.island === "yes") { p += 1; r.notes.push("Power resilience 72 h → 1 pt"); }
      if (v.batteryKWh == null && !v.dr && !v.auto && !v.island) { r.points = null; return r; }
      r.points = Math.min(p, 2);
      if (p > 2) r.notes.push("Capped at 2");
      if (v.peakKW != null) r.flags.push("Peak demand is an estimate unless taken from meter data.");
      return r;
    }
  }
});
