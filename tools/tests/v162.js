// v162 (Session 92): governments — the structure and the meter. No state.
// 1. the seats: four new seats in each of the 32 countries, seven in Washington, three a bloc (8), five in the world bodies (3) = 164;
//    each one an official in W2.bribes and the Registry, a name nobody else holds, a surname that stands on no older list, an age 45–74.
// 2. the governments: 33 countries, 8 blocs, 3 world bodies; every older official answers to his own country (y:, a city, a district,
//    a state, Washington); a seat answers to a cabinet seat of the same government.
// 3. the meter: −100 … +100; it moves with the payroll, the heat, a case, the papers; a bloc is the mean of its members.
// 4. the screens: the Officials page (the block, the four agencies), a government's popup (cabinet, links), the country panel, the city page,
//    an official's own page (answers to …); clicks open the popup; a career change on a new seat survives a reload; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();});
/* 1 */
let r=await p.evaluate(()=>{const S=W2.bribes.filter(b=>b.g162),R=reg118(),old=W2.bribes.filter(b=>!b.g162);const F=document.documentElement.outerHTML;
	const sur=[...new Set(S.map(b=>b.n.split(" ").slice(1).join(" ")))];
	const by={};S.forEach(b=>{const k=b.gov.split(":")[0];by[k]=(by[k]||0)+1;});const ages=S.map(b=>age44(b.n));
	return {n:S.length,by,last:W2.bribes.filter(b=>!b.x298).slice(-S.length).every(b=>b.g162),reg:S.filter(b=>{const x=R.ix.get(b.n);return x&&x.src==="off";}).length,
		uniq:S.filter(b=>W2.bribes.filter(x=>x.n===b.n).length===1&&R.rows.filter(x=>x.n===b.n).length===1).length,sur:sur.length,
		oldSur:sur.filter(s=>old.some(o=>o.n.endsWith(" "+s))||R.rows.some(x=>!(x.ref&&x.ref.g162)&&x.n.endsWith(" "+s))).length,
		age:[Math.min(...ages),Math.max(...ages)],ages2:S.every(b=>age44(b.n)===age44(b.n)),
		hog:S.filter(b=>b.role==="hog").map(b=>b.place+": "+b.t+" "+b.n).slice(0,3),usp:(S.find(b=>b.role==="uspres")||{}).n};});
T(r.n===164&&r.by.c===135&&r.by.b===24&&r.by.w===5,`${r.n} new seats: ${JSON.stringify(r.by)} (32 countries × 4 + Washington 7, 8 blocs × 3, the world 5)`);
T(r.last&&r.reg===164,"they stand after every older seat, and each is an official in the Registry");
T(r.uniq===164&&r.sur===164&&r.oldSur===0,`each name is held once in the file; ${r.sur} surnames, none on an older list or in an older person's name`);
T(r.age[0]>=45&&r.age[1]<=74,`ages ${r.age[0]}–${r.age[1]} — e.g. ${r.hog.join("; ")}; the President of the United States: ${r.usp}`);
/* 2 */
r=await p.evaluate(()=>{const L=govs162(),k={};L.forEach(g=>k[g.kind]=(k[g.kind]||0)+1);const mex=gov162("c:Mexico"),us=gov162("c:"+USA23);
	const own=W2.bribes.filter(b=>!b.g162&&b.scope.startsWith("y:")).every(b=>govOf162(b)==="c:"+b.scope.slice(2));
	const la=W2.bribes.filter(b=>b.scope.startsWith("d:")&&GEO.dist[b.scope.slice(2)]).every(b=>govOf162(b)==="c:"+USA23);
	const st=W2.bribes.filter(b=>b.scope.startsWith("s:")||b.scope.startsWith("n:")).every(b=>govOf162(b)==="c:"+USA23);
	const up=mex.seats.filter(b=>b.role!=="hog").every(b=>{const u=up162(b);return u&&u.id!==b.id&&govOf162(u)==="c:Mexico";});
	const upu=us.seats.filter(b=>b.role!=="uspres").slice(0,400).every(b=>{const u=up162(b);return u&&govOf162(u)==="c:"+USA23;});
	return {k,own,la,st,up,upu,mexN:mex.seats.length,usN:us.seats.length,nato:gov162("b:nato").m.length,cab:CAB162.ctry.every(r=>seatOf162(mex,r))};});
