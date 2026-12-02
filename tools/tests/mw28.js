const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
const hook=pg=>{pg.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));};hook(p);
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{pause();storyShow=function(){};$('#modal').classList.remove('on');});
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);hook(mw);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui,null,{timeout:15000});await mw.waitForTimeout(1500);
const r=await mw.evaluate(()=>{const out=[];for(const k of ["log","ops","emp","crew","mis","heat","prob"]){const bx=document.querySelector(`[data-fb28="${k}"]`);if(!bx){out.push("no box "+k);continue;}bx.click();out.push(k+":"+(document.querySelector("#fly28.on")?"fly":"-"));}
 go23("cont:na");go23("usa");go23("state:California");go23("city");return out.join(" ")+" level "+G.ui.level+" boxes "+document.querySelectorAll(".fbx28").length;});
console.log(r);await mw.screenshot({path:'shots/v28_mapwin.png'});
// heavy: timing of a redraw with a big empire
const t=await p.evaluate(()=>{G.cash+=1e9;const dists=DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id);let nb=0;for(let i=0;i<6;i++)for(const S of SPECS){for(const d of dists){try{if(specFits(S,d)){buyBuilding(S.id,d);nb++;}}catch(e){}}}
 (G.own||[]).forEach(x=>x.ready=0);showTab("map");setLevel("city");const F=F28();F.crew.on=1;F.ops.on=1;F.log.on=1;F.mis.on=1;F.heat.on=1;let t0=performance.now();for(let i=0;i<10;i++)draw28(1);const c=(performance.now()-t0)/10;
 setLevel("world");t0=performance.now();for(let i=0;i<10;i++)draw28(1);const w=(performance.now()-t0)/10;t0=performance.now();for(let i=0;i<10;i++)renderPanel();const pn=(performance.now()-t0)/10;return `own ${G.own.length} · city draw ${c.toFixed(1)} ms · world draw ${w.toFixed(1)} ms · panel ${pn.toFixed(1)} ms`;});
console.log(t);console.log(errs.join('\n')||'no errors');await b.close();})();
