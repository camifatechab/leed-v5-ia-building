/* =====================================================================
   IA Building interactive 3D model + EAc4 / EAc6 scoring  (used by explore.html, demo)

   ORIGINAL WORK: Minh, "IA Building Energy Model" (credits EAc4 Renewable Energy and
   EAc6 Grid Interactive), https://lycongminh197.github.io/ia-energy-model
   Reused with Minh's permission. The massing (Box / Extrude geometry, mm coordinates from
   the completion drawings), the EAc4 / EAc6 numbers, presets, scoring and panel logic are his.

   Adapted for the class site (Dec 2026):
   - local three.js r128 (assets/vendor), no CDN; site palette (greens / neutral greys);
   - wrapped in an API (window.IAModel) instead of a full page;
   - panel ids replaced by data-mm="..." attributes so the controls can be drawn inside our page;
   - section 5 ("credit overlays") is ours: highlights for the other 9 class credits.

   TO SWAP IN MINH'S UPDATED HTML: replace sections 1 (data), 2 (scoring), 3 (panel) and 4 (scene)
   with his new code, keeping the data-mm hooks and the names used by sections 5–6
   (scene, camera, controls, mats, floorMeshes, pvGroups, battery, tags, prism, P, goView, VIEWS).

   API (section 6):
     IAModel.mount(container)          -> true if the 3D viewer started, false otherwise (message shown)
     IAModel.highlight(code, mode)     -> select a credit ("EAc4" ...) or null; mode "today" | "proposed"
     IAModel.renderPanel(code, el)     -> draws Minh's EAc4 / EAc6 controls into el; false for other credits
     IAModel.set(key, value)           -> "night" (SSc6 day/night)
     IAModel.energyMode()              -> "today" (Baseline) | "proposed" (B) | null (custom) for EAc4/EAc6
     IAModel.describe(code)            -> one-line "what the model shows" text
     IAModel.onChange(fn)              -> called after any control changes the scenario
   ===================================================================== */
window.IAModel = (function () {
"use strict";

/* ------------------------------------------------------------ 1. DATA (Minh) */
var A_M2 = 1840.3;                       // 4F + 5F + 6F (massing model)
var GFA = 7158.31;                       // published total floor area
var KWP_PER_M2 = 0.1575, YIELD = 1005;   // assumptions (see notes)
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

/* ------------------------------------------------------------ 3. PANEL (Minh's controls, drawn into our page) */
var panelRoot=null, panelCode=null, listeners=[];
function fmt(n,d){return n.toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});}
function E(id){return panelRoot?panelRoot.querySelector('[data-mm="'+id+'"]'):null;}
function T(id,v){var e=E(id); if(e) e.textContent=v;}
function H(id,v){var e=E(id); if(e) e.innerHTML=v;}
function pressed(group,val){ if(!panelRoot) return; panelRoot.querySelectorAll('[data-mm-group="'+group+'"]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-v')===String(val)));}); }

function chip(group,v,label){return '<button type="button" class="mm-chip" data-mm-group="'+group+'" data-v="'+v+'" aria-pressed="false">'+label+'</button>';}
function sw(key,title,help,extra){return '<div class="mm-row"><div class="mm-txt"><b>'+title+'</b><span class="mm-help">'+help+'</span>'+(extra||'')+'</div><button type="button" class="mm-switch" role="switch" data-mm-switch="'+key+'" aria-checked="false" aria-label="'+title.replace(/<[^>]+>/g,'')+'"></button></div>';}
var ENERGY_FIELD='<div class="mm-field"><div class="mm-label">Building energy use</div><div class="mm-chips" role="group" aria-label="Energy use case">'+chip('energy','low','Low · 566 MWh/yr')+chip('energy','high','High · 1,131 MWh/yr')+'</div><p class="mm-help">Low: average of Taiwan universities (79 kWh/m²·yr). High: Taiwan office average (158 kWh/m²·yr).</p></div>';
var PRESET_FIELD='<div class="mm-field"><div class="mm-label">Start from a strategy</div><div class="mm-chips" role="group" aria-label="Strategy presets">'+chip('preset','base','Baseline')+chip('preset','a','A · On-site max')+chip('preset','b','B · Recommended')+'</div></div>';
var NOTES='<details class="mm-notes"><summary>How Minh\'s numbers work</summary><p>A = 4F + 5F + 6F = 1,840 m², so 2 Tier 1 points need 39.8 kWp. PV: 0.1575 kWp per m² of roof and 1,005 kWh per kWp per year (Taipei, 2025). Peak demand assumes a 0.35 load factor: 184 kW (low) or 369 kW (high). The battery 72-hour check is conservative and assumes no sun.</p><p>Teaching estimates on a massing model, not a LEED submission. Panels are drawn schematically.</p><p>Sources: U.S. Green Building Council (2026), EAc4 pp. 319–335, EAc6 pp. 349–356; Taiwan Power Company (n.d.-a, n.d.-c); Wang (2016); Chang et al. (2025); Hsiao Li-Jen Architect &amp; Associates (2019).</p></details>';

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
  return '';
}

