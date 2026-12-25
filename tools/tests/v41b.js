/* v41b: twelve ways to frame, professionals you meet as your name grows, a family for everyone (hidden until found). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e7;G.rep.respect=60;G.rep.fear=40;G.rep.image=40;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const run=async n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");},n);
/* 1. the start: one small professional per kind */
r=await p.evaluate(()=>{const P=pros41();return {all:allPros41().filter(x=>!x.x118).length,known:P.length,kinds:new Set(P.map(x=>x.k)).size,maxSt:Math.max(...P.map(x=>x.st)),ids:allPros41().filter(x=>/^p41b_/.test(x.id)).length};});
console.log(JSON.stringify(r));ok(r.all>=100&&r.ids===30,"100 professionals from the seed and more with every later place ("+r.all+"; 30 new in v41b)");ok(r.known===10&&r.kinds===10&&r.maxSt<=2,"you start knowing one small name per kind");
/* 2. the name decides how good the ones you meet are */
r=await p.evaluate(()=>{const a0=allow41("det"),l0=allow41("acc");setName115("U",(G.rep23.U||0)+600);G.rep23.L=(G.rep23.L||0)+0;return {a0,l0,a1:allow41("det"),l1:allow41("acc"),U:repUnder().earned,L:repLegal().earned};});
console.log(JSON.stringify(r));ok(r.a1>r.a0,"a bigger Underworld name meets better detectives ("+r.a0+"★ → "+r.a1+"★)");
r=await p.evaluate(()=>{const n0=pros41().length,seen=[];for(let i=0;i<12;i++){const x=intro41("test");if(x)seen.push(x.st+"|"+x.k);}$("#modal").classList.remove("on");
	const bad=seen.filter(s=>{const [st,k]=s.split("|");return +st>allow41(k);}).length;return {n0,n1:pros41().length,bad,seen:seen.length};});
console.log(JSON.stringify(r));ok(r.n1===r.n0+r.seen&&r.seen>0&&r.bad===0,"introductions add names, never above what the name allows");
/* 3. events introduce: nights, dinner, Mass, the feast, word gets around */
r=await p.evaluate(()=>{const n0=pros41().length;for(let i=0;i<40;i++){G.t+=1;tryIntro41(1,"test event "+i);}$("#modal").classList.remove("on");return {n0,n1:pros41().length};});
ok(r.n1>r.n0,"events bring new names ("+r.n0+" → "+r.n1+")");
r=await p.evaluate(()=>{G.ui.sub.crew="Recruiting";G.ui.sec26=G.ui.sec26||{};G.ui.sec26["crew|Recruiting"]="Professionals";showTab("crew");renderPage("crew");const v=$("#v-crew");return {dbg:v.textContent.length,lock:/Still out there/.test(v.textContent)/* v71: it may stand behind a tab or a page of the list */,w:document.documentElement.scrollWidth};});
ok(r.lock&&r.w<=2560,"the Professionals page shows who is still out there "+JSON.stringify(r));await p.screenshot({path:'shots/v41b_pros.png'});
/* 4. twelve ways to frame */
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.cat==="pol"&&x.rk>=3&&!onPay(x.id))||W2.bribes.find(x=>x.cat==="pol");frPop41(b.id);const m=$("#modal");const ways=[...m.querySelectorAll(".fr41 .cc41 b")].map(x=>x.textContent);
	const e=FRC41.find(c=>c.id==="escort"),pc=clamp(e.ch(b,0),5,95);const law=W2.bribes.find(x=>x.cat==="law"&&x.rk===b.rk);const lc=law?clamp(e.ch(law,0),5,95):0;
	return {n:ways.length,ways,h:m.querySelector(".fr41 h4").textContent,pc,lc,id:b.id};});
console.log(JSON.stringify(r));ok(r.n===12&&/Twelve/.test(r.h)&&r.ways.some(w=>/escort/.test(w))&&r.ways.some(w=>/affair/.test(w)),"frame: twelve ways (escort, affair, paper trail …)");ok(r.pc>=r.lc,"the escort hits politicians harder ("+r.pc+"% vs "+r.lc+"%)");
await p.waitForTimeout(600);await p.screenshot({path:'shots/v41b_frame.png'});
r=await p.evaluate(id=>{const b=bb41(id);const n0=b.n;let t=0;while(b.n===n0&&t<15){G.v34.cd["f"+b.id]=0;frGo41(b.id,"leak");t++;}$("#modal").classList.remove("on");return {changed:b.n!==n0,t,need:FRC41.find(c=>c.id==="leak").need(b)};},r.id);
console.log(JSON.stringify(r));ok(r.changed||r.need,"a leak to the press works or names its need ("+r.t+" tries)");
/* 5. families: hidden, found by a pro or our crew, with city and country */
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.role==="judge"&&famOf41(x.n).length>=2&&!fk41(x.n));prof24(b.n);const m=$("#modal");const o={n:b.n,hidden:/Unknown/.test(m.querySelector(".fb41b").innerText),opts:m.querySelectorAll("[data-fg41]").length,rows:m.querySelectorAll(".fx41").length};
	const st=prSt41(W2.bribes.find(x=>x.role==="da"),"t");o.prLock=st[0]==="r"&&/family/.test(st[1]+st[2]);return o;});
