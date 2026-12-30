/* v83: Labs (purity by the scientist in LAB PURITY OUTPUT, research labs Y / N with their own popup, purity research gone, new research per product)
   and Activities (ⓘ flair on every card, a popup with six sentences and PLAN / GO). 2560×1294 (the owner's window). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(700);};
await open(p);
const shot=n=>p.screenshot({path:'shots/v83_'+n+'.png'});
const closeAll=()=>p.evaluate(()=>{$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const t=$("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await closeAll();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
await p.evaluate(()=>{G.cash+=5e7;G.dirty+=5e7;G.rep.respect=20;
	const labs=SPECS.filter(s=>s.k==="lab").slice(0,3),D=Object.keys(MEASURED);for(const s of labs){for(const d of D){const n=G.own.length;try{buyBuilding(s.id,d);}catch(e){}if(G.own.length>n)break;}}
	G.own.filter(o=>o.k==="lab").forEach((o,i)=>{o.ready=0;if(i===1)o.make="gr";if(i===2)o.lc56Mode="research";});$("#modal").classList.remove("on");});

/* 1. the Labs page */
await go("ops","Labs");
r=await p.evaluate(()=>({p:[...document.querySelectorAll("#v-ops [data-lb83p]")].map(b=>(b.querySelector(".bd83")||{}).textContent),r:[...document.querySelectorAll("#v-ops [data-lb83r] .bd83 b")].map(b=>b.textContent),cols:document.querySelectorAll("#v-ops .lb83c").length,tut:/PURITY OUTPUT/.test(TUTOR["ops|Labs"])}));
ok(r.cols===2&&r.p.length===2&&r.p.every(t=>/\d+%\d+/.test(t.replace(/\s/g,""))),"production labs show purity and kilos on the card — "+r.p.join(" / "));
ok(r.r.length===1&&/^[YN]$/.test(r.r[0]),"a research lab shows Y / N — "+r.r.join(""));ok(r.tut,"the Labs tutorial explains the purity popup");
ok(await over()<=1,"the Labs page fits one view");await shot("labs");

/* 2. LAB PURITY OUTPUT: rows locked by the cook */
await p.click("#v-ops [data-lb83p]");await p.waitForTimeout(350);
r=await p.evaluate(()=>{const m=$("#modal .lb83p");return {open:!!m,rows:m?m.querySelectorAll(".pr83").length:0,lk:m?m.querySelectorAll(".pr83.lk").length:0,on:m?[...m.querySelectorAll(".pr83")].findIndex(x=>x.classList.contains("on")):-1,kick:m?m.textContent.includes("LAB PURITY OUTPUT"):false};});
ok(r.open&&r.kick&&r.rows===4,"a click opens LAB PURITY OUTPUT with four rows");ok(r.lk===3&&r.on===0,"a hired cook reaches only 25% (three rows locked, 25% switched on)");await shot("purity_hired");
r=await p.evaluate(()=>{const o=G.own.find(x=>x.k==="lab"&&lc56Mode(x)==="production"),n="Tomas Ricci";if(!G.recruits[n])v10AddRecruit(n,"chem",[2,2,2,2,null],["cook","scientist"],70,2000);G.v25.sci[n]=3;(G.staff[o.id]||[]).slice().filter(x=>v9RoleOf(o.id,x)==="scientist").forEach(x=>v9Unassign(o.id,x));/* v344: the purity follows the scientist */v9Assign(o.id,n,"scientist");purPop83(o.id,true);const m=$("#modal .lb83p");return {id:o.id,n,lk:m.querySelectorAll(".pr83.lk").length,who:m.querySelector(".sc83").textContent.includes(n.split(" ")[0])};});
ok(r.lk===1&&r.who,"a ★3 scientist opens 50% and 75%, 100% stays locked (the scientist's name and stars on top)");
await p.click('#modal [data-pr83="2"]');await p.waitForTimeout(300);
r=await p.evaluate(id=>{const o=G.own.find(x=>x.id===id),P=labPur25(o),m=$("#modal .lb83p");return {row:o.pur83,f:P.f,on:[...m.querySelectorAll(".pr83")].findIndex(x=>x.classList.contains("on")),yes:(m.querySelector(".pr83.on .yn83")||{}).textContent};},r.id);
ok(r.row===2&&Math.abs(r.f-2/3)<.01&&r.on===2&&r.yes==="YES","YES on 75% switches it on (green), the lab makes ⅔ of its normal kilos — f "+r.f.toFixed(2));
r=await p.evaluate(()=>{const o=G.own.find(x=>x.k==="lab"&&lc56Mode(x)==="production");ACT83.pur(o.id,3);return o.pur83;});ok(r===2,"100% cannot be picked without a ★4 cook");
await shot("purity_cook");await closeAll();

