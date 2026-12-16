// v170 (Session 100): the police's memory and RICO. Lazy state G.v170 {k [Bone 17, La Cattedrale, the holdings: 0–100], st (stage shown), last (day of the last tick), reo [{d, cid, by}], log [{d, t}], f {link, luis}}.
// 1. lazy: no G.v170 at start; the numbers stand in V170.
// 2. the paper trail: holdings founded, co-founders on paper, branches (the family pizzerias count) with a head and a manager.
// 3. the cap: no RICO without the whole picture and one owner (a spread of 60 % blocks it).
// 4. evidence fills the picture: every piece (Bone 17), a money file (the holdings, cut by the spread).
// 5. the 1st: open and remembered files, names from the interview room (v169), the link, Luis named.
// 6. a new stage: one alert and one post, never twice.
// 7. the memory: a closed file in the same district reopens on new evidence (chance, 90-day gap, two years); prune keeps two years.
// 8. the case rows: what the police know, an old file reopened, "No RICO" in place of "Capped at".
// 9. the screens: Finances › Cases › Police Picture, Operations › Business › Paper Trail, the ⓘ, the link to a file; an old save; the map window; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v170/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.addStyleTag({content:'#tip{display:none!important}'});
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.flags_qn=1;
	window.A170=[];const _a=alert;alert=function(o){A170.push(o||{});return _a.apply(this,arguments);};
	window.hide170=()=>{["#fx112"].forEach(sel=>document.querySelectorAll(sel).forEach(e=>e.style.display="none"));[".pft166",".nl112"].forEach(sel=>document.querySelectorAll(sel).forEach(e=>{let x=e;while(x&&x!==document.body&&getComputedStyle(x).position!=="fixed")x=x.parentElement;if(x&&x!==document.body)x.style.display="none";}));};
	window.fresh170=()=>{spread170.k=null;CC31=null;};});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v170,mem:V170.mem,rico:V170.spread.rico,MEM:self.MEM170}));
T(r.lazy&&r.mem===730&&r.rico===.6&&r.MEM===730,"lazy: no G.v170 at start; a closed file is kept 730 days, RICO blocked from a 60 % spread");
/* 2 */
r=await p.evaluate(()=>{fresh170();const v=spread170(),P=spread170.k.parts;const H=G.v35.hd||(G.v35.hd={});
	const ids=["vat","dmi","sva"],keep=ids.map(i=>H[i]);ids.forEach((i,n)=>{H[i]={f:["Anna Corvo"+n,"Bruno Lenti"+n],sign:{d:1}};});fresh170();const v2=spread170(),P2=Object.assign({},spread170.k.parts);
	ids.forEach((i,n)=>{if(keep[n])H[i]=keep[n];else delete H[i];});fresh170();return {v,P,v2,P2,back:spread170()};});
T(r.P.brIn>=1&&r.P.brOk===r.P.brIn&&r.P.signed===1,"  at start: the family pizzerias count as branches with a head and a manager ("+r.P.brOk+"/"+r.P.brIn+"), the old holding is signed — spread "+Math.round(r.v*100)+" %");
T(r.v<.6&&r.v2>=.6&&r.P2.signed===4&&r.P2.names===6&&Math.abs(r.back-r.v)<1e-9,"  three more holdings founded with six co-founders: spread "+Math.round(r.v2*100)+" % (≥ 60 %)");
/* 3 */
r=await p.evaluate(()=>{const o={};G.own.push({id:"hqx170",k:"hq",spec:"atel",dist:"sla"});fresh170();o.base=caseCap20();
	v170Fix().k=[100,100,100];fresh170();o.stage=stg170();o.rico=rico170();o.capR=caseCap20();
	const H=G.v35.hd,ids=["vat","dmi","sva"],keep=ids.map(i=>H[i]);ids.forEach((i,n)=>{H[i]={f:["Anna Corvo"+n,"Bruno Lenti"+n],sign:{d:1}};});fresh170();o.rico2=rico170();o.cap2=caseCap20();
	ids.forEach((i,n)=>{if(keep[n])H[i]=keep[n];else delete H[i];});G.own.pop();delete G.v170;fresh170();o.after=caseCap20();return o;});
