// v174 (Session 104): ports & landings — overseas logistics, part B.
// 1. no state of its own; six new building types (berth, container berth, cove, two airstrips, drop point) and their tables.
// 2. where each fits: a berth needs a port and a port official there on our payroll (the lock text names the payroll and the HOW finds it); a cove open coast; an airstrip farmland or desert; a drop point a coast.
// 3. a port official on the payroll opens the berth; all four kinds can be bought.
// 4. abroad they join the v173 network: a farm sends to a berth by truck, the berth holds it, the total stays whole; a berth sends on (to a lab only its input); no link home.
// 5. a closed berth takes nothing in; it opens again with an official.
// 6. a drop point lists the coves and berths a speedboat reaches within 150 km; a far one is out of reach.
// 7. screens: Ops › Stock › Ports & Landings (cards, table, where they can stand), the 📍 opens the place abroad, the map card's section (abroad and in LA), the country panel's lines.
// 8. explained: the page's ⓘ, the alert with named items and a GO that finds the row, the whisper lights it.
// 9. the map window; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.addStyleTag({content:'#tip{display:none!important}'});
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.dirty+=5e7;
	window.shut174=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}};
	/* Session 113: on the 1st the world's calendar may give a seat a new holder (ev161 → seat34 → clear34), who is not on our payroll: an official the test seated stays through the days it runs */window.run174=n=>{for(let i=0;i<n;i++){const id=window.OFF174&&OFF174.id,had=id&&G.payroll&&G.payroll[id];G.t+=1;dayTick(Math.floor(G.t));shut174();if(had&&!G.payroll[id])G.payroll[id]=had;}};
	window.first174=()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;run174(d-Math.floor(G.t));};
	window.eq174=c=>{const V=G.v173,P=stockOf(c);return Object.keys(P).every(k=>{let h=0;bld173(c).forEach(o=>{h+=+((V.h[o.id]||{})[k])||0;});V.tr.forEach(x=>{if(x.c===c&&x.p===k)h+=x.kg;});h+=(loose173(c)[k])||0;return Math.abs(h-P[k])<.2;});};
	window.SP174=id=>SPECS.find(s=>s.id===id);window.OFF174=(W2.bribes||[]).find(x=>x.scope==="y:Colombia"&&V174.PORT.includes(x.role));
	window.CS174=contState;contState=()=>({open:1});});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v174,specs:["berthS","berthM","coveS","stripS","stripM","dropS"].filter(SP174).length,tab:[BUILD_DAYS.dock.S,BUILD_DAYS.strip.M,BUILD_DAYS.drop,CPOW.dock[1],BKIND.drop.n,LGK23.dock,KN38.strip].join("|"),V:[V174.room.berthS,V174.boatKm].join(",")}));
T(r.lazy&&r.specs===6&&r.tab==="14|60|5|2|Drop point at sea|⚓|Airstrip"&&r.V==="3000,150","1 no state; six new types and their tables "+JSON.stringify(r));
/* 2 */
r=await p.evaluate(()=>{const bu=findPlace("co_buenaventura"),o={};o.b=specFits(SP174("berthS"),bu);o.need=parse107(o.b[1]).map(x=>x.k).join(",");o.c=specFits(SP174("coveS"),bu)[0];o.d=specFits(SP174("dropS"),bu)[0];
	o.cr=specFits(SP174("coveS"),findPlace("br_santos"));o.br=specFits(SP174("berthS"),findPlace("co_cloud"))[0];o.dIn=specFits(SP174("dropS"),findPlace("co_cloud"));
	o.sJ=specFits(SP174("stripS"),findPlace("co_cloud"))[0];o.sF=specFits(SP174("stripS"),findPlace("br_manaus"))[0];o.sD=specFits(SP174("stripS"),findPlace("oc_las_vegas"))[0];o.slot=slotsFor(bu).drop+"|"+slotsFor(findPlace("br_santos")).drop;return o;});
T(!r.b[0]&&/port official of Colombia on the payroll/.test(r.b[1])&&r.need==="pay","2 a berth is locked until a port official is on the payroll; the lock names it and the HOW finds the payroll ("+r.need+")");
T(r.c&&r.d&&!r.cr[0]&&/open coast/.test(r.cr[1])&&!r.br&&!r.dIn[0]&&/No open sea/.test(r.dIn[1])&&r.slot==="2|0","2 a cove and a drop point need open coast; a berth a port "+JSON.stringify({cr:r.cr[1],slot:r.slot}));
T(!r.sJ&&r.sF&&r.sD,"2 an airstrip fits on farmland and in the desert, not in the jungle");
/* 3 */
r=await p.evaluate(()=>{G.payroll=G.payroll||{};G.payroll[OFF174.id]=Math.floor(G.t);const ok=specFits(SP174("berthS"),findPlace("co_buenaventura"))[0];const n0=G.own.length;
	buyBuilding("berthS","co_buenaventura");buyBuilding("coveS","co_buenaventura");buyBuilding("dropS","co_buenaventura");buyBuilding("stripS","br_manaus");buyBuilding("dropS","oc_lima");{const sf=specFits,fs=freeSlots;specFits=()=>[true,""];freeSlots=()=>1;buyBuilding("farmS","co_cloud");buyBuilding("anatra","br_manaus");specFits=sf;freeSlots=fs;}
	window.Q174=G.own.slice(n0);const o={ok,got:Q174.map(x=>x.spec).join(","),days:Q174.map(x=>x.ready-Math.floor(G.t)).slice(0,4).join(",")};Q174.forEach(x=>x.ready=0);
	window.QB=Q174[0];window.QC=Q174[1];window.QD=Q174[2];window.QS=Q174[3];window.QD2=Q174[4];window.QF=Q174[5];window.QL=Q174[6];QL.make="gr";return o;});
