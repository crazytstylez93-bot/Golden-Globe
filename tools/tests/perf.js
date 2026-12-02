const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const t0=Date.now();await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);const open=Date.now()-t0;
const r=await p.evaluate(()=>{pause();storyShow=function(){};G.cash+=1e7;const a=performance.now();for(let i=0;i<120;i++){G.t+=1;dayTick(Math.floor(G.t));}return (performance.now()-a)/120;});
console.log('open ms',open,'ms/day',r.toFixed(2),errs);await b.close();})();
