/* v95 (Session 43): the NEXT STEP button on the target card, the risk in the drop-downs before you pick, 👥 LAST CREW; Contracts in one
   line each with ASSIGN BEST and the ones that end soon in Needs you; a raid on an enemy costs them the district, RAID OUR ENEMIES on
   the Street War page; a clean heist gives a lead; every planned job as a pin on the map (both windows); the old save. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};
	G.cash+=900e6;G.dirty+=200e6;G.rep.fear=(G.rep.fear||0)+40;setName115("U",3000);
	["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti","Carlo Ferri","Dino Vitale","Vito Calla","Paulie Nardo","Rocco Spina","Gino Fusco","Lenny Bruno","Frankie Russo","Benny Lupo","Aldo Sarti"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
/* 1. the NEXT STEP button */
r=await p.evaluate(()=>{const T=HS92.find(T=>T.s===1&&!T.away&&!lock92(T).length);window.__T=T.id;const o={};const nx=()=>{ui94("h").cn104=0;ui94("h").t=T.id;manage("missions","Heists");const b=$("#v-missions [data-nx95],#v-missions .nx95");return b?{k:(b.dataset.nx95||"").split("|")[1]||"",t:b.textContent,dis:b.disabled}:null;};
	o.a=nx();plan92(T.id);const P=planOf92(T.id);P.crew=P.crew.map(()=>"");P.vd=(P.vd||[]).map(()=>"");o.b=nx();$("#v-missions [data-nx95]").click();$("#modal").classList.toggle("on",false);
	o.crew=steps94(T,P).find(s=>s.k==="crew").st;o.c=nx();if(o.c&&o.c.k==="scout"){$("#v-missions [data-nx95]").click();}o.st=P.st;o.d=nx();
	P.st="plan";P.intel=intelN92(T);o.e=nx();for(let i=0;i<3&&o.e&&o.e.k==="fill";i++){$("#v-missions [data-nx95]").click();$("#modal").classList.toggle("on",false);o.e=nx();}return o;});
ok(!r.a&&r.b&&r.b.k==="fill"&&r.crew==="ok","no button before a plan; an empty crew → "+(r.b&&r.b.t)+" → the crew is filled");
ok(r.c&&r.c.k==="scout"&&r.st==="intel"&&r.d&&(r.d.dis||/scouts are out/i.test(r.d.t)),"then "+(r.c&&r.c.t)+" sends the scouts; while they are out the button waits ("+(r.d&&r.d.t)+")");
ok(r.e&&(r.e.k==="go"||r.e.k==="open"),"all scouted: "+(r.e&&r.e.t));
/* 2. the change before you click */
r=await p.evaluate(()=>{const T=HSBY92[__T],P=planOf92(T.id);P.crew[0]="";rd92();open94(T.id);CAR242={t:T.id,i:0};rd92();/* v242: the seats stand in the car's panel */const m=$("#modal.on .pl94p");if(!m)return {none:1};const o={};
	const s=m.querySelector("select[data-cr92]");if(!s)return {nosel:1};s.dispatchEvent(new MouseEvent("mousedown",{bubbles:true}));o.cr=[...s.options].filter(x=>/ · risk [+−]\d+%/.test(x.textContent)).length;o.ex=([...s.options].find(x=>/risk/.test(x.textContent))||{}).textContent;
	o.same=P.crew[0]==="";const tb=m.querySelector('[data-tk92="rides"]');if(tb)tb.click();const m2=$("#modal.on .pl94p")||m;const v=m2.querySelector("select[data-vd92]");if(v){v.dispatchEvent(new MouseEvent("mousedown",{bubbles:true}));o.vd=[...v.options].filter(x=>/escape [+−]\d+%/.test(x.textContent)).length;o.vx=([...v.options].find(x=>/escape/.test(x.textContent))||{}).textContent;}
	return o;});
ok(!r.none&&!r.nosel&&r.cr>=2&&r.same,"a crew drop-down shows the risk of each name ("+r.cr+" names, e.g. \""+r.ex+"\") and leaves the place empty");
ok(r.vd>=1,"a driver drop-down shows the escape ("+r.vd+", e.g. \""+r.vx+"\")");
/* 3. 👥 LAST CREW */
r=await p.evaluate(()=>{const T=HSBY92[__T],P=planOf92(T.id);fill94x(T,P);P.intel=intelN92(T);P.st="plan";G.cash+=1e8;go92(T.id);const g=$("#modal.on [data-gn92='1']");if(!g)return {nogo:1};g.click();
	const L=v95Fix().last[T.s],crew=P.crew.slice();$("#modal").classList.toggle("on",false);P.st="plan";crew.concat(P.vd||[]).forEach(n=>{if(n)G.crewState&&(G.crewState[n]="idle");});
	const T2=HS92.find(x=>x.s===T.s&&x.id!==T.id&&!x.away&&!lock92(x).length&&!planOf92(x.id));drop92&&0;const o={L:!!L,st:P.st};
	/* the first job ends so the people are free again */
	G.v92.pl=G.v92.pl.filter(x=>x!==P);people92(P).forEach(n=>{try{crewState(n,"idle");}catch(e){}});
	plan92(T2.id);const P2=planOf92(T2.id);P2.crew=P2.crew.map(()=>"");P2.vd=(P2.vd||[]).map(()=>"");ui94("h").t=T2.id;manage("missions","Heists");open94(T2.id);const b=$("#modal.on [data-lc95]");o.btn=!!b;if(b)b.click();
	o.n=P2.crew.filter(Boolean).length+(P2.vd||[]).filter(Boolean).length;o.back=P2.crew.filter(n=>n&&L.crew.includes(n)).length;window.__T2=T2.id;$("#modal").classList.toggle("on",false);return o;});
