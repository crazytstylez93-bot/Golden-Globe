/* v103 (Session 48): the tabs regrouped. Missions in five groups, Contracts under Quests, Operations' Business gains Projects and
   one Prices, Logistics' Network and Runs, Recruiting in Recruit · Muscle · Experts · Poaching with The List and Prison List as chips,
   People = Roster + Wall, Law with one VIEW switch and one Ledgers drop-down, Press Room in Codex › Story, Codex › Start here,
   Menu › Comfort (reduced motion, replay the tutorials), the hidden rail entries gone, old names redirect. Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};});
/* 1. the groups */
let r=await p.evaluate(()=>({m:SUBS.missions.join("|"),mq:MERGE26.missions.find(x=>x[0]==="Quests")[1].join("|"),ops:MERGE26.ops[0][1].join("|"),lg:SUBS.logistics.join("|"),
	runs:MERGE26.logistics.find(x=>x[0]==="Runs")[1].join("|"),rec:SUBS.crew.join("|"),codex:SUBS.codex.join("|"),story:MERGE26.codex.find(x=>x[0]==="Story")[1].join("|"),
	law:MERGE26.fin.find(x=>x[0]==="Law")[1].join("|"),prod:MERGE26.codex.some(x=>x[0]==="Products"),rail:[...$$("#tabs button[data-tab]")].map(b=>b.dataset.tab).join(" ")}));
T(r.m==="Start here|The Path|Jobs|Quests|Expansion|Records"/* v159: Start here first */,"Missions = Start here · The Path · Jobs · Quests · Expansion · Records ("+r.m+")");
T(/Contracts/.test(r.mq)&&/Asks & Tasks/.test(r.mq),"Quests holds Quests, Contracts, Asks & Tasks");T(/Open Projects/.test(r.ops),"Business holds Catalogue · Holdings · Projects");
T(/Runs/.test(r.lg)&&!/Cash Runs|Cargo Runs/.test(r.lg)&&/Cash Runs\|Cargo Runs\|Contractors/.test(r.runs),"Logistics has Runs [Cash, Cargo, Contractors]");
T(/^Start here\|Encyclopedia\|Story/.test(r.codex)&&r.prod,"Codex starts with Start here and keeps Products, World, How to Play ("+r.codex+")");T(/Press Room/.test(r.story),"Press Room sits in Codex › Story");
T(!/\b(rep|proj|dossier)\b/.test(r.rail),"the hidden rail entries are gone ("+r.rail+")");
/* 2. every tab, sub-tab and section opens without errors */
r=await p.evaluate(async()=>{const out={n:0,err:[]};const wait=()=>new Promise(r=>setTimeout(r,25));
	for(const t of TABS.map(x=>x[0]).filter(t=>t!=="map"&&SUBS[t]&&$("#tabs button[data-tab='"+t+"']"))){for(const s of SUBS[t]){
		try{manage(t,s);await wait();}catch(e){out.err.push(t+"|"+s+" "+e.message);}const v=$("#v-"+t);const ks=[...v.querySelectorAll(".lc-header button[data-sec26]")].map(b=>b.dataset.sec26);
		for(const k of ks){const btn=v.querySelector('.lc-header button[data-sec26="'+k+'"]');if(!btn)continue;try{btn.click();await wait();out.n++;}catch(e){out.err.push(t+"|"+s+"|"+k+" "+e.message);}}}}return out;});
T(r.n>45&&!r.err.length,"every tab, sub-tab and section opens ("+r.n+" sections) "+r.err.slice(0,3).join(" | "));
/* 3. the names on the tiles */
r=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,60));const tx=t=>[...$$("#v-"+t+" .lc-header button[data-sec26], #v-"+t+" .lc-header .sub button[data-s]")].map(b=>b.textContent.trim()).join("|");
	const o={};manage("logistics","Cash Runs");await w();o.lg=tx("logistics");manage("crew","Recruit");await w();o.rc=tx("crew");o.gl=[...$$("#v-crew .gl103")].map(x=>x.textContent).join(" ");
	o.chips=[...$$("#v-crew [data-sw103]")].map(x=>x.textContent.trim()).join("|");manage("crew","Roster");await w();o.pp=tx("crew");manage("fin","Bribes & Law");await w();o.law=tx("fin");
	o.sel=[...$$("#v-fin select[data-sw103s]")].map(s=>[...s.options].map(x=>x.value).join(",")).join(" / ");manage("ops","Drug Prices");await w();o.ops=tx("ops");return o;});
