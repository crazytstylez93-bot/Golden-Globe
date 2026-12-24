/* v35: business — the Catalogue (types, boxes, the buy window), the five holdings (co-founders, the trust document, Heads of Board, managers),
   the gate on buying, the 10 / 5 split, leaders and security, the Board Feast a week before the family dinner, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");G.cash+=5e8;G.rep.respect=40;storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const sec=s=>p.evaluate(s=>{G.ui.sub.ops=OLDSUB26["ops|"+s]||s;G.ui.sec26=G.ui.sec26||{};G.ui.sec26["ops|"+G.ui.sub.ops]=s;showTab("ops");renderPage("ops");return $("#v-ops").textContent;},s);
/* 1. a new game: the pizzerias are on paper, the rest is vacant */
const MERGE_FIRST=await p.evaluate(()=>MERGE26.ops[0][1][0]);
r=await p.evaluate(()=>({subs:SUBS.ops,first:SUBS.ops[0],piz:G.v35.br.piz,vch:!!G.v35.hd.vch.sign,dmi:!!G.v35.hd.dmi.sign,f:G.v35.hd.vch.f,tut:["Catalogue","Holdings","Companies"].every(s=>TUTOR["ops|"+s])}));
console.log(JSON.stringify(r));/* v69: Catalogue is the first section of Business */ok(r.first==="Business"&&MERGE_FIRST==="Catalogue","Catalogue is the first Operations page");ok(r.piz.head==="Uncle Paolo Virelli"&&r.piz.mgr==="Marco Virelli","pizzerias: Paolo Head of Board, Marco manager");
ok(r.vch&&!r.dmi&&r.f.filter(Boolean).length===2,"Virelli Cultural Holdings already on paper with its two co-founders (v247: Nonna and Paolo); the others not founded");ok(r.tut,"tutorial ⓘ on Catalogue, Holdings and Companies");
/* 2. the catalogue */
/* v104: the Catalogue opens on cards; the old list stays behind ☰ */await p.evaluate(()=>{G.ui.cl104=1;});let t=await sec("Catalogue");r=await p.evaluate(()=>({folds:$$("#v-ops details.ct35").length,open:$$("#v-ops details.ct35[open]").length,boxes:$$("#v-ops [data-cb35]").length,all:SPECS.filter(x=>!(x.id in V174.room)).length}));/* v174: points are built on Ports & Landings, not in the Catalogue */
ok(r.folds===7&&r.open===0&&r.boxes===r.all,"7 type folds, closed, "+r.boxes+" boxes");
await p.evaluate(()=>{$$("#v-ops details.ct35").forEach(d=>d.open=true);});await p.screenshot({path:'shots/v35_catalogue.png'});
r=await p.evaluate(()=>{G.ui.c35={q:"",f:"ok"};renderPage("ops");const n=$$("#v-ops [data-cb35]").length;G.ui.c35={q:"fedele",f:"all"};renderPage("ops");const q=$$("#v-ops [data-cb35]").map(x=>x.dataset.cb35);G.ui.c35={q:"",f:"all"};renderPage("ops");return {n,q};});
ok(r.n>0&&r.n<32&&r.q.length===1&&r.q[0]==="fedele","filters: ready to buy ("+r.n+"), search");
/* 3. the buy window of a warehouse: gated */
r=await p.evaluate(()=>{$("#v-ops [data-cb35='linea']").click();const m=$("#modal");return {on:m.classList.contains("on"),w:who32(),no:!!m.querySelector(".rq35.no"),place:!!m.querySelector("#pl35"),red:m.querySelector("#bxG").classList.contains("r"),need:need35(SPECS.find(x=>x.id==="linea"))};});
console.log(JSON.stringify(r));ok(r.on&&r.w==="b35:linea"&&r.no&&r.place&&r.red/* v238: the place can be chosen before the Head sits */,"Linea Bianca: blocked until Del Mare has a Head of Board");
r=await p.evaluate(()=>{const n=(G.own||[]).length;buyNow35("linea","dtla",{});return (G.own||[]).length-n;});ok(r===0,"buyNow35 refuses without a Head");
/* 4. the holding: co-founders, the trust, a Head of Board */
r=await p.evaluate(()=>{$("#modal [data-ho35='dmi']").click();const w=who32(),st=STK32.length;const m=$("#modal");const sel=m.querySelectorAll("[data-fo35]").length,heads=m.querySelectorAll("[data-hb35$='|head']").length;return {w,st,sel,heads};});
ok(r.w==="h35:dmi"&&r.st===1&&r.sel===2&&r.heads===0,"the holding opens on top of the buy window; head selects wait for the founding");
r=await p.evaluate(()=>{const m=$("#modal");m.querySelector("[data-fr35='0|Serena Virelli']").click();const s1=G.v35.hd.dmi.f[0];m.querySelector("[data-fr35='1|Marco Virelli']").click();return {f:G.v35.hd.dmi.f.slice(),s1};});
ok(r.f[0]==="Serena Virelli"&&r.f[1]==="Marco Virelli","the dossier's co-founders: Serena and Marco");
r=await p.evaluate(()=>{$("#modal [data-tr35='dmi']").click();const m=$("#modal"),w=who32(),txt=m.textContent,sig=m.querySelectorAll(".sg35").length;const c0=clean()+G.dirty;$("#sg35").click();
	return {w,clauses:/No automatic succession/.test(txt)&&/VCH-0001-AZ/.test(txt)&&/10% shall be disbursed/.test(txt)&&/Del Mare Import Group, to be distributed/.test(txt),sig,signed:!!G.v35.hd.dmi.sign,fee:c0-(clean()+G.dirty),names:$$("#modal .sn35").filter(x=>x.textContent.trim()).length};});
