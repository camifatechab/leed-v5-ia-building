/* =====================================================================
   IA Building interactive 3D model + EAc4 / EAc6 / EQc3 tools  (used by explore.html)

   ORIGINAL WORK: Minh, "IA Building · LEED v5 interactive 3D model" package (4 Dec 2026):
   - geometry: Minh's Rhino model (20261201 IA Building model.3dm), exported to assets/models/ia-model.glb
     (every mesh keeps userData.layer = Rhino layer path, userData.storey = B2…RF, userData.oname);
   - EAc4 / EAc6 numbers, presets, scoring and overlays (PV, battery, "A" floors): Minh;
   - EQc3 strategies: Jenifer's list (sheet "IA 3Dmodel interactable building elements", tab EQc3), as coded by Minh.
   Reused with Minh's permission. Earlier version: https://lycongminh197.github.io/ia-energy-model

   Adapted for the class site:
   - local three.js r128 (assets/vendor); site palette and class names (ex-*, mm-*), no page of its own;
   - wrapped in an API (window.IAModel); panels drawn with data-mm="..." hooks inside our page;
   - section 5 is ours: views, text and a few schematic overlays for the credits still waiting for input.

   TO UPDATE THE MODEL: replace assets/models/ia-model.glb with Minh's new model/ia-model.glb.
   Then rebuild the offline copy assets/models/ia-model.glb.js (used when the site is opened by double-click):
   python -c "import base64;open('assets/models/ia-model.glb.js','w').write('window.IA_MODEL_GLB_B64=\"'+base64.b64encode(open('assets/models/ia-model.glb','rb').read()).decode()+'\";')"
   Layers relied on (by name): 02_STRUCTURE, 04_FACADE, 05_ROOF_PV, 06_BRIDGE, 07_CLADDING,
   08_EQc3_Accessibility (incl. LEED_v5_strategies), 09_EQc2_Occupant_Experience, 10_SSc6_Light_Pollution, 11_MRc1_Material_Reuse.

   API (section 6):
     IAModel.mount(container)          -> true if the 3D viewer started, false otherwise (message shown)
     IAModel.highlight(code, mode)     -> select a credit ("EAc4" ...) or null; mode "today" | "proposed"
     IAModel.renderPanel(code, el)     -> draws the EAc4 / EAc6 / EQc3 tool into el; false for other credits
     IAModel.hasTool(code)             -> true for EAc4, EAc6, EQc3
     IAModel.set(key, value)           -> "night" (SSc6 day/night)
     IAModel.energyMode()              -> "today" | "proposed" | null (custom) for the active tool credit
     IAModel.describe(code)            -> one-line "what the model shows" text
     IAModel.onChange(fn)              -> called after any control changes the scenario
   ===================================================================== */
window.IAModel = (function () {
"use strict";
var MODEL_URL = "assets/models/ia-model.glb";
var MODEL_BYTES = 2606788;

/* ------------------------------------------------------------ 1. DATA (Minh) */
var A_M2 = 1840.3, GFA = 7158.31, KWP_PER_M2 = 0.1575, YIELD = 1005;
var REQ1 = A_M2*10.8/1000, REQ2 = A_M2*21.6/1000;
var CASES = { low:{eui:79}, high:{eui:158} };
for (var k in CASES){ var cs=CASES[k]; cs.mwh=cs.eui*GFA/1000; cs.peak=cs.mwh*1000/(8760*0.35); }
var ROOF_RF=125.3, PAVING=127.5, PLANT=215.1;
var PV_LAYOUTS=[0, ROOF_RF*KWP_PER_M2, (ROOF_RF+PAVING)*KWP_PER_M2, (ROOF_RF+PAVING+PLANT)*KWP_PER_M2];
var CRIT_KWH = 3*72;

var state = { energy:'high', pv:2, t2:97, t3:0, bat:150, dr:true, adr:true, isl:false, afloors:false, outage:false, night:true };
var PRESETS = {
  base:{pv:0,t2:0,t3:0,bat:0,dr:false,adr:false,isl:false},
  a:{pv:2,t2:0,t3:0,bat:80,dr:true,adr:false,isl:false},
  b:{pv:2,t2:97,t3:0,bat:150,dr:true,adr:true,isl:false}
};

/* ------------------------------------------------------------ 2. SCORING (Minh) */
function pvPct(){ return PV_LAYOUTS[state.pv]*YIELD/1000 / CASES[state.energy].mwh * 100; }
function score(){
  var kwp=PV_LAYOUTS[state.pv], p=pvPct(), s2=state.t2, s3=state.t3;
  var cap = kwp>=REQ2-1e-6?2:(kwp>=REQ1?1:0);
  var pct = p>=35?4:p>=20?3:p>=10?2:p>=5?1:0;
  var t1=Math.max(cap,pct);
  var t2= s2>=80?4:s2>=60?3:s2>=40?2:s2>=20?1:0;
  var t3= s3>=100?2:s3>=50?1:0;
  var e4 = (p+s2>=99.95)?5:Math.min(5,t1+t2+t3);
  var peak=CASES[state.energy].peak, ratio=state.bat/peak;
  var o1= ratio>=0.4?2:ratio>=0.2?1:0;
  var islOk = kwp>0 && state.bat>=CRIT_KWH;
  var o4 = state.isl && islOk ? 1:0;
  var e6 = Math.min(2, o1+(state.dr?1:0)+(state.adr?1:0)+o4);
  return {kwp:kwp,p:p,t1:t1,cap:cap,pct:pct,t2:t2,t3:t3,e4:e4,o1:o1,o4:o4,e6:e6,islOk:islOk,peak:peak,gate:(p+s2+s3)>=99.95};
}
function presetMatch(){
  for(var key in PRESETS){var pr=PRESETS[key],ok=true;for(var f in pr){if(pr[f]!==state[f])ok=false;} if(ok)return key;}
  return null;
}

/* ------------------------------------------------------------ 2b. EQc3 (Jenifer's strategies, from Minh's package)
   src 'J' = Jenifer's 11 strategies, her wording and order; her rule sets the point (10 on).
   src 'X' = optional extra LEED options, off by default, never part of her score.
   v = advisory LEED v5 check: yes | cond (meets LEED if…) | no (not a LEED item). Positions are representative. */
var LS = '08_EQc3_Accessibility::LEED_v5_strategies::';
var EQ = [
  {src:'J', id:'route', t:'Alternate accessible route', w:'Ramps and the right-hand lift, 1F', st:'ex', v:'cond', why:'Needs: goes beyond the Taiwan code', layers:['08_EQc3_Accessibility::Ramp_landings','08_EQc3_Accessibility::Turning_space_1500','08_EQc3_Accessibility::Lifts::Cars'], extra:'route', col:0x0072CE, cut:'1F'},
  {src:'J', id:'entr', t:'Accessible entrance', w:'Main entrance, 1F', st:'ex', v:'no', why:'Code item · see door operators', layers:['08_EQc3_Accessibility::Doors','08_EQc3_Accessibility::Entrance_steps'], col:0x2E7D9A, cut:'1F'},
  {src:'J', id:'slip', t:'Non-slip flooring and secure area rugs', w:'Stair landings and floor tiles B2 to RF; pebble finish in the 1F outdoor space', st:'ex', v:'yes', why:'', layers:['08_EQc3_Accessibility::Ramp_landings','08_EQc3_Accessibility::Lift_lobby','01_SITE::Landscape::L5_Washed_granite_aggregate', LS+'Fixed_rug_transition_strip'], col:0xB8892B, cut:'1F'},
  {src:'J', id:'glaz', t:'Safety at full-height glazing', w:'Tall windows · to be discussed', st:'ex', v:'cond', why:'Needs: markers on every tall pane', layers:[LS+'Glazing_markers','04_FACADE::Glass_guards'], col:0x3E8FC9},
  {src:'J', id:'alrm', t:'Emergency alerts', w:'Fire and emergency alarms in every lift lobby', st:'ex', v:'cond', why:'Needs: strobes as well as sounders', layers:[LS+'Visual_alarms_strobes'], extra:'alarms', col:0xD8412F},
  {src:'J', id:'risr', t:'Closed risers in stairwells', w:'Staircases B2 to RF', st:'ex', v:'yes', why:'', layers:['08_EQc3_Accessibility::Stair_A','02_STRUCTURE::Stair_B','02_STRUCTURE::Stair_C_to_B1'], col:0x8A6D3B},
  {src:'J', id:'sign', t:'Multilingual signage', w:'Location to be discussed', st:'ex', v:'yes', why:'', layers:['08_EQc3_Accessibility::Signage'], col:0x005AC0, cut:'1F'},
  {src:'J', id:'bio', t:'Biophilic environments', w:'9F balcony and the 11F outdoor terrace', st:'ex', v:'cond', why:'Needs: an EQc2 biophilic point', layers:['05_ROOF_PV::Planting'], storeyLayers:[['9F',['04_FACADE::Railings','04_FACADE::Glass_guards']]], col:0x4E8B3A},
  {src:'J', id:'tact', t:'Multi-sensory guidance', w:'Tactile lift control buttons, in the lift cars', st:'ex', v:'no', why:'Code item · see tactile guide strip', layers:['08_EQc3_Accessibility::Lifts::Cars'], extra:'buttons', col:0x7C4C99, cut:'1F'},
  {src:'J', id:'wc', t:'All-gender restroom', w:'Renovate the public male and female toilets, 5F · to be discussed', st:'pr', v:'cond', why:'Needs: one on every floor', layers:[LS+'All_gender_restrooms'], only:['5F'], col:0x9C27B0, cut:'5F'},
  {src:'J', id:'door', t:'Visual contrast', w:'Contrasting colours on doors · to be discussed', st:'pr', v:'cond', why:'Needs: wall and floor contrast too', layers:['08_EQc3_Accessibility::Doors'], col:0xF2C230, cut:'1F'},
  {src:'X', id:'opr', t:'Touch-free or push-plate door operators', w:'Main entrance', st:'pr', v:'yes', why:'', layers:[LS+'Door_operators'], col:0x1478A0, cut:'1F'},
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
var EQJ = EQ.filter(function(s){return s.src==='J';}), EQX = EQ.filter(function(s){return s.src==='X';});
var eqOn = {}, codeOk = true;
EQ.forEach(function(s){ eqOn[s.id] = s.src==='J'; });
function eqToday(){ EQJ.forEach(function(s){ eqOn[s.id] = s.st==='ex'; }); }
function eqProposed(){ EQJ.forEach(function(s){ eqOn[s.id] = true; }); }
function eqMode(){
  var allEx=EQJ.every(function(s){return eqOn[s.id]===(s.st==='ex');}), all=EQJ.every(function(s){return eqOn[s.id];});
  return allEx?'today':all?'proposed':null;
}
function leedOk(s){ return s.v==='yes' || (s.v==='cond' && !(s.id==='wc'&&!eqOn.wcall) && !(s.id==='door'&&!eqOn.cont)); }
function eqCount(){
  var j=EQJ.filter(function(s){return eqOn[s.id];}).length;
  var q=EQ.filter(function(s){return eqOn[s.id] && s.id!=='wcall' && s.id!=='cont' && leedOk(s);});
  return {j:j, n:q.length, c:q.filter(function(s){return s.v==='cond'&&s.id!=='wc'&&s.id!=='door';}).length};
}

/* ------------------------------------------------------------ 3. PANELS (Minh's controls, drawn into our page) */
var panelRoot=null, panelCode=null, listeners=[];
function fmt(n,d){return Number(n).toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function hex(c){return '#'+('000000'+c.toString(16)).slice(-6);}
function E(id){return panelRoot?panelRoot.querySelector('[data-mm="'+id+'"]'):null;}
function T(id,v){var e=E(id); if(e) e.textContent=v;}
function H(id,v){var e=E(id); if(e) e.innerHTML=v;}
function pressed(group,val){ if(!panelRoot) return; panelRoot.querySelectorAll('[data-mm-group="'+group+'"]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-v')===String(val)));}); }

