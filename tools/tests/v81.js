/* v81: the Family & Crew patch — the sub-tabs (Family · La Cattedrale · Bone 17 · People · Recruiting · Social life; Quests in Missions),
   a main tab always opens on its first sub-tab, sit-downs with the motor clubs, the family tree by generation with full screen and Luis's
   ＋ PARTNER box, the dinner table, the church from above with the collection plate, Hearts in lanes, People by rank, the calendar (the date
   box by the crests, the popup, the page), the Organigram's MADE MEN row, the Street Crews page by crew type. 2560×1294 (the owner's window). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file://'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html');
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(900);};
await open(p);
const closeAll=()=>p.evaluate(()=>{$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const t=$("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await closeAll();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
const days=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");},n);
const rail=async t=>{await closeAll();await p.click(`#tabs button[data-tab="${t}"]`);await p.waitForTimeout(450);};
await p.evaluate(()=>{G.cash+=5e7;G.dirty+=2e6;G.rep.respect=20;});
await p.evaluate(()=>{v9Pool().filter(c=>!(G.hired||{})[c.id]).slice(0,4).forEach(c=>{try{v9Hire(c.id);}catch(e){}});});await days(3);

/* 1. the sub-tabs */
r=await p.evaluate(()=>({subs:SUBS.crew.join("|"),m:MERGE26.crew.map(m=>m[0]+":"+m[1].join(",")).join(" / "),ms:SUBS.missions.join("|"),q:(MERGE26.missions.find(m=>m[0]==="Quests")||[0,[]])[1].join(","),tut:["Family","La Cattedrale","Bone 17","People","Social life"].every(k=>!!TUTOR["crew|"+k])&&!!TUTOR["missions|Quests"]}));
ok(r.subs==="Family|La Cattedrale|Bone 17|People|Recruiting|Social life","Family & Crew reads Family · La Cattedrale · Bone 17 · People · Recruiting · Social life ("+r.subs+")");
ok(/^Family:Family,Dinner,Church Mass,Hearts,Ambitious,Parish Families,Next Generation \/ La Cattedrale:Organigram,Capos,Made Men,Cathedral Table \/ Bone 17:Bone 17 Tree,Commanders,Lieutenants,Street Crews,The Bench \//.test(r.m),"Family = Family · Dinner · Church Mass · Hearts · Ambitious · Parish Families · Next Generation (v230); La Cattedrale = Organigram · Capos · Made Men · Cathedral Table (v232); Bone 17 = Lieutenants · Street Crews · The Bench (v134)");
ok(!/Crews,|Quests|Asks/.test(r.m.replace(/Street Crews|Gang Crews/g,"")),"the Crews tab, Quests and Asks & Tasks are gone from Family & Crew");
ok(/Jobs\|Quests\|Expansion/.test(r.ms)&&r.q==="crew:Quests,Contracts,crew:Asks & Tasks"&&r.tut,"Missions has Quests (v103: after Jobs), holding Quests, Contracts and Asks & Tasks; the tabs have their tutorial ("+r.ms+")");
await go("crew","Family");
r=await p.evaluate(()=>({bar:[...$$("#v-crew .sub button")].map(x=>x.textContent.trim().replace(/\d+$/,"")).join("|"),tiles:[...$$("#v-crew .tl26")].map(x=>x.textContent.trim()).join("|"),luis:!!$("#v-crew [data-lu65]")}));
ok(/Family.*Dinner.*Church Mass.*Hearts/.test(r.tiles)&&!r.luis,"the Family tiles read Family · Dinner · Church Mass · Hearts, without the Luis tile");
await go("crew","Quests");r=await p.evaluate(()=>({tab:G.ui.tab,sub:G.ui.sub.missions,tx:$("#v-missions").innerText.length,tiles:[...$$("#v-missions .tl26")].map(x=>x.textContent.trim().slice(0,14)).join("|")}));
ok(r.tab==="missions"&&r.sub==="Quests"&&r.tx>200&&/Quests.*Asks/.test(r.tiles),"an old link to Family & Crew › Quests opens Missions › Quests ("+r.tiles+")");ok(await over()<=2,"Missions › Quests is one view");
await go("crew","Asks & Tasks");r=await p.evaluate(()=>({tab:G.ui.tab,sub:G.ui.sub.missions,sec:(G.ui.sec26||{})["missions|Quests"]}));ok(r.tab==="missions"&&r.sub==="Quests"&&r.sec==="crew:Asks & Tasks","Asks & Tasks sits in Missions › Quests");ok(await over()<=2,"Asks & Tasks is one view");
await go("crew","Crews");r=await p.evaluate(()=>({tab:G.ui.tab,sub:G.ui.sub.crew,sec:sec65()}));ok(r.tab==="crew"&&r.sub==="Bone 17"&&r.sec==="Street Crews","an old link to Crews opens Bone 17 › Street Crews");

/* 2. a main tab opens on its first sub-tab */
await go("crew","People");await rail("fin");await p.evaluate(()=>manage("fin","Cases"));await p.waitForTimeout(300);await rail("crew");
r=await p.evaluate(()=>({sub:G.ui.sub.crew,sec:sec65()}));ok(r.sub==="Family"&&r.sec==="Family","leaving Family & Crew › People and coming back opens Family › Family ("+r.sub+" › "+r.sec+")");
await rail("fin");r=await p.evaluate(()=>G.ui.sub.fin);ok(r==="The Books","Finances was on Cases; coming back opens The Books ("+r+")");
await rail("crew");await go("crew","Hearts");await rail("crew");r=await p.evaluate(()=>sec65());ok(r==="Hearts","a click on the open tab's own icon changes nothing");

/* 3. sit-downs with the motor clubs */
await go("circle","Sit-downs");
r=await p.evaluate(async()=>{const v=$("#v-circle"),f=[...v.querySelectorAll("[data-sf46]")].map(x=>x.dataset.sf46).join(""),b=v.querySelector('[data-sf46="m"]');if(b)b.click();await new Promise(z=>setTimeout(z,350));return {f,chairs:(G.v46.side.m||[]).length,tx:/Motor Clubs/i.test($("#v-circle").innerText),clubs:tables46().m?tables46().m.length:0};});
ok(/m/.test(r.f)&&r.chairs===4&&r.tx&&r.clubs>0,"Sit-downs has a Motor Clubs table with four chairs ("+r.clubs+" clubs)");ok(await over()<=2,"Sit-downs is one view");
r=await p.evaluate(()=>{const L=[...orgs34().values()].filter(o=>o.kind==="biker");let got=null;const mine=G.crew.filter(n=>n!=="Luis Virelli").slice(0,2);G.v46.side.m=["Luis Virelli",mine[0]||"Salvatore “Sal” Bianchi","",""];for(const o of L){if(G.bk22[o.n])continue;try{ACT46.sit(o.id);}catch(e){return {err:String(e)};}$("#modal").classList.remove("on");if(G.bk22[o.n]){got={n:o.n,talk:G.bk22[o.n].talk-Math.floor(G.t),open:G.bk22[o.n].open};break;}}return {got,n:L.length};});
ok(r.got&&r.got.talk===3&&!r.got.open,"a sit-down with a club that goes well starts the talks: the answer comes in 3 days ("+JSON.stringify(r.got||r)+")");
if(r.got){const n=r.got.n;await days(4);r=await p.evaluate(n=>G.bk22[n].open,n);ok(r===1,"three days later the club's routes are open");}

/* 4. the family tree by generation, full screen, Luis's partner box */
await go("crew","Family");await p.waitForTimeout(500);
r=await p.evaluate(()=>{const P=G.fam22.p,rows={};$$("#v-crew .tree22 .pc22").forEach(c=>{const li=c.closest("li"),k=li.dataset.row81;(rows[k]=rows[k]||new Set()).add(Math.round(c.getBoundingClientRect().top));});
	const gen={};$$("#v-crew .tree22 .pc22").forEach(c=>{const p=P[c.dataset.fam22];if(!p||p.inl)return;const k=c.closest("li").dataset.row81;(gen[k]=gen[k]||new Set()).add(p.g);});
	return {rows:Object.keys(rows).length,same:Object.values(rows).every(s=>s.size===1),gen:Object.values(gen).every(s=>s.size===1),bands:$$("#v-crew .gb81").map(x=>x.innerText.replace(/\s+/g," ")).join("|"),fs:!!$("#v-crew [data-fs81]"),luis:!!$('#v-crew [data-sp53="Luis Virelli"]')};});
ok(r.rows>=3&&r.same,"every row of the tree stands on one line ("+r.rows+" rows)");ok(r.gen,"a row holds one generation of the blood line");ok(/ELDERS.*PARENTS.*OUR GENERATION/.test(r.bands),"the rows are named ("+r.bands+")");ok(await over()<=2,"the Family page is one view");
r=await p.evaluate(async()=>{$("#v-crew [data-fs81]").click();await new Promise(z=>setTimeout(z,500));const w=$("#v-crew .tw22.fy53").getBoundingClientRect(),zc=$("#v-crew .zc53").getBoundingClientRect();const a={w:Math.round(w.width),h:Math.round(w.height),in:zc.right<=innerWidth+2&&zc.bottom<=innerHeight+2,top:getComputedStyle($("#top")).visibility,txt:$("#v-crew [data-fs81]").textContent};
	document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));await new Promise(z=>setTimeout(z,400));a.left=!document.body.classList.contains("fs81b")&&!$("#v-crew .tw22.fy53").classList.contains("fs81");return a;});
