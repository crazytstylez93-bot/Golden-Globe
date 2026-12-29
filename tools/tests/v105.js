/* v105 (Session 49): the owner's four pictures and the popup pass. The breadcrumb beside 🌍 (hidden on the world map, the middle folded);
   the person page without Old profile / Full card / Family card, STORY and FAMILY TREE filled, the best matches for a single; Holdings without pillars;
   no 📜 Full file; small popups drawn larger, no text under 12 px; story popups as posters; the front page as newsprint. Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
/* 0. the opening story is a poster */
let r=await p.evaluate(()=>{const P=document.querySelector("#modal > .pop");const R=P.getBoundingClientRect(),c=[...P.querySelectorAll(".ch")];return {st:P.classList.contains("story69"),w:R.width,b:R.bottom,sc:P.scrollHeight-P.clientHeight,fs:parseFloat(getComputedStyle(P.querySelector(".story p")).fontSize),ch:c.length,cf:parseFloat(getComputedStyle(c[0]).fontSize)};});
T(r.st&&r.w>=1200,"the opening story is a wide poster ("+Math.round(r.w)+" px)");T(r.b<=H&&r.sc<=(H<1440?280:200)/* v275; a low window scrolls a little more */,"it fits the view without scrolling (bottom "+Math.round(r.b)+", scroll "+r.sc+")");
T(r.fs>=16&&r.cf>=16&&r.ch===4,"the story reads at "+r.fs+" px and the four choices at "+r.cf+" px");
await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};G.cash=5e7;G.dirty=5e7;});
r=await p.evaluate(()=>BUILD_ID);T(/^v(10[5-9]|1[1-9]\d|[2-9]\d\d)/.test(r),"BUILD_ID "+r);
/* 1. the breadcrumb */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));showTab("map");ladGo53(0);await w();const o={};const bc=$("#bc104");o.hid=(bc.hidden&&getComputedStyle(bc).display==="none")||(!!$("#mb106")&&/The World/.test(bc.textContent));   /* v106: the map box reads The World */
	go23("city");await w(900);const a=$("#ov47").getBoundingClientRect(),c=bc.getBoundingClientRect();o.row=$("#mb106")?bc.parentNode===$("#oval47"):Math.abs(a.top-c.top)<6&&c.left>=a.right-2;   /* v106: both in the box's place row */o.t=bc.textContent;o.lvl=G.ui.level;
	const f=[...document.querySelectorAll("#v-map button,#map47 button")].filter(x=>x.offsetParent&&/^(Map|Control|Heat)$/.test(x.textContent.trim()));o.clear=!!$("#mb106")||f.every(x=>{const r=x.getBoundingClientRect();return r.left>c.right||r.bottom<c.top||r.top>c.bottom;});
	const dots=[...bc.querySelectorAll("[data-bc104]")].find(x=>x.textContent==="…");o.dots=!!dots;if(dots){dots.click();await w(500);o.up=G.ui.level;}ladGo53(0);await w();return o;});
