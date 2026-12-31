/* v111 (Session 55): one frame for every popup — the old boxes wear the v62 head (kicker over a serif title), one ✕ in the corner,
   the foot's buttons gold / bordeaux / plain with Close last; small popups are really drawn larger and tall ones smaller; no text under 12 px;
   the map window's monthly briefing is the v64 one. Uses pops111.js (opens ~95 popups). Run from tools/tests. H=1440 or 1294. */
const {boot,rich,audit}=require('./pops111.js');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);
(async()=>{const {b,p,errs}=await boot(H);const ctx=p.context();
let r=await p.evaluate(()=>BUILD_ID);T(/^v1(1[1-9]|[2-9]\d)|^v[2-9]\d\d/.test(r),"BUILD_ID "+r);
await rich(p);
/* 1. the audit over every popup */
const A=await audit(p);const got=A.filter(a=>a.r),AL=got.filter(a=>a.r.kind==="AL");
T(got.length>=140,"popups opened: "+got.length+" ("+AL.length+" old boxes)");
let L=AL.filter(a=>!a.r.kick&&a.n!=="evidence board"/* v354: the case board has a head of its own */);T(!L.length,"every old box has a kicker over its title"+(L.length?" — missing: "+L.map(a=>a.n).join(", "):""));
L=got.filter(a=>a.r.kind!=="ART"&&!(a.r.x&&a.r.xTop));T(!L.length,"every popup has one ✕ in its top right corner"+(L.length?" — not: "+L.map(a=>a.n).join(", "):""));
L=got.filter(a=>!a.r.fit);T(!L.length,"every popup fits the view at 2560×"+H+(L.length?" — out: "+L.map(a=>a.n+" "+a.r.w+"×"+a.r.h).join(", "):""));
L=got.filter(a=>a.r.small);T(!L.length,"no text under 12 px in any popup"+(L.length?" — "+L.map(a=>a.n+": "+a.r.sm.join(" | ")).join("; "):""));
L=AL.filter(a=>a.r.plain);T(!L.length,"every foot button of an old box wears gold, bordeaux or plain"+(L.length?" — "+L.map(a=>a.n).join(", "):""));
const sc=got.filter(a=>a.r.scr);console.log("  (still scrolling inside, long lists at the smallest size: "+sc.map(a=>a.n).join(", ")+")");
T(sc.length<=10,"at most ten long lists still scroll inside — parts 2 and 3 lay them out again ("+sc.length+")");
const shut=()=>p.evaluate(()=>{STK32.length=0;const m=$("#modal");m.classList.remove("on");m.innerHTML="";});await shut();
/* v111b: the popups the first audit could not reach, the posters, one chapter popup, one briefing */
{const L2=[...require('./pops111b.js').LIST2.matchAll(/\["([^"]+)",\(\)=>/g)].map(m=>m[1]);const miss=L2.filter(n=>!got.some(a=>a.n===n));
	T(!miss.length,"v111b: every popup of the second list opened ("+(L2.length-miss.length)+" / "+L2.length+")"+(miss.length?" — not: "+miss.join(", "):""));
	const none=A.filter(a=>!a.r);T(!none.length,"v111b: every opener in both lists gave a popup ("+got.length+" popups)"+(none.length?" — none: "+none.map(a=>a.n+(a.err?" ("+a.err+")":"")).join(", "):""));
	const ART=got.filter(a=>a.r.kind==="ART"),TR=ART.filter(a=>/plan/.test(a.r.cls));
	T(TR.length>=6,"v111b: six trade screens and the mission planner opened ("+TR.map(a=>a.n).join(", ")+")");
	L=TR.filter(a=>!(a.r.kick&&a.r.x&&a.r.xTop&&!a.r.plain));T(!L.length,"v111b: every trade screen has a kicker, the ✕ in its corner and gold / plain foot buttons"+(L.length?" — not: "+L.map(a=>a.n).join(", "):""));
	L=ART.filter(a=>!a.r.kick);T(!L.length,"v111b: every story poster has a kicker over its title"+(L.length?" — not: "+L.map(a=>a.n).join(", "):""));}
await p.evaluate(()=>{const o=Object.values(CONT_INFO).flatMap(c=>c.offers||[])[0];G.deals=G.deals||{};G.deals[o.id]={disc:5,neg:"x",day:1};openOrder(o.id);});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const P=$("#modal .pop.plan"),k=P&&P.querySelector(".art .ka111b"),x=P&&P.querySelector(".art .xa111b"),go=P&&P.querySelector("#plGo"),ca=P&&P.querySelector("#plCancel");
	return {k:k&&k.textContent,x:!!x,go:go&&go.className,ca:ca&&ca.className,last:P&&P.querySelector(".foot").lastElementChild.id,z:P&&getComputedStyle(P).zoom};});
T(r.k==="The trade · a shipment"&&r.x,"v111b: a shipment's kicker over the painted title and the ✕ ("+r.k+")");T(/g111/.test(r.go)&&/c111/.test(r.ca),"v111b: Pay is gold, Cancel plain ("+r.go+" | "+r.ca+")");
await p.screenshot({path:'shots/v111b_trade.png'});await p.click("#modal .pop.plan .xa111b");await p.waitForTimeout(300);T(!(await p.evaluate(()=>$("#modal").classList.contains("on"))),"v111b: the trade screen's ✕ cancels it");
r=await p.evaluate(()=>{window.SPY111=null;storyShow=function(ev,arg){window.SPY111=ev.id;};const ev=STORY.find(e=>e.id!=="open"&&typeof e.choices!=="function");storyShowNow(ev);return ev.id;});await p.waitForTimeout(400);
const sid=r;r=await p.evaluate(()=>{const P=$("#modal .pop"),k=P.querySelector(".art .ka111b"),x=P.querySelector(".art .xa111b"),w=P.querySelector(".art .when");const X=x&&x.getBoundingClientRect(),W=w&&w.getBoundingClientRect();return {k:k&&k.textContent,x:!!x,clear:!X||!W||W.right<=X.left+1};});
T(r.k&&r.x&&r.clear,"v111b: a story from a candle has a kicker and a ✕ beside its date ("+r.k+")");await p.screenshot({path:'shots/v111b_story.png'});
await p.click("#modal .pop .art .xa111b");await p.waitForTimeout(300);r=await p.evaluate(()=>({on:$("#modal").classList.contains("on"),spy:window.SPY111}));T(!r.on&&r.spy===sid,"v111b: its ✕ sends it back to its candle to decide later ("+r.spy+")");
await p.evaluate(()=>openingStory());await p.waitForTimeout(400);r=await p.evaluate(()=>{const P=$("#modal .pop");return {k:(P.querySelector(".ka111b")||{}).textContent,x:!!P.querySelector(".xa111b")};});
T(r.k&&!r.x,"v111b: the opening night has a kicker and no ✕ — it must be answered ("+r.k+")");await shut();
await p.evaluate(()=>chPop59(0));await p.waitForTimeout(400);r=await p.evaluate(()=>{const P=$("#modal .pop");return {c:P.className,k:(P.querySelector(".k62")||{}).textContent,rows:P.querySelectorAll(".sr59").length,w59:!!$("#modal .w59")};});
T(/p62/.test(r.c)&&/ch78p/.test(r.c)&&/THE PATH/.test(r.k)&&r.rows>0&&!r.w59,"v111b: the Path card's chapter opens in the one chapter popup ("+r.k+", "+r.rows+" steps)");await p.screenshot({path:'shots/v111b_chapter.png'});await shut();
await p.evaluate(()=>chapPop43c(0));await p.waitForTimeout(400);r=await p.evaluate(()=>$("#modal .pop").className);T(/p62/.test(r)&&/ch78p/.test(r),"v111b: the story's chapter opens in the same frame");await shut();
r=await p.evaluate(()=>{AUTO64=0;G.brief=G.brief||{inc:0,cost:0,items:[]};briefOpen13();return new Promise(r=>setTimeout(()=>r({b64:!!$("#modal.on .pop.b64"),old:!!$("#modal .brief13"),css:[...document.styleSheets].some(s=>{try{return [...s.cssRules].some(x=>/\.brief13/.test(x.selectorText||""));}catch(e){return false;}})}),400));});
T(r.b64&&!r.old&&!r.css,"v111b: one monthly briefing — the old v13 box and its CSS are gone ("+JSON.stringify(r)+")");await shut();
/* 2. the head, the corner ✕ and the foot of the ledger */
await p.evaluate(()=>ledger36("now"));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop.f111"),h=P&&P.querySelector(".hd111"),t=h&&h.querySelector("h3"),k=h&&h.querySelector(".kk111"),x=P&&P.querySelector(".x62");const R=P.getBoundingClientRect(),X=x.getBoundingClientRect();
	const cs=getComputedStyle(t),F=[...P.querySelectorAll(":scope>.foot>*")];return {k:k&&k.textContent,above:k&&t&&k.getBoundingClientRect().bottom<=t.getBoundingClientRect().top+2,ff:cs.fontFamily,tt:cs.textTransform,
	f114:P.dataset.f114||"",corner:X.right>R.right-60&&X.top<R.top+60,last:F.length&&/close/i.test(F[F.length-1].textContent),cl:F.map(b=>b.className).join(" | ")};});
