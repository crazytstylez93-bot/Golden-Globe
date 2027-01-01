// v146 (Session 86): the farm places are full cities — four new cities, two new countries.
// 1. each of the 29 late cities is a city of the game: a city row, the conquest steps, the city page, officials, locals, people with jobs,
//    a professional, a specialist, the ten who stay, a focus, streets, and room for a safe house, a trap house and a front next to its land.
// 2. golden rule 25 by structure: every person the seed makes in a late city carries a surname of the city's own sixteen (or of the country's
//    page), nobody else in the world carries one, no name stands twice, the gender is read right; the late cities are made last; no organisation
//    that existed gains one of them. 3. the five Atlas regions have their city (Acapulco, Ciudad Victoria, Guatemala City, Tirana; the Madonie
//    at Palermo); Guatemala and Albania hold 400 people each. 4. prices in a renamed place are those of the old name. 5. a save from before:
//    its old log lines take the city's name, once.   Run: node v146.js   (the old-game comparison: OLD=… SKIP=none NEWF=same146.json node same25.js)
const {chromium}=require('playwright');const path=require('path');const NEWF=require('./same146.json');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
const NEW=["Acapulco","Ciudad Victoria","Guatemala City","Tirana"],ATLAS={gue:"Acapulco",tam:"Ciudad Victoria",gua:"Guatemala City",sic:"Palermo",alb:"Tirana"};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
p.on('console',m=>{if(m.type()==='warning'&&/v146/.test(m.text()))errs.push(m.text());});
await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof Z146!=='undefined'&&typeof reg118==='function');await p.waitForTimeout(600);
await p.evaluate(()=>{G=newState("GG-t146");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});

console.log("1. the late cities are full cities");
r=await p.evaluate(([CITIES,NEW])=>{const o={n:cities90().size,z:Z146.size,miss:[],thin:[],room:[],page:[]};const R=reg118(),F=fill128();
	o.same=CITIES.filter(c=>!Z146.has(c)).concat([...Z146.keys()].filter(c=>!CITIES.includes(c)));
	Z146.forEach((Z,c)=>{const C=city90(c);if(!C||!C.q||(C.kind!=="open"&&!PC120[c]/* v148: a late city may be painted */)||C.ctry!==Z.k){o.miss.push(c+(C?" "+C.ctry:""));return;}
		const seats=W2.bribes.filter(x=>x.scope==="c:"+c).length,loc=R.rows.filter(x=>x.city===c&&x.src==="loc").length,wf=R.rows.filter(x=>x.city===c&&x.src==="wf").length,
			pro=allPros41().filter(x=>x.from===c).length,sp=sp46().filter(x=>String(x.from||"").split(",")[0]===c).length,stay=(F.byCity.get(c)||[]).filter(s=>!s.rot).length;
		if(seats<8||loc<12||wf<20||pro<2||sp<1||stay!==10||!focus119(c)||streets91(C.units[0]).length<8||cqSteps29(C.q).length<5)o.thin.push(c+" "+[seats,loc,wf,pro,sp,stay].join("/"));
		const P=findPlace(C.units[0]),sl=slotsFor(P),SL=C.units.map(u=>slotsFor(findPlace(u))||{}),has=k=>SL.some(x=>x[k]>0)/* v148: a painted city has its room over its districts */;if(!(has("safe")&&has("trap")&&has("front")&&has("farm")&&has("estate")))o.room.push(c+" "+JSON.stringify(sl));
		try{cityPop90(c);const m=document.querySelector("#modal.on .cy90");if(!m||!m.textContent.includes(c))o.page.push(c);}catch(e){o.page.push(c+": "+e.message);}document.querySelector("#modal").classList.remove("on");STK32.length=0;});
	o.new=NEW.map(c=>{const C=city90(c),u=unit28(C.units[0]);return c+"="+u.ctry;}).join();o.us=W2.bribes.filter(x=>x.scope==="c:Homestead").length+"/"+citiesIn128("Florida").includes("Homestead");return o;},[NEWF.cities,NEW]);
T(r.n===94&&r.z===29&&!r.same.length&&!r.miss.length,"94 cities: the 65 of before and the 29 late ones, each with its city row in its own country ("+r.miss.concat(r.same).join(", ")+")");
T(!r.thin.length,"each has officials, locals, people with jobs, professionals, a specialist, the ten who stay, a focus, streets and the conquest steps ("+r.thin.slice(0,4).join(" ; ")+")");
T(!r.room.length,"each has room for a safe house, a trap house, a front and an estate next to its land for a plantation ("+r.room.slice(0,3).join(" ; ")+")");
T(!r.page.length,"the city page opens for all 29 ("+r.page.slice(0,4).join(", ")+")");
T(r.new==="Acapulco=Mexico,Ciudad Victoria=Mexico,Guatemala City=Guatemala,Tirana=Albania"&&/^\d+\/false$/.test(r.us)&&parseInt(r.us)>=8,"the four new cities lie in their own countries; Homestead has a city hall and stays out of Florida's page ("+r.new+" · "+r.us+")");

