/* v111: the popup audit. Opens every popup it can reach in a running game and reports, per popup: the frame (p62 / f69 / story69 / own),
   the kicker, the ✕, the fit (inside the view), an inner scrollbar, text under 12 px and buttons outside the two colours.
   Run from tools/tests (mkdir -p shots/pops111). H=1440 or 1294. SHOTS=1 saves a picture of each. ONLY=name,name opens only those.
   Also required by v111.js (module.exports.audit). */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const LIST=`(()=>{const own=k=>(G.own||[]).find(o=>o.k===k&&o.id&&o.id!=="own_h24")||(G.own||[]).find(o=>o.k===k);const ow=k=>(own(k)||{}).id;
	const fam=Object.values(G.fam22.p).filter(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli").map(x=>x.n);const cr=G.crew.filter(n=>n!=="Luis Virelli");
	const bb=(W2.bribes||[])[0]||{};const O3=orgs34(),org=(O3 instanceof Map?[...O3.values()]:Array.isArray(O3)?O3:Object.values(O3||{}))[0]||{};const H=(H35||[])[0]||{};const leg=(legal22()||[])[0]||{};
	return [
	["person page",()=>prof24(fam[0])],["send for family",()=>famImpOpen22()],
	["background",()=>bgPop76(fam[0])],["personal tree",()=>ptree75(fam[0])],["household",()=>hhPop44()],["partner",()=>partnerPop44(fam[0])],
	["spouse picker",()=>spPop53(fam[0],"best")],["proposal answer",()=>prRes53(fam[0],fam[1],true,60)],["single",()=>{const s=(singles88&&singles88())||[];s[0]&&single88(s[0].n||s[0]);}],
	["promote",()=>promoPop50(cr[0])],["portrait",()=>portrait19(fam[0])],
	["specialist",()=>{const s=sp46()[0];s&&spPop46(s.id);}],["refusal",()=>refPop46b(cr[0])],["small-time job",()=>jobPop46b(cr[0])],["legend",()=>legend32()],["padrone",()=>padPick29(()=>{})],
	["building file",()=>bf39b(ow("trap"))],["pizzeria file",()=>frontFile87("piz1")],["old location file",()=>{OLD39B=1;try{openLocation(ow("trap"));}finally{OLD39B=0;}}],
	["buy estate",()=>buyEst29("trap",DISTRICTS[0].id)],["upgrades",()=>upg29(ow("trap"))],
	["vehicle market",()=>fleetPop43("v:"+V10V[0].id)],["fleet of building",()=>fleetPop87(ow("wh")||ow("trap"))],["guards",()=>guardOne87(ow("trap"))],["city guards",()=>guardPop87("Los Angeles")],
	["front jobs",()=>jobPop87("pz46b_1")],["city page",()=>cityPop90("Los Angeles")],["local",()=>{const L=locals91("Chicago")[0];L&&local91(L.id);}],
	["place window",()=>{const P=prjPlaces()[0];P&&prjPlaceWindow(P.key||P.k||P.id);}],["nonna's cuts",()=>ncFile43()],["sell",()=>sellPop45(ow("trap"))],
	["manager",()=>leg.id&&lcManagerPop45(leg.id)],["choose location",()=>lcEstBuy("trap")],["market filter",()=>lcMarketFilter("type")],
	["lab",()=>{const l=own("lab");l&&lc56LabPop(l.id);}],["bench",()=>lc56Bench()],["add lab",()=>lc56Buy("prod")],["farm atlas",()=>lc57FarmPop(Object.keys(W25.atlas||{})[0])],
	["purity",()=>{const l=own("lab");l&&purPop83(l.id);}],["cash driver",()=>carPop37(ow("trap"),"drv")],["product source",()=>srcPop37(ow("trap"))],
	["patrols",()=>patrol27(DISTRICTS[0].id)],["restock",()=>{/* a month without a telegram for the product rightly opens The Plug, no popup: every product gets one here */const _o=offers24;offers24=function(){const L=_o.apply(this,arguments),B=L.filter(x=>x.side==="buy")[0];return B?L.concat(PRODUCTS.map(P=>Object.assign({},B,{prod:P.id}))):L;};try{restock27();}finally{offers24=_o;}}],["kind",()=>kindPop104("trap")],
	["trust",()=>trust35(H.id)],["holding",()=>holding35(H.id)],["buy business",()=>buy35((SPECS.find(s=>s.k==="front")||{}).id)],
	["crew list",()=>listRaw81(CT81[0].k)],
	
	["contract team",()=>{const j=G.v27.off[0];j&&jPick27(j.id);}],
	["missions",()=>ms78()],["chapter",()=>chRaw78?chapPop43c(0):0],["step sealed",()=>show59(LSTEPS[0])],["road up",()=>openGoals()],
	["conquest",()=>cqPop79&&cqPop79("Los Angeles")],["new corner crew",()=>crewOpen25(DISTRICTS[0].id)],["crew full",()=>spin25(cr.slice(0,3),"Watts")],["epilogue",()=>epilogue20(true)],
	["ledger",()=>ledger36("now")],["deal sheet",()=>{const o=(G.v36.off||[])[0];o&&sheet36(o.id);}],["number",()=>full67?full67("dirty"):0],["reputation",()=>full53("name|L")],
	["all numbers",()=>pop60("All numbers",[["Cash",money(G.cash)]])],["risk",()=>{const P=rkPlaces62()[0];P&&riskPop62(P.key);}],["officials",()=>{const P=rkPlaces62()[0];P&&offPop62(P.key);}],
	["blackmail",()=>bmPop41(bb.id)],["frame",()=>frPop41(bb.id)],["search",()=>srchPop41({b:bb.id})],["take a relative",()=>relPop41(bb.id)],
	
	
	["street line",()=>openLineModal(ow("trap"))],["project",()=>{const p=prjAll()[0];p&&prjWindow(p.p.id);}],["ask a contact",()=>{const p=prjAll()[0];p&&askPop59a(p.p.id);}],
	["stakes list",()=>listPop59a("stk")],["the table",()=>tableRaw82&&tableRaw82(org.id)],
	["organisation",()=>org34(org.id)],["rung",()=>rank34(org.id,0)],["office",()=>offRole34(BROLES[0].id)],["blood",()=>blood46(cr[0],"kill")],
	["telegram",()=>telegraph23("Chicago",["A line.","Another."],true)],["before the council",()=>chargePop46(cr[0])],
	["alert list",()=>{/* reports expire in real time (expireAlerts, from the frame): on a slow or busy machine the walk reaches this opener after the last one has gone - make one, as the opener "alert" does */if(!(G.alerts||[]).length)alert({ic:"📌",title:"A test report",lines:["One line."],cat:"misc"});v9AlertList((G.alerts||[]).map(a=>a.id));}],["briefing old",()=>{briefOpen13();}],["briefing",()=>brief64&&brief64()],["needs",()=>more64()],["decision history",()=>hist68&&hist68()],
	["how",()=>how107("Needs Respect 3")],
	["dinner",()=>showDinner33()],["plan activity",()=>{const a=(ACT33||[])[0];a&&plan33(a.id||a[0]);}],["calendar",()=>cal81()],
	["vacation",()=>bld43b("trip",PL43B[0].id||PL43B[0].k||PL43B[0][0])],
	["seat picker",()=>seat98({id:"t",ic:"🪑",title:"A seat",sub:"test",role:"",put:()=>{}})],["auto-fill",()=>afPop43c("all")],["ask",()=>ask98("Sure?","x",()=>{})],
	["story",()=>popup({id:"t111",title:"A test night",when:"Tonight",text:["One line of story.","Another line."],choices:[{k:"a",tag:"A",t:"Go along",d:"Nothing happens.",fx:()=>{}},{k:"b",tag:"B",t:"Walk away",d:"Nothing either.",fx:()=>{}}]})],["alert",()=>{/* v117: a report closed from the row goes to the desk; make one if none is left */if(!(G.alerts||[]).length)alert({ic:"📌",title:"A test report",lines:["One line."],cat:"misc"});const a=(G.alerts||[])[0];a&&openAlert(a.id);}],
	];})()`;
