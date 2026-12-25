/* v88 (Session 40): the project window (title, eight sentences, phases with shares, three sentences on the phase, the organiser and investors, BUY SHARES),
   shares by size, Current Projects from My stakes, the yearly investor meeting, requests solved through connections, the clipping,
   the parish families (Italian-born grandparents, mixed parents, singles), Nonna's list, the cousins in Italy, the parish's events and their popups,
   the spouse picker's new sources, the old save, the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};brief64=function(){};paper=function(){};
	G.cash+=80e6;G.dirty+=20e6;["respect","trust","honor","fear","influence"].forEach(k=>G.rep[k]=60);});await p.waitForTimeout(300);
const shot=n=>p.screenshot({path:'shots/v88_'+n+'.png'});
/* 1. shares by size and the project window */
r=await p.evaluate(()=>{const A=prjAll().map(x=>x.p),sz={};A.forEach(p=>{(sz[p.size]=sz[p.size]||[]).push(p.N);});const R={};Object.entries(sz).forEach(([k,v])=>R[k]=[Math.min(...v),Math.max(...v)]);
	const L=A.filter(p=>{const ph=prjPhase(p,PMON());return !prjLock(p).length&&ph>=1&&ph<4&&prjFree(p,ph)>0;});return {R,id:L[0]&&L[0].id};});
