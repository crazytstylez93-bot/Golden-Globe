/* v86 (Session 38): estates are HQs — the renames, the HQ page, the 🛡️ Security tab (teams, stance, head), the grouped upgrades,
   defence / attack / cover, gang threats and police searches, STRIKE FIRST, wages, the quick reaction force, the mission risk,
   Needs you, letting an HQ, the old save, the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(600);};
await open(p);
/* since v268 a new game opens with Luis's row house as an HQ; this test counts bought HQs from an empty page */
await p.evaluate(()=>{G.v52.own=[];G.v52.home="";delete G.v268;});
const shot=n=>p.screenshot({path:'shots/v86_'+n+'.png'});
/* 1. the names */
r=await p.evaluate(()=>{manage("ops","Real Estate");const v=$("#v-ops"),T=[...v.querySelectorAll("button,.tl26")].map(x=>x.textContent);
	const em=!!v.querySelector(".em86,[data-room198]");manage("ops","HQ Market");const mk=G.ui.sec26["ops|Estate"];manage("ops","HQs");const hq=G.ui.sec26["ops|Estate"];
	return {hq:T.some(t=>/\bHQs\b/.test(t)),mkt:T.some(t=>/HQ Market/.test(t)),old:T.some(t=>/Real Estate|Estate Market/.test(t)),em,mk,hq2:hq,tut:/HQ/.test(TUTOR["ops|Estate"]||"")};});
ok(r.hq&&r.mkt&&!r.old,"Operations › Estate reads HQs and HQ Market (no Real Estate / Estate Market left)");
ok(r.em,"with no HQ the page shows the empty state with a way to the HQ Market");
ok(r.mk==="Estate Market"&&r.hq2!=="Estate Market","the old and new names both open the right section");ok(r.tut,"the tutorial speaks of HQs");
await shot("empty");
/* 2. buy four HQs in LA, the page */
r=await p.evaluate(()=>{G.cash+=5e7;G.dirty+=5e7;const L=market52().filter(l=>isLA52(l)).slice(0,4);L.forEach(l=>ACT52.buy(l.id));$("#modal").classList.remove("on");manage("ops","HQs");const v=$("#v-ops");
	const C=[...v.querySelectorAll(".hc86")],g=v.querySelector(".hq86").getBoundingClientRect();
	return {n:G.v52.own.length,cards:C.length,meters:C.every(c=>c.querySelectorAll(".mt86").length===3&&c.querySelector(".if84")),cut:C.some(c=>{const a=c.getBoundingClientRect();return a.bottom>g.bottom+2;}),
		sum:v.querySelectorAll(".v9sum .card10,.v9sum>div,.np77 .card10").length,side:!!v.querySelector(".hs86"),tile:(document.querySelector('#v-ops .tl26.on b')||{}).textContent||""};});
ok(r.n===4&&r.cards===4&&r.meters,"every HQ has a card with 🛡️ defence, ⚔️ attack and 🕵️ cover and an ⓘ ("+r.cards+")");
ok(!r.cut&&r.side,"the cards and the threats panel fit the view");
/* 3. the popup: Security tab, hire, stance, head, fire */
r=await p.evaluate(()=>{const o=G.v52.own[0];G.ui.t52="sec";est52("o:"+o.id);const M=$("#modal");const tab=!!M.querySelector('[data-tb52="sec"]'),kick=(M.querySelector(".p62 .kick,.k62,[class*=kick]")||{}).textContent||M.textContent;
	const before=st86(o);const hb=M.querySelector('[data-hr86="k9"]');if(hb)hb.click();const t1=teams86(o).slice();
	ACT86.hire(o.id,"nest");ACT86.hire(o.id,"strike");Object.values(hq86(o).tm).forEach(x=>x.d1=0);const after=st86(o);
	ACT86.stance(o.id,"fort");const fort=st86(o);ACT86.stance(o.id,"war");const war=st86(o);ACT86.stance(o.id,"bal");
	const n=G.crew.find(x=>crewStatus(x)!=="dead");G.crewState[n]={st:"idle",until:0};/* v344: the head guard leads the security crew of the HQ */do87("add390",o.id,{k:"sec",g:3,eq:2});do87("sw390",o.id,tms390(o.id)[0].i,0,n);const hd=st86(o);
	return {tab,our:/OUR HQ/.test(M.textContent),t1,b:before,a:after,fort,war,hd,head:(gd87(o.id).h||"")===n,men:men86(o),wage:wage86(o)};});
