// v143 (Session 83): the gone, the clean-up, the safe houses, the reasons to talk. A person of a file who is killed or held is missed: the
// family reports it, the detectives see our hand (a file of its own, tied to the first) or believe the story. Before the report we may clean
// the place and leave a story; who cleaned may stand in the file if it comes out. Protection grows with the step and the number of witnesses;
// a house has to be found. On the 1st anybody near a file can get a small problem of their own that makes them talk.   Run: node v143.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V143!=='undefined');await p.waitForTimeout(600);
await p.evaluate(()=>{G=newState("GG-t143");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await p.waitForTimeout(500);
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
await p.evaluate(()=>{v130Fix().mig=1;G.cash=2e7;G.dirty=3e6;const V=v138Fix();V.next=1e9;V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;v139Fix().cn={sinaloa:1e9,gulf:1e9};
	window.mk=(n,o)=>{G.crew.push(n);G.recruits[n]=Object.assign({loy:70,src:"street",roles:["corner"],home:"sla"},o||{});return n;};
	window.file=(kind,dist,st)=>{TR140.on=1;let c;try{c=case17Add(kind,"A report was written.",0,dist||"sla",{wit:0,title:"Test "+kind+" "+(++window.NF)});}finally{TR140.on=0;}delete c.tr140;c.stage=st||0;c.prog=0;c.ppl.map(per).forEach(q=>{if(q&&q.role==="witness")q.st="gone";});return c;};window.NF=0;
	window.wit=(c,o)=>{const q=mkPerson(c,"witness",Object.assign({dist:c.dist,knownName:1},o||{}));q.fam={adults:[{n:"Ann",rel:"sister"}],kids:0};return q;};
	window.days=n=>{const ss=storyShow;storyShow=function(){};for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}storyShow=ss;document.querySelector("#modal").classList.remove("on");};
	window.see=v=>{V143.sus.min=v;V143.sus.max=v;};window.S0=JSON.parse(JSON.stringify(V143.sus));window.T0=JSON.parse(JSON.stringify(V143.talk));window.quiet=()=>{Object.assign(V143.talk,{base:0,min:0,max:0,wit:0});};quiet();
	window.nobody=()=>{C17().bodies.length=0;};days(2);});

console.log("1. the gone: the report, the file of its own, the tie");
r=await p.evaluate(()=>{const o={},c=file("murder","sla",2);window.C1=c.id;const w=wit(c,{star:1,w:18}),w2=wit(c,{w:8});window.W1=w.id;window.WB=w2.id;fund142(c,1);o.g0=grant142(c);o.att0=c.att;o.gd0=w2.guard;
	killed17(w,"the job");const g=w.g143;o.g=!!g;o.rep=g.rep-g.d0;o.sus=sus143(w,null).p;o.can=canClean143(w);o.hot=hot142(c);o.g1=grant142(c);o.need=needsAll64().some(x=>x.id==="cl143:"+w.id);o.it=items117({id:"cl143:"+w.id}).length;return o;});
await p.waitForTimeout(150);await shut();
T(r.g&&r.rep===5&&r.sus===77&&r.can&&r.need&&r.it===1,`a killed witness is missed: the family reports it in ${r.rep} days, our hand is seen ${r.sus} in 100, and Needs you asks about the clean-up`);
T(!r.hot&&r.g1===r.g0,"until the police tie it the file gets no extra money");
r=await p.evaluate(()=>{const o={},c=caseOf(C1),w=per(W1),w2=per(WB),n0=C17().cases.length;see(100);const b=C17().bodies.find(x=>x.pid===w.id);b.since=1e9;days(5);o.told=!!w.g143.told;
	const k=caseOf(w.g143.file);o.k=k?{t:k.title,kind:k.kind,tie:k.tie143&&k.tie143.to===c.id,tr:!!k.tr140,own:C17().cases.length-n0,ev:k.ev.length,pk:k.ev[0]&&k.ev[0].pk}:null;o.att=Math.round(c.att);o.gd=w2.guard;o.hot=hot142(c);o.g1=grant142(c);
	o.al=G.alerts.some(a=>/sees? our hand/.test(a.title));o.strip=strip143(c);o.need=needsAll64().some(x=>x.id==="cl143:"+w.id);return o;});
T(r.told&&r.k&&/^Missing: /.test(r.k.t)&&r.k.kind==="violent"&&r.k.tie&&!r.k.tr&&r.k.own===1&&r.k.pk==="wit",`after five days a file of its own opens, tied to the first: ${r.k&&r.k.t}`);
T(r.gd===1&&r.hot&&r.al&&!r.need&&/tied to this file/.test(r.strip)&&/data-cs143/.test(r.strip),"the first file: more attention, more money, everybody left in it guarded better; the page shows the tie");
r=await p.evaluate(()=>{const o={},c=caseOf(C1),w=per(W1),w2=per(WB),a0=(c.att=20),g1=grant142(c);killed17(w2,"the job");nobody();days(5);o.file=!!w2.g143.file;o.sure=!!c.sure143;o.datt=Math.round(c.att-a0);o.ratio=+(grant142(c)/g1).toFixed(2);
	/* the first one's body is found: the missing-person file becomes the murder file */
	const k=caseOf(w.g143.file),n0=C17().cases.length,e0=k.ev.length,day=Math.floor(G.t);C17().bodies.push({id:"bt1",pid:w.id,name:w.name,dist:w.dist,cop:false,case:c.id,st:"gone",m:"forest",since:day-9,t1:day-2,found:day,p:30});bodies17Daily(day);
	o.kind=k.kind;o.title=k.title;o.same=C17().cases.length===n0;o.ev=k.ev.length-e0;o.tie=k.tie143.to===c.id;nobody();return o;});
await p.waitForTimeout(150);await shut();
T(r.file&&r.sure&&r.datt>=25&&r.ratio>=1.2,`a second one makes them sure: attention +${r.datt}, the budget ×${r.ratio}`);
T(r.kind==="murder"&&/^The death of /.test(r.title)&&r.same&&r.ev===1&&r.tie,"a found body makes the missing-person file a murder file — the same file, still tied");
r=await p.evaluate(()=>{const o={},c=file("robbery","wat",1),x=wit(c,{w:8});window.C2=c.id;x.st="held";x.held={since:G.t,until:0,mode:"",loc:"a basement"};see(0);days(1);o.how=x.g143&&x.g143.how;days(6);o.told=!!x.g143.told;o.none=!x.g143.file;
	o.al=G.alerts.some(a=>/the story holds/.test(a.title));o.hot=hot142(c);
	/* a detective comes back to it on the 1st */
	see(100);const bk=V143.back;V143.back=1;let n=0;while(dateOf(Math.floor(G.t)+1).d!==1&&n++<40)days(1);days(1);V143.back=bk;const k=caseOf(x.g143.file);o.back=!!k&&/went back to the report/.test(k.ev[0].txt);
	release17(x.id,"scared");o.home=!x.g143&&!!k.closed&&k.why==="came home";return o;});
T(r.how==="kidnap"&&r.told&&r.none&&r.al&&!r.hot,"a kidnapped witness is missed too; when the story holds no file opens and the first file stays cold");
T(r.back&&r.home,"a detective can come back to the report on the 1st; a person we let go comes home and the file closes");
r=await p.evaluate(()=>{const o={},c=file("drug","sla",1),L=per(c.lead);killed17(L,"the job");const g=L.g143,k=g&&caseOf(g.file);o.k=!!k&&/missing officer/i.test(k.title)&&k.tie143.to===c.id;o.told=!!g.told;o.can=canClean143(L);nobody();c.closed=1;if(k)k.closed=1;return o;});
await p.waitForTimeout(150);await shut();
T(r.k&&r.told&&!r.can,"an officer is missed the same day: the missing-officer file is tied at once and nothing can be cleaned");

console.log("2. the clean-up");
r=await p.evaluate(()=>{const o={},c=file("violent","wat",1);window.C3=c.id;const y=wit(c,{w:8});y.fam={adults:[{n:"A",rel:"wife"},{n:"B",rel:"brother"}],kids:1};window.Y=y.id;mk("Test Hand",{loy:90});Object.assign(V143.sus,S0);
	killed17(y,"the job");o.rep=y.g143.rep-y.g143.d0;o.sus=sus143(y,null).p;return o;});
await p.waitForTimeout(150);await shut();
T(r.rep===3&&r.sus===69,`a big family reports sooner (${r.rep} days) and nobody believes a parent left (${r.sus} in 100)`);
await p.evaluate(()=>cleanPop143(Y));await p.waitForTimeout(350);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop"),R=P.getBoundingClientRect(),o={cards:P.querySelectorAll(".ob143").length,rows:[...P.querySelectorAll("table tr")].filter(x=>x.querySelector("td")).length,inView:R.top>=0&&R.bottom<=innerHeight+1&&R.left>=0&&R.right<=innerWidth+1,sel:!!P.querySelector("select[data-own143]"),sum:(P.querySelector(".sum143")||{}).textContent||""};
	SEL143.kind="own";SEL143.own="Test Hand";SEL143.st={bag:1};cleanPop143(Y,1);document.querySelector('#modal [data-tg143="ticket"]').click();const cl=clSel143();o.cl=cl;o.cost=clCost143(cl);o.p=sus143(per(Y),cl).p;o.rep=delay143(per(Y),cl);
	const D=DEAL72.find(x=>x[0]==="[data-cl143]"),sh=D[1](document.querySelector("#modal [data-cl143]"));o.sheet=sh?sh.pay:0;o.lines=sh?sh.lines.length:0;return o;});
