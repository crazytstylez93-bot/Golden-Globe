/* v62 (Session 23): the look pass part 1 — the design language (typewriter labels, cards), the project popups (join · shares bought · ask · the answer),
   Finances › Overview › The Budget (periods, income / costs / profit, folds, year roll-ups, old saves) and Finances › Bribes & Law › Risk & Heat (rows, the place, the officials). */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};show59=function(){};paperSeen=1e9;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. the lettering */
r=await p.evaluate(()=>{manage("ops","Catalogue");const s=$("#v-ops .v9sum .card>span"),bb=$("#v-ops .v9sum .card>b");return {f:getComputedStyle(s).fontFamily,t:getComputedStyle(s).textTransform,n:getComputedStyle(bb).fontFamily};});
ok(/Courier|Mono/i.test(r.f)&&r.t==="uppercase"&&/Courier|Mono/i.test(r.n),"summary cards: typewriter small caps over a typewriter number ("+r.f.split(",")[0]+")");
/* 2. the project popups */
r=await p.evaluate(()=>{G.cash+=1e9;const x=prjAll().find(x=>prjPhase(x.p,PMON())<3&&x.p.size==="small");prjWindow(x.p.id);const m=$("#modal.on .p62");
	const q0=+$("#modal .q62 b").textContent;$('#modal [data-q62="1"]').click();const q1=+$("#modal .q62 b").textContent;return {id:x.p.id,frame:!!m,ring:!!$("#modal .pjw88"),tl:$$("#modal .pr88").length,st:$$("#modal .ir88").length+$$("#modal .og88").length,q0,q1,go:!!$("#pjGo")};});
ok(r.frame&&r.ring&&r.tl===5&&r.st>=2&&r.go,"the project window (v88): the frame, five phases, the organiser and investors, BUY SHARES");ok(r.q1===r.q0+1,"＋ adds a position ("+r.q0+" → "+r.q1+")");
r=await p.evaluate(()=>{$("#pjGo").click();return {h:$("#modal.on .p62 .hd62 h3")?.textContent,stamp:$("#modal.on .stp62")?.textContent,lines:$$("#modal.on .rl62 .ln62").length,ppl:$$("#modal.on .pp62>div").length};});
ok(r.h==="Shares bought"&&r.stamp==="PAID"&&r.lines>=5&&r.ppl>0,"JOIN ends with the receipt: "+r.stamp+", "+r.lines+" lines, "+r.ppl+" new contacts");
r=await p.evaluate(()=>{Object.values(G.proj.contacts).forEach(c=>{c.rel=95;c.rk=4;});$("#modal").classList.remove("on");const y=prjAll().find(z=>prjPhase(z.p,PMON())<3&&z.p.size==="small"&&!prjMine(z.p.id).length&&prjFree(z.p,prjPhase(z.p,PMON()))>2);
	askPop59a(y.p.id);const rows=$$("#modal .ar62").length;/* the answer is a seeded roll (95% at best): ask the first contact whose roll says yes, so the receipt read below is the YES one on every seed */
	const bs=[...document.querySelectorAll("#modal [data-ago59a]")],yes=bs.find(b=>{const cid=b.dataset.ago59a.split("|")[0],c=G.proj.contacts[cid];return c&&rng(G.seed+"|ask59a|"+y.p.id+"|"+cid+"|"+Math.floor(G.t))()*100<chance59a(c);})||bs[0];yes.click();return {rows,h:$("#modal.on .p62 .hd62 h3")?.textContent,stamp:$("#modal.on .stp62")?.textContent};});
ok(r.rows>0&&r.h==="Shares bought"&&r.stamp==="YES","ask a contact: "+r.rows+" rows, the answer "+r.stamp);
/* 3. The Budget */
const src=fs.readFileSync('audit30.js','utf8');const setup=src.slice(src.indexOf("const r=await p.evaluate(()=>{")+"const r=await p.evaluate(()=>{".length,src.indexOf("return {own:G.own.length"));
await p.evaluate(()=>$("#modal").classList.remove("on"));await p.evaluate(new Function(setup));
r=await p.evaluate(()=>{show59=function(){};const q=Q13;Q13=1;for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));}Q13=q;$("#modal").classList.remove("on");
	manage("fin","The Budget");const v=$("#v-fin"),pos=[...v.querySelectorAll(".tl26 b")].map(x=>x.textContent);
	return {/* v67 */sec:G.ui.sec26["fin|The Books"],pos,rows:v.querySelectorAll(".br62, .rw73").length/* v73: the Budget opens side by side — rows are .rw73 there */,slices:v.querySelectorAll(".sl62").length,led:G.v36.led.length,all:G.v62.all.n,cr:!!G.v36.led[G.v36.led.length-1].cr62};});