T(/Network/.test(r.lg)&&/\bCash\b/.test(r.lg)&&/Cargo/.test(r.lg)&&!/Cash Runs/.test(r.lg),"Logistics reads Network, and Runs shows Cash · Cargo · Contractors");
T(/Muscle/.test(r.rc)&&/Experts/.test(r.rc),"Recruiting groups Muscle and Experts (tiles since v199: "+r.rc+")");T(/The List/.test(r.chips)&&/Prison List/.test(r.chips),"The List and Prison List are chips in the title row");
T(!/Recruit Well/.test(r.rc),"the Recruit Well tile is folded into Recruit");T(/Roster/.test(r.pp)&&/Wall/.test(r.pp)&&!/Who We Know|Inside\b/.test(r.pp),"People = Roster + Wall ("+r.pp+")");
T(!/Officials|Evidence Ledger|Dirty Ledger/.test(r.law)&&/Ledgers/.test(r.law),"Law shows one Ledgers tile, Officials under VIEW");T(/under:Officials/.test(r.sel),"the VIEW switch offers the officials");
T(/Prices/.test(r.ops)&&!/Street Prices|Drug Prices/.test(r.ops),"Operations shows one Prices");
/* 4. the switches */
r=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,80));const o={};manage("fin","Bribe Ledger");await w();const s=$('#v-fin select[data-sw103s]');
	const L=[...$$('#v-fin select[data-sw103s]')].find(x=>[...x.options].some(o=>o.value==="Evidence Ledger"));L.value="Evidence Ledger";L.dispatchEvent(new Event("change",{bubbles:true}));await w();o.ev=sec69("fin");
	const V=[...$$('#v-fin select[data-sw103s]')];manage("fin","Bribes & Law");await w();const S2=[...$$('#v-fin select[data-sw103s]')].find(x=>[...x.options].some(o=>o.value==="under:Officials"));
	S2.value="under:Officials";S2.dispatchEvent(new Event("change",{bubbles:true}));await w();o.off=sec69("fin");o.offH=$("#v-fin").textContent.length;
	manage("crew","Recruit");await w();const c=[...$$("#v-crew [data-sw103]")].find(x=>/The List/.test(x.textContent));c.click();await w();o.list=sec69("crew");
	const c2=[...$$("#v-crew [data-sw103]")].find(x=>/The List/.test(x.textContent));c2.click();await w();o.back=sec69("crew");
	manage("ops","Drug Prices");await w();const P=$('#v-ops select[data-sw103s]');if(P){P.value="Street Prices";P.dispatchEvent(new Event("change",{bubbles:true}));await w();}o.st=sec69("ops");return o;});
T(r.ev==="Evidence Ledger","the LEDGER drop-down opens the Evidence Ledger");T(r.off==="under:Officials"&&r.offH>500,"VIEW › Officials opens the officials");
T(r.list==="The List"&&r.back==="Recruit","a chip opens The List, a second click goes back to Recruit");T(r.st==="Street Prices","PRICES › street prices");
/* 5. old names redirect */
r=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,60));const at=t=>t+"|"+G.ui.sub[t]+"|"+sec69(t);const o={};
	manage("missions","Chapters");await w();o.ch=at("missions");manage("missions","Hall of Fame");await w();o.hf=at("missions");manage("missions","Conquest");await w();o.cq=at("missions");
	manage("missions","Contracts");await w();o.ct=at("missions");o.ctW=ui93().w;o.ctTxt=/contract/i.test($("#v-missions").textContent);manage("missions","Now");await w();o.now=at("missions");
	manage("ops","Open Projects");await w();o.pj=at("ops");showTab("proj");await w();o.proj=G.ui.tab+"|"+G.ui.sub.ops;manage("logistics","Map");await w();o.map=at("logistics");
	manage("logistics","Network");await w();o.net=at("logistics");manage("fin","Officials");await w();o.off=at("fin");manage("fin","Press Room");await w();o.pr=G.ui.tab+"|"+at("codex");
	manage("crew","The List");await w();o.tl=at("crew");manage("crew","Who We Know");await w();o.wk=at("crew");manage("fin","Ledgers");await w();o.led=at("fin");
	manage("codex","Search");await w();o.find=!!($("#find71")&&$("#find71").classList.contains("on"));try{close71&&close71();}catch(e){}
	manage("ops","Distribution");await w();o.dist=G.ui.tab+"|"+at("logistics");return o;});
