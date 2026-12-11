/* v43: fleet, parking & places — parking spaces, the Fleet popup (buy / owned), provider groups, the picker, raw cargo overseas, the street risk,
   the buy window's parking, the building file's Parking row, Nonna's Cuts on the map, the Plan / Host calendar, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{show59=function(){};}catch(e){}celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e7;G.rep.respect=60;G.rep.fear=40;G.rep.image=40;G.flags_qn=1;landRights=()=>true;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const close=()=>p.evaluate(()=>{$("#modal").classList.remove("on");});
/* 0. state and buildings */
r=await p.evaluate(()=>{const mk=(k,d,s)=>{const S=SPECS.find(x=>x.k===k&&(!s||x.s===s)&&(k!=="farm"||specFits(x,findPlace(d))[0]));if(!S)return null;const n=(G.own||[]).length;buyBuilding(S.id,d);const o=G.own[G.own.length-1];if(G.own.length===n)return null;o.ready=0;return o;};
	const wh=mk("wh","wilm")||mk("wh","sla"),trap=mk("trap","sla")||mk("trap","watts"),lab=mk("lab","ela")||mk("lab","sla"),farm=mk("farm","mx_sinaloa")||mk("farm","mx_michoacan")||mk("farm","cu_country");if(lab)lab.make="gr";
	return {v43:!!G.v43,wh:wh&&wh.id,whd:wh&&wh.dist,trap:trap&&trap.id,lab:lab&&lab.id,farm:farm&&farm.id,farmd:farm&&farm.dist};});