function chip(group,v,label){return '<button type="button" class="mm-chip" data-mm-group="'+group+'" data-v="'+v+'" aria-pressed="false">'+label+'</button>';}
function sw(key,title,help,extra){return '<div class="mm-row"><div class="mm-txt"><b>'+title+'</b><span class="mm-help">'+help+'</span>'+(extra||'')+'</div><button type="button" class="mm-switch" role="switch" data-mm-switch="'+key+'" aria-checked="false" aria-label="'+title.replace(/<[^>]+>/g,'')+'"></button></div>';}
var ENERGY_FIELD='<div class="mm-field"><div class="mm-label">Building energy use</div><div class="mm-chips" role="group" aria-label="Energy use case">'+chip('energy','low','Low · 566 MWh/yr')+chip('energy','high','High · 1,131 MWh/yr')+'</div><p class="mm-help">Low: average of Taiwan universities (79 kWh/m²·yr). High: Taiwan office average (158 kWh/m²·yr).</p></div>';
var PRESET_FIELD='<div class="mm-field"><div class="mm-label">Start from a strategy</div><div class="mm-chips" role="group" aria-label="Strategy presets">'+chip('preset','base','Baseline')+chip('preset','a','A · On-site max')+chip('preset','b','B · Recommended')+'</div></div>';
var NOTES='<details class="mm-notes"><summary>How Minh\'s numbers work</summary><p>A = 4F + 5F + 6F = 1,840 m², so 2 Tier 1 points need 39.8 kWp. PV: 0.1575 kWp per m² of roof and 1,005 kWh per kWp per year (Taipei, 2025). Peak demand assumes a 0.35 load factor: 184 kW (low) or 369 kW (high). The battery 72-hour check is conservative and assumes no sun.</p><p>Teaching estimates, not a LEED submission. Panels are drawn schematically on the real roof outline.</p><p>Sources: U.S. Green Building Council (2026), EAc4 pp. 319–335, EAc6 pp. 349–356; Taiwan Power Company (n.d.-a, n.d.-c); Wang (2016); Chang et al. (2025); Hsiao Li-Jen Architect &amp; Associates (2019).</p></details>';

function eqRow(s,i){
  var v = s.src==='X' ? '' : s.v==='yes' ? '<span class="mm-tg ok">Meets LEED</span>' : s.v==='cond' ? '<span class="mm-tg tbd">Meets LEED if…</span>' : '<span class="mm-tg ex">Not a LEED item</span>';
  return '<div class="mm-row mm-eq"><i class="mm-dot" style="background:'+hex(s.col)+'" aria-hidden="true"></i><div class="mm-txt"><b>'+(s.src==='J'?(i+1)+'. ':'')+esc(s.t)+'</b>'+
    '<span class="mm-tags"><span class="mm-tg '+(s.st==='ex'?'is':'pr')+'">'+(s.st==='ex'?'Existing':'Proposed')+'</span>'+v+'</span>'+
    '<span class="mm-help">'+esc(s.w)+' · <button type="button" class="mm-go" data-mm-go="'+s.id+'">Show</button></span>'+
    (s.why?'<span class="mm-help mm-why">'+esc(s.why)+'</span>':'')+'</div>'+
    '<button type="button" class="mm-switch" role="switch" data-mm-eq="'+s.id+'" aria-checked="false" aria-label="'+esc(s.t)+'"></button></div>';
}

function panelHTML(code){
  if(code==='EAc4') return '<div class="mm" data-mm-panel="EAc4">'+
    '<div class="mm-score"><div><div class="mm-sub">This scenario</div><div class="mm-big" data-mm="pts4">0<small> / 5</small></div></div><div class="mm-blocks" data-mm="blocks4" aria-hidden="true"></div></div>'+
    '<div><span class="mm-pill" data-mm="gate"></span><p class="mm-help" data-mm="gatehelp"></p></div>'+
    PRESET_FIELD+ENERGY_FIELD+
    '<div class="mm-field"><div class="mm-label">Tier 1 · Rooftop solar (PV) <span class="mm-val" data-mm="t1pts">0 pts</span></div>'+
    '<div class="mm-chips" role="group" aria-label="PV layout">'+chip('pv',0,'None')+chip('pv',1,'Main roof')+chip('pv',2,'+ 11F terrace')+chip('pv',3,'+ Pergola over planting')+'</div>'+
    '<div class="mm-stats"><div class="mm-stat"><b data-mm="s-kwp">0</b><span>kWp installed</span></div><div class="mm-stat"><b data-mm="s-mwh">0</b><span>MWh per year</span></div><div class="mm-stat"><b data-mm="s-pct">0%</b><span>of site energy</span></div></div>'+
    '<p class="mm-help" data-mm="pvhelp"></p></div>'+
    '<div class="mm-field"><label class="mm-label" for="mm-r-t2">Tier 2 · New wind or solar plant (PPA) <output data-mm="o-t2">0%</output></label><input type="range" id="mm-r-t2" data-mm-range="t2" min="0" max="100" step="1" value="0"><p class="mm-help">Wheeled over Taipower’s grid from a newly built plant. 20 / 40 / 60 / 80% earn 1–4 points.</p></div>'+
    '<div class="mm-field"><label class="mm-label" for="mm-r-t3">Tier 3 · Certificates (T-RECs) <output data-mm="o-t3">0%</output></label><input type="range" id="mm-r-t3" data-mm-range="t3" min="0" max="100" step="1" value="0"><p class="mm-help">Taiwan Renewable Energy Certificates, if shown Green-e equivalent. 50% earns 1 point, 100% earns 2.</p></div>'+
    '<div class="mm-field"><div class="mm-label">Annual site energy covered</div><div class="mm-bar" data-mm="bar" role="img"><div data-mm="b1" class="mm-b1"></div><div data-mm="b2" class="mm-b2"></div><div data-mm="b3" class="mm-b3"></div></div>'+
    '<div class="mm-keys"><span><i class="mm-sw mm-b1"></i>Tier 1</span><span><i class="mm-sw mm-b2"></i>Tier 2</span><span><i class="mm-sw mm-b3"></i>Tier 3</span><span><i class="mm-sw mm-grid"></i>Grid mix</span></div></div>'+
    sw('afloors','Show floors in “A”','Highlights 4F–6F, the floor area used for the Tier 1 capacity target.')+
    NOTES+'</div>';
  if(code==='EAc6') return '<div class="mm" data-mm-panel="EAc6">'+
    '<div class="mm-score"><div><div class="mm-sub">This scenario</div><div class="mm-big" data-mm="pts6">0<small> / 2</small></div></div><div class="mm-blocks" data-mm="blocks6" aria-hidden="true"></div></div>'+
    PRESET_FIELD+ENERGY_FIELD+
    '<div class="mm-field"><label class="mm-label" for="mm-r-bat">Option 1 · Battery <output data-mm="o-bat">0 kWh</output></label><input type="range" id="mm-r-bat" data-mm-range="bat" min="0" max="300" step="5" value="0"><div class="mm-ticks" data-mm="ticks" aria-hidden="true"></div><p class="mm-help" data-mm="bathelp"></p></div>'+
    sw('dr','Option 2 · Taipower demand response','Enrol for at least one year; the building cuts load when Taipower calls an event.')+
    sw('adr','Option 3 · Automated load shedding','Building automation sheds ≥ 10% of peak for 1 hour (<span data-mm="shed">37</span> kW).')+
    sw('isl','Option 4 · Power resilience','On-site PV + battery keep 3 kW of critical loads on for 72 h, islanded from the grid.','<div class="mm-status" data-mm="isl-status"></div>')+
    sw('outage','Simulate a power cut','Shows what stays on in the model when the grid goes down.')+
    NOTES+'</div>';
  if(code==='EQc3') return '<div class="mm" data-mm-panel="EQc3">'+
    '<div class="mm-score"><div><div class="mm-sub">Jenifer’s strategies on</div><div class="mm-big" data-mm="eqn">0<small> / 10 needed</small></div></div><div class="mm-right"><div class="mm-sub">Points</div><div class="mm-big" data-mm="eqpts">0<small> / 1</small></div></div></div>'+
    '<div class="mm-bar mm-eqbar" data-mm="eqbar" aria-hidden="true"></div><p class="mm-help" data-mm="eqhelp"></p>'+
    '<div class="mm-field"><div class="mm-label">Jenifer’s strategies</div>'+
    '<div class="mm-row"><div class="mm-txt"><b>Meets Taiwan’s accessibility code</b><span class="mm-help">Required before any strategy counts.</span></div><button type="button" class="mm-switch" role="switch" data-mm-code="1" aria-checked="true" aria-label="Meets Taiwan’s accessibility code"></button></div>'+
    EQJ.map(eqRow).join('')+'</div>'+
    '<div class="mm-field"><div class="mm-label">LEED v5 check <span class="mm-val" data-mm="leedn"></span></div><p class="mm-help" data-mm="leedhelp"></p></div>'+
    '<details class="mm-notes"><summary>Extra LEED options (not in Jenifer’s sheet)</summary><p class="mm-help">Off by default. They don’t change Jenifer’s score, only the LEED check.</p>'+EQX.map(eqRow).join('')+'</details>'+
    '<details class="mm-notes"><summary>About this list</summary><p>Strategies, wording and locations: Jenifer (class sheet, tab EQc3). The rule of 10 sets the point. The LEED check is advisory, against the LEED v5 BD+C Reference Guide (July 2026). Positions of the additions (restrooms, alarms, signs, pod) are representative, not surveyed.</p></details>'+
    '</div>';
  return '';
}

