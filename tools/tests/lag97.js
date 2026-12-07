/* lag97 (Session 44, the owner: "check the lag over the full file"): builds audit30's heavy game (400 buildings, 300 men, every LA district dealing, 400 seats on the payroll), then
   measures the day, the month's turn, the top bar, every tab and section, the map levels, and an idle second at speed ×1; writes a CPU profile
   of 60 days and of the page renders into shots/lag97_*.json and prints the 25 hottest functions of each. Run from tools/tests. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const YEARS=+(process.env.YEARS||6);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.click('#modal .ch').catch(()=>{});
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};storyDaily=function(){};openMapWindow=function(){};$('#modal').classList.remove('on');
 G.cash+=5e9;G.bank+=5e9;G.dirty+=1e9;G.rep.respect=60;G.rep.fear=40;G.rep.image=40;G.rep.honour=30;G.rep.cred=40;if(G.rep23){G.rep23.U=700;G.rep23.L=600;}
 G.cont=G.cont||{};["sa","eu","as","af","oc"].forEach(c=>G.cont[c]={open:1,rep:20});
 const places=[...DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id),...REGIONS.map(r=>r.id)];let n0=G.own.length;
 for(const S of SPECS){for(const d of places){const D=findPlace(d);if(!D)continue;try{if(!specFits(S,D)[0]||!freeSlots(D,S.k))continue;buyBuilding(S.id,d);}catch(e){}if(G.own.length>=n0+400)break;}if(G.own.length>=n0+400)break;}
 G.own.forEach(o=>o.ready=0);for(let i=0;i<300;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}
 G.own.filter(o=>CREWT[o.k]).slice(0,150).forEach(o=>{try{quiet13(()=>v10FillCrew(o.id));}catch(e){}});G.stash.coke=800;G.stash.meth=500;for(let i=0;i<10;i++)v10Buy("beater");
 const H=houses25(),LA=DISTRICTS.filter(d=>GEO.dist[d.id]);for(const d of LA){for(let k=0;k<3;k++){const ld=hand24("dealer",d.id);G.crewState[ld]={st:"idle",until:0};try{newCrew25(d.id,{hustler:ld,house:H[k%H.length].id,prod:k%2?"meth":"coke",pur:0,tier:0,arm:2,veh:(freeCars24()[0]||{}).id||""});}catch(e){}}}
 W2.bribes.slice(0,400).forEach(b=>{try{G.payroll[b.id]=G.payroll[b.id]||{since:0};}catch(e){}});
 for(let i=0;i<120;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}});
const size=await p.evaluate(()=>({own:G.own.length,crew:G.crew.length,kb:Math.round(JSON.stringify(G).length/1024),t:Math.floor(G.t)}));console.log("heavy game",JSON.stringify(size));
await p.evaluate(()=>{pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};alert=(function(a){return function(o){try{return a(o);}catch(e){}};})(alert);});
const cdp=await ctx.newCDPSession(p);const hot=async(name,fn)=>{await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});await cdp.send('Profiler.start');await fn();const {profile}=await cdp.send('Profiler.stop');
	fs.writeFileSync('shots/lag97_'+name.replace(/[^a-z0-9]+/gi,'_')+'.json',JSON.stringify(profile));const self={},byId={};profile.nodes.forEach(n=>byId[n.id]=n);const dt=profile.timeDeltas;const cnt={};profile.samples.forEach((s,i)=>{cnt[s]=(cnt[s]||0)+(dt[i]||0);});
	Object.entries(cnt).forEach(([id,t])=>{const n=byId[id],f=n.callFrame,k=(f.functionName||"(anon)")+":"+(f.lineNumber+1);self[k]=(self[k]||0)+t;});const tot=Object.values(self).reduce((a,b)=>a+b,0);
	console.log("\n== hottest (self time) in "+name+", total "+Math.round(tot/1000)+" ms");Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,25).forEach(([k,t])=>console.log(("     "+Math.round(t/1000)).slice(-6)+" ms  "+k));
	const par={};profile.nodes.forEach(n=>(n.children||[]).forEach(c=>par[c]=n.id));const inc={};profile.samples.forEach((sid,i)=>{const seen=new Set();let id=sid;while(id!=null){const f=byId[id].callFrame,k=(f.functionName||"(anon)")+":"+(f.lineNumber+1);if(!seen.has(k)){seen.add(k);inc[k]=(inc[k]||0)+(dt[i]||0);}id=par[id];}});
	console.log("-- total (with callees), named game functions:");Object.entries(inc).filter(([k])=>!/^\(|^evaluate|^:|^\(anon\):1$|^dayTick|^renderPage|^showTab|^fit71/.test(k)).sort((a,b)=>b[1]-a[1]).slice(0,30).forEach(([k,t])=>console.log(("     "+Math.round(t/1000)).slice(-6)+" ms  "+k));};
/* 1. the day and the month */
let r=await p.evaluate(()=>{const a=performance.now(),D=[];for(let i=0;i<60;i++){const t=performance.now();G.t+=1;dayTick(Math.floor(G.t));D.push(performance.now()-t);}D.sort((a,b)=>a-b);return {avg:(performance.now()-a)/60,med:D[30],max:D[59]};});
console.log("day: avg "+r.avg.toFixed(1)+" ms, median "+r.med.toFixed(1)+", worst (the 1st) "+r.max.toFixed(1));
await hot("days",()=>p.evaluate(()=>{for(let i=0;i<60;i++){G.t+=1;dayTick(Math.floor(G.t));}}));
/* 2. the top bar */
r=await p.evaluate(()=>{const a=performance.now();for(let i=0;i<50;i++){IN89=(typeof IN89!=="undefined"?IN89:0)+1;renderTop();}return (performance.now()-a)/50;});console.log("renderTop "+r.toFixed(1)+" ms");
/* 3. every tab and section */
r=await p.evaluate(()=>{G.ui.sec26=G.ui.sec26||{};G.ui.sub=G.ui.sub||{};const out=[];Object.keys(PAGES).forEach(tab=>{if(tab==="map")return;(SUBS[tab]||[null]).forEach(s=>{const m=merged26(tab,s);(m?m[1]:[s]).forEach(sec=>{try{G.ui.sub[tab]=s;G.ui.sec26[tab+"|"+s]=sec;const a=performance.now();showTab(tab);$('#modal').classList.remove('on');out.push([tab+" › "+s+" › "+sec,performance.now()-a]);}catch(e){out.push([tab+" › "+s+" › "+sec+" ERR "+e.message,0]);}});});});
	out.sort((a,b)=>b[1]-a[1]);return out;});
