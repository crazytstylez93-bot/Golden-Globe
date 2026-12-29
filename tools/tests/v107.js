/* v107 (Session 51): the Organigram (the Pope · the Council · the capos per state · made men · the branches, − / ＋ between tiers),
   the Bone 17 tree (crown → commander → lieutenants → crews, hustler on top, by state and city), Sit-downs (organisations left, four chairs,
   the table right), the seat picker on Everyone, and "how do I get there" popups for every blocked action. Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);const path=require('path');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};G.cash=5e7;G.dirty=5e7;});
let r=await p.evaluate(()=>BUILD_ID);T(/^v1(0[7-9]|[1-9]\d)|^v[2-9]\d\d/.test(r),"BUILD_ID "+r);
const shut=()=>p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;});
/* 1. the Organigram */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));manage("crew","Organigram");await w(700);const L=$("#v-crew .lr107");if(!L)return {no:1};
	const heads=[...L.querySelectorAll(":scope>.lc107>.lh107,:scope>.lc107 .lh107")].map(x=>x.textContent.trim().toUpperCase());
	const capos=L.querySelectorAll(".tr308 .cc308>.hn26:not(.add43c)").length,cap=[...L.querySelectorAll(".tr308 .cc308>.hn26:not(.add43c)")].map(x=>x.textContent).join("|");
	const tg=L.querySelectorAll("[data-tg107]").length,br=L.querySelectorAll(".br107 .bc107").length;
	const b=L.querySelector(".tr308 .cc308 .hn26>b"),cs=b&&getComputedStyle(b);const wrap=b?b.scrollWidth<=b.clientWidth+1:false;
	return {heads,capos,cap,tg,br,seats:G.v43c.capo.length,c0:G.v43c.capo[0].c,wrap};});
T(!r.no,"the Organigram draws the v107 tiers");
T(r.heads&&/POPE/.test(r.heads[0])&&/COUNCIL/.test(r.heads[1])&&r.heads.some(h=>/BRANCH/.test(h)),"the order: Pope · Council · the tree · the Branches ("+(r.heads||[]).join(" · ")+")");
T(r.seats===1&&r.c0==="California","one capo seat: California ("+r.seats+", "+r.c0+")");T(/California/i.test(r.cap),"its card reads Capo California");T(r.wrap,"the capo's title is not cut off");
T(r.tg>=3,"− / ＋ sit between the tiers ("+r.tg+")");T(r.br>=4,"the branches stand in columns ("+r.br+")");
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));const t=$('#v-crew [data-tg107]');const n0=$$("#v-crew .lr107 .hn26").length;t.click();await w(500);
	const n1=$$("#v-crew .lr107 .hn26").length;const t2=$('#v-crew [data-tg107]');t2.click();await w(500);return {n0,n1,n2:$$("#v-crew .lr107 .hn26").length};});
T(r.n1<r.n0&&r.n2===r.n0,"− folds the tiers after it and ＋ opens them again ("+r.n0+" → "+r.n1+" → "+r.n2+")");
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));ACT43C.addCapo();await w(300);const C=G.v43c.capo;const o={n:C.length,c:C[C.length-1].c};C.pop();G.v43c.seq++;return o;});
T(r.n===2&&r.c&&r.c!=="California","a new capo seat takes the next state or country ("+r.c+")");
/* 2. the Bone 17 tree */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));const h=G.own.find(o=>o.id==="own_h24");G.stash.coke=200;const c0=GEO.dist[h.dist];
	const D=DISTRICTS.filter(d=>GEO.dist[d.id]).sort((a,b)=>Math.hypot(GEO.dist[a.id].cx-c0.cx,GEO.dist[a.id].cy-c0.cy)-Math.hypot(GEO.dist[b.id].cx-c0.cx,GEO.dist[b.id].cy-c0.cy));
	["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Vic Moreno"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);for(const d of D){if(!freeCorners24(d))continue;const k=G.sc24.crews.length;quiet13(()=>newCrew25(d.id,{hustler:n,house:h.id,prod:"coke",pur:0,tier:0,arm:0,veh:""}));if(G.sc24.crews.length>k)break;}});
	manage("crew","Bone 17 Tree");await w(800);const v=$("#v-crew"),L=v.querySelector(".lr107.b17");if(!L)return {no:1};const R=v.getBoundingClientRect();
	const heads=[...L.querySelectorAll(".lh107")].map(x=>x.textContent.trim().toUpperCase());const cw=[...L.querySelectorAll(".cw107")];
	const top=cw[0]&&cw[0].querySelector(".ch107 em"),over=[...L.querySelectorAll(".cw107,.mo107")].filter(e=>e.getBoundingClientRect().right>R.right+2).length;
	return {heads,crews:G.sc24.crews.length,cards:cw.length,more:!!L.querySelector(".mo107"),hus:top&&/HUSTLER/i.test(top.textContent),over,city:!!v.querySelector('[data-b107c="Los Angeles"].on'),pk:["[data-cr107]","[data-cm107]","[data-lt107]"].every(q=>v.querySelector(q))};});
