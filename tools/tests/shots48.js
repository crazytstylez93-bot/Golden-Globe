/* screenshots of chosen pages: PAGES="ops|Distribution,crew|Who We Know" node shots48.js */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();document.querySelector("#modal").classList.toggle("on",false);pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}G.dirty=5e6;});
for(const pg of (process.env.PAGES||"").split(",").filter(Boolean)){const [t,s]=pg.split("|");await p.evaluate(([t,s])=>{if(s)manage(t,s);else showTab(t);document.querySelector("#modal").classList.toggle("on",false);},[t,s]);await p.waitForTimeout(400);
	if(process.env.SCROLL)await p.evaluate(([t,y])=>{document.querySelector("#v-"+t).scrollTop=+y;},[t,process.env.SCROLL]);await p.waitForTimeout(150);
	await p.screenshot({path:'shots/v48_'+pg.replace(/[^a-z0-9]+/gi,"_")+'.png'});}
console.log("errors",errs.length);await b.close();})();