T(r.cards===3&&r.rows===5&&r.inView&&r.sel&&/our hand is seen/.test(r.sum),"the popup: who does it (three ways), what is done (the place and four pieces of the story), and what it changes");
T(r.cl.kind==="own"&&r.cl.by==="Test Hand"&&r.cost===6000&&r.p===45&&r.rep===7&&r.sheet===6000&&r.lines===3,`the place, a bag and a ticket by one of ours: $6,000, our hand seen ${r.p} in 100 instead of 69, the report four days later; the pay goes through the deal sheet`);
r=await p.evaluate(()=>{const o={},y=per(Y),c=caseOf(C3),m0=clean()+G.dirty;doClean143(Y);o.paid=m0-(clean()+G.dirty);o.by=y.g143.cl.by;o.rep=y.g143.rep-y.g143.d0;o.can=canClean143(y);o.open=document.querySelector("#modal").classList.contains("on");
	/* it comes out all the same: the one who cleaned stands in the file */
	see(100);const ex=V143.expose.own;V143.expose.own=1;nobody();days(7);V143.expose.own=ex;const q=c.ppl.map(per).find(z=>z&&z.crew==="Test Hand");o.q=q?{role:q.role,st:q.st}:null;o.x=y.g143.cl.x;return o;});
T(r.paid===6000&&r.by==="Test Hand"&&r.rep===7&&!r.can&&!r.open,"DO IT pays, names who did it and moves the report");
T(r.q&&((r.q.role==="rat"&&r.q.st==="free")||(r.q.role==="witness"&&r.q.st==="scared")),`when it comes out the one who cleaned stands in the file — by loyalty ${r.q&&r.q.role==="rat"?"talking":"silent so far"}`);
r=await p.evaluate(()=>{const o={},c=caseOf(C3),z=wit(c,{w:8}),z2=wit(c,{w:8});killed17(z,"the job");killed17(z2,"the job");Object.assign(V143.sus,S0);
	SEL143.pid="";cleanPop143(z.id);SEL143.kind="hire";SEL143.scene=1;SEL143.st={};cleanPop143(z.id,1);o.cost=clCost143(clSel143());doClean143(z.id);o.by=z.g143.cl.by;noClean143(z2.id);o.none=z2.g143.cl.none===1&&!canClean143(z2);
	see(100);const ex=V143.expose.hire,tb=V143.talkBy.hire;V143.expose.hire=1;V143.talkBy.hire=1;nobody();days(6);V143.expose.hire=ex;V143.talkBy.hire=tb;const q=c.ppl.map(per).find(v=>v&&v.name===o.by);o.q=q?{role:q.role,st:q.st,star:q.star,work:q.work}:null;return o;});
