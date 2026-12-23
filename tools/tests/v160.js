// v160 (Session 90): the money check — what the screens promise is what arrives.
// 1. buildings: a month's building revenue equals the rows' promises (plus the family pizzerias) to the dollar.
// 2. rent: a rented house's rent leaves on the 1st, and its file names the rent.
// 3. a project stake pays its yield as promised (prjInc13 = the payout).
// 4. the Plug: a deal taken drops its kilos into the stash and bills them (kg × price a kg).
// 6. the popup click audit's two dead buttons: a trap house's needs chips (v122) and the calendar's ＋ N more answer.
// 5. street lines: the figure the pages show (lineNet13) is what a day pays — supply, a full trap house and the crew's level counted;
//    a crowded house promises less than the old figure; the daily payout keeps its weights.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{G=newState("GG-t160");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();
	G.cash=5e8;G.bank=5e8;G.dirty=5e8;for(const k in G.rep)G.rep[k]=Math.max(G.rep[k]||0,400);});
/* 1 */
let r=await p.evaluate(()=>{const M=document.querySelector("#modal");let n=0;
	SPECS.filter(S=>!S.estate&&S.grp!=="home"&&(S.rev||0)>0).forEach(S=>{const d=DISTRICTS.find(d=>{try{return specFits(S,d)[0]&&specCost(S,d)!=null&&freeSlots(d,S.k)>0;}catch(e){return false;}});if(!d)return;
		const k=(G.own||[]).length;try{buyBuilding(S.id,d.id);}catch(e){return;}if(G.own.length>k){G.own[G.own.length-1].ready=0;n++;}});M.classList.remove("on");
	const prom=(G.own||[]).filter(o=>!o.rented).reduce((s,o)=>s+specMonthly(SPECS.find(x=>x.id===o.spec),findPlace(o.dist)).rev,0)+familyCos22().reduce((s,[, , ,sp="piz"])=>s+((SPECS.find(y=>y.id===sp)||{}).rev||0),0);
	let prm=prom;/* v238: the place, the routes and the name count too: what the page of each branch shows */const _mb=monthlyBuildings;let cap=null;monthlyBuildings=function(){prm=ix238().l.filter(x=>x.ok).reduce((s,x)=>s+mon238(x).rev,0)+G.own.reduce((s,o)=>s+fsv238(o).v,0);const b0=G.v36.cur.inc.bld||0;const r=_mb.apply(this,arguments);cap={rev:r[0],bld:(G.v36.cur.inc.bld||0)-b0};return r;};
	for(let i=0;i<40&&!cap;i++){G.t+=1;dayTick(Math.floor(G.t));M.classList.remove("on");}monthlyBuildings=_mb;return {n,prom:prm,cap};});
T(r.n>=15&&r.cap&&r.cap.rev===r.prom&&r.cap.bld===r.prom,`${r.n} buildings: the month pays ${r.cap&&r.cap.rev} — promised ${r.prom}; the books show the same`);
/* 2 */
r=await p.evaluate(()=>{const S=SPECS.find(x=>x.k==="trap"&&x.grp==="b17")||SPECS.find(x=>x.k==="trap"),d=DISTRICTS.find(d=>{try{return rentOf45(S,d);}catch(e){return false;}});const o=rent45(S.id,d.id);
	const f=month39b(o),row=f.rows.find(w=>/Rent/.test(w[0]));const M=document.querySelector("#modal");let paid=null;
	for(let i=0;i<40&&paid==null;i++){G.t+=1;const day=Math.floor(G.t);dayTick(day);M.classList.remove("on");if(dateOf(day).d===1)paid=G.v45.paid;}return {rent:o.rent45,row,paid,net:f.net};});
T(r.paid===r.rent,`a rented trap house: ${r.rent} a month leaves on the 1st (${r.paid})`);
T(r.row&&r.row[1]===-r.rent&&r.net<=-r.rent,"its file names the rent: "+JSON.stringify(r.row));
/* 3 */
r=await p.evaluate(()=>{const A=prjAll().map(x=>x.p).filter(p=>{const ph=prjPhase(p,PMON());return ph>=0&&ph<4;});const pj=A[0],n0=(G.proj.stakes||[]).length;prjJoin(pj.id,1,0);document.querySelector("#modal").classList.remove("on");
	const s=G.proj.stakes[n0];s.paid=s.price;s.p.born=PMON()-s.p.D-1;const shown=prjInc13(),b0=G.bank;prjMonthly();document.querySelector("#modal").classList.remove("on");return {got:G.bank-b0,shown:Math.round(shown),y:s.p.y};});
