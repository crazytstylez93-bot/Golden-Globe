/* v43c: the owner's fixes — Loans & Investments without Real Estate (→ Operations › Estate › 🏘️ Real Estate), AUTO-FILL with a cost popup,
   City Crowns per city and capo seats in the tree, the Wall's seats per city, Master Plans in Missions per city with rewards,
   the Home page without the family list, Recruiting side by side, the chapter popup, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e8;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti","Carlo Ferri","Dino Vitale"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});
	G.made=G.made||{};G.made["Tony Russo"]=1;G.made["Sal Greco"]=1;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const close=()=>p.evaluate(()=>{$("#modal").classList.remove("on");});
/* 0. state */
r=await p.evaluate(()=>({v:!!G.v43c,capo:G.v43c.capo.length,fin:/* v67: Loans & Stocks */MERGE26.fin.find(m=>m[0]==="Loans & Stocks")[1],rec:MERGE26.crew.find(m=>m[0]==="Recruiting")[1],
	mis:SUBS.missions,dos:SUBS.dossier}));
console.log(JSON.stringify(r));ok(r.v&&r.capo===1,"G.v43c with one open capo seat (v107: Capo California)");ok(r.fin.join()==="Loans,Stock Market","Loans & Investments = Loans · Stock Market");
ok(r.rec.indexOf("Lawyers")<r.rec.indexOf("Professionals")&&r.rec[0]==="Recruit","Recruiting (v103): Recruit · Lawyers · Professionals ("+r.rec.join(" · ")+")");
/* v63: since v61 both are sections of Missions › The Path *//* v79: each is its own sub-tab of Missions *//* v103: both in Expansion */r.mis=await p.evaluate(()=>(MERGE26.missions.find(m=>m[0]==="Expansion")||[0,[]])[1]);ok(r.mis.indexOf("Master Plans")===r.mis.indexOf("Conquest")+1&&!(r.dos||[]).includes("Master Plans"),"Master Plans sit next to Conquest; gone from the Dossier");
/* 1. Real Estate in Operations › Estate */
await p.evaluate(()=>manage("fin","Real Estate & Investments"));await p.waitForTimeout(300);
r=await p.evaluate(()=>({tab:G.ui.tab,sub:G.ui.sub.ops,et:G.ui.et29,tile:[...$("#v-ops").querySelectorAll("[data-et29]")].map(b=>b.innerText.replace(/\s+/g," ").trim()),cards:$("#v-ops").querySelectorAll(".as43c .card").length}));
console.log(JSON.stringify(r));/* v63: since lc57 Estate is the compact page (head cards + Padroni rows), no kind tiles */
/* v86: the Estate section is the HQ page (the compact page sits behind 🏘️ Rental properties) */
ok(r.tab==="ops"&&r.sub==="Estate"&&await p.evaluate(()=>!!$("#v-ops .hq86,#v-ops .em86")),"the old link opens Operations › Estate › 🏰 HQs");
await p.screenshot({path:'shots/v43c_estate.png'});
/* 2. buildings: a trap house in LA and a lab in San Diego */
r=await p.evaluate(()=>{const trap=SPECS.find(s=>s.k==="trap"),lab=SPECS.find(s=>s.id==="anatra");const n0=G.own.length;
	G.hub23=G.hub23||{};G.hub23["San Diego"]=1;quiet13(()=>buyBuilding(trap.id,"watts"));quiet13(()=>buyBuilding(lab.id,"ca_sd"));G.own.forEach(o=>o.ready=0);CT43C=null;return {added:G.own.length-n0,cities:cities43c(),lab:lab&&lab.id};});
