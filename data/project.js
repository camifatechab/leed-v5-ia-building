/* Project-wide settings: LEED edition, categories, the IA Building, team.
   Update the edition block when USGBC publishes a new version (see maintain.html). */
window.LEED_PROJECT = {
  edition: {
    name: "LEED v5 BD+C Rating System, July 2026 Edition",
    url: "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    checked: "2026-11-26",
    note: "Points for all 11 class credits were checked against this edition. The November 2025 and February 2026 editions have the same scorecard points."
  },
  openItemsUpdated: "27 Nov 2026",
  course: "Green Building Rating Systems (AD 5325701), Taiwan Tech, Fall 2026",
  scopeNote: "Partial course scope: 11 selected LEED v5 credits from 10 students (Minh covers EAc4 and EAc6), not a complete LEED assessment. A full Platinum assessment would also check minimum program requirements, all prerequisites, the full scorecard and the specific LEED v5 Platinum requirements.",

  categories: {
    IP: { name: "Integrative Process, Planning and Assessments", color: "var(--IP)" },
    LT: { name: "Location and Transportation", color: "var(--LT)", totalNC: 15 },
    SS: { name: "Sustainable Sites", color: "var(--SS)", totalNC: 11 },
    WE: { name: "Water Efficiency", color: "var(--WE)", totalNC: 9 },
    EA: { name: "Energy and Atmosphere", color: "var(--EA)", totalNC: 33 },
    MR: { name: "Materials and Resources", color: "var(--MR)", totalNC: 18 },
    EQ: { name: "Indoor Environmental Quality", color: "var(--EQ)", totalNC: 13 }
  },
  totalPoints: 110,
  levels: [
    { name: "Certified", min: 40 }, { name: "Silver", min: 50 },
    { name: "Gold", min: 60 }, { name: "Platinum", min: 80 }
  ],
  levelsSource: "usgbc.org general LEED page (medium confidence; confirm in the v5 guide)",
  platinumNC: [
    "EAc1: at least 5 points",
    "EAc3 Enhanced Energy Efficiency: at least 8 points",
    "EAc4 Renewable Energy: 100% renewables",
    "MRc2: at least 20% embodied-carbon reduction"
  ],

  building: {
    name: "IA Building (Industry-Academia Operation Center / Yi Yang Building)",
    campus: "National Taiwan University of Science and Technology (NTUST), Taipei",
    gfa: 7158.31, footprint: 618.7, floorsAbove: 11, floorsBelow: 2,
    uses: "Meeting and exhibition spaces, incubator, offices, research rooms; ground-floor shops",
    boundary: "Drawn by Howard on the ground-floor plan (draft, not a survey): (1) site / LEED project boundary, used by the site credits; (2) building boundary, all floors, used by the energy, water, materials and indoor credits; (3) lighting boundary at the property line, may extend; (4) roof area for on-site PV; (5) parking, bicycle and transit stops are off this plan. The LTc3 study used a similar academic boundary, BND01-B (about 1,010 m², court excluded).",
    trLink: "Both drawings place the IA–TR connection on the east side. Yelly's SSc4 linking plan describes it as an underground link at B1/B2, reported by the client and not surveyed; Howard's boundary plan draws the same route as an assumed bridge (boundary 6), to be included only if it is shared with TR. Still to be confirmed: the level on site, and whether the link is inside the project boundary.",
    framework: "LEED v5 BD+C (New Construction), proposed renovation, class exercise",
    drawingsSource: "Completion drawings, Hsiao Li-Jen Architect & Associates (2019); boundaries marked by Howard (Nov 2026)",
    boundaryImages: [
      { img: "assets/img/IA/ia-boundaries.jpg", caption: "Ground-floor plan with boundaries 1–6 (draft, read from the plan, not a survey)", src: "Howard, D1_plan_boundaries.png" },
      { img: "assets/img/IA/ia-boundary-legend.jpg", caption: "Which credits use which boundary", src: "Howard, D2_credit_legend.png" },
      { img: "assets/img/SSc4/ia-tr-link.jpg", caption: "IA ↔ TR link: underground route reported by the client (not surveyed)", src: "Yelly, IA_TR_Linking_Plan.png" }
    ],
    drawings: [
      { img: "assets/img/IA/plan-1.jpg", caption: "Floor plans: B2 (plant rooms) and B1" },
      { img: "assets/img/IA/plan-2.jpg", caption: "Ground floor and site plan" },
      { img: "assets/img/IA/plan-3.jpg", caption: "Floor plans: 2F and 3F" },
      { img: "assets/img/IA/plan-4.jpg", caption: "Floor plans: 4F and 5F" },
      { img: "assets/img/IA/plan-5.jpg", caption: "Floor plans: 6F and 7F" },
      { img: "assets/img/IA/plan-6.jpg", caption: "Floor plans: 8F and 9F" },
      { img: "assets/img/IA/plan-7.jpg", caption: "Floor plans: 10F and 11F" },
      { img: "assets/img/IA/plan-8.jpg", caption: "Roof plan" },
      { img: "assets/img/IA/elev-1.jpg", caption: "Elevations, sheet 1 of 3" },
      { img: "assets/img/IA/elev-2.jpg", caption: "Elevations, sheet 2 of 3" },
      { img: "assets/img/IA/elev-3.jpg", caption: "Elevations, sheet 3 of 3" }
    ],
    /* Which of Howard's boundaries (D2 legend) each credit uses */
    boundaryNames: {
      1: "Site / LEED project boundary", 2: "Building boundary (all floors)", 3: "Lighting boundary (property line, may extend)",
      4: "Roof area", 5: "Off plan: parking, bicycle, transit stops", 6: "Bridge to TR (assumed route and level)"
    },
    /* Colours and line styles match Howard's plan (assets/img/IA/ia-boundaries.jpg). */
    boundaryStyle: {
      1: { color: "#1b6b45", line: "dashed" }, 2: { color: "#c8641e", line: "area" }, 3: { color: "#c8205a", line: "dashed" },
      4: { color: "#11798a", line: "dotted" }, 5: { color: "#666666", line: "none" }, 6: { color: "#1f5fc8", line: "solid" }
    },
    boundaryNotes: {
      5: "Not on this plan: parking, bicycle and transit stops are off site.",
      6: "Assumed route and level; included only if the link is shared with TR."
    },
    boundaryByCredit: { LTc3: 1, LTc5: 5, SSc4: 1, SSc6: 3, WEc2: 2, EAc3: 2, EAc4: 4, EAc6: 2, MRc1: 2, EQc2: 2, EQc3: 2 }
  },

  team: [
    { role: "Coordinators (website)", who: "Camila, Yelly" },
    { role: "Credit template & English editor", who: "Yelly" },
    { role: "LEED intro & references", who: "Mary, Amelia" },
    { role: "IA drawings, photos & boundary", who: "Howard" },
    { role: "IA 3D model", who: "Minh, Jenifer" },
    { role: "Scorecard & costs", who: "Vincent, Jens" },
    { role: "Tool rules & sample building", who: "(open)" },
    { role: "Tester & presentation lead", who: "Jens, Vincent" }
  ]
};
