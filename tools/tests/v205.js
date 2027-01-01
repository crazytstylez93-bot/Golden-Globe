// v205 (Session 114): one job tile — give a job, the job card, promote, fire; WHO THEY VOUCH FOR under SOCIAL.
// 1. The file's rail: SOCIAL, the vouch tile right under it, ONE job tile, ESTATE; the four old tiles are hidden; nothing under 12 px.
// 2. The job tile by person: Luis THE DON, a child too young, an outsider grey, one of ours without a job GIVE A JOB.
// 3. GIVE A JOB: three houses; a house opens the promotion popup with its ladder lit, and it stays lit after a promotion.
// 4. Jobs: a Set Commander who is a made man and a manager holds three; the tile names the main one; the job card shows all three,
//    PROMOTE, ANOTHER JOB and FIRE; a made man without a seat is a rank, not a job.
// 5. LET GO: every seat off, loyalty −6, stays one of ours, the tile says GIVE A JOB again, an alert names the empty chair.
// 6. RETIRE WITH HONOUR: $25,000, loyalty +2, Respect +1; locked with its reason without the money or without a job.
// 7. BANISH: out of the crew, loyalty −25, fear +1, the blood among ours −5 with the why; the tile says BANISHED; called back +10.
// 8. ABDUCT / KILL: thrown out and marked — a target for the planner (family too); a child never; death takes the mark and costs the blood more.
// 9. A hustler who is fired: the crew gets a new hustler from its dealers.
// 10. No state in a new game; a saved game loads; an older save loads; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
const shut=()=>p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;});
await p.goto(URL);await start();
console.log("seed "+await p.evaluate(()=>G.seed));
let r=await p.evaluate(()=>({st:G.v205===undefined}));T(r.st,"a new game carries v205 state");
// 1
await p.evaluate(()=>{v130Fix().mig=1;const P=G.fam22.p;window.A=Object.keys(P).find(n=>n!=="Luis Virelli"&&adult22(P[n])&&!pos40(n).length&&!G.crew.includes(n));prof24(window.A);});await p.waitForTimeout(700);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),R=[...M.querySelectorAll('.b2-49>.bt49')],vis=R.filter(x=>getComputedStyle(x).display!=="none");const B=M.querySelector('.b2-49').getBoundingClientRect(),P=M.querySelector('.pop').getBoundingClientRect();
 return {all:R.length,vis:vis.map(x=>x.classList.contains('so110')?"soc":x.classList.contains('vo205')?"vouch":x.classList.contains('jb205')?"job":x.dataset.pan49||"?"),off:R.filter(x=>x.classList.contains('off205')).length,
  small:vis.flatMap(x=>[...x.querySelectorAll('b,small')]).filter(e=>parseFloat(getComputedStyle(e).fontSize)<12).length,h:vis.every(x=>x.getBoundingClientRect().height>=58),in:vis.every(x=>x.getBoundingClientRect().bottom<=P.bottom+1),job:M.querySelector('.jb205').innerText.replace(/\n/g,"|"),act:M.querySelector('.jb205').dataset.jb205};});
T(r.vis.filter(x=>x!=="?").join()==="soc,vouch,job,e"&&r.off===4,"the rail: "+r.vis+" hidden "+r.off);T(r.small===0&&r.h&&r.in,"the tiles: small "+r.small+" high "+r.h+" inside "+r.in);T(/GIVE A JOB/.test(r.job)&&r.act==="give","one of ours without a job: "+r.job);
// 2
r=await p.evaluate(()=>{const o={};const W=n=>tile205(n,who24(n),kind40(n,who24(n)));o.luis=W("Luis Virelli").b;const P=G.fam22.p,kid=Object.keys(P).find(n=>!adult22(P[n])&&P[n].dd==null);o.kid=W(kid);window.KID=kid;
 const c=CONTACTS.map(x=>x[0]).find(n=>oid204(n)&&!G.crew.includes(n));o.con=W(c);window.CON=c;return o;});
