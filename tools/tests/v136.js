// v136: a thousand more people in the California city hubs — the second order of v135's engine (BATCH135, key "b"): San Diego 240, San Jose 200,
// San Francisco 200, Santa Ana 130, San Bernardino 120, Fresno 110; all three lists in every hub. Golden rules 19, 23, 25, 27.
// The old-game comparison: SKIP=none NEW="135b_" OLD=<the v135 file> node same25.js          Run: node v136.js
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof BATCH135!=='undefined'&&BATCH135.length>=2);await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=document.querySelector("#paper");if(pp)pp.classList.remove("on");document.querySelectorAll(".st113,.pop113").forEach(x=>x.remove());});
await shut();let r;
await p.evaluate(()=>{window.own135=k=>{const F=fill135(),f=L=>L.filter(x=>x.id.includes("135"+k+"_"));return {ok:F.ok,list:f(F.list),pro:f(F.pro),sp:f(F.sp),law:f(F.law)};};window.cityOf135=x=>x.city||(x.ori118&&x.ori118[0])||x.from;});

console.log("1. the order");
r=await p.evaluate(()=>{const o={},B=BATCH135[1],A=BATCH135[0],C9=cities90();o.keys=BATCH135.map(x=>x.key).join();o.a=JSON.stringify(A.city);o.hubs=Object.keys(B.city);o.sum={};let tot=0,n=0,w=0,e=0;
	o.hubs.forEach(c=>{const S=B.city[c],s=S.n+S.well+S.pro+S.sp+S.law;o.sum[c]=s;tot+=s;n+=S.n;w+=S.well;e+=S.pro+S.sp+S.law;});o.tot=tot;o.n=n;o.w=w;o.e=e;
	o.real=o.hubs.filter(c=>!C9.get(c)||reg107(c)!=="California"||!(C9.get(c).units||[]).length);o.ca=citiesIn128("California").filter(c=>c!=="Los Angeles"&&!o.hubs.includes(c));o.nw=B.nw;o.mix=B.mix;o.tut=/California city hubs grew by a thousand/.test(TUTOR["main|More people"]);return o;});
T(r.keys.startsWith("a,b,")&&r.a==='{"Los Angeles":{"n":330,"well":110,"pro":30,"sp":14,"law":16}}',"the second order is appended; the first (Los Angeles, 500) stands as it was");
T(r.hubs.length===6&&!r.real.length&&!r.ca.length,"six hubs, every city of California but Los Angeles: "+r.hubs.join(", "));
T(r.tot===1000&&r.sum["San Diego"]===240&&r.sum["San Jose"]===200&&r.sum["San Francisco"]===200&&r.sum["Santa Ana (Orange County)"]===130&&r.sum["San Bernardino"]===120&&r.sum["Fresno"]===110,"240 + 200 + 200 + 130 + 120 + 110 = 1,000");
T(r.n===673&&r.w===198&&r.e===129&&r.n+r.w>r.e*5&&r.tut,"673 with a normal job, 198 for The Well, 129 experts — the normal jobs far outnumber the experts; the ⓘ text says so");

