// v178 (Session 107): need bubbles — what needs you, on the thing itself.
// 1. on by default, nothing stored; a bubble for every building / corner / district the needs name (v117), none for a need that names no place.
// 2. Los Angeles: one bubble a thing, a number when it carries more needs, a hover text that names the thing, readable (24 px or more).
// 3. a click: one need goes straight to its fix; several open a short list whose GO opens the fix; Esc and a click elsewhere close it; the chosen district stays.
// 4. the switch in ⚠️ Problems: OFF removes them, ON brings them back.
// 5. a painted city: a bubble a building in the chosen district, one bundle for another district.
// 6. above the city: the bubbles of a place are one bubble with their number.
// 7. nothing redraws while nothing changes; a need that is gone takes its bubble with it.
// 8. the map window draws them too; an old save; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];
const hook=pg=>pg.on('pageerror',e=>errs.push(e.message));hook(p);
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
let r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");$("#modal").innerHTML="";pause();save=function(){};contState=()=>({open:1});G.dirty+=9e7;G.cash+=9e7;G.flags_qn=1;
	window.cl178=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}try{unwave117();}catch(e){}};
	window.rd178=()=>{const g=document.querySelector("#bb178");return {n:g?g.querySelectorAll(".bb178").length:0,G:(draw178.G||[]).map(x=>({k:x.k,n:x.L.length,t:x.L[0].it.t})),in:g?(g.closest("#map")?"map":g.closest("#map2")?"map2":"?"):"",
		badge:g?[...g.querySelectorAll(".bm178")].map(x=>+x.textContent):[],title:g&&g.querySelector("title")?g.querySelector("title").textContent:"",px:g&&g.querySelector(".bc178")?g.querySelector(".bc178").getBoundingClientRect().width:0};};
	window.at178=i=>{const e=document.querySelectorAll("#bb178 .bb178")[i];if(!e)return null;const q=e.querySelector(".bc178").getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];};
	const o={st:G.ui.bb178===undefined,on:on178()};const n0=G.own.length;
	["sla","dtla"].forEach((d,i)=>{SPECS.filter(S=>specFits(S,findPlace(d))[0]).filter((S,j,a)=>a.findIndex(x=>x.k===S.k)===j).slice(0,4).forEach(S=>{try{buyBuilding(S.id,d);cl178();}catch(e){}});});G.own.slice(n0).forEach(x=>x.ready=0);
	for(let i=0;i<2;i++){G.t+=1;dayTick(Math.floor(G.t));cl178();}
	showTab("map");setLevel("city");draw178(1);const A=anchors178();o.keys=[...new Set(A.filter(a=>a.u.la).map(a=>a.key))].length;o.all=all117().reduce((s,x)=>s+(x.it||[]).length,0);o.anch=A.length;o.r=rd178();return o;});
T(r.st&&r.on,"1 the bubbles are on by default and nothing is stored");
T(r.r.n>0&&r.r.n===r.keys&&r.r.in==="map","1 Los Angeles: "+r.r.n+" bubbles, one for each of the "+r.keys+" things the needs name");
T(r.anch<r.all,"1 a need that names no place gets no bubble ("+r.anch+" of "+r.all+" items stand on the map)");
T(r.r.G.some(g=>g.n>1)&&r.r.badge.length===r.r.G.filter(g=>g.n>1).length&&r.r.badge.every(n=>n>1),"2 a thing with more needs carries their number: "+r.r.badge.join(", "));
T(r.r.title.length>10&&r.r.px>=24,"2 the hover text names the thing (“"+r.r.title.slice(0,70)+"”) and the bubble is "+Math.round(r.r.px)+" px");
// 3. clicks
let multi=r.r.G.findIndex(g=>g.n>1);await p.evaluate(()=>{selectDistrict("wat",true);});
let xy=await p.evaluate(i=>at178(i),multi);await p.evaluate(()=>{const e=$("#rc112");if(e)e.remove();});await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(300);
r=await p.evaluate(()=>({list:!!document.getElementById("bl178"),rows:document.querySelectorAll("#bl178 .br178").length,sel:G.ui.sel,txt:(document.querySelector("#bl178 .br178 b")||{}).textContent||""}));
T(r.list&&r.rows>1,"3 a click on a bubble with more needs opens the list: "+r.rows+" rows, the first “"+r.txt.slice(0,50)+"”");
T(r.sel==="wat","3 the click chose no other district (still "+r.sel+")");
await p.keyboard.press("Escape");r=await p.evaluate(()=>!document.getElementById("bl178"));T(r,"3 Esc closes the list");
await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(500);await p.mouse.click(300,700);await p.waitForTimeout(200);r=await p.evaluate(()=>!document.getElementById("bl178"));T(r,"3 a click elsewhere closes it");
await p.waitForTimeout(600);multi=await p.evaluate(()=>{draw178(1);return draw178.G.findIndex(g=>g.L.length>1);});xy=await p.evaluate(i=>at178(i),multi);
await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(500);await p.click("#bl178 .br178 .btn62");await p.waitForTimeout(900);
r=await p.evaluate(()=>{const o={list:!!document.getElementById("bl178"),modal:$("#modal").classList.contains("on"),tab:G.ui.tab};cl178();showTab("map");setLevel("city");return o;});
T(!r.list&&(r.modal||r.tab!=="map"),"3 GO in the list opens the fix ("+(r.modal?"the building's file":"the "+r.tab+" page")+")");
r=await p.evaluate(()=>{// leave one building with one need only
	draw178(1);/* one that no other bubble covers: two houses can stand side by side */window.free178=i=>{const q=at178(i),e=document.elementFromPoint(q[0],q[1]),x=e&&e.closest("[data-bb178]");return !!x&&+x.dataset.bb178===i;};const i=(draw178.G||[]).findIndex((g,j)=>g.L.length===1&&free178(j));return {i,n:(draw178.G||[]).length,why:(draw178.G||[]).map(g=>g.L.length).join(",")};});
