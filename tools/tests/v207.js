// v207 (Session 114): favours, a spared rat, ears.
// 1. No state in a new game; the two pages stand (Family & Crew › People › Favours, Underworld › Meeting Rooms › Ears) with their ⓘ.
// 2. Favours that come by themselves: a first job, a promotion, the blood oath, retire with honour, bail, a promise kept; a vouch makes Luis owe. Once each.
// 3. Never a child, never Luis; the Circle's old loose favour is read as a row and spent where it stands.
// 4. A favour fades by size (a life never) and passes to the spouse one size smaller when its owner dies.
// 5. Calling in: one of ours and an outsider have their own list; a size is needed; each thing does what it says.
// 6. Ingratitude: a refusal burns the favour and loyalty; a life owed is never refused.
// 7. Ears: a name every 30 days, a question about a seat and about a whole set, one at a time; found out; the law's ear and the ear in business.
// 8. The rat: who can turn, the catch, the card with four answers; spare (a life owed, the blood, the made men, the spouse), turn, banish, the blood rule, letting it slide.
// 9. What Luis owes: the ask, pay, refuse, the day passing.
// 10. The screens: tables, popups, the chip on a file, nothing under 12 px, the page fits.
// 11. A saved game keeps the ledger; an older save loads; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
const shut=()=>p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;});
await p.goto(URL);await start();
console.log("seed "+await p.evaluate(()=>G.seed));
// 1
let r=await p.evaluate(()=>({st:G.v207===undefined,crew:MERGE26.crew.find(m=>m[0]==="People")[1].includes("Favours"),und:MERGE26.under.find(m=>m[0]==="Meeting Rooms")[1].includes("Ears"),t1:/FAVOURS/.test(TUTOR["crew|Favours"]||""),t2:/EARS/.test(TUTOR["under|Ears"]||""),ic:ICON26.Favours+ICON26.Ears}));
T(r.st,"a new game carries v207 state");T(r.crew&&r.und&&r.t1&&r.t2&&r.ic==="🤝👂","the two pages: "+JSON.stringify(r));
// 2
r=await p.evaluate(()=>{const o={};v130Fix().mig=1;G.t+=2;G.cash=5e6;G.dirty=5e5;const L=CONTACTS.map(c=>c[0]).filter(x=>!G.crew.includes(x)&&!G.fam22.p[x]&&orgOf32(x)==="neutral").slice(0,6);L.forEach(n=>{join50(n);G.trust[n]=80;});window.P=L;const [A,B,C,D,E,F]=L;
 const F0=()=>v207Fix().fav.filter(f=>f.n===A).map(f=>f.sz+":"+f.why.split(" — ")[0]);
 ACT50.promote(A,"b");o.a1=F0().join();ACT50.promote(A,"b");o.a2=F0().join();o.r=rung50(A,"b");
 while(rung50(A,"c")<1)ACT50.promote(A,"c");o.made=v207Fix().fav.filter(f=>f.n===A&&/blood oath/.test(f.why)).map(f=>f.sz).join();const n0=G.v207.fav.length;G.v207.once["pr|"+A+"|b|3"]=1;ACT50.promote(A,"b");o.once=G.v207.fav.length-n0;
 G.sc24.lt.sla=B;doFire205(B,"retire");o.ret=G.v207.fav.filter(f=>f.n===B&&/retire/.test(f.why)).map(f=>f.sz).join();
 const c=case17Add("drug","A corner sale seen by a patrol",5,"sla");delete c.tr140;c.team=[C];c.tr144={who:C,fed:0,bail:0};window.CID=c.id;bail144(c.id);o.bail=G.v207.fav.filter(f=>f.n===C&&/bail/.test(f.why)).map(f=>f.sz).join();bail144(c.id);o.bail2=G.v207.fav.filter(f=>f.n===C).length;delete c.tr144;
 v46Fix();G.v46.prom[D]={d:G.t-1,t0:-1,ask:"a seat by Christmas"};promDaily46();o.prom=G.v207.fav.filter(f=>f.n===D&&/promise kept/.test(f.why)).map(f=>f.sz).join();
 const X=CONTACTS.map(c=>c[0]).find(x=>!G.crew.includes(x)&&doors204(x).length);o.X=!!X;if(X){const mn=V204.min,mx=V204.max;V204.min=100;V204.max=100;G.trust[X]=95;G.met[X]=1;const D0=doors204(X)[0];o.lock=lock204(X,D0.org);ask204(X,D0.org);V204.min=mn;V204.max=mx;o.vo=G.v207.fav.filter(f=>f.n===X&&f.dir==="out").map(f=>f.sz).join();window.X=X;}return o;});
