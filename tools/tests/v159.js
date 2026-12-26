// v159 (Session 90): Missions › 🧭 Start here is the first sub-tab — the next fifteen steps of the Path, chained across chapters.
// 1. a new game opens Missions on Start here; The Path is the second sub-tab; a loaded file opens there too (v81: the first sub-tab).
// 2. fifteen cards from the step the Path waits for: the gold card first, a step already met shows ✔ READY, a chapter tag where a chapter starts.
// 3. the cards ARE the Path: the step done moves the gold card, and work done ahead counts at once (checkGoal runs on through met steps).
// 4. GO opens the step's page; 🎯 The whole Path opens The Path; the Codex's Start here shows the same cards; the page fits one view.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{G=newState("GG-t159");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});await p.waitForTimeout(300);
const read=sel=>p.evaluate(sel=>{const v=document.querySelector(sel),C=[...v.querySelectorAll(".sh159")];
	return {sub:G.ui.sub.missions,subs:SUBS.missions.slice(0,2),n:C.length,on:C.map((c,i)=>c.classList.contains("on")?i:-1).filter(i=>i>=0),
		first:C[0]?+C[0].querySelector(".n159").textContent:0,ready:C.filter(c=>/READY/.test(c.querySelector("[data-go159]").textContent)).length,
		rdcls:C.filter(c=>c.classList.contains("rd")).length,tags:v.querySelectorAll(".nc159").length,lad:G.lad||0,
		fit:(()=>{const r=v.getBoundingClientRect(),L=C[C.length-1];return L?L.getBoundingClientRect().bottom<=Math.min(innerHeight,r.bottom)+2:false;})()};},sel);
/* 1: since v268 the first trap house is a step of its own; here it is bought before the page opens, so one later step is already met */
await p.evaluate(()=>{const c=G.cash,d=G.dirty;G.cash=G.dirty=5e6;buyBuilding("tapt","sla");G.own.forEach(o=>{o.ready=0;});G.cash=c;G.dirty=d;document.querySelector("#modal").classList.remove("on");showTab("missions");});
let r=await read("#v-missions");
T(r.sub==="Start here"&&r.subs.join()==="Start here,The Path","a new game opens Missions on Start here; The Path is second ("+r.sub+")");
/* 2 */
T(r.n===15&&r.on.join()==="0"&&r.first===1,"fifteen cards from step 1; the gold card is the first ("+r.n+")");
T(r.ready>=1&&r.rdcls===r.ready,"a step already met further on shows ✔ READY ("+r.ready+")");
T(r.tags>=1,"a chapter tag marks where the next chapter starts ("+r.tags+")");
T(r.fit,"the fifteen cards fit one view");
/* 4: GO and the whole Path */
r=await p.evaluate(()=>{document.querySelector('#v-missions [data-go159="0"]').click();return {tab:G.ui.tab,sub:G.ui.sub.crew};});
T(r.tab==="crew"&&r.sub==="Recruiting","GO on 'Recruit 3 people' opens Family & Crew › Recruiting ("+r.tab+" › "+r.sub+")");
r=await p.evaluate(()=>{showTab("missions");document.querySelector("#v-missions [data-path159]").click();return {tab:G.ui.tab,sub:G.ui.sub.missions};});
T(r.tab==="missions"&&r.sub==="The Path","🎯 The whole Path opens Missions › The Path");
/* 3: the chain */
r=await p.evaluate(()=>{const N=[];for(let i=0;i<3;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};N.push(n);}
	const S=LSTEPS[0],[v,n]=S.g[1]();checkGoal();document.querySelector("#modal").classList.remove("on");return {v,n,lad:G.lad};});
T(r.v>=r.n&&r.lad>=2,"three recruits finish step 1 and the trap house already met counts at once (the Path stands at "+(r.lad+1)+")");
await p.evaluate(()=>{G.ui.sub.missions="Start here";showTab("missions");});
const r3=await read("#v-missions");
T(r3.first===r.lad+1&&r3.on.join()==="0"&&r3.n===15,"Start here moves on: the gold card is step "+r3.first+", fifteen cards still");
/* the Codex */
const rc=await p.evaluate(()=>{G.ui.sub.codex="Start here";showTab("codex");const v=document.querySelector("#v-codex");return {n:v.querySelectorAll(".sh159").length,first:+(v.querySelector(".n159")||{}).textContent};});
T(rc.n===15&&rc.first===r3.first,"the Codex's Start here shows the same cards ("+rc.n+", from step "+rc.first+")");
/* 1: a loaded file */
const seed=await p.evaluate(()=>{G.ui.sub.missions="Records";localStorage.setItem(SAVE_KEY,JSON.stringify(G));return G.seed;});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
const r4=await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");pause();showTab("missions");return {seed:G.seed,sub:G.ui.sub.missions,n:document.querySelectorAll("#v-missions .sh159").length,v:typeof G.v159};});
T(r4.seed===seed&&r4.sub==="Start here"&&r4.n===15&&r4.v==="undefined","a loaded file opens Missions on Start here; the version keeps no state");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv159: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
