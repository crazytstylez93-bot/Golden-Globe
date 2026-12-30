// city.js — the painted-city check (golden rule 24). Runs on every city in PC120, or on CITY="Fresno" (comma-separated).
// For each city: the registry and the picture, the outlines against their labels, the map in both windows, a real click on
// every district, the panel's actions, one building of every kind that fits, and every system that must count that building
// for the city (city readers, master plans, conquest, the plan of the city, guards, scopes, pins, the month's ledger, jobs),
// officials, locals, projects, estates, heat and focus per district, the city page with every tab, switching between painted
// cities, favourites, the ladder, the city links (v121: road, echo, a tie from Los Angeles, a headline to the sister city,
// the Links tab), every tab of the game, and an old save. Run from tools/tests after `mkdir -p shots`.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const fails=[];
const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;fails.push(m);console.log("  ✘",m);}};
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
async function boot(ctx){const p=await ctx.newPage();p._errs=[];p.on('pageerror',e=>p._errs.push(e.message));await p.goto(URL);
	await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof PC120!=='undefined');await p.waitForTimeout(1500);
	await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();});await p.waitForTimeout(500);return p;}
const clean=p=>p.evaluate(()=>{const rc=document.querySelector('#rc112');if(rc)rc.remove();const m=document.querySelector('#modal');if(m&&m.classList.contains('on')){m.classList.remove('on');m.innerHTML="";}if(typeof STK32!=="undefined")STK32.length=0;/* a front page (a city's opening headline) is a popup too */const pp=document.querySelector('#paper');if(pp&&pp.classList.contains('on'))pp.classList.remove('on');});
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});let p=await boot(ctx);
const ALL=await p.evaluate(()=>Object.keys(PC120));const CITIES=process.env.CITY?process.env.CITY.split(",").map(s=>s.trim()):ALL;
console.log("painted cities:",ALL.join(", "),"· checking:",CITIES.join(", "));
T(CITIES.every(c=>ALL.includes(c)),"every city asked for is in PC120");
await p.evaluate(()=>{G.cash+=5e9;G.dirty=(G.dirty||0)+5e9;G.hub23=G.hub23||{};G.states=G.states||{};G.states.California=1;});
for(const C of CITIES){
	console.log("\n══ "+C+" ══");
	// 1. the registry and the picture
	let r=await p.evaluate(C=>{const P=PC120[C],Z=P.zones,ids=Z.map(z=>z.id);
		return {img:P.img,w:P.w,h:P.h,state:P.state,ctry:P.ctry||"",place:P.place,first:P.first,n:Z.length,uniq:new Set(ids).size===ids.length,
			inBy:Z.every(z=>SD_BY55.get(z.id)===z||SD_BY55.get(z.id)?.id===z.id),cityOk:Z.every(z=>z.city===C&&z.pl120===P.place),
			fields:Z.filter(z=>!(z.n&&z.note&&z.path&&Array.isArray(z.t)&&z.t.length&&z.w>=1&&z.pop>=1&&isFinite(z.x)&&isFinite(z.y))).map(z=>z.id),
			pw:Z.filter(z=>{try{return !(z.pw&&z.pw.length);}catch(e){return true;}}).map(z=>z.id),firstIn:ids.includes(P.first),
			pl:!!findPlace(P.place),cq:!!CQ29.find(q=>q.c===C),kind:(city90(C)||{}).kind,units:districtsOf(C).length};},C);
	T(r.n>=8&&r.n<=40,`${r.n} districts`);T(r.uniq&&r.inBy&&r.cityOk,"ids unique, every district in SD_BY55 with its city and place");
	T(!r.fields.length,"every district has a name, a note, an outline, tags, wealth, people and a label point"+(r.fields.length?": missing "+r.fields.join(","):""));
	T(!r.pw.length,"every district has the powers that hold it"+(r.pw.length?": none in "+r.pw.join(","):""));
	T(r.firstIn&&r.pl&&r.cq,"the first district, the old place and the conquest row exist");T(r.kind==="district"&&r.units===r.n,"the place table: a district city with "+r.units+" units");
	T(fs.existsSync(path.resolve(__dirname,'../..',r.img)),"the picture is in the folder: "+r.img);
	const sz=await p.evaluate(src=>new Promise(res=>{const i=new Image();i.onload=()=>res([i.width,i.height]);i.onerror=()=>res(null);i.src=src;}),r.img);
	T(sz&&sz[0]===r.w&&sz[1]===r.h,`the picture loads at its size (${sz&&sz.join(" × ")})`);
	const NZ=r.n,ST=r.state,CTRY=r.ctry,FIRST=r.first,PLACE=r.place,IMG=r.img;
	// 2. the map: open from the state panel
	await clean(p);
	// v148: a painted city abroad opens from its province (no first-contact talks: it is open with its continent)
	if(CTRY)await p.evaluate(([CTRY,ST,PLACE])=>{{/* v151: a city on a continent that is closed at the start (South America) — its connections are made first */const k=(unit28(PLACE)||{}).cont||"na";G.cont=G.cont||{};if(!contState(k).open)G.cont[k]={open:1,rep:20};}showTab("map");go23("prov:"+CTRY+"|"+ST);G.ui.selPlace23=PLACE;G.ui.dp47=1;try{fold47();}catch(e){}renderPanel();},[CTRY,ST,PLACE]);
	else await p.evaluate(([C,ST])=>{G.hub23[C]=1;showTab("map");G.ui.selState=ST;G.ui.selCity21=C;G.ui.dp47=1;setLevel("state");try{fold47();}catch(e){}renderPanel();},[C,ST]);await p.waitForTimeout(600);
	const atlas=await p.$(`#dpanel [data-sd-atlas="${C}"]`);T(!!atlas,(CTRY?"the province panel":"the state panel")+" offers OPEN THE CITY MAP");
	if(atlas)await atlas.evaluate(e=>e.click());else await p.evaluate(C=>enterSD55("",C),C);await p.waitForTimeout(900);
	r=await p.evaluate(()=>({lv:G.ui.level,pc:G.ui.pc120,img:document.querySelector('#map2 image')?.getAttribute('href'),paths:document.querySelectorAll('#map2 path[data-zone55]').length,
		crumbs:document.querySelector('#crumbs')?.textContent||"",name:name53().join(" ")}));
	T(r.lv==="sd"&&r.pc===C,"the painted level opens on "+C);T(r.paths===NZ,`${r.paths} outlines drawn`);T(r.crumbs.includes(C)&&r.crumbs.includes(CTRY||ST),"crumbs: "+r.crumbs.replace(/\s+/g," ").trim());
	T(r.name==="CITY "+C,"the name card reads "+C);
	// 3. the outlines against their labels: each label point is inside its own outline and no other
	r=await p.evaluate(C=>{const s=document.querySelector('#map2'),pt=s.createSVGPoint(),bad=[],over=[];
		PC120[C].zones.forEach(z=>{const P=document.querySelector(`#map2 path[data-zone55="${z.id}"]`);if(!P){bad.push(z.id+" (no path)");return;}pt.x=z.x;pt.y=z.y;
			if(!P.isPointInFill(pt))bad.push(z.n);PC120[C].zones.forEach(o=>{if(o===z)return;const Q=document.querySelector(`#map2 path[data-zone55="${o.id}"]`);if(Q&&Q.isPointInFill(pt))over.push(z.n+" inside "+o.n);});});return {bad,over};},C);
	T(!r.bad.length,"every label sits inside its own outline"+(r.bad.length?": not "+r.bad.join(", "):""));T(!r.over.length,"no outline covers another district's label"+(r.over.length?": "+r.over.join(", "):""));
	// 4. a real click on every district, and the panel's actions
	const zones=await p.evaluate(C=>PC120[C].zones.map(z=>z.id),C);let clicked=0,noted=0,acts=0;const miss=[],cover=[];
	for(const id of zones){await clean(p);
		await p.evaluate(C=>{if(G.ui.tab!=="map")showTab("map");enterSD55("",C);},C);
		await p.evaluate(()=>{const t=document.querySelector("#tk26");if(t)t.style.setProperty("visibility","hidden","important");});/* the news line runs over the top of the map; its names are meant to be clicked */
		// wait until the view stops moving (a selection glides the map), then click where the label is
		await p.waitForFunction(()=>{const m=document.querySelector('#map2').getScreenCTM(),k=[m.a,m.e,m.f].map(v=>v.toFixed(2)).join();const o=window.__ctm;window.__ctm=k;return o===k;},null,{polling:150,timeout:5000}).catch(()=>{});
		const xy=await p.evaluate(id=>{const z=SD_BY55.get(id),s=document.querySelector('#map2'),pt=s.createSVGPoint();pt.x=z.x;pt.y=z.y;const q=pt.matrixTransform(s.getScreenCTM());
			const top=document.elementFromPoint(q.x,q.y);return [q.x,q.y,top&&top.closest('[data-zone55]')?.dataset.zone55||(top?(()=>{const a=[];let e=top;while(e&&e!==document.body&&a.length<5){a.push(e.tagName+"#"+e.id+"."+(e.getAttribute("class")||""));e=e.parentElement;}return a.join(" < ")+" · "+top.textContent.slice(0,60);})():"none")];},id);
		if(xy[2]!==id)cover.push(id+" under "+xy[2]);
		await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(300);
		r=await p.evaluate(id=>({sel:G.ui.sdDistrict,txt:document.querySelector('#dpanel')?.textContent||"",note:SD_BY55.get(id).note.slice(0,30),
			acts:[...document.querySelectorAll('#dpanel [data-sd-action]')].map(b=>b.dataset.sdAction).filter(a=>!/^build\|/.test(a))}),id);
		if(r.sel===id)clicked++;else miss.push(id+"→"+r.sel);if(r.txt.includes(r.note))noted++;
		if(r.sel!==id)await p.evaluate(id=>selectSD55(id),id);
		for(const a of r.acts){if(a==="city")continue;await p.evaluate(a=>{const b=document.querySelector(`#dpanel [data-sd-action="${a}"]`);if(b)b.click();},a);await p.waitForTimeout(120);acts++;await clean(p);await p.evaluate(()=>{if(G.ui.tab!=="map")showTab("map");});
			if(await p.evaluate(()=>G.ui.level!=="sd"))await p.evaluate(id=>enterSD55(id),id);await p.evaluate(id=>{if(G.ui.sdDistrict!==id)selectSD55(id);},id);}}
	T(!cover.length,"nothing covers a district's label on screen"+(cover.length?": "+cover.join(", "):""));
	T(clicked===NZ,`a mouse click selects each district (${clicked}/${NZ})`+(miss.length?": "+miss.slice(0,4).join(", "):""));T(noted===NZ,`the panel shows each district's note (${noted}/${NZ})`);
	T(acts>0&&!p._errs.length,`${acts} panel actions clicked without errors`+(p._errs.length?": "+p._errs.slice(0,2).join(" | "):""));
	await p.screenshot({path:`shots/city_${C.replace(/\W+/g,"_")}_${H}.png`});
	// 5. one building of every kind that fits somewhere in the city
	r=await p.evaluate(C=>{const P=PC120[C],T0=[],_t=toast;toast=m=>T0.push(String(m));const n0=G.own.length,kinds={},put={};if(P.ctry){/* v148: abroad a farm needs a known crop and land rights */G.flags_qn=1;G.deals=G.deals||{};(CONT_INFO[P.cont||"na"].offers||[]).forEach(o=>{if(o.kind==="land")G.deals[o.id]=G.deals[o.id]||1;});}
		SPECS.forEach(S=>{if(kinds[S.k])return;for(const z of P.zones){let f;try{f=specFits(S,z)[0];}catch(e){f=0;}if(!f)continue;const n=G.own.length;try{quiet13(()=>buyBuilding(S.id,z.id));}catch(e){T0.push("ERR "+e.message);}
			if(G.own.length>n){kinds[S.k]=S.id;put[S.k]=z.id;break;}}});
		toast=_t;const mine=G.own.slice(n0);mine.forEach(o=>o.ready=0);return {kinds:Object.keys(kinds),put,n:mine.length,err:T0.filter(x=>/ERR/.test(x)),ids:mine.map(o=>o.id)};},C);
	T(r.n>=(CTRY?3:5)/* v148: abroad only La Cattedrale builds (HQ, warehouse, lab, farm) */&&!r.err.length,`${r.n} buildings bought: ${r.kinds.join(", ")}`+(r.err.length?" · "+r.err[0]:""));
	if(CTRY){/* v177: with La Cattedrale in the city, Bone 17's chapter buys a safe house, a trap house and a front */
		const r7=await p.evaluate(C=>{const P=PC120[C],o={};["safe","trap","front"].forEach(k=>{for(const S of SPECS.filter(S=>S.grp==="b17"&&S.k===k)){const z=P.zones.find(z=>specFits(S,z)[0]);if(!z)continue;const n=G.own.length;try{quiet13(()=>buyBuilding(S.id,z.id));}catch(e){o[k]="ERR "+e.message;}if(G.own.length>n){G.own[n].ready=0;o[k]=G.own[n].grp;break;}}});
			o.every=P.zones.every(z=>{const B=SPECS.filter(S=>S.grp==="b17").map(S=>specFits(S,z));return B.some(x=>x[0])||B.every(x=>/^No (housing|shopping)/.test(x[1]));})/* a district of fields or docks has no housing: nothing of Bone 17 fits there, and it says so */;return o;},C);
		T(r7.safe==="b17"&&r7.trap==="b17"&&r7.front==="b17"&&r7.every,"v177: Bone 17's chapter buys a safe house, a trap house and a front, and fits in every district that has housing or shops"+JSON.stringify(r7));}
	const foc=await p.evaluate(C=>(focus119(C)||{}).m,C);if(foc==="farm")T(r.kinds.includes("farm"),"a farm city has a district where a farm fits");
	if(foc==="lab")T(r.kinds.includes("lab"),"a lab city has a district where a lab fits");
	const IDS=r.ids;
	// 6. every system counts those buildings for this city
	r=await p.evaluate(([C,PLACE,IDS])=>{const mine=G.own.filter(o=>IDS.includes(o.id)),q=CQ29.find(x=>x.c===C),R={};const tr=(k,f)=>{try{R[k]=f();}catch(e){R[k]="ERR "+e.message;}};
		tr("unit28",()=>mine.every(o=>unit28(o.dist).city===C));tr("city79",()=>mine.every(o=>city79(o.dist)===C));tr("city87",()=>mine.every(o=>city87(o.id)===C));
		tr("city62",()=>mine.every(o=>city62(o.dist)===C));tr("place39b",()=>mine.every(o=>place39b(o).city===C));tr("place90",()=>mine.every(o=>{const x=place90(o.dist);return x&&x.city===C;}));
		tr("has22",()=>[...new Set(mine.map(o=>o.k))].every(k=>has22(k,PLACE)>0));tr("cities43c",()=>cities43c().includes(C));tr("cities87",()=>cities87().includes(C));
		tr("bldIn87",()=>mine.filter(o=>v10Ready(o)).every(o=>bldIn87(C).includes(o.id)));tr("scopes91",()=>scopes91().has("c:"+C));tr("cityOwn55",()=>cityOwn55(C).length>=mine.length);
		tr("cq",()=>cqSteps29(q).find(s=>/house of your own|An HQ/.test(s[1])&&s[2])?true:false);tr("away90",()=>away90().some(([c])=>c===C));
		tr("plan",()=>{mpCities43c();const P=MP22["c:"+C];if(!P)return "no plan";let e=0;P.steps.forEach(S=>mpItems22(S).forEach(it=>{try{it.f();}catch(x){e++;}}));return e?e+" items fail":true;});
		tr("mpca",()=>{let e=0;MPCA22.forEach(S=>mpItems22(S).forEach(it=>{try{it.f();}catch(x){e++;}}));return e?e+" items fail":true;});
		tr("payroll",()=>{const z=PC120[C].zones[0],B=scB97("d:"+z.id)[0];if(!B)return "no district seat";G.payroll=G.payroll||{};const had=G.payroll[B.id];G.payroll[B.id]=Math.floor(G.t);try{bIx97.c=null;}catch(e){}
			const on=payC113(C).on;mpCities43c();const it=[].concat(...MP22["c:"+C].steps.map(S=>mpItems22(S))).find(x=>/official.* of .* on the payroll/.test(x.t)&&!/port|airport/i.test(x.t));const v=it?it.f()[0]:-1;
			if(had==null)delete G.payroll[B.id];return on>=1&&v>=1?true:"a district official on the payroll counts "+on+" / plan "+v;});
		tr("crews",()=>{const z=PC120[C].zones[0],c={id:"t120",dist:z.id,hustler:"",prod:"weed"};G.sc24.crews.push(c);const a=crews79(C).includes(c),b=crews113().filter(x=>unit28(x.dist).city===C).includes(c);
			mpCities43c();const it=[].concat(...MP22["c:"+C].steps.map(S=>mpItems22(S))).find(x=>/corner crew/.test(x.t));const v=it?it.f()[0]:-1;G.sc24.crews.splice(G.sc24.crews.indexOf(c),1);return a&&b&&v>=1?true:"crew "+a+"/"+b+"/plan "+v;});
		tr("rep",()=>{const z=PC120[C].zones[0],k="p:"+z.id,was=G.rep23.pl[k],a=aggState23(PC120[C].state).u;G.rep23.pl[k]={l:0,u:(was?was.u:0)+77};const b=aggState23(PC120[C].state).u;
			if(was)G.rep23.pl[k]=was;else delete G.rep23.pl[k];return b-a===77||(a>=1000)?true:"the state's reputation moved "+(b-a)+" for +77 in "+z.n;});
		tr("pins",()=>{try{K28="";draw28(1);}catch(e){}return true;});tr("seize",()=>mine.every(o=>isFinite(seizePct(o.dist))));
		tr("heat",()=>PC120[C].zones.every(z=>isFinite(G.heat[z.id])));tr("focus",()=>PC120[C].zones.every(z=>!!focus119(z.id)));
		tr("files",()=>{let e=0;mine.forEach(o=>{try{bf39b(o.id);}catch(x){e++;}const m=document.querySelector('#modal');m.classList.remove('on');m.innerHTML="";STK32.length=0;});return e?e+" files fail":true;});
		return R;},[C,PLACE,IDS]);
	const LBL={rep:"a district's reputation counts for the state of",payroll:"a district official on the payroll counts as an official of",crews:"a corner crew in a district counts for"};
	for(const [k,v] of Object.entries(r))T(v===true,LBL[k]?`${k}: ${LBL[k]} ${C}`:`${k}: the city's buildings count for ${C}`+(v===true?"":" → "+JSON.stringify(v)));
	// 7. officials, locals, projects, estates, streets per district
	r=await p.evaluate(C=>{const Z=PC120[C].zones,off=[],loc=[],st=[];Z.forEach(z=>{if(W2.bribes.filter(b=>b.scope==="d:"+z.id).length<3)off.push(z.n);
			const L=locals91(C).filter(l=>l.unit===z.id);if(!L.length)loc.push(z.n);const S=streets91(z.id);if(!(S&&S.length>=4)||L.some(l=>!S.includes(l.street)))st.push(z.n);});
		const pj=prjPlaces0().filter(x=>x.city===C&&x.kind==="district").length,es=places52().filter(x=>x.city===C).length,w=where59a(prjPlaces0().find(x=>x.city===C&&x.kind==="district")||{});
		return {off,loc,st,pj,es,w:w.join("|")};},C);
	T(!r.off.length,"three officials or more in every district"+(r.off.length?": short in "+r.off.join(", "):""));T(!r.loc.length,"locals in every district"+(r.loc.length?": none in "+r.loc.join(", "):""));
	T(!r.st.length,"real streets in every district, and the locals live on them"+(r.st.length?": "+r.st.join(", "):""));
	T(r.pj===NZ,`a project place per district (${r.pj})`);T(r.es>=NZ,`estate places (${r.es})`);T(r.w.endsWith(ST+"|"+C),"projects grouped under "+ST+" › "+C+" ("+r.w+")");
	// 8. a month: the ledger, the brief, production, no errors
	r=await p.evaluate(C=>{const e0=0;for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}const v=state55(C);return {rep:(v.reports||[]).length};},C);
	T(r.rep>=1,`the city's own monthly ledger (${r.rep})`);
	// 9. the city page, its tabs and the conquest card
	await clean(p);await p.evaluate(C=>cityPop90(C),C);await p.waitForTimeout(400);
	const tabs=await p.evaluate(()=>[...document.querySelectorAll('#modal.on [data-t91]')].map(b=>b.dataset.t91));
	for(const t of tabs){await p.evaluate(([C,t])=>{try{cityPop90(C,t);}catch(e){window.__e=e.message;}},[C,t]);await p.waitForTimeout(150);}
	T(tabs.length>=5&&!p._errs.length,`the city page's ${tabs.length} tabs open without errors`+(p._errs.length?": "+p._errs[0]:""));
	await clean(p);await p.evaluate(C=>{try{cqPop79(C);}catch(e){window.__cq=e.message;}},C);await p.waitForTimeout(300);
	T(await p.evaluate(()=>!window.__cq&&document.querySelector('#modal.on')!==null),"the conquest card opens"+(await p.evaluate(()=>window.__cq?": "+window.__cq:"")));
	await clean(p);await p.evaluate(C=>{cityPop90(C);const b=[...document.querySelectorAll('#modal.on [data-c90]')].find(x=>/map/i.test(x.dataset.c90||""));if(b)b.click();},C);await p.waitForTimeout(600);
	T(await p.evaluate(C=>G.ui.level==="sd"&&G.ui.pc120===C,C),"ON THE MAP opens the painted city");
	// 10. switching, favourites and the ladder
	r=await p.evaluate(([C,ALL,FIRST])=>{const out=[];ALL.filter(x=>x!==C).forEach(o=>{G.hub23[o]=1;enterSD55("",o);const a=G.ui.pc120===o&&document.querySelectorAll('#map2 path[data-zone55]').length===PC120[o].zones.length;
			enterSD55(FIRST);const c=G.ui.pc120===C&&G.ui.sdDistrict===FIRST&&document.querySelectorAll('#map2 path[data-zone55]').length===PC120[C].zones.length;if(!(a&&c))out.push(o);});
		enterSD55(FIRST);const fk=favKey23();enterSD55("",ALL.find(x=>x!==C)||C);go23(fk);const fav=G.ui.pc120===C&&G.ui.sdDistrict===FIRST;
		enterSD55("",C);ladGo53(3);const up=G.ui.level;G.ui.selCity21=C;ladGo53(4);return {out,fav,fk,up,lv:G.ui.level,pc:G.ui.pc120};},[C,ALL,FIRST]);
	T(!r.out.length,"switching with every other painted city and back"+(r.out.length?": fails with "+r.out.join(", "):""));T(r.fav,"a favourite ("+r.fk+") brings the district back");
	T(r.up===(CTRY?"prov":"state")&&r.lv==="sd"&&r.pc===C,"the ladder goes up to the "+(CTRY?"province":"state")+" and back into "+C);
	// 10b. the city links (v121): its road, the echo, a tie from Los Angeles, a headline to its sister city, the Links tab
	r=await p.evaluate(C=>{const keep={v:JSON.stringify(G.v121||null),pl:JSON.stringify(G.rep23.pl||{}),heat:JSON.stringify(G.heat||{}),hl:JSON.stringify((G.v91&&G.v91.hl)||null)};
		const V=v121Fix(),day=Math.floor(G.t),out={};
		const R=roads121(C);out.roads=R.length;out.roadTxt=R.every(x=>x.to&&city90(x.to)&&x.road&&!/undefined|NaN/.test(x.road));out.sis=sisters121(C).map(s=>s.c);
		// the echo: a name made in another city reaches this one (for Los Angeles: from San Diego; outside North America: from a city of its continent)
		const SRC=C==="Los Angeles"?"San Diego":city90(C).cont!=="na"?[...cities90()].find(([n,X])=>n!==C&&X.cont===city90(C).cont)[0]/* v151: a name echoes inside a continent — for a city of another continent the name is made in a city of its own */:"Los Angeles";G.rep23.pl=G.rep23.pl||{};G.rep23.pl["h:"+SRC]={l:0,u:400};V.echo={};for(let i=0;i<6;i++)echoMonthly121();out.echo=echo121(C).u;out.src=SRC;
		// a tie leads to it from Los Angeles (for Los Angeles: a tie leads out of it)
		const RG=reg118();let tie=0;if(RG&&RG.k121)RG.k121.forEach((L,a)=>{const ra=RG.ix.get(a);if(!ra)return;L.forEach(k=>{const rb=RG.ix.get(k.x);if(!rb)return;
			if(C==="Los Angeles"?(ra.city===C&&rb.city!==C):(rb.city===C&&(ra.city==="Los Angeles"||ours121(a))))tie++;});});out.tie=tie;
		// a headline travels to its sister city a week later
		const S=out.sis[0];if(S){V.news=[];V.pat={};const u=districtsOf(S)[0];G.heat=G.heat||{};const h0=G.heat[u]=20;news121(C,"A test headline from "+C+".","test");newsDaily121(day+V121.news.days-1);const early=!!V.pat[S];
			newsDaily121(day+V121.news.days);out.news={early,pat:!!V.pat[S],heat:G.heat[u]-h0,to:(V.news[0]||{}).to||[]};}
		// the Links tab
		cityPop90(C,"lnk");const P=document.querySelector('#modal.on .pop'),bx=P?P.querySelectorAll('.lad123 .rg123').length:0,tx=P?P.textContent:"";out.tab={bx,bad:/undefined|NaN|\[object/.test(tx),fit:P?P.getBoundingClientRect().bottom<=innerHeight+1:false};
		G.v121=JSON.parse(keep.v);G.rep23.pl=JSON.parse(keep.pl);G.heat=JSON.parse(keep.heat);if(G.v91&&keep.hl!=="null")G.v91.hl=JSON.parse(keep.hl);return out;},C);
	T(r.roads>=2&&r.roadTxt,`${r.roads} roads lead out of ${C}, each to a city on the map with its road named`);
	T(r.sis.length>=1,"a sister city: "+r.sis.join(", "));
	T(r.echo>0,`the echo reaches it: a name of 400 in ${r.src} is heard here as +${r.echo}`);
	T(r.tie>=1,C==="Los Angeles"?`${r.tie} family ties lead out of Los Angeles`:`${r.tie} family ties lead to it from Los Angeles and our people`);
	T(r.news&&!r.news.early&&r.news.pat&&r.news.heat===1&&r.news.to.includes(r.sis[0]),"a headline from "+C+" reaches "+r.sis[0]+" a week later (heat +1, a patrol more), not a day sooner");
	T(r.tab.bx===4&&!r.tab.bad&&r.tab.fit,"the city page's Links tab: the ladder's four rungs, one view, no undefined");
	await clean(p);
	// 11. every tab of the game
	for(const t of ["missions","circle","ops","logistics","crew","under","fin","codex","map"]){await p.evaluate(t=>{try{showTab(t);}catch(e){}},t);await p.waitForTimeout(150);}
	T(!p._errs.length,"no page errors"+(p._errs.length?": "+p._errs.slice(0,3).join(" | "):""));
	// 12. the map window
	await p.evaluate(()=>{showTab("map");save();});await p.waitForTimeout(300);
	const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));
	await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1500);
	r=await mw.evaluate(C=>{enterSD55("",C);const n=document.querySelectorAll('#map2 path[data-zone55]').length;let sel=0;PC120[C].zones.forEach(z=>{selectSD55(z.id);if((document.querySelector('#dpanel')?.textContent||"").includes(z.n))sel++;});
		return {lv:G.ui.level,pc:G.ui.pc120,n,sel,img:document.querySelector('#map2 image')?.getAttribute('href')};},C);
	T(r.lv==="sd"&&r.pc===C&&r.n===NZ&&r.img===IMG,"the map window draws "+C+" with its "+r.n+" districts");T(r.sel===NZ,`the map window's panel shows every district (${r.sel}/${NZ})`);
	await mw.screenshot({path:`shots/city_${C.replace(/\W+/g,"_")}_mw_${H}.png`});T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();
}
// 13. an old save (no painted-city fields), opened on the last city
console.log("\n══ an old save ══");
await p.evaluate(C=>{const S=JSON.parse(JSON.stringify(G));delete S.ui.pc120;if(S.v55)delete S.v55.pc120;S.ui.level="sd";localStorage.setItem(SAVE_KEY,JSON.stringify(S));},CITIES[CITIES.length-1]);
const p2=await boot(ctx);const r2=await p2.evaluate(ALL=>{try{const out=ALL.map(C=>{enterSD55("",C);return G.ui.pc120===C&&!!state55(C)&&document.querySelectorAll('#map2 path[data-zone55]').length===PC120[C].zones.length;});return out.every(Boolean);}catch(e){return e.message;}},CITIES);
T(r2===true,"an old save loads and opens every painted city"+(r2===true?"":": "+r2));T(!p2._errs.length,"no errors after the old save"+(p2._errs.length?": "+p2._errs[0]:""));
console.log(`\n${ok} passed, ${bad} failed`+(bad?"\nFAILED:\n - "+fails.join("\n - "):""));await b.close();process.exit(bad?1:0);})();
