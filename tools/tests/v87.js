/* v87 (Session 39): the building files — the HQ popup with the upgrades on the right, the HQ page without Rental properties / Building upgrades,
   jobs at the fronts (branch ladders, PLACE, salaries, promotions, the Operational Manager), the family pizzerias' file, guards and GUARD ALL per city,
   war (seal, Needs you, Street War strip, district card, the war cut), the fleet popup (routes, escape cars), 🚨 EMERGENCY, the rows of the file,
   the old save, the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};brief64=function(){};paper=function(){};
	G.cash+=80e6;G.dirty+=20e6;G.stash.coke=(G.stash.coke||0)+60;});await p.waitForTimeout(400);
const shot=n=>p.screenshot({path:'shots/v87_'+n+'.png'});
/* 0. buildings: trap, safe, warehouse, lab, front */
r=await p.evaluate(()=>{const want={trap:["watts","sla","compton"],safe:["sla","watts","ingle"],wh:["ela","sla","carson","compton"],lab:["mx_sinaloa","ca_fr","ca_sb"],front:["sla","dtla","hwood"]},out={};
	want.lab=want.lab.concat(REGIONS.map(x=>x.id));
	Object.entries(want).forEach(([k,places])=>{for(const S of SPECS.filter(s=>s.k===k)){for(const pl of places){const d=findPlace(pl);if(!d)continue;let f=[0];try{f=specFits(S,d);}catch(e){}if(!f[0])continue;const n=G.own.length;try{buyBuilding(S.id,pl);}catch(e){}if(G.own.length>n){const o=G.own[G.own.length-1];o.ready=0;out[k]=o.id;break;}}if(out[k])break;}});
	for(let i=0;i<2;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");
	const T=V10V.find(v=>v.c==="truck");try{v10Buy(T.id,out.wh);}catch(e){}
	const sf=G.own.find(o=>o.id===out.safe),C=V10V.find(v=>v.c==="car");G.fleet.push({id:"f87a",v:C.id,g:out.safe,crew:[]},{id:"f87b",v:C.id,g:out.safe,crew:[]});
	for(let i=0;i<45;i++){const n="Test Guard "+i;G.crew.push(n);G.recruits[n]={src:"vets",st:[3,3,3,3,null],roles:["guard","enforcer"],loy:70,wage:3000,day:0,arrive:0,home:"sla"};CREWSTATS[n]=[3,3,3,3,null];G.trust[n]=70;}
	return out;});
const ids=r;ok(["trap","safe","wh","lab","front"].every(k=>ids[k]),"a trap house, safe house, warehouse, lab and front ("+JSON.stringify(ids)+")");
/* 1. the HQ popup: the estate's tabs, no Upgrades tab, the upgrades as a column on the right */
r=await p.evaluate(()=>{const L=market52().filter(l=>isLA52(l)).slice(0,2);L.forEach(l=>ACT52.buy(l.id));$("#modal").classList.remove("on");const o=G.v52.own[0];G.ui.t52="up";est52("o:"+o.id);const M=$("#modal"),P=M.querySelector(".es52"),noCol=!M.querySelector(".c3-87"),v87=P.classList.contains("v87"),w=P.getBoundingClientRect().width;
	const tabs=[...M.querySelectorAll("[data-tb52]")].map(x=>x.dataset.tb52);M.querySelector("[data-up284]").click();const col=M.querySelector(".hq368"),cr=col&&col.getBoundingClientRect(),cards=[...M.querySelectorAll(".tb368 td:first-child")];
	const cut=cards.some(c=>{const a=c.getBoundingClientRect();return a.bottom>cr.bottom+2||a.right>cr.right+2;});
	const chips=M.querySelectorAll("[data-hq368] option").length;const bt=M.querySelector(".hq368 [data-up86]");const k=bt&&bt.dataset.up86;if(bt)bt.click();const built=!!(o.up[k]);
	(()=>{const e=$("#modal [data-hq368]");e.value="atk";e.dispatchEvent(new Event("change",{bubbles:true}));})();const atk=G.ui.ug86==="atk"&&$$("#modal .tb368 td:first-child").length===UP52.filter(U=>grp86(U[0])==="atk").length;
	return {tabs,v87,col:!!col&&noCol,n:cards.length,cut,w,chips,built,atk,t52:G.ui.t52,sec:tabs.includes("sec")};});
ok(!r.tabs.includes("up")&&r.sec&&["desc","rooms","feat","staff","area"].every(t=>r.tabs.includes(t)),"the HQ popup keeps Description · Rooms · Features · Staff · Areas · Security and drops Upgrades ("+r.tabs.join(", ")+")");
ok(r.col&&r.v87&&r.chips===4&&r.n>=10&&!r.cut,"the upgrades sit behind one button, in a pop-up (v284), grouped, all "+r.n+" cards in view");
ok(r.w>1700,"the popup is wider ("+Math.round(r.w)+" px)");ok(r.built,"BUILD in the pop-up starts the upgrade");ok(r.atk,"the group chips switch the pop-up");
await p.evaluate(()=>{G.ui.ug86="def";est52("o:"+G.v52.own[0].id);});await p.waitForTimeout(300);await shot("hq");
/* 2. the HQ page: no Rental properties, no Building upgrades */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");manage("ops","HQs");const v=$("#v-ops");const a=!!v.querySelector('[data-hqx86]');manage("ops","Upgrades");const b=!!$("#v-ops .hq86");return {a,b,tab:G.ui.tab};});
ok(!r.a,"the HQ page has no 🏘️ Rental properties or ⬆ Building upgrades buttons");ok(r.b&&r.tab==="ops","an old link to the upgrades page lands on the HQs");
/* 3. jobs at a front */
r=await p.evaluate(id=>{const o=G.own.find(x=>x.id===id),b=brOf87(id),L=jl87(b);openLocation(id);const rows=[...$$("#modal .bxl39b")].map(x=>x.textContent);
	$("#modal [data-ba39b^='jb87']").click();const M=$("#modal"),pop=!!M.querySelector(".jb87p"),lr=[...M.querySelectorAll(".lr87")].map(x=>x.querySelector(".li87 b").textContent);
	const free=ranks87b(id).map(r=>free87(id,r)),C=cands87(),weak=C.slice().reverse().find(c=>c.s<V87.need[top87b(id)]);
	const no=weak?ACT87.hire(id,top87b(id),weak.n):false;const n=C[C.length-1].n;const out0=(G.out14||{}).jobs87||0;const yes=ACT87.hire(id,0,n);
	return {b,L:L.map(x=>x[1]),rows,pop,lr,free,cands:C.length,no,yes,n,st:crewStatus(n),fam:fam22Is(n),title:titles24(n).some(t=>t[1].startsWith(L[0][1])),info:M.querySelectorAll(".lr87 .if84").length,rk:ranks87b(id).length};},ids.front);
ok(r.rows.some(t=>/Jobs/.test(t)),"the front's file has a 💼 Jobs row");
ok(r.pop&&r.lr[0]==="Operational Manager"&&r.lr.length===1+r.rk&&r.lr[r.lr.length-1]===r.L[0],"＋ opens the jobs, top to bottom: "+r.lr.join(" › "));
ok(r.info===r.lr.length,"every job carries its flair in an ⓘ");ok(r.free.every(x=>x>=0)&&r.free[0]>0,"some places are free ("+r.free.join(",")+")");
ok(r.cands>3,r.cands+" free people: adult family and idle crew");ok(r.no===false,"a job too high for their skill is refused");
ok(r.yes&&(r.fam||r.st==="front job")&&r.title,"PLACE puts "+r.n+" on the bottom job (title in the profile)");
await p.evaluate(id=>{$("#modal").classList.remove("on");openLocation(id);$("#modal [data-ba39b^='jb87']").click();},ids.front);await p.waitForTimeout(250);await shot("jobs");
/* 4. salaries, promotions, the Operational Manager */
r=await p.evaluate(id=>{const V=G.v87,j=V.jb[0],r0=j.r;const o0=(G.out14||{}).jobs87||0;jobsMonthly87();const paid=((G.out14||{}).jobs87||0)-o0;
	const F0=frac;frac=function(s,k){return k==="pr87"?0:F0.apply(this,arguments);};const E0=free87;free87=()=>1;/* the promotion is drawn, never rolled, and a place above is free */let steps=0;for(let i=0;i<60&&j.r<top87b(j.s);i++){j.d-=400;G.t+=1;jobsMonthly87();if(j.r>r0)steps++;}
	const b=j.b,br=br35(b),old=br.mgr;br.mgr="";let up=false;for(let i=0;i<80;i++){j.d-=400;G.t+=1;jobsMonthly87();if(br.mgr===j.n){up=true;break;}}
	frac=F0;free87=E0;const gone=!V.jb.includes(j);br.mgr=up?br.mgr:old;return {paid,r:j.r,top:top87b(j.s),up,gone,mgr:br.mgr,n:j.n,prom:V.n.prom};},ids.front);
ok(r.paid>=1800,"salaries are paid on the 1st ("+r.paid+")");
ok(r.r===r.top||r.up,"over the months they climb to the top rank ("+r.prom+" promotions)");ok(r.up&&r.gone,"the best store manager rises to Operational Manager of the branch ("+r.mgr+")");
/* 5. the family pizzeria's file */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");openLocation("piz1");const M=$("#modal");const ff=!!M.querySelector(".ff87"),rows=[...M.querySelectorAll(".bxl39b")].map(x=>x.textContent.trim());
	M.querySelector("[data-ba39b^='jb87']").click();const jb=!!$("#modal .jb87p");const t=$("#modal h3").textContent;return {ff,rows,jb,t};});
