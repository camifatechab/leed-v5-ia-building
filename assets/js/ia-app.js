/* =====================================================================
   IA Building interactive 3D model, all 11 credits (used by explore.html, loaded by assets/js/pages/explore.js)

   ORIGINAL WORK: Minh, "IA Building · LEED v5 interactive model" (Drive: 3D model › interactive model › site/app.js, 7 Dec 2026).
   Reused with Minh's permission. Credit content, numbers and scores in the panels are Minh's, from each owner's notes.

   Adapted for the class site (the only changes):
   - runs inside our 3D Explorer page; the page (explore.js) creates the elements this script uses
     (#tabs, #gl, #tags, #legend, #banner, #load, #prog, #progt, #cut, #ghost, #panel, [data-mode], [data-view]);
     the look comes from assets/css/explore.css (site colours and fonts), not Minh's own stylesheet;
   - model file: assets/models/ia-model.glb (online) or assets/models/ia-model.glb.js (opened by double-click);
   - starts on ?c=CODE when given; tells the page which credit is open (event "ia:credit");
   - slow auto-spin until the first drag, and tags kept inside the frame (as in our earlier version).

   TO UPDATE: take Minh's new site/app.js, re-apply these changes (search "/* SITE" below for
   every changed line), and replace the model files:
   - ia-model.glb: decode Minh's ia-model.glb.js (base64 in window.IA_MODEL_B64) to binary;
   - ia-model.glb.js: copy Minh's file as it is.
   ===================================================================== */
/* Minh's original header:
   IA Building · LEED v5 interactive model.
   Geometry: Minh's Rhino model (20261207 IA Building model.3dm), optimised and exported to ia-model.glb.
   EAc4 / EAc6 data, presets and scoring: Minh's IA Building Energy Model (lycongminh197.github.io/ia-energy-model).
   EQc3 strategies: Jenifer's list in "IA 3Dmodel interactable building elements" (Google Sheet, tab EQc3). */
{
'use strict';
const T3 = window.THREE;
const CX = 18.5, CY = 7.6;
const W = (x, y, z) => new T3.Vector3(x / 1000 - CX, z / 1000, -(y / 1000 - CY));
const P = (x, y) => [x / 1000 - CX, y / 1000 - CY];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d});
const $ = id => document.getElementById(id);

/* ---------------------------------------------------------------- levels (m, top of slab) */
const LEVELS = [['B2',-7.9],['B1',-3.7],['1F',0.5],['2F',5.7],['3F',9.9],['4F',14.1],['5F',18.3],['6F',22.5],['7F',26.7],['8F',30.8],['9F',34.9],['10F',39.0],['11F',43.0],['RF',48.3]];
const LV = Object.fromEntries(LEVELS);

/* ---------------------------------------------------------------- credits */
const CAT = {LT:'Location and Transportation', SS:'Sustainable Sites', WE:'Water Efficiency', EA:'Energy and Atmosphere', MR:'Materials and Resources', EQ:'Indoor Environmental Quality'};
const CREDITS = [
  {code:'LTc3', name:'Compact and Connected Development', cat:'LT', max:6, ready:true},
  {code:'LTc5', name:'Electric Vehicles', cat:'LT', max:2, ready:true},
  {code:'SSc4', name:'Enhanced Resilient Site Design', cat:'SS', max:2, ready:true},
  {code:'SSc6', name:'Light Pollution Reduction', cat:'SS', max:1, ready:true, focus:['10_SSc6_Light_Pollution'], night:true, has:'Exterior fixtures and lenses, both shop signs with their LED faces and light spill, and the window glow before and after the curfew.'},
  {code:'WEc2', name:'Enhanced Water Efficiency', cat:'WE', max:8, ready:true, has:'Restrooms are not modelled yet; the planting strips and terrace planting beds are.'},
  {code:'EAc3', name:'Enhanced Energy Efficiency', cat:'EA', max:10, ready:true},
  {code:'EAc4', name:'Renewable Energy', cat:'EA', max:5, ready:true},
  {code:'EAc6', name:'Grid Interactive', cat:'EA', max:2, ready:true},
  {code:'MRc1', name:'Building and Materials Reuse', cat:'MR', max:3, ready:true, focus:['11_MRc1_Material_Reuse','02_STRUCTURE::Slabs','02_STRUCTURE::Columns','02_STRUCTURE::Beams_assumed'], has:'Foundation raft, slabs, columns, beams and the typical 8F partitions. Ceilings for 6F–9F still need modelling.'},
  {code:'EQc2', name:'Occupant Experience', cat:'EQ', max:7, ready:true, focus:['09_EQc2_Occupant_Experience'], cut:'6F', has:'Room RA0601 on 6F with its walls, ceiling, desks, lights and plants.'},
  {code:'EQc3', name:'Accessibility and Inclusion', cat:'EQ', max:1, ready:true}
];
const CC = {LT:0x43629A, SS:0x4A7230, WE:0x1F7386, EA:0xB45309, MR:0x6B4A3A, EQ:0x7C4C99};

/* ---------------------------------------------------------------- 1. Minh's energy data, presets and scoring (EAc4 / EAc6) */
const A_M2 = 1840.3, GFA = 7158.31, KWP_PER_M2 = 0.1575, YIELD = 1005;
const REQ1 = A_M2 * 10.8 / 1000, REQ2 = A_M2 * 21.6 / 1000;
const CASES = {low:{eui:79}, high:{eui:158}};
for (const k in CASES) { const c = CASES[k]; c.mwh = c.eui * GFA / 1000; c.peak = c.mwh * 1000 / (8760 * 0.35); }
const ROOF_RF = 125.3, PAVING = 127.5, PLANT = 215.1;
const PV_LAYOUTS = [0, ROOF_RF * KWP_PER_M2, (ROOF_RF + PAVING) * KWP_PER_M2, (ROOF_RF + PAVING + PLANT) * KWP_PER_M2];
const CRIT_KWH = 3 * 72;
const es = {energy:'high', pv:2, t2:97, t3:0, bat:150, dr:true, adr:true, isl:false, afloors:false, outage:false};
const PRESETS = {
  base:{pv:0,t2:0,t3:0,bat:0,dr:false,adr:false,isl:false},
  a:{pv:2,t2:0,t3:0,bat:80,dr:true,adr:false,isl:false},
  b:{pv:2,t2:97,t3:0,bat:150,dr:true,adr:true,isl:false}
};
const pvPct = () => PV_LAYOUTS[es.pv] * YIELD / 1000 / CASES[es.energy].mwh * 100;
function escore() {
  const kwp = PV_LAYOUTS[es.pv], p = pvPct(), s2 = es.t2, s3 = es.t3;
  const cap = kwp >= REQ2 - 1e-6 ? 2 : (kwp >= REQ1 ? 1 : 0);
  const pct = p >= 35 ? 4 : p >= 20 ? 3 : p >= 10 ? 2 : p >= 5 ? 1 : 0;
  const t1 = Math.max(cap, pct);
  const t2 = s2 >= 80 ? 4 : s2 >= 60 ? 3 : s2 >= 40 ? 2 : s2 >= 20 ? 1 : 0;
  const t3 = s3 >= 100 ? 2 : s3 >= 50 ? 1 : 0;
  const e4 = (p + s2 >= 99.95) ? 5 : Math.min(5, t1 + t2 + t3);
  const peak = CASES[es.energy].peak, ratio = es.bat / peak;
  const o1 = ratio >= 0.4 ? 2 : ratio >= 0.2 ? 1 : 0;
  const islOk = kwp > 0 && es.bat >= CRIT_KWH;
  const o4 = es.isl && islOk ? 1 : 0;
  const e6 = Math.min(2, o1 + (es.dr ? 1 : 0) + (es.adr ? 1 : 0) + o4);
  return {kwp, p, t1, cap, pct, t2, t3, e4, o1, o4, e6, islOk, peak, gate:(p + s2 + s3) >= 99.95};
}
function presetMatch() { for (const k in PRESETS) { if (Object.entries(PRESETS[k]).every(([f, v]) => es[f] === v)) return k; } return null; }

/* ---------------------------------------------------------------- 2. EQc3 strategies
   Main list: Jenifer's 11 strategies, her wording, order and locations (sheet "IA 3Dmodel interactable building elements", tab EQc3).
   Her rule sets the point: 10 strategies on. Each also carries an advisory LEED v5 check (v: 'yes' | 'cond' | 'no').
   Extras (src 'X') are optional LEED-list ideas, off by default, never part of her score. Geometry is representative. */
const LS = '08_EQc3_Accessibility::LEED_v5_strategies::';
const EQ = [
  {src:'J', id:'route', t:'Alternate accessible route', w:'Ramp and lift A, 1F', st:'ex', v:'cond', why:'Needs: goes beyond the Taiwan code', layers:['08_EQc3_Accessibility::Ramp_landings::Ramp','08_EQc3_Accessibility::Lifts::Cars::Lift_A','08_EQc3_Accessibility::Lifts::Shaft_walls::Lift_A'], col:0x0072CE, cut:'1F'},
  {src:'J', id:'entr', t:'Accessible entrance', w:'Main entrance (door D12), 1F', st:'ex', v:'no', why:'Code item · see door operators', layers:['08_EQc3_Accessibility::Doors::Main_entrance_D12'], col:0x2E7D9A, cut:'1F'},
  {src:'J', id:'slip', t:'Non-slip flooring and secure area rugs', w:'1F plinth flooring around the shops, and the floor landing at each stair, every floor', st:'ex', v:'yes', why:'', layers:['08_EQc3_Accessibility::Ramp_landings::Plinth_platform','08_EQc3_Accessibility::Non_slip_GF_plinth','08_EQc3_Accessibility::Non_slip_floor_landings'], col:0xB8892B},
  {src:'J', id:'glaz', t:'Safety at full-height glazing', w:'Tall windows · to be discussed', st:'ex', v:'cond', why:'Needs: markers on every tall pane', layers:[LS+'Glazing_markers','04_FACADE::Glass_guards'], col:0x3E8FC9},
  {src:'J', id:'alrm', t:'Emergency alerts', w:'Fire and emergency alarms in every lift lobby', st:'ex', v:'cond', why:'Needs: strobes as well as sounders', layers:[LS+'Visual_alarms_strobes'], extra:'alarms', col:0xD8412F},
  {src:'J', id:'risr', t:'Closed risers in stairwells', w:'Staircases B2 to RF', st:'ex', v:'yes', why:'', layers:['08_EQc3_Accessibility::Stair_A','02_STRUCTURE::Stair_B','02_STRUCTURE::Stair_C_to_B1'], col:0x8A6D3B},
  {src:'J', id:'sign', t:'Multilingual signage', w:'Location to be discussed', st:'ex', v:'yes', why:'', layers:['08_EQc3_Accessibility::Signage'], col:0x005AC0, cut:'1F'},
  {src:'J', id:'bio', t:'Biophilic environments', w:'9F balcony and the 11F outdoor terrace', st:'ex', v:'cond', why:'Needs: an EQc2 biophilic point', layers:['05_ROOF_PV::Planting'], storeyLayers:[['9F',['04_FACADE::Railings','04_FACADE::Glass_guards']]], col:0x4E8B3A},
  {src:'J', id:'tact', t:'Multi-sensory guidance', w:'Tactile lift control buttons, in the lift cars', st:'ex', v:'no', why:'Code item · see tactile guide strip', layers:['08_EQc3_Accessibility::Lifts::Cars'], extra:'buttons', col:0x7C4C99, cut:'1F'},
  {src:'J', id:'wc', t:'All-gender restroom', w:'Renovate the public male and female toilets, 5F · to be discussed', st:'pr', v:'cond', why:'Needs: one on every floor', layers:[LS+'All_gender_restrooms'], only:['5F'], col:0x9C27B0, cut:'5F'},
  {src:'J', id:'door', t:'Visual contrast', w:'Contrasting colours on doors · to be discussed', st:'pr', v:'cond', why:'Needs: wall and floor contrast too', layers:['08_EQc3_Accessibility::Doors'], col:0xF2C230, cut:'1F'},
  {src:'X', id:'opr', t:'Touch-free or push-plate door operators', w:'Main entrance', st:'pr', v:'yes', why:'', layers:[LS+'Door_operators'], col:0x1478A0, cut:'1F'},
  {src:'X', id:'rug', t:'Fixed area rugs with transition strips', w:'Entrance mat, 1F lobby', st:'pr', v:'yes', why:'', layers:[LS+'Fixed_rug_transition_strip'], col:0x8A5A3C, cut:'1F'},
  {src:'X', id:'wcall', t:'All-gender restrooms on the other floors', w:'1F–4F and 6F–11F', st:'pr', v:'yes', why:'', layers:[LS+'All_gender_restrooms'], not:['5F'], col:0xB868C8},
  {src:'X', id:'cont', t:'Wall and floor contrast', w:'Contrasting skirting, 1F lobby', st:'pr', v:'yes', why:'', layers:[LS+'Contrast_skirting'], col:0x1D3F8F, cut:'1F'},
  {src:'X', id:'nose', t:'Warnings at floor-level changes', w:'Contrasting or photoluminescent stair edges', st:'pr', v:'yes', why:'', layers:[LS+'Floor_level_change_warnings'], col:0x3FBF5A},
  {src:'X', id:'lact', t:'Lactation pod', w:'Shown on 2F', st:'pr', v:'yes', why:'', layers:[LS+'Lactation_pod'], col:0xE0709A, cut:'2F'},
  {src:'X', id:'way', t:'Wayfinding signs', w:'1F directory and every lift lobby', st:'pr', v:'yes', why:'', layers:[LS+'Wayfinding_signs'], col:0x00785A},
  {src:'X', id:'sym', t:'Symbols and diagrams on signs', w:'Pictogram plates beside each sign', st:'pr', v:'yes', why:'', layers:[LS+'Signage_symbols'], col:0xF08C28},
  {src:'X', id:'path', t:'Tactile guide strip on the path of travel', w:'Along the accessible route', st:'pr', v:'yes', why:'', layers:[LS+'Tactile_guide_path'], col:0xE5B800, cut:'1F'},
  {src:'X', id:'cblk', t:'Colour blocking at key access spaces', w:'Lift lobby floor', st:'pr', v:'yes', why:'', layers:[LS+'Colour_block_lobby_floor'], col:0x00A0D8, cut:'1F'},
  {src:'X', id:'tmap', t:'Tactile map', w:'1F lobby', st:'pr', v:'yes', why:'', layers:[LS+'Tactile_map'], col:0x6B4E2E, cut:'1F'}
];
const eqOn = {};
let codeOk = true;
const eqToday = () => EQ.forEach(s => { if (s.src === 'J') eqOn[s.id] = s.st === 'ex'; });
const eqProposed = () => EQ.forEach(s => { if (s.src === 'J') eqOn[s.id] = true; });
EQ.forEach(s => eqOn[s.id] = s.src === 'J');
const LEEDOK = s => s.v === 'yes' || (s.v === 'cond' && !(s.id === 'wc' && !eqOn.wcall) && !(s.id === 'door' && !eqOn.cont));
const eqCount = () => {
  const j = EQ.filter(s => s.src === 'J' && eqOn[s.id]).length;
  const q = EQ.filter(s => eqOn[s.id] && s.id !== 'wcall' && s.id !== 'cont' && LEEDOK(s));
  return {j, n: q.length, c: q.filter(s => s.v === 'cond' && s.id !== 'wc' && s.id !== 'door').length};
};
const hex6 = c => '#' + c.toString(16).padStart(6, '0');

/* ---------------------------------------------------------------- 2b. LTc3 (Camila): site context
   Positions checked on Google Maps (7 Dec 2026); distances = length of the drawn walking route (OpenStreetMap paths) from E01.
   The model's +x runs NW along lane 155 (bearing 321°, matching the OpenStreetMap footprint, 320°) and +y runs SW.
   GEO0 = centre of the 醫揚大樓 footprint on OpenStreetMap = model centre (18.5 m, 7.6 m). Accurate to a few metres. */
const GEO0 = [25.0146073, 121.5431866];
const BX = 321 * Math.PI / 180, BY = 231 * Math.PI / 180;
function geoMM(lat, lng) {
  const E = (lng - GEO0[1]) * Math.cos(GEO0[0] * Math.PI / 180) * 111320, N = (lat - GEO0[0]) * 110950;
  return [18500 + 1000 * (E * Math.sin(BX) + N * Math.cos(BX)), 7600 + 1000 * (E * Math.sin(BY) + N * Math.cos(BY))];
}
const LT = {
  bus: {t:'Bus 臺大癌醫 · 200 m', ll:[25.015748, 121.542289], h:130},
  places: [
    {t:'Post office · 230 m', ll:[25.0139193, 121.5424858], h:4},
    {t:'Cancer Center · 230 m', ll:[25.014649, 121.5442042], h:40},
    {t:'Student restaurant · 180 m', ll:[25.0140156, 121.542539], h:62},
    {t:'Hi-Life · 270 m', ll:[25.012983, 121.5428308], h:95},
    {t:'Shinemood waffles · 800 m', ll:[25.0155672, 121.5375531], h:24},
    {t:'FamilyMart · 990 m · not counted', ll:[25.013051, 121.5367739], h:24, nc:true},
    {t:'7-Eleven · 190 m', ll:[25.0139732, 121.5427258], h:175}
  ],
  extra: [
    {t:'NTU farm shop · 740 m', ll:[25.0158425, 121.538065], h:50},
    {t:'Swimming pool · 170 m', ll:[25.0139933, 121.5434133], h:84}
  ],
  bike: [
    {t:'YouBike · NTU Cancer Center', ll:[25.01426, 121.54382]},
    {t:'YouBike · NTUST main gate', ll:[25.01451, 121.54142]},
    {t:'YouBike · NTUST side gate', ll:[25.01295, 121.53973]},
    {t:'YouBike · NTUST back gate', ll:[25.01182, 121.54165]},
    {t:'YouBike · NTU vet hospital', ll:[25.01576, 121.54291]}
  ]
};
const LTR = {"seven":[[9,-9],[20,-2],[0,26],[-2,24],[-14,14],[-19,10],[-24,-1],[-47,-23],[-48,-21],[-72,-43],[-46,-70]],"bus":[[9,-9],[20,-2],[-30,70],[-80,138],[-91,127],[-91,127]],"post":[[9,-9],[20,-2],[0,26],[-2,24],[-19,10],[-24,-1],[-47,-23],[-48,-21],[-100,-70],[-83,-88],[-71,-76]],"cancer":[[9,-9],[20,-2],[0,26],[7,31],[-10,55],[-3,60],[4,51],[6,52],[25,47],[38,40],[50,32],[61,23],[70,12],[82,-6],[103,5]],"rest":[[9,-9],[20,-2],[0,26],[-19,10],[-24,-1],[-47,-23],[-48,-21],[-80,-50],[-65,-66]],"hilife":[[9,-9],[20,-2],[70,-74],[-32,-150],[-19,-168],[-36,-180]],"waffle":[[9,-9],[20,-2],[-30,70],[-80,138],[-75,142],[-106,185],[-110,196],[-143,242],[-144,248],[-151,260],[-161,254],[-192,252],[-294,207],[-303,215],[-329,200],[-369,186],[-478,137],[-481,144],[-483,142],[-499,136],[-523,128],[-527,124],[-569,109],[-568,107]],"fm":[[9,-9],[20,-2],[-30,70],[-57,107],[-260,-85],[-287,-58],[-389,-153],[-407,-127],[-444,-155],[-456,-140],[-482,-159],[-513,-117],[-520,-123],[-540,-107],[-601,-156],[-610,-144],[-620,-152],[-612,-163],[-612,-164],[-630,-180],[-634,-175],[-633,-174],[-635,-172],[-647,-173]],"farm":[[9,-9],[20,-2],[-30,70],[-80,138],[-75,142],[-106,185],[-110,196],[-143,242],[-144,248],[-151,260],[-161,254],[-192,252],[-294,207],[-303,215],[-329,200],[-369,186],[-478,137],[-481,144],[-483,142],[-499,136],[-514,131],[-514,135],[-517,137]],"pool":[[9,-9],[20,-2],[70,-74],[42,-94],[23,-68]]};  /* walking routes, metres E/N from GEO0, OpenStreetMap foot routing */
const LTROWS = [
  {id:'bnd', t:'Project boundary and 400 m density area', w:'Boundary ≈1,010 m² (court excluded) · ring around IA', st:'ex', pts:'Density: 0 now (max 2)'},
  {id:'start', t:'Walking start point', w:'E01 core lobby, 1F', st:'ex', pts:''},
  {id:'bus', t:'Bus stop and walking route', w:'臺大癌醫 (Keelung Rd) · 9 routes, 392 / 294 trips', st:'ex', pts:'Transit: 4 (estimate)'},
  {id:'r800', t:'800 m walking area', w:'Limit for everyday places', st:'ex', pts:''},
  {id:'places', t:'Six everyday places within 800 m', w:'Post office, cancer center, restaurant, waffles, Hi-Life, 7-Eleven · FamilyMart not counted (over 800 m; 2 convenience stores max)', st:'ex', pts:'Walkable: 4–7 places = 1'},
  {id:'extra', t:'Two possible extra places', w:'NTU farm shop · NTUST swimming pool', st:'pr', pts:'8 places = 2'},
  {id:'bike', t:'YouBike stations', w:'Context only', st:'ex', pts:'0'}
];
const ltOn = {};
const ltToday = () => LTROWS.forEach(r => ltOn[r.id] = r.st === 'ex');
const ltProposed = () => LTROWS.forEach(r => ltOn[r.id] = true);
ltToday();
function ltScore() {
  const transit = ltOn.bus ? 4 : 0, n = (ltOn.places ? 6 : 0) + (ltOn.extra ? 2 : 0);
  const walk = n >= 8 ? 2 : n >= 4 ? 1 : 0;
  return {density: 0, transit, walk, n, total: Math.min(6, transit + walk)};
}

/* ---------------------------------------------------------------- SSc6 · Light Pollution Reduction (Jens)
   Option 1 BUG Rating Method, lighting zone LZ3. Curfew 23:00–05:00.
   Item 1 (shielded fixtures, BUG U0) is required; items 2 and 3 are ½ + ½, both needed → 1 point. */
