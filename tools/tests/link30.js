const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{pause();storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};$('#modal').classList.remove('on');G.cash+=5e7;G.dirty+=2e7;G.ui.sec26=G.ui.sec26||{};["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);});});
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('MAPWIN '+e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui,null,{timeout:15000});await mw.waitForTimeout(1200);
const chk=[];const ok=(n,c)=>chk.push((c?"✔ ":"✘ ")+n);
const go=(t,s,sec)=>p.evaluate(([t,s,sec])=>{G.ui.sub[t]=s;if(sec)G.ui.sec26[t+"|"+s]=sec;showTab(t);renderPage(t);},[t,s,sec]);
const txt=t=>p.evaluate(t=>$("#v-"+t).innerText,t);
const mwEmp0=await mw.evaluate(()=>cnt28("emp",F28()));
// 1. a building bought from the Estate page shows up in Estate, Stock, Holdings, the map boxes, Goals and the map window
await go("ops","Estate");const e0=await p.evaluate(()=>estItems29("trap").length);
await p.evaluate(()=>{const d=DISTRICTS.find(x=>GEO.dist[x.id]&&x.id!=="sla");const S=SPECS.find(s=>s.k==="trap"&&specFits(s,d)[0]);buyEst29go("trap",d.id,S.id,"");const W=SPECS.find(s=>s.k==="wh"&&specFits(s,d)[0]);if(W)buyBuilding(W.id,d.id);const F=SPECS.find(s=>s.k==="front"&&specFits(s,d)[0]);if(F)buyBuilding(F.id,d.id);G.own.forEach(o=>o.ready=0);renderAll();});
/* v63: since lc57 trap houses have their own section of compact boxes (.lcestslot) */
await go("ops","Estate","Trap Houses");ok("Estate page lists the new trap house",await p.evaluate(e0=>estItems29("trap").length===e0+1&&$$("#v-ops .lcestslot.filled").length>e0,e0));
await go("ops","Stock","Warehouses");ok("Stock shows the new warehouse",/Warehouses/.test(await txt("ops"))&&await p.evaluate(()=>$$("#v-ops .eb29[data-oid29]").length>=1));
await go("ops","Holdings");ok("Holdings sees the new front as a company to add",await p.evaluate(()=>legal22().some(c=>c.o&&c.k==="front")));
await go("missions","Goals","Goals · Fronts");ok("Goals count the new front",await p.evaluate(()=>GOAL27.filter(g=>g.cat==="fronts").some(g=>gVal27(g)>0)));
ok("Map boxes count it",await p.evaluate(()=>{showTab("map");setLevel("world");return cnt28("emp",F28())>=3;}));
await p.waitForTimeout(1600);ok("Map window gets it (mirror)",await mw.evaluate(m0=>cnt28("emp",F28())>m0,mwEmp0));
// 2. a new crew shows in Street, Crews, the map and Goals
await p.evaluate(()=>{const t=G.own.find(o=>o.k==="trap"&&o.id!=="own_h24")||G.own.find(o=>o.k==="trap");G.stash.coke=20;newCrew25(t.dist,{hustler:"Tony Russo",house:t.id,prod:"coke",pur:0,tier:0,arm:0,veh:""});});
await go("ops","Street","Street Lines");ok("Street flow shows the crew",/Tony Russo/.test(await txt("ops")));
ok("Map crews layer has it",await p.evaluate(()=>items28().some(x=>x.lay==="crew")));
ok("Goals: crews ladder moves",await p.evaluate(()=>GOAL27.filter(g=>g.cat==="crews").some(g=>gVal27(g)>0)));
// 3. the open page follows the days by itself
await go("ops","Street","Street Lines");const d0=await p.evaluate(()=>{$("#modal").classList.remove("on");if(document.activeElement)document.activeElement.blur();G.playing=1;return AR30.d;});await p.evaluate(()=>{for(let i=0;i<2;i++){G.t+=1;dayTick(Math.floor(G.t));}AR30.t=0;renderTop();if(document.querySelector("#modal.on")){document.querySelector("#modal").classList.remove("on");AR30.t=0;renderTop();}G.playing=0;});
ok("Open page redrew on a new day",await p.evaluate(d0=>AR30.d!==d0,d0));
// 4. month end: top bar brackets, top earners, monthly goals
await p.evaluate(()=>{G.playing=0;const c=G.sc24.crews[0];if(c)c.earnM=5000;let k=0;while(dateOf(Math.floor(G.t)+1).d!==1&&k++<40){G.t+=1;dayTick(Math.floor(G.t));}G.t+=1;dayTick(Math.floor(G.t));renderTop();$('#modal').classList.remove('on');});
ok("Top bar shows last month",await p.evaluate(()=>document.querySelectorAll("#info47 .pm28").length===2/* v274: the amount; its ▲ ▼ comes from the CSS */));
ok("Top earner crowned after the month",await p.evaluate(()=>topCrews28().size>0));
// 5. CEO and Padrone show on the building file
await p.evaluate(()=>{const s=G.hold22.owners[0];const f=G.own.find(o=>o.k==="front");if(f&&s)holdPut22(f.id,s.id);const id=padNew29("Sal Greco");const t=G.own.find(o=>o.k==="trap"&&o.id!=="own_h24");G.v29.pad[t.id]=id;openLocation(t.id);});
ok("File shows the Padrone",/Padrone/.test(await p.evaluate(()=>($("#modal .bfl39b")||$("#modal .lfs29")).innerText)));
await p.evaluate(()=>{$('#modal').classList.remove('on');const f=G.own.find(o=>o.k==="front");openLocation(f.id);});ok("File shows the Head of Board",/CEO|Head of Board/.test(await p.evaluate(()=>($("#modal .bfl39b")||$("#modal .lfs29")).innerText)));
// 6. an upgrade shows on the box and in the file
await p.evaluate(()=>{$('#modal').classList.remove('on');const t=G.own.find(o=>o.k==="trap"&&o.id!=="own_h24");upgBuy(t.id,"B");for(let i=0;i<9;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");renderAll();});
await go("ops","Estate","Trap Houses");ok("Upgrade star on the Estate box",await p.evaluate(()=>[...$$("#v-ops .lcestslot .st63")].some(b=>/★/.test(b.textContent))));
/* since v37 / v38 the trap house's limit is its hidden space, and the ⬆ Hidden walls upgrade raises it */
ok("Bigger trap space after ⬆ Hidden walls",await p.evaluate(()=>{const t=G.own.find(o=>o.k==="trap"&&o.id!=="own_h24");G.cash+=1e7;const h0=cap29(t).space;buy38(t.id,"walls");for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");return cap29(t).space>h0;}));
console.log(chk.join("\n"));console.log(errs.join("\n")||"no errors");await b.close();})();