console.log(JSON.stringify(r));ok(r.v43&&r.wh&&r.trap&&r.lab&&r.farm,"G.v43 and a warehouse, trap house, lab and a farm abroad");const B=r;
/* 1. parking: spaces per building, street spaces, add a garage */
r=await p.evaluate(B=>{const w=bld43(B.wh),t=bld43(B.trap),f=bld43(B.farm);const sw=spots43(w),st=spots43(t),sf=spots43(f);const c0=v10Cap(t).car;
	ACT43.pk(B.trap,"gar");const pend=G.v43.pend.length;for(let i=0;i<8;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");
	return {w:Object.fromEntries(Object.entries(sw).map(([k,v])=>[k,v.cap])),t:Object.fromEntries(Object.entries(st).map(([k,v])=>[k,v.cap])),air:sf.air.cap,dockT:canAdd43(t,"dock"),airT:canAdd43(t,"air"),pend,after:extra43(t).gar||0,c0,c1:v10Cap(t).car};},B);
console.log(JSON.stringify(r));ok(r.t.street>0&&r.w.yard>0&&r.air>0,"street spaces on a trap house, a yard on the warehouse, an airstrip on the farm");ok(!r.dockT&&!r.airT,"no dock or airstrip on a city trap house");
ok(r.pend===1&&r.after===1&&r.c1===r.c0+1,"＋ garage: ordered, built after 7 days, one more car space");
/* 2. the BUY popup: start building, receiver, travel, crew; BUY */
r=await p.evaluate(B=>{fleetPop43("v:box12",{g:B.wh});const m=$("#modal");const pop=m.querySelector(".fp43");if(!pop)return {err:"no popup"};const o={boxes:m.querySelectorAll(".bx43").length,spots:m.querySelectorAll(".sb43").length};
	const s=m.querySelector("#to43");s.value=B.trap;s.onchange();o.trip=/Trips a month/.test(m.innerText)&&/Moves a month/.test(m.innerText);o.auto=!!m.querySelector("#au43");const n=G.fleet.length;m.querySelector("#go43").click();
	const f=G.fleet[G.fleet.length-1];return Object.assign(o,{bought:G.fleet.length===n+1,to:f.to43,g:f.g,crew:f.crew.length,link:bld43(B.wh).to,fid:f.id});},B);
console.log(JSON.stringify(r));ok(r.boxes===4&&r.spots>=1,"the buy popup: vehicle · start building with its spaces · receiver · crew");ok(r.trip,"travel: distance, time, trips and kg a month");
ok(r.bought&&r.to===B.trap&&r.g===B.wh,"BUY: a truck parked at the warehouse that runs to the trap house");ok(r.crew>=1,"the automatic crew sat in it ("+r.crew+")");const TRUCK=r.fid;
await p.evaluate(id=>fleetPop43("f:"+id),TRUCK);await p.waitForTimeout(300);await p.screenshot({path:'shots/v43_owned.png'});
r=await p.evaluate(()=>({own:/SAVE/.test($("#modal").innerText)&&/SELL/.test($("#modal").innerText),cls:($("#modal .pop")||{}).className}));ok(r.own,"clicking a vehicle you own opens the same popup (SAVE, SELL)");await close();
/* 3. a car on the street, searched / stolen once a week */
r=await p.evaluate(B=>{const id=ACT43.buy("hatch",B.trap,"street","",0);const f=G.fleet.find(x=>x.id===id);const sp=f&&spotOf43(f);const s0=V43.steal;V43.steal=1;const n=G.fleet.length;streetWeek43(7);V43.steal=s0;$("#modal").classList.remove("on");return {sp,gone:G.fleet.length===n-1&&!G.fleet.some(x=>x.id===id)};},B);
ok(r.sp==="street"&&r.gone,"a car parked on the street can be stolen");
/* 4. raw cargo: farm in Sinaloa → lab in LA by plane, on the 1st */
r=await p.evaluate(B=>{const id=ACT43.buy("kingair",B.farm,"air",B.lab,1);const f=G.fleet.find(x=>x.id===id);const farm=bld43(B.farm),lab=bld43(B.lab);const sa=sourceOf(farm),sb=sourceOf(lab);sa.qp=300;const b0=sb.qp||0;const out=raw43();
	return {f:!!f,to:f&&f.to43,why:f?why43(VBY[f.v],farm,lab):"",grp:f&&grp43(f,used43()),moved:(sb.qp||0)-b0,left:sa.qp,out};},B);
console.log(JSON.stringify(r));ok(r.f&&r.to===B.lab&&!r.why,"a plane from the farm's airstrip to the lab in LA");ok(r.moved>0&&r.left<300,"raw cargo crossed to LA ("+r.moved+" kg)");ok(r.grp==="lab","it shows as a lab provider");
r=await p.evaluate(B=>{const L=recv43(B.wh).map(idOf43);return {lab:L.includes(B.lab),trap:L.includes(B.trap),lt:v10LinkTargets(bld43(B.wh)).some(x=>x.id===B.lab)};},B);ok(r.lab&&r.trap&&r.lt,"a warehouse can now send raw cargo to a lab");
/* 5. the Fleet pages (v80: the groups and the filter are on Cargo Runs, the market is the Fleet Shop) */
await p.evaluate(()=>{go80("Cargo Runs");});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-logistics");const o={groups:v.querySelectorAll(".gtb43").length,filt:!!v.querySelector(".fl37"),cards:v.querySelectorAll(".vc43").length,old:/where it goes/i.test(v.innerText),w:document.documentElement.scrollWidth};manage("logistics","Fleet");o.tabs=$("#v-logistics").querySelectorAll("[data-mk43]").length;o.rows=$("#v-logistics").querySelectorAll("table tr").length;go80("Cargo Runs");return o;});
console.log(JSON.stringify(r));ok(r.groups===8&&r.tabs===7&&r.filt,"Cargo Runs: seven provider groups and the biker routes, the place filter; Fleet Shop: seven market tabs (bikes → planes)");ok(!r.old,"the old 'where it goes' box is gone");ok(r.w<=2560,"nothing scrolls sideways ("+r.w+")");
await p.screenshot({path:'shots/v43_fleet.png'});
r=await p.evaluate(()=>{const b=[...$$("#v-logistics [data-gt43]")].find(x=>x.dataset.gt43==="trap");b.click();const v=$("#v-logistics");const c=$("#v-logistics").querySelectorAll(".vc43[data-f43]").length;manage("logistics","Fleet");[...$$("#v-logistics [data-mk43]")].find(x=>x.dataset.mk43==="plane").click();
	const rows=$("#v-logistics").querySelectorAll("[data-vb43]").length;$("#v-logistics [data-vb43]").click();const pop=!!$("#modal .fp43");$("#modal").classList.remove("on");return {c,rows,pop};});
ok(r.c>=1&&r.rows===8&&r.pop,"a group lists its vehicles; the plane tab lists 8 planes; BUY opens the buy window");
/* 6. the picker for a building: only what fits */
r=await p.evaluate(B=>{pick43(B.trap,"");const t=[...$$("#modal [data-tb43]")].map(x=>x.dataset.tb43);$("#modal").classList.remove("on");pick43(B.farm,"");const f=[...$$("#modal [data-tb43]")].map(x=>x.dataset.tb43);$("#modal").classList.remove("on");return {t,f};},B);
console.log(JSON.stringify(r));ok(!r.t.includes("truck")&&!r.t.includes("plane")&&r.t.includes("bike"),"the trap-house picker shows bikes to SUVs only");ok(r.f.includes("plane")&&r.f.includes("truck"),"the farm picker shows trucks and planes");
/* 7. the building file: one Parking row */
r=await p.evaluate(B=>{bf39b(B.wh);const m=$("#modal");const t=m.innerText;const o={park:/Parking/.test(t),old:/Loading bays/.test(t),f43:m.querySelectorAll("[data-f43]").length,add:m.querySelectorAll("[data-pkb43o]").length};return o;},B);
console.log(JSON.stringify(r));ok(r.park&&!r.old&&r.f43>=1,"the building file has a Parking row with its vehicles");await p.waitForTimeout(300);await p.screenshot({path:'shots/v43_file.png'});
r=await p.evaluate(()=>{$("#modal [data-f43]").click();const a=!!$("#modal .fp43");back110();return {a};});await p.waitForTimeout(200);r.back=await p.evaluate(()=>!!$("#modal .bf39b"));ok(r.a&&r.back,"a vehicle in the file opens its popup; Close returns to the file");await close();
/* 8. the buy window: extra parking when building */
r=await p.evaluate(B=>{const S=SPECS.find(x=>x.k==="wh"&&!need35(x))||SPECS.find(x=>x.k==="trap"&&!need35(x));if(!S)return {skip:1};buy35(S.id);const m=$("#modal");const box=m.querySelector(".pkb43");const pl=m.querySelector("#pl35");if(!pl)return {skip:1,why:"no place"};if(!box)return {err:"no parking row"};const c=box.querySelector("[data-pkb43=gar]");c.checked=true;c.onchange();
	const n=G.v43.pend.length,o0=G.own.length;m.querySelector("#bxG").click();return {box:1,bought:G.own.length===o0+1,pend:G.v43.pend.length-n};},B);
console.log(JSON.stringify(r));ok(r.skip||(r.box&&r.bought&&r.pend===1),"the buy window offers parking; a garage ordered with the warehouse");await close();
/* 9. Nonna's Cuts on the map and its file */
r=await p.evaluate(()=>{ncFile43();const m=$("#modal"),t=m.textContent;const o={file:/Nonna's Cuts/.test(t)&&/Vincent/.test(t)&&/Frankie/.test(t),buy:!!m.querySelector("#bo43")&&/BUY THE OWNERS OUT|OURS|VIEW IN HOLDINGS/.test(m.querySelector("#bo43").textContent)};$("#modal").classList.remove("on");
	G.ui.level="city";try{drawLevel();}catch(e){}drawSpots();o.seal=document.querySelectorAll(".s43").length;o.card=!!info28("n:nc43");return o;});
console.log(JSON.stringify(r));ok(r.file&&r.buy,"Nonna's Cuts file: Vincent runs it, Frankie works there, the Holdings button (BUY THE OWNERS OUT until lc57 made it a family company)");ok(r.seal>=1&&r.card,"🥩 on the LA map with a hover card");
await p.evaluate(()=>{showOnMap&&showOnMap("sla");});await p.waitForTimeout(700);await p.screenshot({path:'shots/v43_map.png'});
/* 10. the calendar: Plan → GO opens it; a two-day night; start card; finish popup pauses */
r=await p.evaluate(()=>{const row=ACT33.find(x=>x[2]===5&&x[3]==="solo")||ACT33.find(x=>x[2]===5);const a=a33(row[0]);plan33(row[0]);const m=$("#modal");m.querySelector("#go33").click();const cal=!!m.querySelector(".cal43");
	const today=!!m.querySelector(".cg43 span.today");const d=Math.floor(G.t)+3;const c=m.querySelector(`[data-cd43="${d}"]`);if(c)c.click();const sel=m.querySelectorAll(".cg43 span.sel").length;m.querySelector("#cf43").click();
	return {id:row[0],len:len43(a),cal,today,sel,booked:G.v43.cal.filter(x=>x.st==="set").length};});
console.log(JSON.stringify(r));ok(r.cal&&r.today,"GO opens the calendar with today in green");ok(r.sel===r.len&&r.len===2,"the chosen days are blue (a two-day night colours both)");ok(r.booked===1,"booked");
await p.evaluate(()=>{const c=G.v43.cal[0];calPop43({id:c.a,g:[],o:false});});await p.waitForTimeout(300);await p.screenshot({path:'shots/v43_calendar.png'});await close();
r=await p.evaluate(()=>{const d0=G.dirty+clean();play();for(let i=0;i<5;i++){G.t+=1;dayTick(Math.floor(G.t));if($("#modal .fin43"))break;}const m=$("#modal");const c=G.v43.cal[0]||{};
	return {fin:!!m.querySelector(".fin43"),paused:!G.playing,lines:m.querySelectorAll(".fin43 .lines p").length,done:G.v43.done.length,card:!!document.querySelector("#cal43c"),paid:d0-(G.dirty+clean())};});
console.log(JSON.stringify(r));ok(r.fin&&r.paused&&r.lines>=1,"the end: a popup with the reward that pauses the game");ok(r.done===1&&r.card,"the start card showed and the night is on the map");
await p.waitForTimeout(300);await p.screenshot({path:'shots/v43_end.png'});await p.evaluate(()=>{$("#modal #alClose").click();pause();});
/* 11. old save: no v43 */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v43;(g.fleet||[]).forEach(f=>{delete f.p43;delete f.to43;});const u=upgrade(g)||g;return {v43:!!u.v43,pk:!!(u.v43&&u.v43.pk)};});ok(r.v43&&r.pk,"an old save gets v43 by itself");
/* 12. a month on the 1st with all of it */
r=await p.evaluate(()=>{let t=0;while(dateOf(Math.floor(G.t)).d!==1&&t<40){G.t+=1;dayTick(Math.floor(G.t));t++;}$("#modal").classList.remove("on");return t;});
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
await b.close();})();
