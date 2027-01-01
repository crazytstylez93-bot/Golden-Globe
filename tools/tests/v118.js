/* v118: the people engine — the Registry, the name book (no repeats in a new game), job tags, the world fill in every city, profiles that fill themselves,
   who knows who (ties with four sentences, friends and enemies too), one draw for nights out, contacts, introductions, favours, quests and suitors,
   the city page's people, the map window, the old save. Run from tools/tests: node v118.js (H=1294 for the smaller screen). */
const {boot}=require('./pops111.js');const fs=require('fs');fs.mkdirSync('shots/v118',{recursive:true});
let bad=0;const ok=(c,m)=>{console.log((c?"OK   ":"FAIL ")+m);if(!c)bad++;};
(async()=>{const H=+(process.env.H||1440);console.log('v118 at 2560×'+H);const {b,p,errs}=await boot(H);const ctx=p.context();const ev=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);
	/* 1. the Registry */
	let r=await ev(()=>{RG118=null;let t0=performance.now();const R=reg118();const ms=performance.now()-t0;const c={};R.rows.forEach(x=>c[x.src]=(c[x.src]||0)+1);
		const tg=new Set(R.rows.map(x=>x.tag));t0=performance.now();RG118=null;reg118();const ms2=performance.now()-t0;t0=performance.now();reg118();const ms3=performance.now()-t0;
		const m={};R.rows.forEach(x=>(m[x.n]=m[x.n]||[]).push(x.src));const d=Object.entries(m).filter(([k,v])=>v.length>1),same=d.filter(([k,v])=>v.join()==="con,new32").length;
		return {n:R.rows.length,c,tags:tg.size,all:TAG118.length,ms:Math.round(ms),ms2:Math.round(ms2),ms3:ms3,dup:d.length-same,same,ex:d.filter(([k,v])=>v.join()!=="con,new32").slice(0,4).map(([k,v])=>k+" "+v.join("+"))};});
	ok(r.n>8500&&["fam","con","off","riv","pro","sp","law","loc","wf","par","cous","pre"].every(k=>r.c[k]>0),`the Registry: ${r.n} people from every pool ${JSON.stringify(r.c)}`);
	ok(r.tags>=55,`job tags: ${r.tags} of ${r.all} in use`);ok(r.ms2<400&&r.ms3<5,`built in ${r.ms2} ms, read again in ${r.ms3.toFixed(1)} ms`);
	ok(r.dup<=5,`a new game's names: ${r.dup} repeats left (older lists: ${r.ex.join(" | ")}); ${r.same} contacts listed twice are the same person`);
	/* 2. the world fill */
	r=await ev(()=>{const out={laD:[],us:[],ab:[],miss:[],law:[],pro:[],sp:[]};const pros=allPros41(),sps=sp46(),laws=lawyers42();
		DISTRICTS.forEach(d=>{const n=locals91("Los Angeles").filter(x=>x.unit===d.id).length;if(n<V118.lcLA)out.laD.push(d.id+":"+n);});
		cities90().forEach((C,city)=>{if(city==="Los Angeles")return;const n=locals91(city).length,us=C.ctry===USA23,need=us?V118.lcUS:V118.lcAb;if(n<need)(us?out.us:out.ab).push(city+":"+n);
			const W=wf118(city),tg=new Set(W.map(x=>x.tag));["security","bankmgr","doctor","pilot","banker","journalist","armsdealer"].forEach(t=>{if(!tg.has(t))out.miss.push(city+":"+t);});
			const from=x=>String(x.from||"").split(",")[0].trim()===city;if(!pros.some(from))out.pro.push(city);if(!sps.some(from))out.sp.push(city);if(us&&!laws.some(x=>x.from===city))out.law.push(city);if(!us&&!tg.has("lawyer"))out.law.push(city);});
		out.cities=cities90().size;return out;});
	ok(!r.laD.length,"every LA district has at least "+3+" locals "+r.laD.join(","));ok(!r.us.length&&!r.ab.length,`every one of ${r.cities} cities has its locals (24 in the US, 18 abroad) ${r.us.concat(r.ab).slice(0,5).join(",")}`);
	ok(!r.miss.length,"every city has the missing jobs (security, bank manager, doctor, pilot, banker, journalist, arms dealer) "+r.miss.slice(0,5).join(","));
	ok(!r.pro.length&&!r.sp.length&&!r.law.length,"every city has professionals, specialists and lawyers "+[...r.pro,...r.sp,...r.law].slice(0,5).join(","));
	/* 3. the names never change: a fresh fill and a reload give the same names */
	r=await ev(()=>{const sig=()=>["Chicago","Tokyo","Los Angeles"].map(c=>wf118(c).map(x=>x.n).join(",")+"|"+locals91(c).map(x=>x.n).join(",")).join("#")+"#"+W2.bribes.slice(0,400).map(b=>b.n).join(",")+"#"+allPros41().map(x=>x.n).join(",");
		const a=sig();WF118=null;NB118=null;RG118=null;const b2=sig();window.SIG118=a;return {same:a===b2,len:a.length,rn:Object.keys(G.v118.rn||{}).length,rl:Object.keys(G.v118.rl||{}).length};});
	ok(r.same&&r.len>2000,`a fresh fill gives the same names (${r.rn} officials and ${r.rl} locals renamed once, kept in the save)`);
	const sig1=await ev(()=>window.SIG118);
	await ev(async()=>{if(typeof SQ31!=="undefined")await SQ31;save();if(typeof SQ31!=="undefined")await SQ31;});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v118,null,{timeout:30000});await W(2500);
	r=await ev(()=>{$("#modal").classList.remove("on");const sig=()=>["Chicago","Tokyo","Los Angeles"].map(c=>wf118(c).map(x=>x.n).join(",")+"|"+locals91(c).map(x=>x.n).join(",")).join("#")+"#"+W2.bribes.slice(0,400).map(b=>b.n).join(",")+"#"+allPros41().map(x=>x.n).join(",");return sig();});
	const df=(x,y)=>{const A=x.split(/[#|,]/),B=y.split(/[#|,]/),i=A.findIndex((v,j)=>v!==B[j]);return i<0?"":`at ${i}: ${A[i]} / ${B[i]} (${A.length}/${B.length})`;};
	ok(r===sig1,"after a reload every name is the same "+df(sig1,r));
	/* 4. profiles fill themselves */
	r=await ev(()=>{const R=reg118(),pickR=f=>R.rows.find(f);const L=[pickR(x=>x.src==="wf"&&x.g==="f"&&x.city==="Los Angeles"),pickR(x=>x.src==="wf"&&x.city==="Tokyo"),pickR(x=>x.src==="loc"&&x.g==="f"&&x.city==="Chicago"),pickR(x=>x.src==="wf"&&x.tag==="lawyer"),pickR(x=>x.src==="pro"&&/^p118_/.test(x.id)),pickR(x=>x.src==="sp"&&/^sp118_/.test(x.id))];
		return L.map(x=>{const w=who24(x.n),rk=rank25(x.n,w),bg=String(bg76(x.n)).replace(/<[^>]+>/g,"");return {n:x.n,src:x.src,g:x.g,gg:gender53(x.n),age:age44(x.n),rk:rk.join(" "),eth:eth75(x.n),bg,sent:(bg.match(/[.!?](\s|$)/g)||[]).length,city:x.city};});});
	r.forEach(x=>console.log("     "+x.src.padEnd(4)+x.n.padEnd(24)+x.gg+" "+x.age+" "+x.eth.padEnd(7)+x.rk.slice(0,50)+" :: "+x.bg.slice(0,120)));
	ok(r.every(x=>(!x.g||x.g===x.gg)&&x.age>=18&&x.age<90&&!/—$|undefined/.test(x.rk)),"gender, age and job title from the Registry on every new person");
	ok(r.filter(x=>x.src==="wf"||x.src==="loc").every(x=>x.sent>=6&&!/undefined|NaN|\{/.test(x.bg)),"six sentences of background for the world fill and the locals, no undefined");
	ok(r[1].eth==="asian","a person in Tokyo gets a face of Japan ("+r[1].eth+")");
	r=await ev(()=>{const n0=ORI46.length;const s=sp46().find(x=>/^sp118_/.test(x.id));let e="";try{spPop46(s.id);}catch(x){e=x.message;}const t=$("#modal").innerText;$("#modal").classList.remove("on");STK32.length=0;return {n0,n1:ORI46.length,e,has:t.toUpperCase().includes(s.n.toUpperCase()),from:s.from};});
	ok(await ev(()=>sp46().every(s=>!s.alias||gName53(s.alias)!=="f")),"every specialist's false passport carries a man's name");
	ok(!r.e&&r.has&&r.n0===r.n1,"a specialist of the world fill opens his passport ("+r.from+") and the origins list stays as it was");
	/* 5. ties */
	r=await ev(()=>{const R=reg118(),L=R.rows.filter(x=>!x.minor&&!x.dead&&x.src!=="fam"&&R.ix.get(x.n)===x);let over=0,tied=0,sym=0,pairs=0,cap=1,minor=0,badT=[],four=1;const rr=rng("t118");
		for(let i=0;i<1500;i++){const x=L[Math.floor(rr()*L.length)],T=ties118(x.n);if(T.length)tied++;{const q=T.filter(t=>t.ctx!=="an321").length;if(q>7)over++;if(q>12)cap=0;}T.forEach(t=>{pairs++;if(ties118(t.x).some(z=>z.x===x.n))sym++;const y=R.ix.get(t.x);if(y&&y.minor)minor++;
			const s=four118(x.n,t);if(s.length!==4||s.some(z=>/undefined|NaN|\{/.test(z)))four=0;});}
		const x=L.find(z=>ties118(z.n).length),t=ties118(x.n)[0],rl=rel44(x.n,t.x);if(over>7)cap=0;return {tied,over,pairs,sym,cap,minor,four,ex:four118(x.n,t),why:rl.why.some(w=>/^📜/.test(w[0])),fam:ties118("Luis Virelli").map(t=>t.k+" "+t.x)};});
	console.log("     "+r.ex.join("\n     "));
	ok(r.tied>=1400&&r.cap&&!r.minor,`ties: ${r.tied} of 1500 people have 1–7 ties, ${r.over} a few more (v128: several newcomers can name the same friend) (four of their own, one newcomer they vouch for since v128, the second ring of the stage since v295; the family of a real tree comes on top, v321), never a child`);ok(r.sym===r.pairs,`every tie is seen from both sides (${r.sym}/${r.pairs})`);
	ok(r.four&&r.why,"four sentences on every tie, and what happened counts in the opinion");ok(r.fam.every(s=>/^family/.test(s)),"Luis's ties are his family only ("+r.fam.join(", ")+")");
	/* 6. the person page: TIES first, four sentences on every friend and enemy card */
	const pn=await ev(()=>reg118().rows.find(x=>x.src==="wf"&&x.tag==="bankmgr"&&x.city==="Los Angeles").n);
	await ev(n=>prof24(n),pn);await W(800);await ev(()=>{const b=[...$("#modal").querySelectorAll("button,[data-pn49]")].find(e=>/RELATION/i.test(e.textContent));if(b)b.click();});await W(600);
	r=await ev(()=>{const m=$("#modal"),t=m.querySelector(".tie118"),all=[...m.querySelectorAll(".pc49[data-p49]")];const tips=all.map(e=>e.dataset.tip||"");
		return {tie:!!t,n:t?t.querySelectorAll("[data-tk118]").length:0,cards:all.length,four:tips.filter(s=>(s.match(/[.!?](\s|$)/g)||[]).length>=4).length,ex:tips.slice(-1)[0],head:(m.querySelector(".hd49")||{}).textContent||""};});
	ok(r.tie&&r.n>=1,`the person page's RELATIONS opens with 🕸️ TIES (${r.n})`);ok(r.cards>=r.n&&r.four===r.cards,`every card there has four sentences (${r.four}/${r.cards}): ${r.ex.slice(0,160)}`);
	ok(/Bank manager/.test(r.head),"the page's title is the job and the city");await p.screenshot({path:'shots/v118/person.png'});
	const tk=await p.$("#modal .tie118 [data-tk118]");await tk.hover();await W(1200);await p.screenshot({path:'shots/v118/tie.png'});
	await ev(()=>{$("#modal").classList.remove("on");STK32.length=0;});
	r=await ev(()=>{const n=G.crew.find(x=>x!=="Luis Virelli")||Object.keys(G.fam22.p).find(x=>x!=="Luis Virelli");const h=relTab49(Object.keys(G.fam22.p).find(x=>x!=="Luis Virelli"&&adult22(G.fam22.p[x])));const d=document.createElement("div");d.innerHTML=h;
		return [...d.querySelectorAll(".pc49[data-p49]")].map(e=>e.dataset.tip).slice(0,2);});
	ok(r.length&&r.every(s=>(s.match(/[.!?](\s|$)/g)||[]).length>=4),"a family member's friends and enemies have four sentences too: "+(r[0]||"").slice(0,150));
	/* 7. one draw: tags, nights out, contacts, introductions, favours, suitors */
	r=await ev(()=>{let mi=0;for(let i=0;i<20;i++){const x=draw118({tags:["pilot"],city:"Miami"});if(x&&x.tag==="pilot"&&x.city==="Miami")mi++;}const a=mi,b=draw118({grp:"in",met:false});const m0=Object.keys(G.v118.met).length;
		const s=RW27.contact("pol",1);const m1=Object.keys(G.v118.met).length;for(let i=0;i<6;i++){G.t+=1;tryIntro41(1,"test"+i,"L");}const m2=Object.keys(G.v118.met).length;
		G.v79=G.v79||{seq:0};const pk=perk79("contact","Sal Moretti");const m3=Object.keys(G.v118.met).length;
		const A=ACT33.find(x=>!lock33(x));const P=A?randPool33(A):[];const w=P.filter(x=>x.k==="w118");
		const su=suitors44().filter(x=>rg118(x.n)&&["loc","wf"].includes(rg118(x.n).src));$("#modal").classList.remove("on");
		return {a,b:b&&TBY118[b.tag].grp,s,m0,m1,m2,m3,pk,w:w.length,wn:w.slice(0,2).map(x=>x.n+" "+x.sub),su:su.map(x=>x.n+" "+x.age+" "+x.via),al:G.alerts.filter(a=>/A new name/.test(a.title)).length};});
	console.log("     "+JSON.stringify(r).slice(0,600));
	ok(r.a===20&&r.b==="in",`the draw by tag, in the city asked for (${r.a} of 20 pilots drawn for Miami live there), and by group (an inside man)`);
	ok(/📇/.test(r.s)&&r.m1>r.m0,"a contact reward (also a quest's) brings a new name from the Registry: "+String(r.s).slice(0,120));
	ok(r.m2>r.m1,`introductions bring new names (${r.m2-r.m1} in six)`);ok(r.w>=3,`a night out's guest list has ${r.w} people of the world (${r.wn.join(", ")})`);
	ok(r.su.length>=1&&r.su.every(s=>/ (\d+) /.test(s)),"suitors from the Registry: "+r.su.join(" | "));ok(r.al>=1,"a new name raises the alert 'A new name: …'");
	/* 8. the city page's people */
	await ev(()=>{cityPop90("Chicago","ppl");});await W(800);
	await p.click("#modal .wf118 [data-we297]");await W(700);/* v297: the list stands in a pop-up of its own */
	r=await ev(()=>{const m=$("#modal"),p0=m.querySelector(".pop");const w=[...m.querySelectorAll(".we297p [data-p24]")];const R=p0.getBoundingClientRect(),lb=Math.max(...w.map(e=>e.getBoundingClientRect().bottom));return {n:w.length,h:R.height,b:Math.max(R.bottom,lb+12),vh:innerHeight,sc:[...m.querySelectorAll("*")].filter(e=>e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY)).length};});
	ok(r.n>=10&&r.b<=r.vh+2,`the city page's People: 🧰 WHO ELSE WORKS HERE with ${r.n} names, fits the view (${Math.round(r.b)} ≤ ${r.vh})`);await p.screenshot({path:'shots/v118/city.png'});
	await p.click("#modal .we297p [data-p24]");await W(800);r=await ev(()=>($("#modal .hd49")||{}).textContent||"");ok(/·/.test(r),"a name there opens the person page: "+r.slice(0,80).replace(/\s+/g," "));
	await ev(()=>{$("#modal").classList.remove("on");STK32.length=0;});
	ok(await ev(()=>!!TUTOR["main|Who knows who"]),"the tutorial: Who knows who");
	/* 9. the map window */
	const [mw]=await Promise.all([ctx.waitForEvent('page'),ev(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:30000});await mw.waitForTimeout(2500);
	r=await mw.evaluate(n=>{const R=reg118();prof24(n);return {rows:R?R.rows.length:0,t:($("#modal")||{}).innerText.slice(0,200)};},pn);
	ok(r.rows>8500&&r.t.includes(pn.split(" ")[0]),"the map window: the Registry and a person's page");ok(!merr.length,"the map window: no page errors "+merr.slice(0,2).join(" | "));await mw.close();
	/* 10. the old save: names kept as they were, the world fill added */
	await ev(async()=>{const m=$("#modal");m.classList.remove("on");if(typeof SQ31!=="undefined")await SQ31;const g=JSON.parse(JSON.stringify(G));delete g.v118;delete G.v118;G.v118={met:{},log:[],seq:0};localStorage.setItem(SAVE_KEY,JSON.stringify(g));});
	await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v118,null,{timeout:30000}).catch(()=>{});await W(2500);
	r=await ev(()=>({v:!!G.v118,nb:!!G.v118.nb,rn:!!G.v118.rn,n:reg118().rows.length,w:wf118("Chicago").length}));ok(r.v&&!r.nb&&!r.rn&&r.n>8500&&r.w>10,"the old save loads: its names untouched, the world fill and the Registry there "+JSON.stringify(r));
	ok(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
	console.log(bad?bad+" FAILED":"ALL PASSED");await b.close();process.exit(bad?1:0);})();
