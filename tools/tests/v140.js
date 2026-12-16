// v140 (Session 81): the trail — who knows what, and how a case finds its way to us. Every kind of person linked to us knows only a part
// (KEN140: every rank of Bone 17, La Cattedrale and the holdings, the workers, the trades, the hired outsiders; a commander is a city; a lawyer
// is shielded). What is done to us opens a file that does not know us yet: who he was → where he worked → why → us; a name on paper leads to us
// through the holding (a weaker file); a link not found in 45 days closes the file. Every killing is investigated first.   Run: node v140.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const open=async()=>{await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V140!=='undefined');await p.waitForTimeout(600);
	await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await p.waitForTimeout(700);};
await open();await p.evaluate(()=>{G=newState("GG-t140");start();if(typeof V170!=="undefined")V170.reo.ch=0;/* v170: an old file reopened by new evidence is tested in v170.js */const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});await p.waitForTimeout(400);
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
// a house with places in two districts, crews on a corner, and one person of every kind; the gangs and the cartels are kept still
await p.evaluate(()=>{v130Fix().mig=1;G.cash=9e6;G.dirty=3e6;const V=v138Fix();V.next=1e9;V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;v139Fix().cn={sinaloa:1e9,gulf:1e9};
	["apt","tapt","row","dup","trow","tdup"].forEach(s=>buyBuilding(s,"sla"));const d2=DISTRICTS.find(d=>d.id!=="sla").id;window.D2=d2;["apt","tapt","row","trow"].forEach(s=>buyBuilding(s,d2));G.own.forEach(o=>{o.ready=0;});
	window.mk=(n,o)=>{G.crew.push(n);G.recruits[n]=Object.assign({loy:70,src:"street",roles:["corner"],home:"sla"},o||{});return n;};
	const N=[0,1,2,3,4,5].map(j=>mk("Tst Man"+j));startLine("own_h24","coke",0,0,N.slice(0,5));adopt24();const c=G.sc24.crews[0];if(!c.lookout)c.lookout=N[5];[c.hustler,...c.dealers,c.lookout].forEach(x=>{G.crewState[x]={st:"on the corner",until:1e9};});
	mk("Tst Lt");mk("Tst Cmd");mk("Tst Crown");mk("Tst Made");mk("Tst Capo");mk("Tst Hc");mk("Tst Mgr");mk("Tst Hit",{roles:["enforcer"]});mk("Tst Drv",{roles:["runner"]});mk("Tst Guard",{roles:["guard"]});mk("Tst Idle");
	G.sc24.lt.sla="Tst Lt";G.v43c.cmd["Los Angeles"]="Tst Cmd";G.b17r22.crown="Tst Crown";G.made=G.made||{};G.made["Tst Made"]=1;G.made["Tst Capo"]=1;G.v43c.capo=[{n:"Tst Capo",c:"California",d:0}];G.hc=G.hc||{};G.hc.Underboss="Tst Hc";
	G.v35.br.piz.mgr="Tst Mgr";const tr=G.own.find(o=>o.spec==="trow"&&o.dist==="sla");v87Fix(G);G.v87.gd[tr.id]={n:1,eq:1,w:["Tst Guard"]};window.TR=tr.id;});

