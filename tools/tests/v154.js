// v154 (Session 89, third part): Tirana, Tangier and Bissau painted — the first three of the owner's ten posters of the wider world.
// Tirana and Bissau are farm towns of v146 (late cities); Tangier is an older open city (as Palermo in v152) with its page in PX151.
// 1. the registry: twenty-eight painted cities, twenty of them abroad; fifteen districts a city; the posters, the label points, eight real
//    names a district, a focus a district; Bissau keeps its port, its coast and its airport, Tirana has no coast. 2. abroad, on two
//    continents: closed until the continent's connections are made, then open without first-contact talks; a unit of its country and its
//    province, the province panel's card, La Cattedrale builds, the conquest step, the Farm Atlas, the focus chip, the frame's breadcrumb.
// 3. the powers: the twelve outfits of v147 have their homes. 4. seats and people: the city hall stays, three seats a district from the
//    city's second page of surnames, the locals on their streets, three family ties a city; Albania (a state of the v128 engine) keeps its
//    whole share — the districts come on top. 5. links. 6. a save loads by itself.
//    Run: node v154.js   (the walk: CITY="Tirana,Tangier,Bissau" node city.js · the comparison: OLD=… SKIP=none NEWF=same154.json node same25.js against v153's file)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
const NEW=["Tirana","Tangier","Bissau"];const CT={"Tirana":"Albania","Tangier":"Morocco","Bissau":"Guinea-Bissau"},ZN={"Tirana":15,"Tangier":15,"Bissau":15},CN={"Tirana":"eu","Tangier":"af","Bissau":"af"};const PC_US="oc_miami"; // a painted city of the United States keeps its place in the Farm Atlas
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const boot=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof PC120!=='undefined'&&typeof reg118==='function');await p.waitForTimeout(600);};
await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await boot();
await p.evaluate(()=>{G=newState("GG-t154");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});

console.log("1. the registry");
r=await p.evaluate(([NEW,CT,ZN,CN])=>{const o={bad:[],n:Object.keys(PC120).length,ab:Object.keys(PC120).filter(c=>PC120[c].ctry)};
	const inside=(path,x,y)=>{const P=path.match(/-?\d+(?:\.\d+)? -?\d+(?:\.\d+)?/g).map(s=>s.split(" ").map(Number));let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;};
	o.c=NEW.map(C=>{const P=PC120[C],Z=P.zones,st=Z.flatMap(z=>ST120[z.id]||[]);
		Z.forEach(z=>{const own=Z.filter(q=>inside(q.path,z.x,z.y)).map(q=>q.id);if(own.length!==1||own[0]!==z.id)o.bad.push(z.id+" label in "+own.join("/"));
			if((ST120[z.id]||[]).length!==8)o.bad.push(z.id+" streets "+(ST120[z.id]||[]).length);if(!FOCD119[z.id])o.bad.push(z.id+" no focus");
			if(pcCity120(z.id)!==C||SD_BY55.get(z.id)!==z||!z.note||!z.t.length||!(z.w>=1&&z.w<=5)||!(z.pop>=1))o.bad.push(z.id+" row");});
		return {C,img:P.img,w:P.w,h:P.h,z:Z.length,first:Z.some(z=>z.id===P.first),ctry:P.ctry,cont:P.cont,state:P.state,st:st.length,stU:new Set(st).size,ids:new Set(Z.map(z=>z.id)).size};});
	{const t=new Set(PC120["Bissau"].zones.flatMap(z=>z.t));o.tagsOf=["port","coast","airport"].filter(k=>t.has(k)).join();o.tags=o.tagsOf==="port,coast,airport";const has=(C,k)=>PC120[C].zones.some(z=>z.t.includes(k));o.air=NEW.every(C=>has(C,"rural-agri"))&&has("Tangier","port")&&has("Tangier","coast")&&!has("Tangier","airport")&&!has("Tirana","coast")&&!has("Tirana","port")&&!has("Tirana","airport");o.pv=NEW.every(C=>PC120[C].state===({"Tirana":"Tiranë","Tangier":"Tanger - Tétouan","Bissau":"Bissau"})[C]);}const all=Object.values(PC120).flatMap(P=>P.zones.map(z=>z.id));o.dupId=all.length-new Set(all).size;o.hubs=HUBS.length;o.dist=DISTRICTS.length;return o;},[NEW,CT,ZN,CN]);
