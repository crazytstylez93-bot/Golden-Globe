/* v32: skills for everyone, the dossier's people and households, Who We Know, contact cards, storylines, stacking popups. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");if(typeof OLD40!=='undefined')OLD40=1;});   /* v40: these checks are about the old profile (📜 Old profile) */
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. the family */
r=await p.evaluate(()=>{const P=G.fam22.p,a=n=>P[n]?age22(P[n]):null;return {luis:a("Luis Virelli"),nina:a("Nina Virelli"),danny:a("Daniel “Danny” Virelli"),rosie:a(ROSIE22),gianna:(P["Gianna Virelli"]||{}).job,
	rocco:!!P["Uncle Rocco Virelli"],gio:!!P["Uncle Gio Virelli"],antonio:a("Antonio Virelli"),noahSp:(P["Noah Virelli"]||{}).sp,serenaSp:(P["Serena Virelli"]||{}).sp,mateo:(P["Mateo Virelli"]||{}).par,
	linaSp:(P["Lina Virelli"]||{}).sp,mandoSp:(P["Armando “Mando” Virelli"]||{}).sp,n:Object.keys(P).length,dannyBio:/thirteen/.test(bio25("Daniel “Danny” Virelli"))};});
console.log(JSON.stringify(r));ok(r.luis===22&&r.nina===13&&r.danny===13&&r.rosie===30,"ages: Luis 22, twins 13, Rosie 30");ok(/part-time job/.test(r.gianna||""),"Gianna: part-time job");
ok(r.rocco&&r.gio&&r.antonio===2,"new households: Rocco, Gio, Antonio");ok(r.noahSp==="Serena Virelli"&&r.serenaSp==="Noah Virelli","Noah ↔ Serena married");ok(r.linaSp&&r.mandoSp==="Lina Virelli","Lina ↔ Mando married");ok(r.dannyBio,"Danny's bio says thirteen");
/* 2. skills for everyone */
r=await p.evaluate(()=>{const names=[...CONTACTS.map(c=>c[0]),...Object.keys(G.fam22.p),...W.people.slice(0,50).map(P=>P.name),...W2.bribes.slice(0,50).map(b=>b.n),...Object.keys(G.recruits).slice(0,50)];
	const bad=names.filter(n=>{const o=sk32(n);return SK32.some(([k])=>!(o[k]>=1&&o[k]<=10));});return {n:names.length,bad:bad.slice(0,5),mase:sk32("Mason “Mase” Carter").loc,jay:sk32("Jermaine “Jay Rock” Miller").str,nina:sk32("Nina Russo").sho};});
console.log(JSON.stringify(r));ok(!r.bad.length,"13 skills 1–10 for "+r.n+" people");ok(r.mase>=8,"Mase the locksmith picks locks ("+r.mase+")");ok(r.jay>r.nina,"Jay Rock is stronger than Nina Russo shoots");
/* 3. a contact card: icons, skills, actions */
r=await p.evaluate(()=>{G.met["Mason “Mase” Carter"]=1;prof24("Mason “Mase” Carter");const m=$("#modal");return {on:m.classList.contains("on"),sk:m.querySelectorAll(".si32").length,acts:[...m.querySelectorAll("[data-pa32]")].map(b=>b.dataset.pa32),ic:(m.querySelector(".ic32")||{}).textContent};});
console.log(JSON.stringify(r));ok(r.on&&r.sk===13,"card shows 13 skills");ok(r.acts.join()==="talk,dinner,favour,convince","contact actions");ok(r.ic==="🫂","friend icon");
r=await p.evaluate(()=>{/* v340: near the top a talk weighs nothing */const t0=G.trust["Mason “Mase” Carter"]=50;$("#modal [data-pa32=talk]").click();const t1=G.trust["Mason “Mase” Carter"];const dis=$("#modal [data-pa32=talk]").disabled;
	G.cash+=1e6;$("#modal [data-pa32=dinner]").click();const t2=G.trust["Mason “Mase” Carter"];return {t0,t1,t2,dis,w:($("#modal .w32")||{}).textContent};});
console.log(JSON.stringify(r));ok(r.t1>r.t0&&r.dis,"talk: trust up, then waits a week");ok(r.t2>r.t1,"dinner: trust up again");
r=await p.evaluate(()=>{const n="Nina Russo";G.met[n]=1;G.trust[n]=100;G.rep.respect=100;let tries=0;while(!G.crew.includes(n)&&tries++<30){delete ct32(n).convince;G.t+=1;act32(n,"convince");}return {in:G.crew.includes(n),tries,cs:!!CREWSTATS[n]};});
console.log(JSON.stringify(r));ok(r.in&&r.cs,"a neutral friend can be talked into the business ("+r.tries+" tries)");
/* 4. stacking popups */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;famOpen22(PAOLO22);const a=$("#modal .pop").dataset.who32;prof24("Tyrone “Trip” Watts");const b=$("#modal .pop").dataset.who32,depth=STK32.length,mark=!!$("#modal .bk32");
	back110();return new Promise(res=>setTimeout(()=>{const c=($("#modal .pop")||{dataset:{}}).dataset.who32,on=$("#modal").classList.contains("on");$("#alClose")&&$("#alClose").click();
		setTimeout(()=>res({a,b,depth,mark,c,on,after:$("#modal").classList.contains("on"),left:STK32.length}),50);},50));});
