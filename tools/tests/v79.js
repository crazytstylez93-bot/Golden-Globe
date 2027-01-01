/* v79: the redraw loop that ate clicks and made hovering heavy is gone; the Circle is a tab on the rail; Missions page by page
   (The Path · Chapters · Conquest · Master Plans · Goals · Hall of Fame · The Ledger · Jobs); the Hall of Fame by house with rewards;
   Open Projects side by side with every project of the city; no hover menu on the Map icon. 2560×1294 (the owner's window). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(900);};
await open(p);
const closeAll=()=>p.evaluate(()=>{$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const t=$("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await closeAll();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(350);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});

/* 1. the redraw loop: a page is fitted when it is drawn, not seven times a second */
await go("crew","Contacts");
r=await p.evaluate(async()=>{const _f=fit71;let n=0;fit71=function(){n++;return _f.apply(this,arguments);};await new Promise(z=>setTimeout(z,2500));const idle=n;n=0;
	const d0=Math.floor(G.t);const sp0=G.speed;G.speed=8;play();await new Promise(z=>setTimeout(z,3000));pause();G.speed=sp0;const run=n,days=Math.floor(G.t)-d0;fit71=_f;$("#modal").classList.remove("on");return {idle,run,days};});
ok(r.idle<=1,"a page left alone is not rebuilt ("+r.idle+" fits in 2.5 s; it was 16)");
ok(r.run<=r.days+2,"with the clock running it is fitted once a day at most ("+r.run+" fits in "+r.days+" days)");
/* long tasks while the mouse goes from box to box */
await go("crew","Contacts");
await p.evaluate(()=>{window.LT79=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>LT79.push(Math.round(e.duration)))).observe({type:"longtask"});}catch(e){}});
let pts=await p.evaluate(()=>[...document.querySelectorAll(".view.page.on [data-b78],.view.page.on .pc65,.view.page.on [data-p24]")].filter(e=>e.offsetParent&&e.getBoundingClientRect().width>20).slice(0,24).map(e=>{const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];}));
for(const q of pts){await p.mouse.move(q[0],q[1],{steps:3});await p.waitForTimeout(70);}
r=await p.evaluate(()=>({n:LT79.length,sum:LT79.reduce((a,b)=>a+b,0)}));
ok(pts.length>=10&&r.sum<600,"the mouse over "+pts.length+" boxes: "+r.sum+" ms of blocked time ("+r.n+" long tasks; it was over 20 seconds)");
/* clicks at a human's speed all arrive */
const human=async(t,s,sel,N)=>{await go(t,s);await p.evaluate(()=>{window.CK79=0;if(!window.CKL79){window.CKL79=1;document.addEventListener("click",()=>{window.CK79++;},true);}});let n=0;
	for(let i=0;i<N;i++){await closeAll();const q=await p.evaluate(([sel,i])=>{const L=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent&&e.getBoundingClientRect().width>12);const e=L[i%Math.max(1,L.length)];if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];},[sel,i]);if(!q)break;
		await p.mouse.move(q[0],q[1],{steps:2});await p.waitForTimeout(60);await p.mouse.down();await p.waitForTimeout(150);await p.mouse.up();await p.waitForTimeout(160);n++;}
	const c=await p.evaluate(()=>window.CK79);await closeAll();return [n,c];};
r=await human("crew","Contacts",".view.page.on tbody [data-p24],.view.page.on .pc65,.view.page.on tbody .pn24",12);ok(r[0]>=8&&r[1]===r[0],"People › Contacts: "+r[1]+" of "+r[0]+" slow clicks arrive (it was 4 of 14)");
r=await human("under","Organisations",".view.page.on [data-o34]",12);ok(r[0]>=8&&r[1]===r[0],"Who's Who › Organisations: "+r[1]+" of "+r[0]+" slow clicks arrive");
r=await human("missions","Hall of Fame",".view.page.on [data-a79]",10);ok(r[0]>=8&&r[1]===r[0],"Hall of Fame: "+r[1]+" of "+r[0]+" slow clicks arrive");