ok(r.ff&&["The family","Jobs","Security teams","Vehicles"].every(k=>r.rows.some(x=>x.includes(k))),"the family pizzeria opens a real file: "+r.rows.join(" · "));
ok(r.jb&&/Pizzeria/.test(r.t),"its ＋ opens the pizzeria's jobs ("+r.t+")");
await p.evaluate(()=>{$("#modal").classList.remove("on");openLocation("piz1");});await p.waitForTimeout(300);await shot("piz");
/* 6. guards on one building */
r=await p.evaluate(id=>{const c0=clean()+G.dirty,ok1=ACT87.guard(id,2,1),c1=clean()+G.dirty,g=gd87(id),h1=gHold87(id);ACT87.guard(id,2,4);const h2=gHold87(id);
	openLocation(id);const row=$("#modal [data-ba39b^='gd87']");row.click();const pop=!!$("#modal .gd87p"),chips=$$("#modal [data-gp87]").length;/* v390: three kinds of teams */
	return {pr:price344(1),ok1,paid:Math.round(c0-c1),n:g.n,h1,h2,pop,chips,slots:gSlots87(id)};},ids.trap);
ok(r.ok1&&r.paid>0&&r.paid<=r.pr,"a head guard and one guard cost at most a month ("+r.paid+" of "+r.pr+")");
ok(r.h2>r.h1,"better gear stops more ("+Math.round(r.h1*100)+"% → "+Math.round(r.h2*100)+"%)");ok(r.pop&&r.chips===3,"the security window offers the three kinds of teams");
await p.waitForTimeout(200);await shot("guard");
/* 7. a strike on a guarded building */
r=await p.evaluate(id=>{let rep=0,hit=0;const keep=strikeBack;for(let i=0;i<30;i++){G.v87.gd[id]={n:3,eq:4,d:0};const t={id:"tx87"+i,f:laGangs()[0],dist:G.own.find(o=>o.id===id).dist,own:id,strike:Math.floor(G.t),made:0};const d0=G.dirty;strikeBack(t,Math.floor(G.t));if((G.v87.gd[id]||{n:0}).n===3)rep++;else hit++;}
	delete G.v87.gd[id];let bare=0;for(let i=0;i<5;i++){G.cv14.held[id]=40000;/* v244: they take what lies there */const t={id:"ty87"+i,f:laGangs()[0],dist:G.own.find(o=>o.id===id).dist,own:id,strike:Math.floor(G.t),made:0};strikeBack(t,Math.floor(G.t));if((G.cv14.held[id]||0)<40000)bare++;}
	return {rep,hit,bare};},ids.trap);