function render(){
  var s=score(), p=s.p;
  var maxT2=Math.max(0,Math.floor(100-p+0.999)); if(state.t2>maxT2) state.t2=maxT2;
  var maxT3=Math.max(0,Math.ceil(100-p-state.t2)); if(state.t3>maxT3) state.t3=maxT3;
  s=score();
  if(panelRoot){
    var r2=panelRoot.querySelector('[data-mm-range="t2"]'), r3=panelRoot.querySelector('[data-mm-range="t3"]'), rb=panelRoot.querySelector('[data-mm-range="bat"]');
    if(r2){r2.max=maxT2; r2.value=state.t2;} if(r3){r3.max=maxT3; r3.value=state.t3;} if(rb) rb.value=state.bat;
    T('o-t2',state.t2+'%'); T('o-t3',state.t3+'%'); T('o-bat',state.bat+' kWh');
    pressed('energy',state.energy); pressed('pv',state.pv); pressed('preset',presetMatch()||'');
    panelRoot.querySelectorAll('[data-mm-switch]').forEach(function(b){b.setAttribute('aria-checked',String(!!state[b.getAttribute('data-mm-switch')]));});

    T('s-kwp',fmt(s.kwp,1)); T('s-mwh',fmt(s.kwp*YIELD/1000,1)); T('s-pct',fmt(p,1)+'%');
    T('t1pts',s.t1+(s.t1===1?' pt':' pts'));
    var h;
    if(state.pv===0) h='No on-site generation. Target for 2 points: '+fmt(REQ2,1)+' kWp (A × 21.6 W/m²).';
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
  applyScene(s);
  listeners.forEach(function(fn){ try{fn();}catch(e){console.error(e);} });
}

function bindPanel(root){
  root.addEventListener('click',function(ev){
    var b=ev.target.closest('[data-mm-group],[data-mm-switch]'); if(!b||!root.contains(b)) return;
    var g=b.getAttribute('data-mm-group');
    if(g==='energy') state.energy=b.getAttribute('data-v');
    else if(g==='pv') state.pv=+b.getAttribute('data-v');
    else if(g==='preset'){ var pr=PRESETS[b.getAttribute('data-v')]; for(var f in pr) state[f]=pr[f]; }
    else if(b.hasAttribute('data-mm-switch')){ var n=b.getAttribute('data-mm-switch'); state[n]=!state[n]; }
    render();
  });
  root.addEventListener('input',function(ev){
    var n=ev.target.getAttribute && ev.target.getAttribute('data-mm-range'); if(!n) return;
    state[n]=+ev.target.value; render();
  });
}

/* ------------------------------------------------------------ 4. SCENE (Minh's massing, restyled) */
var THREE=window.THREE, host, wrapEl, tagsEl, bannerEl, legendEl, scene, camera, renderer, controls, hemi, sun, canopyLight;
var mats={}, floorMeshes=[], pvGroups=[], battery, batteryEdge, coreMesh, tags=[], viewAnim=null, ground, tankMeshes=[], plantMeshes=[];
var CX=18.5, CY=7.6;
function P(x,y){return [x/1000-CX, y/1000-CY];}
function $q(sel){return wrapEl.querySelector(sel);}

function shapeFrom(pts,holes){
  var s=new THREE.Shape();
  pts.forEach(function(p,i){var q=P(p[0],p[1]); if(i)s.lineTo(q[0],q[1]); else s.moveTo(q[0],q[1]);});
  (holes||[]).forEach(function(h){var path=new THREE.Path(); h.forEach(function(p,i){var q=P(p[0],p[1]); if(i)path.lineTo(q[0],q[1]); else path.moveTo(q[0],q[1]);}); s.holes.push(path);});
  return s;
}
/* opts.parent added (ours) so overlays can live in their own groups */
function prism(pts,z0,z1,mat,opts){
  opts=opts||{}; var parent=opts.parent||scene;
  var g=new THREE.ExtrudeGeometry(shapeFrom(pts,opts.holes),{depth:(z1-z0)/1000,bevelEnabled:false});
  g.rotateX(-Math.PI/2); g.translate(0,z0/1000,0);
  var m=new THREE.Mesh(g,mat); parent.add(m);
  if(opts.edges!==false){var e=new THREE.LineSegments(new THREE.EdgesGeometry(g,25),opts.edgeMat||mats.edge); parent.add(e); m.userData.edge=e;}
  return m;
}
function wallRing(pts,t,z0,z1,mat){
  for(var i=0;i<pts.length;i++){
    var a=P(pts[i][0],pts[i][1]), b=P(pts[(i+1)%pts.length][0],pts[(i+1)%pts.length][1]);
    var dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy);
    var m=new THREE.Mesh(new THREE.BoxGeometry(L,(z1-z0)/1000,t/1000),mat);
    m.position.set((a[0]+b[0])/2,(z0+z1)/2000,-(a[1]+b[1])/2);
    m.rotation.y=Math.atan2(dy,dx);
    scene.add(m);
  }
}
function inPoly(x,y,pts){var c=false;for(var i=0,j=pts.length-1;i<pts.length;j=i++){var xi=pts[i][0],yi=pts[i][1],xj=pts[j][0],yj=pts[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;}

function panelGroup(zone,holes,z,label,withPosts){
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
  var geo=new THREE.BoxGeometry(mw/1000,0.05,mh/1000);
  var inst=new THREE.InstancedMesh(geo,mats.pv,list.length), m4=new THREE.Matrix4(), q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0.17,0,0)), sc=new THREE.Vector3(1,1,1);
  list.forEach(function(c,i){var p=P(c[0],c[1]); m4.compose(new THREE.Vector3(p[0],z/1000+0.35,-p[1]),q,sc); inst.setMatrixAt(i,m4);});
  grp.add(inst);
  if(withPosts){
    var pg=new THREE.BoxGeometry(0.15,(z-43300)/1000,0.15);
    holesPosts(withPosts).forEach(function(pt){var p=P(pt[0],pt[1]); var m=new THREE.Mesh(pg,mats.post); m.position.set(p[0],(z+43300)/2000,-p[1]); grp.add(m);});
  }
  scene.add(grp); grp.userData.count=list.length; return grp;
}
function holesPosts(rects){
  var pts=[]; rects.forEach(function(r){var xs=r.map(function(p){return p[0];}),ys=r.map(function(p){return p[1];});var a=Math.min.apply(null,xs),b=Math.max.apply(null,xs),c=Math.min.apply(null,ys),d=Math.max.apply(null,ys);
    for(var x=a;x<=b+1;x+=(b-a)/Math.max(1,Math.round((b-a)/5000))){pts.push([x,c]);pts.push([x,d]);}}); return pts;
}
function tag(text,x,y,z,cls){var el=document.createElement('div'); el.className='ex-tag'+(cls?' '+cls:''); el.textContent=text; el.hidden=true; tagsEl.appendChild(el); var t={el:el,pos:new THREE.Vector3(x,y,z),show:false}; tags.push(t); return t;}

/* Palette: site greens / neutral greys (Minh's original used orange, slate and mauve). */
var C = { bg:0xEEF3EF, night:0x16211C, outage:0x1F2A25, ground:0xDFE8E1, edge:0x8FA39A, accent:0x2F6B4F, accentSoft:0x7FBF98,
  LT:0x43629A, SS:0x4A7230, WE:0x1F7386, EA:0xB45309, MR:0x6B4A3A, EQ:0x7C4C99, bad:0xA33A2B, flood:0x2F5596, warm:0xFFD98A };

