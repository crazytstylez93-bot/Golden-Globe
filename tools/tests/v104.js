/* v104 (Session 48): the pages. The map's breadcrumb, START HERE and the locked places' card; the Path's stamps fade; Jobs opens on Can do now;
   the Circle's GO box and dimmed icon; the Catalogue's cards and BUY; Routes' STAGES drop-down; Recruit's locked sources folded; the tree on Luis;
   Nonna in Needs you; the Organigram's 🪑; the ranking cards; The Books' cards in NUMBERS. Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};});
let r=await p.evaluate(()=>BUILD_ID);T(/^v1(0[4-9]|[1-9]\d)|^v[2-9]\d\d/.test(r),"BUILD_ID "+r);
/* 1. the breadcrumb */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||120));showTab("map");ladGo53(0);await w();const o={};const bc=$("#bc104");o.host=bc&&bc.parentNode.id;o.w=bc&&bc.textContent;
	ladGo53(2);await w(300);o.usa=G.ui.level;o.u=$("#bc104").textContent;const x=$('#bc104 [data-bc104="0"]');if(x)x.click();await w(300);o.back=G.ui.level;return o;});
T(r.host==="oval47"&&/World/.test(r.w),"the breadcrumb sits beside 🌍 ("+r.host+": "+r.w+")");T(r.usa==="usa"&&/North America/.test(r.u)&&/United States/.test(r.u),"it follows the level ("+r.u+")");
T(r.back==="world","a click on World goes back up");
/* 2. START HERE */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||200));G.lad=0;ladGo53(0);await w();const o={w:!!$("#map2 [data-st104]")};ladGo53(2);await w(300);o.u=!!$("#map2 [data-st104]");
	G.lad=9;ladGo53(0);await w();o.gone=!$("#map2 [data-st104]");G.lad=0;ladGo53(0);await w();return o;});
T(r.w&&r.u,"START HERE · Los Angeles shows on the world and the US maps");T(r.gone,"it goes once the first Path steps are done");
await p.dispatchEvent('#map2 [data-st104]','click');await p.waitForTimeout(800);r=await p.evaluate(()=>G.ui.level);T(r==="city","a click on START HERE flies into Los Angeles ("+r+")");
/* 3. the locked places' card */
await p.evaluate(async()=>{ladGo53(0);await new Promise(r=>setTimeout(r,300));});
const box=await p.evaluate(()=>{const L=[...$$("#map2 *")].find(e=>{try{const l=lockOf90(e);return l&&l[1]&&e.getBoundingClientRect().width>40;}catch(x){return false;}});if(!L)return null;L.setAttribute("data-t104","1");const R=L.getBoundingClientRect();return {x:R.left+R.width/2,y:R.top+R.height/2};});
T(!!box,"a locked place is on the world map");
if(box){await p.evaluate(({x,y})=>{const e=$('[data-t104]');e.dispatchEvent(new MouseEvent("mouseover",{bubbles:true,clientX:x,clientY:y}));},box);await p.waitForTimeout(700);
	r=await p.evaluate(()=>({on:$("#seal53").classList.contains("on"),t:$("#seal53").textContent}));T(r.on&&/what it takes|missing|LOCKED/i.test(r.t),"hovering it shows what it takes");
	await p.waitForTimeout(3200);r=await p.evaluate(()=>({pin:$("#seal53").classList.contains("pn104"),x:!!$("#seal53 [data-x104]")}));T(r.pin&&r.x,"after 3 s the card sticks with a ✕");
	await p.keyboard.press("Escape");await p.waitForTimeout(200);r=await p.evaluate(()=>$("#seal53").classList.contains("on"));T(!r,"Esc closes it");}
/* 4. the stamps fade */
r=await p.evaluate(()=>{const d=document.createElement("div");d.className="w59";d.innerHTML='<span class="stamp59">X</span>';document.body.appendChild(d);const a=getComputedStyle(d.firstChild).animationName;d.remove();return a;});
T(/sf104/.test(r),"the Path's stamps fade ("+r+")");
/* 5. Can do now */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));G.cash=5e7;manage("missions","Raids");await w();const o={};const c=$("#v-missions [data-cn104]");o.chip=!!c&&c.classList.contains("on");
	o.n=list94("r").length;o.all=list94("r").every(can104);ui94("r").cn104=0;o.every=list94("r").length;ui94("r").cn104=1;
	$("#v-missions [data-cn104]").click();await w();o.off=cnOn104("r")===false;$("#v-missions [data-cn104]").click();await w();o.on=cnOn104("r");
	o.gn=$$("#v-missions .gn104").length;manage("missions","Heists");await w();o.h=!!$("#v-missions [data-cn104]");return o;});
