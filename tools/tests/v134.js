// v134: depth — four posts of the house (medic, demolition man, locksmith, tech) on Family & Crew › Bone 17 › The Bench and what each gives,
// 55 more normal jobs in two new groups (164 in all), 100 past jobs (an older trade adds a skill line), years on the job ("Driver · 3 years").
// Golden rules 20, 26, 27. Run: node v134.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const shot=async n=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});await p.evaluate(()=>{document.querySelectorAll('.x112').forEach(x=>x.click());document.querySelectorAll('.stamp').forEach(x=>x.remove());});await p.waitForTimeout(250);await p.screenshot({path:path.join(__dirname,'shots','v134_'+n+'_'+H+'.png')});}catch(e){}};
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V134!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=document.querySelector("#paper");if(pp)pp.classList.remove("on");const d=document.querySelector("#deal72");if(d)d.classList.remove("on");document.querySelectorAll(".st113,.pop113").forEach(x=>x.remove());});
await shut();let r;

console.log("1. the tables: four seats, 55 jobs, 100 past jobs");
r=await p.evaluate(()=>{const o={};o.roles=["medic","demo","locksmith","tech"].every(k=>ROLES[k]&&FIT98[k]&&MATCH131[k]&&MATCH131[k].length>=6);o.post=POST134.length;
	o.jobs=TAG118.length;o.new=NEWID134.length;o.in=NEWID134.every(id=>TBY118[id]&&TBY118[id].ic&&TBY118[id].n&&TBY118[id].what);o.uniq=new Set(TAG118.map(t=>t.id)).size===TAG118.length;o.uname=new Set(TAG118.map(t=>t.n)).size===TAG118.length;
	o.grp=GRP125.length;o.craft=TAG118.filter(t=>t.grp==="craft").length;o.serve=TAG118.filter(t=>t.grp==="serve").length;o.grpOk=TAG118.every(t=>t.grp==="fam"||t.grp==="ours"||GRP125.some(g=>g[0]===t.grp));o.hook=["craft","serve"].every(g=>HOOK118[g]&&HOOK118[g].length===3);
	o.nosk=NEWID134.filter(id=>!JOBSK132[id]);o.know=NEWID134.filter(id=>!KNOW132[id]);o.badsk=NEWID134.filter(id=>Object.keys(JOBSK132[id]||{}).some(k=>!SK32.some(s=>(s[0]||s)===k)&&!"cha,neg,itm,str,mel,sho,drv,snk,loc,hak,chm,med,exp".split(",").includes(k)));
	const M=new Set();Object.keys(MATCH131).forEach(k=>MATCH131[k].forEach(t=>M.add(t)));o.noseat=NEWID134.filter(id=>!M.has(id));o.pool=POOL134.length;
	o.past=PAST134.length;o.pu=new Set(PASTN134).size;o.pbad=PASTSK134.filter(S=>!Object.keys(S).length||Object.keys(S).some(k=>!"cha,neg,itm,str,mel,sho,drv,snk,loc,hak,chm,med,exp".split(",").includes(k)||S[k]<3||S[k]>9)).length;
	o.tut=!!TUTOR["crew|The Bench"]&&!!TUTOR["main|Depth"];return o;});
T(r.roles&&r.post===4,"four new seats — medic, demolition man, locksmith, tech — each with a fit and the trades that suit it");
T(r.new===55&&r.in&&r.uniq&&r.uname&&r.jobs===221,"55 new jobs, 221 in all (v390: the ex-security guard, v383: the musician, v355, v358; v297: 40 more, v250: the coroner, v253: the auditor, v287: the music world, v288: the Marketing Expert), no id and no name twice ("+r.jobs+")");
T(r.grp===12&&r.craft===19&&r.serve===16&&r.grpOk&&r.hook,"two new groups: Crafts & machines (19) and Service & shops (16) — twelve groups, every job in one");
T(r.nosk.join()==="printer"&&!r.know.length&&!r.badsk.length,"every new job teaches a skill (the printer none, on purpose) and knows something "+r.nosk.concat(r.know).join(","));
T(r.noseat.length<=14&&r.pool===55,"most new jobs suit a seat ("+(55-r.noseat.length)+" of 55; without: "+r.noseat.join(", ")+")");
T(r.past===100&&r.pu===100&&r.pbad===0&&r.tut,"100 past jobs, no name twice, each with real skills; the ⓘ texts stand");