console.log("1. nobody knows everything — every kind of person, each by where he stands");
r=await p.evaluate(()=>{const all=B139().length,inD=d=>B139().filter(x=>x[1].id===d).length,o={all,sla:inD("sla"),d2:inD(D2),k:{}};const c=G.sc24.crews[0];
	[["dealer",c.dealers[0]],["hustler",c.hustler],["lt","Tst Lt"],["cmd","Tst Cmd"],["crown","Tst Crown"],["made","Tst Made"],["capo","Tst Capo"],["hc","Tst Hc"],["mgr","Tst Mgr"],["hitman","Tst Hit"],["driver","Tst Drv"],["guard","Tst Guard"],["soldier","Tst Idle"]].forEach(([k,n])=>{const M=ken140(n),S=seat140(n);
		o.k[k]={kind:M.kind,n:M.b.length,max:KEN140[k].n,ds:[...new Set(M.b.map(id=>gBld87(id).dist))],kinds:[...new Set(M.b.map(id=>gBld87(id).k))],p:M.p,city:S.city,prov:S.prov,own:M.b[0]===S.own};});
	const L=lawyers42()[0];G.v42.law[L.id]={t:0,w:0,l:0,paid:0};const bb=W2.bribes[0];G.payroll=G.payroll||{};G.payroll[bb.id]=G.payroll[bb.id]==null?1:G.payroll[bb.id];
	o.law={kind:seat140(L.n).kind,n:ken140(L.n).b.length,tell:tellCop140(L.n),priv:ken140(L.n).priv};o.off={kind:seat140(bb.n).kind,n:ken140(bb.n).b.length};o.luis=seat140("Luis Virelli").kind;o.kinds=Object.keys(KEN140).length;
	o.every=Object.keys(o.k).every(k=>o.k[k].kind===k&&o.k[k].n<=o.k[k].max&&o.k[k].n<all);o.say={cmd:kenSay140("cmd"),law:kenSay140("lawyer"),made:kenSay140("made")};window.LAW=L.n;return o;});
T(r.all>=12&&r.every&&r.kinds>=36,`we stand in ${r.all} places; ${Object.keys(r.k).length} kinds of people asked (of ${r.kinds} in the table): each is read as his own kind and none of them knows all — ${Object.keys(r.k).map(k=>k+" "+r.k[k].n).join(" · ")}`);
T(r.k.lt.ds.length===1&&r.k.lt.ds[0]==="sla"&&r.k.lt.n===4&&r.k.cmd.n===5&&r.k.cmd.ds.length===2&&r.k.cmd.city==="Los Angeles"&&/in his city/.test(r.say.cmd),"a lieutenant knows 4 places of his district; a commander is a city: 5 places across its districts");
T(r.k.crown.n===6&&r.k.made.n===5&&r.k.capo.n===6&&r.k.capo.prov==="California"&&r.k.hc.n===8&&r.k.hc.n<r.all,"the City Crown 6 in his city · a made man 5 in his city · a capo 6 across his state · the High Command 8 wherever we stand — never all");
T(r.k.lt.p.includes("Tst Cmd")&&r.k.cmd.p.includes("Tst Lt")&&r.k.cmd.p.includes("Tst Crown")&&r.k.crown.p.includes("Tst Cmd")&&r.k.made.p.includes("Tst Capo")&&r.k.capo.p.includes("Tst Hc")&&r.k.hc.p.includes("Tst Capo"),"whose ways they know climbs one rung at a time: lieutenant → commander → crown; made man → capo → the High Command");
T(r.k.guard.n===1&&r.k.guard.own&&r.k.dealer.n===2&&r.k.dealer.own&&r.k.hitman.kinds.every(k=>k==="safe")&&r.k.driver.n===3&&r.k.soldier.n===1,"a guard knows only his door · a corner man 2 · a hitman one safe house · a driver the 3 stops of his run · a soldier one door");
T(r.k.mgr.n>=1&&r.k.mgr.n<=3&&r.k.mgr.kinds.every(k=>k==="front"),`a branch manager of a holding knows only the places of his branch (${r.k.mgr.n})`);
T(r.law.kind==="lawyer"&&r.law.n===0&&r.law.tell===0&&r.law.priv&&/shielded/.test(r.say.law)&&r.off.kind==="official"&&r.off.n===0&&r.luis==="","a lawyer on a retainer knows no place and is shielded: he never talks · an official on the payroll knows no place · Luis is nobody's to take");