ok(r.w===2560&&r.h===1294&&r.in&&r.top==="hidden","⛶ FULL SCREEN lays the tree over the whole window and the whole tree fits ("+r.w+"×"+r.h+")");ok(r.left&&/LEAVE|✕/.test(r.txt),"Esc leaves the full screen");
r=await p.evaluate(async()=>{const b=$('#v-crew [data-sp53="Luis Virelli"]');if(!b)return {};b.click();await new Promise(z=>setTimeout(z,500));return {on:$("#modal").classList.contains("on"),tx:$("#modal").innerText.slice(0,200)};});
ok(r.on&&/Luis/.test(r.tx||""),"Luis has his ＋ PARTNER box on the tree, and it opens the spouse picker");await closeAll();

/* 5. the dinner table */
await days(3);await go("crew","Dinner");
r=await p.evaluate(()=>{const v=$("#v-crew"),fam=Object.values(G.fam22.p).filter(p=>p.dd==null).length,T=v.querySelector(".tb81").getBoundingClientRect(),S=[...v.querySelectorAll(".se81")],nn=v.querySelector('.se81.hd[data-p24^="Nonna"]'),lu=v.querySelector('.se81.hd.lu');
	const out=S.every(s=>{const r=s.querySelector(".sf81").getBoundingClientRect();return r.bottom<=T.top+4||r.top>=T.bottom-4||r.right<=T.left+4||r.left>=T.right-4;});
	return {fam,seats:S.length,out,nonna:nn&&nn.getBoundingClientRect().left<T.left,luis:lu&&lu.getBoundingClientRect().right>T.right,plates:v.querySelectorAll(".tb81 [data-dn26]").length,spoke:v.querySelectorAll(".se81.sp").length,talk:v.querySelectorAll(".dl81 p").length,todo:!!v.querySelector(".dt81 .tdl33"),din:!!G.v33.din};});
