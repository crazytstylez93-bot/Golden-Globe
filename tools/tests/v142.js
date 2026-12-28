// v142 (Session 82): the proof, the money on a file, the detective's moves; every kind on the trail. A file climbs on kinds of proof, not on
// weight: one witness alone stops at the detective. A raid needs a warrant, a wiretap comes last. Every file has a budget a month by its step
// and every move is paid from it. The lead is a person with a nature who plans a move with a date; we may answer it once. Drug, robbery,
// money and violent files of our own acts ask three things first, like a killing.   Run: node v142.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V142!=='undefined');await p.waitForTimeout(600);
await p.evaluate(()=>{G=newState("GG-t142");start();if(typeof V170!=="undefined")V170.reo.ch=0;/* v170: an old file reopened by new evidence is tested in v170.js */const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await p.waitForTimeout(500);
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
await p.evaluate(()=>{v130Fix().mig=1;G.cash=2e7;G.dirty=3e6;const V=v138Fix();V.next=1e9;V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;v139Fix().cn={sinaloa:1e9,gulf:1e9};
	window.mk=(n,o)=>{G.crew.push(n);G.recruits[n]=Object.assign({loy:70,src:"street",roles:["corner"],home:"sla"},o||{});return n;};
	window.ev=(c,txt,w,pk)=>{const e={id:"e"+(++C17().seq),txt,w,known:1,d:Math.floor(G.t),st:"open"};if(pk)e.pk=pk;c.ev.push(e);return e;};
	/* a file that already knows us, with nothing in it */
	window.file=(kind,dist,st)=>{TR140.on=1;let c;try{c=case17Add(kind,"A report was written.",0,dist||"sla",{wit:0,title:"Test "+kind+" "+(++window.NF)});}finally{TR140.on=0;}delete c.tr140;c.stage=st||0;c.prog=0;c.ppl.map(per).forEach(q=>{if(q&&q.role==="witness")q.st="gone";});return c;};window.NF=0;
	window.days=n=>{const ss=storyShow;storyShow=function(){};for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}storyShow=ss;document.querySelector("#modal").classList.remove("on");};});

console.log("1. the proof: a file climbs on kinds, not on weight");
r=await p.evaluate(()=>{const c=file("murder","sla",0),o={};const k=t=>pk142({txt:t},c);
	o.pk=[k("Camera footage from a liquor store."),k("Phone records of the crew."),k("A bank's suspicious activity report."),k("Recorded on the wiretap (a phone)."),k("Product was seized on a corner."),k("A neighbour reported shots.")];o.money=pk142({txt:"Something odd."},{kind:"money",ev:[]});
	o.none=miss142(c);const w=mkPerson(c,"witness",{star:1,w:18,dist:"sla"});o.held=held142(c).all;o.lead=miss142(c);c.stage=1;o.m1=miss142(c);
	/* a year of days: one star witness alone */
	for(let i=0;i<365;i++){w.since=Math.floor(G.t);cases17Daily(Math.floor(G.t)+i);}o.stage=c.stage;o.prog=Math.round(c.prog);
	ev(c,"Camera footage from the block.",8);o.m2=miss142(c);for(let i=0;i<40&&c.stage<2;i++){w.since=Math.floor(G.t);cases17Daily(Math.floor(G.t)+400+i);}o.stage2=c.stage;c.closed=1;return o;});
T(r.pk.join()==="pic,rec,pap,wire,phy,wit"&&r.money==="pap",`every piece is one of seven kinds: ${r.pk.join(", ")}; a money file reads paper`);
T(r.none.length===1&&/a lead/.test(r.none[0])&&r.held.join()==="wit"&&!r.lead.length,"an empty file needs a lead; one witness is a lead for a detective");
T(r.m1.length===2&&/one more kind/.test(r.m1[0])&&/not a person's word/.test(r.m1[1])&&r.stage===1&&r.prog<=96,`one star witness alone stops at the detective: after a year the file stands at step ${r.stage}, the paperwork at ${r.prog}`);
T(!r.m2.length&&r.stage2===2,"with camera footage next to the witness the file becomes a task force");
r=await p.evaluate(()=>{const c=file("drug","sla",1),o={};const rat=mkPerson(c,"rat",{w:15,dist:"sla"});o.h1=held142(c);o.m1=miss142(c);ev(c,"Product was seized.",8);o.h2=held142(c);o.m2=miss142(c);
	c.stage=2;o.m3=miss142(c);ev(c,"Bank papers.",10,"pap");ev(c,"Tiny.",1,"rec");o.kinds=Object.keys(kinds142(c));o.m4=miss142(c);
	c.stage=3;o.m5=miss142(c);c.mg142=1;o.m6=miss142(c);c.mg142=0;const c2=file("robbery","wat",2);o.m7=miss142(c);c2.closed=1;c.stage=4;o.m8=miss142(c);c.closed=1;return o;});
T(r.h1.all.join()==="ins"&&!r.h1.backed.length&&r.m1.some(x=>/not a person's word/.test(x))&&r.h2.backed.includes("ins")&&!r.m2.length,"an insider's word counts only when something that is not a person backs it");
T(r.m3.length===1&&/one more kind/.test(r.m3[0])&&!r.m4.length&&!r.kinds.includes("rec"),"a grand jury needs three kinds, one physical or paper and a voice; a piece too light to matter is no kind");
T(r.m5.length===1&&/a second act/.test(r.m5[0])&&!r.m6.length&&!r.m7.length&&!r.m8.length,"RICO needs proof of the organisation and a second act: a merged file or another file at the task-force step");
r=await p.evaluate(()=>{buyBuilding("tapt","sla");G.own.forEach(x=>{x.ready=0;});const B=G.own.find(x=>x.spec==="tapt"),c=file("drug","sla",2),o={};c.o42=B.id;c.rd42=-1000;ev(c,"Product was seized.",8);fund142(c,1);o.f0=c.f142;
	const rc=V42.raidCh,tc=V42.tapCh;V42.raidCh=1000;V42.tapCh=1000;const day=Math.floor(G.t),n0=G.v42.raid.length;
	o.w1=warrant142(c);raidPlan42(day);o.r1=G.v42.raid.length-n0;ev(c,"Camera footage.",8);o.w2=warrant142(c);raidPlan42(day);law142(day);o.r2=G.v42.raid.length-n0;o.f1=c.f142;document.querySelector("#modal").classList.remove("on");
	const t0=G.v42.tap.length;o.t1=tapOk142(c);tapDaily42(day);o.tap1=G.v42.tap.length-t0;c.ever142={cams:1,lab:1,phones:1};o.t2=tapOk142(c);c.f142=70000;o.t3=tapOk142(c);tapDaily42(day);law142(day);o.tap2=G.v42.tap.length-t0;o.f2=c.f142;o.wire=Object.keys(kinds142(c)).includes("wire");law142(day+29);o.on29=G.v42.tap[0].st;law142(day+30);o.off30=G.v42.tap[0].st;
	V42.raidCh=rc;V42.tapCh=tc;G.v42.raid.length=0;G.v42.tap.length=0;c.closed=1;document.querySelector("#modal").classList.remove("on");return o;});
T(!r.w1&&r.r1===0&&r.w2&&r.r2===1&&r.f0-r.f1===12000,`a raid needs a warrant: none on one kind of proof, one on two — and it costs the file $12,000 (${r.f0} → ${r.f1})`);
T(!r.t1&&r.tap1===0&&!r.t2&&r.t3&&r.tap2===1&&r.f2===10000&&r.wire&&r.on29==="on"&&r.off30==="off","a wiretap comes only after three ordinary ways were tried and with $60,000 on the file; a running tap is the wire, and its order runs out after 30 days");

console.log("2. the money on a file");
r=await p.evaluate(()=>{const c=file("drug","wat",0),o={law:invLaw()};c.att=0;o.g=[0,1,2,3,4].map(s=>{c.stage=s;return grant142(c);});c.stage=1;c.att=50;o.att=grant142(c);c.att=0;const d=mkPerson(c,"witness",{dist:"wat"});d.st="dead";o.hot=grant142(c);d.st="gone";
	const L=per(c.lead),b=W2.bribes[0];L.bribe=b.id;G.payroll=G.payroll||{};const had=G.payroll[b.id];G.payroll[b.id]=G.payroll[b.id]||{since:0};o.pay=grant142(c);o.law2=invLaw();if(had==null)delete G.payroll[b.id];L.bribe="";
	c.f142=3000;let day=Math.floor(G.t)+1;while(dateOf(day).d!==1)day++;c.n142={a:"cams",d0:day,due:day+50,kn:1,ans:0,m:1};const t=G.t;G.t=day;tick142(day);G.t=t;o.first=c.f142;
	c.f142=0;c.n142=null;o.row=caseRows(c)["No money left on the file this month"];let nd=Math.floor(G.t)+3;while(dateOf(nd).d===1)nd++;o.np=(tick142(nd),c.n142);c.closed=1;return o;});
T(r.law===0&&r.g.join()==="1500,8000,40000,120000,300000",`a file's budget a month by its step: ${r.g.join(", ")}`);
T(r.att===12000&&r.hot===12000&&r.pay<=4000&&r.pay>=2000,`more with attention (${r.att} at 50) and with a dead person in it (${r.hot}); half and less with the lead on our payroll (${r.pay})`);
T(r.first===9500&&r.row===-.15&&!r.np,`on the 1st half of what is left carries over (${r.first}); a file without money waits and loses ground`);

console.log("3. the detective");
r=await p.evaluate(()=>{const o={},c=file("murder","sla",1),L=per(c.lead);ev(c,"A casing.",8);fund142(c,1);o.tr=trait142(L);o.same=trait142({name:L.name,known:{}})===o.tr;o.all=Object.keys(TRAIT142);
	const hb=W2.bribes.find(b=>b.honest);o.clean=hb?trait142({name:"X",bribe:hb.id,known:{}}):"clean";
	const S0=strip142(c);o.unknown=/We do not know this one yet/.test(S0);L.known.home=1;const S1=strip142(c);o.known=S1.includes(TRAIT142[o.tr].say.slice(0,20));
	const tw=V142.trait;V142.trait=[["clean",1]];o.cCh=bribeChance17(L);V142.trait=[["greedy",1]];const gCh=bribeChance17(L),gP=bribeCost17(L);V142.trait=[["lazy",1]];o.dCh=+(gCh-bribeChance17(L)).toFixed(2);o.dP=+(gP/bribeCost17(L)).toFixed(2);
	/* the pace by the step */
	const day=Math.floor(G.t);c.stage=1;plan142(c,day);o.gap1=c.n142.due-day;o.a1=c.n142.a;c.n142=null;c.stage=4;c.f142=1e6;plan142(c,day);o.gap4=c.n142.due-day;c.n142=null;c.stage=0;c.f142=1500;o.e0=elig142(c);c.f142=500;o.none=plan142(c,day);V142.trait=tw;
	c.stage=1;c.f142=8000;window.C3=c.id;return o;});
T(r.all.length===5&&r.all.includes(r.tr)&&r.same&&r.clean==="clean",`every lead has a nature (this one: ${r.tr}); the same name is the same detective; an official who refuses money is clean`);
T(r.unknown&&r.known,"we do not know it until the lead is scouted");
T(r.cCh===.05&&r.dCh===.15&&r.dP>=.85&&r.dP<=.9,`a clean lead does not take money (${r.cCh}); a greedy one takes it sooner (+${r.dCh}) and cheaper (×${r.dP}) than a lazy one`);
T(r.gap1>=17&&r.gap1<=26&&r.gap4>=6&&r.gap4<=9&&r.e0.join()==="canvass,cams"&&r.none===null,`a lazy detective moves in ${r.gap1} days, at RICO in ${r.gap4}; a patrol report can only knock on doors and pull cameras; without money nothing is planned`);
r=await p.evaluate(()=>{const o={},c=caseOf(C3),day=Math.floor(G.t),tw=V142.trait;V142.trait=[["lazy",1]];G.alerts&&(window.A0=G.alerts.length);
	c.n142={a:"cams",d0:day,due:day+6,kn:0,ans:0,m:1};const S0=strip142(c);o.hid=/Something is planned/.test(S0)&&/data-fo142/.test(S0)&&!/Pulling the cameras/.test(S0);
	const m0=G.dirty+clean();answer142(c.id);o.blind=c.n142.ans;find142(c.id);o.paid=m0-(G.dirty+clean());const S1=strip142(c);o.seen=/Pulling the cameras/.test(S1)&&/data-an142/.test(S1);o.ch0=+ch142(c,c.n142).toFixed(3);
	const D=DEAL72.find(x=>x[0]==="[data-an142]"),bt=document.createElement("button");bt.dataset.an142=c.id;const sh=D[1](bt);o.deal=sh&&sh.pay===4000&&sh.title==="Wipe the recordings";
	const m1=G.dirty+clean();answer142(c.id);o.cost=m1-(G.dirty+clean());o.ch1=+ch142(c,c.n142).toFixed(3);answer142(c.id);o.once=m1-(G.dirty+clean());
	/* it lands: a day it fails, then a day it works */
	const roll=d=>frac(G.seed,"land142",c.id,"cams",d);let dF=day;while(!(roll(dF)>=o.ch1&&frac(G.seed,"back142",c.id,"cams",dF)>=V142.back))dF++;const n0=c.ev.length,f0=c.f142;land142(c,dF);o.fail=c.ev.length===n0&&f0-c.f142===1500&&c.done142[0].ok===0&&c.done142[0].ans===1&&c.n142===null;
	c.tried142.cams=0;c.n142={a:"cams",d0:day,due:day+6,kn:1,ans:0,m:1};let dS=day;while(!(roll(dS)<o.ch0))dS++;const a0=c.att;land142(c,dS);const e=c.ev[c.ev.length-1];o.hit=e.pk==="pic"&&e.w===8&&e.known===1&&c.done142[0].ok===1&&c.att-a0===2&&c.tried142.cams===1&&!elig142(c).includes("cams");
	/* a new act in the same file: new places to look */
	const c2=case17Add("murder","Another shot was fired at the same corner.",5,"sla",{vict:c.vict,title:c.title});o.same=c2===c;o.again=elig142(c).includes("cams");
	/* the lab needs a badge */
	c.n142={a:"lab",d0:day,due:day+6,kn:1,ans:0,m:1};const hu=headsUp42({dist:"sla"}),S2=strip142(c);o.lab=hu||(/class="buy r[^"]*" data-an142/.test(S2)&&(answer142(c.id),c.n142.ans===0));c.n142=null;V142.trait=tw;return o;});
T(r.hid&&r.blind===0&&r.paid===3000&&r.seen,"with nobody near the file we see only that something is planned; FIND OUT ($3,000) names the move, and only then can it be answered");
T(r.deal&&r.cost===4000&&r.ch0===.36&&r.ch1===.18&&r.once===4000,`the answer goes through the deal sheet and works once: wipe the recordings takes the cameras from ${r.ch0} to ${r.ch1}`);
T(r.fail&&r.hit,"the move is paid from the file whatever comes of it; when it works the file holds pictures, attention +2, and that way is used up");
T(r.same&&r.again&&r.lab,"a new act of ours in the same file gives them new places to look; the evidence room needs a badge on our payroll");
r=await p.evaluate(()=>{const o={},c=caseOf(C3),day=Math.floor(G.t),tw=V142.trait;V142.trait=[["cowboy",1]];mk("Weak Willy",{loy:5});mk("Loyal Lou",{loy:95});mk("Far Fred",{loy:1,home:"wat"});
	c.f142=50000;o.who=turnWho142(c);c.n142={a:"turn",d0:day,due:day,kn:1,ans:0,m:1};o.ch=+ch142(c,c.n142).toFixed(2);let d=day;while(!(frac(G.seed,"land142",c.id,"turn",d)<ch142(c,c.n142)))d++;land142(c,d);const rat=c.ppl.map(per).find(q=>q&&q.crew==="Weak Willy");o.rat=!!rat&&rat.role==="rat";o.ins=held142(c).all.includes("ins");o.next=turnWho142(c);
	/* a cowboy's piece is easier to get thrown out */
	c.n142={a:"lab",d0:day,due:day,kn:1,ans:0,m:1};c.f142=20000;d=day;while(!(frac(G.seed,"land142",c.id,"lab",d)<ch142(c,c.n142)))d++;land142(c,d);const e=c.ev[c.ev.length-1];o.cw=e.cw===1&&e.pk==="phy";
	const Lw=lawyers42()[0];G.v42.law[Lw.id]={t:day,w:0,l:0,paid:0};c.law42=Lw.id;const s1=suppCh42(c);e.cw=0;o.toss=s1-suppCh42(c);e.cw=1;delete G.v42.law[Lw.id];c.law42="";V142.trait=tw;return o;});
T(r.who==="Weak Willy"&&r.rat&&r.ins&&r.next==="Loyal Lou",`leaning on a man of ours picks the weakest in the district (${r.who}, ${r.ch}); he becomes an insider in the file`);
T(r.cw&&r.toss===20,"what a cowboy finds is easier for our lawyer to get thrown out (+20 on the motion)");
r=await p.evaluate(()=>{const o={},c=file("drug","wat",1),tw=V142.trait;V142.trait=[["lazy",1]];ev(c,"Product was seized.",8);const d0=Math.floor(G.t);days(70);V142.trait=tw;o.f=c.f142;o.done=(c.done142||[]).length;o.n=!!c.n142;o.spent=(c.done142||[]).every(x=>ACT142[x.a].st<=1&&ACT142[x.a].k.includes("drug"));o.fg=c.fg142;c.closed=1;return o;});
T(r.done>=2&&r.spent&&r.fg>0,`70 days run: the detective made ${r.done} moves on a drug file, all of them ways a detective has`);

console.log("4. every kind on the trail");
r=await p.evaluate(()=>{const o={};openCases().forEach(c=>{c.closed=1;});const c=case17Add("drug","Product was seized on a corner.",8,"ing",{});o.tr=c.tr140&&[c.tr140.ev,c.tr140.act,c.tr140.own,c.tr140.ind].join();o.rows=Object.keys(caseRows(c)).join();o.on=on142(c);o.strip=strip142(c);o.q=LK140.drug.join("|");
	c.tr140.i=2;const p0=linkCh140(c);const c2=case17Add("drug","More product was seized.",6,"ing",{});o.same=c2===c;o.more=c.tr140.more;o.up=+(linkCh140(c)-p0).toFixed(2);o.html=/What it is/.test(trailStrip140(c));
	const a=case17Add("drug","Product: Slim was picked up.",8,"wat",{arrested:[mk("Slim Test",{home:"wat"})]});o.arr=a.tr140&&a.tr140.who===0&&a.tr140.n==="Slim Test";a.tr140.i=1;o.arrCh=linkCh140(a);o.arrTxt=linkTxt140(a,1);
	const m=case17Add("money","Deposits just under $10,000.",8,"sla",{});o.money=m.tr140&&m.tr140.ind===1&&/account belongs to/.test(linkTxt140(m,1));
	const rb=case17Add("robbery","A jeweller was robbed.",8,"sla",{}),vi=case17Add("violent","A shop was burned.",8,"sla",{});o.rv=[rb.tr140&&rb.tr140.ev,vi.tr140&&vi.tr140.ev].join();
	const k=case17Add("murder","A man was found dead.",0,"sla",{vict:"Tom Test"});o.kill=k.tr140&&k.tr140.ev==="kill"&&!k.tr140.act;
	const h=trail140("hurt",{n:"Loyal Lou",kind:"dealer",dist:"sla"});o.hurt=h&&h.tr140.ev==="hurt"&&!h.tr140.act;
	/* once a file of that kind in that district knows us, the next one knows us at once */
	c.tr140.us=Math.floor(G.t);c.tr140.i=3;c.open-=130;const n=case17Add("drug","A third seizure.",8,"ing",{});o.known=n!==c&&!n.tr140&&on142(n);o.g=!case17Add("general","Old.",5,"sla",{}).tr140;window.CM=m.id;return o;});
T(r.tr==="drug,1,1,0"&&r.rows==="The trail has not reached us"&&!r.on&&r.strip===""&&r.html,`a drug file of our own act does not know us: it asks ${r.q}`);
T(r.same&&r.more===1&&r.up===.16,`a second seizure there lands in the same file and makes the last link likelier (+${r.up})`);
T(r.arr&&r.arrCh===.7&&/Slim Test/.test(r.arrTxt),`with a man of ours arrested they have the first answer at once and the second soon (${r.arrCh} a week)`);
T(r.money&&r.rv==="rob,viol"&&r.kill&&r.hurt&&r.g,"money files lead to the holding first; robbery and violent files are on the trail; killings and what is done to us are as in v140; the old file is left alone");
T(r.known,"once a file of that kind in that district knows us, the next one knows us from the first day");
r=await p.evaluate(()=>{const o={},c=caseOf(CM),tw=V142.trait;V142.trait=[["lazy",1]];let n=0;while(!c.tr140.us&&!c.closed&&n<200){days(1);n++;if(c.closed&&!c.tr140.us){delete c.closed;c.tr140.last=Math.floor(G.t);}}o.us=!!c.tr140.us;o.n=n;o.pap=c.ev.some(e=>pk142(e,c)==="pap"&&/holding/.test(e.txt));days(1);c.stage=1;c.np142=0;days(2);o.on=on142(c);o.f=c.f142;o.plan=!!c.n142||(c.done142||[]).length>0;V142.trait=tw;window.CM2=c.id;return o;});
T(r.us&&r.pap&&r.on&&r.f>0&&r.plan,`the trail reaches us after ${r.n} days: the file holds paper, gets its budget and the detective plans a move`);

console.log("5. the page");
await p.evaluate(()=>{const c=caseOf(CM2);G.ui.c17=c.id;c.stage=1;ev(c,"A bank's report.",8);});
await go("fin","Cases");
r=await p.evaluate(()=>{const v=document.querySelector(".view.page.on"),S=v.querySelector(".st142");return {st:!!S,chips:S?S.querySelectorAll(".pk142").length:0,on:S?S.querySelectorAll(".pk142.on").length:0,need:S?(S.querySelector(".pf142n")||{textContent:""}).textContent:"",cards:S?S.querySelectorAll(".dt142 .card").length:0,ii:!!(S&&S.querySelector(".ii")),box:[...v.querySelectorAll("[data-b78]")].map(x=>x.textContent.trim()).filter(t=>/THE PROOF/.test(t)).length,pki:v.querySelectorAll(".pki142").length,tut:/THE PROOF/.test(TUTOR["fin|Cases"]||"")};});
T(r.st&&r.chips===7&&r.on>=1&&r.cards===3&&r.ii&&r.tut,`the file shows the seven kinds (${r.on} held), the detective, the next move and what was tried`);
T(/To become a task force they still need|They hold what a task force needs/.test(r.need)&&r.pki>=1,`it names what the next step needs: "${r.need.trim().slice(0,90)}"`);
r={over:await over()};T(r.over<=0,"the page still fits the view");
await p.evaluate(()=>ways142());await p.waitForTimeout(350);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop"),R=P?P.getBoundingClientRect():{},tb=P?P.querySelectorAll("table"):[];return {pop:!!P,tabs:tb.length,steps:tb[0]?[...tb[0].rows].filter(x=>x.querySelector("td")).length:0,moves:tb[1]?[...tb[1].rows].filter(x=>x.querySelector("td")).length:0,inView:R.top>=0&&R.bottom<=innerHeight+1&&R.left>=0&&R.right<=innerWidth+1,txt:P?P.textContent.slice(0,60):""};});
T(r.pop&&r.tabs===2&&r.steps===5&&r.moves===10&&r.inView,"HOW A FILE CLIMBS opens: five steps with their need, budget and pace; eight moves, the raid and the wiretap with our answer");
await shut();

console.log("6. a v141 save");
r=await p.evaluate(()=>{let e="";const o={};try{const g=JSON.parse(JSON.stringify(G));g.cs17.cases.forEach(c=>{["f142","fg142","fs142","n142","np142","tried142","ever142","done142","mg142"].forEach(k=>delete c[k]);c.ev.forEach(x=>{delete x.pk;delete x.a142;delete x.cw;});if(c.tr140&&c.tr140.act)delete c.tr140;});G=upgrade(g);
	const c=caseOf(CM2);o.before=c.f142==null&&!c.ev.some(x=>x.pk);days(35);o.f=c.f142!=null;o.kinds=Object.keys(kinds142(c)).length;o.open=openCases().length;}catch(x){e=x.message;}document.querySelector("#modal").classList.remove("on");o.e=e;return o;});
T(!r.e&&r.before&&r.f&&r.kinds>=1,`a save from before loads by itself: its files get their kinds (${r.kinds}) and a budget, and 35 days run`);
console.log(`\nv142: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
