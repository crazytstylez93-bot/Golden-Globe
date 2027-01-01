/* v41: law & politics — who can be bought, material, searches, the Bribe Ledger, blackmail and frame popups, Bribes & Law in blocks, prosecutors' families. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
/* Session 113: this test is about the officials it works on. The world's calendar may give any seat a new holder on a 1st (ev161: an election, a scandal, old age) — a new name with no file, no family found and no ledger. It is switched off here; v161 and v165 test it. */
await p.evaluate(()=>{if(typeof ev161==='function')ev161=()=>null;});
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e7;G.rep.respect=60;G.rep.fear=40;G.rep.image=40;["sa","eu","as","af","oc"].forEach(c=>{G.cont=G.cont||{};G.cont[c]={open:1,rep:20};});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. numbers: local heat lower, federal heat on low ranks 0 / 0.5 / 1 */
r=await p.evaluate(()=>{const R=id=>BROLES.find(x=>x.id===id);const pat=W2.bribes.find(b=>b.role==="patrol");return {patrolL:R("patrol").L,patrolF:R("patrol").F,detF:R("det").F,sgtF:R("sgtpd").F,fbiF:R("fbi").F,wb:pat.L};});
console.log(JSON.stringify(r));ok(r.patrolL<8&&r.patrolF===0&&r.detF<=.5&&r.sgtF<=1&&r.fbiF===18&&r.wb===r.patrolL,"payroll numbers: local lower, federal on low ranks 0–1%");
/* 2. kinds: a mix of both / bribe / bm / none */
r=await p.evaluate(()=>{const c={both:0,bribe:0,bm:0,none:0};W2.bribes.forEach(b=>c[kind41(b)]++);return c;});
console.log(JSON.stringify(r));ok(r.both>r.bribe&&r.bribe>0&&r.bm>0&&r.none>0,"not everyone can be bribed or blackmailed");
/* 3. the Bribes & Law page in blocks, filters turn red TBA */
r=await p.evaluate(()=>{/* v67: the sub-tab is Law */G.ui.sub.fin="Law";G.ui.sec26=G.ui.sec26||{};G.ui.sec26["fin|Law"]="Bribes & Law";showTab("fin");renderPage("fin");const v=$("#v-fin");
	const blocks=[...v.querySelectorAll("details.bl41 summary b")].map(x=>x.textContent);G.ui.bf41={c:"eu",s:"",ci:"",d:"",k:"all",q:""};renderPage("fin");const tba=$$("#v-fin .pf41.tba").length;
	G.ui.bf41={c:"na",s:"California",ci:"Los Angeles",d:"",k:"all",q:""};renderPage("fin");return {blocks,tba,w:document.documentElement.scrollWidth,tut:!!TUTOR["fin|Bribes & Law"]};});
console.log(JSON.stringify(r));ok(r.blocks.includes("Police Department")&&r.blocks.includes("Courthouse"),"agency blocks (Police Department, Courthouse …)");ok(r.tba===2,"Europe: city and district turn red TBA until a country is chosen (v298: every country has its people)");ok(r.w<=2560,"no sideways scroll ("+r.w+")");
/* 4. search: hire a pro, run the days, material lands */
r=await p.evaluate(()=>{const b=W2.bribes.filter(x=>x.role==="cc"&&x.scope==="c:Los Angeles").find(x=>sec41(x))||W2.bribes.find(x=>sec41(x));const S=SR41.find(s=>s.id==="money"),P=freePro41(S.k).sort((a,c)=>c.st-a.st)[0];
	const c0=clean()+G.dirty;srchGo41(b.id,S.id,P.id);const paid63=c0-(clean()+G.dirty)>0;/* v63: measured at once, before the month's income lands */const run=G.v41.srch.filter(x=>x.st==="run").length;for(let i=0;i<S.d+1;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}
	const x=G.v41.srch[0];return {run,paid:paid63,st:x.st,q:x.q,w:matW41(b),kn:!!G.v41.kn[k41(b)],id:b.id,heat:(G.v41.pro[P.id]||{}).kn};});