ok(r.rep>15&&r.hit>0,"guards drive off most strikes ("+r.rep+" held, "+r.hit+" got through and cost a guard)");ok(r.bare>0,"without guards the strike lands ("+r.bare+"/5)");
/* 8. GUARD ALL per city: priority, the bill, pay, stand down; other cities untouched */
r=await p.evaluate(()=>{const lab=G.own.find(o=>o.k==="lab");const city=city87(lab.id);ACT87.guard(lab.id,1,0);ACT87.down("Los Angeles");
	ACT87.pri("Los Angeles","stock");const P=plan87("Los Angeles"),first=grp87(P.rows[0].bid);ACT87.pri("Los Angeles","fam");const P2=plan87("Los Angeles"),f2=grp87(P2.rows[0].bid);
	guardPop87("Los Angeles");const M=$("#modal"),pop=!!M.querySelector(".gc87p"),rows=M.querySelectorAll("[data-rw390]").length;
	/* short of money: only the first buildings get guards */
	const kc=G.cash,kb=G.bank,kd=G.dirty;G.cash=P2.rows[0].c+P2.rows[1].c+10;G.bank=0;G.dirty=0;const P3=plan87("Los Angeles");const okN=P3.rows.filter(x=>x.ok).length;G.cash=kc;G.bank=kb;G.dirty=kd;
	const py=!!M.querySelector("[data-py87]");ACT87.all("Los Angeles");const all=py&&bldIn87("Los Angeles").every(b=>gd87(b).n>1);const lab1=gd87(lab.id).n;
	ACT87.down("Los Angeles");const down=bldIn87("Los Angeles").every(b=>!gd87(b).n);return {city,first,f2,pop,rows,okN,all,lab1,down,lab2:gd87(lab.id).n,n:bldIn87("Los Angeles").length};});
