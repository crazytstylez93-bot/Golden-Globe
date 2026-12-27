// v179 (Session 108): buildings show their state — lit, dark, smoke, a truck, tape.
// 1. on by default, nothing stored; a mark for every building pin on the Los Angeles map.
// 2. the states: dark (a trap house with no corner, nobody at work), lit (a corner that sells), smoke over a working lab, a truck at a warehouse with goods on the road, a ring while built, tape when shut.
// 3. the moments: 🎀 just opened, 📦 a fresh batch, 🚧 shut — and no mark on a building where nothing happened.
// 4. the marks take no click (the pin under them opens its file); a moment's mark does, and opens the file.
// 5. the switch in 🏭 Operations.
// 6. a painted city: the pins of the chosen district carry their state.
// 7. nothing is redrawn while nothing changes; when the hit is over the tape goes; a hidden pin has no mark.
// 8. the map window; an old save; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];
const hook=pg=>pg.on('pageerror',e=>errs.push(e.message));hook(p);
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
let r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");$("#modal").innerHTML="";pause();save=function(){};contState=()=>({open:1});G.dirty+=9e7;G.cash+=9e7;G.flags_qn=1;G.ui.bb178=0;
	window.cl179=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}try{unwave117();}catch(e){}};
	window.rd179=()=>{const g=document.querySelectorAll("#st179");const o={groups:g.length,n:0,by:{}};if(g[0]){o.in=g[0].closest("#map")?"map":g[0].closest("#map2")?"map2":"?";g[0].querySelectorAll(".st179").forEach(e=>{o.n++;o.by[e.dataset.st179]={cls:e.getAttribute("class").replace("st179 s-",""),smoke:e.querySelectorAll(".smk179").length,truck:e.querySelectorAll(".trk179").length,lit:e.querySelectorAll(".lit179").length,dark:e.querySelectorAll(".drk179").length,ring:e.querySelectorAll(".scf179").length,tape:e.querySelectorAll(".tpy179").length,mo:(e.querySelector(".mo179 text")||{}).textContent||"",ti:(e.querySelector(".mo179 title")||{}).textContent||""};});}return o;};
	const o={st:G.ui.st179===undefined,on:on179()};const n0=G.own.length;
	["sla","dtla"].forEach(d=>{SPECS.filter(S=>specFits(S,findPlace(d))[0]).filter((S,j,a)=>a.findIndex(x=>x.k===S.k)===j).forEach(S=>{try{buyBuilding(S.id,d);cl179();}catch(e){}});});G.own.slice(n0).forEach(x=>x.ready=0);
	G.t+=1;dayTick(Math.floor(G.t));cl179();showTab("map");setLevel("city");draw28(1);drawSpots();
	o.pins=document.querySelectorAll("#gSpots .loc[data-home]").length;o.ownPins=[...document.querySelectorAll("#gSpots .loc[data-home]")].filter(n=>G.own.some(x=>x.id===n.dataset.home&&x.x!=null)).length;o.r=rd179();o.kinds=[...new Set(G.own.map(x=>x.k))];
	const trap=G.own.find(x=>x.k==="trap");o.trap=trap.id;o.trapSt=state179(trap);return o;});
