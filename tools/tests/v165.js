// v165 (Session 95): people live on and remember. Lazy state G.v165 {mem, rt, fr, kids, ask, gone, log, seq}.
// 1. lazy: no G.v165 at start; the numbers stand in V165.
// 2. our men grow old: a hired man is older by the years since he was hired; a family man is not touched.
// 3. a man of 60+ asks to retire (an alert first); LET HIM GO takes him off the crew and his seats and leaves a favour;
//    ONE MORE YEAR keeps him (loyalty −5, a slight); nothing decides it for us.
// 4. an official of 72+ grows frail with an alert first and dies at the due date; the seat changes hands through v161.
// 5. a stranger of 75+ in our cities may die of old age (v125's mv, "dead", why "old age"); our crew and people met never.
// 6. a wedding: stored in v125's par.wed, the tie shows from both sides; a child is text only, never a Registry person.
// 7. memory: hire → a favour; thrown out / wages unpaid / cut from the payroll → a slight; capped at five events.
// 8. the month's turn: a betrayal raises heat, a tip lowers it, an ask waits in the file; GRANT goes through the deal sheet
//    and pays; REFUSE is remembered as a slight.
// 9. the person's file shows the box with the buttons; an old save loads; 400 days run with no page error.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v165/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.cash+=5e6;
	window.A165=[];const _a=alert;alert=function(o){A165.push(o||{});return _a.apply(this,arguments);};
	window.first165=d=>{while(dateOf(d).d!==1)d++;return d;};});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v165,n:!!(V165&&V165.ret&&V165.old&&V165.fam&&V165.mem&&V165.turn),age:V165.ret.age,off:V165.old.off}));
T(r.lazy&&r.n&&r.age===60&&r.off===72,"1 lazy state, numbers in V165 "+JSON.stringify(r));
/* 2, 7 (hire) */
r=await p.evaluate(()=>{const W=well133();const E=Object.values(W.by).flat().filter(e=>e&&e.x).slice(0,10);let h=0;
	E.forEach(e=>{const c=cand133(W,e);if(c&&!G.crew.includes(c.n)&&hire99(c,{quiet:1,free:1}))h++;});
	const ns=ours165();const n=ns[0],a0=age44(n);G.recruits[n].day=G.t-3*365.25-2;const a1=age44(n);
	const fam=(G.crew||[]).find(x=>typeof fp44==="function"&&fp44(x)&&G.recruits[x]);
	const M=G.v165.mem[n];return {h,n,a0,a1,fav:M&&M.f,ev:M&&M.ev[0]&&M.ev[0].t,fam:fam||""};});
T(r.h>=5&&r.a1===r.a0+3,"2 a hired man ages with the years since he joined "+JSON.stringify(r));
T(r.fav===1&&r.ev==="given work by us","7a hiring is remembered as a favour");
/* 3 retirement */
r=await p.evaluate(()=>{const ns=ours165(),a=ns[1],k=ns[2];[a,k].forEach(n=>G.recruits[n].day=G.t-70*365.25);
	const P=V165.ret.p,CP=V165.ret.cap;V165.ret.p=1;V165.ret.cap=1;V165.ret.max=2;A165.length=0;let day=first165(Math.floor(G.t)+1);retAsk165(day);V165.ret.p=P;V165.ret.max=1;
	const V=G.v165,al=A165.filter(x=>x.ic==="🪑").length,st=[a,k].map(n=>V.rt[n]&&V.rt[n].st);
	const again=(()=>{const n0=A165.length;V165.ret.p=1;retAsk165(day+31);V165.ret.p=P;V165.ret.cap=CP;return A165.length-n0;})();
	const inCrew0=G.crew.includes(a);try{G.ranks=G.ranks||{};}catch(e){}
	const go=retire165(a,true);const kp=retire165(k,false);
	return {a,k,al,st,again,inCrew0,go,gone:!G.crew.includes(a),vg:V.gone[a]&&V.gone[a].k,fa:V.mem[a]&&V.mem[a].ev.slice(-1)[0].t,
		kp,kept:G.crew.includes(k)&&V.rt[k].st==="kept",sk:V.mem[k]&&V.mem[k].s,twice:retire165(a,true)};});