console.log(JSON.stringify(r));ok(r.added===2&&r.cities.includes("San Diego"),"a trap house in LA and a lab in San Diego — two cities");
/* 3. the tree: crowns per city, capo seats, ＋ */
await p.evaluate(()=>manage("crew","Organigram"));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew");return {crowns:[...v.querySelectorAll(".cg43c .hn26 b,.bc107.b17 .hn26 b")].map(x=>x.innerText),capos:v.querySelectorAll("[data-cp43c]").length,add:!!v.querySelector("[data-cpadd43c]"),pair:v.querySelectorAll(".pair26 .hn26,.cn107 .hn26").length,row:v.querySelectorAll(".cpr43c [data-cp43c],.cp107 select[data-cp43c],.tr308 select[data-cp43c]").length,wide:document.documentElement.scrollWidth>window.innerWidth};});
console.log(JSON.stringify(r));ok(r.crowns.length>=1&&/CITY CROWN LA/i.test(r.crowns[0]),"the City Crown in the Bone 17 branch: "+r.crowns.join(", "));ok(r.capos===1&&r.pair===2&&r.row===1&&r.add,"one capo seat beside the Council (Underboss, Consigliere), and a ＋");ok(!r.wide,"no sideways scroll");
await p.screenshot({path:'shots/v43c_tree.png'});
r=await p.evaluate(()=>{$("#v-crew").querySelector("[data-cpadd43c]").click();const n=G.v43c.capo.length;do43c("capo",0,"Tony Russo");do43c("capoCity",0,"San Diego");do43c("crown","San Diego","Mike Dunn");do43c("crown","Los Angeles","Ray Ortiz");
	const lab=G.own.find(o=>o.dist==="ca_sd"),trap=G.own.find(o=>o.dist==="watts"&&o.k==="trap");const t=titles24("Tony Russo").map(x=>x[1]),cr=titles24("Mike Dunn").map(x=>x[1]);
	return {n,cap:G.v43c.capo[0],boost:fx38(lab).out||0,laBoost:fx38(trap).out||0,t,cr,la:G.b17r22.crown,rest:$("#v-crew").querySelectorAll(".cpr43c [data-cp43c],.cp107 select[data-cp43c],.tr308 select[data-cp43c]").length,busy:ltBusy().includes("Tony Russo")};});
console.log(JSON.stringify(r));ok(r.n===2&&r.rest===2,"＋ adds a second capo seat");ok(r.cap.n==="Tony Russo"&&/San Diego|California/.test(r.cap.c)&&r.busy,"a made man takes the capo seat and looks after San Diego's state");
ok(r.boost>=0.05&&r.laBoost>=0.05,"the capo's state earns more (+5% in San Diego and in LA — both California, v107)");ok(r.t.some(x=>/Capo of La Cattedrale/.test(x))&&r.cr.some(x=>/City Crown of San Diego/.test(x))&&r.la==="Ray Ortiz","titles: capo and City Crown of San Diego; Ray Ortiz is City Crown LA");
/* v129, golden rule 26: a man who is not made is sworn in at the seat; then the seat is opened again */
r=await p.evaluate(()=>{const was=!!G.made["Nick Moretti"];do43c("capo",1,"Nick Moretti");const o={was,same:G.v43c.capo[1].n,made:!!G.made["Nick Moretti"]};do43c("capo",1,"");if(!was)delete G.made["Nick Moretti"];return o;});ok(!r.was&&r.same==="Nick Moretti"&&r.made,"my rule first (v129): a man who is not made takes the capo seat and is sworn in there");
/* 4. the Wall's empty seats */
await p.evaluate(()=>{do43c("crown","San Diego","");manage("crew","Wall");});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const S=seats26();return {crown:S.filter(x=>x.id.startsWith("crown|")).map(x=>x.id),cmd:S.filter(x=>x.id.startsWith("cmd|")).map(x=>x.id),lt:S.filter(x=>x.id.startsWith("lt|")).length,crews:(G.sc24.crews||[]).length,
	capo:S.filter(x=>x.id.startsWith("capo|")).length,old:S.filter(x=>x.k==="t").length,btn:!!$("#v-crew [data-afall43c]")};});