console.log("2. The Well and the world");
r=await p.evaluate(()=>{const t0=performance.now(),W=well133(),ms=Math.round(performance.now()-t0),C={};["medic","demo","locksmith","tech"].forEach(k=>C[k]=[...W.mem.values()].filter(e=>e.L.some(l=>l[0]===k)).length);
	const R=reg118(),wk=R.rows.filter(x=>R.ix.get(x.n)===x&&jobSk132(x.n)),nw=wk.filter(x=>NEWID134.includes(jobSk132(x.n))&&!(x.ref&&x.ref.x135)).length;let pa=0,young=0,same=0,bad=[],txt=0,range=0;
	wk.forEach(x=>{const P=past134(x.n);if(!P)return;if(P.p){pa++;if(P.a0<=V134.past[0])young++;if(/Before that (he|she) was an? /.test(bg132(x)))txt++;const S=PASTSK134[P.p.i],s=sk32(x.n),d=P.p.ago+Math.floor(G.t/365.25)>V134.ago?2:1;for(const k in S)if(s[k]<Math.max(3,S[k]-d))bad.push(x.n);}
		if(past134(x.n)===P)same++;const s=sk32(x.n);if(Object.keys(s).some(k=>s[k]<1||s[k]>10))range++;});
	return {ms,ok:W.ok,C,wk:wk.length,nw,pa,young,txt,bad:bad.length,same,range,ex:wk.filter(x=>(past134(x.n)||{}).p).slice(0,2).map(x=>x.n+" ("+jobSk132(x.n)+", before: "+pastTxt134(x.n)+")").join("; ")};});
T(r.ok&&Object.values(r.C).every(n=>n>=50),"The Well holds its floor for the four new seats: "+JSON.stringify(r.C)+" ("+r.ms+" ms)");
T(r.nw===0,"v134 adds no people: on day one only the people of v135's orders have one of the 55 new jobs ("+r.nw+" others)");
T(r.pa>r.wk*.12&&r.pa<r.wk*.5&&r.young===0,r.pa+" of "+r.wk+" people with a normal job had another trade before; nobody of "+26+" or younger");
T(r.txt===r.pa&&r.bad===0,"each of them says so in the background text and keeps a part of the old skills — "+r.ex);
T(r.same===r.wk&&r.range===0,"the same answer every time; every skill stays between 1 and 10");

console.log("3. what you see is what you get: years and an older trade survive the hire");
r=await p.evaluate(()=>{G.cash=5e7;const W=well133(),yr=Math.floor(G.t/365.25),E=[...W.mem.values()],o={k:0,bad:[],past:0,mod:0,tag:0};
	const pick=E.filter(e=>{const P=past134(e.x.n);return P&&(P.p||P.y0+yr<=V134.yr[0]||P.y0+yr>=V134.yr[1]);}).slice(0,40);
	pick.forEach(e=>{const n=e.x.n,P=past134(n),b0=JSON.stringify(sk32(n)),y0=yrs134(n),t0=pastTxt134(n),cd=cand133(W,e);if(!hire125(cd,{quiet:1}))return;o.k++;if(P.p)o.past++;else o.mod++;
		if(JSON.stringify(sk32(n))!==b0||yrs134(n)!==y0||pastTxt134(n)!==t0)o.bad.push(n);});return o;});
T(r.k>=20&&r.past>=5&&r.mod>=5&&!r.bad.length,r.k+" hires with an older trade ("+r.past+") or a step for their years ("+r.mod+"): every one keeps the skills his card showed "+r.bad.slice(0,3).join(","));