ok(r.seats===r.fam&&r.out,"the whole living family sits round the table ("+r.seats+" of "+r.fam+" chairs, nobody on the table)");ok(r.nonna&&r.luis,"Nonna sits at the head, Luis opposite");ok(r.plates===4,"the four plates of the month are on the table");
ok(r.din?r.spoke>0&&r.talk>0:true,"who spoke at the last dinner is marked and the talk stands beside the table");ok(r.todo,"the family's to-do list stands beside the table");ok(await over()<=2,"the Dinner page is one view");
r=await p.evaluate(async()=>{$("#v-crew .tb81 [data-dn26]").click();await new Promise(z=>setTimeout(z,300));return G.ui.tab;});ok(r==="fin","a plate opens its page");

/* 6. the church from above, the collection plate */
await go("crew","Church Mass");
r=await p.evaluate(()=>{const v=$("#v-crew"),C=G.v33.ch,P=G.fam22.p,nv=v.querySelector(".nv81").getBoundingClientRect(),at=v.querySelector(".at81").getBoundingClientRect(),pw=v.querySelector(".pw81").getBoundingClientRect(),dr=v.querySelector(".door81").getBoundingClientRect(),fl=v.querySelector(".fl81c");
	const went=(C.go||[]).filter(n=>P[n]&&P[n].dd==null).length,fam=[...v.querySelectorAll(".hd81.f:not(.sw)")],front=fam.length?Math.min(...fam.map(x=>x.getBoundingClientRect().left)):0,par=[...v.querySelectorAll(".nv81 i.hd81:not(.e)")];
	return {went,fam:fam.length,altarRight:at.left>pw.right-40,door:dr.left<pw.left,inside:nv.width>900&&nv.right<=v.getBoundingClientRect().right,flames:v.querySelectorAll(".nv81 .fl81c").length,anim:getComputedStyle(fl).animationName,st:v.querySelectorAll(".pt81").length,gl:v.querySelectorAll(".sg81").length,stat:v.querySelectorAll(".sx81").length,par:par.length,famFront:par.length?front>=par.map(x=>x.getBoundingClientRect().left).sort((a,b)=>a-b)[Math.floor(par.length/2)]:true,btn:!!v.querySelector("[data-chg81]"),plate:v.querySelectorAll("[data-don81]").length,ms:v.querySelectorAll(".mr81").length};});