console.log(JSON.stringify(r));ok(r.crown.join()==="crown|San Diego"&&r.cmd.length===2,"per city: a City Crown seat (San Diego is open) and a Set Commander seat each");
ok(r.lt===Math.ceil(r.crews/4),"lieutenants: 1 per 4 dealing crews ("+r.lt+" for "+r.crews+")");ok(r.capo===1&&r.old===0,"the open capo seat; the old fixed rank seats are gone");ok(r.btn,"🎲 AUTO-FILL EVERY LOW SEAT on the Wall");
r=await p.evaluate(()=>{drop26("Carlo Ferri","x|crown|San Diego");return {c:crown43c("San Diego")};});ok(r.c==="Carlo Ferri","dropping a face on a city's crown seat names him");
await p.screenshot({path:'shots/v43c_wall.png'});
/* 5. AUTO-FILL on the Crews page and in the building file */
/* v81: the Crews page is gone — AUTO-FILL ALL stands on Bone 17 › Street Crews, the one for a building in the popup of its crew */
await p.evaluate(()=>{manage("crew","Street Crews");});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew"),trap=G.own.find(o=>o.dist==="watts"&&o.k==="trap");const all=!!v.querySelector('[data-af43c="all"]');const chip=[...v.querySelectorAll("[data-cp81]")].find(b=>b.dataset.cp81.endsWith("|"+trap.id));if(chip)chip.click();else crew81("bag",trap.id);return {all,chips:v.querySelectorAll("[data-cp81]").length,btn:$("#modal").querySelectorAll(`[data-af43c="b:${trap.id}"]`).length};});
console.log(JSON.stringify(r));ok(r.btn===1&&r.chips>=2&&r.all,"Street Crews: 🎲 AUTO-FILL ALL on the page, 🎲 AUTO-FILL in the popup of a building's crew");
r=await p.evaluate(()=>{const trap=G.own.find(o=>o.dist==="watts"&&o.k==="trap");$("#modal").querySelector(`[data-af43c="b:${trap.id}"]`).click();if($("#fa98"))$("#fa98").click();const m=$("#modal");
	return {pop:!!m.querySelector(".af43c"),rows:m.querySelectorAll(".t43c tbody tr").length,tot:m.querySelector(".tot43c").innerText,go:(m.querySelector("#af43cGo")||{}).className||"",seats:afSeats43c("b:"+trap.id).length};});
console.log(JSON.stringify(r));ok(r.pop&&r.rows===r.seats&&r.rows===5,"the popup: who, from where, fee and wage for each of the 5 seats");ok(/g/.test(r.go)&&/Fees now/.test(r.tot),"a green PAY with the total");
await p.screenshot({path:'shots/v43c_autofill.png'});
r=await p.evaluate(()=>{const trap=G.own.find(o=>o.dist==="watts"&&o.k==="trap"),m0=clean()+G.dirty,P=afPlan43c("b:"+trap.id),fee=P.reduce((s,x)=>s+x.fee,0);$("#af43cGo").click();
	return {left:afSeats43c("b:"+trap.id).length,staff:v9Staff(trap.id).length,paid:Math.round(m0-(clean()+G.dirty)),fee};});
