// v135: five hundred more people in Los Angeles — 330 with a normal job (each of v134's 55 jobs three times), 110 whose trade suits a seat of The Well and who want in,
// 60 experts (30 professionals, 14 specialists, 16 lawyers). Golden rules 19, 23, 25, 27. The old-game comparison: SKIP=none NEW="135a_" OLD=<file> node same25.js
// Run: node v135.js
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V135!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=document.querySelector("#paper");if(pp)pp.classList.remove("on");const d=document.querySelector("#deal72");if(d)d.classList.remove("on");document.querySelectorAll(".st113,.pop113").forEach(x=>x.remove());});
await shut();let r;
/* v136 appended a second order: this test reads its own (key "a") */
await p.evaluate(()=>{window.own135=k=>{const F0=fill135(),f=L=>L.filter(x=>x.id.includes("135"+k+"_"));return {ok:F0.ok,list:f(F0.list),pro:f(F0.pro),sp:f(F0.sp),law:f(F0.law),byCity:F0.byCity};};});

console.log("1. the tables");
r=await p.evaluate(()=>{const o={},K=Object.keys(LATE135).filter(k=>!LATE135[k].lg)/* v298 brought pages of its own */,L=[].concat(...K.map(k=>LATE135[k].l));o.cult=K.length;o.sur=L.length;o.uniq=new Set(L).size;
	o.first=K.every(k=>LATE135[k].m.length===20&&LATE135[k].f.length===20&&LATE135[k].fx.length>=5&&LATE135[k].fx.every(n=>LATE135[k].f.includes(n)));
	o.fx=K.every(k=>LATE135[k].fx.every(n=>gender53(n+" Zz")==="f")&&LATE135[k].m.every(n=>gender53(n+" Zz")==="m"));
	o.roles=WELL135.length===22&&WELL135.join()===Object.keys(ROLES).join();o.wj=WELL135.filter(k=>!WJ135[k]||WJ135[k].length<3||WJ135[k].some(t=>!TBY118[t]||!JOBSK132[t]||!(MATCH131[k]||[]).includes(t)));
	o.pool=POOL135.length;o.poolBad=POOL135.filter(([t,w])=>!TBY118[t]||!(w>0)||["st","law","pol","in","fam","ours"].includes(TBY118[t].grp)).length;o.poolNew=NEWID134.every(id=>POOL135.some(x=>x[0]===id));
	const B=BATCH135[0],S=B.city["Los Angeles"];o.b={key:B.key,n:S.n,well:S.well,pro:S.pro,sp:S.sp,law:S.law,sum:S.n+S.well+S.pro+S.sp+S.law,cities:Object.keys(B.city).length};o.mix=Object.keys(MIX135).every(k=>Math.abs(MIX135[k].reduce((a,x)=>a+x[1],0)-1)<1e-9);o.tut=!!TUTOR["main|More people"];return o;});
T(r.cult===6&&r.sur===288&&r.uniq===288&&r.first,"the page of names: six cultures, 288 surnames (none twice), twenty men's and twenty women's first names each");
T(r.fx,"the experts' first names are read as a man's or a woman's without a row");
T(r.roles&&!r.wj.length,"the 22 seats of The Well are written out, each with three or more normal jobs that suit it "+r.wj.join(","));
T(r.pool===129&&!r.poolBad&&r.poolNew,"the wide pool: 129 normal jobs, v134's 55 among them, no street or office job");
T(r.b.key==="a"&&r.b.sum===500&&r.b.n===330&&r.b.well===110&&r.b.pro===30&&r.b.sp===14&&r.b.law===16&&r.mix&&r.tut,"the order: Los Angeles 330 + 110 + 30 + 14 + 16 = 500; the ⓘ text stands");