ok(r.altarRight&&r.door&&r.inside,"the nave runs left to right: the door on the left, the benches, the altar on the right");ok(r.fam===r.went&&r.fam>0,"everyone of the family who went sits in the benches ("+r.fam+")");ok(r.famFront&&r.par>20,"the family sits in front, the parish fills the rest ("+r.par+" heads)");
ok(r.flames>=20&&r.anim==="flick81","the candles flicker ("+r.flames+" flames)");ok(r.st===14&&r.gl===4&&r.stat===2,"fourteen stations, four windows and two statues line the walls");ok(await over()<=2,"the Church Mass page is one view");
r=await p.evaluate(()=>{const a=$("#v-crew .ca81");return a.scrollHeight-a.clientHeight;});ok(r<=2,"the column beside the nave shows everything (the plate and its ten thanks)");
r=await p.evaluate(async()=>{const L0=G.rep23.L;$("#v-crew [data-chg81]").click();await new Promise(z=>setTimeout(z,500));return {luis:G.v33.ch.luis,head:!!$("#v-crew .hd81.f.lu"),ok:!!$("#v-crew .ok81"),L:G.rep23.L-L0};});
ok(r.luis===1&&r.head&&r.ok,"🙏 LUIS GOES TOO puts Luis in the bench beside Nonna");
r=await p.evaluate(async()=>{$('#v-crew [data-don81="3"]').click();await new Promise(z=>setTimeout(z,400));return {lv:G.v81.don.lv,on:$('#v-crew .dv81.on').dataset.don81,tut:/COLLECTION PLATE/.test(TUTOR["crew|Family"])};});
ok(r.lv===3&&r.on==="3"&&r.tut,"the collection plate: six amounts to choose from, the choice is kept and explained in the ⓘ");
r=await p.evaluate(()=>{const c0=clean(),D=G.v81.don,t0=D.tot;G.heatSelf=30;const N0=trust22(NONNA22);let sun=0;for(let i=0;i<35;i++){G.t=Math.floor(G.t)+1;if(dateOf(G.t).w===0)sun++;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");
	return {sun,tot:D.tot-t0,wk:D.wk,got:Object.keys(D.got).join(","),log:G.v81.log.length,heat:G.heatSelf<30};});
ok(r.tot===r.sun*1000&&r.wk===r.sun,"every Sunday the plate takes the chosen $1,000 ("+r.sun+" Sundays, $"+r.tot+")");ok(/t1/.test(r.got)&&/w1/.test(r.got),"what was given and the Sundays in a row unlock the parish's thanks ("+r.got+")");ok(r.heat,"a generous hand cools the heat each paid Sunday");
r=await p.evaluate(()=>{const D=G.v81.don,c=G.cash,bk=G.bank;G.cash=0;G.bank=0;let d=Math.floor(G.t);while(dateOf(d+1).w!==0)d++;const wk0=D.wk;G.t=d+1;sunday81(d+1);const a={wk0,wk:D.wk,miss:D.miss};G.cash=c;G.bank=bk;$("#modal").classList.remove("on");return a;});
ok(r.wk0>0&&r.wk===0&&r.miss===1,"a Sunday the clean money is not there breaks the row");
{const c2=await b.newContext({viewport:{width:2560,height:1294},reducedMotion:"reduce"}),p2=await c2.newPage();await open(p2);await p2.evaluate(()=>{for(let i=0;i<3;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");manage("crew","Church Mass");});await p2.waitForTimeout(600);
	r=await p2.evaluate(()=>getComputedStyle($("#v-crew .fl81c")).animationName);ok(r==="none","with reduced motion the candles stand still");await c2.close();}

/* 7. Hearts in lanes */
await go("crew","Hearts");
r=await p.evaluate(()=>{const v=$("#v-crew"),L=[...v.querySelectorAll(".ln81")];return {lanes:L.map(l=>l.querySelector(".lh81 b").textContent).join("|"),boxes:v.querySelectorAll(".hb81:not([hidden])").length,cut:L.every(l=>{const r=l.querySelector(".lr81");return r.scrollWidth<=r.clientWidth+1;}),faces:[...v.querySelectorAll(".hb81:not([hidden])")].every(x=>x.querySelectorAll(".hf81 svg").length>=1&&x.querySelector(".hl81 u")&&x.querySelector(".hc81c")),tbl:v.querySelectorAll(".hr81 table").length};});
ok(r.lanes==="Weddings ahead|Seeing each other|Married|Like each other|Can't stand each other|Born under the dice","Hearts › Everything shows six lanes ("+r.lanes+")");ok(r.boxes>5&&r.faces&&!r.tbl,"a pair is a small box: two faces, a line with the fact between them, a ring or a heart in the corner ("+r.boxes+" boxes)");ok(r.cut,"a lane shows what fits and ends in ＋ n");ok(await over()<=2,"the Hearts page is one view");
r=await p.evaluate(async()=>{$('#v-crew .lh81[data-hf44="cpl"]').click();await new Promise(z=>setTimeout(z,400));const a={f:G.ui.hf44,tbl:$$("#v-crew table").length};G.ui.hf44="all";return a;});ok(r.f==="cpl"&&r.tbl>0,"a lane's name opens its full table");

/* 8. People by rank */
await p.evaluate(()=>{const pool=v9Pool().filter(c=>!(G.hired||{})[c.id]).slice(0,10);pool.forEach(c=>{try{v9Hire(c.id);}catch(e){}});});await days(3);
await p.evaluate(()=>{const m=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle").slice(0,3);m.forEach(n=>{try{v10Oath(n);}catch(e){}});});
await go("crew","People");await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew"),pp=v.querySelector(".pp81"),pm=v.querySelector(".pm81");return {sec:sec65(),left:!!pp&&pp.querySelector(".ps81").getBoundingClientRect().right<=pm.getBoundingClientRect().left+2,kinds:pp?pp.querySelectorAll("[data-k81]").length:0,ranks:pp?[...pp.querySelectorAll(".ps81 .rk81")].map(x=>x.querySelector("b").textContent+(x.classList.contains("on")?"*":"")).join("|"):"",groups:[...v.querySelectorAll(".gr81 .gh81 b")].map(x=>x.textContent).join("|"),cards:v.querySelectorAll(".pk81").length,faces:v.querySelectorAll(".pk81 .fa81 svg").length,in:pm.scrollHeight<=pm.clientHeight+1,bar:!!v.querySelector(".pb65"),tiles:v.querySelectorAll(".tl26").length};});
ok(r.sec==="Roster"&&r.left&&r.kinds===5,"People opens like Recruit: the kinds and the ranks on the left, the cards on the right");ok(/Made men\*/.test(r.ranks)&&/Runners\*/.test(r.ranks)&&/The law(?!\*)/.test(r.ranks),"the ranks are tiles: our own ranks open, the long lists closed ("+r.ranks+")");
ok(/Made men/.test(r.groups)&&/Runners/.test(r.groups)&&r.cards>5&&r.faces>5,"the right side shows the people by rank, as cards with a face ("+r.groups+")");ok(r.in&&await over()<=2,"People is one view, nothing scrolls");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms)),v=$("#v-crew"),g0=v.querySelectorAll(".gr81").length;v.querySelector(".gr81 .gh81").click();await W(250);const g1=v.querySelectorAll(".gr81").length;v.querySelector('.ps81 [data-rk81="law"]').click();await W(300);const law=[...v.querySelectorAll(".gr81 .gh81 b")].some(x=>/law/i.test(x.textContent));
	v.querySelector('[data-all81="1"]').click();await W(400);const pm=v.querySelector(".pm81"),all={g:v.querySelectorAll(".gr81").length,in:pm.scrollHeight<=pm.clientHeight+1,more:v.querySelectorAll("[data-solo81]").length};
	const s=v.querySelector("[data-solo81]");if(s)s.click();await W(300);const solo=v.querySelectorAll(".gr81").length;v.querySelector('[data-all81="0"]').click();await W(250);const none=v.querySelectorAll(".gr81").length;
	v.querySelector('[data-k81="crew"]').click();await W(250);v.querySelector('[data-all81="1"]').click();await W(300);const c=v.querySelector(".pk81[data-p65]"),n=c&&c.dataset.p65;if(c)c.click();await W(500);return {g0,g1,law,all,solo,none,n,prof:$("#modal").classList.contains("on")&&$("#modal").innerText.indexOf((n||"#").split(" ")[0])>=0};});
ok(r.g1===r.g0-1&&r.law,"a rank's bar closes it, its tile opens it");ok(r.all.g>=5&&r.all.in&&r.all.more>0,"with every rank open the cards get smaller, the long ranks end in ＋ n more, and still nothing scrolls ("+r.all.g+" ranks)");ok(r.solo===1&&r.none===0,"＋ n more opens that rank alone; ▸ close all closes them");ok(r.prof,"a card opens the person page");
await closeAll();

/* 9. the calendar */
r=await p.evaluate(()=>{const b=$("#cal81"),R=b&&b.getBoundingClientRect(),cb=$("#cb47").getBoundingClientRect(),lh=$("#lcHoldings").getBoundingClientRect(),al=$("#need64").getBoundingClientRect(),x=dateOf(Math.floor(G.t)),ms=$("#ms78").getBoundingClientRect(),pl=$("#plus47").getBoundingClientRect();
	return b?{right:R.left>=cb.right-1,top:Math.abs(R.top-cb.top)<=3,bot:Math.abs(R.bottom-lh.bottom)<=4,clear:R.right<=al.left+1,tx:b.innerText.replace(/\s+/g," "),want:DOW[x.w].slice(0,3).toUpperCase()+" "+x.d+" "+MON[x.m].toUpperCase()+" "+x.y,noOver:pl.right<=ms.left+2}:{};});
ok(r.right&&r.top&&r.bot,"the date box stands right of the Bone 17 crest, from its top to the bottom of the holdings icon");ok(r.clear&&r.noOver,"the Needs row starts right of it and nothing overlaps");ok(r.tx&&r.tx.indexOf(r.want)===0,"it shows weekday, day, month and year ("+r.tx+")");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms));$("#cal81").click();await W(450);const m=$("#modal"),t=Math.floor(G.t),x=dateOf(t),dim=new Date(Date.UTC(x.y,x.m+1,0)).getUTCDate(),a={on:m.classList.contains("on")&&!!m.querySelector(".cal81p"),months:m.querySelectorAll(".mt81c").length,now:(m.querySelector(".mt81c.now b")||{}).textContent,days:m.querySelectorAll(".dy81:not(.no)").length,dim,today:+(m.querySelector(".dy81.td")||{dataset:{}}).dataset.cd81===t,past:m.querySelectorAll(".dy81.pa").length,sun:m.querySelectorAll(".dy81.su.ev").length,rng:m.querySelectorAll("[data-cr81]").length,up:m.querySelectorAll(".ce81:not(.mo):not([hidden])").length,fit:m.querySelector(".cc81").scrollHeight<=m.querySelector(".cc81").clientHeight+2,mon:MON[x.m]};
	m.querySelector('[data-cr81="2"]').click();await W(300);a.up6=CE81.length;a.fit6=$("#modal .cc81").scrollHeight<=$("#modal .cc81").clientHeight+2;
	const d=$('#modal .dy81.su.ev:not(.pa)');d.click();await W(300);a.day=/THAT DAY/.test($("#modal .cu81").innerText)&&CE81.some(e=>e.k==="mass");$("#modal [data-cs81]").click();await W(250);
	$('#modal [data-cy81="1"]').click();await W(250);a.y=+$("#modal .cy81>b").textContent;$('#modal [data-cy81="0"]').click();await W(250);a.y0=+$("#modal .cy81>b").textContent;a.yr=x.y;
	$('#modal [data-cm81="'+((x.m+1)%12)+'"]').click();await W(250);a.nextM=$("#modal .cg81 .ch81c>b").textContent;return a;});