function build(){
  scene=new THREE.Scene();
  scene.background=new THREE.Color(C.bg);
  scene.fog=new THREE.Fog(C.bg,170,340);
  camera=new THREE.PerspectiveCamera(35,1,0.5,1200);
  renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  host.innerHTML=''; host.appendChild(renderer.domElement);
  controls=new THREE.OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true; controls.dampingFactor=0.08; controls.maxPolarAngle=Math.PI*0.495; controls.minDistance=12; controls.maxDistance=320;
  /* Site pattern (hero3d.js): the wheel scrolls the page until the visitor clicks the model. */
  controls.enableZoom=false;
  host.addEventListener('pointerdown',function(){controls.enableZoom=true;});
  host.addEventListener('pointerleave',function(){controls.enableZoom=false;});
  controls.addEventListener('start',function(){viewAnim=null;});

  hemi=new THREE.HemisphereLight(0xFFFFFF,0xB8C4BC,0.85); scene.add(hemi);
  sun=new THREE.DirectionalLight(0xFFF4E2,0.6); sun.position.set(-25,90,85); scene.add(sun);
  canopyLight=new THREE.PointLight(C.warm,0,26,1.6); scene.add(canopyLight);

  function lam(c){return new THREE.MeshLambertMaterial({color:c});}
  mats.floor=lam(0xF7F8F6);
  mats.floorA=lam(0x9ED3B2);
  mats.dark=lam(0x2E3A35);
  mats.core=lam(0xE2E8E4);
  mats.coreOn=new THREE.MeshBasicMaterial({color:C.accentSoft});
  mats.slab=lam(0xFFFFFF);
  mats.screen=new THREE.MeshLambertMaterial({color:0xFFFFFF,transparent:true,opacity:0.6});
  mats.ground=new THREE.MeshBasicMaterial({color:C.ground});
  mats.plant=lam(0xA9CFAE);
  mats.tank=lam(0xFFFFFF);
  mats.pv=new THREE.MeshLambertMaterial({color:0x22433A,emissive:0x0E241D});
  mats.post=lam(0x8FA39A);
  mats.bat=new THREE.MeshLambertMaterial({color:C.accent,emissive:0x123826});
  mats.bridge=lam(0xFFFFFF);
  mats.edge=new THREE.LineBasicMaterial({color:C.edge});
  mats.edgeA=new THREE.LineBasicMaterial({color:C.accent});
  mats.edgeDark=new THREE.LineBasicMaterial({color:0x4A5A52});

  var W=-650,S=-700,E=37650,E5=29200,TX=1830,TY=8830;
  function full(N){return [[W,S],[E,S],[E,N],[TX,N],[TX,TY],[W,TY]];}
  var F2=[[W,S],[E5,S],[E5,15500],[TX,15500],[TX,TY],[W,TY]];
  var F3=[[W,S],[E5,S],[E5,5600],[E,5600],[E,15500],[TX,15500],[TX,TY],[W,TY]];
  var F4=full(15500), F5=full(15900);
  var F7=[[W,S],[E5,S],[E5,3200],[E,3200],[E,15900],[TX,15900],[TX,TY],[W,TY]];
  var F8=[[W,S],[E5,S],[E5,2700],[E,2700],[E,15900],[TX,15900],[TX,TY],[W,TY]];
  var F9=[[W,S],[E,S],[E,15900],[32600,15900],[32600,14600],[11700,14600],[11700,11500],[8060,11500],[8060,15900],[TX,15900],[TX,TY],[W,TY]];
  var F10=[[W,S],[E,S],[E,15900],[11700,15900],[11700,11500],[8060,11500],[8060,15900],[TX,15900],[TX,TY],[W,TY]];
  var F11=[[W,S],[23400,S],[23400,8860],[W,8860]];
  var STB=[[33400,8000],[37800,8000],[37800,16000],[33400,16000]];
  var RTS=[[W,S],[8090,S],[8090,3390],[7900,3390],[7900,6370],[6330,6370],[6330,8860],[W,8860]];
  var G1_CORE=[[W,-500],[9170,-500],[9170,8730],[W,8730]];
  var G1_STC=[[5410,8920],[9950,8920],[9950,14870],[5410,14870]];
  var G1_SHOP=[[11900,200],[29250,200],[29250,13150],[28260,13150],[28260,14560],[25070,14560],[25070,13150],[11900,13150]];
  var BAS=[[-890,-400],[37460,-400],[37460,15360],[5070,15360],[5070,14000],[-890,14000]];
  var GRD=[[-2100,-4650],[43000,-11080],[43000,19000],[-2100,19000]];
  GEO={BAS:BAS,RTS:RTS,STB:STB,F5:F5,T11:null,P1:null,P2:null};

  ground=prism(GRD,-200,0,mats.ground,{edgeMat:mats.edge});
  var SL=[[500,BAS],[5700,F2],[9900,F3],[14100,F4],[18300,F5],[22500,F5],[26700,F5],[30800,F7],[34900,F5],[39000,F10],[43000,F5],[48300,F11]];
  SL.forEach(function(s){prism(s[1],s[0]-200,s[0],mats.slab,{edgeMat:mats.edge});});
  prism([[6620,15500],[20860,15500],[20860,16850],[6620,16850]],13900,14100,mats.slab);

  coreMesh=prism(G1_CORE,500,5500,mats.core);
  floorMeshes.push({m:coreMesh,a:false,core:true,crit:true,level:1});
  floorMeshes.push({m:prism(G1_STC,500,5500,mats.floor),a:false,level:1});
  floorMeshes.push({m:prism(G1_SHOP,500,5500,mats.floor),a:false,level:1});
  var FL=[[5700,9700,F2,false],[9900,13900,F3,false],[14100,18100,F4,true],[18300,22300,F5,true],[22500,26500,F5,true],[26700,30600,F7,false],[30800,34700,F8,false],[34900,38800,F9,false],[39000,42800,F10,false],[43000,48050,F11,false]];
  FL.forEach(function(f,i){floorMeshes.push({m:prism(f[2],f[0],f[1],mats.floor),a:f[3],level:i+2});});
  floorMeshes.push({m:prism(STB,43000,45700,mats.core),a:false,core:true,level:12,roofCore:true});
  floorMeshes.push({m:prism(RTS,48300,50900,mats.core),a:false,core:true,level:12,roofCore:true});
  prism(STB,45700,45900,mats.slab); prism(RTS,50900,51100,mats.slab);
  wallRing(F5,200,43000,44200,mats.screen);
  wallRing(F11,150,48300,51100,mats.screen);

  var TANK_L=[[13700,920],[18900,920],[18900,4000],[13700,4000]], TANK_S=[[9440,920],[12640,920],[12640,2080],[9440,2080]];
  tankMeshes.push(prism(TANK_L,48300,50300,mats.tank), prism(TANK_S,48300,49800,mats.tank));
  var P1=[[2310,10630],[32540,10630],[32540,15070],[2310,15070]], P2=[[25300,220],[36720,220],[36720,7300],[25300,7300]];
  plantMeshes.push(prism(P1,43000,43300,mats.plant,{edges:false}), prism(P2,43000,43300,mats.plant,{edges:false}));
  GEO.P1=P1; GEO.P2=P2;

  var XB=40200;
  [14100,18300,22500,26700,30800,34900,39000].forEach(function(z){prism([[E,1300],[XB,1300],[XB,3500],[E,3500]],z-200,z,mats.bridge);});
  prism([[29200,4400],[36900,1200],[XB,1200],[XB,3000],[36900,3000],[29200,5600]],9700,9900,mats.bridge);

  var RFN=[[8090,S+150],[23250,S+150],[23250,8710],[6330,8710],[6330,6370],[7900,6370],[7900,3390],[8090,3390]];
  var T11=[[23400,S+200],[E-200,S+200],[E-200,8000],[33400,8000],[33400,15700],[TX+200,15700],[TX+200,8860],[23400,8860]];
  GEO.RFN=RFN; GEO.T11=T11;
  pvGroups[1]=panelGroup(RFN,[TANK_L,TANK_S],48300,'Main roof',null);
  pvGroups[2]=panelGroup(T11,[P1,P2],43000,'Terrace',null);
  pvGroups[3]=new THREE.Group(); scene.add(pvGroups[3]);
  var pg1=panelGroup(P1,[],46000,'Pergola',[P1]), pg2=panelGroup(P2,[],46000,'Pergola',[P2]);
  scene.remove(pg1); scene.remove(pg2); pvGroups[3].add(pg1); pvGroups[3].add(pg2);

  battery=new THREE.Mesh(new THREE.BoxGeometry(1,2.2,1.4),mats.bat); scene.add(battery);
  batteryEdge=new THREE.LineSegments(new THREE.EdgesGeometry(battery.geometry),mats.edgeA); battery.add(batteryEdge);
  var bp=P(31000,-3200); battery.userData.base=[bp[0],-bp[1]];

  var q=P(15500,4500); tags.rf=tag('Main roof · ≈125 m²',q[0],52.2,-q[1]);
  q=P(30500,4000); tags.ter=tag('11F terrace · ≈128 m²',q[0],45.2,-q[1]);
  q=P(17000,12800); tags.per=tag('Pergola over planting · ≈215 m²',q[0],47.6,-q[1]);
  tags.bat=tag('Battery',0,0,0);
  q=P(-650,7000); tags.a=tag('A = 4F + 5F + 6F = 1,840 m²',q[0]-1,23.5,-q[1],'warm');
  q=P(4200,4000); tags.crit=tag('Critical loads on · 3 kW',q[0],6.2,-q[1],'warm');

  buildOverlays();

  var ro=new ResizeObserver(resize); ro.observe(host); resize();
  goView('overview',true);
  animate();
}
var GEO={};

