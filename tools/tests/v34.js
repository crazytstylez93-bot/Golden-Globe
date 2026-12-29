/* v34: the powers — organisation files (allies, enemies, protection, branches, rank ladders), La Eme's renta, officials' ladders, blackmail, framing, seats filled again. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");G.cash+=5e8;G.rep.respect=40;storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const sec=s=>p.evaluate(s=>{if(s==="Officials"){/* v66: Officials live in Finances › Bribes & Law */manage("under","Officials");return $("#v-fin").textContent;}/* v82: Who's Who is gone — Gangs, Syndicates and Biker Clubs open the three rankings */manage("under",s);return $("#v-under").textContent;},s);
/* 1. the organisations */
r=await p.evaluate(()=>{const k={};orgs34().forEach(o=>k[o.kind]=(k[o.kind]||0)+1);return {k,wc:[org34o("wc").tier,org34o("wc").nt],eme:org34o("eme").cities.length,warl:org34o("mc7").fac,tut:["Gangs","Syndicates","Biker Clubs","Officials"].every(s=>TUTOR["under|"+s])};});
console.log(JSON.stringify(r));ok(r.k.gang>=64&&r.k.syn===14&&r.k.biker===10&&r.k.broker===1,(r.k.gang+25)+" organisations: "+r.k.gang+" gangs (51 + the local outfits of the painted cities), 14 syndicates, 10 clubs, La Eme");ok(r.wc[0]===1&&r.wc[1]===2,"Wah Ching tier 1 in LA, tier 2 nationally");ok(r.warl==="warlocks","Warlocks MC tied to its FAC entry");ok(r.tut,"tutorial ⓘ on all four sections");
/* 2. the pages */
for(const s of ["Gangs","Syndicates","Biker Clubs","Officials"]){const t=await sec(s);ok(t.length>500,s+" page renders");await p.screenshot({path:'shots/v34_'+s.replace(/ /g,'')+'.png'});}
/* v82: the gang tables with their filters became the Street Gang Rankings — Los Angeles or the USA, as cards */
r=await p.evaluate(()=>{G.ui.rk82=G.ui.rk82||{};G.ui.rk82.gang="la";manage("under","Street Gang Rankings");const la=$$("#v-under .rc82:not(.us)").length,us1=$$("#v-under .rc82.us").length;G.ui.rk82.gang="usa";renderPage("under");const usa=$$("#v-under .rc82:not(.us)").length;
	return {la,usa,us1,w:G.ui.sub.under+"|"+G.ui.sec26["under|Streets"],sur:!!$("#v-under [data-o34='sur']")};});
console.log(JSON.stringify(r));ok(r.w==="Streets|Street Gang Rankings"&&r.la>=20&&r.la<r.usa&&r.usa>=51,"the gangs rank for Los Angeles ("+r.la+") and for the USA ("+r.usa+")");ok(r.us1===1,"Bone 17 stands among them");ok(r.sur,"a card opens the organisation's file");
/* 3. the file, stacking, the ladder */
r=await p.evaluate(()=>{$("#v-under [data-o34='sur']").click();const m=$("#modal"),a=[...m.querySelectorAll(".ch34.a34")].map(x=>x.dataset.o34),e=[...m.querySelectorAll(".ch34.e34")].map(x=>x.dataset.o34),pr=[...m.querySelectorAll(".ch34.p34")].map(x=>x.dataset.o34);
	const w1=who32();m.querySelector(".ch34.a34[data-o34='f13']").click();const w2=who32(),st=STK32.length;return {on:m.classList.contains("on"),a,e,pr,w1,w2,st,rungs:0};});