ok(r.on&&r.months===12&&r.now===r.mon,"a click opens the calendar: the year, twelve months, this month marked");ok(r.days===r.dim&&r.today,"the month is a grid of its "+r.dim+" days with today marked");ok(r.sun>=3,"the Sundays carry their Mass");
ok(r.rng===3&&r.up>0&&r.fit&&r.up6>=r.up&&r.fit6,"COMING UP lists the next 1, 3 or 6 months and stays in its box ("+r.up+" → "+r.up6+")");ok(r.day,"a click on a day lists that day");ok(r.y===r.yr+1&&r.y0===r.yr,"◀ ▶ change the year, TODAY comes back");
await closeAll();
r=await p.evaluate(()=>{const t=Math.floor(G.t),E=ev81(t,t+400),k=new Set(E.map(e=>e.k));return {kinds:[...k].join(","),bd:E.filter(e=>e.k==="bday").length,fam:Object.values(G.fam22.p).filter(p=>p.dd==null).length};});
ok(/mass/.test(r.kinds)&&/din/.test(r.kinds)&&/books/.test(r.kinds)&&/dec/.test(r.kinds)&&/bday/.test(r.kinds),"the calendar knows Mass, the dinner, the books, the Don's decision and the birthdays ("+r.kinds+")");ok(r.bd>=r.fam,"every living member of the family has a birthday in the year ("+r.bd+")");
await go("crew","Calendar");
r=await p.evaluate(()=>{const v=$("#v-crew");return {sub:G.ui.sub.crew,grid:v.querySelectorAll(".dy81:not(.no)").length,months:v.querySelectorAll(".mt81c").length,up:!!v.querySelector(".cu81"),td:(v.querySelector(".dy81.td")||{dataset:{}}).dataset.cd81};});
ok(r.sub==="Social life"&&r.grid>=28&&r.months===12&&r.up,"Social life › Calendar is the same real calendar");ok(await over()<=2,"the Calendar page is one view");
{await p.evaluate(()=>{CAL81.y=null;CAL81.sel=null;renderPage("crew");});await p.waitForTimeout(300);const t0=await p.evaluate(()=>$("#v-crew .dy81.td").dataset.cd81);await days(1);await p.evaluate(()=>renderPage("crew"));await p.waitForTimeout(300);r=await p.evaluate(()=>({td:($("#v-crew .dy81.td")||{dataset:{}}).dataset.cd81,box:$("#cal81 b").textContent,d:dateOf(Math.floor(G.t)).d}));ok(+r.td===+t0+1&&+r.box===r.d,"the next day today moves on, on the page and in the box");}

