/* v80: Logistics — Map · Fleet Shop · Cash Runs · Cargo Runs · Routes; the Map page without its five link buttons; vehicle heat in fires (1–5),
   from price and looks; the vehicles by job on Cargo Runs (same buy popup); bikers for a cut of the cargo (routes used / total, kg a run, heat,
   the chance to be pulled over — lower for a strong club and for payroll in the states on the road); the Routes boxes and their popups.
   2560×1294 (the owner's window). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(900);};
await open(p);
const closeAll=()=>p.evaluate(()=>{$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const t=$("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await closeAll();await p.evaluate(([t,s])=>{if(s==="Cargo Runs"||s==="Contractors")go80(s);else manage(t,s);},[t,s]);await p.waitForTimeout(350);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
await p.evaluate(()=>{G.cash+=5e7;G.dirty+=2e7;G.rep.respect=20;G.payroll=G.payroll||{};});

/* 1. the tabs */
r=await p.evaluate(()=>({subs:SUBS.logistics.join("|"),m:MERGE26.logistics.map(m=>m[0]+":"+m[1].join(",")).join(" / "),menu:items54("logistics").map(x=>x[1]||x.t||x).join("|"),tut:["Fleet Shop","Cargo Runs","Contractors","Routes","Cash Runs","Map"].every(k=>!!TUTOR["logistics|"+k])}));
/* v103: Cash Runs + Cargo Runs + Contractors = Runs; the Map tab reads Network on screen */ok(r.subs==="Map|Fleet Shop|Runs|Routes","Logistics reads Map · Fleet Shop · Runs · Routes ("+r.subs+")");
ok(/Fleet Shop:Fleet \/ Runs:Cash Runs,Cargo Runs,Contractors \/ Routes:Distribution,Sea & Air Routes$/.test(r.m)&&r.tut,"Runs holds Cash Runs, the vehicles by job and the Contractors; Routes is Distribution and (since v175) Sea & Air Routes; every tab has its tutorial");
await go("logistics","Map");
r=await p.evaluate(()=>{const v=$("#v-logistics");return {links:v.querySelectorAll("[data-lgs23]").length,txt:/Cash runs|🏍️ Contractors|🧭 Distribution/.test(v.querySelector(".tb77")?v.querySelector(".tb77").innerText:""),map:!!v.querySelector("#lg23"),bar:[...v.querySelectorAll(".sub button")].map(x=>x.textContent.trim()).join("|")};});
ok(r.links===0&&!r.txt&&r.map,"Logistics › Map: the five link buttons are gone, the map stays");ok(r.bar==="Network|Fleet Shop|Runs|Routes","the sub-tab bar shows the four tabs in the owner's order ("+r.bar+")");
ok(await over()<=2,"the Map page is one view");

/* 2. the Fleet Shop: the market only, heat right behind the vehicle */
await go("logistics","Fleet");
await p.waitForTimeout(500);
r=await p.evaluate(()=>{const v=$("#v-logistics"),th=[...v.querySelectorAll("table.mk43 th")].map(x=>x.textContent.trim());const rows=[...v.querySelectorAll("table.mk43 tr")].filter(t=>t.querySelector("td"));
	return {sub:G.ui.sub.logistics,th:th.slice(0,3).join("|"),rows:rows.length,fires:rows.every(t=>{const f=t.children[1].querySelector(".fi80");return f&&+f.dataset.n80>=1&&+f.dataset.n80<=5&&/Heat \d of 5/.test(f.dataset.tip||"");}),stars:/★/.test(v.innerText),
		groups:v.querySelectorAll(".gtb43").length,tabs:[...v.querySelectorAll("[data-mk43]")].filter(x=>x.offsetParent).length,link:!!v.querySelector("[data-go80='Cargo Runs']"),pg:v.querySelectorAll(".pg71:not(.mr266),.bx78").length};});
ok(r.sub==="Fleet Shop"&&r.groups===0&&r.tabs===13&&r.link,"Fleet Shop: the market with its thirteen type tabs (v376) in sight, no job groups, a link to Cargo Runs");
ok(/^Vehicle\|Heat\|Price/i.test(r.th)&&r.fires&&!r.stars&&r.rows===16,"Heat stands right behind the vehicle, 1–5 fires with the sum on hover, no stars left ("+r.rows+" cars)");
ok(await over()<=2&&r.pg===0,"the shop is one view: the whole table, no name boxes "+JSON.stringify([await over(),r.pg]));
r=await p.evaluate(()=>{const bad=[];V10V.forEach(v=>{const H=heat80(v);if(v.stars!==H.n||H.n<1||H.n>5)bad.push(v.id);});const h=id=>VBY[id].stars;
	return {bad,arm:h("armsedan"),flor:h("florist"),hearse:h("hearse"),sports:h("sports"),beater:h("beater"),hcs:h("hcsedan"),dbl:h("double"),semi:h("semi"),gofast:h("gofast"),skiff:h("skiff"),jet:h("lightjet"),ultra:h("ultralight"),min:Math.min(...V10V.map(v=>v.stars)),max:Math.max(...V10V.map(v=>v.stars)),rows:heat80(VBY.armsedan).rows.length};});
