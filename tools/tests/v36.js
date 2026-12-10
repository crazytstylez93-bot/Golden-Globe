/* v36: money and trade — the three accounts (La Cattedrale offshore, Holdings, Luis), transfers, The Books, the monthly ledger popup,
   the Deal Book (offers fill by themselves, max 30, sorted, expire after 90 days, haggle, accept → standing monthly orders), Distribution and
   Drug Prices in Operations › Street, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};if(typeof showFeast35!=='undefined')showFeast35=function(){};});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* v82: the Deal Book is in Finances › The Plug; manage() follows the old name, the open view is read */
const page=(tab,s)=>p.evaluate(([tab,s])=>{if(tab==="under"){manage(tab,s);return $(".view.page.on").textContent;}G.ui.sub[tab]=OLDSUB26[tab+"|"+s]||s;G.ui.sec26=G.ui.sec26||{};G.ui.sec26[tab+"|"+G.ui.sub[tab]]=s;showTab(tab);renderPage(tab);return $("#v-"+tab).textContent;},[tab,s]);
const run=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}},n);
/* 1. a new game: three accounts, the month open */
r=await p.evaluate(()=>({v:!!G.v36,cur:G.v36.cur,luis:G.v36.luis,secs:[/* v67: Overview is The Books */merged26("fin","The Books")[1][0],merged26("fin","The Plug")[1],merged26("ops","The Flow")[1]],tut:["fin|The Books","fin|The Plug","ops|Distribution","ops|Drug Prices"].every(k=>TUTOR[k])}));
console.log(JSON.stringify(r.secs));ok(r.v&&r.cur&&r.cur.k===2025*12+10&&r.luis===0,"G.v36 with the month of November 2025 open, Luis at $0");
/* v103: The Flow lost Distribution (the owner's brief) */ok(r.secs[0]==="The Books"&&r.secs[1].includes("Deal Book")&&!r.secs[2].includes("Distribution")&&r.secs[2].includes("Drug Prices"),"sections: The Books first, Deal Book, Drug Prices in The Flow (Distribution left it in v103)");ok(r.tut,"tutorial ⓘ on the four new sections");
/* 2. transfers */
r=await p.evaluate(()=>{G.cash+=300000;const c0=clean(),d0=G.dirty;const a=xfer36("h2l",100000),b2=xfer36("l2h",30000),c=xfer36("h2o",50000),x=xfer36("h2l",1e12);
	return {a,b2,c,luis:G.v36.luis,clean:c0-clean(),dirty:G.dirty-d0,x,tr:G.v36.cur.tr};});