await shut();
T(r.cost===12000&&r.by&&r.by!=="an outside cleaner"&&r.none&&r.q&&r.q.role==="witness"&&r.q.st==="free"&&r.q.star&&/cleaner/.test(r.q.work),`an outside cleaner costs $10,000 more and has a name (${r.by}); found and talking, that name is a witness in the file. LEAVE IT decides too`);
r=await p.evaluate(async()=>{const o={},c=file("murder","sla",1),v=wit(c,{w:8});Object.assign(V143.sus,S0);killed17(v,"the job");document.querySelector("#modal").classList.remove("on");const bd=C17().bodies.find(x=>x.pid===v.id),D=DISP17.find(d=>d.id==="forest");
	dispose17(bd,D,D.need()[0]);await new Promise(z=>setTimeout(z,250));o.pop=!!document.querySelector("#modal.on [data-cl143]");nobody();c.closed=1;return o;});
await shut();
T(r.pop,"after the body is on its way the clean-up popup opens by itself");

console.log("3. protection: by the step and the number of witnesses");
r=await p.evaluate(()=>{const o={},c=file("murder","sla",0);window.C4=c.id;const S=[0,1,2,3,4].map(i=>wit(c,{star:1,w:18})),pl=wit(c,{w:8});window.P4=S[0].id;
	o.lv=[0,1,2,3,4].map(s=>{c.stage=s;return [lvl143(S[0],c),lvl143(pl,c)];});c.stage=2;const K=S.map(q=>safe143(q));o.houses=new Set(K.map(k=>k.key)).size;o.far=K.map(k=>k.far);o.loc=K.map(k=>k.loc);
	c.stage=3;o.s3=safe143(S[0]);c.stage=4;o.s4=safe143(S[0]);c.stage=1;c.missed=1;o.missed=lvl143(S[0],c);c.missed=0;c.stage=0;o.r0=opRisk17("kill",S[0],[]).risk;c.stage=2;const R=opRisk17("kill",S[0],[]);o.rows=R.rows.map(x=>x[0]);o.r2=R.risk;
	o.sc0=scareChance17(S[0]);S[0].sh143=safe143(S[0]).key;o.kn=safe143(S[0]).kn;o.rows2=opRisk17("kill",S[0],[]).rows.map(x=>x[0]);o.sc1=scareChance17(S[0]);delete S[0].sh143;return o;});
