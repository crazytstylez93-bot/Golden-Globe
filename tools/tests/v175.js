// v175 (Session 105): sea & air routes — overseas logistics, part C.
// 1. lazy state; numbers V175.
// 2. what a start can do: a berth sends a container ship or a mother ship, a cove a mother ship, an airstrip a plane; ends only on another continent or at home; a home point never starts one.
// 3. the legs: ship → van home; mother ship → speedboats to the cove in reach → van; plane; days by distance; a chance a leg.
// 4. what blocks a route, in words: a closed berth (names the payroll), a drop point without a cove in reach, ports shut by a hostile government, no money.
// 5. a run: it leaves by itself at 100 kg, is paid, takes the goods out of the start (the continent's total too) and lands them in the LA stash after the days.
// 6. a seized leg loses the run and adds heat, with an alert; a mother-ship route lands home by speedboat and van; a plane lands abroad in the end point, which takes no more than it has room for.
// 7. screens: Logistics › Routes › Sea & Air Routes (cards, routes, starts, legs), the builder popup (make by click, SEND NOW, PAUSE, ✖), the 🧭 on Ports & Landings.
// 8. explained: ⓘ texts, the alert with named items and a GO that finds the row, the whisper lights the 🧭.
// 9. an old save; the map window; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.addStyleTag({content:'#tip{display:none!important}'});
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.dirty+=5e7;
	window.A175=[];const _a=alert;alert=function(o){A175.push(o||{});return _a.apply(this,arguments);};
	window.close175=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}};
	/* Session 113: on the 1st the world's calendar may give a seat a new holder (ev161 → seat34 → clear34), who is not on our payroll: the test keeps its two port officials through the days it runs */window.run175=n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));close175();[window.OFFC,window.OFFL].forEach(x=>{if(x&&!G.payroll[x.id])G.payroll[x.id]=Math.floor(G.t);});}};
	window.put175=(o,p,kg)=>{const h=hOf173(o.id);h[p]=(+h[p]||0)+kg;const P=stockOf(cont173(o));P[p]=(+P[p]||0)+kg;};
	window.safe175=()=>{v175Fix().run.forEach(x=>x.L.forEach(l=>l.risk=0));};
	contState=()=>({open:1});G.payroll=G.payroll||{};
	window.OFFC=(W2.bribes||[]).find(x=>x.scope==="y:Colombia"&&V174.PORT.includes(x.role));window.OFFL=(W2.bribes||[]).find(x=>x.scope==="c:Los Angeles"&&x.role==="dock");
	G.payroll[OFFC.id]=G.payroll[OFFL.id]=Math.floor(G.t);const n0=G.own.length;
	[["berthS","co_buenaventura"],["coveS","co_buenaventura"],["berthS","carson"],["dropS","smon"],["coveS","venice"],["stripS","br_manaus"],["stripS","oc_las_vegas"]].forEach(([s,d])=>buyBuilding(s,d));
	window.W175=G.own.slice(n0);W175.forEach(o=>o.ready=0);[window.PB,window.PC,window.HB,window.HD,window.HC,window.SA,window.SV]=W175;close175();});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v175,n:W175.map(o=>o.spec).join(","),V:[V175.min,V175.leg.ship.cap,V175.leg.mother.cap,V175.leg.plane.cap,V175.leg.boat.risk].join(",")}));
T(r.lazy&&r.n==="berthS,coveS,berthS,dropS,coveS,stripS,stripS"&&r.V==="100,12000,3000,1500,4","1 no state at start; seven points bought; V175 "+JSON.stringify(r));
/* 2 */
r=await p.evaluate(()=>({kb:kinds175(PB).join(","),kc:kinds175(PC).join(","),ks:kinds175(SA).join(","),kh:kinds175(HB).length+kinds175(HC).length,
	es:ends175(PB,"ship").map(x=>x.id===HB.id).join(","),em:ends175(PB,"mother").map(x=>x.id===HD.id).join(","),ep:ends175(SA,"plane").map(x=>x.id===SV.id).join(","),same:ends175(PB,"ship").some(x=>cont175(x)==="sa")}));