T(r.k.ctry===33&&r.k.bloc===8&&r.k.world===3,`${JSON.stringify(r.k)} governments`);
T(r.own&&r.la&&r.st,`every older official answers to his country: Mexico ${r.mexN} officials, the United States ${r.usN}`);
T(r.up&&r.upu&&r.cab,"Mexico has all eight cabinet seats; every seat answers to a cabinet seat of its own government");
/* 3 */
r=await p.evaluate(()=>{const id="c:Mexico",g=gov162(id),v0=rep162(id).v;G.payroll=G.payroll||{};const B=g.seats.filter(b=>b.rk>=5&&b.scope==="y:Mexico").slice(0,4);B.forEach(b=>G.payroll[b.id]=Math.floor(G.t));RP162.d=-1;const v1=rep162(id).v;
	const day=Math.floor(G.t);G.papers=G.papers||[];for(let i=0;i<5;i++)G.papers.push({id:9e6+i,d:day,head:"t",sub:"",city:"Mexico City"});RP162.d=-1;const v2=rep162(id).v;
	const bl=rep162("b:oas"),mean=Math.round(gov162("b:oas").m.reduce((s,c)=>s+rep162("c:"+c).v,0)/gov162("b:oas").m.length);
	const all=govs162().map(x=>rep162(x.id).v);B.forEach(b=>delete G.payroll[b.id]);G.papers=G.papers.filter(p=>p.id<9e6);RP162.d=-1;
	return {v0,v1,v2,bl:bl.v,mean,inr:all.every(v=>v>=-100&&v<=100),word:word162(v1)[1]};});
T(r.v1>r.v0&&r.v2<r.v1,`Mexico's meter: ${r.v0} → ${r.v1} with four ministers on the payroll (“${r.word}”) → ${r.v2} after five stories in the papers`);
T(r.bl===r.mean&&r.inr,`the OAS meter (${r.bl}) is the mean of its members; every meter stays within −100 … +100`);
/* 4 */
r=await p.evaluate(()=>{manage("under","Officials");const box=document.querySelector(".gv162d"),ag=["gov","usg","blk","wld"].every(a=>OFF34.find(x=>x.id===a));
	const btn=box&&box.querySelector('[data-gv162="c:Mexico"]');if(btn)btn.click();const pop=document.querySelector("#modal .gv162"),rows=pop?pop.querySelectorAll("tr").length:0,links=pop?pop.querySelectorAll("[data-p24]").length:0;
	const bl=pop&&pop.querySelector('[data-gv162="b:oas"]');if(bl)bl.click();const pop2=document.querySelector("#modal .gv162 h3");
	$("#modal").classList.remove("on");G.ui.selCtry23="Mexico";const pn=ctryPanel23().includes("gv162x")&&usaPanel23().includes("gv162x");
	cityPop90("Mexico City");const cy=document.querySelector("#modal .gv162y");const cyt=cy?cy.innerText:"";$("#modal").classList.remove("on");
	const m=W2.bribes.find(b=>b.scope==="y:Mexico"&&b.role==="minister");prof24(m.n);const o=document.querySelector("#modal .gv162o");const ot=o?o.innerText:"";$("#modal").classList.remove("on");
	const pf=pop?pop.getBoundingClientRect():null;
	return {box:!!box,ag,rows,links,bl:pop2?pop2.textContent:"",pn,cyt,ot,tut:/Governments: every country/.test(TUTOR["under|Officials"])};});
T(r.box&&r.ag&&r.tut,"the Officials page has the 🏛️ Governments block and four new agencies (Cabinets, the US cabinet, Blocs, World bodies); the ⓘ tells it");
T(r.rows>=15&&r.links>=16&&/Organization of American States/.test(r.bl),`a click opens Mexico's government (${r.rows} rows, ${r.links} names that open a person); a bloc link opens the OAS`);
T(r.pn&&/Mexico/.test(r.cyt)&&/President/.test(r.cyt),"the country panel and the USA panel show the government; the city page names it: "+r.cyt.replace(/\s+/g," ").slice(0,90));
T(/answers to/.test(r.ot),"an official's own page says to whom he answers: "+r.ot.replace(/\s+/g," ").slice(0,90));
/* a career change on a new seat survives a reload (v34 now reads its seats after every seat is made) */
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.g162&&x.role==="defmin"&&x.scope==="y:Mexico"),old=b.n;const s=ev161(b,"retired",Math.floor(G.t));const nn=b.n;
	const x=W2.bribes.find(x=>x.scope==="y:Mexico"&&x.role==="justmin"),o2=x.n;ev161(x,"retired",Math.floor(G.t));const n2=x.n;
	W2.bribes.length=0;genBribes();return {old,nn,now:W2.bribes.find(y=>y.id===b.id).n,n2,now2:W2.bribes.find(y=>y.id===x.id).n,n:W2.bribes.filter(y=>y.g162).length};});
T(r.nn!==r.old&&r.now===r.nn&&r.now2===r.n2&&r.n===164,`a seat changed by a career keeps its new holder when the seats are made again (${r.old} → ${r.now}; a v129 seat too: ${r.now2})`);
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv162: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