ok(r.first==="stock"&&r.f2==="fam","the city's priority decides the order (stock first → "+r.first+", family first → "+r.f2+")");
ok(r.pop&&r.rows===r.n,"GUARD ALL shows the bill for every building in the city first ("+r.rows+")");
ok(r.okN===2,"short of money, only the first buildings in the order are guarded ("+r.okN+")");
ok(r.all&&r.lab1===1,"PAY guards every LA building; "+r.city+" keeps what it had (only this city)");ok(r.down&&r.lab2===1,"STAND DOWN sends LA's guards home, nowhere else");
await p.evaluate(()=>guardPop87("Los Angeles"));await p.waitForTimeout(250);await shot("all");
/* 9. war: the seal, Needs you, the Street War strip, the district card, the war cut, wages */
r=await p.evaluate(id=>{$("#modal").classList.remove("on");const f=laGangs()[0];const was=war87("Los Angeles");G.rel[f]=-80;const w=war87("Los Angeles");
	const N=needsAll64().find(x=>String(x.id).startsWith("gd87:"));if(N)go64(N);const np=!!$("#modal .gc87p");$("#modal").classList.remove("on");
	openLocation(id);const seal=!!$("#modal .bf39b .ws87");$("#modal").classList.remove("on");
	manage("under","Street War");const strip=!!$("#v-under .gs87 [data-gc87]");const dc=dcard66(G.own.find(o=>o.id===id).dist);
	ACT87.all("Los Angeles");const gk=Object.keys(G.v87.gd)[0];if(gk)G.v87.gd[gk].n+=2;const w0=(G.out14||{}).gd87||0,x0=(G.out14||{}).war87||0;gMonthly87();const wages=((G.out14||{}).gd87||0)-w0,cut=((G.out14||{}).war87||0)-x0;
	const kc=G.cash,kb=G.bank,kd=G.dirty;G.cash=0;G.bank=0;G.dirty=0;const before=Object.values(G.v87.gd).reduce((s,g)=>s+g.n,0);gMonthly87();const after=Object.values(G.v87.gd).reduce((s,g)=>s+g.n,0);G.cash=kc;G.bank=kb;G.dirty=kd;
	G.rel[f]=0;return {was,w,N:!!N,np,seal,strip,dc:/data-gc87/.test(dc),wages,cut,before,after};},ids.front);
