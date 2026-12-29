// v164 (Session 94): the street breathes. Lazy state G.v164 {md, ex, tf, tfl, cool, fp, seq, log, rent}.
// 1. district moods: every LA district, open place and painted-city zone can take one; the same seed gives the same moods; 3–8 months;
//    a crime wave that ended makes the church likelier; nothing is made before the first use.
// 2. a mood feeds heat every day (a wave up, gentrification and the church down; the cap and the floor hold).
// 3. a mood feeds rent: our building in a gentrifying district earns 12 % more and costs 10 % more upkeep; a wave cuts 10 %.
// 4. a mood feeds recruits: The Well's fee in a city in a crime wave is 20 % lower and says why.
// 5. prices: a season per drug, the cartels' kilos into a city lower the price (their own products only by their own kilos),
//    pxHist of another city follows; a task force on a rival lifts Los Angeles prices 4 %.
// 6. task forces: the hottest organisation is the target; 3–6 months; a rival's power is cut 20 %; on Bone 17 every pickup is
//    5 points riskier and heat climbs where we own a building; it ends, cools down, and the alert names what it does.
// 7. the front page: the 1st prints the month — a task force leads; four items at most; twelve editions kept; nothing in G.papers.
// 8. the screens: the banner in Codex › Story › Front Pages, the popup with its editions; the mood line in the district panel
//    (Los Angeles and a painted city) in the main window and in the map window.
// 9. an old save loads; 400 days run with no page error and the state stays small.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v164/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};
	window.A164=[];const _a=alert;alert=function(o){A164.push(o||{});return _a.apply(this,arguments);};});
/* 1 */
let r=await p.evaluate(()=>{const o={lazy:!G.v164};const L=pl164(),ids=new Set(L.map(x=>x.r.id));o.n=L.length;o.all=DISTRICTS.every(d=>ids.has(d.id))&&allPlaces23().every(x=>ids.has(x.id))&&pcZones120().every(z=>ids.has(z.id));
	const day=Math.floor(G.t)+1;let a,b2;v164Fix();const keep=JSON.stringify(G.v164);mdMonth164(day);a=JSON.stringify(G.v164.md);G.v164=JSON.parse(keep);mdMonth164(day);b2=JSON.stringify(G.v164.md);o.same=a===b2;
	const M=Object.values(G.v164.md);o.cnt=M.length;o.len=M.every(m=>m.u-m.d>=Math.round(3*30.44)&&m.u-m.d<=Math.round(8*30.44));
	const r0=DISTRICTS.find(d=>(d.t||[]).includes("urban-poor"))||DISTRICTS[0];const w1=wt164(r0,null,new Set()).church;G.v164.ex[r0.id]={k:"wave",u:day};const w2=wt164(r0,null,new Set()).church;delete G.v164.ex[r0.id];o.back=w2-w1;
	o.war=wt164(r0,null,new Set([r0.id])).wave-wt164(r0,null,new Set()).wave;return o;});
T(r.lazy&&r.all&&r.n>600,`${r.n} places can take a mood (every LA district, open place and painted-city zone); nothing made before the first use`);
T(r.same&&r.cnt>0&&r.len,`the same seed gives the same moods (${r.cnt} on the first month), each 3–8 months`);
T(r.back===3&&r.war===3,`a crime wave that just ended makes the church likelier (+${r.back}); a war makes a wave likelier (+${r.war})`);
/* 2 */
r=await p.evaluate(()=>{const V=v164Fix(),o={};V.md={};V.md.sla={k:"wave",d:0,u:9999};V.md.watts={k:"gent",d:0,u:9999};V.md.ela={k:"church",d:0,u:9999};V.md.dtla={k:"wave",d:0,u:9999};
	G.heat.sla=50;G.heat.watts=50;G.heat.ela=4;G.heat.dtla=90;mdDay164();o.w=+(G.heat.sla-50).toFixed(2);o.g=+(G.heat.watts-50).toFixed(2);o.c=G.heat.ela;o.cap=G.heat.dtla;V.md={};return o;});