T(!r.no,"Family & Crew › Bone 17 › Bone 17 Tree draws the tree");T(r.heads&&/CROWN/.test(r.heads[0])&&/COMMANDER/.test(r.heads[1])&&/LIEUTENANT/.test(r.heads[2])&&/CREW/.test(r.heads[3]),"crown → commander → lieutenants → crews ("+(r.heads||[]).join(" · ")+")");
T(r.crews>=4&&r.cards>=3&&(r.more||r.cards===r.crews),"the crews show four a column, any rest behind ＋N ("+r.cards+" of "+r.crews+")");T(r.hus,"the hustler on top of every crew");T(r.over===0,"nothing runs past the page's edge");
T(r.city,"Los Angeles is picked on the left, under its state");T(r.pk,"🪑 PICK on the crown, the commander and the lieutenant");
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));const c=$("#v-crew [data-cw107]");if(!c)return {no:1};c.click();await w(500);const m=$("#modal");const o={on:m.classList.contains("on")};return o;});
T(!r.no&&r.on,"a click on a crew opens it");await shut();
/* 3. Sit-downs */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));const pk=G.crew.filter(n=>n!=="Luis Virelli"&&!/Virelli/.test(n)).slice(0,2);G.hc=G.hc||{};G.hc.Underboss=pk[0];G.hc.Consigliere=pk[1];
	manage("missions","Sit-downs");await w(800);const v=$("#v-circle.on")||$("#v-missions");const S=v.querySelector(".sd107");if(!S)return {no:1,pk};
	const list=S.querySelectorAll(".so107").length,chairs=S.querySelectorAll(".cc107 .cb107").length;const txt=S.querySelector(".cc107").textContent;
	const t0=S.querySelector(".st107").textContent.slice(0,60);const b=[...S.querySelectorAll(".so107")][1];const id=b.dataset.so107;b.click();await w(700);
	const S2=(($("#v-circle.on")||$("#v-missions")).querySelector(".sd107"));const t1=S2.querySelector(".st107").textContent.slice(0,60);const on=S2.querySelector(".so107.on");
	return {list,chairs,ub:txt.includes(short22(pk[0])),cg:txt.includes(short22(pk[1])),luis:/Luis/.test(txt),chg:t0!==t1,on:on&&on.dataset.so107===id,side:side46("g").length,how:!!S2.querySelector("[data-ch107]")};});
T(!r.no,"Missions › The Circle › Sit-downs draws the new page");T(r.list>=6,"the organisations of the kind stand in a list on the left ("+r.list+")");
T(r.chairs===4&&r.luis,"four chairs, Luis in the first");T(r.ub&&r.cg,"the Underboss and the Consigliere fill their chairs by themselves");
T(r.chg&&r.on,"a click on another organisation opens its table on the right");T(r.side>=2,"the table counts them as ours at the sit-down ("+r.side+")");T(r.how,"every chair has 🪑 CHANGE");
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));const b=(($("#v-circle.on")||$("#v-missions"))).querySelector("[data-ch107]");b.click();await w(600);const m=$("#modal");
	return {on:m.classList.contains("on"),tab:(m.querySelector("[data-tb98].on,.tb98.on,[data-t98].on")||{}).textContent||"",rows:m.querySelectorAll("[data-pk98]").length,pg:(m.textContent.match(/1–\d+ of \d+/)||[""])[0]};});
T(r.on&&r.rows>0,"🪑 CHANGE opens the seat picker ("+r.rows+" rows)");await shut();
/* 4. the seat picker opens on Everyone */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));G.ui.s98={};manage("crew","Organigram");await w(700);const b=$('#v-crew [data-pk99="hc"]')||$('#v-crew .pk99');if(!b)return {no:1};b.click();await w(700);
	const m=$("#modal"),txt=m.textContent;const rows=[...m.querySelectorAll("[data-pk98]")].filter(x=>x.getClientRects().length);const jobs=rows.map(x=>!!(x.closest(".hj106")||x.closest("[class*=hj106]")));
	const first=jobs.indexOf(true),afterFree=first<0||jobs.slice(first).every(Boolean);
	return {all:/Everyone/.test(txt),allOn:!!m.querySelector('[data-tb98="all"].on,[data-t98="all"].on')||/everyone — our people/.test(txt),n:rows.length,pg:(txt.match(/1–20 of (\d+)/)||[])[1],afterFree};});
T(!r.no&&r.all&&r.allOn,"the picker opens on 🌐 Everyone");T(r.n<=20&&+r.pg>20,"20 a page of everybody ("+r.n+" of "+r.pg+")");T(r.afterFree,"those with a job come last");
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));const nx=[...$$("#modal [data-pg106]")].find(b=>/NEXT/.test(b.textContent));if(!nx)return {no:1};nx.click();await w(500);return {pg:($("#modal").textContent.match(/21–\d+ of \d+/)||[""])[0]};});
T(!r.no&&r.pg,"NEXT 20 turns the page ("+r.pg+")");await shut();
/* 5. how do I get there */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));G.rep.respect=0;delete G.met[ADRI107];prof24(ADRI107);await w(700);const b=$('#modal [data-a40="meet"]');if(!b)return {no:1};b.click();await w(600);
	const m=$("#modal"),hw=m.querySelector(".hw107p,.pop.hw107p")||m.querySelector('[class*="hw107"]');return {hw:!!hw,resp:/Respect|Lv\s*\d|level \d/i.test(m.textContent),intro:!/introduction/i.test((m.querySelector(".hw107")||m).textContent.replace(/Needs an introduction/,"")),go:m.querySelectorAll("[data-wy107]").length,stk:STK32.length};});