console.log("2. whom a cartel can take, from which step, and the price");
r=await p.evaluate(()=>{const V=v138Fix(),day=Math.floor(G.t);V.fd={};V.pk={};const a=cands140("sinaloa",day).map(x=>x.n);
	["Tst Lt","Tst Cmd","Tst Made","Tst Capo","Tst Hc"].forEach(n=>{V.pk[n]={sinaloa:{d:day,kn:0}};});V.fd[TR]={sinaloa:{d:day,kn:0}};const C=cands140("sinaloa",day),st=n=>(C.find(x=>x.n===n)||{}).st||0;
	const h={st:3,role:"made"},h2={st:3,role:"lt"};return {a,st:{lt:st("Tst Lt"),cmd:st("Tst Cmd"),made:st("Tst Made"),capo:st("Tst Capo"),hc:st("Tst Hc"),guard:st("Tst Guard")},law:C.some(x=>x.n===LAW),luis:C.some(x=>x.n==="Luis Virelli"),
		rs:{lt:ransom140("Tst Lt"),cmd:ransom140("Tst Cmd"),hc:ransom140("Tst Hc"),dealer:ransom140(G.sc24.crews[0].dealers[0])},tm:tellCh139("Tst Made",h),tl:tellCh139("Tst Lt",h2)};});
T(r.a.length===0,"a cartel that knows nothing can take none of the ranks and no worker");
T(r.st.guard===4&&r.st.lt===5&&r.st.cmd===6&&r.st.made===6&&r.st.capo===7&&r.st.hc===7&&!r.law&&!r.luis,"once it knows their ways: a worker in a found place from step 4, a lieutenant 5, a commander and a made man 6, a capo and the High Command only in a war; never a lawyer, never Luis");
T(r.rs.dealer===25000&&r.rs.lt===60000&&r.rs.cmd===120000&&r.rs.hc===500000&&Math.abs(r.tm-r.tl/2)<.001,`the ransom follows the rank ($25,000 · $60,000 · $120,000 · $500,000); a sworn man talks half as easily (${Math.round(r.tm*100)} against ${Math.round(r.tl*100)} in 100)`);
await go("under","Street War");await p.evaluate(()=>who140());await p.waitForTimeout(300);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop.who140"),R=P?P.getBoundingClientRect():{},rows=P?P.querySelectorAll("tbody tr").length:0;const o={rows,in:P&&R.bottom<=innerHeight+1&&R.top>=-1,txt:P?P.textContent.slice(0,200):""};document.querySelector("#modal").classList.remove("on");return o;});
T(r.rows>=35&&r.in,`👥 WHO KNOWS WHAT: one table with ${r.rows} kinds of people, inside the view`);

console.log("3. one of ours is killed: a file that does not know us yet");
r=await p.evaluate(()=>{const c0=G.sc24.crews[0],n=c0.dealers[1],C0=openCases().length;G.alerts=[];kill138(n,"was killed by Florencia 13");const c=openCases().find(x=>x.tr140),T=c&&c.tr140,rows=c?caseRows(c):{};window.CID=c&&c.id;window.VIC=n;
	return {n,made:openCases().length-C0,kind:c&&c.kind,title:c&&c.title,ev:T&&T.ev,ind:T&&T.ind,i:T&&T.i,us:T&&T.us,rows,who:T&&T.who,al:G.alerts.some(a=>/A file is open/.test(a.title)),wit:c?c.ppl.map(per).filter(x=>x.role==="witness").length:0};});