console.log(JSON.stringify(r));ok(r.left===0&&r.staff===5,"PAY fills every seat");ok(Math.abs(r.paid-r.fee)<2,"the fees are paid ("+r.paid+")");
r=await p.evaluate(()=>{const lab=G.own.find(o=>o.dist==="ca_sd");const s=stat39b(lab,"crew");return {btn:JSON.stringify(s[3]).includes("data-af43c")};});ok(r.btn,"the building file's crew box has AUTO-FILL");
r=await p.evaluate(()=>{const keep=[G.cash,G.bank,G.dirty];G.cash=0;G.bank=0;G.dirty=0;const lab=G.own.find(o=>o.dist==="ca_sd");afPop43c("b:"+lab.id);const g=$("#af43cGo"),cls=g?g.className:"";const n=v9Staff(lab.id).length;if(g)g.click();const n2=v9Staff(lab.id).length;[G.cash,G.bank,G.dirty]=keep;$("#modal").classList.remove("on");return {cls,same:n===n2};});
ok(/\br\b/.test(r.cls)&&r.same,"without the money: a red button and nothing happens");
/* 6. Master Plans in Missions, a San Diego plan, rewards */
await p.evaluate(()=>manage("missions","Master Plans"));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-missions");return {btns:[...v.querySelectorAll("[data-mp22]")].map(b=>b.innerText),sd:!!MP22["c:San Diego"],foc:(MP22["c:San Diego"]||{}).foc,gift:v.querySelectorAll(".stp78[data-tip*=Reward]").length,ii:!!v.querySelector("h2 + p, .lead")};});
console.log(JSON.stringify(r));ok(r.sd&&r.btns.some(t=>/San Diego/.test(t)),"a master plan for San Diego ("+r.foc+")");ok(r.gift>=7,"🎁 the reward is on every step of the row (v78; seven steps since v113): "+r.gift);
r=await p.evaluate(()=>{G.ui.mp22="c:San Diego";renderPage("missions");const b0=G.bank;const step0=G.mp22.done["c:San Diego|0"];/* v113: Soft Entry = a house there and a local met (and an official if one is free) */G.v91=G.v91||{};G.v91.met=G.v91.met||{};G.v91.met["l91_"+slug90("San Diego")+"_0"]=Math.floor(G.t);mpCheck22(true);const it0=mpItems22(MP22["c:San Diego"].steps[0]).map(I=>I.t+" "+I.f().join("/"));/* v78: the reward waits in 🎯 MISSIONS until it is collected */const due=has78("mp:c:San Diego|0");ACT78.collect("mp:c:San Diego|0",true);return {it0,done:G.mp22.done["c:San Diego|0"]!=null,was:!!step0,due,paid:G.bank-b0,steps:MP22["c:San Diego"].steps.length,rows:$("#v-missions").querySelectorAll(".stp78").length};});
console.log(JSON.stringify(r));ok(r.steps===7&&r.rows===7,"the city plan has 7 steps (v113)");ok(r.done&&r.paid>0,"step 1 done (Soft Entry: a house, a local) → its reward waits and is paid when collected ("+r.paid+")");
r=await p.evaluate(()=>{const b0=G.bank;mpCheck22(true);return G.bank-b0;});ok(r===0,"a reward is paid once");
await p.screenshot({path:'shots/v43c_plans.png'});
/* 7. Home without the family list; 8. the chapter popup */
await p.evaluate(()=>manage("crew","Home"));await p.waitForTimeout(300);
r=await p.evaluate(()=>({tab:G.ui.tab,flo:/florence/i.test($("#v-ops").textContent),crew:(MERGE26.crew||[]).some(x=>x[1].includes("Home"))}));
console.log(JSON.stringify(r));ok(r.tab==="ops"&&r.flo&&!r.crew,"Home moved (v52): Operations › Estate › Our Homes, no longer in Family & Crew");
await p.evaluate(()=>manage("dossier","Chapters"));await p.waitForTimeout(300);
r=await p.evaluate(()=>{/* v79: the Chapters page is a road of seals; the chapter popup still opens from code */chapPop43c(0);const m=$("#modal");const o={pop:!!m.querySelector(".ch78p"),boxes:m.querySelectorAll(".cs43c").length,bars:m.querySelectorAll(".cs43c .cqb26").length};
	$("#alClose").click();chapPop43c(1);o.b2=$("#modal").querySelectorAll(".cs43c").length;return o;});
console.log(JSON.stringify(r));ok(r.pop&&r.boxes===6&&r.bars===6&&r.b2===4,"a chapter opens a popup: every step, its description and a bar (6 and 4)");
await p.screenshot({path:'shots/v43c_chapter.png'});await close();
/* 9. every tab and section */
r=await p.evaluate(()=>{const bad=[];for(const t of TABS.map(x=>x.id||x).filter(t=>t!=="map"&&t!=="menu")){for(const s of (SUBS[t]||[])){try{G.ui.sub[t]=s;showTab(t);const m=merged26(t,s);(m?m[1]:[s]).forEach(sec=>{G.ui.sec26=G.ui.sec26||{};G.ui.sec26[t+"|"+s]=sec;renderPage(t);});}catch(e){bad.push(t+"|"+s+": "+e.message);}}}return bad;});
ok(!r.length,"every tab and section renders "+(r.length?JSON.stringify(r):""));
/* 10. old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v43c;const u=upgrade(g);return {v:!!u.v43c,capo:u.v43c.capo.length,paid:Object.keys(u.v43c.mpPaid).length,done:Object.keys(u.mp22.done).length};});
console.log(JSON.stringify(r));ok(r.v&&r.capo>=1&&r.paid===r.done,"an old save upgrades: a capo seat (v122: one, not two empty ones), the steps already done count as rewarded");
ok(!errs.length,"no page errors "+(errs.length?JSON.stringify(errs.slice(0,5)):""));
await b.close();})();