ok(r.sec==="The Budget"&&r.pos.indexOf("The Budget")===r.pos.indexOf("The Books")+1,"The Budget sits right of The Books: "+r.pos.join(" · "));
ok(r.rows>=5&&r.slices>0&&r.all===r.led&&r.cr,`rows ${r.rows}, slices ${r.slices}; ${r.led} months closed and rolled up (${r.all}); crews kept per month`);
r=await p.evaluate(()=>{const v=()=>$("#v-fin");v().querySelector('[data-bm62="inc"]').click();/* v73: the deep drill lives in the Income view */v().querySelector('[data-bo62="hold"]').click();const f1=v().querySelectorAll(".fo62 .dr62").length;v().querySelector('[data-bo62="street"]').click();const f2=v().querySelectorAll(".fo62 .dr62").length;
	const out={f1,f2};for(const k of ["1m","6m","1y","5y","10y","all"]){v().querySelector(`[data-bp62="${k}"]`).click();out[k]=v().querySelector(".tt62>b").textContent;}
	v().querySelector('[data-bm62="out"]').click();out.out=v().querySelectorAll(".br62").length;v().querySelector('[data-bm62="pro"]').click();out.pro=v().querySelectorAll(".pr62").length;out.side=document.documentElement.scrollWidth>innerWidth;return out;});
ok(r.f1>=2&&r.f2>r.f1,`a click folds a row open: Holdings ${r.f1} boxes, + Street crews ${r.f2}`);ok(["1m","6m","1y","5y","10y","all"].every(k=>/\$/.test(r[k]))&&r.out>=8&&r.pro>=1&&!r.side,`six periods (1m ${r["1m"]} · all ${r.all}), costs ${r.out} rows, profit ${r.pro} rows, no sideways scroll`);
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v62;const u=upgrade(o);return {n:u.v62.all.n,led:u.v36.led.length,yrs:Object.keys(u.v62.yr).length};});ok(r.n===r.led&&r.yrs>=1,`old saves: the months still on the books fill the roll-up (${r.n} months, ${r.yrs} years)`);
/* 4. Risk & Heat */
r=await p.evaluate(()=>{manage("fin","Risk & Heat");const v=$("#v-fin");return {/* v67 */sec:G.ui.sec26["fin|Law"],rows:v.querySelectorAll(".rr62").length,tiles:v.querySelectorAll(".rk62t>*").length,chips:v.querySelectorAll(".rr62 .c62").length};});
ok(r.sec==="Risk & Heat"&&r.rows>0&&r.tiles===7&&r.chips===r.rows,`Risk by place: ${r.rows} places, a chip each, 7 tiles`);
r=await p.evaluate(()=>{const v=$("#v-fin");v.querySelector('.sgs62 [data-rk62="hot"]').click();const hot=$$("#v-fin .rr62").every(x=>/HOT/.test(x.querySelector(".c62").textContent));v.querySelector('.sgs62 [data-rk62="all"]').click();
	$("#v-fin .rr62").click();const up=$$("#modal.on .ev62 .li62").length;const t=$("#modal.on .hd62 h3").textContent;const bf=$("#modal.on [data-bf62]");$("#rkOff").click();
	return {hot,up,t,bf:!!bf,ag:$$("#modal.on .ag62").length,of:$$("#modal.on .of62").length,st:STK32.length};});
