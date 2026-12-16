/* mem171 (Session 101, v171): sim30's 20 years with the memory measured. Each year, after a full garbage collection: the JS heap in use and its limit,
   the DOM (nodes, listeners, documents), the size of every part of G (JSON, KB; the five largest one level deeper), and from year 3 a sampling heap
   profile of what is still alive (by the function that made it). Writes shots/mem171.jsonl (one line a year) and prints a short line a year. Run from tools/tests. */
/* (from sim30) 20 years, growing to about 12,000 people under the organisation: named crew + flipped gang sets. Money is topped up when it runs low (this is a scale and stability test, not a balance test). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text().slice(0,160));});
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{pause();storyShow=function(){};$('#modal').classList.remove('on');window.SIM={inj:0,y:[]};G.ui.sec26=G.ui.sec26||{};
 window.simMonth=function(year){const own=G.own||[],LA=DISTRICTS.filter(d=>GEO.dist[d.id]);
  if(clean()+G.dirty<5e6){G.dirty+=2e7;SIM.inj+=2e7;}
  const named=G.crew.length,goal=Math.min(2600,120+year*130);for(let i=0;i<Math.min(40,goal-named);i++){const d=LA[(i*7+year)%LA.length];const n=hand24(i%3?"dealer":"enforcer",d.id);G.crewState[n]={st:"idle",until:0};}
  if(own.length<520){const ks=year<3?["trap","safe","front"]:["trap","safe","front","wh","lab","hq"];let k=0;for(const kind of ks){for(const d of [...LA,...REGIONS.filter(r=>contState(r.cont).open)].sort(()=>Math.random()-.5)){const D=findPlace(d.id);if(!D)continue;const S=SPECS.find(s=>s.k===kind&&specFits(s,D)[0]&&freeSlots(D,kind)>0);if(S){try{buyBuilding(S.id,d.id);k++;}catch(e){}break;}}if(k>=4)break;}}
  own.forEach(o=>{if(o.ready>G.t+5)o.ready=G.t+5;});
  const H=houses25();if(H.length){for(let i=0;i<3;i++){const d=LA[Math.floor(Math.random()*LA.length)];if(!freeCorners24(d))continue;const idle=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");if(!idle.length)break;try{newCrew25(d.id,{hustler:idle[0],house:H[i%H.length].id,prod:i%2?"meth":"coke",pur:0,tier:0,arm:1,veh:""});}catch(e){}}}
  if(year>=2&&(G.v30.aff.length%3===0||Math.random()<.4)){const q=CQ29.filter(x=>x.k==="United States of America"&&!hubOpen23(x.c))[0];if(q){G.hub23=G.hub23||{};G.hub23[q.c]={day:Math.floor(G.t)};G.states=G.states||{};G.states[q.st]=1;}}
  if(year>=4){G.cont=G.cont||{};["sa","eu"].forEach(c=>G.cont[c]=G.cont[c]||{open:1,rep:20});}if(year>=8)["as","af","oc"].forEach(c=>G.cont[c]=G.cont[c]||{open:1,rep:20});
  if(people30()<12000){const C=cands30().filter(c=>!c.cd).sort((a,b)=>b.chB-a.chB);for(const c of C.slice(0,year<2?2:10)){flip30(c.key,c.canL&&c.chL>c.chB?"lean":"buy");$('#modal').classList.remove('on');}}
  const need=(G.sc24.crews||[]).reduce((s,c)=>s+needWk25(c),0)+G.v30.aff.reduce((s,a)=>s+cap30(a),0);["coke","meth"].forEach(k=>{if((G.stash[k]||0)<need*6)G.stash[k]=(G.stash[k]||0)+need*6;});
  $('#modal').classList.remove('on');};
 window.simYear=async function(year){const t0=performance.now();let days=0,slow=0;let sum=0;for(let i=0;i<365;i++){const a=performance.now();G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');const dt=performance.now()-a;sum+=dt;slow=Math.max(slow,dt);days++;if(dateOf(Math.floor(G.t)).d===1)simMonth(year);
   /* v171: a pause after each day, as the game's clock gives the browser between its steps (365 days in one go never let it collect: the tab died in year 11) */await new Promise(r=>setTimeout(r,0));}
  const ms=sum/days,sv=performance.now();let ok=true,zkb=0;try{const w=typeof savedNow31==="function"?savedNow31():save();if(w&&w.then)await w;const raw=localStorage.getItem(SAVE_KEY+".z")||localStorage.getItem(SAVE_KEY);ok=!!raw&&raw.length>1000;zkb=Math.round(raw.length/1024);}catch(e){ok=false;}const svMs=performance.now()-sv,kb=Math.round(JSON.stringify(G).length/1024);
  const pg={};for(const [t,s,sec] of [["crew","People","Crew"],["under","Power","Affiliates"],["ops","Estate","Estate"],["ops","Street","Street Lines"],["fin","Bribes & Law","Bribes & Law"],["missions","Goals","Goals · People"]]){G.ui.sub[t]=s;G.ui.sec26[t+"|"+s]=sec;const a=performance.now();try{showTab(t);renderPage(t);}catch(e){pg[sec]="ERR "+e.message;continue;}pg[sec]=Math.round(performance.now()-a);}
  return {year,date:fmtDate(Math.floor(G.t),1),people:people30(),crew:G.crew.length,sets:G.v30.aff.length,setMen:G.v30.aff.reduce((s,a)=>s+a.mem,0),corner:(G.sc24.crews||[]).length,own:G.own.length,msDay:+ms.toFixed(1),worstDay:Math.round(slow),saveOK:ok,saveMs:Math.round(svMs),saveKB:kb,packedKB:zkb,pages:pg,dirty:bigMoney(G.dirty),U:repUnder().earned};};});
