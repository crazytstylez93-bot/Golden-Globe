/* v114: popups part 2 — the story's text flows, the most-opened files built like the person page, long lists on one view.
   Run from tools/tests: node v114.js (H=1294 for the smaller screen; SHOTS=1 saves the files to shots/v114/). */
const {boot,rich}=require('./pops111.js');const fs=require('fs');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('  ✔ '+m);}else{bad++;console.log('  ✘ '+m);}};
const KINDS=`(()=>{const own=k=>(G.own||[]).find(o=>o.k===k&&o.id&&o.id!=="own_h24")||(G.own||[]).find(o=>o.k===k);const ow=k=>(own(k)||{}).id;
const fam=Object.values(G.fam22.p).filter(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli").map(x=>x.n);const cr=G.crew.filter(n=>n!=="Luis Virelli");const H=(H35||[])[0]||{};
return [["bf",()=>bf39b(ow("trap"))],["piz",()=>frontFile87("piz1")],["lab",()=>{const l=own("lab");l&&lc56LabPop(l.id);}],["city",()=>cityPop90("Los Angeles")],
["holding",()=>holding35(H.id)],["buy",()=>buy35((SPECS.find(s=>s.k==="front")||{}).id)],["fleet",()=>fleetPop87(ow("wh")||ow("trap"))],["guards",()=>guardOne87(ow("trap"))],
["cityguards",()=>guardPop87("Los Angeles")],["spouse",()=>spPop53(fam[0],"best")],["promote",()=>promoPop50(cr[0])],["appoint",()=>{$("#modal").classList.add("on");appoint24(cr[0]);}],
["spec",()=>{const s=sp46()[0];s&&spPop46(s.id);}],["famimp",()=>famImpOpen22()],["famcard",()=>{FC40=fam[0];famOpen22(fam[0]);}]]})()`;
const clear=p=>p.evaluate(()=>{try{STK32.length=0;}catch(e){}FC40="";const m=$("#modal");m.classList.remove("on");m.innerHTML="";});
const look=p=>p.evaluate(()=>{const P=document.querySelector("#modal.on > .pop");if(!P)return null;const R=P.getBoundingClientRect();let scr=0;
	P.querySelectorAll("*").forEach(e=>{if(e.scrollHeight>e.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.clientHeight>40&&!e.closest(".st114,[hidden]"))scr++;});
	return {f:P.dataset.f114||"",g:!!P.querySelector(":scope > .g114"),pic:!!P.querySelector(".pi114 svg"),rings:P.querySelectorAll(".pi114 .rr114").length,rail:P.querySelectorAll(".rl114 .bt114").length,
		gold:P.querySelectorAll(".rl114 .bt114.g114").length,x:P.querySelectorAll(".x62,.x111,.x69").length,fit:R.top>=-2&&R.bottom<=innerHeight+2&&R.left>=-2&&R.right<=innerWidth+2,scr,
		headFirst:(()=>{const g=P.querySelector(":scope > .g114"),h=P.querySelector(":scope > .head, :scope > .hd62, :scope > .bfh39b");return !h||!g||!!(h.compareDocumentPosition(g)&Node.DOCUMENT_POSITION_FOLLOWING);})(),
		h:Math.round(R.height),z:P.style.zoom||"1"};});
