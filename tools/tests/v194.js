// v194 (Session 112): the world — part 3 of docs/NONPROFIT_PLAN.md.
// 1. the lobbying desk (needs, the fee, the chance, granted / refused, the monthly money, the auditor, the year's end); 2. the watchdog (three steps, the cut, back down);
// 3. chapters abroad (needs, paid from the account, the cap) and the seat at the table (governments, banks); 4. a relief appeal after a storm (four answers); 5. the screens; 6. an old save.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v194|v193|v192/.test(m.text()))errs.push(m.text().slice(0,200));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
let r=await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();const off=()=>document.querySelector('#modal').classList.remove('on');off();const out={};on163=()=>null;G.cash=9e6;G.bank=9e6;G.dirty=9e6;G.rep.respect=60;G.rep.image=5;foundFn189();off();
 const d=dists192()[0],N=open192("found","youth",d);off();const C=GRANT194[0],S=GRANT194[1];out.n0=lobbyNeed194(N,C);N.t=1;out.n1=lobbyNeed194(N,C);window.PB=payB97;payB97=()=>[{id:"o1",n:"Councilman Test Rossi",scope:"c:Los Angeles"},{id:"o2",n:"Captain Test Gallo",scope:"d:"+d}];out.n2=lobbyNeed194(N,C);out.n3=lobbyNeed194(N,S);
 N.tr=50;out.fee=grFee194(C);out.ch=grCh194(N,C);const F=frac;window.FR=F;frac=function(a,b){return b==="gr194"?.99:F.apply(this,arguments);};const c0=clean();out.fail=lobby194(N.id,"city")===false;out.paid=Math.round(c0-clean());out.wait=lobbyNeed194(N,C);N.gt=Math.floor(G.t)-91;
 frac=function(a,b){return b==="gr194"?0:F.apply(this,arguments);};out.win=lobby194(N.id,"city")===true;off();out.gr=N.gr&&{m:N.gr.m,end:N.gr.end-Math.floor(G.t),aud:N.gr.aud-Math.floor(G.t)};out.one=lobbyNeed194(N,C);frac=F;return out;});
T(/City size/.test(r.n0)&&/On our payroll/.test(r.n1)&&r.n2===""&&/State size/.test(r.n3),"the lobbying desk: a grant needs the size and an official of its level on our payroll");
T(r.fee===9600&&r.ch===65,"the dinners cost 10% of the year ($9,600); the chance is 30 + half the trust + 10 a further official ("+r.ch+"%)");
T(r.fail&&r.paid===9600&&/Refused/.test(r.wait),"refused: the dinners are spent and the desk waits 90 days");
T(r.win&&r.gr&&r.gr.m===8000&&r.gr.end===360&&r.gr.aud===180&&/One grant/.test(r.one),"granted: $8,000 a month for a year, an auditor at half time, one grant a non-profit");
r=await p.evaluate(()=>{const out={},N=G.v192.np[0],off=()=>document.querySelector('#modal').classList.remove('on');N.sk=1;N.tr=70;N.don=0;N.last=0;const day0=Math.floor(G.t);let day=day0;do{day++;}while(dateOf(day).d!==1);const b0=G.bank;G.v192.img=0;daily194(day);out.pay=Math.round(G.bank-b0);out.work=G.v192.img;out.last=N.last;
 N.gr.aud=day;N.tr=70;daily194(day+31>0?day:day);out.audOk=!!N.gr&&N.gr.aud===0&&N.tr===75;N.gr.aud=day;N.sk=2;const e0=C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0);daily194(day);out.audBad=!N.gr&&C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0)>e0;N.sk=1;off();
 N.tr=70;N.gr={k:"city",m:8000,end:day,aud:0,d:0};daily194(day);out.end=!N.gr;N.wd=0;off();return out;});
T(r.pay===2400&&r.work===5600&&r.last===8000,"on the 1st the grant pays: our cut lands, the rest is real work, and it explains as much in gifts");
T(r.audOk&&r.audBad,"the auditor signs at trust 50 with an honest cut (trust +5); a greedy cut ends the grant with a money piece");
T(r.end,"after its year the grant stops and the desk can ask again");

console.log("2. the watchdog");
r=await p.evaluate(()=>{const out={},N=G.v192.np[0],off=()=>document.querySelector('#modal').classList.remove('on');N.wd=0;N.tr=30;N.last=0;const l0=line192(N);watch194(N,1);out.w1=N.wd;out.l1=line192(N)===l0;watch194(N,2);out.w2=N.wd;out.l2=line192(N)/l0;N.gr={k:"city",m:8000,end:9e9,aud:0,d:0};let day=Math.floor(G.t);do{day++;}while(dateOf(day).d!==1);N.wd=1;N.tr=30;const b0=G.bank;daily194(day);out.frozen=N.wd===2&&G.bank===b0;delete N.gr;
 const e0=C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0);watch194(N,3);out.w3=N.wd;out.ev=C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0)-e0;N.tr=65;watch194(N,4);out.down=N.wd;N.tr=50;N.wd=1;watch194(N,5);out.stay=N.wd;N.wd=0;off();return out;});