T(r.made===1&&r.kind==="murder"&&r.ev==="kill"&&/The killing of/.test(r.title)&&r.al,"a man of ours is killed by a gang: a murder file opens — always");
T(r.i===0&&!r.us&&r.ind===0&&Object.keys(r.rows).length===1&&Object.values(r.rows)[0]===0,"it does not point at us: nothing moves the file, it cannot climb");
r=await p.evaluate(()=>{const c=caseOf(CID),T=c.tr140,d0=Math.floor(G.t),out={who:T.who};const sv=JSON.stringify(V140.link);V140.link.street=0;V140.link.why=0;V140.link.wit=0;V140.link.dirty=0;V140.link.heat=0;V140.link.ev=0;
	for(let i=1;i<=3;i++)tick140(d0+i);out.i=T.i;out.t0=T.L[0].t;out.ch0=linkCh140(c);for(let i=4;i<=20;i++)tick140(d0+i);out.still=T.i;V140.link.street=.35;out.ch=linkCh140(c);
	const ld=per(c.lead);G.payroll=G.payroll||{};const had=ld.bribe?G.payroll[ld.bribe]:null;if(ld.bribe){G.payroll[ld.bribe]=1;out.pay=linkCh140(c);if(had==null)delete G.payroll[ld.bribe];}c.stall=G.t+30;out.stall=linkCh140(c);c.stall=0;
	V140.link.street=.95;let d=d0+20;while(T.i<2&&d<d0+40){d++;tick140(d);}out.i2=T.i;out.t1=T.L[1].t;V140.link.why=.95;while(!T.us&&d<d0+60){d++;tick140(d);}Object.assign(V140.link,JSON.parse(sv));
	out.us=!!T.us;out.t2=T.L[2].t;out.w=c.ev[c.ev.length-1].w;out.rows=Object.values(caseRows(c)).filter(v=>v>0).length;out.al=G.alerts.some(a=>/The trail reached us/.test(a.title));out.prog=c.prog;return out;});
T(r.i===1&&r.who>=1&&r.who<=3&&/corner man/.test(r.t0),`who he was is found in ${r.who} day${r.who>1?"s":""}: "${r.t0}"`);
T(r.still===1&&r.ch0===0&&Math.abs(r.ch-.35)<.001&&(r.pay==null||Math.abs(r.pay-.175)<.001)&&r.stall===0,"where he worked is a chance a week (a man of the street 35 in 100; half with the lead on our payroll; none while the lead is paid off)");
T(r.i2===2&&/Bone 17/.test(r.t1)&&r.us&&/corners/.test(r.t2)&&r.w===12&&r.rows>0&&r.al,`then why — and only then the file opens towards us (evidence 12), the alert says so, and from that day it climbs: "${r.t2}"`);

console.log("4. a name on paper leads to us through the holding; a trail that finds nothing goes cold");
r=await p.evaluate(()=>{const d0=Math.floor(G.t)+100;G.t=d0;G.alerts=[];kill138("Tst Mgr","was killed by Florencia 13");const c=openCases().find(x=>x.tr140&&x.tr140.n==="Tst Mgr"),T=c.tr140,o={ind:T.ind,kd:T.kd};const sv=JSON.stringify(V140.link);
	for(let i=1;i<=3;i++)tick140(d0+i);o.ch1=linkCh140(c);V140.link.paper=.95;let d=d0+3;while(T.i<2&&d<d0+30){d++;tick140(d);}o.t1=T.L[1].t;V140.link.wit=0;V140.link.heat=0;V140.link.ev=0;V140.link.why=.2;const ld=per(c.lead),pay=onCasePayroll(ld);o.chWhy=linkCh140(c)*(pay?2:1);
	V140.link.why=1.9;while(!T.us&&d<d0+60){d++;tick140(d);}o.us=!!T.us;o.w=c.ev[c.ev.length-1].w;o.txt=c.ev[c.ev.length-1].txt;Object.assign(V140.link,JSON.parse(sv));
	/* cold */G.t=d0+200;kill138("Tst Idle","was killed by Florencia 13");const c2=openCases().find(x=>x.tr140&&x.tr140.n==="Tst Idle"),sv2=JSON.stringify(V140.link);V140.link.street=0;for(let i=1;i<=50;i++)tick140(d0+200+i);Object.assign(V140.link,JSON.parse(sv2));
	o.cold=!!c2.closed;o.why=c2.why;o.cus=c2.tr140.us;o.cev=c2.ev.filter(e=>e.w>0).length;return o;});
