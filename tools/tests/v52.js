/* v52: the estate market (listings from the owner's list on random places, turnkey), the estate popup (8-sentence description, rooms, features, staff with a head),
   buying, keep / rent out, rent and upkeep on the 1st, the 30 criminal upgrades and their effects, a cell for a prisoner, the home in LA (Florence house back),
   an estate abroad shows in 🏡 Our Estates (v43b), selling, the Home section moved to Operations › Estate, the map window, an old save with a home. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. the market */
r=await p.evaluate(()=>{const L=market52(),rows=PROP22.reduce((s,P)=>s+P.rows.length,0);let inRange=0,allD=0;
	L.forEach(x=>{const P=P52(x.t),row=P.rows.find(y=>y[0]===x.tier);if(row&&x.price>=row[2]*.999&&x.price<=row[3]*1.001)inRange++;});
	const d=det52(L[0]);const sent=Array.isArray(d.desc)?d.desc.length:(d.desc.match(/[.!?](\s|$)/g)||[]).length;
	L.forEach(x=>{const q=det52(x);if(q.rooms.length>=4&&q.rooms.every(r=>r.d&&r.d.length>20)&&(!q.nS||!!(q.head&&q.head.n))&&q.fe.length>=3)allD++;});
	return {n:L.length,la:L.filter(isLA52).length,abroad:L.filter(x=>!isLA52(x)).length,rows,feat:FEAT52.length,up:UP52.length,inRange,sent,allD,again:market52().map(x=>x.id).join()===L.map(x=>x.id).join()};});
console.log(JSON.stringify(r));
ok(r.n>=V52_N(30)&&r.la>=5&&r.abroad>=5,"the market lists "+r.n+" estates ("+r.la+" in LA, "+r.abroad+" abroad)");
ok(r.inRange===r.n,"every price sits in the owner's total-price range ("+r.inRange+"/"+r.n+")");
ok(r.feat===200&&r.up===42&&r.rows>=43,"200 features, 42 upgrades (12 more since v86), "+r.rows+" estate rows");
ok(r.sent===8,"the description has eight sentences ("+r.sent+")");ok(r.allD===r.n,"every listing has described rooms, a head when there is staff, and features");ok(r.again,"the market is the same within the month");
r=await p.evaluate(()=>{const a=market52().map(x=>x.id);for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));}const b=market52().map(x=>x.id);return {kept:a.filter(x=>b.includes(x)).length,n:b.length,fresh:market52().filter(x=>x.fresh).length};});
ok(r.kept<r.n&&r.n>=30,"the market moves on: "+(r.n-r.kept)+" new listings after 70 days");
/* 2. the page and the popup */
await p.evaluate(()=>{manage("ops","Estate Market");});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const v=$("#v-ops");return {pg:!!v.querySelector(".fe52"),rows:v.querySelectorAll("tbody tr").length,ii:!!TUTOR["ops|Estate Market"]&&!!TUTOR["ops|Our Homes"],side:document.documentElement.scrollWidth<=innerWidth+2&&v.scrollWidth<=v.clientWidth+2};});
ok(r.rows>=30,"Operations › Estate › Estate Market shows the listings ("+r.rows+" rows)");ok(r.ii,"both pages have a tutorial ⓘ");ok(r.side,"no sideways scroll");
await p.screenshot({path:'shots/v52_market.png'});
await p.evaluate(()=>{$("#v-ops").querySelector("[data-e52]").click();});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const m=$("#modal.on .pop.es52");if(!m)return {};const tabs=[...m.querySelectorAll("[data-tb52]")].map(x=>x.dataset.tb52);const seen={};
	tabs.forEach(k=>{m.querySelector(`[data-tb52="${k}"]`).click();const M=$("#modal.on .pop.es52");seen[k]=M.textContent.length;});const M=$("#modal.on .pop.es52");
	return {tabs,seen,buy:!!M.querySelector("[data-by52],.buy.g"),pic:!!M.querySelector(".pic,[data-pic]")||/picture/i.test(M.textContent),over:M.scrollWidth<=M.clientWidth+2};});