T(r.luis==="THE DON","Luis's tile: "+r.luis);T(/TOO YOUNG/.test(r.kid.b)&&!r.kid.act,"a child's tile: "+JSON.stringify(r.kid));T(r.con.cls==="x"&&!r.con.act&&/our own people/.test(r.con.s),"an outsider's tile: "+JSON.stringify(r.con));
await shut();await p.evaluate(()=>prof24(window.CON));await p.waitForTimeout(600);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),v=M.querySelector('.vo205');const o={v:v&&v.className,t:v&&v.innerText.replace(/\n/g,"|")};v.click();o.sheet=!!M.querySelector('.vo204');return o;});
T(/\bg\b/.test(r.v||"")&&/door/.test(r.t)&&r.sheet,"an outfit man's vouch tile opens the sheet: "+JSON.stringify(r));
// 3
await shut();await p.evaluate(()=>{join50(window.A);G.trust[window.A]=90;prof24(window.A);});await p.waitForTimeout(600);
await p.evaluate(()=>document.querySelector('#modal .jb205').click());await p.waitForTimeout(300);
T(await p.evaluate(()=>{const b=document.querySelector('#modal .jc205 [data-ja205="give"]');if(!b)return false;b.click();return true;}),"since v338 the tile opens the job pop-up first");await p.waitForTimeout(300);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),S=M.querySelector('.gv205');if(!S)return {no:1};const R=M.querySelector('.pop').getBoundingClientRect();return {n:S.dataset.gvn205===window.A,c:[...S.querySelectorAll('[data-gv205]')].map(x=>x.dataset.gv205).join(),small:[...S.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,fit:R.bottom<=innerHeight+1&&R.top>=-1,ii:!!M.querySelector('.hd62 .ii')};});
T(!r.no&&r.n&&r.c==="b,c,h"&&r.small===0&&r.fit&&r.ii,"GIVE A JOB: "+JSON.stringify(r));
await p.evaluate(()=>document.querySelector('#modal [data-gv205="b"]').click());await p.waitForTimeout(500);
r=await p.evaluate(()=>{const P=document.querySelector('#modal .pop.pr50');const o={pop:!!P,n:P&&P.dataset.n50===window.A,lit:P&&P.classList.contains('on205')&&P.classList.contains('o205-b'),r0:rung50(window.A,"b")};ACT50.promote(window.A,"b");const Q=document.querySelector('#modal .pop.pr50');o.r1=rung50(window.A,"b");o.again=!!(Q&&Q.classList.contains('o205-b'));return o;});
T(r.pop&&r.n&&r.lit,"the house's ladder is lit: "+JSON.stringify(r));T(r.r1===r.r0+1&&r.again,"after the promotion the ladder stays lit: "+JSON.stringify(r));
// 4
await shut();
r=await p.evaluate(()=>{const n=window.A,o={};G.made[n]=1;o.made=[real205(jobs205(n)).length,tile205(n,who24(n),kind40(n,who24(n)))];G.sc24.lt["sla"]=n;G.v43c.cmd["Los Angeles"]=n;G.v35=G.v35||{};const J=jobs205(n);o.J=J.map(j=>j.o+j.r+":"+j.t);o.rb=rung50(n,"b");const T2=tile205(n,who24(n),kind40(n,who24(n)));o.t=[T2.b,T2.s,T2.act,T2.n];return o;});
T(r.made[0]===0&&r.made[1].act==="give"&&/Made man/.test(r.made[1].s),"a made man without a seat: "+JSON.stringify(r.made));
T(r.rb===4&&r.J[0]==="b4:Set Commander"&&r.J.includes("c1:Made man"),"the jobs: "+r.J);T(r.t[0]==="SET COMMANDER"&&/Bone 17 · also Made man \(La Cattedrale\)/.test(r.t[1])&&r.t[2]==="job","the tile: "+r.t);
await p.evaluate(()=>prof24(window.A));await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('#modal .jb205').click());await p.waitForTimeout(400);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),C=M.querySelector('.jc205');if(!C)return {no:1};const R=M.querySelector('.pop').getBoundingClientRect();return {n:C.dataset.jc205===window.A,rows:[...C.querySelectorAll('.jr205')].map(x=>x.dataset.jr205).join(),acts:[...C.querySelectorAll('[data-ja205]')].map(x=>x.dataset.ja205).join(),face:!!C.querySelector('.jf205 svg,.jf205 img'),lines:C.querySelectorAll('.jr205 li').length,
  tip:(C.querySelector('.rr114')||{dataset:{}}).dataset.tip||"",small:[...C.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,fit:R.bottom<=innerHeight+1&&R.top>=-1};});