const ss = {up: false, win: false, sign: false, hr: 23.5};
const SSROWS = [
  {id: 'up', t: 'Shielded exterior lights', w: '1F canopy, 2F terrace and walkway lamps. Full cut-off: no light above 90° (BUG U0).', tg: 'Required', tc: 'tbd'},
  {id: 'win', t: 'Window light curfew', w: 'Occupancy sensors + BEMS switch off 2F–11F pantries, restrooms and stairs, 23:00–05:00.', tg: '½ point', tc: 'pr'},
  {id: 'sign', t: 'Shop sign curfew', w: 'Astronomical timer turns the 1F storefront signs off, 23:00–05:00.', tg: '½ point', tc: 'pr'}
];
const ssToday = () => { ss.up = ss.win = ss.sign = false; };
const ssProposed = () => { ss.up = ss.win = ss.sign = true; };
const ssCurfew = () => ss.hr >= 23;
const ssClock = h => { const x = h % 24, H = Math.floor(x), m = Math.round((x - H) * 60); return String(H).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
const ssLit = () => ({win: !ssCurfew() || !ss.win, sign: !ssCurfew() || !ss.sign});
function ssScore() {
  const pt = ss.up && ss.win && ss.sign ? 1 : 0, miss = SSROWS.filter(r => !ss[r.id]).map(r => r.t.toLowerCase());
  return {pt, miss};
}
function ssLevel() {                       /* relative light leaving the site: Today after 23:00 = 100% */
  const L = ssLit(), g = 0.12 + (ss.up ? 0.05 : 0.45) + (L.win ? 0.25 : 0.06) + (L.sign ? 0.12 : 0);
  const pct = Math.round(g / 0.94 * 100);
  return {g, pct, word: pct >= 70 ? 'High' : pct >= 40 ? 'Medium' : 'Low'};
}

/* ---------------------------------------------------------------- MRc1 · Building and Materials Reuse (Mary)
   Mary's rule: any structure/enclosure item kept = 3 points (Option 1, capped at 3); partitions 1 + ceilings 1 (Option 2);
   total capped at 3. LEED v5 check (advisory): Option 1 by share of structure + enclosure kept (20/35/50% → 1/2/3),
   Option 2 = 2 points if ≥30% of one targeted type (partitions or ceilings). */
const MR_UP = ['B2', 'B1', '1F', '2F', '3F', '4F', '5F', '6F', '7F', '8F', '9F', '10F', '11F'], MR_ENV = ['4F', '5F', '6F', '7F', '8F', '9F', '10F', '11F', 'RF'];
const MRROWS = [
  {id: 'found', t: 'Foundations and ground slab', w: 'Raft (B2), basement walls and 1F slab', col: 0x6B3E26, opt: 1},
  {id: 'super', t: 'Superstructure', w: 'Columns, beams, slabs and core walls · B2–11F (no roof)', col: 0x3E6E8E, opt: 1},
  {id: 'env', t: 'Envelope, without windows', w: 'Cladding, wall backing and parapets · 4F–roof', col: 0xE3A43A, opt: 1},
  {id: 'walls', t: 'Interior partitions', w: 'Demountable partitions · 6F–10F', col: 0x5E9B57, opt: 2},
  {id: 'ceil', t: 'Ceilings', w: 'Suspended ceilings · 6F–9F', col: 0x9C6BB0, opt: 2}
];
const mr = {found: false, super: false, env: false, walls: false, ceil: false};
const mrToday = () => MRROWS.forEach(r => mr[r.id] = false);
const mrProposed = () => MRROWS.forEach(r => mr[r.id] = true);
const SE_LAYERS = ['02_STRUCTURE::Slabs', '02_STRUCTURE::Columns', '02_STRUCTURE::Columns_assumed', '02_STRUCTURE::Beams_assumed', '02_STRUCTURE::Core_walls_assumed', '02_STRUCTURE::Basement', '02_STRUCTURE::Exterior_walls_backing', '04_FACADE::Parapets_Screens', '04_FACADE::Louvres_MT4', '11_MRc1_Material_Reuse::Foundation_raft'];
function mrGroup(m) {               /* which of Mary's parts a mesh belongs to ('se' = other structure/enclosure, counted in LEED's total) */
  const l = m.userData.layer, s = m.userData.storey, clad = l.startsWith('07_CLADDING::');
  if (l === '11_MRc1_Material_Reuse::Foundation_raft' || l === '02_STRUCTURE::Basement' || (l === '02_STRUCTURE::Slabs' && s === '1F')) return 'found';
  if (['02_STRUCTURE::Slabs', '02_STRUCTURE::Columns', '02_STRUCTURE::Columns_assumed', '02_STRUCTURE::Beams_assumed', '02_STRUCTURE::Core_walls_assumed'].includes(l) && MR_UP.includes(s)) return 'super';
  if ((clad || ['02_STRUCTURE::Exterior_walls_backing', '04_FACADE::Parapets_Screens', '04_FACADE::Louvres_MT4'].includes(l)) && MR_ENV.includes(s)) return 'env';
  if (l.startsWith('11_MRc1_Material_Reuse::Interior_partitions')) return 'walls';
  if (l.startsWith('11_MRc1_Material_Reuse::Ceilings')) return 'ceil';
  if (clad || SE_LAYERS.includes(l)) return 'se';
  return null;
}
let MRA = null;                    /* surface areas per group, m², measured once from the model */
function mrAreas() {
  if (MRA || !meshes.length) return MRA;
  MRA = {found: 0, super: 0, env: 0, walls: 0, ceil: 0, se: 0};
  const a = new T3.Vector3(), b = new T3.Vector3(), c = new T3.Vector3();
  meshes.forEach(m => { const g = mrGroup(m); if (!g) return; const p = m.geometry.attributes.position; let s = 0;
    for (let i = 0; i + 2 < p.count; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); s += b.sub(a).cross(c.sub(a)).length() / 2; }
    MRA[g] += s; });
  MRA.total = MRA.found + MRA.super + MRA.env + MRA.se;
  return MRA;
}
function mrScore() {
  const o1 = mr.found || mr.super || mr.env ? 3 : 0, o2 = (mr.walls ? 1 : 0) + (mr.ceil ? 1 : 0);
  const A = mrAreas(), pct = A ? Math.round(100 * ((mr.found ? A.found : 0) + (mr.super ? A.super : 0) + (mr.env ? A.env : 0)) / A.total) : 0;
  const l1 = pct >= 50 ? 3 : pct >= 35 ? 2 : pct >= 20 ? 1 : 0, l2 = mr.walls || mr.ceil ? 2 : 0;
  return {o1, o2, total: Math.min(3, o1 + o2), pct, l1, l2, lt: Math.min(3, l1 + l2)};
}
let mrInside = false;

/* ---------------------------------------------------------------- WEc2 · Enhanced Water Efficiency (Amelia), New Construction scoring
   Option 4 Path 1 no irrigation = 2 · Option 2 fixtures: Amelia's example saves 24.7% (points start at 30%) = 0 ·
   Option 6 water reuse: reuse-ready = 1, active rainwater reuse = 2. Credit maximum 8. */
const we = {irr: false, fix: false, rw: 'none'};
const WE_SAVE = 24.7;
const weToday = () => { we.irr = false; we.fix = false; we.rw = 'none'; };
const weProposed = () => { we.irr = true; we.fix = true; we.rw = 'active'; };
function weScore() {
  const o4 = we.irr ? 2 : 0, o2 = we.fix && WE_SAVE >= 30 ? 1 : 0, o6 = we.rw === 'active' ? 2 : we.rw === 'ready' ? 1 : 0;
  return {o4, o2, o6, total: Math.min(8, o4 + o2 + o6)};
}
let weView = 'whole';

/* ---------------------------------------------------------------- EQc2 · Occupant Experience (Vincent), room RA0601 on 6F
   Biophilic: view <50/50/100% = 0/1/2, indoor plants ≥10% = 1 · Thermal: 18 / 20–24 / 28 °C = 0/1/0 ·
   Sound: background <30 / 35–40 / 55 dBA = 1/0/0, walls STC ≥45 + ceiling NRC ≥0.75 together = 1 ·
   Lighting: glazing VLT ≥40% = 1, CRI ≥90 = 1, sDA <55 / ≥55 / ≥75% = 0/1/3 · capped at 7 (LEED v5 NC max). */
const q2 = {};
/* Today (Vincent, 9 Dec): only daylight sDA ≥ 55% (assumed) = 1 / 7. Adaptability: dedicated quiet space = 1 (off today). */
const Q2TODAY = {view: 'lt50', plants: false, quiet: false, temp: 't28', noise: 'n35', stc: false, nrc: false, vlt: false, cri: false, sda: 's55'};
const q2Today = () => Object.assign(q2, Q2TODAY);
/* Proposed = Vincent's pick (6 / 7): indoor plants only · 20–24 °C · quiet room + STC and NRC together · sDA ≥ 55% + CRI 90.
   "All improvements" switches on every feature at its maximum (capped at 7). */
const Q2PROP = {view: 'lt50', plants: true, quiet: false, temp: 't20', noise: 'n30', stc: true, nrc: true, vlt: false, cri: true, sda: 's55'};
const Q2MAX = {view: 'v100', plants: true, quiet: true, temp: 't20', noise: 'n30', stc: true, nrc: true, vlt: true, cri: true, sda: 's75'};
const q2Proposed = () => Object.assign(q2, Q2PROP);
const q2Max = () => Object.assign(q2, Q2MAX);
q2Today();
function q2Score() {
  const bio = ({lt50: 0, v50: 1, v100: 2})[q2.view] + (q2.plants ? 1 : 0);
  const ad = q2.quiet ? 1 : 0;
  const th = q2.temp === 't20' ? 1 : 0;
  const snd = (q2.noise === 'n30' ? 1 : 0) + (q2.stc && q2.nrc ? 1 : 0);
  const li = (q2.vlt ? 1 : 0) + (q2.cri ? 1 : 0) + ({lt55: 0, s55: 1, s75: 3})[q2.sda];
  const sum = bio + ad + th + snd + li;
  return {bio, ad, th, snd, li, sum, total: Math.min(7, sum)};
}
const Q2SW = [['plants', 'Indoor plants ≥ 10%'], ['stc', 'Walls STC ≥ 45'], ['nrc', 'Ceiling NRC ≥ 0.75'], ['vlt', 'Glazing VLT ≥ 40%'], ['cri', 'Lighting CRI ≥ 90']];

/* ---------------------------------------------------------------- LTc5 · Electric Vehicles (Marc), LEED v5 BD+C July 2026
   Parking share: Marc's prorated campus baseline of 30 spaces (LEED counts all off-street parking the project uses).
   Option 1 EVSE: max(5%, 2) → 1 pt, max(10%, 4) → 2 pts · Option 2 EV-ready: max(10%, 10) → 1 pt (round up) ·
   at least one charger at an accessible stall (2.5 m + 1.5 m aisle), otherwise 0 · no double counting · max 2.
   Main option: TR building (研揚大樓, next to IA) B2 garage + IA ground stalls. Alternative: IA B1 converted to parking. */
const TR_FP = [[-73.6,68.2],[-63.3,77.8],[-60.2,80.8],[-57.8,83],[-55.3,80.3],[-46.8,71.3],[-46.5,71.5],[-39.6,64.2],[-40,63.8],[-35,58.5],[-32.3,61.1],[-26.1,54.4],[-28.8,51.9],[-23.9,46.7],[-23.6,47],[-12.6,35.3],[-5.2,27.4],[-9.6,23.4],[-8.6,22.3],[-11.4,19.7],[-12.3,20.7],[-20,13.5],[-21.9,15.6],[-53.4,49],[-54.6,47.9]];   /* 研揚大樓 footprint, metres E/N of GEO0 (OpenStreetMap) */
const enScene = ([E, N]) => [E * Math.sin(321 * Math.PI / 180) + N * Math.cos(321 * Math.PI / 180), -(E * Math.sin(231 * Math.PI / 180) + N * Math.cos(231 * Math.PI / 180))];
const EV_D = 30, zG_ = () => 22.2;
const ev = {opt: 'main', share: false, acc: false, chg: false, rbchg: true, ready: false, ems: false};
const EVROWS = {
  main: [
    {id: 'share', t: 'Parking share · 30 spaces', w: 'IA’s prorated share of campus parking (7,158 m² GFA). Sets the thresholds.', st: 'pr'},
    {id: 'acc', t: 'Accessible EV stall', w: 'IA ground bay 11: 2.5 m stall + 1.5 m aisle, slope < 2%, controls at 0.97 m, ramp to the 1F galleria. Needed for any points.', st: 'pr'},
    {id: 'chg', t: 'Dual-port Level 2 charger', w: 'IA ground bays 10–11: 7 kW per port, 220 V / 32 A, ENERGY STAR. 2 charging spaces.', st: 'pr'},
    {id: 'rbchg', t: 'TR garage chargers (3)', w: 'Existing CITY CHARGING units in the TR B2 garage, north-west corner of the driving aisle.', st: 'ex'},
    {id: 'ready', t: 'EV-ready stalls (10)', w: 'TR B2 central column grid: 40 A breakers, 208/240 V circuits, cable tray from room B214 to junction boxes.', st: 'pr'},
    {id: 'ems', t: 'Smart EMS · OCPP 2.0.1', w: 'Chargers follow Taipower time-of-use prices; supports EAc6. No points on its own.', st: 'pr'}
  ],
  alt: [
    {id: 'share', t: 'Parking share · 30 spaces', w: 'Same prorated share of campus parking. Sets the thresholds.', st: 'pr'},
    {id: 'acc', t: 'Accessible EV stall', w: 'B1 bay 1: 2.5 m stall + 1.5 m aisle, next to the lift lobby. Needed for any points.', st: 'pr'},
    {id: 'chg', t: 'Dual-port Level 2 charger', w: 'B1 bays 1–2: 7 kW per port. 2 charging spaces.', st: 'pr'},
    {id: 'ready', t: 'EV-ready stalls (10)', w: 'B1 bays 3–12: conduit from the B2 main board, 40 A breakers, junction boxes.', st: 'pr'},
    {id: 'ems', t: 'Smart EMS · OCPP 2.0.1', w: 'Time-of-use charging; supports EAc6. No points on its own.', st: 'pr'}
  ]
};
const evRows = () => EVROWS[ev.opt];
const evToday = () => Object.assign(ev, {share: false, acc: false, chg: false, rbchg: true, ready: false, ems: false});
const evProposed = () => Object.assign(ev, {share: true, acc: true, chg: true, rbchg: true, ready: true, ems: true});
function evScore() {
  const main = ev.opt === 'main', n1 = (ev.chg ? 2 : 0) + (main && ev.rbchg ? 3 : 0), nR = ev.ready ? 10 : 0;
  const need1 = Math.max(Math.ceil(EV_D * 0.05), 2), need2 = Math.max(Math.ceil(EV_D * 0.10), 4), needR = Math.max(Math.ceil(EV_D * 0.10), 10);
  const gate = ev.acc && ev.chg;
  const o1 = n1 >= need2 ? 2 : n1 >= need1 ? 1 : 0, o2 = nR >= needR ? 1 : 0;
  const total = ev.share && gate ? Math.min(2, o1 + o2) : 0;
  return {n1, nR, need1, need2, needR, gate, o1, o2, total};
}

/* ---------------------------------------------------------------- EAc3 · Enhanced Energy Efficiency (Howard), New Construction, max 10
   Option 1 prescriptive OR Option 2 simulation.
   Option 1: Path 1 regulated loads (LEED v5 Ref Guide, NC): Case 1 (90.1-2019) = 1 pt per 25 Section 11 credits, max 5 (Table 13, Education) ·
             Case 2 (90.1-2022) = 4 pts for code compliance + 1 per 25 incremental credits, max 3 more (7) · credits only from eligible
             HVAC / lighting / SWH / mass measures, so Path 1 counts only with lighting or HVAC on ·
             (Howard's sheet used 9 / 13 credits per pt; corrected to the New Construction rate.)
             Path 2 Case 1 plug-load dashboard = 1 · Case 2 lifts ISO 25745 = 2, dining refrigeration = 1, server room = 1 (cap 3) ·
             Path 2 capped at 4 · Option 1 capped at 10.
   Option 2: every 3% better than the target PIt = 1 pt: <3% / 12% / 24% / 30%+ = 0 / 4 / 8 / 10 (Howard's illustrative levels). */
const ea3 = {};
const ea3Today = () => Object.assign(ea3, {light: false, hvac: false, cred: 0, dash: false, meter: false, lift: false, fridge: false, server: false, sim: 'p0', glaz: false, roof: false});
const ea3Proposed = () => Object.assign(ea3, ea3.opt === 'o2' ? {light: true, hvac: true, glaz: true, roof: true, sim: 'p30'} : {light: true, hvac: true, cred: 36, dash: true, meter: true, lift: true, fridge: true, server: false});
ea3.opt = 'o1'; ea3.cs = 'c2'; ea3Today();
const EA3_SIM = {p0: 0, p12: 4, p24: 8, p30: 10}, EA3_PCT = {p0: '< 3%', p12: '12%', p24: '24%', p30: '≥ 30%'};
function ea3Score() {
  if (ea3.opt === 'o2') return {total: EA3_SIM[ea3.sim]};
  const on = ea3.light || ea3.hvac, k = Math.floor(ea3.cred / 25);
  const p1 = !on ? 0 : ea3.cs === 'c1' ? Math.min(5, k) : 4 + Math.min(3, k);
  const c1 = ea3.dash ? 1 : 0, c2 = Math.min(3, (ea3.lift ? 2 : 0) + (ea3.fridge ? 1 : 0) + (ea3.server ? 1 : 0)), p2 = Math.min(4, c1 + c2);
  return {p1, p1max: ea3.cs === 'c1' ? 5 : 7, c1, c2, p2, total: Math.min(10, p1 + p2)};
}

/* ---------------------------------------------------------------- SSc4 · Enhanced Resilient Site Design (Yelly), New Construction, 2 pts, all-or-nothing
   Two priority hazards (IPp1): Flooding (2 of 3 strategies: 1 critical utilities protected, 2 flood-resistant materials below DFE)
   and Hurricanes / high winds (local wind code + backup power + transfer switch + windbreaks). Room and tank positions from the B2 plan.
   The basement generator is a critical utility below the flood level, so it moves to the roof (serves both hazards). */
const S4ROWS = [
  {id: 'mat', hz: 'f', t: 'Flood-resistant materials below flood level', w: 'B1 + B2 (about 545 m² each): structure, finishes and connectors that survive flooding.', tg: 'Strategy 2', tc: 'pr'},
  {id: 'rooms', hz: 'f', t: 'Watertight doors on 5 critical rooms', w: 'B2: substation, fire pump, IT BR0207, AC BR0205, RO BR0204.', tg: 'Strategy 1', tc: 'pr'},
  {id: 'tanks', hz: 'f', t: 'Anchor the water tanks', w: 'B2: fire water tank, water tank BR0202, 2 rainwater tanks.', tg: 'Strategy 1', tc: 'pr'},
  {id: 'link', hz: 'f', t: 'Flood isolation at the IA–TR link', w: 'Reported by client, route not verified. Flood doors at both ends of the B1 link (F2).', tg: 'Strategy 1', tc: 'pr'},
  {id: 'barr', hz: 'f', t: 'Flood barriers at the lobby and Stair B', w: 'Adds to the existing stop-log gate at the north stair (detail A6). Helps, but earns no points.', tg: 'Support', tc: 'tbd'},
  {id: 'wind', hz: 'w', t: 'Roof and facade wind check', w: 'Roof edge, rooftop equipment, cladding and glazing to the Taiwan wind code (Taipei 42.5 m/s).', tg: 'Wind code', tc: 'pr'},
  {id: 'brk', hz: 'w', t: 'Windbreak planting', w: 'Trees and shrubs north-east, near Stair B.', tg: 'Windbreak', tc: 'pr'},
  {id: 'gen', hz: 'w', t: 'Generator above flood level + transfer switch', w: 'Today in the basement. Moves to the roof (location to confirm), so it also protects a critical utility from flooding.', tg: 'Wind + flood', tc: 'pr'}
];
const S4HZ = [
  ['Flooding', '2 of 3: protect critical utilities · flood-resistant materials · flood-resilient certification', 1],
  ['Hurricanes / high winds', 'Local wind code + backup power, transfer switch, windbreaks', 1],
  ['Drought', 'Meet WEc2 + drought-tolerant planting'],
  ['Extreme heat', '2+ of: shade, evaporative cooling, self-shading, cool paving…'],
  ['Hail', 'FORTIFIED hail requirements or local equivalent'],
  ['Sea level rise', 'Plan for surge + 2 of: elevated base, barriers, backup power…'],
  ['Tsunamis', 'Tsunami site planning + evacuation signs and alert radios'],
  ['Wildfires', 'Wildland–urban interface practices, fuel reduction'],
  ['Winter storms', '2+ of: snow access, snow plan, safe walkways, snow-tolerant planting']
];
const s4 = {};
const s4Today = () => S4ROWS.forEach(r => s4[r.id] = false);
const s4Proposed = () => S4ROWS.forEach(r => s4[r.id] = true);
s4Today();
let s4View = 'all';
function s4Score() {
  const f = s4.mat && s4.rooms && s4.tanks && s4.link && s4.gen, w = s4.wind && s4.brk && s4.gen;
  return {f, w, total: f && w ? 2 : 0};
}