console.log(JSON.stringify(r));ok(r.run===1&&r.paid&&r.st==="done"&&r.kn&&r.heat,"a search runs, resolves, reveals the file and the pro's heat pull");
/* try more searches until something sticks */
/* Session 113: a search finds something 15–40% of the time, so twelve in a row found nothing on about one seed in 25. The check is about findings that stack, not about luck: the chance is held at 95% for these searches. */
r=await p.evaluate(id=>{const b=bb41(id);let n=0;const _ch=srchCh41;srchCh41=()=>95;try{while(matW41(b)<6&&n<12){const S=SR41.filter(s=>s.k!=="frg")[n%10],P=freePro41(S.k).sort((a,c)=>c.st-a.st)[0];if(P)srchGo41(b.id,S.id,P.id);for(let i=0;i<31;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");n++;}}finally{srchCh41=_ch;}
	const p0=_bp41(b),p1=bprice(b);return {w:matW41(b),n,p0,p1,M:mat41(b).length};},r.id);
console.log(JSON.stringify(r));ok(r.w>0&&r.p1<r.p0,"findings stack and lower the bribe price ("+r.p0+" → "+r.p1+", material "+r.w+")");
const BID=await p.evaluate(()=>{const b=W2.bribes.filter(x=>matW41(x)>0).sort((a,c)=>matW41(c)-matW41(a))[0];return b.id;});
/* 5. the blackmail popup: four choices with % */
r=await p.evaluate(id=>{bmPop41(id);const m=$("#modal");return {on:m.classList.contains("on"),ch:m.querySelectorAll(".cc41").length,pct:[...m.querySelectorAll(".cc41 em")].map(e=>e.textContent),mf:m.querySelectorAll(".lv42 .lc42").length};},BID);
console.log(JSON.stringify(r));ok(r.on&&r.ch===8&&r.mf>0,"blackmail popup: eight choices and the material to pick (v42)");await p.evaluate(()=>{$$('.stamp').forEach(s=>s.style.display='none');});await p.waitForTimeout(600);await p.screenshot({path:'shots/v41_blackmail.png'});
/* Session 113: the chance of a blackmail is held — the check is what a landed envelope does */
r=await p.evaluate(id=>{const b=bb41(id);let tries=0;const _cb=chB41;chB41=()=>95;try{while(!onPay(id)&&tries<8){G.v34.cd["b"+id]=0;G.v41.cd["n"+id]=0;if(!matW41(b)){(G.v41.mat[k41(b)]=G.v41.mat[k41(b)]||[]).push({w:6,s:"bug",q:4,txt:"test",t:G.t});}SEL42={n:b.n,ids:lev42(b.n).map(f=>f.id)};G.t+=1;bmGo41(id,"env");tries++;}}finally{chB41=_cb;}
	$("#modal").classList.remove("on");return {pay:onPay(id),bm:!!G.v34.bm[id],tries,price:bprice(b),full:_bp34(b)};},BID);
console.log(JSON.stringify(r));ok(r.pay&&r.bm&&r.price<r.full,"the envelope: on the payroll at a quarter ("+r.tries+" tries)");
/* 6. frame popup */
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.role==="judge"&&!onPay(x.id));frPop41(b.id);const m=$("#modal");const o={ch:m.querySelectorAll(".fr41 .cc41").length,pct:[...m.querySelectorAll(".cc41 em")].map(e=>e.textContent)};
	/* Session 113: a frame works 5–95% of the time; the check is that a frame that lands empties the seat, so the chance is held */const FC=FRC41.find(x=>x.id==="scandal"),_fc=FC.ch;FC.ch=()=>95;const n0=b.n;let t=0;try{while(b.n===n0&&t<10){G.v34.cd["f"+b.id]=0;frGo41(b.id,"scandal");t++;}}finally{FC.ch=_fc;}o.changed=b.n!==n0;o.t=t;$("#modal").classList.remove("on");return o;});
console.log(JSON.stringify(r));ok(r.ch===12&&r.changed,"frame popup: twelve ways; a staged scandal empties the seat ("+r.t+" tries)");await p.evaluate(()=>{const b=W2.bribes.find(x=>x.role==="judge");frPop41(b.id);});await p.waitForTimeout(600);await p.screenshot({path:'shots/v41_frame.png'});
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 7. the ledger fills itself */
r=await p.evaluate(()=>{const L=W2.bribes.filter(b=>b.role==="patrol"&&b.scope==="d:sla");L.forEach(b=>{if(!onPay(b.id)){G.honest&&delete G.honest[b.id];b.honest=false;approach(b.id);}});$("#modal").classList.remove("on");
	const d0=Object.keys(G.v41.led).length;for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}
	/* Session 113: in 70 days the world may give a seat a new holder (ev161), whose ledger starts empty: read the officer who served longest, not the first */const l=L.map(b=>G.v41.led[k41(b)]).filter(Boolean).sort((a,c)=>c.mo-a.mo)[0];return {d0,n:Object.keys(G.v41.led).length,mo:l&&l.mo,tot:l&&l.tot,mon:Object.keys(G.v41.mon).length,rec:G.v41.rec.length};});