console.log("2. nobody older is touched (golden rule 25, by structure)");
r=await p.evaluate(()=>{const o={bad:[],out:[],dup:[],gm:[],n:0};const R=reg118(),own=/^(p90_|l91_|w118_|p118_|sp118_|lw118_|st128_|p128_|sp128_|lw128_)/,PG=new Set(),all=new Set();
	PG146.forEach(st=>LATE127[st].mix.forEach(([k])=>LATE127[st][k].l.forEach(l=>PG.add(l))));Z146.forEach(Z=>Z.l.concat(Z.x||[]/* v148: a painted late city's second page */).forEach(l=>all.add(l)));PG.forEach(l=>all.add(l));
	const twice=[];{const c=new Map();Z146.forEach(Z=>Z.l.concat(Z.x||[]).forEach(l=>c.set(l,(c.get(l)||0)+1)));PG.forEach(l=>c.set(l,(c.get(l)||0)+1));c.forEach((v,k)=>{if(v>1)twice.push(k);});}o.twice=twice;
	const seen=new Map();R.rows.forEach(x=>{const sur=String(x.n).split(" ").slice(-1)[0],inZ=Z146.has(x.city),id=String(x.id||(x.ref&&x.ref.id)||"");
		if(inZ&&own.test(id)&&["loc","wf","pro","sp","law","stay","off"].includes(x.src)){o.n++;if(!Z146.get(x.city).l.includes(sur)&&!(Z146.get(x.city).x||[]).includes(sur)&&!PG.has(sur))o.bad.push(x.src+" "+x.n+" @"+x.city);
			if(seen.has(x.n))o.dup.push(x.n);seen.set(x.n,1);if(x.g&&gender53(x.n)!==x.g)o.gm.push(x.n+" "+x.g);}
		else if(all.has(sur)&&!inZ&&!(x.src==="off"&&/^p90_y_/.test(id))&&!/135(?:[de]|inv)\d|^x298_/.test(id)/* v298: the people added abroad have name pages of their own */&&!["crew","pool","nc"].includes(x.src))o.out.push(x.src+" "+x.n+" @"+x.city);});
	const K=[...cities90().keys()],F=fillOrder126();o.last=K.slice(-29).every(c=>Z146.has(c))&&F.slice(-29).every(x=>Z146.has(x[0])&&x[2]&&x[3]);
	const SC=synCities118b();o.syn=Object.keys(SC).filter(k=>SC[k].some(c=>Z146.has(c)));o.tree=R.rows.filter(x=>(x.src==="tree"||x.src==="kin")&&Z146.has(x.city)&&!/^x147_/.test(x.org||"")/* v147: the town's own outfits are new organisations */&&!(x.src==="kin"&&PC120[x.city])/* v148: a painted late city gets its written family ties (KIN127; golden rule 24, step 9) */).length;
	const L=seatList90.call?W2.bribes.filter(x=>/^p90_y_/.test(x.id)):[];o.y=[...new Set(L.map(x=>x.scope))].length;return o;});
T(r.n>2000&&!r.bad.length,r.n+" people the seed makes in the late cities: each carries a surname of the city's own sixteen or of its country's page ("+r.bad.slice(0,5).join(" ; ")+")");
T(!r.out.length&&!r.twice.length,"nobody anywhere else carries one of those surnames, and no surname stands in two cities ("+r.out.slice(0,5).concat(r.twice.slice(0,5)).join(" ; ")+")");
T(!r.dup.length&&!r.gm.length,"no name stands twice among them and every gender is read right ("+r.dup.slice(0,4).concat(r.gm.slice(0,4)).join(", ")+")");
T(r.last&&!r.syn.length&&r.tree===0,"the late cities are made last, on their own streams; no organisation that existed and no recruit's family gains one of them — but for the written ties of a painted one, v148 ("+r.syn.join()+" · "+r.tree+")");