T(JSON.stringify(r.lv)==="[[0,0],[1,0],[2,1],[3,2],[4,3]]"&&r.missed===2,"a hotel, a guarded house, another city, a new name: one step a step of the file; plain witnesses one behind; one up after a failed attempt");
T(r.houses===3&&r.far.join()==="0,0,1,1,0"&&r.s3.far===1&&r.s4.far===2&&r.s4.loc!=="California",`five witnesses sit in three houses, the second one in another city (${r.loc[2]}); at the grand jury all leave the city, at RICO the state (${r.s4.loc})`);
T(r.rows.some(x=>/^Protected/.test(x))&&r.rows.some(x=>/^Moved/.test(x))&&r.r2>r.r0&&r.kn===1&&!r.rows2.some(x=>/^Moved/.test(x))&&r.sc1>r.sc0,`a kill is harder under protection (${r.r0} → ${r.r2}) and harder still blind; a scare needs the door`);
r=await p.evaluate(()=>{const o={},q=per(P4),c=caseOf(C4),m0=clean()+G.dirty;o.need=FIND143.pay.need(c,q)!=="";findHouse143(q.id,"pay");o.refused=clean()+G.dirty===m0;
	const ch=FIND143.tail.ch;FIND143.tail.ch=0;const ts=V143.tailSeen;V143.tailSeen=0;findHouse143(q.id,"tail");o.fail=!safe143(q).kn&&m0-(clean()+G.dirty)===4000;o.wait=fwait143(q,"tail");findHouse143(q.id,"tail");o.once=m0-(clean()+G.dirty)===4000;
	FIND143.call.ch=1;q.known.fam=1;findHouse143(q.id,"call");FIND143.tail.ch=ch;V143.tailSeen=ts;FIND143.call.ch=.25;o.kn=safe143(q).kn;o.loc=safe143(q).loc;c.stage=3;o.moved=safe143(q).kn;c.stage=2;pfile17(q.id);const P=document.querySelector("#modal .pf17");o.block=!!P.querySelector(".sh143");
	delete q.sh143;pfile17(q.id);o.btn=document.querySelectorAll("#modal .pf17 [data-fh143]").length;document.querySelector("#modal").classList.remove("on");return o;});
