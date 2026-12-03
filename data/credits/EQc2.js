/* EQc2 — Occupant Experience
   Owner: Vincent. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Scaffolded 2026-11-26 from the class deck. "src" = where a fact came from; "low": true = read off an image or inferred. */
LEED.registerCredit({
  "code": "EQc2",
  "name": "Occupant Experience",
  "category": "EQ",
  "owner": "Vincent",
  "status": "draft",
  "points": {
    "nc": 7,
    "cs": 7
  },
  "documentation": {
    "route": "Options 1–5, assessed for one 6F room (RA0601)",
    "page": 479,
    "rows": [
      {
        "option": "Option 1 · Integrated biophilic",
        "doc": "Narrative of the five biophilic design principles",
        "status": "Missing",
        "have": "Proposal (operable shades, plants) described in the class study; no narrative in the USGBC template.",
        "need": "Required"
      },
      {
        "option": "Option 1 · Integrated biophilic",
        "doc": "Evidence of indoor biophilic features",
        "status": "Partial",
        "have": "6F site photos and view analysis.",
        "need": "Required"
      },
      {
        "option": "Option 1 · Quality views",
        "doc": "View percentage, calculator or simulation, and drawings",
        "status": "Missing",
        "have": "Quality-view area not calculated.",
        "need": "Required"
      },
      {
        "option": "Option 2 · Adaptable",
        "doc": "Narrative of variability and optionality strategies, and a quiet space",
        "status": "Partial",
        "have": "Some adjustable desks; no dedicated quiet space.",
        "need": "Required"
      },
      {
        "option": "Option 3 · Thermal",
        "doc": "Design documentation per ASHRAE 55-2023",
        "status": "Missing",
        "have": "Personal desk fans proposed; no comfort design documents.",
        "need": "Required"
      },
      {
        "option": "Option 4 · Sound",
        "doc": "USGBC calculator and acoustic strategies or measurements",
        "status": "Missing",
        "have": "HVAC 48 dBA and partition STC values are assumed, not measured.",
        "need": "Required"
      },
      {
        "option": "Option 5 · Solar glare",
        "doc": "Contract documents for glare-control devices and plans of occupied spaces",
        "status": "Partial",
        "have": "Translucent roller shades seen on site; 6F plan available.",
        "need": "Required"
      },
      {
        "option": "Option 5 · Electric lighting",
        "doc": "Lighting specs (luminance, UGR, colour rendering)",
        "status": "Missing",
        "have": "LED 4000 K, CRI ≥ 80 assumed, not from specifications.",
        "need": "Required"
      },
      {
        "option": "Option 5 · Daylight",
        "doc": "Daylight simulation report (sDA, ASE)",
        "status": "Missing",
        "have": "No daylight simulation yet.",
        "need": "Required"
      }
    ],
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026)",
    "notCounted": "A whole-building result would need the same documents for all regularly occupied floors."
  },
  "official": {
    "range": "New Construction (1–7 points)",
    "intent": "To move beyond neutral or sufficient spaces toward human-centered design that supports customization, enjoyment, and emotional connections between people and the building, thus increasing the likelihood of consistent satisfaction and ongoing stewardship.",
    "impactLead": "EQc2 directly supports two LEED v5 impact areas:",
    "impacts": [
      {
        "area": "Quality of Life",
        "t": "Enhances occupant health, comfort, and well-being through improved indoor environmental quality and a positive indoor experience."
      },
      {
        "area": "Ecological Conservation and Restoration",
        "t": "Encourages healthier relationships between occupants and the natural environment through strategies such as access to nature, daylight, and biophilic design."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Indoor Environmental Quality > EQc2, p. 157 ff.",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: EQc2 starts p. 463",
      "ASHRAE 55 (thermal comfort); IES LM-83 (daylight); Kellert and Calabrese (biophilic design)"
    ]
  },
  "officialOptions": [
    {
      "name": "Option 1. Biophilic Environment (Path 1 Integrated Biophilic Design 1; Path 2 Quality Views 2-3; Path 3 Outdoor Connections 1, CS only)",
      "points": "1-4"
    },
    {
      "name": "Option 2. Adaptable Environment (NC)",
      "points": "1"
    },
    {
      "name": "Option 3. Thermal Environment (NC)",
      "points": "1"
    },
    {
      "name": "Option 4. Sound Environment (Path 1 Mapping Acoustic Expectations 1 OR Path 2 Acoustic Criteria 2) (NC)",
      "points": "1-2"
    },
    {
      "name": "Option 5. Lighting Environment (Option 2 for CS): Path 1 Solar Glare 1; Path 2 Quality Electric Lighting 1; Path 3 Proximity to Windows for Daylight Access 1; Path 4 Daylight Simulation 1-4",
      "points": "1-6"
    }
  ],
  "intent": {
    "t": "Move beyond neutral spaces to human-centered design that supports customization, enjoyment and emotional connection between people and the building.",
    "src": "deck:Vincent_EQc2.pdf s4"
  },
  "requirements": [
    {
      "t": "Five options summed, capped at 7 points (14 theoretically available).",
      "src": "deck:Vincent_EQc2.pdf s15"
    },
    {
      "t": "NC & Core/Shell eligible (1-7 pts).",
      "src": "deck:Vincent_EQc2.pdf s1"
    }
  ],
  "options": [
    {
      "name": "Option 1 Biophilic Environment",
      "points": "1-4",
      "t": "Path 1 integrated biophilic design (5 Kellert & Calabrese principles) 1 pt; Path 2 quality views 75% regularly occupied area =2, 90% =3 (within 3x window head height); Path 3 outdoor connection (C&S only) within 200 ft/60 m 1 pt.",
      "src": "deck:Vincent_EQc2.pdf s5; deck:Vincent_EQc2.pdf s15"
    },
    {
      "name": "Option 2 Adaptable Environment",
      "points": 1,
      "t": "Occupant choice across thermal, sound, light + mandatory quiet space; height variety; sensory zoning.",
      "src": "deck:Vincent_EQc2.pdf s6; deck:Vincent_EQc2.pdf s15"
    },
    {
      "name": "Option 3 Thermal Environment",
      "points": 1,
      "t": "ASHRAE 55-2023; avoid overcooling; seasonal setpoints; metabolic task support.",
      "src": "deck:Vincent_EQc2.pdf s6; deck:Vincent_EQc2.pdf s15"
    },
    {
      "name": "Option 4 Sound Environment",
      "points": "1-2",
      "t": "Path 1 acoustic expectation mapping 1 pt OR Path 2 acoustic criteria compliance 2 pts (100% of classrooms/core learning spaces; others >=75% of occupied spaces).",
      "src": "deck:Vincent_EQc2.pdf s7; deck:Vincent_EQc2.pdf s8; deck:Vincent_EQc2.pdf s9"
    },
    {
      "name": "Option 5 Lighting Environment",
      "points": "1-6",
      "t": "Path 1 solar glare control 1; Path 2 quality electric lighting (UGR, <6,000 cd/m2) 1; Path 3 within 20 ft/6 m of glazing 1; Path 4 daylight simulation sDA300/50% & ASE1000,250 per IES LM-83-23: >=40/55/65/75% -> 1-4.",
      "src": "deck:Vincent_EQc2.pdf s11; deck:Vincent_EQc2.pdf s15"
    }
  ],
  "v4v5": {
    "t": "v4 had separate credits (thermal comfort, interior lighting, daylight, quality views, acoustics); v5 consolidates into EQc2 with 5 options. ASHRAE 55-2010 -> 55-2023; IES LM-83-12 -> LM-83-23 (sDA 150/50% allowance for non-visual zones); acoustics shift to early expectation mapping; C&S focus on outdoor connection, glare control, tenant guidelines (IPp4).",
    "src": "deck:Vincent_EQc2.pdf s12; deck:Vincent_EQc2.pdf s13; deck:Vincent_EQc2.pdf s14"
  },
  "ia": {
    "existing": [
      {
        "t": "Scope: Room RA0601, IGS & NTUST AI Game Research Center, 6F, 293 m².",
        "src": "Vincent_EQc2 Revision 2.pdf p33"
      },
      {
        "t": "Biophilic 0 pt: semi-permanent window closures block views and daylight; no plants or natural elements.",
        "src": "Vincent_EQc2 Revision 2.pdf p37",
        "low": true
      },
      {
        "t": "Adaptable 1 pt: some desks are ergonomically adjustable (no dedicated quiet space).",
        "src": "Vincent_EQc2 Revision 2.pdf p37"
      },
      {
        "t": "Thermal 0 pt: no personal fans; probably no hydronic floor.",
        "src": "Vincent_EQc2 Revision 2.pdf p37",
        "low": true
      },
      {
        "t": "Sound 0 pt: exposed HVAC about 48 dBA, drywall about STC 38, steel door about STC 30 (assumed).",
        "src": "Vincent_EQc2 Revision 2.pdf p37",
        "low": true
      },
      {
        "t": "Lighting 1 pt: translucent roller shades diffuse glare; LED 4000K, CRI ≥ 80, 350–500 lux (assumed).",
        "src": "Vincent_EQc2 Revision 2.pdf p38",
        "low": true
      }
    ],
    "locations": [
      {
        "t": "Room RA0601 and meeting rooms",
        "src": "Vincent_EQc2 Revision 2.pdf p33",
        "where": "6F, north bay"
      },
      {
        "t": "View A toward the Shimizu-designed building, view B toward NTU Hospital",
        "src": "Vincent_EQc2 Revision 2.pdf p34",
        "where": "6F windows"
      }
    ],
    "proposals": [
      {
        "t": "Remove window closures, use manually operable roller shades; add indoor plants.",
        "src": "Vincent_EQc2 Revision 2.pdf p39",
        "addresses": "Option 1 Biophilic, 1 pt"
      },
      {
        "t": "Personal desk fans for thermal comfort (one per user, 30 users).",
        "src": "Vincent_EQc2 Revision 2.pdf p39",
        "addresses": "Option 3 Thermal, 1 pt"
      },
      {
        "t": "Replace indoor drywall with STC 48 partitions.",
        "src": "Vincent_EQc2 Revision 2.pdf p39",
        "addresses": "Option 4 Sound, 1 pt"
      },
      {
        "t": "Solar control film to 45% VLT so shades can stay open.",
        "src": "Vincent_EQc2 Revision 2.pdf p40",
        "addresses": "Option 5 Lighting, 2 pts"
      }
    ],
    "score": {
      "existing": 2,
      "proposed": 6,
      "note": "Scope: one 6F room (RA0601, AI Game Research Center, 293 m²), chosen because EQc2 is about the indoor environment and a whole-building study was too large for the course. Room result: 2 today → 6 proposed. A whole-building score would need the same check on all regularly occupied floors.",
      "change": "Operable shades and plants, personal desk fans for comfort, and quieter partitions (6F room studied)."
    },
    "evidence": [
      {
        "t": "6F plan, site photos and view analysis.",
        "src": "Vincent_EQc2 Revision 2.pdf p33-36"
      },
      {
        "t": "Option-by-option comparison table.",
        "src": "Vincent_EQc2 Revision 2.pdf p41"
      }
    ],
    "costs": [
      {
        "item": "Indoor plants (hanging + desk sets)",
        "quantity": "30 users",
        "unit_rate": "≈ NT$900 / set",
        "total": "NT$27,000",
        "source": "Vincent, assumed"
      },
      {
        "item": "Personal desk fans",
        "quantity": "30 users",
        "unit_rate": "≈ NT$600 / unit",
        "total": "NT$18,000",
        "source": "Vincent, assumed"
      },
      {
        "item": "Drywall STC 48",
        "quantity": "342 m",
        "unit_rate": "≈ NT$3,300 / m",
        "total": "NT$1,128,600",
        "source": "Vincent, assumed"
      },
      {
        "item": "Solar control film",
        "quantity": "34.26 m²",
        "unit_rate": "≈ NT$2,000 / m²",
        "total": "NT$68,520",
        "source": "Vincent, assumed"
      },
      {
        "item": "Total",
        "quantity": "",
        "unit_rate": "",
        "total": "≈ NT$1,242,120",
        "source": "Vincent, Revision 2 p41 (assumed unit costs; desk fans replace the NT$2.64 M hydronic slab of Revision 1)"
      }
    ],
    "assumptions": [
      {
        "t": "Most existing conditions are assumed, not measured (HVAC noise, STC values, lighting specs).",
        "src": "Vincent_EQc2 Revision 2.pdf p37-38",
        "low": true
      },
      {
        "t": "3D model is a draft from floor plans, to be updated to real conditions (target 2 Dec).",
        "src": "Vincent, Notes for Minh.txt"
      }
    ],
    "toVerify": [
      {
        "t": "Daylight simulation (sDA/ASE) and quality-view area.",
        "src": "Vincent_EQc2 Revision 2.pdf"
      },
      {
        "t": "Acoustic measurements (HVAC dBA, partition STC).",
        "src": "Vincent_EQc2 Revision 2.pdf"
      },
      {
        "t": "Whether one room can represent the building's regularly occupied area.",
        "src": "TODO"
      }
    ],
    "boundary": {
      "t": "6F plan shows an adjacent building with a classroom (教室) across a blue-highlighted strip on the east side - possibly the bridge/link to TR; not discussed.",
      "src": "deck:Vincent_EQc2.pdf s33; deck:Vincent_EQc2.pdf s34",
      "low": true
    },
    "figures": [
      {
        "img": "assets/img/EQc2/6F-plan.jpg",
        "caption": "6F plan: the incubation/research space RA0601 (育成中心), the room assessed for this credit, with windows along both long facades.",
        "src": "Completion drawings (Hsiao Li-Jen Architect & Associates, 2019)"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "6F: highlight RAO601 and the research-center floor area; label current use 'IGS & NTUST AI Game Research Center' vs drawing label 育成中心.",
      "6F: mark perimeter windows and 6 m daylight band / 3x head-height view zone (data TODO).",
      "Site plan: draw view cones A (toward Shimizu-designed building) and B (toward NTU Hospital)."
    ],
    "rhino": [
      "Layer EQ2_ViewCones: view cones A and B from 6F.",
      "Layer EQ2_6F_Interior: RAO601 and research-floor partitions (optional).",
      "Check east-side link to adjacent building on 6F (possible TR bridge)."
    ],
    "notes": "IA section is descriptive only (one room / floor, photos, view cones) - no compliance verdict, no existing or proposed points, no costs. Drawing label (Incubation Center) conflicts with current use (AI Game Research Center). Case studies: Kendeda, The Edge, Bullitt Center."
  },
  "openItems": [
    {
      "kind": "check",
      "t": "Scope is one 6F room by design; the site labels it clearly. A whole-building score would need the other occupied floors."
    },
    {
      "kind": "missing",
      "t": "Daylight simulation and acoustic measurements to replace the assumed conditions."
    },
    {
      "kind": "check",
      "t": "A floor plan is now shown; mark the room and views on it."
    }
  ],
  "learn": {
    "oneLine": "Make indoor spaces pleasant to be in: views, daylight, comfort, quiet and good light.",
    "why": "People spend most of their time indoors. Daylight, views of nature, comfortable temperatures and quiet rooms affect health, focus and satisfaction.",
    "howPoints": [
      {
        "name": "Biophilic environment",
        "what": "Connections to nature, including quality views from most seats.",
        "points": "1–4"
      },
      {
        "name": "Adaptable environment",
        "what": "Choice and flexibility, such as adjustable desks and a quiet room.",
        "points": "1"
      },
      {
        "name": "Thermal environment",
        "what": "Comfortable temperatures that avoid overcooling.",
        "points": "1"
      },
      {
        "name": "Sound environment",
        "what": "Plan for quiet early, then meet acoustic targets.",
        "points": "1–2"
      },
      {
        "name": "Lighting environment",
        "what": "Glare control, good electric light, seats near windows and daylight.",
        "points": "1–6"
      }
    ],
    "cap": "Options add up, to a maximum of 7 points.",
    "terms": [
      {
        "term": "Quality views",
        "def": "A clear view outside from most regularly used seats."
      },
      {
        "term": "sDA",
        "def": "Spatial daylight autonomy: the share of floor area with enough daylight most of the year."
      },
      {
        "term": "STC",
        "def": "Sound transmission class: how well a wall blocks sound."
      }
    ],
    "story": "This study looks at one 6th-floor room, the AI Game Research Center (293 m²), as a sample of IA's indoor spaces. Today it earns about 2 points; opening the blocked windows, adding plants and desk fans, better partitions and solar film would raise it to 6. The result applies to that room; the whole building would need the same check on every occupied floor, and the proposals cost about NT$1.24 million.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      {
        "id": "views",
        "label": "Regularly occupied floor area with quality views",
        "unit": "%",
        "type": "number",
        "required": false
      },
      {
        "id": "sda",
        "label": "Daylight: sDA300/50% achieved",
        "unit": "%",
        "type": "number",
        "required": false
      },
      {
        "id": "acoustic",
        "label": "Acoustics",
        "unit": "",
        "type": "select",
        "options": [
          "",
          "none",
          "acoustic mapping done",
          "acoustic criteria met"
        ],
        "required": false
      }
    ],
    "sample": {"views": null, "sda": null, "acoustic": ""},
    "evaluate": function (v, ctx) {
    var r = { points: 0, notes: [], flags: ['Only views, daylight and acoustics are coded. Biophilic, adaptable and thermal options still to add (Vincent).'] };
    if (v.views == null && v.sda == null && !v.acoustic) { r.points = null; return r; }
    var p = 0, q;
    if (v.views != null) { q = v.views >= 90 ? 3 : v.views >= 75 ? 2 : 0; p += q; r.notes.push('Views ' + v.views + '% → ' + q + ' pt'); }
    if (v.sda != null) { q = v.sda >= 75 ? 4 : v.sda >= 65 ? 3 : v.sda >= 55 ? 2 : v.sda >= 40 ? 1 : 0; p += q; r.notes.push('Daylight sDA ' + v.sda + '% → ' + q + ' pt'); }
    if (v.acoustic === 'acoustic mapping done') { p += 1; r.notes.push('Acoustic mapping → 1 pt'); }
    if (v.acoustic === 'acoustic criteria met') { p += 2; r.notes.push('Acoustic criteria → 2 pt'); }
    r.points = Math.min(p, 7);
    return r;
  }
  }
});
