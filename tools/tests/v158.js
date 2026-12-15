// v158 (Session 90): a charge is brought against our own people only — The Circle › The Council › BRING A CHARGE AGAINST…
// 1. the page has one button and no drop-down that opens the general seat picker (The Well, family, friends of the family).
// 2. the picker: two tabs, ⛪ La Cattedrale and 🦴 Bone 17; every rank of each from the highest down; an empty rank says so.
// 3. people stand under their rank (a High Command man, a made man, a set commander, a lieutenant, a soldier, runners); nobody from
//    outside the house, no family that is not ours, no one who is dead; the counts on the tabs add up.
// 4. a click on a name opens the charge (Before the Council); search narrows; ＋ more opens a crowded rank; a save loads by itself.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{G=newState("GG-t158");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});await p.waitForTimeout(300);
const open=()=>p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");G.ui.sub=G.ui.sub||{};G.ui.sub.circle="The Council";showTab("circle");const b=document.querySelector("#cn158");if(b)b.click();return !!b;});
/* 1 + 2: an empty house */
let r=await p.evaluate(()=>{G.ui.sub=G.ui.sub||{};G.ui.sub.circle="The Council";showTab("circle");const v=document.querySelector("#v-circle");return {btn:!!v.querySelector("#cn158"),sel:!!v.querySelector("#cn46n")};});
T(r.btn&&!r.sel,"The Council has one button, BRING A CHARGE AGAINST…, and no drop-down that opens the general picker");
await open();
r=await p.evaluate(()=>{const M=document.querySelector("#modal");return {tabs:[...M.querySelectorAll("[data-tb158]")].map(x=>x.dataset.tb158),heads:[...M.querySelectorAll(".rh158")].map(x=>x.textContent.trim()),em:M.querySelectorAll(".em158").length,well:/The Well|Friends of the family/.test(M.textContent)};});
T(r.tabs.join()==="c,b","two tabs: La Cattedrale, then Bone 17");
T(/High Command/.test(r.heads[0])&&/Capo/.test(r.heads[1])&&/Made man/.test(r.heads[2])&&/Associate/.test(r.heads[3]),"La Cattedrale reads High Command · Capo · Made man · Associate ("+r.heads.join(" | ")+")");
T(r.em===4&&!r.well,"every rank of an empty house says so ("+r.em+" lines); no Well, no friends of the family");
await p.evaluate(()=>document.querySelector('#modal [data-tb158="b"]').click());
r=await p.evaluate(()=>[...document.querySelectorAll("#modal .rh158")].map(x=>x.textContent.trim().replace(/\s+\d+$/,"")));
T(r.length===6&&/City Crown/.test(r[0])&&/Runner/.test(r[5]),"Bone 17 reads City Crown down to Runner ("+r.join(" | ")+")");
/* 3: people at their ranks */
r=await p.evaluate(()=>{const N=[];for(let i=0;i<40;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};N.push(n);}
	G.hc=G.hc||{};G.hc.Underboss=N[0];G.made=G.made||{};G.made[N[0]]={d:0};G.made[N[1]]={d:0};G.sc24.cmd=G.sc24.cmd||{};G.sc24.cmd[N[2]]=1;G.sc24.lt=G.sc24.lt||{};G.sc24.lt.x158=N[3];G.v50.gr[N[4]]={b:1};
	const fam=Object.keys(G.fam22.p).find(n=>!G.crew.includes(n));return {N,fam};});
const N=r.N,fam=r.fam;
await open();
r=await p.evaluate(()=>{const M=document.querySelector("#modal"),R={};M.querySelectorAll(".rr158").forEach(x=>{const h=x.querySelector(".rh158").textContent.replace(/\s+[\d—]+$/,"").replace(/^\S+\s/,"").trim();R[h]=[...x.querySelectorAll("[data-cg158]")].map(c=>c.dataset.cg158);});
	return {R,tab:M.querySelector("[data-tb158].on").dataset.tb158,cnt:[...M.querySelectorAll("[data-tb158] b")].map(x=>+x.textContent)};});
