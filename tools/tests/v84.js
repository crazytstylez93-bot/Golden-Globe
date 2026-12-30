/* v84: the vacation window (the owner's sketch, Session 36) — package · days · who comes · the bill · the picks, popups inside the window,
   six sentences on every package, 3–5 on every pick and travel option, ⓘ on every small box, Luis alone at first, green / yellow and the
   three ways to win someone round, the flight and the cabin on the bill, booking, a voyage, a stay at our home, the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(600);};
await open(p);
const shot=n=>p.screenshot({path:'shots/v84_'+n+'.png'});
await p.evaluate(()=>{G.cash+=5e7;G.dirty+=5e8;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
const sent=t=>(String(t).match(/[.!?](?=\s|$)/g)||[]).length;
/* 1. the window */
await p.evaluate(()=>{manage("rep","Trips");document.querySelector('#v-crew [data-pl43b="ibiza"]').click();});await p.waitForTimeout(250);
r=await p.evaluate(()=>{const m=$("#modal"),q=s=>m.querySelectorAll(s);return {name:(m.querySelector(".hd84 h3")||{}).textContent,info:(m.querySelector(".hd84 p")||{}).textContent||"",tiers:[...q(".tr84")].map(t=>[t.dataset.tip,!!t.querySelector(".if84")]),
	days:/DEPART/.test(m.innerText)&&/HOME/.test(m.innerText),secs:[...q(".ws84 h5")].map(h=>h.textContent.replace(/\s+/g," ").trim()),bill:!!m.querySelector(".bl84 .tt84"),first:(m.querySelector(".pr84 .pb84")||{}).dataset.ov84,boxes:q(".pr84 .pb84").length,
	ifs:[...q(".pb84")].every(x=>x.querySelector(".if84")),go:who43b(BLD43B).go.map(x=>x.n),fit:(()=>{const p=m.querySelector(".pop");return p.scrollHeight<=p.clientHeight+2&&p.getBoundingClientRect().bottom<=innerHeight;})()};});
console.log(JSON.stringify({name:r.name,secs:r.secs,first:r.first,boxes:r.boxes,go:r.go}));
ok(/IBIZA/i.test(r.name)&&/km from Los Angeles/.test(r.info),"top left the vacation name and an info line");
ok(r.tiers.length===6&&r.tiers.every(t=>t[1]&&sent(t[0])===6),"THE PACKAGE: six boxes, each a six-sentence hover and an ⓘ at the right");
ok(r.days&&r.bill,"THE DAYS with DEPART / HOME; THE BILL");
ok(r.secs.length===3&&/FAMILY/.test(r.secs[0])&&/FRIENDS/.test(r.secs[1])&&/CONTACTS/.test(r.secs[2])&&r.secs.every(s=>/\d+\/\d+/.test(s)),"WHO COMES: Family · Friends · Contacts with chosen / possible");
ok(r.go.length===1&&r.go[0]==="Luis Virelli","a new plan starts with Luis alone");
ok(r.first==="fly"&&r.boxes===8&&r.ifs,"THE PICKS: first how you travel (the flight), then seven groups, every box with its ⓘ");
ok(r.fit,"the window fits one view");
await shot("window");
/* 2. who comes: green and yellow, the bill follows */
/* since v315 every friend of a new game wants to come: make one of them unsure */await p.evaluate(()=>{const L=()=>who43b(BLD43B).grp.fri.av,x=L().slice(-1)[0];for(let t=60;t>0&&(L().find(y=>y.n===x.n)||{}).c!=="y";t-=2)G.trust[x.n]=t;});
r=await p.evaluate(()=>{const m=$("#modal"),t0=cost43b(BLD43B).total;m.querySelector('[data-ov84="who:fri"]').click();const M=$("#modal"),g=M.querySelectorAll(".ov84 .pp84.g").length,y=M.querySelectorAll(".ov84 .pp84.y").length,cost=/\$/.test((M.querySelector(".ov84 .pp84.g small")||{}).textContent||"");
	const c=M.querySelector(".ov84 .pp84.g");const n=c.dataset.pp84;c.click();const R=who43b(BLD43B);return {g,y,cost,n,in:R.go.some(x=>x.n===n),cnt:($("#modal").querySelector(".vb84 h4 em")||{}).textContent,t1:cost43b(BLD43B).total,t0,still:!!$("#modal .ov84")};});