T(r.st&&r.on,"1 the living buildings are on by default and nothing is stored");
T(r.r.groups===1&&r.r.in==="map"&&r.r.n===r.ownPins&&r.r.n>3,"1 Los Angeles: a mark for each of the "+r.ownPins+" building pins ("+r.kinds.join(", ")+")");
T(r.trapSt.s==="dark"&&/no corner/.test(r.trapSt.why)&&r.r.by[r.trap].dark===1&&r.r.by[r.trap].lit===0,"2 a trap house with no corner is dark: “"+r.trapSt.why+"”");
r=await p.evaluate(()=>{const o={},by=k=>G.own.filter(x=>x.k===k&&x.x!=null);const traps=by("trap"),lab=by("lab")[0],wh=by("wh")[0],fr=by("front")[0],safe=by("safe")[0],hq=by("hq")[0];window.B179={lab:lab&&lab.id,wh:wh&&wh.id,fr:fr&&fr.id,safe:safe&&safe.id,hq:hq&&hq.id,t0:traps[0].id,t1:traps[1]&&traps[1].id};
	v130Fix().mig=1;const N=[0,1,2,3,4].map(j=>"Lit Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});startLine(traps[0].id,"coke",0,0,N);cl179();adopt24();const cr=G.sc24.crews.find(c=>c.trap===traps[0].id);cr.sup25=1;o.lit=state179(traps[0]);cr.sup25=0;o.dry=state179(traps[0]);cr.sup25=1;
	o.labIdle=lab?state179(lab):null;const _s=stat28;window.S179=_s;stat28=function(x){return x&&(x.id===B179.lab||x.id===B179.wh)?"work":_s.apply(this,arguments);};o.labWork=state179(lab);o.wh0=state179(wh);
	v173Fix().tr.push({id:"t179",f:wh.id,t:lab.id,c:"na",p:"coke",kg:5,d0:G.t,d1:G.t+9});o.wh1=state179(wh);
	if(traps[1]){traps[1].ready=G.t+6;o.build=state179(traps[1]);}safe.hit91=G.t+4;o.shut=state179(safe);
	fr.ready=G.t-.5;o.fresh=state179(fr);hist(lab.id,"Cooked 12 kg of Cocaine.");o.batch=state179(lab);o.hq=state179(hq);
	draw28(1);drawSpots();draw179(1);o.r=rd179();return o;});
const B=await p.evaluate(()=>B179);
T(r.lit.s==="work"&&r.dry.s==="dark"&&/nothing to sell/.test(r.dry.why)&&r.r.by[B.t0].lit===1,"2 a trap house whose corner sells is lit; with a dry corner it is dark (“"+r.dry.why+"”)");
T(r.labIdle&&r.labIdle.s==="dark"&&r.labWork.x==="smoke"&&r.r.by[B.lab].smoke===3,"2 an idle lab is dark; a working lab smokes (3 puffs)");
T(r.wh0.x===""&&r.wh1.x==="truck"&&r.r.by[B.wh].truck===1,"2 a warehouse shows its truck only while goods are on the road");
T((!B.t1||(r.build.s==="build"&&r.r.by[B.t1].ring===1))&&r.shut.s==="shut"&&r.r.by[B.safe].tape===1,"2 a building being built has its ring, a building shut after a hit its tape (“"+r.shut.why+"”)");
T(r.r.by[B.fr].mo==="🎀"&&r.r.by[B.lab].mo==="📦"&&r.r.by[B.safe].mo==="🚧","3 the moments: 🎀 on the front that just opened, 📦 on the lab with a fresh batch, 🚧 on the shut safe house — "+JSON.stringify([r.fresh,r.batch,r.r.by[B.fr],r.r.by[B.lab]]).slice(0,500));
T(r.hq.mo===null&&r.r.by[B.hq].mo===""&&r.r.by[B.fr].ti.length>15,"3 no mark where nothing happened; a mark says what it is (“"+r.r.by[B.fr].ti.slice(0,70)+"”)");
// 4. clicks
const ctr=sel=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];},sel);
await p.evaluate(()=>{const e=$("#rc112");if(e)e.remove();});let xy=await ctr(`#st179 [data-st179="${B.t0}"] .lit179`);await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(600);
r=await p.evaluate(()=>{const o={modal:$("#modal").classList.contains("on"),txt:$("#modal").textContent.slice(0,200)};cl179();return o;});
T(r.modal,"4 a click on a lit building goes through the mark to the pin: its file opens");
xy=await ctr(`#st179 [data-mo179="${B.fr}"] circle`);await p.evaluate(()=>{const e=$("#rc112");if(e)e.remove();/* v260: the opening story's receipt may still lie over the map */selectDistrict("wat",true);});await p.waitForTimeout(500);xy=await ctr(`#st179 [data-mo179="${B.fr}"] circle`);await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(600);
r=await p.evaluate(()=>{const o={modal:$("#modal").classList.contains("on"),sel:G.ui.sel};cl179();return o;});
T(r.modal&&r.sel==="wat","4 a click on the 🎀 mark opens the building's file and chooses no other district");
// 5. the switch
r=await p.evaluate(()=>{G.ui.dp47=1;fold47();const row0=document.querySelector('#dpanel [data-fb28="ops"]');if(!row0||!row0.getClientRects().length){const f=document.querySelector('#dpanel [data-fo53="filt"] .fh53');if(f)f.click();}openFilter56("ops",true);
	const row=document.querySelector("#fly28 .str179"),bt=document.querySelector("#fly28 [data-bt179]");const o={row:!!row,txt:row?row.textContent.replace(/\s+/g," ").slice(0,90):"",bt:bt?bt.textContent:""};if(bt)bt.click();o.off=rd179().groups;o.st=G.ui.st179;
	const b2=document.querySelector("#fly28 [data-bt179]");o.bt2=b2?b2.textContent:"";if(b2)b2.click();o.on=rd179().n;o.st2=G.ui.st179;closeFilter56();G.ui.dp47=0;fold47();return o;});
