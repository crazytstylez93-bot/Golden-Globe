/* v64: the calm main screen — "Needs you" (at most three cards + ＋, urgent first, GO, later), the ＋ popup (needs, then reports),
   the monthly briefing on the 1st (one popup: net, three number cards, needs with GO, a rival line, the ledger fold; no ledger popup),
   "show it every 1st", a heavy alert load, old saves, the map window. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};pay59=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};if(typeof showFeast35!=='undefined')showFeast35=function(){};G.cash+=5e6;G.dirty+=2e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const row=()=>p.evaluate(()=>{renderTop();const R=x=>x.getBoundingClientRect();const C=$$("#need64 .nd64").filter(x=>x.offsetWidth)/* v275: what does not fit is hidden and counted by the ＋ */,T=$$("#alerts .al").filter(x=>x.offsetParent),al=R($("#al47")),pl=R($("#plus47")),info=R($("#info47"));
	return {cards:C.length,titles:C.map(c=>c.getAttribute("aria-label")||""),tiles:T.length,plus:$("#plusN47").textContent,plusVis:!!$("#plus47").offsetParent,right:Math.round(pl.right),info:Math.round(info.left),cut:C.some(c=>R(c).right>pl.left+1||R(c).width<30),needs:needs64().length,ids:needs64().map(x=>x.id),max:V64.max};});
/* 1. a new game: state, one calm row */
r=await p.evaluate(()=>({v:!!G.v64&&Array.isArray(G.v64.hist)&&!!G.v64.snz,tut:!!TUTOR["main|Needs you"]}));ok(r.v&&r.tut,"G.v64 and the tutorial text");
r=await row();console.log(JSON.stringify(r));ok(r.cards>=0&&r.cards<=6&&r.tiles===0&&r.plusVis,"a new game: "+r.cards+" Needs-you card(s), no alert tiles, ＋ ("+r.titles.join(" · ")+")");
ok(!r.ids.some(x=>x.startsWith("path:")),"v98: the Path step is not repeated as a need (it is the seal)");
/* 2. urgent first: a raid warning, a missed loan, a debt, a council request */
r=await p.evaluate(()=>{const d=DISTRICTS.find(x=>GEO.dist[x.id]&&x.id!=="sla"),S=SPECS.find(s=>s.k==="trap"&&specFits(s,d)[0]);buyBuilding(S.id,d.id);const t=G.own.find(o=>o.k==="trap"&&o.id!=="own_h24");t.ready=0;const f=Object.keys(FAC).find(f=>f!=="bone17"&&f!=="catt")||Object.keys(FAC)[1];
	G.threats=(G.threats||[]);G.threats.push({id:"t999",f,dist:t.dist,own:t.id,strike:G.t+4,made:G.t});G.ln24.loans.push({id:"lnX",k:"gang",gang:f,p:5000,rate:.1,left:6,pay:0,day:0,miss:1});
	dl24().deals.push({id:"dX",sup:f,owed:12000,due:Math.floor(G.t)+2,miss:0,st:"x64"});G.req20=G.req20||[];G.req20.push({id:"rqX",d:"x",k:Object.keys(RQ_KIND)[0],n:"A favour for the parish",day:Math.floor(G.t),exp:Math.floor(G.t)+10,st:"open"});
	for(let i=0;i<40;i++)alert({ic:"📰",imp:i%2,cat:"ops",title:"Report "+i,lines:["line"]});NC64.k="";return needs64().map(x=>x.id);});
/* v117 (Session 61) supersedes the order: the ones that pause the game first (a debt due within 3 days), then the important, then the ones that can wait */
{const c=await p.evaluate(()=>needs64().map(x=>x.c117));ok(r[0]==="debt:dX"&&r.includes("thr:t999")&&r.includes("loan:lnX")&&r.includes("rq:rqX")&&c.every((x,i)=>i===0||"pin".indexOf(c[i-1])<="pin".indexOf(x)),"urgent first (v117: pause · important · can wait): "+r.slice(0,5).join(", ")+" ["+c.join("")+"]");}
r=await row();console.log(JSON.stringify(r));ok(r.cards>=3&&r.cards<=Math.min(r.max,r.needs)&&r.tiles===0,"a heavy alert load (40 reports, 20 red): at most "+r.max+" squares (v98) and no tiles");{const dk=await p.evaluate(()=>Object.keys(G.v117.desk).length),n=r.needs-r.cards+dk;ok(String(r.plus)===(n>99?"99+":String(n)),"＋ counts the needs beyond the row and what waits on the desk (v117; reports live in the Log): "+r.plus+" = "+(r.needs-r.cards)+" + "+dk);}ok(!r.cut&&r.right<r.info,"the row fits: cards whole, clear of the money bar ("+r.right+" < "+r.info+")");
await p.screenshot({path:'shots/v64_row.png',clip:{x:0,y:0,width:2560,height:260}});
/* 3. GO and later */
r=await p.evaluate(async()=>{const q=k=>document.querySelector(`#need64 .nd64[data-k117="${k}"]`);showTab("fin");q("thr:t999").click();await new Promise(r=>setTimeout(r,900));const a={tab:G.ui.tab,lvl:G.ui.level,pop:!!document.querySelector("#modal.on .bf39b")};$("#modal").classList.remove("on");STK32.length=0;
	q("loan:lnX").click();await new Promise(r=>setTimeout(r,900));a.t2=G.ui.tab;a.s2=G.ui.sub.fin;
	const n0=needs64().length;q("loan:lnX").dispatchEvent(new MouseEvent("contextmenu",{bubbles:true,cancelable:true}));a.n=[n0,needs64().length];a.snz=G.v64.snz["loan:lnX"]-Math.floor(G.t);a.top=needs64().slice(0,3).map(x=>x.id);return a;});
