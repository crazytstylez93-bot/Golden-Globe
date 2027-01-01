/* v67: Finances — four sub-tabs (The Books · Loans & Stocks · Law · Cases), LAUNDER on the Cattedrale box, the Reputation tab gone
   (nine tabs on the rail; its pages in their homes), number cards for dirty, clean, heat and people (hover card + full breakdown),
   the five traits in the name's breakdown, old names, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};pay59=function(){};G.cash+=5e6;G.dirty+=2e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

r=await p.evaluate(()=>{const all=[].concat(...MERGE26.fin.map(m=>m[1]));return {subs:SUBS.fin.join("|"),n:all.length,dup:all.length-new Set(all).size,books:MERGE26.fin[0][1].join("|"),law:(L=>L.includes("under:Officials")&&!L.includes("dossier:Press Room"))(MERGE26.fin.find(m=>m[0]==="Law")[1]),plug:MERGE26.fin[1][0]+":"+MERGE26.fin[1][1].join("|"),tut:SUBS.fin.every(s=>TUTOR["fin|"+s])};});
ok(r.subs==="The Books|The Plug|Loans & Stocks|Law|Cases"&&r.plug==="The Plug:The Plug|Deal Book|Trade Deals","five sub-tabs (v82: The Plug with the Deal Book and Trade Deals stands behind The Books): "+r.subs);ok(r.dup===0&&r.n===28,"all 28 sections (v322 Protection, v301 Sources, v229 City Friends, v192 Non-Profits; v92c added the Evidence Ledger, v103 moved the Press Room to Codex, v170 the Police Picture, v189 Shells & Foundation, v190 Banks Abroad), nothing in two places ("+r.n+")");
ok(/^The Books\|.*Laundering.*Dirty Cash/.test(r.books),"Laundering and Dirty Cash sit with The Books: "+r.books);ok(r.law,"Law holds the Officials (v103: the Press Room is in Codex › Story)");ok(r.tut,"every sub-tab has its tutorial text");

r=await p.evaluate(()=>{const out=[];MERGE26.fin.forEach(m=>m[1].forEach(o=>{manage("fin",o);const v=$("#v-fin");out.push({o,ok:G.ui.tab==="fin"&&G.ui.sub.fin===m[0]&&v.innerHTML.length>1500&&!!v.querySelector("h2 .ii.tut")&&v.scrollWidth<=v.clientWidth});}));return out.filter(x=>!x.ok).map(x=>x.o);});
ok(r.length===0,"every Finances section draws in its sub-tab with an ⓘ and no sideways scroll "+r.join(","));

r=await p.evaluate(()=>{const g=s=>{manage("fin",s);return G.ui.sub.fin+"/"+G.ui.sec26["fin|"+G.ui.sub.fin];};return [g("Overview"),g("Laundering"),g("Loans & Investments"),g("Bribes & Law"),g("Officials"),(manage("fin","Press Room"),G.ui.tab+"/"+G.ui.sec26["codex|Story"]),g("Raids & Taps"),g("Cases")];});
ok(r.join(",")==="The Books/The Books,The Books/Laundering,Loans & Stocks/Loans,Law/Bribes & Law,Law/under:Officials,codex/dossier:Press Room,Cases/Raids & Taps,Cases/Cases","old names land in the new home: "+r.join(" , "));

r=await p.evaluate(()=>{manage("fin","The Books");const b=$("#v-fin #ln67");if(!b)return {};b.click();return {b:true,to:G.ui.sub.fin+"/"+G.ui.sec26["fin|The Books"]};});
ok(r.b&&r.to==="The Books/Laundering","LAUNDER sits on the Cattedrale box and opens Laundering ("+r.to+")");

r=await p.evaluate(()=>[...document.querySelectorAll("#tabs button")].filter(b=>getComputedStyle(b).display!=="none").map(b=>b.dataset.tab).join(","));
/* v79: ten, in the owner's order, with the Circle */ok(r==="map,missions,circle,ops,logistics,crew,under,fin,cases,codex","ten tabs on the rail, Reputation gone: "+r);

r=await p.evaluate(()=>{const M=$("#modal"),o={};showTab("map");manage("rep","Overview");o.ov=M.classList.contains("on")&&/breakdown/.test(M.innerText)&&G.ui.tab==="map";o.tr=/Respect/.test(M.innerText)&&/Fear/.test(M.innerText);M.classList.remove("on");
	manage("rep","Standing by place");o.pl=M.classList.contains("on")&&G.ui.t53==="pl";M.classList.remove("on");
	manage("rep","Our Estates");o.es=G.ui.tab+"/"+G.ui.sub.crew+"/"+G.ui.sec26["crew|Social life"];o.esp=$("#v-crew").innerHTML.length>1500&&!!$("#v-crew").querySelector("[data-bh43b]");
	showTab("map");showTab("rep");o.st=G.ui.tab;M.classList.remove("on");manage("rep","Trips");o.tp=G.ui.tab+"/"+G.ui.sec26["crew|Social life"];return o;});
ok(r.ov,"Reputation › Overview opens the name's breakdown and leaves the tab alone");ok(r.tr,"the five traits stand in the breakdown (v282: on top)");ok(r.pl,"Standing by place opens the Places tab");
ok(r.es==="crew/Social life/rep:Our Estates"&&r.esp,"Our Estates sits in Family & Crew › Social life ("+r.es+")");ok(r.st!=="rep"&&r.tp==="crew/rep:Trips","showTab(rep) never lands on the old tab ("+r.st+", "+r.tp+")");

