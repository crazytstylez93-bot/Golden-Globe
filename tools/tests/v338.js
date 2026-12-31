// v338 (Session 124): the blood oath is for the family and its friends, one job pop-up, the first kill, who does it.
// 1. A hired hand with loyalty 95 is offered nowhere (needs, alert, HOW, the oath list, the seat of a made man); a real friend and a family member are.
//    By hand the hired hand still gets it with BY MY WORD (golden rule 26).
// 2. The job tile opens ONE pop-up: GIVE A JOB / CHANGE JOB, ADD A JOB, GIVE BLOOD OATH, PERFORM FIRST KILL (PROMOTE and FIRE with a job).
// 3. The oath by real clicks through the deal sheet; then the tile is green with ✓ and its hover shows the date. A made man has killed nobody yet.
// 4. The first kill by real clicks: tile, target, the order with this person; the kill lands; ✓, and a hover with date, dead, way, ledger; the links open the page of the dead and the ledger.
// 5. Who does it: Bone 17, La Cattedrale, hired professionals in one drop-down, column titles, the First kill stamp only on who has one, the target never in it.
// 6. CHANGE JOB takes the old seat away once the new one is given, and not before; ADD A JOB keeps it.
// 7. A kill on a mission counts as a first kill and stands in the ledger.
// 8. No state in a new game, an older save loads (its v245 kills come over, the -1 marks do not), a month runs, no page errors, no small letters, the pop-ups fit.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440),SH=process.env.SHOT;const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(/v338/.test(m.text()))errs.push(m.text().slice(0,200));});
const ev=(f,a)=>p.evaluate(f,a),wait=ms=>p.waitForTimeout(ms),click=s=>p.locator(s).first().click({timeout:5000}).catch(e=>T(false,"click "+s+": "+e.message.split("\n")[0]));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await wait(900);await ev(()=>{pause();document.querySelector('#modal').classList.remove('on');STK32.length=0;});};
const shut=()=>ev(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;tipX47();});
const shot=async n=>{if(SH){await wait(700);await p.screenshot({path:path.join(SH,'v338_'+n+'.png')});}};
const fit=()=>ev(()=>{const P=document.querySelector('#modal .pop'),R=P.getBoundingClientRect(),z=e=>parseFloat(getComputedStyle(e).fontSize)*e.currentCSSZoom;return {f:R.top>=-1&&R.bottom<=innerHeight+1&&R.right<=innerWidth+1,s:[...P.querySelectorAll('.ti338 b,.ti338 small,.pr338 b,.pr338 span,.lr307 b,.lr307 span')].filter(e=>e.offsetWidth&&e.textContent.trim()&&z(e)<18).length};});
await p.goto(URL);await start();console.log("seed "+await ev(()=>G.seed));
let r=await ev(()=>({st:G.v338===undefined}));T(r.st,"a new game carries v338 state");
const A="Adriano “Adri” Romano",V="Vittorio “Vic” Bellini";
// 1
r=await ev(([A,V])=>{v130Fix().mig=1;storyShow=function(){};G.cash=5e6;G.dirty=5e6;quiet13(()=>{[A,V].forEach(n=>{if(!G.crew.includes(n))join50(n);});for(let i=0;i<4;i++)hand24("enforcer","sla");});
 const H=G.crew.filter(n=>n!=="Luis Virelli"&&!bg131(n)&&!G.fam22.p[n]);H.forEach(n=>{G.recruits[n]=G.recruits[n]||{day:0};G.recruits[n].loy=95;G.recruits[n].day=-60;});window.HH=H[0];G.trust[A]=88;G.trust[V]=60;G.crew.forEach(n=>{G.crewState[n]={st:"idle",until:0};});
 const F=Object.keys(G.fam22.p).find(n=>n!=="Luis Virelli"&&adult22(G.fam22.p[n])&&G.fam22.p[n].dd==null&&!G.crew.includes(n));quiet13(()=>join50(F));G.trust[F]=90;if(G.recruits[F])G.recruits[F].loy=90;G.crewState[F]={st:"idle",until:0};window.FF=F;
 const L=LS307.made().rows.map(x=>x.n),al=(()=>{try{return items117({id:"n13:🩸",kind:"x"});}catch(e){return null;}})();
 const S={role:"made",cur:"",t:"x"},rows=f=>{try{return f(S).map(x=>x.n);}catch(e){return [];}};const all=[famL98,crewL98,recL98,conL98].flatMap(rows);
 return {h:H.length,kh:kin338(H[0]),fr:friend130(H[0]),ka:kin338(A),kf:kin338(F),list:[L.includes(A),L.includes(V),L.includes(F),H.some(h=>L.includes(h))],ready:G.crew.filter(ready338),how:oath107(),st:st40(H[0],"oath",who24(H[0]),kind40(H[0])),seat:[all.length,all.filter(n=>!made307(n)&&!kin338(n))],kids:Object.keys(G.fam22.p).filter(n=>!adult22(G.fam22.p[n])&&kin338(n)).length};},[A,V]);