T(r.R["High Command"].includes(N[0])&&r.R["Made man"].includes(N[1])&&!r.R["Made man"].includes(N[0]),"La Cattedrale: the High Command man stands under High Command only, the made man under Made man");
T(r.cnt[0]===2,"the La Cattedrale tab counts its two sworn men ("+r.cnt[0]+")");
await p.evaluate(()=>document.querySelector('#modal [data-tb158="b"]').click());
r=await p.evaluate(()=>{const M=document.querySelector("#modal"),R={};M.querySelectorAll(".rr158").forEach(x=>{const h=x.querySelector(".rh158").textContent.replace(/\s+[\d—]+$/,"").replace(/^\S+\s/,"").trim();R[h]=[...x.querySelectorAll("[data-cg158]")].map(c=>c.dataset.cg158);});
	const all=[...M.querySelectorAll("[data-cg158]")].map(c=>c.dataset.cg158),more=M.querySelector("[data-mo158]");return {R,all,more:more?more.textContent:"",cnt:[...M.querySelectorAll("[data-tb158] b")].map(x=>+x.textContent),crew:G.crew.filter(ours46).length};});
T(r.R["Set Commander"].includes(N[2])&&r.R["Lieutenant"].includes(N[3])&&r.R["Soldier"].includes(N[4]),"Bone 17: the set commander, the lieutenant and the soldier stand at their ranks");
T(!r.all.includes("Luis Virelli")&&(!fam||!r.all.includes(fam)),"nobody from outside the house: not Luis, not family who are not ours");
T(r.cnt[1]===r.crew,"the Bone 17 tab counts everyone the Council may judge ("+r.cnt[1]+" of "+r.crew+")");
T(/more/.test(r.more),"a crowded rank shows 24 and ＋ more ("+r.more.trim()+")");
r=await p.evaluate(()=>{document.querySelector("#modal [data-mo158]").click();const a=document.querySelectorAll('#modal .rr158:last-child [data-cg158]').length;return a;});
T(r>24,"＋ more opens the whole rank ("+r+")");
r=await p.evaluate(async n=>{const i=document.querySelector("#q158");i.value=n.slice(0,6);i.oninput();await new Promise(r=>setTimeout(r,400));return [...document.querySelectorAll("#modal [data-cg158]")].map(c=>c.dataset.cg158);},N[3]);
T(r.length>=1&&r.every(n=>n.toLowerCase().includes(N[3].slice(0,6).toLowerCase())),"the search narrows the list ("+r.length+")");
/* 4: a click brings the charge */
r=await p.evaluate(n=>{const c=[...document.querySelectorAll("#modal [data-cg158]")].find(x=>x.dataset.cg158===n);c.click();const M=document.querySelector("#modal");return {h:(M.querySelector("h3")||{}).textContent||"",k:M.querySelectorAll("[data-cg46]").length};},N[3]);
T(/Before the Council/.test(r.h)&&r.k>0,"a click on a name opens the charge: "+r.h);
r=await p.evaluate(()=>{const b=document.querySelector("#modal [data-cg46]");b.click();return G.v46.ch.filter(x=>x.st==="open").length;});
T(r>=1,"picking a charge puts one of ours before the Council ("+r+" open)");
r=await p.evaluate(()=>{const s=JSON.stringify(G);localStorage.setItem(SAVE_KEY,s);return G.seed;});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
const r2=await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");pause();G.ui.sub.circle="The Council";showTab("circle");document.querySelector("#cn158").click();document.querySelector('#modal [data-tb158="b"]').click();return {seed:G.seed,v:typeof G.v158,n:document.querySelectorAll("#modal [data-cg158]").length,op:document.querySelectorAll("#modal .ch158.op").length};});
T(r2.seed===r&&r2.v==="undefined"&&r2.n>0&&r2.op>=1,"the version keeps no state; after a reload the picker opens and marks the one already charged ("+r2.op+")");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv158: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
