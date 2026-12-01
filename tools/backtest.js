/* Golden Globe balance backtest: node tools/backtest.js [runs=3] [years=20] — run from the repo root. Prints one line per in-game year per run. Needs Playwright with Chromium. */
const {chromium}=require('playwright');
(async()=>{const path=require('path'),BOT=path.join(__dirname,'autopilot.js'),RUNS=+(process.argv[2]||3),YEARS=+(process.argv[3]||20);const b=await chromium.launch();
for(let run=1;run<=RUNS;run++){const ctx=await b.newContext({viewport:{width:1600,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));
 await p.goto('file://'+process.cwd()+'/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.click('#modal .ch').catch(()=>{});
 await p.addScriptTag({path:BOT});await p.evaluate(()=>{save=function(){};G.ui.tab="menu";showTab("menu");});
 const seed=await p.evaluate(()=>G.seed);console.log(`\n===== RUN ${run} seed ${seed} =====`);
 for(let y=1;y<=YEARS;y++){const ms=await p.evaluate(()=>botRun(365));const st=await p.evaluate(()=>BOT.stats[BOT.stats.length-1]);
  console.log(JSON.stringify({...st,ms:+ms.toFixed(2)}));if(errs.length>20)break;}
 const fin=await p.evaluate(()=>({ev:BOT.ev,err:BOT.err,ach:Object.keys(G.ach20).length+"/"+ACH20.length,epi:G.epi20,tm:G.tm20.log.slice(-5).map(x=>x.x),deals:G.fg18.deals.length,quests:Object.values(G.q19).map(q=>q.a+":"+q.st).join(","),save:JSON.stringify(G).length}));
 console.log("EVENTS",JSON.stringify(fin.ev));console.log("BOTERR",JSON.stringify(fin.err));console.log("FINAL",JSON.stringify({ach:fin.ach,epi:fin.epi,deals:fin.deals,quests:fin.quests,saveKB:Math.round(fin.save/1024)}));console.log("PAGE ERRORS",errs.slice(0,8),errs.length);
 await ctx.close();}
await b.close();})();