T(r.k&&/books|ledger/i.test(r.k)&&(r.above||r.f114),"the ledger's kicker sits over its title ("+r.k+(r.f114?"; since v115 in the file frame":"")+")");T(/Palatino/.test(r.ff)&&r.tt==="none","the title is the serif of the v62 frame, in ordinary letters");
T(r.corner,"the ✕ sits in the top right corner");T((r.last&&/c111/.test(r.cl))||r.f114,"Close is the last foot button and plain ("+r.cl+")");
await p.screenshot({path:'shots/v111_ledger.png'});
await p.mouse.move(8,700);await p.evaluate(()=>hide53(1));/* v260: a name card the mouse rested on for three seconds stays pinned until the next click */await p.click("#modal .pop.f111 .x62");await p.waitForTimeout(300);r=await p.evaluate(()=>$("#modal").classList.contains("on"));T(!r,"a click on the ✕ shuts the old box");
/* 3. gold = go, bordeaux = danger */
r=await p.evaluate(()=>{const o=(G.v36.off||[])[0];if(!o)return null;sheet36(o.id);return 1;});await p.waitForTimeout(400);
if(r){r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop.f111"),fr=!!(P&&P.dataset.f114);const F=[...document.querySelectorAll(fr?"#modal .pop.f111 button,#modal .pop.f111 .btn":"#modal .pop.f111>.foot>button,#modal .pop.f111>.foot>.btn")],f=t=>F.find(b=>b.textContent.includes(t));const bg=b=>b&&getComputedStyle(b).backgroundImage;
	return {fr,pro:f("PROPOSE")&&f("PROPOSE").className,dec:f("Decline")&&f("Decline").className,fil:f("file")&&f("file").className,g:bg(f("PROPOSE")),d:bg(f("Decline"))};});
	if(r.fr){T(/g11[14]|gold/.test(r.pro),"the deal sheet's PROPOSE is gold (since v115 first in the file's rail)");T(!!r.dec,"its Decline is there");T(!!r.fil,"its 📂 Their file is there");}else{T(/g111/.test(r.pro)&&/122, 90, 30/.test(r.g),"the deal sheet's PROPOSE is gold");T(/r111/.test(r.dec)&&/106, 34, 38/.test(r.d),"its Decline is bordeaux");T(/s111/.test(r.fil),"its 📂 Their file is plain (it only opens a file)");}
	await p.screenshot({path:'shots/v111_deal.png'});}