/* 3. a month of production: what we hold takes the lab's purity */
r=await p.evaluate(()=>{const V=G.v83;V.q={};G.stash.meth=0;const o=G.own.find(x=>x.k==="lab"&&lc56Mode(x)==="production"&&(x.make||"meth")==="meth");o.pur83=2;
	try{monthlyProduction();}catch(e){return {err:e.message};}$("#modal").classList.remove("on");return {q:q83("meth"),kg:G.stash.meth||0,cap:labCap83(o)};});
ok(!r.err&&Math.abs(r.q-2)<.01,"after a month at 75% the meth we hold is 75% pure — q "+r.q+(r.err||""));ok(r.kg>0&&r.kg<r.cap,"…and the lab made fewer kilos than its normal output ("+r.kg+" of "+r.cap+")");

/* 4. sales: price, size and relation follow the purity */
r=await p.evaluate(()=>{const V=v83Fix(G),p="gr";G.v56=G.v56||{};lc56Project(p,"discovery").done=true;const mk=q=>{V.q[p]=q;let o=null;for(let i=0;i<60&&!o;i++){const x=gen36(Math.floor(G.t),null);if(x&&x.side==="sell"&&x.prod===p)o=x;}return o;};
	const f0=(V.q[p]=0,priceF83(p)),f3=(V.q[p]=3,priceF83(p)),d0=(V.q[p]=0,demF83(p)),d3=(V.q[p]=3,demF83(p)),r0=(V.q[p]=0,relB83(p)),r3=(V.q[p]=3,relB83(p));return {f0,f3,d0,d3,r0,r3};});
ok(r.f0<1&&r.f3>1.5&&r.d3>r.d0&&r.r0===1&&r.r3===4,`purer product: buyers pay more (×${r.f0.toFixed(2)} → ×${r.f3.toFixed(2)}), want more (×${r.d0.toFixed(2)} → ×${r.d3.toFixed(2)}), warm faster (${r.r0} → +${r.r3})`);
r=await p.evaluate(()=>{const V=v83Fix(G);V.q.gr=3;const o={side:"sell",prod:"gr",kg:1,ppk:40000,p0:40000,org:[...orgs34().values()].find(x=>x.kind==="gang"&&x.fac).id,fac:null,m:0,rule:"none",cities:[["Los Angeles",1]]};const O=org34o(o.org),a=rel82(O);G.stash.gr=5;const okk=run36(o,true);return {okk,a,b:rel82(O)};});
ok(r.okk&&r.b>r.a,`a delivered sale of 100% product warms the buyer (${r.a} → ${r.b})`);

/* 5. research: no purity, phases, the signature drug last, old saves */
r=await p.evaluate(()=>({qp:lc56Keys("qp"),gr:lc56Keys("gr"),sig:lc56Available("gr","sig1"),cut2:lc56Available("gr","cut2"),tot:tot83()}));
ok(!r.gr.some(k=>/^purity/.test(k))&&r.gr.includes("cut3")&&r.gr.includes("ingr2")&&!r.qp.includes("ingr1")&&!r.qp.includes("safe1"),"purity research is gone; Better cut has 3 phases, Cheaper ingredients 2 (not for Queens Powder) — "+r.gr.length+" for Gold Rocks");
ok(!r.sig&&!r.cut2,"the Signature drug waits for every other research, a phase waits for the one before");
r=await p.evaluate(()=>{const P=G.v56.projects;P["lg:purity2"]={progress:40,done:true,running:false,kgUsed:2};const o=JSON.parse(JSON.stringify(G));delete o.v83;v83Fix(o);return {c1:!!(o.v56.projects["lg:cut2"]||{}).done};});
ok(r.c1,"old saves: a purity level done becomes the same phase of Better cut");
await go("ops","Research");r=await p.evaluate(()=>({lines:document.querySelectorAll("#v-ops .tr83 .ln73").length,want:RS83.filter(R=>!R[4]||R[4].includes(lc56State().product)).length,status:!!document.querySelector("#v-ops .lc56status"),info:document.querySelectorAll("#v-ops .tr83 .if83").length}));
ok(r.lines===r.want&&!r.status&&r.info===r.lines,`the Research page: one line per research (${r.lines}), each with its ⓘ, no purity rating`);{const ov=await over();ok(ov<=2,"the Research page fits one view ("+ov+" px, as the other tests allow)");}await shot("research");

