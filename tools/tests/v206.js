// v206 (Session 114): the bridge — a legal title in a police file ties its seat to the file, step by step, by position.
// 1. No state in a new game; the legal seats of a person (manager, head, co-founder, staff); a seat outside the holdings is none; Luis none.
// 2. A file that has not found us makes no thread; one that has: NOTICED, one alert, a line in the file; staff is written down without an alert.
// 3. The title alone never passes NOTICED: TIED waits for proof, UP for the task force and a second kind of proof.
// 4. What moves the weekly chance: La Cattedrale, washed money, a lawyer, the Paper Trail, leaving the seat.
// 5. LOOKED AT: a manager's one building washes half as much, a head's whole branch.
// 6. TIED: proof in the file on those buildings (frozen at the grand jury); the holdings' piece rises, capped a person.
// 7. By position: a manager stops at TIED, staff at NOTICED; a head goes UP and the whole holding washes a quarter less.
// 8. A ROGUE EMPLOYEE: $40,000, once a seat, back to NOTICED, rests 90 days; too late once tied.
// 9. OFF THE PAPER: the seat is empty; in time ×0.4, late ×0.7, a cover-up ×1.3 and attention.
// 10. The clock: a week brings the step; a closed file ends the thread and the wash returns.
// 11. One person, every step: never more than the cap on the holdings' piece.
// 12. The screens: the strip in the file (four steps, two buttons, nothing under 12 px), the mark on the job card, the warning on GIVE A JOB.
// 13. A saved game keeps its threads; an older save loads; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
const shut=()=>p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;});
await p.goto(URL);await start();
console.log("seed "+await p.evaluate(()=>G.seed));
// 1
let r=await p.evaluate(()=>{const o={st:G.v206===undefined};v130Fix().mig=1;G.t+=2;G.cash=5e6;G.dirty=5e5;
 const L=CONTACTS.map(c=>c[0]).filter(x=>!G.crew.includes(x)&&!G.fam22.p[x]&&orgOf32(x)==="neutral").slice(0,5);L.forEach(n=>join50(n));window.P=L;const [A,B,C,D]=L;
 const B0=G.v35.br;B0.piz=B0.piz||{};B0.cuts=B0.cuts||{};window.KEEP={ph:B0.piz.head,pm:B0.piz.mgr,ch:B0.cuts.head};
 B0.piz.head=A;B0.piz.mgr=B;G.v35.hd.vch.f=[C,""];B0.trow={head:D,mgr:D};
 o.A=seats206(A).map(s=>s.key).join();o.B=seats206(B).map(s=>s.key).join();o.C=seats206(C).map(s=>s.key).join();o.D=seats206(D).length;o.L=seats206("Luis Virelli").length;
 o.bA=blds206("hb","piz").join();o.bB=blds206("mg","piz").join();o.bC=blds206("cf","vch").length;o.both=both206(A).length;delete B0.trow;return o;});
T(r.st,"a new game carries v206 state");T(r.A==="hb:piz"&&r.B==="mg:piz"&&r.C==="cf:vch"&&r.D===0&&r.L===0,"the legal seats: "+JSON.stringify(r));
T(r.bA==="home:piz1,home:piz2"&&r.bB==="home:piz1"&&r.bC>=3&&r.both===1,"what a seat reaches: "+JSON.stringify([r.bA,r.bB,r.bC,r.both]));
// 2
r=await p.evaluate(()=>{const o={},[A,B,C,D]=window.P;const c=case17Add("drug","A corner sale seen by a patrol",5,"sla");window.CID=c.id;c.team=[A,B];c.tr140={us:0};
 const a0=G.alerts.length;scan206(Math.floor(G.t));o.none=Object.keys(v206Fix().th).length;delete c.tr140;o.on=on142(c);scan206(Math.floor(G.t));
 const TH=Object.values(G.v206.th);o.n=TH.length;o.st=TH.every(t=>t.st===0);o.al=G.alerts.slice(a0).filter(a=>/stands in a file/.test(a.title)).length;
 o.log=C17().log.filter(l=>l.c===c.id&&/writes down where/.test(l.x)).length;scan206(Math.floor(G.t));o.again=Object.keys(G.v206.th).length;
 const own=G.own[0];G.staff[own.id]=(G.staff[own.id]||[]).concat([D]);o.stf=seats206(D).length;return o;});
