// focus119 (Session 109): the FOCUS chips of v119 are seen in the district's panel — measured, not counted.
// 1. Los Angeles: the chips stand under the district card, visible, once; another district changes them.
// 2. a painted city; 3. the map window; 4. no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();
let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();});
const see=`(()=>{const a=document.querySelectorAll('#dpanel .fb119'),e=a[0];if(!e)return {n:0};const r=e.getClientRects()[0],c=document.querySelector('#dpanel .dc106');return {n:a.length,t:e.textContent,vis:!!r&&r.height>10&&r.width>50,chips:e.querySelectorAll('.fc119').length,under:!c||!!(c.compareDocumentPosition(e)&2)/* v307: the focus stands above the card */};})()`;
let r=await p.evaluate(see=>{showTab("map");setLevel("city");G.ui.dp47=1;fold47();selectDistrict("sla",true);renderPanel();renderPanel();const a=eval(see);selectDistrict("dtla",true);renderPanel();return {a,b:eval(see)};},see);
T(r.a.n===1&&r.a.vis&&r.a.chips>0&&r.a.under,"Los Angeles: the chips are seen once, under the district card "+JSON.stringify(r.a));
T(r.b.n===1&&r.b.vis&&r.b.t!==r.a.t,"another district shows its own focus "+JSON.stringify(r.b));
r=await p.evaluate(see=>{enterSD55("mor_guido");renderPanel();return eval(see);},see);
T(r.n===1&&r.vis&&r.chips>0,"a painted city: the chips are seen "+JSON.stringify(r));
const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await w.waitForFunction(()=>typeof G!=='undefined'&&G);await w.waitForTimeout(1500);
r=await w.evaluate(see=>{setLevel("city");selectDistrict("sla",true);renderPanel();return eval(see);},see);
T(r.n===1&&r.vis&&r.chips>0,"the map window: the chips are seen "+JSON.stringify(r));
T(!errs.length,"no page errors "+errs.join(" | "));
console.log("focus119: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