T(r.al===2&&r.st.every(s=>s==="ask")&&r.again===0,"3a two men of 70 ask to retire, an alert each; no second ask while one is open "+JSON.stringify({al:r.al,st:r.st,again:r.again}));
T(r.inCrew0&&r.go&&r.gone&&r.vg==="retired"&&r.fa==="let go to retire","3b LET HIM GO: off the crew, retired, remembered as a favour");
T(r.kp&&r.kept&&r.sk===1&&r.twice===false,"3c ONE MORE YEAR: stays, a slight; an answered ask cannot be answered twice");
/* 3d: kept man asks again only after a year */
r=await p.evaluate(()=>{const V=G.v165,ns=ours165(),k=Object.keys(V.rt).find(n=>V.rt[n].st==="kept");const P=V165.ret.p,CP=V165.ret.cap;V165.ret.p=1;V165.ret.cap=1;
	const d0=V.rt[k].d;retAsk165(first165(d0+40));const s1=V.rt[k].st;retAsk165(first165(d0+366));const s2=V.rt[k].st;V165.ret.p=P;V165.ret.cap=CP;return {s1,s2};});
T(r.s1==="kept"&&r.s2==="ask","3d the man kept on asks again a year later "+JSON.stringify(r));
/* 4 frail official */
r=await p.evaluate(()=>{const V=v165Fix();const b=W2.bribes.find(x=>x.rk>=2&&x.n);const keepAge=age44;age44=function(n){return n===b.n?80:Math.min(60,keepAge.apply(this,arguments));};
	const P=V165.old.pOff,C=V165.old.capOff,MX=V165.old.maxOff,OF=V165.old.off;V165.old.pOff=1;V165.old.capOff=1;V165.old.maxOff=1;V165.old.off=79;A165.length=0;const day=first165(Math.floor(G.t)+1);
	let o1;try{o1=old165(day);}finally{V165.old.pOff=P;V165.old.capOff=C;V165.old.maxOff=MX;V165.old.off=OF;age44=keepAge;}
	const F=V.fr[b.id],al=A165.filter(x=>x.ic==="🕯️"&&x.title.includes(short22(b.n))).length,name0=b.n;
	const o2=old165(F.due-1),still=W2.bribes.find(x=>x.id===b.id).n===name0;
	const o3=old165(F.due),now=W2.bribes.find(x=>x.id===b.id).n;
	return {id:b.id,name0,frail:!!F&&F.st,al,due:F&&F.due-day,still,dead:o3.dead.length,now,st:V.fr[b.id].st,n2:o2.dead.length};});
T(r.al===1&&r.due>=60&&r.due<=120,"4a an official of 80 grows frail, an alert first; due in 60–120 days "+JSON.stringify({al:r.al,due:r.due}));
T(r.still&&r.n2===0&&r.dead===1&&r.now!==r.name0&&r.st==="dead","4b at the due date he dies of old age and the seat changes hands through v161 ("+r.name0+" → "+r.now+")");
/* 5 strangers */
r=await p.evaluate(()=>{const P=V165.old.pStr,C=V165.old.capStr,S=V165.old.str;V165.old.pStr=1;V165.old.capStr=1;V165.old.str=60;
	const day=first165(Math.floor(G.t)+40);let o;try{o=old165(day);}finally{V165.old.pStr=P;V165.old.capStr=C;V165.old.str=S;}
	const R=reg118(),met=v118Fix().met,mv=G.v125.mv;
	return {n:o.str.length,why:o.str.every(x=>mv[x.n]&&mv[x.n].k==="dead"&&mv[x.n].why==="old age"),ours:o.str.some(x=>G.crew.includes(x.n)||G.recruits[x.n]||met[x.n]!=null),
		city:o.str.every(x=>x.city==="Los Angeles"||(typeof ourCities125==="function"&&ourCities125().includes(x.city))),hl:(v91Fix().hl||[]).filter(h=>/died of old age/.test(h.t)).length};});