/* 2. the rail: Map · Missions · The Circle · Operations … and no hover menu on the Map icon */
r=await p.evaluate(()=>({tabs:TABS.map(x=>x[0]).slice(0,10).join(","),rail:[...document.querySelectorAll("#tabs button")].filter(b=>b.offsetParent).map(b=>b.dataset.tab).join(","),sec:!!$("#v-circle")}));
ok(r.tabs==="map,missions,circle,ops,logistics,crew,under,fin,codex,menu"&&r.rail==="map,missions,circle,ops,logistics,crew,under,fin,cases,codex"&&r.sec,"the rail reads "+r.rail);/* v358: CASES has a door, ⚙️ stands on top */
await closeAll();await p.evaluate(()=>showTab("map"));await p.waitForTimeout(300);
let bx=await p.evaluate(()=>{const e=document.querySelector('#tabs [data-tab="map"]').getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2];});
await p.mouse.move(bx[0]-300,bx[1]+200);await p.mouse.move(bx[0],bx[1],{steps:4});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const f=$("#fly54");return !!(f&&f.offsetParent&&getComputedStyle(f).visibility!=="hidden"&&+getComputedStyle(f).opacity>0.05&&f.getBoundingClientRect().width>10&&f.classList.contains("on"));});
ok(!r,"hovering the Map icon opens no menu");
bx=await p.evaluate(()=>{const e=document.querySelector('#tabs [data-tab="missions"]').getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2];});
await p.mouse.move(bx[0],bx[1],{steps:4});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const f=$("#fly54");return f?[...f.querySelectorAll("button,a,[data-go54]")].map(x=>x.textContent.trim()).filter(Boolean):[];});
ok(r.length===6&&/Start here/.test(r[0])&&/Path/.test(r[1])&&/Jobs/.test(r[2])&&/Quests/.test(r[3]),"the Missions icon still lists its pages — Start here (v159) and five groups since v103 ("+r.join(" · ")+")");
await p.mouse.move(1200,700);await p.waitForTimeout(300);

/* 3. The Circle: its own tab — The Council · Sit-downs · Cells (with the prisoners) */
r=await p.evaluate(()=>({subs:(SUBS.circle||[]).join(","),m:JSON.stringify(MERGE26.circle)}));
ok(r.subs==="The Council,Sit-downs,Cells","The Circle holds "+r.subs);
for(const s of ["The Council","Sit-downs","Cells"]){await go("circle",s);r=await p.evaluate(()=>{const v=$("#v-circle");return {e:v.classList.contains("e104"),on:v.classList.contains("on"),h2:(v.querySelector("h2")||{}).textContent||"",len:v.innerText.length,sub:G.ui.sub.circle,miss:$("#v-missions").classList.contains("on")};});
	ok(r.on&&!r.miss&&/Circle/i.test(r.h2)&&(r.len>150||r.e)&&r.sub===s&&(await over())<=2,"The Circle › "+s+" opens under its own heading and fits");}
await go("circle","The Council");r=await p.evaluate(()=>$$("#v-circle [data-ch46],#v-circle .ch46,#v-circle .cn46 *").length+$$("#v-circle button").length);ok(r>3,"the Council's chamber is drawn and can be clicked ("+r+" parts)");
r=await p.evaluate(()=>{const out=[];for(const s of ["Cells","Prisoners","The Council","Sit-downs","The Circle"]){manage("missions",s);out.push(G.ui.tab+"|"+G.ui.sub.circle);}return out;});
ok(r[0]==="circle|Cells"&&r[1]==="circle|Cells"&&r[2]==="circle|The Council"&&r[3]==="circle|Sit-downs"&&r[4].startsWith("circle|"),"the old links land in the Circle ("+r.join(" · ")+")");
r=await p.evaluate(()=>{G.prisoners=G.prisoners||[];const n0=G.prisoners.length;const L=W.people[0];G.prisoners.push({id:L.id,name:L.name,fac:L.fac,day:Math.floor(G.t),dist:"dtla"});manage("circle","Cells");const t=$("#v-circle").innerText;const has=/Taken in the early days/.test(t)&&t.includes(L.name);G.prisoners.length=n0;manage("circle","Cells");return {has,gone:!/Taken in the early days/.test($("#v-circle").innerText)};});
ok(r.has&&r.gone,"an early prisoner shows on Cells, and the block goes when nobody is held");