if(r.i<0){r=await p.evaluate(()=>{const g=draw178.G.find((x,j)=>free178(j))||draw178.G[0];g.L.length=1;draw178.sig="";const keep=g;const _g=groups178;groups178=function(){const L=_g();L.forEach(x=>{if(x.k===keep.k)x.L.length=1;});return L;};draw178(1);const i=draw178.G.findIndex(x=>x.k===keep.k);window.undo178=()=>{groups178=_g;};return {i};});}
xy=await p.evaluate(i=>at178(i),r.i);await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(900);
r=await p.evaluate(()=>{const o={list:!!document.getElementById("bl178"),modal:$("#modal").classList.contains("on"),tab:G.ui.tab};cl178();if(window.undo178)undo178();showTab("map");setLevel("city");draw178(1);return o;});
T(!r.list&&(r.modal||r.tab!=="map"),"3 a click on a bubble with one need goes straight to the fix ("+(r.modal?"the building's file":"the "+r.tab+" page")+")");
// 4. the switch
r=await p.evaluate(()=>{G.ui.dp47=1;fold47();const row0=document.querySelector('#dpanel [data-fb28="prob"]');if(!row0||!row0.getClientRects().length){const f=document.querySelector('#dpanel [data-fo53="filt"] .fh53');if(f)f.click();}openFilter56("prob",true);const row=document.querySelector("#fly28 .bbr178"),bt=document.querySelector("#fly28 [data-bt178]");const o={row:!!row,txt:row?row.textContent.slice(0,80):"",bt:bt?bt.textContent:""};if(bt)bt.click();o.off=rd178().n;o.dbg=[...document.querySelectorAll("#bb178")].map(g=>g.tagName+" in "+(g.parentNode.id||g.parentNode.tagName+"."+g.parentNode.getAttribute("class"))+" up "+((g.closest("svg")||{}).id||"-")+" kids "+g.children.length).join(" ; ");o.st=G.ui.bb178;o.bt2=(document.querySelector("#fly28 [data-bt178]")||{}).textContent;
	const b2=document.querySelector("#fly28 [data-bt178]");if(b2)b2.click();o.on=rd178().n;o.st2=G.ui.bb178;closeFilter56();return o;});
