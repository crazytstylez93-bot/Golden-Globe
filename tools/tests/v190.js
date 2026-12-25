// v190 (Session 112): abroad and the prosecutor — part 3 of docs/MONEY_PLAN.md.
// 1. banks in countries we reach (none at the start; open, carry money there, the month's room, a frozen account); 2. trade invoices (a run carries one; landed: booked; seized: a money piece);
// 3. the loan back (lands clean, marks nothing); 4. good-guy projects (the Foundation first; clean or from an account; the ribbon, the calmer district, the Foundation's line);
// 5. the prosecutor's letter (only at the grand jury, once a file; four answers); 6. the page; 7. an old save.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v190/.test(m.text()))errs.push(m.text().slice(0,200));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
let r=await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');const out={fresh:!G.v190};/* the world calendar may hold a banking clampdown on any day: the test switches it off and checks it by hand */on163=()=>null;G.cash=5e6;G.bank=5e6;G.dirty=9e6;G.rep.respect=50;
 out.none=ctrs190().length;manage("fin","Banks Abroad");out.lock=/No country reached yet/.test(document.querySelector('#v-fin').textContent);out.sec=G.ui.sub.fin+"/"+G.ui.sec26["fin|"+G.ui.sub.fin];
 const pl=allPlaces23().concat(typeof pcZones120==="function"?pcZones120():[]),it=pl.find(x=>ctryOf162(x.id)==="Italy"),ae=pl.find(x=>ctryOf162(x.id)==="United Arab Emirates");out.it=it&&it.id;out.ae=ae&&ae.id;
 if(it)G.own.push({id:"t190a",dist:it.id,k:"front",spec:SPECS.find(s=>s.k==="front").id,name:"Test house — Italy",ic:"🏠",ready:0});if(ae)G.own.push({id:"t190b",dist:ae.id,k:"front",spec:SPECS.find(s=>s.k==="front").id,name:"Test house — Emirates",ic:"🏠",ready:0});
 out.reach=ctrs190().join(",");const cl=clean();out.no=open190("Australia");out.ok=open190("Italy");out.paid=Math.round(cl-clean());out.twice=open190("Italy");out.B=bank190("Italy");out.seed=bank190("Narnia").sec===bank190("Narnia").sec&&bank190("Narnia").sec>=30;return out;});
T(r.fresh&&r.none===0&&r.lock&&r.sec==="The Books/Banks Abroad","at the start no country is reached: the page says so ("+r.sec+"), no state before first use");
T(r.it&&r.ae&&/Italy/.test(r.reach)&&/United Arab Emirates/.test(r.reach)&&!r.no&&r.ok&&r.paid===40000&&!r.twice,"an account opens only where we stand ("+r.reach+"): $40,000 without a lawyer, once a country");
T(r.B.sec===45&&r.B.fee===0.03&&r.B.days===3&&r.seed,"each country its secrecy, fee and days (Italy 45 / 3% / 3 days); an unknown country by the seed");

r=await p.evaluate(()=>{const V=v190Fix(),A=V.acc.Italy,out={};out.suit=!dep190("Italy",100000)&&V.mv.length===0;/* v191: cash crosses a border only through the shell chain */[1,2,3].forEach(i=>v189Fix().sh.push({id:"t"+i,nm:"Test Shell "+i,nom:"Test Nominee "+i,day:0,ready:0,dark:0,fr:0,env:1,loy:0}));out.hops=hops189().length;const d0=G.dirty;out.ok=dep190("Italy",100000);out.left=Math.round(d0-G.dirty);out.bal0=A.bal;out.mv=V.mv[0]&&V.mv[0].net;out.in=V.mv[0]&&V.mv[0].arr-Math.floor(G.t);
 dep190("Italy",9e6);out.cap=Math.round(d0-G.dirty);out.full=!dep190("Italy",1000);out.sm=v189Fix().sm;out.mw=Math.round(Object.values(v188Fix().mw).reduce((t,x)=>t+x,0));for(let i=0;i<12;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}out.bal=A.bal;
 const k=frozen190("Italy");on163=(q,c)=>q==="bank"&&c==="Italy"?{k:"bank"}:null;out.clamp=frozen190("Italy");on163=()=>null;const RV=rv163;rv163=c=>c==="Italy"?-70:RV(c);out.enemy=frozen190("Italy");rv163=RV;A.frz=Math.floor(G.t)+30;out.fz=frozen190("Italy");out.noMove=!dep190("Italy",1000)&&!loan190("Italy",1000);A.frz=0;out.k=k;
 const b0=clean(),od=JSON.stringify(v188Fix().odd);V.lm=0;out.capL=loanCap191();out.loan=loan190("Italy",100000);out.b1=A.bal;out.net=V.mv.filter(m=>m.home).reduce((t,m)=>t+m.net,0);V.lm=loanCap191();out.more=loan190("Italy",1000);V.lm=0;out.same=JSON.stringify(v188Fix().odd)===od;for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}out.home=clean()-b0>=out.net;return out;});