T(/^2:a first job$/.test(r.a1)&&r.a2.split(",").length===(r.r>=2?2:1)&&r.made==="2"&&r.once===0,"a first job, a promotion, the oath, once each: "+JSON.stringify(r));
T(r.ret==="1"&&r.bail==="2"&&r.bail2===1&&r.prom==="1","retire, bail, a promise kept: "+JSON.stringify([r.ret,r.bail,r.bail2,r.prom]));T(r.X&&(r.vo==="1"||r.lock),"a vouch makes Luis owe: "+JSON.stringify([r.vo,r.lock]));
// 3
r=await p.evaluate(()=>{const o={},P=G.fam22.p,kid=Object.keys(P).find(n=>!adult22(P[n])&&P[n].dd==null);o.kid=add207(kid,"in",2,"x");o.luis=add207("Luis Virelli","in",2,"x");const E=window.P[4];G.v46.owe[E]=1;const L=led207().filter(f=>f.n===E);o.old=L.length===1&&L[0].sz===1&&L[0].old===1;
 G.trust[E]=95;const mn=V207.call.min;V207.call.min=0;V207.call.base=0;const res=call207(L[0].id,"quiet");V207.call.min=mn;V207.call.base=.45;o.res=res&&res.ok;o.gone=!G.v46.owe[E];o.q=G.v207.quiet[E]>G.t;return o;});
T(r.kid===null&&r.luis===null,"a child or Luis in the ledger");T(r.old&&r.res===1&&r.gone&&r.q,"the Circle's old favour is read and spent where it stands: "+JSON.stringify(r));
// 4
r=await p.evaluate(()=>{const o={},V=v207Fix(),day=Math.floor(G.t),F=window.P[5];const a=add207(F,"in",1,"old small"),b2=add207(F,"in",2,"old solid"),c=add207(F,"in",4,"a life");a.d=day-361;b2.d=day-361;c.d=day-5000;
 o.u=[until207(a)-a.d,until207(b2)-b2.d,until207(c)];const a0=G.alerts.length;fade207(day);o.left=V.fav.filter(f=>f.n===F).map(f=>f.sz).sort().join();o.al=G.alerts.slice(a0).some(x=>/faded/.test(x.title));
 const P=G.fam22.p,M=Object.keys(P).find(n=>n!=="Luis Virelli"&&P[n].dd==null&&adult22(P[n])&&P[n].sp&&P[n].sp!=="Luis Virelli"&&P[P[n].sp]&&P[P[n].sp].dd==null&&adult22(P[P[n].sp]));o.M=!!M;
 if(M){const sp=P[M].sp;o.heir=heir207(M)===sp;add207(M,"in",3,"big one");add207(M,"in",1,"small one");dead46(M,"test");const L=V.fav.filter(f=>f.n===sp);o.pass=L.length===1&&L[0].sz===2&&/passed on/.test(L[0].why);o.none=!V.fav.some(f=>f.n===M);}return o;});