console.log(JSON.stringify(r));ok(r.tabs&&r.tabs.length>=5,"the estate popup has its tabs: "+(r.tabs||[]).join(", "));ok(r.over,"the popup does not scroll sideways");
await p.evaluate(()=>{G.ui.t52="desc";});await p.screenshot({path:'shots/v52_popup.png'});
/* 3. buying an LA estate and one abroad, keep, rent, the 1st */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");G.cash=5e9;G.dirty=0;try{Object.keys(CONT_INFO).forEach(c=>{contState(c).open=true;});}catch(e){}/* v151: a month's market may hold no open estate at a resort abroad (it depends on the seed) - step the months until it does */let L,la,ab;for(let k=0;k<60;k++){L=market52().filter(x=>typeof lcMarketOpen!=="function"||lcMarketOpen(x));la=L.filter(isLA52).sort((a,b)=>b.tier-a.tier)[0];ab=L.filter(x=>!isLA52(x)&&pl43b(x.key.slice(2))).sort((a,b)=>b.price-a.price)[0];if(la&&ab)break;G.t+=30;}
	const c0=clean();const a=ACT52.buy(la.id),w=ACT52.buy(ab.id);const paid=c0-clean();
	const h=G.v43b.homes.find(x=>x.v52===w);return {a,w,paid:Math.round(paid),want:la.price+ab.price,gone:!findL52(la.id),abroad:!!h,upk:h&&h.upk,heat:G.heatSelf||0};});
console.log(JSON.stringify(r));ok(r.a&&r.w&&Math.abs(r.paid-r.want)<2,"buying pays the asking price in clean money");ok(r.gone,"a bought listing leaves the market");
ok(r.abroad&&r.upk>0,"an estate abroad shows in 🏡 Our Estates with its upkeep");
const A=r.a,W=r.w;
r=await p.evaluate(([a,w])=>{ACT52.use(w,"rent");const rented=!G.v43b.homes.some(x=>x.v52===w);const o=own52(w),k=own52(a);
	const d=Math.floor(G.t);let n=d+1;while(dateOf(n).d!==1)n++;for(let x=d+1;x<=n;x++){G.t=x;dayTick(x);}const last=G.v52.last;
	return {rented,rent:o.L.rent,last,keep:keepCost52(k)};},[A,W]);
console.log(JSON.stringify(r));ok(r.rented,"a let estate leaves Our Estates");ok(r.last&&r.last.rent===r.rent&&r.last.cost>=r.keep,"on the 1st the rent comes in and the kept estate costs its staff and upkeep");
/* 4. the home */
r=await p.evaluate(a=>{const o=own52(a),lk=homeWhy52(o);G.rep.respect=999;G.rep.image=999;G.rep.honour=999;Object.keys(G.rep).forEach(k=>G.rep[k]=999);const why=homeWhy52(o);ACT52.home(a);
	const ab=G.v52.own.find(x=>!isLA52(x.L));return {lk,why,home:G.v52.home===a,lvl:G.home19.lvl,name:homeName52(),abroad:homeWhy52(ab)};},A);
