/* Profile a big empire: node prof31.js <save.json> [days] — loads the save, then measures the open, the day (CPU profile: the top functions),
   the heavy pages, the save (main-thread long tasks) and the map at x8. The save comes from: DUMP=/path/g20.json node sim30.js */
const {chromium}=require('playwright');const fs=require('fs');
const file=process.argv[2],DAYS=+(process.argv[3]||60);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const save=fs.readFileSync(file,'utf8');await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);
await p.evaluate(async s=>{if(typeof SQ31!=="undefined")await SQ31;save=function(){};localStorage.removeItem(SAVE_KEY+".z");localStorage.setItem(SAVE_KEY,s);},save);
const t0=Date.now();await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.own&&G.own.length>100);const openMs=Date.now()-t0;await p.waitForTimeout(800);
await p.evaluate(()=>{pause();storyShow=function(){};storyDaily=function(){};$('#modal').classList.remove('on');});
console.log("open",openMs,"ms · people",await p.evaluate(()=>people30()),"· crew",await p.evaluate(()=>G.crew.length),"· own",await p.evaluate(()=>G.own.length));
const cdp=await ctx.newCDPSession(p);await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});
const top=(prof,n)=>{const self={},byId=new Map(prof.nodes.map(x=>[x.id,x]));const dt=prof.timeDeltas;let tot=0;prof.samples.forEach((id,i)=>{const nd=byId.get(id);const f=nd.callFrame;const k=(f.functionName||"(anon)")+":"+f.lineNumber;self[k]=(self[k]||0)+(dt[i]||0);tot+=dt[i]||0;});
	return Object.entries(self).filter(([k])=>!/^\((idle|program|garbage collector)\)/.test(k)).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+" "+(v/1000).toFixed(0)+"ms");};
/* inclusive time by function name (the wrappers hide the real work otherwise) */
const incl=(prof,re,n)=>{const byId=new Map(prof.nodes.map(x=>[x.id,x])),par=new Map();prof.nodes.forEach(x=>(x.children||[]).forEach(c=>par.set(c,x.id)));const cnt={};const dt=prof.timeDeltas;
	prof.samples.forEach((id,i)=>{const seen=new Set();let c=id;while(c!=null){const f=byId.get(c).callFrame,k=(f.functionName||"(anon)")+":"+f.lineNumber;if(re.test(f.functionName||"")&&!seen.has(k)){seen.add(k);cnt[k]=(cnt[k]||0)+(dt[i]||0);}c=par.get(c);}});
	return Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+" "+(v/1000).toFixed(0)+"ms");};
await cdp.send('Profiler.start');
const d=await p.evaluate(D=>{const L=[];for(let i=0;i<D;i++){const a=performance.now();G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');L.push(performance.now()-a);}L.sort((a,b)=>a-b);return {avg:+(L.reduce((s,x)=>s+x,0)/L.length).toFixed(1),med:+L[L.length>>1].toFixed(1),p90:+L[Math.floor(L.length*.9)].toFixed(1),worst:+L[L.length-1].toFixed(1)};},DAYS);
const {profile:pd}=await cdp.send('Profiler.stop');console.log("day",JSON.stringify(d));console.log("  self:",top(pd,22).join(" | "));console.log("  incl:",incl(pd,/[a-z]\d\d[a-z]?$|^(dayTick|monthly|daily|weekly)/i,30).join(" | "));
const pages=[["crew","People","Crew"],["crew","People","Organigram"],["crew","Crews","Crews"],["crew","Recruiting","Recruit"],["under","Power","Affiliates"],["ops","Street","Street Lines"],["ops","Estate","Estate"],["ops","Holdings","Holdings"],["ops","Street","Stock"],["fin","Bribes & Law","Bribes & Law"],["fin","Laundering","Laundering"],["logistics","Warehouses","Warehouses"],["missions","Goals","Goals · People"]];
await cdp.send('Profiler.start');const pg=await p.evaluate(P=>{const o=[];G.ui.sec26=G.ui.sec26||{};for(const [t,s,sec] of P){if(!(SUBS[t]||[]).includes(s)){o.push([sec,"no sub"]);continue;}G.ui.sub[t]=s;G.ui.sec26[t+"|"+s]=sec;showTab(t);const a=performance.now();try{renderPage(t);}catch(e){o.push([sec,"ERR "+e.message]);continue;}const ms=performance.now()-a;const b2=performance.now();renderPage(t);o.push([sec,+ms.toFixed(0),+(performance.now()-b2).toFixed(0),$("#v-"+t).querySelectorAll("*").length]);}return o;},pages);
const {profile:pp}=await cdp.send('Profiler.stop');console.log("pages [ms first, ms again, nodes]",JSON.stringify(pg));console.log("  self:",top(pp,25).join(" | "));
/* the save: long tasks on the main thread */
const sv=await p.evaluate(async()=>{const lt=[];const ob=new PerformanceObserver(l=>l.getEntries().forEach(e=>lt.push(+e.duration.toFixed(0))));ob.observe({entryTypes:["longtask"]});_sv31&&0;const a=performance.now();const realSave=_sv31?null:null;
	const s0=performance.now();const j=JSON.stringify(G);const strMs=performance.now()-s0;const g0=performance.now();const u=await gz31(j);const gzMs=performance.now()-g0;const b0=performance.now();const z=b64e31(u);const b64Ms=performance.now()-b0;
	await new Promise(r=>setTimeout(r,300));ob.disconnect();return {jsonKB:Math.round(j.length/1024),packedKB:Math.round(z.length/1024),strMs:+strMs.toFixed(0),gzMs:+gzMs.toFixed(0),b64Ms:+b64Ms.toFixed(0),longTasks:lt};});
console.log("save",JSON.stringify(sv));
/* the map at x8 (playing) */
for(const lv of ['world','city']){await p.evaluate(l=>{showTab('map');setLevel(l);const F=F28();F.crew.on=1;F.emp.on=1;F.log.on=1;changed28();G.secPerDay=4/8;play();},lv);await p.waitForTimeout(1500);
	const f=await p.evaluate(()=>new Promise(res=>{let n=0,st=performance.now(),last=st,worst=0,j=0;function fr(t){const dt=t-last;if(n>2){worst=Math.max(worst,dt);if(dt>34)j++;}last=t;if(++n<240)requestAnimationFrame(fr);else res({fps:+(n/((t-st)/1000)).toFixed(1),worst:+worst.toFixed(0),janks:j});}requestAnimationFrame(fr);}));
	await p.evaluate(()=>pause());console.log('map x8',lv,JSON.stringify(f));}
console.log([...new Set(errs)].slice(0,10).join('\n')||'no errors');await b.close();})();
