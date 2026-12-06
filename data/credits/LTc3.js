/* LTc3 — Compact and Connected Development
   Owner: Camila. Edit ONLY this file for this credit; see maintain.html for the field guide.
   Scaffolded 2026-11-26 from the class deck. "src" = where a fact came from; "low": true = read off an image or inferred. */
LEED.registerCredit({
  "code": "LTc3",
  "name": "Compact and Connected Development",
  "category": "LT",
  "owner": "Camila",
  "status": "draft",
  "points": {
    "nc": 6,
    "cs": 6
  },
  "documentation": {
    "route": "Options 1, 2 (Path 1) and 3",
    "page": 78,
    "rows": [
      {
        "option": "Option 1 · Density",
        "doc": "Vicinity map: buildable land, project site and footprints of existing buildings",
        "status": "Partial",
        "have": "Footprints from Taipei building permit records. The project boundary is now Howard's site boundary (boundary 1 on his plan), agreed 6 Dec 2026; the density map still uses the earlier study boundary BND01-B. Neither is the official property line.",
        "need": "Required"
      },
      {
        "option": "Option 1 · Density",
        "doc": "Surrounding density calculation (combined or separate)",
        "status": "Partial",
        "have": "Floor-area total inside the 400 m offset is not complete yet, so density points are not confirmed.",
        "need": "Required"
      },
      {
        "option": "Option 2 · Path 1 Public transit",
        "doc": "Vicinity map: project, transit stops, routes and walking route",
        "status": "Available",
        "have": "Route map from E01 to the Cancer Center / Keelung Road stop (6 Dec 2026). Map-measured walk: about 160 m to the campus-side stop, about 200 m to the far-side stop. Both are under 400 m. Not a site survey.",
        "need": "Required"
      },
      {
        "option": "Option 2 · Path 1 Public transit",
        "doc": "Weekday and weekend route schedules showing trip frequency",
        "status": "Partial",
        "have": "Taipei bus records collected. Trips for 4 routes are estimated from published intervals, not timetables.",
        "need": "Required"
      },
      {
        "option": "Option 3 · Walkable location",
        "doc": "Walk Score screenshot for the project address",
        "status": "Partial",
        "have": "Walk Score 68 (\"Somewhat Walkable\"), read on walkscore.com on 6 Dec 2026. The site marks Taiwan as an unsupported country, and no screenshot is saved yet. This study counts places instead.",
        "need": "Required"
      },
      {
        "option": "Option 3 · Walkable location",
        "doc": "Vicinity map and table of uses within 800 m walking distance",
        "status": "Partial",
        "have": "Official listings and a Google Maps capture (13 Oct). Walking distances and public access to NTU/Taiwan Tech uses are assumptions.",
        "need": "Required"
      }
    ],
    "src": "LEED v5 BD+C Reference Guide, July 2026, Documentation section; status read from the class files (3 Dec 2026), transit map and Walk Score rows updated 6 Dec 2026",
    "notCounted": "Option 2 Path 2 (project-sponsored transit), Option 4–5 (schools only) and Option 6 (data centers and warehouses only)."
  },
  "official": {
    "range": "New Construction (1–6 points) · Core and Shell (1–6 points)",
    "intent": "To conserve land and ecosystem resources by encouraging development in areas with existing infrastructure. To promote livability, walkability, and transportation efficiency, including reduced vehicle distance traveled and associated emissions.",
    "impactLead": "LTc3 supports all LEED v5 impact areas:",
    "impacts": [
      {
        "area": "Decarbonization",
        "t": "Reduces vehicle distance traveled and associated transportation carbon emissions."
      },
      {
        "area": "Quality of Life",
        "t": "Promotes walkable neighborhoods, transit access, and livable communities near daily destinations."
      },
      {
        "area": "Ecological Conservation and Restoration",
        "t": "Conserves undeveloped land, habitats, and ecosystem resources by steering growth toward existing infrastructure, infill, and previously developed sites."
      }
    ],
    "src": "Credit Explanation for \"What the credit is\" (class doc, 2 Dec 2026), from the LEED v5 BD+C Reference Guide, July 2026"
  },
  "source": {
    "edition": "LEED v5 BD+C Rating System, July 2026 Edition",
    "url": "https://www.usgbc.org/sites/default/files/2026-07/LEED%20v5%20BD+C%20Rating%20System_July%202026.pdf",
    "section": "Location and Transportation > LTc3, p. 22 ff.",
    "references": [
      "LEED v5 BD+C, July 2026: LTc3 pp. 22–25",
      "LEED v4 BD+C (25 July 2019), for the v4/v5 comparison"
    ]
  },
  "officialOptions": [
    {
      "name": "Option 1. Surrounding Density",
      "points": "1-2"
    },
    {
      "name": "Option 2. Access to Transit",
      "points": "1-4"
    },
    {
      "name": "Option 3. Walkable Location",
      "points": "1-3"
    },
    {
      "name": "Schools only: Options 1-3 and/or Option 4. Connected Site (1-2) and/or Option 5. Pedestrian Access (1-2)",
      "points": "1-6"
    },
    {
      "name": "Data Centers, Warehouses, Distribution Centers: Options 1-3 and/or Option 6. Surrounding Development and Resources (Path 1 Development and Adjacency 1-2; Path 2 Transportation Resources 1-2)",
      "points": "1-6"
    }
  ],
  "intent": {
    "t": "Can the location support everyday trips without depending on a private car? Assessed through surrounding density, access to transit and walkable everyday destinations.",
    "src": "deck:IA_Presentation.pdf s1",
    "low": true
  },
  "requirements": [
    {
      "t": "Surrounding density: expand 400 m outward from the project boundary and compare surrounding building floor space with land area (floor space / land in ha = density).",
      "src": "deck:IA_Presentation.pdf s4"
    },
    {
      "t": "Access to transit: 400 m walk to bus stops; 800 m walk to rail, bus rapid transit or ferry stops. Check both the walk and the service.",
      "src": "deck:IA_Presentation.pdf s4"
    },
    {
      "t": "Walkable location: 800 m walk to eligible everyday destinations. Count enough places and different kinds.",
      "src": "deck:IA_Presentation.pdf s4"
    },
    {
      "t": "The density area is a 400 m offset from the boundary. Transit and destination distances are walking routes from a usable door, following usable paths including turns and crossings.",
      "src": "deck:IA_Presentation.pdf s6"
    },
    {
      "t": "Functional-entry and destination eligibility rules apply.",
      "src": "deck:IA_Presentation.pdf s4"
    },
    {
      "t": "Transit: the lowest weekday total and the highest weekend-day total must both meet the same point level. Weekday and weekend trips are not added together. A trip is one bus journey, not a passenger count.",
      "src": "deck:IA_Presentation.pdf s9"
    },
    {
      "t": "Walkable location: at most two places per type, at least three categories, each within an 800 m usable walk. Categories: Services; Community-serving retail; Civic and community facilities.",
      "src": "deck:IA_Presentation.pdf s13"
    }
  ],
  "options": [
    {
      "name": "Surrounding density",
      "points": "0-2",
      "t": "400 m offset from the project boundary. Combined density 5,050 m²/ha = 1 pt; 8,035 m²/ha = 2 pts.",
      "src": "deck:IA_Presentation.pdf s7"
    },
    {
      "name": "Access to transit",
      "points": "1-4",
      "t": "Weekday / weekend-day trips: 1 pt ≥72/≥30; 2 pts ≥132/≥78; 3 pts ≥160/≥120; 4 pts ≥360/≥216. Bus ≤400 m walk; rail/BRT/ferry ≤800 m walk.",
      "src": "deck:IA_Presentation.pdf s9"
    },
    {
      "name": "Walkable location",
      "points": "1-3",
      "t": "Counted eligible places within an 800 m walk: 4-7 = 1 pt; 8-10 = 2 pts; 11+ = 3 pts. Max two per type, at least three categories.",
      "src": "deck:IA_Presentation.pdf s13"
    }
  ],
  "v4v5": {
    "t": "v4 BD+C splits this into two separate 5-point credits: Access to Quality Transit, and Surrounding Density and Diverse Uses. v5 puts three checks in LTc3, max 6 points. For the same location, v4: transit estimate 279 weekday / 208 weekend average = 3/5 transit points, and six destinations = 1 point in the density/uses credit. v5: 392 weekday / 294 weekend day = 4/4, and six destinations = 1 point within LTc3. The two score fractions are not one common scale.",
    "src": "deck:IA_Presentation.pdf s15"
  },
  "ia": {
    "existing": [
      {
        "t": "IA = Yi Yang Building, Taiwan Tech, Taipei. The existing building is used as a classroom case.",
        "src": "deck:IA_Presentation.pdf s1"
      },
      {
        "t": "IA street frontage has ground-floor shops (photo and Blender model; the model shows a LOUISA COFFEE shopfront). Some model finishes, planting and lighting are interpretations.",
        "src": "deck:IA_Presentation.pdf s2",
        "low": true
      },
      {
        "t": "Project boundary: Howard's site boundary (boundary 1 on his plan), which includes the court. Agreed with Howard on 6 Dec 2026 so all site credits use the same boundary. The earlier LTc3 study boundary BND01-B (about 1,010 m², court excluded) was used for the density map. Neither is the official property line.",
        "src": "Howard, D1_plan_boundaries.png; deck:IA_Presentation.pdf s6"
      },
      {
        "t": "Density was checked on a map of the buildings within 400 m of the project boundary (October 2026).",
        "src": "deck:IA_Presentation.pdf s6",
        "low": true
      },
      {
        "t": "Density inventory: 14 checked records = about 109,850 m² floor space; whole mapped screening area about 55.7 ha; partial density about 1,970 m²/ha. 0 density points claimed because the data is incomplete, not because the area fails.",
        "src": "deck:IA_Presentation.pdf s8"
      },
      {
        "t": "Published timetable departures for 5 routes (907, 673, 棕12, 棕22, 綠11): 98 weekday / 70 weekend day = 1/4 transit points, if walking and stop-service rules are met. These are terminal timetable departures, not observed arrivals at the stop.",
        "src": "deck:IA_Presentation.pdf s10"
      },
      {
        "t": "Estimated trips from published intervals for 4 more routes (基隆路幹線, 1, 672, 688) raise the totals to 392 weekday / 294 weekend day = 4/4 estimated transit points (conditional).",
        "src": "deck:IA_Presentation.pdf s11"
      },
      {
        "t": "Bus stop used: Cancer Center / Keelung Road stop.",
        "src": "deck:IA_Presentation.pdf s19"
      },
      {
        "t": "Walk from E01 to the Cancer Center / Keelung Road stop, measured on the map: about 160 m to the stop on the campus side of Keelung Road, about 200 m to the stop on the far side (one signalled crossing). Both are under the 400 m limit.",
        "src": "OpenStreetMap footway routing (routing.openstreetmap.de), 6 Dec 2026; Google Maps walking directions gave 190 m",
        "low": true
      },
      {
        "t": "Walk Score for the IA location: 68 of 100, \"Somewhat Walkable\" (walkscore.com, 6 Dec 2026). The site marks Taiwan as an unsupported country, so the number is only indicative.",
        "src": "walkscore.com, read 6 Dec 2026",
        "low": true
      },
      {
        "t": "Six counted destinations: NTUST first student restaurant 350 m (restaurant); Shinemood waffles, NTU 760 m (restaurant); Hi-Life first dormitory, NTUST 450 m (convenience store); FamilyMart Zhoushan, NTU 790 m (convenience store); NTUST post office 190 m (post office); NTU hospital Cancer Center patient care 220 m (medical clinic/office). Walk distances are assumed. Gives 1 point if public access and the 800 m routes are confirmed.",
        "src": "deck:IA_Presentation.pdf s12"
      },
      {
        "t": "Nearby YouBike stations: NTUST main gate, side gate and back gate; NTU veterinary hospital. They add no bus trips or points.",
        "src": "deck:IA_Presentation.pdf s14"
      }
    ],
    "locations": [
      {
        "t": "E01 core lobby: assumed walking-origin door (room tag R0101 門廳, next to elevators and Stair A)",
        "where": "Ground floor, west core, facing the south (street-side) plaza",
        "src": "deck:IA_Presentation.pdf s5"
      },
      {
        "t": "E04 shop door",
        "where": "Ground floor, south side of central shop unit 商店 FA0101 (area label reads approx. '246m2→192.7m2', read off image, low confidence)",
        "src": "deck:IA_Presentation.pdf s5"
      },
      {
        "t": "E06 shop door",
        "where": "Ground floor, north-east corner of the shop unit, next to Stair B",
        "src": "deck:IA_Presentation.pdf s5"
      },
      {
        "t": "Project boundary: Howard's site boundary (boundary 1, court included). The 400 m density ring on the map is drawn around the earlier boundary BND01-B",
        "where": "Site / campus context map",
        "src": "deck:IA_Presentation.pdf s6"
      },
      {
        "t": "Cancer Center / Keelung Road bus stop",
        "where": "Keelung Road, just south-west of the Lane 155 junction. Two stop poles: campus side (about 160 m walk from E01) and far side (about 200 m, across Keelung Road). See the route map.",
        "src": "OpenStreetMap stop positions, 6 Dec 2026"
      },
      {
        "t": "Four YouBike stations",
        "where": "NTUST main, side and back gates; NTU veterinary hospital",
        "src": "deck:IA_Presentation.pdf s14"
      }
    ],
    "proposals": [
      {
        "t": "No construction is needed: this credit depends on location. Two more nearby places (NTU farm shop, NTUST pool) could count if they qualify, raising the score to 6.",
        "addresses": "Walkable location (8-10 places = 2 pts)",
        "src": "deck:IA_Presentation.pdf s17"
      },
      {
        "t": "Complete the surrounding floor-area total and check the land area so density points can be confirmed.",
        "addresses": "Surrounding density",
        "src": "deck:IA_Presentation.pdf s8"
      },
      {
        "t": "Verify walking routes from a usable door, public access to destinations and stop service, and get the trip-estimation method accepted.",
        "addresses": "Access to transit / Walkable location",
        "src": "deck:IA_Presentation.pdf s16"
      }
    ],
    "score": {
      "existing": 5,
      "proposed": 6,
      "note": "Estimate: transit 4 + walkable places 1 + density 0 = 5. Using published timetables only, the score would be 2. Bus-stop walk about 160–200 m on the map (limit 400 m). Two more qualifying places nearby would raise it to 6.",
      "change": "No building work: the score comes from location. Two more nearby places could add a point."
    },
    "evidence": [
      {
        "t": "Taipei public data: building permit outlines and occupancy permit records",
        "src": "deck:IA_Presentation.pdf s18"
      },
      {
        "t": "Taipei bus records: Cancer Center / Keelung Road stop",
        "src": "deck:IA_Presentation.pdf s19"
      },
      {
        "t": "Official listings: NTUST first restaurant and first-dormitory Hi-Life; NTU Shinemood waffles and FamilyMart Zhoushan; Chunghwa Post NTUST branch and NTU Cancer Center",
        "src": "deck:IA_Presentation.pdf s19"
      },
      {
        "t": "YouBike official station map snapshot 9 Oct 2026; Google Maps capture 13 Oct 2026",
        "src": "deck:IA_Presentation.pdf s14"
      },
      {
        "t": "Supplied IA ground-floor plan, Blender model, Liren Hsiao Architects photographs; Taiming2003 IA/TR photo, CC BY-SA 4.0",
        "src": "deck:IA_Presentation.pdf s18"
      },
      {
        "t": "Case records 8-9 Oct 2026; PDF prepared 16 Oct 2026",
        "src": "deck:IA_Presentation.pdf s19"
      }
    ],
    "costs": [
      {
        "item": "No construction work (location credit)",
        "quantity": "",
        "unit_rate": "",
        "total": "NT$0",
        "source": "LTc3 assesses the site location; points depend on surrounding density, transit and destinations, not on building works"
      },
      {
        "item": "Optional: walking-distance survey and density data collection",
        "quantity": "",
        "unit_rate": "",
        "total": "",
        "source": "Student time; no reliable cost estimate"
      }
    ],
    "assumptions": [
      {
        "t": "E01 core lobby is the walking origin; availability to all IA occupants has not been checked. Entering a shop through E04/E06 does not prove access to the rest of IA.",
        "src": "deck:IA_Presentation.pdf s5"
      },
      {
        "t": "All six destination walking distances and the public-access eligibility of the destinations are assumptions.",
        "src": "deck:IA_Presentation.pdf s12"
      },
      {
        "t": "Extra trips for 4 routes were estimated from published intervals, not observed arrivals.",
        "src": "deck:IA_Presentation.pdf s11"
      },
      {
        "t": "Howard's site boundary is drawn on the ground-floor plan, not surveyed; it is not the official property line.",
        "src": "deck:IA_Presentation.pdf s6"
      },
      {
        "t": "The bus-stop walk is measured on OpenStreetMap, not surveyed on site. The E01 position on the map is placed from the ground-floor plan. Expect an error of some tens of metres.",
        "src": "Route map, 6 Dec 2026"
      }
    ],
    "toVerify": [
      {
        "t": "Complete surrounding floor-area total and checked land area for density.",
        "src": "deck:IA_Presentation.pdf s8"
      },
      {
        "t": "Actual walking routes from a usable door to the six destinations (≤800 m). The bus-stop route is map-measured (160–200 m); confirm it on site.",
        "src": "deck:IA_Presentation.pdf s12"
      },
      {
        "t": "Whether the trip counts are accepted (terminal departures vs buses arriving at the stop; estimated interval trips).",
        "src": "deck:IA_Presentation.pdf s11"
      },
      {
        "t": "Public access to Taiwan Tech/NTU destinations; eligibility of the NTU farm shop and NTUST pool.",
        "src": "deck:IA_Presentation.pdf s17"
      },
      {
        "t": "Which stop pole (campus side or far side of Keelung Road) each counted route uses"
      },
      {
        "t": "Official IA property boundary"
      }
    ],
    "boundary": {
      "t": "The study treats IA alone as the project, inside Howard's site boundary (boundary 1 on his plan), which includes the court. The link to TR is not part of this credit. The density map was drawn around the earlier boundary BND01-B (about 1,010 m², court excluded); redraw the 400 m ring from Howard's boundary when the density total is completed.",
      "src": "Howard, D1_plan_boundaries.png; deck:IA_Presentation.pdf s2"
    },
    "figures": [
      {
        "img": "assets/img/LTc3/entrances-ground-floor.jpg",
        "caption": "Ground floor: E01 core lobby (the assumed starting door for walking distances) and the shop doors E04 and E06.",
        "src": "deck:IA_Presentation.pdf s5"
      },
      {
        "img": "assets/img/LTc3/density-400m-map.jpg",
        "caption": "Density check: the 400 m ring around the earlier study boundary BND01-B and the surrounding buildings counted (green), omitted (grey) or unmatched (orange). The project now uses Howard's site boundary, so the ring will move slightly when it is redrawn.",
        "src": "deck:IA_Presentation.pdf s6"
      },
      {
        "img": "assets/img/LTc3/bus-stop-route.jpg",
        "caption": "Walking route from E01 to the Cancer Center / Keelung Road bus stop: about 160 m to the campus-side stop, about 200 m to the far-side stop, against the 400 m limit. Measured on the map, not surveyed. Map data © OpenStreetMap contributors.",
        "src": "OpenStreetMap data and footway routing, 6 Dec 2026"
      }
    ]
  },
  "team": {
    "floorPlan": [
      "Ground floor: mark E01 core lobby (R0101, west core by the elevators and Stair A) as the assumed LTc3 walking-origin door (s5)",
      "Ground floor: mark E04 (south door of shop FA0101) and E06 (north-east door by Stair B) as shop doors, noting they do not prove access to the rest of IA (s5)",
      "Site plan: use Howard's site boundary (boundary 1, court included) as the LTc3 project boundary; note it is not the official property line",
      "Context map: 400 m density offset ring around Howard's site boundary (the current map uses BND01-B, s6)",
      "Context map: walking route from E01 to the Cancer Center / Keelung Road bus stop with the 400 m limit; list routes 907, 673, 棕12, 棕22, 綠11, 基隆路幹線, 1, 672, 688 (s10, s11, s19)",
      "Context map: six destinations with assumed walk distances (post office 190 m, Cancer Center 220 m, first student restaurant 350 m, Hi-Life 450 m, Shinemood 760 m, FamilyMart Zhoushan 790 m) and the 800 m walk limit (s12)",
      "Optional: NTU farm shop and NTUST pool as unverified extra destinations (s17); four YouBike stations (s14)"
    ],
    "rhino": [
      "Layer LTc3_Entrances: E01 core lobby door and E04/E06 shop doors on the IA ground floor (existing)",
      "Layer LTc3_Boundary: Howard's site boundary (boundary 1, court included)",
      "Layer LTc3_Density400m: 400 m offset ring; surrounding buildings coloured retained / omitted / unmatched as on s6",
      "Layer LTc3_WalkRoutes: walking-path curves from E01 to the bus stop and to the six destinations",
      "Layer LTc3_Transit: Keelung Road bus stop marker and YouBike station markers",
      "No proposed physical intervention for this credit; the model shows context and diagrams only"
    ],
    "notes": "Location credit with no construction. Main case 5/6; conservative case 2/6 (published timetables only)."
  },
  "openItems": [
    {
      "kind": "check",
      "t": "Bus-stop walk is map-measured (about 160 m campus side, about 200 m far side; limit 400 m). Confirm on site, and check which side of Keelung Road each counted route stops on."
    },
    {
      "kind": "missing",
      "t": "Complete floor-area total inside the 400 m offset, so density points can be confirmed."
    },
    {
      "kind": "check",
      "t": "Transit 4/4 relies on estimated trips for 4 routes; published timetables alone give 1/4 (conservative case 2/6)."
    },
    {
      "kind": "check",
      "t": "Boundary agreed (6 Dec): LTc3 now uses Howard's site boundary. Redraw the 400 m density ring from it when the density total is completed."
    },
    {
      "kind": "check",
      "t": "Walk Score 68 (walkscore.com, 6 Dec 2026) is flagged \"Unsupported Country\" and no screenshot is saved. Check in the Reference Guide whether a Walk Score can be used for Option 3 here; this study counts places instead."
    }
  ],
  "learn": {
    "oneLine": "Build where people can reach daily needs without a car.",
    "why": "Buildings in dense, well-served places create fewer car trips. That means less traffic, lower emissions and less land used for roads and parking.",
    "howPoints": [
      {
        "name": "Surrounding density",
        "what": "Add up the floor area of all buildings within 400 m of the site. 5,050 m² per hectare earns 1 point; 8,035 earns 2.",
        "points": "1–2"
      },
      {
        "name": "Access to transit",
        "what": "Count daily trips at bus stops within a 400 m walk (rail within 800 m). More trips on both weekdays and weekends earn more points.",
        "points": "1–4"
      },
      {
        "name": "Walkable location",
        "what": "Count useful places (shops, food, services) within an 800 m walk: 4–7 earns 1 point, 8–10 earns 2, 11 or more earns 3.",
        "points": "1–3"
      }
    ],
    "cap": "Options add up, to a maximum of 6 points.",
    "terms": [
      {
        "term": "Density",
        "def": "Building floor area per hectare of land around the site."
      },
      {
        "term": "Trip",
        "def": "One bus or train departure at a qualifying stop."
      },
      {
        "term": "Walk distance",
        "def": "Measured along real walking routes from a usable entrance, not a straight line."
      }
    ],
    "story": "IA sits on a busy street next to campus, with frequent buses and many shops nearby. Counting bus trips and nearby places gives an estimated 5 of 6 points without any construction, and 6 if two more places qualify. The bus stop is about 160–200 m away on the map (limit 400 m). Still open: a complete density count.",
    "status": "draft by the coordinator, owner to approve"
  },
  "tool": {
    "inputs": [
      {
        "id": "floorArea",
        "label": "Building floor area inside the 400 m offset",
        "unit": "m²",
        "type": "number",
        "required": true,
        "help": "Sum of surrounding building floor space (density check)."
      },
      {
        "id": "landArea",
        "label": "Land area of the 400 m screening area",
        "unit": "ha",
        "type": "number",
        "required": true
      },
      {
        "id": "wkTrips",
        "label": "Weekday trips at qualifying stops (lowest weekday)",
        "unit": "trips/day",
        "type": "number",
        "required": true
      },
      {
        "id": "weTrips",
        "label": "Weekend-day trips at qualifying stops (highest weekend day)",
        "unit": "trips/day",
        "type": "number",
        "required": true
      },
      {
        "id": "busWalk",
        "label": "Walk distance from a usable entrance to the bus stop",
        "unit": "m",
        "type": "number",
        "required": true,
        "help": "Must be ≤ 400 m (rail/BRT/ferry ≤ 800 m)."
      },
      {
        "id": "destCount",
        "label": "Eligible destinations within an 800 m walk (max 2 per type)",
        "unit": "count",
        "type": "number",
        "required": true
      },
      {
        "id": "destCategories",
        "label": "Number of destination categories among them",
        "unit": "count",
        "type": "number",
        "required": true,
        "help": "At least 3 categories are needed."
      }
    ],
    "sample": {"floorArea": 109846.78, "landArea": 55.671787, "wkTrips": 392, "weTrips": 294, "busWalk": 200, "destCount": 6, "destCategories": 3},
    "evaluate": function (v, ctx) {
    var r = { points: 0, notes: [], flags: [] };
    var d = 0, t = 0, w = 0;
    if (v.floorArea != null && v.landArea) {
      var dens = v.floorArea / v.landArea;
      d = dens >= 8035 ? 2 : dens >= 5050 ? 1 : 0;
      r.notes.push('Density ' + LEED.fmt(dens) + ' m²/ha → ' + d + ' pt (needs 5,050 for 1, 8,035 for 2)');
    } else r.flags.push('Density not assessed: floor area or land area is missing.');
    if (v.wkTrips != null && v.weTrips != null) {
      var levels = [[360, 216, 4], [160, 120, 3], [132, 78, 2], [72, 30, 1]];
      for (var i = 0; i < levels.length; i++) {
        if (v.wkTrips >= levels[i][0] && v.weTrips >= levels[i][1]) { t = levels[i][2]; break; }
      }
      if (v.busWalk == null) r.flags.push('Walk distance to the stop is not measured, so transit points are provisional.');
      else if (v.busWalk > 400) { r.notes.push('Bus stop is ' + v.busWalk + ' m away (limit 400 m), so transit earns 0.'); t = 0; }
      r.notes.push('Transit ' + v.wkTrips + ' weekday / ' + v.weTrips + ' weekend trips → ' + t + ' pt');
    } else r.flags.push('Transit not assessed: trip counts are missing.');
    if (v.destCount != null) {
      if (v.destCategories != null && v.destCategories < 3) r.notes.push('Fewer than 3 destination categories, so walkable location earns 0.');
      else w = v.destCount >= 11 ? 3 : v.destCount >= 8 ? 2 : v.destCount >= 4 ? 1 : 0;
      r.notes.push(v.destCount + ' destinations → ' + w + ' pt (4–7 = 1, 8–10 = 2, 11+ = 3)');
    } else r.flags.push('Walkable location not assessed: destination count is missing.');
    r.points = Math.min(d + t + w, 6);
    return r;
  }
  }
});