T(r.kb==="ship,mother"&&r.kc==="mother"&&r.ks==="plane"&&r.kh===0,"2 a berth sends a container ship or a mother ship, a cove a mother ship, an airstrip a plane; a home point starts nothing");
T(r.es==="true"&&r.em==="true"&&r.ep==="true"&&!r.same,"2 the ends: Carson's berth, the drop point off Santa Monica, the airstrip at Las Vegas; never the same continent");
/* 3 */
r=await p.evaluate(()=>{const a=legs175(PB,"ship",HB),m=legs175(PB,"mother",HD),pl=legs175(SA,"plane",SV);return {a:a.map(l=>l.t+":"+l.days).join(","),km:a[0].km,m:m.map(l=>l.t).join(","),mb:m[1]&&[HC.id,HB.id].includes(m[1].b),pl:pl.map(l=>l.t+":"+l.days).join(","),odds:odds175(a),r:a.map(l=>l.risk).join(",")};});
T(/^ship:\d+,van:1$/.test(r.a)&&+r.a.split(",")[0].split(":")[1]===3+Math.ceil(r.km/700)&&r.km>4500,"3 a container ship home: 3 days in port + 1 a 700 km ("+r.km+" km), then the van "+r.a);
T(r.m==="mother,boat,van"&&r.mb&&/^plane:\d+$/.test(r.pl)&&r.odds>4&&r.odds<6,"3 a mother ship → speedboats to our cove or berth in reach → van; a plane one leg; the chance a run "+r.odds+" % ("+r.r+")");
/* 4 */
r=await p.evaluate(()=>{const o={};delete G.payroll[OFFL.id];o.closed=why175(PB,"ship",HB);o.need=parse107(o.closed).map(x=>x.k).join(",");G.payroll[OFFL.id]=Math.floor(G.t);
	const hb=HB.ready,hc=HC.ready;HB.ready=HC.ready=G.t+99;o.reach=why175(PB,"mother",HD);HB.ready=hb;HC.ready=hc;
	const rv=rv163;rv163=c=>c==="Colombia"?-100:0;o.shut=why175(PB,"ship",HB);rv163=rv;o.ok=why175(PB,"ship",HB);return o;});
T(/port official of Los Angeles on the payroll/.test(r.closed)&&r.need==="pay","4 a closed berth at the end blocks the route; the words name the payroll ("+r.need+")");
T(/cove or a berth of ours within 150 km/.test(r.reach)&&/ports of Colombia are shut/.test(r.shut)&&r.ok==="","4 a drop point without a cove in reach and ports shut by a hostile government block it too");
/* 5 */
r=await p.evaluate(()=>{const o={};const r1=mk175(PB.id,"ship",HB.id);o.made=!!r1&&!mk175(PB.id,"ship",HB.id);o.lazy=!!G.v175;o.wait=!G.v175.run.length;
	put175(PB,"coke",600);const P0=stockOf("sa").coke,c0=clean()+G.dirty;run175(1);const x=G.v175.run[0];o.left=!!x&&x.kg===600;o.pool=Math.round(P0-stockOf("sa").coke);o.held=held173(PB.id);o.paid=Math.round(c0-(clean()+G.dirty));o.cost=x&&x.cost;
	safe175();const s0=(G.stash||{}).coke||0,d=x.L.reduce((a,l)=>a+l.days,0);run175(d);o.stash=Math.round(((G.stash||{}).coke||0)-s0);o.kg=r1.kg;o.gone=!G.v175.run.length;o.alert=A175.some(a=>/^Landed: 600 kg/.test(a.title||""));o.eq=(()=>{let h=0;bld173("sa").forEach(b=>{h+=+((G.v173.h[b.id]||{}).coke)||0;});return Math.abs(h+((loose173("sa").coke)||0)-(stockOf("sa").coke||0))<.2;})();return o;});