/* 4. Missions: eight sub-tabs in the owner's order, each its own page */
r=await p.evaluate(()=>({m:MERGE26.missions.map(x=>x[0]).join(","),jobs:MERGE26.missions.find(x=>x[0]==="Jobs")[1].join(","),all:MERGE26.missions.map(x=>x[1].length).join("")}));
ok(r.m==="Start here,The Path,Jobs,Quests,Expansion,Records","Missions reads "+r.m+" (v103, v159)");ok(r.jobs==="Raids,Heists,Jail Breakout,Scientist Retrieval,Completed Jobs,Bait Run"&&r.all==="126323","Jobs holds Raids, Heists, Jail Breakout, Scientist Retrieval (v244), Completed Jobs and Bait Run (v345); the groups hold "+r.all);
for(const s of ["The Path","Chapters","Conquest","Master Plans","Goals","Hall of Fame","The Ledger","Raids","Heists","Now"]){await go("missions",s);r=await p.evaluate(()=>{const v=$("#v-missions");return {on:v.classList.contains("on"),len:v.innerText.length,tiles:v.querySelectorAll(".tl26").length};});ok(r.on&&r.len>200&&(await over())<=2,"Missions › "+s+" draws and fits one view");}
/* the Path: the road, the chapter's rows, the HOW box — nothing else */
await go("missions","The Path");
r=await p.evaluate(()=>{const v=$("#v-missions");return {road:v.querySelectorAll(".rd59 [data-ch59]").length,cards:v.querySelectorAll(".cc59").length,rows:v.querySelectorAll(".cc59 .sr59,.cc59 [class*=sr]").length,how:!!v.querySelector(".how70,[data-how70]"),h3:[...v.querySelectorAll("h3")].map(h=>h.textContent.trim().slice(0,24)),goals:v.querySelectorAll("table,details,.gc27,.mp22").length>0||v.querySelectorAll("h3").length>2};});
ok(r.road>=10&&r.cards===1&&r.how&&!r.goals,"the Path page is the road ("+r.road+" seals), one chapter and the HOW box — nothing under it");
r=await p.evaluate(()=>{const v=$("#v-missions"),t0=(v.querySelector(".cc59 b")||{}).textContent;const L=[...v.querySelectorAll(".rd59 [data-ch59]")];const e=L[3];e.click();const v2=$("#v-missions");const t1=(v2.querySelector(".cc59 b")||{}).textContent;const back=v2.querySelector("[data-pt79]");const hasBack=!!back;if(back)back.click();return {t0,t1,hasBack,t2:($("#v-missions .cc59 b")||{}).textContent};});
ok(r.t0&&r.t1&&r.t0!==r.t1&&r.hasBack&&r.t2===r.t0,"a seal shows that chapter (“"+r.t1+"”), BACK TO IT returns to yours (“"+r.t2+"”)");
/* Chapters: the same look */
await go("missions","Chapters");
r=await p.evaluate(()=>{const v=$("#v-missions");const n=v.querySelectorAll(".rd79 [data-ch79]").length,t0=v.querySelector(".cc59")?v.querySelector(".cc59").innerText.slice(0,60):"";v.querySelectorAll(".rd79 [data-ch79]")[1].click();const v2=$("#v-missions");return {n,t0,t1:v2.querySelector(".cc59")?v2.querySelector(".cc59").innerText.slice(0,60):"",sel:G.ui.ch79,rows:v2.querySelectorAll(".cc59 .sr59").length,how:[...v2.querySelectorAll(".ii")].some(x=>/pages/.test(x.dataset.tip||""))};});
ok(r.n===6&&r.sel===1&&r.t0!==r.t1&&r.rows>=1&&r.how,"Chapters: six seals on a road, a click opens that chapter's pages ("+r.rows+" rows) with the HOW behind the ⓘ");
/* Conquest: a city opens as a popup */
await go("missions","Conquest");
r=await p.evaluate(()=>{const v=$("#v-missions"),b=v.querySelector("[data-cq29]");if(!b)return {n:0};const html0=v.innerHTML.length;b.click();const m=$("#modal");return {n:v.querySelectorAll("[data-cq29]").length,pop:m.classList.contains("on")&&!!m.querySelector(".cq79p"),steps:m.querySelectorAll(".wy79 > *, .wy79 li, .wy79 .li62").length,same:Math.abs($("#v-missions").innerHTML.length-html0)<50,cq:G.ui.cq26||""};});
ok(r.n>=5&&r.pop&&r.steps>=5&&r.same,"Conquest: a city opens as a popup with its five steps; the page behind stays as it was");await closeAll();
/* Jobs: INTEL and REPORTS sit with GETAWAY and HAUL ROOM (v96: the Board left Jobs, its contracts are in Quests) */
await go("missions","Raids");
r=await p.evaluate(()=>{const v=$("#v-missions"),m=$("#modal");const btn=[...v.querySelectorAll("[data-j96]")].map(b=>b.dataset.j96);v.querySelector('[data-j96="intel"]').click();const pop=m.classList.contains("on")&&!!m.querySelector(".jb79p");m.classList.remove("on");try{STK32.length=0;}catch(e){}
	manage("missions","Reports");const pop2=G.ui.sec26["missions|Jobs"]==="Completed Jobs"&&!!document.querySelector("#v-missions .jc345");m.classList.remove("on");try{STK32.length=0;}catch(e){}
	manage("missions","Contracts");const a=ui93().w;manage("missions","Intel");const b2=G.ui.sec26["missions|Jobs"];const ip=m.classList.contains("on");m.classList.remove("on");try{STK32.length=0;}catch(e){}return {btn:btn.join(","),pop,pop2,a,b2,ip};});