function resize(){
  var w=host.clientWidth||1, h=host.clientHeight||1;
  renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
}
var VIEWS={
  overview:{p:[78,62,96],t:[0,22,0]},
  roof:{p:[24,98,52],t:[0,44,0]},
  street:{p:[38,5,52],t:[0,20,0]}
};
function goView(v,instant){
  var V=typeof v==='string'?VIEWS[v]:v; if(!V||!camera) return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w=host.clientWidth||1, h=host.clientHeight||1, k=Math.min(1.9,Math.max(w<560?1.35:1, 1.35*h/w)); /* ours: back off in tall viewers */
  var to=new THREE.Vector3(V.t[0],V.t[1],V.t[2]), from=new THREE.Vector3(V.p[0],V.p[1],V.p[2]).sub(to).multiplyScalar(k).add(to);
  if(instant||reduce){viewAnim=null;camera.position.copy(from);controls.target.copy(to);controls.update();return;}
  viewAnim={t0:performance.now(),p0:camera.position.clone(),q0:controls.target.clone(),p1:from,q1:to};
}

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
    if(!t.show){t.el.hidden=true;return;}
    v.copy(t.pos).project(camera);
    if(v.z>1||v.x<-1.1||v.x>1.1||v.y<-1.1||v.y>1.1){t.el.hidden=true;return;}
    t.el.hidden=false; t.el.style.left=((v.x+1)/2*w)+'px'; t.el.style.top=((1-v.y)/2*h-6)+'px';
  });
}

/* ------------------------------------------------------------ 5. CREDIT OVERLAYS (ours, for the other class credits)
   Positions are read off the massing and the class brief (IA_Model_Credit_Brief); they are schematic,
   not surveyed. Each overlay: group (shown only for its credit), view, text, legend, floors(f) style,
   update(mode) for Today / Proposed. */
var DESC={
  EAc4:'Roof PV zones from the class brief: main roof ≈125 m², 11F terrace ≈128 m², pergola over the terrace planting ≈215 m². Use Minh’s controls below; Today = Baseline, Proposed = strategy B.',
  EAc6:'The 150 kWh battery beside the building and Taipower demand response. Turn on “Simulate a power cut” to see what stays on.',
  MRc1:'Proposed: keep 88% of the structure and facade (brown outline), reuse interior partitions on 6F–10F (orange) and ceilings on 6F–9F (blue). Today shows the existing interior in grey.',
  EQc2:'One room was studied: RA0601, AI Game Research Center on 6F (293 m², position approximate). Proposed adds operable shades, plants and desk fans.',
  EQc3:'Inclusive and biophilic spaces from the brief: the 1F entrance ramp, the 9F balcony, the 11F planted terrace and the stair/lift core. Proposed adds an all-gender restroom on each floor and contrast strips at stairs.',
  SSc6:'Night view of the outdoor lighting: the 1F breezeway canopy, the 1F retail sign strip and lit upper-floor windows. Proposed = retrofit: shielded fixtures, sign off after curfew, windows dimmed.',
  SSc4:'The basement (B1–B2) with its plant rooms, under a translucent flood level at the street. Today they are at risk (red); Proposed floodproofs them (green) with a barrier at street level.',
  LTc3:'Location credit: no building work. Markers show the bus stop (about 300 m away, drawn closer than scale) and nearby shops and services. Proposed adds the two extra nearby places that could add a point.',
  LTc5:'EV charging is planned in the shared TR Building garage (B2), next door across the bridge: 2 charging bays and 10 EV-ready spaces. Bays are drawn at grade so they can be seen.',
  WEc2:'Restrooms and the services core on every floor (position approximate). Proposed: lower-flow toilets, urinals and taps, plus terrace planting that needs no irrigation.',
  EAc3:'Energy efficiency covers the whole building: the envelope (all floors and facades) and the rooftop plant. Proposed: about 12% below the LEED target with efficient equipment and plug-load control.'
};
var OV={}, active=null, mode='proposed', lastEnergyMode=null, built=false, firstView=true;
var L={B2:-7600,B1:-3800,1:500,2:5700,3:9900,4:14100,5:18300,6:22500,7:26700,8:30800,9:34900,10:39000,11:43000,R:48300};

