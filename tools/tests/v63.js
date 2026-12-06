/* v63: clean-up — the ladder stamp shows once for a catch-up (not on every redraw), the upgrade grade is back on the compact Estate boxes,
   the chapter popup opens from Missions › The Path. No new state. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};G.cash+=5e7;G.dirty+=2e7;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. six ladder steps already met: one redraw passes them all and stamps once */
r=await p.evaluate(()=>{renderTop();const l0=G.lad||0,keep=[];let made=0;const _c=celebrate;celebrate=function(w){made++;return _c.apply(this,arguments);};
	for(let i=l0;i<l0+6&&LSTEPS[i];i++){keep.push([i,LSTEPS[i].g[1]]);LSTEPS[i].g[1]=()=>[1,1];}
	pay59=function(){};renderTop();const l1=G.lad,st=document.querySelectorAll(".stamp").length;renderTop();renderTop();const made2=made;
	keep.forEach(([i,f])=>LSTEPS[i].g[1]=f);celebrate=_c;$("#modal").classList.remove("on");return {l0,l1,made,made2,st,paid:G.v59.paid};});
console.log(JSON.stringify(r));ok(r.l1-r.l0===6&&r.paid===r.l1,"six met steps pass in one redraw and the Path pays each ("+r.l0+" → "+r.l1+")");ok(r.made===1&&r.st===1&&r.made2===1,"one stamp for the whole catch-up; later redraws stamp nothing");
await p.waitForTimeout(1700);r=await p.evaluate(()=>document.querySelectorAll(".stamp").length);ok(r===0,"the stamp is gone after 1.5 s");
/* 2. the upgrade grade on the compact Estate box */
r=await p.evaluate(()=>{const d=DISTRICTS.find(x=>GEO.dist[x.id]&&x.id!=="sla"),S=SPECS.find(s=>s.k==="trap"&&specFits(s,d)[0]);buyBuilding(S.id,d.id);const t=G.own.find(o=>o.k==="trap"&&o.id!=="own_h24");t.ready=0;
	manage("ops","Trap Houses");const before=$$("#v-ops .lcestslot .st63").length;buy38(t.id,"walls");manage("ops","Trap Houses");const busy=$$("#v-ops .lcestslot .st63").map(x=>x.textContent).join("");
	for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}for(let k=0;k<12&&grade38(t)<1;k++){G.cash+=1e6;UPG38[t.k].forEach(u=>{try{buy38(t.id,u.id);}catch(e){}});for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}}
	$("#modal").classList.remove("on");manage("ops","Trap Houses");const s=$("#v-ops .lcestslot[data-lcestid='"+t.id+"'] .st63");const o={before,busy,g:grade38(t),star:s?s.textContent:"",w:document.documentElement.scrollWidth};
	if(s){s.click();o.win=$("#modal").classList.contains("on")&&/pgrade|⬆/.test($("#modal").textContent);}return o;});
console.log(JSON.stringify(r));ok(r.before===0&&/🔨/.test(r.busy),"no star on a plain house; 🔨 while the work runs");ok(r.g>=1&&r.star.includes("★".repeat(r.g)),"the box shows the grade ("+r.star+")");ok(r.win,"a click on the star opens the upgrade window");ok(r.w<=2560,"no sideways scroll ("+r.w+")");
await p.screenshot({path:'shots/v63_estate_star.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 3. the chapter popup from Missions › The Path */
/* v79: Chapters is a sub-tab of Missions, a road of six seals; the chapter popup opens from the Path card and from code */
r=await p.evaluate(()=>{manage("dossier","Chapters");const c=$$("#v-missions [data-ch79]").filter(x=>x.offsetParent);if(!c.length)return {n:0};chapPop43c(0);const m=$("#modal");return {n:c.length,tab:G.ui.tab,pop:m.classList.contains("on")&&!!m.querySelector(".ch78p"),boxes:m.querySelectorAll(".cs43c").length};});
console.log(JSON.stringify(r));ok(r.n>=5&&r.tab==="missions"&&r.pop&&r.boxes>=3,"Chapters sit in Missions and a click opens the chapter popup ("+r.boxes+" steps)");
await p.screenshot({path:'shots/v63_chapter.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 4. the old Street links still land on The Flow */
r=await p.evaluate(()=>["Street","Street Lines","The Flow"].map(s=>{G.ui.sub.ops="Catalogue";manage("ops",s);return G.ui.sub.ops+"|"+!!$("#v-ops .fl37");}));ok(r.every(x=>x==="The Flow|true"),"old Street links open The Flow ("+r.join(", ")+")");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