console.log("4. The Bench");
const page=()=>p.evaluate(()=>{const v=document.querySelector('#v-crew'),C=[...v.querySelectorAll('.bp134')],de=document.documentElement;return {sub:(v.querySelector('.sec26.on,.sb26.on,[data-sec26].on')||{}).textContent||"",cards:C.length,vac:C.filter(c=>c.classList.contains('vac')).length,on:C.filter(c=>c.classList.contains('on')).length,
	names:C.map(c=>c.querySelector('.bh134 b').textContent),eff:C.map(c=>c.querySelector('.be134').textContent),who:C.map(c=>(c.querySelector('.pn24')||{dataset:{}}).dataset.p24||""),seat:v.querySelectorAll('[data-bs134]').length,down:v.querySelectorAll('[data-bx134]').length,
	over:Math.max(0,de.scrollHeight-innerHeight),cut:C.filter(c=>[...c.querySelectorAll('b,small,.be134')].some(x=>x.scrollWidth>x.clientWidth+1)).length,in:C.every(c=>{const q=c.getBoundingClientRect();return q.bottom<=innerHeight&&q.right<=innerWidth;}),book:v.querySelectorAll('table tbody tr').length,info:v.querySelectorAll('.bp134 .ii,.bp134 [data-tip]').length};});
await p.evaluate(()=>manage("crew","The Bench"));await p.waitForTimeout(900);r=await page();
T(r.cards===4&&r.vac===4&&r.seat===4&&r.down===0&&r.names.join()==="Medic,Demolition man,Locksmith,Tech","Family & Crew › Bone 17 › The Bench: four posts, all vacant at the start");
T(r.eff.every(e=>/VACANT — nothing changes/.test(e)),"a vacant post says that nothing changes");
T(r.over===0&&r.cut===0&&r.in,"the page fits one view, no text is cut");
await p.click('#v-crew [data-bs134="medic"]');await p.waitForTimeout(900);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98');if(!P)return {};const L=[...P.querySelectorAll('.r98')],pr=P.getBoundingClientRect();return {open:1,title:P.innerText.slice(0,200),rows:L.length,in:pr.bottom<=innerHeight+1&&pr.top>=-1,pk:P.querySelectorAll('[data-pk98]').length,jg:[...P.querySelectorAll('[data-jg125]')].filter(x=>x.dataset.jg125).length,jin:[...P.querySelectorAll('[data-jg125]')].every(x=>{if(!x.getClientRects().length)return true;const q=x.getBoundingClientRect();return q.right<=pr.right+1&&q.left>=pr.left-1&&q.bottom<=pr.bottom+1;}),tabs:[...P.querySelectorAll('[data-t98]')].map(x=>x.dataset.t98+":"+(x.querySelector('b')||{}).textContent).join(" ")};});
T(r.jg===0||(r.jg===12&&r.jin),"the picker's BY JOB row holds the twelve groups inside the popup ("+r.jg+")");
T(r.open&&/Medic of the house/.test(r.title)&&r.rows>0&&r.in,"🪑 SEAT SOMEONE opens the one seat picker for the medic ("+r.tabs+")");await shot("picker");
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),t=P.querySelector('[data-t98="rec"]');if(t&&!t.classList.contains('on'))t.click();return 1;});await p.waitForTimeout(600);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),L=[...P.querySelectorAll('.r98')].filter(x=>x.querySelector('[data-pk98]')),x=L[0];if(!x)return {};const n=x.querySelector('.pn24').dataset.p24,b0=JSON.stringify(sk32(n));x.querySelector('[data-pk98]').click();return {n,b0,med:sk32(n).med};});await p.waitForTimeout(1000);
const med=r;r=await p.evaluate(a=>({in:G.crew.includes(a.n),post:post134("medic"),same:JSON.stringify(sk32(a.n))===a.b0,open:!!document.querySelector('#modal.on .pop.st98'),sub:location.hash}),med);
T(r.in&&r.post===med.n&&r.same,"HIRE · PICK from The Well seats the medic in one click — "+med.n+" (Medicine "+med.med+")");await shut();
await p.evaluate(()=>manage("crew","The Bench"));await p.waitForTimeout(700);r=await page();
T(r.cards===4&&r.vac===3&&r.who[0]===med.n&&r.down===1&&/heal \d+% faster|Too green/.test(r.eff[0]),"back on The Bench the medic's card shows who sits there and what it gives: "+r.eff[0]);