function lam(c,o){var m=new THREE.MeshLambertMaterial({color:c}); if(o!=null){m.transparent=true;m.opacity=o;m.depthWrite=false;} return m;}
function basic(c,o){var m=new THREE.MeshBasicMaterial({color:c}); if(o!=null){m.transparent=true;m.opacity=o;m.depthWrite=false;} return m;}
function lineM(c,o){var m=new THREE.LineBasicMaterial({color:c}); if(o!=null){m.transparent=true;m.opacity=o;} return m;}
function rect(x0,y0,x1,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];}
function box(g,x0,y0,x1,y1,z0,z1,mat,edge){return prism(rect(x0,y0,x1,y1),z0,z1,mat,{parent:g,edges:!!edge,edgeMat:edge});}
function hex(c){return '#'+('000000'+c.toString(16)).slice(-6);}
function ctag(code,text,xmm,ymm,zmm,cls,onlyMode){var q=P(xmm,ymm); var t=tag(text,q[0],zmm/1000,-q[1],cls); t.credit=code; t.mode=onlyMode||null; return t;}
function pin(g,x,z,h,color,r){ /* scene units */
  var m=lam(color); var post=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.18,h,8),m); post.position.set(x,h/2,z); g.add(post);
  var head=new THREE.Mesh(new THREE.SphereGeometry(r||1.1,16,12),m); head.position.set(x,h,z); g.add(head);
  var foot=new THREE.Mesh(new THREE.CircleGeometry((r||1.1)*1.6,24),basic(color,0.25)); foot.rotation.x=-Math.PI/2; foot.position.set(x,0.03,z); g.add(foot);
  return {post:post,head:head,mat:m};
}
function setMat(list,mat){list.forEach(function(m){m.material=mat;});}