function render(){
  var s=score(), p=s.p;
  var maxT2=Math.max(0,Math.floor(100-p+0.999)); if(state.t2>maxT2) state.t2=maxT2;
  var maxT3=Math.max(0,Math.ceil(100-p-state.t2)); if(state.t3>maxT3) state.t3=maxT3;
  s=score();
  if(panelRoot && panelCode!=='EQc3'){
    var r2=panelRoot.querySelector('[data-mm-range="t2"]'), r3=panelRoot.querySelector('[data-mm-range="t3"]'), rb=panelRoot.querySelector('[data-mm-range="bat"]');
    if(r2){r2.max=maxT2; r2.value=state.t2;} if(r3){r3.max=maxT3; r3.value=state.t3;} if(rb) rb.value=state.bat;
    T('o-t2',state.t2+'%'); T('o-t3',state.t3+'%'); T('o-bat',state.bat+' kWh');
    pressed('energy',state.energy); pressed('pv',state.pv); pressed('preset',presetMatch()||'');
    panelRoot.querySelectorAll('[data-mm-switch]').forEach(function(b){b.setAttribute('aria-checked',String(!!state[b.getAttribute('data-mm-switch')]));});

    T('s-kwp',fmt(s.kwp,1)); T('s-mwh',fmt(s.kwp*YIELD/1000,1)); T('s-pct',fmt(p,1)+'%');
    T('t1pts',s.t1+(s.t1===1?' pt':' pts'));
    var h;
    if(state.pv===0) h='No on-site generation. Target for 2 points: '+fmt(REQ2,1)+' kWp (A × 21.6 W/m²). The orange areas are the roof space still free.';
    else if(s.cap===2) h='Meets the capacity target of '+fmt(REQ2,1)+' kWp, so 2 points even though it covers only '+fmt(p,1)+'% of the energy.';
    else if(s.cap===1) h='Meets the 1-point target of '+fmt(REQ1,1)+' kWp; 2 points need '+fmt(REQ2,1)+' kWp.';
    else h='Main roof alone gives '+fmt(s.kwp,1)+' kWp, just under the 1-point target of '+fmt(REQ1,1)+' kWp.';
    T('pvhelp',h);

    var b1=E('b1'),b2=E('b2'),b3=E('b3');
    if(b1){ b1.style.width=Math.min(100,p)+'%'; b2.style.width=Math.min(100-Math.min(100,p),state.t2)+'%'; b3.style.width=Math.max(0,Math.min(100-p-state.t2,state.t3))+'%'; }
    var cov=Math.min(100,p+state.t2+state.t3);
    var bar=E('bar'); if(bar) bar.setAttribute('aria-label','Tier 1 '+fmt(p,1)+'%, Tier 2 '+state.t2+'%, Tier 3 '+state.t3+'%, total '+fmt(cov,1)+'% renewable');

    var peak=s.peak, t1k=0.2*peak, t2k=0.4*peak;
    T('shed',fmt(0.1*peak));
    var max=300, tk='';
    [[t1k,'1 pt '+fmt(t1k)],[t2k,'2 pts '+fmt(t2k)],[CRIT_KWH,'72 h '+CRIT_KWH]].forEach(function(t){
      var x=t[0]/max*100;
      tk+='<i style="left:calc('+x+'% + '+(12-24*x/100)+'px)"></i><em style="left:calc('+x+'% + '+(12-24*x/100)+'px)">'+t[1]+'</em>';
    });
    H('ticks',tk);
    T('bathelp','Peak demand '+fmt(peak)+' kW. '+(s.o1===2?'0.4 kWh per kW reached: 2 points.':s.o1===1?'0.2 kWh per kW reached: 1 point. 2 points need '+fmt(t2k)+' kWh.':'1 point needs '+fmt(t1k)+' kWh (0.2 kWh per kW of peak).'));

    var st=E('isl-status');
    if(st){
      if(!state.isl){ st.textContent=''; st.className='mm-status'; }
      else if(s.islOk){ st.textContent='Met: '+state.bat+' kWh carries 3 kW for 72 h, recharged by PV.'; st.className='mm-status ok'; }
      else { st.textContent= state.pv===0?'Not met: needs on-site PV paired with the battery.':'Not met: needs at least '+CRIT_KWH+' kWh of battery.'; st.className='mm-status no'; }
    }
    H('pts4',s.e4+'<small> / 5</small>'); H('pts6',s.e6+'<small> / 2</small>');
    var bl='',i; for(i=0;i<5;i++) bl+='<span class="mm-blk'+(i<s.e4?' on':'')+'"></span>'; H('blocks4',bl);
    bl=''; for(i=0;i<2;i++) bl+='<span class="mm-blk'+(i<s.e6?' on':'')+'"></span>'; H('blocks6',bl);
    var g=E('gate');
    if(g){ g.className='mm-pill '+(s.gate?'ok':'no'); g.textContent='Platinum renewable gate: '+(s.gate?'met':'not met'); }
    T('gatehelp', s.gate ? 'Tiers 1–3 together cover 100% of annual site energy.' : 'Renewables cover '+fmt(cov,1)+'% of annual site energy; Platinum needs 100% from Tiers 1–3 combined.');
  }
  if(panelRoot && panelCode==='EQc3'){
    var q=eqCount(), pts=codeOk&&q.j>=10?1:0;
    H('eqn',q.j+'<small> / 10 needed</small>'); H('eqpts',pts+'<small> / 1</small>');
    H('eqbar',EQJ.map(function(x){return '<div style="flex:1;margin-right:2px;background:'+(eqOn[x.id]?hex(x.col):'transparent')+'"></div>';}).join(''));
    T('eqhelp', !codeOk?'Needs local code compliance first.':pts?'Point earned: 10 or more of Jenifer’s strategies are on.':(10-q.j)+' more needed for the point.');
    T('leedn',q.n+' of 10');
    T('leedhelp', q.n>=10 ? (q.n-q.c>=10?'Passes the LEED v5 check.':'Passes LEED if the '+q.c+' “if…” items are met.') : 'Short by '+(10-q.n)+' under LEED v5. See the extra options below.');
    panelRoot.querySelectorAll('[data-mm-eq]').forEach(function(b){b.setAttribute('aria-checked',String(!!eqOn[b.getAttribute('data-mm-eq')]));});
    var cb=panelRoot.querySelector('[data-mm-code]'); if(cb) cb.setAttribute('aria-checked',String(codeOk));
  }
  applyScene(s);
  listeners.forEach(function(fn){ try{fn();}catch(e){console.error(e);} });
}

