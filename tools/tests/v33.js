/* v33: activities in six price levels, the plan window, rewards and the monthly cap, the dinner popup and to-do list, Sunday Mass. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");G.cash+=5e7;G.rep.respect=30;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. the page */
r=await p.evaluate(()=>{G.ui.sec26=G.ui.sec26||{};/* v65: Activities live in Family & Crew › Social life */G.ui.sub.crew="Social life";G.ui.sec26["crew|Social life"]="Activities";showTab("crew");renderPage("crew");const v=$("#v-crew");
	/* v82: the levels are six tiles (one picked), the nights of the picked level are cards; no list below */
	const boxes=[...v.querySelectorAll(".lvb82[data-lv82]")],counts=boxes.map(d=>+d.querySelector("u").textContent);
	return {boxes:boxes.length,counts,sum:counts.reduce((s,x)=>s+x,0),closed:v.querySelectorAll(".lvb82.on").length===1&&v.querySelectorAll(".ac82").length===counts[boxes.findIndex(b=>b.classList.contains("on"))]&&!v.querySelector("details.lb33"),title:/Activities/.test(v.innerText),tut:!!TUTOR["crew|Activities"]};});
console.log(JSON.stringify(r));ok(r.boxes===6&&r.closed,"six level tiles, one picked, its nights as cards (v82)");ok(r.sum===162,"every activity sits in a level ("+r.sum+")");ok(r.counts.every(c=>c>0),"no empty level "+JSON.stringify(r.counts));ok(r.tut,"tutorial ⓘ");
r=await p.evaluate(()=>{[...$$("#v-crew [data-af33]")].find(b=>b.dataset.af33==="m|party").click();const c=[...$$("#v-crew .lvb82[data-lv82] u")].map(e=>+e.textContent);return {c,s:c.reduce((a,b)=>a+b,0)};});
ok(r.s>0&&r.s<162,"mode filter (parties: "+r.s+")");await p.evaluate(()=>{[...$$("#v-crew [data-af33]")].find(b=>b.dataset.af33==="m|all").click();});
/* 2. a solo night */
r=await p.evaluate(()=>{const c0=clean()+G.dirty,L0=G.rep23.L;/* v344: one evening out a day */if(G.v344)delete G.v344.nt;host33("s1",[],false);return {paid:c0-(clean()+G.dirty),hosted:G.v33.hosted.length,dL:G.rep23.L-L0,al:G.alerts.slice(-1)[0].title};});
console.log(JSON.stringify(r));ok(r.paid>0&&r.hosted===1,"a solo night costs and is logged ("+r.paid+")");
/* 3. a party with chosen guests, open */
r=await p.evaluate(()=>{["Nina Russo","Tyrone “Trip” Watts","Mason “Mase” Carter"].forEach(n=>G.met[n]=1);const g=["Nina Russo","Mason “Mase” Carter",PAOLO22];const t0=g.map(trustOf32);const ch0=convinceChance32("Nina Russo");
	delete G.v344.nt;host33("m4",g,true);const h=G.v33.hosted[0];return {guests:h[3].length,picked:g.every(n=>h[3].includes(n)),up:g.map(trustOf32).map((t,i)=>t-t0[i]),warm:(G.v33.warm["Nina Russo"]||[]).length,ch0,ch1:convinceChance32("Nina Russo"),
		paolo:famOk33(G.fam22.p[PAOLO22],"U")};});
console.log(JSON.stringify(r));ok(r.picked&&r.guests>3,"chosen guests come, an open party brings strangers ("+r.guests+")");ok(r.up.every(x=>x>=0)&&r.up.some(x=>x>0),"guests' trust goes up");ok(r.ch1>r.ch0,"a shared night makes talking them in easier ("+r.ch0+" → "+r.ch1+"%)");
/* 4. the monthly cap on name from nights */
r=await p.evaluate(()=>{G.cont=G.cont||{};G.cont.eu=Object.assign({},G.cont.eu||{},{open:true});for(let i=0;i<40;i++){delete G.actUse["v33x6"];delete G.v344.nt;host33("x6",[],false);}return {L:G.v33.rm.L,U:G.v33.rm.U};});
console.log(JSON.stringify(r));ok(r.L<=40&&r.L>0,"Legal name from nights capped at 40 a month ("+r.L+"; since v115 each kind of night counts once a month)");
/* 5. a random night picks people from the file */
r=await p.evaluate(()=>{delete G.v344.nt;host33("s3",[],false);const h=G.v33.hosted[0];return {n:h[3].length,who:h[3]};});ok(r.n>=1,"a random night brings people from the file ("+r.n+")");
/* 6. the plan window */
r=await p.evaluate(()=>{plan33("c3");const m=$("#modal");const gs=m.querySelectorAll("[data-g33]").length;m.querySelector("[data-g33]").click();const sel=m.querySelectorAll(".gc33.on").length;return {on:m.classList.contains("on"),gs,sel,open:!!m.querySelector("#op33")};});
console.log(JSON.stringify(r));ok(r.on&&r.gs>3&&r.sel===1&&r.open,"plan window: guest picker and open-party switch");await p.screenshot({path:'shots/v33_plan.png'});
await p.evaluate(()=>{$("#modal").classList.remove("on");G.ui.lv82=3;renderPage("crew");});await p.screenshot({path:'shots/v33_acts.png'});
/* 7. the dinner on the first Sunday */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");let i=0;while(i++<60){const x=dateOf(G.t+1);G.t+=1;if(x.w===0&&x.d<=7){G.playing=true;dayTick(Math.floor(G.t));break;}dayTick(Math.floor(G.t));if($("#modal").classList.contains("on"))$("#modal").classList.remove("on");}
	const m=$("#modal");return {on:m.classList.contains("on"),din:!!m.querySelector(".din33"),lines:m.querySelectorAll(".rm33 p").length,paused:!G.playing,todo:G.v33.todo.length,ch:G.v33.ch.c,card:$("#ch33")&&$("#ch33").classList.contains("in33")};});