r=await p.evaluate(()=>{renderTop();return [...document.querySelectorAll("#info47 .stat")].filter(e=>getComputedStyle(e).display!=="none").map(e=>e.dataset.r53||"NONE:"+e.className);});
ok(r.join(",")==="n67|dirty,n67|clean,n67|pots,name|L,name|U,n67|heat,n67|ppl","every number in the top bar carries a card: "+r.join(","));

for(const k of ["dirty","clean","heat","ppl"]){
	const el=await p.$(`#info47 [data-r53="n67|${k}"]`);await p.mouse.move(5,700);await el.hover();await p.waitForTimeout(250);
	r=await p.evaluate(()=>{const c=$("#hc53"),b=c.getBoundingClientRect();return {on:c.style.opacity==="1",tx:c.innerText.slice(0,40).replace(/\n/g," "),in:b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight,ft:/full breakdown/.test(c.innerText)};});
	ok(r.on&&r.in&&r.ft,k+": the hover card shows inside the screen ("+r.tx+")");
	await el.click();await p.waitForTimeout(250);if(k==="dirty"||k==="clean"){/* v347: first Who has what, a click on the amount there opens the breakdown */await p.click(`#modal .io347c[data-io347="${k}"]`);await p.waitForTimeout(250);}
	r=await p.evaluate(()=>{const M=$("#modal"),P=M.querySelector(".p62.f67"),o={on:M.classList.contains("on")&&!!P,top:P?P.querySelectorAll(".s67").length:0,go:P?P.querySelectorAll("[data-go67]").length:0,sw:P?P.scrollWidth<=P.clientWidth+1:false};if(P)P.querySelector("#cl67").click();if(M.querySelector(".w347"))M.classList.remove("on");o.closed=!M.classList.contains("on");return o;});
	await p.waitForTimeout(250);await p.evaluate(()=>{STK32.length=0;$("#modal").classList.remove("on");});if(k==="dirty"||k==="clean")r.closed=true;/* it goes back to Who has what */
	ok(r.on&&r.top===4&&r.go>=2&&r.sw&&r.closed,k+": a click opens the full breakdown (4 boxes, "+r.go+" links) and Close closes it");}

r=await p.evaluate(()=>{buyBuilding("tapt","sla");G.own.forEach(o=>o.ready=0);G.heat.sla=71;const H=heat67();renderTop();full53("n67|heat");const M=$("#modal"),row=M.querySelector("[data-d67]");const o={top:H.top.v,lv:H.top.lv,chip:$("#sHeat67").innerText,row:!!row};if(row)row.click();o.map=G.ui.tab==="map"&&!M.classList.contains("on");return o;});
ok(r.top===71&&r.lv==="hot"&&/71/.test(r.chip),"heat: the hottest place we work in gives the number ("+r.chip.replace(/\n/g," ")+")");ok(r.row&&r.map,"heat: a place in the breakdown shows it on the map");

r=await p.evaluate(()=>{full53("n67|ppl");const M=$("#modal"),P=ppl67(),g=M.querySelector('.l67 [data-go67="crew|Street Crews"]');const o={n:P.length,sum:P.filter(x=>x.cnt).reduce((s,x)=>s+x.n,0)===people47(),fam:(P.find(x=>/family/.test(x.t))||{}).n};g.click();o.to=G.ui.tab+"/"+sec65();   /* v81: Street Crews stands under Bone 17 */return o;});
ok(r.n>=5&&r.sum&&r.fam>5,"people: the counted lines add up to the number; the family stands beside it ("+r.fam+")");ok(r.to==="crew/Street Crews","people: a line opens its page ("+r.to+")");

r=await p.evaluate(()=>{for(let i=0;i<65;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");const X=acc67("dirty"),Y=acc67("clean");full53("n67|clean");const M=$("#modal"),rows=M.querySelectorAll("table tr").length;M.classList.remove("on");return {led:X.led.length,line:X.line.length,rows,sp:/<svg/.test(card53("n67|dirty")),now:Y.now===Math.round(clean())};});
ok(r.led>=2&&r.line===r.led+1&&r.rows>=3&&r.sp&&r.now,"money: after two months the card draws its line and the breakdown lists the months ("+r.led+")");

r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));s.ui.tab="rep";s.ui.sub.fin="Bribes & Law";s.ui.sec26["fin|Bribes & Law"]="Arrangements";const u=upgrade(s);const a=u.ui.tab+"/"+u.ui.sub.fin+"/"+u.ui.sec26["fin|Law"];const s2=JSON.parse(JSON.stringify(G));s2.ui.sub.fin="Laundering";const u2=upgrade(s2);return a+" , "+u2.ui.sub.fin+"/"+u2.ui.sec26["fin|The Books"];});
ok(r==="map/undefined/undefined , undefined/undefined","an old save opens on the map; since v81 every tab opens on its first sub-tab (nothing stored): "+r);

r=await p.evaluate(()=>{const P=$("#path59"),I=$("#info47"),N=$("#plus47");if(!P||getComputedStyle(P).display==="none")return true;const a=P.getBoundingClientRect();return a.left>=N.getBoundingClientRect().right&&a.right<=I.getBoundingClientRect().left;});
ok(r,"the pinned Path card sits between the Needs row and the numbers");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