T(r.u[0]===360&&r.u[1]===720&&r.u[2]===null&&r.left==="2,4"&&r.al,"a favour fades by size, a life never: "+JSON.stringify(r));T(r.M&&r.heir&&r.pass&&r.none,"a dead person's favour passes to the spouse, one size smaller: "+JSON.stringify(r));
// 5
r=await p.evaluate(()=>{const o={},V=v207Fix(),[A,B,C,D,E,F]=window.P,c=caseOf(window.CID),day=Math.floor(G.t);const mn=V207.call.min,bs=V207.call.base;V207.call.min=0;V207.call.base=0;
 V.fav=V.fav.filter(f=>f.n!==A);const s1=add207(A,"in",1,"t1");o.side=[callSt207(s1,"ear"),callSt207(s1,"alibi")];const s2=add207(A,"in",2,"t2");o.bigger=callSt207(s1,"alibi");
 const p0=c.prog=40;o.al=callSt207(s2,"alibi");call207(s2.id,"alibi");o.prog=p0-c.prog;
 const s3=add207(C,"in",2,"t3");o.own=callSt207(s3,"alibi");mkPerson(c,"rat",{name:C,crew:C,w:10,knownName:1,dist:"sla"});o.t0=talks206(c,C);call207(s3.id,"silence");o.t1=talks206(c,C);o.sc=c.ppl.map(per).some(q=>q.crew===C&&q.st==="scared");
 const x=close207(A);o.close=!!x;if(x){const t0=trustOf32(x);call207(s1.id,"word");o.word=trustOf32(x)-t0;}else{o.word=10;o.lk=callSt207(s1,"word");}
 const q=add207(D,"in",1,"t4");G.sc24.lt.sla=D;call207(q.id,"quiet");const tr=trustOf32(D);doFire205(D,"go");o.quiet=tr-trustOf32(D);o.qgone=!V.quiet[D];
 const O=CONTACTS.map(c=>c[0]).find(x=>oid204(x)&&!G.crew.includes(x)&&tree118bOf(oid204(x))&&seats207(oid204(x),x).length>3);window.O=O;o.O=!!O;G.trust[O]=95;const org=oid204(O),B0=tree118bOf(org),S=seats207(org,O),i=S[0].i;
 const s4=add207(O,"in",1,"t5");o.inOnly=callSt207(s4,"quiet");o.need=callSt207(s4,"ear");o.k0=known118b(B0,holder118b(B0,i),i);const res=call207(s4.id,"name");o.k1=known118b(B0,holder118b(B0,i),i);o.txt=res&&res.txt;V207.call.min=mn;V207.call.base=bs;return o;});
T(/outsider/.test(r.side[0])&&/Needs a solid/.test(r.side[1])&&/bigger favour/.test(r.bigger),"who may be asked what, and how big: "+JSON.stringify([r.side,r.bigger]));
T(r.al===""&&r.prog===15&&/stand in it themselves|No open file/.test(r.own),"an alibi: "+JSON.stringify([r.al,r.prog,r.own]));T(r.t0===true&&r.t1===false&&r.sc,"silence: "+JSON.stringify([r.t0,r.t1,r.sc]));
T(r.word===10&&r.quiet===0&&r.qgone,"a word (+10) and swallowing it (no loyalty lost): "+JSON.stringify([r.close,r.word,r.quiet,r.qgone,r.lk]));T(r.O&&/Only one of ours/.test(r.inOnly)&&/Needs a solid/.test(r.need)&&r.k0===false&&r.k1===true&&/named /.test(r.txt||""),"one name, now: "+JSON.stringify(r).slice(-300));
// 6
r=await p.evaluate(()=>{const o={},V=v207Fix(),E=window.P[4];G.trust[E]=10;const f=add207(E,"in",2,"t6");o.p=refuse207(f);const big=add207(E,"in",3,"t7"),life=add207(E,"in",4,"t8");o.pb=refuse207(big);o.pl=refuse207(life);G.trust[E]=90;o.hi=refuse207(f);G.trust[E]=10;
 const mn=V207.call.min,mx=V207.call.max;V207.call.min=1;V207.call.max=1;const a0=G.alerts.length,t0=trustOf32(E),x=add207(E,"in",1,"t9");const res=call207(x.id,"quiet");V207.call.min=mn;V207.call.max=mx;
 o.res=res&&res.ok;o.gone=!V.fav.some(q=>q.id===x.id);o.dt=t0-trustOf32(E);o.ungr=V.ungr[E]!=null;o.al=G.alerts.slice(a0).some(a=>/forgot what you did/.test(a.title));V.fav=V.fav.filter(q=>q.n!==E);return o;});