ok(r.btn==="intel"&&r.pop&&r.pop2,"Jobs: 🔎 INTEL and 📋 REPORTS : the pop-up, and Completed Jobs (v345)");ok(r.a==="ct"&&r.b2==="Raids"&&r.ip,"the old Contracts link lands on Quests › Contracts, Intel opens its popup over Raids");

/* 5. the Hall of Fame by house */
await p.evaluate(()=>{G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));});
await go("missions","Hall of Fame");
r=await p.evaluate(()=>{const A=achs79(),by={};A.forEach(a=>by[a.g]=(by[a.g]||0)+1);const ids=new Set(A.map(a=>a.id));return {tabs:[...$$("#v-missions [data-hf79]")].map(b=>b.dataset.hf79).join(","),by,n:A.length,uniq:ids.size,old:ACH20.every(a=>OLD79[a[0]]),city:A.filter(a=>/^(bc3|bc8|bk1|bk2|bl2|bcm|pk|pc):Los Angeles$/.test(a.id)).length,hold:H35.every(h=>ids.has("h_open:"+h.id)),br:A.filter(a=>a.id.startsWith("h_br:")).length,mig:G.v79.mig,due:(G.v78.due||[]).filter(d=>d.k==="hf").length,oldMarked:Object.values(G.v79.ach).every(x=>x.old)};});
ok(r.tabs==="catt,b17,hold,ppl,rec,lg"&&r.by.catt>=30&&r.by.b17>=25&&r.by.hold>=30&&r.by.ppl>=14&&r.n===r.uniq,"five tabs and the champions (v212) — La Cattedrale "+r.by.catt+", Bone 17 "+r.by.b17+", Holdings "+r.by.hold+", Our People "+r.by.ppl+" plaques");
ok(r.old&&r.city===8&&r.hold&&r.br>=20,"every old achievement has a house; each city gets its eight plaques; every holding and "+r.br+" branches have theirs");
ok(!r.mig&&r.due===0&&r.oldMarked,"what was already true on the first day hangs without a reward (nothing waits)");
for(const g of ["catt","b17","hold","ppl","rec"]){r=await p.evaluate(g=>{$('#v-missions [data-hf79="'+g+'"]').click();const v=$("#v-missions");return {g:G.ui.hf79,n:v.querySelectorAll("[data-a79]").length,tbl:!!v.querySelector("table"),pg:v.querySelectorAll(".pg71:not(.bx78) .pager71,.pgr71").length};},g);ok(r.g===g&&(g==="rec"?r.tbl:r.n>=14)&&(await over())<=2,"the "+g+" tab shows "+(g==="rec"?"the records":r.n+" plaques")+" on one view");}
/* the numbers can be reached */
r=await p.evaluate(()=>{let mx=0,kg=0;const P=[...new Set((G.lines||[]).map(l=>l.prod))];["coke","heroin","meth","fent","crack","weed","qp","gr","lg"].concat(P).forEach(pr=>{for(let pu=0;pu<4;pu++)for(let t=0;t<4;t++){try{const I=lineInfo(pr,pu,t);if(I&&I.net>mx)mx=I.net;if(I&&I.out<1000&&I.out>kg)kg=I.out;}catch(e){}}});return {mx,kg,earn:V79.earn,k:V79.kg};});
ok(r.mx>=r.earn[2]&&r.kg*12*3>=r.k[0],"the earner plaques can be reached: the best corner nets "+r.mx+" a month (gold asks "+r.earn[2]+"); three crews sell "+Math.round(r.kg*36)+" kg a year (bronze asks "+r.k[0]+")");
/* a house plaque: earned → waits → collected */
r=await p.evaluate(()=>{window._o79=ownK79;ownK79=k=>k==="wh"?1:_o79(k);AC79=null;const d0=G.dirty,u0=G.rep23.U;G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));const due=has78("hf:c_wh1"),inList=list78().some(x=>x.id==="hf:c_wh1"),held=G.dirty;renderPage("missions");$('#v-missions [data-hf79="catt"]').click();const tile=$('#v-missions [data-a79="c_wh1"]');const gold=tile&&tile.classList.contains("du79")&&/✔ COMPLETE/.test(tile.textContent);
	const d1=G.dirty;tile.click();const paid=G.dirty-d1,rc=$("#modal").classList.contains("on")?$("#modal").innerText.slice(0,160):"";$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}return {due,inList,gold,paid,name:G.rep23.U-u0,rc,still:has78("hf:c_wh1"),E:G.v79.ach.c_wh1,chip:($("#ms78 i")||{}).textContent};});