function bindPanel(root){
  root.addEventListener('click',function(ev){
    var b=ev.target.closest('[data-mm-group],[data-mm-switch],[data-mm-eq],[data-mm-code],[data-mm-go]'); if(!b||!root.contains(b)) return;
    var g=b.getAttribute('data-mm-group');
    if(g==='energy') state.energy=b.getAttribute('data-v');
    else if(g==='pv'){ state.pv=+b.getAttribute('data-v'); goView('roof'); }
    else if(g==='preset'){ var pr=PRESETS[b.getAttribute('data-v')]; for(var f in pr) state[f]=pr[f]; }
    else if(b.hasAttribute('data-mm-switch')){ var n=b.getAttribute('data-mm-switch'); state[n]=!state[n]; if((n==='outage'||n==='afloors')&&state[n]) goView('overview'); }
    else if(b.hasAttribute('data-mm-eq')){ var id=b.getAttribute('data-mm-eq'); eqOn[id]=!eqOn[id]; }
    else if(b.hasAttribute('data-mm-code')) codeOk=!codeOk;
    else if(b.hasAttribute('data-mm-go')){ showStrategy(b.getAttribute('data-mm-go')); return; }
    render();
  });
  root.addEventListener('input',function(ev){
    var n=ev.target.getAttribute && ev.target.getAttribute('data-mm-range'); if(!n) return;
    state[n]=+ev.target.value; render();
  });
}

/* ------------------------------------------------------------ 4. SCENE (Minh's Rhino model) */
var THREE=window.THREE, host, wrapEl, tagsEl, bannerEl, legendEl, cutEl, loadEl;
var scene, camera, renderer, controls, hemi, sun, fill, cutPlane, viewAnim=null, built=false;
var CX=18.5, CY=7.6;
function P(x,y){return [x/1000-CX, y/1000-CY];}
function W(x,y,z){return new THREE.Vector3(x/1000-CX, z/1000, -(y/1000-CY));}
var LEVELS=[['B2',-7.9],['B1',-3.7],['1F',0.5],['2F',5.7],['3F',9.9],['4F',14.1],['5F',18.3],['6F',22.5],['7F',26.7],['8F',30.8],['9F',34.9],['10F',39.0],['11F',43.0],['RF',48.3]];
var LV={}; LEVELS.forEach(function(l){LV[l[0]]=l[1];});
var L={B2:-7600,B1:-3800,1:500,2:5700,3:9900,4:14100,5:18300,6:22500,7:26700,8:30800,9:34900,10:39000,11:43000,R:48300};

/* Palette: site greens / neutral greys; category colours as on the rest of the site. */
var C = { bg:0xEEF3EF, night:0x16211C, outage:0x1F2A25, accent:0x2F6B4F, accentSoft:0x7FBF98,
  LT:0x43629A, SS:0x4A7230, WE:0x1F7386, EA:0xB45309, MR:0x6B4A3A, EQ:0x7C4C99, bad:0xA33A2B, flood:0x2F5596, warm:0xFFD98A, grey:0xB9C2BD };

function lam(c,o){return new THREE.MeshLambertMaterial(Object.assign({color:c, side:THREE.DoubleSide}, o||{}));}
function fade(c,op){return lam(c,{transparent:true,opacity:op,depthWrite:false});}
var M={}, hlCache={};
/* drawn over the greyed-out building (for parts hidden inside it, e.g. restrooms) */
function onTop(c){ var k='top'+c; return hlCache[k] || (hlCache[k]=lam(c,{emissive:new THREE.Color(c).multiplyScalar(0.25),transparent:true,opacity:0.92,depthTest:false})); }
function HL(c){ return hlCache[c] || (hlCache[c]=lam(c,{emissive:new THREE.Color(c).multiplyScalar(0.18)})); }
var meshes=[], curves=[];
function byLayer(prefixes,storeys){
  return meshes.filter(function(m){ var l=m.userData.layer;
    return prefixes.some(function(p){return l===p||l.indexOf(p+'::')===0;}) && (!storeys||storeys.indexOf(m.userData.storey)>=0); });
}

function build(){
  scene=new THREE.Scene();
  scene.background=new THREE.Color(C.bg);
  camera=new THREE.PerspectiveCamera(35,1,0.5,1500);
  renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  host.appendChild(renderer.domElement);
  cutPlane=new THREE.Plane(new THREE.Vector3(0,-1,0),1000);
  renderer.clippingPlanes=[cutPlane];
  controls=new THREE.OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true; controls.dampingFactor=0.08; controls.maxPolarAngle=Math.PI*0.495; controls.minDistance=4; controls.maxDistance=360;
  /* Site pattern (hero3d.js): the wheel scrolls the page until the visitor clicks the model. */
  controls.enableZoom=false;
  host.addEventListener('pointerdown',function(){controls.enableZoom=true;});
  host.addEventListener('pointerleave',function(){controls.enableZoom=false;});
  /* Slow auto-spin (about 2 minutes per turn) until the visitor drags the model; off for reduced motion. */
  controls.autoRotate=!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  controls.autoRotateSpeed=0.5;
  controls.addEventListener('start',function(){viewAnim=null; controls.autoRotate=false;});

  hemi=new THREE.HemisphereLight(0xFFFFFF,0xB8C4BC,0.9); scene.add(hemi);
  sun=new THREE.DirectionalLight(0xFFF4E2,0.65); sun.position.set(-40,90,70); scene.add(sun);
  fill=new THREE.DirectionalLight(0xDDE8FF,0.25); fill.position.set(60,30,-50); scene.add(fill);

  M.ghost=lam(0xC5D0CA,{transparent:true,opacity:0.16,depthWrite:false});
  M.dark=lam(0x2E3A35);
  M.pv=lam(0x1F3E58,{emissive:0x0B1A26});
  M.post=lam(0x8FA39A);
  M.bat=lam(C.accent,{emissive:0x123826});
  M.zone=lam(0xF29A2E,{transparent:true,opacity:0.55});
  M.crit=lam(0x9BE0B4,{emissive:0x2F7A55});
  M.alarm=lam(0xE2412E,{emissive:0xB0200C,depthTest:false,transparent:true,opacity:0.95});
  M.btn=lam(0xF2C230,{emissive:0x6B5200,depthTest:false,transparent:true,opacity:0.95});

  var ro=new ResizeObserver(resize); ro.observe(host); resize();
  goView('overview',true);
  animate();
  loadModel();
}

function loadModel(){
  var bar=loadEl.querySelector('.ex-prog i'), txt=loadEl.querySelector('.ex-prog-t');
  function progress(got,tot){ if(bar) bar.style.width=Math.min(100,got/tot*100)+'%'; if(txt) txt.textContent=fmt(got/1e6,1)+' of '+fmt(tot/1e6,1)+' MB'; }
  /* Opened by double-click (file://): browsers block fetch() there, so load the offline copy instead. */
  var start = location.protocol==='file:' ? new Promise(function(ok,no){
    var sc=document.createElement('script'); sc.src=MODEL_URL+'.js';
    sc.onload=function(){ var b=atob(window.IA_MODEL_GLB_B64||''), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); window.IA_MODEL_GLB_B64=null; progress(1,1); ok(u.buffer); };
    sc.onerror=function(){ no(new Error('offline model missing')); }; document.head.appendChild(sc);
  }) : fetch(MODEL_URL).then(function(res){
    if(!res.ok) throw new Error('HTTP '+res.status);
    var tot=+res.headers.get('Content-Length')||MODEL_BYTES;
    if(!res.body||!res.body.getReader) return res.arrayBuffer();
    var rd=res.body.getReader(), parts=[], got=0;
    function pump(){ return rd.read().then(function(r){ if(r.done) return new Blob(parts).arrayBuffer(); parts.push(r.value); got+=r.value.length; progress(got,tot); return pump(); }); }
    return pump();
  });
  start.then(function(ab){
    return new Promise(function(ok,no){ new THREE.GLTFLoader().parse(ab,'',ok,no); });
  }).then(function(gltf){
    gltf.scene.traverse(function(o){
      if(!o.isMesh) return;
      var src=o.material, g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;
      g.computeVertexNormals(); o.geometry=g;
      var mat=lam(src.color.getHex(), src.transparent?{transparent:true,opacity:src.opacity,depthWrite:false}:{});
      o.material=mat; var u=o.userData; u.base=mat; u.layer=u.layer||'';
      if(!u.storey){ g.computeBoundingBox(); var y=(g.boundingBox.min.y+g.boundingBox.max.y)/2, s='B2'; LEVELS.forEach(function(l){ if(y>=l[1]-0.2) s=l[0]; }); u.storey=s; }
      /* ours: the EQc3 "LEED_v5_strategies" additions only appear with EQc3 */
      u.defVis=!u.hidden && u.layer.indexOf('Storeys_replaced_by_detail')<0 && u.layer.indexOf('LEED_v5_strategies')<0;
      meshes.push(o);
    });
    scene.add(gltf.scene);
    curves=((gltf.parser.json.extras||{}).curves)||[];
    buildOverlays();
    built=true;
    loadEl.hidden=true;
    render();
    if(active) goView(creditView(active),false);
  }).catch(function(err){
    console.error(err);
    loadEl.innerHTML='<div class="ex-fail">The 3D model could not load. Reload the page to try again; the credit list and panel still work.</div>';
  });
}