console.log(JSON.stringify(r));ok(r.hidden&&r.opts>0&&r.rows===0,"a family is hidden until found ("+r.opts+" people who can look)");ok(r.prLock,"prosecutor actions wait for the family");
const JN=r.n;
r=await p.evaluate(n=>{$("#modal [data-fg41]").click();const j=G.v41.fj[0];return {run:j&&j.st==="run"&&j.n===n,d:j.t1-j.t0,ch:j.ch};},JN);ok(r.run,"someone is on it ("+r.d+" days, "+r.ch+"%)");
r=await p.evaluate(n=>{let t=0;while(!fk41(n)&&t<8){for(let i=0;i<30;i++){G.t+=1;dayTick(Math.floor(G.t));}const P=famPros41()[0];if(!fk41(n)&&P)famGo41(n,P.id);t++;}$("#modal").classList.remove("on");prof24(n);const m=$("#modal");
	return {k:fk41(n),rows:m.querySelectorAll(".fx41").length,where:[...m.querySelectorAll(".fx41 i")].map(x=>x.textContent),btn:m.querySelectorAll("[data-fx41]").length,kids:m.querySelectorAll(".fx41.mi [data-fx41]").length};},JN);
console.log(JSON.stringify(r));ok(r.k&&r.rows>=2&&r.where.every(w=>/📍 .+, .+/.test(w)),"the family is found: every relative with city and country");ok(r.kids===0,"children have no buttons (the Family Firewall)");
await p.waitForTimeout(600);await p.screenshot({path:'shots/v41b_family.png'});
/* 6. everyone has a family: a gang member, a professional, a contact */
r=await p.evaluate(()=>{const P=allPros41().find(x=>!REL41.has(x.n))/* v260: not one who is related to our own */,riv=W.people[0],con=(CONTACTS[0]||[])[0];const f=n=>{const F=famOf41(n);return F?F.map(x=>x.city+", "+x.ctry):null;};return {pro:f(P.n),riv:f(riv.name),con:f(con),luis:famOf41("Luis Virelli"),fam:Object.keys(G.fam22.p).slice(0,1).map(famOf41)[0]};});
console.log(JSON.stringify(r));ok(Array.isArray(r.pro)&&Array.isArray(r.riv)&&r.luis===null&&r.fam===null,"professionals and gang members have families; our own family uses the tree");
/* 7. using the family: threat, take, kill — never a child */
r=await p.evaluate(()=>{G.known=G.known||{};const P=W.people.find(x=>x.rank==="cmd"&&(famOf41(x.name)||[]).filter(y=>!y.minor).length>=2);G.known[P.id]=1;const n=P.name;G.v41.fk[n]={t:G.t,by:"test"};const F=famOf41(n),ad=F.filter(x=>!x.minor);
	const kid=F.find(x=>x.minor);const o={n,kid:kid?fSt41(n,kid.i,"abd")[0]:"x",marry:fSt41(n,ad[0].i,"marry")[0]};
	const rng0=rng;rng=()=>()=>0;/* the roll is fixed: the check is that each act works, not that the dice fall well (Session 114) */let t=0;while(!G.v41.lv[n]&&t<12){G.v41.cd["fx"+n]=0;fAct41(n,ad[0].i,"thr");t++;}o.thr=!!G.v41.lv[n];o.cc=convinceChance32(n);
	t=0;while(!Object.keys(G.v41.held2).length&&t<12){G.v41.cd["fx"+n]=0;fAct41(n,ad[0].i,"abd");t++;}o.held=Object.keys(G.v41.held2).length;
	const key=Object.keys(G.v41.held2)[0];if(key)relGo41(key);o.after=Object.keys(G.v41.held2).length;
	t=0;const c0=openCases().length;while(!Object.keys(G.v41.dead).length&&t<12){G.v41.cd["fx"+n]=0;fAct41(n,ad[1].i,"kill");t++;}o.dead=Object.keys(G.v41.dead).length;o.cases=openCases().length>=c0;rng=rng0;$("#modal").classList.remove("on");return o;});
console.log(JSON.stringify(r));ok(r.kid==="x"&&r.marry==="x","children never; marriage waits for v44");ok(r.thr&&r.held===1&&r.after===0&&r.dead===1,"threat, take and let go, kill: all work on adults");
/* 8. map window: the family search goes through a command */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{try{const b=W2.bribes.find(x=>x.role==="sheriff");prof24(b.n);return {box:!!$("#modal .fb41b")};}catch(e){return {err:e.message};}});console.log(JSON.stringify(r));ok(r.box,"map window: the family box shows");
/* 9. old save: met is seeded, families still hidden */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v41.met;delete o.v41.met0;delete o.v41.fk;delete o.v41.fj;const u=upgrade(o);return {met:typeof u.v41.met,fj:Array.isArray(u.v41.fj)};});ok(r.met==="object"&&r.fj,"old save upgrades");
await run(35);
console.log(errs.length?"ERRORS\n"+errs.join("\n"):"no page errors");await b.close();})();