ok(r.due&&r.inList&&r.gold,"a first warehouse: the plaque turns gold with ✔ COMPLETE and waits under 🎯 MISSIONS");
ok(r.paid===5000&&!r.still&&r.E&&r.E.paid===1&&/Hall of Fame/.test(r.rc),"a click collects it: +$5,000 dirty and a receipt (“"+r.rc.replace(/\s+/g," ").slice(0,60)+"”)");
r=await p.evaluate(()=>{$('#v-missions [data-hf79="catt"]').click();const t=$('#v-missions [data-a79="c_wh1"]');t.click();const m=$("#modal"),pop=m.classList.contains("on")&&!!m.querySelector(".hf79p"),txt=m.innerText;m.classList.remove("on");try{STK32.length=0;}catch(e){}return {pop,earned:/Earned/.test(txt),rew:/dirty/.test(txt)};});
ok(r.pop&&r.earned&&r.rew,"a click on a plaque opens its sheet: when it was earned and what it paid");
/* a person's plaque: bonus for them, a favour for the family */
r=await p.evaluate(()=>{const n=(Object.values(G.v35.br||{}).find(b=>b.head)||{}).head||G.crew[0];window._t79=topCrew79;topCrew79=min=>min<=300000?n:"";AC79=null;const k0=Object.keys(G.known).length,d0=G.dirty,b0=G.bank;G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));
	const due=["p_earn1","p_earn2","p_earn3"].map(x=>has78("hf:"+x)),who=(G.v79.ach.p_earn2||{}).n;/* Session 114: counted from the collect on — the day before it can show a spot of its own */const kc=Object.keys(G.known).length;do78("collect","hf:p_earn2");const rc=$("#modal").innerText;$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const k1=Object.keys(G.known).length;
	do78("collect","hf:p_earn1");const rc2=$("#modal").innerText;$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}topCrew79=_t79;AC79=null;return {n,due,who,known:k1-kc,rc:rc.replace(/\s+/g," ").slice(0,200),rc2:rc2.replace(/\s+/g," ").slice(0,200),cost:(d0-G.dirty)+(b0-G.bank)};});