async function audit(p,opts={}){const only=(process.env.ONLY||"").split(",").filter(Boolean);
	if(process.env.INS)await p.evaluate(()=>window.INS111=1);const names=await p.evaluate(([L,L2])=>{window.POPS111=eval(L).concat(eval(L2));return POPS111.map(x=>x[0]);},[LIST,require('./pops111b.js').LIST2]);const out=[];
	for(let i=0;i<names.length;i++){if(only.length&&!only.includes(names[i]))continue;
		await p.evaluate(()=>{try{STK32.length=0;}catch(e){}const m=$("#modal");m.classList.remove("on");m.innerHTML="";document.querySelectorAll("#paper.on").forEach(e=>e.classList.remove("on"));});
		const err=await p.evaluate(i=>{try{POPS111[i][1]();return "";}catch(e){return String(e.message||e).slice(0,90);}},i);await p.waitForTimeout(opts.wait||260);await p.evaluate(()=>new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q))));/* the dress of v111 is put on in a frame: on a busy machine it can come late */
		const r=await p.evaluate(()=>{const m=$("#modal");const P=m&&m.classList.contains("on")&&m.querySelector(":scope > .pop");if(!P)return null;
			const R=P.getBoundingClientRect(),kind=P.classList.contains("p62")?"62":P.matches(".pf49,.pf40,.bf39b,.lfile,.lf29,.doc35,.es52,.vb84,.rv43b,.pr25,.pr24")?"OWN":P.classList.contains("f69")?"AL":P.classList.contains("story69")?"ART":"OWN";
			const x=[...P.querySelectorAll("button")].find(b=>b.offsetParent&&(b.matches(".x62,.x69,.x111")||/^[✕✖×]$/.test(b.textContent.trim())));
			const xr=x&&x.getBoundingClientRect();const xTop=!!(xr&&xr.top-R.top<80&&R.right-xr.right<80);
			const kick=!!P.querySelector(".k62,.kk111");let small=0,sm=[];const zz=e=>{let z=1;for(let a=e;a&&a!==document.body;a=a.parentElement){const s=a.style&&a.style.zoom;if(s)z*=parseFloat(s)||1;}return z;};
			P.querySelectorAll("*").forEach(e=>{if(!e.offsetParent&&getComputedStyle(e).position!=="fixed")return;if(e.closest(".ii,svg,sup,.cr62,[class^='if8'],[class*=' if8']"))return;const t=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!t)return;const fs=parseFloat(getComputedStyle(e).fontSize)*zz(e);if(fs<11.6){small++;if(sm.length<3)sm.push(e.tagName+"."+e.className+":"+fs.toFixed(1)+":"+e.textContent.trim().slice(0,20));}});
			let scr=0;P.querySelectorAll("*").forEach(e=>{if(e.scrollHeight>e.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.clientHeight>40)scr++;});if(P.scrollHeight>P.clientHeight+4)scr++;
			const z=1;const vw=innerWidth,vh=innerHeight;const fit=R.top>=-1&&R.bottom<=vh+1&&R.left>=-1&&R.right<=vw+1;
			const plain=P.classList.contains("p62")?0:[...P.querySelectorAll(":scope>.foot button,:scope>.foot .btn")].filter(b=>b.offsetParent&&!/(c111|s111|g111|r111|dz107)/.test(b.className)).length;
			return {kind,cls:P.className.replace(/\\s+/g," ").slice(0,60),x:!!x,xTop,kick,fit,small,sm,scr,w:Math.round(R.width*z),h:Math.round(R.height*z),title:((P.querySelector("h3,h2")||{}).textContent||"").trim().slice(0,40),plain,ins:(window.INS111?{hd:(()=>{const h=P.querySelector(":scope>.head,:scope>h2,:scope>h3");return h?h.outerHTML.replace(/<svg[\s\S]*?<\/svg>/g,"<svg/>").slice(0,260):"NONE "+P.firstElementChild.outerHTML.slice(0,160);})(),ft:[...P.querySelectorAll(":scope>.foot button,:scope>.foot .btn")].map(b=>b.className+"|"+b.textContent.trim().slice(0,18)),xs:[...P.querySelectorAll("button")].filter(b=>/^[✕✖×]$/.test(b.textContent.trim())).map(b=>b.className+"#"+b.id)}:0),stk:STK32.length,bk:!!P.querySelector(".bk32 .bb110")};});
		if(r&&opts.shots)await p.screenshot({path:'shots/pops111/'+names[i].replace(/\W+/g,"_")+'.png'});
		out.push({n:names[i],err,r});}
	await p.evaluate(()=>{try{STK32.length=0;}catch(e){}const m=$("#modal");m.classList.remove("on");m.innerHTML="";});return out;}