T(r.w1===1&&r.l1&&r.w2===2&&r.l2===.5&&r.frozen,"trust under 35 on a 1st: a reporter, then the charity board's audit — gifts explain half and the grant is frozen");
T(r.w3===1&&r.ev>=1&&r.down===0&&r.stay===1,"the third step is a money piece and the reporter starts again; trust 60 steps it down, between it stays");

console.log("3. chapters and the table");
r=await p.evaluate(()=>{const out={},V=G.v192,N=V.np[0],off=()=>document.querySelector('#modal').classList.remove('on'),day=Math.floor(G.t);N.t=2;out.n0=chNeed194(N,"Italy");N.t=3;out.n1=chNeed194(N,"Italy");const A=v190Fix().acc;A.Italy={bal:150000,d:day,m:0,inv:0,frz:0};A.Mexico={bal:0,d:day,m:0,inv:0,frz:0};A.Brazil={bal:0,d:day,m:0,inv:0,frz:0};out.n2=chNeed194(N,"Italy");
 const cap0=cap192(N),c0=clean();out.a=openCh194(N.id,"Italy");off();out.fromAcc=A.Italy.bal===50000&&clean()===c0;out.cap=cap192(N)/cap0;out.twice=chNeed194(N,"Italy");out.b=openCh194(N.id,"Mexico");off();out.clean=Math.round(c0-clean())===100000;out.max=chNeed194(N,"Brazil");A.Mexico.frz=day+30;
 const rv0=rv163("Italy"),an0=ans190("Italy"),anB=ans190("Brazil");out.t0=!V.table;N.t=4;out.t1=table194(day);off();out.rv=rv163("Italy")-rv0;out.an=an0-ans190("Italy");out.other=ans190("Brazil")===anB;out.in=chIn194("Italy")&&!chIn194("Brazil");return out;});
T(/National size/.test(r.n0)&&/An account in Italy/.test(r.n1)&&r.n2==="","a chapter needs a National non-profit and an account in that country");
T(r.a&&r.fromAcc&&Math.abs(r.cap-1.15)<.001&&/has a chapter/.test(r.twice)&&r.b&&r.clean&&/2 chapters/.test(r.max),"paid from the account there when it can, else clean; +15% donors each; two at National size");
T(r.t0&&r.t1&&r.rv===5&&r.an>=10&&r.other&&r.in,"International with two chapters: a seat at the table — those governments +5, their banks answer less readily ("+r.rv+", −"+r.an+")");

console.log("4. a relief appeal");
r=await p.evaluate(()=>{const out={},V=G.v192,N=V.np[0],off=()=>document.querySelector('#modal').classList.remove('on');off();V.q.length=0;V.rel={};const NW=now163;now163=()=>[{k:"storm",kind:"hurricane",city:"Naples",ctry:"Italy",d0:1,d1:5},{k:"storm",kind:"typhoon",city:"Manila",ctry:"Philippines",d0:1,d1:5}];const day=Math.floor(G.t);daily194(day);
 const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.ch=document.querySelectorAll('#modal .ch').length;out.key=chain184({id:"relief194"},"night","story")[0];off();daily194(day);out.once=V.q.length===0&&!document.querySelector('#modal.on');
 const pool=Math.round(cap192(N)*2/1000)*1000;out.pool=pool;const run=i=>{V.rel={};V.q.length=0;daily194(day);const c=[...document.querySelectorAll('#modal .ch')][i];c.click();off();};
 N.tr=50;N.last=0;V.img=0;V.kn={};let b0=G.bank;run(0);out.A={bank:Math.round(G.bank-b0),tr:N.tr,work:V.img,kn:kn193(N),last:N.last};
 N.tr=50;const d0=G.dirty,a0=G.v190.acc.Italy.bal;run(1);out.B={moved:Math.round(d0-G.dirty),acc:Math.round(G.v190.acc.Italy.bal-a0),tr:N.tr};
 N.tr=50;N.wd=0;b0=G.bank;run(2);out.C={bank:Math.round(G.bank-b0),tr:N.tr,wd:N.wd};const c0=clean();run(3);out.D=Math.round(c0-clean());now163=NW;N.wd=0;N.tr=70;const R=rows187();out.rows=R.length;return out;});