T(r.ok&&r.got==="berthS,coveS,dropS,stripS,dropS,farmS,anatra"&&r.days==="14,14,5,30","3 with a port official on the payroll the berth fits; every kind can be bought "+JSON.stringify(r));
/* 4 */
r=await p.evaluate(()=>{const o={};o.ab=[QB,QC,QS].every(ab173)&&!ab173(QD);o.room=[room173(QB),room173(QC),room173(QS),room173(QD)].join(",");
	o.tg=v10LinkTargets(QB).map(x=>x.spec).sort().join(",");o.ftg=v10LinkTargets(QF).some(x=>x.id===QB.id);o.home=v10LinkTargets(QB).some(x=>x.id==="stash"||!ab173(x));o.dtg=v10LinkTargets(QD).length;
	v10Link(QF.id,QB.id);/* v260: the calendar may give his seat away on the very day of the harvest: every port official there is paid */const all=W2.bribes.filter(x=>x!==OFF174&&x.scope===OFF174.scope&&V174.PORT.includes(x.role));all.forEach(x=>{G.payroll[x.id]=Math.floor(G.t);});first174();all.forEach(x=>{delete G.payroll[x.id];});G.payroll[OFF174.id]=G.payroll[OFF174.id]||Math.floor(G.t);const V=G.v173;o.road=V.tr.filter(x=>x.f===QF.id&&x.t===QB.id).map(x=>x.kg).join(",");o.eq1=eq174("sa");run174(days173(QF,QB));o.held=held173(QB.id);o.eq2=eq174("sa");
	o.chip=chip173(QB).replace(/<[^>]+>/g,"");V.h[QB.id].coke=40;stockOf("sa").coke=(stockOf("sa").coke||0)+40;o.sendL=sends173(QB,QL).join(",");o.sendS=sends173(QB,QS).sort().join(",");return o;});
T(r.ab&&r.room==="3000,800,1000,0"&&r.dtg===0,"4 berths, coves and airstrips abroad hold goods (3,000 / 800 / 1,000 kg); a drop point holds nothing and links nowhere");
T(r.tg==="anatra,coveS,stripS"&&r.ftg&&!r.home,"4 a berth links on to a lab or another point on the continent, never home by itself; a farm can link to a berth "+r.tg);
T(r.road==="80"&&r.held>=80&&r.eq1&&r.eq2,"4 the harvest goes to the berth by truck and waits there; the continent's total stays whole "+JSON.stringify({road:r.road,held:r.held,eq:[r.eq1,r.eq2]}));
T(/keeps it|→/.test(r.chip)&&r.sendL==="qp"&&r.sendS==="coke,qp","4 a berth keeps what it holds; to a lab it sends only the input, to a point everything "+JSON.stringify(r.chip));
/* 5 */
r=await p.evaluate(()=>{delete G.payroll[OFF174.id];const o={open:open174(QB),free:free173(QB),chip:chip173(QB).replace(/<[^>]+>/g,"")};
	G.v173.h[QF.id]={qp:30};stockOf("sa").qp+=30;run174(1);o.sent=G.v173.tr.some(x=>x.f===QF.id);G.payroll[OFF174.id]=Math.floor(G.t);o.open2=open174(QB);o.free2=free173(QB)>0;return o;});
T(!r.open&&r.free===0&&/closed/.test(r.chip)&&!r.sent&&r.open2&&r.free2,"5 without the official the berth is closed and takes nothing in; it opens again with one "+JSON.stringify(r.chip));
/* 6 */
r=await p.evaluate(()=>({near:reach174(QD).map(x=>x.x.spec+":"+x.k).join(","),far:reach174(QD2).length,need:need174().map(x=>x.o.id===QD2.id?x.w:"").join("")}));
T(/berthS:0/.test(r.near)&&/coveS:0/.test(r.near)&&r.far===0&&/within 150 km/.test(r.need),"6 a drop point lists the cove and berth our speedboats reach; the far one at Lima is out of reach "+JSON.stringify(r));
/* 7 */
r=await p.evaluate(()=>{shut174();manage("ops","Ports & Landings");const v=document.querySelector(".view.page.on"),o={};o.sec=MERGE26.ops.find(m=>m[0]==="Stock")[1].includes("Ports & Landings");o.tile=TILE26["ops|Ports & Landings"]()[0];o.ic=ICON26["ops:Ports & Landings"];
	o.rows=v.querySelectorAll("[data-pt174]").length;o.cards=/Berths/.test(v.textContent)&&/Drop points at sea/.test(v.textContent);o.where=v.querySelectorAll("[data-map174]").length;o.how=v.querySelectorAll("[data-how107]").length;
	o.open=/looks away/.test(v.innerText);o.lima=/no cove or berth of ours/.test(v.innerText);return o;});