ok(!r.bad.length&&r.min===1&&r.max===5,"every vehicle's heat is the sum of what it costs and how it looks (1 to 5)");
ok(r.arm===5&&r.sports>=4&&r.flor===1&&r.hearse===1&&r.beater===1&&r.hcs===1,"an armoured luxury sedan burns (5), a sports coupe "+r.sports+"; the florist's van, the hearse, a beater and a hidden compartment do not (1)");
ok(r.dbl>r.semi&&r.gofast>r.skiff&&r.jet>r.ultra&&r.rows>=3,"a double trailer over a branded semi, a go-fast boat over a skiff, a jet over an ultralight; the reasons are listed");
r=await p.evaluate(()=>{[...$$("#v-logistics [data-mk43]")].find(x=>x.dataset.mk43==="plane").click();const v=$("#v-logistics"),rows=v.querySelectorAll("[data-vb43]").length;v.querySelector("[data-vb43]").click();const pop=$("#modal .fp43"),o={rows,pop:!!pop,fire:!!(pop&&pop.querySelector(".fi80")),star:!!(pop&&/★/.test(pop.innerText))};$("#modal").classList.remove("on");G.ui.mk43="car";return o;});
ok(r.rows===11&&r.pop&&r.fire&&!r.star,"the plane tab lists 11 planes (v376); BUY opens the buy window, heat in fires there too");
await p.screenshot({path:'shots/v80_shop.png'});

/* 3. Cargo Runs: the vehicles by the job they do, the same buy popup */
await p.evaluate(()=>{["sedan","panel","muscle"].forEach(v=>{try{quiet13(()=>v10Buy(v));}catch(e){}});G.ui.g43="idle";});
await go("logistics","Cargo Runs");
r=await p.evaluate(()=>{const v=$("#v-logistics");return {sub:G.ui.sub.logistics,sec:G.ui.sec26["logistics|Runs"],groups:v.querySelectorAll(".gtb43").length,bk:!!v.querySelector('[data-gt43="bk"]'),filt:!!v.querySelector(".fl37"),cards:v.querySelectorAll(".vc43[data-f43]").length,add:!!v.querySelector('.vc43.add[data-pick43]'),market:v.querySelectorAll("[data-vb43]").length,
	tiles:[...v.querySelectorAll("[data-sec26]")].map(x=>x.dataset.sec26).join("|"),fire:!!v.querySelector(".vc43 .fi80")};});
ok(r.sub==="Runs"&&r.sec==="Cargo Runs"&&r.tiles==="Cash Runs|Cargo Runs|Contractors","Cargo Runs sits next to Cash Runs under Runs, with Contractors as the third tile");
ok(r.groups===8&&r.bk&&r.filt&&r.cards>=3&&r.add&&r.market===0&&r.fire,"the seven job groups and the biker routes, the place filter, the vehicle cards with their heat, ＋ Buy for this job — and no market on the page");
r=await p.evaluate(async()=>{$("#v-logistics [data-gt43='trap']").click();await new Promise(z=>setTimeout(z,200));const h=$("#v-logistics .gl43 h3").textContent;$("#v-logistics .vc43.add").click();await new Promise(z=>setTimeout(z,200));const pop=$("#modal .pk43"),o={h,pop:!!pop,title:pop?pop.querySelector("h3").textContent:"",buy:pop?pop.querySelectorAll("[data-vb43]").length:0,heat:pop?[...pop.querySelectorAll("th")].map(x=>x.textContent.trim())[1]:""};
	if(pop){pop.querySelector("[data-vb43]").click();await new Promise(z=>setTimeout(z,200));o.win=!!$("#modal .fp43");}$("#modal").classList.remove("on");return o;});
ok(/Trap-house providers/.test(r.h)&&r.pop&&/Trap-house/i.test(r.title)&&r.buy>=10&&/heat/i.test(r.heat)&&r.win,"＋ Buy for this job opens the same popup as before (“"+r.title.trim()+"”), and BUY there opens the buy window");
ok(await over()<=2,"Cargo Runs is one view");
await p.screenshot({path:'shots/v80_cargo.png'});