function resize(){
  var w=host.clientWidth||1, h=host.clientHeight||1;
  renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
}
var VIEWS={
  overview:{p:[78,62,96],t:[0,22,0]},
  roof:{p:[30,100,58],t:[0,44,0]},
  street:{p:[30,10,60],t:[0,6,0]},
  battery:{p:[36,14,34],t:[12,2,10]},
  lobby:{p:[-2,30,28],t:[-13,0.5,1.5]}
};
function goView(v,instant){
  var V=typeof v==='string'?VIEWS[v]:v; if(!V||!camera) return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w=host.clientWidth||1, h=host.clientHeight||1, k=Math.min(1.9,Math.max(w<560?1.35:1, 1.25*h/w));
  var to=new THREE.Vector3(V.t[0],V.t[1],V.t[2]), from=new THREE.Vector3(V.p[0],V.p[1],V.p[2]).sub(to).multiplyScalar(k).add(to);
  if(instant||reduce){viewAnim=null;camera.position.copy(from);controls.target.copy(to);controls.update();return;}
  viewAnim={t0:performance.now(),p0:camera.position.clone(),q0:controls.target.clone(),p1:from,q1:to};
}
function frame(list,dir){
  var box=new THREE.Box3(); list.forEach(function(o){box.expandByObject(o);});
  if(box.isEmpty()) return null;
  var c=box.getCenter(new THREE.Vector3()), s=Math.max(14,box.getSize(new THREE.Vector3()).length());
  var d=new THREE.Vector3().fromArray(dir||[0.7,0.75,1]).normalize().multiplyScalar(s*1.5);
  return {p:[c.x+d.x,c.y+d.y,c.z+d.z],t:[c.x,c.y,c.z]};
}
function setCut(key){
  cutKey=key||'all'; if(cutEl) cutEl.value=cutKey;
  if(cutPlane) cutPlane.constant=cutKey==='all'?1000:LV[cutKey]+1.7;
}
var cutKey='all';

function animate(){
  requestAnimationFrame(animate);
  if(viewAnim){
    var t=Math.min(1,(performance.now()-viewAnim.t0)/900), e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
    camera.position.lerpVectors(viewAnim.p0,viewAnim.p1,e); controls.target.lerpVectors(viewAnim.q0,viewAnim.q1,e);
    if(t>=1) viewAnim=null;
  }
  controls.update();
  renderer.render(scene,camera);
  var w=host.clientWidth, h=host.clientHeight, v=new THREE.Vector3();
  tags.forEach(function(t){
    if(cutKey!=='all'&&t.pos.y>LV[cutKey]+1.7+4){t.el.hidden=true;return;}
    v.copy(t.pos).project(camera);
    if(v.z>1||Math.abs(v.x)>1.05||Math.abs(v.y)>1.05){t.el.hidden=true;return;}
    t.el.hidden=false; var hw=t.el.offsetWidth/2+6, tx=(v.x+1)/2*w; t.el.style.left=Math.max(hw,Math.min(w-hw,tx))+'px'; t.el.style.top=Math.max(t.el.offsetHeight+6,(1-v.y)/2*h-4)+'px';
  });
}

/* Tags are rebuilt each time the scene changes. */
var tags=[];
function tag(text,pos,cls){var el=document.createElement('div'); el.className='ex-tag'+(cls?' '+cls:''); el.textContent=text; el.hidden=true; tagsEl.appendChild(el); tags.push({el:el,pos:pos});}
function clearTags(){ tags.forEach(function(t){t.el.remove();}); tags.length=0; }

/* ------------------------------------------------------------ Minh's overlays (PV, battery, "A" floors, EQc3 markers) */
var OV={pv:[]}, OURS={};
function shapeFrom(pts,holes){
  var s=new THREE.Shape();
  pts.forEach(function(p,i){var q=P(p[0],p[1]); if(i)s.lineTo(q[0],q[1]); else s.moveTo(q[0],q[1]);});
  (holes||[]).forEach(function(h){var path=new THREE.Path(); h.forEach(function(p,i){var q=P(p[0],p[1]); if(i)path.lineTo(q[0],q[1]); else path.moveTo(q[0],q[1]);}); s.holes.push(path);});
  return s;
}
function prism(pts,z0,z1,mat,parent,holes){
  var g=new THREE.ExtrudeGeometry(shapeFrom(pts,holes),{depth:(z1-z0)/1000,bevelEnabled:false});
  g.rotateX(-Math.PI/2); g.translate(0,z0/1000,0);
  var m=new THREE.Mesh(g,mat); (parent||scene).add(m); return m;
}
function inPoly(x,y,pts){var c=false;for(var i=0,j=pts.length-1;i<pts.length;j=i++){var xi=pts[i][0],yi=pts[i][1],xj=pts[j][0],yj=pts[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;}
function panelGroup(zone,holes,z,posts){
  var grp=new THREE.Group(), mw=2000, mh=1000, pitch=1330, list=[];
  var xs=zone.map(function(p){return p[0];}), ys=zone.map(function(p){return p[1];});
  var x0=Math.min.apply(null,xs)+300, x1=Math.max.apply(null,xs)-300, y0=Math.min.apply(null,ys)+300, y1=Math.max.apply(null,ys)-300;
  for(var y=y0;y+mh<=y1;y+=pitch){
    for(var x=x0;x+mw<=x1;x+=mw+60){
      var cs=[[x,y],[x+mw,y],[x+mw,y+mh],[x,y+mh],[x+mw/2,y+mh/2]], ok=true, h;
      for(var c=0;c<cs.length&&ok;c++){ if(!inPoly(cs[c][0],cs[c][1],zone)) ok=false; for(h=0;h<holes.length&&ok;h++){ if(inPoly(cs[c][0],cs[c][1],holes[h])) ok=false; } }
      for(h=0;h<holes.length&&ok;h++){ holes[h].forEach(function(q){ if(q[0]>x&&q[0]<x+mw&&q[1]>y&&q[1]<y+mh) ok=false; }); }
      if(ok) list.push([x+mw/2,y+mh/2]);
    }
  }
  var inst=new THREE.InstancedMesh(new THREE.BoxGeometry(mw/1000,0.05,mh/1000),M.pv,list.length), m4=new THREE.Matrix4(), q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0.17,0,0)), sc=new THREE.Vector3(1,1,1);
  list.forEach(function(c,i){ m4.compose(W(c[0],c[1],z+350),q,sc); inst.setMatrixAt(i,m4); });
  grp.add(inst);
  if(posts){
    var xs2=posts.map(function(p){return p[0];}), ys2=posts.map(function(p){return p[1];}), a=Math.min.apply(null,xs2), b=Math.max.apply(null,xs2), c0=Math.min.apply(null,ys2), d=Math.max.apply(null,ys2);
    var pg=new THREE.BoxGeometry(0.15,(z-43300)/1000,0.15), n=Math.max(1,Math.round((b-a)/5000));
    for(var i=0;i<=n;i++){ var px=a+(b-a)*i/n; [c0,d].forEach(function(py){ var m=new THREE.Mesh(pg,M.post); m.position.copy(W(px,py,(z+43300)/2)); grp.add(m); }); }
  }
  scene.add(grp); return grp;
}

function buildOverlays(){
  /* PV zones: Minh's polygons (same mm grid as the Rhino model) */
  var S=-700, E=37650, TX=1830;
  var TANK_L=[[13700,920],[18900,920],[18900,4000],[13700,4000]], TANK_S=[[9440,920],[12640,920],[12640,2080],[9440,2080]];
  var P1=[[2310,10630],[32540,10630],[32540,15070],[2310,15070]], P2=[[25300,220],[36720,220],[36720,7300],[25300,7300]];
  var RFN=[[8090,S+150],[23250,S+150],[23250,8710],[6330,8710],[6330,6370],[7900,6370],[7900,3390],[8090,3390]];
  var T11=[[23400,S+200],[E-200,S+200],[E-200,8000],[33400,8000],[33400,15700],[TX+200,15700],[TX+200,8860],[23400,8860]];
  OV.pv[1]=panelGroup(RFN,[TANK_L,TANK_S],48300);
  OV.pv[2]=panelGroup(T11,[P1,P2],43000);
  OV.pv[3]=new THREE.Group(); OV.pv[3].add(panelGroup(P1,[],46000,P1),panelGroup(P2,[],46000,P2)); scene.add(OV.pv[3]);
  OV.bat=new THREE.Mesh(new THREE.BoxGeometry(1,2.2,1.4),M.bat); scene.add(OV.bat);
  OV.batBase=W(31000,-3200,0);
  /* EQc3: alarms in each lift lobby, tactile buttons, accessible route line */
  OV.alarms=new THREE.Group();
  var ag=new THREE.SphereGeometry(0.34,16,10);
  LEVELS.filter(function(l){return l[0]!=='RF';}).forEach(function(l){ var m=new THREE.Mesh(ag,M.alarm); m.renderOrder=10; m.position.copy(W(5300,6100,l[1]*1000+1400)); OV.alarms.add(m); });
  scene.add(OV.alarms);
  OV.buttons=new THREE.Group();
  var bg=new THREE.BoxGeometry(0.12,0.5,0.3);
  [[2450,5000],[2450,6900]].forEach(function(p){ var m=new THREE.Mesh(bg,M.btn); m.renderOrder=10; m.position.copy(W(p[0],p[1],1700)); OV.buttons.add(m); });
  scene.add(OV.buttons);
  var rc=curves.filter(function(c){return c.layer.indexOf('Accessible_route')>=0;})[0];
  if(rc){
    var path=new THREE.CatmullRomCurve3(rc.pts.map(function(p){return new THREE.Vector3(p[0],p[1]+0.12,p[2]);}));
    OV.route=new THREE.Mesh(new THREE.TubeGeometry(path,200,0.16,8,false),lam(0x0072CE,{emissive:0x003a6b}));
    scene.add(OV.route);
  }
  /* "A" floors 4F–6F */
  OV.afloors=new THREE.Group();
  var F=[[-650,-700],[37650,-700],[37650,15900],[1830,15900],[1830,8830],[-650,8830]];
  [[14100,18100],[18300,22300],[22500,26500]].forEach(function(z){ prism(F,z[0]+50,z[1]-50,fade(0x7FC79C,0.55),OV.afloors); });
  scene.add(OV.afloors);

  buildOurOverlays();
}

