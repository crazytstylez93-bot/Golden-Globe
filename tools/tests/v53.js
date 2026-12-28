/* v53: the map zooms through its levels (world → continent → country → state → LA → districts and back), the world panel (owner's sketch: closed,
   Reputation · Favourites · Continents · Filters as folds), the number card on reputation (hover + full breakdown, the golden rule), the ledger,
   the family tree (zoom buttons, the royal Virelli look), the map window, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}});
await p.waitForTimeout(300);const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. the world panel */
r=await p.evaluate(()=>({dp:G.ui.dp47,lvl:G.ui.level,lad:!!$("#lad53"),gap:$("#ov47").getBoundingClientRect().top-$("#crest47").getBoundingClientRect().bottom}));
ok(r.lvl==="city"/* v281: a new game starts on Los Angeles */,"the game opens on Los Angeles");ok(r.lad,"the level ladder is on the map");ok(r.gap>=10,"a gap between the crests and the oval ("+Math.round(r.gap)+" px)");
await p.evaluate(()=>{setLevel("world");G.ui.dp47=1;fold47();renderPanel();});await p.waitForTimeout(200);
r=await p.evaluate(()=>{const F=[...$$("#dpanel .fo53")];return {keys:F.map(f=>f.querySelector(".fh53").textContent.trim().replace(/\s+/g," ").slice(0,16)),open:F.map(f=>f.classList.contains("on")?1:0)};});
console.log(JSON.stringify(r));ok(r.keys.length>=4,"four folds: "+r.keys.join(" · "));ok(r.open[2]===0&&r.open[3]===0,"Continents and Filters start closed");
await p.evaluate(()=>{$$("#dpanel .fo53:not(.on) .fh53").forEach(h=>h.click());});await p.waitForTimeout(200);
r=await p.evaluate(()=>({cont:$$("#dpanel [data-zc53]").length,filt:!!$("#dpanel .fo53 .fb28"),mem:JSON.stringify(G.ui.fo53).length>2}));
ok(r.cont>=6,"continent rows ("+r.cont+")");ok(r.filt,"the filters sit in their fold");ok(r.mem,"the folds are remembered");
await p.screenshot({path:'shots/v53_panel.png'});await p.evaluate(()=>{G.ui.dp47=0;fold47();});
/* 2. zoom through the levels */
const step=async(n)=>{for(let i=0;i<n;i++){const q=await p.evaluate(()=>{const L=T53[G.ui.level]||[];
	const els=L.length?[...document.querySelectorAll(L.map(x=>'#map2 '+x).join(','))].filter(e=>!e.classList.contains('lock')&&!e.classList.contains('oth')):[];
	const pick=G.ui.level==='world'?null:G.ui.level==='cont'?els.find(e=>e.dataset.n==='United States of America'):G.ui.level==='usa'?els.find(e=>e.dataset.s==='California'):G.ui.level==='state'?els.find(e=>e.classList.contains('la')):els[0];
	if(!pick)return null;const r=pick.getBoundingClientRect();if(G.ui.level==='usa'){const P=[];for(let fy=.3;fy<.8;fy+=.05)for(let fx=.2;fx<.8;fx+=.05){const x=r.left+r.width*fx,y=r.top+r.height*fy;if(target53(x,y)===pick)P.push([x,y]);}if(P.length)return P.sort((a,b)=>b[0]-a[0])[Math.floor(P.length/3)];}return [r.left+r.width/2,r.top+r.height/2];});if(q)await p.mouse.move(q[0],q[1]);await p.mouse.wheel(0,-100);await p.waitForTimeout(450);seen.add(await p.evaluate(()=>G.ui.level));}}; /* v237: the level is read after every turn of the wheel — a level passed between two readings was missed */
const us=await p.evaluate(()=>{const e=[...document.querySelectorAll('#map2 .w21[data-c="na"]')].find(x=>/United States/.test(x.dataset.n||""));const r=e.getBoundingClientRect();
	for(let fy=.5;fy<.9;fy+=.05)for(let fx=.4;fx<.8;fx+=.05){const x=r.left+r.width*fx,y=r.top+r.height*fy;if(target53(x,y))return [x,y];}return [r.left+r.width*.6,r.top+r.height*.6];});