ok(r.w,"a gang at −80 puts Los Angeles at war");ok(r.N&&r.np,"Needs you shows the war; GO opens GUARD ALL for the city");ok(r.seal,"the building file carries the ⚔️ AT WAR seal");
ok(r.strip&&r.dc,"GUARD ALL sits on the Street War page and on the district card");ok(r.wages>0,"guards hired from outside (old saves) are paid on the 1st ("+r.wages+"); ours are on the wage roll");
ok(r.cut>0,"a guarded front earns less while its city is at war ("+r.cut+")");ok(r.after<r.before,"unpaid guards walk off ("+r.before+" → "+r.after+")");
await p.evaluate(()=>{$("#modal").classList.remove("on");manage("under","Street War");});await p.waitForTimeout(250);await shot("war");
/* 10. the fleet popup: vehicles left, destinations right */
r=await p.evaluate(id=>{$("#modal").classList.remove("on");openLocation(id);const rows=[...$$("#modal .bxl39b")].map(x=>x.textContent.trim());const gar=rows.some(t=>/Garage|Loading bays/.test(t));
	$("#modal [data-ba39b^='fl87']").click();const M=$("#modal"),pop=!!M.querySelector(".fl87p"),v=M.querySelectorAll(".vc87").length,D=[...M.querySelectorAll(".dc87")],go=D.find(x=>x.classList.contains("go"));
	const f=fleetAt87(id)[0];const to0=f&&f.to43;if(go)go.click();const to1=f&&f.to43;const room=M.querySelectorAll(".rm87").length;const em=!!M.querySelector(".em87 [data-em87]");
	return {rows,gar,pop,v,d:D.length,to0:to0||"",to1:to1||"",room,em,kg:D.map(x=>x.querySelector("small").textContent)};},ids.wh);
ok(r.rows.some(t=>/Parking/.test(t))&&!r.rows.some(t=>/Fleet/.test(t))&&!r.gar,"the warehouse file's fleet is the first box of its Parking row (v122: no Fleet row, no garage row)");
ok(r.pop&&r.v===1&&r.d>=2&&r.room>=2,"the fleet popup: the room, the vehicles left, the destinations right with kilos a month ("+r.kg.slice(0,2).join(" | ")+")");
ok(r.to1&&r.to1!==r.to0,"a click on a green destination sends the truck there ("+r.to1+")");ok(r.em,"🚨 EMERGENCY with ACTIVATE sits in the popup");
await p.waitForTimeout(200);await shot("fleet");
/* 11. EMERGENCY */
r=await p.evaluate(id=>{const why0=emWhy87(G.own.find(o=>o.k==="lab").id);const R={o:id,cov:[]};const F0=covFx42(R);const c0=clean()+G.dirty;const a=ACT87.em(id);const c1=clean()+G.dirty;const F1=covFx42(R);const b=ACT87.em(id);
	const e=emOn87(id);G.t+=8;const off=!emOn87(id);const F2=covFx42(R);G.t-=8;return {why0,a,b,paid:Math.round(c0-c1),p0:F0.p,p1:F1.p,e1:F1.e,p2:F2.p,share:e&&e.share,off};},ids.wh);