T(r.none===0&&r.on,"a file that has not found us made a thread: "+r.none);T(r.n===2&&r.st&&r.al===2&&r.log===2&&r.again===2,"NOTICED: "+JSON.stringify(r));T(r.stf===0,"a hand in a street house is no legal seat: "+r.stf);
// 3
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),[A]=window.P,t=G.v206.th[c.id+"|"+A+"|hb:piz"];window.TA=t.id;const ev=c.ev;
 o.n0=need206(t,c);t.st=1;c.ev=[];o.n1=need206(t,c);c.ev=ev;o.n1b=need206(t,c);t.st=2;o.n2=need206(t,c);c.stage=2;o.n2b=need206(t,c);
 c.ev.push({id:"eT1",txt:"A photo of the hand-off from a camera",w:6,known:1,d:1,st:"open"});o.pr=proof206(c);o.n2c=need206(t,c);c.stage=0;t.st=0;return o;});
T(r.n0===""&&r.n1==="proof in the file"&&r.n1b==="","TIED waits for proof: "+JSON.stringify(r));T(r.n2==="the task force"&&r.n2b==="a second kind of proof"&&r.n2c===""&&r.pr.length>=2,"UP waits for the task force and a second kind: "+JSON.stringify(r));
// 4
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),t=G.v206.th[window.TA],sp=spread170(),base=V206.ch[0]*(1-sp*V206.paper);const near=(a,b)=>Math.abs(a-b)<.012;
 o.sp=sp;o.p0=near(ch206(t,c).p,base);G.made[t.n]=1;o.catt=near(ch206(t,c).p,base*1.5);delete G.made[t.n];G.v50.gr=G.v50.gr||{};
 c.law42="x";o.law=near(ch206(t,c).p,base*.7);c.law42="";t.left=1;t.leftSt=0;o.left=near(ch206(t,c).p,base*.4);t.leftSt=1;o.late=near(ch206(t,c).p,base*.7);t.cover=1;o.cov=near(ch206(t,c).p,base*1.3);delete t.left;delete t.leftSt;delete t.cover;
 o.rows=ch206(t,c).rows.map(x=>x[0]).join("|");return o;});
T(r.p0&&r.catt&&r.law&&r.left&&r.late&&r.cov&&/Paper Trail/.test(r.rows),"the weekly chance: "+JSON.stringify(r));
// 5
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),[A,B]=window.P,day=Math.floor(G.t);const S=SPECS.filter(s=>s.k==="front"&&s.rev>0&&H35[0].specs.includes(s.id)/* v287: two branches of one holding */&&hold140(s.id)&&!legal22().some(c=>c.spec===s.id)).slice(0,2);o.specs=S.map(s=>s.id);
 const buy=s=>{const n0=G.own.length;buyBuilding(s,"sla");const x=G.own[G.own.length-1];if(G.own.length>n0){x.ready=0;return x;}const y={id:"t206_"+s+G.own.length,spec:s,k:"front",dist:"sla",name:"Test "+s,ready:0,ic:"🏪"};G.own.push(y);return y;};
 const a1=buy(S[0].id),a2=buy(S[0].id),b1=buy(S[1].id);window.O=[a1.id,a2.id,b1.id];const BR=G.v35.br;BR[S[0].id]={head:A,mgr:B};BR.piz.head=window.KEEP.ph||"";BR.piz.mgr=window.KEEP.pm||"";
 G.v206.th={};G.v206.rev++;scan206(day);const tA=Object.values(G.v206.th).find(t=>t.n===A&&t.k==="hb"),tB=Object.values(G.v206.th).find(t=>t.n===B&&t.k==="mg");window.TA=tA.id;window.TB=tB.id;
 o.c0=[launderCap(a1),launderCap(a2),launderCap(b1)];const a0=G.alerts.length;step206(tB,c,day);o.cB=[launderCap(a1),launderCap(a2),launderCap(b1)];step206(tA,c,day);o.cA=[launderCap(a1),launderCap(a2),launderCap(b1)];
 o.al=G.alerts.slice(a0).filter(a=>/LOOKED AT/.test(a.title)).length;return o;});