T(r.w===0.3&&r.g===-0.12&&r.c===4&&r.cap===90,`a mood feeds heat each day: crime wave ${r.w}, gentrification ${r.g}; the floor (${r.c}) and the cap (${r.cap}) hold`);
/* 3 */
r=await p.evaluate(()=>{G.cash=(G.cash||0)+5e6;G.bank=(G.bank||0)+5e6;let B=null;for(const S of SPECS){if(!S.rev)continue;for(const d of ["sla","watts","ela","dtla","compton"]){const D=DISTRICTS.find(x=>x.id===d);if(!D)continue;try{if(!specFits(S,D)[0]||!freeSlots(D,S.k))continue;const n=G.own.length;buyBuilding(S.id,d);if(G.own.length>n){B=G.own[G.own.length-1];break;}}catch(e){}}if(B)break;}
	if(!B)return {none:1};$("#modal").classList.remove("on");B.ready=0;const V=v164Fix(),S=SPECS.find(x=>x.id===B.spec),m=specMonthly(S,findPlace(B.dist));
	V.md={};const r1=monthlyBuildings();V.md[B.dist]={k:"gent",d:0,u:99999};const r2=monthlyBuildings();const R2=Object.assign({},V.rent);V.md[B.dist]={k:"wave",d:0,u:99999};const r3=monthlyBuildings();const R3=Object.assign({},V.rent);V.md={};
	return {dist:B.dist,rev:m.rev,cost:m.cost,g:[r2[0]-r1[0],r2[1]-r1[1],R2.rv,R2.cs],w:[r3[0]-r1[0],r3[1]-r1[1],R3.rv],B:B.id};});
T(!r.none&&r.g[0]===Math.round(r.rev*.12)&&r.g[1]===Math.round(r.cost*.10)&&r.g[2]===r.g[0]&&r.g[3]===r.g[1]&&r.w[0]===Math.round(r.rev*-.10)&&r.w[1]===0,
	`a mood feeds rent: our building in ${r.dist} earns ${r.g&&r.g[0]} more (12 % of ${r.rev}) and costs ${r.g&&r.g[1]} more upkeep in gentrification; ${r.w&&r.w[0]} in a crime wave`);
/* 4 */
r=await p.evaluate(()=>{const W=well133();const E=Object.values(W.by).flat().find(e=>e&&e.x&&e.x.city);if(!E)return {none:1};const V=v164Fix(),city=E.x.city;V.md={};V.seq++;
	W.cd.delete(E.x.n);const c1=cand133(W,E),f1=c1.fee;pl164().filter(x=>x.city===city).forEach(x=>V.md[x.r.id]={k:"wave",d:0,u:99999});V.seq++;W.cd.delete(E.x.n);const c2=cand133(W,E);
	const o={city,f1,f2:c2.fee,how:c2.how,again:cand133(W,E).fee===c2.fee};V.md={};V.seq++;W.cd.delete(E.x.n);cand133(W,E);return o;});
T(!r.none&&r.f1>0&&r.f2===Math.round(r.f1*.8)&&/crime wave in/.test(r.how)&&r.again,`a mood feeds recruits: in ${r.city} in a crime wave The Well asks ${r.f2} for ${r.f1} ("${String(r.how).split(" · ").pop()}")`);
/* 5 */
r=await p.evaluate(()=>{const o={},y=dateOf(G.t).y;const dayOf=(m)=>{for(let d=0;d<800;d++){const D=dateOf(d);if(D.m===m&&D.d===15)return d;}return 0;};
	o.dec=+seas164("coke",dayOf(11)).toFixed(3);o.jun=+seas164("coke",dayOf(5)).toFixed(3);o.none=seas164("nothing",dayOf(5));
	G.v139=G.v139||{};const kg=G.v139.kg,kgl=G.v139.kgl;G.v139.kg={};G.v139.kgl={};const a=pxIdx("Los Angeles","coke"),aq=pxIdx("Los Angeles","qp");const c2=pxCities().find(c=>c!=="Los Angeles");const h1=pxHist(c2,"coke",5);
	G.v139.kg={"Los Angeles":{c:40,q:0}};G.v139.kgl={"Los Angeles":{c:40,q:0}};const b2=pxIdx("Los Angeles","coke"),bq=pxIdx("Los Angeles","qp");
	G.v139.kg[c2]={c:40,q:0};G.v139.kgl[c2]={c:40,q:0};const h2=pxHist(c2,"coke",5);G.v139.kg=kg||{};G.v139.kgl=kgl||{};
	o.sup=+(b2/a).toFixed(3);o.q=+(bq/aq).toFixed(3);o.hist=+(h2[4]/h1[4]).toFixed(3);o.c2=c2;
	const V=v164Fix();const a1=pxIdx("Los Angeles","meth");V.tf={f:"crips",d:G.t,u:G.t+90,n:3,v:1};const a2=pxIdx("Los Angeles","meth");V.tf=null;o.tf=+(a2/a1).toFixed(3);return o;});