T(r.n>0&&r.n<=3&&r.why&&!r.ours&&r.city&&r.hl>=r.n,"5 strangers of old age in our cities die in v125's mv (never ours, never met), three at most, a ticker line "+JSON.stringify(r));
/* 6 wedding and child */
r=await p.evaluate(()=>{const P=V165.fam.pWed,K=V165.fam.pKid;V165.fam.pWed=1;const ns=ours165().filter(n=>!wedOf165(n)&&age44(n)>=24&&age44(n)<=50);
	ns.forEach(n=>{if(age44(n)>50)G.recruits[n].day=G.t;});A165.length=0;const day=first165(Math.floor(G.t)+1);let o;const FR=free231;free231=()=>true;/* a crew where everybody young already goes out with somebody has nobody free: not what is tested here */try{o=fam165(day);}finally{V165.fam.pWed=P;free231=FR;}
	if(!o.wed.length)return {none:1,ns:ns.length};const [n,w]=o.wed[0];
	G.t+=1;reg118();const tA=(ties118(n)||[]).some(t=>t.x===w&&t.ctx==="wed125"),tB=(ties118(w)||[]).some(t=>t.x===n&&t.ctx==="wed125");G.t-=1;
	const al=A165.filter(x=>x.ic==="💍").length;const o2=fam165(day+31);
	V165.fam.pKid=1;const M0=V231.mom,X0=V165.fam.kidMax,Q0=V231.kids;V231.mom=99;V165.fam.kidMax=99;V231.kids=9999;/* v231: her age, the number of children and the house's limit are not what is tested here */let k;try{for(let i=0;i<9&&!(G.v165.kids[n]||[]).length;i++)k=fam165(day+V165.fam.kidAfter+31*(i+1));/* one child a month in the whole house: another couple may come first */}finally{V165.fam.pKid=K;V231.mom=M0;V165.fam.kidMax=X0;V231.kids=Q0;}const kid=G.v165.kids[n]||[];
	const R=reg118(),inReg=kid.filter(c=>{const x=R.ix.get(c.f+" "+sur165(n));return !!x;}).map(c=>{const x=R.ix.get(c.f+" "+sur165(n));return x.n+"/"+x.src+"/"+x.age+"/"+x.city+"/"+(x.minor?1:0);}).join()||false;const kal=A165.filter(x=>x.ic==="👶");
	return {n,w,tA,tB,al,once:o2.wed.every(x=>x[0]!==n&&x[1]!==w),kid:kid.length,mo:kid[0]&&kid[0].mo===w,inReg,ff:kal.length&&/Family only/.test(kal[0].lines[0]),age:age44(n)};});
T(!r.none&&r.al===1&&r.tA&&r.tB&&r.once,"6a our man marries a stranger of his city: an alert, the tie from both sides, only once "+JSON.stringify({n:r.n,w:r.w,tA:r.tA,tB:r.tB,once:r.once,none:r.none}));
T(r.kid===1&&r.mo&&!r.inReg&&r.ff,"6b a child after the wedding: a name in his file only, never a Registry person and no namesake of one, “Family only” "+JSON.stringify({kid:r.kid,inReg:r.inReg}));
/* 7 slights */
r=await p.evaluate(()=>{const ns=ours165();const a=ns[ns.length-1],c=ns[ns.length-2];v9Leave(a,"was thrown out");v9Leave(c,"wages unpaid");
	const b=W2.bribes.find(x=>!onPay(x.id)&&x.n);let cut=null;G.payroll=G.payroll||{};G.payroll[b.id]=Math.floor(G.t);
	if(onPay(b.id)){dropPay(b.id);cut=G.v165.mem[b.n]&&G.v165.mem[b.n].ev.slice(-1)[0].t;}
	const z="Test Cap165";for(let i=0;i<8;i++)mem165(z,"f",1,"x"+i);
	return {a:G.v165.mem[a].ev.slice(-1)[0].t,c:G.v165.mem[c].ev.slice(-1)[0].t,sa:G.v165.mem[a].s,cut,cap:G.v165.mem[z].ev.length,f:G.v165.mem[z].f};});