console.log("2. the five hundred");
r=await p.evaluate(()=>{const o={};let t0=performance.now();F135=null;const F=own135("a");o.ms=Math.round(performance.now()-t0);RG118=null;t0=performance.now();const R=reg118();o.regMs=Math.round(performance.now()-t0);o.ok=F.ok;
	const A=a135=>a135;const all=F.list.concat(F.pro,F.sp,F.law);o.n=all.length;o.wk=F.list.length;o.uniq=new Set(all.map(x=>x.n)).size;o.ids=new Set(all.map(x=>x.id)).size;
	const sur=new Set([].concat(...Object.keys(LATE135).map(k=>LATE135[k].l)));o.clash=R.rows.filter(x=>!(x.ref&&x.ref.x135)&&sur.has(String(x.n).split(" ").slice(-1)[0])).map(x=>x.n).slice(0,5);
	const C=cities90().get("Los Angeles");o.place=F.list.filter(x=>x.city!=="Los Angeles"||!C.units.includes(x.unit)||!x.street).length;o.reg=F.list.filter(x=>{const q=R.ix.get(x.n);return !q||q.ref!==x||q.src!=="wk"||q.tag!==x.tag;}).length;
	o.age=F.list.filter(x=>x.age<19||x.age>62||age44(x.n)!==x.age+Math.floor(G.t/365.25)).length;o.g=F.list.filter(x=>gender53(x.n)!==x.g).length;o.tag=F.list.filter(x=>!TBY118[x.tag]).length;
	o.newJ=NEWID134.filter(id=>F.list.filter(x=>x.tag===id&&!x.in135).length<3);o.well=F.list.filter(x=>x.in135).length;o.wellFit=F.list.filter(x=>x.in135&&!Object.keys(WJ135).some(k=>WJ135[k].includes(x.tag))).length;
	const jobs=new Set(F.list.map(x=>x.tag));o.jobs=jobs.size;
	o.kinds={pro:PK41.map(P=>F.pro.filter(x=>x.k===P[0]).length),sp:SPK46.map(K=>F.sp.filter(x=>x.k===K[0]).length),law:Object.keys(LSP42).map(k=>F.law.filter(x=>x.sp===k).length)};
	const pr=allPros41(),sp=sp46(),lw=lawyers42();o.in=[F.pro.every(x=>pr.filter(q=>q===x).length===1),F.sp.every(x=>sp.filter(q=>q===x).length===1),F.law.every(x=>lw.filter(q=>q===x).length===1)];o.same=allPros41()===pr&&sp46()===sp&&lawyers42()===lw;
	o.exReg=F.pro.concat(F.sp,F.law).filter(x=>{const q=R.ix.get(x.n);return !q||q.ref!==x||q.city!=="Los Angeles";}).length;
	o.exG=F.pro.concat(F.law).filter(x=>{const f=x.n.split(" ")[0],k=Object.keys(LATE135).find(k=>LATE135[k].m.includes(f)||LATE135[k].f.includes(f));return gender53(x.n)!==(LATE135[k].m.includes(f)?"m":"f");}).length;o.spG=F.sp.filter(x=>gender53(x.n)!=="m").length;
	o.rate=F.pro.every(x=>x.rate>0&&x.st>=1&&x.st<=5)&&F.sp.every(x=>x.fee>0&&x.days>=1&&x.alias&&x.bio)&&F.law.every(x=>x.ret>0&&x.firm&&x.win>0);
	const la=R.rows.filter(x=>x.city==="Los Angeles"&&R.ix.get(x.n)===x);o.la={wk:la.filter(x=>x.src==="wk").length,ex:la.filter(x=>["pro","sp","law"].includes(x.src)).length};return o;});
T(r.ok&&r.n===500&&r.wk===440&&r.uniq===500&&r.ids===500,"500 people from the seed — 440 with a normal job, 60 experts — no name and no id twice ("+r.ms+" ms; the Registry "+r.regMs+" ms)");
T(!r.clash.length,"nobody who lived here before carries one of the new surnames "+r.clash.join(", "));
T(r.place===0&&r.reg===0&&r.tag===0,"each of the 440 lives on a street of a district of Los Angeles and stands in the Registry with his job");
T(r.age===0&&r.g===0,"one age (19–62) and one gender each, read the same everywhere");
T(!r.newJ.length&&r.jobs>=110,"List 2: every one of v134's 55 jobs has three people; "+r.jobs+" different jobs in all "+r.newJ.join(","));
T(r.well===110&&r.wellFit===0,"List 1: 110 with a trade that suits a seat of The Well");
T(r.kinds.pro.every(n=>n===3)&&r.kinds.sp.every(n=>n===2)&&r.kinds.law.every(n=>n>=2)&&r.rate,"List 3: three of each kind of professional, two of each kind of specialist, lawyers for every speciality "+JSON.stringify(r.kinds.law));
T(r.in.every(Boolean)&&r.same&&r.exReg===0,"the experts ride on the lists once (a copy — the same list each call) and stand in the Registry in Los Angeles");
T(r.exG===0&&r.spG===0,"an expert's gender is read from the name as it was made");
T(r.la.wk>=560&&r.la.wk>r.la.ex*3,"the proportion stays real: "+r.la.wk+" people with a normal job in Los Angeles, "+r.la.ex+" experts");