console.log(JSON.stringify(r));ok(r.pop,"GO on the raid warning opens the building's file (v117: the place to put guards)");ok(r.t2==="fin"&&/Loans/.test(r.s2),"GO on the loan opens Finances › Loans & Investments");ok(r.n[1]===r.n[0]-1&&r.snz===7&&!r.top.includes("loan:lnX"),"right click: later for 7 days, the next need moves up");
/* 4. the ＋ popup */
/* v117: ＋ is the Consigliere's desk: the needs beyond the row as folders, the reports in a fold */
r=await p.evaluate(()=>{$("#plus47").click();const m=$("#modal");const o={on:m.classList.contains("on"),who:who32(),needs:m.querySelectorAll(".fd117").length,reps:m.querySelectorAll("[data-ar117]").length,w:document.documentElement.scrollWidth,fits:m.querySelector(".pop").getBoundingClientRect().bottom<=innerHeight};
	m.querySelector("details.rp117d").open=true;m.querySelector("[data-ar117]").click();o.al=!!m.querySelector(".alpop");back110();return o;});
await p.waitForTimeout(200);r.back=await p.evaluate(()=>who32());
console.log(JSON.stringify(r));ok(r.on&&r.who==="desk117"&&r.needs>=1&&r.reps>=20,"＋ opens the desk ("+r.needs+" folders, "+r.reps+" reports)");ok(r.al&&r.back==="desk117","a report opens on top; ◀ BACK brings the list back (v110)");ok(r.w<=2560&&r.fits,"the popup fits the screen");
await p.evaluate(()=>{$("#modal .rp117d").open=false;});await p.screenshot({path:'shots/v64_more.png'});await p.evaluate(()=>{$("#alClose").click();$("#modal").classList.remove("on");});
/* 5. the 1st: one calm popup */
r=await p.evaluate(()=>{let k=0,opened=0;const _b=brief64;while(dateOf(Math.floor(G.t)+1).d!==1&&k++<40){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}STK32.length=0;
	/* a child whose dice wait never takes the briefing's place */{const k=Object.values(G.fam22.p).find(q=>q.dd==null);if(k){delete G.v44.tr[k.n];roll44(k.n);G.v44.pend=[k.n];}}G.threats.forEach(t=>{t.done=0;t.strike=G.t+6;});G.t+=1;dayTick(Math.floor(G.t));const m=$("#modal"),H=G.v64.hist[G.v64.hist.length-1],E=G.v36.led[G.v36.led.length-1],sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
	return {on:m.classList.contains("on"),who:who32(),stack:STK32.length,pend:G.v36.pend,old:!!m.querySelector(".brief13"),p62:!!m.querySelector(".pop.p62.b64"),kick:m.querySelector(".hd62 .k62").textContent,net:m.querySelector(".net64 b").textContent,cards:m.querySelectorAll(".nc64").length,needs:m.querySelectorAll(".sec64 [data-g64].li62").length,go:m.querySelectorAll(".sec64 .btn62[data-g64]").length,rival:m.querySelector(".rv64").textContent.trim().length>10,fold:!!m.querySelector("details.fd64"),cols:m.querySelectorAll(".fd64 .cc64").length,
		hist:G.v64.hist.length,match:H.net===Object.values(acc36(E)).reduce((s,a)=>s+a.i.reduce((x,y)=>x+y[1],0)-a.o.reduce((x,y)=>x+y[1],0),0),ev:$("#ev64").checked,fits:m.querySelector(".pop").getBoundingClientRect().bottom<=innerHeight,w:document.documentElement.scrollWidth};});