T(r.made&&r.lazy&&r.left&&r.pool===600&&r.held<1&&r.eq,"5 a route made once; at 600 kg it left by itself, the goods out of the berth and out of the continent's total "+JSON.stringify({pool:r.pool,held:r.held}));
T(r.paid>=r.cost-1&&r.cost===152000,"5 a run is paid when it leaves ("+r.cost+")");
T(r.stash===600&&r.kg===600&&r.gone&&r.alert,"5 after the days it lands in the LA stash, with an alert (+"+r.stash+" kg)");
/* 6 */
r=await p.evaluate(()=>{const o={};const R=G.v175.rt[0];put175(PB,"coke",300);run175(1);const x=G.v175.run[0];x.L.forEach(l=>l.risk=100);const f0=G.heatFed||0;run175(x.L[0].days+1);
	o.lost=R.lost;o.fed=(G.heatFed||0)-f0;o.alert=A175.some(a=>/^Seized:/.test(a.title||""));R.on=0;
	const m=mk175(PC.id,"mother",HD.id);put175(PC,"qp",500);run175(1);const y=G.v175.run.find(z=>z.r===m.id);o.ml=y&&y.L.map(l=>l.t).join(",");o.mkg=y&&y.kg;safe175();const s0=(G.stash||{}).qp||0;run175(y.L.reduce((a,l)=>a+l.days,0));o.mstash=Math.round(((G.stash||{}).qp||0)-s0);
	put175(SV,"gr",900);put175(SA,"gr",700);const pr=mk175(SA.id,"plane",SV.id);run175(1);const z=G.v175.run.find(q=>q.r===pr.id);o.pkg=z&&z.kg;safe175();run175(5);o.sv=held173(SV.id);o.na=Math.round(stockOf("na").gr||0);o.sa=Math.round(held173(SA.id));return o;});
T(r.lost===300&&r.fed>0&&r.alert,"6 a seized leg loses the run and adds heat, with an alert "+JSON.stringify({lost:r.lost,fed:r.fed}));
T(r.ml==="mother,boat,van"&&r.mkg===500&&r.mstash===500,"6 a mother ship from the cove lands home by speedboat and van (+"+r.mstash+" kg)");
T(r.pkg===100&&Math.round(r.sv)===1000&&r.na===1000&&r.sa===600,"6 a plane takes only what fits at the end (100 of 700 kg) and lands it in the airstrip at Las Vegas "+JSON.stringify(r));
r=await p.evaluate(()=>{const o={};const d=G.dirty,c=G.cash,bk=G.bank;G.dirty=0;G.cash=0;G.bank=0;const R=G.v175.rt.find(z=>z.k==="ship");R.on=1;put175(PB,"coke",200);o.w=st175(R).t;o.go=go175(R,Math.floor(G.t),true);G.dirty=d;G.cash=c;G.bank=bk;return o;});
T(/Not enough money/.test(r.w)&&/Not enough money/.test(r.go),"6 without the money a route waits, and says so "+JSON.stringify(r.w));
/* 7 */
r=await p.evaluate(()=>{close175();manage("logistics","Sea & Air Routes");const v=document.querySelector(".view.page.on"),o={};o.sec=MERGE26.logistics.find(m=>m[0]==="Routes")[1].includes("Sea & Air Routes");o.ic=ICON26["logistics:Sea & Air Routes"];o.tile=TILE26["logistics|Sea & Air Routes"]()[0];
	o.rows=v.querySelectorAll("[data-rt175]").length;o.starts=v.querySelectorAll(".tg[data-rb175]").length;o.legs=/Container ship/.test(v.innerText)&&/Speedboats/.test(v.innerText);o.cards=/On the way/.test(v.textContent)&&/Seized/.test(v.textContent);return o;});
T(r.sec&&r.ic==="🧭"&&r.tile===3&&r.rows===3&&r.starts===4&&r.legs&&r.cards,"7 Logistics › Routes › Sea & Air Routes: cards, three routes, four starts, the legs "+JSON.stringify(r));
r=await p.evaluate(()=>{const o={};document.querySelector(`.view.page.on .tg[data-rb175="${PB.id}"]`).click();const m=$("#modal");o.pop=m.classList.contains("on")&&/SEA &amp; AIR ROUTES|SEA & AIR ROUTES/.test(m.innerHTML);o.cards=m.querySelectorAll("[data-mk175]").length;o.have=m.querySelectorAll(".op175.on").length;
	const rv=v175Fix().rt.length;delete G.payroll[OFFL.id];rb175(PB.id,true);o.lock=/port official of Los Angeles/.test($("#modal").innerText);G.payroll[OFFL.id]=Math.floor(G.t);
	const R=v175Fix().rt.find(z=>z.f===PB.id&&z.k==="ship");v175Fix().run=v175Fix().run.filter(x=>x.r!==R.id);rb175(PB.id,true);const g=$("#modal").querySelector(`[data-go175="${R.id}"]`);if(g)g.click();o.sent=v175Fix().run.some(x=>x.r===R.id);
	const pz=$("#modal").querySelector(`[data-on175="${R.id}"]`);if(pz)pz.click();o.paused=R.on===0;const rm=$("#modal").querySelector(`[data-rm175="${R.id}"]`);if(rm)rm.click();o.rm=!v175Fix().rt.includes(R)&&v175Fix().rt.length===rv-1;o.still=v175Fix().run.some(x=>x.r===R.id);
	rb175(PB.id,true);const mk=$("#modal").querySelector(`[data-mk175^="${PB.id}|ship|"]`);if(mk)mk.click();o.made=v175Fix().rt.length===rv;close175();
	manage("ops","Ports & Landings");o.pl=document.querySelectorAll(`.view.page.on button[data-rb175]`).length;o.land=/route.? land here/.test(document.querySelector(".view.page.on").innerText);return o;});