T(r.ch==="missions|The Path|dossier:Chapters","Chapters → The Path ("+r.ch+")");T(/Records\|dossier:Hall of Fame/.test(r.hf),"Hall of Fame → Records");T(/Expansion\|Conquest/.test(r.cq),"Conquest → Expansion");
T(/Quests\|Contracts/.test(r.ct)&&r.ctW==="ct"&&r.ctTxt,"Contracts → Quests › Contracts");T(/Quests\|Contracts/.test(r.now),"the old Jobs › Now → Contracts");
T(/Business\|Open Projects/.test(r.pj),"Open Projects → Business ("+r.pj+")");T(r.proj==="ops|Business","the old Projects tab → Business");T(/Map\|Map/.test(r.map)&&/Map\|Map/.test(r.net),"Map and Network open the Network page");
T(/Law\|under:Officials/.test(r.off),"Officials → Law");T(/^codex\|codex\|Story\|dossier:Press Room/.test(r.pr),"Press Room → Codex › Story ("+r.pr+")");
T(/Recruiting\|The List/.test(r.tl),"The List → Recruiting");T(/People\|Who We Know/.test(r.wk),"Who We Know still opens under People");T(/Law\|Bribe Ledger/.test(r.led),"Ledgers → the Bribe Ledger");
T(r.find,"Codex › Search opens Find anything");T(/^logistics/.test(r.dist),"Operations › Distribution → Logistics ("+r.dist+")");
/* 6. Start here */
r=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,80));manage("codex","Start here");await w();/* v159: the Codex's Start here shows the fifteen Path cards of Missions › Start here */const C=[...$$("#v-codex .sh159")];const g=$("#v-codex [data-go159]");
	const n=C.length,how=C.every(c=>c.textContent.length>40);g.click();await w();return {n,how,tab:G.ui.tab,first:SUBS.codex[0],open:G.ui.sub.codex};});
T(r.n===15&&r.how,"Start here shows fifteen steps of the Path (v159)");T(r.tab!=="codex","GO takes you to the step's page ("+r.tab+")");T(r.first==="Start here","Start here is the Codex's first sub-tab");
/* 7. Menu › Comfort */
r=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,80));showTab("menu");await w();const a=$("[data-rm103]");a.click();await w();const on=document.body.classList.contains("rm103");
	const kept=localStorage.getItem("gg-rm103");$("[data-rm103]").click();await w();const off=!document.body.classList.contains("rm103");return {a:!!a,on,kept,off,rp:!!$('[data-tu103="replay"]')};});
T(r.a&&r.on&&r.kept==="1"&&r.off,"Reduced motion switches on, is kept, and switches off");T(r.rp,"Replay the tutorials is on the Menu");
/* 8. one view: the regrouped pages do not scroll */
r=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,120));const bad=[];for(const [t,s] of [["missions","The Path"],["missions","Contracts"],["ops","Catalogue"],["logistics","Cash Runs"],["crew","Recruit"],["crew","Roster"],["fin","Bribes & Law"],["codex","Start here"],["menu",""]]){
	if(s)manage(t,s);else showTab(t);await w();const v=$("#v-"+t);if(v.scrollHeight>v.clientHeight+4)bad.push(t+"|"+s+" "+v.scrollHeight+">"+v.clientHeight);}return bad;});
T(!r.length,"the regrouped pages fit one view "+r.join(" "));
/* 9. old save, map window */
await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));g.ui.sub.missions="Board";g.ui.sub.logistics="Cash Runs";g.ui.sub.codex="Search";localStorage.setItem(SAVE_KEY,JSON.stringify(g));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);await p.click('#modal .ch').catch(()=>{});
r=await p.evaluate(async()=>{pause();const w=()=>new Promise(r=>setTimeout(r,80));const o={};for(const t of ["missions","logistics","codex"]){showTab(t);await w();o[t]=SUBS[t].includes(G.ui.sub[t]||SUBS[t][0]);}return o;});
T(r.missions&&r.logistics&&r.codex,"an old save with old sub-tab names opens on real ones");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const mErr=[];mw.on('pageerror',e=>mErr.push(e.message));await mw.waitForTimeout(2600);
r=await mw.evaluate(()=>({rail:[...document.querySelectorAll("#tabs button[data-tab]")].map(b=>b.dataset.tab).join(" "),subs:SUBS.missions.join("|")}));
T(!/\b(rep|proj|dossier)\b/.test(r.rail),"the map window's rail has no hidden entries");T(r.subs==="Start here|The Path|Jobs|Quests|Expansion|Records","the map window knows the new groups");
T(!mErr.length,"no errors in the map window "+mErr.join(" | "));T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