T(r.c0[0]>0&&r.cB[0]===Math.round(r.c0[0]/2)&&r.cB[1]===r.c0[1]&&r.cB[2]===r.c0[2],"a manager's one building washes half: "+JSON.stringify(r));T(r.cA[1]===Math.round(r.c0[1]/2)&&r.cA[2]===r.c0[2]&&r.al===2,"a head's whole branch washes half: "+JSON.stringify(r.cA));
// 6
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),tA=G.v206.th[window.TA],tB=G.v206.th[window.TB],day=Math.floor(G.t),k0=v170Fix().k[2],sp=spread170();
 step206(tB,c,day);const eB=c.ev.filter(e=>e.br206===tB.id);o.eB=eB.map(e=>e.o42).join()===window.O[0];o.pk=eB.every(e=>e.pk==="pap"&&e.w===V206.ev);o.dB=+(G.v170.k[2]-k0).toFixed(2);o.wantB=+(V206.pic.mg*(1-sp)).toFixed(2);
 step206(tA,c,day);o.eA=c.ev.filter(e=>e.br206===tA.id).map(e=>e.o42).sort().join()===window.O.slice(0,2).sort().join();o.prov=proven42(c).includes(window.O[0]);
 const own=G.own.find(x=>x.id===window.O[0]);o.f0=frozen42(own);c.stage=3;o.f3=frozen42(own);c.stage=0;o.per=G.v206.per[tB.n]<=V206.cap.mg&&G.v206.per[tA.n]<=V206.cap.hb;o.self=proof206(c).includes("pap");return o;});
T(r.eB&&r.pk&&r.eA&&r.prov,"TIED puts the seat's buildings into the file: "+JSON.stringify(r));T(r.f0===false&&r.f3==="frozen","frozen only at the grand jury: "+r.f0+" "+r.f3);T(Math.abs(r.dB-r.wantB)<.02&&r.per,"the holdings' piece: +"+r.dB+" (want "+r.wantB+")");
// 7
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),tA=G.v206.th[window.TA],tB=G.v206.th[window.TB];const ch=V206.ch;V206.ch=[1,1,1];c.stage=2;const d0=Math.floor(G.t);const fr0=frac;frac=function(a,b){return b==="br206"?0:fr0.apply(this,arguments);};/* the weekly roll is fixed (Session 114) */
 for(let i=1;i<=21;i++){G.v206.last=-1;tick206(tA.d0+i);}o.B=tB.st;o.A=tA.st;V206.ch=ch;frac=fr0;const b1=G.own.find(x=>x.id===window.O[2]),S=SPECS.find(s=>s.id===b1.spec);o.up=launderCap(b1);o.full=mon238(shops238(b1.spec).find(y=>y.id===b1.id)).rev;/* v238: the cap follows the sales of the place */o.per=G.v206.per[tA.n];c.stage=0;G.v206.last=d0;return o;});
T(r.B===2&&r.A===3,"a manager stops at TIED, a head goes UP: "+r.B+" "+r.A);T(Math.abs(r.up-r.full*.75)<=2&&r.per<=10,"the whole holding washes a quarter less; the cap holds: "+JSON.stringify(r));
// 8
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),[A,B,C]=window.P,day=Math.floor(G.t);c.team.push(C);scan206(day);const t=Object.values(G.v206.th).find(x=>x.n===C);window.TC=t.id;
 o.tied=rogueSt206(G.v206.th[window.TB]);step206(t,c,day);const m0=clean()+G.dirty;o.ok=rogue206(t.id);o.m=m0-(clean()+G.dirty);o.st=t.st;o.hold=t.hold-day;o.again=rogueSt206(t);
 G.v206.last=-1;const ch=V206.ch;V206.ch=[1,1,1];for(let i=1;i<=28;i++){G.v206.last=-1;tick206(t.d0+i);}V206.ch=ch;o.rest=t.st;G.v206.last=day;const d=G.dirty,k=G.cash;G.dirty=0;G.cash=0;o.poor=typeof rogueSt206(t);G.dirty=d;G.cash=k;return o;});
