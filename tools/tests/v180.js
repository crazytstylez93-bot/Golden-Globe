// v180 (Session 109): blueprints and district policies.
// 1. nothing stored at the start; a building's file has the BLUEPRINT strip with COPY and no PASTE.
// 2. COPY takes the upgrades by level; another house of the type offers PASTE, the source offers PASTE ON EVERY OTHER.
// 3. the plan (steps, price, seats) and the deal sheet; PASTE fills the low seats and starts the work.
// 4. the upgrades build themselves over the days up to the blueprint; a step never costs more than half of what we hold; ✕ stops.
// 5. a lab: the product comes over, one cook's chair stays free for the scientist, and the lab has its need (with a bubble) until one sits.
// 6. a set of three crews: its lieutenant and the city's commander are needs with bubbles until named by hand.
// 7. policies: the strip in the district's panel, one policy a district, the money and the heat, the sheet of all districts.
// 8. no blood halves a hit's heat; recruit locals fills two seats a month.
// 9. the fly-out row, the map window, an old save, no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];
const hook=pg=>pg.on('pageerror',e=>errs.push(e.message));hook(p);
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
let r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");$("#modal").innerHTML="";pause();save=function(){};contState=()=>({open:1});G.dirty+=9e7;G.cash+=9e7;G.flags_qn=1;
	window.cl180=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}try{unwave117();}catch(e){}};
	window.strip=()=>{const s=document.querySelector("#modal .bp180");return s?{txt:s.textContent.replace(/\s+/g," "),copy:!!s.querySelector('[data-bp180^="copy|"]'),paste:!!s.querySelector('[data-bp180^="paste|"]'),all:!!s.querySelector('[data-bp180^="all|"]'),hand:[...s.querySelectorAll('[data-bp180^="hand|"]')].map(e=>e.dataset.bp180.split("|")[2]),q:!!s.querySelector(".bq180")}:null;};
	const o={st:G.v180===undefined};const n0=G.own.length;
	["sla","dtla","holly"].forEach(d=>{SPECS.filter(S=>specFits(S,findPlace(d))[0]).filter((S,j,a)=>a.findIndex(x=>x.k===S.k)===j).forEach(S=>{try{buyBuilding(S.id,d);cl180();}catch(e){}});});G.own.slice(n0).forEach(x=>x.ready=0);
	G.t+=1;dayTick(Math.floor(G.t));cl180();const traps=G.own.filter(x=>x.k==="trap"),labs=G.own.filter(x=>x.k==="lab");window.B180={a:traps[0].id,b:traps[1].id,c:traps[2]&&traps[2].id,l1:labs[0].id,l2:labs[1]&&labs[1].id};
	o.traps=traps.length;o.labs=labs.length;o.kinds=[...new Set(G.own.map(x=>x.k))];openLocation(B180.a);o.s=strip();o.st2=G.v180===undefined||!G.v180.clip;cl180();return o;});
T(r.st,"1 nothing is stored at the start");
T(r.traps>=2&&r.labs>=2&&r.s&&r.s.copy&&!r.s.paste&&!r.s.all&&/BLUEPRINT/.test(r.s.txt),"1 a trap house's file has the BLUEPRINT strip with COPY and no PASTE ("+r.kinds.join(", ")+")");
r=await p.evaluate(()=>{const o={},A=own38(B180.a),U=ups38(A).filter(x=>!x.u[6]).slice(0,2);window.U180=U.map(x=>x.u[0]);A.up38={lv:{[U180[0]]:2,[U180[1]]:1},job:[]};G.v38.seq++;
	do180("copy",B180.a);o.clip=JSON.parse(JSON.stringify(G.v180.clip));openLocation(B180.b);o.sb=strip();cl180();openLocation(B180.a);o.sa=strip();cl180();openLocation(B180.l1);o.sl=strip();cl180();
	const Bo=own38(B180.b),P=plan180(Bo);o.plan={T:P.T.length,up:P.up,S:P.S.length,fee:P.fee,any:P.any};o.staff0=v9Staff(B180.b).length;
	openLocation(B180.b);const bt=document.querySelector('#modal [data-bp180^="paste|"]'),row=DEAL72.find(z=>bt.matches(z[0]));const D=row&&row[1](bt);o.deal=D?{title:D.title,who:D.who,pay:D.pay,ok:D.ok,tiles:D.tiles.map(t=>t.join(": "))}:null;
	const m0=clean()+G.dirty;bt.click();o.staff1=v9Staff(B180.b).length;o.bp=JSON.parse(JSON.stringify(G.v180.bp[B180.b]||null));o.jobs=(Bo.up38&&Bo.up38.job||[]).map(j=>j.u+":"+j.l);o.paid=m0-(clean()+G.dirty);o.s2=strip();o.hist=(G.hist[B180.b]||[]).map(h=>h.t).filter(t=>/Blueprint/.test(t));cl180();return o;});