T(r.n>=28&&r.ab.slice(17,20).join()===NEW.join()&&r.ab.length>=20,"twenty-eight painted cities or more, twenty of them abroad ("+r.n+" · "+r.ab.join(", ")+")");T(r.tags&&r.air&&r.pv,"Bissau has its port, its coast and its airport in its districts ("+r.tagsOf+"); every city has farmland, Tangier a port and a coast, Tirana no coast and no airport; each city stands in its own province");
T(r.c.every(c=>c.z===ZN[c.C]&&c.ids===c.z&&c.first&&c.ctry===CT[c.C]&&c.cont===CN[c.C]&&c.w===1122&&c.h===1402)&&!r.dupId,"fifteen districts in each of the three, on the poster's own size, a first district, no district id twice in the game");
T(r.c.every(c=>fs.existsSync(path.resolve(__dirname,'../..',c.img))&&fs.statSync(path.resolve(__dirname,'../..',c.img)).size>2e5),"the posters stand whole in images/maps ("+r.c.map(c=>c.img).join(", ")+")");
T(!r.bad.length,"every label point lies in its own outline and in no other; every district has eight names, a focus, tags and a note ("+r.bad.slice(0,4).join(" ; ")+")");
T(r.c.every(c=>c.st===c.z*8&&c.stU===c.st),"eight real names a district, none twice in a city ("+r.c.map(c=>c.stU).join(", ")+")");
T(r.hubs===21&&r.dist===24,"HUBS and DISTRICTS are not appended ("+r.hubs+", "+r.dist+")");

console.log("2. a painted city abroad");
r=await p.evaluate(([NEW,CT,ZN,CN])=>{const o={bad:[]};o.closed=NEW.every(C=>!hubOpen23(C));G.cont=G.cont||{};G.cont.eu={open:1,rep:20};o.half=hubOpen23("Tirana")&&!hubOpen23("Tangier")&&!hubOpen23("Bissau");G.cont.af={open:1,rep:20};NEW.forEach(C=>{const P=PC120[C],c9=city90(C);if(!c9||c9.kind!=="district"||c9.ctry!==CT[C]||c9.cont!==CN[C]||c9.units.length!==ZN[C])o.bad.push(C+" city90");
		P.zones.forEach(z=>{const u=unit28(z.id);if(u.ctry!==CT[C]||u.cont!==CN[C]||u.prov!==P.state||u.city!==C||u.place!==P.place)o.bad.push(z.id+" unit "+JSON.stringify(u));});
		if(!hubOpen23(C)||hubOf23(C))o.bad.push(C+" not open");});
	o.us=["San Diego","Miami"].map(C=>unit28(PC120[C].first).ctry+"/"+unit28(PC120[C].first).cont).join();
	const fp=id=>findPlace(id),S=k=>SPECS.find(s=>s.k===k);o.safe=specFits(S("safe"),fp("ti_qender"));o.trap=specFits(S("trap"),fp("ta_centreville"));o.hq=specFits(S("hq"),fp("ti_qender"));o.lab=specFits(S("lab"),fp("ta_mghogha"));
	o.card=NEW.map(C=>{const R=allPlaces23().find(x=>x.id===PC120[C].place),h=placeCard23(R);return /data-sd-atlas="/.test(h)&&h.includes(ZN[C]+" districts")&&h.includes(CT[C])&&!/BUY|buy g" data-b/.test(h.replace(/OPEN THE CITY MAP/,""));});
	// the conquest step: any building of ours
	const q=C=>{const c9=city90(C);return c9&&c9.q;};const st=C=>{const Qx=q(C);return Qx?cqSteps26(Qx).map(s=>[s[1],!!s[2],s[3]]):null;};
	o.cq0=st("Bissau");G.cash=5e8;G.dirty=5e8;const before=(G.own||[]).length;buyBuilding(S("hq").id,"bi_bissauvelho");(G.own||[]).slice(before).forEach(x=>x.ready=0);o.bought=(G.own||[]).length-before;
	o.cq1=st("Bissau");o.own=(G.own||[]).slice(before).map(x=>x.dist+"/"+unit28(x.dist).city);
	// the Farm Atlas
	const regs=allPlaces23().filter(x=>x.lon!=null&&!x.ca22);o.farm=NEW.map(C=>{const R=farmAt148(regs.find(x=>x.id===PC120[C].place));return R.id+"|"+R.n+"|"+/farm/.test(FOCD119[R.id]||"")+"|"+pcCity120(R.id);});
	o.farmUS=farmAt148({id:PC120["Miami"].place,n:"Miami"}).id;
	// the crumbs and the way up
	enterSD55("ti_selite");renderPanel();o.chip=(document.querySelector("#dpanel .fb119")||{}).textContent||"";o.bc=(document.querySelector("#bc104")||{}).textContent||"";o.tips=[...document.querySelectorAll("#bc104 [data-tip]")].map(x=>x.dataset.tip).join("|");
	enterSD55(PC120["Miami"].first);o.bcUS=[...document.querySelectorAll("#bc104 [data-tip]")].map(x=>x.dataset.tip).join("|");
	enterSD55("ta_centreville");o.lvl=G.ui.level;o.cr=[...document.querySelectorAll("#crumbs *")].map(e=>e.textContent.trim()).filter(Boolean).join(" › ").slice(0,200);o.sel=G.ui.selCtry23;return o;},[NEW,CT,ZN,CN]);