ok(r.tab&&r.our,"the HQ popup is the estate popup with a 🛡️ Security tab (kicker OUR HQ)");
ok(r.t1.includes("k9"),"HIRE in the popup stations a team");
ok(r.a.d>r.b.d&&r.a.a>r.b.a,"teams on guard raise defence ("+r.b.d+" → "+r.a.d+") and attack ("+r.b.a+" → "+r.a.a+")");
ok(r.fort.d>r.a.d&&r.fort.a<r.a.a&&r.war.a>r.a.a,"a Fortress stance trades attack for defence; a War base the other way");
ok(r.head&&r.hd.d>=r.a.d,"a security crew with a head guard stands at the HQ ("+r.a.d+" → "+r.hd.d+")");ok(r.men>0&&r.wage>0,r.men+" men cost "+r.wage+" a month");
await p.evaluate(()=>{G.ui.t52="sec";est52("o:"+G.v52.own[0].id);});await p.waitForTimeout(200);await shot("sec");
r=await p.evaluate(()=>{const o=G.v52.own[3];const n=TM344().length;TM344().forEach(T=>ACT86.hire(o.id,T[0]));const got=teams86(o).length,k=teams86(o)[0];ACT86.hire(o.id,k);ACT86.hire(o.id,k);const c=()=>(hq86(o).tm[k]||{}).n||1,x=c();ACT86.fire(o.id,k);return {n,got,x,after:c()};});
ok(r.got===r.n&&r.x===3&&r.after===2,"an HQ holds every class and several teams of one (v244: "+r.n+" classes, "+r.x+" of one); SEND HOME takes one");
/* 4. the upgrades in groups */
r=await p.evaluate(()=>{const o=G.v52.own[0];G.ui.t52="up";G.ui.ug86="def";est52("o:"+o.id);const M=$("#modal"),pn=M.querySelector(".pn52");
	const g=UG86.map(x=>UP52.filter(U=>grp86(U[0])===x[0]).length);const fit=pn.scrollHeight<=pn.clientHeight+2;
	const d0=st86(o).d;const U=UP52.find(U=>U[0]==="walls");do52("up",o.id,"walls");const run=!!(o.up&&o.up.walls);if(run){o.up.walls.d1=0;o.up.walls.done=1;}const d1=st86(o).d;
	est52("o:"+o.id);$("#modal [data-up284]").click();(()=>{const e=$("#modal [data-hq368]");e.value="atk";e.dispatchEvent(new Event("change",{bubbles:true}));})();const atk=G.ui.ug86;return {n:UP52.length,g,fit,run,d0,d1,atk};});