T(r.dec===1.06&&r.jun===0.94&&r.none===1,`prices follow the season: cocaine ×${r.dec} in December, ×${r.jun} in June`);
T(r.sup===0.9&&r.q===1&&r.hist===0.9,`prices follow supply: 40 kg of the cartels' cocaine into Los Angeles → ×${r.sup} (our own Queen's Powder ×${r.q}); ${r.c2}'s price line ×${r.hist}`);
T(r.tf===1.04,`a task force on a rival lifts Los Angeles street prices ×${r.tf}`);
/* 6 */
r=await p.evaluate(()=>{const V=v164Fix(),o={},p0=V164.tf.p;V.tf=null;V.cool=0;V.tfl=[];const day=Math.floor(G.t);V164.tf.p=1;const A0=A164.length;
	const H=hot164();o.top=H[0]&&H[0].f;const t=tfMonth164(day);o.f=t.start&&t.start.f;o.n=t.start&&t.start.n;
	const d=DISTRICTS.find(x=>(x.pw||[]).some(q=>q[0]===o.f));const f1=facPower(d.id,o.f);const T0=V.tf;V.tf=null;const f0=facPower(d.id,o.f);V.tf=T0;o.cut=+(f1/f0).toFixed(3);
	V.tf.u=day;const e=tfMonth164(day);o.end=!!e.end&&V.tfl[0]&&V.tfl[0].f===o.f;o.cool=V.cool-day;o.none=!V.tf;
	const dd={side:"sell",sup:"sinaloa",kg:5,dist:"sla",veh:""};const r0=pickupRisk24(dd);V.tf={f:"bone17",d:day,u:day+90,n:3,v:1};o.risk=pickupRisk24(dd)-r0;
	const mine=ourDists164()[0];G.heat[mine]=40;tfDay164();o.heat=+(G.heat[mine]-40).toFixed(2);o.mine=mine;V.tf=null;V.cool=0;
	V.tfl=[];V164.tf.p=p0;return o;});
T(r.f===r.top&&r.n>=3&&r.n<=6,`a task force picks the hottest organisation (${r.f}) for ${r.n} months`);
T(r.cut===0.8,`the target's power in Los Angeles is cut ×${r.cut}`);
T(r.end&&r.cool===61&&r.none,`it ends, goes into the list and cools down ${r.cool} days`);
T(r.risk===5&&r.heat===0.25,`on Bone 17 a pickup is ${r.risk} points riskier and heat climbs ${r.heat} a day in ${r.mine}`);
/* 7 */
r=await p.evaluate(()=>{const V=v164Fix(),o={},p0=V164.tf.p;V164.tf.p=1;V.tf=null;V.cool=0;V.fp=[];let day=Math.floor(G.t)+1;while(dateOf(day).d!==1)day++;
	const P0=(G.papers||[]).length,A0=A164.length;G.t=day;dayTick(day);V164.tf.p=p0;const ed=V.fp[0];o.lead=ed&&ed.head;o.items=ed&&ed.items.length;o.tf=V.tf&&V.tf.f;
	o.alert=A164.slice(A0).some(a=>/task force/i.test(a.title||"")&&(a.lines||[]).some(l=>/months/.test(l)));o.pap=(G.papers||[]).slice(P0).some(p=>/TASK FORCE/.test(p.head||""));
	for(let i=0;i<14;i++){day++;while(dateOf(day).d!==1)day++;fpMake164(day);}o.keep=V.fp.length;o.ym=V.fp[0].ym;G.t=Math.floor(G.t);$("#modal").classList.remove("on");return o;});