T(r.closed&&r.half,"closed until the continent's connections are made: Europe opens Tirana, not Tangier or Bissau");
T(!r.bad.length,"every district is a unit of its country, of its province and its place; the city is open with its continent, without first-contact talks ("+r.bad.slice(0,3).join(" ; ")+")");
T(r.us==="USA/na,USA/na"||/^(United States|USA)/.test(r.us),"a painted city of the United States stays what it was ("+r.us+")");
T(!r.safe[0]&&!r.trap[0]&&/La Cattedrale/.test(r.safe[1])&&r.hq[0]&&r.lab[0],"Bone 17 does not build there (safe house, trap house); La Cattedrale does (headquarters, lab) — "+r.safe[1]);
T(r.card.every(Boolean),"the province panel shows the city as a card with OPEN THE CITY MAP, not as a place to buy in");
T(r.cq0&&r.cq0.some(s=>/house/i.test(s[0])&&!s[1])&&r.bought===1&&r.cq1.some(s=>/house/i.test(s[0])&&s[1]),"the conquest step ‘a house of your own’ is open at first and done with one building of La Cattedrale ("+(r.cq1||[]).map(s=>s[0]+":"+s[1]).join(", ")+")");
T(r.farm.every(s=>s.split("|")[2]==="true")&&r.farm.every((s,i)=>s.split("|")[3]===NEW[i])&&r.farmUS===PC_US,"the Farm Atlas builds in the city's farm district ("+r.farm.map(s=>s.split("|")[1]).join(" · ")+")");
T(/Plantation|Farm/i.test(r.chip)&&!/Dealing/.test(r.chip),"the focus chip of the district panel reads the painted district (Selitë: "+r.chip.replace("FOCUS","").slice(0,40)+")");
T(/Albania\|Tiranë\|Tirana/.test(r.tips)&&!/United States|California/.test(r.tips+r.bc)&&/United States\|Florida\|Miami/.test(r.bcUS),"the breadcrumb of the frame names Albania and Tiranë, not the United States ("+r.tips+"); Miami keeps its own ("+r.bcUS+")");
T(r.lvl==="sd"&&/Morocco/.test(r.cr)&&/Tangier/.test(r.cr)&&r.sel==="Morocco","entering sets the level, the crumbs name the country and the city ("+r.cr+")");

console.log("3. the powers");
r=await p.evaluate(([NEW,CT,ZN,CN])=>{const o={bad:[],n:0};NEW.forEach(C=>{const own=OUT121.filter(O=>O.city===C),ids=new Set(own.map(O=>O.oid));
		own.forEach(O=>{if(!Array.isArray(O.home)||!O.home.length||O.home.some(d=>pcCity120(d)!==C))o.bad.push(O.oid+" home");else o.n++;
			(O.home||[]).forEach(d=>{const pw=SD_BY55.get(d).pw;if(!pw.some(x=>x[0]===O.oid))o.bad.push(O.oid+" not named at home "+d);});});
		PC120[C].zones.forEach(z=>{const pw=z.pw;if(!pw||!pw.length||pw.some(x=>!ids.has(x[0])&&!FAC[x[0]])||pw.some(x=>!(x[1]>0)))o.bad.push(z.id+" pw "+JSON.stringify(pw));});
		const held=new Set(own.flatMap(O=>O.home));if(held.size<7)o.bad.push(C+" only "+held.size+" home districts");});
	o.other=OUT121.filter(O=>O.v===147&&!PC120[O.city]).every(O=>!O.home.length);return o;},[NEW,CT,ZN,CN]);
T(!r.bad.length&&r.n===12,"all twelve outfits of the three cities have home districts in their own city, and each home district names its outfit ("+r.n+" · "+r.bad.slice(0,3).join(" ; ")+")");
T(r.other,"the outfits of a farm town without a map have no home district yet");