ok(/No vehicle/.test(r.why0),"no vehicle, no emergency ("+r.why0+")");ok(r.a&&r.paid===2000,"ACTIVATE pays per vehicle ("+r.paid+") and empties the place ("+Math.round(r.share*100)+"% of the load)");
ok(r.p1>r.p0&&r.e1>0,"a raid during the emergency finds less product and evidence ("+r.p0+" → "+Math.round(r.p1*100)/100+")");ok(r.b===false,"a second emergency waits for the cooldown");ok(r.off&&r.p2===r.p0,"after 7 days it is over");
/* 12. the safe house: escape cars */
r=await p.evaluate(id=>{openLocation(id);$("#modal [data-ba39b^='fl87']").click();const M=$("#modal"),esc_=!!M.querySelector(".es87"),dest=M.querySelectorAll(".dc87").length;
	const pl={id,k:"safe",cell:false},r2=prRate46(pl);const keep=G.fleet;G.fleet=G.fleet.filter(f=>f.g!==id);const r0=prRate46(pl);const F0=covFx42({o:id,cov:[]});G.fleet=keep;const F1=covFx42({o:id,cov:[]});
	return {esc_,dest,r0,r2,a0:F0.a,a1:F1.a};},ids.safe);
ok(r.esc_&&r.dest===0,"a safe house shows ESCAPE CARS instead of routes");ok(r.r2<r.r0,"cars make the hidden harder to find (heat "+r.r0+" → "+r.r2+" a day)");ok(r.a1>r.a0,"cars cut arrests in a raid ("+r.a0+" → "+r.a1+")");
await p.waitForTimeout(200);await shot("safe");
/* 13. every file of each kind fits the view */
r=await p.evaluate(ids=>{const out={};Object.entries(ids).forEach(([k,id])=>{$("#modal").classList.remove("on");openLocation(id);pop105();/* v267: the fit of the next frame */const P=$("#modal .pop.bf39b");const a=P.getBoundingClientRect();
	const rows=[...P.querySelectorAll(".bxr39b")];out[k]={n:rows.length,fit:a.bottom<=innerHeight+1&&a.top>=-1,cut:rows.some(x=>x.getBoundingClientRect().bottom>a.bottom)&&![P,...P.querySelectorAll("*")].some(e=>e.scrollHeight>e.clientHeight+40&&/auto|scroll/.test(getComputedStyle(e).overflowY))/* v275: large text, the file scrolls */};});$("#modal").classList.remove("on");return out;},ids);