T(!r.no&&r.hw,"a red 🤝 Meet on Adri's page opens HOW DO I GET THERE");T(r.resp,"it names what is missing (since v115 a level of the name)");T(r.go>=2,"with ways to get it, each with GO ➜ ("+r.go+")");T(r.stk>=1,"over the person page (Close returns to it)");
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));$("#modal [data-wy107]").click();await w(1500);const h=$(".hl107"),bb=$("#hl107b");return {tab:G.ui.tab,hl:!!h,bub:!!bb&&bb.classList.contains("on")};});
T(r.hl&&r.bub,"GO opens the right page and lights the thing to press ("+r.tab+")");await shut();
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));manage("crew","Recruit");await w(800);const L=[...$$("#v-crew .lockbox")].find(l=>/Meet Adri/.test(l.textContent));if(!L)return {no:1};
	const b=L.querySelector("[data-how107]");if(!b)return {nob:1};b.click();await w(500);const m=$("#modal");const o={on:m.classList.contains("on"),names:/Adri/.test(m.textContent)&&/Vic/.test(m.textContent)};
	m.querySelector("[data-wy107]").click();await w(1500);const h=$(".hl107");o.page=!!$("#modal.on .pf40,#modal.on .pf49");o.meet=!!h&&h.dataset.a40==="meet";return o;});
T(!r.no&&!r.nob,"a lock box (Meet Adri or Vic) carries ❓ HOW DO I GET THERE?");T(r.on&&r.names,"its popup names the two people");T(r.page&&r.meet,"GO opens Adri's page and lights 🤝 Meet");await shut();
r=await p.evaluate(()=>{const L=["Not enough money: you need $25,000.","Needs Respect 4.","No free corner left here — take one from a rival first.","No free space there.","Know 50% about a hostile reporter first.","Own a plantation","No stakes yet — buy shares in a project first.","They want nothing to do with us (relation -34)."];return L.map(t=>parse107(t).map(x=>x.k).join(","));});
T(r.every(Boolean),"every kind of lock is read: "+r.join(" · "));
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));G.rep.respect=0;how107("Needs Respect 2.",{act:"Test"});await w(300);const t=$("#modal [data-tk107]");if(!t)return {no:1};t.click();await w(200);
	const n0=G.v107.trk.length;G.rep.respect=3;const A=(G.alerts||[]).length;dayTick(Math.floor(G.t)+1);G.t+=1;return {n0,n1:G.v107.trk.length,al:(G.alerts||[]).some(a=>/Unlocked/.test(a.title||""))};});
T(!r.no&&r.n0>=1,"🎯 TRACK IT keeps the need");T(r.n1<r.n0&&r.al,"the day it opens an alert says Unlocked");await shut();
/* 6. one view at the two heights */
for(const [t,s] of [["crew","Organigram"],["crew","Bone 17 Tree"],["missions","Sit-downs"]]){r=await p.evaluate(async([t,s])=>{const w=x=>new Promise(r=>setTimeout(r,x||400));manage(t,s);await w(800);const v=$(".view.page.on");return {sh:v.scrollHeight,ch:v.clientHeight,sw:v.scrollWidth,cw:v.clientWidth};},[t,s]);
	T(r.sh<=r.ch+4&&r.sw<=r.cw+4,s+" fits one view ("+r.sw+"×"+r.sh+" in "+r.cw+"×"+r.ch+")");}
/* 7. the old save */
await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v107;o.v43c.capo=[{n:"",c:"Los Angeles"},{n:"",c:"Chicago"},{n:"",c:""}];localStorage.setItem(SAVE_KEY,JSON.stringify(o));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);
r=await p.evaluate(()=>{pause();return {ok2:!!G.v107,C:G.v43c.capo.map(x=>x.c)};});
T(r.ok2&&r.C.length===1&&r.C[0]==="California","an old save keeps one capo seat, California ("+JSON.stringify(r.C)+")");
/* 8. the map window */
await p.evaluate(()=>{G.ui.tab="map";});const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G).catch(()=>{});await mw.waitForTimeout(1500);
const merr=[];mw.on('pageerror',e=>merr.push(e.message));r=await mw.evaluate(()=>{let o={};try{o.how=how107("Needs Respect 3.")===false;}catch(e){o.e=String(e);}return o;});await mw.waitForTimeout(500);
T(r.how&&!merr.length,"the map window opens without errors and leaves the how-to popups to the main window "+(merr[0]||""));
T(errs.length===0,"no page errors "+(errs.slice(0,3).join(" | ")));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