/* 10. the Organigram: made men */
await go("crew","Organigram");await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew"),o=v.querySelector(".ops26");return {t:o.querySelector(".opl26").innerText.replace(/\s+/g," "),men:o.querySelectorAll(".mm81").length,not:o.querySelectorAll(".hn26.op").length,btn:o.querySelectorAll("[data-capo81]").length,made:Object.keys(G.made).filter(n=>G.crew.includes(n)).length,pa:v.querySelector(".pa26").getBoundingClientRect().bottom,vb:v.getBoundingClientRect().bottom};});
ok(/MADE MEN/.test(r.t)&&!/SOLDIERS/.test(r.t)&&r.not===0,"the bottom row reads MADE MEN: no soldiers, nobody who is not sworn ("+r.t+")");ok(r.men===r.made&&r.btn===r.men&&r.men>0,"every sworn man without a seat stands there with ⬆ CAPO ("+r.men+")");ok(await over()<=2&&r.vb-r.pa<90,"the Organigram is one view and the parchment runs down to the bottom");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms));$("#v-crew [data-mm81]").click();await W(450);const c=$("#v-crew .opr26").hidden,b1=$("#v-crew [data-mm81]").textContent;$("#v-crew [data-mm81]").click();await W(450);return {c,b1,o:!$("#v-crew .opr26").hidden,b2:$("#v-crew [data-mm81]").textContent};});
ok(r.c&&r.b1==="＋"&&r.o&&r.b2==="−","the − beside MADE MEN closes the row and ＋ opens it again");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms)),c0=capos43c().length,b=$("#v-crew [data-capo81]"),n=b.dataset.capo81;b.click();await W(600);const c1=capos43c().length,is=capos43c().some(s=>s.n===n),left=!$('#v-crew [data-capo81="'+n.replace(/"/g,'\\"')+'"]');
	/* v129, golden rule 26: a man who is not sworn is sworn in at the seat; then the seat is taken away again */
	const not=G.crew.find(x=>x!=="Luis Virelli"&&!G.made[x]&&!(G.crewState[x]&&G.crewState[x].st!=="idle"));G.v43c.capo.push({n:"",c:""});const i=G.v43c.capo.length-1;ACT43C.capo(i,not);const word=G.v43c.capo[i].n===not&&!!G.made[not];G.v43c.capo.splice(i,1);delete G.made[not];
	return {c0,c1,is,left,word};});
