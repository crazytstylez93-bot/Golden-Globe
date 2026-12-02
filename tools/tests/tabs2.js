const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text().slice(0,200));});
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const r=await p.evaluate(()=>{pause();storyShow=function(){};$('#modal').classList.remove('on');G.cash+=1e7;for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}$('#modal').classList.remove('on');
 G.ui.sec26=G.ui.sec26||{};const out=[],cnt={};let total=0;for(const t of Object.keys(PAGES)){const subs=SUBS[t]||[null];cnt[t]=subs.length;total+=subs.length;for(const s of subs){const m=merged26(t,s);const secs=m?m[1]:[s];for(const sec of secs){try{G.ui.sub[t]=s;if(m)G.ui.sec26[t+"|"+s]=sec;showTab(t);renderPage(t);const v=$("#v-"+t);if(!v.innerHTML.trim())out.push("EMPTY "+t+"|"+s+"|"+sec);}catch(e){out.push(t+'|'+s+'|'+sec+': '+e.message);}}}}
 manage("crew","Recruit Well");out.push("manage→"+G.ui.sub.crew+"/"+G.ui.sec26["crew|Recruiting"]);
 return {out,cnt,total};});
console.log(JSON.stringify(r));console.log(errs.slice(0,20).join('\n'));
await p.evaluate(()=>{G.ui.sec26=G.ui.sec26||{};G.ui.sub.ops="Empire";G.ui.sec26["ops|Empire"]="Holdings";showTab("ops");renderPage("ops");});await p.screenshot({path:'shots/compact.png'});
await b.close();})();