console.log(JSON.stringify(r));ok(r.on&&r.a.includes("f13")&&r.e.includes("bloods")&&r.pr.includes("wf"),"Sureños file: allies, enemies, who they protect");ok(r.w1==="o:sur"&&r.w2==="o:f13"&&r.st===1,"an ally opens on top of the file");
await p.screenshot({path:'shots/v34_org.png'});
r=await p.evaluate(()=>{$("#modal [data-rk34='f13|1']").click();const rows=$$("#modal table.t tr").length-1,w=who32();back110();return {rows,w};});
await new Promise(r=>setTimeout(r,100));const back=await p.evaluate(()=>({w:who32(),on:$("#modal").classList.contains("on")}));
ok(r.rows>3&&r.w==="r:f13|1","a rung shows how many and where ("+r.rows+" places)");ok(back.on&&back.w==="o:f13","◀ BACK returns to the file underneath (v110)");
/* 4. tribute */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const v0=relOf("f13"),s0=relOf("sur"),c0=clean()+G.dirty;trib34("f13");const once=relOf("f13");trib34("f13");return {d:once-v0,ds:relOf("sur")-s0,paid:c0-(clean()+G.dirty),again:relOf("f13")-once};});
ok(r.d===6&&r.ds===2&&r.paid===20000&&r.again===0,"tribute: +6, protector +2, once in 30 days");
/* 5. protection: a hit on a protected set angers the protector */
r=await p.evaluate(()=>{const s0=relOf("sur");G.lastHit={f:"wf",dist:"dtla",act:"raid",day:Math.floor(G.t)+1};daily34(Math.floor(G.t)+1);return relOf("sur")-s0;});ok(r===-4,"hitting White Fence costs Sureño relation ("+r+")");
r=await p.evaluate(()=>[r16("sur","bloods"),r16("sur","f13")]);ok(r[0]<=-20&&r[1]>-20,"the rival AI knows the dossier's enemies ("+r+")");
/* 6. renta: refuse → war, green light, arrears; half renta */
r=await p.evaluate(()=>{const d=DISTRICTS.find(x=>_rr34(x.id)>0);const r0=rentaRate(d.id);refuse34();const r1=rentaRate(d.id);const own=LA_OWN().length,t0=(G.threats||[]).length;greenLight34(Math.floor(G.t)+3);
	return {d:d.id,r0,r1,eme:relOf("eme"),f13:relOf("f13"),foe:earnedFoe26("f13"),th:(G.threats||[]).length-t0,own,st:G.v34.renta.st};});
console.log(JSON.stringify(r));ok(r.r0===.2&&r.r1===0&&r.st==="war","refusing the renta: you keep the 20%");ok(r.eme<=-70&&r.f13<=-55&&r.foe,"La Eme and every Sureño set turn hostile");ok(r.own===0||r.th===1,"the green light plans a hit ("+r.th+")");
r=await p.evaluate(()=>{org34("eme");const t=$("#modal .rb34").classList.contains("war");$("#modal").classList.remove("on");G.v34.renta.owed=40000;const c=arrears34();payArrears34();return {t,c,st:G.v34.renta.st,eme:relOf("eme"),f13:relOf("f13")};});
ok(r.t&&r.c===160000&&r.st==="pay"&&r.eme>=-20&&r.f13>=-15,"paying the arrears ends it ("+r.c+")");
r=await p.evaluate(()=>{G.rel.eme=15;cut34();const d=DISTRICTS.find(x=>_rr34(x.id)>0);return rentaRate(d.id);});ok(r===.1,"half renta: 10%");
await p.screenshot({path:'shots/v34_eme.png'});
/* 7. officials: new seats, the rank popup, approach */
r=await p.evaluate(()=>{const roles=["plt","dchief","sdep","usher","appj","supj","fbiag","atf","deasac","atfsac","deaadm","fbidir","cia","ciadd","ciast","circ","scotus"];const miss=roles.filter(x=>!W2.bribes.some(b=>b.role===x));
	offRole34("chief");/* v210: the file shows the rows its popup holds and says how many there are */const mo210=$("#modal .mo210"),rows=mo210?+mo210.textContent.replace(/,/g,"").match(/of (\d+)/)[1]:$$("#modal table.t tr").length-1;const id=W2.bribes.find(b=>b.role==="sdep"&&!b.honest).id;approach(id);const cities=new Set(W2.bribes.filter(b=>b.role==="chief"&&b.scope.startsWith("c:")).map(b=>b.scope)).size;return {miss,rows,cities,pay:onPay(id)};});