console.log(JSON.stringify(r));ok(r.on&&r.din&&r.lines>=6,"the dinner popup with rumours ("+r.lines+" lines)");ok(r.paused,"the dinner pauses the game");ok(r.todo>=1,"the dinner leaves a to-do ("+r.todo+")");ok(r.ch&&r.card,"Sunday Mass card ("+r.ch+")");
await p.waitForTimeout(800);await p.screenshot({path:'shots/v33_dinner.png'});
r=await p.evaluate(()=>{$("#alClose").click();return {playing:G.playing,on:$("#modal").classList.contains("on")};});ok(r.playing&&!r.on,"closing the dinner resumes the game");
/* 8. Sunday Mass does not pause; Luis goes */
r=await p.evaluate(()=>{G.playing=true;const n0=trust22(NONNA22),w0=G.v33.went.length;const b=$("#ch33 [data-chg33]");if(b)b.click();return {playing:G.playing,went:G.v33.went.length-w0,nonna:trust22(NONNA22)-n0,luis:G.v33.ch.luis};});
console.log(JSON.stringify(r));ok(r.playing&&r.went===1&&r.luis,"Luis goes to Mass; the clock keeps running");await p.evaluate(()=>{G.playing=false;});
/* 9. the to-do list: a gift and church tick off */
r=await p.evaluate(()=>{const V=G.v33,t={id:"tt1",k:"gift",who:PAOLO22,p:{who2:ELENA22,gift:"a test",cost:1000},txt:"Pay for a test",t0:G.t,due:G.t+30};V.todo.unshift(t);const c={id:"tt2",k:"church",who:NONNA22,p:{},txt:"Mass twice",t0:G.t-1,due:G.t+30};V.todo.unshift(c);
	V.went.unshift(Math.floor(G.t));todoAct33("tt1");const tr0=trust22(PAOLO22);V.went.unshift(Math.floor(G.t));todoCheck33();
	const m={id:"tt3",k:"visit",who:PAOLO22,p:{},txt:"x",t0:G.t-40,due:G.t-1};V.todo.unshift(m);todoCheck33();return {gift:!!t.done,church:!!c.done,miss:!!m.miss};});
console.log(JSON.stringify(r));ok(r.gift&&r.church,"to-do items tick off (gift paid, Mass twice)");ok(r.miss,"a missed ask is crossed out");
r=await p.evaluate(()=>{G.ui.sub.crew="Family";G.ui.sec26["crew|Family"]="Dinner";showTab("crew");renderPage("crew");const v=$("#v-crew");return {todo:!!v.querySelector(".tdl33"),talk:!!v.querySelector(".dl81 p")/* v81: the talk stands beside the table */};});
ok(r.todo&&r.talk,"the Dinner section shows the to-do list and the last dinner's talk");await p.screenshot({path:'shots/v33_dinnerpage.png'});
/* 10. an old save */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v33;const u=upgrade(o);return {v:!!u.v33&&Array.isArray(u.v33.todo)};});ok(r.v,"old save upgrades");
/* 11. two months run */
await p.evaluate(()=>{for(let i=0;i<62;i++){G.t+=1;dayTick(Math.floor(G.t));if($("#modal").classList.contains("on"))$("#modal").classList.remove("on");}});
r=await p.evaluate(()=>({din:G.v33.din&&G.v33.din.d,todo:G.v33.todo.length}));console.log(JSON.stringify(r));
console.log(errs.length?"ERRORS\n"+errs.join("\n"):"no page errors");await b.close();})();
