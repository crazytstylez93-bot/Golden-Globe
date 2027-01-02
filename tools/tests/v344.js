// v344 (Session 125): activities at real prices, seven chairs, crews that fit, one security crew, made men off the street, second jobs, MAKE RUNNER.
// 1. No state in a new game; the prices of the activities, the next evening, less each time.
// 2. Seven chairs with English names; an older save keeps who sits where.
// 3. The crews: no guards in the bagging and warehouse crew, one scientist and one cook in a lab.
// 4. The security crew: four sizes at his prices, a real click through the deal sheet, the bill, the head guard, moving, an HQ.
// 5. Made men and associates: out of the job lists and the fixed crews, the first kill stays, the oath shows and seats who takes over.
// 6. A second job: who may have which, real clicks (deal sheet), nobody gets busy, a holding that is not founded waits.
// 7. MAKE RUNNER: a friend joins and the ranks open; closed for a child, the dead, prison and who will not.
// 8. An older save (guards, presser, upgrades, a made man in a team) becomes the new shape, once.
// 9. A month runs, save and load, no page errors, every pop-up fits.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440),SH=process.env.SHOT;const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}},J=JSON.stringify;
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(/v344/.test(m.text()))errs.push(m.text().slice(0,200));});
const ev=(f,a)=>p.evaluate(f,a),wait=ms=>p.waitForTimeout(ms),click=s=>p.locator(s).first().click({timeout:5000}).catch(e=>T(false,"click "+s+": "+e.message.split("\n")[0]));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await wait(900);await ev(()=>{pause();document.querySelector('#modal').classList.remove('on');STK32.length=0;window.SS=storyShow;storyShow=function(){};celebrate=function(){};setInterval(()=>document.querySelectorAll('.rc112,.stamp19').forEach(e=>e.remove()),150);});};
const shut=()=>ev(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;tipX47();});
const shot=async n=>{if(SH){await wait(900);await p.screenshot({path:path.join(SH,'v344_'+n+'.png')});}};
const fit=()=>ev(()=>{const P=document.querySelector('#modal .pop');if(!P)return {f:false};const R=P.getBoundingClientRect();return {f:R.top>=-1&&R.bottom<=innerHeight+1&&R.right<=innerWidth+1,c:[...P.querySelectorAll('button,b')].filter(e=>e.getClientRects().length&&e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflow!=='visible'&&e.clientWidth).map(e=>e.textContent.slice(0,30)).slice(0,4)};});
await p.goto(URL);await start();console.log("seed "+await ev(()=>G.seed));
T(await ev(()=>G.v344===undefined),"a new game carries v344 state");
const A="Adriano “Adri” Romano",V="Vittorio “Vic” Bellini",S="Silvano “Silk” Grimaldi",D="Donato “Doni” Mancini";
// 1
let r=await ev(()=>{G.cash=5e6;G.dirty=5e6;G.t=30;});
r=await ev(()=>{const all=ACT33.map(x=>a33(x[0]));const lo=Math.min(...all.map(a=>a.base)),hi=Math.max(...all.map(a=>a.base));const s1=all.find(a=>a.raw==="s1"),x6=all.find(a=>a.raw==="x6"),c1=all.find(a=>a.raw==="c1");return {n:all.length,lo,hi,s1:s1.base,x6:x6.base,c1:[price33(c1,1,0),price33(c1,3,0)]};});
T(r.lo<=4&&r.hi===5e6&&r.s1===4&&r.x6===5e6,"the prices of the activities: "+J(r));T(r.c1[0]===7000&&r.c1[1]===14000,"a guest more is a plane seat more: "+J(r.c1));
r=await ev(()=>{const a=a33("s8"),pa=payAny;let q=0;payAny=v=>{q+=v;return pa(v);};quiet13(()=>host33("s8",[],false));const paid=q,o=out344();q=0;quiet13(()=>host33("s8",[],false));const second=q;payAny=pa;G.t+=1;return {base:a.base,paid,o:!!o,second,next:!out344(),less:[less344(10,0),less344(10,1),less344(10,4)]};});
T(r.paid===r.base&&r.o&&r.second===0&&r.next,"one evening out a day: "+J(r));T(r.less.join()==="10,5,2","a repeat brings less "+J(r.less));
// 2
r=await ev(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v344;g.hc={"Il Notaio":"Paolo Virelli","Watchfather":"Vincent Virelli","Flow Bishop":"Mando Virelli"};old344(g);return {n:HIGH_COMMAND.map(h=>h[0]),hc:g.hc};});
T(r.n.length===7&&r.n.join()==="The Don,Underboss,Consigliere,The Chemist,The Farmer,Head of Muscle,The Money Man","seven chairs "+J(r.n));T(J(r.hc)===J({"The Money Man":"Paolo Virelli","Head of Muscle":"Vincent Virelli"}),"an older save keeps who sits where "+J(r.hc));
// 3
r=await ev(()=>({t:CREWT.trap.slots,w:CREWT.wh.slots,l:CREWT.lab.slots,f:CREWT.farm.slots,p:!!ROLES.presser,s:!!ROLES.scientist}));
T(!r.t.guard&&!r.w.guard&&r.t.overseer===1&&r.l.scientist===1&&r.l.cook===1&&r.l.guard===2&&r.f.guard===2&&!r.p&&r.s,"the crews "+J(r));
// 4
r=await ev(([A,V,S])=>{v130Fix().mig=1;v339Fix();G.cash=9e6;G.dirty=9e6;G.t=30;G.rep.respect=60;
 quiet13(()=>{[A,V,S].forEach(n=>join50(n));for(let i=0;i<14;i++)hand24("enforcer","sla");for(let i=0;i<4;i++)hand24("driver","sla");});G.crew.forEach(n=>{if(n!=="Luis Virelli"){G.crewState[n]={st:"idle",until:0};if(G.recruits[n])G.recruits[n].loy=90;}});
 window.B={};for(const k of ["trap","safe","wh","lab","front"])for(const s of SPECS.filter(s=>s.k===k).map(s=>s.id)){const n=G.own.length;try{buyBuilding(s,"watts")}catch(e){}if(G.own.length>n){const x=G.own[G.own.length-1];x.ready=0;B[k]=x.id;break;}}
 window.HH=G.crew.filter(n=>n!=="Luis Virelli"&&!G.fam22.p[n]&&![A,V,S].includes(n));for(let i=0;i<3;i++)G.fleet.push({id:"zf"+i,v:Object.keys(VBY)[0],crew:[]});document.querySelector('#modal').classList.remove('on');STK32.length=0;
 return {b:Object.keys(B),p:[2,4,5,6].map(price344)};},[A,V,S]);