console.log("2. the thousand");
r=await p.evaluate(()=>{const o={};let t0=performance.now();F135=null;fill135();o.ms=Math.round(performance.now()-t0);RG118=null;t0=performance.now();const R=reg118();o.regMs=Math.round(performance.now()-t0);t0=performance.now();W133=null;const W=well133();o.wellMs=Math.round(performance.now()-t0);
	const F=own135("b"),A=own135("a"),B=BATCH135[1],C9=cities90(),all=F.list.concat(F.pro,F.sp,F.law),both=all.concat(A.list,A.pro,A.sp,A.law);o.n=all.length;o.uniq=new Set(both.map(x=>x.n)).size;o.ids=new Set(both.map(x=>x.id)).size;o.both=both.length;
	o.per={};o.bad=[];Object.keys(B.city).forEach(c=>{const S=B.city[c],C=C9.get(c),L=F.list.filter(x=>x.city===c),wl=L.filter(x=>x.in135),pr=F.pro.filter(x=>x.from===c),sp=F.sp.filter(x=>x.ori118[0]===c),lw=F.law.filter(x=>x.from===c);
		o.per[c]=[L.length-wl.length,wl.length,pr.length,sp.length,lw.length].join("/");if(L.length-wl.length!==S.n||wl.length!==S.well||pr.length!==S.pro||sp.length!==S.sp||lw.length!==S.law)o.bad.push("count "+c);
		if(L.some(x=>!C.units.includes(x.unit)||!x.street))o.bad.push("place "+c);if(NEWID134.some(id=>!L.some(x=>x.tag===id&&!x.in135)))o.bad.push("new jobs "+c);
		if(PK41.some(P=>pr.filter(x=>x.k===P[0]).length!==1))o.bad.push("pro kinds "+c);if(Object.keys(LSP42).some(k=>!lw.some(x=>x.sp===k)))o.bad.push("law "+c);
		if(WELL135.some(k=>wl.filter((x,j)=>WJ135[WELL135[j%22]].includes(x.tag)).length!==wl.length))o.bad.push("well trades "+c);
		if(sp.some(x=>!(x.km>0)||x.days<2||x.flight<=800))o.bad.push("specialist travel "+c);});
	o.spk=SPK46.map(K=>F.sp.filter(x=>x.k===K[0]).length);o.reg=all.filter(x=>{const q=R.ix.get(x.n);return !q||q.ref!==x||q.city!==cityOf135(x);}).length;
	o.age=F.list.filter(x=>x.age<19||x.age>62||age44(x.n)!==x.age+Math.floor(G.t/365.25)).length;o.g=F.list.filter(x=>gender53(x.n)!==x.g).length;
	o.exG=F.pro.concat(F.law).filter(x=>{const f=x.n.split(" ")[0],k=Object.keys(LATE135).find(k=>LATE135[k].m.includes(f)||LATE135[k].f.includes(f));return gender53(x.n)!==(LATE135[k].m.includes(f)?"m":"f");}).length+F.sp.filter(x=>gender53(x.n)!=="m").length;
	const pr=allPros41(),sp=sp46(),lw=lawyers42();o.in=F.pro.every(x=>pr.filter(q=>q===x).length===1)&&F.sp.every(x=>sp.filter(q=>q===x).length===1)&&F.law.every(x=>lw.filter(q=>q===x).length===1);
	o.order=pr.findIndex(x=>/135b_/.test(x.id))>pr.findIndex(x=>/135a_/.test(x.id));o.jobs=new Set(F.list.map(x=>x.tag)).size;
	const ca=R.rows.filter(x=>R.ix.get(x.n)===x&&reg107(x.city)==="California");o.ca={wk:ca.filter(x=>x.src==="wk").length,ex:ca.filter(x=>["pro","sp","law"].includes(x.src)).length};return o;});
T(r.n===1000&&r.both===1500&&r.uniq===1500&&r.ids===1500,"1,000 people from the seed; with the 500 of Los Angeles no name and no id twice (fill "+r.ms+" ms, the Registry "+r.regMs+" ms, The Well "+r.wellMs+" ms)");
T(!r.bad.length,"every hub holds what the order says (normal / Well / professionals / specialists / lawyers): "+Object.keys(r.per).map(c=>c.split(" (")[0]+" "+r.per[c]).join(" · ")+" "+r.bad.join(", "));
T(r.reg===0&&r.age===0&&r.g===0&&r.exG===0,"each stands in the Registry in his own city with a street, one age and a gender");
T(r.spk.every(n=>n>=3)&&r.in&&r.order,"every kind of specialist is covered ("+r.spk.join(", ")+"); the experts ride on the lists once, after the first order's");
T(r.jobs>=115,"the hubs' people hold "+r.jobs+" different normal jobs");
T(r.ca.wk>r.ca.ex*3&&r.wellMs<2500,"California: "+r.ca.wk+" people with a normal job to "+r.ca.ex+" experts");

console.log("3. LA RETE: ties from both sides, a background");
r=await p.evaluate(()=>{const F=own135("b"),all=F.list.concat(F.pro,F.sp,F.law),o={none:[],one:[],bg:[],city:[]};
	all.forEach(x=>{const L=ties118(x.n);if(!L.length){o.none.push(x.n);return;}if(!L.some(t=>ties118(t.x).some(q=>q.x===x.n)))o.one.push(x.n);const s=bg76(x.n)||"",k=s.split(/(?<=[.!?])\s+/).length;if(k<6||/undefined|\{|\}|NaN/.test(s))o.bg.push(x.n+" "+k);
		const c=cityOf135(x);if(x.tag&&!s.includes(c.split(" (")[0]))o.city.push(x.n);});const s0=F.list.find(x=>x.city==="San Francisco");o.ex=bg76(s0.n).slice(0,200);return o;});
T(!r.none.length&&!r.one.length,"all 1,000 have a tie, and the other side knows them too "+r.none.concat(r.one).slice(0,4).join(", "));
T(!r.bg.length&&!r.city.length,"all 1,000 have a background of six sentences or more that names their own city — "+r.ex+"… "+r.bg.concat(r.city).slice(0,3).join(","));