(async()=>{const H=+(process.env.H||1440);console.log('v114 at 2560×'+H);const {b,p,errs}=await boot(H);const ctx=p.context();
	if(process.env.SHOTS)fs.mkdirSync('shots/v114',{recursive:true});
	/* 1. the story's text flows */
	console.log('1. the story poster');
	await p.evaluate(()=>{document.querySelectorAll('#rc112').forEach(x=>x.remove());$("#modal").classList.remove("on");storyBusy=false;G.story=G.story||{};G.story.done=G.story.done||{};storyShowNow(STORY.find(e=>e.id==="c113_0"),{});});
	await p.waitForTimeout(1300);
	let R=await p.evaluate(()=>{const P=$("#modal > .pop"),F=P&&P.querySelector(".fx113b");if(!F)return null;const st=getComputedStyle(F),q=F.querySelector(".qt113b"),rm=F.querySelector(".rm113b"),ob=P.querySelector(".ob114"),R=P.getBoundingClientRect();
		const caps=[...P.querySelectorAll(".story p")].filter(x=>parseFloat(getComputedStyle(x,"::first-letter").fontSize)>parseFloat(getComputedStyle(x).fontSize)*1.4).length;
		return {h4:!!F.querySelector("h4"),box:st.borderTopWidth!=="0px"||st.backgroundColor!=="rgba(0, 0, 0, 0)",q:q?q.tagName+"|"+q.textContent:"",rm:rm?rm.textContent:"",
			after:!!(ob&&(F.compareDocumentPosition(ob)&Node.DOCUMENT_POSITION_FOLLOWING)),caps,fit:R.bottom<=innerHeight+2};});
	T(R&&!R.h4&&!R.box,'the flair has no box and no heading of its own: the text runs on from the story');
	T(R&&/^P\|“.+” says /.test(R.q),'the quote reads as a line of the story ('+(R&&R.q.slice(0,60))+'…)');
	T(R&&/^Word on the street:/.test(R.rm),'the word on the street is a sentence, not a box');
	T(R&&R.after,'THE OBJECTIVE comes after the flair, at the end');
	T(R&&R.caps<=1,'one drop cap only ('+(R&&R.caps)+')');T(R&&R.fit,'the poster fits the view');
	if(process.env.SHOTS)await p.screenshot({path:'shots/v114/story_'+H+'.png'});
	await clear(p);await rich(p);
	/* 2. every file built like the person page */
	console.log('2. the files');const n=await p.evaluate(L=>{window.K114=eval(L);return K114.length;},KINDS);
	for(let i=0;i<n;i++){const nm=await p.evaluate(i=>K114[i][0],i);await clear(p);const e=await p.evaluate(i=>{try{K114[i][1]();return"";}catch(e){return e.message;}},i);await p.waitForTimeout(350);
		const o=await look(p);
		T(!e&&o&&o.f===nm&&o.g&&o.headFirst,nm+': the frame (title on top, the grid under it) '+(e||''));
		T(o&&o.pic&&(o.rings>=1||nm==="famimp"),nm+': the picture with its rings ('+(o&&o.rings)+')');
		T(o&&o.rail>=1,nm+': the actions in the rail ('+(o&&o.rail)+', '+(o&&o.gold)+' gold)');
		T(o&&o.fit&&o.scr<=2/* v275: a big file scrolls inside */,nm+': fits the view (h '+(o&&o.h)+', zoom '+(o&&o.z)+')');
		if(process.env.SHOTS)await p.screenshot({path:'shots/v114/'+nm+'_'+H+'.png'});}
	/* 3. the panels inside a file */
	console.log('3. panels');await clear(p);await p.evaluate(()=>K114[0][1]());await p.waitForTimeout(300);
	R=await p.evaluate(()=>{const P=$("#modal.on > .pop.fl114"),b=P&&P.querySelector('[data-op114="inv"]');if(!b)return null;b.click();const ov=P.querySelector(".ov114"),open=!ov.hidden&&!!ov.querySelector('[data-pn114="inv"] .bfv39b, [data-pn114="inv"]');
		const inside=ov.getBoundingClientRect(),g=P.querySelector(".c2-114").getBoundingClientRect();ov.querySelector(".dn114").click();return {open,over:inside.left>=g.left-30&&inside.right<=g.right+30,shut:ov.hidden,back:!!P.querySelector('.st114 [data-pn114="inv"]'),on:$("#modal").classList.contains("on")};});
	T(R&&R.open&&R.over,'📋 Inventory opens a panel over the middle of the file');
	T(R&&R.shut&&R.back&&R.on,'✔ DONE puts it away and the file stays open');
	await p.evaluate(()=>$("#modal .pop.fl114 [data-op114='inv']").click());await p.keyboard.press('Escape');
	R=await p.evaluate(()=>({ov:$("#modal .pop.fl114 .ov114").hidden,on:$("#modal").classList.contains("on")}));T(R.ov&&R.on,'Esc closes the panel, not the file');
	/* 4. the moved buttons still work */
	console.log('4. buttons');
	R=await p.evaluate(()=>{const b=[...$$("#modal .rl114 .bt114")].find(x=>/upgrade/i.test(x.textContent));if(!b)return 0;b.click();const P=$("#modal.on > .pop");return P&&!P.classList.contains("fl114")?1:2;});
	T(R===1,'⬆ UPGRADES in the rail opens the upgrade window');
	await clear(p);await p.evaluate(()=>cityPop90("Los Angeles"));await p.waitForTimeout(300);
	R=await p.evaluate(()=>{const b=$("#modal .rl114 [data-t91='build']");if(!b)return null;b.click();const P=$("#modal.on > .pop");return {f:P.dataset.f114,on:!!P.querySelector(".rl114 [data-t91='build'].on"),plan:!!P.querySelector(".pi114 .np91")};});
	T(R&&R.f==="city"&&R.on&&R.plan,'the city page\'s tabs live in the rail; 🏗️ Build redraws the page in the same frame');
	await clear(p);await p.evaluate(()=>bf39b((G.own.find(o=>o.k==="trap")||G.own[0]).id));await p.waitForTimeout(400);
	await p.click('#modal.on > .pop .x62, #modal.on > .pop .x111, #modal.on > .pop #bfx39b',{timeout:8000}).catch(()=>{});await p.waitForTimeout(200);R=await p.evaluate(()=>$("#modal").classList.contains("on"));
	T(R===false,'the ✕ closes the file');
	/* 5. the HQ and the trust document */
	console.log('5. the HQ and the trust');await clear(p);
	R=await p.evaluate(()=>{G.cash+=5e8;if(!(G.v52.own||[]).length){const L=market52().find(l=>{try{return lcMarketOpen(l)}catch(e){return 0}});L&&quiet13(()=>ACT52.buy(L.id));}const o=(G.v52.own||[])[0];if(!o)return null;est52("o:"+o.id);
		return $$("#modal .pop.es52 .rg114.hq114 .rr114").length;});
	T(R===3,'the HQ\'s picture carries its three rings: defence, attack, cover ('+R+')');
	await clear(p);R=await p.evaluate(()=>{trust35(H35[0].id);const P=$("#modal.on > .pop.doc35"),pg=P.querySelector(".pg35"),r=P.getBoundingClientRect();
		const sn=[...P.querySelectorAll(".sn35")].map(x=>x.getBoundingClientRect()),sr=[...P.querySelectorAll(".sr35,.sl35")].map(x=>x.getBoundingClientRect());
		const hit=sn.some(a=>a.height>0&&sr.some(c=>!(c.right<a.left||c.left>a.right||c.bottom<=a.top+2||c.top>=a.bottom-2)));
		return {cols:getComputedStyle(pg).columnCount,fit:r.bottom<=innerHeight+2,z:P.style.zoom||"1",hit};});
	T(R.cols==="3"&&R.fit&&parseFloat(R.z)>=.99,'the trust document reads as a broadsheet in three columns, at full size, in one view');
	T(!R.hit,'the signatures no longer run over the names under them');
	/* 6. no popup scrolls inside (the audit's list) */
	console.log('6. lists on one view');await clear(p);
	R=await p.evaluate(async()=>{const out=[];const tries=[["road up",()=>openGoals()],["missions",()=>ms78()],["new corner crew",()=>crewOpen25(DISTRICTS[0].id)],["auto-fill",()=>afPop43c("all")],
		["farm atlas",()=>lc57FarmPop(Object.keys(W25.atlas||{})[0])],["a district's officials",()=>offPop62(rkPlaces62()[0].key)]];
		for(const [n,f] of tries){try{STK32.length=0;}catch(e){}const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{f();}catch(e){out.push(n+": "+e.message);continue;}
			await new Promise(r=>setTimeout(r,250));const P=$("#modal.on > .pop");if(!P)continue;let s=0;P.querySelectorAll("*").forEach(e=>{if(e.scrollHeight>e.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.clientHeight>40)s++;});
			const r=P.getBoundingClientRect();if(s||r.bottom>innerHeight+2)out.push(n+": "+s+" scroll, bottom "+Math.round(r.bottom));}return out;});
	T(R.length===0,'the long lists open without an inner scrollbar and inside the view '+R.join(' | '));
	/* 7. an old save */
	console.log('7. old save and the map window');await clear(p);
	await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.v113;localStorage.setItem(SAVE_KEY,JSON.stringify(s));});
	const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(p.url());await p2.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:20000}).catch(()=>{});await p2.waitForTimeout(1500);
	R=await p2.evaluate(()=>{for(let i=0;i<4;i++){const c=document.querySelector('#modal .ch');if(c)c.click();}const m=$("#modal");m.classList.remove("on");m.innerHTML="";const o=G.own.find(x=>x.k==="front"||x.k==="trap")||G.own[0];bf39b(o.id);return new Promise(r=>setTimeout(()=>r(!!$("#modal.on > .pop.fl114")),300));});
	T(R&&e2.length===0,'an old save loads and its files are built the new way '+e2.slice(0,2).join(' | '));await p2.close();
	const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const e3=[];mw.on('pageerror',e=>e3.push(e.message));await mw.waitForTimeout(3000);
	R=await mw.evaluate(()=>{const o=G.own.find(x=>x.k==="trap")||G.own[0];bf39b(o.id);return new Promise(r=>setTimeout(()=>{const P=$("#modal.on > .pop");r(P?{f:P.dataset.f114||"",fit:P.getBoundingClientRect().bottom<=innerHeight+2}:null);},400));});
	T(R&&R.f==="bf"&&R.fit&&e3.length===0,'the map window builds the same file '+e3.slice(0,2).join(' | '));
	T(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
	console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