function buildOverlays(){
  var ghost=lam(0xFFFFFF,0.16), ghostEdge=lineM(0x9FB0A6,0.55), greenPlant=lam(0x5FAE6E);
  function G(code,cfg){var g=new THREE.Group(); g.visible=false; scene.add(g); cfg.group=g; OV[code]=cfg; return g;}
  var g, i, m;

  /* --- EAc4 / EAc6: Minh's own objects (PV, battery); overlays only add views and legend */
  G('EAc4',{view:{p:[30,96,60],t:[2,44,0]}, text:DESC.EAc4,
    legend:[[0x22433A,'PV panels'],[0xA9CFAE,'Planting'],[0x9ED3B2,'Floors in “A” (toggle)']]});
  var zone=lam(C.accentSoft,0.35), zoneEdge=lineM(C.accent);
  prism(GEO.RFN,48300,48360,zone,{parent:OV.EAc4.group,edgeMat:zoneEdge});
  prism(GEO.T11,43000,43060,zone,{parent:OV.EAc4.group,edgeMat:zoneEdge,holes:[GEO.P1,GEO.P2]});
  G('EAc6',{view:{p:[58,22,68],t:[8,10,4]}, text:DESC.EAc6,
    legend:[[C.accent,'Battery'],[C.accentSoft,'Critical loads (power cut)']]});

  /* --- MRc1: retained structure + enclosure; reused partitions 6F–10F and ceilings 6F–9F */
  g=G('MRc1',{view:{p:[62,46,74],t:[2,26,0]}, text:DESC.MRc1,
    legend:function(md){return md==='today'?[[0xB9C2BD,'Existing partitions and ceilings']]:[[0xC9A58C,'Retained structure and enclosure'],[0xD9822B,'Reused partitions 6F–10F'],[0x3F86A8,'Reused ceilings 6F–9F']];}});
  var retained=lam(0xE9D8CB,0.38), retainedEdge=lineM(C.MR), plainGhost=lam(0xFFFFFF,0.22);
  var partMat=lam(0xD9822B), ceilMat=lam(0x3F86A8,0.75), greyMat=lam(0xB9C2BD), greyCeil=lam(0xB9C2BD,0.6);
  var parts=[], ceils=[];
  [6,7,8,9,10].forEach(function(lv){
    var z0=L[lv], z1=z0+3400;
    [6000,12000,18000,24000,30000].forEach(function(x){parts.push(box(g,x-80,0,x+80,7800,z0,z1,partMat));});
    parts.push(box(g,2500,7800,34500,7960,z0,z1,partMat));
    if(lv<=9) ceils.push(box(g,2400,-300,36800,7500,z1+150,z1+250,ceilMat));
  });
  OV.MRc1.floors=function(f){ return mode==='today'?[plainGhost,ghostEdge]:[retained,retainedEdge]; };
  OV.MRc1.update=function(md){ setMat(parts,md==='today'?greyMat:partMat); setMat(ceils,md==='today'?greyCeil:ceilMat); };
  ctag('MRc1','Reused partitions · 6F–10F',30000,4000,L[10]+3600,'','proposed');
  ctag('MRc1','Reused ceilings · 6F–9F',6000,2000,L[9]+3900,'','proposed');
  ctag('MRc1','Retained structure + facade (88%)',37650,8000,L[3],'','proposed');
  ctag('MRc1','Existing building: structure, facade, interiors',18500,7600,L[11]+6500,'','today');

  /* --- EQc2: one room on 6F (RA0601) */
  g=G('EQc2',{view:{p:[58,38,62],t:[10,24,2]}, text:DESC.EQc2,
    legend:function(md){return md==='today'?[[C.EQ,'RA0601 (6F)']]:[[C.EQ,'RA0601 (6F)'],[0x4A7230,'Plants'],[0xD9C6E6,'Operable shades']];}});
  box(g,20600,-500,37400,15600,L[6]+20,L[6]+3900,lam(C.EQ,0.55),lineM(C.EQ));
  var extras=new THREE.Group(); g.add(extras);
  var plantM=lam(0x4A7230);
  [[23000,2000],[27000,12000],[33000,3000],[35500,13000],[29000,6500],[22500,11000]].forEach(function(p){
    var q=P(p[0],p[1]); m=new THREE.Mesh(new THREE.ConeGeometry(0.55,1.4,10),plantM); m.position.set(q[0],L[6]/1000+0.75,-q[1]); extras.add(m);
  });
  for(i=0;i<6;i++) box(extras,20800,-820,37200,-760,L[6]+600+i*520,L[6]+760+i*520,lam(0xD9C6E6));
  var eqEdge6=lineM(C.EQ); OV.EQc2.floors=function(f){ return f.level===6?[ghost,eqEdge6]:null; };
  OV.EQc2.update=function(md){ extras.visible=md!=='today'; };
  ctag('EQc2','RA0601 · AI Game Research Center (6F)',29000,7000,L[6]+4400,'warm');

  /* --- EQc3: entrance ramp, 9F balcony, 11F terrace, stair/lift core */
  g=G('EQc3',{view:{p:[-58,58,78],t:[2,22,0]}, text:DESC.EQc3,
    legend:function(md){var l=[[C.EQ,'Ramp, balcony, core'],[0x5FAE6E,'11F terrace planting']]; if(md!=='today') l.push([0xE7B416,'All-gender restrooms']); return l;}});
  var eqM=lam(C.EQ,0.6), eqE=lineM(C.EQ);
  var ramp=box(g,2000,-3300,9000,-900,0,450,lam(C.EQ),eqE); ramp.rotation.x=0;
  box(g,11700,14600,32600,15900,L[9],L[9]+1100,eqM,eqE);
  box(g,1000,3400,6200,8600,L[1],L[R()]+2600,lam(C.EQ,0.3),eqE);
  prism(GEO.T11,43000,43080,lam(0x5FAE6E,0.5),{parent:g,edgeMat:lineM(0x2F6B4F),holes:[GEO.P1,GEO.P2]});
  var rr=new THREE.Group(); g.add(rr);
  [1,2,3,4,5,6,7,8,9,10,11].forEach(function(lv){ box(rr,6300,4200,8000,6300,L[lv]+100,L[lv]+2600,lam(0xE7B416)); });
  OV.EQc3.floors=function(f){ return f.roofCore?null:[ghost,ghostEdge]; };
  OV.EQc3.update=function(md){ rr.visible=md!=='today'; setMat(plantMeshes,greenPlant); };
  ctag('EQc3','1F entrance ramp',5500,-2600,900,'warm');
  ctag('EQc3','9F balcony',22000,15300,L[9]+1500,'warm');
  ctag('EQc3','11F terrace (planted)',30000,4000,L[11]+900,'warm');
  ctag('EQc3','Stair + lift core',3600,6000,L[R()]+3400,'warm');
  ctag('EQc3','All-gender restroom, each floor',7200,5200,L[5]+2800,'','proposed');

  /* --- SSc6: night lighting; retrofit (Proposed) turns the sign off after curfew and dims windows */
  g=G('SSc6',{view:{p:[34,12,96],t:[4,14,0]}, text:DESC.SSc6,
    legend:function(md){return [[C.warm,'Canopy lights (shielded)'],[md==='today'?0xFFF2B0:0x3A4540,md==='today'?'Retail sign (on all night)':'Retail sign (off after curfew)'],[md==='today'?0xFFE6A0:0x8A7A4A,md==='today'?'Lit windows':'Windows dimmed']];}});
  var canopyM=basic(0xCFD6D2), signM=basic(0xFFF2B0), winM=basic(0xFFE6A0), shieldM=lam(0x55615B);
  var canopy=box(g,9300,-2200,11800,14000,4700,4900,canopyM,lineM(0x55615B));
  box(g,9300,-2200,11800,-2050,4500,4900,shieldM);
  var sign=box(g,12500,-900,28500,-760,4000,4700,signM);
  var wins=[];
  [[4,4000],[4,21000],[6,9000],[6,26000],[7,15000],[7,33000],[9,5000],[9,20000],[10,28000],[8,11000]].forEach(function(w){
    wins.push(box(g,w[1],-790,w[1]+3200,-740,L[w[0]]+900,L[w[0]]+2700,winM));
  });
  var q=P(10550,6000); canopyLight.position.set(q[0],4.2,-q[1]);
  OV.SSc6.update=function(md){
    var on=state.night, retro=md!=='today';
    canopyM.color.setHex(on?C.warm:0xCFD6D2);
    signM.color.setHex(!on?0xD5DBD7:(retro?0x3A4540:0xFFF2B0));
    winM.color.setHex(!on?0xC9D3DA:(retro?0x8A7A4A:0xFFE6A0));
    canopyLight.intensity=on?1.4:0;
  };
  ctag('SSc6','1F breezeway canopy',10550,-1500,7600,'warm');
  ctag('SSc6','1F retail sign',24000,-900,4200,'');
  ctag('SSc6','Upper-floor windows',26000,-800,L[6]+3600,'');

  /* --- SSc4: basement plant rooms + flood plane at street level */
  g=G('SSc4',{view:{p:[66,24,86],t:[4,2,0]}, text:DESC.SSc4,
    legend:function(md){return [[md==='today'?C.bad:C.SS,md==='today'?'Plant rooms at risk':'Plant rooms floodproofed'],[C.flood,'Flood level at street (illustrative)'],[0xB9C2BD,'Basement B1–B2']];}});
  prism(GEO.BAS,L.B2,-250,lam(0xB9C2BD,0.3),{parent:g,edgeMat:lineM(0x6E7C75)});
  box(g,-890,-400,37460,14000,L.B1-200,L.B1,lam(0xB9C2BD,0.25),lineM(0x6E7C75,0.6));
  var plantRoomM=lam(C.bad,0.85), plantEdge=lineM(C.bad);
  var pr1=box(g,0,0,10000,8000,L.B2+50,L.B1-300,plantRoomM,plantEdge);
  var pr2=box(g,25000,500,36500,9500,L.B2+50,L.B1-300,plantRoomM,plantEdge);
  var flood=new THREE.Mesh(new THREE.PlaneGeometry(130,110),basic(C.flood,0.28)); flood.rotation.x=-Math.PI/2; flood.position.set(0,0.6,0); g.add(flood);
  var barrier=new THREE.Group(); g.add(barrier);
  prism(GEO.BAS,0,1000,lam(C.SS,0.45),{parent:barrier,edgeMat:lineM(C.SS)});
  OV.SSc4.update=function(md){ var ok=md!=='today'; plantRoomM.color.setHex(ok?C.SS:C.bad); plantEdge.color.setHex(ok?C.SS:C.bad); barrier.visible=ok; };
  var ghost1=lam(0xF7F8F6,0.35); OV.SSc4.floors=function(f){ return f.level===1?[ghost1,ghostEdge]:null; };
  ctag('SSc4','B2 plant rooms',5000,4000,L.B1-800,'warm');
  ctag('SSc4','B2 plant rooms',30000,5000,L.B1-800,'warm');
  ctag('SSc4','Flood level at street (illustrative)',-8000,-12000,1400,'');
  ctag('SSc4','Flood barrier at entrances',20000,-700,1700,'','proposed');

  /* --- LTc3: bus stop (~300 m) and nearby shops */
  g=G('LTc3',{view:{p:[60,120,165],t:[-18,0,14]}, text:DESC.LTc3,
    legend:function(md){var l=[[C.LT,'Bus stop (~300 m)'],[0x6F8FC4,'Nearby shops and services']]; if(md!=='today') l.push([C.accent,'Two more nearby places']); return l;}});
  var disc=new THREE.Mesh(new THREE.CircleGeometry(130,64),basic(0xE6EDE8)); disc.rotation.x=-Math.PI/2; disc.position.y=-0.3; g.add(disc);
  var ring=new THREE.Mesh(new THREE.RingGeometry(99.4,100,96),basic(C.LT,0.5)); ring.rotation.x=-Math.PI/2; ring.position.y=0.02; g.add(ring);
  pin(g,-86,52,9,C.LT,2);
  var path=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2,0.08,10),new THREE.Vector3(-30,0.08,30),new THREE.Vector3(-86,0.08,52)]);
  var pl=new THREE.Line(path,new THREE.LineDashedMaterial({color:C.LT,dashSize:2,gapSize:1.4})); pl.computeLineDistances(); g.add(pl);
  var shops=[[30,34],[-34,26],[44,-24],[-12,-38],[58,8]];
  shops.forEach(function(s){pin(g,s[0],s[1],5,0x6F8FC4,1.1);});
  var more=new THREE.Group(); g.add(more);
  pin(more,-58,-30,5,C.accent,1.1); pin(more,20,64,5,C.accent,1.1);
  OV.LTc3.update=function(md){ more.visible=md!=='today'; };
  OV.LTc3.fog=[400,800];
  (function(){var t=tag('Bus stop · about 300 m (not to scale)',-86,12,52,'warm'); t.credit='LTc3';
    t=tag('Shops',30,7.5,34,''); t.credit='LTc3'; t=tag('Shops',-34,7.5,26,''); t.credit='LTc3'; t=tag('Services',44,7.5,-24,''); t.credit='LTc3';
    t=tag('Possible new place',-58,7.5,-30,''); t.credit='LTc3'; t.mode='proposed'; t=tag('Possible new place',20,7.5,64,''); t.credit='LTc3'; t.mode='proposed';
    t=tag('IA Building',0,55,0,''); t.credit='LTc3'; })();

  /* --- LTc5: shared TR garage (B2) east of the building, across the bridge */
  g=G('LTc5',{view:{p:[96,50,86],t:[26,8,4]}, text:DESC.LTc5,
    legend:function(md){return md==='today'?[[0xB9C2BD,'Parking bays, no EV provision']]:[[C.LT,'2 charging bays'],[0x9DB3D9,'10 EV-ready spaces']];}});
  box(g,41000,-2500,64000,18000,0,30000,lam(0xDCE3DF,0.22),lineM(0x7E8C85,0.7));
  box(g,41500,-2000,63500,17500,30,90,basic(0xCED6D1),lineM(0x7E8C85));
  var bays=[];
  for(i=0;i<12;i++){
    var bx=43000+(i%6)*2900, by=i<6?1000:9500;
    bays.push(box(g,bx,by,bx+2500,by+5000,90,140,lam(0xB9C2BD),lineM(0x55615B)));
  }
  var chargers=new THREE.Group(); g.add(chargers);
  [0,1].forEach(function(j){ box(chargers,43000+j*2900+1000,500,43000+j*2900+1500,900,90,1600,lam(C.LT)); });
  var bayCh=lam(C.LT), bayReady=lam(0x9DB3D9), bayGrey=lam(0xB9C2BD);
  OV.LTc5.update=function(md){ bays.forEach(function(b,j){ b.material= md==='today'?bayGrey:(j<2?bayCh:bayReady); }); chargers.visible=md!=='today'; };
  ctag('LTc5','Shared TR garage (B2) · 2 chargers + 10 EV-ready bays',52500,8000,4500,'warm');
  ctag('LTc5','TR Building',52500,8000,31500,'');
  ctag('LTc5','Bridge to TR',39000,2400,L[7]+600,'');

  /* --- WEc2: restrooms / services core */
  g=G('WEc2',{view:{p:[-50,42,62],t:[-8,22,0]}, text:DESC.WEc2,
    legend:function(md){var l=[[md==='today'?0x8FB7C0:C.WE,'Restrooms / services core']]; if(md!=='today') l.push([0x5FAE6E,'No-irrigation planting']); return l;}});
  var wcM=lam(C.WE,0.8), wcs=[];
  [1,2,3,4,5,6,7,8,9,10,11].forEach(function(lv){ wcs.push(box(g,-500,200,4200,3300,L[lv]+100,L[lv]+3000,wcM,lineM(C.WE))); });
  box(g,4200,600,5600,2900,L[1],L[11]+3000,lam(C.WE,0.35),lineM(C.WE));
  OV.WEc2.floors=function(f){ return f.roofCore?null:[ghost,ghostEdge]; };
  OV.WEc2.update=function(md){ wcM.color.setHex(md==='today'?0x8FB7C0:C.WE); if(md!=='today') setMat(plantMeshes,greenPlant); };
  ctag('WEc2','Restrooms + services core (each floor)',1800,1700,L[11]+4200,'warm');
  ctag('WEc2','Terrace planting, no irrigation',17000,12800,L[11]+1200,'','proposed');

  /* --- EAc3: whole envelope + rooftop plant */
  g=G('EAc3',{view:{p:[70,66,90],t:[0,24,0]}, text:DESC.EAc3,
    legend:function(md){return [[0xF1D3B0,'Building envelope'],[C.EA,'Rooftop plant']];}});
  var envM=lam(0xF6E3CC), envEdge=lineM(C.EA), plantRoofM=lam(C.EA);
  OV.EAc3.floors=function(f){ return f.roofCore?[plantRoofM,envEdge]:[mode==='today'?mats.floor:envM,envEdge]; };
  OV.EAc3.update=function(md){ setMat(tankMeshes,plantRoofM); };
  ctag('EAc3','Rooftop plant',16000,2400,L.R+3600,'warm');
  ctag('EAc3','Whole envelope',37650,7000,L[5],'');
  ctag('EAc3','≈12% below the LEED target',37650,7000,L[3],'warm','proposed');

  built=true;
}
function R(){return 11;} /* top occupied floor, used for core heights */