ok(r.hot,"the HOT chip keeps only hot places");ok(r.up>0&&r.bf&&/risk/.test(r.t),`the place: ${r.t}, ${r.up} lines, buildings open their file`);ok(r.ag>=3&&r.of>10&&r.st>=1,`⚖️ the officials here: ${r.ag} agencies, ${r.of} people, stacked (${r.st})`);
await p.evaluate(()=>{$("#modal #alClose").click();});await p.waitForTimeout(150);r=await p.evaluate(()=>({t:$("#modal.on .hd62 h3")?.textContent||""}));ok(/risk/.test(r.t),"✕ goes back to the place ("+r.t+")");
/* 5. Codex › Encyclopedia › A–Z */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;manage("codex","A–Z");const v=$("#v-codex"),n=v.querySelectorAll(".az62x").length;v.querySelector('[data-azk62="org"]').click();const orgs=$$("#v-codex .az62x").length;
	$('#v-codex [data-azl62="B"]').click();const b=$$("#v-codex .az62x b").every(x=>/^[^A-Za-z]*B/i.test(x.textContent));$("#v-codex .az62x")?.click();return {sub:SUBS.codex[0],n,orgs,b,file:$("#modal.on")!=null};});
ok(/^(Encyclopedia|Start here)$/.test(r.sub)&&r.n>20&&r.orgs>=1&&r.b&&r.file,`A–Z (v78: a long list opens on its first letter): ${r.n} cards, ${r.orgs} organisations, the letter B filters, a card opens its file`);
/* 6. part 2: power cards, the household file, the ledger in columns, the person file's ties */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;/* v82: the power cards are the ranking cards (.rc82) with how they stand to us; SHOW filters */manage("under","Rankings");const v=$("#v-under"),cards=v.querySelectorAll(".rc82").length,ops=v.querySelectorAll(".rc82 .rl82:not(.gold)").length;
	[...orgs34().values()].filter(o=>o.kind==="gang"&&o.fac).slice(0,2).forEach(o=>addRel(o.fac,-200));PW82=null;renderPage("under");$('#v-under [data-rf82="hos"]').click();const H=$$("#v-under .rc82");const hos=H.length>=1&&H.every(c=>/HOSTILE|COOL/.test(c.querySelector(".rl82").textContent));$('#v-under [data-rf82="all"]').click();$("#v-under .rc82 [data-o34]").click();return {cards,ops,hos,file:!!$("#modal.on"),nh:H.length};});
console.log(JSON.stringify(r));ok(r.cards>10&&r.ops===r.cards-1&&r.hos&&r.file,`power cards: ${r.cards} cards with the opinion bar, the hostile chip filters, a card opens the file`);
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;manage("crew","Family");const b=$("#v-crew [data-hh62]");b&&b.click();return {btn:!!b,h:$("#modal.on .hd62 h3")?.textContent,boxes:$$("#modal.on .hm62").length,ties:$$("#modal.on .ti62").length};});
ok(r.btn&&r.boxes>0,`🏡 Household file: ${r.h}, ${r.boxes} members, ${r.ties} ties`);
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;G.ui.lc62={n:6,o:{}};manage("fin","The Books");const v=$("#v-fin"),cols=v.querySelectorAll(".lc62 thead th").length,r0=v.querySelectorAll(".lc62 tbody tr").length;v.querySelector('[data-lco62="catto"]').click();const r1=$$("#v-fin .lc62 tbody tr").length;
	$('#v-fin [data-lcn62="12"]').click();const c12=$$("#v-fin .lc62 thead th").length;$("#v-fin .lc62 thead th[data-ol36]").click();return {cols,r0,r1,c12,led:G.v36.led.length,pop:!!$("#modal.on")};});
ok(r.cols===Math.min(6,r.led)+2&&r.r1>r.r0&&r.c12===Math.min(12,r.led)+2&&r.pop,`ledger in columns: ${r.cols-2} months + so far, a fold adds ${r.r1-r.r0} rows, 12 months, a month's head opens its ledger`);
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;prof24("Aunt Sofia Virelli");return {chips:$$("#modal.on .pc49 .cx62").length,bars:$$("#modal.on .pc49 .mo62").length};});
ok(r.chips>0&&r.bars>0,`person file: ${r.chips} tie chips, ${r.bars} opinion bars`);
console.log(errs.length?"FAIL errors "+errs.slice(0,5).join(" | "):"no errors");await b.close();})();