ok(r.R.small&&r.R.small[0]>=10&&r.R.small[1]<=20&&(!r.R.mega||r.R.mega[0]>=500),"shares scale with size: "+JSON.stringify(r.R));
const pid=r.id;
r=await p.evaluate(id=>{prjWindow(id);const m=$("#modal"),t=m.querySelector(".tx88").textContent,sent=(t.match(/[.!?”"](\s|$)/g)||[]).length;
	return {on:m.classList.contains("on"),title:!!m.querySelector(".pjw88"),ph:m.querySelectorAll(".pr88").length,cur:m.querySelectorAll(".pr88.n").length,sent,fl:(m.querySelector(".pf88").textContent.match(/[.!?](\s|$)/g)||[]).length,
		org:!!m.querySelector(".og88"),inv:m.querySelectorAll(".ir88").length,buy:!!$("#pjGo"),sh:/\d+ \/ \d+/.test(m.querySelector(".pr88.n").textContent)};},pid);
ok(r.on&&r.title&&r.ph===5&&r.cur===1&&r.sh,"the window: five phases with shares sold / on offer, the current one lit");
ok(r.sent>=8&&r.fl>=3,"eight sentences on the project ("+r.sent+"), three on the phase ("+r.fl+")");
ok(r.org&&r.inv>=2&&r.buy,"the organiser, "+r.inv+" investors this phase, BUY SHARES");
r=await p.evaluate(id=>{const A=pjFind62(id),p=A.p,a=inv88(p,1),b=inv88(p,2),ph=prjPhase(p,PMON());return {diff:a.length&&b.length&&a.map(x=>x.n).join()!==b.map(x=>x.n).join(),rank:a.every((x,i)=>i===0||a[i-1].q>=x.q),hi:a.every(x=>x.rk>=3),sum:a.reduce((s,x)=>s+x.q,0)===took88(p,1)-took88(p,0)};},pid);
ok(r.diff&&r.rank&&r.hi&&r.sum,"new investors each phase, all of rank, the higher rank holding more, their shares add up to the phase");
await p.waitForTimeout(200);await shot("window");
r=await p.evaluate(()=>{$("#pjGo").click();return (G.proj.stakes||[]).length;});ok(r===1,"BUY SHARES makes a stake");
/* 2. Current Projects */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");manage("ops","Open Projects");document.querySelector('[data-pop59a="stk"]').click();const v=$("#v-ops");
	const a={cur:ui59a().cur88,t:v.textContent.includes("CURRENT PROJECTS"),back:!!v.querySelector("[data-cu88]"),stk:!!v.querySelector('button[data-pop59a="stk"]'),boxes:v.querySelectorAll(".mg79 [data-mb79]").length};
	v.querySelector("[data-cu88]").click();a.off=!ui59a().cur88&&!!$("#v-ops .tg85");return a;});
ok(r.cur&&r.t&&r.back&&!r.stk&&r.boxes===1,"My stakes switches the page to Current Projects (our one stake) "+JSON.stringify(r));ok(r.off,"◀ OPEN PROJECTS goes back to the type grid");
/* 3. the yearly meeting on 15 January */
r=await p.evaluate(()=>{for(let i=0;i<500;i++){G.t+=1;dayTick(Math.floor(G.t));const y=dateOf(Math.floor(G.t));if(y.m===0&&y.d===15)break;}$("#modal").classList.remove("on");
	const M=G.v88.mt.filter(m=>!m.done),n=needs64().some(x=>/^mt88:/.test(x.id)),e=ev81(Math.floor(G.t),Math.floor(G.t)).some(e=>e.k==="iv88");return {m:M.length,n,e,id:M[0]&&M[0].id};});
ok(r.m===1&&r.n&&r.e,"15 January: an investor meeting per stake, in Needs you and on the calendar "+JSON.stringify(r));
r=await p.evaluate(id=>{meetPop88(id);const n=$$("#modal [data-mt88]").length,c0=Object.keys(G.proj.contacts).length,org=Object.values(G.proj.contacts).find(c=>c.role==="organiser"),r0=org?org.rel:0;
	$('#modal [data-mt88="go"]').click();return {n,add:Object.keys(G.proj.contacts).length-c0,up:org?org.rel-r0:0,done:G.v88.mt[0].done};},r.id);
ok(r.n===3&&r.add===1&&r.up===6&&r.done==="go","LUIS GOES: the organiser +6 and one investor joins our contacts");
/* 4. requests */
r=await p.evaluate(()=>{const V=G.v88,s=G.proj.stakes[0],day=Math.floor(G.t);let got=0;for(let i=0;i<40&&!V.rq.some(q=>!q.st);i++){monthly88(day+i*31);}
	if(!V.rq.some(q=>!q.st))V.rq.push({id:"q"+(++V.seq),sid:s.id,k:"permit",d0:day});else got=1;const q=V.rq.find(x=>!x.st);
	rqPop88(q.id);const W=$$("#modal [data-wy88]").map(b=>b.dataset.wy88+":"+(b.classList.contains("g")?"g":"r"));const b0=s.p.born,c0=G.cash+G.dirty;$('#modal [data-wy88="pay"]').click();
	return {got,W,st:q.st,fast:b0-s.p.born,paid:c0-(G.cash+G.dirty),n:needs64().some(x=>x.id==="rq88:"+q.id)};});
ok(r.got,"a request comes in the course of the months");
ok(r.W.length>=3&&r.W.includes("pay:g")&&r.W.some(w=>/:r$/.test(w)),"the ways: "+r.W.join(", "));
ok(r.st==="ok"&&r.fast===1&&r.paid>0&&!r.n,"paid: solved, the project a month sooner, gone from Needs you "+JSON.stringify(r));
/* v125 (the owner: no deadlines): a request has no date; while it waits the project stands still, a month for each month */
r=await p.evaluate(()=>{const V=G.v88,s=G.proj.stakes[0],day=Math.floor(G.t);V.rq.push({id:"q"+(++V.seq),sid:s.id,k:"union",d0:day});const q=V.rq[V.rq.length-1],b0=s.p.born;for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");
	const N=needsAll64().find(x=>x.id==="rq88:"+q.id);rqPop88(q.id);const tx=$("#modal .rq88p").textContent;$("#modal").classList.remove("on");q.st="gone";return {st:V.rq[V.rq.length-1].st,w:q.w,late:s.p.born-b0,need:!!N,sub:N&&N.s,nodate:/no date/.test(tx)&&!/\d+ days/.test(tx)};});
ok(r.w>=2&&r.late===r.w&&r.need&&/waits/.test(r.sub||"")&&r.nodate,"unsolved after 70 days: still open, no date, the project stood still "+r.w+" months "+JSON.stringify(r));
/* 5. the clipping */
r=await p.evaluate(()=>{const s=G.proj.stakes[0];let k=0;s.p.born=PMON()-s.p.D-0.1;G.t=Math.ceil(G.t);while(dateOf(Math.floor(G.t)).d!==1&&k<40){G.t+=1;dayTick(Math.floor(G.t));k++;}G.t+=1;dayTick(Math.floor(G.t));
	for(let i=0;i<35&&!s.opened;i++){G.t+=1;dayTick(Math.floor(G.t));}const c=G.v88.clip;return {op:!!s.opened,c:c.length};});
/* v260: another popup of the same day may stand first: it is closed and the paper comes the next day */for(let i=0;i<8;i++){await p.waitForTimeout(300);if(await p.evaluate(()=>{if($("#modal .cl88p")||G.v88.clip.some(c=>c.seen))return true;const L=[...document.querySelectorAll("#modal.on .ch:not(.lk112)")];if(L.length)L[L.length-1].click();/* a quest that asks stands first until it is answered */$("#modal").classList.remove("on");G.t+=1;dayTick(Math.floor(G.t));return false;}))break;}r.pop=await p.evaluate(()=>!!$("#modal .cl88p")||G.v88.clip.some(c=>c.seen));
ok(r.op&&r.c===1&&r.pop,"the doors open: a front-page clipping");await shot("clip");
/* 6. the parish families */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const F=fams88();const g1=F.every(f=>f.g1.length===2&&f.g1.every(x=>/Born in /.test(x.her)&&age88(x)>=70));const mixed=F.some(f=>f.g2.some(x=>x.her!=="Italian"))&&F.some(f=>f.g2.some(x=>x.her==="Italian"));
	const S=singles88(0),adult=S.every(p=>age88(p)>=18);manage("crew","Parish Families");const v=$("#v-crew");return {n:F.length,g1,mixed,s:S.length,adult,boxes:v.querySelectorAll(".sc88").length,non:v.querySelectorAll(".nl88").length,ov:v.scrollHeight-v.clientHeight,
		det:F.every(f=>f.sur===fams88().find(x=>x.id===f.id).sur),ag:age44(S[0].n)===age88(S[0]),gd:gender53(S[0].n)===S[0].g};});
