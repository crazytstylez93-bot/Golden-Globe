/* v48: the Old-World Heraldic look in every tab — parchment pages, the dark Underworld, readable text everywhere,
   nothing overlapping on any tab or section (overlap48.js, plain and rich game), the board legend clear of the cards,
   toasts in the bottom strip, the map window untouched. */
const {chromium}=require('playwright');const {execSync}=require('child_process');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. the class */
r=await p.evaluate(()=>document.body.classList.contains("v48"));ok(r,"body has v48 in the main window");
/* 2. parchment pages, Underworld dark */
const lum=c=>{const m=/rgba?\(([^)]+)\)/.exec(c);if(!m)return -1;const a=m[1].split(",").map(Number);return (.2126*a[0]+.7152*a[1]+.0722*a[2])/255;};
/* v63: golden rule 11 (Session 22) superseded the parchment: every tab wears the dark Underworld look; Projects and the Dossier are hidden tabs */
for(const t of ["fin","ops","logistics","rep","missions","crew","codex","under"]){
	const c=await p.evaluate(t=>{showTab(t);$("#modal").classList.toggle("on",false);const v=$("#v-"+t);if(!v)return "";const cs=getComputedStyle(v);const st=(cs.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).filter(x=>{const a=x.slice(x.indexOf("(")+1,-1).split(",");return a.length<4||+a[3]>.5;});return st.length?st[st.length-1]:cs.backgroundColor;},t);const L=lum(c);
	if(t==="under")ok(L>=0&&L<.25&&c!=="rgba(0, 0, 0, 0)","Underworld stays dark ("+c+")");else ok(L>=0&&L<.25,t+" wears the dark Underworld look ("+c+")");}
/* 3. the h2 ribbon and the gold frame */
r=await p.evaluate(()=>{showTab("fin");const h=$("#v-fin h2");const cs=getComputedStyle(h);return cs.backgroundImage!=="none"||cs.backgroundColor!=="rgba(0, 0, 0, 0)";});ok(r,"page titles sit on a ribbon");
/* 4. the Connections Board: legend below the last card, title inside the board */
/* v82: the board of one cartel beside the cartel list; the legend is a line of its own under the drawing */
r=await p.evaluate(()=>{manage("under","Connections Board");const s=$("#v-under .bd82 svg");if(!s)return null;const tx=[...s.querySelectorAll("text")];const leg=[...$("#v-under").querySelectorAll("*")].find(e=>!e.children.length&&/answers to/.test(e.textContent)),ttl=tx.find(t=>/WHO ANSWERS/.test(t.textContent));
	const cards=[...s.querySelectorAll("g")].map(g=>g.getBoundingClientRect()).filter(R=>R.height>0);const low=Math.max(...cards.map(R=>R.bottom));const L=leg.getBoundingClientRect(),T=ttl.getBoundingClientRect(),S=s.getBoundingClientRect();
	return {legTop:L.top,low,tBot:T.bottom,sBot:S.bottom};});
ok(r&&(!r.legTop/* v280: the legend is folded */||r.legTop>=r.low-1),"the board legend sits below the last card "+JSON.stringify(r));ok(r&&r.tBot<=r.sBot+1,"the board title stays inside the board");
/* 5. toasts in the bottom strip, clear of the page and the dock */
r=await p.evaluate(()=>{showTab("fin");toast("A very long toast message to check that it wraps to two lines at most and never runs over the page above it or the dock on its right");const T=$("#toast").getBoundingClientRect(),P=$("#v-fin").getBoundingClientRect(),D=$("#dock47").getBoundingClientRect();return {t:T.top,pb:P.bottom,r:T.right,dl:D.left};});
ok(r.r<=r.dl/* v281: large text, up to four lines, beside the clock */,"toasts stand left of the clock "+JSON.stringify(r));
/* 6. the money float reads as a pill */
r=await p.evaluate(()=>{const f=document.createElement("div");f.className="mfloat up";f.textContent="+$1";document.body.appendChild(f);const c=getComputedStyle(f).backgroundColor;f.remove();return c;});ok(lum(r)>=0&&lum(r)<.2,"the money float has a dark pill ("+r+")");
/* 7. the map window keeps its old look */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G).catch(()=>{});await mw.waitForTimeout(800);
r=await mw.evaluate(()=>document.body.classList.contains("v48"));ok(!r,"the map window has no v48 class");await mw.close();
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();
/* 8. every tab and section: no overlaps (plain and rich), contrast only on the two known spots */
const run=(cmd,env)=>{try{return execSync(cmd,{cwd:__dirname,env:Object.assign({},process.env,env||{}),timeout:600000}).toString();}catch(e){return (e.stdout||"").toString()+"ERR";}};
let o;if(process.env.FAST){console.log("(FAST: audits skipped)");return;}
o=run("node overlap48.js");ok(/with problems 0/.test(o)&&/errors 0/.test(o),"no overlaps on any tab or section — "+(o.split("\n")[0]||""));
o=run("node overlap48.js",{RICH:"1"});ok(/with problems 0/.test(o)&&/errors 0/.test(o),"no overlaps in a richer game — "+(o.split("\n")[0]||""));
o=run("node audit48.js",{N:"20"});const lowN=+((/LOW CONTRAST (\d+)/.exec(o)||[])[1]);const bad=o.split("\n").filter(l=>/^\d+ [\d.]+ /.test(l)&&!/st46s|no45b|div\.r62|div\.bn59a|td\.(bad62|ok62|g62)|div\.opl26|i < div\.th85|i < div\.gkh|i < button\.so107|b < div\.at81|span\.e237/.test(l));
/* v63: the known spots are not real: the ring's text sits on its dark inner disc (r62), an emoji on a banner (bn59a), the faint "—" of an empty ledger cell (td.*62), a label whose "background" is a 2 px rule (opl26); v133b: an emoji or a colour dot is not text (th85, gkh, so107), the ✝ of the Mass card (at81) */
ok(bad.length===0,"low contrast only on the known spots ("+lowN+")"+(bad.length?" "+bad.join(" / "):""));
})();
