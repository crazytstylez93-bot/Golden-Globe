/* v43b: vacations — Reputation › Vacations (Trips · Voyages · Our Estates), 50 places with 15–30 picks per group, the package window,
   who comes (couples, children, the married), the land / sea summary and CONFIRM, away = no missions, stand-ins, the end popup, homes abroad,
   cancel, upkeep, the profile line, the map window, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e8;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const close=()=>p.evaluate(()=>{$("#modal").classList.remove("on");});
/* 0. the data */
r=await p.evaluate(()=>{let lo=99,hi=0;PL43B.forEach(a=>{const P=picks43b(a[0]);GR43B.forEach(([g])=>{lo=Math.min(lo,P[g].length);hi=Math.max(hi,P[g].length);});});
	return {v:!!G.v43b,places:PL43B.length,voy:VY43B.length,groups:GR43B.length,tiers:PT43B.length,lo,hi,ports:VY43B.every(v=>v[4].split(" ").every(x=>pl43b(x))),/* v65: Trips and Voyages moved to Family & Crew › Social life */sub:SUBS.crew.includes("Social life")&&/* v67: Our Estates joined them; the Reputation tab is gone */!SUBS.crew.includes("Reputation"),secs:MERGE26.crew.find(m=>m[0]==="Social life")[1].filter(x=>/^rep:/.test(x)).map(x=>x.slice(4))};});
console.log(JSON.stringify(r));ok(r.v&&r.places===50&&r.voy===30&&r.groups===7&&r.tiers===6,"G.v43b · 50 places · 30 voyages · 7 groups · 6 packages");
ok(r.lo>=15&&r.hi<=30,"every place has 15–30 picks in each group ("+r.lo+"–"+r.hi+")");ok(r.ports,"every voyage port is known");ok(r.sub&&/^Trips,Voyages,Our Estates/.test(r.secs.join()),"Trips · Voyages · Our Estates in Social life");
/* 1. the Trips page */
await p.evaluate(()=>manage("rep","Trips"));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew");const o={cards:v.querySelectorAll("[data-pl43b]").length,tiles:v.querySelectorAll(".tl26").length,sum:v.querySelectorAll(".v9sum .card").length,wide:document.documentElement.scrollWidth>window.innerWidth,ii:!!TUTOR["crew|Social life"]};
	v.querySelector('[data-f43b="c|eu"]').click();o.eu=$("#v-crew").querySelectorAll("[data-pl43b]").length;$("#v-crew").querySelector('[data-f43b="c|"]').click();return o;});
console.log(JSON.stringify(r));ok(r.cards===50&&r.tiles>=3&&r.sum>=5,"Trips: 50 place cards, three tiles, summary cards");ok(r.eu>0&&r.eu<50,"the continent filter works ("+r.eu+" in Europe)");ok(!r.wide&&r.ii,"no sideways scroll; a tutorial ⓘ");
await p.screenshot({path:'shots/v43b_trips.png'});
/* 2. the package window */
r=await p.evaluate(()=>{$("#v-crew").querySelector('[data-pl43b="ibiza"]').click();const m=$("#modal");const o={box:m.querySelectorAll(".vb84 .bx84").length,tiers:m.querySelectorAll("[data-tr43b]").length,tabs:m.querySelectorAll('[data-ov84^="g:"]').length,cal:m.querySelectorAll("[data-cd43b]").length};BLD43B.ov84="g:hot";draw43b();o.lock=$("#modal").querySelectorAll(".pc84.lk").length;BLD43B.ov84=null;draw43b();return o;});
console.log(JSON.stringify(r));ok(r.box===4&&r.tiers===6&&r.tabs===7,"the package window: package · days · who comes · the bill, seven pick groups");ok(r.lock>0&&r.cal>20,"picks above the package are locked; the calendar");
/* 3. who comes (v84: the old engine scores who wants to come — green / yellow): a party pulls the crew, a family pick brings the children with their parents, married people sit out the company */
r=await p.evaluate(()=>{const W=P=>_who84(Object.assign({},P,{v84:0}));const P=BLD43B;P.tier=4;const PP=picks43b("ibiza");const a=W(P).go.map(x=>x.n);P.picks=[PP.par[0].id,PP.par[1].id,PP.par[2].id,PP.com[0].id];const b=W(P).go.map(x=>x.n);
	P.picks.push(PP.fam[0].id,PP.fam[1].id);const c=W(P);const kids=c.go.filter(x=>x.o.kid).map(x=>x.n);const kidOk=kids.every(k=>{const f=G.fam22.p[k];return (f.par||[]).some(q=>c.go.some(x=>x.n===q));});
	const com=pick43b(PP.com[0].id),part=part43b(com,c.go).map(x=>x.n),marriedIn=part.some(n=>married43b(n));const cp=c.go.filter(x=>!x.o.kid&&spouse43b(x.o)),pairs=cp.every(x=>c.go.some(y=>y.n===spouse43b(x.o)));
	draw43b();return {a:a.length,crewA:a.filter(n=>G.crew.includes(n)&&!G.fam22.p[n]).length,crewB:b.filter(n=>G.crew.includes(n)&&!G.fam22.p[n]).length,kids:kids.length,kidOk,marriedIn,pairs,luis:c.go[0].n,max:c.max,n:c.go.length,why:c.go.slice(0,4).map(x=>x.why.join("|"))};});