ok(r.due[0]&&r.due[1]&&!r.due[2]&&r.who===r.n,"a corner that takes $300,000 gives "+r.n+" the bronze and the silver plaque, not the gold");
ok(/bonus/.test(r.rc)&&/loyalty/.test(r.rc)&&r.known===1&&/on the map/.test(r.rc),"the silver one pays a bonus, loyalty and a rival spot on the map"+(process.env.DBG?" "+r.known+" "+r.rc:""));
ok(/bonus/.test(r.rc2)&&/name in the book|every name/.test(r.rc2)&&r.cost<=0,"the bronze one brings a new name in the book; the bonus costs the player nothing");
/* kilos per city, counted on the 1st */
r=await p.evaluate(()=>{const C=G.sc24.crews,L=G.lines;const ln={id:"t79l",trap:"x",dist:"dtla",prod:"coke",pur:1,tier:1};L.push(ln);C.push({id:"t79c",dist:"dtla",line:"t79l",hustler:"X",dealers:[],lm28:50000});const k0=G.v79.kg["Los Angeles"]||0;kgMonth79();const k1=G.v79.kg["Los Angeles"]||0;C.pop();L.pop();return {add:k1-k0,out:lineInfo("coke",1,1).out};});
ok(r.add>0&&Math.abs(r.add-r.out)<0.01,"a crew that earned last month adds its kilos to the city's count (+"+r.add+" kg)");
/* the Consigliere collects what is left */
r=await p.evaluate(()=>{ownK79=k=>k==="wh"||k==="farm"?1:_o79(k);AC79=null;G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));const due=has78("hf:c_farm1"),d0=G.dirty;for(let i=0;i<V78.auto+2;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}ownK79=_o79;AC79=null;return {due,after:has78("hf:c_farm1"),paid:(G.v79.ach.c_farm1||{}).paid};});
ok(r.due&&!r.after&&r.paid===1,"a plaque left alone is collected by the Consigliere after "+(await p.evaluate(()=>V78.auto))+" days");

/* 6. Open Projects: the chosen one left, every project of the city as small boxes right */
await go("ops","Open Projects");
await p.evaluate(()=>{const c=counts85().c,t=TYPE85.map(T=>T.k).sort((a,b)=>(c[b].b+c[b].l)-(c[a].b+c[a].l))[0];$(`#v-ops [data-t85="${t}"]`).click();});await p.waitForTimeout(200);
r=await p.evaluate(()=>{const v=$("#v-ops"),m=v.querySelector(".md79");if(!m)return {};const g=m.querySelector(".mg79"),B=[...g.querySelectorAll("[data-mb79]")],gr=g.getBoundingClientRect(),last=B[B.length-1].getBoundingClientRect();const nx=m.querySelector('[data-nx79="1"]');const tot=+((m.querySelector(".mn79").textContent.match(/of (\d+)/)||[])[1]||0);
	return {left:m.querySelectorAll(".ml79 .pc59a").length,n:B.length,tot,cut:last.bottom>gr.bottom+2||last.right>gr.right+2,next:!!nx,name:(m.querySelector(".ml79 .pc59a b,.ml79 .pc59a h4")||{}).textContent,on:(g.querySelector(".mb79.on b")||{}).textContent,pg:v.querySelectorAll(".pg71").length,la:OP79.L.length,sel:v.querySelectorAll("select[data-pl79]").length};});
ok(r.left===1&&r.n>=8&&!r.cut&&r.pg===0,"one project stands on the left, "+r.n+" small boxes on the right, none cut off (v85: one type)");
ok((r.n===r.la&&!r.next)||(r.tot===r.la&&r.next),"the type's whole list is there: "+r.la+" projects, "+r.n+" on this view"+(r.next?" and NEXT for the rest":""));
r=await p.evaluate(()=>{const m=$("#v-ops .md79"),B=[...m.querySelectorAll("[data-mb79]")],id=B[3].dataset.mb79,nm=B[3].querySelector("b").textContent;const h0=m.querySelector(".ml79").innerHTML;B[3].click();const m2=$("#v-ops .md79");const on=m2.querySelector(".mb79.on");return {nm,left:m2.querySelector(".ml79").innerText.includes(nm),chg:m2.querySelector(".ml79").innerHTML!==h0,on:on&&on.dataset.mb79===id,btn:m2.querySelectorAll(".ml79 button").length};});
ok(r.left&&r.chg&&r.on&&r.btn>=1,"a click on a box puts “"+r.nm+"” on the left with its buttons "+JSON.stringify(r));
r=await p.evaluate(async()=>{const seen=new Set();let guard=0,pages=0;for(;;){const m=$("#v-ops .md79");m.querySelectorAll("[data-mb79]").forEach(b=>seen.add(b.dataset.mb79));pages++;const nx=m.querySelector('[data-nx79="1"]');if(!nx||nx.disabled||++guard>30)break;nx.click();await new Promise(z=>setTimeout(z,60));}const tot=OP79.L.length;const bk=$('#v-ops .md79 [data-nx79="-1"]');const hasBack=!!bk&&!bk.disabled;if(bk)bk.click();return {seen:seen.size,tot,pages,hasBack};});
ok(r.seen===r.tot&&(r.pages===1||r.hasBack),"every one of the "+r.tot+" projects is reachable ("+r.pages+" view"+(r.pages>1?"s, BACK returns":"")+")");
r=await p.evaluate(()=>{const m=$("#v-ops .md79"),b=m.querySelector(".ml79 [data-buy59a],.ml79 .buy,.ml79 button.gold,.ml79 button");return {b:b?b.textContent.trim().slice(0,30):""};});ok(!!r.b,"the left card keeps its actions ("+r.b+")");