T(r.suit&&r.hops===3,"v191: without a shell no cash crosses the border");
T(r.ok&&r.left===100000&&r.bal0===0&&r.mv===85000&&r.in===12,"$100,000 sent to Italy through three shells: 3% + 3 × 4%, 3 + 3 × 3 days ("+r.mv+", "+r.in+")");
T(r.cap===250000&&r.full&&r.bal===212500&&r.sm===250000,"a bank takes $250,000 a month; it uses the chain's room; after twelve days it is booked ("+r.bal+", "+r.sm+", "+r.mw+")");
T(!r.k&&/clampdown/.test(r.clamp)&&/enemy/.test(r.enemy)&&/frozen by a court/.test(r.fz)&&r.noMove,"a banking clampdown, an enemy government or a court freezes the account: nothing moves in or out");
T(r.loan&&r.capL>=60000&&r.b1===212500-Math.min(100000,r.capL)&&r.net===Math.round(Math.min(100000,r.capL)*.98)&&r.home&&r.same&&!r.more,"the loan back lands clean at 2% and marks no books; a month's loans stop at what the paper trail explains ("+r.capL+")");

console.log("2. invoices");
r=await p.evaluate(()=>{const V=v190Fix(),A=V.acc.Italy,out={},EV=()=>C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0);v175Fix();
 const b0=A.bal;V.inv.push({run:901,c:"Italy",amt:50000,n:"Test → LA",d:Math.floor(G.t)});step175({id:901,r:0,n:"Test → LA",p:{},kg:400,L:[{t:"van",risk:0,days:1,b:"stash"}],i:0},Math.floor(G.t));out.land=Math.round(A.bal-b0);out.gone=V.inv.length;document.querySelector('#modal').classList.remove('on');
 const e0=EV(),b1=A.bal;V.inv.push({run:902,c:"Italy",amt:50000,n:"Test → LA",d:Math.floor(G.t)});step175({id:902,r:0,n:"Test → LA",p:{},kg:400,L:[{t:"van",risk:101,days:1,b:"stash",a:"none"}],i:0},Math.floor(G.t));out.ev=EV()-e0;out.lost=A.bal===b1&&V.inv.length===0;
 /* a real go175 with its insides stubbed: the wrapper must attach an invoice to the new run */
 const W=why175,LG=legs175,LD=load175,RC=rec173;let e="";try{why175=()=>"";legs175=()=>[{t:"van",cost:0,days:1,risk:0,b:"stash"}];load175=()=>({coke:1000});rec173=()=>{};const d0=G.dirty;out.go=go175({id:77,f:"t190a",k:"ship",d:"t190a",n:"Italy → LA"},Math.floor(G.t),true);out.inv=V.inv[0]&&V.inv[0].amt;out.to=V.inv[0]&&V.inv[0].c;out.took=Math.round(d0-G.dirty);
  A.inv=0;const n=V.inv.length;G.v175.run.length=0;go175({id:78,f:"t190a",k:"ship",d:"t190a",n:"Italy → LA"},Math.floor(G.t),true);out.off=V.inv.length===n;A.inv=1;}catch(x){e=x.message;}why175=W;legs175=LG;load175=LD;rec173=RC;out.e=e;G.v175.run.length=0;V.inv.length=0;return out;});
T(r.land===49500&&r.gone===0,"a landed run books its invoice in the account (1%)");
T(r.ev>=1&&r.lost,"a seized run exposes the invoice: the money is gone and a money piece is written");
T(!r.e&&r.inv===150000&&r.to==="Italy"&&r.took===150000&&r.off,"a run to or from the country carries an invoice of $150 a kilo into its account; with INVOICES OFF none "+r.e);

