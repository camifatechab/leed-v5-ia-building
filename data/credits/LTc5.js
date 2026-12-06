/* LTc5 — Electric Vehicles
   Owner: Marc. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Scaffolded 2026-11-26 from the class deck. "src" = where a fact came from; "low": true = read off an image or inferred. */
LEED.registerCredit({
  "code": "LTc5",
  "name": "Electric Vehicles",
  "category": "LT",
  "owner": "Marc",
  "status": "draft",
  "points": {
    "nc": 2,
    "cs": 2
  },
  "documentation": {
    "route": "Option 1 (installed EVSE) and Option 2 (EV readiness)",
    "page": 102,
    "rows": [
      {
        "option": "Option 1 · EVSE",
        "doc": "Site plan of all parking spaces and the spaces with EVSE",
        "status": "Missing",
        "have": "Marc's B2 TR-garage photos (30 Sep) show the garage, but there is no parking inventory or plan marking the chosen spaces.",
        "need": "Required"
      },
      {
        "option": "Option 1 · EVSE",
        "doc": "Confirmation of the accessible EV space size (2.5 m wide plus 1.5 m aisle)",
        "status": "Missing",
        "have": "Not drawn yet.",
        "need": "Required"
      },
      {
        "option": "Option 1 · EVSE",
        "doc": "Calculation of the percentage of spaces with EVSE",
        "status": "Partial",
        "have": "Uses a 30-space prorated baseline; how the 30 spaces were derived is not shown.",
        "need": "Required"
      },
      {
        "option": "Option 1 · EVSE",
        "doc": "Product information showing the EVSE meet the criteria",
        "status": "Missing",
        "have": "No charger model or specification chosen.",
        "need": "Required"
      },
      {
        "option": "Option 2 · EV ready",
        "doc": "Site plan of all spaces and the EV-ready spaces",
        "status": "Missing",
        "have": "Same plan as Option 1; not available.",
        "need": "Required"
      },
      {
        "option": "Option 2 · EV ready",
        "doc": "Calculation of the percentage of EV-ready spaces",
        "status": "Partial",
        "have": "10 EV-ready spaces proposed on the 30-space baseline; the baseline needs confirming.",
        "need": "Required"
      },
      {
        "option": "Option 2 · EV ready",
        "doc": "Evidence of the electrical infrastructure for each EV-ready space",
        "status": "Missing",
        "have": "Spare capacity in the B2 switchboards and the conduit route are unknown.",
        "need": "Required"
      }
    ],
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026)"
  },
  "official": {
    "range": "New Construction (1–2 points) · Core and Shell (1–2 points)",
    "intent": "To encourage the use of EVs and infrastructure. To help reduce the negative health effects on communities by lowering greenhouse gas emissions and other pollutants emitted from conventionally fueled cars and trucks.",
    "impactLead": "LTc5 directly supports this LEED v5 impact area:",
    "impacts": [
      {
        "area": "Decarbonization",
        "t": "Promotes the adoption of electric vehicles alongside supporting charging infrastructure to lower greenhouse gas output and harmful exhaust emissions relative to traditional fossil-fuel transport."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Location and Transportation > LTc5, p. 33",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: LTc5 starts p. 98",
      "NFPA 70",
      "ENERGY STAR EVSE criteria",
      "LEED Campus Guidance"
    ]
  },
  "officialOptions": [
    {
      "name": "Option 1. Electric Vehicle Supply Equipment",
      "points": "1-2"
    },
    {
      "name": "Option 2. Electric Vehicle Readiness",
      "points": "1"
    }
  ],
  "intent": {
    "t": "Cut Scope 3 commuter emissions by supporting plug-in zero-emission vehicles (deck framing; official intent text not quoted).",
    "src": "deck:Marc_LTC7 IA.pptx s2"
  },
  "requirements": [
    {
      "t": "Option 1 Installed EVSE: 5% of spaces (min 2) -> 1 pt; 10% of spaces (min 4) -> 2 pts. Level 2 or Level 3 at 208-240V+, ENERGY STAR connected functionality, open protocols.",
      "src": "deck:Marc_LTC7 IA.pptx s2"
    },
    {
      "t": "Option 2 EV Readiness: 10% of spaces pre-wired -> 1 pt; dedicated 40A panel capacity, 208-240V branch circuits, raceways to junction boxes. Combine Opt 1 & 2 for max 2 pts.",
      "src": "deck:Marc_LTC7 IA.pptx s2"
    },
    {
      "t": "Mandatory gatekeeper: >= 1 EV charger at an accessible space; 8-ft stall + 5-ft access aisle; max 1:48 slope and reach ranges. Failure -> 0 points for entire credit.",
      "src": "deck:Marc_LTC7 IA.pptx s2"
    }
  ],
  "options": [
    {
      "name": "Option 1 - Installed EVSE",
      "points": "1-2",
      "t": "5% (min 2) -> 1; 10% (min 4) -> 2; L2/L3, 208-240V+, ENERGY STAR, open protocol",
      "src": "deck:Marc_LTC7 IA.pptx s2"
    },
    {
      "name": "Option 2 - EV Readiness",
      "points": 1,
      "t": "10% of spaces pre-wired; 40A panel capacity; 208-240V circuits; raceways to junction boxes",
      "src": "deck:Marc_LTC7 IA.pptx s2"
    }
  ],
  "v4v5": {
    "t": "v4 'Green Vehicles' renamed 'Electric Vehicles', removing incentives for combustion hybrids; v4 preferred parking (5% of spaces, paint only) eliminated - chargers or pre-wiring now required; EVSE quota v4 2% -> v5 5% (1 pt) / 10% (2 pts); Option 2 EV-ready formalized; ENERGY STAR smart-grid functionality connected to EAc6; accessibility raised from guidance to a gating requirement.",
    "src": "deck:Marc_LTC7 IA.pptx s3"
  },
  "ia": {
    "existing": [
      {
        "t": "IA Building: 11 floors above ground, 2 basement levels; GFA 7,158 m2; designed by Hsiao Li-Jen Architects; infill plot 40 m x 25 m between TR Building and campus athletics grounds.",
        "src": "deck:Marc_LTC7 IA.pptx s4"
      },
      {
        "t": "IA has no parking of its own: occupants and visitors use the shared campus garage in the neighbouring TR Building.",
        "src": "Marc, LTc5 summary v1.0 (Nov 2026) ch. 3–4"
      },
      {
        "t": "No chargers at the loading zones or surface parking next to IA.",
        "src": "deck:Marc_LTC7 IA.pptx s4"
      },
      {
        "t": "The campus's accessible parking spaces have no chargers, access aisles or step-free route to IA.",
        "src": "deck:Marc_LTC7 IA.pptx s4"
      },
      {
        "t": "The basement switchboards have no spare circuits reserved for chargers, and no conduit runs to the parking.",
        "src": "deck:Marc_LTC7 IA.pptx s4"
      },
      {
        "t": "The number of parking spaces that count for IA has not been calculated yet.",
        "src": "deck:Marc_LTC7 IA.pptx s4"
      }
    ],
    "locations": [
      {
        "t": "Existing surface parking stalls and loading zones (no EVSE)",
        "where": "site, north perimeter of IA",
        "src": "deck:Marc_LTC7 IA.pptx s4"
      },
      {
        "t": "Electrical switchboards / electrical rooms (origin of EV-ready conduits)",
        "where": "B2",
        "src": "deck:Marc_LTC7 IA.pptx s4; deck:Marc_LTC7 IA.pptx s5"
      },
      {
        "t": "Accessible EV stall with ramp connection",
        "where": "site, connecting to 1F galleria (exact stall location not specified)",
        "src": "deck:Marc_LTC7 IA.pptx s5"
      }
    ],
    "proposals": [
      {
        "t": "Parking baseline: IA's share of campus parking by floor area (campus spaces × IA floor area ÷ campus floor area) = 30 spaces. The campus parking inventory still has to be verified.",
        "addresses": "Sets the parking count that the thresholds are based on",
        "src": "deck:Marc_LTC7 IA.pptx s5"
      },
      {
        "t": "Place the charging and EV-ready spaces in the TR Building's shared garage: 1 dual-port Level 2 charger serving 2 spaces (1 accessible), 10 EV-ready spaces, 17 standard spaces.",
        "src": "Marc, LTc5 summary v1.0 (Nov 2026) ch. 7"
      },
      {
        "t": "1 dual-port Level 2 AC charger (7 kW/port, 220V/32A) serving 2 dedicated bays",
        "addresses": "Option 1, 5% threshold of 30-space baseline -> 1 pt",
        "src": "deck:Marc_LTC7 IA.pptx s5"
      },
      {
        "t": "Make 10 stalls EV-ready: spare 40 A circuits in the basement electrical room and conduit to weatherproof junction boxes at each stall.",
        "addresses": "Option 2, EV-ready spaces: 1 pt",
        "src": "deck:Marc_LTC7 IA.pptx s5"
      },
      {
        "t": "Accessible EV stall about 2.4 m wide with a 1.5 m aisle and an almost flat surface, a ramp to the ground-floor entrance, and charger controls within wheelchair reach.",
        "addresses": "Required: a charger at an accessible space",
        "src": "deck:Marc_LTC7 IA.pptx s5"
      },
      {
        "t": "OCPP 2.0.1 link to the Taiwan Tech campus EMS; automated load shifting to Taipower off-peak hours",
        "addresses": "open protocol / smart-grid functionality, supports EAc6, avoids demand surcharges",
        "src": "deck:Marc_LTC7 IA.pptx s5"
      }
    ],
    "score": {
      "existing": 0,
      "proposed": 2,
      "note": "Today 0/2: no charger at an accessible space. Proposed 2/2: 2 of 30 spaces with chargers (5%, at least 2 → 1 pt) + 10 EV-ready spaces (≥ 10% → 1 pt), located in the shared TR garage. The 30-space baseline depends on the campus parking inventory.",
      "change": "EV charging in the shared TR garage: 2 charging bays and 10 EV-ready spaces."
    },
    "evidence": [
      {
        "t": "Shared-parking justification, baseline method, EV layout concept and a compliance checklist.",
        "src": "Marc, LTc5 summary v1.0 (Nov 2026)"
      },
      {
        "t": "Summary (25 Nov 2026): IA has no underground parking (B2 is all MEP); parking is on perimeter driveways, north loading zones and shared campus lots. Existing 0/2: no accessible EV charger, no EVSE, no EV-ready conduit, parking denominator not yet prorated under LEED Campus Guidance. Plan: 30-space prorated baseline, 1 accessible stall + 1 dual-port Level 2 charger (2 of 30 = 5% → 1 pt), 10 EV-ready stalls (→ 1 pt).",
        "src": "Marc LTc7/LEEDv5 credit of Ev_261125_145513.pdf p1–4"
      },
      {
        "t": "Precedent: unnamed 8-story urban academic research facility, LEED Platinum; 10% L2 EVSE + 20% EV-ready conduit; dual-port chargers adjacent to ADA van stalls; load throttling 2-5 PM; >45 MT CO2e/yr commuter emissions displaced; 2 + 1 innovation pts.",
        "src": "deck:Marc_LTC7 IA.pptx s6"
      }
    ],
    "costs": [],
    "assumptions": [
      {
        "t": "30-space prorated baseline (calculation not shown).",
        "src": "deck:Marc_LTC7 IA.pptx s5"
      },
      {
        "t": "points_existing = 0 inferred from 'zero installed EVSE' and no EV-ready conduit.",
        "src": "deck:Marc_LTC7 IA.pptx s4",
        "low": true
      }
    ],
    "toVerify": [
      {
        "t": "Derivation of the 30-space baseline and actual count/location of surface stalls serving IA",
        "low": true
      },
      {
        "t": "Costs in NTD for charger, conduits, panel capacity, accessible stall works - none given",
        "low": true
      },
      {
        "t": "Spare electrical capacity in B2 switchboards; conduit route length B2 -> parking",
        "low": true
      },
      {
        "t": "Name/source of the precedent case study and its figures",
        "low": true
      },
      {
        "t": "Campus parking inventory, TR garage floor plan, electrical single-line diagram and charger specifications.",
        "src": "Marc, LTc5 summary v1.0 (Nov 2026) ch. 12"
      }
    ],
    "boundary": {
      "t": "IA has no on-site parking. LTc5 is assessed on IA's share of the shared garage in the TR Building, which serves several campus buildings.",
      "src": "deck:Marc_LTC7 IA.pptx s4; deck:Marc_LTC7 IA.pptx s5"
    },
    "figures": [
      {
        "img": "assets/img/LTc5/site-plan.jpg",
        "caption": "Ground floor and site plan of IA. The parking used for this credit is in the neighbouring TR Building's shared garage (TR garage plan still to be added).",
        "src": "Completion drawings (Hsiao Li-Jen Architect & Associates, 2019)"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "Site plan: mark existing surface parking stalls and loading zones along the IA north perimeter (no EVSE)",
      "Site plan: mark 2 bays served by 1 proposed dual-port Level 2 charger (exact bays TODO)",
      "Site plan: mark 10 proposed EV-ready stalls with NEMA 4X junction boxes (exact stalls TODO)",
      "Site plan: mark accessible EV stall (8 ft + 5 ft aisle, <2% slope) and ramp route to the 1F galleria",
      "B2 plan: mark electrical rooms/switchboards with reserved 40A capacity and conduit route to parking",
      "Site context: plot 40 m x 25 m between TR Building and athletics grounds"
    ],
    "rhino": [
      "Existing: surface parking and perimeter driveways on north side of IA (layer: LT_existing_parking)",
      "Proposed: dual-port EV charger pedestal + 2 marked EV bays (layer: LTc5_proposed_EVSE)",
      "Proposed: 10 EV-ready stalls with junction boxes (layer: LTc5_proposed_EVready)",
      "Proposed: accessible EV stall with access aisle and ramp to 1F galleria (layer: LTc5_proposed_accessible_EV)",
      "Proposed: conduit/raceway route from B2 electrical room to parking (layer: LTc5_proposed_conduit)"
    ],
    "notes": "Presentation file is named LTC7 but covers LTc5 Electric Vehicles. A second study covers the TR Building garage."
  },
  "openItems": [
    {
      "kind": "missing",
      "t": "Cost in NTD: charger, conduits and junction boxes, accessible stall (quantity × unit rate, source)."
    },
    {
      "kind": "missing",
      "t": "Campus parking inventory (to confirm the 30-space baseline) and a plan of the TR garage marking the chosen spaces."
    },
    {
      "kind": "check",
      "t": "10 EV-ready spaces proposed where 10% of 30 = 3 would meet the threshold; explain the choice or adjust."
    }
  ],
  "learn": {
    "oneLine": "Provide charging for electric cars so commuters can switch away from petrol.",
    "why": "Commuting is a large part of a building's carbon footprint. Chargers, and wiring that makes chargers easy to add later, make it easier for people to drive electric.",
    "howPoints": [
      {
        "name": "Required first",
        "what": "At least one charger must be at an accessible parking space. Without it, the credit earns nothing.",
        "points": "—"
      },
      {
        "name": "Installed chargers",
        "what": "Chargers at 5% of parking spaces (at least 2) earn 1 point; at 10% (at least 4) they earn 2.",
        "points": "1–2"
      },
      {
        "name": "EV-ready spaces",
        "what": "Run wiring and conduit to 10% of spaces so chargers can be added later.",
        "points": "1"
      }
    ],
    "cap": "Options add up, to a maximum of 2 points.",
    "terms": [
      {
        "term": "EVSE",
        "def": "Electric vehicle supply equipment: the charger itself."
      },
      {
        "term": "EV-ready",
        "def": "A parking space with wiring and conduit in place; the charger is added later."
      },
      {
        "term": "Level 2 charger",
        "def": "A 220 V charger that fills a car in a few hours."
      }
    ],
    "story": "IA has no chargers today, so it earns 0. One dual-port charger, including an accessible stall, plus wiring for future chargers would earn the full 2 points. The parking count and the exact stalls still need to be confirmed.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      {
        "id": "totalSpaces",
        "label": "Parking spaces serving the project",
        "unit": "spaces",
        "type": "number",
        "required": true
      },
      {
        "id": "evse",
        "label": "Installed EV charging spaces (Level 2 or faster)",
        "unit": "spaces",
        "type": "number",
        "required": true
      },
      {
        "id": "evReady",
        "label": "EV-ready spaces (circuit + raceway to junction box)",
        "unit": "spaces",
        "type": "number",
        "required": false
      },
      {
        "id": "accessible",
        "label": "At least one charger at an accessible space?",
        "unit": "yes/no",
        "type": "select",
        "options": [
          "",
          "yes",
          "no"
        ],
        "required": true
      }
    ],
    "sample": {"totalSpaces": 30, "evse": 0, "evReady": 0, "accessible": "no"},
    "evaluate": function (v, ctx) {
    var r = { points: 0, notes: [], flags: ['Parking count must be prorated for the project under LEED Campus Guidance.'] };
    if (v.totalSpaces == null) { r.points = null; return r; }
    if (v.accessible === 'no') { r.notes.push('No charger at an accessible space → 0 points for the whole credit.'); return r; }
    if (!v.accessible) r.flags.push('Accessible charger not confirmed; result is provisional.');
    var N = v.totalSpaces, e = v.evse || 0, rd = v.evReady || 0;
    var o1 = e >= Math.max(Math.ceil(0.10 * N), 4) ? 2 : e >= Math.max(Math.ceil(0.05 * N), 2) ? 1 : 0;
    var o2 = rd >= Math.ceil(0.10 * N) ? 1 : 0;
    r.notes.push(e + ' charging spaces of ' + N + ' → ' + o1 + ' pt (5% min 2 = 1, 10% min 4 = 2)');
    r.notes.push(rd + ' EV-ready spaces → ' + o2 + ' pt (needs 10% = ' + Math.ceil(0.10 * N) + ')');
    r.points = Math.min(o1 + o2, 2);
    return r;
  }
  }
});
