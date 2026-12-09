/* v113: the one road — the Path in twenty chapters and four acts, the Master Plans in seven steps (Los Angeles, La Cattedrale Ascends, every city,
   the harbour and the border), the chapter posters, the city story tied to its plan, stories that wait, the kilo and job counters, the old save.
   Run from tools/tests (mkdir -p shots). H=1294 for the smaller monitor. */
const {chromium}=require('playwright');
const H=+(process.env.H||1440);
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('OK  ',m);}else{bad++;console.log('FAIL',m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'&&/v113/.test(m.text()))errs.push(m.text());});
const file='file://'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(file);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector('#modal .ch'));
const wait=ms=>p.waitForTimeout(ms);
await p.click('#modal .ch.a');await wait(400);await p.evaluate(()=>{document.querySelectorAll('#rc112').forEach(x=>x.remove());$("#modal").classList.remove("on");storyBusy=false;pause();});
/* 1. the road */
let R=await p.evaluate(()=>({n:LADDER.length,acts:[...new Set(LADDER.map(T=>T.arc))],steps:LSTEPS.length,open:LSTEPS.filter(s=>/\{|\}/.test(s.g[0])).length,
	go:LSTEPS.filter(s=>typeof s.g.go113!=="function").length,how:LSTEPS.filter(s=>!s.g.howT113).length,mp:LSTEPS.filter(s=>/^(Master Plan Los Angeles|La Cattedrale Ascends), step/.test(s.g[0])).map(s=>s.ti+":"+s.g[0].replace(/:.*/,"")),
	c0:LADDER[0].steps.map(s=>s[0]),c1:LADDER[1].steps.map(s=>s[0]),c3:LADDER[3].steps.map(s=>s[0]),c7:LADDER[7].steps.map(s=>s[0]),sizes:LADDER.map(T=>T.steps.length)}));
T(R.n===20&&R.acts.length===4,'twenty chapters in four acts: '+R.acts.join(' · '));
T(R.open===0,'every step text is filled (the drug and the kilos of this save)');
T(R.go===0&&R.how===0,'every step has its GO and its HOW ('+R.steps+' steps)');
T(R.sizes.every(n=>n>=3&&n<=7),'every chapter has 3–7 steps: '+R.sizes.join(','));
T(R.c0.some(t=>/corner crew/.test(t))&&R.c0.some(t=>/first kilo/i.test(t)),'Corner Crew asks for a corner crew and the first kilo: '+R.c0.join(' · '));
T(R.c1.some(t=>/lieutenant/.test(t))&&R.c1.some(t=>/^Raid/.test(t))&&R.c1.some(t=>/^Deal \d+ kg of (Cocaine|Heroin|Methamphetamine|Crack) in one month/.test(t)),'Block Hold: a lieutenant, a raid, kilos of a common drug: '+R.c1.join(' · '));
T(R.c3.some(t=>/heist/.test(t))&&R.c3.some(t=>/^Deal \d+ kg/.test(t)),'Power Play: a heist and kilos of a second drug: '+R.c3.join(' · '));
T(R.c7.some(t=>/research lab with a scientist/.test(t))&&R.c7.some(t=>/L'Alchimista/.test(t))&&R.c7.some(t=>/Discover a designer drug/.test(t)),'The Alchemist: a research lab with a scientist, L\'Alchimista, a discovery');
T(R.mp.length===14,'all 14 Master Plan steps of Los Angeles and La Cattedrale Ascends are on the Path ('+R.mp.join(', ')+')');
/* 2. the plans in seven steps, the right roles */
R=await p.evaluate(()=>{const txt=P=>P.steps.map((S,i)=>mpItems22(S).map(I=>I.t).join(" | ")).join(" || ");return {la:MP22.la.steps.length,ca:MP22.ca.steps.length,laT:txt(MP22.la),caT:txt(MP22.ca),tier:/Empire ladder/.test(txt(MP22.la)+txt(MP22.ca))};});
T(R.la===7&&R.ca===7,'Los Angeles 7 steps, La Cattedrale Ascends 7 steps');
T(!/capo|made m|blood oath/i.test(R.laT)&&/lieutenant/i.test(R.laT)&&/Set Commander/.test(R.laT)&&/City Crown/.test(R.laT),'the LA plan is Bone 17: lieutenants, the Set Commander, the City Crown — no capo, no made men');
T(/Capo of California/.test(R.caT)&&/made men/i.test(R.caT)&&/research lab with a scientist/.test(R.caT)&&/L'Alchimista/.test(R.caT),'Ascends is the cartel: the capo over the state, made men, the research lab, L\'Alchimista');
T(!R.tier,'no plan waits for the Path any more (no "Empire ladder" lines)');
/* 3. the chapter poster waits; it never opens by itself */
await p.evaluate(()=>{for(let d=1;d<=4;d++){G.t=d;dayTick(d);$("#modal").classList.remove("on");}});
R=await p.evaluate(()=>({pend:G.story.pend&&G.story.pend.id,al:(G.alerts||[]).filter(a=>a.story).map(a=>a.lines.join(" ")).join(" ")}));
T(R.pend==='c113_0','the first chapter poster waits as a candle ('+R.pend+')');
T(!/by itself/.test(R.al)&&/waits until you open it/.test(R.al),'the candle says it waits: '+R.al.slice(0,120));
await p.evaluate(()=>{for(let d=5;d<=20;d++){G.t=d;dayTick(d);}});
R=await p.evaluate(()=>({pend:G.story.pend&&G.story.pend.id,on:$("#modal").classList.contains("on"),title:($("#modal.on h2,#modal.on h3")||{}).textContent||""}));
T(R.pend==='c113_0'&&!/Chapter 1/.test(R.title),'sixteen days later it still waits, unopened');
await p.evaluate(()=>{$("#modal").classList.remove("on");storyOpen();});await wait(1500);
R=await p.evaluate(()=>{const P=document.querySelector('#modal.on > .pop');return P?{t:P.textContent,ch:P.querySelectorAll('.choices .ch').length,chips:[...P.querySelectorAll('.choices .ch')].map(c=>c.querySelectorAll('.rw112 .c112').length)}:null;});
T(R&&/Chapter 1 · Corner Crew/.test(R.t)&&/THE OBJECTIVE/.test(R.t),'the poster: "Chapter 1 · Corner Crew" and THE OBJECTIVE');
T(R&&R.ch===4,'four opportunities to choose from');
await wait(1200);await p.screenshot({path:'shots/v113_poster_'+H+'.png'});
const L0=await p.evaluate(()=>v99Fix().ls.length);
await p.click('#modal .ch.a');await wait(500);
T(await p.evaluate(()=>v99Fix().ls.length)===L0+2,'"Ask Sal for his cousins" puts two names on The List');
await p.evaluate(()=>{document.querySelectorAll('#rc112').forEach(x=>x.remove());$("#modal").classList.remove("on");});
/* 4. gates: the street's stories wait for their chapter */
R=await p.evaluate(()=>{G.own.push({id:"tst113",k:"trap",dist:"sla",spec:"x",pw:0});const t=STORY.find(e=>e.id==="renta"),a=t.cond();G.own.pop();return {a};});
T(R.a===false,'The Renta Collector waits for chapter 2 even with a trap house');
/* 5. the counters: kilos by month, jobs by kind and size */
R=await p.evaluate(()=>{G.stash.meth=10;const o={side:"sell",prod:"meth",kg:4,org:"t",on:"t",m:0,miss:0,ppk:20000,p0:20000,cities:["Los Angeles"]};let ok=false;try{ok=run36(o,1);}catch(e){}
	addKg113("qp",3);const T0={id:"x",s:1,type:"shop"},T1={id:"y",s:2,type:"rdepot",raid:1};const V=v113Fix();V.hs={};hsAdd113(T0,"ok");hsAdd113(T1,"esc");hsAdd113(T0,"caught");
	return {ok,meth:kgB113("meth"),des:kgB113("des"),all:kgB113("all"),h1:hs113("h|1"),dep:hs113("t|rdepot"),r:hs113("r|all")};});
T(R.meth>=4&&R.des===3&&R.all>=7,'kilos dealt count by drug, ours and all (meth '+R.meth+', ours '+R.des+', all '+R.all+')');
T(R.h1===1&&R.dep===1&&R.r===1,'a small heist and a cartel depot raid count; a caught job does not');
/* 6. a sealed chapter: names, the next poster */
R=await p.evaluate(()=>{const i=LSTEPS.findIndex(s=>s.ti===1);G.lad=i;G.v59.paid=i;if(G.v78)for(let j=0;j<i;j++)G.v78.pp[j]=1;const L=v99Fix().ls.length;chTick113();return {gift:G.v113.gift[0],list:v99Fix().ls.length-L,q:G.story.q.map(x=>x.id).concat(G.story.pend?[G.story.pend.id]:[])};});
T(R.gift===1&&R.list>=1,'sealing Corner Crew gives a new name on The List');
T(R.q.includes('c113_1'),'the next chapter\'s poster is queued ('+R.q.join(',')+')');
/* 7. GO and HOW for a step */
R=await p.evaluate(()=>{$("#modal").classList.remove("on");const c=cur59();go59(c.S.g[0]);return {t:c.S.g[0],tab:G.ui.tab,how:(how70()||{}).how};});
T(R.tab==='crew'&&/Lieutenant/.test(R.how),'GO on "'+R.t+'" opens Family & Crew; HOW: '+R.how.slice(0,80));
/* 8. city plans: the same seven steps; the harbour and the border */
R=await p.evaluate(()=>{const S=(k,id)=>SPECS.find(s=>s.k===k&&specFits(s,findPlace(id))[0]);const put=(k,id)=>{const s=S(k,id)||S("safe",id)||S("trap",id);if(!s)return null;buyBuilding(s.id,id);const o=G.own[G.own.length-1];o.ready=0;return o;};
	G.bank+=5e7;G.hub23=G.hub23||{};["San Diego","San Francisco","Fresno"].forEach(c=>G.hub23[c]=Math.floor(G.t));put("safe","ca_sd");put("safe","ca_sf");put("safe","ca_fr");CT43C=null;mpCities43c();const o={};
	["San Diego","San Francisco","Fresno"].forEach(c=>{const P=MP22["c:"+c];o[c]=P?{n:P.steps.length,k:P.k113,t:P.steps.map((S,i)=>mpItems22(S).map(I=>I.t).join(" | ")).join(" || "),st:P.steps.map(S=>S.t)}:null;});return o;});
const sd=R["San Diego"],sf=R["San Francisco"],fr=R["Fresno"];
T(sd&&sd.n===7&&sd.k==='border'&&/hangar/.test(sd.t)&&/cartel across the border/.test(sd.t)&&/lab/.test(sd.t),'San Diego: seven steps, the border — a lab, the cartel across the line, a hidden hangar');
T(sf&&sf.n===7&&sf.k==='port'&&/hidden dock/.test(sf.t)&&/port official/.test(sf.t)&&/warehouse/.test(sf.t),'San Francisco: seven steps, the harbour — a warehouse, a port official, a hidden dock');
T(!fr||(fr.n===7&&fr.k==='std'),'Fresno (an ordinary city): seven steps'+(fr?'':' (no place there)'));
T([sd,sf].every(x=>x&&!/capo/i.test(x.t)&&/lieutenant/.test(x.t)&&/Set Commander/.test(x.t)&&/City Crown/.test(x.t)),'city plans: lieutenants, a commander, a crown — no capo');
/* 9. the city story: one poster a plan step, never on a clock */
R=await p.evaluate(()=>{G.story.pend=null;G.story.q=[];storyBusy=false;$("#modal").classList.remove("on");chainDaily113();return G.story.q.filter(x=>x.id==="citystep").map(x=>x.arg.city+":"+x.arg.step);});
T(R.includes('San Diego:0')&&R.includes('San Francisco:0'),'every city with a building of ours starts its story: '+R.join(', '));
R=await p.evaluate(()=>{G.story.q=G.story.q.filter(x=>x.arg&&x.arg.city==="San Diego");G.story.q[0].day=0;G.story.last=-99;storyDaily(Math.floor(G.t));return G.story.pend&&G.story.pend.arg;});
await p.evaluate(()=>{G.dirty+=2e6;storyOpen();});await wait(1500);
R=await p.evaluate(()=>{const P=document.querySelector('#modal.on > .pop');return P?P.textContent:"";});
T(/San Diego: Soft Entry \(1\/7\)/.test(R)&&/THE PLAN NOW — step 1 of 7/.test(R),'the San Diego poster names the plan\'s step '+R.slice(0,160));
await p.screenshot({path:'shots/v113_city_'+H+'.png'});
await p.click('#modal .ch.b');await wait(400);await p.evaluate(()=>{document.querySelectorAll('#rc112').forEach(x=>x.remove());$("#modal").classList.remove("on");});
R=await p.evaluate(()=>{const C=G.cityOps["San Diego"];const met=Object.keys(G.v91.met).filter(k=>k.startsWith("l91_san_diego_")).length;for(let d=1;d<=40;d++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}
	const q=G.story.q.concat(G.story.pend?[G.story.pend]:[]).filter(x=>x.id==="citystep"&&x.arg.city==="San Diego").map(x=>x.arg.step);return {step:C.step,met,q,done0:mpD113("c:San Diego",0)};});
T(R.step===1&&R.met>=1,'"Do it properly" moves the story on and meets a local of San Diego');
T(R.done0===1&&R.q.includes(1),'plan step 1 is done (a house, a local) → the second poster comes');
R=await p.evaluate(()=>{const q=G.story.q.concat(G.story.pend?[G.story.pend]:[]).filter(x=>x.id==="citystep"&&x.arg.city==="San Diego");G.cityOps["San Diego"].step=2;G.story.q=G.story.q.filter(x=>!(x.id==="citystep"&&x.arg.city==="San Diego"));if(G.story.pend&&G.story.pend.id==="citystep")G.story.pend=null;
	for(let d=1;d<=40;d++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}return G.story.q.concat(G.story.pend?[G.story.pend]:[]).filter(x=>x.id==="citystep"&&x.arg.city==="San Diego").length;});
T(R===0,'forty days later the third poster still waits for plan step 2 (no clock)');
/* 10. pages */
for(const [t,s] of [["missions","The Path"],["missions","Master Plans"],["missions","Chapters"],["missions","Conquest"]]){await p.evaluate(([t,s])=>{$("#modal").classList.remove("on");manage(t,s);},[t,s]);await wait(500);}
await p.evaluate(()=>{G.ui.mp22="c:San Diego";manage("missions","Master Plans");});await wait(700);
R=await p.evaluate(()=>document.querySelector('.view.page.on, .view.on')?document.querySelector('#v-missions').textContent:"");
T(/San Diego/.test(R),'Missions › Master Plans shows the San Diego plan');
await p.screenshot({path:'shots/v113_plans_'+H+'.png'});
await p.evaluate(()=>manage("missions","The Path"));await wait(700);await p.screenshot({path:'shots/v113_path_'+H+'.png'});
/* 10b. v113b: the flair on every poster, quests and the Don's decision without a clock, the Path card's HOW */
const fx=async(id,arg)=>{await p.evaluate(([id,arg])=>{document.querySelectorAll('#rc112').forEach(x=>x.remove());$("#modal").classList.remove("on");storyBusy=false;storyShowNow(STORY.find(e=>e.id===id),arg);},[id,arg]);await wait(1200);
	return p.evaluate(()=>{const P=$("#modal > .pop"),F=P&&P.querySelector(".fx113b");const r=F?F.getBoundingClientRect():null,pr=P?P.getBoundingClientRect():null;
		return {on:!!F,sc:F?(F.querySelector(".sc113b")||{}).textContent||"":"",qt:F?(F.querySelector(".qt113b")||{}).textContent||"":"",rm:F?(F.querySelector(".rm113b")||{}).textContent||"":"",title:(P&&P.querySelector("h2,h3,.title")||{}).textContent||"",
			fit:!!pr&&pr.bottom<=innerHeight+2&&pr.top>=-2,inS:!!(F&&F.closest(".story"))};});};
R=await fx("c113_0",{});
T(R.on&&R.sc.length>60&&/says /.test(R.qt)&&/Word on the street/.test(R.rm)&&R.inS,'the chapter poster tells its scene, a line of speech (says …) and the word on the street as one story (v114)');
T(R.fit,'the chapter poster with its flair fits the view');
await p.screenshot({path:'shots/v113b_ch_'+H+'.png'});
R=await fx("citystep",{city:"San Diego",state:"California",step:3});
T(R.on&&/San Diego/.test(R.rm+R.sc+R.qt),'a city poster tells of its own city: '+R.rm.slice(0,90));
T(/The Lab by the Line/.test(R.title),'the border city\'s fourth step has its own name: '+R.title.trim().slice(0,60));
await p.screenshot({path:'shots/v113b_city_'+H+'.png'});
R=await fx("citystep",{city:"San Francisco",state:"California",step:3});
T(/The Harbour Friends/.test(R.title)&&R.on,'the harbour city\'s fourth step too: '+R.title.trim().slice(0,60));
R=await fx("renta",{});T(R.on&&R.qt.length>20,'a story of its own (the renta) has its scene and quote');
await p.evaluate(()=>{document.querySelectorAll('#rc112').forEach(x=>x.remove());$("#modal").classList.remove("on");storyBusy=false;
	popup({id:"q113b_test",title:"A quiet night on Slauson",when:fmtDate(Math.floor(G.t)),text:["Rain on the windows of the pizzeria.","Someone waits by the door."],choices:[{k:"a",tag:"A",t:"Let him in",d:"",fx:()=>{}},{k:"b",tag:"B",t:"Send him away",d:"",fx:()=>{}}]});});await wait(1200);
R=await p.evaluate(()=>{const F=$("#modal .fx113b");return {on:!!F,sc:F?(F.querySelector(".sc113b")||{}).textContent||"":"",rm:F?(F.querySelector(".rm113b")||{}).textContent||"":""};});
T(R.on&&R.sc.length>30&&R.rm.length>20,'a story with no lines of its own still gets a scene, a voice and a rumour');
await p.screenshot({path:'shots/v113b_gen_'+H+'.png'});
await p.evaluate(()=>{$("#modal").classList.remove("on");storyBusy=false;});
/* quests: no deadline, nothing fails over 150 days */
R=await p.evaluate(()=>{const q=G.q19&&G.q19.list?G.q19.list:[];const n0=Object.values(G.v93.q||{}).filter(x=>x.st==="failed").length;
	const nm=(G.crew||[]).find(n=>alive93(n))||G.crew[0];const qq=start93({n:nm,who:"made"},Math.floor(G.t));const key=qq&&qq.key;
	for(let i=0;i<150;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");storyBusy=false;}
	const t=G.v93.q[key]||{},all=Object.values(G.v93.q);return {due:t.due,st:t.st,miss:t.miss||0,dues:all.filter(x=>x.due!=null).length,failed:all.filter(x=>x.st==="failed").length-n0,q19:(Array.isArray(q)?q:[]).filter(x=>x.due!=null).length};});
T(R.due==null&&R.st!=="failed"&&!R.miss,'a quest keeps no deadline and waits 150 days without failing ('+JSON.stringify(R)+')');
T(R.dues===0&&R.failed===0,'no quest anywhere carries a date');
/* the Don's decision waits */
R=await p.evaluate(()=>{G.v68.cur=null;const c=ctx68();G.v68.cur={id:"feast",k:mk36(Math.floor(G.t)),d:Math.floor(G.t),c};const n=G.v68.hist.length;
	for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");storyBusy=false;}
	const o={still:!!G.v68.cur&&G.v68.cur.id==="feast",n:G.v68.hist.length-n,tut:TUTOR["main|The Don's decision"]};G.v68.cur=null;return o;});
T(R.still&&R.n===0,'the Don\'s decision is still waiting two months later; nobody answered it ('+R.n+' answered)');
T(!/Consigliere answers|takes the last/i.test(R.tut)&&/waits/i.test(R.tut),'its ⓘ says it waits for you');
/* the Path card's HOW */
R=await p.evaluate(()=>{renderTop();const c=$("#path59");return c?(c.dataset.tip||c.getAttribute("data-tip")||""):"";});
T(/^HOW:/.test(R),'the Path card\'s tip opens with HOW: '+R.slice(0,80));
/* 11. the old save: the same chapter on the new road, nothing paid twice */
const save=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v113;g.lad=20;g.v59.paid=20;g.v78.pp={};for(let i=0;i<20;i++)g.v78.pp[i]=1;g.v78.due=[];
	g.mp22.done={"la|0":5,"la|1":9,"la|3":12,"ca|0":20};g.v43c.mpPaid={"la|0":1,"la|1":1,"la|3":1,"ca|0":1};g.cityOps={"San Jose":{state:"California",step:5,inc:1000,pw:2}};
	g.story.q=[{id:"citystep",day:999,arg:{city:"San Jose",state:"California",step:5}}];g.story.pend=null;return JSON.stringify(g);});
await p.evaluate(s=>{try{localStorage.setItem(SAVE_KEY,s);}catch(e){}},save);
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(file);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&G.t>10,null,{timeout:20000}).catch(()=>{});await p2.waitForTimeout(1500);
R=await p2.evaluate(()=>{renderTop();const o={need:!!(G.v113&&G.v113.need),lad:G.lad,ti:(LSTEPS[G.lad]||{}).ti,first:LSTEPS.findIndex(s=>s.ti===5),paid:G.v59.paid,pp:Object.keys(G.v78.pp).length,
	mpPaid:Object.keys(G.v43c.mpPaid).filter(k=>/^(la|ca)\|/.test(k)).sort(),city:G.cityOps["San Jose"].step,q:G.story.q.filter(x=>x.id==="citystep").map(x=>x.arg.city+":"+x.arg.step),ch:G.v113.ch,gift:Object.keys(G.v113.gift).length};return o;});
T(!R.need&&R.ti>=5&&R.lad>=R.first,'an old save in chapter 6 (old "Plaza Scout") lands on chapter 6 of the new road (step '+R.lad+', chapter '+(R.ti+1)+')');
T(R.paid===R.lad&&R.pp>=R.lad,'the steps before it count as paid and collected');
T(R.mpPaid.includes('la|0')&&R.mpPaid.includes('la|1')&&R.mpPaid.includes('ca|1'),'paid plan steps stay paid on the new plans: '+R.mpPaid.join(','));
T(R.city===4,'a city story at step 5 of 10 is at step 4 of 7 ('+R.city+')');
T(R.gift>=5,'the chapters before give no names again ('+R.gift+' marked)');
T(e2.length===0,'the old save loads without errors '+e2.slice(0,2).join(' | '));
/* 12. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const e3=[];mw.on('pageerror',e=>e3.push(e.message));await mw.waitForTimeout(3000);
T(e3.length===0&&await mw.evaluate(()=>LADDER.length===20&&MP22.la.steps.length===7),'the map window has the same road, no errors '+e3.slice(0,2).join(' | '));
T(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