/* ---------------------------------------------------------------- 3. three.js scene */
let active = 'EAc4', mode = 'proposed', ghostOn = true, cutKey = 'all';
const host = $('gl'), tagsEl = $('tags');
const scene = new T3.Scene();
const BG = 0xE9EFEB, NIGHT = 0x16211C, OUT = 0x1F2A25;
scene.background = new T3.Color(BG);
const camera = new T3.PerspectiveCamera(35, 1, 0.5, 8000);
const renderer = new T3.WebGLRenderer({antialias: true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
host.appendChild(renderer.domElement);
const cutPlane = new T3.Plane(new T3.Vector3(0, -1, 0), 1000);
renderer.clippingPlanes = [cutPlane];
const controls = new T3.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor = 0.08; controls.maxPolarAngle = Math.PI * 0.495; controls.minDistance = 4; controls.maxDistance = 3200;
const hemi = new T3.HemisphereLight(0xFFFFFF, 0xB8C4BC, 0.9); scene.add(hemi);
const sun = new T3.DirectionalLight(0xFFF4E2, 0.65); sun.position.set(-40, 90, 70); scene.add(sun);
const fill = new T3.DirectionalLight(0xDDE8FF, 0.25); fill.position.set(60, 30, -50); scene.add(fill);

const lam = (c, o) => new T3.MeshLambertMaterial(Object.assign({color: c, side: T3.DoubleSide}, o || {}));
const M = {
  ghost: lam(0xC5D0CA, {transparent: true, opacity: 0.16, depthWrite: false}),
  dark: lam(0x2E3A35),
  pv: lam(0x1F3E58, {emissive: 0x0B1A26}),
  post: lam(0x8FA39A),
  bat: lam(0x2F6B4F, {emissive: 0x123826}),
  zone: lam(0xF29A2E, {transparent: true, opacity: 0.55}),
  afl: lam(0x7FC79C),
  crit: lam(0x9BE0B4, {emissive: 0x2F7A55}),
  wc: lam(0x9C27B0, {transparent: true, opacity: 0.55}),
  alarm: lam(0xE2412E, {emissive: 0xB0200C, depthTest: false, transparent: true, opacity: 0.95}),
  btn: lam(0xF2C230, {emissive: 0x6B5200, depthTest: false, transparent: true, opacity: 0.95})
};
const hlCache = {};
const HL = c => hlCache[c] || (hlCache[c] = lam(c, {emissive: new T3.Color(c).multiplyScalar(0.18)}));

const meshes = [];
const byLayer = (prefixes, storeys) => meshes.filter(m => prefixes.some(p => m.userData.layer === p || m.userData.layer.startsWith(p + '::')) && (!storeys || storeys.includes(m.userData.storey)));

/* ---------------------------------------------------------------- 4. load the model */
const loader = new T3.GLTFLoader();
function decodeB64(txt) {
  const bin = atob(txt.trim()), buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  return buf.buffer;
}
/* Opened from disk (file://), browsers block fetch: load ia-model.glb.js, which sets window.IA_MODEL_B64. */
function scriptModel() {
  return new Promise((ok, no) => {
    if (window.IA_MODEL_B64) return ok(decodeB64(window.IA_MODEL_B64));
    $('progt').textContent = ' reading the model file…';
    const sc = document.createElement('script'); sc.src = 'assets/models/ia-model.glb.js';   /* SITE: path */
    sc.onload = () => window.IA_MODEL_B64 ? ok(decodeB64(window.IA_MODEL_B64)) : no(new Error('ia-model.glb.js is empty'));
    sc.onerror = () => no(new Error('ia-model.glb.js not found'));
    document.head.appendChild(sc);
  });
}
async function fetchModel() {
  if (location.protocol === 'file:') return scriptModel();
  let res;
  try { res = await fetch('assets/models/ia-model.glb'); }   /* SITE: binary model */ catch (e) { return scriptModel(); }
  if (!res.ok) return scriptModel();
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const tot = +res.headers.get('Content-Length') || 3378324,   /* SITE */ rd = res.body.getReader(), parts = [];
  let got = 0;
  for (;;) { const {done, value} = await rd.read(); if (done) break; parts.push(value); got += value.length;
    $('prog').style.width = Math.min(100, got / tot * 100) + '%'; $('progt').textContent = ' ' + fmt(got / 1e6, 1) + ' of ' + fmt(tot / 1e6, 1) + ' MB'; }
  return await new Blob(parts).arrayBuffer();   /* SITE: binary, no base64 */
}
fetchModel().then(ab => new Promise((ok, no) => loader.parse(ab, '', ok, no))).then(gltf => {
  gltf.scene.traverse(o => {
    if (!o.isMesh) return;
    const src = o.material;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    g.computeVertexNormals(); o.geometry = g;
    const mat = lam(src.color.getHex(), src.transparent ? {transparent: true, opacity: src.opacity, depthWrite: false} : {});
    o.material = mat; o.userData.base = mat;
    const u = o.userData;
    if (!u.storey) {
      g.computeBoundingBox(); const y = (g.boundingBox.min.y + g.boundingBox.max.y) / 2;
      let s = 'B2'; LEVELS.forEach(([n, v]) => { if (y >= v - 0.2) s = n; }); u.storey = s;
    }
    u.defVis = !u.hidden && !u.layer.includes('Storeys_replaced_by_detail');
    meshes.push(o);
  });
  scene.add(gltf.scene);
  buildOverlays((gltf.parser.json.extras || {}).curves || []);
  $('load').hidden = true;
  goView(VIEWS.overview, true);
  render();
}).catch(err => { $('load').innerHTML = '<div>The model could not load. Reload the page to try again.</div>'; console.error(err); });

/* ---------------------------------------------------------------- 5. overlays (PV, battery, A floors, EQc3 markers) */
const OV = {pv: [], zones: [], bat: null, alarms: null, buttons: null, route: null, wc: null};
function shape(pts) { const s = new T3.Shape(); pts.forEach((p, i) => { const q = P(p[0], p[1]); i ? s.lineTo(q[0], q[1]) : s.moveTo(q[0], q[1]); }); return s; }
function prism(pts, z0, z1, mat, parent) {
  const g = new T3.ExtrudeGeometry(shape(pts), {depth: (z1 - z0) / 1000, bevelEnabled: false});
  g.rotateX(-Math.PI / 2); g.translate(0, z0 / 1000, 0);
  const m = new T3.Mesh(g, mat); (parent || scene).add(m); return m;
}
function inPoly(x, y, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
function panelGroup(zone, holes, z, posts) {
  const grp = new T3.Group(), mw = 2000, mh = 1000, pitch = 1330, list = [];
  const xs = zone.map(p => p[0]), ys = zone.map(p => p[1]);
  const x0 = Math.min(...xs) + 300, x1 = Math.max(...xs) - 300, y0 = Math.min(...ys) + 300, y1 = Math.max(...ys) - 300;
  for (let y = y0; y + mh <= y1; y += pitch) for (let x = x0; x + mw <= x1; x += mw + 60) {
    const cs = [[x, y], [x + mw, y], [x + mw, y + mh], [x, y + mh], [x + mw / 2, y + mh / 2]];
    let ok = cs.every(c => inPoly(c[0], c[1], zone) && !holes.some(h => inPoly(c[0], c[1], h)));
    if (ok) ok = !holes.some(h => h.some(q => q[0] > x && q[0] < x + mw && q[1] > y && q[1] < y + mh));
    if (ok) list.push([x + mw / 2, y + mh / 2]);
  }
  const inst = new T3.InstancedMesh(new T3.BoxGeometry(mw / 1000, 0.05, mh / 1000), M.pv, list.length);
  const m4 = new T3.Matrix4(), q = new T3.Quaternion().setFromEuler(new T3.Euler(0.17, 0, 0)), sc = new T3.Vector3(1, 1, 1);
  list.forEach((c, i) => { const p = W(c[0], c[1], z + 350); m4.compose(p, q, sc); inst.setMatrixAt(i, m4); });
  grp.add(inst);
  if (posts) {
    const xs2 = posts.map(p => p[0]), ys2 = posts.map(p => p[1]), a = Math.min(...xs2), b = Math.max(...xs2), c = Math.min(...ys2), d = Math.max(...ys2);
    const pg = new T3.BoxGeometry(0.15, (z - 43300) / 1000, 0.15), n = Math.max(1, Math.round((b - a) / 5000));
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; [c, d].forEach(y => { const m = new T3.Mesh(pg, M.post); m.position.copy(W(x, y, (z + 43300) / 2)); grp.add(m); }); }
  }
  grp.userData.count = list.length; scene.add(grp); return grp;
}
function buildOverlays(curves) {
  /* PV zones: Minh's polygons (same mm grid as the Rhino model) */
  const S = -700, E = 37650, TX = 1830;
  const TANK_L = [[13700,920],[18900,920],[18900,4000],[13700,4000]], TANK_S = [[9440,920],[12640,920],[12640,2080],[9440,2080]];
  const P1 = [[2310,10630],[32540,10630],[32540,15070],[2310,15070]], P2 = [[25300,220],[36720,220],[36720,7300],[25300,7300]];
  const RFN = [[8090,S+150],[23250,S+150],[23250,8710],[6330,8710],[6330,6370],[7900,6370],[7900,3390],[8090,3390]];
  const T11 = [[23400,S+200],[E-200,S+200],[E-200,8000],[33400,8000],[33400,15700],[TX+200,15700],[TX+200,8860],[23400,8860]];
  OV.pv[1] = panelGroup(RFN, [TANK_L, TANK_S], 48300);
  OV.pv[2] = panelGroup(T11, [P1, P2], 43000);
  OV.pv[3] = new T3.Group(); OV.pv[3].add(panelGroup(P1, [], 46000, P1), panelGroup(P2, [], 46000, P2)); scene.add(OV.pv[3]);
  OV.bat = new T3.Mesh(new T3.BoxGeometry(1, 2.2, 1.4), M.bat); scene.add(OV.bat);
  OV.batBase = W(31000, -3200, 0);
  /* EQc3: alarms in each lift lobby, tactile buttons, accessible route line, proposed restroom */
  OV.alarms = new T3.Group();
  const ag = new T3.SphereGeometry(0.34, 16, 10);
  LEVELS.filter(l => l[0] !== 'RF').forEach(([n, z]) => { const m = new T3.Mesh(ag, M.alarm); m.renderOrder = 10; m.position.copy(W(5300, 6100, z * 1000 + 1400)); OV.alarms.add(m); });
  scene.add(OV.alarms);
  OV.buttons = new T3.Group();
  const bg = new T3.BoxGeometry(0.12, 0.5, 0.3);
  [[2450, 5000], [2450, 6900]].forEach(([x, y]) => { const m = new T3.Mesh(bg, M.btn); m.renderOrder = 10; m.position.copy(W(x, y, 1700)); OV.buttons.add(m); });
  scene.add(OV.buttons);
  const rc = curves.find(c => c.layer.includes('Accessible_route'));
  if (rc) {
    const path = new T3.CatmullRomCurve3(rc.pts.map(p => new T3.Vector3(p[0], p[1] + 0.12, p[2])));
    OV.route = new T3.Mesh(new T3.TubeGeometry(path, 200, 0.16, 8, false), lam(0x0072CE, {emissive: 0x003a6b}));
    scene.add(OV.route);
  }
  /* "A" floors 4F–6F */
  /* LTc3 site context */
  const G = OV.lt = {};
  const flat = (geo, mat, y) => { const m = new T3.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.y = y || 0.05; scene.add(m); return m; };
  const c0 = W(18500, 7600, 0);
  const gmat = new T3.MeshBasicMaterial({color: 0xD5DED8, depthWrite: false});
  if (window.IA_GROUND) new T3.TextureLoader().load(window.IA_GROUND, t => { t.anisotropy = renderer.capabilities.getMaxAnisotropy(); gmat.map = t; gmat.color.set(0xffffff); gmat.needsUpdate = true; });
  G.ground = flat(new T3.CircleGeometry(900, 128), gmat, -1.2); G.ground.renderOrder = -2;  /* drawn first, never hides paths */ G.ground.position.x = c0.x; G.ground.position.z = c0.z;
  const ring = (r, col, w) => { const m = flat(new T3.RingGeometry(r - w, r + w, 200), new T3.MeshBasicMaterial({color: col, side: T3.DoubleSide}), 0.15); m.position.x = c0.x; m.position.z = c0.z; return m; };
  G.r400 = ring(400, 0x2F4F86, 4); G.r800 = ring(800, 0x6E8BC0, 4);
  const bnd = [[-900, -2400], [37460, -2400], [37460, 16800], [-900, 16800]];
  G.bnd = prism(bnd, 520, 640, lam(0x43629A, {transparent: true, opacity: 0.35, depthWrite: false}));
  const pin = (ll, col, h, r) => { const [x, y] = geoMM(...ll), g = new T3.Group(); const p = W(x, y, 0);
    const st = new T3.Mesh(new T3.CylinderGeometry(r * 0.25, r * 0.25, h, 8), lam(col)); st.position.set(p.x, h / 2, p.z);
    const hd = new T3.Mesh(new T3.SphereGeometry(r, 16, 12), lam(col, {emissive: new T3.Color(col).multiplyScalar(0.35)})); hd.position.set(p.x, h + r, p.z);
    g.add(st, hd); g.userData.top = new T3.Vector3(p.x, h + 2 * r + 2, p.z); scene.add(g); return g; };
  G.bus = pin(LT.bus.ll, 0xD8412F, LT.bus.h, 9);
  G.places = LT.places.map(p => pin(p.ll, p.nc ? 0x9AA0A6 : 0x2F6B4F, p.h, 7));
  G.extra = LT.extra.map(p => pin(p.ll, 0xE08A1E, p.h, 7));
  G.bike = LT.bike.map(p => pin(p.ll, 0x2E9BD6, 12, 4));
  const e01 = W(5300, 6100, 500);
  G.start = new T3.Mesh(new T3.ConeGeometry(4, 10, 16), lam(0xF2C230, {emissive: 0x6B5200})); G.start.rotation.x = Math.PI; G.start.position.set(e01.x, 18, e01.z); scene.add(G.start);
  /* walking routes drawn on the ground (white casing + coloured line) */
  const toW = ([E, N]) => [c0.x + E * Math.sin(BX) + N * Math.cos(BX), c0.z - (E * Math.sin(BY) + N * Math.cos(BY))];
  const strip = (pts, w, col, y) => { const P = pts.map(toW), pos = [], idx = [];
    P.forEach((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * w, nz = (b[0] - a[0]) / L * w;
      pos.push(q[0] + nx, y, q[1] + nz, q[0] - nx, y, q[1] - nz); if (i) { const k = 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    return new T3.Mesh(g, new T3.MeshBasicMaterial({color: col, side: T3.DoubleSide})); };
  const route = (k, col) => { const g = new T3.Group(), a = strip(LTR[k], 5.5, 0xffffff, -0.9), b = strip(LTR[k], 3.2, col, -0.85);
    a.material.depthWrite = b.material.depthWrite = false; a.renderOrder = -1; b.renderOrder = 0; g.add(a, b); scene.add(g); return g; };
  G.walk = route('bus', 0xD8412F);
  G.placeR = ['post', 'cancer', 'rest', 'hilife', 'waffle', 'fm', 'seven'].map((k, i) => route(k, LT.places[i].nc ? 0x9AA0A6 : 0x12804A));
  G.extraR = ['farm', 'pool'].map(k => route(k, 0xE08A1E));
  G.all = [G.ground, G.r400, G.r800, G.bnd, G.bus, G.start, G.walk].concat(G.places, G.extra, G.bike, G.placeR, G.extraR);
  G.all.forEach(o => o.visible = false);
  OV.afloors = new T3.Group();
  const F = [[-650,-700],[37650,-700],[37650,15900],[1830,15900],[1830,8830],[-650,8830]];
  [[14100,18100],[18300,22300],[22500,26500]].forEach(([a, b]) => prism(F, a + 50, b - 50, lam(0x7FC79C, {transparent: true, opacity: 0.55, depthWrite: false}), OV.afloors));
  scene.add(OV.afloors);
}

/* SSc6 light overlays: cones, halos, light pools and sky glow (built once, after the model loads) */
function grad(w, h, stops, radial) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const gr = radial ? g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2) : g.createLinearGradient(0, 0, 0, h);
  stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  return new T3.CanvasTexture(c);
}
function buildSS() {
  if (OV.ss || !meshes.length) return;
  const add = T3.AdditiveBlending;
  const texCone = grad(4, 128, [[0, 'rgba(255,255,255,0.9)'], [0.55, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']]);
  const texSoft = grad(128, 128, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.45)'], [1, 'rgba(255,255,255,0)']], true);
  const texPool = grad(128, 128, [[0, 'rgba(255,255,255,0.95)'], [0.7, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']], true);
  const cone = (col, op) => new T3.MeshBasicMaterial({color: col, map: texCone, transparent: true, opacity: op, blending: add, depthWrite: false, side: T3.DoubleSide});
  const pool = (col, op) => new T3.MeshBasicMaterial({color: col, map: texPool, transparent: true, opacity: op, blending: add, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4});
  const halo = (col, op) => new T3.SpriteMaterial({color: col, map: texSoft, transparent: true, opacity: op, blending: add, depthWrite: false});
  const WARM = 0xFFD9A0, WHITE = 0xFFF4DC;
  /* fixture positions (scene metres) read from the Rhino layer 10_SSc6_Light_Pollution::Exterior_fixtures */
  const FIX = [].concat(
    [-4.9, -2.9, -0.9, 1.1, 3.1, 5.1, 7.1].map(z => [-7.98, 5.36, z, 'c']),
    [16.6, 14.4, 12.2].flatMap(x => [-6.6, -4.3, -2.0, 0.3, 2.6].concat(x === 16.6 ? [5.0] : []).map(z => [x, 8.92, z, 'c'])),
    [[17.3, 13.17, 7.9, 'w'], [15.1, 13.17, 7.4, 'w'], [12.7, 13.17, 6.8, 'w']],
    [[8.25, 4.85, 15.92, 'p'], [-15.2, 4.85, 12.47, 'p']]);
  const targets = meshes.filter(m => m.userData.defVis && !m.userData.layer.startsWith('10_SSc6') && !m.userData.layer.startsWith('08_EQc3_Accessibility::LEED_v5'));
  const rc = new T3.Raycaster(); rc.far = 40;
  const below = (x, y, z) => { rc.set(new T3.Vector3(x, y - 0.25, z), new T3.Vector3(0, -1, 0)); const h = rc.intersectObjects(targets, false)[0]; return h ? h.point.y : 0.3; };
  const S = {g: new T3.Group(), today: new T3.Group(), prop: new T3.Group()};
  S.g.add(S.today, S.prop);
  FIX.forEach(([x, y, z, k]) => {
    const fl = below(x, y, z), h = Math.max(1.5, y - fl), tan = Math.tan, f = k === 'c' && y > 8 ? 0.35 : 1;  /* the 16-light 2F grid overlaps, so each is fainter */
    /* proposed: full cut-off, crisp cone straight down + pool + small halo */
    const aP = k === 'p' ? 0.85 : k === 'w' ? 0.6 : 0.5;
    const dP = new T3.Mesh(new T3.ConeGeometry(h * tan(aP), h, 40, 1, true), cone(WHITE, 0.26 * f)); dP.position.set(x, y - h / 2, z);
    const pP = new T3.Mesh(new T3.CircleGeometry(h * tan(aP) * 1.05, 40), pool(WARM, 0.5 * f)); pP.rotation.x = -Math.PI / 2; pP.position.set(x, fl + 0.04, z);
    const hP = new T3.Sprite(halo(WHITE, 0.8 * Math.max(f, 0.6))); hP.scale.setScalar(k === 'p' ? 1.4 : 0.9); hP.position.set(x, y - 0.1, z);
    S.prop.add(dP, pP, hP);
    /* today: unshielded, wide glare + light going up past 90° */
    const aT = 1.05;
    const dT = new T3.Mesh(new T3.ConeGeometry(h * tan(aT), h, 40, 1, true), cone(WARM, 0.1 * f)); dT.position.set(x, y - h / 2, z);
    /* c = recessed downlights in the 1F canopy and the void soffit, w = 3F soffit lenses: a slab sits right above them,
       so even unshielded they cannot send light up; only the open walkway lamps (p) can. */
    const ceil = k !== 'p';
    const hT = new T3.Sprite(halo(0xFFE3B0, 0.75 * Math.max(f, 0.5))); hT.scale.setScalar(k === 'p' ? 5.5 : 3.4); hT.position.set(x, y - 0.15, z);
    const pT = new T3.Mesh(new T3.CircleGeometry(h * tan(aT), 40), pool(WARM, 0.18 * f)); pT.rotation.x = -Math.PI / 2; pT.position.set(x, fl + 0.04, z);
    S.today.add(dT, hT, pT);
    if (!ceil) {   /* open-top fixtures (walkway lamps, wall lights): unshielded light also goes up past 90° */
      const hu = k === 'p' ? 9 : 6, uT = new T3.Mesh(new T3.ConeGeometry(hu * tan(0.75), hu, 40, 1, true), cone(0xFFC27A, 0.22)); uT.rotation.x = Math.PI; uT.position.set(x, y + hu / 2, z); S.today.add(uT);
    }
  });
  S.sky = new T3.Sprite(new T3.SpriteMaterial({color: 0xFF9A4A, map: texSoft, transparent: true, opacity: 0.5, blending: add, depthWrite: false}));
  S.sky.scale.set(230, 120, 1); S.sky.position.set(0, 78, 0); S.g.add(S.sky);
  S.g.visible = false; scene.add(S.g); OV.ss = S;
  const lam2 = (c, e) => lam(c, {emissive: e || 0});
  S.M = {
    body: lam2(0x434E59, 0x0B1017), glass: lam2(0x1C2836, 0x05080D), fixture: lam2(0x59646E),
    lens: new T3.MeshBasicMaterial({color: 0xFFF6E0}),
    glow: new T3.MeshBasicMaterial({color: 0xFFD27A, side: T3.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}),
    glowKeep: new T3.MeshBasicMaterial({color: 0xC79A55, side: T3.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}),
    signOn: new T3.MeshBasicMaterial({color: 0xF4FBFF, side: T3.DoubleSide}), signOff: lam2(0x2A3037),
    spill: new T3.MeshBasicMaterial({color: 0xFFE2A6, transparent: true, opacity: 0.16, blending: add, depthWrite: false, side: T3.DoubleSide})
  };
}

/* WEc2 overlays: sprinklers, restroom fixtures, rain, downpipe, basement tank and flowing water (built once) */
function buildWE() {
  if (OV.we || !meshes.length) return;
  const S = {g: new T3.Group(), spr: new T3.Group(), wc: new T3.Group(), rain: null, pipes: new T3.Group(), tank: new T3.Group()};
  S.g.add(S.spr, S.wc, S.pipes, S.tank);
  const V = (x, y, z) => new T3.Vector3(x, y, z);
  /* sprinklers over the planting strip, the ground planters and the 11F terrace planting */
  const sprMat = new T3.MeshBasicMaterial({color: 0x5DB7E8, transparent: true, opacity: 0.45, depthWrite: false, side: T3.DoubleSide});
  const head = new T3.MeshBasicMaterial({color: 0x2D6E95});
  const pts = [];
  for (let x = -9; x <= 10; x += 3.2) pts.push([x, 0.2, 14.1, 1.6]);
  pts.push([-11.1, 0.75, 10, 1.1]);
  for (let x = 8; x <= 17.5; x += 3.2) pts.push([x, 43.35, 3.9, 1.5]);
  for (let x = -15; x <= 13; x += 3.5) pts.push([x, 43.35, -5.2, 1.5]);
  S.sprays = pts.map(([x, y, z, r]) => {
    const d = new T3.Mesh(new T3.SphereGeometry(r, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), sprMat); d.position.set(x, y, z); d.scale.y = 0.55;
    const h = new T3.Mesh(new T3.CylinderGeometry(0.06, 0.06, 0.3, 8), head); h.position.set(x, y + 0.1, z);
    S.spr.add(d, h); return d;
  });
  /* typical restroom on 5F, next to the all-gender restroom by the west core */
  const y5 = LV['5F'], white = lam(0xFBFBF8, {emissive: 0x1A1A1A, transparent: true}), tile = lam(0x6F8FA3, {transparent: true});
  const floor = new T3.Mesh(new T3.BoxGeometry(4.3, 0.05, 3.3), tile); floor.position.set(-3.75, y5 + 0.03, -3.65); S.wc.add(floor);
  const wall = new T3.Mesh(new T3.BoxGeometry(4.3, 2.4, 0.1), lam(0x9DB4C2, {transparent: true, opacity: 0.55})); wall.position.set(-3.75, y5 + 1.2, -5.25); S.wc.add(wall);
  [-5.3, -4.3, -3.3].forEach(x => { const t = new T3.Mesh(new T3.BoxGeometry(0.42, 0.42, 0.7), white); t.position.set(x, y5 + 0.24, -4.75); const c = new T3.Mesh(new T3.BoxGeometry(0.42, 0.45, 0.18), white); c.position.set(x, y5 + 0.65, -5.08); S.wc.add(t, c); });
  [-2.3, -1.7].forEach(x => { const u = new T3.Mesh(new T3.BoxGeometry(0.38, 0.7, 0.32), white); u.position.set(x, y5 + 0.95, -5.03); S.wc.add(u); });
  /* water pipes: roof → downpipe → B1 tank → riser to the restrooms, and a branch to the planting strip */
  { const c = document.createElement('canvas'); c.width = 64; c.height = 8; const g = c.getContext('2d'); g.fillStyle = '#2E86C1'; g.fillRect(0, 0, 64, 8); g.fillStyle = '#BFE6FF'; g.fillRect(0, 0, 22, 8); S.flowTex = new T3.CanvasTexture(c); }
  S.flowTex.wrapS = S.flowTex.wrapT = T3.RepeatWrapping;
  const yB1 = LV['B1'];
  const runs = {
    down: [V(-11, 48.4, -1.6), V(-11, yB1 + 2.2, -1.6), V(-8.6, yB1 + 2.2, -1.6)],
    riser: [V(-6.4, yB1 + 2.4, -3.6), V(-6.4, yB1 + 2.4, -5.7), V(-5.6, yB1 + 2.4, -5.7), V(-5.6, LV['11F'] + 1, -5.7)],
    tap5: [V(-5.6, y5 + 0.6, -5.7), V(-3.3, y5 + 0.6, -5.4)],
    plant: [V(-6.4, yB1 + 2.4, -2.4), V(-6.4, yB1 + 2.4, 9.2), V(-6.4, 0.25, 12.6), V(-6.4, 0.25, 13.6), V(9.5, 0.25, 13.6)]
  };
  S.flowMats = []; S.readyMat = lam(0xA58BC9, {emissive: 0x2A1E3D, depthTest: false, transparent: true});
  S.runs = Object.entries(runs).map(([k, p]) => {
    const curve = new T3.CatmullRomCurve3(p, false, 'catmullrom', 0.02), len = curve.getLength();
    const tex = S.flowTex.clone(); tex.needsUpdate = true; tex.repeat.set(len / 2.5, 1);
    const fm = new T3.MeshBasicMaterial({map: tex, depthTest: false, transparent: true}); S.flowMats.push(fm);   /* drawn on top so the route reads through the building */
    const m = new T3.Mesh(new T3.TubeGeometry(curve, Math.max(24, Math.round(len * 2)), k === 'tap5' ? 0.14 : 0.3, 10, false), fm);
    m.renderOrder = 20; S.pipes.add(m);   /* after the see-through building, so it is not washed out */ return {k, m, fm};
  });
  /* tank in B1, beside the west core */
  const tk = new T3.Mesh(new T3.CylinderGeometry(1.3, 1.3, 2.4, 32), lam(0x2E86C1, {transparent: true, opacity: 0.9, emissive: 0x0B2A40, depthTest: false}));
  tk.position.set(-7.5, yB1 + 1.25, -3); tk.renderOrder = 19; S.tankSolid = tk;
  const ring = new T3.Mesh(new T3.CylinderGeometry(1.32, 1.32, 2.42, 32, 1, true), new T3.MeshBasicMaterial({color: 0xA58BC9, wireframe: true, transparent: true, opacity: 0.6}));
  ring.position.copy(tk.position); S.tankSpace = ring; S.tank.add(tk, ring);
  /* rain over the main roof */
  const N = 420, pos = new Float32Array(N * 6), seed = [];
  for (let i = 0; i < N; i++) { const x = -12 + Math.random() * 17, z = -1 + Math.random() * 9, y = 48.5 + Math.random() * 14; seed.push([x, y, z]); }
  const rg = new T3.BufferGeometry(); rg.setAttribute('position', new T3.BufferAttribute(pos, 3));
  S.rain = new T3.LineSegments(rg, new T3.LineBasicMaterial({color: 0x9CCFF0, transparent: true, opacity: 0.8})); S.g.add(S.rain);
  S.tick = t => {
    if (S.rain.visible) { for (let i = 0; i < N; i++) { const [x, y0, z] = seed[i], y = 48.5 + ((y0 - 48.5 - t * 9) % 14 + 14) % 14; pos.set([x, y, z, x, y + 0.9, z], i * 6); } rg.attributes.position.needsUpdate = true; }
    S.flowMats.forEach(m => { if (m.map) m.map.offset.x = -t * 0.8; });
    S.sprays.forEach((d, i) => { d.scale.y = 0.45 + 0.15 * Math.sin(t * 4 + i); });
  };
  S.g.visible = false; scene.add(S.g); OV.we = S;
}

/* EQc2 overlays: trees outside, room tint, desk fans, sound rings, daylight on the floor (built once) */
function buildQ2() {
  if (OV.q2 || !meshes.length) return;
  const y6 = LV['6F'], S = {g: new T3.Group(), trees: [], tint: null, fans: new T3.Group(), rings: [], day: null};
  /* trees on the neighbouring site, outside the RA0601 windows (scene −z side) */
  let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const trunk = lam(0x6B4F36), leaf = [lam(0x4E8F4A), lam(0x3F7D45), lam(0x5FA058)];
  for (let i = 0; i < 24; i++) {
    const x = -24 + rnd() * 48, z = -14 - rnd() * 30, h = 7 + rnd() * 7, t = new T3.Group();
    const tr = new T3.Mesh(new T3.CylinderGeometry(0.25, 0.35, h * 0.55, 8), trunk); tr.position.y = h * 0.275;
    const cr = new T3.Mesh(new T3.IcosahedronGeometry(1.8 + rnd() * 1.6, 1), leaf[i % 3]); cr.position.y = h * 0.62; cr.scale.y = 1.2;
    t.add(tr, cr); t.position.set(x, 0, z); S.trees.push(t); S.g.add(t);
  }
  /* room volume tint for the temperature */
  S.tint = new T3.Mesh(new T3.BoxGeometry(23.4, 2.85, 9.9), new T3.MeshBasicMaterial({color: 0x5FA8E8, transparent: true, opacity: 0.12, depthWrite: false}));
  S.tint.position.set(-1.15, y6 + 1.45, -2.65); S.g.add(S.tint);
  /* desk fans */
  const fanMat = lam(0xF2F2F0), bladeMat = lam(0x7FB7D9, {emissive: 0x1B3A4E});
  S.blades = [];
  for (let x = -11; x <= 8.6; x += 2.8) [-4.6, -3.2].forEach(z => {
    const f = new T3.Group(), base = new T3.Mesh(new T3.CylinderGeometry(0.1, 0.12, 0.25, 10), fanMat); base.position.y = 0.12;
    const b = new T3.Mesh(new T3.CircleGeometry(0.17, 3), bladeMat); b.position.set(0, 0.36, 0); b.material.side = T3.DoubleSide;
    f.add(base, b); f.position.set(x, y6 + 0.76, z); S.blades.push(b); S.fans.add(f);
  });
  S.g.add(S.fans);
  /* sound rings from the ceiling diffusers */
  const ringMat = new T3.MeshBasicMaterial({color: 0x7C4C99, transparent: true, opacity: 0.4, depthWrite: false, side: T3.DoubleSide});
  for (let x = -10; x <= 8; x += 4.5) for (let k = 0; k < 3; k++) {
    const m = new T3.Mesh(new T3.RingGeometry(0.92, 1, 48), ringMat.clone()); m.rotation.x = -Math.PI / 2; m.position.set(x, y6 + 2.75, -2.6);
    m.userData.ph = k / 3; S.rings.push(m); S.g.add(m);
  }
  /* daylight reaching into the room from the windows (scene z ≈ −7.7) */
  const dTex = grad(4, 128, [[0, 'rgba(255,236,170,1)'], [1, 'rgba(255,236,170,0)']]);
  S.day = new T3.Mesh(new T3.PlaneGeometry(23.4, 1), new T3.MeshBasicMaterial({map: dTex, transparent: true, opacity: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3}));
  S.day.rotation.x = -Math.PI / 2; S.g.add(S.day);
  S.tick = t => {
    S.blades.forEach((b, i) => b.rotation.z = t * 14 + i);
    S.rings.forEach(m => { const f = (t * 0.45 + m.userData.ph) % 1; m.scale.setScalar(0.3 + f * 2.6); m.material.opacity = S.ringOp * (1 - f); });
  };
  S.ringOp = 0.4;
  S.g.visible = false; scene.add(S.g); OV.q2 = S;
}

/* LTc5 overlays: TR massing + B2 garage, IA ground row, IA B1 alternative, conduits, EMS line, walk to TR */
function buildEV() {
  if (OV.ev || !meshes.length || !OV.lt) return;
  const S = {g: new T3.Group(), main: new T3.Group(), alt: new T3.Group(), parts: {}};
  S.g.add(S.main, S.alt);
  const part = (k, grp) => S.parts[k] || (S.parts[k] = {main: new T3.Group(), alt: new T3.Group()}, S.main.add(S.parts[k].main), S.alt.add(S.parts[k].alt), S.parts[k]);
  const M = {
    line: new T3.LineBasicMaterial({color: 0xFFFFFF}), lineD: new T3.LineBasicMaterial({color: 0x9AA4AC}),
    std: new T3.MeshBasicMaterial({color: 0x59636B, transparent: true, opacity: 0.55, side: T3.DoubleSide, depthWrite: false}),
    ev: new T3.MeshBasicMaterial({color: 0x2FA55A, transparent: true, opacity: 0.85, side: T3.DoubleSide}),
    acc: new T3.MeshBasicMaterial({color: 0x1E6FD9, transparent: true, opacity: 0.9, side: T3.DoubleSide}),
    aisle: new T3.MeshBasicMaterial({color: 0x9CC4F5, transparent: true, opacity: 0.9, side: T3.DoubleSide}),
    ready: new T3.MeshBasicMaterial({color: 0xF08A1E, transparent: true, opacity: 0.55, side: T3.DoubleSide}),
    box: lam(0xF08A1E, {emissive: 0x5A2E00}), ped: lam(0x2B3138), pedTop: new T3.MeshBasicMaterial({color: 0x39D27A}),
    cond: new T3.MeshBasicMaterial({color: 0xF08A1E}), ems: new T3.LineDashedMaterial({color: 0x7C4C99, dashSize: 1.2, gapSize: 0.8, linewidth: 2}),
    walk: new T3.LineDashedMaterial({color: 0x43629A, dashSize: 3, gapSize: 2}), rb: lam(0xB9C4CC, {transparent: true, opacity: 0.28, depthWrite: false}),
    slab: lam(0x7E8A93, {transparent: true, opacity: 0.6, depthWrite: false})
  };
  /* a stall: centre (x, z), width w along local u, depth d along local v, frame rotation r */
  const stall = (grp, cx, y, cz, r, w, d, mat) => {
    const pl = new T3.Mesh(new T3.PlaneGeometry(w * 0.94, d * 0.96), mat); pl.rotation.x = -Math.PI / 2; pl.rotation.z = r; pl.position.set(cx, y, cz); grp.add(pl);
    const c = Math.cos(r), s0 = Math.sin(r), P = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2], [-w / 2, -d / 2]].map(([u, v]) => new T3.Vector3(cx + u * c + v * s0, y + 0.02, cz - u * s0 + v * c));
    grp.add(new T3.Line(new T3.BufferGeometry().setFromPoints(P), M.line)); return pl;
  };
  const tube = (grp, pts, r, mat) => { const m = new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts, false, 'catmullrom', 0.01), 64, r, 8, false), mat); grp.add(m); return m; };
  const V = (x, y, z) => new T3.Vector3(x, y, z);
  const pedestal = (grp, x, y, z) => { const b = new T3.Mesh(new T3.BoxGeometry(0.45, 1.4, 0.3), M.ped); b.position.set(x, y + 0.7, z); const t = new T3.Mesh(new T3.BoxGeometry(0.47, 0.18, 0.32), M.pedTop); t.position.set(x, y + 1.35, z); grp.add(b, t); return t; };
  const jbox = (grp, x, y, z) => { const p = new T3.Mesh(new T3.CylinderGeometry(0.05, 0.05, 1.0, 6), M.ped); p.position.set(x, y + 0.5, z); const b = new T3.Mesh(new T3.BoxGeometry(0.35, 0.35, 0.2), M.box); b.position.set(x, y + 1.05, z); grp.add(p, b); };

  /* ---- main: IA ground row along lane 155 (bays 1–11, bay 11 at the west end by the 1F entrance) */
  const yG = 0.06, zG = 22.2, base = part('base', 'main').main;
  for (let i = 1; i <= 9; i++) stall(base, 13.5 - (i - 1) * 2.5, yG, zG, 0, 2.5, 5.5, M.std);
  S.bay10 = stall(part('chg').main, -8.75, yG, zG, 0, 2.5, 5.5, M.ev);
  S.bay11 = stall(part('acc').main, -11.25, yG, zG, 0, 2.5, 5.5, M.acc);
  const aisle = stall(part('acc').main, -13.25, yG, zG, 0, 1.5, 5.5, M.aisle);
  for (let k = -2; k <= 2; k++) { const l = new T3.Mesh(new T3.PlaneGeometry(0.12, 1.9), M.acc); l.rotation.x = -Math.PI / 2; l.rotation.z = 0.7; l.position.set(-13.25, yG + 0.03, zG + k * 1.05); part('acc').main.add(l); }
  const ramp = new T3.Mesh(new T3.BoxGeometry(1.5, 0.12, 2.4), M.aisle); ramp.position.set(-13.25, 0.1, zG - 4); part('acc').main.add(ramp);
  S.pedMain = pedestal(part('chg').main, -10, yG, zG + 2.9);
  /* stalls at bays 9 and below are plain; feed from IA B2 main board to the pedestal */
  tube(part('chg').main, [V(-8, LV['B2'] + 0.5, -6), V(-8, -0.6, -6), V(-8, -0.6, zG + 3.2), V(-10, 0.1, zG + 3.2)], 0.12, M.cond);

  /* ---- main: TR building (研揚大樓), right next to IA on the north-west: footprint from OpenStreetMap + B2 garage (58 stalls) */
  const c0 = W(18500, 7600, 0), FP = TR_FP.map(enScene).map(([x, z]) => [c0.x + x, c0.z + z]);
  const shp = new T3.Shape(FP.map(([x, z]) => new T3.Vector2(x, -z)));
  const trM = new T3.Mesh(new T3.ExtrudeGeometry(shp, {depth: 30, bevelEnabled: false}), M.rb); trM.rotation.x = -Math.PI / 2; part('base').main.add(trM);
  const xs = FP.map(p => p[0]), zs = FP.map(p => p[1]), xa = Math.min(...xs), xb = Math.max(...xs), za = Math.min(...zs), zb = Math.max(...zs);
  const rc = new T3.Vector3((xa + xb) / 2, 0, (za + zb) / 2), yB = -7.6;
  const slab = new T3.Mesh(new T3.BoxGeometry(xb - xa, 0.3, 17), M.slab); slab.position.set(rc.x, yB - 0.15, rc.z); part('base').main.add(slab);
  S.rbStalls = [];
  [-5.6, 5.6].forEach((dz, ri) => { for (let i = 0; i < 29; i++) S.rbStalls.push([rc.x + 36.25 - 1.25 - i * 2.5, rc.z + dz, ri, i]); });   /* i = 0 at the north-west end */
  S.rbStalls.forEach(([x, z, ri, i]) => {
    const isChg = ri === 0 && i < 3, isReady = i >= 12 && i < 17;
    stall(isChg ? part('rbchg').main : isReady ? part('ready').main : base, x, yB, z, 0, 2.5, 5.2, isChg ? M.ev : isReady ? M.ready : M.std);
    if (isChg) pedestal(part('rbchg').main, x, yB, z - 2.9);
    if (isReady) jbox(part('ready').main, x, yB, z + (ri === 0 ? 2.75 : -2.75));
  });
  /* cable tray from sub-panel room B214 (south-east end) along the driving aisle to the EV-ready stalls */
  tube(part('ready').main, [V(rc.x - 34, yB + 2.6, rc.z), V(rc.x + 6, yB + 2.6, rc.z)], 0.15, M.cond);
  /* walk TR ↔ IA ground stalls */
  S.walkA = V(rc.x - 30, 0.3, rc.z + 6); S.walkB = V(-11, 0.3, 19);
  const wl = new T3.Line(new T3.BufferGeometry().setFromPoints([S.walkA, S.walkB]), M.walk); wl.computeLineDistances(); part('base').main.add(wl);
  S.rbc = rc;

  /* ---- alternative: IA B1 converted to parking (16 bays, 2 rows) */
  const yB1 = LV['B1'] + 0.06, altBase = part('base').alt;
  S.altSt = [];
  [-4.9, 5.0].forEach((z, ri) => { for (let i = 0; i < 8; i++) S.altSt.push([-7.75 + i * 2.5, z, ri, i]); });
  S.altSt.forEach(([x, z, ri, i]) => {
    const n = ri * 8 + i + 1;
    const grp = n === 1 ? part('acc').alt : n === 2 ? part('chg').alt : n <= 12 ? part('ready').alt : altBase;
    stall(grp, x, yB1, z, 0, 2.5, 5.4, n === 1 ? M.acc : n === 2 ? M.ev : n <= 12 ? M.ready : M.std);
    if (n >= 3 && n <= 12) jbox(part('ready').alt, x, yB1, z + (ri === 0 ? -2.6 : 2.6));
  });
  stall(part('acc').alt, -9.75, yB1, -4.9, 0, 1.5, 5.4, M.aisle);
  S.pedAlt = pedestal(part('chg').alt, -6.5, yB1, -7.5);
  tube(part('ready').alt, [V(-8, LV['B2'] + 0.5, -6.5), V(-8, yB1 + 2.6, -6.5), V(12, yB1 + 2.6, -6.5)], 0.12, M.cond);
  tube(part('ready').alt, [V(-8, yB1 + 2.6, -6.5), V(-8, yB1 + 2.6, 7.6), V(12, yB1 + 2.6, 7.6)], 0.12, M.cond);

  /* ---- EMS data lines (animated dashes) */
  const emsLine = (grp, pts) => { const l = new T3.Line(new T3.BufferGeometry().setFromPoints(pts), M.ems); l.computeLineDistances(); grp.add(l); return l; };
  emsLine(part('ems').main, [V(-10, 1.6, zG + 2.9), V(-10, 1.6, 9), V(-8, LV['B2'] + 1.5, -5)]);
  emsLine(part('ems').main, [V(rc.x + 35, yB + 1.6, rc.z - 8.5), V(rc.x - 30, yB + 1.6, rc.z), V(-8, LV['B2'] + 1.5, -5)]);
  emsLine(part('ems').alt, [V(-6.5, yB1 + 1.6, -7.5), V(-8, LV['B2'] + 1.5, -5)]);
  const panel = new T3.Mesh(new T3.BoxGeometry(1.2, 1.8, 0.4), lam(0x7C4C99, {emissive: 0x2B1838})); panel.position.set(-8, LV['B2'] + 0.9, -5.4);
  part('ems').main.add(panel); part('ems').alt.add(panel.clone());
  S.tick = t => M.pedTop.color.setHSL(0.39, 0.62, 0.45 + 0.12 * Math.sin(t * 3));   /* charger light pulses */
  S.g.visible = false; scene.add(S.g); OV.ev = S;
}

/* EAc3 overlays: office light grid (4F–5F), B2 plant, lobby dashboard, sub-meters, B1 refrigeration, server racks, roof insulation */
function buildEA3() {
  if (OV.ea3 || !meshes.length) return;
  const S = {g: new T3.Group(), lights: [], plant: new T3.Group(), erv: null, dash: new T3.Group(), meter: new T3.Group(), fridge: new T3.Group(), server: new T3.Group(), roof: null};
  S.g.add(S.plant, S.dash, S.meter, S.fridge, S.server);
  S.on = new T3.MeshBasicMaterial({color: 0xFFD27A}); S.dim = new T3.MeshBasicMaterial({color: 0x8C949A});
  let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  ['4F', '5F'].forEach(f => { for (let x = -8; x <= 16; x += 3) for (let z = -5.5; z <= 5.5; z += 2.75) {
    const m = new T3.Mesh(new T3.BoxGeometry(1.6, 0.12, 0.45), S.on); m.position.set(x, LV[f] + 3.6, z); m.userData.occ = rnd() < 0.45; S.lights.push(m); S.g.add(m); } });
  const yB2 = LV['B2'], box = (grp, w, h, d, x, y, z, mat) => { const m = new T3.Mesh(new T3.BoxGeometry(w, h, d), mat); m.position.set(x, y + h / 2, z); grp.add(m); return m; };
  S.plantMat = lam(0x8A97A3, {emissive: 0x1A2026}); S.plantHi = lam(0xD97B1F, {emissive: 0x4A2400});
  /* B2 positions from the B2 plan: AC room BR0205 (grids 4–5, lane side), IT room BR0207 (grids 2–3, lane side) */
  const AC = W(25000, 2900, 0), IT = W(10250, 2900, 0);
  S.chillers = [box(S.plant, 2.6, 1.8, 1.6, AC.x - 3, yB2, AC.z, S.plantMat), box(S.plant, 2.6, 1.8, 1.6, AC.x, yB2, AC.z, S.plantMat)];
  S.erv = box(S.plant, 2.0, 1.4, 1.4, AC.x + 2.8, yB2, AC.z, lam(0x2FA55A, {emissive: 0x0D3A1E}));
  /* lobby screen with a sample plug-load readout */
  const c = document.createElement('canvas'); c.width = 256; c.height = 144; const g = c.getContext('2d');
  g.fillStyle = '#10202B'; g.fillRect(0, 0, 256, 144); g.fillStyle = '#9FE3B8'; g.font = 'bold 15px sans-serif'; g.fillText('Plug loads · today', 12, 22);
  [['4F', 0.62], ['5F', 0.48], ['6F', 0.55], ['7F', 0.4], ['8F', 0.5]].forEach(([f, v], k) => { g.fillStyle = '#7FA6BD'; g.font = '12px sans-serif'; g.fillText(f, 12, 46 + k * 20); g.fillStyle = v > 0.55 ? '#F0A04B' : '#4CC17A'; g.fillRect(44, 36 + k * 20, 180 * v, 12); });
  const scr = new T3.Mesh(new T3.PlaneGeometry(1.6, 0.9), new T3.MeshBasicMaterial({map: new T3.CanvasTexture(c), side: T3.DoubleSide}));
  scr.position.set(-9.8, LV['1F'] + 1.8, 3.2); scr.rotation.y = Math.PI / 2; S.dash.add(scr);
  box(S.dash, 0.1, 1.0, 0.1, -9.85, LV['1F'], 3.2, lam(0x2B3138));
  /* sub-meters in B2 room BR0207, linked to the screen */
  for (let k = 0; k < 4; k++) { const m = new T3.Mesh(new T3.CylinderGeometry(0.22, 0.22, 0.4, 14), lam(0x3D7EA6, {emissive: 0x10293A})); m.rotation.z = Math.PI / 2; m.position.set(IT.x - 1.6 + k * 0.7, yB2 + 1.6, IT.z - 2.2); S.meter.add(m); }
  const dl = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(IT.x - 1.2, yB2 + 1.6, IT.z - 2.2), new T3.Vector3(-9.8, yB2 + 1.6, IT.z - 2.2), new T3.Vector3(-9.8, LV['1F'] + 1.4, 3.2)]), new T3.LineDashedMaterial({color: 0x3D7EA6, dashSize: 0.8, gapSize: 0.5}));
  dl.computeLineDistances(); S.meter.add(dl);
  /* B1 dining refrigeration and B2 server racks */
  const white = lam(0xEDEFF1, {emissive: 0x202224});
  [6.5, 7.6, 8.7].forEach(x => box(S.fridge, 0.9, 1.9, 0.75, x, LV['B1'], -5.8, white));
  [0.4, 1.2].forEach(dx => box(S.server, 0.6, 2.0, 1.0, IT.x + dx, yB2, IT.z + 0.6, lam(0x2B3138, {emissive: 0x0A1C2A})));
  /* roof insulation layer on the main roof */
  S.roof = new T3.Mesh(new T3.BoxGeometry(17, 0.35, 9), lam(0xF2B544, {emissive: 0x4A3000, transparent: true, opacity: 0.85}));
  S.roof.position.set(-3.7, 48.5, 3.4); S.g.add(S.roof);
  S.g.visible = false; scene.add(S.g); OV.ea3 = S;
}

/* SSc4 overlays: flood water, basements, B2 critical rooms and tanks, entry barriers, generator, wind streaks, windbreak trees */
function buildS4() {
  if (OV.s4 || !meshes.length) return;
  const S = {g: new T3.Group(), rooms: [], tanks: [], anchors: new T3.Group(), entries: [], trees: new T3.Group()};
  S.g.add(S.anchors, S.trees);
  const see = (c, op, o) => lam(c, Object.assign({emissive: new T3.Color(c).multiplyScalar(0.2), transparent: true, opacity: op, depthWrite: false}, o || {}));
  const boxAt = (x0, x1, y0, y1, z0, z1, mat) => { const m = new T3.Mesh(new T3.BoxGeometry((x1 - x0) / 1000, (z1 - z0) / 1000, (y1 - y0) / 1000), mat); m.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); return m; };
  S.risk = see(0xE07B39, 0.42); S.safe = see(0x2FA55A, 0.42); S.bas = see(0x4A90C8, 0.13); S.basOk = see(0x2BA39A, 0.2);
  S.doorRisk = lam(0xB5532A, {emissive: 0x3A1505}); S.doorOk = lam(0x1F8A47, {emissive: 0x0A3A1A});
  /* basement volumes B2 and B1 */
  S.basements = [[-7900, -3700], [-3700, 500]].map(([z0, z1]) => { const m = boxAt(-890, 37460, -400, 15360, z0 + 60, z1 - 60, S.bas); m.renderOrder = 3; S.g.add(m); return m; });
  /* B2 critical rooms (from the B2 plan), door on the corridor side */
  const ROOMS = [['Substation', 12300, 21100, 9000, 14700, 9000], ['Fire pump', 21100, 25000, 10500, 14700, 10500], ['IT BR0207', 8200, 12300, 200, 5600, 5600], ['AC BR0205', 21100, 28800, 200, 5600, 5600], ['RO BR0204', 30800, 34000, 200, 5600, 5600]];
  ROOMS.forEach(([n, x0, x1, y0, y1, yd]) => {
    const b = boxAt(x0 + 150, x1 - 150, y0 + 150, y1 - 150, -7900, -4700, S.risk); b.renderOrder = 6;
    const xd = (x0 + x1) / 2, d = boxAt(xd - 600, xd + 600, yd - 120, yd + 120, -7900, -5700, S.doorRisk); d.renderOrder = 7;
    S.g.add(b, d); S.rooms.push({n, b, d, pos: W(xd, (y0 + y1) / 2, -4000)});
  });
  /* tanks: fire water and water tank on B2, rainwater tanks below the B2 slab */
  const TANKS = [[25300, 28600, 9200, 14500, -7900, -5400], [29000, 36800, 8500, 14500, -7900, -5400], [21500, 28500, 300, 2200, -9700, -8000], [30900, 36800, 300, 2200, -9700, -8000]];
  const tankMat = see(0x2E86C1, 0.5), steel = lam(0x2B3138, {emissive: 0x111418});
  TANKS.forEach(([x0, x1, y0, y1, z0, z1]) => {
    const t = boxAt(x0, x1, y0, y1, z0, z1, tankMat); t.renderOrder = 5; S.g.add(t); S.tanks.push(t);
    [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(([x, y]) => S.anchors.add(boxAt(x - 150, x + 150, y - 150, y + 150, z0, z1 + 150, steel)));
    [0.3, 0.7].forEach(f => { const xs = x0 + (x1 - x0) * f; S.anchors.add(boxAt(xs - 60, xs + 60, y0 - 60, y1 + 60, z1, z1 + 80, steel)); });
  });
  /* flood water around the site, just under the 1F floor (lane ±0, IA floor +0.50) */
  S.water = new T3.Mesh(new T3.PlaneGeometry(110, 80), new T3.MeshBasicMaterial({color: 0x3F86C4, transparent: true, opacity: 0.3, depthWrite: false, side: T3.DoubleSide}));
  S.water.rotation.x = -Math.PI / 2; S.water.position.set(0, 0.32, 0); S.water.renderOrder = 4; S.g.add(S.water);
  /* entry points: existing stop-log gate at the entrance steps, proposed barriers at the lift lobby and Stair B */
  const gateMat = lam(0x2E7D9A, {emissive: 0x0C2630}), arrow = lam(0xD8584A, {emissive: 0x4A1410});
  [['gate', 8650, 15150, 0], ['lobby', 6500, 3400, 1], ['stairB', 30000, 15050, 1]].forEach(([k, x, y, prop]) => {
    const bar = boxAt(x - 1000, x + 1000, y - 90, y + 90, 500, 1300, prop ? S.doorOk : gateMat); bar.renderOrder = 8;
    const ar = new T3.Mesh(new T3.ConeGeometry(0.45, 1.1, 14), arrow); ar.rotation.x = Math.PI; ar.position.copy(W(x, y, 2200));
    S.g.add(bar, ar); S.entries.push({k, bar, ar, prop, pos: W(x, y, 2400)});
  });
  /* IA–TR link at B1, reported by client (route not verified): tunnel from grid 6 at Stair B to the nearest TR wall, flood door at each end */
  S.link = boxAt(37050, 41900, 10300, 12900, -3700, -1000, see(0x9AA5AE, 0.3)); S.link.renderOrder = 5;
  S.linkEdge = new T3.LineSegments(new T3.EdgesGeometry(S.link.geometry), new T3.LineDashedMaterial({color: 0x5E6B75, dashSize: 0.5, gapSize: 0.35, depthTest: false, transparent: true}));
  S.linkEdge.position.copy(S.link.position); S.linkEdge.computeLineDistances(); S.linkEdge.renderOrder = 20;
  S.linkDoors = [37150, 41800].map(x => { const d = boxAt(x - 120, x + 120, 10800, 12400, -3700, -1500, S.doorRisk); d.renderOrder = 7; return d; });
  S.g.add(S.link, S.linkEdge, ...S.linkDoors);
  /* TR footprint outline for context */
  S.tr = new T3.LineLoop(new T3.BufferGeometry().setFromPoints(TR_FP.map(enScene).map(([x, z]) => new T3.Vector3(x, 0.45, z))), new T3.LineBasicMaterial({color: 0x5E6B75}));
  S.g.add(S.tr);
  /* generator: existing in B1 (approximate), proposed on the main roof with a transfer switch */
  const genMat = lam(0x6C7A86, {emissive: 0x161C22}), genNew = lam(0x2FA55A, {emissive: 0x0D3A1E});
  S.genOld = boxAt(13000, 15400, 1800, 3000, -3700, -2000, genMat);
  S.genNew = new T3.Group(); S.genNew.add(boxAt(19300, 21700, 5600, 6800, 48300, 50000, genNew), boxAt(22000, 22600, 5900, 6500, 48300, 49800, lam(0xF2B544, {emissive: 0x4A3000})));
  S.genLine = new T3.Line(new T3.BufferGeometry().setFromPoints([W(14200, 2400, -2000), W(14200, 2400, 48300), W(19300, 6200, 49000)]), new T3.LineDashedMaterial({color: 0x2FA55A, dashSize: 0.8, gapSize: 0.5, depthTest: false, transparent: true}));
  S.genLine.computeLineDistances(); S.genLine.renderOrder = 20;
  S.g.add(S.genOld, S.genNew, S.genLine);
  /* windbreak rows on the exposed east and west ends */
  const trunk = lam(0x6B4A2E), crown = lam(0x4E8F4A, {emissive: 0x10240F});
  [[[38600, 15800], [40800, 16600], [37400, 18200], [39700, 19000], [41900, 19600], [38500, 21000]]].forEach(xy => xy.forEach(([x, y], i) => {
    const t = new T3.Group(), h = 4 + (i % 2) * 1.2;
    const tr = new T3.Mesh(new T3.CylinderGeometry(0.18, 0.22, h * 0.45, 8), trunk); tr.position.y = h * 0.22;
    const cr = new T3.Mesh(new T3.ConeGeometry(1.5, h * 0.75, 12), crown); cr.position.y = h * 0.62;
    t.add(tr, cr); t.position.copy(W(x, y, 0)); S.trees.add(t);
    const sh = new T3.Mesh(new T3.SphereGeometry(0.8, 12, 8), crown); sh.scale.y = 0.6; sh.position.copy(W(x - 1300, y - 900, 300)); S.trees.add(sh);
  }));
  /* typhoon wind streaks blowing along the building */
  const N = 260, pos = new Float32Array(N * 6), seed = [];
  for (let i = 0; i < N; i++) seed.push([Math.random() * 120, 1 + Math.random() * 54, -16 + Math.random() * 32, 2 + Math.random() * 3]);
  const wg = new T3.BufferGeometry(); wg.setAttribute('position', new T3.BufferAttribute(pos, 3));
  S.wind = new T3.LineSegments(wg, new T3.LineBasicMaterial({color: 0x8FB3CC, transparent: true, opacity: 0.7})); S.g.add(S.wind);
  S.tick = t => {
    if (S.wind.visible) { for (let i = 0; i < N; i++) { const [x0, y, z, l] = seed[i], x = ((x0 + t * 22) % 120) - 60; pos.set([x, y, z, x + l, y, z], i * 6); } wg.attributes.position.needsUpdate = true; }
    S.water.material.opacity = 0.26 + 0.06 * Math.sin(t * 1.6);
    S.entries.forEach((e, i) => { if (e.ar.visible) e.ar.position.y = e.pos.y - 0.6 + 0.35 * Math.sin(t * 3 + i); });
  };
  S.g.visible = false; scene.add(S.g); OV.s4 = S;
}

/* ---------------------------------------------------------------- 6. tags */
const tags = [];
function tag(text, pos, cls) { const el = document.createElement('div'); el.className = 'tag3' + (cls ? ' ' + cls : ''); el.textContent = text; el.hidden = true; tagsEl.appendChild(el); const t = {el, pos}; tags.push(t); return t; }
function clearTags() { tags.forEach(t => t.el.remove()); tags.length = 0; }

/* ---------------------------------------------------------------- 7. camera */
const VIEWS = {
  site: {p: [-680, 1450, 1450], t: [-80, 0, 20]},
  near: {p: [-120, 330, 330], t: [-20, 0, 0]},
  overview: {p: [78, 62, 96], t: [0, 22, 0]},
  roof: {p: [30, 100, 58], t: [0, 44, 0]},
  street: {p: [30, 10, 60], t: [0, 6, 0]},
  battery: {p: [36, 14, 34], t: [12, 2, 10]},
  lobby: {p: [-2, 30, 28], t: [-13, 0.5, 1.5]},
  night: {p: [-46, 22, 98], t: [0, 24, 0]},
  mr8: {p: [8, 62, 40], t: [0, 31, 0]},
  water: {p: [-96, 50, 104], t: [-3, 23, 2]},
  we5: {p: [9, 27, 16], t: [-4.2, 18.6, -3.9]},
  weTank: {p: [14, 11, 28], t: [-6, -3, 2]},
  room6: {p: [3, 62, 16], t: [-1, 20, -11]},
  s4: {p: [70, 34, 92], t: [0, 12, 0]},
  s4Flood: {p: [26, 24, 52], t: [0, -8, 1]},
  s4Wind: {p: [-58, 72, 78], t: [0, 40, 0]},
  s4Entry: {p: [-6, 12, 30], t: [-4, 0.5, 6]},
  s4Link: {p: [46, 16, 30], t: [20, -3, -4]},
  evB1: {p: [16, 10, 24], t: [1, -3.5, 0]},
  evIA: {p: [-24, 14, 44], t: [-8, 0, 21]},
  ea3: {p: [-84, 52, 96], t: [0, 22, 0]}
};
let viewAnim = null;
controls.autoRotate = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); controls.autoRotateSpeed = 0.5;   /* SITE: slow spin */
controls.addEventListener('start', () => { viewAnim = null; controls.autoRotate = false; });
function goView(V, instant) {
  const w = host.clientWidth || 1, h = host.clientHeight || 1, k = Math.min(1.9, Math.max(w < 560 ? 1.35 : 1, 1.25 * h / w));
  const to = new T3.Vector3(...V.t), from = new T3.Vector3(...V.p).sub(to).multiplyScalar(k).add(to);
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (instant || reduce) { viewAnim = null; camera.position.copy(from); controls.target.copy(to); controls.update(); return; }
  viewAnim = {t0: performance.now(), p0: camera.position.clone(), q0: controls.target.clone(), p1: from, q1: to};
}
function flyTo(list, dir) {
  const box = new T3.Box3(); list.forEach(o => box.expandByObject(o));
  if (box.isEmpty()) return;
  const c = box.getCenter(new T3.Vector3()), s = Math.max(6, box.getSize(new T3.Vector3()).length());
  const d = new T3.Vector3(...(dir || [0.7, 0.75, 1])).normalize().multiplyScalar(s * 1.5);
  goView({p: [c.x + d.x, c.y + d.y, c.z + d.z], t: [c.x, c.y, c.z]});
}