ok(r.n===14&&r.g1&&r.mixed,"fourteen parish families: Italian-born grandparents, children married Italian or not");
ok(r.s>10&&r.adult&&r.ag&&r.gd,"the singles are adults ("+r.s+"); Hearts know their age and sex");
ok(r.boxes===r.s&&r.non>0&&r.ov<=2,"the page: a box per single, Nonna's list, one view ("+r.ov+")");await shot("parish");
r=await p.evaluate(()=>{const P=pool53("Luis Virelli"),k={};P.forEach(x=>k[x.src]=(k[x.src]||0)+1);return {par:k.par||0,non:k.non||0,ita:k.ita||0};});
ok(r.par>0&&r.non>0&&r.ita===0,"the spouse picker: parish families and Nonna's list; no cousins yet");
r=await p.evaluate(()=>{const it=PL43B.find(a=>a[2]==="Italy");G.v43b.trips.push({st:"done",k:"trip",pid:it[0]});const o=itOpen88(),c=pool53("Luis Virelli").filter(x=>x.src==="ita").length;G.v43b.trips.pop();return {o,c};});
ok(r.o==="trip"&&r.c>0,"the cousins in Italy open after a trip there ("+r.c+")");
r=await p.evaluate(()=>{document.querySelector("#v-crew .sc88").click();const m=$("#modal");return {on:!!m.querySelector(".sg88p"),pr:!!m.querySelector("[data-wd88]"),fit:/fit/.test(m.textContent)};});
ok(r.on&&r.pr&&r.fit,"a single's card: who they are, the fit, PROPOSE");
/* 7. the parish's events */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const t=Math.floor(G.t),E=ev81(t,t+400),k={};E.forEach(e=>k[e.k]=(k[e.k]||0)+1);return k;});
ok(r.sg88>=1&&r.fe88>=1&&r.ch88>=1&&r.wk88>=1&&r.cl88>=40,"on the calendar: San Gennaro, the festas, christenings, wakes, the social club "+JSON.stringify(r));
r=await p.evaluate(()=>{const t=Math.floor(G.t),e=ev81(t+1,t+400).find(e=>e.k==="sg88");evGo81(e);const m=$("#modal"),a={on:!!m.querySelector(".ev88p"),fam:m.querySelectorAll(".ef88").length,sent:(m.querySelector(".tx88").textContent.match(/[.!?](\s|$)/g)||[]).length};
	m.querySelector("[data-eg88]").click();const eid=Object.keys(G.v88.go)[0];a.plan=!!eid;const d=G.v88.go[eid].d,c0=G.cash+G.dirty;while(Math.floor(G.t)<d){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");
	a.done=G.v88.done[eid]==="Luis Virelli";a.met=Object.keys(G.v88.met).length;const n=Object.keys(G.v88.met)[0];a.rel=G.v44.rel[key44("Luis Virelli",n)]||0;a.fr=Object.keys(G.v88.fr).length;return a;});
ok(r.on&&r.fam===6&&r.sent>=5,"San Gennaro's popup: five sentences, the six families there and their singles");
ok(r.plan&&r.done&&r.met>=1&&r.rel>=12&&r.fr===6,"WE'LL BE THERE: on the day Luis goes and meets "+r.met+" singles (+12), the families remember");
await shot("event");
/* 8. an old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v88;const u=upgrade(g)||g;return !!(u.v88&&Array.isArray(u.v88.rq)&&Array.isArray(u.v88.mt)&&u.v88.met);});
ok(r,"an old save upgrades");
/* 9. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('map: '+e.message));
await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v88);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{let ok=1;try{const t=Math.floor(G.t),e=ev81(t+1,t+200).find(e=>e.k==="ch88"||e.k==="fe88");evPop88(e.k,e.d);do88("ev",e.k+":"+e.d,"Luis Virelli");}catch(x){ok=0;}return ok;});
await p.waitForTimeout(800);const n=await p.evaluate(()=>Object.keys(G.v88.go).length);
ok(r&&n===1,r+" "+n+" the map window opens an event and sends WE'LL BE THERE to the main window");
await mw.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
await b.close();})();