console.log(JSON.stringify(r));ok(r.a===100000&&r.b2===30000&&r.c===50000&&r.luis===70000+r.x&&r.dirty===50000,"transfers: Holdings → Luis, Luis → Holdings, Holdings → offshore; capped by the balance");
/* 3. The Books page */
let t=await page("fin","The Books");r=await p.evaluate(()=>({pies:$$("#v-fin .pie36").length,cards:$$("#v-fin .v9sum .card").length,xf:$$("#v-fin [data-xf36]").length,tabs:$$("#v-fin [data-bk36]").length}));
ok(r.pies===2&&r.cards===10&&r.xf===3&&r.tabs===3,"The Books: 5 cards, 3 account tabs, 2 pies, transfer bar");ok(/Luis's own account/.test(t),"the Luis card");
await p.evaluate(()=>{$("#v-fin #xa36").value="5000";$("#v-fin [data-xf36='h2l']").click();});r=await p.evaluate(()=>G.v36.luis);ok(r===r&&r>=75000,"transfer from the page: Luis "+r);
await p.evaluate(()=>{$("#v-fin [data-bk36='hold']").click();});r=await p.evaluate(()=>$("#v-fin").textContent);ok(/Holdings — the clean accounts/.test(r)&&/To Luis/.test(r),"Holdings tab books the transfer to Luis");
/* 4. run to the 1st of December: the month closes, the ledger popup opens */
r=await p.evaluate(()=>{G.cash+=1e6;G.stash.coke=(G.stash.coke||0)+5;sellProduct("coke",2,"fence");return dateOf(Math.floor(G.t));});
const left=await p.evaluate(()=>{let d=Math.floor(G.t),n=0;while(dateOf(d+n+1).d!==1)n++;return n+1;});await run(left);
r=await p.evaluate(()=>{const m=$("#modal"),h=m.classList.contains("on")&&who32()!=="led36"?(m.querySelector("h3")||{}).textContent:"";if(h){m.classList.remove("on");STK32.length=0;/* v64: on the 1st the briefing opens instead; the ledger is opened by hand */ledger36(G.v36.led.length-1,"catt");}return h;});console.log("other popup first: "+r);
r=await p.evaluate(()=>({led:G.v36.led.length,k:G.v36.led[0]&&G.v36.led[0].k,cur:G.v36.cur.k,on:$("#modal").classList.contains("on"),w:who32(),pies:$$("#modal .pie36").length,tabs:$$("#modal [data-lt36]").length,inc:G.v36.led[0]&&G.v36.led[0].inc,out:G.v36.led[0]&&Object.keys(G.v36.led[0].out)}));
console.log(JSON.stringify(r));ok(r.led===1&&r.k===2025*12+10&&r.cur===2025*12+11,"1 Dec: November closed, December open");ok(r.on&&r.w==="led36"&&r.pies===2&&r.tabs===3,"the monthly ledger popup: 3 tabs, 2 pies");
ok(r.inc&&r.inc.fence>0,"the fence sale is booked on La Cattedrale");
r=await p.evaluate(()=>{const E=G.v36.led[0],A=acc36(E);return Object.keys(A).map(a=>[a,A[a].s,A[a].ti,A[a].to,A[a].e,A[a].e-A[a].s-(A[a].ti-A[a].to)]);});
console.log(JSON.stringify(r));ok(r.every(x=>Math.abs(x[5])<1),"every account balances: start + in − out = end");
await p.screenshot({path:'shots/v36_ledger.png'});
r=await p.evaluate(()=>{$("#modal [data-lt36='hold']").click();const a=$("#modal").textContent;$("#modal [data-lt36='luis']").click();const c=$("#modal").textContent,x=$$("#modal [data-xf36]").length;return {a:/Per holding/.test(a)&&/Assets and projects/.test(a),c:/Luis's own account/.test(c),x};});
ok(r.a&&r.c&&r.x===3,"Holdings tab (per holding, assets) and Luis tab (transfers)");await p.screenshot({path:'shots/v36_ledger_hold.png'});
await p.evaluate(()=>{$("#modal [data-lt36='hold']").click();});await p.screenshot({path:'shots/v36_ledger_hold.png'});
r=await p.evaluate(()=>{$("#alClose").click();return {on:$("#modal").classList.contains("on"),pend:G.v36.pend};});ok(!r.on&&!r.pend,"Close shuts the ledger");
/* 5. the Deal Book */
await p.evaluate(()=>{/* v82 */G.flags_qn=1;[...orgs34().values()].forEach(o=>{G.v82.done[o.id]=2;});G.v36.off=[];for(let i=0;i<40&&(G.v36.off.length<12||!G.v36.off.some(o=>o.side==="sell")||!G.v36.off.some(o=>o.side==="buy"));i++)fill36(Math.floor(G.t),1);});
r=await p.evaluate(()=>{const V=G.v36;return {n:V.off.length,sides:[...new Set(V.off.map(o=>o.side))],sorted:offers36().every((o,i,a)=>!i||val36(a[i-1])>=val36(o)),fields:V.off.every(o=>o.nc.length&&o.cities.length&&o.min<=o.scale&&o.ppk>0&&o.exp===o.d+90&&RULE36[o.rule]&&o.term>=3&&(o.side==="buy"||isDes82(o.prod))),fent:V.off.some(o=>o.prod==="fent")};});
console.log(JSON.stringify(r));ok(r.n>=8&&r.sides.length===2&&r.sorted&&r.fields&&!r.fent,"the book filled itself: "+r.n+" offers, both sides, high → low, full sheets with a term, no pills; they only buy a designer drug (v82)");
r=await p.evaluate(()=>{for(let i=0;i<80;i++)fill36(Math.floor(G.t),1);return G.v36.off.length;});ok(r===30,"never more than 30 listed");
r=await p.evaluate(()=>{const V=G.v36,o=V.off[0],d=Math.floor(G.t);V.off.forEach((x,i)=>{if(i<5)x.exp=d+1;});daily36(d+1);return V.off.length;});ok(r<=26,"offers leave after three months ("+r+" left)");
t=await page("under","Deal Book");r=await p.evaluate(()=>({rows:$$("#v-fin [data-of36]").length,cards:$$("#v-fin .v9sum .card, #v-fin .np77 .card").length,w:G.ui.tab+"|"+G.ui.sub.fin}));ok(r.w==="fin|The Plug"&&r.rows>0&&r.cards===6,"Deal Book page (Finances › The Plug): offers table, 6 cards");
await p.screenshot({path:'shots/v36_dealbook.png'});
/* a sell deal: open the sheet, haggle, accept */
r=await p.evaluate(()=>{const o=G.v36.off.find(x=>x.side==="sell");G.stash[o.prod]=(G.stash[o.prod]||0)+o.scale*3;let bt=$(`#v-fin button[data-of36='${o.id}']`);if(!bt){G.ui.db82={s:"all",p:"all"};renderPage("fin");bt=$(`#v-fin button[data-of36='${o.id}']`);}if(bt)bt.click();else sheet36(o.id);const m=$("#modal");
	return {id:o.id,w:who32(),rows:m.querySelectorAll(".dr36").length,txt:/Cash only/i.test(m.textContent)&&/Introduced by/.test(m.textContent)&&/Pricing rule/.test(m.textContent),bars:!!m.querySelector("#pp82")&&/END DATE/i.test(m.textContent)&&/THEY SAY YES/i.test(m.textContent),btn:!!m.querySelector("#hg36")&&!!m.querySelector("#ac36")};});
console.log(JSON.stringify(r));ok(r.w==="d36:"+r.id&&r.rows>=6&&r.txt&&r.bars&&r.btn,"the deal sheet (v82): the dossier's lines ("+r.rows+"), cash only, the bars for price, kilos and end date, propose / take their price / decline");
await p.screenshot({path:'shots/v36_sheet.png'});
const id=r.id;r=await p.evaluate(id=>{const o=G.v36.off.find(x=>x.id===id),p0=o.ppk;/* v82: the price bar pushed all the way our side, then PROPOSE */const pp=$("#pp82");if(pp){pp.value=o.side==="sell"?pp.max:pp.min;pp.dispatchEvent(new Event("input",{bubbles:true}));}$("#hg36").click();const o2=G.v36.off.find(x=>x.id===id);return {p0,p1:o2?o2.ppk:null,h:o2?o2.h:-1,gone:!o2};},id);
console.log(JSON.stringify(r));ok(r.gone||r.h===1&&(r.p1===r.p0||r.p1>r.p0),"a round at the table: they take the price or refuse (three rounds, v82)");
r=await p.evaluate(()=>{const o=G.v36.off.find(x=>x.side==="buy");const p=o.ppk,c=chance36(o,o.min);return {c};});ok(r.c>=.05&&r.c<=.9,"haggle chance between 5% and 90%");
r=await p.evaluate(id=>{const V=G.v36;V.ord=[];/* v82: a lucky proposal above may already have made an order */let o=V.off.find(x=>x.id===id);if(!o){o=V.off.find(x=>x.side==="sell");G.stash[o.prod]=(G.stash[o.prod]||0)+o.scale*3;}const s0=G.stash[o.prod],d0=G.dirty,i0=V.cur.inc.deal36||0;
	const R=accept36(o.id,o.min);return {ord:V.ord.length,m:R.m,stash:s0-G.stash[o.prod],kg:R.kg,inc:(V.cur.inc.deal36||0)-i0,dirty:G.dirty-d0,id:R.id,inbook:V.off.some(x=>x.id===o.id)};},id);
console.log(JSON.stringify(r));ok(r.ord===1&&r.m===1&&Math.abs(r.stash-r.kg)<.01&&r.inc>0&&!r.inbook,"accepted: a standing order, the first delivery went out, booked as Deal Book income");
/* a buy deal with no money: waits for the 1st, then two misses end it */
r=await p.evaluate(()=>{const V=G.v36,o=V.off.find(x=>x.side==="buy");const keep=V.ord.slice();V.ord=[];const c=G.cash,b=G.bank,d=G.dirty;G.cash=0;G.bank=0;G.dirty=0;const R=accept36(o.id,o.min);const m=R.m;monthly36(Math.floor(G.t)+1);const a=V.ord.some(x=>x.id===R.id),miss=R.miss;monthly36(Math.floor(G.t)+2);const gone=!V.ord.some(x=>x.id===R.id);G.cash=c;G.bank=b;G.dirty=d;V.ord=keep.concat(V.ord);return {m,a,miss,gone};});
console.log(JSON.stringify(r));ok(r.m===0&&r.a&&r.miss===1&&r.gone,"a buy with no money: waits, strike one, two misses end the order");
/* renewal on the 1st */
r=await p.evaluate(()=>{const V=G.v36,o=V.ord[0];G.stash[o.prod]=(G.stash[o.prod]||0)+o.kg*3;const m0=o.m;return m0;});const m0=r;
const left2=await p.evaluate(()=>{let d=Math.floor(G.t),n=0;while(dateOf(d+n+1).d!==1)n++;return n+1;});await run(left2);await p.evaluate(()=>{if($("#modal").classList.contains("on"))$("#alClose").click();});
r=await p.evaluate(()=>({m:G.v36.ord[0]&&G.v36.ord[0].m,led:G.v36.led.length,deal:G.v36.led[G.v36.led.length-1].inc.deal36||0,ordE:G.v36.led[G.v36.led.length-1].ord.length}));
console.log(JSON.stringify(r),m0);ok(r.m===m0+1&&r.led===2&&r.ordE===1,"1 Jan: the order renewed itself; December closed with the order in it");
r=await p.evaluate(()=>{const n=G.v36.ord.length,o=G.v36.ord[0];cancel36(o.id);return n-G.v36.ord.length;});ok(r===1,"cancel an order");
/* 6. Distribution */
/* the demand report has had no tile since v103: it is drawn into the Operations view by hand, so its tables stay checked */
const dist=()=>p.evaluate(()=>{showTab("ops");$("#v-ops").innerHTML=distPage36();distBind36();});await dist();r=await p.evaluate(()=>({folds:$$("#v-ops details.dd36").length,usa:!!$("#v-ops details.dd36[data-o36='usa'][open]"),tba:/TBA/.test($("#v-ops").textContent),rep:/City power rankings/.test($("#v-ops").textContent)}));
ok(r.folds>30&&r.usa&&r.tba&&r.rep,"Distribution: USA open, "+r.folds+" folds (states, cities, LA districts), TBA, the California report");
await p.evaluate(()=>{["s:California","c:Los Angeles"].forEach(k=>{G.ui.o36[k]=1;});});await dist();r=await p.evaluate(()=>$$("#v-ops [data-sm36]").length);ok(r>20,"Los Angeles opens into "+r+" districts");
await p.screenshot({path:'shots/v36_distribution.png'});
/* 7. Drug Prices */
await p.evaluate(()=>{delete G.flags_qn;});t=await page("ops","Drug Prices");r=await p.evaluate(()=>({folds:$$("#v-ops details.dp36").length,lock:[...$$("#v-ops details.dp36 em")].filter(e=>/Not discovered/.test(e.textContent)).length,tr:/Crew Progression Tracker/.test($("#v-ops").textContent),sn:/Summary snapshot/.test($("#v-ops").textContent),gap:/Buy here, sell there/.test($("#v-ops").textContent),mx:/Profit matrix/.test($("#v-ops").textContent)}));
/* v63: since lc57 the three house products are listed as locked catalogue rows and the snapshot is gone */
ok(r.folds-r.lock===5&&r.lock===3&&r.tr&&r.gap&&r.mx,"Drug Prices: 5 products + 3 not discovered before Queen's Night, tiers, buy here / sell there, profit matrix, tracker");
await p.screenshot({path:'shots/v36_prices.png'});
/* 8. tiles */
r=await p.evaluate(()=>["fin|The Books","fin|Deal Book","ops|Distribution","ops|Drug Prices"].map(k=>TILE26[k]()[0]));ok(r.every(x=>x!=null),"tiles: "+r.join(" · "));
/* 9. 40 more days */
await run(40);await p.evaluate(()=>{if($("#modal").classList.contains("on"))$("#alClose").click();});r=await p.evaluate(()=>({led:G.v36.led.length,off:G.v36.off.length}));ok(r.led>=3&&r.off>0,"40 days: "+r.led+" months closed, "+r.off+" offers");
/* 10. old save without v36 */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v36;const u=upgrade(o);return {v:!!u.v36,cur:u.v36.cur&&u.v36.cur.c0===Math.round(u.cash+u.bank),off:u.v36.off.length,luis:u.v36.luis};});
ok(r.v&&r.cur&&r.off===0&&r.luis===0,"old save: v36 added, the month opens on the save's own balances");
console.log(errs.length?"ERRORS:\n"+errs.join("\n"):"no page errors");await b.close();})();