ok(Object.values(r).every(x=>x.fit&&!x.cut),"every file fits the view: "+Object.entries(r).map(([k,x])=>k+" "+x.n+" rows").join(", "));
/* 14. a month runs */
r=await p.evaluate(()=>{let e="";try{for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}}catch(x){e=x.message;}$("#modal").classList.remove("on");return e;});ok(!r,"35 days run"+(r?": "+r:""));
/* 14b. v87b: hidden loads, room caps, lab storage, a round of trap houses, named guards, places by size */
r=await p.evaluate(ids=>{$("#modal").classList.remove("on");const wh=G.own.find(o=>o.id===ids.wh),tr=G.own.find(o=>o.id===ids.trap),lab=G.own.find(o=>o.id===ids.lab);
	["watts","compton","ingle"].forEach(d=>{for(const S of SPECS.filter(s=>s.k==="trap")){const n=G.own.length;try{buyBuilding(S.id,d);}catch(e){}if(G.own.length>n){G.own[G.own.length-1].ready=0;break;}}});
	const semi=VBY.semi,pl=Object.values(VBY).find(v=>v.c==="plane"),R=run87b(semi,wh,tr),L=cap29(lab);
	try{v10Buy("highroof",wh.id);}catch(e){}const f=G.fleet.filter(x=>x.g===wh.id).find(x=>VBY[x.v].c==="car"||VBY[x.v].c==="truck");
	const T=recv43(wh.id).filter(B=>B&&typeof B==="object"&&B.k==="trap").map(B=>B.id).slice(0,3),P=round87b(VBY[f.v],wh,T);
	fleetPop87(wh.id);FL87[wh.id]=f.id;fleetPop87(wh.id);const M=$("#modal");M.querySelector('[data-rm87b="1"]').click();
	T.forEach(id=>$("#modal").querySelector('[data-tr87b="'+id+'"]').click());const legs=$$("#modal .lg87b").length,cards=$$("#modal .rs87b").length;$("#modal [data-rs87b]").click();
	/* v390: hired men stand there first, ours take a place by PUT OURS IN */ACT87.guard(wh.id,3,1);v10AddRecruit("Guard T87","street",[6,6,6,6,null],["enforcer","guard"],70,1200);ACT87.our390(wh.id,tms390(wh.id)[0].i);
	const g=Object.values(G.v87.gd).find(x=>(x.w||[]).length),gn=g?g.w[0]:"";
	return {ld:load87b(semi),full:semi.cap+semi.hc,pl:load87b(pl),plf:pl.cap+(pl.hc||0),per:R.per,rm:R.rm,why:R.why,mo:kgMo43(semi,wh,tr),lab:L&&L.space,T:T.length,ok:P.ok,loops:P.loops,km:P.km,legs,cards,st:(f.st87b||[]).length,to:f.to43===(f.st87b||[])[0],
		gn,gst:gn?crewStatus(gn):"",gt:gn?titles24(gn).some(t=>/Guard/.test(t[1])):false,S:places87b("pz46b_1"),Lz:["S","M","L"].map(z=>Object.values(V87B.seats[z]).reduce((a,b)=>a+b,0))};},ids);
ok(r.ld<r.full/10&&r.pl===r.plf,"drugs travel hidden: a semi carries "+r.ld+" of "+r.full+" kg, a plane flies full ("+r.pl+" kg)");
ok(r.per<=r.rm&&r.why==="room"&&r.mo<5000,"a load is capped by the free room at the trap house ("+r.rm+" kg a trip → "+r.mo+" kg a month)");
ok(r.lab>=1500,"a lab holds a large stock ("+r.lab+" kg)");
ok(r.T>=2&&r.ok&&r.loops>0&&r.km>0,"a round of "+r.T+" trap houses: "+r.km+" km measured on the map, "+r.loops+" rounds a month");
ok(r.legs===r.T+2&&r.cards===4&&r.st===r.T&&r.to,"the warehouse's fleet popup picks the stops, shows the round and runs it");
ok(r.gn&&r.gst==="on guard"&&r.gt,"guards are our own people by name ("+r.gn+", on guard, title in the profile)");
ok(r.S===5&&r.Lz[0]>=3&&r.Lz[0]<=5&&r.Lz[2]>=10&&r.Lz[2]<=15,"places by size: small "+r.Lz[0]+", medium "+r.Lz[1]+", large "+r.Lz[2]);
await p.waitForTimeout(250);await shot("round");
/* 15. an old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v87;g.ui.lcEstateExtra="Upgrades";const u=upgrade(g)||g;return {v:!!(u.v87&&Array.isArray(u.v87.jb)&&u.v87.gd),x:u.ui.lcEstateExtra};});
ok(r.v&&!r.x,"an old save upgrades (no jobs, no guards; the old upgrades page forgotten)");
/* 16. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('map: '+e.message));
await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v87);await mw.waitForTimeout(1500);
r=await mw.evaluate(id=>{let ok=1;try{do87("guard",id,1,2);guardPop87("Los Angeles");}catch(e){ok=0;}return {ok,pop:!!document.querySelector("#modal .gc87p")};},ids.trap);
await p.waitForTimeout(800);const g=await p.evaluate(id=>gd87(id),ids.trap);
ok(r.ok&&r.pop&&g.n===1&&g.eq===2,"the map window opens GUARD ALL and sends guard orders to the main window");
await mw.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
await b.close();})();