/* Everything that depends on the selected credit, the mode and Minh's state. */
function applyScene(s){
  if(!scene||!built) return;
  s=s||score();
  var energy=active==='EAc4'||active==='EAc6';
  var out=active==='EAc6'&&state.outage;
  var night=active==='SSc6'&&state.night;
  var ov=active&&OV[active];
  var critOn=out&&state.isl&&s.islOk;

  setMat(tankMeshes,mats.tank); setMat(plantMeshes,mats.plant);
  for(var c in OV) OV[c].group.visible=(c===active);
  if(ov&&ov.update) ov.update(mode);

  floorMeshes.forEach(function(f){
    var m=f.core?mats.core:mats.floor, ed=mats.edge;
    if(active==='EAc4'&&state.afloors&&f.a){m=mats.floorA;ed=mats.edgeA;}
    var st=ov&&ov.floors?ov.floors(f):null;
    if(st){m=st[0]||m;ed=st[1]||ed;}
    if(out){ m=(f.crit&&critOn)?mats.coreOn:mats.dark; ed=mats.edgeDark; }
    f.m.material=m; if(f.m.userData.edge) f.m.userData.edge.material=ed;
  });

  for(var i=1;i<=3;i++) pvGroups[i].visible=energy&&state.pv>=i;
  var Lb=Math.max(0.0001,state.bat/40);
  battery.visible=energy&&state.bat>0;
  battery.scale.set(Lb,1,1);
  battery.position.set(battery.userData.base[0]-Lb/2+3,1.1,battery.userData.base[1]);
  mats.bat.emissive.setHex(critOn?0x2F7A55:0x123826);

  var bg=out?C.outage:(night?C.night:C.bg);
  scene.background.setHex(bg); scene.fog.color.setHex(bg);
  var fog=(ov&&ov.fog)||[170,340]; scene.fog.near=fog[0]; scene.fog.far=fog[1];
  mats.ground.color.setHex(out?0x2A3A33:(night?0x26332D:C.ground));
  var see=active==='SSc4';
  mats.ground.transparent=see; mats.ground.opacity=see?0.35:1; mats.ground.depthWrite=!see; mats.ground.needsUpdate=true;
  hemi.intensity=(out||night)?0.28:0.85; sun.intensity=(out||night)?0.08:0.6;
  if(active!=='SSc6') canopyLight.intensity=0;

  tags.rf.show=energy&&state.pv>=1; tags.ter.show=energy&&state.pv>=2; tags.per.show=energy&&state.pv>=3;
  if(active==='EAc4'&&state.pv===0){tags.rf.show=tags.ter.show=true;}
  tags.bat.show=energy&&state.bat>0; tags.bat.el.textContent='Battery · '+state.bat+' kWh';
  tags.bat.pos.set(battery.position.x,3.2,battery.position.z);
  tags.a.show=active==='EAc4'&&state.afloors; tags.crit.show=critOn;
  tags.forEach(function(t){ if(t.credit) t.show=(t.credit===active)&&(!t.mode||t.mode===mode); });

  if(out){
    bannerEl.hidden=false;
    bannerEl.innerHTML= critOn ? '<b>Power cut.</b> PV and the '+state.bat+' kWh battery island the building and keep 3 kW of critical loads on for 72 hours.'
      : '<b>Power cut.</b> The building goes dark. Option 4 needs on-site PV with at least '+CRIT_KWH+' kWh of storage and islanding turned on.';
  } else bannerEl.hidden=true;
  renderLegend();
}
function renderLegend(){
  if(!legendEl) return;
  var ov=active&&OV[active], l=ov&&ov.legend;
  if(typeof l==='function') l=l(mode);
  legendEl.innerHTML=(l||[]).map(function(x){return '<span><i style="background:'+hex(x[0])+'"></i>'+x[1]+'</span>';}).join('');
  legendEl.hidden=!(l&&l.length);
}

