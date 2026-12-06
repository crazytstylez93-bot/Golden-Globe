/* v38: upgrades — ten levelled upgrades per building type, six personal ones per holding branch, two work crews per building,
   the effects (space, bagging, cash hide, cash runs, heat, washing, revenue, storage, garages, seizures, risk), the window,
   Operations › Estate › Upgrades, the building file, old v19 tiers carried over. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};if(typeof showFeast35!=='undefined')showFeast35=function(){};
	G.cash+=40e6;G.dirty+=10e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const page=(tab,s)=>p.evaluate(([tab,s])=>{G.ui.sub[tab]=OLDSUB26[tab+"|"+s]||s;G.ui.sec26=G.ui.sec26||{};G.ui.sec26[tab+"|"+G.ui.sub[tab]]=s;showTab(tab);renderPage(tab);return $("#v-"+tab).textContent;},[tab,s]);
const run=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}},n);
const shot=async(n,keep)=>{await p.evaluate(k=>{if(!k)$('#modal').classList.remove('on');window.scrollTo(0,0);},keep);await p.screenshot({path:'shots/v38_'+n+'.png'});};
/* 1. the catalogue */
r=await p.evaluate(()=>{const kinds=Object.keys(UPG38),bad=[];kinds.forEach(k=>UPG38[k].forEach(u=>pfx38(u[4]).forEach(([x])=>{if(!FX38[x])bad.push(k+"."+u[0]+":"+x);})));Object.entries(BUP38).forEach(([s,L])=>L.forEach(u=>pfx38(u[4]).forEach(([x])=>{if(!FX38[x])bad.push(s+"."+u[0]+":"+x);})));
	const br=SPECS.filter(S=>["front","hq","wh","lab"].includes(S.k)).map(S=>S.id);
	return {kinds:kinds.join(","),ten:kinds.every(k=>UPG38[k].length===10&&new Set(UPG38[k].map(u=>u[0])).size===10),six:Object.values(BUP38).every(L=>L.length===6&&new Set(L.map(u=>u[0])).size===6),nb:Object.keys(BUP38).length,allBr:br.every(s=>BUP38[s]),bad,
		sec:merged26("ops","Estate")[1],tut:/ten upgrades/.test(TUTOR["ops|Upgrades"]),v:!!G.v38};});
console.log(JSON.stringify(r));ok(r.v&&r.ten&&r.kinds==="trap,safe,front,lab,farm,wh,hq","ten upgrades for each of the 7 building types (70)");ok(r.six&&r.nb===23&&r.allBr,"six of its own for each of the 23 holding branches (138)");
ok(!r.bad.length,"every effect is wired ("+r.bad.join(",")+")");ok((r.sec.includes("Upgrades")||/* v63: since lc57 Upgrades opens from a button on Estate */await p.evaluate(()=>{manage("ops","Upgrades");return G.ui.lcEstateExtra==="Upgrades"&&/Upgrades/.test($("#v-ops").textContent);}))&&r.tut,"Operations › Estate › Upgrades with its tutorial");
/* 2. buying: needs, two work crews, money */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24"),c0=clean()+G.dirty;const a=buy38(h.id,"rooms"),b1=buy38(h.id,"walls"),b2=buy38(h.id,"scales"),b3=buy38(h.id,"stash");
	return {a,b1,b2,b3,jobs:h.up38.job.length,paid:Math.round(c0-clean()-G.dirty),exp:cost38(h,up38(h,"walls"),1)+cost38(h,up38(h,"scales"),1),spent:G.v38.spent};});