T(r.chip,"Jobs opens on ✅ Can do now");T(r.all&&r.every>r.n,"Can do now keeps the targets we can do ("+r.n+" of "+r.every+")");T(r.off&&r.on,"the chip switches to every target and back");
T(r.n===0||r.gn>0,"the targets are grouped by organisation ("+r.gn+" groups shown)");T(r.h,"Heists has the chip too");
/* 6. the Circle */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));const o={};dimCircle104();o.dim=$('#tabs button[data-tab="circle"]').classList.contains("dim104");
	manage("circle","Cells");await w();o.e=$("#v-circle").classList.contains("e104");const g=[...$$("#v-circle .add69 button")].find(b=>/BACK ROOM/.test(b.textContent));o.go=!!g;
	if(g){g.click();await w();o.pop=$$("#modal .kb104").length;const k=$("#modal [data-kp104]");if(k){k.click();await w();o.buy=$("#modal").classList.contains("on")&&!$("#modal .kb104");}}
	$("#modal").classList.remove("on");const was=G.made;G.made=["Test Man"];dimCircle104();o.lit=!$('#tabs button[data-tab="circle"]').classList.contains("dim104");G.made=was;dimCircle104();return o;});
T(r.dim,"the Circle's icon is dimmed in a new game");T(r.e&&r.go,"an empty Cells page is one GO box");T(r.pop>0&&r.buy,"GO lists the trap houses, a pick opens the buy window ("+r.pop+")");
T(r.lit,"the icon lights once the Circle is useful");
/* 7. the Catalogue */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));const o={};manage("ops","Catalogue");await w();o.n=$$("#v-ops .kc104").length;o.k=KORD35.length;
	o.full=[...$$("#v-ops .kc104")].every(c=>c.querySelector(".ki104")&&/owned/.test(c.textContent)&&c.querySelector("[data-kb104]"));
	$('#v-ops [data-kb104="front"]').click();await w();o.pop=$$("#modal [data-kp104]").length;o.fr=SPECS.filter(S=>S.k==="front").length;$("#modal").classList.remove("on");
	const c0=cur59;cur59=()=>({S:{g:["Buy a safe house in South LA"]}});renderPage("ops");await w();o.pt=!!$('#v-ops .kc104.pt104[data-kc104="safe"] .pm104');cur59=c0;renderPage("ops");await w();
	$('#v-ops [data-cl104="1"]').click();await w();o.list=!$("#v-ops .kc104")&&!!$('#v-ops [data-cl104="0"]');$('#v-ops [data-cl104="0"]').click();await w();o.back=$$("#v-ops .kc104").length===o.k;return o;});
T(r.n===r.k&&r.full,"the Catalogue shows one big card per kind ("+r.n+") with icon, owned, cheapest and BUY");T(r.pop===r.fr,"BUY lists that kind's buildings ("+r.pop+")");
T(r.pt,"the kind the Path step needs carries 🎯 PATH STEP");T(r.list&&r.back,"☰ Every type in a list and back");
/* 8. Routes */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));const o={};manage("logistics","Distribution");await w();const s=$("#v-logistics select[data-st104s]");o.s=!!s;
	o.h=$$('#v-logistics button[data-df^="s|"]:not(.h104)').length;if(s){const v=s.options[2].value;s.value=v;s.dispatchEvent(new Event("change"));await w();
	o.only=Object.entries(G.ui.df.off).filter(([k,x])=>!x).map(x=>x[0]).join()===v;const s2=$("#v-logistics select[data-st104s]");s2.value="all";s2.dispatchEvent(new Event("change"));await w();o.all=Object.values(G.ui.df.off).every(x=>!x);}
	o.e=$$("#v-logistics .v9flow.v104 > .v9col.e104").length;o.four=$$("#v-logistics [data-pop80]").length;return o;});
T(r.s&&r.h===0,"STAGES is one drop-down (the chips hidden)");T(r.only&&r.all,"Only X and All stages work");T(r.e>0,"empty stages shrink ("+r.e+")");T(r.four===4,"the four boxes stay");
/* 9. Recruit */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));const o={};manage("crew","Recruit");await w();const t=$("#v-crew [data-rl104]");o.t=!!t;
	o.hid=$$("#v-crew .st77.lk").length&&$$("#v-crew .st77.lk").every(x=>x.offsetParent===null);const dd=$("#v-crew .dd280[data-dd280=src77]");if(dd)dd.click();await w();if(t){t.click();await w();o.open=$$("#v-crew .st77.lk").some(x=>x.getClientRects().length>0);$("#v-crew [data-rl104]").click();await w();}
	o.first=(()=>{const a=[...$$("#v-crew .rs77 .dp280 > *")].filter(x=>x.getClientRects().length);const i=a.findIndex(x=>x.matches("[data-rl104]"));return i>=0&&a.slice(0,i).every(x=>!x.matches(".lk"));})();return o;});