console.log(JSON.stringify(r));ok(r.luis==="Luis Virelli","Luis leads the list");ok(r.crewB>r.crewA,"party picks pull more of the crew along ("+r.crewA+" → "+r.crewB+")");
ok(r.kids>0&&r.kidOk,"family picks bring the children, only with a parent ("+r.kids+")");ok(!r.marriedIn,"married people sit out the company for the evening");ok(r.n<=r.max,"never more than the package takes ("+r.n+"/"+r.max+")");
await p.waitForTimeout(200);await p.screenshot({path:'shots/v43b_package.png'});
/* ✕ leaves someone home, ＋ asks them back */
r=await p.evaluate(()=>{const R=who43b(BLD43B),g=R.grp.fri.av.find(x=>x.c==="g");if(!g)return {};BLD43B.add.push(g.n);draw43b();const n=g.n,x=$("#modal").querySelector(`[data-rm43b="${CSS.escape(n)}"]`);const inn=who43b(BLD43B).go.some(y=>y.n===n);x.click();const out=!who43b(BLD43B).go.some(y=>y.n===n);
	$("#modal").querySelector('[data-ov84="who:fri"]').click();$("#modal").querySelector(`[data-pp84="${CSS.escape(n)}"]`).click();const back=who43b(BLD43B).go.some(y=>y.n===n);BLD43B.ov84=null;draw43b();return {inn,out,back};});
ok(r.inn&&r.out&&r.back,"✕ leaves someone home, ＋ asks them along (v84)");
/* 4. the summary and CONFIRM */
await p.evaluate(()=>{$("#rv43b").click();});await p.waitForTimeout(250);
r=await p.evaluate(()=>{const m=$("#modal"),R=who43b(BLD43B),C=cost43b(BLD43B,R.go);return {land:!!m.querySelector(".rv43b.land"),days:m.querySelectorAll(".dy43b").length,tot:m.querySelector(".tot43b.big").innerText,want:money(C.total),total:C.total};});
console.log(JSON.stringify(r));ok(r.land&&r.days===7,"the summary: land layout, day by day");ok(r.tot.includes(r.want),"the total matches the bill ("+r.want+")");await p.screenshot({path:'shots/v43b_summary.png'});
const TOTAL=r.total;
/* back to the package window, then today, then CONFIRM */
r=await p.evaluate(()=>{$("#alClose").click();return 1;});await p.waitForTimeout(250);
r=await p.evaluate(()=>({back:!!$("#modal .vb84")}));ok(r.back,"◀ Change it returns to the package window");
r=await p.evaluate(()=>{BLD43B.day=Math.floor(G.t);draw43b();$("#rv43b").click();const m0=G.dirty+clean();$("#cf43b").click();const t=G.v43b.trips[G.v43b.trips.length-1];
	return {st:t&&t.st,paid:m0-(G.dirty+clean()),who:t&&t.who.length,luis:away43b("Luis Virelli"),stat:t&&t.who.filter(n=>n!=="Luis Virelli"&&G.crew.includes(n)).map(n=>crewStatus(n)),modal:$("#modal").classList.contains("on")};});
