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
    boundaryByCredit: { LTc3: 1, LTc5: 5, SSc4: 1, SSc6: 3, WEc2: 2, EAc3: 2, EAc4: 4, EAc6: 2, MRc1: 2, EQc2: 2, EQc3: 2 }
  },

  /* Shared project facts: every credit should use these values, so the numbers on the site agree.
     If a value changes, change it here first and tell the credit owners. Status: "Project data" (drawings / owner),
     "From drawings" (read off the drawings), "Assumed" (teaching assumption), "Estimate" (rough figure). */
  factsSource: "Howard, shared assumptions register in IA_EAc3_documentation_supplement.docx (2 Dec 2026), plus the credit files",
  facts: [
    { item: "Building and use", value: "Meeting and exhibition spaces, incubator, offices, research rooms, ground-floor shops; in operation since April 2020", status: "Project data", basis: "Project owner, completion drawings" },
    { item: "Gross floor area and footprint", value: "7,158.31 m² GFA; 618.7 m² footprint", status: "Project data", basis: "Completion drawings (2019). Replaces the earlier 6,000 m² teaching figure." },
    { item: "Floors and height", value: "11 floors above ground, 2 basements; height about 49.9 m", status: "From drawings", basis: "Floors from project data; height read from the elevations" },
    { item: "Rating system", value: "LEED v5 BD+C New Construction (proposed renovation), hypothetical 2027 registration", status: "Assumed", basis: "Teaching assumption. Use NC point maximums, not Core and Shell." },
    { item: "Climate zone", value: "2A (Taipei)", status: "Assumed", basis: "To confirm against the ASHRAE 90.1 climate table" },
    { item: "Address", value: "Keelung Road Sec. 3, Lane 155 (NTUST campus), Taipei", status: "Project data", basis: "Used by most credits" },
    { item: "Assessment boundary", value: "Building, all floors, plus a draft site boundary; IA–TR link assumed", status: "Assumed", basis: "Howard's boundary plan, read from the ground-floor plan, not a survey" },
    { item: "Window-to-wall ratio", value: "About 15% overall (± 5 points)", status: "Estimate", basis: "Visual estimate from the elevations" },
    { item: "Facade, glazing and roof areas", value: "Facade about 5,190 m²; glazing about 780 m²; roof about 619 m²", status: "Estimate", basis: "Derived from the visual dimensions; used for cost estimates only" },
    { item: "Annual energy use", value: "Not measured. EUI 79–158 kWh/m²·yr assumed (566–1,131 MWh/yr)", status: "Assumed", basis: "EAc4 and EAc6; replace with meter data from the facility office" },
    { item: "Daily users (water)", value: "300 people, 260 days a year", status: "Assumed", basis: "WEc2 worked example; not a headcount" },
    { item: "Parking baseline", value: "30 spaces (prorated share of shared campus parking)", status: "Assumed", basis: "LTc5; derivation not shown" }
  ],
  /* Numbers that differ between credits or files. Shown in class view only; delete a row when it is fixed. */
  mismatchesUpdated: "3 Dec 2026",
  mismatches: [
    { who: "Vincent", t: "EQc2 proposed points: the 3D-model brief says about 5, the site says 6. Which is right?" },
    { who: "Amelia", t: "WEc2: the scorecard slide gives 2 points and also 1 point at 24.7%. At 24.7% the first threshold (30%) is not met, so today is 0; the proposed 1 point needs 30%." },
    { who: "Scorecard slides", t: "Some maximums are Core and Shell values (WEc2 7, EAc3 7, EAc4 4, MRc1 5). The site uses New Construction: WEc2 8, EAc3 10, EAc4 5, MRc1 3." },
    { who: "Scorecard slides", t: "LTc3: the 'two more places' point is on the wrong row. EQc3: the status does not match its row. SSc1 is listed but is not one of our 11 credits." },
    { who: "Minh", t: "EAc4 uses the low energy case (566 MWh) while EAc6 uses the high peak demand (369 kW). Use the same case in both credits." },
    { who: "Jens", t: "SSc6: the summary says the building complies at night; the 3D-model brief says it fails (interior light spill, lit shop sign). The address is written as Keelung Rd Sec. 4." },
    { who: "Camila / Howard", t: "LTc3 uses boundary BND01-B; Howard's site plan uses a different site boundary. Agree one boundary." }
  ],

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