console.log("3. LA RETE: ties from both sides, a background");
r=await p.evaluate(()=>{const F=own135("a"),all=F.list.concat(F.pro,F.sp,F.law),o={n:all.length,none:[],one:[],bg:[],oth:0};
	all.forEach(x=>{const L=ties118(x.n);if(!L.length){o.none.push(x.n);return;}if(!L.some(t=>ties118(t.x).some(q=>q.x===x.n)))o.one.push(x.n);const s=bg76(x.n)||"",k=s.split(/(?<=[.!?])\s+/).length;if(k<6||/undefined|\{|\}|NaN/.test(s))o.bg.push(x.n+" "+k);});
	const s0=F.list[0],e0=F.pro[0];o.ex=bg76(s0.n).slice(0,170);o.tie=ties118(e0.n).map(t=>t.x+" ("+t.k+")").join(", ");o.how=how118(e0.n,ties118(e0.n).slice(-1)[0]);
	const stay=fill128().byCity.get("Los Angeles").filter(s=>!s.rot);o.stay=stay.filter(s=>ties118(s.n).some(t=>{const q=reg118().ix.get(t.x);return q&&q.ref&&q.ref.x135;})).length+" of "+stay.length;return o;});
T(!r.none.length&&!r.one.length,"all 500 have a tie, and the other side knows them too "+r.none.concat(r.one).slice(0,4).join(", "));
T(!r.bg.length,"all 500 have a background of six sentences or more, every word filled — "+r.ex+"… "+r.bg.slice(0,3).join(","));
T(/\(friend\)/.test(r.tie)&&r.how&&!/undefined/.test(r.how),"an expert knows one of the new people of his town: "+r.tie+" — "+String(r.how).slice(0,110));
T(parseInt(r.stay)>0,"the town's job-seekers who stay know the newcomers ("+r.stay+")");

console.log("4. The Well in Los Angeles");
r=await p.evaluate(()=>{const W=well133(),M=[...W.mem.values()],la=M.filter(e=>e.x.city==="Los Angeles"),by={};WELL135.forEach(k=>by[k]=0);la.forEach(e=>e.L.forEach(l=>by[l[0]]++));const F=own135("a");
	const mine=F.list.filter(x=>x.in135),inW=mine.filter(x=>{const e=W.mem.get(x.n);return e&&e.in===1;}).length;const fl=Object.keys(ROLES).filter(k=>[...W.mem.values()].filter(e=>e.L.some(l=>l[0]===k)).length<floor133(k));
	const lc=WELL135.map(k=>local133(W,k,"Los Angeles").length);return {n:W.mem.size,la:la.length,by,min:Math.min(...Object.values(by)),inW,mine:mine.length,fl,lcMin:Math.min(...lc)};});
T(r.inW===r.mine&&r.mine===110,"the 110 ordered for The Well stand in it because they want in ("+r.inW+")");
T(r.la>=150&&r.min>=5,"Los Angeles' own Well: "+r.la+" people; the thinnest seat has "+r.min+" of the city ("+Object.keys(r.by).filter(k=>r.by[k]===r.min).join(", ")+")");
T(!r.fl.length,"every Well job still stands at its floor "+r.fl.join(","));
r=await p.evaluate(()=>{G.cash=5e7;const W=well133(),F=fill135(),L=F.list.filter(x=>x.in135).slice(0,30),o={k:0,bad:[],past:0};L.forEach(x=>{const e=W.mem.get(x.n);if(!e)return;const b0=JSON.stringify(sk32(x.n)),a0=age44(x.n),g0=gender53(x.n);if(!hire125(cand133(W,e),{quiet:1}))return;o.k++;if((past134(x.n)||{}).p)o.past++;
	if(JSON.stringify(sk32(x.n))!==b0||age44(x.n)!==a0||gender53(x.n)!==g0||!G.crew.includes(x.n))o.bad.push(x.n);});const W2=well133();o.left=L.filter(x=>W2.mem.has(x.n)&&G.crew.includes(x.n)).length;return o;});