T(r.t&&r.hid,"the locked sources fold into one tile");T(r.open,"the tile opens them");T(r.first,"the open sources come first");
/* 10. the tree */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||300));showTab("map");await w(100);manage("crew","Family");await w();const zv=$("#v-crew .fy53 .zv53");const o={z:G.ui.fz53};
	const el=[...zv.querySelectorAll("b,span,div")].find(x=>!x.children.length&&/Luis Virelli/.test(x.textContent));if(el){const R=el.getBoundingClientRect(),Z=zv.getBoundingClientRect();o.dx=Math.abs((R.left+R.width/2)-(Z.left+Z.width/2));o.in=R.top>Z.top&&R.bottom<Z.bottom;}return o;});
T(r.z>=.9&&r.z<=1/* v267: 100% is the start */,"the tree opens at a readable size ("+r.z+")");T(r.in&&r.dx<200,"centred on Luis (off by "+Math.round(r.dx)+" px)");
/* 11. Nonna in Needs you */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));const P=Object.values(G.fam22.p).filter(x=>x.dd==null&&adult22(x));const V=G.v44;V.mm={st:"open",a:P[1].n,b:P[2].n,fit:72};V.mmBy=matchmaker44();
	NC64.k="";const L=needsAll64();const o={need:L.some(x=>x.id==="mm104")};manage("crew","Family");await w();o.ban=[...$$("#v-crew .mm44")].every(x=>x.offsetParent===null);
	go64(L.find(x=>x.id==="mm104"));await w();o.pop=!!$("#modal [data-mm44]");$('#modal [data-mm44="0"]').click();await w();o.done=V.mm.st!=="open";return o;});
T(r.need,"Nonna's match is in Needs you");T(r.ban,"no banner on the page");T(r.pop&&r.done,"its popup answers her");
/* 12. the Organigram */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||200));manage("crew","Organigram");await w();const S=[...$$("#v-crew .ry45b select")].filter(s=>s.nextElementSibling&&s.nextElementSibling.matches(".pk99"));
	return {n:$$("#v-crew .ry45b .pk99").length,vis:S.filter(s=>s.offsetParent!==null).length};});
T(r.n>5&&r.vis===0,"the Organigram shows only 🪑 PICK on each seat ("+r.n+")");
/* 13. the ranking cards */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||200));manage("under","Criminal Organisation Ranking");await w();const C=[...$$("#v-under .rc82:not(.us)")];
	return {n:C.length,rows:C.every(c=>c.querySelector(".w104")&&c.querySelector(".g104")&&c.querySelector(".op104")),old:C.some(c=>/MOVES|BUYS FROM|\bTRADE\b/.test(c.textContent)),pr:C.every(c=>/PROFILE ›/.test(c.textContent)&&!/OPEN PROFILE/.test(c.textContent)),
		fit:C.every(c=>c.scrollHeight<=c.clientHeight+2)};});
T(r.n>5&&r.rows,"every card has the opinion bar, WANTS and GIVES");T(!r.old&&r.pr,"MOVES / TRADE / BUYS FROM gone, PROFILE ›");T(r.fit,"nothing spills out of a card");
/* 14. The Books */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||200));manage("fin","The Books");await w();const v=$("#v-fin");return {top:!!v.querySelector(":scope > .as36, :scope > .ab36"),np:!!v.querySelector(".np77 .as36, .np77 .ab36")};});
T(!r.top&&r.np,"The Books' cards sit in 📊 NUMBERS");
/* 15. one view */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||150));const bad=[];for(const [t,s] of [["missions","Raids"],["missions","Heists"],["circle","Cells"],["ops","Catalogue"],["logistics","Distribution"],["crew","Recruit"],["crew","Family"],["crew","Organigram"],["under","Criminal Organisation Ranking"],["fin","The Books"]]){
	manage(t,s);await w();const v=$("#v-"+t);if(v.scrollHeight>v.clientHeight+4)bad.push(t+"|"+s+" "+v.scrollHeight+">"+v.clientHeight);}return bad;});
T(!r.length,"the changed pages fit one view "+r.join(" "));
/* 16. old save, map window */
await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.ui.cl104;delete g.ui.rl104;localStorage.setItem(SAVE_KEY,JSON.stringify(g));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);await p.click('#modal .ch').catch(()=>{});
r=await p.evaluate(async()=>{pause();const w=()=>new Promise(r=>setTimeout(r,120));manage("ops","Catalogue");await w();return $$("#v-ops .kc104").length;});T(r>0,"an old save opens on the cards");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const mErr=[];mw.on('pageerror',e=>mErr.push(e.message));await mw.waitForTimeout(2600);
r=await mw.evaluate(async()=>{ladGo53(0);await new Promise(r=>setTimeout(r,300));return {bc:!!document.querySelector("#bc104"),st:!!document.querySelector("#map2 [data-st104]")};});
T(r.bc&&r.st,"the map window has the breadcrumb and START HERE");T(!mErr.length,"no errors in the map window "+mErr.slice(0,2).join(" | "));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