async function rich(p){await p.evaluate(()=>{G.cash=5e7;G.dirty=5e7;G.stash.coke=200;
	["lab","wh","front","safe","trap"].forEach(k=>{const S=SPECS.find(s=>s.k===k&&specFits(s,"watts"))||SPECS.find(s=>s.k===k);if(S)try{quiet13(()=>buyBuilding(S.id,specFits(S,"watts")?"watts":"sla"));}catch(e){}});G.own.forEach(o=>o.ready=0);
	const h=G.own.find(o=>o.id==="own_h24")||G.own.find(o=>o.k==="safe")||G.own[0];
	["Tony Russo","Sal Greco"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);for(const d of DISTRICTS){if(!GEO.dist[d.id]||!freeCorners24(d))continue;const k=G.sc24.crews.length;quiet13(()=>newCrew25(d.id,{hustler:n,house:h.id,prod:"coke",pur:0,tier:0,arm:0,veh:""}));if(G.sc24.crews.length>k)break;}});
	for(let i=0;i<35;i++){G.t+=1;try{quiet13(()=>dayTick(Math.floor(G.t)));}catch(e){}}});}
async function boot(H){const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
	p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
	await p.goto('file:///'+(process.env.GGF||path.resolve(__dirname,'../../GOLDEN_GLOBE.html')));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
	for(let i=0;i<4;i++){const c=await p.$('#modal.on .ch');if(c)await c.click({timeout:3000}).catch(()=>{});await p.waitForTimeout(250);}
	await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};const m=$("#modal");m.classList.remove("on");m.innerHTML="";});return {b,p,errs};}
