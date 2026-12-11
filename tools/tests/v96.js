/* v96 (Session 44): the Raids / Heists lists turn their pages with a strip under the last row; raids by organisation; Contracts
   leave Jobs for Missions › Quests › 📜 Contracts; at least nine chase moves a way out that light up when they combine; the plan
   board in proportion with the cards in a column top right; a raid on an enemy at war costs money and men only. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause();/* v104: every target, not only Can do now */["r","h","j"].forEach(k=>{try{ui94(k).cn104=0;}catch(e){}});storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};
	G.cash+=900e6;G.dirty+=200e6;G.rep.fear=(G.rep.fear||0)+40;setName115("U",3000);
	["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti","Carlo Ferri","Dino Vitale","Vito Calla","Paulie Nardo","Rocco Spina","Gino Fusco","Lenny Bruno","Frankie Russo","Benny Lupo","Aldo Sarti"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
/* 1. the Heists list turns its pages */
r=await p.evaluate(()=>{manage("missions","Heists");const v=$("#v-missions"),vis=()=>[...v.querySelectorAll(".tr94 .rw94")].filter(x=>x.style.display!=="none").map(x=>x.dataset.t94);
	const o={all:v.querySelectorAll(".tr94 .rw94").length,boxes:v.querySelectorAll(".bx94").length,strip:!!v.querySelector(".pg96 [data-nx96]")};o.a=vis();o.txt=(v.querySelector("[data-nx96]")||{}).textContent;
	v.querySelector("[data-nx96]").click();o.b=vis();o.txt2=v.querySelector("[data-nx96]").textContent;
	v.querySelector(".tr94").dispatchEvent(new WheelEvent("wheel",{deltaY:120,bubbles:true,cancelable:true}));o.c=vis();
	const tr=v.querySelector(".tr94");o.fit=tr.scrollHeight<=tr.clientHeight+2;const pg=v.querySelector(".pg96").getBoundingClientRect(),pane=v.querySelector(".cL94").getBoundingClientRect();o.in=pg.bottom<=pane.bottom+1;o.dbg=[tr.scrollHeight,tr.clientHeight,Math.round(pg.bottom),Math.round(pane.bottom)].join(",");return o;});
ok(r.strip&&r.boxes===0&&r.a.length>=6&&r.a.length<r.all,"Heists: "+r.a.length+" of "+r.all+" rows, no name boxes, the strip under the last row (\""+(r.txt||"").replace(/\s+/g," ")+"\")");
ok(r.b.length&&r.b[0]!==r.a[0]&&!r.b.some(x=>r.a.includes(x)),"a click on the strip shows the next rows (\""+(r.txt2||"").replace(/\s+/g," ")+"\")");
ok(r.c.length&&r.c[0]!==r.b[0],"the mouse wheel turns too");ok(r.fit&&r.in,"the rows and the strip stay in the column "+r.dbg);
/* 2. raids by organisation */
r=await p.evaluate(()=>{manage("missions","Raids");const v=$("#v-missions");v.querySelector('[data-ok94="gang"]').click();const v2=$("#v-missions"),B=[...v2.querySelectorAll(".oz96 [data-oz96]")].filter(x=>x.dataset.oz96);
	const o={orgs:B.length,more:(v2.querySelector("[data-oz96s]")||{}).options?.length||0};const pick=B[1]||B[0];o.org=pick.dataset.oz96;o.n=+pick.querySelector("em").textContent;pick.click();
	const v3=$("#v-missions"),T=[...v3.querySelectorAll(".tr94 .rw94")].map(x=>HSBY92[x.dataset.t94]);o.rows=T.length;o.same=T.every(t=>t.org===o.org);o.on=!!v3.querySelector('.oz96 .on[data-oz96="'+o.org+'"]');
	v3.querySelector('[data-ok94="biker"]').click();o.bk=[...$("#v-missions").querySelectorAll(".oz96 [data-oz96]")].filter(x=>x.dataset.oz96).length;o.reset=!ui94("r").oz96;
	v3.querySelector&&$("#v-missions").querySelector('[data-ok94=""]').click();o.types=!!$("#v-missions .ty94:not(.oz96)");return o;});
ok(r.orgs>=3,"🔫 Gangs: the column lists "+r.orgs+" gangs"+(r.more>1?" (+"+(r.more-1)+" in ＋ more)":""));
ok(r.same&&r.rows===r.n&&r.on,"one gang picked: "+r.rows+" targets, all of "+r.org);
ok(r.bk>=1&&r.reset&&r.types,"🏍️ Motor clubs lists "+r.bk+" clubs, the pick is reset, All brings the kinds back");
await p.evaluate(()=>{manage("missions","Raids");$("#v-missions").querySelector('[data-ok94="gang"]').click();});await p.waitForTimeout(250);await p.screenshot({path:'shots/v96_raids.png'});
await p.evaluate(()=>{$("#v-missions").querySelector('[data-ok94=""]').click();manage("missions","Heists");});await p.waitForTimeout(250);await p.screenshot({path:'shots/v96_heists.png'});
/* 3. Contracts left Jobs; they are among the quests */
r=await p.evaluate(()=>{const m=merged26("missions","Jobs");const o={jobs:m[1].join(",")};for(let d=0;d<20&&!(G.v27.off||[]).filter(j=>j.st==="offer").length;d++){G.t+=1;dayTick(Math.floor(G.t));}
	manage("missions","Contracts");const v=$("#v-missions");o.sub=G.ui.sub;o.chip=!!v.querySelector('[data-q93w="ct"].on');o.rows=v.querySelectorAll(".ct96").length;o.det=!!v.querySelector(".cf96");
	const j=(G.v27.off||[]).find(x=>x.st==="offer");if(j){v.querySelector('.ct96[data-c96="'+j.id+'"]').click();const v2=$("#v-missions");o.sel=!!v2.querySelector('.ct96.on[data-c96="'+j.id+'"]');const ab=v2.querySelector("[data-ab95]");o.dis=ab&&ab.disabled;
		const n0=(G.v27.jobs||[]).length;if(ab&&!ab.disabled)ab.click();o.out=(G.v27.jobs||[]).length>n0;}
	ui93().w="all";manage("missions","Quests");o.back=!$("#v-missions .ct96");return o;});
ok(!/\bNow\b/.test(r.jobs),"Jobs = "+r.jobs);
ok(r.chip&&r.rows>=1&&r.det,"manage(Contracts) → Quests › 📜 Contracts: "+r.rows+" contracts, the detail on the right");
ok(r.sel&&(r.out||r.dis),"a contract picked; ASSIGN BEST "+(r.out?"sent the team":"is off (nobody free)"));ok(r.back,"the other quest filters still show the quests");
await p.evaluate(()=>{manage("missions","Contracts");});await p.waitForTimeout(250);await p.screenshot({path:'shots/v96_contracts.png'});
/* 4. the plan board and the cards */
r=await p.evaluate(()=>{manage("missions","Heists");const T=HS92.find(T=>T.s===1&&!T.away&&!lock92(T).length&&!planOf92(T.id));window.__T=T.id;plan92(T.id);const P=planOf92(T.id);P.intel=intelN92(T);open94(T.id);
	const m=$("#modal.on .pl94p");const o={};o.bn=!!m.querySelector(".bn96");o.s=getComputedStyle(m.querySelector(".bn96")).getPropertyValue("--s96");o.cv=m.querySelectorAll(".cv96 [data-cd92]").length;o.cards=xc92(T,P).length;o.tab=!!m.querySelector('[data-tk92="cards"]');
	const bd=m.querySelector(".bd92").getBoundingClientRect(),tg=m.querySelector(".tg92").getBoundingClientRect(),cv=m.querySelector(".cv96").getBoundingClientRect();o.w=Math.round(tg.width/bd.width*100);o.right=cv.right>=bd.right-12&&cv.top<=bd.top+12;
	o.over=[...m.querySelectorAll(".sl92,.jb92")].some(e=>{const a=e.getBoundingClientRect();return !(a.right<cv.left||a.left>cv.right||a.bottom<cv.top||a.top>cv.bottom);});
	const sl=m.querySelector(".sl92").getBoundingClientRect();o.sw=Math.round(sl.width);const c=m.querySelector(".cv96 [data-cd92]:not([disabled])");if(c){const id=c.dataset.cd92;c.click();o.used=!!(planOf92(T.id).cd||{})[id];}return o;});
ok(r.bn&&r.w<=34,"the target card takes "+r.w+"% of the board (was 42%); boxes scale ×"+String(r.s).trim()+" ("+r.sw+" px)");
ok(r.cv===r.cards&&!r.tab&&r.right,"the "+r.cv+" cards stand in a column top right; no Cards tab");ok(!r.over,"no crew or job box under the cards");ok(r.used!==false,"a click on a card uses it");
await p.waitForTimeout(250);await p.screenshot({path:'shots/v96_board.png'});
r=await p.evaluate(()=>{const T=HS92.find(T=>T.s===0&&!T.away&&!lock92(T).length&&!planOf92(T.id));plan92(T.id);const P=planOf92(T.id);open94(T.id);const a=parseFloat(getComputedStyle($("#modal.on .bn96")).getPropertyValue("--s96"));
	const T2=HS92.find(T=>T.s===3&&!planOf92(T.id));let b2=null;if(T2){setName115("U",9000);plan92(T2.id);if(planOf92(T2.id)){open94(T2.id);b2=parseFloat(getComputedStyle($("#modal.on .bn96")).getPropertyValue("--s96"));}}
	$("#modal").classList.toggle("on",false);return {a,b2,n:base92(T).length+jobsL92(T).length};});
ok(r.a>1&&(r.b2==null||r.b2<r.a),"few boxes ("+r.n+") draw larger ×"+r.a+(r.b2!=null?"; a large job's many boxes ×"+r.b2:""));
/* 5. the chase: nine moves a way out, they combine */
r=await p.evaluate(()=>{const P=planOf92(__T);P.st="chase";const o={};["run","fight","hide"].forEach(md=>{chase92(P.id,md,{});o[md]=$$("#modal.on [data-mv92]").length;});
	chase92(P.id,"run",{});const first=[...$$("#modal.on [data-mv92]")].find(b=>b.dataset.mv92==="split"&&!b.disabled)||[...$$("#modal.on [data-mv92]")].find(b=>b.dataset.mv92==="traffic");o.first=first.dataset.mv92;first.click();
	o.lit=$$("#modal.on .mv92.cb96").length;o.dim=[...$$("#modal.on .mv92.x96")].map(b=>b.dataset.mv92);o.lg=!!$("#modal.on .lg96");
	const x=$("#modal.on .mv92.x96");if(x){const id=x.dataset.mv92;x.click();o.swap=!!$('#modal.on .mv92.on[data-mv92="'+id+'"]')&&!$('#modal.on .mv92.on[data-mv92="'+o.first+'"]');}
	const lit=$("#modal.on .mv92.cb96");if(lit){const id=lit.dataset.mv92;lit.click();o.two=$$("#modal.on .mv92.on").length;}
	o.pct=($("#modal.on .tt92 b")||{}).textContent;return o;});
ok(r.run>=9&&r.fight>=9&&r.hide>=9,"moves: run "+r.run+" · fight "+r.fight+" · hide "+r.hide);
ok(r.lit>=3&&r.dim.length>=1&&r.lg,"after "+r.first+": "+r.lit+" lit, "+r.dim.length+" dim ("+r.dim.join(", ")+")");ok(r.swap,"a click on a dim one swaps it in");ok(r.two>=2,"two moves combined: "+r.pct);
await p.waitForTimeout(200);await p.screenshot({path:'shots/v96_chase.png'});
r=await p.evaluate(()=>{const P=planOf92(__T);let paid=0;const bk=book14;book14=function(k,v){if(k==="heist"&&v===V96.plates)paid=1;return bk.apply(this,arguments);};$("#modal").classList.toggle("on",false);try{run92(P.id,"run",0,{plates:1,traffic:1});}finally{book14=bk;}return {paid};});
ok(r.paid,"the fake plates are paid when they run");
/* 6. a raid on an enemy at war */
r=await p.evaluate(()=>{const T=reg94().find(T=>!T.away&&T.dist&&org94(T).fac);const o=org94(T);addRel82(o,-100);const r0=rel82(o),lines=[];const P={id:"t96",al94:[],fm94:{},fr94:"",know94:1,crew:[],vd:[]};
	after94(P,T,"ok",100000,lines);const T2=reg94().find(x=>!x.away&&x.dist&&org94(x).fac&&org94(x).fac!==o.fac&&rel82(org94(x))>-30);const o2=org94(T2),s0=rel82(o2),l2=[];after94({id:"t96b",al94:[],fm94:{},fr94:"",know94:1,crew:[],vd:[]},T2,"ok",100000,l2);
	return {war:foe95(o),r0,r1:rel82(o),line:lines.find(x=>/know it was us/.test(x))||"",s0,s1:rel82(o2)};});
ok(r.war&&r.r1===r.r0&&/costs us nothing more/.test(r.line),"at war: opinion stays "+r.r1+" — \""+r.line+"\"");ok(r.s1<r.s0,"not at war: the gang hears it ("+r.s0+" → "+r.s1+")");
/* 7. every Missions page, the old save, the map window */
r=await p.evaluate(()=>{const out=[];(MERGE26.missions||[]).forEach(([s,secs])=>{try{manage("missions",s);}catch(e){out.push(s+": "+e.message);}});return out;});ok(!r.length,"every Missions sub-tab opens "+r.join(" "));
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.ui.jb94;delete S.ui.q93;try{localStorage.setItem(SAVE_KEY+"_t96",JSON.stringify(S));}catch(e){}G.ui.jb94={h:{so:"v",dir:-1,ty:"",w:"all",ok:"",t:""}};G.ui.sub=G.ui.sub||{};G.ui.sub.missions="Jobs";G.ui.sec26=G.ui.sec26||{};G.ui.sec26["missions|Jobs"]="Now";showTab("missions");return {sec:G.ui.sec26["missions|Jobs"],ok:!!$("#v-missions .jp94")};});
ok(r.ok,"an old save standing on Jobs › Now opens the Raids / Heists page ("+r.sec+")");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('MAPWIN '+e.message));await mw.waitForTimeout(2500);
ok(true,"the map window opened");await mw.close();
ok(!errs.length,"no page errors "+errs.slice(0,4).join(" | "));
await b.close();})();