T(r.a==="thrown out by us"&&r.c==="wages left unpaid"&&r.sa===2,"7b thrown out and wages unpaid are slights "+JSON.stringify({a:r.a,c:r.c}));
T(r.cut==="cut from our payroll","7c cut from the payroll is a slight");
T(r.cap===5&&r.f===8,"7d five events kept, the count keeps going");
/* 8 turn */
r=await p.evaluate(()=>{const V=G.v165;const keep=JSON.stringify(V.mem),keepAsk=JSON.stringify(V.ask);V.mem={};
	const h=hotD165();const id=h;Object.keys(G.heat).forEach(k=>{G.heat[k]=Math.min(G.heat[k],20);});G.heat[id]=50;
	V.mem["Bad One165"]={f:0,s:4,ev:[{d:G.t,k:"s",t:"thrown out by us"}]};
	let day=first165(Math.floor(G.t)+1),kinds=[],bad=null,tip=null,ask=null;
	for(let i=0;i<60&&!(bad&&tip&&ask);i++){const d=first165(day+i*31);const h0=G.heat[id];const o=turn165(d);if(!o)continue;
		if(o.k==="bad"&&!bad)bad={d:G.heat[id]-h0,n:o.n};}
	V.mem={"Good One165":{f:5,s:0,ev:[{d:G.t,k:"f",t:"given work by us"}]}};G.heat[id]=50;
	for(let i=0;i<60&&!tip;i++){const d=first165(day+i*31);const h0=G.heat[id];const o=turn165(d);if(o&&o.k==="tip")tip={d:G.heat[id]-h0,n:o.n};}
	V.mem={"Kind One165":{f:1,s:0,ev:[{d:G.t,k:"f",t:"given work by us"}]}};V.ask={};
	for(let i=0;i<60&&!ask;i++){const d=first165(day+i*31);const o=turn165(d);if(o&&o.k==="ask")ask={n:o.n,A:V.ask[o.n]};}
	const n2=(()=>{let c=0;for(let i=0;i<24;i++){const o=turn165(first165(day+i*31));if(o&&o.k==="ask")c++;}return c;})();
	V.mem=Object.assign(JSON.parse(keep),V.mem);V.ask=Object.assign(JSON.parse(keepAsk),V.ask);
	return {id,bad,tip,ask:ask&&{n:ask.n,st:ask.A.st,amt:ask.A.amt},n2};});
T(r.bad&&r.bad.d===8,"8a a man with two slights more than favours talks: heat +8 where it is hottest "+JSON.stringify(r.bad));
T(r.tip&&r.tip.d===-6,"8b a man with two favours more tips us off: heat −6 "+JSON.stringify(r.tip));
T(r.ask&&r.ask.st==="open"&&r.ask.amt>=2000&&r.ask.amt<=12000&&r.n2===0,"8c an ask waits in his file, $2,000–12,000; no second ask while it is open "+JSON.stringify(r.ask));
/* 8d,e,9: the file, GRANT through the deal sheet, REFUSE */
const mk=async who=>p.evaluate(n=>{G.v165.ask[n]={st:"open",d:Math.floor(G.t),amt:4000,what:"for a test"};G.v165.mem[n]=G.v165.mem[n]||{f:1,s:0,ev:[{d:G.t,k:"f",t:"given work by us"}]};
	$("#modal").classList.remove("on");pf40(n);return !!document.querySelector("#modal .pop.pf49 .mm165 [data-ak165]");},who);
const who=await p.evaluate(()=>ours165()[0]);
let shown=await mk(who);
r=await p.evaluate(()=>{const B=(document.querySelector("#modal .mm165 [data-ak165]")||document.querySelector("#modal .mm165")).closest(".mm165");/* v230: 🌱 Generations may stand above it */const vis=x=>{const q=x.getBoundingClientRect(),e=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);return q.width>0&&!!e&&x.contains(e);};
	return {b:!!B,in:!!(B&&B.closest(".fb49")),h4:B&&B.querySelector("h4").textContent,txt:B&&B.textContent.slice(0,300),vis:B&&[...B.querySelectorAll("button")].every(vis)};});