T(r.row&&r.bt==="ON"&&/Need bubbles/.test(r.txt),"4 ⚠️ Problems opens with the switch: “"+r.txt.replace(/\s+/g," ").slice(0,60)+"”");
T(r.off===0&&r.st===0&&r.bt2==="OFF","4 OFF takes every bubble off the map — "+r.off+" "+r.st+" "+r.bt2+" "+r.dbg);
T(r.on>0&&r.st2===1,"4 ON brings them back ("+r.on+")");
// 5. a painted city abroad
r=await p.evaluate(()=>{const C=tree176().find(c=>!c.open&&c.ctry!==USA23&&PC120[c.n]&&PC120[c.n].ctry);window.C178=C;const n0=G.own.length;const hq=SPECS.find(S=>S.grp==="catt"&&specFits(S,findPlace(C.units[0]))[0]);buyBuilding(hq.id,C.units[0]);cl178();
	[C.units[0],C.units[0],C.units[1]].forEach((u,i)=>{const S=SPECS.filter(S=>S.k==="trap"&&specFits(S,findPlace(u))[0])[i%2];if(S){buyBuilding(S.id,u);cl178();}});G.own.slice(n0).forEach(x=>x.ready=0);G.t+=1;dayTick(Math.floor(G.t));cl178();
	showTab("map");enterSD55(C.units[0],C.n);draw28(1);const o={lvl:G.ui.level,sel:G.ui.sdDistrict,r:rd178()};o.traps0=G.own.filter(x=>x.k==="trap"&&x.dist===C.units[0]).length;return o;});
T(r.lvl==="sd"&&r.r.in==="map2"&&r.r.G.filter(g=>/^b:/.test(g.k)).length===r.traps0,"5 a painted city: a bubble for each of the "+r.traps0+" trap houses in the chosen district — "+r.lvl+" "+r.r.in+" "+r.r.G.map(g=>g.k+"×"+g.n).join(", "));
T(r.r.G.some(g=>/^z:/.test(g.k)),"5 the other district's buildings share one bubble: "+r.r.G.filter(g=>/^z:/.test(g.k)).map(g=>g.k+"×"+g.n).join(", "));
// 6. above the city
r=await p.evaluate(()=>{const o={};G.ui.dp47=0;fold47();setLevel("world");draw28(1);o.w=rd178();setLevel("usa");draw28(1);o.u=rd178();o.tot=anchors178().filter(a=>a.u.ctry===USA23).length;return o;});
T(r.w.in==="map2"&&r.w.G.length>=2&&r.w.G.every(g=>/^g:cont:/.test(g.k)),"6 the world: one bubble a continent ("+r.w.in+") — "+r.w.G.map(g=>g.k.slice(7)+"×"+g.n).join(", "));
T(r.u.G.length===1&&r.u.G[0].n===r.tot,"6 the United States: California carries all "+r.tot+" in one bubble");
xy=await p.evaluate(()=>at178(0));await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(400);
r=await p.evaluate(()=>{const o={rows:document.querySelectorAll("#bl178 .br178").length,lvl:G.ui.level};close178();return o;});
T(r.rows>1&&r.lvl==="usa","6 a click on the bundle lists its "+r.rows+" needs and does not drill down");
// 7. idle and change
r=await p.evaluate(()=>{setLevel("city");draw178(1);const g=document.querySelector("#bb178");g.dataset.mark="1";draw178();draw64();const same=document.querySelector("#bb178").dataset.mark==="1";const n=rd178().n;
	const gone=(draw178.G||[]).find(x=>/^b:/.test(x.k)),id=gone.k.slice(2);G.own=G.own.filter(o=>o.id!==id);try{NC64={};}catch(e){}G.t+=1;dayTick(Math.floor(G.t));cl178();showTab("map");setLevel("city");draw28(1);return {same,n,n2:rd178().n,still:(draw178.G||[]).some(x=>x.k===gone.k)};});
T(r.same,"7 nothing is redrawn while nothing changes");
T(!r.still&&r.n2<r.n,"7 a building that is gone takes its bubble with it ("+r.n+" → "+r.n2+")");
// 8. the map window, an old save, the tabs
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);hook(mw);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof draw178==='function');await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{G.ui.bb178=1;setLevel("city");draw28(1);draw178(1);const g=document.querySelector("#bb178");return {mw:!!MAPWIN,n:g?g.querySelectorAll(".bb178").length:0};});
T(r.mw&&r.n>0,"8 the map window draws the bubbles ("+r.n+")");
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.ui.bb178;try{const U=upgrade(S)||S;return {ok:1,v:U.ui.bb178===undefined};}catch(e){return {ok:0,e:String(e)};}});
T(r.ok===1&&r.v,"8 a save from before v178 upgrades by itself");
r=await p.evaluate(()=>{const o=[];for(const t of TABS.map(t=>t.id||t[0]||t)){try{showTab(t);}catch(e){o.push(t+": "+e.message);}}const left=!!document.querySelector("#map #bb178 .bb178");showTab("map");return {o,left};});
T(r.o.length===0&&errs.length===0,"8 no errors on any tab"+(errs.length?" — "+errs.slice(0,3).join(" | "):"")+(r.o.length?" — "+r.o.join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