console.log("4. projects");
r=await p.evaluate(()=>{const V=v190Fix(),A=V.acc.Italy,out={};out.noFn=!start190("hall",null,"clean");foundFn189();document.querySelector('#modal').classList.remove('on');prg189("sch",1);const line0=fnLine189();
 const D=prjDists190();out.d=D.length;out.home=D.every(d=>!ctryOf162(d)||/United States|USA/.test(ctryOf162(d)));const cl=clean();out.a=start190("hall",D[0],"clean");out.paid=Math.round(cl-clean());out.twice=!start190("hall",D[0],"clean");
 A.bal=500000;const cl2=clean();out.b=start190("clinic",D[0],"Italy");out.fromAcc=A.bal===250000&&clean()===cl2;out.poor=!start190("church",D[0],"Italy");
 const h0=G.heat[D[0]],base0=heatBase90(findPlace(D[0]));G.t=V.prj.hall.d1-1;V.prj.clinic.d1=V.prj.hall.d1+50;const i0=G.rep.image;G.t+=1;dayTick(Math.floor(G.t));/* another story may hold the screen after a jump of 75 days: the ribbon waits its turn */for(let i=0;i<6&&V.q.length;i++){document.querySelector('#modal').classList.remove('on');flush190();}const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.key=chain184({id:"ribbon190_hall"},"night","story")[0];
 const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;ch[0].click();out.img=G.rep.image-i0;document.querySelector('#modal').classList.remove('on');out.done=!!V.prj.hall.done&&!V.prj.clinic.done;out.base=base0-heatBase90(findPlace(D[0]));out.line=fnLine189()-line0;
 dayTick(Math.floor(G.t));out.once=!document.querySelector('#modal').classList.contains('on');return out;});
T(r.noFn&&r.d>=1&&r.home&&r.a&&r.paid===180000&&r.twice,"the Foundation builds: not before it is founded; the sports hall for $180,000 clean, at home, once");
T(r.b&&r.fromAcc&&r.poor,"the clinic is paid straight from the account in Italy (no clean money moves); an account too thin builds nothing");
T(r.title==="The Youth Sports Hall"&&r.ch===3&&r.key==="story_ribbon_hall"&&r.img===5&&r.done&&r.once,"when it opens: the ribbon poster with three answers and its own picture, image +5, once");
T(r.base===6&&r.line===20000,"its district is 6 calmer for good and the Foundation explains $20,000 more gifts a month");

console.log("5. the prosecutor");
r=await p.evaluate(()=>{const V=v190Fix(),out={},day=Math.floor(G.t),EV=()=>C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0);open190("United Arab Emirates");document.querySelector('#modal').classList.remove('on');V.acc.Italy.bal=400000;V.acc["United Arab Emirates"].bal=100000;
 C17().cases.forEach(c=>{if(c.kind==="money")c.closed=1;});const c=case17Add("money","a test file",5,"dtla",{});c.stage=2;V.q.length=0;subTick190(day);out.early=V.q.length;c.stage=3;subTick190(day);out.q=V.q.length;subTick190(day);out.once=V.q.length===1;
 out.ansI=ans190("Italy");out.ansU=ans190("United Arab Emirates");flush190();const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.key=chain184({id:"subpoena190"},"night","story")[0];const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;out.first=ch[0].textContent;
 ch[0].click();document.querySelector('#modal').classList.remove('on');out.moved=V.acc.Italy.bal===0&&V.acc["United Arab Emirates"].bal>=100000*0.5+380000-1;
 /* the Emirates may have answered the first letter (frozen): the test thaws it and picks the answer by its words, not by its place */V.acc.Italy.bal=400000;V.acc["United Arab Emirates"].bal=0;V.acc["United Arab Emirates"].frz=0;V.q.push({k:"sub",cid:"t1"});flush190();const b0=clean();[...document.querySelectorAll('#modal .ch')].find(x=>/Close the account/.test(x.textContent)).click();document.querySelector('#modal').classList.remove('on');out.closed=!V.acc.Italy;/* read the loan itself: other money can land in the same days */out.home=V.mv.filter(m=>m.home&&m.c==="Italy").reduce((t,m)=>t+m.net,0);for(let i=0;i<4;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}out.landed=clean()-b0>=360000&&!V.mv.some(m=>m.home);
 /* letting the bank answer: over many seeds it answers about as often as ans190 says, and an answer takes half and freezes the rest */
 const k0=G.seed;let hit=0,ok=true;for(let i=0;i<60;i++){G.seed=k0+"|s"+i;V.acc.Albania={bal:100000,d:0,m:0,inv:1,frz:0};const e0=EV();if(answer190("Albania","k")){hit++;ok=ok&&V.acc.Albania.bal===50000&&V.acc.Albania.frz>Math.floor(G.t)&&EV()>e0;}else ok=ok&&V.acc.Albania.bal===100000;}G.seed=k0;delete V.acc.Albania;out.hit=hit;out.ok=ok;out.want=ans190("Albania");document.querySelector('#modal').classList.remove('on');return out;});