T(Math.abs(r.p-.4)<.001&&Math.abs(r.pb-.2)<.001&&r.pl===0&&Math.abs(r.hi-.02)<.001,"the chance of a refusal: "+JSON.stringify([r.p,r.pb,r.pl,r.hi]));T(r.res===0&&r.gone&&r.dt===5&&r.ungr&&r.al,"ingratitude: "+JSON.stringify(r));
// 7
r=await p.evaluate(()=>{const o={},V=v207Fix(),O=window.O,org=oid204(O),B0=tree118bOf(org),day=Math.floor(G.t);const mn=V207.call.min,bs=V207.call.base;V207.call.min=0;V207.call.base=0;const bn=V207.ear.burn,ab=V207.ear.askBurn;V207.ear.burn=0;V207.ear.askBurn=0;
 const f=add207(O,"in",2,"t10");call207(f.id,"ear");const e=V.ears[O];o.ear=!!e&&e.kind==="out"&&e.org===org;o.again=WHAT207.ear.st(O);const k0=Object.keys(G.v118b.kn).length,a0=G.alerts.length;
 for(let i=1;i<=30;i++){V.last=-1;tick207(day+i);}o.got=e.got;o.kn=Object.keys(G.v118b.kn).length-k0;o.al=G.alerts.slice(a0).some(a=>/: a name$/.test(a.title));
 G.t=day+30;const S=seats207(org,O),i=S[S.length-1].i;o.ask=ask207(O,"seat",i);o.two=askSt207(e);o.due=e.ask.due-(day+30);for(let d=31;d<=44;d++){V.last=-1;tick207(day+d);}o.kSeat=known118b(B0,holder118b(B0,i),i);o.free=e.ask===null;
 const S2=seats207(org,O),u=(S2.find(s=>s.u>=0)||{}).u;o.u=u!=null;const want=S2.filter(s=>s.u===u).length;G.t=day+45;ask207(O,"unit",u);for(let d=45;d<=59;d++){V.last=-1;tick207(day+d);}o.unit=seats207(org,O).filter(s=>s.u===u).length;o.want=want;
 const rel0=relOf(org),t0=trustOf32(O);V207.ear.burn=1;G.t=day+62;for(let d=61;d<=62;d++){V.last=-1;tick207(day+d);}o.end0=e.end;V.last=-1;tick207(e.d+90);G.t=e.d+90;o.end=e.end!=null&&e.why==="found out";o.rel=rel0-relOf(org);o.dt=t0-trustOf32(O);o.cool=/Found out once/.test(WHAT207.ear.st(O));
 V207.ear.burn=bn;V207.ear.askBurn=ab;V207.call.min=mn;V207.call.base=bs;
 const c=caseOf(window.CID);o.s0=ears207("law").length;ear207("Test Lawman","law","");o.law=srcs142(c)===true;ear207("Test Banker","biz","");const th={n:window.P[2],k:"hb",ref:"piz",st:0};o.biz=ch206(th,c).rows.some(x=>x[0]==="an ear in business"&&x[1]===.8);delete V.ears["Test Lawman"];delete V.ears["Test Banker"];G.v207.last=Math.floor(G.t);return o;});
T(r.ear&&/Already an ear/.test(r.again)&&r.got===1&&r.kn>=1&&r.al,"an ear names one person every 30 days: "+JSON.stringify(r).slice(0,200));T(r.ask&&/already/.test(r.two)&&r.due===14&&r.kSeat&&r.free,"a question about a seat, one at a time: "+JSON.stringify([r.ask,r.two,r.due,r.kSeat,r.free]));
T(r.u&&r.want>0&&r.unit===0,"a question about a whole set: "+r.want+" → "+r.unit);T(r.end0==null&&r.end&&r.rel===3&&r.dt===10&&r.cool,"found out: "+JSON.stringify([r.end0,r.end,r.rel,r.dt,r.cool]));T(r.law&&r.biz,"the law's ear and the ear in business: "+r.law+" "+r.biz);
// 8
r=await p.evaluate(()=>{const o={},V=v207Fix(),[A,B,C,D,E,F]=window.P,day=Math.floor(G.t);G.trust[E]=80;o.c0=ratCands207().includes(E);G.trust[E]=20;o.c1=ratCands207().includes(E);
 const a0=G.alerts.length,c=caseOf(window.CID),p0=c.prog;o.rat=!!catch207(E,"cops");o.prog=c.prog-p0;o.al=G.alerts.slice(a0).some(a=>/has been talking to the police/.test(a.title));o.two=catch207(F,"cops");return o;});