T(r.h>=4&&r.kh===""&&!r.fr&&r.ka==="friend"&&r.kf==="family","who is family or friend: "+JSON.stringify([r.h,r.kh,r.fr,r.ka,r.kf]));
T(r.list.join()==="true,true,true,false","the oath list: "+r.list);T(r.ready.includes(A)&&!r.ready.includes(V)&&r.ready.length===2,"ready for the oath: "+r.ready);
T(r.how&&r.how!==""&&r.st[0]==="r"&&/family/i.test(r.st[1]),"a hired hand is told why: "+JSON.stringify([r.how,r.st]));T(r.seat[0]>0&&!r.seat[1].length,"the seat of a made man: "+JSON.stringify(r.seat));T(r.kids===0,"a minor counts for the oath");
r=await ev(([A,V])=>{list307(Object.assign(LS307.made(),{id:"made"}));const R=n=>[...document.querySelectorAll('#modal .lr307:not(.hd338)')].find(x=>x.querySelector('b').textContent===n);return {a:R(A).querySelector('.buy').textContent,v:R(V).querySelector('.buy').textContent,t:R(V).innerText.includes("60 of 75"),h:!!document.querySelector('#modal .lr307.hd338')};},[A,V]);T(/SWEAR IN/.test(r.a)&&r.v==="NOT READY"&&r.t&&r.h,"the list says who is ready: "+JSON.stringify(r));await shut();
r=await ev(()=>{swear307(window.HH,{});const M=document.querySelector('#modal'),t=M.innerText;return {no:/FAMILY OR FRIEND\s*No/i.test(t),sw:!!M.querySelector('[data-sw307]')};});T(r.no&&!r.sw,"the ceremony for a hired hand: "+JSON.stringify(r));
await click('#modal [data-sx307="word"]');await wait(300);r=await ev(()=>({m:!!G.made[window.HH],o:oath338(window.HH)}));T(r.m&&r.o.h==="w"&&r.o.d===Math.floor(await ev(()=>G.t)),"by my word: "+JSON.stringify(r));await shut();
// 2
await ev(n=>prof24(n),A);await wait(700);await click('#modal .jb205');await wait(500);
r=await ev(()=>{const M=document.querySelector('#modal');return {t:[...M.querySelectorAll('.ti338')].map(x=>x.querySelector('b').textContent),d:M.querySelectorAll('.ti338.done').length};});
T(r.t.join()==="GIVE A JOB,GIVE BLOOD OATH,PERFORM FIRST KILL"&&r.d===0,"the job pop-up without a job: "+JSON.stringify(r));r=await fit();T(r.f&&!r.s,"the job pop-up: fits "+r.f+" small "+r.s);await shot('job');
// 3
await ev(()=>{window._rf=refP46b;refP46b=()=>0;});const c0=await ev(()=>clean()+G.dirty);await click('#modal [data-ja205="oath"]');await wait(400);await shot('oath');await click('#modal [data-sw307]');await wait(300);await click('#deal72 [data-d72="ok"]');await wait(1500);
r=await ev(([n,c])=>({m:!!G.made[n],o:oath338(n),k:kill338(n),paid:c-clean()-G.dirty}),[A,c0]);T(r.m&&r.o.h==="c"&&r.o.d!=null&&r.paid===10000,"the paid oath: "+JSON.stringify(r));T(r.k===null,"a made man carries a first kill he never did");
await shut();await ev(n=>job205(n),A);await wait(500);await p.locator('#modal .ti338.done').first().hover();await wait(400);
r=await ev(()=>{const t=document.querySelector('#tip');return {d:document.querySelectorAll('#modal .ti338.done').length,v:t.style.display!=="none",t:t.innerText,g:getComputedStyle(document.querySelector('#modal .ti338.done')).borderTopColor};});T(r.d===1&&r.v&&/Blood oath/.test(r.t)&&/\d{4}/.test(r.t)&&/ceremony/.test(r.t),"the hover of the oath: "+JSON.stringify(r));
// 4
await ev(()=>{W.people.slice(0,12).forEach(x=>{G.known[x.id]=1;});});await click('#modal [data-ja205="kill"]');await wait(500);
r=await ev(()=>{const M=document.querySelector('#modal');return {h:(M.querySelector('.lr307.hd338')||{innerText:""}).innerText.replace(/\n+/g,"|"),n:M.querySelectorAll('.lr307:not(.hd338)').length,p:M.querySelectorAll('.lr307 [data-p24]').length,tip:document.querySelector('#tip').style.display};});
T(/Name\|Gang\|Where\|Opinion/.test(r.h)&&r.n>=6&&r.p>=r.n,"the targets: "+JSON.stringify(r));T(r.tip==="none","an old hover stays in the way");r=await fit();T(r.f&&!r.s,"the targets: fits "+r.f+" small "+r.s);await shot('targets');
const X=await ev(()=>document.querySelector('#modal .lr307:not(.hd338) b').textContent);await click('#modal .lr307:not(.hd338) button.buy');await wait(700);
r=await ev(()=>{const M=document.querySelector('#modal .pop.bl46');if(!M)return {no:1};return {w:BL46.w.kill,g:M.querySelector('[data-gr338]').value,chip:[...M.querySelectorAll('.ch338')].map(x=>x.textContent).join(),rail:!!M.querySelector('.rl114 .bl46c'),go:!M.querySelector('#bgo46')||!M.querySelector('#bgo46').disabled};});
T(r.w==="crew:"+A&&r.g==="c"&&/Adri/.test(r.chip)&&r.rail,"the order opens with this person: "+JSON.stringify(r));r=await fit();T(r.f&&!r.s,"the kill pop-up: fits "+r.f+" small "+r.s);await shot('who');
// 5
r=await ev(()=>{const s=document.querySelector('#modal [data-gr338]');return {o:[...s.options].map(x=>x.textContent),h:[...document.querySelectorAll('#modal .pr338.hd338 span')].map(x=>x.textContent).join("|")};});T(r.o.length===3&&/Bone 17/.test(r.o[0])&&/La Cattedrale/.test(r.o[1])&&/Hired professionals/.test(r.o[2])&&/Name\|.*Shooting\|.*Loyalty\|First kill/.test(r.h),"the drop-down: "+JSON.stringify(r));
await ev(([V,X])=>{G.v46b.bones[V]=0;ledAdd46b("kill","Shot in the street","a runner",[V],{dist:"sla",first:[V]});blood46(X);},[V,X]);await wait(300);await p.selectOption('#modal [data-gr338]','b');await wait(500);
r=await ev(V=>{const M=document.querySelector('#modal');return {n:M.querySelectorAll('.pk46b.pr338').length,st:[...M.querySelectorAll('.sp338')].map(x=>x.dataset.cd338.slice(5)),all:[...M.querySelectorAll('.pkl46b [data-pc46b]')].map(x=>x.dataset.pc46b).filter(n=>side338(n)!=="b").length,face:M.querySelectorAll('.pk46b.pr338 .pk98').length,w:BL46.w.kill};},V);
T(r.n>=4&&r.st.join()===V&&!r.all&&r.face===r.n&&r.w==="crew:"+A,"Bone 17: "+JSON.stringify(r));await shot('bone');
await p.locator('#modal .sp338').first().hover();await wait(400);r=await ev(()=>document.querySelector('#tip').innerText);T(/First kill/.test(r)&&/a runner/.test(r)&&/Shot in the street/.test(r),"the hover of the stamp: "+r);
await p.selectOption('#modal [data-gr338]','p');await wait(400);r=await ev(()=>({g:!!document.querySelector('#modal .g338-p'),a:!!document.querySelector('#modal .lo357 [data-gosp46b],#modal .lo357 [data-ps46b]')}));T(r.g&&r.a,"hired professionals: "+JSON.stringify(r));
r=await ev(([V,X])=>{const a=pickBox338(V,"kill",KT46.find(T=>T[3].includes("crew")),null);return a.includes('data-pc46b="'+V.replace(/"/g,"&quot;")+'"');},[V,X]);T(!r,"the target can be picked as the killer");
// 4 the kill itself
r=await ev(([A,X])=>{const c=chance46;chance46=function(){const r=c.apply(this,arguments);r.c=100;return r;};const n=G.v46.jobs.length;ACT46.order(X,"kill",KT46.find(T=>T[3].includes("crew"))[0],"crew:"+A,"");const J=G.v46.jobs[n];chance46=c;return {j:!!J,team:J&&J.team};},[A,X]);T(r.j&&r.team.join()===A,"the order: "+JSON.stringify(r));
await shut();r=await ev(([A,X])=>{const J=G.v46.jobs.find(j=>j.n===X);let k=null;for(let i=0;i<30&&!k;i++){J.st="run";try{G.v46.dead&&delete G.v46.dead[X];}catch(e){}J.c=100;J.ch=100;J.p=1;G.t=Math.max(G.t,J.d1)+1;res46(J);k=kill338(A);}document.querySelector('#modal').classList.remove('on');try{close245();}catch(e){}G.crewState[A]={st:"idle",until:0};return k;},[A,X]);
T(r&&r.v===X&&r.t&&r.w.includes(A),"the first kill is written down: "+JSON.stringify(r));await wait(800);await ev(()=>{try{close245();}catch(e){}});await shut();
await ev(n=>job205(n),A);await wait(500);await p.locator('#modal .ti338.done').nth(1).click();await wait(400);
r=await ev(()=>({st:TIP47.stick,t:document.querySelector('#tip').innerText,l:[...document.querySelectorAll('#tip [data-go337]')].map(x=>x.dataset.go337)}));T(r.st&&/Killed/.test(r.t)&&/How/.test(r.t)&&/Date/.test(r.t)&&r.l.includes("p|"+X)&&r.l.includes("led|"+A),"the card of the first kill stays: "+JSON.stringify(r));await shot('killcard');
await p.locator('#tip [data-go337^="led"]').click();await wait(900);r=await ev(()=>({tab:G.ui.tab,t:document.querySelector('#v-fin').innerText}));T(r.tab==="fin"&&r.t.includes(X)&&/A kill/.test(r.t),"the ledger opens on the kills: "+r.tab);
await ev(n=>job205(n),A);await wait(500);await p.locator('#modal .ti338.done').nth(1).click();await wait(300);await p.locator('#tip [data-go337="p|'+X+'"]').click();await wait(700);r=await ev(X=>{const m=document.querySelector('#modal');return m.classList.contains('on')&&m.innerText.includes(X.split(" ")[0]);},X);T(r,"the dead person's page opens from the card");await shut();
// 6
r=await ev(n=>{const o={};G.sc24.lt=G.sc24.lt||{};G.sc24.lt.sla=n;const J=real205(jobs205(n)).filter(j=>!(j.o==="c"&&j.r===1));job205(n);o.t=[...document.querySelectorAll('#modal .ti338 b')].map(x=>x.textContent).join();o.j=J[0]&&J[0].t;pick338(n);o.pend=!!CH338;swap338();o.kept=G.sc24.lt.sla===n;G.v43c=G.v43c||{};G.v43c.cmd=G.v43c.cmd||{};G.v43c.cmd["Los Angeles"]=n;swap338();o.gone=G.sc24.lt.sla!==n;o.neu=G.v43c.cmd["Los Angeles"]===n;o.end=CH338===null;
 G.sc24.lt.sla=n;job205(n);act338(n,"give");give205(n);swap338();o.add=G.sc24.lt.sla===n&&G.v43c.cmd["Los Angeles"]===n;return o;},V);
T(/^CHANGE JOB,ADD A JOB,/.test(r.t)&&/PROMOTE,FIRE$/.test(r.t),"the job pop-up with a job: "+r.t);T(r.pend&&r.kept&&r.gone&&r.neu&&r.end,"CHANGE JOB: "+JSON.stringify(r));T(r.add,"ADD A JOB keeps both");await shut();
// 7
r=await ev(()=>{const n=G.crew.find(n=>n!=="Luis Virelli"&&!bg131(n)&&!G.fam22.p[n]&&G.v46b.bones[n]==null),P=W.people.find((x,i)=>i>8&&!gone(x)),k0=G.v46b.dl.length;resolveMission({id:"t338",act:"kill",tgt:{type:"ppl",id:P.id,dist:P.dist,f:P.fac},team:[n],risk:-5,leader:n});const k=kill338(n);try{close245();}catch(e){}return {k,add:G.v46b.dl.slice(0,G.v46b.dl.length-k0).filter(e=>!e.gn).length,x:P.name};});T(r.k&&r.k.v===r.x&&r.add===1,"a kill on a mission, once in the ledger: "+JSON.stringify(r));
r=await ev(V=>{G.sc24.lt.watts=V;const S=spots338(V).length;pick338(V);document.querySelector('#modal').classList.remove('on');swap338();return [CH338===null,spots338(V).length===S];},V);T(r.join()==="true,true","CHANGE JOB closed without a choice takes nothing: "+r);
// 8
await ev(()=>{refP46b=window._rf;document.querySelector('#modal').classList.remove('on');});
const sv=await ev(()=>{const a=G.crew.filter(n=>n!=="Luis Virelli"&&!["dead"].includes(crewStatus(n)));const o=JSON.parse(JSON.stringify(G));delete o.v338;o.v46b.bones={};o.v46b.dl=[];o.v245=o.v245||{};o.v245.bl={};o.v245.bl[a[0]]=2;o.v245.bl[a[1]]=-1;const g=G;G=o;v338Fix();const r={a:o.v46b.bones[a[0]],b:o.v46b.bones[a[1]],k:kill338(a[0]),m:!!oath338(Object.keys(G.made)[0])};G=g;return r;});
T(sv.a===2&&sv.b===undefined&&sv.k&&sv.m,"an older save: "+JSON.stringify(sv));
await ev(()=>{delete G.v338;save();});await p.reload();await start();r=await ev(()=>({v:G.v338,c:G.crew.length,j:(()=>{job205(G.crew[1]);return document.querySelectorAll('#modal .ti338').length;})()}));T(r.c>4&&r.j>=3,"a saved game loads: "+JSON.stringify(r));await shut();
r=await ev(()=>{const e=[];for(let i=0;i<31;i++){try{G.t+=1;dayTick(Math.floor(G.t));}catch(x){e.push(x.message);}}const L=LS307.made().rows.map(x=>x.n);return {e,l:L.filter(n=>!kin338(n)).length,rd:G.crew.filter(ready338).filter(n=>!kin338(n)).length};});T(!r.e.length&&!r.l&&!r.rd,"a month: "+JSON.stringify(r));
T(!errs.length,"page errors: "+errs.slice(0,3));console.log("v338 H="+H+": "+ok+" passed, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