console.log(JSON.stringify(r));ok(r.w==="t35:dmi"&&r.clauses,"the trust document: the dossier's clauses with the holding's name");ok(r.signed&&r.fee===25000&&r.names>=4,"signed before the notary ("+r.fee+"), "+r.names+" signatures");
await p.screenshot({path:'shots/v35_trust.png'});
r=await p.evaluate(()=>{$("#alClose").click();return 1;});await new Promise(x=>setTimeout(x,100));
r=await p.evaluate(()=>{const w=who32(),m=$("#modal");const b=m.querySelector("[data-rf35^='linea|head']");const c0=clean()+G.dirty;b.click();const h=G.v35.br.linea.head;const b2=$("#modal [data-rf35^='linea|mgr']");if(b2)b2.click();return {w,h,fee:c0-(clean()+G.dirty),mgr:G.v35.br.linea.mgr,cs:Object.keys(G.v35.hd.dmi.sign.cs),seat:G.hold22.owners.some(s=>s.n===h)};});
console.log(JSON.stringify(r));ok(r.w==="h35:dmi","Close on the trust returns to the holding");ok(r.h==="Marco Virelli"&&r.fee===25000&&r.seat,"Marco Head of Board of Linea Bianca (fee "+r.fee+", a paper seat)");ok(r.cs.includes("Marco Virelli"),"the new Head countersigns the trust");
await p.screenshot({path:'shots/v35_holding.png'});
/* 5. buy it now: place, crew, leader, security, link */
r=await p.evaluate(()=>{$("#alClose").click();return 1;});await new Promise(x=>setTimeout(x,100));
r=await p.evaluate(()=>{const w=who32(),m=$("#modal"),pl=m.querySelector("#pl35"),opts=pl?pl.options.length:0;const ld=m.querySelector("#ld35"),sc=m.querySelector("#sc35");return {w,opts,ld:!!ld,sc:sc?sc.options.length:0,green:m.querySelector("#bxG").classList.contains("g")};});
console.log(JSON.stringify(r));ok(r.w==="b35:linea"&&r.opts>0&&r.ld&&r.sc===4&&r.green,"back in the buy window: "+r.opts+" places, a leader, 4 security tiers, BUY green");
await p.screenshot({path:'shots/v35_buy.png'});
r=await p.evaluate(()=>{for(let i=0;i<4;i++)v10AddRecruit("Test Guard "+i,"street",[3,3,3,3,null],["guard","runner"],80,1500);const sc=$("#modal #sc35");sc.value="2";sc.onchange({target:sc});const ld=$("#modal #ld35");ld.value=G.crew.find(n=>n.startsWith("Test Guard"));ld.onchange({target:ld});
	const x=$("#modal .tot35").textContent;const n=G.own.length;$("#bxG").click();const o=G.own[G.own.length-1];return {made:G.own.length-n,spec:o.spec,lead:G.v35.lead[o.id],sec:G.v35.sec[o.id],crew:v9Staff(o.id).length,h:owner22(o.id),x,off:!$("#modal").classList.contains("on")};});
console.log(JSON.stringify(r));ok(r.made===1&&r.spec==="linea"&&r.lead&&r.sec===2&&r.crew>0,"bought: leader, High-Security, "+r.crew+" crew posted");ok(r.h==="Marco Virelli","on Marco's papers");
/* 6. a farm needs no holding; the district panel opens the buy window */
r=await p.evaluate(()=>{const S=SPECS.find(x=>x.id==="farmS");return need35(S)==="";});ok(r,"plantations need no holding");
r=await p.evaluate(()=>{G.ui.sel="sla";const S=SPECS.find(x=>x.id==="cuts");const d=document.createElement("div");d.id="dpanel_t";d.innerHTML='<div id="dpanel"><button class="buy g" data-buy="cuts">BUY</button></div>';const real=$("#dpanel");const keep=real?real.innerHTML:null;
	if(real){real.innerHTML='<button class="buy g" data-buy="cuts">BUY</button>';real.querySelector("[data-buy]").click();}const w=who32(),on=$("#modal").classList.contains("on");$("#modal").classList.remove("on");if(real&&keep!=null)real.innerHTML=keep;return {w,on};});