console.log(JSON.stringify(r));ok(!r.miss.length,"17 new ranks in the payroll");/* v90: every city has its chief now (21 US hubs + the cities abroad + Santa Ana) */ok(r.rows===r.cities&&r.rows>=21,"chief of police: one per city ("+r.rows+")");ok(r.pay,"a sheriff's deputy takes the envelope");
await p.screenshot({path:'shots/v34_off.png'});
/* 8. blackmail */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const L=W2.bribes.filter(b=>b.role==="det"&&!onPay(b.id)).slice(0,60);let ok=0,no=0,pr=null;L.forEach(b=>{bm34(b.id);if(G.v34.bm[b.id]){ok++;if(!pr)pr=[bprice(b),Math.round(b.p)];}else if(G.honest[b.id])no++;});return {ok,no,pr,n:L.length};});
console.log(JSON.stringify(r));ok(r.ok>0&&r.no>0,"blackmail works sometimes, fails sometimes ("+r.ok+"/"+r.n+")");ok(r.pr&&r.pr[0]<=r.pr[1]*.3,"a blackmailed official costs a quarter");
/* 9. framing and the seat filled again */
r=await p.evaluate(()=>{const L=W2.bribes.filter(b=>b.role==="patrol");let s=null;for(const b of L){const n0=b.n;frame34(b.id);if(G.v34.seat[b.id]){s={id:b.id,n0,n1:b.n,seat:G.v34.seat[b.id],gone:G.v34.gone[0]};break;}}
	if(!s)return {s};genBribes();const again=W2.bribes.find(b=>b.id===s.id).n;return {s,again};});
console.log(JSON.stringify(r&&r.s&&{n0:r.s.n0,n1:r.s.n1,from:r.s.seat.from,why:r.s.gone.why}));ok(r.s&&r.s.n1!==r.s.n0&&r.s.seat.why==="framed","a framed official is replaced");ok(r.s&&r.again===r.s.n1,"the new holder survives a reload of the file");
/* 10. promotion keeps your man; v17 case people */
r=await p.evaluate(()=>{const chief=W2.bribes.find(b=>b.role==="chief"&&b.scope==="c:Los Angeles");W2.bribes.filter(b=>["dchief","capt"].includes(b.role)&&b.scope==="c:Los Angeles").forEach(b=>{G.payroll[b.id]=Math.floor(G.t);delete G.honest[b.id];});
	let res=null;for(let i=0;i<20&&!(res&&res.ours);i++)res=seat34(chief.id,"killed");return {ours:res.ours,pay:onPay(chief.id),from:res.from};});
console.log(JSON.stringify(r));ok(r.ours&&r.pay&&/promoted/.test(r.from),"your deputy chief steps up and stays on your payroll");
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.role==="det"&&x.scope==="d:sla"),n0=b.n;C17().ppl["pt34"]={id:"pt34",bribe:b.id,st:"dead"};scan17_34();delete C17().ppl["pt34"];return {n0,n1:b.n,why:G.v34.seat[b.id]&&G.v34.seat[b.id].why};});
ok(r.n1!==r.n0&&r.why==="killed","a case lead killed: the seat is filled ("+r.why+")");
r=await sec("Officials");ok(/Seats filled again/.test(r),"the Officials page lists the seats filled again");
/* 11. old save, a month runs */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v34;const u=upgrade(o);return !!u.v34&&u.v34.renta.st==="pay";});ok(r,"old save upgrades");
await p.evaluate(()=>{for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));if($("#modal").classList.contains("on"))$("#modal").classList.remove("on");}});
r=await p.evaluate(()=>({paid:G.v34.renta.paid.length,log:G.v34.log.length}));console.log(JSON.stringify(r));
console.log(errs.length?"ERRORS\n"+errs.join("\n"):"no page errors");await b.close();})();