T(!r.no&&r.n&&/^b,c/.test(r.rows)&&r.acts==="change,give,kill,promote,fire"&&r.face&&r.lines>=2,"the job card: "+JSON.stringify(r));T(/trust in you/.test(r.tip),"the card's ring says where loyalty comes from");T(r.small===0&&r.fit,"the job card: small "+r.small+" fits "+r.fit);
await p.evaluate(()=>document.querySelector('#modal [data-ja205="fire"]').click());await p.waitForTimeout(400);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),S=M.querySelector('.fs205');if(!S)return {no:1};const R=M.querySelector('.pop').getBoundingClientRect();return {w:[...S.querySelectorAll('.fw205')].map(x=>x.className.match(/k-(\w+)/)[1]).join(),btn:S.querySelectorAll('[data-fr205]').length,lk:S.querySelectorAll('[data-lk205]').length,small:[...S.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length,fit:R.bottom<=innerHeight+1&&R.top>=-1,txt:S.querySelector('.fh205').textContent};});
T(!r.no&&r.w==="go,retire,ban,abduct,kill"&&r.btn+r.lk===5&&/Set Commander/.test(r.txt),"the firing sheet: "+JSON.stringify(r));T(r.small===0&&r.fit,"the firing sheet: small "+r.small+" fits "+r.fit);
// 6 (locks) then 5
r=await p.evaluate(()=>{const n=window.A,o={};G.dirty=0;const c0=G.cash;o.lk=fireSt205(n,"retire");G.dirty=100000;o.free=fireSt205(n,"retire");o.kid=fireSt205(window.KID,"ban");o.luis=fireSt205("Luis Virelli","go");return o;});
T(/\$25,000 needed/.test(r.lk)&&r.free===""&&r.kid!==""&&r.luis!=="","the locks: "+JSON.stringify(r));
r=await p.evaluate(()=>{const n=window.A,o={};const t0=G.trust[n],a0=G.alerts.length;const res=doFire205(n,"go");o.res=!!res;o.rb=rung50(n,"b");o.pos=pos40(n).filter(x=>x.key!=="made").map(x=>x.t);o.crew=G.crew.includes(n);o.dt=t0-G.trust[n];o.made=!!G.made[n];
 const T2=tile205(n,who24(n),kind40(n,who24(n)));o.tile=[T2.b,T2.act];o.al=G.alerts.slice(a0).some(a=>/chair stands empty/.test(a.title));o.lk=fireSt205(n,"go");o.cmd=G.v43c.cmd["Los Angeles"]||"";o.lt=G.sc24.lt.sla||"";return o;});
T(r.res&&r.rb<=1&&r.crew&&r.dt===6&&!r.cmd&&!r.lt,"let go: "+JSON.stringify(r));T(r.tile[0]==="GIVE A JOB"&&r.tile[1]==="give"&&r.made,"after firing GIVE A JOB is back: "+r.tile);T(r.al&&/No job to take away/.test(r.lk),"the empty chair is named; nothing left to take: "+r.al+" "+r.lk);
// 6
r=await p.evaluate(()=>{const n=window.A,o={};G.sc24.lt["sla"]=n;const t0=G.trust[n];G.trust[n]=60;const m0=clean()+G.dirty,rs=G.rep.respect||0;doFire205(n,"retire");o.m=m0-(clean()+G.dirty);o.dt=G.trust[n]-60;o.rs=(G.rep.respect||0)-rs;o.rb=rung50(n,"b");o.crew=G.crew.includes(n);return o;});
T(r.m===25000&&r.dt===2&&r.rs===1&&r.rb<=1&&r.crew,"retire with honour: "+JSON.stringify(r));
// 7
r=await p.evaluate(()=>{const n=window.A,o={};G.sc24.lt["sla"]=n;const K=kin205(n);o.kin=K.length;const kt=K.map(x=>trustOf32(x));G.trust[n]=70;const f0=G.rep.fear||0;const res=doFire205(n,"ban");o.crew=G.crew.includes(n);o.dt=70-G.trust[n];o.fear=(G.rep.fear||0)-f0;o.ban=!!G.v205.ban[n];
 o.kd=K.map((x,i)=>kt[i]-trustOf32(x));o.why=K.length?((G.v204.why[K[0]]||[]).slice(-1)[0]||{}).t:"";const T2=tile205(n,who24(n),kind40(n,who24(n)));o.tile=[T2.b,T2.act];o.lk=fireSt205(n,"kill");o.minors=K.every(x=>adult22(G.fam22.p[x]));return o;});
