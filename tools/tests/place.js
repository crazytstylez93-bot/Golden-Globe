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
	/* a safe house in an open city abroad and the conquest step */
	try{const q=CQ29.find(z=>z.c==="Chicago"),id=districtsOf("Chicago")[0],n0=(G.own||[]).length;quiet13(()=>buyBuilding("apt",id));const o=(G.own||[])[n0];if(!o)gaps.push("Chicago: a safe house cannot be bought");else{o.ready=0;try{cqIx89.c=null;}catch(e){}if(!cqSteps29(q)[2][2])gaps.push("Chicago: the house step does not see the safe house");}}catch(e){gaps.push("buy: "+e.message);}
	const R2=[];try{(typeof REGIONS!=="undefined"?REGIONS:[]).forEach(x=>{if(!M.get(x.city||x.n)&&!rows.some(r=>r[0]===(x.city||x.n))){let F=null;try{F=focus119(x.id);}catch(e){}R2.push([x.n,x.cont||"",x.country||x.ctry||"",F?{m:F.m,s:F.s||[]}:null]);}});}catch(e){}
	const geo=(GEO21.countries||[]).map(c=>[c.n,c.c]);const us={};Object.entries(CITY21||{}).forEach(([st,L])=>L.forEach(c=>{us[c[0]]=[c[2],c[1],st];}));
	return {geo,us,rows,R2,gaps,n:rows.length,open:rows.filter(x=>x[1]==="open").length,dist:rows.filter(x=>x[1]==="district").map(x=>x[0]+" "+x[2]).join(", ")};});
if(process.env.OUT)require('fs').writeFileSync(process.env.OUT,JSON.stringify({rows:r.rows,regions:r.R2,geo:r.geo,us:r.us}));
r.gaps.forEach(g=>console.log("GAP  "+g));
console.log("cities "+r.n+" ("+r.open+" open; district cities: "+r.dist+")");
console.log("gaps "+r.gaps.length+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(r.gaps.length||errs.length?1:0);})();