T(/TASK FORCE/.test(r.lead||"")&&r.items<=4&&r.alert,`the 1st prints the month: a task force leads ("${r.lead}"), ${r.items} items, and the alert names its months`);
T(r.keep===12&&!r.pap,`twelve editions are kept (newest ${r.ym}); nothing goes into G.papers`);
/* 8 */
r=await p.evaluate(()=>new Promise(res=>{$("#modal").classList.remove("on");const pp=$("#paper");if(pp)pp.remove();manage("dossier","Front Pages");setTimeout(()=>{const o={};const bn=document.querySelector(".fpb164w");o.h=bn?Math.round(bn.getBoundingClientRect().height):0;o.txt=bn?bn.textContent:"";
	const bt=document.querySelector("[data-fpo164]");if(bt)bt.click();setTimeout(()=>{o.pop=document.querySelectorAll("#modal.on .fpp164").length;o.on=document.querySelectorAll("#modal.on .fpp164.on").length;const ch=document.querySelectorAll("#modal [data-fp164]");if(ch[2])ch[2].click();
		const on=document.querySelector("#modal .fpp164.on");o.sw=!!on&&on.dataset.fpd164===(ch[2]&&ch[2].dataset.fp164);$("#modal").classList.remove("on");
		const V=v164Fix();V.md.sla={k:"wave",d:G.t,u:G.t+100};G.ui.level="city";G.ui.sel="sla";G.ui.dsub="info";renderPanel();o.la=(document.querySelector("#dpanel .md164")||{}).textContent||"";
		const C=Object.keys(PC120)[0],z=PC120[C].zones[0];V.md[z.id]={k:"church",d:G.t,u:G.t+100};enterSD55("",C);selectSD55(z.id);o.sd=(document.querySelector("#dpanel .md164")||{}).textContent||"";o.C=C;o.z=z.id;res(o);},400);},600);}));
T(r.h>0&&r.h<290/* v275: the large letters */&&/month on the street/.test(r.txt),`Codex › Story › Front Pages has the one-line banner (${r.h} px)`);
T(r.pop>=12&&r.on===1&&r.sw,`READ THE FRONT PAGE opens the paper with its ${r.pop} editions; a chip switches the edition`);
T(/Crime wave/.test(r.la)&&/church/i.test(r.sd),`the district panel shows the mood (Los Angeles: "${r.la.slice(0,40)}…"; ${r.C}: "${r.sd.slice(0,30)}…")`);
const zz=[r.C,r.z];await p.evaluate(([C,z])=>{const V=v164Fix();V.md[z]={k:"gent",d:G.t,u:G.t+100};V.seq++;},zz);
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));
await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1500);
r=await mw.evaluate(([C,z])=>{enterSD55("",C);selectSD55(z);return (document.querySelector("#dpanel .md164")||{}).textContent||"";},zz);
T(/Gentrification/.test(r)&&!merr.length,`the map window's district panel shows the mood set in the main game ("${r.slice(0,30)}…")`+(merr.length?" — "+merr[0]:""));await mw.close();
/* 9 */
r=await p.evaluate(()=>{delete G.v164;const s=JSON.stringify(G);G=JSON.parse(s);upgrade&&upgrade(G);const A0=A164.length,t0=Date.now();
	for(let i=0;i<400;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}
	const V=G.v164||{};return {ms:Date.now()-t0,md:Object.keys(V.md||{}).length,fp:(V.fp||[]).length,tfl:(V.tfl||[]).length+(V.tf?1:0),size:JSON.stringify(V).length,log:(V.log||[]).length,k:[...new Set(Object.values(V.md||{}).map(m=>m.k))].length};});
T(r.md>10&&r.md<250&&r.k===3&&r.fp===12&&r.size<40000&&r.log<=80,`an old save without v164: 400 days ran (${r.ms} ms) — ${r.md} moods of 3 kinds, ${r.tfl} task forces, ${r.fp} front pages, ${r.size} bytes`);
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`v164: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