T(r.clip.k==="trap"&&Object.keys(r.clip.up).length===2&&Object.values(r.clip.up).sort().join()==="1,2","2 COPY takes the upgrades by level: "+JSON.stringify(r.clip.up));
T(r.sb.paste&&!r.sb.all&&r.sa.all&&!r.sa.paste&&!r.sl.paste&&/another type/.test(r.sl.txt),"2 another trap house offers PASTE, the source offers PASTE ON EVERY OTHER, a lab says “another type”");
T(r.plan.T===3&&r.plan.up>0&&r.plan.S>=1&&r.plan.any===1,"3 the plan: "+r.plan.T+" steps, upgrades "+r.plan.up+", "+r.plan.S+" seats, fees "+r.plan.fee);
T(r.deal&&/settings of/.test(r.deal.title)&&r.deal.pay===r.plan.fee&&r.deal.ok==="LAY THE BLUEPRINT"&&/3 ·/.test(r.deal.tiles[0]),"3 the deal sheet shows it: "+JSON.stringify(r.deal&&r.deal.tiles));
T(r.staff1-r.staff0===r.plan.S&&r.bp&&r.jobs.length===2&&r.paid>r.plan.fee&&r.s2.q&&r.hist.length>=1,"3 PASTE fills "+r.plan.S+" seats, starts two work crews ("+r.jobs.join(", ")+") and the file says it is building");
r=await p.evaluate(()=>{const o={},Bo=own38(B180.b);let n=0;while(G.v180.bp[B180.b]&&n++<12){(Bo.up38.job||[]).forEach(j=>j.ready=G.t);G.t+=1;dayTick(Math.floor(G.t));cl180();}
	(Bo.up38.job||[]).forEach(j=>j.ready=G.t);G.t+=1;dayTick(Math.floor(G.t));cl180();o.days=n;o.lv=U180.map(u=>lv38(Bo,u));o.gone=!G.v180.bp[B180.b];o.al=(G.alerts||[]).some(a=>/Blueprint laid/.test(a.title||""));
	if(B180.c){const C=own38(B180.c),c0=G.cash,d0=G.dirty;G.cash=1000;G.dirty=0;v180Fix().bp[B180.c]={k:"trap",n:"x",up:Object.assign({},G.v180.clip.up),fill:0};work180(C);o.poor=(C.up38&&C.up38.job||[]).length;G.cash=c0;G.dirty=d0;work180(C);o.rich=(C.up38&&C.up38.job||[]).length;
		do180("stop",B180.c);o.stopped=!G.v180.bp[B180.c];}
	const other=G.own.find(x=>x.k==="trap"&&x.spec!==own38(B180.a).spec)||null;const fake={k:"trap",up:{["zz."+"nope"]:3}};o.branch=todo180(own38(B180.b),fake).length;return o;});
T(r.gone&&r.lv.join()==="2,1"&&r.al,"4 the upgrades build themselves up to the blueprint in "+r.days+" rounds (levels "+r.lv.join(", ")+") and an alert says so");
T(!("poor" in r)||(r.poor===0&&r.rich>=1&&r.stopped),"4 no step starts when it costs more than half of what we hold; with money it starts; ✕ stops the plan");
T(r.branch===0,"4 an upgrade the target does not have is left out");
// 5. the lab
const B=await p.evaluate(()=>B180);
r=await p.evaluate(()=>{const o={},L1=own38(B180.l1),L2=own38(B180.l2);L1.make="gr";L2.make="meth";do180("copy",B180.l1);o.h0=hand180(L2).map(h=>h.k);const P=plan180(L2);o.mk=P.mk;o.seats=P.S.map(x=>x.r);
	do180("paste",B180.l2);o.make=L2.make;o.cooks=v9Staff(B180.l2).filter(n=>v9RoleOf(B180.l2,n)==="cook").length;o.max=CREWT.lab.slots.cook;o.free=!v9Staff(B180.l2).some(n=>v9RoleOf(B180.l2,n)==="scientist"&&!sci25(n));/* v344: a scientist and a cook, one each; the plan may hire a real scientist, never somebody without the science */NC64={};const N=all117().find(x=>x.id==="sci180");o.need=N?{t:N.t,it:(N.it||[]).map(i=>({k:i.k,bld:i.bld,ic:i.ic}))}:null;
	o.bub=anchors178().filter(a=>a.X.id==="sci180").map(a=>a.key);openLocation(B180.l1);o.s=strip();cl180();
	v130Fix().mig=1;G.crew.push("Doc Test180");G.recruits["Doc Test180"]={loy:70,src:"chem",roles:["cook","scientist"]};G.v25.sci["Doc Test180"]=3;v9Assign(B180.l1,"Doc Test180","scientist");o.sat=v9RoleOf(B180.l1,"Doc Test180");o.h1=hand180(L1).map(h=>h.k);NC64={};const N2=all117().find(x=>x.id==="sci180");o.left=N2?(N2.it||[]).filter(i=>i.bld===B180.l1).length:0;return o;});