/* 6. the research lab's popup */
await p.evaluate(()=>document.querySelectorAll(".rc112").forEach(e=>e.remove()));/* the receipt of a choice stays ten seconds */await go("ops","Labs");await p.click("#v-ops [data-lb83r]");await p.waitForTimeout(350);
r=await p.evaluate(()=>{const m=$("#modal .rb83p");return {open:!!m,list:m?m.querySelectorAll(".rs83").length:0,prods:m?m.querySelectorAll("[data-rp83]").length:0};});
ok(r.open&&r.prods===3&&r.list>=10,`a research lab opens its popup: three products, ${r.list} research to pick`);
await p.click('#modal [data-rk83="discovery"]');await p.waitForTimeout(300);
r=await p.evaluate(()=>{const o=G.own.find(x=>x.k==="lab"&&lc56Mode(x)==="research");return {k:o.lc56Project,on:!!document.querySelector('#modal .rs83.on[data-rk83="discovery"]')};});
ok(r.k==="discovery"&&r.on,"picking a research turns it green and sets the lab on it");await shot("research_lab");
await p.click("#modal #md83");await p.waitForTimeout(300);r=await p.evaluate(()=>({m:lc56Mode(G.own.filter(x=>x.k==="lab")[2]),pop:!!$("#modal .lb83p")}));ok(r.m==="production"&&r.pop,"MAKE IT A PRODUCTION LAB switches the mode and opens the purity popup");
await p.evaluate(()=>ACT83.mode(G.own.filter(x=>x.k==="lab")[2].id,"research"));await closeAll();

/* 7. Activities: ⓘ on every card, the popup with six sentences and PLAN / GO */
await go("crew","Activities");
r=await p.evaluate(()=>{const C=[...document.querySelectorAll("#v-crew .ac82")];return {n:C.length,info:C.filter(c=>{const i=c.querySelector(".if83");return i&&i.dataset.tip&&i.dataset.tip.length>10;}).length,tip:C.filter(c=>c.hasAttribute("data-tip")).length,
	right:C.slice(0,6).every(c=>{const i=c.querySelector(".if83").getBoundingClientRect(),q=c.getBoundingClientRect();return i.right<=q.right&&i.left>q.left+q.width*.7;})};});
ok(r.n>5&&r.info===r.n&&r.right,`every activity card has its flair ⓘ at the right (${r.info} of ${r.n})`);
await p.click("#v-crew .ac82");await p.waitForTimeout(350);
r=await p.evaluate(()=>{const m=$("#modal .ac83p");return {open:!!m,s:m?m.querySelectorAll(".ds83 span").length:0,plan:!!$("#modal #pl83"),go:!!$("#modal #go83")};});
ok(r.open&&r.s===6,"a click opens the night: six sentences");ok(r.plan&&r.go,"…with PLAN and GO under them");await shot("activity");
await p.click("#modal #pl83");await p.waitForTimeout(300);r=await p.evaluate(()=>!!$("#modal .plan33"));ok(r,"PLAN opens the planning window");await closeAll();
r=await p.evaluate(()=>{const x=act83("n",a33("s1")?"s1":ACT33[0][0]);const d=desc83(x);return {n:d.length,uniq:new Set(d).size,all:actList().slice(0,40).every(a=>desc83(act83("o",a.id)).length===6)};});
ok(r.n===6&&r.uniq===6&&r.all,"every night (old and new) has six different sentences");
await p.evaluate(()=>{G.ui.lv82=4;renderPage("crew");});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const c=[...document.querySelectorAll("#v-crew .ac82")].find(c=>c.classList.contains("lk"));if(!c)return {none:1};c.click();const m=$("#modal .ac83p");return {open:!!m,plan:!!$("#modal #pl83"),lock:m?/NEEDS/.test(m.textContent):false};});
ok(r.none||(r.open&&!r.plan&&r.lock),"a locked night opens too, says what it needs and has no PLAN");await closeAll();
ok(await over()<=1,"the Activities page fits one view");

/* 8. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push("map: "+e.message));await mw.waitForTimeout(2500);
ok(await mw.evaluate(()=>typeof purPop83==="function"&&typeof actPop83==="function"),"the map window knows the new popups");await mw.close();

ok(errs.length===0,"no page errors"+(errs.length?" — "+errs.slice(0,4).join(" | "):""));
await b.close();})();