console.log(JSON.stringify(r));ok(r.d0>0&&r.mo>=2&&r.mon>=2&&r.rec>=r.n,"the Bribe Ledger: first month and every month ("+r.mo+" months)");
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.role==="patrol"&&x.scope==="d:sla"&&onPay(x.id));G.v41.led[k41(b)].mo=12;return {w:mat41(b).filter(f=>f.s==="ledger").map(f=>f.w)[0]};});
ok(r.w===2,"twelve months of envelopes is material +2");
r=await p.evaluate(()=>{G.ui.sec26["fin|Law"]="Bribe Ledger";renderPage("fin");const v=$("#v-fin"),a=v.querySelectorAll("table tr").length;$$("#v-fin [data-lv41]")[1].click();const m=$$("#v-fin table tr").length;$$("#v-fin [data-lv41]")[2].click();const e=$$("#v-fin table tr").length;
	return {a,m,e,t:G.ui.sec26["fin|Law"]==="Bribe Ledger"&&$$("#v-fin [data-lv41]").length>=3/* v129: since v103 the page sits behind the LEDGER drop-down, its name is not printed on it */,tut:!!TUTOR["fin|Bribe Ledger"]};});
console.log(JSON.stringify(r));ok(r.t&&r.a>2&&r.m>2&&r.e>2&&r.tut,"Bribe Ledger page: per person, per month, every envelope");
await p.evaluate(()=>{$$("#v-fin [data-lv41]")[0].click();});await p.screenshot({path:'shots/v41_ledger.png'});
/* 8. Professionals: 70, ranked high → low */
r=await p.evaluate(()=>{G.ui.sub.crew="Recruiting";G.ui.sec26["crew|Recruiting"]="Professionals";showTab("crew");renderPage("crew");const v=$("#v-crew");const P=pros41();
	return {n:allPros41().filter(x=>!x.x118&&!x.x128&&!x.x135).length,known:P.length,kinds:new Set(P.map(x=>x.k)).size,st:[1,2,3,4,5].map(s=>P.filter(x=>x.st===s).length),sorted:(()=>{const Q=[...v.querySelectorAll("[data-ph41]")].map(e=>P.find(x=>String(x.id)===e.dataset.ph41)).filter(Boolean);return Q.length>0&&Q.every((x,i)=>!i||Q[i-1].st>=x.st);})(),rows:v.querySelectorAll("[data-ph41]").length,/* Session 113: a forger and a professional on a job have no HIRE button — the count follows who is known, not a fixed 10 */want:P.filter(x=>x.k!=="frg"&&!busy41(x.id)).length,t:/Professionals/.test(v.innerText),tut:!!TUTOR["crew|Professionals"],w:document.documentElement.scrollWidth};});
console.log(JSON.stringify(r));ok(r.n===100&&r.known>=10&&r.kinds===10&&r.sorted&&r.rows>0&&r.rows===r.want&&r.tut,"100 professionals (v41b), "+r.known+" known, 10 kinds, ranked ★ high → low");ok(r.w<=2560,"no sideways scroll ("+r.w+")");await p.screenshot({path:'shots/v41_pros.png'});
r=await p.evaluate(()=>{$("#v-crew [data-ph41]").click();const m=$("#modal");const o={on:m.classList.contains("on"),ss:m.querySelectorAll(".s41").length,dis:m.querySelectorAll(".s41[disabled]").length};
	$("#tq41").value="mayor";$("#tq41").dispatchEvent(new Event("input"));const t=m.querySelector("[data-tg41]");if(t)t.click();o.qb=!!m.querySelector(".qb41");o.go=!!$("#go41");return o;});
console.log(JSON.stringify(r));ok(r.on&&r.ss===10&&r.dis>=7&&r.qb&&r.go,"search popup: pick the official, the search and the pro; the quality colours");await p.screenshot({path:'shots/v41_search.png'});
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 9. prosecutors: family, threat, take a relative (adults only) */
r=await p.evaluate(()=>{W2.bribes.filter(x=>PROS41.includes(x.role)).forEach(x=>G.v41.fk[x.n]={t:G.t,by:"test"});const uq=x=>W2.bribes.filter(y=>y.n===x.n).length===1,b=W2.bribes.find(x=>x.role==="da"&&x.scope==="c:Los Angeles"&&uq(x))||W2.bribes.find(x=>PROS41.includes(x.role)&&uq(x));const F=fam41(b);prof24(b.n);const m=$("#modal");
	const o={fam:!!m.querySelector(".fb41b .fx41")||!F.length,file:!!m.querySelector(".fb41"),acts:[...m.querySelectorAll("[data-a40]")].map(x=>x.dataset.a40),F:F.map(x=>x.rel+":"+x.age)};return o;});
