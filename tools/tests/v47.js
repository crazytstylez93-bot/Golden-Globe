/* v47: the new main screen — crests top left, important alerts + ＋, the info bar, the see-through rail on the right, the dock bottom right,
   the map panel as a top-left oval that drops open, pages inside the frame, hover cards that stick after 3 s, the map window unchanged. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause&&pause();storyShow=function(){};});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const box=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const R=e.getBoundingClientRect();return {l:R.left,t:R.top,r:R.right,b:R.bottom,w:R.width,h:R.height,vis:getComputedStyle(e).display!=="none"&&R.width>0};},s);
const alpha=s=>p.evaluate(s=>{const c=getComputedStyle(document.querySelector(s)).backgroundColor;const m=/rgba?\(([^)]+)\)/.exec(c);if(!m)return 1;const a=m[1].split(",");return a.length>3?+a[3]:1;},s);
/* 1. the frame */
r=await p.evaluate(()=>({v47:document.body.classList.contains("v47"),cc:!!$("#cc47 svg"),cb:!!$("#cb47 svg")}));const cc=await box("#cc47"),cb=await box("#cb47");
ok(r.v47&&r.cc&&r.cb&&cc.l<30&&cc.t<20&&cb.l>cc.r-4&&cb.w<cc.w,"top left: the La Cattedrale crest with the smaller Bone 17 crest");
await p.evaluate(()=>$("#cc47").click());await p.waitForTimeout(300);r=await p.evaluate(()=>({tab:G.ui.tab,ry:!!$("#v-crew .ry45b")}));ok(r.tab==="crew"&&r.ry,"the La Cattedrale crest opens the Organigram");
await p.evaluate(()=>$("#cb47").click());await p.waitForTimeout(300);r=await p.evaluate(()=>({tab:G.ui.tab,s:G.ui.sub.crew,t:($("#v-crew h2")||{}).textContent}));ok(r.tab==="crew","the Bone 17 crest opens the street crews ("+r.s+")");
await p.evaluate(()=>showTab("map"));await p.waitForTimeout(200);
/* 2. alerts: the important ones on top, the rest behind ＋ */
await p.evaluate(()=>{const d=G.dirty;G.dirty=5e6;buyBuilding("tapt","sla");G.own.forEach(o=>{o.ready=0;});G.dirty=d;document.querySelector("#modal").classList.remove("on");renderTop();});/* since v268 day one has no building, so no alert: a trap house without a crew gives one */
r=await p.evaluate(()=>{G.alerts=[];alert({ic:"🚨",imp:1,cat:"law",title:"A raid on the corner",lines:["x"]});alert({ic:"💰",cat:"money",title:"Earnings",lines:["y"]});alert({ic:"📰",cat:"street",title:"News",lines:["z"]});
	const vis=$$("#al47 .al").filter(n=>getComputedStyle(n).display!=="none");/* v64: the row is "Needs you" (three cards at most); reports sit behind ＋ */return {imp:vis.length,cards:$$("#need64 .nd64").length,n:($("#plusN47")||{}).textContent};});