T(r.need&&r.refused&&r.fail&&r.wait===7&&r.once&&r.kn===1&&r.moved===0&&r.block&&r.btn===4,`finding the door: the payroll needs a badge, a failed tail costs its money and waits a week, the call home found ${r.loc}; when the step rises they are moved and we are blind again`);

console.log("4. reasons to talk");
r=await p.evaluate(()=>{const o={},c=file("drug","wat",2);window.C5=c.id;mk("Loyal One",{loy:100,home:"wat"});mk("Shaky One",{loy:10,home:"wat"});mk("Third One",{loy:50,home:"wat"});Object.assign(V143.talk,T0);
	const L=tkCands143(c),a=L.find(x=>x.n==="Loyal One"),s=L.find(x=>x.n==="Shaky One");o.a=a&&a.ch;o.s=s&&s.ch;o.why=WHY143.length;o.uniq=new Set(WHY143.map(w=>w[1])).size;o.fam=L.some(x=>x.n==="Luis Virelli");
	Object.assign(V143.talk,{base:1,min:1,max:1,hear:1});const day=Math.floor(G.t);talkMonth143(day);const E=G.v143.ev.filter(e=>e.st==="open");o.n=E.length;o.inC=E.filter(e=>e.c===c.id).length;const e=E.find(x=>x.c===c.id);window.E1=e.id;o.kn=e.kn;o.due=e.due-day;
	o.need=needsAll64().some(x=>x.id==="tk143:"+e.id);o.al=G.alerts.some(a=>/has a reason to talk/.test(a.title));o.strip=/data-tk143/.test(strip143(c));Object.assign(V143.talk,T0);quiet();return o;});
T(r.a>0&&r.a<r.s&&r.s<=.05&&!r.fam&&r.why>=30&&r.uniq===r.why,`${r.why} small problems; a month's chance is ${(r.a*100).toFixed(1)} in 100 for a loyal one and ${(r.s*100).toFixed(1)} for a shaky one — never nothing`);
T(r.n>=1&&r.n<=2&&r.inC===1&&r.kn===1&&r.due===10&&r.need&&r.al&&r.strip,"at most one a file and two a month; somebody tells us: an alert, Needs you and the buttons on the file, ten days before the detectives use it");
r=await p.evaluate(()=>{const o={},c=caseOf(C5),V=G.v143,e=V.ev.find(x=>x.id===E1),m0=clean()+G.dirty,rat=n=>c.ppl.map(per).some(q=>q&&q.crew===n&&q.role==="rat");V.ev.forEach(x=>{if(x!==e&&x.st==="open")x.st="void";});
	tkFix143(e.id,"pay");o.paid=m0-(clean()+G.dirty)===WHY143[e.w][2]&&e.st==="paid";
	const T=V143.talk,sv={turn:T.turn,turnLoy:T.turnLoy,lawCh:T.lawCh,witTurn:T.witTurn};const day=Math.floor(G.t);
	const e2=newTalk143(c,{n:"Shaky One",pid:""},day);e2.kn=1;T.turn=1;T.turnLoy=0;days(10);o.talked=e2.st==="talked"&&rat("Shaky One");o.guard=(c.ppl.map(per).find(q=>q&&q.crew==="Shaky One")||{}).guard;
	const e3=newTalk143(c,{n:"Loyal One",pid:""},Math.floor(G.t));e3.kn=1;tkFix143(e3.id,"move");o.moved=e3.st==="moved"&&crewStatus("Loyal One")==="sent away";
	const e4=newTalk143(c,{n:"Third One",pid:""},Math.floor(G.t));e4.kn=1;const lw=G.v42.law;G.v42.law={};const m1=clean()+G.dirty;tkFix143(e4.id,"law");o.noLaw=e4.st==="open"&&clean()+G.dirty===m1;G.v42.law={x:{t:0}};T.lawCh=1;tkFix143(e4.id,"law");o.law=e4.st==="law"&&m1-(clean()+G.dirty)===4000;G.v42.law=lw;
	const q=wit(c,{w:8});q.st="scared";const g0=q.guard,e5=newTalk143(c,{n:q.name,pid:q.id},Math.floor(G.t));T.witTurn=1;due143(e5,Math.floor(G.t)+10);o.wit=e5.st==="talked"&&q.st==="free"&&q.guard===g0+1;
	const e6=newTalk143(c,{n:"Third One",pid:""},Math.floor(G.t));e6.kn=0;T.turn=0;T.turnMin=0;days(10);o.quiet=e6.st==="held"&&!rat("Third One");T.turnMin=.25;Object.assign(T,sv);return o;});