/* ------------------------------------------------------------ 5. CREDITS (ours: views, text, overlays for credits waiting for input)
   focus = Rhino layers highlighted for the credit (from Minh's package); the rest of the building is greyed out.
   Our schematic additions (positions approximate, not surveyed) cover what is not in the model yet. */
var DESC={
  EAc4:'Minh’s rooftop PV on the real roof outline: main roof ≈125 m², 11F terrace ≈128 m², pergola over the terrace planting ≈215 m². Orange = roof area still free. Today = Baseline, Proposed = strategy B.',
  EAc6:'The battery beside the building and Taipower demand response. Turn on “Simulate a power cut” to see what stays on.',
  EQc3:'Jenifer’s 11 accessibility and inclusion strategies, each placed on the model: route, entrance, flooring, glazing, alarms, stairs, signs, planting, lift buttons, restroom and door contrast. Switch them on and off below; 10 earn the point.',
  MRc1:'From Mary’s sheet: the existing foundation raft, slabs, columns, beams and envelope are kept (brown); interior partitions 6F–10F (orange, 8F modelled) and ceilings 6F–9F (blue, schematic) are reused. Today shows the same parts as existing.',
  EQc2:'Room RA0601 on 6F (AI Game Research Center), modelled with its walls, ceiling, desks, lights and plants. The floor is cut at 6F. Proposed adds the plants and operable shades.',
  SSc6:'Night view of the real exterior fixtures, the two shop signs and the window glow. Today: signs lit and spilling light after hours. Proposed: signs off and interiors dimmed after curfew by the BEMS.',
  SSc4:'The basement slab and the stair down to B1, cut at B1, under a translucent flood level at the street. Today the plant rooms are at risk (red); Proposed floodproofs them (green) with a barrier at street level.',
  LTc3:'Location credit: no building work. Markers show the bus stop (about 160–200 m walk, drawn closer than scale) and nearby shops and services. Proposed adds the two extra nearby places that could add a point.',
  LTc5:'The half bridge to the TR Building (from the model) and the shared TR garage (B2, schematic): 2 charging bays and 10 EV-ready spaces. Bays are drawn at grade so they can be seen.',
  WEc2:'Restroom positions on every floor and the planting strips and terrace beds (from the model). Proposed: lower-flow toilets, urinals and taps, plus planting that needs no irrigation.',
  EAc3:'Energy efficiency covers the whole building: cladding, glazing, louvres and rooftop plant (all from the model). Proposed: about 12% below the LEED target with efficient equipment and plug-load control.'
};
var CREDIT={
  LTc3:{view:{p:[60,120,165],t:[-18,0,14]}},
  LTc5:{focus:['06_BRIDGE'], view:{p:[96,50,86],t:[26,8,4]}},
  SSc4:{focus:['02_STRUCTURE::Basement','02_STRUCTURE::Stair_C_to_B1'], cut:'B1', view:{p:[62,22,80],t:[4,-4,0]}},
  SSc6:{focus:['10_SSc6_Light_Pollution'], view:{p:[34,10,70],t:[2,6,0]}},
  WEc2:{focus:[LS+'All_gender_restrooms','05_ROOF_PV::Planting','01_SITE::Landscape::L4_Planting_strip'], frameLayers:[LS+'All_gender_restrooms'], dir:[-1,0.35,0.45]},
  EAc3:{focus:['04_FACADE','07_CLADDING','02_STRUCTURE::Exterior_walls_backing','05_ROOF_PV::Equipment'], view:{p:[70,66,90],t:[0,24,0]}},
  MRc1:{focus:['11_MRc1_Material_Reuse','02_STRUCTURE::Slabs','02_STRUCTURE::Columns','02_STRUCTURE::Columns_assumed','02_STRUCTURE::Beams_assumed','02_STRUCTURE::Exterior_walls_backing'], view:{p:[62,46,74],t:[2,24,0]}},
  EQc2:{focus:['09_EQc2_Occupant_Experience'], cut:'6F'},
  EQc3:{cut:'1F', view:'lobby'},
  EAc4:{view:'roof'},
  EAc6:{view:'battery'}
};
function creditView(code){
  var cr=CREDIT[code]; if(!cr) return 'overview';
  if(cr.view) return cr.view;
  if(cr.focus&&built){ var f=frame(byLayer(cr.frameLayers||cr.focus).filter(function(m){return m.visible;}),cr.dir); if(f) return f; }
  return 'overview';
}

function box(g,x0,y0,x1,y1,z0,z1,mat){return prism([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],z0,z1,mat,g);}
function pin(g,x,z,h,color,r){ /* scene units */
  var m=lam(color); var post=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.18,h,8),m); post.position.set(x,h/2,z); g.add(post);
  var head=new THREE.Mesh(new THREE.SphereGeometry(r||1.1,16,12),m); head.position.set(x,h,z); g.add(head);
  var foot=new THREE.Mesh(new THREE.CircleGeometry((r||1.1)*1.6,24),fade(color,0.25)); foot.rotation.x=-Math.PI/2; foot.position.set(x,0.06,z); g.add(foot);
}
function setMat(list,mat){list.forEach(function(m){m.material=mat;});}

function buildOurOverlays(){
  function G(code){var g=new THREE.Group(); g.visible=false; scene.add(g); OURS[code]={group:g}; return g;}
  var g, i;

  /* MRc1: reused partitions on 6F, 7F, 9F, 10F (8F is modelled) and ceilings 6F–9F (not modelled yet) */
  g=G('MRc1'); var parts=[], ceils=[], partMat=HL(0xD9822B), ceilMat=fade(0x3F86A8,0.75);
  [6,7,9,10].forEach(function(lv){ var z0=L[lv];
    [6000,12000,18000,24000,30000].forEach(function(x){ parts.push(box(g,x-80,0,x+80,7800,z0,z0+3400,partMat)); });
  });
  [6,7,8,9].forEach(function(lv){ ceils.push(box(g,2400,-300,36800,7500,L[lv]+3550,L[lv]+3650,ceilMat)); });
  OURS.MRc1.update=function(md){ setMat(parts,md==='today'?HL(C.grey):partMat); setMat(ceils,md==='today'?fade(C.grey,0.6):ceilMat); };

  /* SSc4: plant rooms in B2, flood level at the street, barrier (Proposed) */
  g=G('SSc4');
  var plantRoomM=lam(C.bad,{transparent:true,opacity:0.85});
  box(g,0,0,10000,8000,L.B2+50,L.B1-300,plantRoomM); box(g,25000,500,36500,9500,L.B2+50,L.B1-300,plantRoomM);
  var flood=new THREE.Mesh(new THREE.PlaneGeometry(130,110),fade(C.flood,0.28)); flood.rotation.x=-Math.PI/2; flood.position.set(0,0.6,0); g.add(flood);
  var barrier=new THREE.Group(); g.add(barrier);
  prism([[-890,-400],[37460,-400],[37460,15360],[5070,15360],[5070,14000],[-890,14000]],0,1000,fade(C.SS,0.45),barrier);
  OURS.SSc4.update=function(md){ var ok=md!=='today'; plantRoomM.color.setHex(ok?C.SS:C.bad); barrier.visible=ok; };

  /* LTc3: bus stop (about 160–200 m walk) and nearby shops */
  g=G('LTc3');
  var ring=new THREE.Mesh(new THREE.RingGeometry(99.4,100,96),fade(C.LT,0.5)); ring.rotation.x=-Math.PI/2; ring.position.y=0.08; g.add(ring);
  pin(g,-86,52,9,C.LT,2);
  var path=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2,0.12,10),new THREE.Vector3(-30,0.12,30),new THREE.Vector3(-86,0.12,52)]);
  var pl=new THREE.Line(path,new THREE.LineDashedMaterial({color:C.LT,dashSize:2,gapSize:1.4})); pl.computeLineDistances(); g.add(pl);
  [[30,34],[-34,26],[44,-24],[-12,-38],[58,8]].forEach(function(s){pin(g,s[0],s[1],5,0x6F8FC4,1.1);});
  var more=new THREE.Group(); g.add(more);
  pin(more,-58,-30,5,C.accent,1.1); pin(more,20,64,5,C.accent,1.1);
  OURS.LTc3.update=function(md){ more.visible=md!=='today'; };

  /* LTc5: shared TR garage (B2) east of the building, across the bridge */
  g=G('LTc5');
  box(g,41000,-2500,64000,18000,0,30000,fade(0xDCE3DF,0.22));
  box(g,41500,-2000,63500,17500,30,90,lam(0xCED6D1));
  var bays=[];
  for(i=0;i<12;i++){ var bx=43000+(i%6)*2900, by=i<6?1000:9500; bays.push(box(g,bx,by,bx+2500,by+5000,90,140,lam(C.grey))); }
  var chargers=new THREE.Group(); g.add(chargers);
  [0,1].forEach(function(j){ box(chargers,43000+j*2900+1000,500,43000+j*2900+1500,900,90,1600,lam(C.LT)); });
  var bayCh=lam(C.LT), bayReady=lam(0x9DB3D9), bayGrey=lam(C.grey);
  OURS.LTc5.update=function(md){ bays.forEach(function(b,j){ b.material= md==='today'?bayGrey:(j<2?bayCh:bayReady); }); chargers.visible=md!=='today'; };
}