T(r.base===3&&r.stage===3&&r.rico&&r.capR===4&&!r.rico2&&r.cap2===3&&r.after===2,"  the cap: an HQ alone 3; the whole picture and one owner → RICO (4); spread holdings → 3 again ("+JSON.stringify(r)+")");
/* 4 */
r=await p.evaluate(()=>{delete G.v170;fresh170();const sp=spread170();case17Add("drug","a test bag",10,"ela",{title:"Test bag"});const a=v170Fix().k.slice();case17Add("money","a test transfer",10,"ela",{title:"Test transfer"});const m=G.v170.k.slice();return {a,m,sp};});
T(Math.abs(r.a[0]-2.5)<1e-6&&r.a[1]===0&&r.a[2]===0,"  a piece of evidence (weight 10) → Bone 17 +2.5 ("+r.a.map(x=>+x.toFixed(2))+")");
T(Math.abs(r.m[2]-10*.6*(1-r.sp))<1e-6,"  a money file → the holdings +"+r.m[2].toFixed(2)+" (10 × 0.6 × the unspread "+Math.round((1-r.sp)*100)+" %)");
/* 5 */
r=await p.evaluate(()=>{const C=C17(),keep=C.cases;C.cases=[];delete G.v170;fresh170();const day=Math.floor(G.t);const c=case17Add("violent","a test fight",4,"sla",{title:"Test fight"});c.stage=2;
	const V=v170Fix();V.k=[0,0,0];V.last=day-31;const old169=G.v169;G.v169={tr:[{d:day-5,rk:6},{d:day-3,rk:2},{d:day-400,rk:6}],link:1,luis:1,q:{},fam:{},log:[]};
	tick170(day);const k1=V.k.slice();tick170(day+31);const k2=V.k.slice();const sp=spread170();
	if(old169)G.v169=old169;else delete G.v169;C.cases=keep;return {k1,k2,sp,f:V.f};});
T(Math.abs(r.k1[0]-(6+3))<1e-6,"  the 1st: an open file at the task force (+6) and a Bone 17 name (+3) → Bone 17 "+r.k1[0]);
T(Math.abs(r.k1[1]-(3+12+40))<1e-6,"  a task-force file (+3), a commander named (+12), the link to La Cattedrale (+40) → La Cattedrale "+r.k1[1]);
T(Math.abs(r.k1[2]-25*(1-r.sp))<1e-6&&r.f.link&&r.f.luis,"  Luis named → the holdings +"+r.k1[2].toFixed(2)+" (cut by the spread)");
T(Math.abs(r.k2[1]-r.k1[1]-3)<1e-6&&Math.abs(r.k2[2]-r.k1[2])<1e-6,"  next month the link and Luis count no more; only the open file adds");
/* 6 */
r=await p.evaluate(()=>{delete G.v170;const V=v170Fix();V.k=[100,0,0];const n0=A170.length,p0=v166Fix().posts.length;rise170(Math.floor(G.t));const a1=A170.slice(n0).map(x=>x.title),p1=v166Fix().posts.slice(p0).filter(x=>x.src==="v170").map(x=>x.h);
	rise170(Math.floor(G.t));const a2=A170.length-n0-a1.length;V.k=[100,100,100];rise170(Math.floor(G.t));const a3=A170.slice(n0).map(x=>x.title);return {a1,p1,a2,a3,st:V.st};});