T(r.pop&&r.cards>=1&&r.have>=1,"7 the builder lists every end with its legs, days, price and chance; ours marked "+JSON.stringify({cards:r.cards,have:r.have}));
T(r.lock,"7 a blocked end says what it needs (a port official on the payroll)");
T(r.sent&&r.paused&&r.rm&&r.still&&r.made,"7 SEND NOW sends, PAUSE pauses, ✖ removes (the run on the way still lands), a click on an end makes a route "+JSON.stringify(r));
T(r.pl===4&&r.land,"7 Ports & Landings: 🧭 on each start, and the home points say which routes land there "+JSON.stringify({pl:r.pl,land:r.land}));
/* 8 */
r=await p.evaluate(()=>{close175();const o={};o.tu=/container ship/i.test(TUTOR["logistics|Sea & Air Routes"]||"")&&/Sea & Air Routes/.test(TUTOR["logistics|Routes"]||"")&&/🧭/.test(TUTOR["ops|Ports & Landings"]||"")&&/PROPOSED/.test(tx175());
	v175Fix().run=[];const R=v175Fix().rt.find(z=>z.f===PB.id&&z.k==="ship");R.on=1;delete G.payroll[OFFL.id];put175(PB,"coke",300);
	const n=needsAll64().find(x=>x.id==="rt175"),it=n?items117(n):[];const one=it.find(x=>x.k==="rt175:"+R.id);manage("logistics","Sea & Air Routes");o.n=!!n;o.items=it.length;o.found=!!(one&&document.querySelector(one.go.sel[0]));o.s=n&&n.s;
	G.payroll[OFFL.id]=Math.floor(G.t);const P2=W175.find(x=>x.spec==="stripS"&&x.dist==="oc_las_vegas");v175Fix().rt=v175Fix().rt.filter(z=>z.f!==P2.id);const mis=MIS108.find(m=>m.id==="rt175");o.w=!!(mis&&mis.when());o.t=o.w?mis.t():"";o.id=P2.id;return o;});
T(r.tu,"8 the ⓘ texts explain the routes and every number");
T(r.n&&r.items>=1&&r.found&&/payroll/.test(r.s||""),"8 the alert names the stuck route and why; its GO finds the row "+JSON.stringify({items:r.items,s:(r.s||"").slice(0,80)}));
T(r.w&&/nothing takes them anywhere/.test(r.t),"8 the whisper: "+r.t.slice(0,100));
await p.evaluate(()=>{MIS108.find(m=>m.id==="rt175").go();});await p.waitForTimeout(900);
r=await p.evaluate(id=>{const c=document.querySelector(`.view.page.on [data-rb175="${id}"]`);return {lit:!!(c&&c.classList.contains("hl107"))};},r.id);
T(r.lit,"8 the whisper's GO lights the 🧭 on the airstrip "+JSON.stringify(r));
/* 9 */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v175;const keep=G;try{G=g;run175(2);return {ok:!G.v175};}catch(e){return {err:e.message};}finally{G=keep;}});
T(r.ok,"9 an old save without routes runs on and gets no state "+JSON.stringify(r));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(1500);
await p.evaluate(()=>{run175(3);});await mw.waitForTimeout(500);
T(!merr.length,"9 the map window runs with v175 "+JSON.stringify(merr.slice(0,2)));
await p.evaluate(()=>{for(const [t,s] of [["logistics","Sea & Air Routes"],["logistics","Distribution"],["ops","Ports & Landings"]]){try{manage(t,s);}catch(e){}}});await p.waitForTimeout(300);
T(!errs.length,"9 no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv175: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