T(/Too late/.test(r.tied)&&r.ok&&r.m===40000&&r.st===0&&r.hold===90&&/Said once/.test(r.again)&&r.rest===0,"a rogue employee: "+JSON.stringify(r));
// 9
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),[A,B,C]=window.P,t=G.v206.th[window.TC],tB=G.v206.th[window.TB];const l0=trustOf32(C);o.ok=leave206(t.id);o.f=G.v35.hd.vch.f.includes(C);o.left=t.left!=null&&t.leftSt===0&&!t.cover;o.loy=l0-trustOf32(C);o.again=leaveSt206(t);
 const cv=V206.cover,a0=c.att;V206.cover=1;leave206(tB.id);V206.cover=cv;o.mgr=Object.values(G.v35.br).some(b=>b&&b.mgr===B);o.cov=tB.cover===1;o.att=+(c.att-a0).toFixed(1);o.row=ch206(tB,c).rows.map(x=>x[0]).join("|");return o;});
T(r.ok&&!r.f&&r.left&&r.loy===3&&/Already gone/.test(r.again),"off the paper in time: "+JSON.stringify(r));T(!r.mgr&&r.cov&&r.att===5&&/cover-up/.test(r.row),"off the paper late reads as a cover-up: "+JSON.stringify(r));
// 12 (before the file closes)
await p.evaluate(()=>{manage("fin","Cases");});await p.waitForTimeout(1300);
r=await p.evaluate(()=>{const S=document.querySelector('#v-fin .bg206');if(!S)return {no:1};const R=[...S.querySelectorAll('.br206')];const q=S.getBoundingClientRect();
 return {rows:R.length,steps:R.every(x=>x.querySelectorAll('.sp206').length===4),now:R.every(x=>x.querySelectorAll('.sp206.now').length===1),btn:S.querySelectorAll('[data-lv206]').length+"/"+S.querySelectorAll('[data-rg206]').length,
  small:[...S.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,w:q.width>600||[...document.querySelectorAll('#v-fin *')].some(e=>e.children.length===0&&/THE BRIDGE/.test(e.textContent)&&e.getBoundingClientRect().width>0),ii:!!S.querySelector('.ii'),off:S.querySelectorAll('.br206.k-mg .sp206.off').length,over:document.documentElement.scrollWidth>innerWidth};});
T(!r.no&&r.rows===3&&r.steps&&r.now&&r.btn==="3/3"&&r.ii&&r.off===1,"the strip in the file: "+JSON.stringify(r));T(!r.no&&r.small===0&&r.w&&!r.over,"the strip: small "+r.small+" wide "+r.w);
await p.evaluate(()=>{job205(window.P[0]);});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const W=document.querySelector('#modal .jc205 .bw206');return W?{t:W.innerText,small:[...W.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,fit:document.querySelector('#modal .pop').getBoundingClientRect().bottom<=innerHeight+1}:{no:1};});
T(!r.no&&/SITS IN BOTH WORLDS/.test(r.t)&&/Now: .*up one level/.test(r.t)&&r.small===0&&r.fit,"the mark on the job card: "+JSON.stringify(r).slice(0,300));
await shut();await p.evaluate(()=>{give205(window.P[0]);});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const S=document.querySelector('#modal .gv205');return {b:!!S.querySelector('[data-gv205="b"] .gw206'),c:!!S.querySelector('[data-gv205="c"] .gw206'),h:!!S.querySelector('[data-gv205="h"] .gw206'),fs:parseFloat(getComputedStyle(S.querySelector('.gw206')).fontSize),tut:["fin|Cases","ops|Paper Trail"].every(k=>/THE BRIDGE/.test(TUTOR[k]))};});
T(r.b&&r.c&&r.h&&r.fs>=12&&r.tut,"the warning on GIVE A JOB and the ⓘ: "+JSON.stringify(r));await shut();
// 11
r=await p.evaluate(()=>{const o={},[A,B,C,D,E]=window.P,day=Math.floor(G.t);G.v35.hd.vat.f=[E,""];const c=case17Add("money","A deposit that does not add up",6,"hw");delete c.tr140;c.team=[E];scan206(day);const t=Object.values(G.v206.th).find(x=>x.n===E);
 const k0=G.v170.k[2];step206(t,c,day);step206(t,c,day);step206(t,c,day);o.st=t.st;o.d=+(G.v170.k[2]-k0).toFixed(2);o.per=G.v206.per[E];const c2=case17Add("robbery","A van taken on Sunset",6,"hw");delete c2.tr140;c2.team=[E];scan206(day);
 const t2=Object.values(G.v206.th).find(x=>x.n===E&&x.c===c2.id);step206(t2,c2,day);step206(t2,c2,day);step206(t2,c2,day);o.per2=G.v206.per[E];o.rico=rico170();window.C2=[c.id,c2.id];return o;});