/* ---------------------------------------------------------------- 8. scene state per credit */
function setCut(key) {
  cutKey = key; $('cut').value = key;
  cutPlane.constant = key === 'all' ? 1000 : LV[key] + 1.7;
}
function applyScene() {
  if (!meshes.length) return;
  const cr = CREDITS.find(c => c.code === active), energy = active === 'EAc4' || active === 'EAc6';
  const s = escore(), out = active === 'EAc6' && es.outage, critOn = out && es.isl && s.islOk;
  const night = !!cr.night;
  const focus = new Map(); /* mesh -> material */
  let ghost = false, legend = [];
  clearTags();

  meshes.forEach(m => { m.visible = m.userData.defVis; m.material = m.userData.base; });
  [1, 2, 3].forEach(i => OV.pv[i].visible = energy && es.pv >= i);
  const Lb = Math.max(0.0001, es.bat / 40);
  OV.bat.visible = energy && es.bat > 0; OV.bat.scale.set(Lb, 1, 1);
  OV.bat.position.set(OV.batBase.x - Lb / 2 + 3, 1.1, OV.batBase.z);
  M.bat.emissive.setHex(critOn ? 0x2F7A55 : 0x123826);
  OV.afloors.visible = active === 'EAc4' && es.afloors;
  OV.alarms.visible = OV.buttons.visible = false; if (OV.route) OV.route.visible = false;
  if (OV.lt) OV.lt.all.forEach(o => o.visible = false);
  if (OV.ss) OV.ss.g.visible = false;
  if (OV.we) OV.we.g.visible = false;
  if (OV.q2) OV.q2.g.visible = false;
  if (OV.ev) OV.ev.g.visible = false;
  if (OV.ea3) OV.ea3.g.visible = false;
  if (OV.s4) OV.s4.g.visible = false;
  hemi.color.setHex(0xFFFFFF);

  if (energy) {
    if (active === 'EAc4' && es.pv < 1) byLayer(['05_ROOF_PV::RF_roof_net']).forEach(m => { m.visible = true; focus.set(m, M.zone); });
    if (active === 'EAc4' && es.pv < 2) byLayer(['05_ROOF_PV::11F_terrace_net']).forEach(m => { m.visible = true; focus.set(m, M.zone); });
    if (es.pv >= 1) tag('Main roof PV · ≈125 m²', W(15500, 4500, 52200));
    if (es.pv >= 2) tag('11F terrace PV · ≈128 m²', W(30500, 4000, 45200));
    if (es.pv >= 3) tag('Pergola over planting · ≈215 m²', W(17000, 12800, 47600));
    if (active === 'EAc4' && es.pv === 0) { tag('Main roof net area', W(15500, 4500, 49500), 'warm'); tag('11F terrace net area', W(30500, 4000, 44200), 'warm'); }
    if (es.bat > 0) tag('Battery · ' + es.bat + ' kWh', new T3.Vector3(OV.bat.position.x, 3.2, OV.bat.position.z));
    if (OV.afloors.visible) tag('A = 4F + 5F + 6F = 1,840 m²', W(-2000, 7000, 23500), 'warm');
    if (active === 'EAc6' && es.dr && !out) tag(es.adr ? 'Demand response, automated · sheds ' + fmt(0.1 * s.peak) + ' kW' : 'Demand response · Taipower events', W(18000, 4000, 56000));
    if (out) {
      meshes.forEach(m => { if (m.visible) m.material = M.dark; });
      if (critOn) { byLayer(['08_EQc3_Accessibility::Lift_lobby', '08_EQc3_Accessibility::Lifts']).forEach(m => m.material = M.crit); tag('Critical loads on · 3 kW', W(4200, 6000, 6200), 'warm'); }
    }
    legend = active === 'EAc4' ? [['#1F3E58', 'PV panels'], ['#2F6B4F', 'Battery']].concat(es.pv < 2 ? [['#F29A2E', 'Roof area still free for PV']] : []).concat(es.afloors ? [['#7FC79C', 'Floors in A']] : [])
      : [['#2F6B4F', 'Battery'], ['#1F3E58', 'PV panels']].concat(critOn ? [['#9BE0B4', 'Critical loads kept on']] : []);
  } else if (active === 'LTc3') {
    const G = OV.lt;
    G.ground.visible = true;
    G.r400.visible = G.bnd.visible = !!ltOn.bnd; G.r800.visible = !!ltOn.r800;
    G.start.visible = !!ltOn.start; G.bus.visible = G.walk.visible = !!ltOn.bus;
    G.places.concat(G.placeR).forEach(p => p.visible = !!ltOn.places); G.extra.concat(G.extraR).forEach(p => p.visible = !!ltOn.extra); G.bike.forEach(p => p.visible = !!ltOn.bike);
    if (ltOn.r800) tag('800 m', W(18500, 7600, 0).add(new T3.Vector3(0, 4, 800)), 'warm');
    if (ltOn.bnd) tag('400 m', W(18500, 7600, 0).add(new T3.Vector3(0, 4, 400)));
    if (ltOn.start) tag('Start · E01', G.start.position.clone().setY(26));
    if (ltOn.bus) tag(LT.bus.t, G.bus.userData.top, 'alert');
    if (ltOn.places) LT.places.forEach((p, i) => tag(p.t, G.places[i].userData.top));
    if (ltOn.extra) LT.extra.forEach((p, i) => tag(p.t, G.extra[i].userData.top, 'warm'));
    { const [nx, ny] = geoMM(GEO0[0] + 860 / 110950, GEO0[1]); tag('N', W(nx, ny, 0).setY(4)); }
    legend = [['#43629A', '400 m ring and boundary'], ['#8FA6CF', '800 m ring'], ['#D8412F', 'Bus stop and walk'], ['#2F6B4F', 'Everyday places'], ['#E08A1E', 'Extra places (proposed)'], ['#2E9BD6', 'YouBike'], ['#9AA0A6', 'Not counted'], ['transparent', 'Map © OpenStreetMap']];
  } else if (active === 'EAc3') {
    buildEA3();
    ghost = ghostOn;
    const S = OV.ea3, o2 = ea3.opt === 'o2'; S.g.visible = true;
    const lightOn = ea3.light;
    S.lights.forEach(m => m.material = !lightOn || m.userData.occ ? S.on : S.dim);
    S.plant.visible = true; S.chillers.forEach(m => m.material = ea3.hvac ? S.plantHi : S.plantMat); S.erv.visible = ea3.hvac;
    S.dash.visible = !o2 && ea3.dash; S.meter.visible = !o2 && ea3.meter; S.fridge.visible = !o2 && ea3.fridge; S.server.visible = !o2 && ea3.server;
    S.roof.visible = o2 && ea3.roof;
    if (!o2 && ea3.lift) byLayer(['08_EQc3_Accessibility::Lifts']).forEach(m => { m.visible = true; focus.set(m, HL(0x2FA55A)); });
    if (o2) {
      if (ea3.glaz) { byLayer(['04_FACADE::Glazing_modelled'], ['4F', '5F', '6F', '7F', '8F', '9F', '10F', '11F']).forEach(m => { m.visible = true; focus.set(m, hlCache.lowe || (hlCache.lowe = lam(0x3F8FB8, {emissive: 0x0E2C3D, transparent: true, opacity: 0.8}))); });
        byLayer(['04_FACADE::Louvres_MT4']).forEach(m => { m.visible = true; focus.set(m, HL(0x2D5F7A)); }); }
      const col = ({p0: 0xD8584A, p12: 0xE8A33A, p24: 0x7BBF5A, p30: 0x2FA55A})[ea3.sim];
      byLayer(['07_CLADDING']).forEach(m => { if (m.visible && !focus.has(m)) focus.set(m, hlCache['ea3c' + col] || (hlCache['ea3c' + col] = lam(col, {transparent: true, opacity: 0.35, depthWrite: false}))); });
      tag(EA3_PCT[ea3.sim] + ' better than target · ' + EA3_SIM[ea3.sim] + ' pts', new T3.Vector3(0, 55, 0), ea3.sim === 'p24' || ea3.sim === 'p30' ? '' : 'warm');
      if (ea3.glaz) tag('Low-E glazing + shading · 4F–11F', new T3.Vector3(0, 30, -9));
      if (ea3.roof) tag('Roof insulation', new T3.Vector3(-3.7, 50, 3.4));
    } else {
      if (ea3.dash) tag('Plug-load dashboard · 1F lobby', new T3.Vector3(-9.8, LV['1F'] + 3, 3.2));
      if (ea3.meter) tag('Sub-meters · B2 BR0207', new T3.Vector3(-8.8, LV['B2'] + 2.6, 2.5));
      if (ea3.lift) tag('Lifts · ISO 25745 (needs supplier rating)', new T3.Vector3(-15, 30, 1.5));
      if (ea3.fridge) tag('Dining refrigeration · B1', new T3.Vector3(7.6, LV['B1'] + 2.5, -5.8));
      if (ea3.server) tag('Server room · only if a data center', new T3.Vector3(-7.4, LV['B2'] + 3.2, 5.3), 'warm');
    }
    tag(ea3.light ? 'Lights off in empty zones · 4F–5F' : 'All lights on · 4F–5F', new T3.Vector3(4, LV['5F'] + 4.2, 0), ea3.light ? '' : 'warm');
    tag(ea3.hvac ? 'High-efficiency HVAC + heat recovery · B2' : 'Existing HVAC · B2 BR0205', new T3.Vector3(6.5, LV['B2'] + 2.6, 4.7), ea3.hvac ? '' : 'warm');
    legend = [['#FFD27A', 'Lights on'], ['#8C949A', 'Lights off'], ['#D97B1F', 'Upgraded plant'], ['#2FA55A', 'Heat recovery / efficient']].concat(o2 ? [['#3F8FB8', 'Low-E glazing'], ['#F2B544', 'Roof insulation']] : []);
  } else if (active === 'LTc5') {
    buildEV();
    ghost = ghostOn;
    const S = OV.ev, main = ev.opt === 'main', sc = evScore(); S.g.visible = true;
    if (OV.lt && OV.lt.ground) OV.lt.ground.visible = main;
    S.main.visible = main; S.alt.visible = !main;
    Object.entries(S.parts).forEach(([k, pr]) => { const on = k === 'base' || !!ev[k]; pr.main.visible = on; pr.alt.visible = on; });
    if (main) {
      tag('TR building · 研揚大樓 (height approximate)', new T3.Vector3(S.rbc.x, 33, S.rbc.z));
      if (ev.rbchg) tag('3 existing chargers · TR B2', new T3.Vector3(S.rbc.x + 33, -3, S.rbc.z - 9), 'warm');
      if (ev.ready) tag('10 EV-ready stalls · TR B2', new T3.Vector3(S.rbc.x + 2, -3, S.rbc.z + 9));
      tag('≈' + Math.round(S.walkA.distanceTo(S.walkB) / 10) * 10 + ' m walk · or the bridge on 3F–10F', S.walkA.clone().add(S.walkB).multiplyScalar(0.5).setY(2));
      tag(ev.acc ? (ev.chg ? 'Accessible EV bay 11' : 'Accessible bay · no charger yet') : 'IA ground stalls', new T3.Vector3(-11.25, 2.4, zG_()), ev.acc && !ev.chg ? 'alert' : '');
      if (ev.chg) tag('Dual-port charger · bays 10–11', new T3.Vector3(-10, 3.2, zG_() + 2.9));
    } else {
      tag('IA B1 parking (alternative) · needs a car ramp', new T3.Vector3(2, LV['B1'] + 3.2, 0), 'warm');
      if (ev.acc) tag(ev.chg ? 'Accessible EV bay 1' : 'Accessible bay · no charger yet', new T3.Vector3(-7.75, LV['B1'] + 2.2, -4.9), ev.chg ? '' : 'alert');
      if (ev.ready) tag('10 EV-ready bays', new T3.Vector3(7, LV['B1'] + 2.2, 5));
    }
    if (ev.ems) tag('EMS panel · B2', new T3.Vector3(-8, LV['B2'] + 2.6, -5.4));
    legend = [['#1E6FD9', 'Accessible EV stall'], ['#2FA55A', 'Charger (EVSE)'], ['#F08A1E', 'EV-ready (40 A, conduit)'], ['#59636B', 'Other stalls'], ['#7C4C99', 'EMS data link']];
  } else if (active === 'EQc2') {
    buildQ2();
    ghost = ghostOn;
    const S = OV.q2, y6 = LV['6F']; S.g.visible = true;
    const nTrees = ({lt50: 0, v50: 9, v100: 24})[q2.view]; S.trees.forEach((t, i) => t.visible = i < nTrees);
    S.tint.visible = q2.temp !== 't20'; S.tint.material.color.setHex(q2.temp === 't18' ? 0x5FA8E8 : 0xF08A3C);
    S.fans.visible = q2.temp === 't20';
    S.ringOp = ({n30: 0.1, n35: 0.4, n55: 0.8})[q2.noise];
    const depth = ({lt55: 2.2, s55: 5.5, s75: 9.6})[q2.sda];
    S.day.scale.y = depth; S.day.position.set(-1.15, y6 + 0.06, -7.6 + depth / 2); S.day.material.opacity = ({lt55: 0.35, s55: 0.6, s75: 0.85})[q2.sda];
    const C = (k, c, o) => hlCache[k] || (hlCache[k] = lam(c, Object.assign({emissive: new T3.Color(c).multiplyScalar(0.15)}, o || {})));
    const bright = ({lt55: 0, s55: 0.3, s75: 0.5})[q2.sda], lift = c => new T3.Color(c).lerp(new T3.Color(0xFFFFFF), bright).getHex();
    const set = (lay, mat) => byLayer(['09_EQc2_Occupant_Experience::' + lay]).forEach(m => { m.visible = true; focus.set(m, mat); });
    set('AREA', C('q2a' + bright, lift(0xCDB896)));
    set('WALL', q2.stc ? C('q2w1', 0x8A857C) : C('q2w0', 0xE7E4DD));
    set('CEIL', q2.nrc ? C('q2c1', 0x8F8B84, {transparent: true, opacity: 0.4, depthWrite: false}) : C('q2c0', 0xF4F3EF, {transparent: true, opacity: 0.22, depthWrite: false}));
    set('OCC_Desks', C('q2d' + bright, lift(0xA98C68)));
    set('DR', C('q2r', 0x7E6A55));
    set('LIGHT', hlCache['q2l' + q2.cri] || (hlCache['q2l' + q2.cri] = new T3.MeshBasicMaterial({color: q2.cri ? 0xEEF4FF : 0xFFC774})));
    byLayer(['09_EQc2_Occupant_Experience::PLANT']).forEach(m => { m.visible = q2.plants; if (q2.plants) focus.set(m, C('q2p', 0x4E8F4A)); });
    byLayer(['04_FACADE::Glazing_modelled'], ['6F']).forEach(m => { m.visible = true; focus.set(m, q2.vlt ? C('q2g1', 0x9FD0EC, {transparent: true, opacity: 0.5, depthWrite: false}) : C('q2g0', 0x24323C, {transparent: true, opacity: 0.85})); });
    tag(({t18: '18°C', t20: '20–24°C', t28: '28°C'})[q2.temp] + ' · ' + ({n30: '< 30 dBA', n35: '35–40 dBA', n55: '55 dBA'})[q2.noise], new T3.Vector3(-1, y6 + 3.6, -2.6), q2.temp === 't20' && q2.noise === 'n30' ? '' : 'warm');
    tag(q2.vlt ? 'Clear glass · VLT ≥ 40% · more daylight' : 'Dark glass · VLT < 40% · less daylight', new T3.Vector3(6, y6 + 2.2, -8.4), q2.vlt ? '' : 'warm');
    if (nTrees) tag(q2.view === 'v100' ? 'Nature view · 100%' : 'Nature view · 50%', new T3.Vector3(0, 14, -26));
    legend = [['#4E8F4A', 'Trees and plants'], [q2.cri ? '#EEF4FF' : '#FFC774', q2.cri ? 'Neutral light · CRI ≥ 90' : 'Warm light'], ['#FFECAA', 'Daylight reach'], ['#7C4C99', 'Background noise']]
      .concat(q2.temp === 't18' ? [['#5FA8E8', 'Too cool (18°C)']] : q2.temp === 't28' ? [['#F08A3C', 'Too warm (28°C)']] : []);
  } else if (active === 'WEc2') {
    buildWE();
    ghost = ghostOn;
    const S = OV.we; S.g.visible = true;
    const plantLay = ['01_SITE::Landscape::L4_Planting_strip', '01_SITE::Landscape::L6_Planters', '05_ROOF_PV::Planting'];
    byLayer(plantLay).forEach(m => { m.visible = true; focus.set(m, we.irr ? HL(0x5E9B57) : HL(0x7FB8C9)); });
    S.spr.visible = !we.irr;
    S.wc.visible = true;
    const act = we.rw === 'active', rdy = we.rw === 'ready';
    S.pipes.visible = act || rdy; S.rain.visible = act; S.tankSolid.visible = act; S.tankSpace.visible = rdy;
    S.runs.forEach(r => r.m.material = act ? r.fm : S.readyMat);
    if (act) byLayer(['05_ROOF_PV::RF_roof_net']).forEach(m => { m.visible = true; focus.set(m, HL(0x2E86C1)); });
    tag(we.irr ? 'Rain only · no permanent irrigation' : 'Permanent irrigation', new T3.Vector3(5, 2.6, 14.2), we.irr ? '' : 'alert');
    tag(we.fix ? 'Toilet 4.8 L · urinal 1.9 L' : 'Toilet 6.0 L · urinal 3.8 L', new T3.Vector3(-3.7, LV['5F'] + 2.6, -3.6), we.fix ? '' : 'warm');
    if (act) { tag('Roof catchment', new T3.Vector3(-4, 50.5, 3.5)); tag('Rainwater tank · B1', new T3.Vector3(-7.5, LV['B1'] + 3, -3)); }
    if (rdy) tag('Pipes ready · not connected yet', new T3.Vector3(-7.5, LV['B1'] + 3, -3), 'warm');
    legend = [[we.irr ? '#5E9B57' : '#7FB8C9', we.irr ? 'Planting, rain only' : 'Irrigated planting'], ['#F7F7F4', 'Restroom fixtures (5F)']]
      .concat(act ? [['#2E86C1', 'Rainwater: roof → tank → flushing + planting']] : rdy ? [['#A58BC9', 'Reuse-ready pipes']] : []);
  } else if (active === 'MRc1') {
    ghost = ghostOn;
    const newMat = M.newmat || (M.newmat = lam(0xE6E2DA, {transparent: true, opacity: 0.3, depthWrite: false}));
    meshes.forEach(m => {
      if (!m.visible && !m.userData.layer.startsWith('11_MRc1')) return;
      const g = mrGroup(m); if (!g || g === 'se') return;
      const r = MRROWS.find(x => x.id === g); m.visible = true;
      if (!mr[g]) { focus.set(m, newMat); return; }
      const see = (k, op) => hlCache[k] || (hlCache[k] = lam(r.col, {emissive: new T3.Color(r.col).multiplyScalar(0.18), transparent: true, opacity: op, depthWrite: false}));
      focus.set(m, g === 'ceil' ? see('mrc', 0.6) : g === 'env' ? see('mre', 0.55) : HL(r.col));   /* see-through envelope and ceilings so the frame and partitions show */
    });
    if (mrInside) { tag('8F partitions', W(12000, 6000, 31800)); tag('8F ceiling · 3.0 m', W(30000, 3000, 33900)); }
    legend = MRROWS.filter(r => mr[r.id]).map(r => [hex6(r.col), r.t]).concat([['#E6E2DA', 'New material (not reused)']]);
  } else if (active === 'SSc6') {
    buildSS();
    const S = OV.ss, Mt = S.M, cur = ssCurfew(), L = ssLit(), lv = ssLevel();
    meshes.forEach(m => { if (m.visible) m.material = Mt.body; });
    byLayer(['04_FACADE::Glazing_modelled']).forEach(m => { if (m.visible) m.material = Mt.glass; });
    byLayer(['10_SSc6_Light_Pollution']).forEach(m => {
      const n = m.userData.layer; m.visible = true;
      if (n.includes('BEFORE_curfew')) { m.visible = L.win; m.material = Mt.glow; }
      else if (n.includes('AFTER_curfew')) { m.visible = !L.win; m.material = Mt.glowKeep; }
      else if (n.includes('Sign_LED')) m.material = L.sign ? Mt.signOn : Mt.signOff;
      else if (n.includes('Sign_spill')) { m.visible = L.sign; m.material = Mt.spill; }
      else if (n.includes('Lamp_lens')) m.material = Mt.lens;
      else m.material = Mt.fixture;
    });
    S.g.visible = true; S.today.visible = !ss.up; S.prop.visible = ss.up;
    S.sky.material.opacity = Math.max(0, lv.g - 0.1) * 0.6;
    hemi.color.setHex(0x9DB0D8);
    if (ss.up) tag('Shielded · no uplight', new T3.Vector3(-8, 8, 1));
    else { tag('Unshielded · glare', new T3.Vector3(-8, 8, 1), 'alert'); tag('Uplight → sky glow', new T3.Vector3(8.25, 12, 15.9), 'alert'); }
    tag(!cur ? 'Evening · rooms in use' : ss.win ? 'Windows dark · BEMS off at 23:00' : 'Lights on all night', new T3.Vector3(0, 41, 9), cur && !ss.win ? 'alert' : '');
    tag(!L.sign ? 'Signs off · timer' : cur ? 'Signs on all night' : 'Signs on · shops open', new T3.Vector3(2, 7.2, 10.5), cur && L.sign ? 'alert' : '');
    if (lv.pct >= 70) tag('Sky glow', new T3.Vector3(0, 70, 0), 'warm');
    legend = [['#FFD27A', 'Lit window'], ['#FFF1C9', 'Light from fixtures'], ['#F4FBFF', 'Shop sign'], ['#F0A04B', 'Sky glow']];
  } else if (active === 'SSc4') {
    buildS4();
    ghost = ghostOn;
    const S = OV.s4, base = s4View === 'flood';
    S.g.visible = true;
    S.basements.forEach(m => m.material = s4.mat ? S.basOk : S.bas);
    S.rooms.forEach(r => { r.b.material = s4.rooms ? S.safe : S.risk; r.d.material = s4.rooms ? S.doorOk : S.doorRisk; });
    S.anchors.visible = s4.tanks;
    S.linkDoors.forEach(d => d.material = s4.link ? S.doorOk : S.doorRisk);
    S.entries.forEach(e => { e.bar.visible = !e.prop || s4.barr; e.ar.visible = e.prop && !s4.barr; });
    S.genOld.visible = !s4.gen; S.genNew.visible = S.genLine.visible = s4.gen;
    S.trees.visible = s4.brk; S.wind.visible = !base; S.water.visible = true;
    const wl = ['04_FACADE::Parapets_Screens', '05_ROOF_PV::Equipment', '04_FACADE::Glazing_modelled'];
    if (s4.wind) byLayer(wl).forEach(m => { if (m.visible) focus.set(m, m.userData.layer.includes('Glazing') ? (hlCache.s4g || (hlCache.s4g = lam(0x7FD39A, {emissive: 0x123A20, transparent: true, opacity: 0.45, depthWrite: false}))) : HL(0x2FA55A)); });
    if (s4.brk) byLayer(['01_SITE::Landscape::L8_Trees_shrubs']).forEach(m => { if (m.visible) focus.set(m, HL(0x4E8F4A)); });
    if (base) {
      S.rooms.forEach(r => tag(r.n + (s4.rooms ? ' · watertight' : ''), r.pos, s4.rooms ? '' : 'warm'));
      tag(s4.tanks ? 'Tanks anchored' : 'Tanks not anchored', W(32000, 11500, -4800), s4.tanks ? '' : 'warm');
      tag(s4.mat ? 'B1 + B2 · flood-resistant materials' : 'B1 + B2 · below flood level', W(2500, 12000, -4200), s4.mat ? '' : 'alert');
      if (!s4.gen) tag('Generator · B1 (approx.) · below flood level', W(14200, 2400, -1600), 'alert');
      tag('IA–TR link · ' + (s4.link ? 'flood doors both ends' : 'no flood doors') + ' · route not verified', W(39500, 11600, -800), s4.link ? '' : 'warm');
    } else {
      tag('±0 · lane 155', W(10000, -8000, 300)); tag('+0.50 · IA 1F floor', W(27000, -900, 3200));
      S.entries.forEach(e => tag(e.k === 'gate' ? 'Stop-log flood gate · north stair (A6) · existing' : (e.k === 'lobby' ? 'Lobby' : 'Stair B') + (s4.barr ? ' · flood barrier' : ' · water can enter'), e.pos, e.prop && !s4.barr ? 'alert' : ''));
      tag(s4.gen ? 'Generator + transfer switch · roof (location to confirm)' : 'Generator · basement, below flood level', s4.gen ? W(20500, 6200, 51200) : W(16000, 2400, -7000), s4.gen ? '' : 'alert');
      tag('TR (研揚大樓)', W(47000, 9000, 1500));
      tag(s4.wind ? 'Roof + facade checked · 42.5 m/s' : 'Typhoon wind · not checked to code', W(30000, 4000, 46000), s4.wind ? '' : 'warm');
      if (s4.brk) tag('Windbreak · north-east near Stair B', W(40500, 20500, 9500));
    }
    legend = [['#3F86C4', 'Flood water'], [s4.rooms ? '#2FA55A' : '#E07B39', s4.rooms ? 'Critical room · watertight' : 'Critical room at risk'], ['#2E86C1', 'Water tank']]
      .concat(s4.wind ? [['#2FA55A', 'Checked to wind code']] : []).concat(base ? [] : [['#8FB3CC', 'Typhoon wind']]);
  } else if (active === 'EQc3') {
    ghost = ghostOn;
    EQ.forEach(st => {
      if (!eqOn[st.id]) return;
      const mat = HL(st.col);
      (st.layers ? byLayer(st.layers) : []).filter(m => (!st.only || st.only.includes(m.userData.storey)) && (!st.not || !st.not.includes(m.userData.storey))).forEach(m => {
        m.visible = true;
        if (st.id === 'door') focus.set(m, m.userData.layer.endsWith('Frames') ? HL(0x1B1B1B) : mat);
        else if (!focus.has(m)) focus.set(m, mat);
      });
      (st.storeyLayers || []).forEach(([s0, ls]) => byLayer(ls, [s0]).forEach(m => focus.set(m, mat)));
      if (st.extra === 'alarms') OV.alarms.visible = true;
      if (st.extra === 'buttons') OV.buttons.visible = true;
      if (st.extra === 'route' && OV.route) OV.route.visible = true;
    });
    if (eqOn.alrm) tag('Strobes and sounders in every lift lobby', W(5300, 6100, 36500), 'alert');
    if (eqOn.route) tag('Ramp → lift A', W(5500, -1600, 1800));
    if (eqOn.wc) tag(eqOn.wcall ? 'All-gender restroom on every floor' : 'All-gender restroom · 5F', W(10900, 11250, eqOn.wcall ? 27500 : 21800), 'warm');
    if (eqOn.tmap) tag('Tactile map', W(7300, 7800, 1900));
    if (eqOn.lact) tag('Lactation pod · 2F', W(10300, 5500, 8600), 'warm');
  } else if (cr.focus) {
    ghost = ghostOn;
    const lay = byLayer(cr.focus);
    lay.forEach(m => { m.visible = true; focus.set(m, HL(CC[cr.cat])); });
  }
  if (ghost) meshes.forEach(m => { if (m.visible && !focus.has(m)) m.material = M.ghost; });
  focus.forEach((mat, m) => { if (!out) m.material = mat; });

  const ssk = active === 'SSc6';
  if (ssk) { const t = Math.min(1, Math.max(0, (ss.hr - 19) / 3)); scene.background.setHex(0x2A3A5C).lerp(new T3.Color(0x0B111B), t); }
  else scene.background.setHex(out ? OUT : (night ? NIGHT : BG));
  hemi.intensity = ssk ? 0.5 : (out || night) ? 0.35 : 0.9; sun.intensity = ssk ? 0.05 : (out || night) ? 0.1 : 0.65; fill.intensity = ssk ? 0.12 : 0.25;
  $('legend').innerHTML = legend.map(l => '<span><i style="background:' + l[0] + '"></i>' + esc(l[1]) + '</span>').join('');
  $('legend').hidden = !legend.length || out;
  const ban = $('banner');
  if (out) { ban.hidden = false; ban.innerHTML = critOn ? '<b>Power cut.</b> PV and the ' + es.bat + ' kWh battery island the building and keep 3 kW of critical loads on for 72 hours.' : '<b>Power cut.</b> The building goes dark. Option 4 needs on-site PV with at least ' + CRIT_KWH + ' kWh of storage and islanding turned on.'; }
  else ban.hidden = true;
}