console.log(JSON.stringify(r));ok(r.on&&r.who==="brief64"&&r.p62&&!r.old&&r.stack===0,"the 1st: one popup, the new briefing (not the v13 one, nothing stacked under it)");ok(!r.pend,"the ledger popup does not follow it");
ok(/MONTHLY BRIEFING · [A-Z][a-z]{2} \d{4}/.test(r.kick)&&/\$/.test(r.net),"head: the month as the kicker ("+r.kick+"), the net result on the right ("+r.net+")");
ok(r.cards===3&&r.needs>=1&&r.needs<=6&&r.go===r.needs&&r.rival&&r.fold&&r.cols===3,"three number cards, "+r.needs+" needs with GO, the rival line, the ledger fold with three account columns");ok(r.hist===1&&r.match,"the month is kept and its net is the ledger's");ok(r.fits&&r.w<=2560,"it fits the screen");
await p.screenshot({path:'shots/v64_briefing.png'});
r=await p.evaluate(()=>{$("#modal details.fd64").open=true;const m=$("#modal");const o={fits:m.querySelector(".pop").getBoundingClientRect().bottom<=innerHeight};$("#led64").click();o.led=who32()!=="brief64"&&m.classList.contains("on");back110();return o;});
await p.waitForTimeout(200);Object.assign(r,await p.evaluate(()=>{const o={back:who32()};$("#modal .nc64[data-c64='heat']").click();o.heat=G.ui.tab==="fin"&&!$("#modal").classList.contains("on");return o;}));
console.log(JSON.stringify(r));ok(r.fits,"the fold open still fits");ok(r.led&&r.back==="brief64","📒 The full ledger opens on top; ◀ BACK returns to the briefing (v110)");ok(r.heat,"the heat card goes to Risk & Heat");
await p.evaluate(()=>{brief64();$("#modal details.fd64").open=true;});await p.screenshot({path:'shots/v64_briefing_fold.png'});
/* 6. GO from the briefing; "show it every 1st" off */
r=await p.evaluate(()=>{const m=$("#modal");const b=m.querySelector(".sec64 .btn62[data-g64]");b.click();const o={closed:!m.classList.contains("on")||who32()!=="brief64"};$("#modal").classList.remove("on");STK32.length=0;
	brief64();$("#ev64").click();o.off=G.ui.briefOff===true;$("#alClose").click();let k=0;while(dateOf(Math.floor(G.t)+1).d!==1&&k++<40){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}G.t+=1;dayTick(Math.floor(G.t));
	o.quiet=who32()!=="brief64"||!m.classList.contains("on");o.hist=G.v64.hist.length;o.mb=(()=>{$("#modal").classList.remove("on");STK32.length=0;$("#plus47").click();const x=$("#mb64")||$("#db117");if(!x)return false;x.click();return who32()==="brief64";})();G.ui.briefOff=false;$("#modal").classList.remove("on");STK32.length=0;return o;});
console.log(JSON.stringify(r));ok(r.closed,"GO in the briefing leaves for the page");ok(r.off&&r.quiet&&r.hist===2,"unticked: the next 1st stays quiet, the month is still kept");ok(r.mb,"＋ › 📋 Monthly briefing opens it by hand");
/* 7. twelve more months: one popup each, the history capped, no errors */
r=await p.evaluate(()=>{let pops=0,firsts=0,other=0;for(let i=0;i<370;i++){G.t+=1;const day=Math.floor(G.t);dayTick(day);const m=$("#modal");if(dateOf(day).d===1){firsts++;if(m.classList.contains("on")&&who32()==="brief64")pops++;else if(m.classList.contains("on")&&m.querySelector(".brief13,.led36"))other++;}m.classList.remove("on");STK32.length=0;}renderTop();
	return {pops,firsts,other,hist:G.v64.hist.length,cards:$$("#need64 .nd64").length,tiles:$$("#alerts .al").filter(x=>x.offsetParent).length};});
console.log(JSON.stringify(r));ok(r.firsts>=12&&r.pops>=r.firsts-2&&r.other===0,"a year on: the briefing on the 1st ("+r.pops+" of "+r.firsts+"; a story popup may come first), never the old ones");ok(r.hist===12&&r.cards<=6&&r.tiles===0,"12 months kept; the row still holds at most six (v98)");
/* 8. save, old save, the map window */
r=await p.evaluate(async()=>{save();if(typeof savedNow31==="function")await savedNow31();const raw=JSON.parse(JSON.stringify(G));delete raw.v64;const o=upgrade(raw);return {v:!!o.v64&&Array.isArray(o.v64.hist)&&o.v64.hist.length===0};});ok(r.v,"an old save without v64 gets it by itself");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const me=[];mw.on('pageerror',e=>me.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui,null,{timeout:15000});await mw.waitForTimeout(1200);
r=await mw.evaluate(()=>({need:!!$("#need64"),al:!!$("#alerts")}));ok(r.need&&me.length===0,"the map window has the same Needs-you row (golden rule 13), no errors "+me.join(" | "));await mw.close();
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