T(r.title==="After the Storm"&&r.ch===4&&r.key==="story_relief194"&&r.once,"a storm where a non-profit has a chapter: one appeal a storm, four answers, its own picture");
T(r.A.bank===Math.round(r.pool*.1)&&r.A.tr===55&&r.A.work===r.pool-r.A.bank&&r.A.kn===2&&r.A.last===r.pool/2,"a full appeal raises two months of its size ("+r.pool+"): an honest cut, real work, knowledge, trust +5");
T(r.B.moved===Math.min(9e6,r.pool)&&r.B.acc===Math.round(r.B.moved*.95)&&r.B.tr===45,"the suitcase: our own cash rides in at 5% to the account there, trust −5 ("+r.B.moved+")");
T(r.C.bank===Math.round(r.pool*.6)&&r.C.tr===35&&r.C.wd===1&&r.D===10000&&r.rows===110,"skimmed: 60% to us, trust −15 and a reporter; or a quiet cheque of $10,000; 110 picture rows "+JSON.stringify([r.C,r.D,r.rows,r.pool]));

console.log("5. screens");
r=await p.evaluate(async()=>{const out={},N=G.v192.np[0],off=()=>document.querySelector('#modal').classList.remove('on');off();N.t=1;N.ch=[];delete N.gr;N.gt=null;N.wd=1;N.tr=50;manage("fin","Non-Profits");let c=document.querySelector('#v-fin [data-np192="'+N.id+'"]');out.eye=/👁️/.test(c.textContent);c.click();let P=document.querySelector('#modal.on .po192');out.rows=P.querySelectorAll('.pr192').length;out.lb=P.querySelectorAll('[data-lb194]').length;out.lock=/State size/.test(P.querySelector('.pr194').textContent);const rc=P.getBoundingClientRect();out.in=rc.bottom<=innerHeight+2&&rc.top>=-2;
 const F=frac;frac=function(a,b){return b==="gr194"?0:F.apply(this,arguments);};P.querySelector('[data-lb194="city"]').click();frac=F;out.granted=!!N.gr;const M=document.querySelector('#modal.on');out.stays=!!M;off();N.t=3;G.v190.acc.Brazil.bal=200000;pop192(N.id);const cb=document.querySelector('#modal [data-ch194="Brazil"]');out.chBtn=!!cb;cb.click();out.ch=(N.ch||[]).some(x=>x.c==="Brazil");off();manage("fin","Non-Profits");c=document.querySelector('#v-fin [data-np192="'+N.id+'"]');out.card=/🏛️/.test(c.textContent)&&/🌍 1/.test(c.textContent);
 out.fit=document.documentElement.scrollHeight<=innerHeight+2;const h=MIS108.find(x=>x.id==="gr194");out.h0=h.when();delete N.gr;N.t=1;N.wd=0;out.h1=h.when();out.tut=/lobbying desk/.test(TUTOR["fin|Non-Profits"])&&/benefit calendar/.test(TUTOR["fin|Non-Profits"])&&/Six ways/.test(TUTOR["fin|Non-Profits"]);payB97=window.PB;return out;});
T(r.eye&&r.rows===3&&r.lb===1&&r.lock&&r.in,"the file's third row: the lobbying desk (one open, the others locked), the watchdog, chapters; the file fits ("+r.rows+" rows)");
T(r.granted&&r.stays&&r.chBtn&&r.ch&&r.card&&r.fit,"LOBBY and OPEN IN … work in the file; the card shows the grant and the chapters; the page fits");
T(!r.h0&&r.h1&&r.tut,"the Consigliere whispers when a grant is within reach; the ⓘ holds all three parts");

console.log("6. an old save");
r=await p.evaluate(()=>{const out={};G.v192.np.forEach(N=>{delete N.gr;delete N.gt;delete N.wd;delete N.ch;});delete G.v192.rel;delete G.v192.table;G=upgrade(JSON.parse(JSON.stringify(G)));const N=G.v192.np[0];try{out.cap=cap192(N)===Math.round(TIER192[N.t][1]*(1+capUp193(N)));out.cut=wdCut194(N)===1;out.rv=typeof rv163("Italy")==="number";manage("fin","Non-Profits");pop192(N.id);out.pop=!!document.querySelector('#modal.on .pr194');document.querySelector('#modal').classList.remove('on');let day=Math.floor(G.t);do{day++;}while(dateOf(day).d!==1);G.t=day;dayTick(day);document.querySelector('#modal').classList.remove('on');out.ok=1;}catch(e){out.e=e.message;}
 const s=JSON.parse(JSON.stringify(G));delete s.v192;delete s.v190;delete s.v189;G=upgrade(s);try{G.t+=1;dayTick(Math.floor(G.t));out.idle=!G.v192;out.rv2=typeof rv163("Italy")==="number"&&typeof ans190("Italy")==="number";}catch(e){out.e=e.message;}return out;});
T(r.cap&&r.cut&&r.rv&&r.pop&&r.ok&&r.idle&&r.rv2,"a non-profit from before v194 loads by itself; without non-profits nothing ticks "+JSON.stringify(r));
T(errs.length===0,"no page errors: "+errs.slice(0,3).join(" | "));
console.log(`v194 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