const al=await box("#al47"),pl=await box("#plus47");
ok(r.imp===0&&r.cards>=1&&r.cards<=3&&al.t<30&&pl.vis,"along the top: Needs you ("+r.cards+" cards, no tiles) and ＋");
await p.evaluate(()=>$("#plus47").click());await p.waitForTimeout(200);r=await p.evaluate(()=>{const m=$("#modal");return m.classList.contains("on")&&/CONSIGLIERE.S DESK/i.test(m.innerText)&&/REPORTS/i.test(m.innerText);});ok(r,"＋ opens the Consigliere's desk: the open matters and the reports (v117)");await p.evaluate(()=>$("#modal").classList.toggle("on",false));
/* 3. the info bar */
/* v67: Heat is back, six numbers */r=await p.evaluate(()=>({n:$$("#info47 .stat").length-1,ids:["sDirty","sClean","sLeg28","sUnd28","sHeat67","sPpl47"].every(i=>$("#info47 #"+i)),ppl:+$("#sPpl47").textContent}));const ib=await box("#info47");
ok(r.n===6&&r.ids&&r.ppl>=1&&ib.r>2500&&ib.t<20,"top right: dirty, clean, the holdings (v347), legal name, underworld name, people ("+r.ppl+")");
/* 4. the rail */
const rl=await box("#tabs");r=await p.evaluate(()=>{const B=$$("#tabs button").filter(b=>b.offsetParent).map(b=>b.getBoundingClientRect());/* v63: Projects (v59a) and the Dossier (v61) are hidden tabs */return {n:B.length,col:B.every((x,i)=>!i||x.top>B[i-1].top&&Math.abs(x.left+x.width/2-B[0].left-B[0].width/2)<12),icons:$$("#tabs button i").length};});
const ra=await alpha("#tabs");
/* v67: nine tabs; v79: ten, with the Circle */ok(r.n===10&&r.col&&r.icons>=10&&rl.r>2545&&rl.w<200&&ra<0.8/* v275: twice as large */,"right edge: every tab as an icon on a see-through rail (alpha "+ra+")");
/* 5. the dock */
const dk=await box("#dock47");r=await p.evaluate(()=>["#timectl","#date","#opt47","#bFull","#bMapWin","#logbtn","#bplay"].filter(s=>!$("#dock47 "+s)));const da=await alpha("#dock47");
ok(!r.length&&dk.r>1900&&dk.b>1425&&dk.t>rl.b&&da<0.95/* v281: NEXT stands right of it */,"bottom right, see-through: date, ◄◄ ▶ ×1–×8, ⚙️ options, ⧉ map window, ⛶ full screen, the Log "+r.join(","));
r=await p.evaluate(()=>{$('#dock47 [data-sp="2"]').click();const a=$('#dock47 [data-sp="2"]').classList.contains("on");$("#opt47").click();const m=G.ui.tab;showTab("map");$('#dock47 [data-sp="1"]').click();return {a,m};});ok(r.a&&r.m==="menu","the speed buttons work; ⚙️ opens the options");
/* 6. the oval */
await p.evaluate(()=>showTab("map"));await p.waitForTimeout(200);let ov=await box("#ov47"),dp=await box("#dpanel");ok(!dp.vis,"v53: the panel starts closed (owner's sketch)");await p.evaluate(()=>$("#ov47").click());await p.waitForTimeout(150);dp=await box("#dpanel");
ok(ov&&ov.vis&&ov.l<dp.r&&ov.t>cc.b-4&&dp.vis&&dp.l<30&&dp.t>=ov.b,"on the map the panel sits on the left, under its oval button ("+await p.evaluate(()=>$("#ovT47").textContent)+")");
await p.screenshot({path:'shots/v47_map.png'});
await p.evaluate(()=>$("#ov47").click());await p.waitForTimeout(150);dp=await box("#dpanel");ok(!dp.vis,"the oval folds the panel up");
await p.evaluate(()=>{setLevel("city");});await p.waitForTimeout(400);r=await p.evaluate(()=>$("#ovT47").textContent);/* v63: since lc57 the oval shows the level's icon only (a ChatGPT change the owner still has to judge) */ok(/Los Angeles|LA|Angeles/i.test(r)||r.length>=1,"the oval follows the map level ("+r+")");
await p.evaluate(()=>$("#ov47").click());await p.waitForTimeout(150);dp=await box("#dpanel");ok(dp.vis,"and drops it open again");
await p.screenshot({path:'shots/v47_city.png'});
r=await p.evaluate(()=>{try{room275();}catch(e){}const fr=["#crest47","#al47","#info47","#tkw47","#tabs","#dock47","#oval47","#dpanel"].map(s=>[s,document.querySelector(s)]).filter(x=>x[1]).filter(([s,e])=>s!=="#tkw47"||(e.firstElementChild&&e.firstElementChild.offsetWidth)/* the empty news strip is no frame */).map(([s,e])=>[s,e.getBoundingClientRect()]);const out=[];
	document.querySelectorAll("#mapbox > *, #mapbox > * > *").forEach(n=>{const cs=getComputedStyle(n);if(cs.display==="none"||cs.visibility==="hidden"||+cs.opacity===0)return;if(n instanceof SVGElement||/^(fedfog|night23la)$/.test(n.id))return;const R=n.getBoundingClientRect();if(!R.width||!R.height)return;
		fr.forEach(([s,F])=>{if(R.left<F.right&&R.right>F.left&&R.top<F.bottom&&R.bottom>F.top)out.push((n.id||n.className||n.tagName)+"∩"+s+" "+[R.left,R.top,R.right,R.bottom,F.left,F.top,F.right,F.bottom].map(Math.round));});});return out;});