console.log("5. what the posts give");
r=await p.evaluate(()=>{const o={};let crew=G.crew.filter(n=>n!=="Luis Virelli"&&!postOf134(n)&&crewStatus(n)==="idle");const pn=crew[crew.length-1];G.crewState[pn]={st:"in prison",until:G.t+400};crew=crew.filter(n=>n!==pn);const by=k=>crew.slice().sort((a,b)=>(sk32(b)[k]||0)-(sk32(a)[k]||0))[0];
	const all=Object.values(HSBY92),H=all.find(T=>!T.raid&&T.type!=="jail"),J=jails99().find(t=>t.own&&t.who===pn),Rd=pool94("r")[0]||HS92.find(T=>T.raid);o.have={h:!!H,j:!!J,r:!!Rd,n:all.length};
	const rk=T=>T?risk92(T,planOf92(T.id)||undefined):null,b={h:rk(H),j:rk(J),r:rk(Rd)};
	const d=by("exp"),l=by("loc"),t=by("hak");setPost134("demo",d);setPost134("locksmith",l===d?crew.find(n=>n!==d):l);const tt=[t].concat(crew).find(n=>!postOf134(n));setPost134("tech",tt);
	o.fx={demo:fx134("demo"),locksmith:fx134("locksmith"),tech:fx134("tech"),medic:fx134("medic")};const a={h:rk(H),j:rk(J),r:rk(Rd)};
	const rows=(x,re)=>x?x.R.filter(q=>re.test(q[0])).map(q=>q[1]):[];
	o.h={b:b.h&&b.h.v,a:a.h&&a.h.v,lock:rows(a.h,/Our locksmith/),tech:rows(a.h,/Our tech/),demo:rows(a.h,/Our demolition/),before:rows(b.h,/Our (locksmith|tech|demolition)/).length};
	o.j=J?{lock:rows(a.j,/Our locksmith/),tech:rows(a.j,/Our tech/)}:null;o.r=Rd?{demo:rows(a.r,/Our demolition/),lock:rows(a.r,/Our locksmith/),tech:rows(a.r,/Our tech/),b:b.r.v,a:a.r.v}:null;
	/* a hurt post-holder gives nothing */
	const ln=post134("locksmith");G.crewState[ln]={st:"hurt",until:G.t+9};o.hurt={fx:fx134("locksmith"),rows:rows(rk(H),/Our locksmith/).length};delete G.crewState[ln];o.back=fx134("locksmith").on;
	o.pos=["medic","demo","locksmith","tech"].every(k=>{const n=post134(k);return n&&pos40(n).some(x=>x.key==="bench:"+k)&&(seat122(n)||{}).r===k;});
	o.one=(()=>{const n=post134("demo");setPost134("tech",n);const ok=post134("tech")===n&&!post134("demo");setPost134("demo",n);setPost134("tech",tt);return ok&&post134("demo")===n&&post134("tech")===tt;})();delete G.crewState[pn];return o;});
const want=(F)=>F.v;
T(r.have.h&&r.h.before===0,"before anyone sits on The Bench a job's risk list has no row of the house ("+r.have.n+" targets)");
T(r.fx.locksmith.v>0||r.fx.tech.v>0?r.h.a<=r.h.b&&r.h.lock.join()===(r.fx.locksmith.v?"-"+r.fx.locksmith.v:"")&&r.h.tech.join()===(r.fx.tech.v?"-"+r.fx.tech.v:"")&&!r.h.demo.length:true,"a heist: 🔐 the locksmith "+JSON.stringify(r.h.lock)+" and 📡 the tech "+JSON.stringify(r.h.tech)+" stand in the risk list — "+r.h.b+"% → "+r.h.a+"%");
T(r.j&&(!r.j.lock.length&&r.j.tech.join()===(r.fx.tech.v?"-"+r.fx.tech.v:"")),"a breakout: the tech only "+JSON.stringify(r.j));
T(r.r&&(r.r.demo.join()===(r.fx.demo.v?"-"+r.fx.demo.v:"")&&!r.r.lock.length&&r.r.tech.join()===(r.fx.tech.v?"-"+r.fx.tech.v:"")&&r.r.a<=r.r.b),"a raid: 🧨 the demolition man and the tech "+JSON.stringify(r.r));
T(r.fx.demo.v<=V134max()&&r.fx.locksmith.v<=10&&r.fx.tech.v<=10,"no post takes more than 10 off ("+[r.fx.demo.v,r.fx.locksmith.v,r.fx.tech.v].join(", ")+")");
T(!r.hurt.fx.on&&r.hurt.fx.v===0&&r.hurt.rows===0&&r.back,"a hurt locksmith gives nothing until he is back");
T(r.pos&&r.one,"a post is a position on the person page and trains its skill; one person holds one post");
function V134max(){return 10;}
r=await p.evaluate(()=>{const F=fx134("medic"),o={v:F.v,n:F.n};const A=G.crew.find(n=>n!=="Luis Virelli"&&!postOf134(n)),V=v134Fix();G.crewState[A]={st:"hurt",until:G.t+20};G.crewState[F.n]=undefined;delete G.crewState[F.n];const s0=V.saved,u0=G.crewState[A].until;
	G.t+=1;dayTick(Math.floor(G.t));o.d1=+(u0-G.crewState[A].until).toFixed(2);o.s1=+(V.saved-s0).toFixed(2);
	/* the medic himself hurt: nobody is healed */G.crewState[F.n]={st:"hurt",until:G.t+5};const u1=G.crewState[A].until,m1=G.crewState[F.n].until;G.t+=1;dayTick(Math.floor(G.t));o.d2=+(u1-G.crewState[A].until).toFixed(2);o.dm=+(m1-G.crewState[F.n].until).toFixed(2);delete G.crewState[F.n];delete G.crewState[A];return o;});