console.log("3. the Farm Atlas regions and the two new countries");
r=await p.evaluate(ATLAS=>{const o={bad:[]};G.cont=G.cont||{};Object.keys(CONT_INFO).forEach(k=>G.cont[k]={open:1,rep:50});W25.atlas.forEach(A=>{if(!ATLAS[A.id])return;G.ui.fb29=A.id;const d=document.createElement("div");d.innerHTML=farmBuild29();const h=d.querySelector("h4.ph2"),at=h?h.textContent.split("built at ")[1].split(", ").pop()/* v148: "District, City" */:"TBA";if(at!==ATLAS[A.id])o.bad.push(A.id+": "+at);});G.ui.fb29=null;
	const d=document.createElement("div");d.innerHTML=farmBuild29();o.tba=d.querySelectorAll(".fab29.tba").length;const pal=allPlaces23().find(x=>x.n==="Palermo"),S=SPECS.find(s=>s.k==="farm");o.pal=(slotsFor(pal).farm||0)+"/"+focus119("Palermo").s.join();
	o.ppl=PG146.map(st=>{const c=count128(st);return st+" "+c.tot+" "+[c.off,c.rec,c.pro,c.sp,c.law].join("/");});o.low=PG146.filter(st=>{const c=count128(st);return c.tot<V128.need||c.off<V128.split.off||c.rec<V128.split.rec||c.pro<V128.split.pro||c.sp<V128.split.sp||c.law<V128.split.law;});
	o.old=["Florida","Michigan","New York"].map(st=>citiesIn128(st).length).join();o.lang=["Albania","Philippines","Malaysia","Myanmar","Guatemala","Dominican Rep."].map(k=>lang91(k)).join();
	o.st=["Tirana","Manila","Ipoh","Taunggyi"].map(c=>streets91(city90(c).units[0])[0]).join(" · ");return o;},ATLAS);
T(!r.bad.length&&r.tba===0,"Guerrero builds at Acapulco, Tamaulipas at Ciudad Victoria, the Petén at Guatemala City, the Madonie at Palermo, Lazarat at Tirana; nothing is TBA ("+r.bad.join(", ")+")");
T(/^2\//.test(r.pal)&&/farm/.test(r.pal),"Palermo has land for a plantation and farm as a side focus ("+r.pal+")");
T(!r.low.length,"Guatemala and Albania hold their 400 people each ("+r.ppl.join(" ; ")+")");
T(r.old==="1,1,1"&&r.lang==="sq,tl,ms,my,es,es","the older pages keep their cities; the new countries have their language and streets ("+r.old+" · "+r.lang+" · "+r.st+")");

console.log("4. prices as before");
r=await p.evaluate(()=>{const o={n:0,bad:[],same:0};const D=Object.keys(G.px14&&G.px14.sh||{}).concat(["coke","weed","heroin"]).slice(0,3);Object.keys(OLD146).forEach(c=>D.forEach(d=>[3,120,900].forEach(day=>{o.n++;const a=pxBase(c,d,day),b=pxBase(OLD146[c],d,day),z=pxBase("x "+c,d,day);if(a!==b)o.bad.push(c+" "+d);if(a===z)o.same++;})));o.k=Object.keys(OLD146).length;return o;});
T(r.k===24&&!r.bad.length&&r.same<r.n/10,"the 24 renamed places ask the price they asked under their old name ("+r.n+" prices; "+r.bad.slice(0,4).join(", ")+")");

console.log("5. a save from before");
r=await p.evaluate(()=>{const o={};try{const g=JSON.parse(JSON.stringify(G));delete g.v146;g.log146=["Day 12: a plantation was bought in the Sierra of Sinaloa.",{t:"The harvest came in from Irpinia hills and Mindanao",n:3},"Land secured: Jamaica Blue Mountains (Farm Atlas)","Nothing here"];
	g.ui=g.ui||{};g.ui.note146="Sierra of Sinaloa";const u=upgrade(g)||g;o.a=u.log146[0];o.b=u.log146[1].t;o.c=u.log146[2];o.d=u.log146[3];o.ui=u.ui.note146;o.flag=u.v146&&u.v146.txt;
	u.log146.push("later: Chapare");o.again=text146(u);o.e=u.log146[4];o.fresh=JSON.stringify(newState("GG-x146").v146);}catch(e){o.err=e.message;}return o;});
T(!r.err&&r.a==="Day 12: a plantation was bought in Culiacán."&&r.b==="The harvest came in from Avellino and Davao"&&r.d==="Nothing here","old log lines take the city's name ("+(r.err||r.a+" | "+r.b)+")");
T(r.c==="Land secured: Jamaica Blue Mountains (Farm Atlas)"&&r.ui==="Sierra of Sinaloa","the Farm Atlas keeps its own names and the screen state is left alone ("+r.c+")");
T(r.flag===1&&r.again===0&&r.e==="later: Chapare"&&r.fresh===undefined,"done once (a flag in the save, made on first use — not in a new game's state)");
// the real way: save, reload
await p.evaluate(()=>{G.log146b=["sold in the Blue Mountains"];delete G.v146;save();});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof Z146!=='undefined');await p.waitForTimeout(800);
r=await p.evaluate(()=>({seed:G.seed,l:G.log146b&&G.log146b[0],n:cities90().size,f:G.v146&&G.v146.txt}));
T(r.seed==="GG-t146"&&r.l==="sold in Kingston"&&r.n===94&&r.f===1,"saved and loaded again: the line reads the city's name and the 94 cities stand ("+r.l+")");
r={errs};T(!errs.length,"no page errors, no warnings");
console.log(`\nv146: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