T(r.b.length===5,"five buildings "+J(r.b));T(r.p.join()==="27500,57750,98000,180000","his four prices "+J(r.p));
await ev(()=>guardOne87(B.wh));await wait(400);r=await fit();T(r.f&&!r.c.length,"the security window fits "+J(r));await shot('crew');
r=await ev(()=>{const b=document.querySelector('#modal [data-gp87]');return {t:b&&b.textContent,m:clean()+G.dirty,sz:document.querySelectorAll('#modal [data-gp87]').length};});/* v390: three kinds of teams instead of four sizes */T(/MO$/.test(r.t||"")&&r.sz===3,"the button says the monthly price "+J(r));
const m0=r.m;await p.selectOption('#modal [data-ad390="sec|g"]',"2");await wait(250);await click('#modal [data-gp87][data-k390="sec"]');await wait(400);T(await ev(m=>!gd87(B.wh).n&&clean()+G.dirty===m,m0),"nothing before the deal sheet is signed");await shot('deal');await click('#deal72 [data-d72="ok"]');await wait(500);await ev(()=>ACT87.our390(B.wh,tms390(B.wh)[0].i));
r=await ev(m=>{const g=gd87(B.wh);return {n:g.n,h:g.h,own:g.w.length,bill:bill344(g),paid:m-clean()-G.dirty,st:g.h&&crewStatus(g.h),a:num344(B.wh)};},m0);
T(r.n===3&&r.h&&r.st==="on guard"&&r.paid>0&&r.paid<=36000&&r.a.d>20,"a Basic crew stands there "+J(r));await shut();
r=await ev(()=>{const o={};const h=gd87(B.wh).h;ACT87.tmv390(B.wh,tms390(B.wh)[0].i,B.trap);o.mv=[gd87(B.wh).n,gd87(B.trap).n,gd87(B.trap).h===h];ACT87.guard(B.trap,0);o.dn=[gd87(B.trap).n,crewStatus(h)];const q=G.v52.own[0];if(q){const s0=st86(q);do87("add390",q.id,{k:"mil",g:6,eq:4});const s=st86(q);o.hq=[s0.d,s.d,s.a,gd87(q.id).n];ACT87.guard(q.id,0);}do87("add390",B.trap,{k:"sec",g:2,eq:2});ACT87.our390(B.trap,tms390(B.trap)[0].i);const m=clean()+G.dirty,g=gd87(B.trap);o.bill=bill344(g);return o;});
T(r.mv.join()==="0,3,true"&&r.dn.join()==="0,idle","moved, then stood down "+J(r));T(r.hq&&r.hq[1]-r.hq[0]>=20&&r.hq[1]<80&&r.hq[2]>10,"an HQ gets its crew, on its own scale "+J(r.hq));
// 5
r=await ev(([A])=>{newRaid24(A,(freeCars24()[0]||{}).id);const fc=freeCars24()[0];newScouts24(B.trap,HH.find(n=>crewStatus(n)==="idle"),fc&&fc.id);G.v46b.bones={};const g=gd87(B.trap),x=HH.filter(n=>crewStatus(n)==="idle")[0];g.w.push(x);g.n++;const o=g.h;g.h=x;G.crewState[x]={st:"on guard",until:1e12};window.GX=x;
 return {lead:G.sc24.raids[0].lead===A,heir:heirs344(A).map(y=>[y.t,!!y.m]),hg:heirs344(x).map(y=>y.t)};},[A]);T(r.lead&&r.heir.length===1&&r.heir[0][1]&&/^Head guard/.test(r.hg[0]),"who takes over "+J(r));