T(r.v>0?r.d1===r.v&&r.s1===r.v:r.d1===0,"🩺 the medic: a hurt hand is back "+r.d1+" days sooner for each day (Medicine × "+0.05+"), the book counts it");
T(r.d2===0&&r.dm===0,"a medic who is hurt himself heals nobody");
await shut();await p.evaluate(()=>manage("crew","The Bench"));await p.waitForTimeout(700);r=await page();
T(r.cards===4&&r.vac===0&&r.down===4&&r.over===0&&r.cut===0&&r.in&&r.book>=4,"all four posts filled: the page still fits one view, the book lists who took which post ("+r.book+" lines)");await shot("bench");
await shut();await p.click('#v-crew [data-bx134="tech"]');await p.waitForTimeout(600);r=await page();const r2=await p.evaluate(()=>({post:post134("tech"),log:v134Fix().log[0].t}));
T(r.vac===1&&!r2.post&&/steps down as tech/.test(r2.log),"STAND DOWN empties the post — "+r2.log);

console.log("6. years on the job");
r=await p.evaluate(()=>{const o={},n=post134("demo"),R=reg118();o.f0=fit98(n,"demo");o.s0=since134(n);o.tag0=jtag106({n});
	const w=R.rows.find(x=>R.ix.get(x.n)===x&&!G.crew.includes(x.n)&&(past134(x.n)||{}).p),h=w?jtag106(w):"";o.w=w?w.n:"";o.wy=/yr134">· \d+ years?</.test(h);o.wt=/Before that: /.test(h);o.wyrs=w?yrs134(w.n):0;
	const w2=R.rows.find(x=>R.ix.get(x.n)===x&&!jobSk132(x.n)&&!G.crew.includes(x.n));o.plain=w2?!/yr134/.test(jtag106(w2)):true;return o;});