/* ---------------------------------------------------------------- 9. panels */
const chip = (g, v, l) => '<button type="button" class="chip" data-g="' + g + '" data-v="' + v + '" aria-pressed="false">' + l + '</button>';
const sw = (k, t, h, extra) => '<div class="row"><div class="t"><b>' + t + '</b><p class="help">' + h + '</p>' + (extra || '') + '</div><button type="button" class="sw" role="switch" data-sw="' + k + '" aria-checked="false" aria-label="' + t.replace(/<[^>]+>/g, '') + '"></button></div>';
const ENERGY = '<div class="field"><div class="lab">Building energy use</div><div class="chips">' + chip('energy', 'low', 'Low · 566 MWh/yr') + chip('energy', 'high', 'High · 1,131 MWh/yr') + '</div><p class="help">Low: Taiwan universities. High: Taiwan offices.</p></div>';
const PRESET = '<div class="field"><div class="lab">Start from a strategy</div><div class="chips">' + chip('preset', 'base', 'Baseline') + chip('preset', 'a', 'A · On-site max') + chip('preset', 'b', 'B · Recommended') + '</div></div>';
const NOTES = '<details><summary>How the numbers work</summary><p>A = 4F + 5F + 6F = 1,840 m², so 2 Tier 1 points need 39.8 kWp. PV: 0.1575 kWp per m² of roof and 1,005 kWh per kWp per year (Taipei, 2025). Peak demand assumes a 0.35 load factor: 184 kW (low) or 369 kW (high). The battery 72-hour check is conservative and assumes no sun.</p><p>Teaching estimates, not a LEED submission. Panels are drawn schematically on the real roof outline.</p><p>Sources: U.S. Green Building Council (2026), EAc4 pp. 319–335, EAc6 pp. 349–356; Taiwan Power Company; Wang (2016); Chang et al. (2025); Hsiao Li-Jen Architect &amp; Associates (2019).</p></details>';
function head(cr) {
  return '<div class="ph" style="--c:var(--' + cr.cat + ')"><span class="cat">' + cr.cat + '</span>' + CAT[cr.cat] + '</div><h2>' + cr.code + ' · ' + esc(cr.name) + '</h2>';
}
function panelHTML(cr) {
  if (cr.code === 'EAc4') return head(cr) +
    '<div class="score" style="--c:var(--EA)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 5</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<div><span class="pill" id="gate"></span><p class="help" id="gatehelp"></p></div>' + PRESET + ENERGY +
    '<div class="field"><div class="lab">Tier 1 · Rooftop solar (PV) <span class="val" id="t1pts"></span></div><div class="chips">' + chip('pv', 0, 'None') + chip('pv', 1, 'Main roof') + chip('pv', 2, '+ 11F terrace') + chip('pv', 3, '+ Pergola over planting') + '</div>' +
    '<div class="stats"><div class="stat"><b id="s-kwp">0</b><span>kWp installed</span></div><div class="stat"><b id="s-mwh">0</b><span>MWh per year</span></div><div class="stat"><b id="s-pct">0%</b><span>of site energy</span></div></div><p class="help" id="pvhelp"></p></div>' +
    '<div class="field"><label class="lab" for="r-t2">Tier 2 · New wind or solar plant (PPA) <output id="o-t2">0%</output></label><input type="range" id="r-t2" data-r="t2" min="0" max="100" step="1"><p class="help">20 / 40 / 60 / 80% = 1–4 pts.</p></div>' +
    '<div class="field"><label class="lab" for="r-t3">Tier 3 · Certificates (T-RECs) <output id="o-t3">0%</output></label><input type="range" id="r-t3" data-r="t3" min="0" max="100" step="1"><p class="help">50% = 1 pt, 100% = 2 pts.</p></div>' +
    '<div class="field"><div class="lab">Annual site energy covered</div><div class="mbar" id="bar" role="img"><div id="b1" class="b1"></div><div id="b2" class="b2"></div><div id="b3" class="b3"></div></div><div class="keys"><span><i class="b1"></i>Tier 1</span><span><i class="b2"></i>Tier 2</span><span><i class="b3"></i>Tier 3</span><span><i class="bg"></i>Grid mix</span></div></div>' +
    sw('afloors', 'Show floors in “A”', '4F–6F, used for the Tier 1 target.') + NOTES;
  if (cr.code === 'EAc6') return head(cr) +
    '<div class="score" style="--c:var(--EA)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 2</small></div></div><div class="blocks" id="blocks"></div></div>' + PRESET + ENERGY +
    '<div class="field"><label class="lab" for="r-bat">Option 1 · Battery <output id="o-bat">0 kWh</output></label><input type="range" id="r-bat" data-r="bat" min="0" max="300" step="5"><div class="ticks" id="ticks"></div><p class="help" id="bathelp"></p></div>' +
    sw('dr', 'Option 2 · Taipower demand response', 'Cuts load during Taipower events.') +
    sw('adr', 'Option 3 · Automated load shedding', 'Sheds ≥ 10% of peak (<span id="shed">37</span> kW) for 1 h.') +
    sw('isl', 'Option 4 · Power resilience', 'PV + battery keep 3 kW on for 72 h.', '<div class="status" id="isl-status"></div>') +
    sw('outage', 'Simulate a power cut', 'See what stays on.') + NOTES;
  if (cr.code === 'LTc3') return head(cr) +
    '<div class="score" style="--c:var(--LT)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 6</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<div class="stats"><div class="stat"><b id="lt-d">0</b><span>Density</span></div><div class="stat"><b id="lt-t">0</b><span>Transit</span></div><div class="stat"><b id="lt-w">0</b><span>Walkable</span></div></div>' +
    '<p class="help" id="lt-help"></p>' +
    '<div class="row" style="align-items:center"><div class="t"><b>All layers</b></div><button type="button" class="sw" role="switch" data-ltall="1" aria-checked="false" aria-label="Turn all LTc3 layers on or off"></button></div>' +
    LTROWS.map((r, i) => '<div class="row"><div class="t"><b>' + (i + 1) + '. ' + esc(r.t) + '<span class="tg ' + r.st + '">' + (r.st === 'ex' ? 'existing' : 'proposed') + '</span></b><p class="help">' + esc(r.w) + (r.pts ? ' · ' + esc(r.pts) : '') + '</p></div><button type="button" class="sw" role="switch" data-lt="' + r.id + '" aria-checked="false" aria-label="' + esc(r.t) + '"></button></div>').join('');
  if (cr.code === 'EAc3') {
    const sw3 = (k, t, h, tg) => '<div class="row"><div class="t"><b>' + t + (tg ? '<span class="tg pr">' + tg + '</span>' : '') + '</b>' + (h ? '<p class="help">' + h + '</p>' : '') + '</div><button type="button" class="sw" role="switch" data-e3="' + k + '" aria-checked="false" aria-label="' + t + '"></button></div>';
    const o2 = ea3.opt === 'o2';
    const shared = sw3('light', 'Efficient lighting with controls', 'LED + daylight and occupancy sensors · 4F–5F open office (~290 m²), repeated on other floors.') + sw3('hvac', 'High-efficiency HVAC + heat recovery', 'B2 air-conditioning room BR0205, lane side.');
    const body = o2 ?
      '<div class="field"><div class="lab">Simulated result vs LEED target (PIt 0.685)</div><div class="chips">' + chip('e3sim', 'p0', '< 3%') + chip('e3sim', 'p12', '12%') + chip('e3sim', 'p24', '24%') + chip('e3sim', 'p30', '≥ 30%') + '</div><div id="e3-gauge" style="margin-top:8px"></div><p class="help">Every 3% better = 1 pt. Illustrative: there is no energy model of IA yet.</p></div>' +
      '<div class="field"><div class="lab">Measures in the model</div>' + sw3('glaz', 'Low-E glazing + shading', 'Long facades, 4F–11F.') + sw3('roof', 'Roof insulation', 'Main roof above 11F.') + shared + '<p class="help">These feed the simulated result; no separate points.</p></div>'
      :
      '<div class="field"><div class="lab">Path 1 · Regulated loads <span class="val" id="e3-p1"></span></div>' +
      '<div class="chips">' + chip('e3cs', 'c2', 'Case 2 · 90.1-2022') + chip('e3cs', 'c1', 'Case 1 · 90.1-2019') + '</div>' + shared +
      '<label class="lab" for="r-e3c" style="margin-top:6px"><span id="e3-clab">Section 11 credits</span> <output id="o-e3c"></output></label><input type="range" id="r-e3c" data-e3r="cred" min="0" max="125" step="1">' +
      '<p class="help" id="e3-chelp"></p></div>' +
      '<div class="field"><div class="lab">Path 2 · Plug and process loads <span class="val" id="e3-p2"></span></div>' +
      sw3('dash', 'Plug-load dashboard + IT policy', '1F lobby by the lifts.', 'Case 1 · 1') + sw3('meter', 'Sub-meters by system and floor', 'B2 room BR0207 · feeds the dashboard, no points.') +
      sw3('lift', 'Efficient lifts · ISO 25745', 'West core lifts A and B. Needs the supplier rating.', 'Case 2 · 2') + sw3('fridge', 'Efficient dining refrigeration', 'B1 BR0101/0102 · 10% better than 90.1 tables.', 'Case 2 · 1') +
      sw3('server', 'Server-room electrical efficiency', 'B2 BR0207 · only if it counts as a data center.', 'Case 2 · 1') + '<p class="help">Case 2 capped at 3; Path 2 capped at 4.</p></div>';
    return head(cr) +
    '<div class="score" style="--c:var(--EA)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 10</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<p class="help" id="e3-help"></p>' +
    '<div class="field"><div class="lab">Approach</div><div class="chips">' + chip('e3opt', 'o1', 'Option 1 · Prescriptive') + chip('e3opt', 'o2', 'Option 2 · Simulation') + '</div><p class="help">Choose one; they cannot be combined.</p></div>' +
    body;
  }
  if (cr.code === 'LTc5') {
    const rows = evRows();
    return head(cr) +
    '<div class="score" style="--c:var(--LT)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 2</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<div><span class="pill" id="ev-gate"></span><p class="help" id="ev-help"></p></div>' +
    '<div class="field"><div class="lab">Where</div><div class="chips">' + chip('evopt', 'main', 'Main · TR garage + ground') + chip('evopt', 'alt', 'Alternative · IA B1') + '</div></div>' +
    '<div class="stats"><div class="stat"><b id="ev-n1">0</b><span>Chargers · 2 → 1 pt, 4 → 2</span></div><div class="stat"><b id="ev-nr">0</b><span>EV-ready · 10 → 1 pt</span></div><div class="stat"><b>30</b><span>Parking share</span></div></div>' +
    '<div class="row" style="align-items:center"><div class="t"><b>All items</b></div><button type="button" class="sw" role="switch" data-evall="1" aria-checked="false" aria-label="Turn all LTc5 items on or off"></button></div>' +
    rows.map((r, i) => '<div class="row"><div class="t"><b>' + (i + 1) + '. ' + esc(r.t) + '<span class="tg ' + r.st + '">' + (r.st === 'ex' ? 'existing' : 'proposed') + '</span></b><p class="help">' + esc(r.w) + '</p></div><button type="button" class="sw" role="switch" data-evsw="' + r.id + '" aria-checked="false" aria-label="' + esc(r.t) + '"></button></div>').join('') +
    '<div class="field" style="margin-top:10px"><div class="lab">LEED v5 thresholds (30 spaces)</div><p class="help" style="margin:0">Option 1 chargers: max(5% = 2, 2) = <b>2</b> for 1 pt, max(10% = 3, 4) = <b>4</b> for 2 pts. Option 2 EV-ready: max(10% = 3, 10) = <b>10</b> for 1 pt. One charger must be at an accessible stall. A space with a charger cannot also count as EV-ready. Maximum 2.</p></div>';
  }
  if (cr.code === 'EQc2') {
    const sw2 = (k, t) => '<div class="row" style="align-items:center"><div class="t"><b>' + t + '</b></div><button type="button" class="sw" role="switch" data-q2sw="' + k + '" aria-checked="false" aria-label="' + t + '"></button></div>';
    const grp = (t, id, inner) => '<div class="field"><div class="lab">' + t + ' <span class="val" id="' + id + '"></span></div>' + inner + '</div>';
    return head(cr) +
    '<div class="score" style="--c:var(--EQ)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 7</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<p class="help" id="q2-help"></p>' +
    '<div class="row" style="align-items:center"><div class="t"><b>All improvements</b><p class="help">Every feature at its maximum.</p></div><button type="button" class="sw" role="switch" data-q2all="1" aria-checked="false" aria-label="Turn all EQc2 improvements on or off"></button></div>' +
    grp('Biophilic', 'q2-bio', '<div class="chips">' + chip('q2view', 'lt50', 'View < 50%') + chip('q2view', 'v50', '50%') + chip('q2view', 'v100', '100%') + '</div>' + sw2('plants', 'Indoor plants ≥ 10%')) +
    grp('Adaptability', 'q2-ad', '<div class="row" style="align-items:center"><div class="t"><b>Dedicated quiet space</b><p class="help">Accessible low-stimulus space to retreat from sensory overload.</p></div><button type="button" class="sw" role="switch" data-q2sw="quiet" aria-checked="false" aria-label="Dedicated quiet space"></button></div>') +
    grp('Thermal', 'q2-th', '<div class="chips">' + chip('q2temp', 't18', '18°C') + chip('q2temp', 't20', '20–24°C') + chip('q2temp', 't28', '28°C') + '</div>') +
    grp('Sound', 'q2-snd', '<div class="chips">' + chip('q2noise', 'n30', '< 30 dBA') + chip('q2noise', 'n35', '35–40 dBA') + chip('q2noise', 'n55', '55 dBA') + '</div>' + sw2('stc', 'Walls STC ≥ 45') + sw2('nrc', 'Ceiling NRC ≥ 0.75') + '<p class="help">Walls and ceiling together = 1 point.</p>') +
    grp('Lighting', 'q2-li', sw2('vlt', 'Glazing VLT ≥ 40% (clearer glass)') + '<p class="help">Higher VLT lets more daylight in, so it earns the point. Dark glass does not count as glare control in LEED.</p>' + sw2('cri', 'Lighting CRI ≥ 90') + '<div class="chips" style="margin-top:6px">' + chip('q2sda', 'lt55', 'Daylight sDA < 55%') + chip('q2sda', 's55', '≥ 55%') + chip('q2sda', 's75', '≥ 75%') + '</div>');
  }
  if (cr.code === 'WEc2') return head(cr) +
    '<div class="score" style="--c:var(--WE)"><div><div class="sub">New Construction</div><div class="big" id="pts">0<small> / 8</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<div class="stats"><div class="stat"><b id="we-o4">0</b><span>Outdoor (Opt 4)</span></div><div class="stat"><b id="we-o2">0</b><span>Fixtures (Opt 2)</span></div><div class="stat"><b id="we-o6">0</b><span>Water reuse (Opt 6)</span></div></div>' +
    '<div class="field"><div class="lab">View</div><div class="chips">' + chip('weview', 'whole', 'Whole building') + chip('weview', 'wc', 'Restroom 5F') + chip('weview', 'tank', 'Basement tank') + '</div></div>' +
    '<div class="row" style="align-items:center"><div class="t"><b>All three</b></div><button type="button" class="sw" role="switch" data-weall="1" aria-checked="false" aria-label="Turn all WEc2 measures on or off"></button></div>' +
    '<div class="row"><i class="dot" style="background:#5E9B57"></i><div class="t"><b>1. Plants that need less watering<span class="tg ok">Option 4 · 2 pts</span></b><p class="help">Planting strip, planters and 11F terrace: Taipei-suited plants, no permanent irrigation after the 2-year establishment.</p></div><button type="button" class="sw" role="switch" data-wesw="irr" aria-checked="false" aria-label="Plants that need less watering"></button></div>' +
    '<div class="row"><i class="dot" style="background:#BFD3DE"></i><div class="t"><b>2. Water-saving toilets and urinals<span class="tg pr">Option 2</span></b><p class="help">Toilet 6.0 → 4.8 L, urinal 3.8 → 1.9 L. Example: 300 users a day.</p><div class="mbar" style="position:relative;margin-top:6px"><div id="we-bar" style="background:var(--WE)"></div><i style="position:absolute;left:60%;top:-3px;bottom:-3px;width:2px;background:var(--ink,#1b2521)"></i></div><p class="help" id="we-fixhelp" style="margin-top:4px"></p></div><button type="button" class="sw" role="switch" data-wesw="fix" aria-checked="false" aria-label="Water-saving toilets and urinals"></button></div>' +
    '<div class="row"><i class="dot" style="background:#2E86C1"></i><div class="t"><b>3. Rainwater reuse<span class="tg pr">Option 6</span></b><p class="help">Roof → B1 tank → toilet flushing and planting. Proposal until pipes and supply are verified.</p><div class="chips" style="margin-top:6px">' + chip('werw', 'none', 'None') + chip('werw', 'ready', 'Reuse-ready · 1') + chip('werw', 'active', 'Active reuse · 2') + '</div></div></div>';
  if (cr.code === 'MRc1') return head(cr) +
    '<div class="score" style="--c:var(--MR)"><div><div class="sub">Study score</div><div class="big" id="pts">0<small> / 3</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<div class="stats"><div class="stat"><b id="mr-o1">0</b><span>Building reuse</span></div><div class="stat"><b id="mr-o2">0</b><span>Materials reuse</span></div><div class="stat"><b id="mr-t">0</b><span>Total (max 3)</span></div></div>' +
    '<p class="help" id="mr-help"></p>' +
    '<div class="field"><div class="lab">View</div><div class="chips">' + chip('mrview', 'whole', 'Whole building') + chip('mrview', 'inside', 'Inside 8F') + '</div></div>' +
    '<div class="row" style="align-items:center"><div class="t"><b>All parts</b></div><button type="button" class="sw" role="switch" data-mrall="1" aria-checked="false" aria-label="Turn all MRc1 parts on or off"></button></div>' +
    MRROWS.map((r, i) => '<div class="row"><i class="dot" style="background:' + hex6(r.col) + '"></i><div class="t"><b>' + (i + 1) + '. ' + esc(r.t) + '<span class="tg ' + (r.opt === 1 ? 'tbd' : 'pr') + '">' + (r.opt === 1 ? 'Building reuse' : 'Materials reuse') + '</span></b><p class="help">' + esc(r.w) + '<span id="mr-a-' + r.id + '"></span></p></div><button type="button" class="sw" role="switch" data-mrw="' + r.id + '" aria-checked="false" aria-label="' + esc(r.t) + '"></button></div>').join('') +
    '<div class="field" style="margin-top:10px"><div class="lab">LEED check <span class="val" id="mr-leed"></span></div><p class="help" id="mr-leedhelp" style="margin:0"></p></div>';
  if (cr.code === 'SSc4') {
    const row = r => '<div class="row"><div class="t"><b>' + esc(r.t) + '<span class="tg ' + r.tc + '">' + esc(r.tg) + '</span></b><p class="help">' + esc(r.w) + '</p></div><button type="button" class="sw" role="switch" data-s4="' + r.id + '" aria-checked="false" aria-label="' + esc(r.t) + '"></button></div>';
    const hz = S4HZ.map(h => '<div class="row"' + (h[2] ? '' : ' style="opacity:.55"') + '><div class="t"><b>' + esc(h[0]) + (h[2] ? '<span class="tg ok">Proposed</span>' : '') + '</b><p class="help">' + esc(h[1]) + '</p></div></div>').join('');
    return head(cr) +
      '<div class="score" style="--c:var(--SS)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 2</small></div></div><div class="blocks" id="blocks"></div></div>' +
      '<div class="stats"><div class="stat"><b id="s4-f">–</b><span>Flooding</span></div><div class="stat"><b id="s4-w">–</b><span>Typhoon winds</span></div></div><p class="help" id="s4-help"></p>' +
      '<details><summary>Show all 9 SSc4 hazards</summary>' + hz + '<p class="help">LEED needs 2 priority hazards from the climate assessment (IPp1). Fully meeting both = 2 pts.</p></details>' +
      '<div class="field"><div class="lab">View</div><div class="chips">' + chip('s4view', 'all', 'Whole site') + chip('s4view', 'flood', 'Basement') + chip('s4view', 'wind', 'Roof + wind') + '</div></div>' +
      '<div class="row" style="align-items:center"><div class="t"><b>All measures</b></div><button type="button" class="sw" role="switch" data-s4all="1" aria-checked="false" aria-label="Turn all SSc4 measures on or off"></button></div>' +
      '<div class="field"><div class="lab">Flooding · 2 of 3 strategies</div>' + S4ROWS.filter(r => r.hz === 'f').map(row).join('') + '</div>' +
      '<div class="field"><div class="lab">Typhoon winds · wind code + backup power + windbreak</div>' + S4ROWS.filter(r => r.hz === 'w').map(row).join('') + '</div>';
  }
  if (cr.code === 'SSc6') return head(cr) +
    '<div class="score" style="--c:var(--SS)"><div><div class="sub">This scenario</div><div class="big" id="pts">0<small> / 1</small></div></div><div class="blocks" id="blocks"></div></div>' +
    '<p class="help" id="ss-help"></p>' +
    '<div class="field"><label class="lab" for="r-hr">Time of night <output id="o-hr"></output></label><input type="range" id="r-hr" class="nightr" data-ss="hr" min="19" max="29" step="0.5"><div class="ticks"><i style="left:0"></i><em style="left:5%">19:00</em><i style="left:40%"></i><em style="left:40%">23:00 curfew</em><i style="left:100%"></i><em style="left:95%">05:00</em></div></div>' +
    '<div class="field"><div class="lab">Light leaving the site <span class="val" id="ss-lvl"></span></div><div class="mbar"><div id="ss-bar" style="background:#F0A04B"></div></div></div>' +
    '<div class="row" style="align-items:center"><div class="t"><b>All three</b></div><button type="button" class="sw" role="switch" data-ssall="1" aria-checked="false" aria-label="Turn all three SSc6 measures on or off"></button></div>' +
    SSROWS.map((r, i) => '<div class="row"><div class="t"><b>' + (i + 1) + '. ' + esc(r.t) + '<span class="tg ' + r.tc + '">' + esc(r.tg) + '</span></b><p class="help">' + esc(r.w) + '</p></div><button type="button" class="sw" role="switch" data-ssw="' + r.id + '" aria-checked="false" aria-label="' + esc(r.t) + '"></button></div>').join('');
  if (cr.code === 'EQc3') {
    const row = (st, i) => {
      const vt = st.src === 'X' ? '' : st.v === 'yes' ? '<span class="tg ok">Meets LEED</span>' : st.v === 'cond' ? '<span class="tg tbd">Meets LEED if…</span>' : '<span class="tg ex">Not a LEED item</span>';
      return '<div class="row"><i class="dot" style="background:' + hex6(st.col) + '"></i><div class="t"><b>' + (st.src === 'J' ? (i + 1) + '. ' : '') + esc(st.t) + '<span class="tg ' + st.st + '">' + (st.st === 'ex' ? 'existing' : 'proposed') + '</span>' + vt + '</b><p class="help">' + esc(st.w) + ' · <button type="button" class="go" data-go="' + st.id + '">Show</button></p>' + (st.why ? '<p class="help" style="font-size:11.5px">' + esc(st.why) + '</p>' : '') + '</div><button type="button" class="sw" role="switch" data-eq="' + st.id + '" aria-checked="false" aria-label="' + esc(st.t) + '"></button></div>';
    };
    return head(cr) +
    '<div class="score" style="--c:var(--EQ)"><div><div class="sub">Strategies</div><div class="big" id="eqn">0<small> / 10 needed</small></div></div><div style="text-align:right"><div class="sub">Points</div><div class="big" id="pts">0<small> / 1</small></div></div></div>' +
    '<div class="mbar" aria-hidden="true" id="eqbar"></div><p class="help" id="eqhelp"></p>' +
    '<div class="field" style="margin-top:10px"><div class="lab">LEED check <span class="val" id="leedn"></span></div><p class="help" id="leedhelp" style="margin:0"></p></div>' +
    '<div class="row"><div class="t"><b>Meets Taiwan’s accessibility code</b><p class="help">Required first.</p></div><button type="button" class="sw" role="switch" data-code="1" aria-checked="true" aria-label="Complies with local code"></button></div>' +
    '<div class="row" style="align-items:center"><div class="t"><b>All strategies</b></div><button type="button" class="sw" role="switch" data-all="J" aria-checked="false" aria-label="Turn all strategies on or off"></button></div>' +
    EQ.filter(s => s.src === 'J').map(row).join('') +
    '<details id="eqx"><summary>Extra LEED options (not in the study)</summary><p class="help">Off by default. They don’t change the study score.</p><div class="row" style="align-items:center"><div class="t"><b>All extra options</b></div><button type="button" class="sw" role="switch" data-all="X" aria-checked="false" aria-label="Turn all extra options on or off"></button></div>' + EQ.filter(s => s.src === 'X').map(row).join('') + '</details>';
  }
  return head(cr) + '<div class="score" style="--c:var(--' + cr.cat + ')"><div><div class="sub">Available</div><div class="big">' + cr.max + '<small> pts</small></div></div><div class="blocks">' + '<span class="blk"></span>'.repeat(cr.max) + '</div></div>' +
    '<div class="wait"><b>Waiting for ' + esc(cr.owner) + '’s input</b>Controls come once the sheet is filled in.</div>' +
    '<div class="field"><div class="lab">In the model</div><p class="help" style="margin:0">' + esc(cr.has) + '</p></div>';
}
function renderPanel() {
  const cr = CREDITS.find(c => c.code === active), el = $('panel');
  el.innerHTML = panelHTML(cr);
}
function updatePanel() {
  const el = $('panel'), q = id => el.querySelector('#' + id), T = (id, v) => { const e = q(id); if (e) e.textContent = v; };
  if (active === 'EAc4' || active === 'EAc6') {
    let s = escore(); const p = s.p;
    const maxT2 = Math.max(0, Math.floor(100 - p + 0.999)); if (es.t2 > maxT2) es.t2 = maxT2;
    const maxT3 = Math.max(0, Math.ceil(100 - p - es.t2)); if (es.t3 > maxT3) es.t3 = maxT3;
    s = escore();
    const r2 = q('r-t2'), r3 = q('r-t3'), rb = q('r-bat');
    if (r2) { r2.max = maxT2; r2.value = es.t2; } if (r3) { r3.max = maxT3; r3.value = es.t3; } if (rb) rb.value = es.bat;
    T('o-t2', es.t2 + '%'); T('o-t3', es.t3 + '%'); T('o-bat', es.bat + ' kWh');
    el.querySelectorAll('[data-g]').forEach(b => { const g = b.dataset.g, v = b.dataset.v; b.setAttribute('aria-pressed', String(g === 'energy' ? es.energy === v : g === 'pv' ? String(es.pv) === v : presetMatch() === v)); });
    el.querySelectorAll('[data-sw]').forEach(b => b.setAttribute('aria-checked', String(!!es[b.dataset.sw])));
    T('s-kwp', fmt(s.kwp, 1)); T('s-mwh', fmt(s.kwp * YIELD / 1000, 1)); T('s-pct', fmt(p, 1) + '%');
    T('t1pts', s.t1 + (s.t1 === 1 ? ' pt' : ' pts'));
    T('pvhelp', es.pv === 0 ? 'No on-site generation. Target for 2 points: ' + fmt(REQ2, 1) + ' kWp (A × 21.6 W/m²). The orange areas are the roof space still free.'
      : s.cap === 2 ? 'Meets the capacity target of ' + fmt(REQ2, 1) + ' kWp, so 2 points even though it covers only ' + fmt(p, 1) + '% of the energy.'
      : s.cap === 1 ? 'Meets the 1-point target of ' + fmt(REQ1, 1) + ' kWp; 2 points need ' + fmt(REQ2, 1) + ' kWp.'
      : 'Main roof alone gives ' + fmt(s.kwp, 1) + ' kWp, just under the 1-point target of ' + fmt(REQ1, 1) + ' kWp.');
    const b1 = q('b1');
    if (b1) { b1.style.width = Math.min(100, p) + '%'; q('b2').style.width = Math.min(100 - Math.min(100, p), es.t2) + '%'; q('b3').style.width = Math.max(0, Math.min(100 - p - es.t2, es.t3)) + '%'; q('bar').setAttribute('aria-label', 'Tier 1 ' + fmt(p, 1) + '%, Tier 2 ' + es.t2 + '%, Tier 3 ' + es.t3 + '%'); }
    const pk = s.peak, t1k = 0.2 * pk, t2k = 0.4 * pk;
    T('shed', fmt(0.1 * pk));
    const tk = q('ticks');
    if (tk) tk.innerHTML = [[t1k, '1 pt ' + fmt(t1k)], [t2k, '2 pts ' + fmt(t2k)], [CRIT_KWH, '72 h ' + CRIT_KWH]].map(t => { const x = t[0] / 300 * 100; return '<i style="left:calc(' + x + '% + ' + (12 - 24 * x / 100) + 'px)"></i><em style="left:calc(' + x + '% + ' + (12 - 24 * x / 100) + 'px)">' + t[1] + '</em>'; }).join('');
    T('bathelp', 'Peak demand ' + fmt(pk) + ' kW. ' + (s.o1 === 2 ? '0.4 kWh per kW reached: 2 points.' : s.o1 === 1 ? '0.2 kWh per kW reached: 1 point. 2 points need ' + fmt(t2k) + ' kWh.' : '1 point needs ' + fmt(t1k) + ' kWh (0.2 kWh per kW of peak).'));
    const st = q('isl-status');
    if (st) { if (!es.isl) { st.textContent = ''; st.className = 'status'; } else if (s.islOk) { st.textContent = 'Met: ' + es.bat + ' kWh carries 3 kW for 72 h, recharged by PV.'; st.className = 'status ok'; } else { st.textContent = es.pv === 0 ? 'Not met: needs on-site PV paired with the battery.' : 'Not met: needs at least ' + CRIT_KWH + ' kWh of battery.'; st.className = 'status no'; } }
    const pts = active === 'EAc4' ? s.e4 : s.e6, mx = active === 'EAc4' ? 5 : 2;
    q('pts').innerHTML = pts + '<small> / ' + mx + '</small>';
    q('blocks').innerHTML = Array.from({length: mx}, (_, i) => '<span class="blk' + (i < pts ? ' on' : '') + '"></span>').join('');
    const g = q('gate'); if (g) { g.className = 'pill ' + (s.gate ? 'ok' : 'no'); g.textContent = 'Platinum renewable gate: ' + (s.gate ? 'met' : 'not met'); }
    const cov = Math.min(100, p + es.t2 + es.t3);
    T('gatehelp', s.gate ? 'Tiers 1–3 together cover 100% of annual site energy.' : 'Renewables cover ' + fmt(cov, 1) + '% of annual site energy; Platinum needs 100% from Tiers 1–3 combined.');
    const pm = presetMatch(); mode = pm === 'base' ? 'today' : pm === 'b' ? 'proposed' : 'custom';
  } else if (active === 'LTc3') {
    const sc = ltScore();
    q('pts').innerHTML = sc.total + '<small> / 6</small>';
    q('blocks').innerHTML = Array.from({length: 6}, (_, i) => '<span class="blk' + (i < sc.total ? ' on' : '') + '"></span>').join('');
    T('lt-d', sc.density); T('lt-t', sc.transit); T('lt-w', sc.walk);
    T('lt-help', sc.n + ' everyday places within 800 m' + (sc.n >= 8 ? ': 2 walkable points.' : sc.n >= 4 ? ': 1 walkable point (8 needed for 2).' : '.'));
    el.querySelectorAll('[data-lt]').forEach(b => b.setAttribute('aria-checked', String(!!ltOn[b.dataset.lt])));
    el.querySelectorAll('[data-ltall]').forEach(b => b.setAttribute('aria-checked', String(LTROWS.every(r => ltOn[r.id]))));
    const allEx = LTROWS.every(r => ltOn[r.id] === (r.st === 'ex')), all = LTROWS.every(r => ltOn[r.id]);
    mode = allEx ? 'today' : all ? 'proposed' : 'custom';
  } else if (active === 'EAc3') {
    const sc = ea3Score(), o2 = ea3.opt === 'o2';
    q('pts').innerHTML = sc.total + '<small> / 10</small>';
    q('blocks').innerHTML = Array.from({length: 10}, (_, i) => '<span class="blk' + (i < sc.total ? ' on' : '') + '"></span>').join('');
    T('e3-help', sc.total >= 8 ? 'Platinum floor reached (8+).' : 'Platinum needs at least 8.');
    if (o2) {
      const v = sc.total / 10, a = Math.PI * (1 - v), x = 100 + 80 * Math.cos(a), y = 92 - 80 * Math.sin(a), m8 = Math.PI * 0.2;
      q('e3-gauge').innerHTML = '<svg viewBox="0 0 200 104" width="100%" style="max-width:260px"><path d="M20 92 A80 80 0 0 1 180 92" fill="none" stroke="#E2E6E3" stroke-width="14"/>' +
        (v > 0 ? '<path d="M20 92 A80 80 0 0 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + '" fill="none" stroke="' + (sc.total >= 8 ? '#2FA55A' : sc.total ? '#E8A33A' : '#D8584A') + '" stroke-width="14"/>' : '') +
        '<line x1="' + (100 + 66 * Math.cos(m8)).toFixed(1) + '" y1="' + (92 - 66 * Math.sin(m8)).toFixed(1) + '" x2="' + (100 + 96 * Math.cos(m8)).toFixed(1) + '" y2="' + (92 - 96 * Math.sin(m8)).toFixed(1) + '" stroke="#1b2521" stroke-width="2"/><text x="' + (100 + 104 * Math.cos(m8)).toFixed(1) + '" y="' + (92 - 104 * Math.sin(m8)).toFixed(1) + '" font-size="9" fill="#5d6b64">8</text>' +
        '<text x="100" y="84" text-anchor="middle" font-size="22" font-weight="600" fill="#1b2521">' + sc.total + '</text><text x="100" y="100" text-anchor="middle" font-size="10" fill="#5d6b64">' + EA3_PCT[ea3.sim] + ' better</text></svg>';
      el.querySelectorAll('[data-g="e3sim"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === ea3.sim)));
    } else {
      const c1s = ea3.cs === 'c1';
      T('e3-p1', sc.p1 + ' / ' + sc.p1max); T('e3-p2', sc.p2 + ' / 4');
      T('e3-clab', c1s ? 'Section 11 credits' : 'Extra credits above code');
      const e3n = c1s ? sc.p1 : (sc.p1 ? sc.p1 - 4 : 0);
      T('o-e3c', ea3.cred + ' → ' + (c1s ? '' : '+') + e3n + (e3n === 1 ? ' pt' : ' pts'));
      T('e3-chelp', c1s ? '25 credits = 1 pt · max 5 (education).' : '4 pts for meeting 90.1-2022 · +1 per 25 extra credits · max 7.');
      const r = q('r-e3c'); if (r) { if (+r.value !== ea3.cred) r.value = ea3.cred; r.disabled = !(ea3.light || ea3.hvac); }
      el.querySelectorAll('[data-g="e3cs"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === ea3.cs)));
    }
    el.querySelectorAll('[data-e3]').forEach(b => b.setAttribute('aria-checked', String(!!ea3[b.dataset.e3])));
    el.querySelectorAll('[data-g="e3opt"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === ea3.opt)));
    const none = !ea3.light && !ea3.hvac && (o2 ? !ea3.glaz && !ea3.roof && ea3.sim === 'p0' : !ea3.dash && !ea3.meter && !ea3.lift && !ea3.fridge && !ea3.server);
    const all = ea3.light && ea3.hvac && (o2 ? ea3.glaz && ea3.roof && ea3.sim === 'p30' : ea3.dash && ea3.meter && ea3.lift && ea3.fridge);
    mode = none ? 'today' : all ? 'proposed' : 'custom';
  } else if (active === 'LTc5') {
    const sc = evScore();
    q('pts').innerHTML = sc.total + '<small> / 2</small>';
    q('blocks').innerHTML = Array.from({length: 2}, (_, i) => '<span class="blk' + (i < sc.total ? ' on' : '') + '"></span>').join('');
    const g = q('ev-gate'); g.className = 'pill ' + (sc.gate ? 'ok' : 'no'); g.textContent = 'Accessible EV stall: ' + (sc.gate ? 'met' : 'not met');
    T('ev-n1', sc.n1); T('ev-nr', sc.nR);
    T('ev-help', !ev.share ? 'Parking share not set: thresholds unknown, 0 points.' : !sc.gate ? (ev.acc ? 'The accessible stall has no charger yet.' : 'No accessible EV stall: 0 points for the whole credit.') :
      'Option 1: ' + sc.o1 + ' pt' + (sc.o1 === 1 ? '' : 's') + ' (' + sc.n1 + ' chargers) · Option 2: ' + sc.o2 + ' pt (' + sc.nR + ' EV-ready)' + (sc.o1 + sc.o2 > 2 ? ' · capped at 2.' : '.'));
    el.querySelectorAll('[data-evsw]').forEach(b => b.setAttribute('aria-checked', String(!!ev[b.dataset.evsw])));
    el.querySelectorAll('[data-g="evopt"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === ev.opt)));
    const ids = evRows().map(r => r.id), all = ids.every(k => ev[k]), today = ids.every(k => ev[k] === (k === 'rbchg'));
    el.querySelectorAll('[data-evall]').forEach(b => b.setAttribute('aria-checked', String(all)));
    mode = today ? 'today' : all ? 'proposed' : 'custom';
  } else if (active === 'EQc2') {
    const sc = q2Score();
    q('pts').innerHTML = sc.total + '<small> / 7</small>';
    q('blocks').innerHTML = Array.from({length: 7}, (_, i) => '<span class="blk' + (i < sc.total ? ' on' : '') + '"></span>').join('');
    T('q2-bio', sc.bio + ' / 4'); T('q2-ad', sc.ad + ' / 1'); T('q2-th', sc.th + ' / 1'); T('q2-snd', sc.snd + ' / 2'); T('q2-li', sc.li + ' / 5');
    T('q2-help', sc.sum > 7 ? sc.sum + ' points in total, capped at 7.' : sc.sum ? sc.sum + (sc.sum === 1 ? ' point.' : ' points.') : 'Conventional room: no improvements.');
    ['q2view', 'q2temp', 'q2noise', 'q2sda'].forEach(g => el.querySelectorAll('[data-g="' + g + '"]').forEach(b => b.setAttribute('aria-pressed', String(q2[g.slice(2)] === b.dataset.v))));
    el.querySelectorAll('[data-q2sw]').forEach(b => b.setAttribute('aria-checked', String(!!q2[b.dataset.q2sw])));
    const eq = O => Object.keys(O).every(k => q2[k] === O[k]);
    el.querySelectorAll('[data-q2all]').forEach(b => b.setAttribute('aria-checked', String(eq(Q2MAX))));
    mode = eq(Q2TODAY) ? 'today' : eq(Q2PROP) ? 'proposed' : 'custom';
  } else if (active === 'WEc2') {
    const sc = weScore();
    q('pts').innerHTML = sc.total + '<small> / 8</small>';
    q('blocks').innerHTML = Array.from({length: 8}, (_, i) => '<span class="blk' + (i < sc.total ? ' on' : '') + '"></span>').join('');
    T('we-o4', sc.o4); T('we-o2', sc.o2); T('we-o6', sc.o6);
    const sv = we.fix ? WE_SAVE : 0; q('we-bar').style.width = (sv / 50 * 100) + '%';
    T('we-fixhelp', we.fix ? sv + '% indoor savings · first point at 30% (line), so 0 pts for now.' : 'Baseline fixtures: 0% savings.');
    el.querySelectorAll('[data-wesw]').forEach(b => b.setAttribute('aria-checked', String(!!we[b.dataset.wesw])));
    el.querySelectorAll('[data-g="werw"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === we.rw)));
    el.querySelectorAll('[data-g="weview"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === weView)));
    const all = we.irr && we.fix && we.rw === 'active', none = !we.irr && !we.fix && we.rw === 'none';
    el.querySelectorAll('[data-weall]').forEach(b => b.setAttribute('aria-checked', String(all)));
    mode = none ? 'today' : all ? 'proposed' : 'custom';
  } else if (active === 'MRc1') {
    const sc = mrScore(), A = mrAreas();
    q('pts').innerHTML = sc.total + '<small> / 3</small>';
    q('blocks').innerHTML = Array.from({length: 3}, (_, i) => '<span class="blk' + (i < sc.total ? ' on' : '') + '"></span>').join('');
    T('mr-o1', sc.o1); T('mr-o2', sc.o2); T('mr-t', sc.total);
    T('mr-help', sc.total === 3 ? (sc.o1 + sc.o2 > 3 ? 'Maximum reached (3); extra items add no more.' : 'Maximum reached.') : sc.o1 ? 'Partitions or ceilings would add more, up to 3.' : sc.o2 ? 'Keep any structure or envelope part for the full 3.' : 'Nothing kept: new construction.');
    if (A) MRROWS.filter(r => r.opt === 1).forEach(r => T('mr-a-' + r.id, ' · ≈' + Math.round(100 * A[r.id] / A.total) + '% of structure + enclosure'));
    T('mr-leed', sc.lt + ' / 3');
    T('mr-leedhelp', 'Option 1: ' + sc.pct + '% of structure + enclosure kept → ' + sc.l1 + ' pt' + (sc.l1 === 1 ? '' : 's') + ' (20 / 35 / 50% = 1 / 2 / 3). Option 2: ' + (sc.l2 ? 'partitions or ceilings alone already give 2.' : 'needs ≥ 30% of partitions or ceilings for 2.'));
    el.querySelectorAll('[data-mrw]').forEach(b => b.setAttribute('aria-checked', String(!!mr[b.dataset.mrw])));
    const all = MRROWS.every(r => mr[r.id]), none = MRROWS.every(r => !mr[r.id]);
    el.querySelectorAll('[data-mrall]').forEach(b => b.setAttribute('aria-checked', String(all)));
    el.querySelectorAll('[data-g="mrview"]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.v === 'inside') === mrInside)));
    mode = none ? 'today' : all ? 'proposed' : 'custom';
  } else if (active === 'SSc4') {
    const sc = s4Score();
    q('pts').innerHTML = sc.total + '<small> / 2</small>';
    q('blocks').innerHTML = Array.from({length: 2}, (_, i) => '<span class="blk' + (i < sc.total ? ' on' : '') + '"></span>').join('');
    T('s4-f', sc.f ? 'Met' : 'Not met'); T('s4-w', sc.w ? 'Met' : 'Not met');
    T('s4-help', sc.total ? 'Both hazards fully met: 2 points.' : 'All-or-nothing: both hazards must be fully met.');
    el.querySelectorAll('[data-s4]').forEach(b => b.setAttribute('aria-checked', String(!!s4[b.dataset.s4])));
    el.querySelectorAll('[data-g="s4view"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === s4View)));
    const all = S4ROWS.every(r => s4[r.id]), none = S4ROWS.every(r => !s4[r.id]);
    el.querySelectorAll('[data-s4all]').forEach(b => b.setAttribute('aria-checked', String(all)));
    mode = none ? 'today' : all ? 'proposed' : 'custom';
  } else if (active === 'SSc6') {
    const sc = ssScore(), lv = ssLevel();
    q('pts').innerHTML = sc.pt + '<small> / 1</small>';
    q('blocks').innerHTML = '<span class="blk' + (sc.pt ? ' on' : '') + '"></span>';
    T('ss-help', sc.pt ? 'Point earned: all three in place.' : !ss.up ? 'Shielded exterior lights are required first.' : 'Still needs the ' + sc.miss.join(' and ') + ' (½ + ½, both needed).');
    T('o-hr', ssClock(ss.hr) + (ssCurfew() ? ' · curfew' : ''));
    const r = q('r-hr'); if (r && +r.value !== ss.hr) r.value = ss.hr;
    q('ss-bar').style.width = lv.pct + '%'; T('ss-lvl', lv.word + ' · ' + lv.pct + '%');
    el.querySelectorAll('[data-ssw]').forEach(b => b.setAttribute('aria-checked', String(!!ss[b.dataset.ssw])));
    const all = SSROWS.every(x => ss[x.id]), none = SSROWS.every(x => !ss[x.id]);
    el.querySelectorAll('[data-ssall]').forEach(b => b.setAttribute('aria-checked', String(all)));
    mode = none ? 'today' : all ? 'proposed' : 'custom';
  } else if (active === 'EQc3') {
    const {j, n, c} = eqCount(), pts = codeOk && j >= 10 ? 1 : 0;
    q('eqn').innerHTML = j + '<small> / 10 needed</small>'; q('pts').innerHTML = pts + '<small> / 1</small>';
    q('eqbar').innerHTML = EQ.filter(s => s.src === 'J').map(s => '<div style="flex:1;margin-right:2px;background:' + (eqOn[s.id] ? hex6(s.col) : 'transparent') + '"></div>').join('');
    T('eqhelp', !codeOk ? 'Needs local code compliance first.' : pts ? 'Point earned (10 needed).' : (10 - j) + ' more needed for the point.');
    T('leedn', n + ' qualify');
    T('leedhelp', n >= 10 ? (n - c >= 10 ? 'Passes LEED.' : 'Passes LEED if the ' + c + ' “if…” items are met.') : 'Short by ' + (10 - n) + ' under LEED. See extra options.');
    el.querySelectorAll('[data-eq]').forEach(b => b.setAttribute('aria-checked', String(!!eqOn[b.dataset.eq])));
    const cb = el.querySelector('[data-code]'); if (cb) cb.setAttribute('aria-checked', String(codeOk));
    el.querySelectorAll('[data-all]').forEach(b => b.setAttribute('aria-checked', String(EQ.filter(s => s.src === b.dataset.all).every(s => eqOn[s.id]))));
    const J = EQ.filter(s => s.src === 'J'), allEx = J.every(s => eqOn[s.id] === (s.st === 'ex')), all = J.every(s => eqOn[s.id]);
    mode = allEx ? 'today' : all ? 'proposed' : 'custom';
  }
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
}
function render() { updatePanel(); applyScene(); }

/* ---------------------------------------------------------------- 10. events */
$('tabs').innerHTML = CREDITS.map(c => '<button type="button" class="tab' + (c.ready ? '' : ' wait') + '" role="tab" data-c="' + c.code + '" style="--c:var(--' + c.cat + ')" aria-selected="false"><i></i>' + c.code + ' <small>' + (c.ready ? esc(c.owner) : 'waiting') + '</small></button>').join('');
$('cut').innerHTML = '<option value="all">Show all floors</option>' + LEVELS.filter(l => l[0] !== 'RF').map(l => '<option value="' + l[0] + '">' + l[0] + '</option>').join('');
function creditView(code) {
  const cr = CREDITS.find(c => c.code === code);
  if (code === 'EAc4') return goView(VIEWS.roof);
  if (code === 'EAc6') return goView(VIEWS.battery);
  if (code === 'EQc3') return goView(VIEWS.lobby);
  if (code === 'LTc3') return goView(VIEWS.site);
  if (code === 'SSc6') return goView(VIEWS.night);
  if (code === 'MRc1') return goView(VIEWS.overview);
  if (code === 'WEc2') return goView(VIEWS.water);
  if (code === 'EQc2') return goView(VIEWS.room6);
  if (code === 'EAc3') return goView(VIEWS.ea3);
  if (code === 'SSc4') return goView(VIEWS.s4);
  if (code === 'LTc5') { if (ev.opt === 'alt') { setCut('B1'); cutPlane.constant = LV['B1'] + 3.4; return goView(VIEWS.evB1); } return goView(evMainView()); }
  if (cr.focus) { const l = byLayer(cr.focus).filter(m => m.visible); if (l.length) return flyTo(l); }
  goView(VIEWS.overview);
}
function select(code, fly) {
  active = code;
  try { localStorage.setItem('iaCredit', code); } catch (e) {}
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', String(t.dataset.c === code)));
  const cr = CREDITS.find(c => c.code === code);
  setCut(cr.cut || (code === 'EQc3' ? '1F' : 'all'));
  mrInside = false; weView = 'whole'; s4View = 'all';
  if (code === 'EQc2') cutPlane.constant = LV['6F'] + 3.2;   /* just above the ceiling, so ceiling and lights stay visible */
  renderPanel(); render();
  if (fly !== false) creditView(code);
  document.dispatchEvent(new CustomEvent('ia:credit', {detail: code}));   /* SITE */
}
$('tabs').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) select(b.dataset.c); });
$('tabs').addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const i = CREDITS.findIndex(c => c.code === active), j = (i + (e.key === 'ArrowRight' ? 1 : -1) + CREDITS.length) % CREDITS.length;
  select(CREDITS[j].code); document.querySelector('[data-c="' + CREDITS[j].code + '"]').focus();
});
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
  const m = b.dataset.mode;
  if (active === 'EAc4' || active === 'EAc6') Object.assign(es, PRESETS[m === 'today' ? 'base' : 'b']);
  else if (active === 'EQc3') (m === 'today' ? eqToday : eqProposed)();
  else if (active === 'LTc3') (m === 'today' ? ltToday : ltProposed)();
  else if (active === 'SSc6') (m === 'today' ? ssToday : ssProposed)();
  else if (active === 'MRc1') (m === 'today' ? mrToday : mrProposed)();
  else if (active === 'WEc2') (m === 'today' ? weToday : weProposed)();
  else if (active === 'EQc2') (m === 'today' ? q2Today : q2Proposed)();
  else if (active === 'LTc5') (m === 'today' ? evToday : evProposed)();
  else if (active === 'EAc3') (m === 'today' ? ea3Today : ea3Proposed)();
  else if (active === 'SSc4') (m === 'today' ? s4Today : s4Proposed)();
  mode = m; render();
}));
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => b.dataset.view === 'overview' ? goView(VIEWS.overview) : creditView(active)));
$('cut').addEventListener('change', e => setCut(e.target.value));
$('ghost').addEventListener('click', () => { ghostOn = !ghostOn; $('ghost').setAttribute('aria-pressed', String(ghostOn)); applyScene(); });
/* Smooth zoom to the element an interior option changes (EQc2, WEc2, MRc1). Fires when a choice is picked or switched on. */
const ZOOM = {
  EQc2: {
    q2view: {p: [0, 31, -1], t: [0, 8, -28]}, plants: {p: [-4, 29, 3], t: [-4, 23, -4]},
    t20: {p: [-2.4, 28.6, 1.2], t: [-5.4, 23.3, -4.4]}, t18: {p: [-1, 36, 10], t: [-1, 23, -3]}, t28: {p: [-1, 36, 10], t: [-1, 23, -3]},
    q2noise: {p: [-1, 31, 7], t: [-1, 25.2, -2.6]}, stc: {p: [-1, 30, -6.5], t: [-1, 23.8, 2.4]}, nrc: {p: [-1, 31, 7], t: [-1, 25.4, -3]},
    vlt: {p: [3, 27.5, 2], t: [3, 24, -8]}, cri: {p: [-2, 28.5, 2.5], t: [-2, 25.3, -2.5]}, q2sda: {p: [-1, 33, 8], t: [-1, 22.5, -5]}
  },
  WEc2: {irr: {p: [-4, 10, 34], t: [0, 0.5, 14]}},
  MRc1: {found: {p: [28, 4, 34], t: [0, -6, 0]}}
};
function evTR() { const c0 = W(18500, 7600, 0), P = TR_FP.map(enScene), xs = P.map(p => p[0]), zs = P.map(p => p[1]); return new T3.Vector3(c0.x + (Math.min(...xs) + Math.max(...xs)) / 2, 0, c0.z + (Math.min(...zs) + Math.max(...zs)) / 2); }
function evMainView() {               /* frames IA and the TR garage together */
  const r = evTR(), c = new T3.Vector3(r.x / 2, 0, (r.z + 20) / 2);
  return {p: [c.x - 40, 95, c.z + 95], t: [c.x, -3, c.z]};
}
function evFocus(k) {
  if (ev.opt === 'alt') return VIEWS.evB1;
  const r = evTR();
  if (k === 'rbchg') return {p: [r.x + 22, 12, r.z + 14], t: [r.x + 33, -7.6, r.z - 5.6]};
  if (k === 'ready') return {p: [r.x - 4, 22, r.z + 30], t: [r.x + 2, -7.6, r.z]};
  if (k === 'share') return evMainView();
  return VIEWS.evIA;
}
const EA3Z = {
  light: ['5F', 3.9, {p: [4, 34, 22], t: [4, 18.3, 0]}], hvac: ['B2', 3.2, {p: [19, 3, 28], t: [6.5, -7.9, 4.7]}], dash: ['1F', 3.2, {p: [0, 6, 10], t: [-9.8, 1.8, 3.2]}],
  meter: ['B2', 3.2, {p: [-2, -1, 16], t: [-8.8, -7.9, 3]}], server: ['B2', 3.2, {p: [-1, -1, 18], t: [-7.4, -7.9, 5]}], fridge: ['B1', 3.2, {p: [14, 3, 8], t: [7.6, -3.7, -5.8]}],
  lift: [null, 0, {p: [-50, 30, 40], t: [-15, 22, 1.5]}], glaz: [null, 0, {p: [20, 32, -62], t: [0, 28, 0]}], roof: [null, 0, {p: [-24, 66, 30], t: [-3.7, 48, 3.4]}]
};
function s4Go(v) {
  s4View = v;
  if (v === 'flood') { setCut('B1'); cutPlane.constant = LV['B1'] + 2.6; goView(VIEWS.s4Flood); }
  else { setCut('all'); goView(v === 'wind' ? VIEWS.s4Wind : VIEWS.s4); }
}
function zoomTo(b) {
  if (active === 'SSc4') { const k = b.dataset.s4; if (!k || !s4[k]) return;
    if (k === 'mat' || k === 'rooms' || k === 'tanks') s4Go('flood');
    else if (k === 'barr') { s4View = 'all'; setCut('all'); goView(VIEWS.s4Entry); }
    else if (k === 'link') { s4View = 'flood'; setCut('B1'); cutPlane.constant = LV['B1'] + 2.6; goView(VIEWS.s4Link); }
    else if (k === 'wind' || k === 'gen') s4Go('wind'); else s4Go('all');
    return; }
  if (active === 'EAc3') { const k = b.dataset.e3; if (k && ea3[k] && EA3Z[k]) { const [f, h, v] = EA3Z[k]; if (f) { setCut(f); cutPlane.constant = LV[f] + h; } else setCut('all'); goView(v); } else if (b.dataset.g === 'e3opt') { setCut('all'); goView(VIEWS.ea3); } return; }
  if (active === 'LTc5') { const d = b.dataset; if (d.evsw && ev[d.evsw]) goView(evFocus(d.evsw)); else if (d.evall) goView(ev.opt === 'alt' ? VIEWS.evB1 : evMainView()); return; }
  const d = b.dataset, Z = ZOOM[active]; if (!Z) return;
  if (active === 'EQc2') {
    if (d.q2sw) { if (q2[d.q2sw]) goView(Z[d.q2sw] || VIEWS.room6); }
    else if (d.g === 'q2temp') goView(Z[d.v]);
    else if (Z[d.g]) goView(Z[d.g]);
    else if (d.q2all) goView(VIEWS.room6);
  } else if (active === 'WEc2') {
    if (d.wesw === 'irr' && we.irr) goView(Z.irr);
    else if (d.wesw === 'fix' && we.fix) { weView = 'wc'; setCut('5F'); cutPlane.constant = LV['5F'] + 2.9; goView(VIEWS.we5); }
    else if (d.g === 'werw' && d.v === 'ready') { weView = 'tank'; setCut('B1'); cutPlane.constant = LV['B1'] + 3.4; goView(VIEWS.weTank); }
    else if (d.g === 'werw' && d.v === 'active') { weView = 'whole'; setCut('all'); goView(VIEWS.water); }
  } else if (active === 'MRc1') {
    if ((d.mrw === 'walls' || d.mrw === 'ceil') && mr[d.mrw]) { mrInside = true; setCut('8F'); cutPlane.constant = LV['8F'] + 3.4; goView(VIEWS.mr8); }
    else if (d.mrw === 'found' && mr.found) { if (mrInside) { mrInside = false; setCut('all'); } goView(Z.found); }
    else if ((d.mrw === 'super' || d.mrw === 'env') && mr[d.mrw]) { if (mrInside) { mrInside = false; setCut('all'); } goView(VIEWS.overview); }
  }
}
$('panel').addEventListener('click', e => {
  const b = e.target.closest('[data-g],[data-sw],[data-eq],[data-go],[data-code],[data-all],[data-lt],[data-ltall],[data-ssw],[data-ssall],[data-mrw],[data-mrall],[data-wesw],[data-weall],[data-q2sw],[data-q2all],[data-evsw],[data-evall],[data-e3],[data-s4],[data-s4all]'); if (!b) return;
  if (b.dataset.g === 'energy') es.energy = b.dataset.v;
  else if (b.dataset.g === 'pv') { es.pv = +b.dataset.v; goView(VIEWS.roof); }
  else if (b.dataset.g === 'preset') Object.assign(es, PRESETS[b.dataset.v]);
  else if (b.dataset.sw) { const k = b.dataset.sw; es[k] = !es[k]; if (k === 'outage' && es.outage) goView(VIEWS.overview); if (k === 'afloors' && es.afloors) goView(VIEWS.overview); }
  else if (b.dataset.eq) eqOn[b.dataset.eq] = !eqOn[b.dataset.eq];
  else if (b.dataset.code) codeOk = !codeOk;
  else if (b.dataset.g === 'e3opt') { ea3.opt = b.dataset.v; renderPanel(); }
  else if (b.dataset.g === 'e3sim') ea3.sim = b.dataset.v;
  else if (b.dataset.g === 'e3cs') ea3.cs = b.dataset.v;
  else if (b.dataset.g === 's4view') s4Go(b.dataset.v);
  else if (b.dataset.s4all) { const v = !S4ROWS.every(r => s4[r.id]); S4ROWS.forEach(r => s4[r.id] = v); }
  else if (b.dataset.s4) s4[b.dataset.s4] = !s4[b.dataset.s4];
  else if (b.dataset.e3) ea3[b.dataset.e3] = !ea3[b.dataset.e3];
  else if (b.dataset.g === 'evopt') { ev.opt = b.dataset.v; renderPanel(); if (ev.opt === 'alt') { setCut('B1'); cutPlane.constant = LV['B1'] + 3.4; goView(VIEWS.evB1); } else { setCut('all'); goView(evMainView()); } }
  else if (b.dataset.evsw) ev[b.dataset.evsw] = !ev[b.dataset.evsw];
  else if (b.dataset.evall) { const ids = evRows().map(r => r.id), v = !ids.every(k => ev[k]); ids.forEach(k => ev[k] = v); }
  else if (['q2view', 'q2temp', 'q2noise', 'q2sda'].includes(b.dataset.g)) q2[b.dataset.g.slice(2)] = b.dataset.v;
  else if (b.dataset.q2sw) q2[b.dataset.q2sw] = !q2[b.dataset.q2sw];
  else if (b.dataset.q2all) { (Object.keys(Q2MAX).every(k => q2[k] === Q2MAX[k]) ? q2Today : q2Max)(); }
  else if (b.dataset.g === 'werw') we.rw = b.dataset.v;
  else if (b.dataset.g === 'weview') { weView = b.dataset.v;
    if (weView === 'wc') { setCut('5F'); cutPlane.constant = LV['5F'] + 2.9; goView(VIEWS.we5); }
    else if (weView === 'tank') { setCut('B1'); cutPlane.constant = LV['B1'] + 3.4; goView(VIEWS.weTank); }
    else { setCut('all'); goView(VIEWS.water); } }
  else if (b.dataset.weall) { const v = !(we.irr && we.fix && we.rw === 'active'); we.irr = we.fix = v; we.rw = v ? 'active' : 'none'; }
  else if (b.dataset.wesw) we[b.dataset.wesw] = !we[b.dataset.wesw];
  else if (b.dataset.g === 'mrview') { mrInside = b.dataset.v === 'inside'; if (mrInside) { setCut('8F'); cutPlane.constant = LV['8F'] + 3.4; goView(VIEWS.mr8); } else { setCut('all'); goView(VIEWS.overview); } }
  else if (b.dataset.mrall) { const v = !MRROWS.every(r => mr[r.id]); MRROWS.forEach(r => mr[r.id] = v); }
  else if (b.dataset.mrw) mr[b.dataset.mrw] = !mr[b.dataset.mrw];
  else if (b.dataset.ssall) { const v = !SSROWS.every(r => ss[r.id]); SSROWS.forEach(r => ss[r.id] = v); }
  else if (b.dataset.ssw) ss[b.dataset.ssw] = !ss[b.dataset.ssw];
  else if (b.dataset.ltall) { const v = !LTROWS.every(r => ltOn[r.id]); LTROWS.forEach(r => ltOn[r.id] = v); }
  else if (b.dataset.lt) ltOn[b.dataset.lt] = !ltOn[b.dataset.lt];
  else if (b.dataset.all) { const grp = EQ.filter(s => s.src === b.dataset.all), v = !grp.every(s => eqOn[s.id]); grp.forEach(s => eqOn[s.id] = v); }
  else if (b.dataset.go) {
    const st = EQ.find(s => s.id === b.dataset.go);
    eqOn[st.id] = true; setCut(st.cut || 'all'); render();
    let list = st.layers ? byLayer(st.layers).filter(m => m.visible) : [];
    if (st.storeyLayers) st.storeyLayers.forEach(([s0, ls]) => list = list.concat(byLayer(ls, [s0])));
    if (['alrm', 'way', 'sym', 'wcall', 'risr', 'nose'].includes(st.id)) return goView({p: [-96, 40, 46], t: [-10, 22, 0]});
    if (st.extra === 'buttons') return goView({p: [-8, 8, 6], t: [-16.5, 1.5, 1.6]});
    if (st.id === 'entr') return goView({p: [-1, 6, 9], t: [-10.6, 1.6, 1.4]});
    if (st.cut === '1F') return goView(VIEWS.lobby);
    if (st.only) list = list.filter(m => st.only.includes(m.userData.storey));
    if (st.id === 'bio') list = list.filter(m => m.userData.storey === '9F' || m.userData.layer.includes('Planting'));
    return flyTo(list);
  }
  zoomTo(b);
  render();
});
$('panel').addEventListener('input', e => { const d = e.target.dataset || {}; if (d.e3r) { ea3[d.e3r] = +e.target.value; render(); return; } if (d.ss) { ss[d.ss] = +e.target.value; render(); return; } const k = d.r; if (!k) return; es[k] = +e.target.value; render(); });

