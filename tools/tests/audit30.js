const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();let cur="";const errs=[];
p.on('pageerror',e=>errs.push(cur+' :: '+e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));ctx.on('page',np=>np.close().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const r=await p.evaluate(()=>{pause();storyShow=function(){};storyDaily=function(){};openMapWindow=function(){};$('#modal').classList.remove('on');
 G.cash+=5e9;G.bank+=5e9;G.dirty+=1e9;G.rep.respect=60;G.rep.fear=40;G.rep.image=40;G.rep.honour=30;G.rep.cred=40;if(G.rep23){G.rep23.U=700;G.rep23.L=600;}
 G.cont=G.cont||{};["sa","eu","as","af","oc"].forEach(c=>G.cont[c]={open:1,rep:20});
 ["Adriano “Adri” Romano","Vittorio “Vic” Bellini","Emilio Rivera","Daniel “Dru” Cabrera"].forEach(n=>G.met[n]=1);
 const places=[...DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id),...REGIONS.map(r=>r.id)];let n0=G.own.length;
 const _ra=renderAll;renderAll=function(){};/* v297: 400 purchases without 400 drawings of the screen */
 for(const S of SPECS){for(const d of places){const D=findPlace(d);if(!D)continue;try{if(!specFits(S,D)[0]||!freeSlots(D,S.k))continue;buyBuilding(S.id,d);}catch(e){}if(G.own.length>=n0+400)break;}if(G.own.length>=n0+400)break;}
 G.own.forEach(o=>o.ready=0);for(let i=0;i<300;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}
 G.own.filter(o=>CREWT[o.k]).slice(0,150).forEach(o=>{try{quiet13(()=>v10FillCrew(o.id));}catch(e){}});G.stash.coke=800;G.stash.meth=500;for(let i=0;i<10;i++)v10Buy("beater");
 const H=houses25(),LA=DISTRICTS.filter(d=>GEO.dist[d.id]);for(const d of LA){for(let k=0;k<3;k++){const ld=hand24("dealer",d.id);G.crewState[ld]={st:"idle",until:0};try{newCrew25(d.id,{hustler:ld,house:H[k%H.length].id,prod:k%2?"meth":"coke",pur:0,tier:0,arm:2,veh:(freeCars24()[0]||{}).id||""});}catch(e){}}}
 offers24().slice(0,6).forEach(o=>{try{accept24(o.id);}catch(e){}});$('#modal').classList.remove('on');
 renderAll=_ra;for(let i=0;i<90;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}
 const t0=performance.now();for(let i=0;i<30;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}const msDay=(performance.now()-t0)/30;
 const sv=performance.now();save();const saveMs=performance.now()-sv;G.ui.sec26=G.ui.sec26||{};
 return {own:G.own.length,crews:G.sc24.crews.length,crew:G.crew.length,msDay:+msDay.toFixed(2),saveMs:+saveMs.toFixed(1),saveKB:Math.round(JSON.stringify(G).length/1024)};});
console.log(JSON.stringify(r));
const targets=await p.evaluate(()=>{const out=[];for(const t of Object.keys(PAGES)){for(const s of (SUBS[t]||[null])){const m=merged26(t,s);for(const sec of (m?m[1]:[s]))out.push([t,s,sec]);}}return out;});
const SEL="button,[data-p24],a.lnk,[data-cw25],[data-fa25],[data-rt26],[data-cq26],[data-cq29],[data-rcf26],[data-hc25],[data-ha25],[data-rw25],[data-oid29],[data-es29],[data-et29],[data-pk29],[data-ep29],[data-fb29],[data-vac29],[data-buy29],[data-tb27],[data-cl27],[data-jo27],.fbx28";
const pageT=[],clickT=[];let clicks=0;
for(const [t,s,sec] of targets){cur=t+"|"+sec;
 const [ms,n]=await p.evaluate(([t,s,sec,SEL])=>{G.ui.sub[t]=s;if(merged26(t,s))G.ui.sec26[t+"|"+s]=sec;const a=performance.now();showTab(t);renderPage(t);const ms=performance.now()-a;return [ms,$("#v-"+t).querySelectorAll(SEL).length];},[t,s,sec,SEL]);pageT.push([cur,+ms.toFixed(1)]);
 for(let i=0;i<Math.min(n,60);i++){const res=await p.evaluate(([t,s,sec,i,SEL])=>{G.ui.sub[t]=s;if(merged26(t,s))G.ui.sec26[t+"|"+s]=sec;if(G.ui.tab!==t)showTab(t);const L=[...$("#v-"+t).querySelectorAll(SEL)];const el=L[i];if(!el)return null;
   if(/delete|reset|new game|import/i.test(el.textContent)||el.id==="mNew")return null;const lab=(el.textContent||el.className||"").trim().slice(0,40);const a=performance.now();if(el.click)el.click();else el.dispatchEvent(new MouseEvent("click",{bubbles:true}));const ms=performance.now()-a;
   const m=$("#modal");for(let k=0;k<3&&m.classList.contains("on");k++){const c=m.querySelector("#alClose,#plCancel,.foot .btn:last-child");if(c)c.click();else m.classList.remove("on");}m.classList.remove("on");return [lab,+ms.toFixed(1)];},[t,s,sec,i,SEL]).catch(e=>{errs.push(cur+' click#'+i+' :: '+e.message.slice(0,200));return null;});clicks++;if(res)clickT.push([cur,res[0],res[1]]);}}
pageT.sort((a,b)=>b[1]-a[1]);clickT.sort((a,b)=>b[2]-a[2]);
console.log('pages',targets.length,'clicks',clicks);console.log('slowest pages',JSON.stringify(pageT.slice(0,15)));console.log('slowest clicks',JSON.stringify(clickT.slice(0,20)));
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};console.log('median page',med(pageT.map(x=>x[1])),'median click',med(clickT.map(x=>x[2])));
for(const lv of ['world','city']){await p.evaluate(l=>{showTab('map');setLevel(l);const F=F28();F.crew.on=1;F.log.on=1;F.ops.on=1;changed28();},lv);await p.waitForTimeout(1000);
 const f=await p.evaluate(()=>new Promise(res=>{let n=0,st=performance.now(),last=st,worst=0;function fr(t){if(n>2)worst=Math.max(worst,t-last);last=t;if(++n<120)requestAnimationFrame(fr);else res({fps:+(n/((t-st)/1000)).toFixed(1),worst:+worst.toFixed(0)});}requestAnimationFrame(fr);}));console.log('map',lv,JSON.stringify(f));}
console.log([...new Set(errs)].slice(0,30).join('\n')||'no errors');await b.close();})();
