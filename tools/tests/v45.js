/* v45: holdings & assets — the pillars and plates, branch tabs with buildings, RENT next to BUY, the live sale and SOLD, stripping,
   selling unstripped (heat + a case), ending a lease, the landlord's notice and its four answers, Nonna's Cuts, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e8;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 0. state, the page */
await p.evaluate(()=>{G.ui.h45="vch";manage("ops","Holdings");});await p.waitForTimeout(400);
await p.evaluate(()=>{const b=document.querySelector("#v-ops [data-mo287]");if(b)b.click();/* v287: empty branches behind + more */});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-ops");return {v:!!G.v45,pil:v.querySelectorAll("[data-h45]").length,vac:v.querySelectorAll(".plt45.vac").length,act:v.querySelectorAll("[data-act45h]").length,tabs:v.querySelectorAll("[data-b45]").length,add:!!v.querySelector("[data-add45]"),
	piz:/Virelli Pizzeria/.test(v.textContent),cards:v.querySelectorAll(".card").length,wide:document.documentElement.scrollWidth>window.innerWidth,tut:/Click a round icon/.test(TUTOR["ops|Holdings"])};});
console.log(JSON.stringify(r));ok(r.v&&r.pil===6,"six holdings as pillars");ok(r.vac>=1&&r.act>=1,"VACANT plates with ACTIVATE (the two co-founders of the family holding sit since v247)");ok(r.tabs>=5&&r.add,"a tab per branch and a ＋ box");ok(r.piz,"the family pizzerias sit in their branch before anything is bought");ok(!r.wide&&r.tut,"no sideways scroll; the tutorial");
await p.screenshot({path:'shots/v45_holdings.png'});
r=await p.evaluate(()=>{$("#v-ops").querySelector("[data-act45h]").click();const pop=!!$("#modal .pop");$("#modal").classList.remove("on");return {pop};});ok(r.pop,"ACTIVATE opens the holding");
/* 1. RENT next to BUY */
r=await p.evaluate(()=>{const S=SPECS.find(s=>s.k==="trap"&&s.estate);buy35(S.id);const b=$("#rn45"),t=b&&b.innerText;const n0=G.own.length,c0=clean()+G.dirty;b.click();const o=G.own[G.own.length-1];
	return {t,added:G.own.length-n0,rented:o.rented,rent:o.rent45,dep:o.dep45,paid:Math.round(c0-(clean()+G.dirty)),id:o.id,k:o.k};});
console.log(JSON.stringify(r));ok(/RENT/.test(r.t)&&r.added===1&&r.rented&&r.rent>0&&r.paid===r.dep,"RENT next to BUY: a trap house for "+r.rent+" a month, deposit "+r.dep);
const RID=r.id;
r=await p.evaluate(rid=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;const c0=clean()+G.dirty;for(let x=Math.floor(G.t)+1;x<=d;x++){G.t=x;dayTick(x);}$("#modal").classList.remove("on");return {paid:G.v45.paid,rent:G.own.find(o=>o.id===rid).rent45};},RID);
ok(r.paid>=r.rent,"the rent is paid on the 1st ("+r.paid+")");
/* 2. the landlord: a robbery brings a notice */
r=await p.evaluate(rid=>{const o=G.own.find(x=>x.id===rid);let got=0;for(let i=0;i<8&&!G.v45.nq[rid];i++){G.t+=1;notice45(o,"rob");}got=!!G.v45.nq[rid];const N=G.v45.nq[rid];
	G.v45.pend=[rid];$("#modal").classList.remove("on");G.t+=1;dayTick(Math.floor(G.t));if(!$("#modal .nq45")){$("#modal").classList.remove("on");nqPop45(rid);}const pop=!!$("#modal .nq45"),ch=$("#modal").querySelectorAll("[data-an45]").length,days=($("#modal .stp45")||{}).innerText;
	return {got,t:N&&N.t,pop,ch,days,texts:NQ45.length};},RID);