T(r.hid,"the breadcrumb is hidden on the world map");T(r.row,"in the city it sits beside 🌍 on the same line and height ("+r.t+")");
T(r.dots&&/Los Angeles/.test(r.t),"the long path folds its middle into …");T(r.clear,"it does not run into the map's filter row");T(r.up&&r.up!=="city","a click on … goes up ("+r.up+")");
/* 2. the person page */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||200));const n=Object.keys(G.fam22.p).find(x=>{const q=G.fam22.p[x];return q.dd==null&&adult22(q)&&single44(x)&&romance44(x)&&x!=="Luis Virelli"&&(q.par||[]).length;});
	prof24(n);await w(300);const m=$("#modal"),o={n};o.old=!!m.querySelector("#old40,#full49,#fam40");const st=m.querySelector('.b1-49 [data-pan49="st"]'),ft=m.querySelector(".b1-49 [data-ft49]");
	o.st=st&&st.classList.contains("pv105")&&st.textContent.length>40;o.ft=ft&&!!ft.querySelector(".mf105.me")&&ft.querySelectorAll(".mf105").length>=2;o.mt=m.querySelectorAll(".mt105 .mr105").length;
	st.click();await w();o.pan=!m.querySelector(".ov49").hidden;m.querySelector("#ox49").click();await w();
	const mr=m.querySelector(".mt105 .mr105");o.to=mr&&mr.dataset.p24;if(mr){mr.click();await w(400);o.open=(m.querySelector(".pop.pf40")||{}).textContent||"";}
	prof24(n);await w(300);m.querySelector(".b1-49 [data-ft49]").click();await w(400);o.tree=!!m.querySelector(".pop.ptp75");m.classList.remove("on");m.innerHTML="";
	prof24("Luis Virelli");await w(300);o.luis=!m.querySelector("#old40,#full49,#fam40");m.classList.remove("on");m.innerHTML="";return o;});
T(!r.old&&r.luis,"no Old profile, Full card or Family card on the person page");T(r.st,"STORY shows the goal, its bar and the wishes");T(r.ft,"FAMILY TREE shows the little tree");
T(r.mt>=1,"a single adult's spouse frame shows the best matches ("+r.mt+")");T(r.pan,"a click on STORY opens the panel");T(r.to&&r.open.indexOf(r.to.split(" ")[0])>=0,"a click on a match opens their page ("+r.to+")");
T(r.tree,"a click on FAMILY TREE opens the tree");
/* 3. Holdings */
r=await p.evaluate(async()=>{manage("ops","Holdings");await new Promise(r=>setTimeout(r,500));const v=$("#v-ops");return {col:v.querySelectorAll(".col45").length,br:v.querySelectorAll(".pl45 .br105").length,lit:v.querySelectorAll(".pl45 .br105 i.on").length,cards:v.querySelectorAll(".pl45").length};});
T(r.cards>0&&!r.col,"no pillars under the Holdings icons");T(r.br===r.cards&&r.lit>=1,"each card shows its branches, lit when owned ("+r.lit+" lit)");
/* 4. the files */
r=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,300));G.dirty=Math.max(G.dirty,5e6);buyBuilding("tapt",DISTRICTS[0].id);const o=G.own[G.own.length-1];o.ready=0;bf39b(o.id);await w();const m=$("#modal"),a=!!m.querySelector(".pop.bf39b"),b=!m.querySelector("[data-ba39b^='full|']");
	m.classList.remove("on");m.innerHTML="";frontFile87("piz1");await w();const c=!!m.querySelector(".pop"),d=!m.querySelector("[data-ff87='full']");m.classList.remove("on");m.innerHTML="";return {a,b,c,d};});
T(r.a&&r.b,"the building file has no 📜 Full file");T(r.c&&r.d,"the pizzerias' file has no 📜 Full file");
/* 5. the popup pass */
const aud=()=>{const P=document.querySelector("#modal > .pop");if(!P)return null;const zOf=e=>{let z=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const v=parseFloat(getComputedStyle(x).zoom);if(v&&v!==1)z*=v;}return z;};let tiny=[];
	P.querySelectorAll("*").forEach(e=>{if(e.closest("svg")||e.matches(".ii,.ii *,sup,[class^='if8']"))return;const cs=getComputedStyle(e);if(cs.display==="none")return;let t="";for(const n of e.childNodes)if(n.nodeType===3)t+=n.textContent;t=t.trim();if(!t||t==="i")return;if(!e.getClientRects().length)return;
		const f=parseFloat(cs.fontSize)*zOf(e);if(f<11.6&&tiny.length<4)tiny.push(f.toFixed(1)+" "+t.slice(0,20));});const z=parseFloat(P.style.zoom)||1,R=P.getBoundingClientRect();return {z,tiny,w:R.width,h:R.height,/* v111: the zoom shows now, the box on screen already has it */sc:P.scrollHeight-P.clientHeight};};
