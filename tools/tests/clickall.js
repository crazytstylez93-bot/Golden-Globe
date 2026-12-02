const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();let cur="";const errs=[];
p.on('pageerror',e=>errs.push(cur+' :: '+e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
ctx.on('page',np=>np.close().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{pause();storyShow=function(){};storyDaily=function(){};openMapWindow=function(){};exportSave=typeof exportSave==="function"?function(){}:undefined;$('#modal').classList.remove('on');
 G.cash+=5e7;G.dirty+=1e7;G.rep.respect=30;G.rep.fear=20;G.rep.image=20;G.rep.honour=20;if(G.rep23){G.rep23.U=400;G.rep23.L=300;}["Adriano “Adri” Romano","Daniel “Dru” Cabrera","Emilio Rivera"].forEach(n=>G.met[n]=1);
 for(const [s,d] of [["ttrap","watts"]])try{}catch(e){};const places=["sla","watts","ela","dtla","compton"];let k=0;for(const S of SPECS){for(const d of places){const D=findPlace(d);if(!D)continue;try{if(specFits(S,D)[0]&&freeSlots(D,S.k)){buyBuilding(S.id,d);k++;}}catch(e){}}if(k>25)break;}G.own.forEach(o=>o.ready=0);
 for(let i=0;i<12;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}G.stash.coke=20;v10Buy("beater");
 for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}$('#modal').classList.remove('on');G.ui.sec26=G.ui.sec26||{};});
const targets=await p.evaluate(()=>{const out=[];for(const t of Object.keys(PAGES)){for(const s of (SUBS[t]||[null])){const m=merged26(t,s);for(const sec of (m?m[1]:[s]))out.push([t,s,sec]);}}return out;});
let clicks=0;
for(const [t,s,sec] of targets){cur=t+"|"+sec;
 const n=await p.evaluate(([t,s,sec])=>{G.ui.sub[t]=s;if(merged26(t,s))G.ui.sec26[t+"|"+s]=sec;showTab(t);renderPage(t);return $("#v-"+t).querySelectorAll("button,[data-p24],a.lnk,[data-cw25],[data-fa25],[data-rt26],[data-cq26],[data-rcf26],[data-bx26],[data-hc25],[data-ha25],[data-rw25],[data-prb25]").length;},[t,s,sec]);
 for(let i=0;i<Math.min(n,45);i++){await p.evaluate(([t,s,sec,i])=>{G.ui.sub[t]=s;if(merged26(t,s))G.ui.sec26[t+"|"+s]=sec;if(G.ui.tab!==t){showTab(t);}const L=[...$("#v-"+t).querySelectorAll("button,[data-p24],a.lnk,[data-cw25],[data-fa25],[data-rt26],[data-cq26],[data-rcf26],[data-bx26],[data-hc25],[data-ha25],[data-rw25],[data-prb25]")];const el=L[i];if(!el)return;
   if(/delete|reset|new game|import/i.test(el.textContent)||el.id==="mNew")return;try{el.click();}catch(e){throw e;}
   const m=$("#modal");for(let k=0;k<3&&m.classList.contains("on");k++){const c=m.querySelector("#alClose,#plCancel,.foot .btn:last-child");if(c)c.click();else m.classList.remove("on");}m.classList.remove("on");},[t,s,sec,i]).catch(e=>errs.push(cur+' click#'+i+' :: '+e.message.slice(0,200)));clicks++;}
}
console.log('pages',targets.length,'clicks',clicks);console.log([...new Set(errs)].slice(0,40).join('\n'));await b.close();})();