T(r.row&&r.bt==="ON"&&/Living buildings/.test(r.txt)&&/lit/.test(r.txt),"5 🏭 Operations opens with the switch: “"+r.txt+"”");
T(r.off===0&&r.st===0&&r.bt2==="OFF"&&r.on>3&&r.st2===1,"5 OFF takes the marks away, ON brings them back ("+r.on+")");
// 6. a painted city
r=await p.evaluate(()=>{const C=tree176().find(c=>!c.open&&c.ctry!==USA23&&PC120[c.n]&&PC120[c.n].ctry),n0=G.own.length;const hq=SPECS.find(S=>S.grp==="catt"&&specFits(S,findPlace(C.units[0]))[0]);buyBuilding(hq.id,C.units[0]);cl179();
	const S=SPECS.find(S=>S.k==="trap"&&specFits(S,findPlace(C.units[0]))[0]);buyBuilding(S.id,C.units[0]);cl179();G.own.slice(n0).forEach(x=>x.ready=0);showTab("map");enterSD55(C.units[0],C.n);draw28(1);
	const o={lvl:G.ui.level,r:rd179(),pins:document.querySelectorAll('#sdPins55 .sd-pin55[data-sd-action^="file|"]').length,trap:G.own[G.own.length-1].id};return o;});
T(r.lvl==="sd"&&r.r.in==="map2"&&r.r.n===r.pins&&r.pins>=2&&r.r.by[r.trap].dark===1,"6 a painted city: the "+r.pins+" pins of the chosen district carry their state (the new trap house is dark)");
// 7. idle, the day, the filters
r=await p.evaluate(()=>{setLevel("city");draw28(1);drawSpots();const g=document.querySelector("#st179");g.dataset.mark="1";draw179();drawSpots();draw28c();const same=document.querySelector("#st179").dataset.mark==="1";
	const safe=G.own.find(x=>x.id===B179.safe);safe.hit91=G.t-1;drawSpots();const tape=rd179().by[B179.safe];
	const F=F28();const was=F.emp.on;F.emp.on=0;F.ops.on=0;apply28();const hid={pins:document.querySelectorAll("#gSpots .loc[data-home]").length,n:rd179().n,g:rd179().groups};F.emp.on=was;F.ops.on=1;apply28();const back=rd179().n;return {same,tape,hid,back};});
T(r.same,"7 nothing is redrawn while nothing changes");
T(r.tape.tape===0&&r.tape.mo==="","7 when the hit is over the tape and its mark are gone");
T(r.hid.n<r.back&&r.hid.n<=r.hid.pins,"7 a pin the filters hide carries no mark ("+r.hid.pins+" pins, "+r.hid.n+" marks; back on: "+r.back+")");
// 8. the map window, an old save, the tabs
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);hook(mw);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof draw179==='function');await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{G.ui.st179=1;setLevel("city");draw28(1);drawSpots();const g=document.querySelector("#st179");return {mw:!!MAPWIN,n:g?g.querySelectorAll(".st179").length:0};});
T(r.mw&&r.n>3,"8 the map window draws the states ("+r.n+")");
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.ui.st179;try{const U=upgrade(S)||S;return {ok:1,v:U.ui.st179===undefined};}catch(e){return {ok:0,e:String(e)};}});
T(r.ok===1&&r.v,"8 a save from before v179 upgrades by itself");
r=await p.evaluate(()=>{stat28=S179;const o=[];for(const t of TABS.map(t=>t.id||t[0]||t)){try{showTab(t);}catch(e){o.push(t+": "+e.message);}}showTab("map");return o;});
T(r.length===0&&errs.length===0,"8 no errors on any tab"+(errs.length?" — "+errs.slice(0,3).join(" | "):"")+(r.length?" — "+r.join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