console.log("4. seats and people");
r=await p.evaluate(([NEW,CT,ZN,CN])=>{const o={bad:[]};const R=reg118(),all=W2.bribes;o.c=NEW.map(C=>{const P=PC120[C],sl=slug90(C),Z=Z146.get(C)||PX151[C],D=all.filter(b=>P.zones.some(z=>b.scope==="d:"+z.id)),hall=all.filter(b=>b.scope==="c:"+C&&!b.x298);
		D.forEach(b=>{const sur=b.n.split(" ").slice(-1)[0];if(!Z.x.includes(sur))o.bad.push(b.id+" "+b.n+" not from the second page");if(R.ix.get(b.n)&&R.ix.get(b.n).id!==b.id&&R.ix.get(b.n).src!=="off")o.bad.push(b.n+" stands twice");});
		hall.forEach(b=>{const sur=b.n.split(" ").slice(-1)[0];if(/x128_/.test(b.id)?Z.x.includes(sur):Z.l?!Z.l.includes(sur):Z.x.includes(sur))o.bad.push(b.id+" "+b.n+" hall not from its own page");});/* the seats of the engine (the share of Albania, v128) carry the names of the state */
		const loc=R.rows.filter(x=>x.src==="loc"&&x.city===C),nl=loc.filter(x=>P.zones.some(z=>z.id===x.unit));nl.forEach(x=>{if(!(ST120[x.unit]||[]).includes(x.street))o.bad.push(x.id+" "+x.street+" not in "+x.unit);});
		const kin=R.rows.filter(x=>x.src==="kin"&&x.city===C);const fill=R.rows.filter(x=>x.city===C&&x.src==="fill").length;
		return {C,d:D.length,per:P.zones.every(z=>D.filter(b=>b.scope==="d:"+z.id).length===3),hall:hall.length,x:Z.x.length,l:(Z.l||[]).length,xl:Z.x.filter(s=>(Z.l||[]).includes(s)).length,st2:nl.filter(x=>+String(x.id).split("_").pop()>=18).every(x=>Z.x.includes(x.n.split(" ").pop())||(Z.l||[]).includes(x.n.split(" ").pop())),loc:loc.length,nl:nl.length,units:new Set(nl.map(x=>x.unit)).size,kin:kin.length,fill,ppl:R.rows.filter(x=>x.city===C).length};});
	const names=all.filter(b=>/^p90_d_(ti|ta|bi)_/.test(b.id)).map(b=>b.n);o.dup=names.length-new Set(names).size;
	const X=Object.keys(PC120).filter(c=>Z146.has(c)).flatMap(c=>Z146.get(c).x).concat(Object.values(PX151).flatMap(z=>z.x));o.xdup=X.length-new Set(X).size;{const K=[...cities90().keys()],i=K.indexOf("Tangier");o.bog={after:K[i-1],before:K[i+1],late:["Tirana","Bissau"].every(c=>Z146.has(c)&&!PX151[c])&&!Z146.has("Tangier")&&!!PX151["Tangier"],size:NEW.map(c=>size118(c)).join()};}{const cs=citiesIn128("Albania"),a=W2.bribes.filter(b=>{if(/^x34_/.test(b.id)||b.g162)return false;/* v162: the cabinets' new seats are counted by v162.js */const q=String(b.scope).split(":");return q[0]==="y"?q[1]==="Albania":cs.includes(cityOfScope118(b.scope));});o.eng={st:states128().includes("Albania"),all:a.length,d:a.filter(b=>/^d:/.test(b.scope)).length,off:V128.split.off,stay:(fill128().byCity.get("Tirana")||[]).length,loc:locals91("Tirana").length,wf:wf118("Tirana").length,rec:V128.split.rec,lc:V118.lcAb};}o.g=all.filter(b=>/^p90_d_(ti|ta|bi)_/.test(b.id)).filter(b=>!["m","f"].includes(gender53(b.n))).length;return o;},[NEW,CT,ZN,CN]);