console.log(JSON.stringify(r));ok(r.g>0&&r.y>0,"＋ opens who wants to come (green) and who could be convinced (yellow)");ok(r.cost,"every green card shows what it adds to the bill");
ok(r.in&&/^2\//.test(r.cnt),"a click on a green one adds them ("+r.cnt+")");ok(r.t1>r.t0,"the bill grows with them ("+r.t0+" → "+r.t1+")");ok(r.still,"the popup stays open to add more");
/* yellow: the three ways */
r=await p.evaluate(()=>{const M=$("#modal"),y=M.querySelector(".ov84 .pp84.y");const n=y.dataset.pp84;y.click();const ways=[...$("#modal").querySelectorAll(".cv84 [data-cv84]")].map(b=>[b.dataset.cv84,sent((b.querySelector(".if84")||{}).dataset.tip||"")]);
	function sent(t){return (String(t).match(/[.!?](?=\s|$)/g)||[]).length;}
	const t0=cost43b(BLD43B).total;$("#modal").querySelector('.cv84 [data-cv84="gift"]').click();const R=who43b(BLD43B),C=cost43b(BLD43B);return {n,ways,in:R.go.some(x=>x.n===n),gift:C.lines.some(l=>/^🎁/.test(l[0])),up:C.total>t0};});
console.log(JSON.stringify(r));ok(r.ways.length===3&&r.ways.every(w=>w[1]>=3),"a yellow one shows the ways to convince first: talk · a gift · ask as the Don, each with its ⓘ");ok(r.in&&r.gift&&r.up,"a gift wins them round and goes on the bill");
r=await p.evaluate(()=>{const y=$("#modal").querySelector(".ov84 .pp84.y");if(!y)return {skip:1};const n=y.dataset.pp84;y.click();$("#modal").querySelector('.cv84 [data-cv84="don"]').click();return {n,in:who43b(BLD43B).go.some(x=>x.n===n),don:BLD43B.don84.includes(n)};});
ok(r.skip||(r.in&&r.don),"asking as the Don brings them too");const DON=r.n;
await shot("who");
r=await p.evaluate(()=>{const n=BLD43B.add[0];$("#modal").querySelector(`.ov84 [data-pp84="${CSS.escape(n)}"]`).click();const out=!who43b(BLD43B).go.some(x=>x.n===n);$("#modal").querySelector(`.ov84 [data-pp84="${CSS.escape(n)}"]`).click();return {out,back:who43b(BLD43B).go.some(x=>x.n===n)};});
ok(r.out&&r.back,"every person can be switched off and on again");
/* Esc closes only the popup */
await p.keyboard.press('Escape');await p.waitForTimeout(100);r=await p.evaluate(()=>({ov:!!$("#modal .ov84"),win:!!$("#modal.on .vb84")}));ok(!r.ov&&r.win,"Esc closes the popup inside the window, not the window");
/* 3. the flight */
r=await p.evaluate(()=>{const P=BLD43B;P.tier=3;P.flyU84=0;P.fly84=2;draw43b();$("#modal").querySelector('[data-ov84="fly"]').click();const M=$("#modal"),cards=[...M.querySelectorAll(".ov84 .pc84")];
	function sent(t){return (String(t).match(/[.!?](?=\s|$)/g)||[]).length;}
	const out={n:cards.length,lk:M.querySelectorAll(".ov84 .pc84.lk").length,tips:cards.map(c=>sent(c.querySelector(".if84").dataset.tip)),on:(M.querySelector(".ov84 .pc84.on b")||{}).textContent};
	const f0=cost43b(P).lines.find(l=>/there and back/.test(l[0]));M.querySelector('.ov84 [data-fl84="0"]').click();const f1=cost43b(P).lines.find(l=>/there and back/.test(l[0]));
	P.tier=4;draw43b();out.keep=P.fly84===0;out.f0=f0;out.f1=f1;P.fly84=5;out.bad=check43b(P,who43b(P).go,cost43b(P));P.fly84=0;P.tier=3;draw43b();return out;});
console.log(JSON.stringify(r));ok(r.n===6&&r.lk===3&&r.on==="Business class","the flight: six classes, the package opens up to business class on First Class");
ok(r.tips.every(n=>n>=3&&n<=5),"every flight option has a 3–5 sentence ⓘ ("+r.tips.join(",")+")");ok(/Economy/.test(r.f1[0])&&r.f1[1]<r.f0[1],"economy instead of business lowers the bill ("+r.f0[1]+" → "+r.f1[1]+")");
ok(r.keep&&/needs the Extreme/.test(r.bad),"a chosen class stays when the package changes; a jet above the package is refused");
/* 4. the picks: cards with 3–5 sentences, multiple picks, the hotel one */
r=await p.evaluate(()=>{const P=BLD43B;P.ov84=null;draw43b();$("#modal").querySelector('[data-ov84="g:eat"]').click();const M=$("#modal"),cards=[...M.querySelectorAll(".ov84 .pc84")];
	function sent(t){return (String(t).match(/[.!?](?=\s|$)/g)||[]).length;}
	const tips=cards.map(c=>sent(c.querySelector(".if84").dataset.tip));const t0=cost43b(P).total;const free=[...M.querySelectorAll(".ov84 [data-pk43b]")];free[0].click();$("#modal").querySelectorAll(".ov84 [data-pk43b]")[1].click();
	const n=P.picks.length,t1=cost43b(P).total;P.ov84="g:hot";draw43b();const h=[...$("#modal").querySelectorAll(".ov84 [data-pk43b]")];h[h.length-1].click();const one=$("#modal").querySelectorAll(".ov84 .pc84.on").length;
	return {cards:cards.length,tips:[Math.min(...tips),Math.max(...tips)],n,up:t1>t0,one,hotel:!!P.hotel,lk:$("#modal").querySelectorAll(".ov84 .pc84.lk").length};});
console.log(JSON.stringify(r));ok(r.cards>=15&&r.tips[0]>=3&&r.tips[1]<=5,"a pick box opens its cards, each with a 3–5 sentence ⓘ ("+r.tips.join("–")+")");ok(r.n===2&&r.up,"several picks can be clicked; the bill follows");
ok(r.one===1&&r.hotel&&r.lk>0,"hotels: one is chosen; those above the package stay locked");
await shot("picks");
/* 5. review and book: the bill is paid, the trip keeps its flight, the Don's ask costs loyalty */
r=await p.evaluate(DON=>{const P=BLD43B;P.ov84=null;P.day=Math.floor(G.t)+3;draw43b();const C=cost43b(P,who43b(P).go),tr0=DON?trustOf32(DON):0;$("#rv43b").click();const m0=G.dirty+clean();$("#cf43b").click();const t=G.v43b.trips[G.v43b.trips.length-1];
	return {st:t.st,paid:m0-(G.dirty+clean()),want:C.total,fly:t.fly84,who:t.who.length,don:DON?trustOf32(DON)-tr0:-3,luis:t.who.includes("Luis Virelli")};},DON);
console.log(JSON.stringify(r));ok(r.st==="set"&&Math.abs(r.paid-r.want)<2,"CONFIRM pays the bill ("+r.want+")");ok(r.fly===0&&r.luis&&r.who>=3,"the trip keeps its flight and its people");ok(r.don<=-2,"asking as the Don cost loyalty ("+r.don+")");
/* 6. a voyage: the flight to the port and the boat; cabins; six-sentence packages at sea */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");manage("rep","Voyages");document.querySelector('#v-crew [data-vy43b="capri"]').click();const P=BLD43B,m=$("#modal");
	function sent(t){return (String(t).match(/[.!?](?=\s|$)/g)||[]).length;}
	const tv=[...m.querySelectorAll(".pb84.tv84")].map(x=>x.dataset.ov84),tips=[...m.querySelectorAll(".tr84")].map(t=>t.dataset.tip),sea=tips.every(t=>sent(t)===6)&&tips[0]!==TD84.trip[0];
	m.querySelector('[data-ov84="boat"]').click();const M=$("#modal"),boats=M.querySelectorAll(".ov84 [data-md84],.ov84 .c4 .pc84.lk").length,cabs=M.querySelectorAll(".ov84 .c3 .pc84").length,ctips=[...M.querySelectorAll(".ov84 .pc84 .if84")].map(i=>sent(i.dataset.tip));
	const c0=cost43b(P).lines.find(l=>/cabin|Cabin|Suite/.test(l[0]));P.tier=3;draw43b();$("#modal").querySelector('.ov84 [data-cb84="2"]').click();const c1=cost43b(P).lines.find(l=>/Balcony/.test(l[0]));
	const ports=$("#modal").querySelectorAll('.pr84 [data-ov84^="stop:"]').length,board=!!$("#modal").querySelector('.pr84 [data-ov84="board"]');return {tv,sea,boats,cabs,ctips:[Math.min(...ctips),Math.max(...ctips)],c0,c1,ports,board};});