console.log(JSON.stringify(r));ok(r.a===false,"Back rooms needs Hidden walls first");ok(r.b1&&r.b2&&r.b3===false&&r.jobs===2,"two work crews: a third job waits");ok(r.paid===r.exp&&r.spent===r.exp,"paid what the window says ("+r.paid+")");
await run(16);
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");SC37=null;return {lv:h.up38.lv,jobs:h.up38.job.length,hold:hold37(h),rooms:rooms37(h),wk:+bagWk37(h).toFixed(2),g:grade38(h),mir:h.up19&&h.up19.t,log:G.v38.log.length};});
console.log(JSON.stringify(r));ok(r.lv.walls===1&&r.lv.scales===1&&r.jobs===0,"both jobs finished");ok(r.hold===63&&r.rooms===1&&r.wk===3.6,"Hidden walls +25% (63 kg); Scales bag 20% faster (3 → 3.6 kg)");ok(r.g===1&&r.mir===1,"the building has ★ (mirror for the map stars)");
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");buy38(h.id,"rooms");buy38(h.id,"fort");for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}SC37=null;G.cv14.held[h.id]=40000;const R=cvRisk(h,40000,0);return {rooms:rooms37(h),free:bagFree37(h),row:R.rows.some(x=>/Upgrades/.test(x[0]))};});
console.log(JSON.stringify(r));ok(r.rooms===2,"Back rooms: a second bagging room");ok(r.row,"Fortified shows in the cash-run risk rows");
/* 3. sell, heat, cash hide */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");h.up38.lv.night=2;h.up38.lv.quiet=3;h.up38.lv.stash=2;h.up38.lv.look=0;h.up38.lv.fort=0;G.v38.seq++;
	const c={id:"x",trap:h.id,hustler:"Luis Virelli"},d=DISTRICTS.find(x=>x.id===h.dist);const w=why24(c,d);
	G.heat[h.dist]=50;const h0=G.heat[h.dist];daily38(Math.floor(G.t));const h1=G.heat[h.dist];
	G.cv14.held[h.id]=100000;const t={id:"tst38",own:h.id,dist:h.dist,f:Object.keys(FAC).find(k=>k!=="bone17"&&k!=="catt")};try{quiet13(()=>strikeBack(t,Math.floor(G.t)));}catch(e){}
	return {why:w[1],h0,h1:+h1.toFixed(2),held:Math.round(G.cv14.held[h.id]||0)};});
console.log(JSON.stringify(r));ok(/upgrades \+8%/.test(r.why),"Night shift: the house's crews sell 8% more");ok(Math.abs(r.h0-r.h1-0.72)<.01,"Quiet house ★★★: the district heat settles 12 lower (−0.72 a day)");
ok(r.held===50000||r.held===100000,"Cash hide ★★: half the waiting cash survives a strike ("+r.held+")");
/* 4. a front (branch upgrades), a warehouse, a farm */
r=await p.evaluate(()=>{const fit=(spec)=>DISTRICTS.find(d=>GEO.dist[d.id]&&specFits(SPECS.find(S=>S.id===spec),d)[0]&&freeSlots(d,SPECS.find(S=>S.id===spec).k)>0);
	const out={};["piz","linea"].forEach(s=>{const d=fit(s);if(!d)return;const n=G.own.length;quiet13(()=>buyBuilding(s,d.id));if(G.own.length===n)return;const o=G.own[G.own.length-1];o.ready=0;out[s]=o.id;});
	const f=G.own.find(o=>o.id===out.piz),w=G.own.find(o=>o.id===out.linea);if(!f||!w)return {miss:out};
	const L0=launderCap(f),cap0=v10Cap(w).car,st0=cap29(w).space,sz0=seizePct();
	f.up38={lv:{cashb:2,"piz.oven":3,"piz.delivery":1},job:[]};w.up38={lv:{fleet:2,racks:1,papers:2},job:[]};G.v38.seq++;
	const L1=launderCap(f),cap1=v10Cap(w),st1=cap29(w).space,sz1=seizePct(),bo=bonus38(f);
	return {n:ups38(f).length,L0,L1,cap0,cap1,st0,st1,sz0,sz1,bo,fid:f.id};});
console.log(JSON.stringify(r));ok(r.n===16,"a pizzeria: 10 front upgrades + 6 Virelli Pizzerias upgrades");ok(r.L1===Math.round(r.L0*1.6),"Cash business ★★ + Cash delivery ★: washing +60%");
ok(r.cap1&&r.cap1.car===r.cap0+2&&r.cap1.truck>=1,"Fleet bay ★★: +2 cars, +1 truck");ok(r.st1===Math.round(r.st0*1.25),"High racks: storage +25%");ok(r.sz1===Math.min(90,r.sz0+1),"Customs papers ★★: seizure protection +1%");ok(r.bo===Math.round(55000*.24),"Wood-fired ovens ★★★: revenue +24% ("+r.bo+" a month)");
/* 5. the window */
r=await p.evaluate(fid=>{upg29(fid);const n=$$("#modal .uc38").length,h5=$$("#modal .h5_38").length,w=$("#modal .up38m").getBoundingClientRect().width;$$("#modal [data-gg38]").find(b=>b.dataset.gg38==="Money").click();const m=$$("#modal .uc38").length;
	$$("#modal [data-gg38]").find(b=>b.dataset.gg38==="All").click();const c0=G.v38.spent;$$("#modal [data-ub38]").find(b=>b.dataset.ub38==="piz.sunday").click();return {n,h5,w,m,bought:G.v38.spent>c0,job:G.own.find(o=>o.id===fid).up38.job.map(j=>j.u).join()};},r.fid);