console.log(JSON.stringify(r));ok(r.st==="on"&&Math.abs(r.paid-TOTAL)<2,"CONFIRM pays the total and the trip starts today");ok(r.luis&&r.stat.every(s=>s==="on vacation"),"everyone on the trip is away — crewStatus says on vacation");
r=await p.evaluate(()=>{const idle=G.crew.filter(n=>crewStatus(n)==="idle");const t=G.v43b.trips[G.v43b.trips.length-1];return {anyIdle:t.who.some(n=>idle.includes(n))};});ok(!r.anyIdle,"nobody on the trip can be sent on a mission");
/* 5. stand-ins: a crew member with a seat goes, a man one rung lower holds it */
r=await p.evaluate(()=>{const R=G.b17r22;R.crown="Tony Russo";["Carlo Ferri","Dino Vitale"].forEach(n=>{if(!G.crew.includes(n))G.crew.push(n);});R.set=["Carlo Ferri","Dino Vitale",""];const P={k:"trip",id:"vegas",tier:3,day:Math.floor(G.t),len:3,picks:[picks43b("vegas").par[0].id],hotel:"",mode:"",add:["Tony Russo"],rm:["Carlo Ferri","Dino Vitale"]};
	const R2=who43b(P);const id=ACT43B.book(P);const t=G.v43b.trips.find(x=>x.id===id);return {id,going:t&&t.who.includes("Tony Russo"),si:t&&t.si,title:titles24((t&&t.si[0]||{}).s||"").map(x=>x[1])};});
console.log(JSON.stringify(r));ok(r.going&&r.si&&r.si.some(x=>x.n==="Tony Russo"&&["Carlo Ferri","Dino Vitale"].includes(x.s)),"the Bone 17 crown is away: a set commander stands in");ok(r.title.some(t=>/Standing in for/.test(t)),"the stand-in carries 🪑 Standing in");
const SI=r.si.find(x=>x.n==="Tony Russo").s;
await p.evaluate(n=>{prof24(n);},SI);await p.waitForTimeout(250);r=await p.evaluate(()=>({box:!!$("#modal .vb43bp"),txt:($("#modal .vb43bp")||{}).innerText||""}));ok(r.box&&/Standing in/.test(r.txt),"the stand-in's profile shows it");await close();
/* 6. home again: the end popup, the name, the stand-in's reward */
r=await p.evaluate(SI=>{const P=()=>{const S=G.v115.L;let q=S.bar;for(let i=0;i<S.lv;i++)q+=cost115(i);for(let i=S.lv;i<0;i++)q-=cost115(i);return q;};try{mo115().got.L=0;}catch(e){}const L0=P(),xp0=(G.v40.xp[SI]||0);for(let i=0;i<8;i++){G.t+=1;dayTick(Math.floor(G.t));}const done=G.v43b.trips.filter(t=>t.st==="done").length;let pop=!!$("#modal .back43b");const was=($("#modal .pop h3")||{}).innerText;for(let i=0;i<4&&!pop;i++){$("#modal").classList.remove("on");G.t+=1;dayTick(Math.floor(G.t));pop=!!$("#modal .back43b");}
	return {was,done,pop,L:Math.round((P()-L0)*10)/10,xp:(G.v40.xp[SI]||0)-xp0,sh:(G.v43b.sh[SI]||[]).length,away:away43b("Luis Virelli"),idle:crewStatus("Tony Russo")};},SI);
console.log(JSON.stringify(r));ok(r.done>=2&&r.pop,"both trips came home; the end popup shows");ok(r.L>0,"the Legal name grew (+"+r.L+")");ok(r.xp>0&&r.sh===1,"the stand-in earned experience and a 🪑 in his record");ok(!r.away&&r.idle==="idle","home again — free for missions");
await p.screenshot({path:'shots/v43b_home.png'});await close();await p.evaluate(()=>{for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}});
/* 7. a voyage: the ship, the ports, the sea layout */
await p.evaluate(()=>manage("rep","Voyages"));await p.waitForTimeout(300);
r=await p.evaluate(()=>{const v=$("#v-crew");const n=v.querySelectorAll("[data-vy43b]").length;v.querySelector('[data-vy43b="capri"]').click();const P=BLD43B;P.tier=2;P.mode="charter";draw43b();const lk=!!check43b(P,who43b(P).go,cost43b(P));
	P.tier=4;draw43b();const m=$("#modal"),tabs=m.querySelectorAll('[data-ov84="board"],[data-ov84^="stop:"]').length;m.querySelector('[data-ov84="board"]').click();const brd=$("#modal").querySelectorAll(".ov84 [data-pk43b]").length;
	$("#modal").querySelector(".ov84 [data-pk43b]").click();$("#modal").querySelector('[data-x84]').click();$("#modal").querySelector('[data-ov84="stop:1"]').click();$("#modal").querySelector(".ov84 [data-pk43b]").click();$("#rv43b").click();
	return {n,lk,tabs,brd,sea:!!$("#modal .rv43b.sea svg.sea43b"),picks:BLD43B.picks.length};});