await p.waitForTimeout(400);
let q=await p.evaluate(()=>{const C=document.querySelector('#modal .rt207');return C?{b:[...C.querySelectorAll('[data-rd207]')].map(x=>x.dataset.rd207).join(),face:!!C.querySelector('.rf207 svg,.rf207 img'),small:[...C.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,fit:document.querySelector('#modal .pop').getBoundingClientRect().bottom<=innerHeight+1}:{no:1};});
T(!r.c0&&r.c1&&r.rat&&r.prog===8&&r.al&&r.two===null,"the catch: "+JSON.stringify(r));T(!q.no&&q.b==="quiet,on,turn,spare,ban,kill"&&q.face&&q.small===0&&q.fit,"the rat's card: "+JSON.stringify(q));
await p.evaluate(()=>{document.querySelector('#modal [data-rd207="spare"]').click();});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const o={},V=v207Fix(),[A,B,C,D,E,F]=window.P;o.rat=V.rat===null;o.life=owes207(E).some(f=>f.sz===4&&/spared a rat/.test(f.why));o.t=trustOf32(E);o.sp=V.spared[E]!=null;o.cand=ratCands207().includes(E);o.never=until207(owes207(E)[0])===null&&refuse207(owes207(E)[0])===0;
 /* the made men look on; turn; banish; the blood rule; letting it slide */const tA=trustOf32(A);G.trust[F]=20;catch207(F,window.O?oid204(window.O):"cops");const f0=G.rep.fear||0;ratDo207("turn");o.soft=tA-trustOf32(A);o.ear=V.ears[F]&&V.ears[F].org===(window.O?oid204(window.O):"")&&V.ears[F].kind===(window.O?"out":"law");o.fear=f0-(G.rep.fear||0);
 delete V.spared[F];delete V.once["spare|"+F];G.trust[F]=20;catch207(F,"cops");ratDo207("ban");o.ban=!!G.v205.ban[F]&&!G.crew.includes(F);
 G.trust[D]=20;catch207(D,"cops");ratDo207("kill");o.kill=G.v205.out[D]&&G.v205.out[D].k==="kill"&&tg46(D).ok===true;
 V.fav=V.fav.filter(x=>x.dir!=="out"); /* a debt of step 2 must not fall due here */G.trust[C]=20;G.rep.respect=Math.max(5,G.rep.respect||0);catch207(C,"cops");const rs=G.rep.respect||0,day=Math.floor(G.t),ch0=V207.rat.ch;V207.rat.ch=0;for(let i=1;i<=15;i++){V.last=-1;tick207(day+i);}V207.rat.ch=ch0;o.slide=V.rat===null&&rs-(G.rep.respect||0)===1&&G.crew.includes(C);o.dbg=[V.rat&&V.rat.n,rs,G.rep.respect,G.crew.includes(C),V.log.slice(-4).map(l=>l.t)];
 const ch=V207.rat.ch;V207.rat.ch=1;G.trust[C]=20;let d=day+16;while(dateOf(d).d!==15)d++;V.last=-1;tick207(d);V207.rat.ch=ch;o.roll=!!V.rat;o.who=V.rat&&ratCandsOk(V.rat.n);V.rat=null;V.last=Math.floor(G.t);return o;function ratCandsOk(n){return G.crew.includes(n)&&trustOf32(n)<35;}});