T(r.paid&&r.moved&&r.noLaw&&r.law,"we can pay the problem away, send the person away for 60 days, or send a lawyer (only with one on our books)");
T(r.talked&&r.guard>=2&&r.wit&&r.quiet,"left alone, ten days later they talk under protection — one of ours as a rat, a silenced witness willing again; or they keep quiet");

console.log("5. the page");
await p.evaluate(()=>{const c=caseOf(C4);c.stage=2;const g=wit(c,{w:8});Object.assign(V143.sus,S0);killed17(g,"the job");nobody();const e=newTalk143(c,{n:"Third One",pid:""},Math.floor(G.t));e.kn=1;G.ui.c17=c.id;});await p.waitForTimeout(150);
await go("fin","Cases");
r=await p.evaluate(()=>{const v=document.querySelector(".view.page.on"),S=v.querySelector(".st143"),o={strip:!!S};if(S){o.cards=S.querySelectorAll(".card").length;o.clean=!!S.querySelector("[data-cp143]");o.tk=S.querySelectorAll("[data-tk143]").length;o.h4=!!S.querySelector("h4");o.houses=S.querySelectorAll(".cdr14 div").length;}
	const B=[...v.querySelectorAll(".nm78,.bx78 b,[data-bx78]")].map(x=>x.textContent.trim()).filter(x=>/GONE/.test(x));o.box=B.length;o.txt=v.textContent.includes("THE GONE, THE GUARDED, THE TALK");return o;});
T((r.strip&&r.cards===3&&r.clean&&r.tk===3&&r.h4)||(!r.strip&&r.txt),r.strip?"the file shows the gone, the protection and the reasons to talk in one part of three cards":"the part folds into a name box of its own on this height");
r={over:await over()};T(r.over<=0,"the page still fits the view");
r=await p.evaluate(()=>{const e=G.v143.ev.find(x=>x.st==="open"&&x.c===C4);go64({go:["tk143",C4]});const a=G.ui.c17===C4;const g=caseOf(C4).ppl.map(per).find(q=>q&&canClean143(q));go64({go:["cl143",g.id]});const pop=!!document.querySelector("#modal.on [data-cl143]");document.querySelector("#modal").classList.remove("on");
	return {a,pop,kinds:!!KIND117.cl143&&!!KIND117.tk143,tut:(TUTOR["fin|Cases"]||"").includes("THE GONE")};});
T(r.a&&r.pop&&r.kinds&&r.tut,"Needs you goes to the file and to the popup; the ⓘ explains the numbers");
await shut();

console.log("6. a v142 save");
r=await p.evaluate(()=>{let e="";const o={};try{const g=JSON.parse(JSON.stringify(G));delete g.v143;Object.values(g.cs17.ppl).forEach(q=>{delete q.g143;delete q.sh143;delete q.ft143;});g.cs17.cases.forEach(c=>{delete c.tie143;delete c.sure143;});
	const c0=g.cs17.cases.find(c=>c.id===C4),h=Object.values(g.cs17.ppl).find(q=>q.case===C4&&q.st==="free"&&q.role==="witness");h.st="held";h.held={since:g.t,until:0,mode:"",loc:"a basement"};G=upgrade(g);
	o.before=!G.v143&&!Object.values(G.cs17.ppl).some(q=>q.g143);days(35);o.g=!!per(h.id).g143;o.told=!!per(h.id).g143.told;o.open=openCases().length;o.dead=Object.values(G.cs17.ppl).filter(q=>q.st==="dead"&&!q.g143).length;}catch(x){e=x.message;}document.querySelector("#modal").classList.remove("on");o.e=e;return o;});
T(!r.e&&r.before&&r.g&&r.told&&r.dead>0,`a save from before loads by itself: a person held is missed from today, the old dead (${r.dead}) open nothing, and 35 days run`);
console.log(`\nv143: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
