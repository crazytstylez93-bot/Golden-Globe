// v138 (Session 78): their eye on us. A gang of Los Angeles answers what we take from its corners, one step at a time (a price → a push →
// a hard push or a lieutenant → a strike on a building or a lieutenant → war, with the commanders), and only what it found by scouting.
// We can see them watch and come (a lookout, guards, cameras, our scouts) and answer: pay, pull back, arm, guard, lie low, run them off, hit first.
// A flat in a block and a duplex hold more guards, are known sooner and keep the police away; guards keep the police away too.   Run: node v138.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,700));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const open=async()=>{await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V138!=='undefined');await p.waitForTimeout(600);
	await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};if(typeof tm261==="function")tm261=(f,k,d)=>d;/* v261: these are the plain numbers; what a temper does to them is measured in v261.js */brief64=function(){};paper=function(){};});await p.waitForTimeout(700);};
await open();await p.evaluate(()=>{G=newState("GG-t138");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});await p.waitForTimeout(400);   // a fixed seed: the same game every run
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
const days=n=>p.evaluate(n=>{const ss=storyShow;storyShow=function(){};try{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}}finally{storyShow=ss;}document.querySelector("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}},n);
// three crews of six on Luis's block (South LA); a helper that makes one move by hand
await p.evaluate(()=>{window.mkCrews=(n,prod)=>{v130Fix().mig=1;G.dirty=Math.max(G.dirty,900000);const k0=G.sc24.crews.length;for(let i=k0;i<k0+n;i++){const N=[0,1,2,3,4,5].map(j=>"Tst"+i+" Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});startLine("own_h24",prod||"coke",0,0,N.slice(0,5));}adopt24();
		G.sc24.crews.forEach((c,i)=>{if(!c.lookout){c.lookout="Tst"+i+" Man5";}[c.hustler,...c.dealers,c.lookout].forEach(x=>{G.crewState[x]={st:"on the corner",until:1e9};});G.v25.arm[c.id]=G.v25.arm[c.id]||0;});};
	window.hand=(o)=>{const V=v138Fix(),day=Math.floor(G.t),m=Object.assign({id:"h"+(++V.seq),f:"f13",st:2,k:"push",t:"",dist:"sla",d0:day,due:day,seen:1,price:0,roll:0,roll2:0,roll3:0,ans:""},o);V.mv.push(m);return m;};});

console.log("1. a quiet start: nobody has an eye on us");
r=await p.evaluate(()=>({A:laGangs().filter(f=>allow138(f)).length,lock:/No gang has an eye on us/.test(eye138()),V:JSON.stringify(G.v138||null)}));
T(r.A===0&&r.lock,"a new game: no gang is allowed a step, the page says so");
await days(20);
r=await p.evaluate(()=>{const V=v138Fix();return {mv:V.mv.length,sc:V.sc.length,thr:(G.threats||[]).filter(t=>t.v138).length};});
T(r.mv===0&&r.sc===0&&r.thr===0,"20 days with no corner of ours: no move, no scout, no strike");
await go("under","Street War");
r=await p.evaluate(()=>{const v=document.querySelector(".view.page.on");return {ey:!!v.querySelector(".ey138"),h:[...v.querySelectorAll("h3")].map(x=>x.textContent.trim().slice(0,22)),tip:(TUTOR["under|Street War"]||"").includes("THEIR EYE ON US")};});
T(r.ey&&/Their eye on us/.test(r.h[0]||"")&&r.tip,"Underworld › Streets › Street War opens with 👁️ Their eye on us, with its ⓘ");
T(await over()===0,"the page fits its view");

console.log("2. what we take: corners in a gang's district, the strongest gang first; our own drug is nobody's market");
r=await p.evaluate(()=>{mkCrews(1);const one=laGangs().filter(f=>allow138(f)).length;mkCrews(2);const A=laGangs().map(f=>[f,+take138(f).v.toFixed(3),allow138(f)]).filter(x=>x[2]),top=control("sla").filter(x=>FAC[x.f]&&FAC[x.f].kind==="gang")[0].f;
	const t0=take138(top).v;G.sc24.crews.forEach(c=>{c.prod="qp";});const q=take138(top).v;G.sc24.crews.forEach(c=>{c.prod="coke";});return {one,A,top,t0,q,cor:corners24(DISTRICTS.find(d=>d.id==="sla"))};});
T(r.one===0,"one crew on a block of "+r.cor+" corners: nobody minds");
T(r.A.length>=1&&r.A.every(x=>x[2]===1)&&r.A.some(x=>x[0]===r.top),`three crews: ${r.A.map(x=>FAC_N(x[0])+" "+Math.round(x[1]*100)+"%").join(", ")} — step 1, the strongest of the district among them`);
T(Math.abs(r.t0-3/r.cor)<1e-6&&r.q===0,"the strongest gang counts every crew; crews on Queens Powder take nothing from it");
const TOP=r.top;

console.log("3. step 1: a warning with a price — pay, or say nothing");
await days(1);
r=await p.evaluate(()=>{const V=v138Fix(),m=V.mv[0];if(!m)return {};const N=needsAll64().find(x=>x.id==="mv138:"+m.id);let it=null;try{it=needs64().length;}catch(e){it="THROW "+e.message;}return {k:m.k,st:m.st,seen:m.seen,price:m.price,f:m.f,due:m.due-Math.floor(G.t),need:!!N,go:N&&N.go[0],it,live:live138().length,al:G.alerts.some(a=>/a warning with a price/.test(a.title)),id:m.id};});
T(r.k==="warn"&&r.st===1&&r.seen===1,"the first move is a warning (step 1), told to us");
T(r.price>=2000&&r.due>=5&&r.due<=9,`their price ${r.price}, the day ${r.due} days ahead`);
T(r.need&&r.go==="mv138"&&typeof r.it==="number"&&r.al,"it stands in Needs you and in the alerts");
const M1=r.id,F1=r.f;
await p.evaluate(id=>{go64(needsAll64().find(x=>x.id==="mv138:"+id));},M1);await p.waitForTimeout(300);
r=await p.evaluate(()=>{const m=document.querySelector("#modal .pop.mv138p");if(!m)return {};const c=[...m.querySelectorAll(".cd138>div")],B=[...m.querySelectorAll(".ft62 button")].map(x=>x.textContent.trim());return {c:c.map(x=>x.querySelector("span").textContent),B,fit:m.scrollHeight<=m.clientHeight+2&&m.getBoundingClientRect().bottom<=innerHeight+1};});
T(r.c&&r.c.length===6&&r.c.includes("THEIR PRICE")&&r.B.some(x=>/^💵 PAY/.test(x)),"GO opens the popup: six cards (who, step, when, where, target, their price) and 💵 PAY");
T(r.fit,"the popup fits the view");
await days(3);
r=await p.evaluate(()=>({n:v138Fix().mv.length,live:live138().length}));
T(r.n===1&&r.live===1,"while a move is open, no second one comes");
r=await p.evaluate(id=>{const m=v138Fix().mv.find(x=>x.id===id),have=clean()+G.dirty,b0=(G.out14||{}).eye138||0;pop138(id);document.querySelector("#modal [data-pay138]").click();const O=o138(m.f),day=Math.floor(G.t);
	return {paid:have-(clean()+G.dirty),price:m.price,res:m.res,done:m.done,st:O.st,pd:O.pd,q:O.paid-day,book:((G.out14||{}).eye138||0)-b0,shut:!document.querySelector("#modal").classList.contains("on")};},M1);
T(r.paid===r.price&&r.book===r.price&&r.res==="paid"&&r.done===1,"PAY takes the price and books it (Prices paid to gangs)");
T(r.st===1&&r.pd===1&&r.q===30&&r.shut,"they stay at step 1 and are quiet for 30 days");
await days(29);
r=await p.evaluate(f=>({again:v138Fix().mv.filter(m=>m.f===f).length}),F1);
T(r.again===1,"29 days later the paid gang has not come back");
r=await p.evaluate(()=>{const V=v138Fix(),st={};laGangs().forEach(f=>{st[f]=o138(f).st;});let okStep=true,n=0;const day0=Math.floor(G.t);const ss=storyShow;storyShow=function(){};try{for(let i=0;i<150;i++){G.t=Math.floor(G.t)+1;const before=V.mv.length;dayTick(Math.floor(G.t));V.mv.slice(before).forEach(m=>{n++;const was=st[m.f]||0;if(m.st>was+1)okStep=false;st[m.f]=Math.max(was,m.st);});}}finally{storyShow=ss;}document.querySelector("#modal").classList.remove("on");
	const L=V.mv.filter(m=>m.d0>day0),gaps=[];for(let i=1;i<L.length;i++)gaps.push(L[i].d0-L[i-1].due);return {n,okStep,kinds:[...new Set(L.map(m=>m.k))],max:Math.max(...Object.values(st),0),gapMin:Math.min(...gaps),warnFirst:[...new Set(V.mv.map(m=>m.f))].every(f=>V.mv.find(m=>m.f===f).k==="warn"),A:Math.max(...laGangs().map(allow138))};});
T(r.n>=5&&r.okStep&&r.warnFirst,`150 days with no answer: ${r.n} moves, never more than one step up at a time, every gang starts with its price`);
T(r.max<=Math.max(2,r.A)&&r.kinds.includes("push"),`with ${3} crews they stay at a price and a push (kinds: ${r.kinds.join(", ")}; highest step ${r.max})`);
T(r.gapMin>=1,"the next move never comes before the last one's day is over (shortest gap "+r.gapMin+" days)");

console.log("4. a push on a corner: hurt men, a corner that stands still; a hard push can kill; pull back, arm, hold");
r=await p.evaluate(()=>{const V=v138Fix();G.alerts=[];V.mv.forEach(m=>{m.done=1;});V.next=1e9;(G.sc24.crews||[]).forEach(c=>{delete c.off138;[c.hustler,...c.dealers,c.lookout].forEach(x=>{G.crewState[x]={st:"on the corner",until:1e9};});});
	const c=G.sc24.crews[0],day=Math.floor(G.t),m=hand({k:"push",t:c.id,roll:0}),ch=pushCh138(m),f0=G.rep.fear||0;resolve138(m,day);const hurt=[c.hustler,...c.dealers,c.lookout].filter(x=>crewStatus(x)==="hurt"),L=G.lines.find(l=>l.id===c.line),e0=L.earned;
	const w=why24(c,findPlace(c.dist)),need=needWk25(c),need1=needWk25(G.sc24.crews[1]);G.stash=G.stash||{};G.stash.coke=50;try{supply25();}catch(e){}crewWeek24(day);linesDaily();
	return {ch,res:m.res,hurt:hurt.length,dead:[c.hustler,...c.dealers,c.lookout].filter(x=>!G.crew.includes(x)).length,off:c.off138-day,fx:w[0],why:w[1],need,need1,stood:L.earned===e0&&c.earnW===0,others:G.sc24.crews.slice(1).every(x=>x.earnW>0),st:o138("f13").st,fear:(G.rep.fear||0)-f0,al:G.alerts.some(a=>/pushed .* corner off/.test(a.title))};});
T(r.res==="pushed"&&r.hurt>=1&&r.hurt<=2&&r.dead===0,`a push that gets through (their chance ${Math.round(r.ch*100)}%): ${r.hurt} hurt, nobody dead`);
T(r.off>=5&&r.off<=10&&r.fx===0&&/off the corner/.test(r.why)&&r.need===0&&r.need1>0,`the corner stands still for ${r.off} days: it sells nothing and needs no kilos`);
T(r.stood&&r.others&&r.al,"its week and its line earn nothing; the other corners sell on; the report names the hustler");
r=await p.evaluate(()=>{const c=G.sc24.crews[1],day=Math.floor(G.t),m=hand({k:"push",t:c.id,roll:.99}),f0=G.rep.fear||0;resolve138(m,day);const a=m.res,fear=(G.rep.fear||0)-f0;
	const m2=hand({k:"push",t:c.id,roll:0,due:day+4,price:13800});pop138(m2.id);const B=[...document.querySelectorAll("#modal .ft62 button")].map(x=>x.textContent.trim());const PR=document.querySelector("#modal .pop").getBoundingClientRect(),inside=[...document.querySelectorAll("#modal .ft62 button")].every(x=>{const q=x.getBoundingClientRect();return q.right<=PR.right+1&&q.bottom<=PR.bottom+1;});const p0=pushCh138(m2);G.v25.arm[c.id]=3;const p3=pushCh138(m2);G.v25.arm[c.id]=0;
	document.querySelector('#modal [data-a138^="back:"]').click();G.t=day+4;resolve138(m2,day+4);G.t=day;return {a,fear,B,inside,p0,p3,ans:m2.ans,res:m2.res,off:c.off138-day,hurt:[c.hustler,...c.dealers,c.lookout].filter(x=>crewStatus(x)==="hurt").length};});
T(r.a==="held"&&Math.abs(r.fear-1)<1e-6,"a push that fails: the crew held the corner, Fear +1");
T(r.B.some(x=>/PAY THEM OFF/.test(x))&&r.B.some(x=>/PULL THE CREW BACK/.test(x))&&r.B.some(x=>/GEAR \$/.test(x))&&r.B.some(x=>/GUARD THE HOUSE/.test(x))&&r.B.some(x=>/HIT THEM FIRST/.test(x)),"a push seen coming: pay them off · pull back · arm · guard · hit first");
T(r.inside,"all six buttons stand inside the popup");
T(r.p3<r.p0-.3,`heavy gear: their chance falls from ${Math.round(r.p0*100)}% to ${Math.round(r.p3*100)}%`);
T(r.ans==="back"&&r.res==="back"&&r.hurt===0&&r.off===6,"PULL THE CREW BACK: nobody hurt, the corner is away until two days after their day");
r=await p.evaluate(()=>{const c=G.sc24.crews[2],day=Math.floor(G.t),k=V138.kill;V138.kill=1;const m=hand({k:"push2",st:3,t:c.id,roll:0}),n0=G.crew.length,h=c.hustler;resolve138(m,day);V138.kill=k;
	const gone=[c.hustler,...c.dealers,c.lookout].filter(x=>!G.crew.includes(x));return {res:m.res,gone,h:G.crew.includes(h),off:c.off138-day,dead:gone.every(x=>G.crewState[x]&&G.crewState[x].st==="dead"),n:n0-G.crew.length};});
T(r.res==="pushed"&&r.gone.length>=1&&r.dead&&r.h&&r.n===r.gone.length,`a hard push: ${r.gone.length} dead (never the hustler), out of the crew`);
T(r.off>=10&&r.off<=20,"the corner stands still for "+r.off+" days");

console.log("5. they can only hit what they found: scouting, seeing them, running them off, guards, lying low");
r=await p.evaluate(()=>{const V=v138Fix(),day=Math.floor(G.t);G.cash=5e6;G.dirty=2e6;["apt","row","dup","tapt"].forEach(s=>{buyBuilding(s,"sla");});G.own.forEach(o=>{o.ready=0;});
	const by=s=>G.own.find(o=>o.spec===s&&o.id!=="own_h24"),A=by("apt"),R=by("row"),D=by("dup"),TA=by("tapt");
	const out={slots:[gSlots87(A.id),gSlots87(R.id),gSlots87(D.id)],find:[find138(A.id,"f13"),find138(R.id,"f13"),find138(D.id,"f13"),find138(TA.id,"f13")],cop:[cop138(A),cop138(R),cop138(D)],ids:[A.id,R.id,D.id,TA.id]};
	v87Fix(G).v87.gd[A.id]={n:4,eq:3,d:day};out.copG=cop138(A);out.findG=find138(A.id,"f13");out.hold=gHold87(A.id);delete G.v87.gd[A.id];
	R.up38=R.up38||{lv:{},job:[]};R.up38.lv.walls=3;R.up38.lv.quiet=3;out.findU=find138(R.id,"f13");R.up38.lv={};out.raid=/cop138\(o\)/.test(String(raidPlan42));return out;});
T(r.slots[0]===r.slots[1]+2&&r.slots[2]===r.slots[1]+1,`guard room: a row house ${r.slots[1]}, a duplex ${r.slots[2]}, a flat in a block ${r.slots[0]}`);
T(r.find[0]>r.find[2]&&r.find[2]>r.find[1]&&r.find[3]>r.find[0],`found: a safe row house ${Math.round(r.find[1]*100)}% < a duplex ${Math.round(r.find[2]*100)}% < a flat in a block ${Math.round(r.find[0]*100)}% < a trap flat ${Math.round(r.find[3]*100)}%`);
T(r.findU<r.find[1]*.7&&r.findG>r.find[0],`hidden walls and a quiet house hide a place (${Math.round(r.findU*100)}%); four guards are seen (${Math.round(r.findG*100)}%) but stop ${Math.round(r.hold*100)}% of the strikes`);
T(r.cop[1]===1&&r.cop[2]===.8&&r.cop[0]===.6&&r.copG<r.cop[0]&&r.copG>=.25&&r.raid,`the police: a row house ×1, a duplex ×0.8, a flat in a block ×0.6, guarded ×${r.copG.toFixed(2)}; the raid plan reads it`);
const IDS=r.ids;
r=await p.evaluate(()=>{const V=v138Fix(),day=Math.floor(G.t),O=o138("f13");V.fd={};V.sc.forEach(s=>{s.done=1;});G.sc24.crews.forEach(c=>{delete c.off138;});const tk=take138("f13"),sv=V138.thr;V138.thr=[.01,.02,.03,.04];const K=[];for(let d=0;d<25;d++){O.st=3;O.pd=0;const m=mkMove138("f13",day+d);if(m){K.push(m.k);m.done=1;}}V138.thr=sv;O.st=3;const k=K.includes("strike")?"strike":[...new Set(K)].join(" or ");
	const s=scout138("f13",day);return {k,s:s&&{k:s.k,in:blds138("f13").includes(s.t),due:s.due-day,id:s.id},tk:tk.v};});
T(r.k!=="strike","step 4 with nothing found: never a strike ("+r.k+" instead)");
T(r.s&&r.s.k==="b"&&r.s.in&&r.s.due>=5&&r.s.due<=10,"the gang sends a scout to one of our buildings in its districts, 5 to 10 days");
const SID=r.s.id;
r=await p.evaluate(sid=>{const V=v138Fix(),s=V.sc.find(x=>x.id===sid),day=Math.floor(G.t);const seen0=needsAll64().some(x=>x.id==="sc138:"+sid);scoutSeen138(s);const N=needsAll64().find(x=>x.id==="sc138:"+sid);go64(N);const m=document.querySelector("#modal .pop.mv138p");
	const c=[...m.querySelectorAll(".cd138>div span")].map(x=>x.textContent),B=[...m.querySelectorAll(".ft62 button")].map(x=>x.textContent.trim());return {seen0,need:!!N,c,B,see:see138("f13","sla",s.t),al:G.alerts.some(a=>/is watching/.test(a.title))};},SID);
T(!r.seen0&&r.need&&r.al,"a scout we do not see stays unknown; once seen it stands in Needs you and in the alerts");
T(r.c.includes("THEY FIND OUT")&&r.c.includes("RUN THEM OFF")&&r.B.some(x=>/RUN THEM OFF/.test(x))&&r.B.some(x=>/GUARD IT/.test(x)),"its popup: they find out · run them off — 👊 RUN THEM OFF, 🛡️ GUARD IT");
T(r.see>=.4,`we see them: ${Math.round(r.see*100)}% with a lookout on the block`);
r=await p.evaluate(([sid,ids])=>{const V=v138Fix(),s=V.sc.find(x=>x.id===sid);G.crew.push("Tst Free");G.recruits["Tst Free"]={loy:70,src:"street"};const B=best138();runOff138(sid);const first={tried:s.tried,ran:!!s.ran,done:!!s.done};runOff138(sid);
	const day=Math.floor(G.t),t=ids[0],s2={id:"hs1",f:"f13",k:"b",t,dist:"sla",d0:day,due:day,seeD:0,seen:1,roll:0};V.sc.push(s2);scoutEnd138(s2,day);const alone=!found138(t,"f13");const lt248=(t,f)=>{/* v248: the scout has told his lieutenant */run248(Math.floor(G.t));const C=G.v248.ch[k248(t,f)];if(C&&!able248(t,f)){C.N[0].q=[[1,Math.floor(G.t)]];tell248(C,Math.floor(G.t));}};lt248(t,"f13");const fd=alone&&found138(t,"f13");
	const s3={id:"hs2",f:"f13",k:"b",t:ids[1],dist:"sla",d0:day,due:day,seeD:0,seen:0,roll:.999};V.sc.push(s3);scoutEnd138(s3,day);
	bf39b(t);const seal=!!document.querySelector("#modal .pop.bf39b .fd138"),form=(document.querySelector("#modal .pop.bf39b .fm138")||{}).textContent||"";document.querySelector("#modal").classList.remove("on");return {B:!!B,first,fd:!!fd,kn:fd&&fd.kn,nf:!found138(ids[1],"f13"),seal,form,t};},[SID,IDS]);
T(r.B&&r.first.tried===1&&(r.first.ran?r.first.done:true),"RUN THEM OFF: one try with our best free man ("+(r.first.ran?"it worked: the scout is gone":"they slipped away")+")");
T(r.fd&&r.kn===1&&r.nf&&r.seal&&/flat in a block/.test(r.form),"a scout that finishes finds the place or not; a found place carries 👁️ FOUND in its file, next to its form ("+r.form+")");
const FOUND=r.t;
r=await p.evaluate(t=>{const V=v138Fix(),day=Math.floor(G.t);V.mv.forEach(m=>{m.done=1;});Object.keys(V.fd).forEach(id=>{if(id!==t)delete V.fd[id];});V.pk={};const O=o138("f13");O.st=3;O.pd=0;const sv=V138.thr;V138.thr=[.01,.02,.03,.04];let m=null;for(let d=0;d<40&&!(m&&m.k==="strike");d++){if(m)m.done=1;O.st=3;m=mkMove138("f13",day+d);}V138.thr=sv;
	if(!m||m.k!=="strike")return {k:m&&m.k};m.d0=day;m.due=day+5;const th=(G.threats||[]).find(x=>x.v138===m.id);if(th)th.strike=day+5;return {k:m.k,t:m.t===t,seen:m.seen,thr:!!th,own:th&&th.own===t,id:m.id,need:needsAll64().some(x=>/^thr/.test(x.id))};},FOUND);
T(r.k==="strike"&&r.t,"step 4 with a found place: a strike on that place");
T(!r.seen||(r.thr&&r.own),"a strike seen coming is an announced strike of the old kind (guards, the quick reaction force and a hit first all work on it)");
const SM=r.id;
r=await p.evaluate(([id,t])=>{const V=v138Fix(),m=V.mv.find(x=>x.id===id),day=Math.floor(G.t);m.seen=0;G.threats=(G.threats||[]).filter(x=>x.v138!==id);v87Fix(G).v87.gd[t]={n:0,eq:1};delete G.v87.gd[t];G.alerts=[];const d0=G.dirty;G.t=day+5;tick138(day+5);G.t=day;
	return {res:m.res,done:m.done,lost:d0-G.dirty,al:G.alerts.some(a=>/ hit /.test(a.title)),st:o138("f13").st};},[SM,FOUND]);
T(r.done===1&&r.res==="struck"&&r.al,"a strike nobody saw coming falls on its day"+(r.lost>0?" ("+r.lost+" in cash gone)":""));
T(r.st===4,"the gang now stands at step 4");

console.log("6. a lieutenant: found first, then hurt or killed; lying low; Luis and the family");
r=await p.evaluate(()=>{const V=v138Fix(),day=Math.floor(G.t);["Tst Lt","Tst Lt2","Tst Cmd"].forEach(n=>{G.crew.push(n);G.recruits[n]={loy:70,src:"street"};});G.sc24.lt.sla="Tst Lt";G.sc24.cmd["Tst Cmd"]=["sla","watts"];
	const P=ppl138("f13",false).map(x=>x.n),W=ppl138("f13",true).map(x=>x.n);G.sc24.lt.sla="Luis Virelli";const L=ppl138("f13",true).map(x=>x.n);G.sc24.lt.sla="Tst Lt";
	const O=o138("f13");O.st=3;V.mv.forEach(m=>{m.done=1;});let unk=0;for(let d=0;d<30;d++){const m=mkMove138("f13",day+d);if(m){if(m.k==="lt")unk++;m.done=1;O.st=2;}}
	const s={id:"hp1",f:"f13",k:"p",t:"Tst Lt",dist:"sla",d0:day,due:day,seeD:0,seen:1,roll:0};V.sc.push(s);scoutEnd138(s,day);const kn=!!(V.pk["Tst Lt"]||{}).f13;
	const m1=hand({k:"lt",st:3,t:"Tst Lt",roll:0,roll2:.99});pop138(m1.id);const B=[...document.querySelectorAll("#modal .ft62 button")].map(x=>x.textContent.trim());resolve138(m1,day);const hurt=crewStatus("Tst Lt"),until=G.crewState["Tst Lt"].until-G.t;
	G.crewState["Tst Lt"]={st:"idle",until:0};delete G.crewState["Tst Lt"];const have=clean()+G.dirty;lieLow138("Tst Lt");const cost=have-(clean()+G.dirty);const m2=hand({k:"lt",st:3,t:"Tst Lt",roll:0,roll2:0});const c0=ch138(m2);resolve138(m2,day);const low=m2.res;
	delete V.low["Tst Lt"];const m3=hand({k:"lt",st:4,t:"Tst Lt",roll:0,roll2:0});resolve138(m3,day);
	return {P,W,L,unk,kn,B,hurt,until,cost,c0,low,res:m3.res,in:G.crew.includes("Tst Lt"),seat:G.sc24.lt.sla||"",dead:(G.crewState["Tst Lt"]||{}).st};});
T(r.P.join()==="Tst Lt"&&r.W.includes("Tst Cmd")&&!r.L.includes("Luis Virelli"),"they look for the lieutenants of their districts; in a war for the commanders too; never for Luis");
T(r.unk===0&&r.kn,"a lieutenant they have not found is never a target; a scout that finishes learns his ways");
T(r.B.some(x=>/LIE LOW \$2,000/.test(x))&&r.B.some(x=>/HIT THEM FIRST/.test(x)),"a move on him seen coming: 🚗 LIE LOW · ⚔️ HIT THEM FIRST");
T(r.hurt==="hurt"&&r.until>=14&&r.until<=30,`they get through and he lives: hurt for ${Math.round(r.until)} days`);
T(r.cost===2000&&r.c0===0&&r.low==="missed","LIE LOW costs $2,000: they find an empty house");
T(r.res==="killed"&&!r.in&&r.seat===""&&r.dead==="dead","at step 4 he can die: out of the crew, his seat empty");
r=await p.evaluate(()=>{const day=Math.floor(G.t),fam=FAMILY.map(f=>f[0]).find(n=>n!=="Luis Virelli");if(!G.crew.includes(fam))G.crew.push(fam);G.sc24.lt.sla=fam;(v138Fix().pk[fam]=v138Fix().pk[fam]||{}).f13={d:day,kn:1};const m=hand({k:"lt",st:5,t:fam,roll:0,roll2:0});resolve138(m,day);const o={res:m.res,in:G.crew.includes(fam),fam};delete G.sc24.lt.sla;return o;});
T(r.res==="hurt"&&r.in,"a member of the family is hurt at worst, never killed ("+r.fam+")");

console.log("7. the old counter-move needs a found place; they calm down; an old save");
r=await p.evaluate(()=>{const V=v138Fix();V.mv.forEach(m=>{m.done=1;});V.next=1e9;V.fd={};G.threats=[];G.lastHit=null;laGangs().forEach(f=>{G.rel[f]=-60;});let bad=0,n=0;const ss=storyShow;storyShow=function(){};try{for(let i=0;i<60;i++){G.t=Math.floor(G.t)+1;const d=Math.floor(G.t);threatsDaily(d);
	(G.threats||[]).forEach(t=>{if(t.made===d&&!t.v138){n++;if(!found138(t.own,t.f))bad++;}});}}finally{storyShow=ss;}const rel=G.rel.f13;laGangs().forEach(f=>{G.rel[f]=-10;});return {bad,n,rel};});
T(r.bad===0&&r.rel===-60,`60 days hated by every gang with nothing found: ${r.n} strikes of the old kind (they must find us first); the opinions stand as they were`);
r=await p.evaluate(()=>{const V=v138Fix(),O=o138("f13");O.st=2;O.low=0;O.paid=0;V.next=1e9;G.sc24.crews.forEach(c=>{c.prod="qp";});const a=allow138("f13");const ss=storyShow;storyShow=function(){};try{for(let i=0;i<62;i++){G.t=Math.floor(G.t)+1;tick138(Math.floor(G.t));}}finally{storyShow=ss;}G.sc24.crews.forEach(c=>{c.prod="coke";});return {a,st:O.st};});
T(r.a===0&&r.st===0,"we take nothing from them any more: a step down every 30 days, back to quiet");
await p.evaluate(()=>{save=function(){};});await p.waitForTimeout(2500);/* the packed autosave may still be on its way */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v138;(o.sc24.crews||[]).forEach(c=>{delete c.off138;});window.sv138=JSON.stringify(o);localStorage.setItem(SAVE_KEY,sv138);save=function(){};return 1;});
/* a slow autosave (a busy machine) must not write over it: look until ours has stood for a second */
for(let i=0,st=0;i<20&&st<2;i++){await p.waitForTimeout(500);st=await p.evaluate(()=>{if(localStorage.getItem(SAVE_KEY)===sv138&&!localStorage.getItem(ZK31))return 1;localStorage.removeItem(ZK31);/* the packed save wins over the plain one */localStorage.setItem(SAVE_KEY,sv138);return 0;})?st+1:0;}
await p.reload();/* steady.js carries the store over a reload, not over a goto */await open();
r=await p.evaluate(()=>{const had=!!G.v138,V=v138Fix();return {had,ok:Array.isArray(V.mv)&&Array.isArray(V.sc)&&typeof V.o==="object",crews:G.sc24.crews.length};});
T(r.ok&&r.crews===3,"a save from before v138 loads; its fields are made on first use");
await days(45);
r=await p.evaluate(()=>{const V=v138Fix();return {mv:V.mv.length,first:(V.mv[0]||{}).k,t:Math.floor(G.t)};});
T(r.mv>=1&&r.first==="warn"&&errs.length===0,`45 days in the old save: ${r.mv} moves, the first a warning, no error`+(errs.length?" — "+errs[0]:""));
await go("under","Street War");
r=await p.evaluate(()=>{const v=document.querySelector(".view.page.on"),rows=v.querySelectorAll(".ey138 tr").length,pip=v.querySelectorAll(".ey138 .pp138").length;return {rows,pip};});
T(r.rows>=2&&r.pip>=1&&await over()===0,`the page lists the gangs with an eye on us (${r.rows-1}), step pips and all, and fits`);
console.log(`\nv138: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
function FAC_N(f){return f;}
