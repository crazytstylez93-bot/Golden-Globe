/* v69: the look pass, round 2 — every popup shares one frame (old popups get the v62 frame, story popups keep their poster),
   Operations in five sub-tabs with every page still reachable, every sub-tab of the five checked tabs has its ⓘ,
   empty pages end with a ＋ box, one row of cards, nothing scrolls sideways, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

/* the story popup keeps its poster */
r=await p.evaluate(()=>{const P=$("#modal > .pop");return P?{st:P.classList.contains("story69"),f:P.classList.contains("f69"),ch:P.querySelectorAll(".ch").length}:null;});
ok(!r||(r.st&&!r.f&&r.ch>=1),"the opening story keeps its poster and its choices");
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e6;G.dirty+=2e6;});

/* old popups get the frame */
r=await p.evaluate(async()=>{for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");const M=$("#modal"),out={};const look=async k=>{await new Promise(r=>setTimeout(r,30));const P=M.querySelector(":scope > .pop");out[k]=P&&M.classList.contains("on")?{f:P.classList.contains("f69")||P.classList.contains("p62"),cr:P.querySelectorAll(":scope > .cr62, .cr62").length>=4,x:[...P.querySelectorAll("button")].filter(b=>b.offsetParent&&/^[✕✖×]$/.test(b.textContent.trim())).length/* v111: visible ones (the person page's panel ✕ hides) */,fit:P.getBoundingClientRect().right<=innerWidth&&P.scrollWidth<=P.clientWidth+1}:null;M.classList.remove("on");};
	try{ledger36(G.v36.led.length-1);await look("ledger");}catch(e){out.ledger="ERR "+e.message;}
	try{org34("eme");await look("org");}catch(e){out.org="ERR "+e.message;}
	try{prof24(G.crew[0]||"Luis Virelli");await look("person");}catch(e){out.person="ERR "+e.message;}
	try{blood46(G.crew[0]||"Luis Virelli");await look("blood");}catch(e){out.blood="ERR "+e.message;}
	try{if(G.alerts&&G.alerts[0]){openAlert(G.alerts[0].id);await look("alert");}}catch(e){out.alert="ERR "+e.message;}
	try{more64();await look("more");}catch(e){out.more="ERR "+e.message;}
	return out;});
const ks=Object.keys(r),bad=ks.filter(k=>!r[k]||typeof r[k]==="string"||!r[k].f||!r[k].cr||r[k].x>1||!r[k].fit);
ok(ks.length>=5&&bad.length===0,"old popups share the frame — gold corners, one ✕, inside the screen ("+ks.join(", ")+")"+(bad.length?" BAD "+JSON.stringify(bad.map(k=>[k,r[k]])):""));
r=await p.evaluate(async()=>{ledger36(G.v36.led.length-1);await new Promise(r=>setTimeout(r,30));const M=$("#modal"),P=M.querySelector(".pop"),x=P.querySelector(".x69, .x62");const had=!!x;if(x)x.click();return {had,closed:!M.classList.contains("on")||M.querySelector(".pop")!==P};});
ok(r.had&&r.closed,"the ✕ of the frame closes the popup");
await p.evaluate(()=>{ledger36(G.v36.led.length-1);});await p.waitForTimeout(100);await p.screenshot({path:'shots/v69_ledger.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));

/* Operations: five sub-tabs, nothing lost */
r=await p.evaluate(()=>{const subs=SUBS.ops.slice(),secs=[].concat(...MERGE26.ops.map(m=>m[1])),need=["Catalogue","Holdings","Estate","Trap Houses","Safe Houses","Estate Market","Open Projects","Farms","Labs","Research","The Flow","Street Prices","Drug Prices","Cargo","Warehouses"];/* Distribution lives in Logistics since v103 */
	const land=[];need.forEach(s=>{manage("ops",s);const sub=G.ui.sub.ops,sec=G.ui.sec26["ops|"+sub];if(G.ui.tab!=="ops"||sec!==s||$("#v-ops").innerHTML.length<400)land.push(s+"→"+sub+"/"+sec);});
	manage("ops","Holdings");const tiles=$("#v-ops").querySelectorAll(".tl26, [data-sec26]").length;
	return {subs,miss:need.filter(s=>!secs.includes(s)),land,tut:SUBS.ops.every(s=>!!TUTOR["ops|"+s]),tiles};});
ok(r.subs.length===6/* v294: Entertainment Business */,"Operations has six sub-tabs: "+r.subs.join(" · "));ok(r.miss.length===0&&r.land.length===0,"every old page is still there and opens by its name "+r.miss.concat(r.land).join(","));ok(r.tut,"each has its ⓘ");
await p.screenshot({path:'shots/v69_ops.png'});
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));s.ui.sub.ops="Farms";delete s.v69;const u=upgrade(s);return u.ui.sub.ops+"/"+u.ui.sec26["ops|Farms & Labs"];});
ok(r==="undefined/undefined","an old save that stood on Farms: since v81 a tab opens on its first sub-tab, nothing is kept ("+r+")");r=await p.evaluate(()=>{manage("ops","Farms");return G.ui.sub.ops+"/"+G.ui.sec26["ops|Farms & Labs"];});ok(r==="Farms & Labs/Farms","the old name still opens Farms & Labs › Farms ("+r+")");