T(r.mk==="gr"&&r.make==="gr","5 a lab takes the product of the blueprint ("+r.make+")");
T(r.h0.includes("sci")&&r.cooks===r.max&&r.free,"5 a cook is seated, and in the scientist's chair nobody without the science ("+r.cooks+" of "+r.max+" cooks seated)");
T(r.need&&r.need.it.some(i=>i.bld===B.l1)&&r.bub.includes("b:"+B.l1)&&r.s.hand.includes("sci"),"5 the lab without a scientist is a need with its bubble, and the file says BY YOUR HAND — “"+(r.need&&r.need.t)+"”");
T(r.sat==="scientist"&&!r.h1.includes("sci")&&r.left===0,"5 with a scientist seated by hand the need is gone");
// 6. the lieutenant and the commander
r=await p.evaluate(()=>{const o={},A=own38(B180.a);const N=[0,1,2,3,4].map(j=>"Pol Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});startLine(B180.a,"coke",0,0,N);cl180();adopt24();const c0=G.sc24.crews.find(c=>c.trap===B180.a);o.crew=!!c0;o.h1=hand180(A).map(h=>h.k);
	[1,2].forEach(j=>G.sc24.crews.push(Object.assign({},c0,{id:c0.id+"x"+j,dealers:[],lookout:"",hustler:c0.hustler})));try{CN37=null;}catch(e){}o.h3=hand180(A).map(h=>h.k);NC64={};const L=all117();const lt=L.find(x=>x.id==="lt180"),cm=L.find(x=>x.id==="cmd180");
	o.lt=lt?(lt.it||[]).map(i=>i.bld):[];o.cm=cm?(cm.it||[]).map(i=>i.bld):[];o.cmT=cm?cm.t:"";o.bub=anchors178().filter(a=>/^(lt|cmd)180$/.test(a.X.id)).map(a=>a.X.id+">"+a.key);
	const it=lt&&lt.it[0];if(it&&it.go&&it.go.pop){it.go.pop();o.pick=$("#modal").classList.contains("on")?$("#modal").textContent.slice(0,60):"";cl180();}
	G.made=G.made||{};G.made["Pol Man4"]=1;try{ACT37.lt([B180.a,"Pol Man4"]);}catch(e){o.e=String(e);}SC37=null;o.ltNow=ltOf37(A);o.h4=hand180(A).map(h=>h.k);G.sc24.crews=G.sc24.crews.filter(c=>!/x[12]$/.test(String(c.id)));return o;});
T(r.crew&&r.h1.length===0&&r.h3.includes("lt")&&r.h3.includes("cmd"),"6 a set of three crews wants a lieutenant and its city a commander; a set of one wants neither");
T(r.lt.includes(B.a)&&r.cm.length===1&&r.bub.includes("lt180>b:"+B.a)&&r.bub.includes("cmd180>b:"+B.a),"6 both are needs with a bubble on the trap house (“"+r.cmT+"”)");
T(/Lieutenant/.test(r.pick||""),"6 the bubble's GO opens the hand's picker: “"+(r.pick||"").trim().slice(0,40)+"”");
T(r.ltNow==="Pol Man4"&&!r.h4.includes("lt"),"6 named by hand, the lieutenant's need is gone"+(r.e?" — "+r.e:""));
// 7. policies
r=await p.evaluate(()=>{const o={};showTab("map");setLevel("city");G.ui.dp47=1;fold47();selectDistrict("sla",true);renderPanel();const s=document.querySelector("#dpanel .pl180");o.strip=s&&s.getClientRects().length&&s.offsetHeight>10?s.querySelectorAll("[data-pl180]").length:0;o.txt=s?s.textContent.replace(/\s+/g," "):"";
	const free=DISTRICTS.map(d=>d.id).find(d=>!ours180().includes(d));selectDistrict(free,true);renderPanel();o.none=!document.querySelector("#dpanel .pl180");selectDistrict("sla",true);renderPanel();
	const c=G.sc24.crews.find(c=>c.trap===B180.a),d=findPlace(c.dist);o.dist=c.dist;selectDistrict(c.dist,true);renderPanel();const f0=why24(c,d);
	document.querySelector('#dpanel .pl180 [data-pl180="pol|'+c.dist+'|push"]').click();o.pol=G.v180.pol[c.dist];o.on=document.querySelectorAll("#dpanel .pl180 .pc180.on").length;const f1=why24(c,d);o.f=[f0[0],f1[0]];o.why=f1[1];
	G.heat[c.dist]=30;day180(Math.floor(G.t));o.hPush=G.heat[c.dist];do180("pol",c.dist,"");G.heat[c.dist]=30;const fb=why24(c,d);do180("pol",c.dist,"quiet");const f2=why24(c,d);o.fq=f2[0];o.fb=fb[0];G.heat[c.dist]=30;day180(Math.floor(G.t));o.hQuiet=G.heat[c.dist];
	document.querySelector('#dpanel .pl180 [data-pl180="pol|'+c.dist+'|quiet"]').click();o.lift=G.v180.pol[c.dist]===undefined;
	document.querySelector('#dpanel .pl180 [data-pl180="all"]').click();const P=document.querySelector("#modal .pp180");o.pop=P?{rows:P.querySelectorAll(".pr180:not(.hd)").length,hd:P.querySelectorAll(".pr180.hd").length}:null;o.ours=ours180().length;
	const cb=P&&P.querySelector('.pr180.hd [data-pl180^="city|"][data-pl180$="|loc"]');if(cb)cb.click();o.cityN=Object.values(G.v180.pol).filter(k=>k==="loc").length;o.still=!!document.querySelector("#modal .pp180");o.onN=document.querySelectorAll("#modal .pp180 .pr180:not(.hd) .pc180.on").length;
	const cx=document.querySelector('#modal .pp180 .pr180.hd [data-pl180$="|"]');if(cx)cx.click();o.cleared=Object.keys(G.v180.pol).length;cl180();return o;});
T(r.strip===5&&/POLICY/.test(r.txt)&&r.none,"7 the panel of a district of ours has the POLICY strip (four chips and ALL); a district where we hold nothing has none");
T(r.pol==="push"&&r.on===1&&Math.abs(r.f[1]/r.f[0]-1.12)<.02&&/push hard/.test(r.why)&&Math.abs(r.hPush-30.5)<.01,"7 📣 Push hard: the corner's money ×"+(r.f[1]/r.f[0]).toFixed(2)+", heat +0.5 a day (“"+r.why+"”)");
T(Math.abs(r.fq/r.fb-.9)<.02&&Math.abs(r.hQuiet-29.4)<.01&&r.lift,"7 🤫 Keep it quiet: ×"+(r.fq/r.fb).toFixed(2)+", heat −0.6 a day; a second click lifts it");
T(r.pop&&r.pop.rows===r.ours&&r.pop.hd>=1&&r.cityN===r.ours&&r.still&&r.onN===r.ours&&r.cleared===0,"7 the sheet lists our "+r.ours+" districts; a city's chip sets them all, ✕ none lifts them all");
// 8. no blood, recruit locals
r=await p.evaluate(()=>{const o={},A=own38(B180.a),f=Object.keys(FAC).find(k=>k!=="bone17"&&FAC[k]&&FAC[k].n);const hit=(id)=>{G.heat[A.dist]=20;const before=JSON.stringify(G.crewState);const F=frac;frac=()=>.999;/* nobody drives them off: no dice */try{strikeBack({id,own:A.id,f,dist:A.dist,strike:G.t},Math.floor(G.t));}catch(e){o.e=String(e);}frac=F;cl180();const h=G.heat[A.dist]-20;G.crewState=JSON.parse(before);return h;};
	delete v180Fix().pol[A.dist];o.h0=hit("t180a");do180("pol",A.dist,"calm");o.h1=hit("t180a");o.hist=(G.hist[A.id]||[]).some(h=>/No blood/.test(h.t));delete G.v180.pol[A.dist];
	const S=G.own.find(x=>x.k==="trap"&&v10Ready(x));/* v344: a safe house has a security crew only */(G.staff[S.id]||[]).slice().forEach(n=>v9Unassign(S.id,n));o.empty=Object.values(miss122(S)).reduce((s,v)=>s+v,0);do180("pol",S.dist,"loc");const m0=clean()+G.dirty;locals180();o.took=v9Staff(S.id).length;o.others=G.own.filter(x=>x.dist===S.dist&&x.id!==S.id&&CREWT[x.k]).length;o.paid=m0-(clean()+G.dirty);
	o.al=(G.alerts||[]).some(a=>/Locals took/.test(a.title||""));delete G.v180.pol[S.dist];return o;});
T(r.h0>0&&Math.abs(r.h1-r.h0*.5)<.01&&r.hist,"8 🕊️ No blood: a hit makes half the heat ("+r.h0+" → "+r.h1+")"+(r.e?" — "+r.e:""));
T(r.empty>=3&&r.took<=2&&(r.took===2||r.others>0)&&r.al,"8 🤝 Recruit locals: of "+r.empty+" empty seats two a month are filled in the district ("+r.took+" in the trap house), with an alert");
// 9. the fly-out, the map window, an old save
r=await p.evaluate(()=>{showTab("map");setLevel("city");G.ui.dp47=1;fold47();const row0=document.querySelector('#dpanel [data-fb28="ops"]');if(!row0||!row0.getClientRects().length){const f=document.querySelector('#dpanel [data-fo53="filt"] .fh53');if(f)f.click();}openFilter56("ops",true);
	const row=document.querySelector("#fly28 .plr180");const o={row:!!row,txt:row?row.textContent.replace(/\s+/g," ").slice(0,80):"",n:document.querySelectorAll("#fly28 .plr180").length};closeFilter56();G.ui.dp47=0;fold47();do180("pol","sla","push");return o;});
T(r.row&&r.n===1&&/District policies/.test(r.txt)&&/blueprint/.test(r.txt),"9 🏭 Operations has the row: “"+r.txt+"”");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);hook(mw);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof pnl180==='function');await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{setLevel("city");G.ui.dp47=1;try{fold47();}catch(e){}selectDistrict("sla",true);renderPanel();const s=document.querySelector("#dpanel .pl180");return {mw:!!MAPWIN,chips:s&&s.getClientRects().length?s.querySelectorAll(".pc180").length:0,on:s?s.querySelectorAll(".pc180.on").length:0,pol:pol180("sla")};});
T(r.mw&&r.chips===5,"9 the map window shows the district's policy strip ("+r.chips+" chips, "+(r.pol||"none yet")+")");
r=await p.evaluate(()=>{const C=tree176().find(c=>!c.open&&c.ctry!==USA23&&PC120[c.n]&&PC120[c.n].ctry),hq=SPECS.find(S=>S.grp==="catt"&&specFits(S,findPlace(C.units[0]))[0]);buyBuilding(hq.id,C.units[0]);cl180();showTab("map");enterSD55(C.units[0],C.n);renderPanel();
	const s=document.querySelector("#dpanel .pl180"),o={lvl:G.ui.level,city:C.n,vis:!!(s&&s.getClientRects().length&&s.offsetHeight>10)};const bt=s&&s.querySelector('[data-pl180$="|calm"]');if(bt)bt.click();o.pol=pol180(G.ui.sdDistrict);o.on=document.querySelectorAll("#dpanel .pl180 .pc180.on").length;setLevel("city");return o;});
T(r.lvl==="sd"&&r.vis&&r.pol==="calm"&&r.on===1,"9 a painted city ("+r.city+"): the district's panel has the strip and takes a policy");
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v180;try{const U=upgrade(S)||S;const had=U.v180===undefined;const keep=G;G=U;let e="";try{day180(Math.floor(G.t));pnl180();hand180(G.own[0]);v180Fix();}catch(x){e=String(x);}const made=!!G.v180;G=keep;return {ok:1,had,made,e};}catch(e){return {ok:0,e:String(e)};}});
T(r.ok===1&&r.had&&r.made&&!r.e,"9 a save from before v180 upgrades by itself and makes its state on first use"+(r.e?" — "+r.e:""));
r=await p.evaluate(()=>{const o=[];for(const t of TABS.map(t=>t.id||t[0]||t)){try{showTab(t);}catch(e){o.push(t+": "+e.message);}}showTab("map");return o;});
T(r.length===0&&errs.length===0,"9 no errors on any tab"+(errs.length?" — "+errs.slice(0,3).join(" | "):"")+(r.length?" — "+r.join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