T(r.a1.length===1&&/Bone 17/.test(r.a1[0])&&r.p1.length===1&&r.a2===0,"  a new stage: one alert (\""+r.a1[0]+"\") and one post (\""+r.p1[0]+"\"), never twice");
T(r.st===3&&r.a3.length===3&&/holdings/.test(r.a3[2]),"  two stages at once: two more alerts, up to \""+r.a3[2]+"\"");
/* 7 */
r=await p.evaluate(()=>{delete G.v170;fresh170();const C=C17(),day=Math.floor(G.t),o={};const ch=V170.reo.ch;V170.reo.ch=1;
	const a=case17Add("drug","an old bag",5,"holly",{title:"Old bag"});a.closed=day-100;a.prog=5;const n=a.ev.length;
	case17Add("robbery","a new robbery",5,"holly",{title:"New robbery"});o.open=!a.closed;o.reo=a.reo;o.prog=a.prog;o.ev=a.ev.length===n+1&&/Linked to new evidence/.test(a.ev[a.ev.length-1].txt);o.log=v170Fix().reo.length;
	a.closed=day-1;case17Add("murder","another hit",5,"holly",{title:"Another hit"});o.gap=!!a.closed&&a.reo===1;
	const z=case17Add("drug","a very old bag",5,"venice",{title:"Very old bag"});z.closed=day-800;case17Add("robbery","a robbery",5,"venice",{title:"A robbery"});o.old=!!z.closed&&!z.reo;
	const y=case17Add("drug","a bag elsewhere",5,"ktown",{title:"Elsewhere"});y.closed=day-50;case17Add("robbery","a robbery",5,"ela",{title:"Robbery wat"});o.other=!!y.closed&&!y.reo;
	V170.reo.ch=0;const x=case17Add("drug","one more bag",5,"glen",{title:"Lucky"});x.closed=day-60;case17Add("robbery","a robbery",5,"glen",{title:"Robbery lyn"});o.luck=!!x.closed;V170.reo.ch=ch;
	/* prune: two years */
	const keep=C.cases.slice();for(let i=0;i<22;i++){const c=case17Add("general","filler "+i,1,"ela",{title:"Filler "+i});c.closed=day-900-i;}const w=case17Add("general","a two-year file",1,"holly",{title:"Kept"});w.closed=day-500;
	prune20();o.kept=C.cases.includes(w);o.dropped=C.cases.filter(c=>/^Filler/.test(c.title)).length;C.cases=keep;return o;});
T(r.open&&r.reo===1&&r.prog>=25&&r.ev&&r.log===1,"  new evidence in the district reopens a closed file (progress "+r.prog+", the evidence linked, a log row)");
T(r.gap,"  closed again: not reopened within 90 days");
T(r.old&&r.other&&r.luck,"  never a file closed over two years ago, never one in another district, and only with the chance");
T(r.kept&&r.dropped===20,"  prune keeps a file closed 500 days ago (the police remember two years); the older ones beyond 20 go ("+r.dropped+" kept)");
/* 8 */
r=await p.evaluate(()=>{delete G.v170;fresh170();const V=v170Fix();V.k=[100,0,0];const C=C17(),keep=C.cases;C.cases=[];const c=case17Add("drug","a bag",5,"sla",{title:"Rows"});c.reo=1;
	const r1=Object.keys(caseRows(c));c.stage=3;const r3=Object.keys(caseRows(c));C.cases=keep;delete G.v170;return {r1,r3};});