await ev(A=>{v339Fix().fr[A]={d:1,w:"word"};swear307(A,{});},A);await wait(400);r=await ev(()=>document.querySelector('#modal').innerText);T(/RAIDING TEAM\s*→ /i.test(r),"the oath shows it "+r.slice(-160));r=await fit();T(r.f,"the oath fits "+J(r));await shot('oath');
await click('#modal [data-sx307="word"]');await wait(500);
r=await ev(A=>{const g=gd87(B.trap);word129(GX,"made");swore338(GX,"w");return {lead:G.sc24.raids[0].lead,job:[job308(A),job308(HH.find(n=>!G.made[n]&&crewStatus(n)==="idle"))],free:free338().includes(A),st:[crewStatus(A),crewStatus(GX)],gd:g.w.includes(GX),v9:v9Fits(A,"guard")};},A);
T(r.lead&&r.lead!==A&&!r.job[0]&&r.job[1]&&r.st.join()==="idle,idle"&&!r.gd&&!r.v9,"made men leave the teams "+J(r));T(r.free,"the first kill stays open");
r=await ev(A=>{G.v46b.bones[A]=30;const x=free338().includes(A);return {x,l:lead344().includes(A)};},A);T(!r.x&&!r.l,"after the first kill it closes too "+J(r));await shut();
// 6
r=await ev(([A,V,S])=>{ACT308.mm("Los Angeles",A);ACT308.as(A,V);word129(S,"made");G.hc.Underboss=S;quiet13(()=>{ACT43C.cmd("Los Angeles",HH[4]);ACT43C.crown("Los Angeles",HH[5]);});const K=[A,V,S,HH[4],HH[5],HH[6],"Luis Virelli"].map(kind344);men169.k=null;return {K,lead:lead344()[0]===V||lead344()[0]===HH[4],chip:[chip344(S),chip344(HH[5])].map(x=>x.replace(/<[^>]*>/g,""))};},[A,V,S]);
T(r.K.join()==="made,asso,council,lead,,,","who may have a second job "+J(r.K));T(r.lead,"commanders and associates lead the teams first");T(/SECOND JOB|⏳/.test(r.chip[0])&&!r.chip[1],"the open place on the card "+J(r.chip));
await shut();await ev(()=>{let o=G.own.find(o=>o.k==="trap"&&v10Ready(o)&&!gd87(o.id).n);if(!o){buyBuilding(SPECS.find(s=>s.k==="trap"&&specFits(s,"sla")).id,"sla");o=G.own[G.own.length-1];o.ready=0;}openLocation(o.id);});await wait(700);await p.click('#modal .nc122[data-ba39b^="gd87|"]');await wait(500);T(await ev(()=>!!document.querySelector('#modal .gd87p')),"THIS HOUSE NEEDS a security crew: one click opens its window");
await shut();await ev(()=>manage("crew","Street Crews"));await wait(900);await p.click('#v-crew [data-ad81="sec"]');await wait(400);r=await ev(()=>[document.querySelector('#modal').innerText,document.querySelectorAll('#modal [data-ls307]').length]);await p.click('#modal [data-ls307]');await wait(400);const sg=await ev(()=>!!document.querySelector('#modal .gd87p'));T(/which building/i.test(r[0])&&r[1]>=3&&sg,"ADD at Security crews lists the buildings, one click opens the window "+J([r[1],sg]));
await shut();await ev(()=>manage("crew","Organigram"));await wait(900);r=await ev(()=>[...document.querySelectorAll('.view.page.on .sj344')].filter(x=>x.getClientRects().length).length);T(r>=2,"the chips stand in the Organigram: "+r);await shot('org');
await ev(A=>{(G.v321b=G.v321b||{}).own=0;/* the runner starts with the shops ours; here Nonna still holds them */document.querySelector('.view.page.on [data-sj344="'+A+'"]').click();},A);await wait(400);r=await ev(()=>({t:document.querySelector('#modal').innerText,b:[...document.querySelectorAll('#modal [data-ls307]')].map(b=>b.textContent)}));T(/Head of Board/.test(r.t)&&/Operational Manager/.test(r.t),"what fits a made man "+J(r.b));r=await fit();T(r.f&&!r.c.length,"the list fits "+J(r));await shot('second');
r=await ev(()=>[/Nonna's shops/.test(document.querySelector('#modal').innerText),!!document.querySelector('#modal [data-hb344]'),!!document.querySelector('#modal [data-ch321]')]);T(r[0]&&!r[1]&&r[2],"Nonna's board seats are hers until the chair is bought "+J(r));await ev(A=>{G.v321b.own=1;sign247();document.querySelector('#modal').classList.remove('on');STK32.length=0;second344(A);},A);await wait(300);
r=await ev(A=>{const b=document.querySelector('#modal [data-hb344]');return {k:b&&b.dataset.hb344,m:clean()+G.dirty};},A);
if(r.k){const m1=r.m;await click('#modal [data-hb344]');await wait(400);T(await ev(()=>/25,000/.test((document.querySelector('#deal72')||{}).innerText||"")),"the fee on the sheet");await click('#deal72 [data-d72="ok"]');await p.waitForFunction(k=>{const [s,n]=k.split("|");return br35(s).head===n;},r.k,{timeout:8000}).catch(()=>{});r=await ev(([k,m,A])=>{const [s,n]=k.split("|");return {h:br35(s).head===n,paid:m-clean()-G.dirty,st:crewStatus(A),held:held344(A).map(x=>x[1]),mm:v308Fix().mm["Los Angeles"]===A};},[r.k,m1,A]);T(r.h&&r.paid===25000&&r.st==="idle"&&r.mm&&/^Head of Board/.test(r.held[0]),"Head of Board beside the first job "+J(r));}else T(false,"no board seat in the list");await shut();
r=await ev(V=>{second344(V);const x=document.querySelector('#modal').innerText;return /raiding team/i.test(x)&&/Operational Manager/.test(x);},V);T(r,"an associate may do both");await shut();
r=await ev(()=>{const n=HH[4];second344(n);const x=document.querySelector('#modal').innerText;return [/raiding team/i.test(x),/Operational Manager|Head of Board/.test(x)];});T(r[0]&&!r[1],"a commander leads teams only "+J(r));await shut();
// 7
r=await ev(D=>{const P=G.fam22.p,kid=Object.keys(P).find(n=>!adult22(P[n])),dead=Object.keys(P).find(n=>adult22(P[n])&&P[n].dd!=null),off=(W2.bribes.find(b=>!G.crew.includes(b.n)&&!friend130(b.n))||{}).n;return {kid:shut344(kid),dead:dead?shut344(dead):"x",off:shut344(off),d:shut344(D),L:shut344(HH[0])};},D);
T(r.kid&&r.dead&&r.off&&!r.d&&!r.L,"for whom it is closed "+J(r));
await ev(D=>job205(D),D);await wait(400);r=await ev(()=>[...document.querySelectorAll('#modal [data-rn344]')].map(b=>b.textContent));T(r.length===1&&/MAKE RUNNER/.test(r[0]),"the tile "+J(r));await shot('job');await shut();
await ev(D=>open205(D,"b"),D);await wait(300);r=await fit();T(r.f,"the step fits "+J(r));await click('#modal [data-go344]');await wait(500);r=await ev(D=>[G.crew.includes(D),!!document.querySelector('#modal .pop.pr50'),rung50(D,"b")],D);T(r[0]&&r[1]&&r[2]===0,"a runner, and the ranks open "+J(r));await shut();
// 8
r=await ev(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v344;const lab=g.own.find(o=>o.k==="lab"),tr=g.own.find(o=>o.k==="trap"),I=HH.filter(n=>crewStatus(n)==="idle"&&!G.made[n]);g.staffRole=g.staffRole||{};g.staff[lab.id]=[I[0],I[1],I[2]];g.staffRole[lab.id+"|"+I[0]]="cook";g.staffRole[lab.id+"|"+I[1]]="cook";g.staffRole[lab.id+"|"+I[2]]="presser";g.staff[tr.id]=[I[3]];g.staffRole[tr.id+"|"+I[3]]="guard";tr.up38={lv:{guards:2},job:[]};g.v87.gd={};
 mig344(g);const one=JSON.stringify(g);mig344(g);return {lab:g.staff[lab.id].map(n=>g.staffRole[lab.id+"|"+n]).sort(),tr:g.staff[tr.id].length,gd:g.v87.gd[tr.id],ex:g.v344.ex[tr.id],up:tr.up38.lv,same:one===JSON.stringify(g)};});
T(r.lab.join()==="cook,scientist"&&r.tr===0&&r.gd&&r.gd.n===2&&r.gd.old===1&&r.gd.w.length===1&&r.ex===1&&!r.up.guards&&r.same,"an older save "+J(r));
// 8b. the Path pays at once, plans, medals and the next story do not wait for the clock
await shut();r=await ev(()=>{const i=cur59().i,S0=LSTEPS[i].g[1];window.G1=[i,S0];LSTEPS[i].g[1]=()=>[1,1];window.CG=checkGoal;checkGoal=function(){};manage("missions","The Path");return {i,due:has78("path:"+i),d:G.dirty};});await wait(700);
let q=await ev(()=>[...document.querySelectorAll('#v-missions [data-dn344]')].map(b=>[b.textContent,getComputedStyle(b).backgroundImage]));T(q.length===2&&/COMPLETE/.test(q[0][0])&&/86, 133, 47/.test(q[0][1]),"a finished step is green on the list and in HOW "+J(q));
await p.click('#v-missions .sr59 [data-dn344]');await wait(400);q=await ev(d=>[G.dirty-d,!!document.querySelector('#modal.on .rc78'),paid344(G1[0]),cur59().i],r.d);T(q[0]>=10000&&q[1]&&q[2]&&q[3]>r.i,"the click pays and shows the reward "+J(q));await shut();
q=await ev(()=>{const d=G.dirty,i=G1[0];ACT78.done(i);checkGoal=CG;checkGoal();const x=G.dirty-d,due=has78("path:"+i),l=G.lad;LSTEPS[i].g[1]=G1[1];document.querySelector('#modal').classList.remove('on');return [x,due,l];});T(q[0]===0&&!q[1]&&q[2]>r.i,"never paid twice "+J(q));
q=await ev(()=>{const K=Object.keys(MP22)[0],D=G.mp22.done,k=Object.keys(MP22[K].steps).find(i=>D[K+"|"+i]==null),X=MP22[K].steps[k].x,A=MP22[K].steps[k].assets;MP22[K].steps[k].x=()=>[];MP22[K].steps[k].assets=[];G.mp22.init=1;check344();const ok=D[K+"|"+k]!=null&&has78("mp:"+K+"|"+k);MP22[K].steps[k].x=X;MP22[K].steps[k].assets=A;return ok;});T(q,"a finished plan step counts the same moment");
await shut();await ev(()=>{storyShow=SS;localStorage.setItem("gg-nw344","1");G.story=G.story||{q:[],last:-99,done:{}};G.story.pend=null;G.story.q=[];storyQueue("c113_0",0);renderTop();});await wait(2800);q=await ev(()=>[document.querySelector('#modal').classList.contains('on')&&!!document.querySelector('#modal .ch'),G.story.q.length]);T(q[0]&&!q[1],"the story after it opens by itself, time standing still "+J(q));
await ev(()=>{storyShow=function(){};localStorage.setItem("gg-nw344","0");document.querySelector('#modal').classList.remove('on');G.story.pend=null;});await shut();
// 9
r=await ev(()=>{const g0=JSON.stringify(gd87(B.trap)),m=clean()+G.dirty;for(let i=0;i<33;i++){G.t+=1;dayTick(Math.floor(G.t));}const j=JSON.parse(JSON.stringify(G)),u=upgrade(j);return {n:gd87(B.trap).n,same:JSON.stringify(u.v87.gd)===JSON.stringify(G.v87.gd),day:G.t};});T(r.same,"a month, save and load "+J(r));
T(!errs.length,"page errors "+J(errs.slice(0,4)));
console.log(`v344: ${ok} ok, ${bad} bad`);await b.close();process.exit(bad?1:0);})();