console.log("4. The Well in the hubs");
r=await p.evaluate(()=>{const W=well133(),F=own135("b"),B=BATCH135[1],o={per:{},bad:[]};const mine=F.list.filter(x=>x.in135);o.inW=mine.filter(x=>{const e=W.mem.get(x.n);return e&&e.in===1;}).length;o.mine=mine.length;o.n=W.mem.size;
	Object.keys(B.city).forEach(c=>{const L=[...W.mem.values()].filter(e=>e.x.city===c);o.per[c]=L.length;if(L.length<B.city[c].well)o.bad.push(c);});o.fl=Object.keys(ROLES).filter(k=>[...W.mem.values()].filter(e=>e.L.some(l=>l[0]===k)).length<floor133(k));
	G.cash=5e7;o.k=0;o.diff=[];Object.keys(B.city).forEach(c=>{mine.filter(x=>x.city===c).slice(0,4).forEach(x=>{const e=W.mem.get(x.n);if(!e)return;const b0=JSON.stringify(sk32(x.n)),a0=age44(x.n);if(!hire125(cand133(W,e),{quiet:1}))return;o.k++;if(JSON.stringify(sk32(x.n))!==b0||age44(x.n)!==a0||!G.crew.includes(x.n))o.diff.push(x.n);});});return o;});
T(r.inW===198&&r.mine===198,"the 198 ordered for The Well stand in it ("+r.n+" people in The Well of the world)");
T(!r.bad.length&&!r.fl.length,"every hub has its own people in The Well: "+Object.keys(r.per).map(c=>c.split(" (")[0]+" "+r.per[c]).join(" · "));
T(r.k>=20&&!r.diff.length,r.k+" hired from the hubs' Well (four a hub): the same skills and age as on the card "+r.diff.slice(0,3).join(","));

console.log("5. the pages; the same people every time; old saves");
for(const sec of ["Professionals","Specialists","Lawyers","By Job","Rolodex"]){await p.evaluate(s=>manage("crew",s),sec);await p.waitForTimeout(900);
	r=await p.evaluate(()=>({len:document.querySelector('#v-crew').innerText.length,over:Math.max(0,document.documentElement.scrollHeight-innerHeight)}));T(r.len>200&&r.over===0,"Family & Crew › "+sec+" opens in one view");await shut();}
r=await p.evaluate(()=>{const F=own135("b"),o={e:[]};[F.list[5],F.list.find(x=>x.in135&&!G.crew.includes(x.n)),F.pro[11],F.sp[8],F.law[20]].forEach(x=>{try{pf40(x.n);const P=document.querySelector('#modal.on');if(!P||!P.innerText.includes(x.n.split(" ").slice(-1)[0]))o.e.push("no page "+x.n);else if(/undefined|NaN/.test(P.innerText))o.e.push("undefined on "+x.n);}catch(e){o.e.push(x.n+": "+e.message);}document.querySelector("#modal").classList.remove("on");STK32.length=0;});return o;});
T(!r.e.length,"the person page opens for a new worker, a Well hand, a professional, a specialist and a lawyer of the hubs "+r.e.join(" | "));await shut();
r=await p.evaluate(()=>{const key=()=>{const F=fill135();return F.list.concat(F.pro,F.sp,F.law).map(x=>x.id+"="+x.n+"|"+(x.tag||x.k||x.sp)).join(";");};const a=key();let e=0;for(let i=0;i<35;i++){G.t+=1;try{dayTick(Math.floor(G.t));}catch(x){e++;}}save();F135=null;RG118=null;const b=key();
	const s=JSON.stringify(G),m=s.match(/.{0,80}(wk135b_|x135|in135).{0,60}/)/* an expert we have met is remembered by his id (G.v41.met) — that is the player's knowledge, not the person */;return {same:a===b,e,store:!!m,m:m?m[0]:""};});
T(r.same&&r.e===0&&!r.store,"35 days on and built again: the same 1,500; nothing of them is in the save "+JSON.stringify(r));
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v134;window.__g=JSON.stringify(g);try{G=upgrade(JSON.parse(window.__g));}catch(e){return {e:e.message};}F135=null;RG118=null;W133=null;const F=fill135(),R=reg118(),W=well133();return {ok:F.ok,n:F.list.filter(x=>/^wk135[ab]_/.test(x.id)).length,k:R.k135,w:W.ok};});
T(!r.e&&r.ok&&r.n===440+871&&r.k&&r.w,"an older save loads and finds both orders in town"+(r.e?" "+r.e:""));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&fill135().ok===1&&fill135().list.filter(x=>/^wk135[ab]_/.test(x.id)).length===1311).catch(()=>false),"the map window loads and knows them");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv136 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
