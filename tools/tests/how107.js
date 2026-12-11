/* v107 audit: every tab, sub-tab and section, and the main popups, in a new game and in a running one —
   every blocked control (a 🔒 box, a switched-off button, a lock chip) must carry ❓ HOW DO I GET THERE (data-how107),
   or be a red action on a person page (its click opens the popup). Prints what is not covered. Run from tools/tests. */
const {chromium}=require('playwright');const path=require('path');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1294)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};});
/* what counts as blocked, and what counts as covered */
await p.evaluate(()=>{window.AUD107=(root,where)=>{const out=[];if(!root)return out;locks107(root);
	const vis=e=>e.getClientRects().length&&!e.closest(".h71,.h77,.h100,.h60,[hidden],.st49");
	const C=[...root.querySelectorAll("button:disabled,button[aria-disabled=true],.lockbox,.lk:not(.lk76):not(.lk107)")].filter(vis);
	root.querySelectorAll("button,.buy,.btn,.tile,.pill").forEach(e=>{if(vis(e)&&/^\s*🔒/.test(e.textContent||"")&&!C.includes(e))C.push(e);});
	C.forEach(e=>{if(e.closest("[data-how107]")||e.querySelector("[data-how107]")||e.closest("[data-a40]")||e.closest("#modal .pop.how107p,.hw107p")||e.dataset.ok107)return;
		const why=(e.dataset.tip||e.title||e.getAttribute("aria-label")||e.textContent||"").replace(/\s+/g," ").trim().slice(0,110);if(!why)return;out.push(where+" :: "+why);});
	/* every HOW can be clicked and opens a popup with ways */
	root.querySelectorAll("[data-how107]").forEach(e=>{if(!vis(e))return;const r=e.dataset.how107;if(e.disabled)out.push(where+" :: DISABLED HOW "+r.slice(0,80));
		const N=parse107(r);if(N.length){window.KIND107=(window.KIND107||new Set());window.KIND107.add(r.replace(/\d+/g,"#").slice(0,90)+" → "+N.map(x=>x.k).join(","));}if(!N.length){const w=look107(r);window.LOOK107=(window.LOOK107||new Set());window.LOOK107.add(where+" :: "+r.slice(0,100)+" → "+w.map(x=>x[1]).join(" | "));if(w.length<2)out.push(where+" :: NO WAYS "+r.slice(0,80));}});
	return out;};});
const miss=[];const run=async(label)=>{
	const L=await p.evaluate(()=>{const o=[];MERGE26&&Object.keys(MERGE26).forEach(t=>{if(!TABS.some(x=>x[0]===t)||["rep","proj","dossier"].includes(t))return;MERGE26[t].forEach(([g,secs])=>(secs||[]).forEach(s=>o.push([t,String(s).replace(/^\w+:/,"")])));});return o;});
	for(const [t,s] of L){const r=await p.evaluate(async([t,s])=>{try{manage(t,s);}catch(e){}await new Promise(r=>setTimeout(r,180));return AUD107(document.querySelector(".view.page.on"),t+"|"+s);},[t,s]);r.forEach(x=>miss.push(label+" "+x));}
	const pops=await p.evaluate(()=>{const P=[];const add=(n,f)=>P.push(n);
		return ["prof:crew","prof:fam","prof:con","prof:gang","prof:off","bf","est","hq","job","guard","fleet","plan","org","kind","prj","city","local","sheet","holding","blood","sp"];});
	for(const k of pops){const r=await p.evaluate(async k=>{const w=t=>new Promise(r=>setTimeout(r,t||250));const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;
		try{const own=(G.own||[]);
			if(k==="prof:crew")prof24(G.crew.find(n=>n!=="Luis Virelli")||"Luis Virelli");
			else if(k==="prof:fam")prof24(Object.keys(G.fam22.p).find(n=>n!=="Luis Virelli"));
			else if(k==="prof:con")prof24(CONTACTS[0][0]);
			else if(k==="prof:gang")prof24(ADRI107);
			else if(k==="prof:off")prof24(W2.bribes[0].n);
			else if(k==="bf")bf39b((own.find(o=>o.k==="trap")||own[0]).id);
			else if(k==="est"){const L=market52()[0];est52("L:"+L.id);}
			else if(k==="hq"){const o=G.v52&&G.v52.own&&G.v52.own[0];if(!o)return [];est52("o:"+o.id);}
			else if(k==="job")jobPop87("pz46b_1");
			else if(k==="guard")guardOne87("piz1");
			else if(k==="fleet"){const o=own.find(o=>o.k==="trap");if(!o)return [];fleetPop87(o.id);}
			else if(k==="plan"){const t=HS92.find(t=>!lock92(t).length)||HS92[0];open94(t.id);}
			else if(k==="org"){const o=[...orgs34().keys()][0];org34(o);}
			else if(k==="kind")kindPop104("lab");
			else if(k==="prj"){const L=(typeof board85==="function"?board85():[]);if(!L[0])return [];prjWindow88(L[0].id||L[0]);}
			else if(k==="city")cityPop90("Chicago");
			else if(k==="local"){const L=locals91("Chicago");local91(L[0].id);}
			else if(k==="sheet"){const o=(G.v36.off||[])[0];if(!o)return [];sheet36(o.id);}
			else if(k==="holding")holding35(Object.keys(H35)[0]);
			else if(k==="blood")blood46(G.crew.find(n=>n!=="Luis Virelli")||ADRI107,"kill");
			else if(k==="sp")spPop46(sp46()[0].id);
		}catch(e){return ["ERR "+k+" "+e.message];}
		await w(350);const r=AUD107(m.classList.contains("on")?m:null,"popup "+k);m.classList.remove("on");m.innerHTML="";STK32.length=0;if(typeof drop92==="function")try{(G.v92.pl||[]).forEach(x=>drop92(x.t||x.id));}catch(e){}return r;},k);
		r.forEach(x=>miss.push(label+" "+x));}};
await run("NEW");
/* a running game: money, buildings, crews, a made man */
await p.evaluate(()=>{G.cash=5e7;G.dirty=5e7;const h=G.own.find(o=>o.id==="own_h24");G.stash.coke=200;
	["Tony Russo","Sal Greco"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);for(const d of DISTRICTS){if(!GEO.dist[d.id]||!freeCorners24(d))continue;const k=G.sc24.crews.length;quiet13(()=>newCrew25(d.id,{hustler:n,house:h.id,prod:"coke",pur:0,tier:0,arm:0,veh:""}));if(G.sc24.crews.length>k)break;}});
	["lab","wh","front","safe"].forEach(k=>{const S=SPECS.find(s=>s.k===k&&specFits(s,"watts"))||SPECS.find(s=>s.k===k);if(S)try{quiet13(()=>buyBuilding(S.id,specFits(S,"watts")?"watts":"sla"));}catch(e){}});G.own.forEach(o=>o.ready=0);
	for(let i=0;i<20;i++){G.t+=1;try{dayTick(Math.floor(G.t));}catch(e){}}});
await run("MID");
const LK=await p.evaluate(()=>[...(window.LOOK107||[])]);if(process.env.LOOK)LK.forEach(x=>console.log("  ~ "+x));if(process.env.KIND){const KD=await p.evaluate(()=>[...(window.KIND107||[])]);KD.sort().forEach(x=>console.log("  k "+x));}console.log("  "+LK.length+" locks open the general ways (no kind of need read)");
const U=[...new Set(miss)];U.forEach(x=>console.log("  · "+x));
T(U.length===0,"every blocked control on every page and popup has ❓ HOW ("+U.length+" without)");
T(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