console.log(JSON.stringify(r));ok(r.n===30,"30 voyages");ok(r.lk,"a charter yacht needs a bigger package");ok(r.tabs===5&&r.brd>0,"tabs: on board and every port");ok(r.sea&&r.picks===2,"the sea layout with the route; picks on board and at a port");
await p.screenshot({path:'shots/v43b_voyage.png'});
r=await p.evaluate(()=>{$("#cf43b").click();const t=G.v43b.trips[G.v43b.trips.length-1];return {k:t.k,len:t.len,st:t.st,mode:t.mode};});ok(r.k==="voy"&&r.len===5&&r.st==="set"&&r.mode==="charter","the voyage is booked for its 5 days");
/* 8. cancel before it starts: half back */
r=await p.evaluate(()=>{const t=G.v43b.trips[G.v43b.trips.length-1],d0=G.dirty;do43b("cancel",t.id);return {st:t.st,back:G.dirty-d0,half:Math.round(t.cost*.5)};});ok(r.st==="off"&&r.back===r.half,"cancel before it starts: "+r.back+" back");
/* 9. a home abroad: buy, the features, a stay, upkeep */
await p.evaluate(()=>manage("rep","Our Estates"));await p.waitForTimeout(300);
r=await p.evaluate(()=>{$("#v-crew").querySelector("[data-bh43b]").click();const went=G.ui.tab==="ops"&&ui52().w==="abroad";$("#modal").classList.remove("on");
	/* v52: the ＋ box opens the estate market abroad; the v43b purchase itself still works (the map window's command) */
	const n0=G.v43b.homes.length;do43b("buyHome","maui","beach",3);const h=G.v43b.homes[G.v43b.homes.length-1];manage("rep","Our Estates");return {went,bought:G.v43b.homes.length===n0+1,k:h&&h.k,f:h?[...feat43b(h)]:[],id:h&&h.id};});
console.log(JSON.stringify(r));ok(r.bought&&r.k==="beach"&&r.f.includes("beach")&&r.f.includes("dock"),"a beach house on Maui: private beach and a dock");ok(r.went,"＋ opens the estate market abroad (v52)");const HID=r.id;
await p.evaluate(()=>renderPage("rep"));
r=await p.evaluate(HID=>{const v=$("#v-crew");v.querySelector(`[data-es43b="${HID}"]`).click();const P=BLD43B,PP=hpicks43b(G.v43b.homes.find(h=>h.id===HID));const ad=PP.adv.map(x=>x.n);const stab=$("#modal").querySelectorAll('[data-ov84^="g:"]').length;
	const C=cost43b(P);return {k:P.k,hotel:C.lines.some(l=>/^🏨/.test(l[0])),boat:ad.some(n=>/speedboat|swim/i.test(n)),stables:ad.some(n=>/Horse/.test(n)),stab};},HID);
console.log(JSON.stringify(r));ok(r.k==="est"&&!r.hotel,"a stay at our home costs no hotel");ok(r.boat&&!r.stables,"the picks follow the house (sea, no stables)");await p.screenshot({path:'shots/v43b_estate.png'});await close();
r=await p.evaluate(()=>{const d0=G.dirty+clean();let t=Math.floor(G.t);while(dateOf(t).d!==1)t++;while(Math.floor(G.t)<t){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}return {out:(G.out14||{}).vac||0};});ok(r.out>0,"vacations show in the month's costs");
/* 10. the map window sends its orders */
const [mp]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mp.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v43b,null,{timeout:15000});await mp.waitForTimeout(800);
const n0=await p.evaluate(()=>G.v43b.homes.length);await mp.evaluate(()=>do43b("buyHome","stmoritz","chalet",3));await p.waitForTimeout(800);
r=await p.evaluate(n0=>({n:G.v43b.homes.length-n0,k:(G.v43b.homes[G.v43b.homes.length-1]||{}).k}),n0);ok(r.n===1&&r.k==="chalet","the map window buys a chalet through a command");await mp.close();
/* 11. old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v43b;const u=upgrade(g)||g;return {v:!!u.v43b,t:Array.isArray(u.v43b&&u.v43b.trips)};});ok(r.v&&r.t,"an old save gets v43b by itself");
/* 12. every Reputation section renders */
/* v67: the tab is gone — Overview and Standing open the name's breakdown, Our Estates is in Social life */
r=await p.evaluate(()=>{const out=[],M=$("#modal");["Overview","Standing by place"].forEach(s=>{M.classList.remove("on");manage("rep",s);out.push(M.classList.contains("on")&&/breakdown/.test(M.innerText));});M.classList.remove("on");manage("rep","Our Estates");out.push(G.ui.tab==="crew"&&$("#v-crew").innerHTML.length>1000);return out.every(Boolean);});ok(r,"every old Reputation page opens in its new home");
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
await b.close();})();