/* ---------------------------------------------------------------- 11. loop */
function resize() { const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
const ro = new ResizeObserver(resize); ro.observe(host); resize();
const v3 = new T3.Vector3();
function loop() {
  requestAnimationFrame(loop);
  if (viewAnim) {
    const t = Math.min(1, (performance.now() - viewAnim.t0) / 900), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    camera.position.lerpVectors(viewAnim.p0, viewAnim.p1, e); controls.target.lerpVectors(viewAnim.q0, viewAnim.q1, e);
    if (t >= 1) viewAnim = null;
  }
  if (OV.we && OV.we.g.visible) OV.we.tick(performance.now() / 1000);
  if (OV.q2 && OV.q2.g.visible) OV.q2.tick(performance.now() / 1000);
  if (OV.ev && OV.ev.g.visible) OV.ev.tick(performance.now() / 1000);
  if (OV.s4 && OV.s4.g.visible) OV.s4.tick(performance.now() / 1000);
  controls.update(); renderer.render(scene, camera);
  const w = host.clientWidth, h = host.clientHeight;
  tags.forEach(t => {
    if (cutKey !== 'all' && t.pos.y > LV[cutKey] + 1.7 + 4) { t.el.hidden = true; return; }
    v3.copy(t.pos).project(camera);
    if (v3.z > 1 || Math.abs(v3.x) > 1.05 || Math.abs(v3.y) > 1.05) { t.el.hidden = true; return; }
    t.el.hidden = false; const hw = t.el.offsetWidth / 2 + 6;   /* SITE: keep tags inside the frame */
    t.el.style.left = Math.max(hw, Math.min(w - hw, (v3.x + 1) / 2 * w)) + 'px'; t.el.style.top = Math.max(t.el.offsetHeight + 6, (1 - v3.y) / 2 * h - 4) + 'px';
  });
}
loop();
let start = 'EAc4'; if (window.IA_START && CREDITS.some(c => c.code === window.IA_START)) start = window.IA_START; else try {   /* SITE: ?c= */ const s = localStorage.getItem('iaCredit'); if (s && CREDITS.some(c => c.code === s)) start = s; } catch (e) {}
select(start, false);
}