console.log("\npages: "+r.length+", total "+Math.round(r.reduce((a,x)=>a+x[1],0))+" ms; the 25 slowest:");r.slice(0,25).forEach(([n,t])=>console.log(("     "+Math.round(t)).slice(-6)+" ms  "+n));
await hot("pages",()=>p.evaluate(()=>{Object.keys(PAGES).forEach(tab=>{if(tab==="map")return;(SUBS[tab]||[null]).forEach(s=>{const m=merged26(tab,s);(m?m[1]:[s]).forEach(sec=>{G.ui.sub[tab]=s;G.ui.sec26[tab+"|"+s]=sec;try{showTab(tab);}catch(e){}});});});}));
/* 3b. one CPU profile for each of the slowest pages (PROF="tab|sub|section;…", default the five slowest) */
{const list=(process.env.PROF?process.env.PROF.split(";").map(x=>x.split("|")):r.slice(0,5).map(x=>x[0].split(" › ")));for(const [t,s,sec] of list){await hot("page "+t+"|"+s+"|"+sec,()=>p.evaluate(([t,s,sec])=>{G.ui.sub[t]=s;G.ui.sec26[t+"|"+s]=sec;for(let i=0;i<3;i++){showTab(t);$('#modal').classList.remove('on');}},[t,s,sec]));}}
/* 4. the map */
r=await p.evaluate(()=>{const out=[];showTab("map");[["world"],["usa"],["state"],["city"]].forEach(([lv])=>{try{const a=performance.now();setLevel(lv);drawLevel();out.push([lv,performance.now()-a]);}catch(e){out.push([lv+" ERR "+e.message,0]);}});return out;});
console.log("\nmap: "+r.map(([n,t])=>n+" "+Math.round(t)+" ms").join(" · "));
/* 5. an idle running second at ×1 on the map and on a page */
for(const tab of ["map","fin"]){r=await p.evaluate(async tab=>{showTab(tab);if(typeof play==="function")play();else if(typeof setSpeed==="function")setSpeed(1);let busy=0;const po=new PerformanceObserver(l=>l.getEntries().forEach(e=>busy+=e.duration));try{po.observe({type:"longtask",buffered:false});}catch(e){}
	const t0=performance.now();let fr=0;await new Promise(res=>{const f=()=>{fr++;if(performance.now()-t0<4000)requestAnimationFrame(f);else res();};requestAnimationFrame(f);});po.disconnect();pause();return {fps:fr/4,long:Math.round(busy/4)};},tab);
	console.log("running ×1 on "+tab+": "+r.fps.toFixed(0)+" fps, long tasks "+r.long+" ms a second");}
await hot("run",()=>p.evaluate(async()=>{showTab("map");if(typeof play==="function")play();await new Promise(r=>setTimeout(r,4000));pause();}));
console.log("\nerrors "+errs.length,errs.slice(0,6));await b.close();})();