module.exports={audit,rich,boot,LIST};
if(require.main===module)(async()=>{const H=+(process.env.H||1440);const {b,p,errs}=await boot(H);await rich(p);fs.mkdirSync('shots/pops111',{recursive:true});
	const A=await audit(p,{shots:!!process.env.SHOTS});const cnt={};let none=0;
	for(const a of A){if(!a.r){none++;console.log("--   "+a.n.padEnd(20)+" (no popup) "+a.err);continue;}const r=a.r;cnt[r.kind]=(cnt[r.kind]||0)+1;
		const flags=[!r.x&&r.kind!=="ART"&&"NO✕",r.x&&!r.xTop&&"✕notTop",!r.kick&&(r.kind==="AL")&&"noKick",!r.fit&&"OUT",r.scr&&"scroll"+r.scr,r.small&&"small"+r.small,r.plain&&"plain"+r.plain].filter(Boolean);
		console.log((flags.length?"FIX  ":"OK   ")+a.n.padEnd(20)+" "+r.kind.padEnd(4)+r.w+"×"+r.h+" "+flags.join(" ")+"  ["+r.cls+"] "+r.title+(r.sm.length?" "+r.sm.join(" | "):"")+(a.err?" ERR "+a.err:""));}
	if(process.env.INS)A.forEach(a=>a.r&&a.r.kind==="AL"&&console.log("## "+a.n+"\n   HD "+a.r.ins.hd+"\n   FT "+a.r.ins.ft.join(" ; ")+"\n   X "+a.r.ins.xs.join(" ")));console.log(JSON.stringify(cnt),"none",none);if(errs.length)console.log("PAGE ERRORS",errs.slice(0,8));await b.close();})();