T(r.c.every(c=>c.d===ZN[c.C]*3&&c.per&&c.hall>=8),"three seats a district (45 a city) and the city hall stays ("+r.c.map(c=>c.C+" "+c.d+"+"+c.hall).join(" · ")+")");
T(!r.bad.length&&!r.dup&&!r.g,"district seats carry a surname of the city's second page, the city hall one of the first (Tangier's keeps its older names); no name twice, every gender read ("+r.bad.slice(0,3).join(" ; ")+")");
T(r.c.every(c=>c.x===24&&(c.l===16||c.C==="Tangier")&&!c.xl)&&!r.xdup,"the page of the districts: 24 surnames a city, none on the first page, none in two cities");
T(r.c.every(c=>c.st2),"the people of the street who came with the districts carry a surname of the city's own pages");
T(r.bog.late&&r.bog.after==="Saint Petersburg"&&r.bog.before==="Osaka"&&r.bog.size==="1,1,1","Tirana and Bissau are late cities of v146 with a page of their own; Tangier keeps its place among the cities (after "+r.bog.after+", before "+r.bog.before+") and its page stands in PX151 (sizes "+r.bog.size+")");
T(r.eng.st&&r.eng.d===45&&r.eng.all-r.eng.d>=r.eng.off/* v298 and v310 put more officials and priests on top */&&r.eng.stay+r.eng.wf+r.eng.lc===r.eng.rec&&r.eng.loc>r.eng.lc,"Albania, a state of the engine, keeps its whole share: "+(r.eng.all-r.eng.d)+" officials and "+r.eng.stay+" who stay, and the 45 district seats and the "+(r.eng.loc-r.eng.lc)+" street people of the districts come on top");
T(r.c.every(c=>c.nl>=12&&c.units>=12),"the locals of the districts live on a street of their own district ("+r.c.map(c=>c.nl+" in "+c.units+" districts").join(" · ")+")");
T(r.c.every(c=>c.kin===3),"three family ties lead to each of the three cities ("+r.c.map(c=>c.kin).join(", ")+")");

console.log("5. links");
r=await p.evaluate(([NEW,CT,ZN,CN])=>{const o={};o.c=NEW.map(C=>{const roads=ROAD121.filter(x=>x[0]===C||x[1]===C),sis=SIS121.filter(x=>x[0]===C||x[1]===C);return {C,roads:roads.length,to:roads.map(x=>x[0]===C?x[1]:x[0]),named:roads.every(x=>x[2]&&x[2].length>5),real:roads.every(x=>!!city90(x[0]===C?x[1]:x[0])),sis:sis.map(x=>x[0]===C?x[1]:x[0]),story:sis.every(x=>(x[4]||"").length>40)};});
	cityPop90("Tangier","lnk");const P=document.querySelector('#modal.on .pop');o.tab=P?{t:/Casablanca/.test(P.textContent)&&/the ferry to Algeciras and three days of motorway/.test(P.textContent)&&/Amsterdam/.test(P.textContent)&&/Madrid/.test(P.textContent),bad:/undefined|NaN|\[object/.test(P.textContent),fit:P.getBoundingClientRect().bottom<=innerHeight+1}:null;document.querySelector("#modal").classList.remove("on");return o;},[NEW,CT,ZN,CN]);
T(r.c.every(c=>c.roads>=2&&c.named&&c.real&&c.sis.length===1&&c.story),"two named ways a city to cities on the map, and a sister city with its story ("+r.c.map(c=>c.C+" → "+c.to.join(", ")+" · sister "+c.sis.join()).join(" ; ")+")");
T(r.tab&&r.tab.t&&!r.tab.bad&&r.tab.fit,"the city page's Links tab names the sister's road and the ways out, and fits the view");

console.log("6. a save loads by itself");
r=await p.evaluate(()=>{G.ui.level="world";save();return {own:(G.own||[]).filter(o=>/^bi_/.test(o.dist)).length,seed:G.seed,v:typeof G.v154};});
await p.reload();await boot();
const r2=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();const o={seed:G.seed,own:(G.own||[]).filter(x=>/^bi_/.test(x.dist)).length};
	G.cont=G.cont||{};G.cont.eu=G.cont.eu||{open:1,rep:20};G.cont.af=G.cont.af||{open:1,rep:20};enterSD55("ta_centreville");o.lvl=G.ui.level;o.pc=G.ui.pc120;o.paths=document.querySelectorAll("#map svg path[data-id^='ta_'],#map svg [data-sd^='ta_'],#map svg [data-d^='ta_']").length;o.img=!!document.querySelector("#map svg image,#map image,#mapbox image");
	G.t+=1;dayTick(Math.floor(G.t));G.t+=1;dayTick(Math.floor(G.t));o.day=Math.floor(G.t);return o;});
r=Object.assign(r,{after:r2});
T(r.v==="undefined"&&r2.seed===r.seed&&r2.own===r.own&&r.own===1,"the version keeps no state of its own; the save loads with the building in its district ("+r2.own+")");
T(r2.lvl==="sd"&&r2.pc==="Tangier"&&r2.img,"the other city opens after the load and two days pass ("+r2.pc+")");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv154: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