ok(r.c1===r.c0+1&&r.is&&r.left,"⬆ CAPO seats the made man as a capo at once");ok(r.word,"my rule first (v129): a man who is not sworn takes a capo seat and is sworn in there");

/* 11. Street Crews by crew type */
await p.evaluate(()=>{try{v10Buy(V10V[0].id);}catch(e){}});
await go("crew","Street Crews");await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew"),R=[...v.querySelectorAll(".cr81")];return {names:R.map(x=>x.querySelector(".tp81 b").textContent).join("|"),add:v.querySelectorAll(".ad81").length,filt:!!v.querySelector("[data-f37],.fl37,select"),left:R.every(x=>{const a=x.querySelector(".tp81").getBoundingClientRect(),b=x.querySelector(".ad81").getBoundingClientRect(),c=x.querySelector(".ch81").getBoundingClientRect();return a.right<=b.left&&b.right<=c.left;}),cols:new Set(R.map(x=>Math.round(x.getBoundingClientRect().left))).size,bag:CREWT.trap.n,div:Object.values(TUTOR).filter(t=>typeof t==="string"&&/[Dd]ivision crew/.test(t)).length,chips:v.querySelectorAll(".cp81").length};});
ok(r.names==="Commanders|Lieutenants|Corner crews|Bagging crews|Transport crews|Plantation teams|Cooking crews|Warehouse crews|Security crews|Front staff|Raiding teams|Scouting teams","Street Crews has the twelve crew types in the owner's order");
ok(r.add===12&&r.left&&r.cols===2,"each type is one compact row — the template box, ＋ ADD, the crews — in two columns");ok(r.bag==="Bagging crew"&&r.div===0,"the division crew is called Bagging crew everywhere");ok(await over()<=2,"the Street Crews page is one view");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms)),b=$('#v-crew [data-tp81="corner"]');b.dispatchEvent(new MouseEvent("mouseenter",{bubbles:true}));b.dispatchEvent(new MouseEvent("mouseover",{bubbles:true}));await W(200);const h=$("#hc81"),a={on:h.classList.contains("on"),tx:h.innerText,rows:h.querySelectorAll("table tr").length,in:h.getBoundingClientRect().bottom<=innerHeight&&h.getBoundingClientRect().right<=innerWidth};
	b.click();await W(200);a.pin=h.classList.contains("pin");document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));await W(200);a.gone=!h.classList.contains("on");return a;});
ok(r.on&&/Corner crew/.test(r.tx)&&/Hustler/.test(r.tx)&&/Dealer/.test(r.tx)&&r.rows>=8&&r.in,"hovering a template box shows its sheet: icon, seats, a table of facts");ok(/★★★|⭐⭐⭐/.test(r.tx)&&/26/.test(r.tx),"the corner crew's sheet shows its three levels");ok(r.pin&&r.gone,"a click pins the sheet, Esc closes it");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms)),out={};for(const k of ["cmd","lt","corner","bag","tr","farm","lab","wh","sec","front","raid","scout"]){$('#v-crew [data-ad81="'+k+'"]').click();await W(220);const m=$("#modal");out[k]=m.classList.contains("on")&&!!m.querySelector("#go81")&&!!m.querySelector(".sh81");$("#modal").classList.remove("on");await W(60);}return out;});
ok(Object.values(r).every(Boolean),"every ＋ ADD opens its own popup with the needs and the template sheet ("+Object.keys(r).filter(k=>!r[k]).join(",")+")");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms)),n0=(G.sc24.raids||[]).length;$('#v-crew [data-ad81="raid"]').click();await W(300);const g=$("#go81"),dis=g.disabled,tx=g.textContent;if(!dis)g.click();await W(500);$("#modal").classList.remove("on");renderPage("crew");await W(400);return {n0,n1:(G.sc24.raids||[]).length,dis,tx,chip:$$('#v-crew .cr81[data-t81="raid"] .cp81').length};});
ok(r.n1===r.n0+1&&r.chip===r.n1,"＋ ADD a raiding team makes a real team and its box stands in the row ("+r.tx+")");
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms)),c0=cmd43c("Los Angeles");$('#v-crew [data-ad81="cmd"]').click();await W(300);const g=$("#go81");if(g&&!g.disabled)g.click();await W(500);$("#modal").classList.remove("on");const c1=cmd43c("Los Angeles");renderPage("crew");await W(300);const ch=$('#v-crew .cr81[data-t81="bag"] .cp81');if(ch)ch.click();await W(300);const a={c0,c1,seat:$("#modal").classList.contains("on")&&/Bagging crew/.test($("#modal").innerText)&&!!$("#modal [data-af43c]")};$("#modal").classList.remove("on");return a;});
ok(!r.c0&&!!r.c1,"＋ ADD a commander appoints the set commander of the city ("+r.c1+")");ok(r.seat,"a crew's box opens its seats with AUTO-FILL");