/* 7. the cargo chart fills in by itself */
await go("ops","Cargo");
r=await p.evaluate(()=>{const add=()=>[...$$("#v-ops .cg74 .nd74.add b")].map(b=>b.textContent).join(",");const a0=add();const S=SPECS.find(s=>s.k==="farm"),W2=SPECS.find(s=>s.k==="wh");G.own.push({id:"t79f",k:"farm",spec:S.id,dist:G.own[0].dist,ready:0},{id:"t79w",k:"wh",spec:W2.id,dist:G.own[0].dist,ready:0});renderPage("ops");const a1=add(),box=!!$('#v-ops .cg74 [data-n74="t79f"]')&&!!$('#v-ops .cg74 [data-n74="t79w"]');G.own=G.own.filter(o=>o.id!=="t79f"&&o.id!=="t79w");renderPage("ops");return {a0,a1,box,a2:add()};});
ok(/Farms/.test(r.a0)&&/Warehouses/.test(r.a0)&&r.box&&!/Farms/.test(r.a1)&&!/Warehouses/.test(r.a1)&&r.a2===r.a0,"Cargo: the ＋ boxes ("+r.a0+") give way to the real farm and warehouse the moment they exist");
r=await p.evaluate(()=>{const b=$("#v-ops .cg74 .nd74.add");b.click();return G.ui.tab+"|"+(G.ui.sec26["ops|"+G.ui.sub.ops]||G.ui.sub.ops);});ok(/^ops\|/.test(r)&&!/Cargo/.test(r),"a ＋ box leads to the page where you build it ("+r+")");

/* 8. Holdings: the co-founders on one line each */
await go("ops","Holdings");
r=await p.evaluate(()=>{const L=[...$$("#v-ops .lctree45 .lcco45 .plt45")].filter(e=>e.offsetParent);return {n:L.length,h:Math.max(0,...L.map(e=>e.getBoundingClientRect().height))};});
ok(r.n===0||r.h<=44,"Holdings: a co-founder is one line ("+r.n+" plates, the tallest "+Math.round(r.h)+" px)");

/* 9. every page: nothing lies over a button */
r=await p.evaluate(async()=>{const out=[];let n=0;const pages=[];for(const t of TABS.map(x=>x[0])){if(["map","rep","proj","dossier"].includes(t))continue;const M=MERGE26[t],subs=SUBS[t]||[];const secs=M?[].concat(...M.map(m=>m[1])):(subs.length?subs:[""]);secs.forEach(s=>pages.push([t,s]));}
	for(const [t,s] of pages){$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}$("#tip").style.display="none";try{manage(t,s);}catch(e){out.push(t+"|"+s+" threw "+e.message);continue;}await new Promise(z=>setTimeout(z,30));
		const v=document.querySelector(".view.on");const L=[...v.querySelectorAll("button,select,input,summary,[data-go65],[data-o34],[data-p24],[data-b78],[data-c78],[data-a79],[data-mb79]")].filter(e=>{if(!e.offsetParent)return false;const r=e.getBoundingClientRect();if(r.width<6||r.height<6)return false;if(e.checkVisibility&&!e.checkVisibility({contentVisibilityAuto:true,opacityProperty:true,visibilityProperty:true}))return false;if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return false;const cs=getComputedStyle(e);return cs.visibility!=="hidden"&&cs.pointerEvents!=="none"&&+cs.opacity>0.05&&!e.disabled;});
		for(const e of L){n++;const r=e.getBoundingClientRect(),x=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),y=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2)),h=document.elementFromPoint(x,y);if(!h||h===e||e.contains(h)||h.contains(e))continue;if(e.closest(".rcb26"))continue;{let q=e.parentElement,off=0;for(;q&&q!==document.body;q=q.parentElement){const s=getComputedStyle(q);if(/auto|scroll|hidden|clip/.test(s.overflowY)){const z=q.getBoundingClientRect();if(y<z.top||y>z.bottom||x<z.left||x>z.right){off=1;break;}}}if(off)continue;}/* v275: scrolled out of its panel is not covered */{const zv=e.closest(".zv53");if(zv){const z=zv.getBoundingClientRect();if(y<z.top||y>z.bottom||x<z.left||x>z.right)continue;}}   /* v104: the tree opens zoomed on Luis; a card panned out of its frame is not covered */   /* the back of a flip card: it turns on hover */out.push(t+"|"+s+": "+e.tagName+"."+String(e.className).slice(0,20)+" under "+h.tagName+(h.id?"#"+h.id:"")+"."+String(h.className).slice(0,20));}}
	return {n,pages:pages.length,out};});