/* ------------------------------------------------------------ 6. API */
function webgl(){
  try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')));}catch(e){return false;}
}
function mount(container){
  wrapEl=container;
  container.classList.add('ex-viewer');
  container.innerHTML='<div class="ex-gl"><div class="ex-loading">Loading the 3D model…</div></div>'+
    '<div class="ex-toolbar" role="toolbar" aria-label="View controls">'+
    '<button type="button" class="ex-vbtn" data-view="credit">Credit view</button>'+
    '<button type="button" class="ex-vbtn" data-view="overview">Overview</button>'+
    '<button type="button" class="ex-vbtn" data-view="roof">Roof</button>'+
    '<button type="button" class="ex-vbtn" data-view="street">Street</button></div>'+
    '<div class="ex-banner" hidden></div><div class="ex-tags"></div>'+
    '<div class="ex-legend" hidden></div>'+
    '<div class="ex-hint" aria-hidden="true">Drag to orbit · click, then scroll to zoom · model: Minh</div>';
  host=$q('.ex-gl'); tagsEl=$q('.ex-tags'); bannerEl=$q('.ex-banner'); legendEl=$q('.ex-legend');
  container.querySelector('.ex-toolbar').addEventListener('click',function(ev){
    var b=ev.target.closest('[data-view]'); if(!b||!camera) return;
    var v=b.getAttribute('data-view');
    if(v==='credit') goView(active&&OV[active]?OV[active].view:'overview'); else goView(v);
  });
  function fail(msg){ container.classList.add('ex-nogl'); host.innerHTML='<div class="ex-loading ex-fail">'+msg+'</div>'; container.querySelector('.ex-toolbar').hidden=true; return false; }
  if(!THREE||!THREE.OrbitControls) return fail('The 3D viewer could not load. The credit list and panel still work.');
  if(!webgl()) return fail('This browser or device has WebGL turned off, so the 3D model cannot be shown. The credit list and panel still work.');
  try{ build(); }catch(err){ console.error(err); renderer=null; scene=null; return fail('The 3D viewer could not start on this device. The credit list and panel still work.'); }
  render();
  return true;
}
function highlight(code,md){
  var prev=active;
  active=OV[code]||code==='EAc4'||code==='EAc6'?code:null;
  mode=md==='today'?'today':'proposed';
  if(active==='SSc6'&&prev!=='SSc6') state.night=true;
  if(active==='EAc4'||active==='EAc6'){
    if(mode!==lastEnergyMode){ var pr=PRESETS[mode==='today'?'base':'b']; for(var f in pr) state[f]=pr[f]; lastEnergyMode=mode; }
  }
  if(active!=='EAc6') state.outage=false;
  render();
  if(camera&&(prev!==active||firstView)){ goView(active&&OV[active]?OV[active].view:'overview',firstView); firstView=false; }
}
function renderPanel(code,el){
  panelRoot=null; panelCode=null;
  var h=panelHTML(code); if(!h||!el) return false;
  el.innerHTML=h; panelRoot=el.firstChild; panelCode=code; bindPanel(panelRoot); render();
  return true;
}
function set(key,val){ state[key]=val; render(); }
function energyMode(){ var m=presetMatch(); return m==='base'?'today':m==='b'?'proposed':null; }
function describe(code){ return DESC[code]||''; }
function onChange(fn){ listeners.push(fn); }

return { mount:mount, highlight:highlight, renderPanel:renderPanel, set:set, get:function(k){return state[k];},
  energyMode:energyMode, describe:describe, onChange:onChange, score:score };
})();