/* 4. the driver's car counts on a cash run */
r=await p.evaluate(()=>{const D=DISTRICTS.find(d=>GEO.dist[d.id]),S=SPECS.find(s=>s.k==="trap"&&specFits(s,findPlace(D.id))[0]);quiet13(()=>buyBuilding(S.id,D.id));const o=G.own.filter(x=>x.k==="trap").pop();o.ready=0;
	const f=n=>(G.fleet||[]).find(x=>x.v===n);G.v37.drv=G.v37.drv||{};const base=cvRisk(o,1000,0);G.v37.drv[o.id]={n:G.crew[0],veh:f("muscle").id,rule:"w"};const hot=cvRisk(o,1000,0);G.v37.drv[o.id].veh=f("sedan").id;const cold=cvRisk(o,1000,0);delete G.v37.drv[o.id];
	return {row:hot.rows.some(x=>/driver's car: heat 4 of 5/.test(x[0])&&x[1]===2),hot:hot.risk,cold:cold.risk,coldRow:cold.rows.some(x=>/heat 1 of 5/.test(x[0])&&x[1]===-1)};});
ok(r.row&&r.coldRow&&r.hot>=r.cold,"a cash driver in a muscle car adds 2 to the risk, in a family sedan it takes 1 off ("+r.hot+"% against "+r.cold+"%)");

/* 5. Contractors: a cut instead of a fee */
await go("logistics","Contractors");
r=await p.evaluate(()=>{const v=$("#v-logistics"),T=[...v.querySelectorAll("table")][0],TR=[...T.querySelectorAll("tr")].filter(t=>t.querySelector("td")),th=[...T.querySelectorAll("th")].map(x=>x.textContent.trim()).join("|"),rows=TR.map(t=>[...t.children].map(c=>c.innerText.trim()));
	return {th,n:rows.length,fee:/fee per route|\/mo/i.test(v.innerText),routes:rows.every(x=>/^\d+ \/ \d+$/.test(x[3])),kg:rows.every(x=>/^\d+ kg a run$/.test(x[4])),pct:rows.every(x=>/^[\d.]+% of the cargo$/.test(x[5])),fire:TR.every(t=>t.children[6].querySelector(".fi80")),ch:rows.every(x=>/%$/.test(x[7])),money:rows.some(x=>/\$\d{2},\d{3}$/.test(x[5]))};});
ok(/^Club\|Power\|Talks\|Routes\|Carries\|Cut\|Heat\|Pulled over/.test(r.th)&&r.n===10,"the ten clubs: Routes · Carries · Cut · Heat · Pulled over ("+r.th+")");
ok(!r.fee&&!r.money&&r.pct&&r.routes&&r.kg&&r.fire&&r.ch,"no fee in dollars any more: the cut in % of the cargo, routes used / total, kg a run, heat in fires, the chance to be pulled over");
r=await p.evaluate(()=>{const K=BIKERS.map(b=>club80(b[0])),D=dests80().map(q=>q.c),avg=c=>D.reduce((s,d)=>s+chance80(c,d).p,0)/D.length,t5=K.filter(k=>k.tier===5),t1=K.filter(k=>k.tier<=2);
	return {pct:Math.min(...t5.map(k=>k.pct))>Math.max(...t1.map(k=>k.pct)),cap:Math.min(...t5.map(k=>k.cap))>Math.max(...t1.map(k=>k.cap)),kg:Math.min(...t5.map(k=>k.kg))>Math.max(...t1.map(k=>k.kg)),ch:Math.max(...t5.map(k=>avg(k.c)))<Math.min(...t1.map(k=>avg(k.c))),a5:avg(t5[0].c).toFixed(1),a1:avg(t1[t1.length-1].c).toFixed(1),same:JSON.stringify(club80("Mongols MC"))===JSON.stringify(club80("Mongols MC")),
		diff:new Set(D.map(d=>chance80("Mongols MC",d).rows[0][1].toFixed(3))).size>10};});
ok(r.pct&&r.cap&&r.kg,"a stronger club asks a bigger cut, has more routes and carries more a run");ok(r.ch&&r.same&&r.diff,"and is pulled over less (on average "+r.a5+"% against "+r.a1+"%); every club has its own luck on every road, drawn once");
/* talks, the road picker, signing */
r=await p.evaluate(async()=>{const c="Mongols MC",d0=clean()+G.dirty;$('#v-logistics [data-bkt22="'+c+'"]').click();await new Promise(z=>setTimeout(z,250));const d=$("#deal72");if(d&&d.classList.contains("on")){const okb=d.querySelector(".ok72,[data-ok72],button.buy.g");if(okb)okb.click();await new Promise(z=>setTimeout(z,250));}
	if(!G.bk22[c])bkTalk22(c);const paid=d0-(clean()+G.dirty),talk=G.bk22[c]&&G.bk22[c].talk>G.t;G.bk22[c].talk=1;bkDaily22(Math.max(2,Math.floor(G.t)));$("#modal").classList.remove("on");return {paid,talk,open:G.bk22[c].open};});
ok(r.paid===10000&&r.talk&&r.open===1,"OPEN TALKS still costs $10,000 and the club answers in 14 days");
await go("logistics","Contractors");
r=await p.evaluate(async()=>{const c="Mongols MC";$('#v-logistics [data-bk80="pick|'+c+'"]').click();await new Promise(z=>setTimeout(z,300));const m=$("#modal"),pop=m.querySelector(".bk80p"),cards=pop?pop.querySelectorAll(".pc80").length:0,first=pop?pop.querySelector(".pc80"):null;
	const o={pop:!!pop,cards,chips:first?first.querySelectorAll(".st80").length:0,two:first?first.querySelectorAll(".ch80").length:0,tip:first?first.querySelector(".ch80").dataset.tip:""};
	const b=pop&&pop.querySelector('[data-sg80="Houston"]');if(b)b.click();await new Promise(z=>setTimeout(z,300));o.d=dests80().length;o.closed=!m.classList.contains("on");o.rt=rts80(c).map(x=>x.city).join(",");o.sync=G.bk22[c].routes;return o;});
ok(r.pop&&r.cards===r.d&&r.d>=24&&r.chips>=1&&r.two===2,"＋ ROUTE opens the road picker: "+r.cards+" cities, each with its states and the club's chance next to the hired trucks'");
ok(/road's own luck/.test(r.tip)&&/pack's heat/.test(r.tip)&&/Cops in the club's pocket/.test(r.tip)&&/California:/.test(r.tip),"the chance explains itself: the road's luck, the pack's heat, the distance, the cops in the club's pocket, state by state");
ok(r.closed&&r.rt==="Houston"&&r.sync===1,"SIGN puts the club on the road to Houston");
await p.waitForTimeout(300);
r=await p.evaluate(()=>{const v=$("#v-logistics"),c="Mongols MC",K=club80(c);const tabs=[...v.querySelectorAll(".bar71 button")];const rd=tabs.find(x=>/roads/i.test(x.textContent));if(rd)rd.click();
	const T=[...v.querySelectorAll("table")].find(t=>/States on the road/.test(t.textContent)),row=T?[...T.querySelectorAll("tr")].filter(t=>t.querySelector("td"))[0]:null,cells=row?[...row.children].map(x=>x.textContent.trim()):[];
	const club=[...v.querySelectorAll("table")][0],crow=[...club.querySelectorAll("tr")].find(t=>/Mongols/.test(t.textContent));
	return {road:cells[1]||"",states:row?row.querySelectorAll(".st80").length:0,week:cells[3]||"",cut:cells[4]||"",ch:cells[6]||"",used:crow?crow.children[3].textContent.trim():"",cap:K.cap,st:states80("Houston").join(">")};});
ok(/Los Angeles → Houston/.test(r.road)&&r.states===4&&r.st==="California>Arizona>New Mexico>Texas","the road is listed with the states it crosses ("+r.st+")");
ok(r.used==="1 / "+r.cap&&/kg$/.test(r.week)&&/%$/.test(r.cut)&&/%$/.test(r.ch),"routes used / total "+r.used+", this week "+r.week+", cut "+r.cut+", pulled over "+r.ch);
/* the club's total is a limit */
r=await p.evaluate(()=>{const c="Iron Horsemen MC",K=club80(c);G.bk22[c]={talk:0,open:1,routes:0};for(let i=0;i<K.cap+2;i++)ACT80.sign(c,"Las Vegas");return {n:rts80(c).length,cap:K.cap,sync:G.bk22[c].routes};});
ok(r.n===r.cap&&r.sync===r.cap,"a club cannot ride more routes than it has packs ("+r.n+" / "+r.cap+")");
/* the payroll on the road lowers the chance by itself */
r=await p.evaluate(()=>{const c="Mongols MC",a=chance80(c,"Houston"),t0=truck80("Houston"),v0=chance80(c,"Las Vegas").p;let k=0;W2.bribes.forEach(b=>{if((b.scope==="s:Texas"||b.scope==="s:Arizona")&&k<10&&/weigh|trucker|sheriff|customs/.test(b.role)){G.payroll[b.id]=Math.floor(G.t);k++;}});
	const z=chance80(c,"Houston"),t1=truck80("Houston"),v1=chance80(c,"Las Vegas").p,tx=z.st.find(s=>s.n==="Texas"),ca=z.st.find(s=>s.n==="California");
	return {k,a:a.p,z:z.p,t0:t0.p,t1:t1.p,v0,v1,tx:tx.ppl,txCut:tx.cut,ca:ca.ppl,row:z.rows.some(x=>/Your payroll on this road/.test(x[0])&&x[1]<0),sd:truck80("San Diego").raw,hou:truck80("Houston").raw,ny:truck80("New York City").raw};});
ok(r.k>=4&&r.z<r.a&&r.t1<r.t0&&r.tx>=1&&r.txCut>0&&r.row,"people on the payroll in Texas and Arizona: Houston falls from "+r.a+"% to "+r.z+"% for the club and from "+r.t0+"% to "+r.t1+"% for the trucks");
ok(r.v1===r.v0,"a road that does not pass there keeps its number (Las Vegas "+r.v0+"%)");
ok(r.sd===3&&r.hou>r.sd&&r.ny>r.hou&&r.ny<=18,"hired trucks: 3% inside California, more for every state further ("+r.hou+"% to Houston, "+r.ny+"% to New York at most)");
await go("logistics","Contractors");
r=await p.evaluate(()=>{const v=$("#v-logistics");const rd=[...v.querySelectorAll(".bar71 button")].find(x=>/roads/i.test(x.textContent));if(rd)rd.click();return {on:v.querySelectorAll(".st80.on").length,txt:[...v.querySelectorAll(".st80.on")].map(x=>x.textContent.trim()).join(" ")};});
ok(r.on>=1&&/👤/.test(r.txt),"the page shows the payroll in each state of the road ("+r.txt+")");
await p.screenshot({path:'shots/v80_contractors.png'});

/* 6. the load: the club carries what its pack can, the rest goes by truck; paid on delivery, nothing for a lost load */
r=await p.evaluate(()=>{const c="Mongols MC",K=club80(c),V=G.v31,day=Math.floor(G.t);G.stash.coke=5000;G.v31.grace=0;const n0=V.ship.length,m0=clean()+G.dirty;
	const sent=ship31("Houston","coke",K.kg+60,true),L=V.ship.slice(n0),bk=L.filter(s=>s.bk),tr=L.filter(s=>!s.bk),truckFee=m0-(clean()+G.dirty);
	const again=ship31("Houston","coke",50,true),L2=V.ship.slice(n0+L.length);
	return {kg:K.kg,sent,bk:bk.reduce((s,x)=>s+x.kg,0),tr:tr.reduce((s,x)=>s+x.kg,0),club:bk[0]&&bk[0].bk,truckFee,want:Math.round(60*HUB31.fee),stash:G.stash.coke,again:L2.length===1&&!L2[0].bk,used:rts80(c)[0].used};});
ok(r.bk===r.kg&&r.tr===60&&r.club==="Mongols MC"&&r.sent===r.kg+60,"a load of "+(r.kg+60)+" kg: "+r.bk+" kg ride with the club, 60 kg go by truck");
ok(r.truckFee===r.want&&r.used===r.kg&&r.again,"only the trucks are paid up front ("+r.truckFee+"); the pack is full for the week, the next load goes by truck");
r=await p.evaluate(()=>{const c="Mongols MC",K=club80(c),V=G.v31,_c=chance80,_t=truck80;chance80=()=>({p:0,rows:[],st:[]});truck80=()=>({p:0,rows:[],st:[]});const hs=(hs31("Houston").coke||0),m0=clean()+G.dirty,kg0=G.v80.mo.kg;
	V.ship.forEach(s=>s.at=Math.floor(G.t));arrive80(Math.floor(G.t));chance80=_c;truck80=_t;const paid=m0-(clean()+G.dirty);
	return {left:V.ship.length,got:Math.round(((hs31("Houston").coke||0)-hs)*10)/10,paid,want:Math.round(K.kg*worth80("coke")*K.pct/100),mo:G.v80.mo.kg-kg0,kg:K.kg,log:/delivered/.test(G.v80.log[G.v80.log.length-1].x),carried:rts80(c)[0].kg};});
ok(r.left===0&&r.got===r.kg+110&&r.paid===r.want&&r.mo===r.kg&&r.log&&r.carried===r.kg,"on arrival the club takes its cut of the cargo's worth ("+r.paid+" for "+r.kg+" kg), the trucks nothing more");
r=await p.evaluate(()=>{const c="Mongols MC",K=club80(c),V=G.v31,r0=rts80(c)[0];r0.wk=0;r0.used=0;G.stash.coke=5000;ship31("Houston","coke",K.kg,true);const s=V.ship[V.ship.length-1];s.at=Math.floor(G.t);const _c=chance80;chance80=()=>({p:100,rows:[],st:[]});
	const hs=(hs31("Houston").coke||0),m0=clean()+G.dirty,f0=G.heatFed||0,a0=G.alerts.length;arrive80(Math.floor(G.t));chance80=_c;
	return {bk:s.bk,got:(hs31("Houston").coke||0)-hs,paid:m0-(clean()+G.dirty),lost:r0.lost,stops:r0.stops,mo:G.v80.mo.lost,fed:(G.heatFed||0)-f0,alert:G.alerts.slice(a0).some(a=>/pulled over/i.test(a.title)),kg:K.kg};});
ok(r.bk==="Mongols MC"&&r.got===0&&r.paid===0&&r.lost===r.kg&&r.stops===1&&r.mo===r.kg&&r.alert&&r.fed>0,"a pack pulled over: the cargo is lost ("+r.lost+" kg), the club takes no cut, the federal file grows, an alert says so");
/* no monthly fee, no flat seizure bonus */
r=await p.evaluate(()=>{const sz0=seizePct();const c="Bandidos MC";G.bk22[c]={talk:0,open:1,routes:0};const n0=G.log.length;ACT80.sign(c,"Las Vegas");ACT80.sign(c,"Phoenix");const sz1=seizePct();let d=Math.floor(G.t);while(dateOf(d).d!==1)d++;const m0=clean()+G.dirty;bkDaily22(d);
	return {sz:sz1-sz0,paid:m0-(clean()+G.dirty),fee:bkFee22(5),log:G.log.slice(n0).some(l=>/Biker routes: −/.test(l.x))};});
ok(r.paid===0&&r.fee===0&&!r.log&&r.sz===0,"the monthly fee per route is gone, and a signed route no longer cuts the seizure risk at sea");
/* dropping a route; the org file */
r=await p.evaluate(()=>{const c="Bandidos MC",n=rts80(c).length;ACT80.drop(c,rts80(c)[0].id);bkRoute22(c,-1);const o=[...orgs34().values()].find(o=>o.kind==="biker"&&o.n==="Mongols MC");let lab="";try{org34(o.id);lab=[...$$("#modal button")].map(x=>x.textContent).find(t=>/ROUTE ·/.test(t))||"";}catch(e){lab="ERR "+e.message;}$("#modal").classList.remove("on");STK32.length=0;return {n,left:rts80(c).length,sync:G.bk22[c].routes,lab};});
ok(r.n===2&&r.left===0&&r.sync===0,"DROP takes a route off the road");ok(/% of the cargo/.test(r.lab)&&!/\/mo/.test(r.lab),"the club's file offers the route for a cut, not a monthly fee (“"+r.lab.trim()+"”)");
await go("logistics","Cargo Runs");
r=await p.evaluate(async()=>{$('#v-logistics [data-gt43="bk"]').click();await new Promise(z=>setTimeout(z,200));const v=$("#v-logistics"),cards=[...v.querySelectorAll(".gl43 .vc43")];const txt=cards.map(x=>x.innerText).join(" | ");cards[cards.length-1].click();await new Promise(z=>setTimeout(z,300));return {n:cards.length,txt,sec:G.ui.sec26["logistics|Cargo Runs"],h:/The clubs/.test($("#v-logistics").innerText)};});
ok(r.n>=3&&/Mongols MC/.test(r.txt)&&/Los Angeles → Houston/.test(r.txt)&&/pulled over/.test(r.txt)&&r.sec==="Contractors"&&r.h,"Cargo Runs lists the biker routes too; Sign a route leads to the Contractors");

/* 7. Routes: Distribution with four boxes that open popups */
await go("logistics","Distribution");
r=await p.evaluate(()=>{const v=$("#v-logistics"),bx=[...v.querySelectorAll(".bx80 [data-pop80]")];return {sub:G.ui.sub.logistics,n:bx.length,names:bx.map(x=>x.dataset.pop80).join("|"),vals:bx.map(x=>x.querySelector("em").textContent).join("|"),tiles:v.querySelectorAll("[data-sec26]").length,flow:!!v.querySelector(".v9flow")};});
ok(r.sub==="Routes"&&r.flow&&r.tiles===2,"Routes opens on the Distribution page; since v175 two section tiles (Distribution, Sea & Air Routes) "+r.tiles);ok(r.n===4&&r.names==="Transport Planner|Routes|Shipments|World Routes","four boxes on it: "+r.names+" ("+r.vals+")");
ok(await over()<=2,"Distribution with its boxes is one view");
await p.screenshot({path:'shots/v80_routes.png'});
for(const s of ["Transport Planner","Routes","Shipments"]){
	r=await p.evaluate(async s=>{$("#modal").classList.remove("on");STK32.length=0;$('#v-logistics [data-pop80="'+s+'"]').click();await new Promise(z=>setTimeout(z,300));const m=$("#modal"),pop=m.querySelector(".lg80p"),o={on:m.classList.contains("on")&&!!pop,title:pop?pop.querySelector("h3").textContent:"",tab:G.ui.sub.logistics,sub:!!(pop&&pop.querySelector(".sub")),len:pop?pop.querySelector(".bd62").innerText.length:0};
		if(s==="Transport Planner"&&pop){const k=$("#tpKg");k.value=9000;k.oninput();o.plan=/Trips/.test($("#tpOut").innerText)&&G.ui.tp.kg===9000&&!!pop.querySelector("#tpOut .fi80");}
		if(s==="Shipments"&&pop)o.mine=/Your cargo on the way/.test(pop.innerText)&&/What the street saw/.test(pop.innerText);
		const r0=pop?pop.getBoundingClientRect():{bottom:0};o.fits=r0.bottom<=innerHeight;$("#alClose").click();await new Promise(z=>setTimeout(z,200));o.closed=!m.classList.contains("on");return o;},s);
	ok(r.on&&r.title.startsWith(s)&&!r.sub&&r.len>10&&r.tab==="Routes"&&r.fits&&r.closed,"the "+s+" box opens a popup over Distribution"+(s==="Transport Planner"?(r.plan?", and the planner works inside it":" — THE PLANNER DOES NOT WORK"):s==="Shipments"?(r.mine?", with your own cargo above the rival loads":" — OWN CARGO MISSING"):""));
	if(s==="Transport Planner")ok(r.plan,"the planner counts trips and shows heat in fires inside the popup");if(s==="Shipments")ok(r.mine,"Shipments lists your cargo on the way and what the street saw");}
r=await p.evaluate(async()=>{$("#modal").classList.remove("on");STK32.length=0;$('#v-logistics [data-pop80="World Routes"]').click();await new Promise(z=>setTimeout(z,900));const m=$("#modal"),pop=m.querySelector(".wr80p"),kk=pop&&pop.querySelector(".k62");for(let i=0;kk&&i<40&&getComputedStyle(kk).opacity!=="1";i++)await new Promise(z=>setTimeout(z,100));/* the opening show ends */const o={pop:!!pop,cards:pop?pop.querySelectorAll("[data-rt80]").length:0,w:pop?Math.round(pop.getBoundingClientRect().width):0,fits:pop?pop.getBoundingClientRect().bottom<=innerHeight:false,kick:pop?getComputedStyle(pop.querySelector(".k62")).opacity:"0"};
	pop.querySelector('[data-rt80="4"]').click();await new Promise(z=>setTimeout(z,300));const c=m.querySelector(".cr80p");o.small=!!c;o.cw=c?Math.round(c.getBoundingClientRect().width):0;o.ch=c?Math.round(c.getBoundingClientRect().height):0;o.ways=c?c.querySelectorAll(".wr80r").length:0;o.title=c?c.querySelector("h3").textContent:"";o.stk=STK32.length;
	const d0=clean()+G.dirty;c.querySelector('[data-rw80="bribe"]').click();await new Promise(z=>setTimeout(z,300));o.paid=d0-(clean()+G.dirty);o.price=rtPrice26(4,"bribe");$("#modal").classList.remove("on");$("#modal").classList.add("on");
	return o;});
ok(r.pop&&r.cards===20&&r.fits&&r.kick==="1","World Routes is a popup with the twenty corridors as cards ");
/* v105: a small popup is drawn up to 1.3× larger */ok(r.small&&r.ways===4&&r.cw<=1100&&r.cw<r.w/2&&r.ch<900/* v275: larger letters */&&r.stk===1&&/Tijuana/.test(r.title),"a corridor opens a second, small popup with its four ways in ("+r.cw+" × "+r.ch+" px against "+r.w+" wide)");
ok(r.paid===r.price,"a way in works from there (the customs bribe took "+r.paid+")");
await closeAll();
r=await p.evaluate(async()=>{const o={};manage("logistics","World Routes");await new Promise(z=>setTimeout(z,300));o.w=!!$("#modal.on .wr80p")&&G.ui.sub.logistics==="Routes"&&!!$("#v-logistics .v9flow");$("#modal").classList.remove("on");STK32.length=0;manage("logistics","Transport Planner");await new Promise(z=>setTimeout(z,300));o.t=!!$("#modal.on #tpKg");$("#modal").classList.remove("on");STK32.length=0;
	manage("logistics","Shipments");await new Promise(z=>setTimeout(z,300));o.s=!!$("#modal.on .lg80p");$("#modal").classList.remove("on");STK32.length=0;manage("logistics","Fleet");o.f=G.ui.sub.logistics==="Fleet Shop";manage("logistics","Contractors");o.c=G.ui.sub.logistics==="Runs"&&G.ui.sec26["logistics|Runs"]==="Contractors";manage("logistics","Cash Runs");o.cv=G.ui.sub.logistics==="Runs"&&G.ui.sec26["logistics|Runs"]==="Cash Runs";return o;});
ok(r.w&&r.t&&r.s,"old links to World Routes, the Transport Planner and Shipments land on Distribution with the popup open");ok(r.f&&r.c&&r.cv,"old links to Fleet, Contractors and Cash Runs find their new place");

/* 8. every Logistics page: one view, no page numbers, no errors */
r=[];for(const s of ["Map","Fleet","Cash Runs","Cargo Runs","Contractors","Distribution"]){await go("logistics",s);const o=await over(),pg=await p.evaluate(()=>$$("#v-logistics .pg71:not(.bx78) .pn71, #v-logistics .pager71").length);if(o>2||pg)r.push(s+" over "+o+" pagers "+pg);}
ok(!r.length,"every Logistics page fits one view without page numbers"+(r.length?" — "+r.join("; "):""));

/* 9. an old save: the old sub-tabs, signed routes without a road */
await closeAll();
r=await p.evaluate(async()=>{manage("logistics","Map");delete G.v80;G.bk22["Vagos MC"]={talk:0,open:1,routes:3};G.ui.tab="logistics";G.ui.sub.logistics="Fleet";G.ui.sec26["logistics|Fleet"]="Contractors";G.ui.sec26["logistics|Routes"]="World Routes";save();try{await SQ31;}catch(e){}return true;});
await p.waitForTimeout(900);await open(p);
r=await p.evaluate(()=>({v:!!G.v80,sub:G.ui.sub.logistics,sec:G.ui.sec26["logistics|Cargo Runs"],rs:G.ui.sec26["logistics|Routes"],wait:rts80("Vagos MC").filter(x=>!x.city).length,sync:G.bk22["Vagos MC"].routes,mon:rts80("Mongols MC").length}));
console.log(JSON.stringify(r));ok(r.v&&(r.sub===undefined||r.sub==="Map")&&(r.rs===undefined||r.rs==="Distribution"),"a save from before v80 loads; since v81 every tab opens on its first sub-tab ("+r.sub+")");ok(r.wait===3&&r.sync===3,"its signed routes are kept and wait for a road (3 of the Vagos)");
await go("logistics","Contractors");
r=await p.evaluate(async()=>{const v=$("#v-logistics");const rd=[...v.querySelectorAll(".bar71 button")].find(x=>/roads/i.test(x.textContent));if(rd)rd.click();const b=v.querySelector('[data-bk80^="road|Vagos MC|"]'),n=v.querySelectorAll('[data-bk80^="road|Vagos MC|"]').length;if(b)b.click();await new Promise(z=>setTimeout(z,300));const s=$('#modal [data-sg80="Phoenix"]');if(s)s.click();await new Promise(z=>setTimeout(z,300));return {n,rt:rts80("Vagos MC").map(x=>x.city||"-").join(","),tot:rts80("Vagos MC").length};});
ok(r.n===3&&r.tot===3&&/Phoenix/.test(r.rt),"PICK A ROAD gives a waiting route its road ("+r.rt+")");

/* 10. the map window */
await closeAll();await p.evaluate(()=>showTab("map"));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push("MAPWIN "+e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector("#tabs button"));await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>({subs:SUBS.logistics.join("|"),heat:VBY.armsedan.stars,v:!!G.v80}));ok(r.subs==="Map|Fleet Shop|Runs|Routes"&&r.heat===5&&r.v,"the map window knows the new tabs and the new heat");
await mw.evaluate(()=>manage("logistics","World Routes"));await p.waitForTimeout(900);
r=await p.evaluate(()=>({tab:G.ui.tab,sub:G.ui.sub.logistics,pop:!!$("#modal.on .wr80p")}));ok(r.tab==="logistics"&&r.sub==="Routes"&&r.pop,"a link from the map window opens Distribution with the World Routes popup on the main screen");
console.log(errs.length?"PAGE ERRORS "+errs.slice(0,5).join(" || "):"no page errors");
await b.close();})();