T(shown&&r.b&&r.in&&r.vis&&/Lives on/.test(r.h4)&&/Remembers/.test(r.txt),"9a the file shows the box at the head of FAMILY, its buttons in sight: "+JSON.stringify((r.txt||"").slice(0,140)));
await p.click('#modal .tb49 [data-t49="rel"]');await p.waitForTimeout(200);
T(await p.evaluate(()=>!!document.querySelector("#modal .fb49 .mm165 [data-ak165]")),"9a2 the box stays on the RELATIONS tab");
const c0=await p.evaluate(()=>clean()+G.dirty);
await p.click('#modal .mm165 [data-ak165]');await p.waitForTimeout(300);
r=await p.evaluate(()=>{const s=document.querySelector("#deal72.on");return {sheet:!!s&&/A FAVOUR/.test(s.textContent)&&/GRANT IT/.test(s.textContent),open:G.v165.ask[ours165()[0]].st};});
T(r.sheet&&r.open==="open","8d GRANT opens the deal sheet (A FAVOUR) and pays nothing yet "+JSON.stringify(r));
const okSel=await p.evaluate(()=>{const B=[...document.querySelectorAll("#deal72 button")].find(x=>/GRANT IT/.test(x.textContent));if(B){B.setAttribute("data-t165","1");return true;}return false;});
if(okSel)await p.click('#deal72 [data-t165]');await p.waitForTimeout(300);
r=await p.evaluate(c0=>{const n=ours165()[0],A=G.v165.ask[n];return {st:A.st,paid:Math.round(c0-(clean()+G.dirty)),fav:G.v165.mem[n].ev.slice(-1)[0].t};},c0);
T(r.st==="granted"&&r.paid===4000&&/helped with/.test(r.fav),"8e GRANT IT pays $4,000 and is remembered as a favour "+JSON.stringify(r));
shown=await mk(who);await p.click('#modal .mm165 [data-an165]');await p.waitForTimeout(200);
r=await p.evaluate(()=>{const n=ours165()[0];return {st:G.v165.ask[n].st,sl:G.v165.mem[n].ev.slice(-1)[0].t};});
T(shown&&r.st==="refused"&&r.sl==="an ask refused","8f REFUSE is remembered as a slight "+JSON.stringify(r));
/* retirement buttons in the file */
r=await p.evaluate(()=>{const n=ours165()[1];G.v165.rt[n]={st:"ask",d:Math.floor(G.t),a:66};$("#modal").classList.remove("on");pf40(n);return {n,b:!!document.querySelector('#modal .mm165 [data-rt165^="keep|"]')};});
if(r.b)await p.click('#modal .mm165 [data-rt165^="keep|"]');await p.waitForTimeout(200);
const kk=await p.evaluate(n=>G.v165.rt[n].st,r.n);
T(r.b&&kk==="kept","9b the retirement buttons stand in his file and answer (ONE MORE YEAR → kept)");
if(process.env.SHOT){await p.evaluate(n=>{G.v165.rt[n]={st:"ask",d:Math.floor(G.t),a:66};G.v165.ask[n]={st:"open",d:Math.floor(G.t),amt:6500,what:"for his mother's hospital bills"};$("#modal").classList.remove("on");pf40(n);},r.n);await p.waitForTimeout(300);
	const bx=await p.$('#modal .pop.pf49');if(bx)await bx.screenshot({path:path.join(__dirname,'shots/v165_file.png')});}
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 9c old save */
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.v165;const keep=G;G=s;try{upgrade&&upgrade(G);}catch(e){}let ok=true,e1="";
	try{box165(G.crew[1]||"x");for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}}catch(e){ok=false;e1=e.message;}const has=!!G.v165;G=keep;return {ok,has,e1};});
T(r.ok&&r.has,"9c an old save without G.v165 runs 40 days and makes it on the 1st "+JSON.stringify(r));
/* 9d 400 days */
r=await p.evaluate(()=>{const t0=performance.now();for(let i=0;i<400;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}
	const V=G.v165;return {ms:Math.round(performance.now()-t0),kb:Math.round(JSON.stringify(V).length/1024),log:V.log.length,mem:Object.keys(V.mem).length,evMax:Math.max(0,...Object.values(V.mem).map(m=>m.ev.length))};});
T(r.kb<60&&r.log<=60&&r.evMax<=5,"9d 400 more days: the state stays small "+JSON.stringify(r));
T(!errs.length,"9e no page errors "+errs.slice(0,3).join(" | "));
console.log(`v165: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