T(r.rat&&r.life&&r.sp&&!r.cand&&r.never&&r.t>=45,"spared: a life owed that never fades and is never refused: "+JSON.stringify(r).slice(0,160));T(r.soft===2&&r.ear&&r.fear<=1,"the made men think the Don went soft; turned into an ear: "+JSON.stringify([r.soft,r.ear,r.fear]));
T(r.ban&&r.kill,"banish and the blood rule: "+r.ban+" "+r.kill);T(r.slide&&r.roll&&r.who,"letting it slide; the month's roll picks someone low on loyalty: "+JSON.stringify([r.slide,r.roll,r.who,r.dbg]));
// 9
r=await p.evaluate(()=>{const o={},V=v207Fix(),day=Math.floor(G.t),[A,B]=window.P;V.fav=V.fav.filter(f=>f.dir!=="out");const f=add207(B,"out",1,"vouched for you");const g=add207(A,"out",2,"hid the car");f.d=day-40;g.d=day-40;const ch=V207.owe.ch;V207.owe.ch=1;const a0=G.alerts.length;oweAsk207(day);V207.owe.ch=ch;
 o.ask=f.ask&&f.ask.cost===5000&&g.ask.cost===20000&&f.ask.until===day+30;o.al=G.alerts.slice(a0).filter(a=>/calls in what you owe/.test(a.title)).length;const m0=clean()+G.dirty,t0=trustOf32(B);o.pay=owePay207(f.id);o.m=m0-(clean()+G.dirty);o.dt=trustOf32(B)-t0;
 const t1=trustOf32(A),rs=G.rep.respect||0;oweNo207(g.id);o.no=t1-trustOf32(A);o.rs=rs-(G.rep.respect||0);const h=add207(B,"out",1,"another");h.d=day-40;h.ask={d:day,until:day+3,cost:5000};const t2=trustOf32(B);oweAsk207(day+5);o.late=t2-trustOf32(B);o.left=V.fav.filter(x=>x.dir==="out").length;return o;});
T(r.ask&&r.al===2&&r.pay&&r.m===5000&&r.dt===4,"what Luis owes is called in and paid: "+JSON.stringify(r));T(r.no===8&&r.rs===1&&r.late===8&&r.left===0,"refused, or the day passes: "+JSON.stringify([r.no,r.rs,r.late,r.left]));
// 10
await shut();await p.evaluate(()=>{const V=v207Fix(),[A,B,C]=window.P;add207(A,"in",1,"a promotion");add207(B,"out",1,"vouched for you").ask={d:1,until:Math.floor(G.t)+20,cost:5000};G.trust[C]=20;V.spared={};catch207(C,"cops");document.querySelector('#modal').classList.remove('on');STK32.length=0;manage("crew","Favours");});await p.waitForTimeout(1200);
r=await p.evaluate(()=>{const v=document.querySelector('#v-crew'),o={};o.tile=[...v.querySelectorAll('.tl26')].some(t=>t.dataset.sec26==="Favours"&&/🤝/.test(t.textContent));o.rat=!!v.querySelector('.rt207');o.in=v.querySelectorAll('[data-fv207]').length;o.ci=v.querySelectorAll('[data-ci207]').length;o.out=v.querySelectorAll('[data-fo207]').length;o.pay=v.querySelectorAll('[data-fp207]').length+"/"+v.querySelectorAll('[data-fn207]').length;
 o.small=[...v.querySelectorAll('.fv207 *,.rt207 *')].filter(e=>e.children.length===0&&e.textContent.trim()&&e.getBoundingClientRect().width>0&&parseFloat(getComputedStyle(e).fontSize)<12).length;o.bar=!v.querySelector('.pb65')||getComputedStyle(v.querySelector('.pb65')).display==="none";o.side=document.documentElement.scrollWidth<=innerWidth;o.ii=v.querySelectorAll('.fv207 .ii').length;return o;});