/* Everything that depends on the selected credit, the mode and the tool states. */
var active=null, mode='proposed', lastEnergyMode=null, firstView=true;
function applyScene(s){
  if(!built) return;
  s=s||score();
  var energy=active==='EAc4'||active==='EAc6';
  var out=active==='EAc6'&&state.outage, critOn=out&&state.isl&&s.islOk;
  var night=active==='SSc6'&&state.night;
  var cr=active&&CREDIT[active], focus=new Map(), ghost=false, legend=[], i;
  clearTags();

  meshes.forEach(function(m){ m.visible=m.userData.defVis; m.material=m.userData.base; m.renderOrder=0; });
  for(i=1;i<=3;i++) OV.pv[i].visible=energy&&state.pv>=i;
  var Lb=Math.max(0.0001,state.bat/40);
  OV.bat.visible=energy&&state.bat>0; OV.bat.scale.set(Lb,1,1);
  OV.bat.position.set(OV.batBase.x-Lb/2+3,1.1,OV.batBase.z);
  M.bat.emissive.setHex(critOn?0x2F7A55:0x123826);
  OV.afloors.visible=active==='EAc4'&&state.afloors;
  OV.alarms.visible=OV.buttons.visible=false; if(OV.route) OV.route.visible=false;
  for(var c in OURS){ OURS[c].group.visible=(c===active); }
  if(active&&OURS[active]&&OURS[active].update) OURS[active].update(mode);

  if(energy){
    if(active==='EAc4'&&state.pv<1) byLayer(['05_ROOF_PV::RF_roof_net']).forEach(function(m){ m.visible=true; focus.set(m,M.zone); });
    if(active==='EAc4'&&state.pv<2) byLayer(['05_ROOF_PV::11F_terrace_net']).forEach(function(m){ m.visible=true; focus.set(m,M.zone); });
    if(state.pv>=1) tag('Main roof PV · ≈125 m²',W(15500,4500,52200));
    if(state.pv>=2) tag('11F terrace PV · ≈128 m²',W(30500,4000,45200));
    if(state.pv>=3) tag('Pergola over planting · ≈215 m²',W(17000,12800,47600));
    if(active==='EAc4'&&state.pv===0){ tag('Main roof net area',W(15500,4500,49500),'warm'); tag('11F terrace net area',W(30500,4000,44200),'warm'); }
    if(state.bat>0) tag('Battery · '+state.bat+' kWh',new THREE.Vector3(OV.bat.position.x,3.2,OV.bat.position.z));
    if(OV.afloors.visible) tag('A = 4F + 5F + 6F = 1,840 m²',W(-2000,7000,23500),'warm');
    if(active==='EAc6'&&state.dr&&!out) tag(state.adr?'Demand response, automated · sheds '+fmt(0.1*s.peak)+' kW':'Demand response · Taipower events',W(18000,4000,56000));
    if(out){
      meshes.forEach(function(m){ if(m.visible) m.material=M.dark; });
      if(critOn){ byLayer(['08_EQc3_Accessibility::Lift_lobby','08_EQc3_Accessibility::Lifts']).forEach(function(m){ m.material=M.crit; }); tag('Critical loads on · 3 kW',W(4200,6000,6200),'warm'); }
    }
    legend= active==='EAc4' ? [[0x1F3E58,'PV panels'],[C.accent,'Battery']].concat(state.pv<2?[[0xF29A2E,'Roof area still free for PV']]:[]).concat(state.afloors?[[0x7FC79C,'Floors in “A”']]:[])
      : [[C.accent,'Battery'],[0x1F3E58,'PV panels']].concat(critOn?[[0x9BE0B4,'Critical loads kept on']]:[]);
  } else if(active==='EQc3'){
    ghost=true;
    EQ.forEach(function(st){
      if(!eqOn[st.id]) return;
      var mat=HL(st.col);
      byLayer(st.layers||[]).filter(function(m){ return (!st.only||st.only.indexOf(m.userData.storey)>=0)&&(!st.not||st.not.indexOf(m.userData.storey)<0); }).forEach(function(m){
        m.visible=true;
        if(st.id==='door') focus.set(m, /Frames$/.test(m.userData.layer)?HL(0x1B1B1B):mat);
        else if(!focus.has(m)) focus.set(m,mat);
      });
      (st.storeyLayers||[]).forEach(function(x){ byLayer(x[1],[x[0]]).forEach(function(m){ focus.set(m,mat); }); });
      if(st.extra==='alarms') OV.alarms.visible=true;
      if(st.extra==='buttons') OV.buttons.visible=true;
      if(st.extra==='route'&&OV.route) OV.route.visible=true;
    });
    if(eqOn.alrm) tag('Strobes and sounders in every lift lobby',W(5300,6100,36500),'warm');
    if(eqOn.route) tag('Accessible route · street → ramp → lift',W(3150,-3300,2200));
    if(eqOn.wc) tag(eqOn.wcall?'All-gender restroom on every floor':'All-gender restroom · 5F',W(10900,11250,eqOn.wcall?27500:21800),'warm');
    if(eqOn.tmap) tag('Tactile map',W(7300,7800,1900));
    if(eqOn.lact) tag('Lactation pod · 2F',W(10300,5500,8600),'warm');
    var nL=(host.clientWidth||800)<560?2:6;
    legend=EQJ.filter(function(x){return eqOn[x.id];}).slice(0,nL).map(function(x){return [x.col,x.t];});
    var nOn=EQ.filter(function(x){return eqOn[x.id];}).length; if(nOn>nL) legend.push([0xC5D0CA,'+ '+(nOn-nL)+' more (see panel)']);
  } else if(cr&&cr.focus){
    ghost=true;
    var lay=byLayer(cr.focus), today=mode==='today';
    if(active==='SSc6'){
      lay.forEach(function(m){
        var Ly=m.userData.layer, before=Ly.indexOf('BEFORE_curfew')>=0||Ly.indexOf('Sign_LED')>=0||Ly.indexOf('Sign_spill')>=0, after=Ly.indexOf('AFTER_curfew')>=0;
        m.visible= today ? !after : !before;
        if(!night&&(before||after)) m.visible=false;
        if(m.visible){ var bc=m.userData.base.color, key='g'+bc.getHex()+(night?'n':'d'), glow=night&&!(Ly.indexOf('fixtures')>=0&&Ly.indexOf('lens')<0)?0.9:0.1;
          focus.set(m, hlCache[key]||(hlCache[key]=lam(bc.getHex(),{emissive:bc.clone().multiplyScalar(glow),transparent:m.userData.base.transparent,opacity:m.userData.base.opacity}))); }
      });
      tag(today?'Shop signs lit after hours, spilling light':'Shop signs off after curfew',W(20000,-1500,5200),'warm');
      tag(today?'Interior glow before curfew':'Interiors dimmed after curfew (BEMS)',W(26000,-800,L[7]+1800));
      legend=[[C.warm,'Exterior fixtures'],[today?0xFFF2B0:0x3A4540,today?'Signs lit after hours':'Signs off after curfew'],[today?0xFFE6A0:0x8A7A4A,today?'Window glow':'Windows dimmed']];
    } else if(active==='MRc1'){
      lay.forEach(function(m){ m.visible=true; var part=m.userData.layer.indexOf('Interior_partitions')>=0;
        focus.set(m, today?HL(C.grey):HL(part?0xD9822B:0xC9A58C)); });
      if(!today){ tag('Reused partitions · 6F–10F',W(30000,4000,L[10]+3600),'warm'); tag('Reused ceilings · 6F–9F (schematic)',W(6000,2000,L[9]+3900)); tag('Retained structure + envelope',W(37650,8000,L[3])); }
      else tag('Existing structure, envelope and interiors',W(18500,7600,L[11]+6500));
      legend= today?[[C.grey,'Existing parts that could be reused']]:[[0xC9A58C,'Retained structure and envelope'],[0xD9822B,'Reused partitions 6F–10F'],[0x3F86A8,'Reused ceilings 6F–9F']];
    } else if(active==='EQc2'){
      lay.forEach(function(m){ var Ly=m.userData.layer, extra=/::(PLANT|DR)$/.test(Ly);
        m.visible=!(today&&extra);
        if(m.visible) focus.set(m, /::AREA$/.test(Ly)?fade(C.EQ,0.35):m.userData.base); });
      tag('RA0601 · AI Game Research Center (6F)',W(29000,7000,L[6]+4400),'warm');
      legend=[[C.EQ,'RA0601 (6F)']].concat(today?[]:[[0x4A7230,'Plants and shades added']]);
    } else if(active==='SSc4'){
      lay.forEach(function(m){ m.visible=true; focus.set(m,HL(C.grey)); });
      tag('B2 plant rooms',W(5000,4000,L.B1-800),'warm'); tag('B2 plant rooms',W(30000,5000,L.B1-800),'warm');
      tag('Flood level at street (illustrative)',W(-8000,-12000,1400));
      if(!today) tag('Flood barrier at entrances',W(20000,-700,1700));
      legend=[[today?C.bad:C.SS,today?'Plant rooms at risk':'Plant rooms floodproofed'],[C.flood,'Flood level at street (illustrative)'],[C.grey,'Basement']];
    } else if(active==='WEc2'){
      lay.forEach(function(m){ var plant=m.userData.layer.indexOf('Planting')>=0||m.userData.layer.indexOf('L4_')>=0;
        if(plant&&today){ return; } m.visible=true; if(!plant) m.renderOrder=5; focus.set(m, plant?HL(0x5FAE6E):onTop(today?0x5E9FB0:C.WE)); });
      tag('Restrooms on every floor (positions approximate)',W(10900,11250,L[8]+1500),'warm');
      if(!today) tag('Planting that needs no irrigation',W(17000,12800,L[11]+1200));
      legend=[[today?0x5E9FB0:C.WE,'Restrooms']].concat(today?[]:[[0x5FAE6E,'No-irrigation planting']]);
    } else if(active==='EAc3'){
      lay.forEach(function(m){ m.visible=true; var plant=m.userData.layer.indexOf('Equipment')>=0;
        focus.set(m, plant?HL(C.EA):(today?m.userData.base:HL(0xF1D3B0))); });
      tag('Rooftop plant',W(16000,2400,L.R+3600),'warm');
      tag('Whole envelope: cladding, glazing, louvres',W(37650,7000,L[5]));
      if(!today) tag('≈12% below the LEED target',W(37650,7000,L[3]),'warm');
      legend=[[0xF1D3B0,'Building envelope'],[C.EA,'Rooftop plant']];
    } else if(active==='LTc5'){
      lay.forEach(function(m){ m.visible=true; focus.set(m,HL(C.LT)); });
      tag('Shared TR garage (B2) · 2 chargers + 10 EV-ready bays',W(52500,8000,4500),'warm');
      tag('Bridge to TR',W(39000,2400,L[7]+600));
      legend=today?[[C.LT,'Bridge to the TR Building'],[C.grey,'Parking bays, no EV provision']]:[[C.LT,'Bridge and 2 charging bays'],[0x9DB3D9,'10 EV-ready spaces']];
    } else lay.forEach(function(m){ m.visible=true; focus.set(m,HL(C.EQ)); });
  } else if(active==='LTc3'){
    tag('Bus stop · 160–200 m walk (not to scale)',new THREE.Vector3(-86,12,52),'warm');
    tag('Shops',new THREE.Vector3(30,7.5,34)); tag('Shops',new THREE.Vector3(-34,7.5,26)); tag('Services',new THREE.Vector3(44,7.5,-24));
    if(mode!=='today'){ tag('Possible new place',new THREE.Vector3(-58,7.5,-30)); tag('Possible new place',new THREE.Vector3(20,7.5,64)); }
    tag('IA Building',new THREE.Vector3(0,55,0));
    legend=[[C.LT,'Bus stop (160–200 m walk)'],[0x6F8FC4,'Nearby shops and services']].concat(mode!=='today'?[[C.accent,'Two more nearby places']]:[]);
  }
  if(ghost) meshes.forEach(function(m){ if(m.visible&&!focus.has(m)) m.material=M.ghost; });
  focus.forEach(function(mat,m){ if(!out) m.material=mat; });

  /* SSc4: see through the ground to the basement */
  if(active==='SSc4') byLayer(['01_SITE']).forEach(function(m){ m.material=M.ghost; });

  var bg=out?C.outage:(night?C.night:C.bg);
  scene.background.setHex(bg);
  hemi.intensity=(out||night)?0.35:0.9; sun.intensity=(out||night)?0.1:0.65; fill.intensity=(out||night)?0.08:0.25;

  if(out){
    bannerEl.hidden=false;
    bannerEl.innerHTML= critOn ? '<b>Power cut.</b> PV and the '+state.bat+' kWh battery island the building and keep 3 kW of critical loads on for 72 hours.'
      : '<b>Power cut.</b> The building goes dark. Option 4 needs on-site PV with at least '+CRIT_KWH+' kWh of storage and islanding turned on.';
  } else bannerEl.hidden=true;
  legendEl.innerHTML=legend.map(function(x){return '<span><i style="background:'+hex(x[0])+'"></i>'+esc(x[1])+'</span>';}).join('');
  legendEl.hidden=!legend.length||out;
}