console.log(JSON.stringify(r));ok(r.fam&&r.file&&r.acts.includes("pthreat")&&r.acts.includes("pabduct")&&r.acts.includes("frame41")&&r.acts.includes("dig41"),"a prosecutor's profile: the file, the family and the new actions");
await p.waitForTimeout(700);await p.screenshot({path:'shots/v41_prosecutor.png'});
r=await p.evaluate(()=>{const L=W2.bribes.filter(x=>PROS41.includes(x.role));const b=L.find(x=>fam41(x).some(y=>y.minor)&&fam41(x).some(y=>!y.minor))||L[0];relPop41(b.id);const m=$("#modal");
	const o={never:m.querySelectorAll(".pill.lock").length,take:m.querySelectorAll("[data-ab41]").length,minors:fam41(b).filter(y=>y.minor).length};const kid=fam41(b).find(y=>y.minor);
	if(kid){const h0=JSON.stringify(G.v41.held);abd41(b.id,kid.i);o.kidSafe=JSON.stringify(G.v41.held)===h0;}else o.kidSafe=true;$("#modal").classList.remove("on");
	let t=0;/* Session 113: the chance is held, as for the threat */const _ab=abdCh41;abdCh41=()=>95;try{while(!G.v41.held[b.id]&&t<10){G.v41.cd["a"+b.id]=0;G.honest&&delete G.honest[b.id];const ad=fam41(b).find(y=>!y.minor);if(!ad)break;abd41(b.id,ad.i);t++;}}finally{abdCh41=_ab;}
	o.held=!!G.v41.held[b.id];o.pay=onPay(b.id);o.price=bprice(b);for(let i=0;i<62;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");o.after=!!G.v41.held[b.id];return o;});
console.log(JSON.stringify(r));ok(r.kidSafe&&(r.minors===0||r.never>=r.minors),"children can never be taken");ok(r.held&&r.pay&&r.price===0&&!r.after,"take an adult relative: works for free while held, home after 60 days");
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.role==="dda"&&!onPay(x.id));let t=0;/* Session 113: a threat works 5–90% of the time; the check is that a word that lands scares, so the chance is held */const _th=thrCh41;thrCh41=()=>100;try{while(!(G.v41.pr[b.id])&&t<12){G.v41.cd["t"+b.id]=0;G.honest&&delete G.honest[b.id];threat41(b.id);t++;}}finally{thrCh41=_th;}$("#modal").classList.remove("on");return {pr:(G.v41.pr[b.id]||{}).k,t};});
console.log(JSON.stringify(r));ok(r.pr==="scared","a word about the family works ("+r.t+" tries)");
/* 10. the frozen sting cases are fixed */
r=await p.evaluate(()=>{const c=case17Add("drug","sla","a sting at a drop");const e=c.ev[c.ev.length-1];const C=C17();C.cases.push({id:"cx",kind:"drug",title:"x",dist:"sla",open:0,stage:0,prog:NaN,att:5,ev:[{id:"ex",txt:"sla",w:"a sting at a drop",known:1,d:0,st:"open"}],ppl:[],guard:0});fixCases41(G);const x=C.cases.find(y=>y.id==="cx");
	C.cases=C.cases.filter(y=>y.id!=="cx");return {w:e.w,txt:e.txt,fx:x.prog,fw:x.ev[0].w,ft:x.ev[0].txt};});
console.log(JSON.stringify(r));ok(r.w===12&&/South|sting/.test(r.txt)&&r.fx===8&&r.fw===12,"the sting at a drop: new ones file correctly, frozen ones are repaired");
/* 11. the Officials rung popup uses the new buttons */
r=await p.evaluate(()=>{offRole34("judge");const m=$("#modal");const o={bm:m.querySelectorAll('[data-a34^="bm|"]').length};const x=m.querySelector('[data-a34^="bm|"]');x.click();return new Promise(res=>setTimeout(()=>{o.pop=!!$("#modal .bm41");back110();setTimeout(()=>{o.back=!!$("#modal .off34");$("#modal").classList.remove("on");res(o);},50);},50));});
console.log(JSON.stringify(r));ok(r.bm>0&&r.pop&&r.back,"Officials: the blackmail button opens the popup and ◀ BACK returns (v110)");
/* 12. map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);/* Session 113: wait for the game itself in the second window, not a fixed time */await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof W2!=='undefined'&&W2.bribes&&W2.bribes.length,null,{timeout:60000});await mw.waitForTimeout(500);
r=await mw.evaluate(()=>{try{const b=W2.bribes.find(x=>x.role==="cc");bmPop41(b.id);return {ok:$("#modal").classList.contains("on")};}catch(e){return {err:e.message};}});ok(r.ok,"map window: the blackmail popup opens");
/* 13. old save */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v41;const u=upgrade(o);return {v:!!u.v41,led:typeof u.v41.led};});ok(r.v&&r.led==="object","old save upgrades");
/* 14. a month runs */
await p.evaluate(()=>{for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}});
console.log(errs.length?"ERRORS\n"+errs.join("\n"):"no page errors");await b.close();})();