T(r.r1.some(x=>/What the police already know: Bone 17/.test(x))&&r.r1.includes("An old file, reopened"),"  the case rows: what the police know, an old file reopened");
T(r.r3.some(x=>/^No RICO: the police do not see the holdings yet/.test(x))&&!r.r3.some(x=>/^Capped at/.test(x)),"  at the grand jury: \"No RICO\" stands in place of \"Capped at\"");
/* 9: the screens */
r=await p.evaluate(async()=>{delete G.v170;fresh170();const V=v170Fix();V.k=[100,64,22];V.st=1;log170("🦴 +3 a name of Bone 17");log170("⛪ +12 a name of La Cattedrale");
	const c=case17Add("violent","an old fight",5,"ela",{title:"An old fight"});c.closed=Math.floor(G.t)-40;
	manage("fin","Cases");const tl=[...document.querySelectorAll('.view.page.on .tl26')];const t=tl.find(x=>x.dataset.sec26==="Police Picture");const ic=t?t.textContent:"";if(t)t.click();await new Promise(r=>setTimeout(r,300));
	const pg=document.querySelector('.view.page.on');const o={tile:!!t,ic:/🧠/.test(ic),stages:pg.querySelectorAll('.pl170 > div').length,now:(pg.querySelector('.pl170 .now b')||{}).textContent,link:!!pg.querySelector('[data-co170="'+c.id+'"]'),ii:!!pg.querySelector('.ps170 h4 .ii,.ps170 h4 [data-ii],.ps170 h4 span'),tut:!!TUTOR["fin|Police Picture"]&&/THE POLICE'S PICTURE/.test(TUTOR["fin|Cases"]),cid:c.id};
	hide170();return o;});
T(r.tile&&r.ic&&r.stages===4&&r.now==="Bone 17"&&r.ii&&r.tut,"  Finances › Cases › 🧠 Police Picture: four stages, now \""+r.now+"\", the ⓘ");
await p.waitForTimeout(200);await p.screenshot({path:path.join(__dirname,'shots','v170_picture_'+(process.env.H||1440)+'.png')});
T(r.link,"  a remembered file is listed with a link");
const cid=r.cid;
r=await p.evaluate(async(cid)=>{document.querySelector('.view.page.on [data-co170="'+cid+'"]').click();await new Promise(r=>setTimeout(r,300));return {c17:G.ui.c17,show:(G.ui.cf17||{}).show};},cid);
T(r.c17===cid&&r.show==="closed","  the link opens the file in Finances › Cases (Show: closed)");
r=await p.evaluate(async()=>{manage("ops","Holdings");const t=[...document.querySelectorAll('.view.page.on .tl26')].find(x=>x.dataset.sec26==="Paper Trail");const ic=t?t.textContent:"";if(t)t.click();await new Promise(r=>setTimeout(r,300));
	const pg=document.querySelector('.view.page.on');const rows=[...pg.querySelectorAll('table tbody tr')].filter(tr=>/Virelli|Holding|🏛|🏢/.test(tr.textContent)||tr.children.length===5);hide170();
	return {tile:!!t,ic:/📜/.test(ic),meter:!!pg.querySelector('.w170 u'),rows:rows.length,tut:!!TUTOR["ops|Paper Trail"]};});
T(r.tile&&r.ic&&r.meter&&r.rows>=5&&r.tut,"  Operations › Business › 📜 Paper Trail: the meter with its 60 % mark, a row for each of the five holdings, the ⓘ");
await p.waitForTimeout(200);await p.screenshot({path:path.join(__dirname,'shots','v170_paper_'+(process.env.H||1440)+'.png')});
/* the clock on the 1st, an old save */
r=await p.evaluate(()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;while(Math.floor(G.t)<d){G.t+=1;dayTick(Math.floor(G.t));}const ran=G.v170.last===d;
	const s=JSON.parse(JSON.stringify(G));delete s.v170;localStorage.setItem("gg_test170",JSON.stringify(s));G=JSON.parse(localStorage.getItem("gg_test170"));try{upgrade(G);}catch(e){}let ok=1;fresh170();
	try{tick170(Math.floor(G.t));caseCap20();picBox170();paper170();}catch(e){ok=0;}localStorage.removeItem("gg_test170");return {ran,ok,lazy:!!G.v170};});
T(r.ran,"  the 1st runs the monthly tick from the clock");
T(r.ok&&r.lazy,"  an old save without G.v170 runs the tick and both screens (made on first use)");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(1500);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(500);
T(merr.length===0,"  the map window opens without errors");
T(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