/* EQc3 "Show": turn the strategy on, cut to its floor and fly to it (Minh's logic). */
function showStrategy(id){
  var st=EQ.filter(function(s){return s.id===id;})[0]; if(!st) return;
  eqOn[id]=true; setCut(st.cut||'all'); render();
  if(!built) return;
  var list=byLayer(st.layers||[]).filter(function(m){return m.visible;});
  (st.storeyLayers||[]).forEach(function(x){ list=list.concat(byLayer(x[1],[x[0]])); });
  if(['alrm','way','sym','wcall','risr','nose'].indexOf(id)>=0) return goView({p:[-96,40,46],t:[-10,22,0]});
  if(st.extra==='buttons') return goView({p:[-8,8,6],t:[-16.5,1.5,1.6]});
  if(st.cut==='1F') return goView('lobby');
  if(st.only) list=list.filter(function(m){return st.only.indexOf(m.userData.storey)>=0;});
  if(id==='bio') list=list.filter(function(m){return m.userData.storey==='9F'||m.userData.layer.indexOf('Planting')>=0;});
  var f=frame(list); if(f) goView(f);
}

/* ------------------------------------------------------------ 6. API */
function webgl(){
  try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')));}catch(e){return false;}
}
function mount(container){
  wrapEl=container;
  container.classList.add('ex-viewer');
  container.innerHTML='<div class="ex-gl"></div>'+
    '<div class="ex-loading" data-load><div><p>Loading Minh’s 3D model…</p><div class="ex-prog"><i></i></div><small class="ex-prog-t muted"></small></div></div>'+
    '<div class="ex-toolbar" role="toolbar" aria-label="View controls">'+
    '<button type="button" class="ex-vbtn" data-view="credit">Credit view</button>'+
    '<button type="button" class="ex-vbtn" data-view="overview">Overview</button>'+
    '<button type="button" class="ex-vbtn" data-view="roof">Roof</button>'+
    '<button type="button" class="ex-vbtn" data-view="street">Street</button>'+
    '<label class="ex-vbtn ex-cut"><span>Floors</span><select aria-label="Cut the building above a floor"><option value="all">All</option>'+
    LEVELS.filter(function(l){return l[0]!=='RF';}).map(function(l){return '<option value="'+l[0]+'">Up to '+l[0]+'</option>';}).join('')+'</select></label></div>'+
    '<div class="ex-banner" hidden></div><div class="ex-tags"></div>'+
    '<div class="ex-legend" hidden></div>'+
    '<div class="ex-hint" aria-hidden="true">Drag to orbit · click, then scroll to zoom · model: Minh</div>';
  host=container.querySelector('.ex-gl'); tagsEl=container.querySelector('.ex-tags'); bannerEl=container.querySelector('.ex-banner');
  legendEl=container.querySelector('.ex-legend'); loadEl=container.querySelector('[data-load]'); cutEl=container.querySelector('.ex-cut select');
  container.querySelector('.ex-toolbar').addEventListener('click',function(ev){
    var b=ev.target.closest('[data-view]'); if(!b||!camera) return;
    var v=b.getAttribute('data-view');
    goView(v==='credit'?creditView(active):v);
  });
  cutEl.addEventListener('change',function(){ setCut(cutEl.value); });
  function fail(msg){ container.classList.add('ex-nogl'); loadEl.innerHTML='<div class="ex-fail">'+msg+'</div>'; container.querySelector('.ex-toolbar').hidden=true; return false; }
  if(!THREE||!THREE.OrbitControls||!THREE.GLTFLoader) return fail('The 3D viewer could not load. The credit list and panel still work.');
  if(!webgl()) return fail('This browser or device has WebGL turned off, so the 3D model cannot be shown. The credit list and panel still work.');
  try{ build(); }catch(err){ console.error(err); renderer=null; scene=null; return fail('The 3D viewer could not start on this device. The credit list and panel still work.'); }
  render();
  return true;
}
function highlight(code,md){
  var prev=active;
  active=CREDIT[code]?code:null;
  mode=md==='today'?'today':'proposed';
  if(active==='SSc6'&&prev!=='SSc6') state.night=true;
  if(active==='EAc4'||active==='EAc6'){
    if(mode!==lastEnergyMode){ var pr=PRESETS[mode==='today'?'base':'b']; for(var f in pr) state[f]=pr[f]; lastEnergyMode=mode; }
  }
  if(active==='EQc3'&&eqMode()!==mode) (mode==='today'?eqToday:eqProposed)();
  if(active!=='EAc6') state.outage=false;
  if(prev!==active) setCut(active&&CREDIT[active].cut||'all');
  render();
  if(camera&&(prev!==active||firstView)){ goView(creditView(active),firstView); firstView=false; }
}
function renderPanel(code,el){
  panelRoot=null; panelCode=null;
  var h=panelHTML(code); if(!h||!el) return false;
  el.innerHTML=h; panelRoot=el.firstChild; panelCode=code; bindPanel(panelRoot); render();
  return true;
}
function set(key,val){ state[key]=val; render(); }
function energyMode(){
  if(active==='EQc3') return eqMode();
  var m=presetMatch(); return m==='base'?'today':m==='b'?'proposed':null;
}
function describe(code){ return DESC[code]||''; }
function onChange(fn){ listeners.push(fn); }

return { mount:mount, highlight:highlight, renderPanel:renderPanel, hasTool:function(c){return c==='EAc4'||c==='EAc6'||c==='EQc3';},
  set:set, get:function(k){return state[k];}, energyMode:energyMode, describe:describe, onChange:onChange, score:score };
})();