ok(r.n===42&&r.g.every(x=>x>0),"42 upgrades in four groups: Defence · Attack · Cover · The business ("+r.g.join(",")+")");
ok(r.fit,"the biggest group fits the tab without scrolling");ok(r.run&&r.d1>r.d0,"Fortified walls raise defence ("+r.d0+" → "+r.d1+")");ok(r.atk==="atk","the group buttons switch");
await shot("up");
/* 5. gang threats: repelled, hit, strike first */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const o=G.v52.own[0],V=v86Fix(G).v86,day=Math.floor(G.t);let rep=0,hit=0;
	for(let i=0;i<20;i++){const t=mk86(o,day+i,"gang");t.str=-500;res86(t,day);if(t.res==="repelled")rep++;}
	for(let i=0;i<20;i++){const t=mk86(o,day+40+i,"gang");t.str=900;G.dirty+=1e5;res86(t,day);if(t.res==="hit")hit++;}
	const dmg=hq86(o).dmg>day;hq86(o).dmg=0;Object.values(hq86(o).tm).forEach(x=>x.off=0);
	let s=0,tried=0;/* a lost strike hurts the team: healed each time, so the chance stays 90 % */for(let i=0;i<40;i++){const t=mk86(o,day+80+i,"gang");t.str=-300;Object.values(hq86(o).tm).forEach(x=>x.off=0);if(ACT86.strike(t.id))s++;tried+=t.tried?1:0;}
	const t2=mk86(o,day+130,"gang");ACT86.strike(t2.id);const again=V.t.find(x=>x.id===t2.id);const tr=again.tried;ACT86.strike(t2.id);
	return {rep,hit,dmg,s,tried,tr,n:V.n};});
ok(r.rep>=17,"a strong defence beats a weak gang back ("+r.rep+"/20)");ok(r.hit>=17&&r.dmg,"a strong gang hits a weak house: cash lost, the house damaged ("+r.hit+"/20)");
ok(r.s>=28&&r.tried===40,"⚔️ STRIKE FIRST calls the move off when attack is high ("+r.s+"/40)");ok(r.tr,"a strike is tried once a threat");
/* 6. police searches: cover and the warning */
r=await p.evaluate(()=>{const o=G.v52.own[1],day=Math.floor(G.t);let a=0,b2=0;G.heatFed=0;
	const c=st86(o).c;let cw=0,cn=0;
	for(let i=0;i<60;i++){const t=mk86(o,day+i,"police");t.str=c-10;t.id="roll"+i;/* the same sixty rolls for both */t.warned=1;t.done=0;cw=chance86(t);res86(t,day);if(t.res==="clean")a++;}
	for(let i=0;i<60;i++){const t=mk86(o,day+80+i,"police");t.str=c-10;t.id="roll"+i;t.warned=0;t.done=0;cn=chance86(t);G.dirty+=1e5;res86(t,day);if(t.res==="clean")b2++;}
	G.heatFed=0;return {a,b2,c,cw,cn};});
ok(Math.abs(r.cw-r.cn-.2)<.01&&r.a>r.b2,"a warning gives the house time: "+Math.round(r.cn*100)+"% → "+Math.round(r.cw*100)+"%; "+r.a+"/60 clean with it, "+r.b2+"/60 without");
/* 7. wages on the 1st, and a team quits when there is no money */
r=await p.evaluate(()=>{const o=G.v52.own[0],w=wage86(o);let day=Math.floor(G.t)+1;while(dateOf(day).d!==1)day++;const c0=clean()+G.dirty;daily86(day);const c1=clean()+G.dirty;
	const n0=teams86(o).length;const sd=G.dirty,sc=G.cash,sb=G.bank;G.dirty=0;G.cash=0;G.bank=0;try{if(G.v36&&G.v36.luis!=null){}}catch(e){}daily86(day+31);const n1=teams86(o).length;G.dirty=sd;G.cash=sc;G.bank=sb;
	return {w,paid:Math.round(c0-c1),n0,n1,out:OUT14.hq86};});
ok(r.paid>=r.w&&r.out,"the wages are paid on the 1st ("+r.paid+" ≥ "+r.w+") under "+r.out);ok(r.n1<r.n0,"unpaid, a team leaves ("+r.n0+" → "+r.n1+")");
/* 8. attack when needed: the quick reaction force and violent missions in LA */
r=await p.evaluate(()=>{const o=G.v52.own[0];["strike","sicario","wheel"].forEach(k=>{if(!hq86(o).tm[k])ACT86.hire(o.id,k);});Object.values(hq86(o).tm).forEach(x=>{x.d1=0;x.off=0;});
	const B=bestLA86(),V=v86Fix(G).v86,q0=V.n.qrf,own=(G.own||[])[0];let q=0;for(let i=0;i<20;i++){try{strikeBack({id:"zz"+i,own:own&&own.id,f:Object.keys(FAC).find(f=>FAC[f].kind==="gang"),k:"hit"},Math.floor(G.t));}catch(e){}}
	const L=W.locs.find(x=>GEO.dist[x.dist]&&FAC[x.fac]);const R=riskOf("raid",{type:"loc",dist:L.dist,f:L.fac,id:L.id},[],"");const line=R.lines.some(x=>/Strike force/.test(x[0]));
	return {a:B.a,q:V.n.qrf-q0,line,v:Math.min(V86.riskMax,Math.floor(B.a/V86.risk))};});