if(r.out.length)console.log(r.out.slice(0,10).join("\n"));ok(r.out.length===0&&r.n>1500,r.pages+" pages, "+r.n+" buttons and links: none lies under something else");

/* 10. an old save */
await closeAll();
r=await p.evaluate(async()=>{manage("missions","The Path");delete G.v79;G.ui.tab="missions";G.ui.sub.missions="The Circle";G.ui.sec26["missions|The Circle"]="Sit-downs";G.ui.sec26["missions|Jobs"]="Reports";delete G.ui.sub.circle;save();try{await SQ31;}catch(e){}return true;});
await p.waitForTimeout(900);await open(p);
r=await p.evaluate(()=>({v:!!G.v79,mig:G.v79&&G.v79.mig,tab:G.ui.tab,sub:G.ui.sub.circle,first:SUBS.circle[0],jobs:G.ui.sec26["missions|Jobs"],ms:G.ui.sub.missions}));console.log(JSON.stringify(r));
ok(r.v&&(r.sub===undefined||r.sub===r.first)&&(r.jobs===undefined||r.jobs==="Now"||r.jobs==="Raids")&&r.ms!=="The Circle","a save from before v79 loads; since v81 every tab opens on its first sub-tab ("+r.tab+")");r=await p.evaluate(()=>{showTab("missions");manage("missions","Jobs");return G.ui.sub.missions+"/"+(G.ui.sec26["missions|Jobs"]||"Now");});ok(r==="Jobs/Raids","Jobs opens on Raids (v96; "+r+")");
r=await p.evaluate(()=>{const hf=()=>(G.v78.due||[]).filter(d=>d.k==="hf"&&d.key.slice(0,2)!=="a:").length,d0=hf();G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");return {mig:G.v79.mig,n:Object.keys(G.v79.ach).length,old:Object.values(G.v79.ach).every(x=>x.old),due:hf()-d0};});
if(!(!r.mig&&r.n>=1&&r.old&&r.due===0))console.log(JSON.stringify(r));ok(!r.mig&&r.n>=1&&r.old&&r.due===0,"what the old save had already done hangs in the Hall ("+r.n+" plaques) without a second reward");

/* 11. the map window (golden rule 13) */
await p.evaluate(()=>showTab("map"));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push("MAPWIN "+e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector("#tabs button"));await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>({rail:[...document.querySelectorAll("#tabs button")].filter(b=>b.offsetParent).map(b=>b.dataset.tab).join(",")}));
ok(/^map,missions,circle,ops/.test(r.rail),"the map window's rail has the Circle too ("+r.rail+")");
bx=await mw.evaluate(()=>{const e=document.querySelector('#tabs [data-tab="map"]').getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2];});
await mw.mouse.move(bx[0]-300,bx[1]+200);await mw.mouse.move(bx[0],bx[1],{steps:4});await mw.waitForTimeout(500);
r=await mw.evaluate(()=>{const f=document.querySelector("#fly54");return !!(f&&f.classList.contains("on")&&f.offsetParent);});ok(!r,"and no hover menu on its Map icon either");
await mw.evaluate(()=>{const b=document.querySelector('#tabs [data-tab="circle"]');b.click();});await p.waitForTimeout(900);
r=await p.evaluate(()=>G.ui.tab);ok(r==="circle","a click on the Circle in the map window opens it on the main screen");
console.log(errs.length?"PAGE ERRORS "+errs.slice(0,5).join(" || "):"no page errors");
await b.close();})();