T(r.st===3&&r.per<=15&&r.per2<=15.0001&&r.rico===false,"one person never passes the cap, and no RICO from one name: "+JSON.stringify(r));
// 10
r=await p.evaluate(()=>{const o={},c=caseOf(window.CID),tA=G.v206.th[window.TA],day=Math.floor(G.t);const a1=G.own.find(x=>x.id===window.O[1]),full=()=>mon238(shops238(a1.spec).find(y=>y.id===a1.id)).rev;o.w0=launderCap(a1)<full()-2;
 c.closed=day;G.v206.last=-1;tick206(day+1);o.end=tA.end===day+1;o.w1=Math.abs(launderCap(a1)-full())<=2;o.strip=strip206(c);G.v206.last=-1;tick206(day+1+V206.keep+1);o.gone=!G.v206.th[window.TA];o.left=Object.keys(G.v206.th).length;return o;});
T(r.w0&&r.end&&r.w1&&r.strip===""&&r.gone,"a closed file ends the thread and the wash returns: "+JSON.stringify(r));
r=await p.evaluate(()=>{const o={},[A,B,C,D]=window.P,day=Math.floor(G.t);G.v35.br.cuts.head=D;const c=case17Add("violent","A beating behind the barber shop",5,"sla");delete c.tr140;c.team=[D];const ch=V206.ch;V206.ch=[99,99,99];const fr0=frac;frac=function(a,b){return b==="br206"?0:fr0.apply(this,arguments);};/* the weekly roll is fixed: the chance is capped at 90 % (Session 114) */
 for(let i=0;i<8;i++){G.t+=1;dayTick(Math.floor(G.t));}V206.ch=ch;frac=fr0;const t=Object.values(G.v206.th).find(x=>x.n===D&&x.c===c.id);o.t=t&&t.st;o.d=t&&t.d-t.d0;window.TD=t&&t.id;return o;});
T(r.t===1&&r.d===7,"the clock: a week after NOTICED the books are asked for: "+JSON.stringify(r));
// 13
await p.evaluate(()=>{save();});await p.reload();await start();
r=await p.evaluate(()=>({th:Object.keys((G.v206||{}).th||{}).length,st:((G.v206||{th:{}}).th[window.TD]||{}).st,b:BUILD_ID}));T(r.th>=1,"the saved game lost its threads: "+JSON.stringify(r));
await p.evaluate(()=>{delete G.v206;save();});await p.reload();await start();
const u0=await p.evaluate(()=>G.v206===undefined);await p.evaluate(()=>{G.t+=1;dayTick(Math.floor(G.t));manage("fin","Cases");});await p.waitForTimeout(900);
r=await p.evaluate(()=>({v:!!G.v206,cap:launderCap(G.own[0])>=0}));T(u0&&r.v&&r.cap,"an older save: "+u0+" "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v206 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