const fs=require('fs'),OUT=require('path').join(__dirname,'shots','mem171.jsonl');fs.writeFileSync(OUT,'');const cdp=await p.context().newCDPSession(p);await cdp.send('HeapProfiler.enable');await cdp.send('Performance.enable');
const YEARS=+(process.env.YEARS||20),T0=Date.now();
async function meas(y){await cdp.send('HeapProfiler.collectGarbage');await cdp.send('HeapProfiler.collectGarbage');const h=await cdp.send('Runtime.getHeapUsage');const m={};(await cdp.send('Performance.getMetrics')).metrics.forEach(x=>m[x.name]=x.value);
 const g=await p.evaluate(()=>{const sz=v=>{try{return JSON.stringify(v).length;}catch(e){return -1;}};const top=Object.keys(G).map(k=>[k,sz(G[k])]).sort((a,b)=>b[1]-a[1]);
  const deep={};top.slice(0,6).forEach(([k])=>{const v=G[k];if(v&&typeof v==="object"&&!Array.isArray(v))deep[k]=Object.keys(v).map(j=>[j,Math.round(sz(v[j])/1024)]).sort((a,b)=>b[1]-a[1]).slice(0,8);else if(Array.isArray(v))deep[k]=[["length",v.length]];});
  return {total:Math.round(sz(G)/1024),top:top.slice(0,25).map(([k,n])=>[k,Math.round(n/1024)]),deep,lim:performance.memory?Math.round(performance.memory.jsHeapSizeLimit/1048576):0};});
 return {usedMB:Math.round(h.usedSize/1048576),totalMB:Math.round(h.totalSize/1048576),limMB:g.lim,nodes:m.Nodes,listeners:m.JSEventListeners,docs:m.Documents,frames:m.Frames,G:g};}
async function samp(){const pr=(await cdp.send('HeapProfiler.getSamplingProfile')).profile;const by={};(function walk(n,path){const f=n.callFrame,nm=(f.functionName||"(anon)")+":"+f.lineNumber;const self=(n.selfSize||0);if(self)by[nm]=(by[nm]||0)+self;(n.children||[]).forEach(c=>walk(c,path));})(pr.head,"");
 return Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,30).map(([k,v])=>[k,Math.round(v/1048576*10)/10]);}
let M=await meas(0);fs.appendFileSync(OUT,JSON.stringify({year:0,mem:M})+"\n");console.log("year 0 heap",M.usedMB,"MB of",M.limMB,"· G",M.G.total,"KB · nodes",M.nodes);
for(let y=1;y<=YEARS;y++){const r=await p.evaluate(y=>simYear(y),y).catch(e=>({year:y,error:e.message.slice(0,200)}));if(r.error){fs.appendFileSync(OUT,JSON.stringify(r)+"\n");console.log(JSON.stringify(r));break;}
 if(y===3)await cdp.send('HeapProfiler.startSampling',{samplingInterval:262144});
 try{M=await meas(y);}catch(e){r.memErr=e.message.slice(0,120);console.log("year "+y+" measure failed: "+r.memErr);fs.appendFileSync(OUT,JSON.stringify(r)+"\n");break;}
 r.mem=M;if(y>=4&&(y%2===0||y>=10)){try{r.live=await samp();}catch(e){r.liveErr=e.message.slice(0,120);}}
 fs.appendFileSync(OUT,JSON.stringify(r)+"\n");
 console.log(`year ${y} · ${Math.round((Date.now()-T0)/60000)} min · people ${r.people} crew ${r.crew} own ${r.own} · day ${r.msDay} ms · heap ${M.usedMB} MB (total ${M.totalMB}, limit ${M.limMB}) · G ${M.G.total} KB · nodes ${M.nodes} listeners ${M.listeners} · top G: ${M.G.top.slice(0,5).map(x=>x[0]+" "+x[1]).join(", ")}`);}
if(process.env.DUMP)require('fs').writeFileSync(process.env.DUMP,await p.evaluate(()=>JSON.stringify(G)));
console.log("money topped up: "+await p.evaluate(()=>bigMoney(SIM.inj)));
for(const lv of ['world','city']){await p.evaluate(l=>{showTab('map');setLevel(l);const F=F28();F.crew.on=1;F.emp.on=1;changed28();},lv);await p.waitForTimeout(1200);
 console.log('map',lv,await p.evaluate(()=>new Promise(res=>{let n=0,st=performance.now();function fr(t){if(++n<90)requestAnimationFrame(fr);else res(+(n/((t-st)/1000)).toFixed(1)+" fps");}requestAnimationFrame(fr);})));}
await p.screenshot({path:'shots/sim30_city.png'});
console.log([...new Set(errs)].slice(0,20).join("\n")||"no errors");await b.close();})();
