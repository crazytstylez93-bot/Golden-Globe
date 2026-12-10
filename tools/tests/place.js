/* place.js (v90, Session 42): the gaps of every place. Opens the whole world in a test game, then checks every city of the place table
   (district cities and open cities) and every conquest city: a unit to build on, the right city on the map, heat, officials, cover from the payroll,
   a safe house that can be bought, a project place, an estate place, the city page. Prints one line per city with gaps, then "gaps N".
   Golden rule 18: a new place is finished when this says 0. Run from tools/tests: node place.js */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2560,height:1294}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept().catch(()=>{}));
await p.goto('file://'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};storyShow=function(){};celebrate=function(){};
	G.cash+=5e8;G.dirty+=1e8;["respect","trust","honor","fear","influence"].forEach(k=>G.rep[k]=80);G.rep.image=80;
	G.cont=G.cont||{};Object.keys(CONT_INFO).forEach(k=>G.cont[k]={open:1,rep:50});G.states=G.states||{};HUBS.forEach(h=>G.states[h.state]=1);G.hub23=G.hub23||{};HUBS.forEach(h=>G.hub23[h.city]=1);G.hub23[OC23.city]=1;G.hub23[SD55]=1;
	PL90=null;const gaps=[],rows=[],M=cities90();
	const proj=new Set();try{prjPlaces0().forEach(P=>{proj.add(P.n);if(P.city90)proj.add(P.city90);if(P.dist)proj.add(cityOf90(P.dist));});}catch(e){gaps.push("projects: "+e.message);}
	const est=new Set();try{places52().forEach(P=>{est.add(P.city);if(P.c90)est.add(P.c90);if(P.dist)est.add(cityOf90(P.dist));});}catch(e){gaps.push("estates: "+e.message);}
	CQ29.forEach(q=>{if(!M.get(q.c))gaps.push(q.c+": a conquest city with no place in the place table");});
	M.forEach((C,n)=>{const g=[];if(!C.units.length)g.push("no unit");
		C.units.forEach(id=>{const u=unit28(id);if(u.city!==n)g.push(id+" is drawn in "+u.city);if(G.heat[id]==null)g.push(id+" has no heat");if(!findPlace(id)&&!C.units.length)g.push(id+" not found");});
		const seats=W2.bribes.filter(b=>b.scope==="c:"+n||C.units.some(u=>b.scope==="d:"+u));if(!seats.length)g.push("no officials");
		else{const s=seats[0],had=onPay(s.id);G.payroll=G.payroll||{};G.payroll[s.id]=Math.floor(G.t);const cv=coverOf(C.units[0]).some(x=>x.id===s.id);if(!had)delete G.payroll[s.id];if(!cv)g.push("the payroll does not cover "+C.units[0]);}
		if(!open90(n))g.push("still locked with the world open");
		const P=findPlace(C.units[0]);if(n!=="Los Angeles"&&P){const sl=slotsFor(P);if(!(sl.safe>0||sl.trap>0)&&C.q)g.push("no room for a safe or trap house (conquest step)");}
		if(!proj.has(n)&&C.kind==="open"&&C.q)g.push("no project place");
		if(!est.has(n)&&C.q)g.push("no estate place");
		try{cityPop90(n);if(!document.querySelector("#modal.on .cy90"))g.push("no city page");$("#modal").classList.remove("on");}catch(e){g.push("city page: "+e.message);}
		let F=null;try{F=typeof focus119==="function"?focus119(n):null;}catch(e){}if(typeof focus119==="function"&&!F)g.push("no focus (v119, golden rule 23)");
		const pl=(()=>{try{const x=PLACE90().find(z=>z.city===n||z.n===n)||{};return {cont:x.cont||"",ctry:x.ctry||"",prov:x.prov||""};}catch(e){return {};}})();
		rows.push([n,C.kind,C.units.length,g,F?{m:F.m,s:F.s||[],src:F.src}:null,pl,!!C.q]);if(g.length)gaps.push(n+": "+g.join("; "));});
	/* v120: every district of a district city, link by link (the lively check of GENERATION.md: someone of the street with a background, a free slot,
	   an official, a job, a street; and its heat, project, estate, focus and outline) */
	const PJ=prjPlaces0(),ES=places52();let nd=0;
	M.forEach((C,n)=>{if(C.kind!=="district")return;C.units.forEach(u=>{nd++;const g=[],P=findPlace(u);if(!P){gaps.push(n+" › "+u+": no place");return;}
		const LL=locals91(n),wp=n==="Los Angeles"&&(W.people||[]).find(p=>p.dist===u),boss=wp||LL.find(l=>l.unit===u&&l.kind==="street"&&l.rk!=="street")||(n==="Los Angeles"&&LL.find(l=>l.unit===u&&l.kind==="street"));
		if(!boss)g.push("nobody of the street");else{let bg="";try{bg=wp?bg76(boss.n):bg91(boss);}catch(e){}if(!bg||String(bg).length<80)g.push("the street boss has no background");}
		if(!SPECS.some(s=>specFits(s,P)[0]&&freeSlots(P,s.k)>0))g.push("no free building slot");
		if(!W2.bribes.some(b=>b.scope==="d:"+u))g.push("no district official");
		if(!streets91(u).length)g.push("no street names");
		if(G.heat[u]==null)g.push("no heat");
		if(!PJ.some(x=>x.dist===u))g.push("no project place");
		if(!ES.some(x=>x.dist===u))g.push("no estate place");
		if(!focus119(u))g.push("no focus");
		if(n==="Los Angeles"?!GEO.dist[u]:!(SD_BY55.get(u)&&SD_BY55.get(u).path&&SD_BY55.get(u).city===n))g.push("no outline on the city map");
		if(n!=="Los Angeles"){const k0=(G.own||[]).length;try{quiet13(()=>buyBuilding("apt",u));}catch(e){}const o=(G.own||[])[k0];if(o){o.ready=0;if(!away90().some(([c,U])=>c===n&&U.includes(u)))g.push("no jobs come here");}else{const S=SPECS.find(s=>specFits(s,P)[0]&&freeSlots(P,s.k)>0);if(S){quiet13(()=>buyBuilding(S.id,u));const o2=(G.own||[])[k0];if(o2){o2.ready=0;if(!away90().some(([c,U])=>c===n&&U.includes(u)))g.push("no jobs come here");}else g.push("nothing can be bought here");}}}
		if(g.length)gaps.push(n+" › "+(P.n||u)+": "+g.join("; "));});});
	rows.push(["__districts",nd]);
	/* a safe house in an open city abroad and the conquest step */
	try{const q=CQ29.find(z=>z.c==="Chicago"),id=districtsOf("Chicago")[0],n0=(G.own||[]).length;quiet13(()=>buyBuilding("apt",id));const o=(G.own||[])[n0];if(!o)gaps.push("Chicago: a safe house cannot be bought");else{o.ready=0;try{cqIx89.c=null;}catch(e){}if(!cqSteps29(q)[2][2])gaps.push("Chicago: the house step does not see the safe house");}}catch(e){gaps.push("buy: "+e.message);}
	const R2=[];try{(typeof REGIONS!=="undefined"?REGIONS:[]).forEach(x=>{if(!M.get(x.city||x.n)&&!rows.some(r=>r[0]===(x.city||x.n))){let F=null;try{F=focus119(x.id);}catch(e){}R2.push([x.n,x.cont||"",x.country||x.ctry||"",F?{m:F.m,s:F.s||[]}:null]);}});}catch(e){}
	const geo=(GEO21.countries||[]).map(c=>[c.n,c.c]);const us={};Object.entries(CITY21||{}).forEach(([st,L])=>L.forEach(c=>{us[c[0]]=[c[2],c[1],st];}));
	/* v128 (golden rule 25.1): a state opened with its own page of the late name book holds about 400 people who can be hired or bought */
	const ppl=[];try{states128().forEach(st=>{const c=count128(st);ppl.push(c);if(!c.cities.length)gaps.push(st+": a page of names but no city");else if(c.tot<V128.need)gaps.push(st+": "+c.tot+" recruitable people, fewer than "+V128.need);
		[["off","officials"],["rec","recruits and job-seekers"],["pro","professionals"],["sp","specialists"],["law","lawyers"]].forEach(([k,l])=>{if(c[k]<V128.split[k])gaps.push(st+": "+c[k]+" "+l+", fewer than "+V128.split[k]);});});
		cities90().forEach((C,n)=>{const k=(fill128().byCity.get(n)||[]).filter(s=>!s.rot).length;if(k<V128.stay)gaps.push(n+": "+k+" job-seekers who stay, fewer than "+V128.stay);});}catch(e){gaps.push("people of a new place: "+e.message);}
	return {ppl,geo,us,rows,R2,gaps,n:rows.filter(x=>x[0]!=="__districts").length,open:rows.filter(x=>x[1]==="open").length,dist:rows.filter(x=>x[1]==="district").map(x=>x[0]+" "+x[2]).join(", ")};});
if(process.env.OUT)require('fs').writeFileSync(process.env.OUT,JSON.stringify({rows:r.rows.filter(x=>x[0]!=="__districts"),regions:r.R2,geo:r.geo,us:r.us}));
r.gaps.forEach(g=>console.log("GAP  "+g));
console.log("cities "+r.n+" ("+r.open+" open; district cities: "+r.dist+"; "+((r.rows.find(x=>x[0]==="__districts")||[])[1]||0)+" districts checked link by link)");
(r.ppl||[]).forEach(c=>console.log("people of "+c.st+": "+c.tot+" ("+c.off+" officials, "+c.rec+" recruits and job-seekers, "+c.pro+" professionals, "+c.sp+" specialists, "+c.law+" lawyers)"));
console.log("gaps "+r.gaps.length+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(r.gaps.length||errs.length?1:0);})();