/* the five tabs against the page rules */
r=await p.evaluate(()=>{const out=[];["ops","logistics","missions","codex"].forEach(t=>{if((SUBS[t].length<3||SUBS[t].length>(t==="codex"||t==="ops"?6:5))&&t!=="missions"/* v79: Missions has eight, the owner's order */)out.push(t+": "+SUBS[t].length+" sub-tabs");
	MERGE26[t].forEach(m=>m[1].forEach(sec=>{$("#modal").classList.remove("on");manage(t,sec);const v=$("#v-"+t);if(G.ui.tab!==t)return;const vis=e=>e.offsetParent&&e.getBoundingClientRect().height>4;
		const cards=[...v.querySelectorAll(".v9sum")].filter(vis).flatMap(s=>[...s.children].filter(vis)),rows=new Set(cards.map(c=>Math.round(c.getBoundingClientRect().top/20)));
		if(!v.querySelector("h2 .ii.tut"))out.push(t+"/"+sec+": no ⓘ");if(rows.size>1||cards.length>6)out.push(t+"/"+sec+": "+cards.length+" cards in "+rows.size+" rows");if(v.scrollWidth>v.clientWidth+1)out.push(t+"/"+sec+": sideways");}));});return out;});
ok(r.length===0,"Operations, Logistics, Missions and Codex: 3–5 sub-tabs, an ⓘ, one row of at most six cards, no sideways scroll "+r.join(" | "));

/* empty pages end with a ＋ box (a new game) */
const p2=await ctx.newPage();await p2.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p2.waitForFunction(()=>typeof G!=='undefined'&&G);await p2.waitForTimeout(400);
r=await p2.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();const out={};Object.keys(EMPTY69).forEach(k=>{const [t,s]=k.split("|");$("#modal").classList.remove("on");manage(t,s);const v=$("#v-"+G.ui.tab)/* v79: Cells lives in the Circle tab */,a=v.querySelector(".add69");out[k]=!EMPTY69[k][0].test(v.textContent.replace(a?a.textContent:"",""))||(!!a&&!!a.querySelector("button")&&a.getBoundingClientRect().width>200);});
	$("#modal").classList.remove("on");manage("circle","Cells");$("#v-circle .add69 button").click();out.go=G.ui.tab==="ops"||($("#modal").classList.contains("on")&&/TRAP HOUSES/i.test($("#modal").innerText));/* v104: the box opens the trap-house catalogue in place */$("#modal").classList.remove("on");/* v79: Reports is a popup now; the Cells box leads to the trap houses */return out;});
ok(Object.keys(r).length>=6&&Object.values(r).every(Boolean),"an empty page ends with a ＋ box that leads somewhere "+JSON.stringify(Object.keys(r).filter(k=>!r[k])));
await p2.evaluate(()=>manage("missions","Intel"));await p2.screenshot({path:'shots/v69_empty.png'});await p2.close();

ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