T(r.s0&&r.s0.r==="demo"&&r.s0.days<5&&!/yr134/.test(r.tag0),"a post just taken counts from today; no years on the tag yet");
T(r.wy&&r.wt&&r.plain,"someone of the world: the job tag says the years ("+r.w+", "+r.wyrs+") and the older trade on hover; a tag without a trade says nothing");
const f0=r.f0;
r=await p.evaluate(()=>{const n=post134("demo"),y0=Math.floor(G.t/365.25);let e=0;for(let i=0;i<400;i++){G.t+=1;try{dayTick(Math.floor(G.t));}catch(x){e++;}}const S=since134(n),h=jtag106({n});return {e,n,S,f:fit98(n,"demo"),other:fit98(n,"guard"),tag:(h.match(/yr134">([^<]*)</)||[])[1]||"",still:post134("demo")===n,st:crewStatus(n)};});
T(r.e===0&&r.still&&r.S&&r.S.y===1,"400 days on: the demolition man has held the post for a year (no error on any day)");
T(/· 1 year/.test(r.tag),"his job tag now reads the time on the post: “"+r.tag+"”");
T(r.f>=Math.min(100,f0)&&r.f<=100,"a year in the same seat counts in the fit for that seat ("+f0+" → "+r.f+")");
await p.evaluate(()=>manage("crew","The Bench"));await p.waitForTimeout(700);r=await p.evaluate(()=>[...document.querySelectorAll('#v-crew .bp134 .bw134')].map(x=>x.innerText.replace(/\s+/g," ")).join(" | "));
T(/on the post: 1 year/.test(r),"The Bench shows the time on the post — "+r.slice(0,160));

console.log("7. the pages that list jobs");
await p.evaluate(()=>manage("crew","By Job"));await p.waitForTimeout(900);
r=await p.evaluate(()=>{const v=document.querySelector('#v-crew'),tl=[...v.querySelectorAll('[data-wr133]')];return {n:tl.length,cut:tl.filter(b=>{const x=b.querySelector('b');return x&&x.scrollWidth>x.clientWidth+1;}).length,over:Math.max(0,document.documentElement.scrollHeight-innerHeight),names:tl.map(b=>b.querySelector('b').textContent).join(",")};});
T(r.n===22&&r.cut===0&&r.over===0&&/Medic/.test(r.names)&&/Demolition man/.test(r.names)&&/Locksmith/.test(r.names)&&/Tech/.test(r.names),"Recruiting › By Job: 22 jobs with the four posts, one view, every name whole");
await p.evaluate(()=>manage("crew","Rolodex"));await p.waitForTimeout(900);
r=await p.evaluate(()=>{const v=document.querySelector('#v-crew'),g=[...v.querySelectorAll('[data-rg132]')];return {g:g.length,cut:g.filter(x=>x.scrollWidth>x.clientWidth+1).length,over:Math.max(0,document.documentElement.scrollHeight-innerHeight),t:g.map(x=>x.textContent.replace(/\s+/g," ").trim()).join("|")};});
T(r.g===12&&r.cut===0&&r.over===0&&/Crafts & machines\s*19/.test(r.t)&&/Service & shops\s*16/.test(r.t),"People › Rolodex: twelve groups with Crafts & machines 19 and Service & shops 16, one view — "+r.t.slice(-60));
for(const [g,n] of [["craft",19],["serve",16]]){await shut();await p.click('#v-crew [data-rg132="'+g+'"]');await p.waitForTimeout(600);
	r=await p.evaluate(()=>{const v=document.querySelector('#v-crew'),B=[...v.querySelectorAll('.rgp125:not([hidden]) .rb125')];return {n:B.length,cut:B.filter(x=>{const q=x.querySelector('b');return q&&q.scrollWidth>q.clientWidth+1;}).length,over:Math.max(0,document.documentElement.scrollHeight-innerHeight),low:B.every(x=>x.getBoundingClientRect().bottom<=innerHeight),gap:B.filter(x=>x.classList.contains('gap')).length};});
	T(r.n===n&&r.cut===0&&r.over===0&&r.low,"the group "+g+": "+r.n+" job boxes in one view, every name whole ("+r.gap+" in red: nobody has the job yet)");if(g==="craft")await shot("rolodex");}

console.log("8. old saves");
r=await p.evaluate(()=>{save();const g=JSON.parse(JSON.stringify(G));const had=!!g.v134;delete g.v134;window.__g=JSON.stringify(g);try{G=upgrade(JSON.parse(window.__g));}catch(e){return {e:e.message};}const o={had,gone:!G.v134};
	try{o.fx=fx134("medic").n;o.risk=!!risk92(Object.values(HSBY92)[0],planOf92(Object.values(HSBY92)[0].id)).v;G.t+=1;dayTick(Math.floor(G.t));manage("crew","The Bench");o.page=document.querySelectorAll('#v-crew .bp134.vac').length;o.made=!!G.v134;o.w=well133().ok;}catch(e){o.e=e.message;}return o;});
T(!r.e&&r.had&&r.gone&&r.fx===null&&r.risk&&r.page===4&&r.made&&r.w,"a save from before v134 loads: The Bench stands vacant, jobs and days run"+(r.e?" "+r.e:""));
r=await p.evaluate(()=>{const s=JSON.stringify(G.v134);return {len:s.length,keys:Object.keys(G.v134).sort().join()};});
T(r.len<4000,"the save holds only the posts, the dates and the book ("+r.keys+", "+r.len+" bytes)");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof fx134==="function").catch(()=>false),"the map window loads");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv134 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
