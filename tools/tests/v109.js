/* v109 (Session 53): the portraits in style D (L'Inchiostro: ink lines, flat colour, hatching, the city at night) without the teal rim light,
   and a full hand-written background for everyone in Recruiting (lawyers, specialists, professionals, the List, the Prison List, the pre-made recruits' he / she),
   with 📜 next to every name. Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);const path=require('path');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
for(let i=0;i<4;i++){const c=await p.$('#modal .ch');if(c)await c.click().catch(()=>{});await p.waitForTimeout(250);}
await p.evaluate(()=>{/* the drawn portraits are tested: empty the table of painted pictures (217 since Session 112) */Object.keys(HAVEP185).forEach(k=>delete HAVEP185[k]);Object.keys(POOL185).forEach(k=>delete POOL185[k]);POOLN185=0;pause();save=function(){};storyShow=function(){};const m=$("#modal");m.classList.remove("on");m.innerHTML="";});
let r=await p.evaluate(()=>BUILD_ID);T(/^v1(09|[1-9]\d)|^v[2-9]\d\d/.test(r),"BUILD_ID "+r);
/* 1. the portraits */
r=await p.evaluate(()=>{const names=["Luis Virelli"].concat(Object.keys(G.fam22.p).slice(0,12),lawyers42().slice(0,6).map(x=>x.n),sp46().slice(0,6).map(x=>x.n),allPros41().slice(0,6).map(x=>x.n),(W.people||[]).slice(0,10).map(x=>x.name));
	const H=names.map(n=>face75(n));const t0=performance.now();for(let i=0;i<150;i++)face75("Nobody "+i);const ms=performance.now()-t0;
	return {n:H.length,ink:H.every(h=>/class="fc75 (kd305 kd-[a-z]+ )?d76" data-ink109="1"/.test(h)),rim:H.some(h=>/4fd0c8|#4fd0c8/i.test(h)),turb:H.some(h=>/feTurbulence|feGaussianBlur/.test(h)),
		uniq:new Set(H.map(h=>(h.match(/clipPath id="(k[0-9a-z]+_)h"/)||[])[1])).size,stable:names.every(n=>face75(n)===face75(n)),defs:!!document.getElementById("defs109"),ms,
		luis:face75("Luis Virelli").includes("#7a1022"),same:face75("Luis Virelli")===face75("Luis Virelli")};});
T(r.ink,"every face is drawn in style D ("+r.n+" faces)");T(!r.rim,"no teal rim light (#4fd0c8) anywhere");T(!r.turb,"no heavy filters (turbulence, blur)");
T(r.uniq>=r.n-2&&r.stable,"every person has their own clip ids, the same on every draw ("+r.uniq+" of "+r.n+")");T(r.defs,"the shared patterns, sky and city sit once in #defs109");T(r.ms<1200,"150 new faces in "+Math.round(r.ms)+" ms");
T(r.luis&&r.same,"Luis has one look (the red tie), the same every time");
r=await p.evaluate(()=>{let n=0,sc=0;for(const k of Object.keys(G.fam22.p)){const P=pp109(k);if(P.kid&&P.beard!=="none")n++;}const L=(W.people||[]).map(x=>x.name).filter(x=>scar76(x)>0).slice(0,3);
	return {kidBeard:n,scar:L.length?L.every(x=>/#d6b0a0/.test(face75(x))):true,noScar:!/#d6b0a0/.test(face75("Luis Virelli"))};});
T(r.kidBeard===0,"no child has a beard");T(r.scar&&r.noScar,"scars only where v76 gives them (golden rule 17)");
r=await p.evaluate(()=>{const o={};sp46().forEach(x=>{if(/Ukraine|Japan|Mexico|Italy/.test(x.from))o[x.from.split(", ")[1]]=eth75(x.n);});return o;});
T((!r.Ukraine||r.Ukraine==="slav")&&(!r.Japan||r.Japan==="asian")&&(!r.Mexico||r.Mexico==="latino"),"a specialist's face follows the city ("+JSON.stringify(r)+")");
await p.evaluate(()=>prof24("Luis Virelli"));await p.waitForTimeout(700);r=await p.evaluate(()=>{const s=document.querySelector("#modal [data-ink109]");if(!s)return null;const b=s.getBoundingClientRect();return {w:b.width,h:b.height};});
T(r&&r.w>150,"the person page shows the new portrait ("+(r?Math.round(r.w)+"×"+Math.round(r.h):"none")+")");await p.screenshot({path:'shots/v109_person.png'});
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";manage("crew","Family");});await p.waitForTimeout(800);
r=await p.evaluate(()=>document.querySelectorAll("#v-crew [data-ink109]").length);T(r>=10,"the family tree's portraits ("+r+")");await p.screenshot({path:'shots/v109_tree.png'});
/* 2. the backgrounds */
r=await p.evaluate(()=>{const V=v99Fix(),R=rng("t109");const a=gen99(R,{f:"driver",by:"Sal",src:"word",dist:"sla"});a.src="word";V.ls.push(a);
	const c=gen99(R,{f:"safe",by:lawyers42()[0].n,male:1});c.src="prison";c.pr=PRISONS18[2].id;c.crime="burglary";c.st0="in";V.pz.push(c);
	const K={law:lawyers42().slice(0,40).map(x=>x.n),sp:sp46().map(x=>x.n),pro:allPros41().map(x=>x.n),list:[a.n],prison:[c.n],pool:v9Pool().map(x=>x.n)};const o={};
	for(const k in K){const L=K[k].map(n=>bg76(n));o[k]={n:L.length,six:L.filter(t=>sents76(t).length>=6).length,filler:L.filter(t=>/waits for the next job|does best is fighting|is \d+ years old\. The block/.test(t)).length,
		dup:L.filter(t=>{const s=sents76(t);return new Set(s).size<s.length;}).length,tok:L.filter(t=>/\{[a-zA-Z]+\}/.test(t)).length,low:L.filter(t=>/(^|\. )the [A-Z]/.test(t)).length,ex:L[0]};}
	o.they=v9Pool().map(x=>x.n).filter(n=>pre109(n)).map(n=>bg76(n)).filter(t=>/\bThey\b|\bthey\b/.test(t)).length;
	o.nora=bg76("Nora Novak");return o;});
for(const k of ["law","sp","pro","list","prison","pool"]){const x=r[k];T(x.n&&x.six===x.n&&!x.filler&&!x.dup&&!x.tok&&!x.low,k+": "+x.n+" backgrounds, six sentences, no filler, no repeats, no {tokens} ("+x.six+"/"+x.n+")");}
console.log("     lawyer: "+r.law.ex.slice(0,160)+"…");console.log("     prison: "+r.prison.ex.slice(0,200)+"…");
T(/Wasco|State Prison|prison|jail/i.test(r.prison.ex)&&/burglary/.test(r.prison.ex),"a prison-list man's background names the prison and the charge");
T(/Sal vouched/.test(r.list.ex),"a word-of-mouth name says who vouched for him");
T(r.they===0&&/She raised/.test(r.nora),"the pre-made recruits read he or she, not they (Nora: \"She raised …\")");
/* 3. 📜 on every Recruiting page */
for(const s of ["Recruit","Lawyers","Specialists","Professionals","Poaching","The List","Prison List"]){await p.evaluate(s=>manage("crew",s),s);await p.waitForTimeout(600);
	r=await p.evaluate(()=>[...document.querySelectorAll("#v-crew .bg109")].filter(e=>e.offsetParent).length);T(r>=1,s+": 📜 next to the names ("+r+")");}
await p.evaluate(()=>manage("crew","Specialists"));await p.waitForTimeout(500);const bx=await p.$$('#v-crew [data-b78]');if(bx[15]){await bx[15].click();await p.waitForTimeout(400);}
r=await p.evaluate(()=>[...document.querySelectorAll("#v-crew .bg109")].filter(e=>e.offsetParent).length);T(r>=1,"the 📜 come back after the page refits on a click ("+r+")");
await p.locator('#v-crew .bg109:visible').first().click();await p.waitForTimeout(600);r=await p.evaluate(()=>{const m=$("#modal.on .pf119")||$("#modal.on .bgp76");if(!m)return null;const b=m.querySelector(".one119")||m.querySelector(".bt76 p");return {t:b?b.textContent:"",face:!!m.querySelector("[data-ink109]")};});
T(r&&r.face&&!/fighting/.test(r.t)&&r.t.length>300,"📜 opens the person's file with the new portrait (v119)");await p.screenshot({path:'shots/v109_bg.png'});
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";manage("crew","People");});await p.waitForTimeout(500);
r=await p.evaluate(()=>document.querySelectorAll("#v-crew .bg109").length);T(r===0,"no 📜 outside Recruiting");
/* 4. one view */
for(const s of ["Recruit","Specialists","Poaching"]){await p.evaluate(s=>manage("crew",s),s);await p.waitForTimeout(500);r=await p.evaluate(()=>{const v=$(".view.page.on");return v.scrollHeight<=v.clientHeight+4&&v.scrollWidth<=v.clientWidth+4;});T(r,s+" still fits one view");}
/* 5. the map window */
const mw=ctx.waitForEvent('page');await p.evaluate(()=>openMapWindow());const m=await mw;const merr=[];m.on('pageerror',e=>merr.push(e.message));await m.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:15000}).catch(()=>{});await m.waitForTimeout(4000);
r=await m.evaluate(()=>{try{return /data-ink109/.test(face75("Luis Virelli"))&&!!document.getElementById("defs109");}catch(e){return "ERR "+e.message;}});T(r===true,"the map window draws the same faces");T(!merr.length,"no errors in the map window "+merr.slice(0,2).join(" | "));await m.close();
/* 6. an old save */
r=await p.evaluate(()=>{try{const o=JSON.parse(JSON.stringify(G));o.build="v108 (2026-12-08)";return !!upgrade(o);}catch(e){return "ERR "+e.message;}});T(r===true,"an old save upgrades");
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