T(!r.crew&&r.dt===25&&r.fear===1&&r.ban,"banished: "+JSON.stringify(r));T(r.kin>0&&r.kd.every(d=>d===5||d===0)&&r.kd.some(d=>d===5)&&/was banished/.test(r.why||"")&&r.minors,"the blood looks on: "+JSON.stringify([r.kin,r.kd,r.why,r.minors]));T(r.tile[0]==="BANISHED"&&r.tile[1]==="out"&&/Already thrown out/.test(r.lk),"the tile after banishing: "+r.tile);
await shut();await p.evaluate(()=>prof24(window.A));await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('#modal .jb205').click());await p.waitForTimeout(300);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),o={sheet:!!M.querySelector('.ob205'),plan:!!M.querySelector('[data-ob205a="plan"]')};const t0=G.trust[window.A];back205(window.A);o.crew=G.crew.includes(window.A);o.ban=!!G.v205.ban[window.A];o.dt=G.trust[window.A]-t0;return o;});
T(r.sheet&&!r.plan&&r.crew&&!r.ban&&r.dt>=10,"called back: "+JSON.stringify(r));
// 8
await shut();
r=await p.evaluate(()=>{const n=window.A,o={};v46Fix&&v46Fix();G.sc24.lt["sla"]=n;o.t0=tg46(n).ok;const K=kin205(n),kt=K.map(x=>trustOf32(x));doFire205(n,"kill");o.out=G.v205.out[n]&&G.v205.out[n].k;o.crew=G.crew.includes(n);const tg=tg46(n);o.t1=tg.ok;o.kd=K.map((x,i)=>kt[i]-trustOf32(x));
 const T2=tile205(n,who24(n),kind40(n,who24(n)));o.tile=T2.b;G.v205.out[window.KID]={d:1,k:"kill"};o.kid=tg46(window.KID).ok;delete G.v205.out[window.KID];
 const k2=K.map(x=>trustOf32(x)),f0=G.rep.fear||0;dead46(n,"test");o.gone=!G.v205.out[n];o.kd2=K.map((x,i)=>k2[i]-trustOf32(x));o.fear=(G.rep.fear||0)-f0;return o;});
T(!r.t0&&r.out==="kill"&&!r.crew&&r.t1&&r.tile==="MARKED","thrown out and marked, family too: "+JSON.stringify(r));T(r.kid===false,"a child became a target");T(r.kd.some(d=>d===8)&&r.gone&&r.kd2.some(d=>d===6)&&r.fear===2,"death: the blood remembers: "+JSON.stringify([r.kd,r.kd2,r.fear]));
// 9
r=await p.evaluate(()=>{const o={};const L=CONTACTS.map(c=>c[0]).filter(n=>!G.crew.includes(n)&&!G.fam22.p[n]&&orgOf32(n)==="neutral").slice(0,5);L.forEach(n=>join50(n));const [h,...d]=L;
 G.sc24.crews.push({id:"scT",dist:"sla",trap:"",house:"",line:"",prod:"coke",pur:0,tier:0,hustler:h,dealers:d.slice(0,4),lookout:"",xp:100,lvl:1,wk:0,earnM:1200,earnW:0,fx:1,why:"",day:1});
 o.r0=rung50(h,"b");o.runs=runs205(h,jobs205(h)[0]).join("|");doFire205(h,"go");const c=G.sc24.crews.find(x=>x.id==="scT");o.h=c.hustler===d[0];o.n=c.dealers.length;o.r1=rung50(h,"b");o.new=rung50(d[0],"b");G.sc24.crews=G.sc24.crews.filter(x=>x.id!=="scT");return o;});
T(r.r0===2&&/Corner crew in .*\$1,200 this month/.test(r.runs),"a hustler's job: "+r.r0+" "+r.runs);T(r.h&&r.n===4&&r.r1<2&&r.new===2,"the crew gets a new hustler: "+JSON.stringify(r));
// 10
r=await p.evaluate(()=>{save();return 1;});await p.reload();await start();
r=await p.evaluate(()=>({log:(G.v205&&G.v205.log||[]).length,b:BUILD_ID}));T(r.log>=4,"the saved game lost v205: "+JSON.stringify(r));T(/^v20[5-9]|^v2[1-9]|^v[3-9]\d\d/.test(r.b),"build "+r.b);
await p.evaluate(()=>{delete G.v205;delete G.v204;save();});await p.reload();await start();
const u0=await p.evaluate(()=>G.v205===undefined);await p.evaluate(()=>{prof24(Object.keys(G.fam22.p).find(n=>n!=="Luis Virelli"&&adult22(G.fam22.p[n])));});await p.waitForTimeout(600);
r=await p.evaluate(u=>({u,tile:!!document.querySelector('#modal .jb205')}),u0);T(r.u&&r.tile,"an older save: "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v205 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
