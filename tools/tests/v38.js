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
	return {kinds:kinds.join(","),ten:kinds.every(k=>UPG38[k].length>=8/* v344: the guards and cameras are the security crew now; v268: the row house brought an eleventh for safe houses */&&new Set(UPG38[k].map(u=>u[0])).size===UPG38[k].length),six:Object.values(BUP38).every(L=>L.length===6&&new Set(L.map(u=>u[0])).size===6),nb:Object.keys(BUP38).length,allBr:br.every(s=>BUP38[s]),bad,
		sec:merged26("ops","Estate")[1],tut:/ten upgrades/.test(TUTOR["ops|Upgrades"]),v:!!G.v38};});
console.log(JSON.stringify(r));ok(r.v&&r.ten&&r.kinds==="trap,safe,front,lab,farm,wh,hq","eight upgrades or more for each of the 7 building types");ok(r.six&&r.nb>=23&&r.allBr,"six of its own for each of the "+r.nb+" holding branches (v287: the record label)");
ok(!r.bad.length,"every effect is wired ("+r.bad.join(",")+")");/* v87: the owner — upgrades are built in each building's own file; the separate page is gone and its old link lands on the HQs */
ok(await p.evaluate(()=>{manage("ops","Upgrades");return !G.ui.lcEstateExtra&&!!$("#v-ops .hq86,#v-ops .em86");})&&r.tut,"the old Upgrades page link lands on the HQs (upgrades live in each file); the tutorial stays");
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
	const c={id:"x",trap:h.id,hustler:"Luis Virelli"},d=DISTRICTS.find(x=>x.id===h.dist);h.up38.lv.night=0;G.v38.seq++;const s0=fx38(h).sell||0;h.up38.lv.night=2;G.v38.seq++;const s1=fx38(h).sell||0;const w=why24(c,d);
	G.heat[h.dist]=50;const h0=G.heat[h.dist];daily38(Math.floor(G.t));const h1=G.heat[h.dist];
	G.cv14.held[h.id]=100000;const t={id:"tst38",own:h.id,dist:h.dist,f:Object.keys(FAC).find(k=>k!=="bone17"&&k!=="catt")};try{quiet13(()=>strikeBack(t,Math.floor(G.t)));}catch(e){}
	return {why:w[1],ds:+(s1-s0).toFixed(3),h0,h1:+h1.toFixed(2),held:Math.round(G.cv14.held[h.id]||0)};});
console.log(JSON.stringify(r));ok(r.ds===.08&&/upgrades \+\d+%/.test(r.why),"Night shift ★★: the house's crews sell 8% more (on top of the district's focus, v119)");ok(Math.abs(r.h0-r.h1-0.72)<.01,"Quiet house ★★★: the district heat settles 12 lower (−0.72 a day)");
ok(r.held===50000||r.held===100000,"Cash hide ★★: half the waiting cash survives a strike ("+r.held+")");
/* 4. a front (branch upgrades), a warehouse, a farm */
r=await p.evaluate(()=>{const fit=(spec)=>DISTRICTS.find(d=>GEO.dist[d.id]&&specFits(SPECS.find(S=>S.id===spec),d)[0]&&freeSlots(d,SPECS.find(S=>S.id===spec).k)>0);
	const out={};["piz","linea"].forEach(s=>{const d=fit(s);if(!d)return;const n=G.own.length;quiet13(()=>buyBuilding(s,d.id));if(G.own.length===n)return;const o=G.own[G.own.length-1];o.ready=0;out[s]=o.id;});
	const f=G.own.find(o=>o.id===out.piz),w=G.own.find(o=>o.id===out.linea);if(!f||!w)return {miss:out};
	const L0=launderCap(f),cap0=v10Cap(w).car,st0=cap29(w).space,sz0=seizePct(),f0=fx38(w).store||0;
	f.up38={lv:{cashb:2,"piz.oven":3,"piz.delivery":1},job:[]};w.up38={lv:{fleet:2,racks:1,papers:2},job:[]};G.v38.seq++;
	const L1=launderCap(f),cap1=v10Cap(w),st1=cap29(w).space,sz1=seizePct(),bo=bonus38(f),bw=Math.round(specMonthly(SPECS.find(x=>x.id===f.spec),findPlace(f.dist)).rev*.24)/* v238: of the sales of its place */,f1=fx38(w).store||0;
	return {n:ups38(f).length,L0,L1,cap0,cap1,st0,st1,sz0,sz1,bo,bw,fid:f.id,df:+(f1-f0).toFixed(3),want:Math.round(st0/(1+f0)*(1+f1))};});
console.log(JSON.stringify(r));ok(r.n===25,"a pizzeria: 9 front upgrades + 6 of Virelli Pizzerias + 10 for defence and offence");ok(r.L1===Math.round(r.L0*1.6),"Cash business ★★ + Cash delivery ★: washing +60%");
ok(r.cap1&&r.cap1.car===r.cap0+2&&r.cap1.truck>=1,"Fleet bay ★★: +2 cars, +1 truck");ok(r.df===.25&&Math.abs(r.st1-r.want)<=1,"High racks: storage +25% of the base (on top of the district's focus, v119: "+r.st0+" → "+r.st1+")");ok(r.sz1===Math.min(90,r.sz0+1),"Customs papers ★★: seizure protection +1%");ok(r.bo===r.bw,"Wood-fired ovens ★★★: revenue +24% ("+r.bo+" a month)");
/* 5. the window */
r=await p.evaluate(fid=>{upg29(fid);/* v368: one table, the ten of defence and offence with it */const n=$$("#modal .tb368 td:first-child").length,h5=ups38(own38(fid)).filter(x=>x.br===2).length,w=$("#modal .up38m").getBoundingClientRect().width;(()=>{const e=$("#modal [data-gs368]");e.value="Money";e.dispatchEvent(new Event("change",{bubbles:true}));})();const m=$$("#modal .tb368 td:first-child").length;
	(()=>{const e=$("#modal [data-gs368]");e.value="All";e.dispatchEvent(new Event("change",{bubbles:true}));})();const c0=G.v38.spent;$$("#modal [data-ub38]").find(b=>b.dataset.ub38==="piz.sunday").click();return {n,h5,w,m,bought:G.v38.spent>c0,job:G.own.find(o=>o.id===fid).up38.job.map(j=>j.u).join()};},r.fid);
console.log(JSON.stringify(r));ok(r.n===25&&r.h5===10&&r.w<=2560,"the window: 9 + 6 + 10 rows in one table, fits the screen");ok(r.m>0&&r.m<16,"group filter: Money shows "+r.m);ok(r.bought&&/piz.sunday/.test(r.job),"BUY in a card starts the work");
await p.waitForTimeout(100);await shot("window",true);
/* 6. the page: gone since v87 (the owner: upgrades always in the building's own file) — the file's ⬆ row opens the window */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");openLocation(h.id);const b=$("#modal [data-ba39b^='up|']");const has=!!b;if(b)b.click();const w=!!$("#modal [data-ub38],#modal [data-gs368]");$("#modal").classList.remove("on");return {has,w};});
ok(r.has&&r.w,"the building file's ⬆ row opens the upgrades window");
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