T(r.k>=25&&!r.bad.length&&r.left===0,r.k+" of them hired from The Well: the same skills, age and gender as on the card ("+r.past+" with an older trade); once hired they have left The Well "+r.bad.slice(0,3).join(","));

console.log("5. the pages");
for(const [sec,key] of [["Professionals","pro"],["Specialists","sp"],["Lawyers","law"],["By Job",""],["Rolodex",""]]){await p.evaluate(s=>manage("crew",s),sec);await p.waitForTimeout(900);
	r=await p.evaluate(k=>{const v=document.querySelector('#v-crew'),F=fill135(),o={len:v.innerText.length,over:Math.max(0,document.documentElement.scrollHeight-innerHeight)};if(k){const N=F[k].map(x=>x.n);o.seen=N.filter(n=>v.innerHTML.includes(n.split(" ").slice(-1)[0])).length;}return o;},key);
	T(r.len>200&&r.over===0,"Family & Crew › "+sec+" opens in one view"+(key?" ("+r.seen+" of the new ones on the first view)":""));await shut();}
r=await p.evaluate(()=>{const F=own135("a"),o={e:[]};[F.list[3],F.list[420],F.pro[1],F.sp[1],F.law[1]].forEach(x=>{try{pf40(x.n);const P=document.querySelector('#modal.on');if(!P||!P.innerText.includes(x.n.split(" ").slice(-1)[0]))o.e.push("no page "+x.n);else if(/undefined|NaN/.test(P.innerText))o.e.push("undefined on "+x.n);}catch(e){o.e.push(x.n+": "+e.message);}document.querySelector("#modal").classList.remove("on");STK32.length=0;});return o;});
T(!r.e.length,"the person page opens for a new worker, a Well hand, a professional, a specialist and a lawyer "+r.e.join(" | "));await shut();

console.log("6. the same people every time; old saves");
r=await p.evaluate(()=>{const F=own135("a"),a=F.list.concat(F.pro,F.sp,F.law).map(x=>x.id+"="+x.n+"|"+(x.tag||x.k||x.sp)).join(";");let e=0;for(let i=0;i<35;i++){G.t+=1;try{dayTick(Math.floor(G.t));}catch(x){e++;}}save();F135=null;RG118=null;const F2=own135("a"),b=F2.list.concat(F2.pro,F2.sp,F2.law).map(x=>x.id+"="+x.n+"|"+(x.tag||x.k||x.sp)).join(";");
	const s=JSON.stringify(G);return {same:a===b,e,store:/wk135a_|x135|in135/.test(s)/* an expert we have met is remembered by his id (G.v41.met): the player's knowledge, not the person */,R:reg118().rows.filter(x=>x.ref&&x.ref.x135&&/135a_/.test(x.ref.id)).length};});
T(r.same&&r.e===0,"35 days on and built again: the same 500, no error on any day");
T(!r.store&&r.R>=465,"nothing of them is in the save — they come from the seed ("+r.R+" in the Registry; the hired are crew now)");
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v134;window.__g=JSON.stringify(g);try{G=upgrade(JSON.parse(window.__g));}catch(e){return {e:e.message};}F135=null;RG118=null;W133=null;const F=own135("a"),R=reg118(),W=well133();return {ok:F.ok,n:F.list.length,k:R.k135,w:W.ok};});
T(!r.e&&r.ok&&r.n===440&&r.k&&r.w,"an older save loads and finds the 500 in town"+(r.e?" "+r.e:""));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof fill135==="function"&&fill135().ok===1).catch(()=>false),"the map window loads and knows them");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv135 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