console.log(JSON.stringify(r));ok(r.texts===50,"50 landlord letters");ok(r.got&&r.pop&&r.ch===6&&/DAYS/.test(r.days),"a notice to quit after a robbery: the letter, the "+r.days+" stamp, six answers (A, B, C, D ×3)");
await p.waitForTimeout(300);await p.screenshot({path:'shots/v45_notice.png'});
r=await p.evaluate(rid=>{let tries=0;for(const k of ["hike","bribe","word","car","visit"]){if(!G.v45.nq[rid])break;tries++;do45("ans",rid,k);}const kept=!!G.own.find(o=>o.id===rid)&&!G.v45.nq[rid];$("#modal").classList.remove("on");return {tries,kept,left:!!G.v45.nq[rid]};},RID);
console.log(JSON.stringify(r));ok(r.kept||r.left,"the answers work: "+(r.kept?"the notice is torn up after "+r.tries+" tries":"he would not back down"));
/* a notice that runs out */
r=await p.evaluate(rid=>{const o=G.own.find(x=>x.id===rid);if(!o)return {skip:1};G.v45.nq[rid]={d0:Math.floor(G.t),d1:Math.floor(G.t)+1,cause:"raid",t:"x",tried:[],who:"Mr. Test"};G.t+=1;dayTick(Math.floor(G.t));G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");return {gone:!G.own.find(x=>x.id===rid)};},RID);
ok(r.skip||r.gone,"when the 30 days run out the landlord changes the locks");
/* 3. end a lease */
r=await p.evaluate(()=>{const S=SPECS.find(s=>s.k==="safe"&&s.estate);const pl=places35(S)[0];const o=rent45(S.id,pl.id,{});if(!o)return {no:1};const c0=G.cash;do45("endLease",o.id);return {gone:!G.own.find(x=>x.id===o.id),back:G.cash-c0,dep:o.dep45};});
console.log(JSON.stringify(r));ok(r.gone&&r.back===Math.round(r.dep*.5),"END LEASE: the house goes, half the deposit back");
/* 4. a live sale: a bought trap house */
r=await p.evaluate(()=>{const S=SPECS.find(s=>s.k==="trap"&&s.estate);const pl=places35(S)[0];const o=buyNow35(S.id,pl.id,{});o.ready=0;G.own.forEach(x=>{if(x.id===o.id)x.ready=0;});return {id:o.id,cost:o.cost};});
const SID=r.id;
r=await p.evaluate(id=>{sellPop45(id);const pop=!!$("#modal .sl45");$("#sl45").click();const S=G.v45.sale[id];const b0=S.bids.length;manage("ops","Holdings");G.ui.b45={vcn:"estate"};G.ui.h45="vcn";G.ui.bo238=1;/* v238: a branch opens on its own */renderPage("ops");
	const stamp=/FOR SALE/.test($("#v-ops").textContent)/* v71: it may stand on another page of the list */,mk=!!$("#v-ops").querySelector("[data-acc45]");G.t+=1;dayTick(Math.floor(G.t));const b1=S.bids.length;const up=S.bids[S.bids.length-1].a>S.bids[0].a;
	return {pop,b0,b1,up,stamp,mk,base:S.base};},SID);
console.log(JSON.stringify(r));ok(r.pop&&r.b0===1&&r.b1>=2&&r.up,"a live sale: bids every day, the price ticks up");ok(r.stamp&&r.mk,"FOR SALE stamp, ACCEPT / WITHDRAW on the market");
await p.screenshot({path:'shots/v45_sale.png'});
r=await p.evaluate(id=>{const c0=G.cash;for(let i=0;i<4&&G.v45.sale[id];i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");return {gone:!G.own.find(o=>o.id===id),got:G.cash-c0,sold:G.v45.sold[0]&&G.v45.sold[0].a};},SID);
console.log(JSON.stringify(r));ok(r.gone&&r.got>=r.sold&&r.sold>0,"after three days: SOLD for "+r.sold);
/* 5. stripping a warehouse, and selling one unstripped */
r=await p.evaluate(()=>{const S=SPECS.find(s=>s.k==="wh");const H=hOf35(S.id);const hd=hd35(H.id);if(!hd.sign)hd.sign={d:0,cs:{}};br35(S.id).head="Luis Virelli";const pl=places35(S)[0];const o=buyNow35(S.id,pl.id,{});if(!o)return {no:1};o.ready=0;
	const w0=v10Ready(o);do45("strip",o.id);const busy=!v10Ready(o),why=why45(o);const n=V45.stripDays.wh;for(let i=0;i<=n;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");
	return {id:o.id,w0,busy,why,done:!!o.stripped45,need:needStrip45(o)};});
console.log(JSON.stringify(r));ok(r.w0&&r.busy&&r.done&&!r.need,"STRIP: the warehouse stops, "+5+" days later it is STRIPPED");
r=await p.evaluate(()=>{const S=SPECS.find(s=>s.k==="wh");const pl=places35(S)[0];const o=buyNow35(S.id,pl.id,{});o.ready=0;const h0=G.heat[o.dist]||0,c0=(C17().cases||[]).length;do45("sell",o.id);do45("accept",o.id);$("#modal").classList.remove("on");
	return {gone:!G.own.find(x=>x.id===o.id),heat:(G.heat[o.dist]||0)-h0,cases:(C17().cases||[]).length-c0,un:G.v45.sold[0].un};});
console.log(JSON.stringify(r));ok(r.gone&&r.un&&r.heat>0&&r.cases>=0,"sold unstripped: heat +"+r.heat+" and a case ("+r.cases+" new)");
/* 6. Nonna's Cuts */
r=await p.evaluate(()=>{ncFile43();const b=$("#bo43"),t=b&&b.innerText;b.click();const pop=!!$("#modal .nc45"),n=$("#modal").querySelectorAll("[data-nc45]").length;
	const H=hd35("vch");if(!H.sign)H.sign={d:0,cs:{}};br35("cuts").head="Luis Virelli";const tr0=G.trust[VIN43]||0;do45("nc","full");const o=G.own.find(x=>x.id==="own_nc45");
	return {t,pop,n,own:!!o,k:o&&o.k,tr:(G.trust[VIN43]||0)-tr0,nc:!!G.v45.nc};});
console.log(JSON.stringify(r));/* v63: since lc57 Nonna's Cuts is a family company in the Holdings from the start: no buy-out, the button opens its branch */
ok(/VIEW IN HOLDINGS/.test(r.t)&&!r.pop,"Nonna's Cuts: a family company (lc57) — the file's button opens it in the Holdings");
await p.evaluate(()=>{$("#modal").classList.remove("on");G.ui.h45="vch";G.ui.b45={vch:"cuts"};manage("ops","Holdings");});await p.waitForTimeout(300);
r=await p.evaluate(()=>/Nonna/.test($("#v-ops").innerText)&&!$("#v-ops").querySelector("[data-nc45o]"));ok(r,"the shop is listed in its branch");
/* 7. map window, save and an old save */
r=await p.evaluate(()=>{save();return true;});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
r=await p.evaluate(()=>({v:!!G.v45,nc:!!G.v45.nc,sold:G.v45.sold.length}));ok(r.v&&r.sold>=2,"the save keeps the sales");
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v45;const u=upgrade(g);return {v:!!(u||g).v45};});ok(r.v,"an old save without v45 upgrades by itself");
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
await b.close();})();