T(r.kd==="mgr"&&r.ind===1&&Math.abs(r.ch1-.7)<.2&&/On the books of Virelli Cultural Holdings/.test(r.t1),`a branch manager is a name on paper: found fast (about 70 in 100 a week) — "${r.t1}"`);
T(Math.abs(r.chWhy-.1)<.001&&r.us&&r.w===6&&/holding/.test(r.txt),"the reason behind a name on paper is found half as easily (10 in 100 a week), and the file that opens towards us is the weaker one (evidence 6)");
T(r.cold&&r.why==="the trail went cold"&&!r.cus&&r.cev===0,"a link not found in 45 days closes the file: the trail went cold, nothing on us");

console.log("5. hurt, a strike, a held man found, a supplier picked up; our own acts; every killing");
r=await p.evaluate(()=>{const o={},d0=Math.floor(G.t)+10;G.t=d0;const c0=G.sc24.crews[0],n=c0.dealers[2],sv=V140.hurt;const cnt=()=>openCases().filter(x=>x.tr140).length;
	V140.hurt=0;let a=cnt();hurt138(n,7);o.h0=cnt()-a;V140.hurt=1;a=cnt();hurt138(c0.dealers[3],7);o.h1=cnt()-a;o.hk=(openCases().find(x=>x.tr140&&x.tr140.ev==="hurt")||{}).kind;V140.hurt=sv;
	const m={id:"hx1",f:"f13",st:4,k:"strike",t:TR,dist:"sla"},fr=G.own.find(x=>x.k==="front")||{id:"piz1"};a=cnt();end138(m,"struck",d0);const cs=openCases().find(x=>x.tr140&&x.tr140.bid===TR);o.s1=cnt()-a;o.sInd=cs&&cs.tr140.ind;
	end138({id:"hx2",f:"f13",st:4,k:"strike",t:"piz1",dist:"sla"},"struck",d0);const cf=openCases().find(x=>x.tr140&&x.tr140.bid==="piz1");o.fInd=cf&&cf.tr140.ind;end138({id:"hx3",f:"f13",st:4,k:"strike",t:TR,dist:"sla"},"stopped",d0);o.sStop=cnt();
	/* a held man found */const W=v139Fix(),hn=c0.lookout;G.crewState[hn]={st:"held",until:1e9};W.hd[hn]={f:"sinaloa",d0:d0-2,talk:d0,due:d0+5,dist:"sla",st:3,role:"dealer",ransom:25000,roll:.9};const money0=clean()+G.dirty,svf=V140.found;V140.found=1;G.alerts=[];a=cnt();tick140(d0);V140.found=svf;
	o.held={gone:!W.hd[hn],st:crewStatus(hn),file:cnt()-a,paid:money0-(clean()+G.dirty),al:G.alerts.some(x=>/The police found/.test(x.title))};
	/* a supplier */G.v36=G.v36||{};G.v36.ord=G.v36.ord||[];G.v36.ord.push({id:"tx1",fac:"f13",side:"buy",prod:"coke",kg:1,m:2,miss:0});const r0=G.rel.f13;G.rel.f13=0;o.sup0=supCh140(G.v36.ord[G.v36.ord.length-1]);G.rel.f13=80;o.sup80=supCh140(G.v36.ord[G.v36.ord.length-1]);G.rel.f13=r0;
	const svs=JSON.stringify(V140.sup);V140.sup.ch=1;V140.sup.max=1;let d=d0;while(dateOf(d).d!==1)d++;a=cnt();tick140(d);Object.assign(V140.sup,JSON.parse(svs));const cu=openCases().find(x=>x.tr140&&x.tr140.ev==="sup");o.sup={file:cnt()-a,kind:cu&&cu.kind,org:cu&&cu.tr140.org};G.v36.ord.pop();
	/* our own acts */const tc=openCases().find(x=>x.tr140&&!x.tr140.us&&x.kind==="violent"),e0=tc.ev.length;const mine=case17Add("violent","A shootout of ours.",8,tc.dist,{wit:0});o.own={same:mine.id===tc.id,ev:tc.ev.length-e0,tr:!!(mine.tr140&&mine.tr140.act)};
	const mu=case17Add("murder","A hit on Some Rival.",6,"sla",{vict:"Some Rival",wit:1});o.mu={tr:!!mu.tr140,kd:mu.tr140&&mu.tr140.kd,rows:Object.values(caseRows(mu))[0]};const ma=case17Add("murder","A hit, and a man of ours was caught.",12,D2,{vict:"Other Rival",arrested:["Tst Hit"],wit:0});o.ma=!!ma.tr140;return o;});