T(r.sec&&r.tile===5&&r.ic==="⚓"&&r.rows===5&&r.cards&&r.open&&r.lima,"7 Ops › Stock › Ports & Landings: the cards, every point with its state "+JSON.stringify(r));
T(r.where>=10&&r.how>=1,"7 where they can stand: places to click, and a HOW on the ports that wait for an official "+JSON.stringify({where:r.where,how:r.how}));
r=await p.evaluate(()=>{const x=document.querySelector(`.view.page.on [data-map174="co_buenaventura"]`);if(x)x.click();return {lvl:G.ui.level,sel:G.ui.selPlace23,tab:G.ui.tab||""};});
T(r.sel==="co_buenaventura"&&r.lvl==="prov","7 the 📍 opens the place abroad on the map "+JSON.stringify(r));
r=await p.evaluate(()=>{const o={};const h=buildTab(findPlace("co_buenaventura"));o.ab=/PORTS &amp; LANDINGS|PORTS & LANDINGS/.test(h)&&(h.match(/data-buy="(berthS|berthM|coveS|dropS)"/g)||[]).length;o.inland=buildTab(findPlace("co_cloud")).includes("data-pt174s");
	const la=buildTab(DISTRICTS.find(d=>d.id==="carson"));o.la=la.includes("data-pt174s")&&/port official of Los Angeles on the payroll/.test(la);
	go23("ctry:Colombia");G.ui.dp47=1;try{fold47();}catch(e){}renderPanel();const t=[...document.querySelectorAll(".bd173")].map(x=>x.innerText.replace(/\s+/g," ")).join(" / ");o.ctry=/Berth/.test(t)&&/Drop point/.test(t)&&/Cove landing/.test(t);o.t=t.slice(0,260);return o;});
T(r.ab>=3&&!r.inland&&r.la,"7 the map card has its ⚓ section on a coast (abroad and in LA, the berth lock names the payroll), none inland "+JSON.stringify({ab:r.ab,la:r.la}));
T(r.ctry,"7 the country panel's Build in … lists berths, coves, airstrips and drop points "+r.t);
/* 8 */
r=await p.evaluate(()=>{shut174();delete G.payroll[OFF174.id];const o={};o.tu=/port official/.test(TUTOR["ops|Ports & Landings"]||"")&&/Ports & Landings/.test(TUTOR["ops|Stock"]||"")&&/150 km/.test(tx174());
	const n=needsAll64().find(x=>x.id==="pt174"),it=n?items117(n):[];const one=it.find(x=>x.k==="pt174:"+QB.id);manage("ops","Ports & Landings");o.n=!!n;o.items=it.length;o.found=!!(one&&document.querySelector(one.go.sel[0]));o.go=one&&one.go.sec;
	const mis=MIS108.find(m=>m.id==="pt174");o.w=!!(mis&&mis.when());o.t=o.w?mis.t():"";return o;});
T(r.tu,"8 the page's ⓘ explains every number and the payroll");
T(r.n&&r.items===2&&r.go==="Ports & Landings"&&r.found,"8 the alert names the closed berth and the far drop point; its GO finds the row "+JSON.stringify({items:r.items}));
T(r.w&&/closed/.test(r.t)&&/payroll/.test(r.t),"8 the whisper says it: "+r.t.slice(0,110));
await p.evaluate(()=>{MIS108.find(m=>m.id==="pt174").go();});await p.waitForTimeout(900);
r=await p.evaluate(()=>{const c=document.querySelector(`.view.page.on [data-pt174="${QB.id}"]`);return {lit:!!(c&&c.classList.contains("hl107")),box:!!document.querySelector("#hl107b")};});
T(r.lit,"8 the whisper's GO lights the closed berth "+JSON.stringify(r));
/* 9 */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(1500);
await p.evaluate(()=>{run174(3);});await mw.waitForTimeout(500);
r=await mw.evaluate(()=>{try{contState=()=>({open:1});return buildTab(findPlace("co_buenaventura")).includes("data-pt174s");}catch(e){return e.message;}});
T(r===true&&!merr.length,"9 the map window runs with v174 and shows the section "+JSON.stringify([r,merr.slice(0,2)]));
await p.evaluate(()=>{for(const s of ["Ports & Landings","Warehouses","Stock","Catalogue","Holdings"]){try{manage("ops",s);}catch(e){}}});await p.waitForTimeout(300);
T(!errs.length,"9 no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv174: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