ok(r.on&&r.w==="b35:cuts","the district panel's BUY opens the buy window");
/* 7. a month: board pay 10 / 5 */
r=await p.evaluate(()=>{const o=G.own.find(x=>x.spec==="linea");o.ready=0;const day=(()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;return d;})();/* v233: the branch league pays its premium and its extra in the same step; it stands aside here (v233.js tests it) */const _c=close233;close233=function(){};const c0=clean()+G.dirty;monthly35(day);close233=_c;const P=G.v35.pl.br;return {lin:P.linea,piz:P.piz,pay:G.v35.pl.pay,paid:c0-(clean()+G.dirty)};});
console.log(JSON.stringify(r));ok(r.piz&&r.piz.ph===Math.round(r.piz.net*.1)&&r.piz.pm===Math.round(r.piz.net*.05),"pizzerias: Paolo 10%, Marco 5% of "+(r.piz&&r.piz.net));ok(r.lin&&r.paid===r.pay,"board pay paid ("+r.pay+")");
/* 8. the Board Feast a week before the dinner */
r=await p.evaluate(()=>{let d=Math.floor(G.t)+1;while(!feastDay35(d))d++;const x=dateOf(d),y=dateOf(d+7);const t0=trust22("Serena Virelli");feast35(d);const F=G.v35.feast.cur;
	return {w:x.w,next:[y.w,y.d],at:F.at.length,newA:F.newA.length,on:$("#modal").classList.contains("on"),who:who32(),rows:$$("#modal .fh35").length,dt:trust22("Serena Virelli")-t0,cleared:G.v35.newA.length};});
console.log(JSON.stringify(r));ok(r.w===0&&r.next[0]===0&&r.next[1]<=7,"the feast is the Sunday a week before the first-Sunday dinner");ok(r.on&&r.who==="feast35"&&r.rows>=2,"the feast popup: "+r.rows+" holdings with their branches");
ok(r.newA>=3&&r.dt===4&&r.cleared===0,"the new names sworn in; a new co-founder trusts +4");
await p.screenshot({path:'shots/v35_feast.png'});
await p.evaluate(()=>$("#alClose").click());
/* 9. the pages */
t=await sec("Holdings");ok(/Every branch/.test(t)&&/Leaders/.test(t),"Holdings page renders");
r=await p.evaluate(()=>({cards:$$("#v-ops .pl45").length,parch:$$("#v-ops [data-tr45]").length,lead:$$("#v-ops [data-ld35]").length+/* v63: since lc57 the leaders table sits behind its button */[...$$("#v-ops template[data-lc-panel45='leaders']")].reduce((s,t)=>s+t.content.querySelectorAll("[data-ld35]").length,0)*$$("#v-ops [data-lc-open45='leaders']").length}));ok(r.cards===5&&r.parch>=1&&r.lead>=1,"5 holdings (v45 pillars) with the 📜 trust, the leaders table");
await p.screenshot({path:'shots/v35_holdings.png'});
t=await sec("Companies");ok(/Head of Board/.test(t)&&!/\bCEO\b/.test(t),"Companies: the old page, CEO renamed Head of Board");
/* 10. a dead Head leaves the seat to the board */
r=await p.evaluate(()=>{G.fam22.p["Marco Virelli"].dd=Math.floor(G.t);monthly35(Math.floor(G.t)+1);const h=G.v35.br.linea.head,s=luisShare35("dmi");G.fam22.p["Marco Virelli"].dd=null;return {h,s};});ok(r.h===""&&r.s===90,"Marco dies: Linea Bianca's seat is vacant, his 10% goes back to Luis");
r=await p.evaluate(()=>{holding35("vat");const s=$("#modal [data-fo35='0']"),n0=s.options.length;s.dispatchEvent(new MouseEvent("mousedown",{bubbles:true}));const n1=s.options.length;s.value=s.options[2].value;s.onchange();const f=G.v35.hd.vat.f[0];$("#modal").classList.remove("on");return {n0,n1,f};});
ok(r.n0<=2&&r.n1>5&&r.f,"name menus fill when opened ("+r.n1+" names) and still appoint");
/* 11. old save */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v35;o.own.push({id:"ownX",spec:"capra",k:"lab",grp:"catt",dist:"sla",name:"Capra Nera Farms — x",ic:"🐐",pw:4,day:0,cost:1});o.hold22.co.ownX={h:o.hold22.owners[0].id,boss:""};const u=upgrade(o);
	return {ok:!!u.v35,sva:!!u.v35.hd.sva.sign,capra:u.v35.br.capra&&u.v35.br.capra.head,piz:u.v35.br.piz.head};});console.log(JSON.stringify(r));ok(r.ok&&r.sva&&r.capra&&r.piz,"old save: holdings with buildings count as founded, heads from the paper owners");
await p.evaluate(()=>{for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));if($("#modal").classList.contains("on"))$("#modal").classList.remove("on");}});
r=await p.evaluate(()=>({feasts:G.v35.feast.log.length,pl:!!G.v35.pl}));console.log(JSON.stringify(r));ok(r.feasts>=1&&r.pl,"40 days run: a feast and a board month");
console.log(errs.length?"ERRORS\n"+errs.join("\n"):"no page errors");await b.close();})();