T(r.h0===0&&r.h1===1&&r.hk==="violent","a man of ours hurt: the hospital reports the wound by chance (1 in 2) — then a violent-crime file with a trail");
T(r.s1===1&&r.sInd===0&&r.fInd===1,"a strike that came through opens a file on the building: a trap house leads straight to the street, a front leads to its holding first");
T(r.held.gone&&r.held.st==="idle"&&r.held.file===1&&r.held.paid===0&&r.held.al,"the police raid the house where a cartel holds one of ours: he is home without a ransom — and there is a file that asks why he was held");
T(r.sup.file===1&&r.sup.kind==="drug"&&/Florencia/.test(r.sup.org)&&r.sup80<r.sup0,`a man of an organisation we trade with is picked up (a month: ${Math.round(r.sup0*100)} in 100, ${Math.round(r.sup80*100)} when they are friends): a drug file that reaches us only if he names the other side`);
T(!r.own.same&&r.own.ev===0&&r.own.tr,"an act of ours never lands in a file that has not found us: it gets its own file — since v142 with a trail of its own");
T(r.mu.tr&&r.mu.kd==="rival"&&r.mu.rows===0&&!r.ma,"every killing is investigated first — also one we ordered; only with a man of ours arrested on the spot the file knows us from the first day");

console.log("6. the case page; a v139 save");
await p.evaluate(()=>{G.ui.c17=CID;});await go("fin","Cases");
r=await p.evaluate(()=>{const v=document.querySelector(".view.page.on"),S=v.querySelector(".lad15.tr140"),cells=S?[...S.querySelectorAll(":scope>div")].map(x=>x.querySelector("b").textContent):[],P=v.querySelector(".tr140p");
	const b=v.querySelector("[data-who140]");if(b)b.click();const pop=!!document.querySelector("#modal .pop.who140");document.querySelector("#modal").classList.remove("on");return {cells,p:P?P.textContent.slice(0,90):"",ii:!!(P&&P.querySelector(".ii")),pop,tut:/THE TRAIL/.test(TUTOR["fin|Cases"]||"")};});
T(r.cells.join("|")==="Who he was|Where he worked|Why he died|Us"&&r.ii&&r.pop&&r.tut,"Finances › Cases: 🧭 THE TRAIL on the file (who · where · why · us), its ⓘ, and 👥 WHO KNOWS WHAT opens the table");
r={over:await over()};T(r.over<=0,"the case page still fits the view");
await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v140;(g.cs17.cases||[]).forEach(c=>{delete c.tr140;});localStorage.setItem("gg_test_v139",JSON.stringify(g));});
r=await p.evaluate(()=>{let e="";try{G=upgrade(JSON.parse(localStorage.getItem("gg_test_v139")));localStorage.removeItem("gg_test_v139");const ss=storyShow;storyShow=function(){};for(let i=0;i<35;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}storyShow=ss;}catch(x){e=x.message;}document.querySelector("#modal").classList.remove("on");return {e,had:!!G.v140,cases:openCases().length,old:openCases().filter(c=>!c.tr140).every(c=>Object.keys(caseRows(c)).length>1)};});
T(!r.e&&r.old,"a v139 save (no v140, no trails) loads by itself: 35 days run, the old files move as before");
console.log(`\nv140: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