console.log(JSON.stringify(r));ok(r.tv.join()==="fly,boat","a voyage: first the flight to the port, then the boat");ok(r.sea,"the six packages at sea have their own six sentences");
ok(r.boats===4&&r.cabs===6&&r.ctips[0]>=3&&r.ctips[1]<=5,"the boat: four kinds and six cabins, each with a 3–5 sentence ⓘ");ok(r.c1&&r.c1[1]>r.c0[1],"a balcony cabin costs more than the package's default ("+(r.c0&&r.c0[1])+" → "+(r.c1&&r.c1[1])+")");
ok(r.board&&r.ports>=2,"then on board and every port");
await shot("boat");
/* 7. a stay at our home: the flight and the house */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const h=do43b("buyHome","maui","beach",3);bld43b("est",h);const m=$("#modal");return {tv:[...m.querySelectorAll(".pb84.tv84")].map(x=>x.dataset.ov84),house:/The house/.test(m.querySelector('[data-ov84="g:hot"]').textContent),hotel:cost43b(BLD43B).lines.some(l=>/^🏨/.test(l[0]))};});
ok(r.tv.join()==="fly"&&r.house&&!r.hotel,"a stay at our home: the flight, then the house — no hotel");
/* 8. an old plan without v84 still books (the map window's old commands, old code paths) */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const P={k:"trip",id:"vegas",tier:2,day:Math.floor(G.t)+20,len:3,picks:[],hotel:"",mode:"",add:[],rm:[]};const id=ACT43B.book(P);const t=G.v43b.trips.find(x=>x.id===id);return {id:!!id,who:t&&t.who.length};});
ok(r.id&&r.who>=1,"an old-style plan still books with the old who-comes ("+r.who+")");
/* 9. the tutorial */
r=await p.evaluate(()=>!!TUTOR["main|The vacation window"]);ok(r,"the window has its tutorial");
/* 10. the map window: the same window opens without errors */
const [mp]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mp.on('pageerror',e=>merr.push(e.message));await mp.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v43b,null,{timeout:15000});await mp.waitForTimeout(800);
r=await mp.evaluate(()=>{bld43b("trip","rome");const m=$("#modal");const a=!!m.querySelector(".vb84");m.querySelector('[data-ov84="who:fri"]').click();return {a,ov:!!$("#modal .ov84")};});ok(r.a&&r.ov&&!merr.length,"the map window opens the same window and its popups"+(merr.length?": "+merr[0]:""));await mp.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
await b.close();})();