console.log(JSON.stringify(r));ok(r.depth===1&&r.mark,"second popup opens on top of the first");ok(r.on&&r.c===r.a,"◀ BACK returns to the previous popup (v110: Close shuts every card)");ok(!r.after&&r.left===0,"closing the last one closes all");
/* 5. storylines */
r=await p.evaluate(()=>{prof24(PAOLO22);const has=!!$("#modal .st32");const s=sl32(PAOLO22);const p0=prog32(PAOLO22);G.cash+=1e6;$("#modal [data-sh32]").click();const p1=prog32(PAOLO22);
	$("#modal").classList.remove("on");prof24("Antonio Virelli");const kid=!!$("#modal .st32");$("#modal").classList.remove("on");return {has,p0,p1,kid,st:s.st};});
console.log(JSON.stringify(r));ok(r.has&&!r.kid,"adults have a storyline, children do not");ok(r.p1>=Math.min(100,r.p0+15)||r.st>0,"help moves the story ("+r.p0+" → "+r.p1+")");
/* 6. Who We Know */
r=await p.evaluate(()=>{G.ui.sec26=G.ui.sec26||{};/* v65: Who We Know is a table view of People */G.ui.sub.crew="People";G.ui.sec26["crew|People"]="Who We Know";showTab("crew");const a=performance.now();renderPage("crew");const ms=performance.now()-a;const v=$("#v-crew");
	const ch=v.querySelectorAll(".ch32[data-p24]").length,unk=v.querySelectorAll(".ch32.unk").length;const sec=[...v.querySelectorAll(".sub button, [data-sec26]")].map(b=>b.textContent.trim()).filter(t=>/Who We Know/.test(t)).length;
	[...v.querySelectorAll("[data-wk32]")].find(b=>b.dataset.wk32==="gang").click();const g=$("#v-crew").querySelectorAll("details.wo32").length;
	return {ms:+ms.toFixed(0),ch,unk,sec,g,tut:!!TUTOR["crew|Who We Know"],txt:/Who We Know/.test(v.innerText)};});
console.log(JSON.stringify(r));ok(r.txt&&r.ch>20&&r.unk>0,"Who We Know lists known names and ??? ("+r.ch+" names, "+r.unk+" ???)");ok(r.g>0,"gang filter");ok(r.tut,"tutorial ⓘ");ok(r.ms<1500,"draws in "+r.ms+" ms");
r=await p.evaluate(()=>{const c=$("#v-crew .ch32[data-p24]");c.click();return {on:$("#modal").classList.contains("on"),who:($("#modal .pop")||{dataset:{}}).dataset.who32};});
console.log(JSON.stringify(r));ok(r.on&&/^p:/.test(r.who||""),"a chip opens the person's card");
await p.evaluate(()=>{$("#modal").classList.remove("on");famInit22&&0;G.ui.sec26=G.ui.sec26||{};G.ui.sub.crew="Family";G.ui.sec26["crew|Family"]="Family";renderPage("crew");});
r=await p.evaluate(()=>({fi:$$("#v-crew .fi32").length}));ok(r.fi>5,"family tree shows the icons ("+r.fi+")");
await p.evaluate(()=>{G.ui.wk32="all";G.ui.sub.crew="People";G.ui.sec26["crew|People"]="Who We Know";renderPage("crew");$$("#v-crew details.wp32").slice(0,4).forEach(d=>d.open=true);$$("#v-crew details.wo32").slice(0,6).forEach(d=>d.open=true);});await p.screenshot({path:'shots/v32_who.png'});
await p.evaluate(()=>{famOpen22(PAOLO22);prof24(PAOLO22);});await p.screenshot({path:'shots/v32_card.png'});
/* 7. an old save gets the households */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v32;["Uncle Rocco Virelli","Noah Virelli","Lina Virelli","Antonio Virelli","Uncle Gio Virelli","Carla Virelli"].forEach(n=>delete o.fam22.p[n]);o.fam22.p["Serena Virelli"].sp="";o.fam22.p["Daniel “Danny” Virelli"].b-=400;
	const u=upgrade(o);return {twin:u.fam22.p["Daniel “Danny” Virelli"].b===u.fam22.p["Nina Virelli"].b,rocco:!!u.fam22.p["Uncle Rocco Virelli"],noah:(u.fam22.p["Serena Virelli"]||{}).sp,v:!!u.v32};});
console.log(JSON.stringify(r));ok(r.twin&&r.rocco&&r.noah==="Noah Virelli"&&r.v,"old save upgrades with the new households");
/* 8. a month runs */
await p.evaluate(()=>{for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}});
console.log(errs.length?"ERRORS\n"+errs.join("\n"):"no page errors");await b.close();})();