await shut();
/* 4. the lab window's own ✕ moved to the corner and still works */
r=await p.evaluate(()=>{const l=G.own.find(o=>o.k==="lab");if(!l)return null;lc56LabPop(l.id);return 1;});await p.waitForTimeout(400);
if(r){r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop"),x=P.querySelector("#lc56x"),R=P.getBoundingClientRect(),X=x.getBoundingClientRect();return {c:x.classList.contains("x111"),corner:X.right>R.right-60&&X.top<R.top+60,n:P.querySelectorAll(".x62").length};});
	T(r.c&&r.corner&&r.n===1,"the lab window's own ✕ moved into the corner, one ✕ only");await p.click("#modal #lc56x");await p.waitForTimeout(300);
	T(!(await p.evaluate(()=>$("#modal").classList.contains("on"))),"and it still shuts the window");}
/* 5. a small popup is really drawn larger, a tall one smaller */
await p.evaluate(()=>pop60("All numbers",[["Cash",money(G.cash)],["Dirty",money(G.dirty)]]));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop");return {z:getComputedStyle(P).zoom,d:P.dataset.z105,w:P.getBoundingClientRect().width,o:P.offsetWidth};});
T(parseFloat(r.z)>=1&&r.w>=r.o*.99,"a small popup is drawn at 100% (v267: the size stands in the letters, the button makes it larger) (zoom "+r.z+", "+Math.round(r.w)+" px on screen for "+r.o+")");await shut();
await p.evaluate(()=>legend32());await p.waitForTimeout(400);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop"),R=P.getBoundingClientRect();return {z:parseFloat(getComputedStyle(P).zoom),b:R.bottom,t:R.top,vh:innerHeight};});
T(r.t>=0&&r.b<=r.vh,"the tall icon legend fits the view (zoom "+r.z.toFixed(2)+", "+Math.round(r.t)+"–"+Math.round(r.b)+")");await shut();
/* 6. the person page gets a ✕ in its header; with cards stacked it shuts them all, ◀ BACK steps one */
const fam=await p.evaluate(()=>Object.values(G.fam22.p).filter(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli").map(x=>x.n));
await p.evaluate(n=>prof24(n),fam[0]);await p.waitForTimeout(500);
r=await p.evaluate(()=>{const x=document.querySelector("#modal .pf49 .hd49 .x111");return !!x&&x.getBoundingClientRect().width>20;});T(r,"the person page has a ✕ at the right of its header");
await p.evaluate(n=>spPop53(n,"best"),fam[0]);await p.waitForTimeout(500);
r=await p.evaluate(()=>({k:STK32.length,bk:!!document.querySelector("#modal .bk32 .bb110"),f:!!document.querySelector("#modal .pop.f111 .kk111")}));T(r.k>=1&&r.bk&&r.f,"the spouse picker over the person page: framed, and ◀ BACK in its banner");
await p.click("#modal .bk32 .bb110");await p.waitForTimeout(400);r=await p.evaluate(()=>!!document.querySelector("#modal.on .pf49"));T(r,"◀ BACK returns to the person page");
await p.evaluate(n=>spPop53(n,"best"),fam[0]);await p.waitForTimeout(500);await p.click("#modal .pop .x62");await p.waitForTimeout(400);
r=await p.evaluate(()=>({on:$("#modal").classList.contains("on"),k:STK32.length}));T(!r.on&&r.k===0,"the ✕ shuts every card at once");
/* 7. a redraw keeps the frame (the ledger's tabs redraw the popup) */
await p.evaluate(()=>ledger36("now"));await p.waitForTimeout(300);const tb=await p.$("#modal [data-a36],#modal .tb36 button,#modal .lines button");
if(tb){await tb.click().catch(()=>{});await p.waitForTimeout(400);}r=await p.evaluate(()=>!!document.querySelector("#modal.on .pop.f111 .kk111")&&document.querySelectorAll("#modal .pop .x62").length===1);
T(r,"after a redraw inside the popup the frame is still there, one ✕");await shut();
/* 8. at 1294 the tallest popups fit too */
await p.setViewportSize({width:2560,height:1294});await p.waitForTimeout(300);
for(const f of ["legend32()","holding35(H35[0].id)","afPop43c('all')"]){await p.evaluate(f=>eval(f),f);await p.waitForTimeout(400);
	r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop");if(!P)return null;const R=P.getBoundingClientRect();return [R.top,R.bottom,innerHeight];});T(r&&r[0]>=0&&r[1]<=r[2],f+" fits at 1294 ("+(r||[]).map(Math.round).join(", ")+")");await shut();}
await p.setViewportSize({width:2560,height:H});
/* 9. the map window: the frame, and the monthly briefing is the v64 one */
await p.evaluate(()=>save=window.__save||save);
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof MAPWIN!=='undefined'&&MAPWIN,null,{timeout:20000}).catch(()=>{});await mw.waitForTimeout(1500);
const merr=[];mw.on('pageerror',e=>merr.push(e.message));
r=await mw.evaluate(()=>{try{const m=$("#modal");m.classList.remove("on");m.innerHTML="";G.brief=G.brief||{inc:0,cost:0,items:[]};briefOpen13();}catch(e){return "ERR "+e.message;}return new Promise(r=>setTimeout(()=>r({b64:!!document.querySelector("#modal.on .pop.b64"),old:!!document.querySelector("#modal.on .brief13")}),400));});
T(r&&r.b64&&!r.old,"the map window's monthly briefing is the v64 one ("+JSON.stringify(r)+")");
r=await mw.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";pop60("All numbers",[["Cash","1"]]);return new Promise(r=>setTimeout(()=>r(!!document.querySelector("#modal.on .pop.f111 .kk111")),400));});
T(r,"the map window's old boxes wear the frame too");T(!merr.length,"no errors in the map window"+(merr.length?": "+merr.slice(0,3).join(" | "):""));await mw.close();
/* 10. the old save loads */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));g.build="v110 (2026-12-08)";try{const u=upgrade(g);return !!u&&u.build;}catch(e){return "ERR "+e.message;}});T(r&&!/ERR/.test(r),"an old save upgrades ("+r+")");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
console.log(`\n${ok} OK, ${bad} FAIL`);await b.close();process.exit(bad?1:0);})();