await p.evaluate(()=>{const e=document.querySelector('#rc112');if(e)e.remove();});/* v112: the story card of a new game lies over the map until it is closed */await p.mouse.move(us[0],us[1]);const seen=new Set();for(let i=0;i<10;i++){await p.mouse.wheel(0,-100);await p.waitForTimeout(450);seen.add(await p.evaluate(()=>G.ui.level));}
for(let k=0;k<4;k++){await step(8);seen.add(await p.evaluate(()=>G.ui.level));}
r=await p.evaluate(()=>({lvl:G.ui.level,rung:rung53()}));console.log([...seen].join(" → "),JSON.stringify(r));
ok(seen.has("cont")&&(seen.has("usa")||seen.has("ctry"))&&seen.has("state")&&seen.has("city"),"the wheel drills world → continent → country → state → city");ok(r.rung===5,"and on into the districts (rung "+r.rung+")");
await p.screenshot({path:'shots/v53_district.png'});
for(let i=0;i<70;i++){await p.mouse.wheel(0,100);await p.waitForTimeout(300);if(await p.evaluate(()=>G.ui.level==="world"))break;}
ok(await p.evaluate(()=>G.ui.level==="world"),"zooming out climbs back to the world");
/* 3. a locked place: the seal */
await p.waitForTimeout(500);
/* v136: the map glides back after the zoom-out — measure Germany only when it stands still (two equal readings), or the wheel lands on the sea */
const at53=()=>p.evaluate(()=>{const f=document.querySelector('#map2 .w21[data-n="Germany"]');const r=f.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});
let de=await at53();for(let i=0;i<40;i++){await p.waitForTimeout(150);const d2=await at53();const still=Math.abs(d2[0]-de[0])<.5&&Math.abs(d2[1]-de[1])<.5;de=d2;if(still)break;}
/* v136: the seal is looked for after every turn of the wheel — the map bounces back at the lock, the mouse then stands over the sea or a neighbour and v104's hover rule takes the seal away again (the same on every file since v104) */
let seen53=false;for(let i=0;i<6;i++){await p.mouse.move(de[0],de[1]);await p.mouse.wheel(0,-100);await p.waitForTimeout(120);seen53=seen53||await p.evaluate(()=>!!$("#seal53.on"));}
r=await p.evaluate(()=>({lvl:G.ui.level}));r.seal=seen53;ok(r.lvl==="world"&&r.seal,"a locked continent shows the seal and does not open "+JSON.stringify(r));
/* 4. the number card and the ledger */
await p.evaluate(()=>{for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");repAdd33("L",5);G.rep23.U+=12;renderTop();});
const bx=await p.evaluate(()=>{const e=$("#sLeg28").closest(".stat");const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});
await p.mouse.move(bx[0],bx[1]);await p.waitForTimeout(400);r=await p.evaluate(()=>{const c=$("#hc53");return {on:!!c&&getComputedStyle(c).display!=="none"&&c.textContent.length>40,sp:!!(c&&c.querySelector("svg"))};});
ok(r.on,"hovering Legal shows the number card");ok(r.sp,"with the 12-month line");await p.screenshot({path:'shots/v53_card.png',clip:{x:1300,y:0,width:1260,height:760}});
await p.mouse.click(bx[0],bx[1]);await p.waitForTimeout(300);r=await p.evaluate(()=>({pop:!!$("#modal.on .pop.r53"),rows:$$("#modal .tb53 tbody tr,#modal .lr115").length,tabs:$$("#modal [data-tb53]").length}));
ok(r.pop&&r.rows>0&&r.tabs>=3,"a click opens the full breakdown ("+r.rows+" rows, "+r.tabs+" tabs)");
r=await p.evaluate(()=>({n:G.v53.rl.length,lab:[...new Set(G.v53.rl.map(x=>x[3]))]}));ok(r.n>0,"the ledger records every change ("+r.lab.slice(0,5).join(", ")+")");
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 5. the family tree */
await p.evaluate(()=>manage("crew","Family"));await p.waitForTimeout(500);
r=await p.evaluate(()=>{const z0=($(".zp53")||{}).textContent;const B=[...$$(".zb53 button")];const plus=B.find(x=>/＋|\+/.test(x.textContent));if(plus)plus.click();return {fy:$$(".fy53").length,crest:!!$(".fy53 .tr53"),z0,z1:($(".zp53")||{}).textContent,btn:B.length};});
ok(r.fy===1&&r.crest,"the family tree has the royal frame and the tree crest");ok(r.btn>=4&&r.z0!==r.z1,"zoom buttons work ("+r.z0+" → "+r.z1+")");
await p.screenshot({path:'shots/v53_tree.png'});
/* 6. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));
await mw.waitForTimeout(2500);r=await mw.evaluate(()=>({lad:!!document.querySelector("#lad53"),lvl:G.ui.level})).catch(e=>({e:e.message}));ok(!merr.length,"the map window opens without errors "+JSON.stringify(r)+" "+merr.slice(0,2).join(" | "));await mw.close();
/* 7. an old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));g.v53=undefined;g.ui.fo53=undefined;g.ui.dp53=undefined;const u=upgrade(g)||g;return {v:!!u.v53&&Array.isArray(u.v53.rl),fo:!!u.ui.fo53};});
ok(r.v&&r.fo,"an old save without v53 upgrades by itself");
ok(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,5).join(" | "):""));await b.close();})();
