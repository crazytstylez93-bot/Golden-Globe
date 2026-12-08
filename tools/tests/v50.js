/* v50: made men, promotions, ambition — the three ladders, PROMOTE does the real thing (soldier, lieutenant, made man, capo),
   loyalty and the organisations' names, Bone 17's name in convinceChance32, ambitious offers (accept, decline, promise kept / broken),
   the leak on low loyalty, the two pages, the person page's PROMOTE stacks the ladders, old saves get G.v50. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
r=await p.evaluate(()=>!!(G.v50&&G.v50.gr&&G.v50.amb&&G.v50.rep));ok(r,"G.v50 exists");
/* 1. a new man climbs Bone 17 */
r=await p.evaluate(()=>{const n=CONTACTS[5][0];join50(n);G.trust[n]=95;const o={n,r0:rung50(n,"b")};ACT50.promote(n,"b");o.r1=rung50(n,"b");
	G.v40.lv[n]=3;ACT50.promote(n,"b");o.hustler=rung50(n,"b");G.cash=1e7;const X=next50(n,"c");o.oathNeed=X&&X.need.map(x=>x[1]).join(",");return o;});
ok(r.r0===0&&r.r1===1,"Runner → Soldier is stored "+JSON.stringify(r));
r=await p.evaluate(()=>{const n=CONTACTS[5][0];G.v50.gr[n].b=1;const sc=G.sc24||{};const fake=!(sc.crews||[]).length;
	if(!G.v37)return "no v37";const before=rung50(n,"b");try{ACT43C.lt(n);}catch(e){return "lt err "+e.message;}return [before,rung50(n,"b")];});
ok(Array.isArray(r)&&r[1]===3,"a lieutenant seat counts as the Lieutenant rung "+JSON.stringify(r));
/* 2. made man and capo */
r=await p.evaluate(()=>{const n=CONTACTS[5][0];G.v40.lv[n]=4;G.trust[n]=95;if(G.recruits&&G.recruits[n])G.recruits[n].loy=95;G.cash=1e7;G.dirty=1e7;const c0=rung50(n,"c");ACT50.promote(n,"c");const c1=rung50(n,"c");ACT50.promote(n,"c");return [c0,c1,rung50(n,"c"),!!G.made[n]];});
ok(r[1]===1&&r[3],"PROMOTE swears in a made man "+JSON.stringify(r));ok(r[2]===2,"PROMOTE gives him a capo seat "+JSON.stringify(r));
/* 3. loyalty, names, convince */
r=await p.evaluate(()=>{const n=CONTACTS[5][0];const L=loyO50(n,"c"),B=orgRep50("b"),C=orgRep50("c");G.v50.rep.b=50;const a=convinceChance32(CONTACTS[9][0]);G.v50.rep.b=0;const z=convinceChance32(CONTACTS[9][0]);return {L,B,C,a,z};});
ok(r.L>0&&r.C>0,"loyalty to La Cattedrale and its name "+JSON.stringify(r));ok(typeof r.a!=="number"||r.a>=r.z,"Bone 17's name helps to talk people in");
/* 4. ambition */
r=await p.evaluate(()=>{const C=ambCands50();G.v50.rep.c=60;G.v50.amb={};offersMonthly50();offersMonthly50();offersMonthly50();const open=Object.entries(G.v50.amb).filter(([,x])=>x.st==="open");return {c:C.length,o:open.length,ok:C.every(c=>c.a>=3)};});
ok(r.c>0&&r.ok,"ambitious contacts have ambition 3+ ("+r.c+")");ok(r.o>0,"offers come on the 1st ("+r.o+")");
r=await p.evaluate(()=>{const ks=Object.keys(G.v50.amb).filter(k=>G.v50.amb[k].st==="open");const a=ks[0],d=ks[1];const cash=G.dirty;ACT50.accept(a);const o={join:G.crew.includes(a),st:G.v50.amb[a].st};
	if(d){const t=trustOf32(d);ACT50.decline(d);o.dec=trustOf32(d)<t;}G.v50.amb[a].end=Math.floor(G.t)-1;const rb=G.v50.rep.b;promMonthly50();o.broken=G.v50.amb[a].st;o.rep=G.v50.rep.b<rb;return o;});
ok(r.join&&r.st==="prom","TAKE HIM IN: he joins with a promise "+JSON.stringify(r));ok(r.dec!==false,"NO costs trust");ok(r.broken==="broken"&&r.rep,"a broken promise costs Bone 17's name");
r=await p.evaluate(()=>{const n=CONTACTS[12][0];join50(n);G.trust[n]=90;G.v50.amb[n]={st:"prom",d:0,o:"b",to:1,g:{k:"xp",v:40},a:4,end:Math.floor(G.t)+100};const l0=loyO50(n,"b");ACT50.promote(n,"b");return [G.v50.amb[n].st,loyO50(n,"b")-l0];});
ok(r[0]==="kept"&&r[1]>0,"a promise kept: loyalty up "+JSON.stringify(r));
/* 5. the leak */
r=await p.evaluate(()=>{G.crew.slice(1).forEach(n=>{G.v50.ly[n]={b:-60,c:-60};});const h=G.heatSelf||0;leakMonthly50();return (G.heatSelf||0)>h||members50("b").length<3;});ok(r,"low loyalty leaks (heat)");
/* 6. pages */
for(const [t,s,sel] of [["crew","Made Men",".ad50"],["under","Ambitious","h3"]]){r=await p.evaluate(([t,s,sel])=>{manage(t,s);const v=/* v82: Ambitious is in Family & Crew › Family; the old link still opens it */$(".view.page.on");return {el:!!v.querySelector(sel),ii:!!v.querySelector(".ii,.tut,[data-tut]")||v.innerHTML.includes("ⓘ")||v.innerHTML.includes("ii"),sw:document.documentElement.scrollWidth<=2560};},[t,s,sel]);
	ok(r.el&&r.sw,s+" page renders without sideways scroll");}
await p.screenshot({path:'shots/v50_made.png'});
/* 7. the person page → PROMOTE */
r=await p.evaluate(()=>{const n=CONTACTS[5][0];prof24(n);const b=$("#modal [data-pr49]");if(!b)return "no button";b.click();const P=$("#modal .pop.pr50");if(!P)return "no popup";const R=P.getBoundingClientRect();return {l:$$("#modal .ld50").length,t:R.top,b:R.bottom};});
ok(r.l===3&&r.t>=0&&r.b<=1440,"PROMOTE opens the three ladders on top of the page "+JSON.stringify(r));await p.screenshot({path:'shots/v50_promote.png'});
await p.evaluate(()=>back110());await p.waitForTimeout(150);r=await p.evaluate(()=>!!$("#modal.on .pop.pf49"));ok(r,"◀ BACK returns to the person page (v110)");
/* 8. a year of days and an old save */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");for(let i=0;i<400;i++){G.t+=1;dayTick(Math.floor(G.t));}return G.v50.log.length;});ok(r>0,"a year runs ("+r+" log lines)");
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v50;const u=upgrade(g)||g;return !!(u.v50&&u.v50.amb);});ok(r,"an old save gets G.v50");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