/* 12. quests and asks in the MISSIONS popup */
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms));const A81=G.v40.asks.slice();G.v40.asks=G.v40.asks.filter(x=>x.st!=="open")/* v260: the box shows six at the most */;G.v40.asks.push({id:"t81",st:"open",k:"task",n:G.crew[1]||"Someone",o:"b",t:"Test ask for the list",ic:"🙋"});renderTop();await W(200);const chip=$("#ms78 i");$("#ms78").click();await W(400);const q=$("#modal .q81m"),a={chip:chip&&chip.textContent,top:q&&q===$("#modal .ms78p .bd62").firstElementChild,tx:q&&q.innerText};a.ask=!!(q&&q.querySelector('[data-q81go="crew:Asks & Tasks"]'));G.v40.asks=A81;const b=q&&q.querySelector("[data-q81go]");if(b)b.click();await W(500);a.tab=G.ui.tab;a.sub=G.ui.sub.missions;return a;});
ok(+(r.chip||0)>=1&&r.top&&/Test ask/.test(r.tx||""),"the 🎯 MISSIONS chip counts the open quests and asks in its one number (v102), and its popup lists them on top");ok(r.ask&&r.tab==="missions"&&r.sub==="Quests","OPEN goes to Missions › Quests");

/* 13. every page of Family & Crew and Missions is one view */
r=await p.evaluate(async()=>{const W=ms=>new Promise(z=>setTimeout(z,ms)),bad=[];for(const t of ["crew","missions"])for(const m of MERGE26[t])for(const s of m[1]){$("#modal").classList.remove("on");G.ui.sub[t]=m[0];G.ui.sec26[t+"|"+m[0]]=s;showTab(t);await W(260);const v=$("#v-"+(G.ui.tab));const o=v.scrollHeight-v.clientHeight,w=v.scrollWidth-v.clientWidth;if(o>2||w>2)bad.push(t+"|"+s+":"+o+"/"+w);}return bad;});
ok(!r.length,"every section of Family & Crew and Missions fits one view"+(r.length?" — "+r.join(", "):""));

/* 14. an old save */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v81;o.ui.sub.crew="The Organisation";o.ui.sec26={"crew|The Organisation":"Crews"};delete o.v46.side.m;const u=upgrade(o)||o;return {v:!!u.v81&&u.v81.don.lv===0,sub:SUBS.crew.includes(u.ui.sub.crew||SUBS.crew[0]),m:(u.v46.side.m||[]).length};});
ok(r.v&&r.sub&&r.m===4,"an old save gets the plate (nothing given), the new tab names and the clubs' chairs by itself");
await p.evaluate(()=>{save();});await p.waitForTimeout(700);await p.evaluate(()=>{G.ui.sub.crew="People";G.ui.sub.fin="Cases";save();});await p.waitForTimeout(900);
await open(p);r=await p.evaluate(()=>({crew:G.ui.sub.crew||SUBS.crew[0],fin:G.ui.sub.fin||SUBS.fin[0],don:G.v81.don.lv,tot:G.v81.don.tot}));
ok(r.crew==="Family"&&r.fin==="The Books","opening the file anew, every tab starts on its first sub-tab");ok(r.don===3&&r.tot>0,"the plate and what was given are kept in the save ($"+r.tot+")");

/* 15. the map window */
await closeAll();await p.evaluate(()=>showTab("map"));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push("MAPWIN "+e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector("#tabs button"));await mw.waitForTimeout(1800);
r=await mw.evaluate(()=>{const b=$("#cal81"),cb=$("#cb47");return {subs:SUBS.crew.join("|"),box:!!b,right:b&&cb?b.getBoundingClientRect().left>=cb.getBoundingClientRect().right-1:false,v:!!G.v81};});
ok(r.subs==="Family|La Cattedrale|Bone 17|People|Recruiting|Social life"&&r.v,"the map window knows the new tabs");ok(r.box&&r.right,"the date box stands by the crests on the map screen too");
r=await mw.evaluate(async()=>{$("#cal81").click();await new Promise(z=>setTimeout(z,500));const a=$("#modal").classList.contains("on")&&$$("#modal .dy81:not(.no)").length>=28;$("#modal").classList.remove("on");return a;});ok(r,"and opens the calendar there");
await mw.evaluate(()=>manage("crew","Quests"));await p.waitForTimeout(900);r=await p.evaluate(()=>({tab:G.ui.tab,sub:G.ui.sub.missions}));ok(r.tab==="missions"&&r.sub==="Quests","a link to Quests from the map window opens Missions › Quests on the main screen");
console.log(errs.length?"PAGE ERRORS "+errs.slice(0,5).join(" || "):"no page errors");
await b.close();})();
