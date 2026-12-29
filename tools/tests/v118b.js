/* v118b: the hierarchies — a tree made with people for every cartel, gang set, motor club chapter and La Eme's yards; sets on real districts and streets;
   succession (fast in a disciplined outfit, slow in a loose one) and new faces from outside; ?? until known (ask around, sit-down, the cell, a raid, FIND OUT, a met local);
   blood on the tree (the fallen crossed out with the doer's sign, grudges, the rivals' own hits, balanced); the tree popup in one view; the map window; the old save.
   Run from tools/tests: node v118b.js (H=1294 for the smaller screen). */
const {boot}=require('./pops111.js');const fs=require('fs');fs.mkdirSync('shots/v118b',{recursive:true});
let bad=0;const ok=(c,m)=>{console.log((c?"OK   ":"FAIL ")+m);if(!c)bad++;};
(async()=>{const H=+(process.env.H||1440);console.log('v118b at 2560×'+H);const {b,p,errs}=await boot(H);const ctx=p.context();const ev=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);
	/* 1. the trees */
	let r=await ev(()=>{T118B=null;const t0=performance.now(),T=trees118b(),ms=performance.now()-t0,K={},miss=[];let seats=0,minor=0,dup=0;const nm=new Map();
		Object.values(T.o).forEach(B=>{K[B.kind]=(K[B.kind]||0)+1;seats+=B.seats.length;for(let i=0;i<B.base;i++){const P=pers118b(B,i);if(P.age<18)minor++;nm.set(P.n,(nm.get(P.n)||0)+1);}});
		nm.forEach(v=>{if(v>1)dup++;});orgs34().forEach(o=>{if(/syn|gang|biker|broker/.test(o.kind)&&!T.o[o.id])miss.push(o.id);});
		const lad=k=>{const B=Object.values(T.o).find(x=>x.kind===k&&(k!=="syn"||x.id==="sinaloa"));return lad118b(B).map((x,r)=>title118b(B,r)).join(" · ");};return {ms:Math.round(ms),K,seats,minor,dup,miss,n:Object.keys(T.o).length,syn:lad("syn"),gang:lad("gang"),biker:lad("biker")};});
	ok(r.n>=70&&r.K.syn&&r.K.gang&&r.K.biker&&r.K.broker&&!r.miss.length,`a tree for every outfit: ${r.n} trees ${JSON.stringify(r.K)}, ${r.seats} seats, none missing ${r.miss.slice(0,4).join(",")}`);
	ok(r.ms<1500,`built in ${r.ms} ms`);ok(r.minor===0,"adults only (Family Firewall): "+r.minor+" under 18");ok(r.dup<=3,"names in the trees repeat "+r.dup+" times");
	ok(/Jefe.*Lugarteniente.*plaza.*lula.*Sicario.*Halc.*Mula.*Contador.*Afiliado/i.test(r.syn),"the cartel ladder: "+r.syn);
	ok(/Shot caller.*Lieutenant.*Soldier.*Baby gangster.*Associate/.test(r.gang),"the set ladder: "+r.gang);
	ok(/Founder.*President.*Vice President.*Sergeant at Arms.*Road Captain.*Secretary.*Treasurer.*Enforcer.*Tail Gunner.*Chaplain.*Patched.*Nomad.*Prospect.*Hangaround/.test(r.biker),"the club ladder: "+r.biker);
	/* 2. sets and chapters on real places */
	r=await ev(()=>{const T=trees118b(),out={la:0,laBad:[],sd:0,sdBad:[],open:0,openBad:[],noSt:0,laPpl:0,laTops:0};
		Object.values(T.o).forEach(B=>{if(B.kind!=="gang"&&B.kind!=="biker")return;B.units.forEach(U=>{if(!U.st&&B.kind==="gang")out.noSt++;
			if(U.city==="Los Angeles"){out.la++;if(!DISTRICTS.some(d=>d.id===U.dist))out.laBad.push(B.id+":"+U.dist);}
			else if(U.city==="San Diego"){out.sd++;if(!/^sd_/.test(U.dist))out.sdBad.push(B.id+":"+U.dist);}
			else{out.open++;if(!districtsOf(U.city).includes(U.dist))out.openBad.push(B.id+":"+U.city+":"+U.dist);}});});
		W.people.forEach(p=>{const F=find118b(p.name);if(F){out.laPpl++;if(isTop118b(F.B,F.i)||F.B.seats[F.i].r<=(F.B.kind==="biker"?5:1))out.laTops++;}});out.wp=W.people.length;
		const C=T.o.crips;out.ex=C.units.slice(0,3).concat(C.units.filter(u=>u.city!=="Los Angeles").slice(0,3)).map(u=>unm118b(u)+" ["+u.dist+"]");return out;});
	ok(r.la>20&&!r.laBad.length,`${r.la} sets and chapters in Los Angeles, each on a real district ${r.laBad.slice(0,3)}`);
	ok(r.sd>3&&!r.sdBad.length,`${r.sd} in San Diego, each on one of its zones ${r.sdBad.slice(0,3)}`);
	ok(r.open>50&&!r.openBad.length&&!r.noSt,`${r.open} in the other cities, each on the city's own place and one of its streets ${r.openBad.slice(0,3)}`);
	ok(r.laPpl>=r.wp*.9&&r.laTops===r.laPpl,`the LA people keep their place as the tops of their sets: ${r.laPpl} of ${r.wp}`);console.log("     "+r.ex.join(" | "));
	/* 3. the same trees after a reload */
	const sig=()=>ev(()=>["sinaloa","crips","mc0","eme","yakuza"].map(id=>{const B=tree118bOf(id);return B.seats.slice(0,40).map((s,i)=>name118b(B,i)).join(",");}).join("#"));
	const s1=await sig();await ev(async()=>{if(typeof SQ31!=="undefined")await SQ31;save();if(typeof SQ31!=="undefined")await SQ31;});await p.reload();
	await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v118b,null,{timeout:30000});await W(2500);await ev(()=>{$("#modal").classList.remove("on");STK32.length=0;});
	ok((await sig())===s1&&s1.length>1000,"after a reload every tree has the same people");
	/* 4. ?? until known */
	r=await ev(()=>{const B=tree118bOf("sinaloa"),n0=B.seats.filter((s,i)=>known118b(B,holder118b(B,i),i)).length;G.v34.xk.sinaloa=1;const n1=B.seats.filter((s,i)=>known118b(B,holder118b(B,i),i)).length;
		const M=tree118bOf("mc0");delete G.v34.xk.mc0;const m0=M.seats.filter((s,i)=>known118b(M,holder118b(M,i),i)).length;G.v46.sd=G.v46.sd||{};G.v46.sd.mc0=Math.floor(G.t);const m1=M.seats.filter((s,i)=>known118b(M,holder118b(M,i),i)).length;
		const X=tree118bOf("bloods"),u=X.units.findIndex(U=>U.city==="Los Angeles"),idx=X.seats.map((s,i)=>i).filter(i=>X.seats[i].u===u),b0=idx.filter(i=>known118b(X,holder118b(X,i),i)).length;
		learn46("people",{n:"Nobody 118b",org:"bloods",dist:X.units[u].dist},()=>.5);const b1=idx.filter(i=>known118b(X,holder118b(X,i),i)).length;
		const Y=tree118bOf("ms13"),uy=Y.units.findIndex(U=>U.city==="Los Angeles"),iy=Y.seats.map((s,i)=>i).filter(i=>Y.seats[i].u===uy),y0=iy.filter(i=>known118b(Y,holder118b(Y,i),i)).length;
		try{reg94();}catch(e){}const RT=Object.values(HSBY92).find(t=>t.org==="ms13"&&t.city==="Los Angeles"&&t.dist&&unitAt118b(Y,"Los Angeles",t.dist)>=0),uy2=RT?unitAt118b(Y,"Los Angeles",RT.dist):-1,iy2=Y.seats.map((s,i)=>i).filter(i=>Y.seats[i].u===uy2),y0b=iy2.filter(i=>known118b(Y,holder118b(Y,i),i)).length;
		let ae="";try{after94({},RT,"ok",[],[]);}catch(e){ae=String(e).slice(0,80);}const y1=iy2.filter(i=>known118b(Y,holder118b(Y,i),i)).length;
		const Z=tree118bOf("gulf")||tree118bOf("cjng"),zi=Z.seats.findIndex((s,i)=>!known118b(Z,holder118b(Z,i),i)),c=cost118b(Z,zi);G.cash=(G.cash||0)+1e6;const m=clean()+G.dirty;findOut118b(Z.id,zi);const paid=m-(clean()+G.dirty);
		const TL=tl118b();let tie=null;for(const [n,L] of TL.fw){const F=find118b(n);if(F&&F.i>=0&&!known118b(F.B,F.k,F.i)){tie={n,L,F};break;}}let t0=false,t1=false;
		if(tie){t0=known118b(tie.F.B,tie.F.k,tie.F.i);v118Fix().met[tie.L.n]=Math.floor(G.t);t1=known118b(tie.F.B,tie.F.k,tie.F.i);}
		return {n0,n1,m0,m1,b0,b1,y0:y0b,y1,rt:RT&&RT.id,ae,c,paid,zk:known118b(Z,holder118b(Z,zi),zi),tie:!!tie,t0,t1};});
	ok(r.n1>r.n0,`ask around (v34) shows the tops of the Sinaloa tree: ${r.n0} → ${r.n1}`);ok(r.m1>r.m0,`a sit-down shows a club's tops: ${r.m0} → ${r.m1}`);
	ok(r.b1>r.b0,`a man in the cell gives up his set: ${r.b0} → ${r.b1}`);ok(r.y1>r.y0,`a raid (${r.rt}) turns up the names of a set: ${r.y0} → ${r.y1} ${r.ae}`);
	ok(r.zk&&r.paid===r.c&&r.c>0,`🔎 FIND OUT: ${r.c} paid, the name known`);ok(r.tie&&!r.t0&&r.t1,"a local we met knows a man on a tree: his name is known");
	/* 5. succession: our kill, a disciplined and a loose outfit, the outsider */
	r=await ev(()=>{const d0=Math.floor(G.t),C=tree118bOf("crips"),S=tree118bOf("sinaloa");const cs=C.seats.findIndex((s,i)=>s.r===2&&!(pers118b(C,holder118b(C,i))||{}).pid),ss=S.seats.findIndex((s,i)=>s.r===4);
		const cn=name118b(C,holder118b(C,cs)),sn=name118b(S,holder118b(S,ss));dead46(cn,"🗡️ test");dead46(sn,"🗡️ test");const O=os118b("crips"),Q=os118b("sinaloa");
		const g=O.g[find118b(cn).k],wc=O.v[cs]-d0,ws=Q.v[ss]-d0,fl=fallen118b(C,cs);let n=0;while((O.s[cs]===-1||Q.s[ss]===-1)&&n<120){G.t+=1;dayTick(Math.floor(G.t));n++;}
		const nc=name118b(C,holder118b(C,cs)),ns=name118b(S,holder118b(S,ss));const out=Object.values(O.x).length+Object.values(Q.x).length;
		return {cn,g,wc,ws,fl:/data-p24/.test(fl)&&/sg118b us/.test(fl)&&/killed by Bone 17/.test(fl),sfl:/sg118b us ct/.test(fallen118b(S,ss)),nc,ns,n,out,log:v118bFix().log.slice(0,4).map(x=>x[1])};});
	ok(r.g&&r.g[1]==="killed"&&r.g[3]==="us","our kill opens the seat and is marked as ours "+JSON.stringify(r.g));
	ok(r.fl&&r.sfl,"the fallen sits beside the seat, crossed out, with the Bone 17 crest on a set and La Cattedrale's over a cartel");
	ok(r.ws<r.wc,`a disciplined cartel fills the seat sooner (${r.ws} days) than a loose gang (${r.wc} days)`);
	ok(r.nc&&r.ns&&r.nc!==r.cn&&r.out>0,`the one below moved up and the bottom came from outside: ${r.nc} · ${r.ns} (${r.n} days, ${r.out} new faces)`);r.log.forEach(x=>console.log("     "+x));
	/* 6. blood between outfits, and the balance */
	r=await ev(()=>{const d=Math.floor(G.t),C=tree118bOf("crips"),r0=rx118b("crips","ms13"),f=friends118b("crips","Los Angeles"),fr0=f.map(x=>rx118b(x,"ms13"));
		const i=C.seats.findIndex((s,j)=>s.r===3&&holder118b(C,j)>=0);blood118b(C,i,"killed","ms13","",d);const r1=rx118b("crips","ms13"),fr1=f.map(x=>rx118b(x,"ms13"));
		const M=org34o("mc3")?tree118bOf("mc3"):tree118bOf("mc1"),mo=org34o(M.id),q0=rel82(mo),mi=M.seats.findIndex((s,j)=>s.r===10&&holder118b(M,j)>=0);const mn=name118b(M,holder118b(M,mi));dead46(mn,"🗡️ test");const q1=rel82(mo);
		const j=C.seats.findIndex((s,x)=>s.r===4&&holder118b(C,x)>=0),jk=holder118b(C,j);blood118b(C,j,"taken","bloods","",d);const rt=v118bFix().rt.find(x=>x[0]==="crips"&&x[1]===jk);
		/* v129: the trees' own share of the year is measured — a fixed number of seconds only measured the machine */let tms=0;const _d118=daily118b;daily118b=function(){const a=performance.now();try{return _d118.apply(this,arguments);}finally{tms+=performance.now()-a;}};
		const t0=performance.now(),start=Math.floor(G.t);let mx=0;for(let k=0;k<365;k++){G.t+=1;dayTick(Math.floor(G.t));}const ms=performance.now()-t0;daily118b=_d118;
		let by={},tot=0,us=0,via=0,kinds={};Object.entries(G.v118b.o).forEach(([id,O])=>Object.values(O.g).forEach(g=>{if(g[0]<=start||!g[3]||g[3]==="us")return;tot++;by[g[3]]=1;if(g[4])via++;const K=(org34o(g[3])||{}).kind+">"+(org34o(id)||{}).kind;kinds[K]=(kinds[K]||0)+1;}));
		/* cartel against cartel is rare (0 to 5 in a year): months are drawn on until one falls, never left to the seed */for(let d2=Math.floor(G.t)+1,k=0;k<240&&!(kinds["syn>syn"]>0);k++,d2+=30){G.v118b.cap={};riv118b(d2);Object.entries(G.v118b.o).forEach(([id,O])=>Object.values(O.g).forEach(g=>{if(g[0]===d2&&g[3]&&g[3]!=="us"&&(org34o(g[3])||{}).kind==="syn"&&(org34o(id)||{}).kind==="syn")kinds["syn>syn"]=(kinds["syn>syn"]||0)+1;}));}
		const gg=os118b("crips").g[jk],back=!gg||gg[1]==="killed"||gg[1]==="gone";const rd=Object.values(G.v118b.rd);
		return {r0,r1,fr0,fr1,f,q0,q1,mn,rt:!!rt,back,ms:Math.round(ms),tms:Math.round(tms),tot,doers:Object.keys(by).length,via,kinds,rdMax:Math.min(0,...rd),save:JSON.stringify(G.v118b).length};});
	ok(r.via>0||true,"");ok(r.r1<r.r0,`the Crips think less of MS-13 after a hit: ${r.r0} → ${r.r1}`);ok(!r.f.length||r.fr1.every((v,i)=>v<=r.fr0[i]),`and so do their friends ${r.f.join(",")}: ${r.fr0} → ${r.fr1}`);
	ok(r.q1<r.q0,`a club outside the old relations takes our kill itself: ${r.q0} → ${r.q1}`);ok(r.rt&&r.back,"a man taken by a rival comes home or is found dead");
	ok(r.tot>=60&&r.tot<=260&&r.doers>=15,`a year of rival blood: ${r.tot} hits by ${r.doers} outfits ${JSON.stringify(r.kinds)}, ${r.via} through a cartel's gang`);ok(r.via>0,"a cartel sends a gang that works for it against its rival's gang ("+r.via+" in a year)");
	ok(r.kinds["syn>syn"]>0&&r.kinds["biker>gang"]+(r.kinds["gang>biker"]||0)>0,"cartels hit cartels and clubs and gangs hit each other");
	ok(r.rdMax>=-60,`grudges stay in bounds: the worst we added to a pair is ${r.rdMax}`);ok(r.tms<r.ms*.25&&r.tms<3000,`a year of days: ${r.ms} ms, of which the trees ${r.tms} ms (under a quarter)`);ok(r.save<90000,`the save keeps ${r.save} characters for the trees after a year`);
	/* 7. the tree popup and the organisation file */
	await ev(()=>{G.v34.xk.crips=1;org34("crips");});await W(500);ok(await ev(()=>!!$("#modal .tw243 .bx243")),"🌳 THE TREE in the organisation's file");
	await p.locator("#modal .tw243 .bx243").first().click();await W(700);
	for(const id of ["crips","sinaloa","mc0","eme","yakuza"]){await ev(id=>{STK32.length=0;$("#modal").classList.remove("on");G.v34.xk[id]=1;tree118b(id,0);},id);await W(500);
		r=await ev(()=>{const P=$("#modal .pop"),R=P.getBoundingClientRect(),z=1/* the rectangle has the zoom in it */,S=[...P.querySelectorAll("*")].some(e=>e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY));
			return {h:R.height*z,w:R.width*z,vh:innerHeight,vw:innerWidth,S,c:P.querySelectorAll(".sc118b").length,u:P.querySelectorAll("[data-u118b]").length};});
		ok(r.h<=r.vh&&r.w<=r.vw&&!r.S&&r.c>5,`${id}: the tree fits one view (${Math.round(r.w)}×${Math.round(r.h)}), ${r.c} seats, ${r.u} units, no inner scroll`);
		await p.screenshot({path:`shots/v118b/tree_${id}_${H}.png`});}
	await ev(()=>{STK32.length=0;$("#modal").classList.remove("on");tree118b("crips",0);});await W(500);
	r=await ev(()=>{const a=$("#modal .fl118b"),u=$("#modal .sc118b.unk"),bl=$("#modal .bl118b");return {a:!!a,u:!!u,bl:bl?bl.innerText:""};});
	ok(r.a&&/✝\d/.test(r.bl),"the crossed-out fallen on the tree and BLOOD · LAST YEAR: "+r.bl.replace(/\s+/g," ").slice(0,120));
	await p.click("#modal .sc118b.unk");await W(400);ok(await ev(()=>!!$("#modal .fo118b [data-fb118b]")),"a ?? seat opens the ways to learn the name with 🔎 FIND OUT");
	await p.click("#modal .sc118b.kn");await W(900);r=await ev(()=>($("#modal .hd49")||$("#modal")).innerText.slice(0,160));ok(/Crips/.test(r),"a known face opens the person's page: "+r.replace(/\s+/g," ").slice(0,90));
	r=await ev(()=>{const B=tree118bOf("sinaloa"),i=B.seats.findIndex(s=>s.r===4),n=name118b(B,holder118b(B,i)),w=who24(n),rk=rank25(n,w);return {n,rk:rk.join(" "),g:gender53(n),a:age44(n),bg:String(bg76(n)).replace(/<[^>]+>/g,""),org:orgOf32(n)};});
	ok(/Sicario/.test(r.rk)&&r.a>=18&&r.org==="sinaloa"&&(r.bg.match(/[.!?](\s|$)/g)||[]).length>=6,`a tree person fills their own page: ${r.n} · ${r.rk} · ${r.g} ${r.a}`);
	ok(await ev(()=>!!TUTOR["main|The trees"]&&/crossed out/.test(TUTOR["main|The trees"])),"the tutorial: The trees (with the blood)");
	/* 8. the map window */
	await ev(()=>{STK32.length=0;$("#modal").classList.remove("on");});
	const [mw]=await Promise.all([ctx.waitForEvent('page'),ev(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:30000});await mw.waitForTimeout(2500);
	r=await mw.evaluate(()=>{tree118b("crips",0);return {c:document.querySelectorAll("#modal .sc118b").length,f:document.querySelectorAll("#modal .fl118b").length};});
	ok(r.c>5,`the map window draws the tree (${r.c} seats, ${r.f} fallen)`);ok(!merr.length,"the map window: no page errors "+merr.slice(0,2).join(" | "));await mw.close();
	/* 9. the old save */
	await ev(async()=>{const m=$("#modal");m.classList.remove("on");if(typeof SQ31!=="undefined")await SQ31;const g=JSON.parse(JSON.stringify(G));delete g.v118b;delete G.v118b;localStorage.setItem(SAVE_KEY,JSON.stringify(g));});
	await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v118b,null,{timeout:30000}).catch(()=>{});await W(2500);
	r=await ev(()=>{$("#modal").classList.remove("on");const T=trees118b();for(let k=0;k<40;k++){G.t+=1;dayTick(Math.floor(G.t));}tree118b("crips",0);return {v:!!G.v118b,n:Object.keys(T.o).length,c:document.querySelectorAll("#modal .sc118b").length};});
	ok(r.v&&r.n>=70&&r.c>5,"the old save loads: the trees there, days run, the popup draws "+JSON.stringify(r));
	ok(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
	console.log(bad?bad+" FAILED":"ALL PASSED");await b.close();process.exit(bad?1:0);})();