ok(r.a>0&&r.q>0,"the strongest LA HQ answers attacks on our spots as a quick reaction force ("+r.q+"/20 at attack "+r.a+")");
ok(r.line,"violent LA missions list ⚔️ Strike force (−"+r.v+" risk)");
/* 9. Needs you */
r=await p.evaluate(()=>{const o=G.v52.own[2],t=mk86(o,Math.floor(G.t),"gang");NC64&&(NC64.k="");const N=needsAll64().find(x=>x.id==="hq86:"+t.id);if(N)go64(N);const M=$("#modal");
	return {N:!!N,go:N&&N.go[0],open:M.classList.contains("on")&&!!M.querySelector('[data-tb52="sec"]'),t52:G.ui.t52};});
ok(r.N&&r.go==="hq86","a coming threat is a Needs-you card");ok(r.open&&r.t52==="sec","GO opens the HQ on its Security tab");
/* 10. letting an HQ sends the teams home */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const o=G.v52.own[3];if(!teams86(o).length){G.cash=Math.max(G.cash,1e6);ACT86.hire(o.id,"k9");}const n=teams86(o).length;ACT52.use(o.id,"rent");   /* v138: the HQ may have lost its teams on the way (an unpaid month, a hit) — the check is about letting */const m=teams86(o).length;ACT86.hire(o.id,"k9");return {n,m,h:teams86(o).length,isHQ:isHQ86(o)};});
ok(r.n>0&&r.m===0&&r.h===0&&!r.isHQ,"a let HQ sends its teams home and takes no new ones "+JSON.stringify(r));
/* 11. a month of play, the page and the Homes abroad page */
r=await p.evaluate(()=>{for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");manage("ops","HQs");const a=$$("#v-ops .hc86").length;manage("crew","Homes abroad");const t=$("#v-crew").textContent;return {a,our:/HOMES ABROAD/i.test(t)};});
ok(r.a===4,"after 40 days the HQ page still shows the four HQs");ok(r.our,"Family & Crew › Social life › Homes abroad opens");
await p.evaluate(()=>manage("ops","HQs"));await p.waitForTimeout(200);await shot("page");
/* 12. an old save without v86 */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v86;(g.v52.own||[]).forEach(o=>delete o.hq86);const u=upgrade(g)||g;const keep=G;G=u;let d=0,err="";try{d=st86(G.v52.own[0]).d;manage("ops","HQs");}catch(e){err=e.message;}const c=$$("#v-ops .hc86").length;G=keep;manage("ops","HQs");
	return {v:!!(u.v86&&Array.isArray(u.v86.t)),n:u.v52.own.length,c,d,err};});
ok(r.v&&r.n===r.c&&r.d>0&&!r.err,"an old save upgrades: "+r.n+" estates are HQs with defence "+r.d+(r.err?" "+r.err:""));
/* 13. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('map: '+e.message));
await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v52);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{const o=G.v52.own[0];let ok=1;try{do86("stance",o.id,"fort");}catch(e){ok=0;}return {ok,n:typeof st86};});
await p.waitForTimeout(800);const st=await p.evaluate(()=>hq86(G.v52.own[0]).st);
ok(r.ok&&st==="fort","the map window sends HQ orders to the main window");
await mw.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
await b.close();})();