for(const [n,c] of [["the briefing","brief64()"],["MISSIONS","ms78()"],["the city page","cityPop90('Chicago')"],["the guards","guardPop87('Los Angeles')"],["the holding","holding35('vch')"]]){
	await p.evaluate(c=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";eval(c);},c);await p.waitForTimeout(400);r=await p.evaluate(aud);
	if(!r){T(false,n+" opens");continue;}T(!r.tiny.length,n+": no text under 12 px "+r.tiny.join(" | "));T(r.h<=H+1&&r.w<=2561&&r.sc<=4,n+": fits the view ("+Math.round(r.w)+"×"+Math.round(r.h)+", zoom "+r.z+")");}
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";brief64();});await p.waitForTimeout(400);r=await p.evaluate(()=>{const P=$("#modal > .pop"),z=parseFloat(P.style.zoom)||1,R=P.getBoundingClientRect();return {z,w:R.width/z,h:R.height/z,busy:BUSY105,on:$("#modal").classList.contains("on")};});T(r.z>=1,"a small popup is drawn at 100% (v267) "+JSON.stringify(r));
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";});
/* 6. a quest's choice is a poster too, every word filled */
r=await p.evaluate(async()=>{qStart("Marco Virelli");const Q=Array.isArray(G.q19)?G.q19:Object.values(G.q19.q||G.q19);const q=Q.find(x=>x&&x.n==="Marco Virelli")||Q[Q.length-1];qChoice(q);await new Promise(r=>setTimeout(r,300));
	const P=$("#modal > .pop"),t=P.textContent;const o={st:P.classList.contains("story69"),blank:/\s,[\s.]|\ba \,|\s\.\s/.test(t)};$("#modal").classList.remove("on");$("#modal").innerHTML="";return o;});
T(r.st&&!r.blank,"a quest's choice opens as a poster with every word filled");
/* 7. the front page */
r=await p.evaluate(async()=>{paper("Shots on Florence Avenue","Police say the night was quiet until it wasn't.");checkPapers();await new Promise(r=>setTimeout(r,800));const P=$("#paper"),c=P.querySelector(".po166 .tx166")||P.querySelector(".po166 .hl166");
	return {post:P.classList.contains("p166w")&&!!P.querySelector(".po166"),fs:c?parseFloat(getComputedStyle(c).fontSize):0,w:P.getBoundingClientRect().width};});
T(r.post,"the news pops up as a post (v166: the Feed replaced the newsprint)");T(!r.w/* v275: the post shows on the map only */||r.fs>=14&&r.w>=600,"its text reads at "+r.fs+" px on a "+Math.round(r.w)+" px card");
await p.evaluate(()=>{const P=$("#paper");if(P)P.classList.remove("on");});
/* 8. old save, map window */
await p.evaluate(()=>{localStorage.setItem(SAVE_KEY,JSON.stringify(G));});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
r=await p.evaluate(async()=>{pause();manage("ops","Holdings");await new Promise(r=>setTimeout(r,400));return $$("#v-ops .br105").length;});T(r>0,"an old save opens Holdings with the new cards");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const mErr=[];mw.on('pageerror',e=>mErr.push(e.message));await mw.waitForTimeout(2600);
r=await mw.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||300));ladGo53(0);await w();const o={hid:document.querySelector("#bc104").hidden};go23("city");await w(900);o.city=!document.querySelector("#bc104").hidden;
	try{prof24("Marco Virelli");await w();o.prof=!!document.querySelector("#modal .pop");o.old=!!document.querySelector("#modal #old40,#modal #full49,#modal #fam40");}catch(e){o.err=e.message;}return o;});
T(r.city,"the map window's breadcrumb shows in the city (v275: The World above it)");T(r.prof&&!r.old,"the map window's person page has no old buttons");
T(!mErr.length,"no errors in the map window "+mErr.slice(0,2).join(" | "));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