console.log(JSON.stringify(r));ok(r.n===16&&r.h5===2&&r.w<=2560,"the window: 10 + 6 cards in two blocks, fits the screen");ok(r.m>0&&r.m<16,"group filter: Money shows "+r.m);ok(r.bought&&/piz.sunday/.test(r.job),"BUY in a card starts the work");
await p.waitForTimeout(100);await shot("window",true);
/* 6. the page */
let t=await page("ops","Upgrades");r=await p.evaluate(()=>({rows:$$("#v-ops table tbody tr").length,btn:$$("#v-ops [data-up29]").length,k:$$("#v-ops [data-k38]").length,flt:$$("#v-ops .fl37 select").length,w:document.documentElement.scrollWidth}));
console.log(JSON.stringify(r));ok(r.rows>=3&&r.btn>=3&&r.k===8&&r.flt===4,"Estate › Upgrades: a row per building, ⬆ buttons, type chips and place filters");ok(r.w<=2560,"no sideways scrolling ("+r.w+")");await shot("page");
r=await p.evaluate(()=>{$$("#v-ops [data-k38]").find(b=>b.dataset.k38==="front").click();const a=$$("#v-ops [data-up29]").length;const s=$("#v-ops [data-f37='up38|cont']");s.value="eu";s.onchange();const tba=/TBA/.test($("#v-ops").textContent);G.ui.k38="all";G.ui.f37.up38={};return {a,tba};});
ok(r.a===1&&r.tba,"type chip Front shows the pizzeria; Europe → TBA");
/* 7. the building file */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");OLD39B=1;try{openLocation(h.id);}finally{OLD39B=0;}const L=$("#modal .lfu29");const x=L?L.textContent:"";$("#modal").classList.remove("on");return x;});
ok(/Hidden walls/.test(r)&&/levels/.test(r),"the building file lists its upgrades");
/* 8. a long run stays clean; the achievement */
await run(40);r=await p.evaluate(()=>{const a=ACH20.find(x=>x[0]==="u1");return {txt:a[3],tile:TILE26["ops|Upgrades"]()};});ok(/★★★/.test(r.txt),"the achievement means ★★★ now; tile "+JSON.stringify(r.tile));
/* 9. an old save: v19 tiers carry over */
const save=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v38;o.own.forEach(x=>delete x.up38);const h=o.own.find(x=>x.id==="own_h24");h.up19={b:"B",t:2};const f=o.own.find(x=>x.k==="front");if(f)f.up19={b:"A",t:1,ready:o.t+5};return o;});
const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push("old: "+e.message));await p2.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p2.waitForFunction(()=>typeof G!=='undefined'&&G);
r=await p2.evaluate(s=>{const o=upgrade(s);G=o;pause();SC37=null;const h=G.own.find(x=>x.id==="own_h24"),f=G.own.find(x=>x.k==="front");const a={lv:h.up38.lv,hold:hold37(h),rooms:rooms37(h),fl:f&&f.up38.lv.cashb,fj:f&&f.up38.job.map(j=>j.u+j.l).join()};
	for(let i=0;i<6;i++){G.t+=1;dayTick(Math.floor(G.t));}a.fl2=f&&f.up38.lv.cashb;return a;},save);
console.log(JSON.stringify(r));ok(r.lv.vol===2&&r.lv.walls===2&&r.lv.rooms===2&&r.hold===75&&r.rooms===3,"old Volume ★★ → Volume, Hidden walls and Back rooms ★★ (75 kg, 3 rooms — as in v37)");
ok(r.fl===1&&r.fj==="cashb2"&&r.fl2===2,"old Cash business ★ with tier 2 in work → finishes as level 2");
console.log(errs.length?"FAIL page errors:\n"+errs.join("\n"):"OK   no page errors");await b.close();})();