T(r.tile&&r.rat&&r.in>=1&&r.ci===r.in&&r.out===1&&r.pay==="1/1"&&r.ii>=1,"Family & Crew › People › Favours: "+JSON.stringify(r));T(r.small===0&&r.bar&&r.side,"the page: small "+r.small+", the people bar hidden "+r.bar+", no sideways scroll "+r.side);
await p.evaluate(()=>{document.querySelector('#v-crew [data-ci207]').click();});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const C=document.querySelector('#modal .cc207');if(!C)return {no:1};return {rows:C.querySelectorAll('.cw207').length,act:C.querySelectorAll('[data-cf207]').length+C.querySelectorAll('[data-lk207]').length,face:!!C.querySelector('.cf207f svg,.cf207f img'),small:[...C.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,fit:document.querySelector('#modal .pop').getBoundingClientRect().bottom<=innerHeight+1,odds:/in 100 they look away|never refused/.test(C.innerText)};});
T(!r.no&&r.rows===4&&r.act===4&&r.face&&r.small===0&&r.fit&&r.odds,"CALL IN A FAVOUR: "+JSON.stringify(r));await shut();
await p.evaluate(()=>{const V=v207Fix();ear207(window.O,"out",oid204(window.O));delete V.cool[window.O];manage("under","Ears");});await p.waitForTimeout(1200);
r=await p.evaluate(()=>{const v=document.querySelector('#v-under'),o={};o.tile=[...v.querySelectorAll('.tl26')].some(t=>t.dataset.sec26==="Ears"&&/👂/.test(t.textContent));o.rows=v.querySelectorAll('[data-er207]').length;o.ask=v.querySelectorAll('[data-ea207]:not([disabled])').length;o.drop=v.querySelectorAll('[data-ed207]').length;
 o.small=[...v.querySelectorAll('.fv207 *')].filter(e=>e.children.length===0&&e.textContent.trim()&&e.getBoundingClientRect().width>0&&parseFloat(getComputedStyle(e).fontSize)<12).length;o.side=document.documentElement.scrollWidth<=innerWidth;return o;});
T(r.tile&&r.rows>=1&&r.ask>=1&&r.drop>=1&&r.small===0&&r.side,"Underworld › Meeting Rooms › Ears: "+JSON.stringify(r));
await p.evaluate(()=>{document.querySelector('#v-under [data-ea207]:not([disabled])').click();});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const C=document.querySelector('#modal .aq207');if(!C)return {no:1};const P=document.querySelector('#modal .pop').getBoundingClientRect();return {seats:C.querySelectorAll('[data-as207]').length,units:C.querySelectorAll('[data-au207]').length,small:[...C.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,fit:P.bottom<=innerHeight+1&&P.top>=-1};});
T(!r.no&&r.seats>0&&r.seats<=40&&r.small===0&&r.fit,"ASK THE EAR: "+JSON.stringify(r));
await p.evaluate(()=>{document.querySelector('#modal [data-as207]').click();});await p.waitForTimeout(300);
r=await p.evaluate(()=>({ask:!!(G.v207.ears[window.O]||{}).ask,q:/🔎/.test((document.querySelector('#v-under [data-er207] td:nth-child(5)')||{textContent:""}).textContent)}));T(r.ask&&r.q,"the question is out and stands in the table: "+JSON.stringify(r));
await shut();await p.evaluate(()=>{prof24(window.P[0]);});await p.waitForTimeout(700);
r=await p.evaluate(()=>{const c=document.querySelector('#modal .fc207[data-fc207]');if(!c)return {no:1};const fs=parseFloat(getComputedStyle(c).fontSize);c.click();return {fs,pop:!!document.querySelector('#modal .cc207')};});T(!r.no&&r.fs>=12&&r.pop,"the chip on a file opens the call: "+JSON.stringify(r));await shut();
// 11
await p.evaluate(()=>{save();});await p.reload();await start();
r=await p.evaluate(()=>({fav:((G.v207||{}).fav||[]).length,ears:Object.keys((G.v207||{}).ears||{}).length,rat:!!(G.v207||{}).rat,b:BUILD_ID}));T(r.fav>=2&&r.ears>=1&&r.rat,"the saved game lost the ledger: "+JSON.stringify(r));
await p.evaluate(()=>{delete G.v207;save();});await p.reload();await start();
const u0=await p.evaluate(()=>G.v207===undefined);await p.evaluate(()=>{G.t+=1;dayTick(Math.floor(G.t));manage("crew","Favours");});await p.waitForTimeout(900);
r=await p.evaluate(()=>({v:!!G.v207,page:!!document.querySelector('#v-crew .fv207')||/owes anybody/.test(document.querySelector('#v-crew').textContent)}));T(u0&&r.v&&r.page,"an older save: "+u0+" "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v207 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