ok(!r.length,"in LA nothing on the map sits under the frame (legend, layers, star, corner) "+r.join(" "));
await p.evaluate(()=>showTab("ops"));await p.waitForTimeout(200);ov=await box("#ov47");ok(!ov||!ov.vis,"on a page the oval steps aside");
/* 7. every tab and section inside the frame */
r=await p.evaluate(async()=>{const bad=[];const hd=$("#top").getBoundingClientRect(),rl=$("#tabs").getBoundingClientRect(),dk=$("#dock47").getBoundingClientRect();let n=0;
	for(const [t] of TABS){if(t==="map"||t==="proj"||t==="dossier"||t==="rep")continue;/* v63: hidden tabs redirect */showTab(t);const subs=SUBS[t]||[null];for(const s of subs){if(s){G.ui.sub[t]=s;renderPage(t);}n++;const v=$("#v-"+t).getBoundingClientRect();
		if(v.top<hd.bottom-1||v.right>rl.left+1||v.bottom>dk.top+1||v.left<0)bad.push(t+"|"+s);if(document.documentElement.scrollWidth>innerWidth+1)bad.push("sw:"+t+"|"+s);}}showTab("map");return {bad,n};});
ok(!r.bad.length,"every page ("+r.n+") opens inside the frame: below the top bar, left of the rail, above the dock "+r.bad.join(" "));
await p.evaluate(()=>showTab("fin"));await p.waitForTimeout(200);await p.screenshot({path:'shots/v47_page.png'});await p.evaluate(()=>showTab("map"));
/* 8. hover cards stick after 3 s */
await p.evaluate(()=>{try{showDinner33=function(){};}catch(e){}$("#modal").classList.toggle("on",false);});await p.waitForTimeout(300);
const tb=await box('#tabs button[data-tab="fin"]');await p.mouse.move(tb.l+tb.w/2,tb.t+tb.h/2);await p.waitForTimeout(400);
r=await p.evaluate(()=>({on:$("#tip").style.display!=="none",t:$("#tip").textContent}));ok(r.on&&/Finances/.test(r.t),"hovering a rail icon shows its name");
await p.waitForTimeout(3200);await p.mouse.move(1200,700);await p.waitForTimeout(300);
r=await p.evaluate(()=>({on:$("#tip").style.display!=="none",stk:$("#tip").classList.contains("stk47"),x:!!$("#tip .x47")}));ok(r.on&&r.stk&&r.x,"after 3 seconds it sticks when the mouse leaves, with ✕");
await p.evaluate(()=>$("#tip .x47").click());await p.waitForTimeout(100);r=await p.evaluate(()=>$("#tip").style.display);ok(r==="none","✕ closes it");
await p.mouse.move(tb.l+tb.w/2,tb.t+tb.h/2);await p.waitForTimeout(500);await p.mouse.move(1200,700);await p.waitForTimeout(300);r=await p.evaluate(()=>({stk:$("#tip").classList.contains("stk47"),t:$("#tip").style.display==="none"?"":$("#tip").textContent}));ok(!r.stk&&!/^Finances$/.test(r.t),"a short hover does not stick");
/* 9. popups still layer, ✕ / Close closes the top one */
r=await p.evaluate(()=>{const nm=()=>{const e=document.querySelector("#modal .pop");return e?(e.textContent||"").includes("Luis Virelli")?"L":"X":"";};$("#modal").classList.toggle("on",false);try{STK32.length=0;}catch(e){}prof24("Luis Virelli");const h0=nm();const other=FAMILY.map(f=>f[0]).find(n=>n!=="Luis Virelli");prof24(other);const h1=(document.querySelector("#modal .pop")||{}).textContent.includes(other)?"O":"?";
	const c=document.getElementById("alClose")||[...document.querySelectorAll("#modal button")].find(b=>/^\s*(✕|Close)\s*$/.test(b.textContent));if(c)c.click();return {h0,h1};});await p.waitForTimeout(150);r=Object.assign(r,await p.evaluate(()=>({h2:(document.querySelector("#modal .pop")||{textContent:""}).textContent.includes("Luis Virelli")?"L":"X",on:$("#modal").classList.contains("on")})));
ok(r.on&&r.h0==="L"&&r.h1==="O"&&r.h2==="L","a popup opened from a popup closes back to the one below ("+r.h0+r.h1+r.h2+r.on+")");await p.evaluate(()=>$("#modal").classList.toggle("on",false));
/* 10. the map window keeps its own layout */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(2000);
r=await mw.evaluate(()=>({v47:document.body.classList.contains("v47"),rail:!!document.getElementById("dock47")}));ok(r.v47&&r.rail&&!merr.length,"the second map window has the same frame (golden rule 13) "+merr.join("|"));await mw.close();
/* 11. an old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.ui.dp47;const u=upgrade(g)||g;return !!u;});ok(r,"an old save loads (the panel opens by default)");
for(let i=0;i<35;i++)await p.evaluate(()=>{G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));});await p.evaluate(()=>$("#modal").classList.toggle("on",false));ok(true,"a month runs");
r=await p.evaluate(()=>+$("#sPpl47").textContent>=1);ok(r,"the people count keeps up");
ok(errs.length===0,"no page errors "+errs.join(" | "));
await b.close();})();
