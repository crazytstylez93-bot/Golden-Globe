/* The pacing run (v137, Session 77). A scripted player plays YEARS game years on a fixed seed and the run is measured:
   money, what the game asks of the player, quiet stretches, and the day every Path step and chapter is reached.
   PLAYER=idle   answers what the game asks and does nothing else (what the world does by itself)
   PLAYER=path   also works the open steps of the Path with the game's own actions and honest money (no top-ups)
   Usage (from tools/tests):  PLAYER=path YEARS=3 SEED=GG-pace1 OUT=<file.json> node pace.js
   It is a measurement, not a pass / fail test: it prints a table and writes the full record to OUT. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PLAYER=process.env.PLAYER||"idle",YEARS=+(process.env.YEARS||3),SEED=process.env.SEED||"GG-pace1",PICK=process.env.PICK||"first";
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));
await p.goto('file://'+(process.env.FILE||path.resolve(__dirname,'../../GOLDEN_GLOBE.html')));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.addScriptTag({path:path.join(__dirname,'pace_bot.js')});
await p.evaluate(([seed,player,pick])=>paceStart(seed,player,pick),[SEED,PLAYER,PICK]);
if(process.env.PRE)await p.evaluate(x=>{(0,eval)(x);},process.env.PRE);   // PRE='<js>': run once after the start (a probe for a debugging run)
const months=YEARS*12;let rec=null;
for(let m=0;m<months;m++){rec=await p.evaluate(()=>paceMonth()).catch(e=>({error:e.message.slice(0,300)}));if(rec.error){console.log("ERROR in month "+(m+1)+": "+rec.error);break;}
	if(!process.env.QUIET)console.log(rec.line);}
const all=await p.evaluate(()=>paceReport());
if(process.env.DBG)console.log("DBG: "+await p.evaluate(x=>{try{const v=eval(x);return typeof v==="string"?v:JSON.stringify(v,(k,v)=>typeof v==="function"?"ƒ":v);}catch(e){return "THROW "+e.message;}},process.env.DBG));
if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(all,null,1));
console.log("\n"+all.summary.join("\n"));
console.log([...new Set(errs)].slice(0,10).join("\n")||"no page errors");await b.close();})();