ok(!r.nogo&&r.L&&r.btn&&r.n>=2&&r.back>=1,"GO saves the crew; the next job of that size has 👥 LAST CREW and puts "+r.back+" of them back ("+r.n+" places filled)");
/* 4. heist leads */
r=await p.evaluate(()=>{const T=HS92.find(T=>T.s===0&&!T.away&&!lock92(T).length&&!planOf92(T.id));const V=v95Fix(),k0=Object.keys(V.lead).length;const L=[];end92({id:"x95",t:T.id,crew:[],vd:[],rl:[]},T,"ok",1000,L);
	const id=Object.keys(V.lead).find(k=>V.lead[k].f===T.id);if(!id)return {none:1,L};const X=HSBY92[id],tip=v93Fix().tips[id];ui94("h").t=id;manage("missions","Heists");const v=$("#v-missions");
	const o={s0:T.s,s1:X.s,city:!X.away,tip,line:L.some(x=>/✨ A lead/.test(x)),row:!!v.querySelector('.rw94[data-t94="'+id+'"] b.ld95'),card:!!v.querySelector(".ld95c")};plan92(id);const P=planOf92(id);o.i=P?P.intel:-1;o.gone=!V.lead[id];return o;});
ok(!r.none&&r.s1===r.s0+1&&r.city&&r.tip>=1&&r.line,"a clean small heist gives a lead on a "+r.s1+"-size target in the same city (a free intel step)");
ok(r.row&&r.card&&r.i>=1&&r.gone,"the lead shows ✨ in the list and on the card; planning it starts with "+r.i+" intel step and clears the lead");
/* 5. raids in the war */
r=await p.evaluate(()=>{const T=reg94().find(T=>T.dist&&!T.away&&org94(T).kind==="gang"&&!lock92(T).length&&!planOf92(T.id));const o=org94(T);addRel82(o,-200);const key=T.dist+"|"+T.org,d0=G.dmg[key]||0,L=[];
	end92({id:"x95r",t:T.id,crew:[],vd:[],rl:[]},T,"ok",1000,L);const d1=G.dmg[key]||0;const L2=[],T2=reg94().find(x=>x.dist&&!x.away&&x.org!==T.org&&org94(x).kind==="gang"&&!foe95(org94(x)));const k2=T2.dist+"|"+T2.org,e0=G.dmg[k2]||0;
	end92({id:"x95s",t:T2.id,crew:[],vd:[],rl:[]},T2,"ok",1000,L2);const e1=G.dmg[k2]||0;manage("under","Street War");const s=$("#v-under .rd95s"),b=s&&s.querySelector("[data-rd95]");const o2={foe:foe95(o),dd:d1-d0,line:L.some(x=>/are our enemies/i.test(x)),other:L2.some(x=>/are our enemies/i.test(x)),strip:!!s,btn:!!b};
	if(b){const id=b.dataset.rd95;b.click();o2.open=!!$("#modal.on .pl94p");o2.tab=G.ui.tab;o2.same=HSBY92[id]&&HSBY92[id].raid&&foe95(org94(HSBY92[id]));$("#modal").classList.toggle("on",false);}return o2;});