T(r.early===0&&r.q===1&&r.once,"the prosecutor writes abroad only when a money file reaches the grand jury, once a file");
T(r.title==="A Letter Rogatory"&&r.ch===4&&r.key==="story_subpoena"&&/Move it to United Arab Emirates/.test(r.first)&&r.ansI>r.ansU,"the poster: four answers, its own picture; a secret bank answers less readily (Italy "+r.ansI+"%, the Emirates "+r.ansU+"%)");
T(r.moved&&r.closed&&r.home===360000&&r.landed,"moving it costs 5%; closing the account brings 90% home clean");
T(r.ok&&r.hit>=Math.round(60*r.want/100)-14&&r.hit<=Math.round(60*r.want/100)+14,"a bank that answers gives up half and freezes the rest, with a money piece ("+r.hit+" of 60 at "+r.want+"%)");

console.log("6. the page");
r=await p.evaluate(()=>{const V=v190Fix();if(!V.acc.Italy)open190("Italy");document.querySelector('#modal').classList.remove('on');V.acc.Italy.bal=900000;V.acc.Italy.m=0;G.dirty=2e6;dep190("Italy",50000);V.inv.push({run:999,c:"Italy",amt:60000,n:"Naples → Los Angeles",d:Math.floor(G.t)});
 manage("fin","Banks Abroad");const v=document.querySelector('#v-fin'),out={};out.rows=v.querySelectorAll('tbody tr').length;out.send=v.querySelectorAll('[data-dp190]').length;out.lend=v.querySelectorAll('[data-ln190]').length;out.open=v.querySelectorAll('[data-ao190]').length;out.prj=v.querySelectorAll('.rw190 .bx188')[0].querySelectorAll('.fr188').length;out.from=v.querySelectorAll('[data-pa190]').length;
 out.fit=v.scrollHeight<=v.clientHeight+2&&document.documentElement.scrollHeight<=innerHeight+1;out.wide=document.documentElement.scrollWidth<=innerWidth+1;out.tut=/letter|prosecutor/.test(TUTOR["fin|Banks Abroad"]);out.ic=ICON26["Banks Abroad"];
 const iv=v.querySelector('[data-iv190="Italy"]');iv.click();out.off=V.acc.Italy.inv===0;V.acc.Italy.inv=1;V.inv.length=0;const R=rows187();out.pics=R.length;out.all=["story_subpoena","story_ribbon_clinic","story_ribbon_hall","story_ribbon_school","story_ribbon_church"].every(k=>R.some(x=>x.k===k&&x.d.length>40));return out;});
T(r.rows>=2&&r.send>=1&&r.lend>=1&&r.prj>=4&&r.from>=1&&r.off&&r.tut&&r.ic,"Finances › The Books › Banks Abroad: a row a country with SEND, LEND and the invoices switch; the four projects, one payable from the account");
T(r.fit&&r.wide,"the page fits one view");
T(r.pics===111&&r.all,"each of the five pop-ups has its own picture row ("+r.pics+" rows)");
if(process.env.SHOT){await p.waitForTimeout(600);await p.evaluate(()=>manage("fin","Banks Abroad"));await p.waitForTimeout(600);await p.screenshot({path:path.resolve(__dirname,'../../docs/reference/v62/v190_abroad.jpg'),type:'jpeg',quality:82});}

console.log("7. an old save");
r=await p.evaluate(()=>{manage("fin","Laundering");G.own=G.own.filter(o=>!/^t190/.test(o.id));delete G.v190;const t=JSON.stringify(G);G=upgrade(JSON.parse(t));return !/"v190":/.test(t)&&!G.v190;});const gone=r;await p.waitForTimeout(300);
r=await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');let e="";try{for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}}catch(x){e=x.message;}const idle=!G.v190;try{manage("fin","Banks Abroad");}catch(x){e=x.message;}return {e,idle,has:!!G.v190,acc:G.v190?Object.keys(G.v190.acc).length:-1};});
T(gone&&!r.e&&r.idle&&r.has&&r.acc===0,"a save from before v190 loads and runs 40 days untouched; the page then opens with no account "+JSON.stringify(r));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v190: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