console.log(JSON.stringify(r));ok(r.home&&r.lvl>=1,"an LA estate becomes home (ladder level "+r.lvl+")");ok(/Los Angeles/.test(r.abroad),"an estate abroad cannot be home");
await p.evaluate(()=>{$("#modal").classList.remove("on");manage("ops","Our Homes");});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const v=$("#v-ops");return {pg:v.querySelectorAll("[data-u52],[data-us52]").length>0||/florence/i.test(v.textContent),flo:/florence/i.test(v.textContent),side:v.scrollWidth<=v.clientWidth+2};});
ok(r.pg&&r.flo,"Our Homes lists the estates and the way back to Florence");ok(r.side,"Our Homes: no sideways scroll");
await p.screenshot({path:'shots/v52_homes.png'});
r=await p.evaluate(()=>{ACT52.florence();return {home:!!row268()&&G.v52.home===row268().id,lvl:G.home19.lvl};});ok(r.home&&r.lvl===0,"BACK TO FLORENCE: the row house again (v268)");
/* 5. the upgrades */
r=await p.evaluate(a=>{const o=own52(a);G.cash=5e9;const fits=UP52.filter(U=>!upFits52(o,U)).map(U=>U[0]);const D=DISTRICTS[0],T={type:"area",dist:D.id,f:(D.pw[0]||[])[0]},tm=(G.crew||[]).slice(0,1),s0=seizePct(),r0=riskOf("meet",T,tm,tm[0]);
	fits.forEach(u=>ACT52.up(a,u));const started=Object.keys(o.up).length;const d=Math.floor(G.t);for(let x=d+1;x<=d+50;x++){G.t=x;dayTick(x);}
	const done=Object.values(o.up).filter(x=>x.done).length,F=fx52(),s1=seizePct(),r1=riskOf("meet",T,tm,tm[0]);
	const cell=places46().some(x=>x.id==="e52:"+a);return {fits:fits.length,started,done,F,s0,s1,r0:r0&&r0.risk,r1:r1&&r1.risk,cell,capOK:Object.keys(V52.caps).every(k=>F[k]<=V52.caps[k])};},A);
console.log(JSON.stringify(r));ok(r.started===r.fits&&r.done===r.fits,"every fitting upgrade is built and finished ("+r.done+")");
ok(r.s1>=r.s0&&r.F.seize>0,"the vault and the counting room lower the seizure risk ("+r.s0+" → "+r.s1+")");ok(r.r1==null||r.r0==null||r.r1<=r.r0,"the upgrades lower the meeting risk ("+r.r0+" → "+r.r1+")");
ok(r.cell,"the soundproof cell holds a prisoner (The Circle)");ok(r.capOK,"the bonuses stop at their caps");
await p.evaluate(a=>{$("#modal").classList.remove("on");G.ui.t52="up";est52("o:"+a);},A);await p.waitForTimeout(300);await p.screenshot({path:'shots/v52_upgrades.png'});
/* 6. selling, the old Home section */
r=await p.evaluate(w=>{$("#modal").classList.remove("on");const b0=G.bank,o=own52(w),v=value52(o);ACT52.sell(w);return {got:Math.round(G.bank-b0),v,gone:!own52(w)};},W);
ok(r.gone&&r.got===r.v,"SELL: 90% back as clean money");
r=await p.evaluate(()=>{manage("crew","Home");const s=G.ui.sec26||"";const crewHome=(MERGE26.crew||[]).some(x=>x[1].includes("Home"));return {tab:G.ui.tab||"",s,crewHome};});
ok(!r.crewHome,"the Home section left Family & Crew");
r=await p.evaluate(()=>{buyHome43b&&buyHome43b();return {w:ui52().w};});ok(r.w==="abroad","\"buy a home abroad\" opens the market abroad");
/* 7. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v52);await mw.waitForTimeout(800);
const n0=await p.evaluate(()=>G.v52.own.length);
await mw.evaluate(()=>{const L=market52().find(x=>typeof lcMarketOpen!=="function"||lcMarketOpen(x))||market52()[0];do52("buy",L.id);});await p.waitForTimeout(800);
r=await p.evaluate(n=>G.v52.own.length-n,n0);ok(r===1,"a purchase from the map window goes through the main window");await mw.close();
/* 8. an old save with a house */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v52;g.home19={lvl:3};const u=upgrade(g)||g;const keepG=G;G=u;SY52=0;ready52();const o=G.v52.own[0];const res={has:!!u.v52,n:G.v52.own.length,home:G.v52.home===(o&&o.id),lvl:G.home19.lvl,t:o&&o.L.t,la:o&&isLA52(o.L)};G=keepG;SY52=0;return res;});
console.log(JSON.stringify(r));ok(r.has&&r.n===1&&r.home&&r.lvl===3&&r.la,"an old save: the old house becomes an LA estate and stays home");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
function V52_N(n){return n;}