console.log(JSON.stringify(r));ok(r.foe&&r.dd>=1.5&&r.line&&!r.other,"a raid on an enemy costs them their grip on the district (damage +"+r.dd+"); a raid on a gang we are not at war with does not");
ok(r.strip&&r.btn&&r.open&&r.tab==="missions"&&r.same,"Underworld › Street War: 🗡️ RAID OUR ENEMIES opens the plan of an enemy's place");
/* 6. Contracts in lines */
r=await p.evaluate(()=>{for(let i=0;i<40&&G.v27.off.filter(x=>x.st==="offer").length<3;i++){G.t+=1;dayTick(Math.floor(G.t));}const j=G.v27.off.find(x=>x.st==="offer");if(!j)return {none:1};
	manage("missions","Contracts");let v=$("#v-missions");const L=v.querySelectorAll(".ct96");let row=v.querySelector('.ct96[data-c96="'+j.id+'"]');const o={n:L.length,soon:row&&row.classList.contains("soon")};if(row)row.click();v=$("#v-missions");
	o.cells=v.querySelectorAll(".cf96>div").length;o.txt=((v.querySelector(".qd93")||{}).textContent||"").replace(/\s+/g," ").slice(0,160);
	const N=needsAll64().find(x=>x.id==="ct95:"+j.id);o.need=!!N;o.one=[...v.querySelectorAll(".ct96")].every(e=>e.getBoundingClientRect().height<130)/* v267: larger rows */;
	const ab=v.querySelector(".qd93 [data-ab95]");o.dis=ab&&ab.disabled;const n0=G.v27.jobs.length;if(ab&&!ab.disabled)ab.click();o.sent=G.v27.jobs.length>n0;o.st=j.st;
	const vs=$("#v-missions");o.scroll=vs.scrollHeight>vs.clientHeight+2;return o;});
ok(!r.none&&r.n>=1&&r.cells>=3&&r.one,"Contracts (v96: Quests › 📜 Contracts): "+r.n+" contracts, one row each (\""+r.txt+"\")");
/* v125 (the owner: no deadlines): a contract has no date */ok(!r.soon&&!r.need&&/no date/.test(r.txt)&&!/to decide/i.test(r.txt),"a contract has no date: nothing lights up, nothing in Needs you");
ok(r.sent&&r.st!=="offer","ASSIGN BEST sends the best free team at once");
/* 7. pins on the map */
r=await p.evaluate(()=>{const P=planOf92(__T2);if(!P)return {none:1};showTab("map");G.ui.level="city";try{drawLevel();}catch(e){}drawSpots();const pins=document.querySelectorAll(".pn95").length;const pin=document.querySelector('.pn95[data-pn95="'+__T2+'"]');
	const o={pins,pin:!!pin};if(pin){pin.dispatchEvent(new MouseEvent("click",{bubbles:true}));o.open=!!$("#modal.on .pl94p");o.tab=G.ui.tab;$("#modal").classList.toggle("on",false);}
	showTab("map");try{setLevel("usa");}catch(e){}o.w=document.querySelectorAll(".pw95").length;try{setLevel("world");}catch(e){}o.w2=document.querySelectorAll(".pw95").length;return o;});
ok(!r.none&&r.pin&&r.open&&r.tab==="missions","the LA map has a 📍 for each planned job in LA ("+r.pins+"); a click opens its plan");
ok(r.w+r.w2===0,"v98: no job pins on the US / world map, only on their own city or state ("+r.w+" / "+r.w2+")");
await p.screenshot({path:'shots/v95_map.png'});
/* 8. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('map: '+e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G);await mw.waitForTimeout(1200);
r=await mw.evaluate(()=>{G.ui.level="city";try{drawLevel();}catch(e){}drawSpots();const pin=document.querySelector(".pn95");if(!pin)return {none:1,n:(G.v92.pl||[]).length,lv:G.ui.level,mw:MAPWIN};pin.dispatchEvent(new MouseEvent("click",{bubbles:true}));return {ok:1};});
await p.waitForTimeout(800);const r2=await p.evaluate(()=>({open:!!$("#modal.on .pl94p"),tab:G.ui.tab}));
console.log(JSON.stringify(r),JSON.stringify(r2));ok(!r.none&&r2.open&&r2.tab==="missions","the map window has the pins; a click opens the plan in the main window");await mw.close();
/* screenshots */
await p.evaluate(()=>{$("#modal").classList.toggle("on",false);ui94("h").t=__T2;manage("missions","Heists");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v95_heists.png'});
await p.evaluate(()=>{const T=HSBY92[__T2],P=planOf92(T.id);P.crew[0]="";open94(T.id);const s=$("#modal.on select[data-cr92]");if(s)s.dispatchEvent(new MouseEvent("mousedown",{bubbles:true}));});await p.waitForTimeout(300);await p.screenshot({path:'shots/v95_plan.png'});
await p.evaluate(()=>{$("#modal").classList.toggle("on",false);manage("missions","Contracts");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v95_contracts.png'});
await p.evaluate(()=>{manage("under","Street War");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v95_war.png'});
/* 9. every Missions page and the old save */
r=await p.evaluate(()=>{const bad=[];(SUBS.missions||[]).forEach(s=>{try{manage("missions",s);}catch(e){bad.push(s+": "+e.message);}});return bad;});
ok(!r.length,"every Missions page draws "+r.join(", "));
await p.evaluate(()=>{delete G.v95;save();});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();return {v:!!G.v95&&!!G.v95.last&&!!G.v95.lead,pl:(G.v92.pl||[]).length};});
ok(r.v,"an old save without v95 loads and gets its state");
ok(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
await b.close();})();