T(r.got>0&&r.got===r.shown,`an open project pays its ${r.y}% a year: ${r.got} a month, as shown (${r.shown})`);
/* 4 */
r=await p.evaluate(()=>{const o=offers24().find(x=>x.side==="buy"&&isSyn82(x.sup))||offers24().find(x=>x.side==="buy");if(!o)return null;const k0=G.stash[o.prod]||0;accept24(o.id);document.querySelector("#modal").classList.remove("on");
	const D=dl24(),d=D.deals[D.deals.length-1];const M=document.querySelector("#modal");for(let i=0;i<20&&!(d.owed>0)&&!d.why;i++){G.t+=1;dayTick(Math.floor(G.t));M.classList.remove("on");}
	return {kg:o.kg,price:o.price,drops:o.drops,left:d.left,got:(G.stash[o.prod]||0)-k0,owed:d.owed,why:d.why||""};});
T(r&&(r.owed>0||/gone/.test(r.why))&&(r.got===r.kg||/gone/.test(r.why))&&r.owed===r.kg*r.price,r?`the Plug: the first drop ${r.got===r.kg?"brings "+r.got+" kg":"was lost at the pickup (the debt stays, as the game says)"} and bills ${r.owed} (${r.kg} kg × ${r.price})`:"no Plug offer");
/* 5 */
r=await p.evaluate(()=>{const M=document.querySelector("#modal");const LA=DISTRICTS.filter(d=>GEO.dist[d.id]);
	const S=SPECS.find(x=>x.k==="trap"&&x.grp==="b17")||SPECS.find(x=>x.k==="trap");let h=null;for(const d of LA){try{if(specFits(S,d)[0]&&freeSlots(d,"trap")){buyBuilding(S.id,d.id);h=G.own[G.own.length-1];h.ready=0;break;}}catch(e){}}
	G.stash.coke=2000;G.stash.meth=2000;
	for(const d of LA){for(let k=0;k<4;k++){const ld=hand24("dealer",d.id);G.crewState[ld]={st:"idle",until:0};try{quiet13(()=>newCrew25(d.id,{hustler:ld,house:h.id,prod:k%2?"meth":"coke",pur:0,tier:0,arm:0,veh:""}));}catch(e){}}if(G.sc24.crews.length>=8)break;}
	M.classList.remove("on");for(let i=0;i<8;i++){G.t+=1;dayTick(Math.floor(G.t));M.classList.remove("on");}
	const L=G.lines||[],sup=G.sc24.crews.map(c=>c.sup25==null?1:c.sup25),raw=L.reduce((s,l)=>s+LN160(l),0),prom=L.reduce((s,l)=>s+lineNet13(l),0);
	const H=()=>Object.values((G.cv14||{}).held||{}).reduce((a,b)=>a+b,0),d0=G.dirty,h0=H();linesDaily();const day=G.dirty-d0+H()-h0;
	return {n:L.length,crews:G.sc24.crews.length,cut:sup.filter(x=>x<.999).length,raw:Math.round(raw),prom:Math.round(prom),day:Math.round(day*30)};});
T(r.n>=4,`${r.n} street lines on ${r.crews} corner crews`);
T(Math.abs(r.prom-r.day)<=Math.max(30,r.day*.01),`the lines promise ${r.prom} a month; a day pays ${r.day} a month`);
T(r.cut>0?r.prom<r.raw:true,`a full house cuts what its crews sell (${r.cut} crews cut): ${r.prom} promised, the old figure said ${r.raw}`);
/* 6 */
const {rich,LIST}=require('./pops111.js');const {LIST2}=require('./pops111b.js');await rich(p);
r=await p.evaluate(([L,L2])=>{const A=eval(L).concat(eval(L2)),m=$("#modal"),out={};STK32.length=0;m.classList.remove("on");A.find(x=>x[0]==="building file")[1]();
	const btn=m.querySelector(".nc122[data-ba39b]");out.bag=btn?btn.dataset.ba39b:"";if(btn){const h=m.innerHTML;btn.click();out.open=m.innerHTML!==h&&m.classList.contains("on");}
	STK32.length=0;m.classList.remove("on");m.innerHTML="";A.find(x=>x[0]==="calendar")[1]();return out;},[LIST,LIST2]);
T(!r.bag||r.open,r.bag?`a trap house's file: the chip "${r.bag}" opens its window`:"no missing staff chip in this game (skipped)");
await p.waitForTimeout(600);
r=await p.evaluate(()=>{const m=$("#modal"),mo=m.querySelector(".cc81 .ce81.mo");if(!mo||mo.hidden)return null;const hid=m.querySelectorAll(".cc81 [data-ce81][hidden]").length;mo.click();
	const n=m.querySelectorAll("[data-cm160]").length,x=m.querySelector("[data-cm160]");const t0=G.ui.tab;if(x)x.click();return {hid,n,went:!!x};});
T(!r||(r.n===r.hid&&r.went),r?`the calendar's ＋ more lists the ${r.hid} entries that did not fit (${r.n}); each goes where it goes`:"the calendar fits whole in this game (skipped)");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv160: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
