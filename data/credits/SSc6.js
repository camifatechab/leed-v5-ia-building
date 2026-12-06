/* SSc6 — Light Pollution Reduction
   Owner: Jens. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Scaffolded 2026-11-26 from the class deck. "src" = where a fact came from; "low": true = read off an image or inferred. */
LEED.registerCredit({
  "code": "SSc6",
  "name": "Light Pollution Reduction",
  "category": "SS",
  "owner": "Jens",
  "status": "draft",
  "points": {
    "nc": 1,
    "cs": 1
  },
  "documentation": {
    "route": "All requirements (uplight, light trespass, signage)",
    "page": 159,
    "rows": [
      {
        "option": "All",
        "doc": "MLO Lighting Zone",
        "status": "Partial",
        "have": "Lighting Zone 3 is stated in the summary but not documented.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Justification of the Lighting Zone (e.g. aerial image of the site and neighbours)",
        "status": "Missing",
        "have": "Not in the case files.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Site lighting plan: all exterior fixtures and the lighting boundary",
        "status": "Missing",
        "have": "A floor plan is shown, but fixture locations and the lighting boundary are not marked.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Product data for exterior fixtures (backlight, uplight, glare ratings)",
        "status": "Missing",
        "have": "No luminaire schedule or BUG ratings; fact sheets for the luminaires used are not available (Jens, 6 Dec).",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Contract documents for internally illuminated signage",
        "status": "Missing",
        "have": "No signage inventory.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Maximum night luminance of illuminated signage",
        "status": "Missing",
        "have": "Not measured. Jens confirms the building complies (it holds the certification); the luminance itself is not documented.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Evidence that exterior lighting turns off automatically (LZ3 and LZ4)",
        "status": "Partial",
        "have": "BEMS schedules assumed to switch lights off; actual times not given. Night photos of the pantry, stair and 11F lobby exist.",
        "need": "Required"
      },
      {
        "option": "All",
        "doc": "Evidence that exempt lighting is controlled separately",
        "status": "Missing",
        "have": "Not documented.",
        "need": "Required"
      }
    ],
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026)"
  },
  "official": {
    "range": "New Construction (1 point) · Core and Shell (1 point)",
    "intent": "To increase night sky access, improve nighttime visibility, and reduce the consequences of development for wildlife and people.",
    "impactLead": "SSc6 directly supports this LEED v5 impact area:",
    "impacts": [
      {
        "area": "Ecological Conservation and Restoration",
        "t": "Limits uplight, light trespass, and glare to protect nocturnal wildlife and ecosystems while preserving night sky access and nighttime visibility."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Sustainable Sites > SSc6, p. 51",
    "references": [
      "LEED v5 BD+C Reference Guide, July 2026: SSc6 starts p. 154",
      "Bird-friendly glass belongs to SSc1 Biodiverse Habitat, pp. 115–116 (a separate credit)",
      "Model Lighting Ordinance",
      "BUG lighting classification"
    ]
  },
  "officialOptions": [
    {
      "name": "Uplight AND Light Trespass AND Internally Illuminated Exterior Signage",
      "points": "1"
    }
  ],
  "intent": {
    "t": "Increase night sky access, improve nighttime visibility, and reduce the consequences of development for wildlife and people.",
    "src": "deck:Jens_SSc6.pdf s3"
  },
  "requirements": [
    {
      "t": "Mitigate uplight: exterior luminaires meet BUG uplight ratings for the lighting zone (LZ3: U3 max) or calculation method limiting lumens above horizontal.",
      "src": "deck:Jens_SSc6.pdf s5; deck:Jens_SSc6.pdf s15"
    },
    {
      "t": "Contain light trespass: backlight and glare kept within the lighting boundary.",
      "src": "deck:Jens_SSc6.pdf s5; deck:Jens_SSc6.pdf s17"
    },
    {
      "t": "Regulate illuminated signage: luminance limits and dimming/off after hours.",
      "src": "deck:Jens_SSc6.pdf s5; deck:Jens_SSc6.pdf s20"
    },
    {
      "t": "Night-time interior light spill: automated shut-off or dimming between midnight and 6 AM.",
      "src": "deck:Jens_SSc6.pdf s10"
    }
  ],
  "options": [
    {
      "name": "Uplight (BUG or calculation)",
      "points": null,
      "t": "LZ3 U3 max / 0% direct uplight above 90 deg per deck",
      "src": "deck:Jens_SSc6.pdf s10; deck:Jens_SSc6.pdf s15"
    },
    {
      "name": "Light trespass (backlight/glare)",
      "points": null,
      "t": "Contain within lighting boundary",
      "src": "deck:Jens_SSc6.pdf s17"
    },
    {
      "name": "Signage",
      "points": null,
      "t": "Luminance maximums; dim/off non-business hours",
      "src": "deck:Jens_SSc6.pdf s20"
    }
  ],
  "v4v5": {
    "t": "v5 frames light pollution as an ecological issue (wildlife habitat), not strictly energy; SSc1 Option 2 bird-friendly glass recommends pairing with SSc6.",
    "src": "deck:Jens_SSc6.pdf s4"
  },
  "ia": {
    "existing": [
      {
        "t": "Building: Industry-Academia Operation Center (醫揚大樓 / Onyx), Taiwan Tech campus, Keelung Rd Sec.4; architect Hsiao Li-Jen Architects; 11F above + 2 basement; ~7,158 m² GFA; ~618 m² footprint; Taiwan Smart Building Bronze.",
        "src": "deck:Jens_SSc6.pdf s11"
      },
      {
        "t": "Exterior lighting: low bollard pathway lamps, recessed canopy entry lights, building-wide smart BEMS controls.",
        "src": "deck:Jens_SSc6.pdf s13"
      },
      {
        "t": "Outdoor luminaires use down-facing optics, recessed under entrance canopies + low perimeter bollards (0% uplight above horizontal).",
        "src": "deck:Jens_SSc6.pdf s16"
      },
      {
        "t": "BEMS automated off-peak schedules shut off main office lights and dim corridor lighting after academic hours.",
        "src": "deck:Jens_SSc6.pdf s18"
      },
      {
        "t": "Site assumed Lighting Zone 3 (urban/major campus).",
        "src": "deck:Jens_SSc6.pdf s14"
      }
    ],
    "locations": [
      {
        "t": "Recessed canopy entry lights",
        "where": "ground-floor entrance canopy",
        "src": "deck:Jens_SSc6.pdf s13; deck:Jens_SSc6.pdf s16"
      },
      {
        "t": "Low bollard pathway lamps",
        "where": "site perimeter / paths",
        "src": "deck:Jens_SSc6.pdf s13; deck:Jens_SSc6.pdf s16"
      },
      {
        "t": "Interior lights visible through stair/pantry/lift-lobby windows at night (photos)",
        "where": "pantry corridor, stairwell, 11F lift lobby",
        "src": "deck:Jens_SSc6.pdf s19"
      },
      {
        "t": "Signage (tenant / base building)",
        "where": "Location to be marked on the plan",
        "src": "deck:Jens_SSc6.pdf s20"
      }
    ],
    "proposals": [
      {
        "t": "Specify full-cutoff / fully shielded fixtures for landscape & plaza; avoid unshielded decorative globes",
        "addresses": "Uplight",
        "src": "deck:Jens_SSc6.pdf s15"
      },
      {
        "t": "Model ground-level retail/security lighting to avoid spill onto adjacent campus paths",
        "addresses": "Light trespass",
        "src": "deck:Jens_SSc6.pdf s17"
      },
      {
        "t": "Tenant lease guidelines on storefront signage brightness; base-building signage on BEMS auto-dim post-curfew",
        "addresses": "Signage",
        "src": "deck:Jens_SSc6.pdf s20"
      }
    ],
    "score": {
      "existing": 1,
      "proposed": 1,
      "note": "Outdoor fixtures point down, which meets the uplight limit. Office lights and a lit shop sign after hours may exceed the limits at night; if so, scheduling and dimming them would secure the point.",
      "change": "Fully shielded outdoor lights, and signs that dim after the night-time curfew."
    },
    "evidence": [
      {
        "t": "Summary (Nov 2026): Lighting Zone 3; recessed canopy fixtures and low bollards give 0% uplight; BEMS switches off office lights and dims corridors after hours; tenant signs must auto-dim after curfew. Summary claims 2/2 by adding SSc1 bird-friendly glass, which is a separate credit, so SSc6 alone = 1 point.",
        "src": "Jens SSc6/SSc6_Summary.pdf"
      },
      {
        "t": "Verdicts: uplight compliant; light trespass/interior spill compliant ('achieves first point').",
        "src": "deck:Jens_SSc6.pdf s16; deck:Jens_SSc6.pdf s18"
      },
      {
        "t": "Night photos of interior spaces with windows (pantry, stair, 11F lift lobby).",
        "src": "deck:Jens_SSc6.pdf s19",
        "low": true
      }
    ],
    "costs": [],
    "assumptions": [
      {
        "t": "LZ3 classification asserted, not documented.",
        "src": "deck:Jens_SSc6.pdf s14",
        "low": true
      },
      {
        "t": "BEMS schedules assumed to satisfy midnight-6AM shutoff; actual schedule times not given.",
        "src": "deck:Jens_SSc6.pdf s18",
        "low": true
      }
    ],
    "toVerify": [
      {
        "t": "Which certification the building holds, to cite for compliance (Jens confirmed compliance on 6 Dec).",
        "src": "Jens, message of 6 Dec 2026"
      },
      {
        "t": "Luminaire schedule with BUG ratings / photometrics (not available: no luminaire fact sheets).",
        "src": "deck:Jens_SSc6.pdf s15",
        "low": true
      },
      {
        "t": "Light trespass calculation at the lighting boundary.",
        "src": "deck:Jens_SSc6.pdf s17",
        "low": true
      },
      {
        "t": "Signage inventory and luminance; signage requirement has no IA verdict.",
        "src": "deck:Jens_SSc6.pdf s20"
      },
      {
        "t": "Actual BEMS off-hours schedule.",
        "src": "deck:Jens_SSc6.pdf s18"
      }
    ],
    "boundary": null,
    "figures": [
      {
        "img": "assets/img/SSc6/site-plan.jpg",
        "caption": "Ground floor and site plan: the entrance canopy and site paths where the outdoor lights are.",
        "src": "Completion drawings (Hsiao Li-Jen Architect & Associates, 2019)"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "Site plan: mark bollard pathway lamps along perimeter paths and recessed canopy lights at the ground-floor entrance.",
      "Site plan: draw lighting boundary / LEED project boundary and adjacent campus pathways (trespass check).",
      "Mark windows on stair, pantry and lift-lobby (incl. 11F) as night interior light-spill points controlled by BEMS.",
      "Mark exterior signage locations (TODO)."
    ],
    "rhino": [
      "Layer SS6_ExtLighting_Existing: entrance canopy with recessed downlights; perimeter bollards.",
      "Layer SS6_Boundary: lighting boundary extrusion / transparent fence for trespass diagrams.",
      "Optional: downward light cones on luminaires to illustrate 0% uplight."
    ],
    "notes": "Bird-friendly glass belongs to SSc1, a separate credit, so it is not counted here."
  },
  "openItems": [
    {
      "kind": "check",
      "t": "Compliance settled (Jens, 6 Dec): the building complies, because it holds the certification. Name the certification (and year) so it can be cited here."
    },
    {
      "kind": "missing",
      "t": "Cost in NTD: in Jens's doc file; he is uploading it to his SSc6 folder (6 Dec). Add it here once it is there."
    },
    {
      "kind": "missing",
      "t": "BUG ratings stay missing: there are no fact sheets for the luminaires used (Jens, 6 Dec)."
    },
    {
      "kind": "check",
      "t": "A floor plan is now shown; mark the exact locations on it, or add a site photo."
    },
    {
      "kind": "check",
      "t": "Address written as Keelung Rd Sec. 4; other credits use Sec. 3 Lane 155."
    }
  ],
  "learn": {
    "oneLine": "Keep outdoor light pointing down and inside the site.",
    "why": "Light that shines up or past the site wastes energy, hides the night sky and disturbs neighbours and wildlife.",
    "howPoints": [
      {
        "name": "Limit uplight",
        "what": "Outdoor fixtures must be shielded so almost no light goes above the horizontal.",
        "points": "—"
      },
      {
        "name": "Limit light trespass",
        "what": "Light reaching past the site's lighting boundary must stay below set levels.",
        "points": "—"
      },
      {
        "name": "Meet both",
        "what": "Uplight and trespass limits together earn the point.",
        "points": "1"
      }
    ],
    "cap": "1 point.",
    "terms": [
      {
        "term": "Uplight",
        "def": "Light going upward into the sky."
      },
      {
        "term": "Light trespass",
        "def": "Light falling on neighbouring property."
      },
      {
        "term": "BUG rating",
        "def": "A fixture's backlight, uplight and glare rating."
      }
    ],
    "story": "IA's outdoor lights are recessed or low bollards that point down, which suggests the point is earned. But at night, office lights and a lit shop sign may spill light after hours. If so, scheduling interior lights and dimming the sign would secure the point.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      {
        "id": "zone",
        "label": "Lighting zone",
        "unit": "LZ",
        "type": "select",
        "options": [
          "",
          "LZ0",
          "LZ1",
          "LZ2",
          "LZ3",
          "LZ4"
        ],
        "required": true
      },
      {
        "id": "uplight",
        "label": "Exterior luminaires meet the uplight limit (BUG U-rating)?",
        "unit": "yes/no",
        "type": "select",
        "options": [
          "",
          "yes",
          "no"
        ],
        "required": true
      },
      {
        "id": "trespass",
        "label": "Light trespass at the lighting boundary within limits?",
        "unit": "yes/no",
        "type": "select",
        "options": [
          "",
          "yes",
          "no"
        ],
        "required": true
      },
      {
        "id": "interior",
        "label": "Interior lights auto off/dim after hours?",
        "unit": "yes/no",
        "type": "select",
        "options": [
          "",
          "yes",
          "no"
        ],
        "required": false
      },
      {
        "id": "signage",
        "label": "Illuminated signage dims/turns off after hours?",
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
    "sample": {"zone": "LZ3", "uplight": "yes", "trespass": "yes", "interior": "yes", "signage": ""},
    "evaluate": function (v, ctx) {
    var r = { points: 0, notes: [], flags: ['Needs a luminaire schedule with BUG ratings and a trespass calculation to be defensible.'] };
    r.points = (v.uplight === 'yes' && v.trespass === 'yes') ? 1 : 0;
    r.notes.push('Uplight ' + (v.uplight || '?') + ', trespass ' + (v.trespass || '?') + ' → ' + r.points + ' pt');
    if (!v.signage) r.flags.push('Signage not assessed.');
    return r;
  }
  }
});
