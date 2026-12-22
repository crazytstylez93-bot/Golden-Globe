// v199 (Session 114): less text.
// 1. Recruiting shows four tiles (Recruit · By Job · Muscle · Experts); the sections of the open tile are chips, the head among them.
// 2. every one of the eleven sections still opens (manage and chip), lights its tile and its chip, fits the view, without page errors.
// 3. a chip pressed twice stays; The List pressed twice still goes back to Recruit (the older chips keep their way).
// 4. Goals: locked ladders that wait for the same thing fold into one card with one lock line and one HOW; open ladders keep their cards;
//    when the lock opens the ladders come back one by one; the lock names a page that exists.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});
const shut=()=>p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');document.querySelectorAll('#rc112,#mo182').forEach(e=>e.remove());});
const row=()=>p.evaluate(()=>{const v=document.querySelector('#v-crew'),q=s=>[...v.querySelectorAll(s)];
	return {tiles:q('.tg26 button[data-sec26]').map(x=>x.querySelector('b').textContent.trim()),lit:q('.tg26 button[data-sec26].on').map(x=>x.dataset.sec26),
		chips:q('.tg26 [data-sw103]').map(x=>x.dataset.sw103.split('|')[2]),chipOn:q('.tg26 [data-sw103].on').map(x=>x.dataset.sw103.split('|')[2]),
		cnt:q('.tg26 button[data-sec26] .tv26').filter(x=>x.offsetWidth>0).length,lab:q('.gl103').length,fit:v.scrollHeight<=v.clientHeight+1,sec:(G.ui.sec26||{})['crew|Recruiting'],
		chipH:q('.tg26 [data-sw103]').map(x=>Math.round(x.getBoundingClientRect().height)),oneLine:new Set(q('.tg26 > button, .tg26 [data-sw103]').map(x=>Math.round(x.getBoundingClientRect().top/12))).size}});
let r;
/* 1 + 2 */
const SEC=[["Recruit","Recruit",["The List","Prison List"]],["The List","Recruit",["The List","Prison List"]],["Prison List","Recruit",["The List","Prison List"]],["By Job","By Job",[]],
	["Affiliates","Affiliates",["Affiliates","Gang Crews"]],["Gang Crews","Affiliates",["Affiliates","Gang Crews"]],
	["Lawyers","Lawyers",["Lawyers","Specialists","Professionals","Poaching"]],["Specialists","Lawyers",["Lawyers","Specialists","Professionals","Poaching"]],
	["Professionals","Lawyers",["Lawyers","Specialists","Professionals","Poaching"]],["Poaching","Lawyers",["Lawyers","Specialists","Professionals","Poaching"]]];
for(const [s,head,chips] of SEC){await shut();await p.evaluate(s=>manage('crew',s),s);await p.waitForTimeout(500);r=await row();
	T(r.tiles.join('|')==="Recruit|By Job|Muscle|Experts","four tiles on "+s+" ("+r.tiles.join('|')+")");
	T(r.lit.length===1&&r.lit[0]===head,s+" lights "+head+" ("+r.lit+")");T(r.chips.join('|')===chips.join('|'),s+" shows its chips ("+r.chips.join('|')+")");
	T(s===head&&!chips.includes(s)?r.chipOn.length===0:r.chipOn.join()===s,s+" lights its chip ("+r.chipOn+")");T(r.sec===s,s+" is the open section ("+r.sec+")");
	T(r.fit,s+" fits the view");T(r.lab===0,"no group label is left on "+s);T(r.oneLine===1,"tiles and chips stand on one line on "+s+" ("+r.oneLine+")");}
r=await row();T(r.chipH.every(h=>h>=20),"a chip is 20 px high or more ("+r.chipH+")");
await p.evaluate(()=>manage('crew','Affiliates'));await p.waitForTimeout(400);r=await row();T(r.cnt===0,"no tile of the row shows a count of one section alone ("+r.cnt+" counts)");
r=await p.evaluate(()=>MERGE26.crew.find(m=>m[0]==="Recruiting")[1].length);T(r===11,"all eleven sections are still there ("+r+")");
r=await p.evaluate(()=>/Four doors/.test(TUTOR["crew|Recruiting"])&&/Muscle/.test(TUTOR["crew|Recruiting"]));T(r,"the tutorial names the four doors");
/* 3 */
await shut();await p.evaluate(()=>manage('crew','Lawyers'));await p.waitForTimeout(400);
for(const s of ["Specialists","Professionals","Poaching","Lawyers"]){await p.click('#v-crew [data-sw103$="|'+s+'"]');await p.waitForTimeout(450);r=await row();T(r.sec===s&&r.chipOn.join()===s,"the chip opens "+s+" ("+r.sec+")");}
await p.click('#v-crew [data-sw103$="|Specialists"]');await p.waitForTimeout(400);await p.click('#v-crew [data-sw103$="|Specialists"]');await p.waitForTimeout(400);r=await row();
T(r.sec==="Specialists","a chip pressed twice stays ("+r.sec+")");
await p.click('#v-crew button[data-sec26="Affiliates"]');await p.waitForTimeout(450);r=await row();T(r.sec==="Affiliates"&&r.chips.length===2,"the Muscle tile opens Affiliates ("+r.sec+")");
await p.click('#v-crew [data-sw103$="|Gang Crews"]');await p.waitForTimeout(450);r=await row();T(r.sec==="Gang Crews","the chip opens Gang Crews");
await p.click('#v-crew button[data-sec26="Recruit"]');await p.waitForTimeout(450);await p.click('#v-crew [data-sw103$="|The List"]');await p.waitForTimeout(450);r=await row();T(r.sec==="The List","The List opens from its chip");
await p.click('#v-crew [data-sw103$="|The List"]');await p.waitForTimeout(450);r=await row();T(r.sec==="Recruit","The List pressed twice goes back to Recruit ("+r.sec+")");
/* 4 */
await shut();await p.evaluate(()=>manage('missions','Goals'));await p.waitForTimeout(700);
const goals=()=>p.evaluate(()=>{const v=document.querySelector('#v-missions'),q=s=>[...v.querySelectorAll(s)],L=GOAL27.filter(g=>g.cat==="fronts"),lk=L.filter(g=>g.req&&!g.req());
	return {cards:q('.gl27').length,fold:q('.fd199').length,n:q('.fd199').map(x=>+x.dataset.fd199).reduce((a,c)=>a+c,0),lk:lk.length,open:L.length-lk.length,locks:new Set(lk.map(g=>g.lock)).size,
		how:q('.fd199 [data-how107]').length,words:v.innerText.split(/\s+/).length,fit:v.scrollHeight<=v.clientHeight+1,small:q('.fd199 *').filter(x=>x.children.length===0&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)<12).length,
		names:q('.fd199 .glh27 b').map(x=>x.textContent),claim:q('[data-cl27]').length,noRw:q('.rw27').filter(x=>/Reward:\s*$/.test(x.textContent)).length,ready:L.filter(gReady27).length}});
r=await goals();
T(r.lk>=8&&r.fold===r.locks&&r.n===r.lk,"every locked front ladder stands in a folded card: "+r.lk+" ladders in "+r.fold+" cards");
T(r.cards===r.open+r.fold,"open ladders keep their own card ("+r.cards+" cards = "+r.open+" open + "+r.fold+" folded)");
T(r.how===r.fold,"each folded card has one HOW ("+r.how+")");T(r.words<500,"the page reads "+r.words+" words (was about 940)");T(r.fit,"Goals fits the view");T(r.small===0,"no text under 12 px in a folded card");
T(r.names.every(n=>n&&!/\{x\}|:/.test(n)),"a folded card carries the branch's name ("+r.names.slice(0,2).join(", ")+")");T(r.noRw===0,"no card says Reward: with nothing behind it");T(r.claim===r.ready,"a ladder ready to claim keeps its button ("+r.claim+")");
const sub=await p.evaluate(()=>{const g=GOAL27.find(g=>g.req&&!g.req()),m=g.lock.match(/\((\w+) › ([^›]+) › ([^)]+)\)/);return {lock:g.lock,subs:SUBS.ops,sec:m&&m[2].trim(),pg:m&&m[3].trim(),has:!!m&&MERGE26.ops.some(x=>x[0]===m[2].trim()&&x[1].includes(m[3].trim()))}});
T(sub.has,"the lock names a page that exists ("+sub.lock+")");
await p.click('#v-missions .fd199 [data-how107]');await p.waitForTimeout(500);r=await p.evaluate(()=>document.querySelector('#modal').classList.contains('on')&&/HERE IS HOW/i.test(document.querySelector('#modal').innerText));
T(r,"HOW answers on a folded card");await shut();
/* the lock opens: the ladders come back one by one */
r=await p.evaluate(()=>{const L=GOAL27.filter(g=>g.cat==="fronts"),g=L.find(g=>g.req&&!g.req()),same=L.filter(x=>x.lock===g.lock),keep=same.map(x=>x.req);same.forEach(x=>x.req=()=>true);
	const d=document.createElement('div');d.innerHTML=fold199(L);const o={fold:d.querySelectorAll('.fd199').length,cards:d.querySelectorAll('.gl27').length,n:L.length,lk:L.filter(x=>x.req&&!x.req()).length,locks:new Set(L.filter(x=>x.req&&!x.req()).map(x=>x.lock)).size};
	same.forEach((x,i)=>x.req=keep[i]);
	/* one locked ladder alone is not folded */
	const one=fold199([g]);o.one=/fd199/.test(one);o.oneLk=/starts with/.test(one);o.none=fold199([]);return o;});
T(r.fold===r.locks&&r.cards===r.n-r.lk+r.locks,"an opened branch shows its ladders again ("+r.cards+" cards, "+r.fold+" folded)");T(!r.one&&r.oneLk&&r.none==="","one locked ladder alone keeps its own card; an empty list draws nothing");
/* the other groups (no locks) are untouched */
r=await p.evaluate(()=>Object.keys(GC27).filter(c=>c!=="fronts").every(c=>{const L=GOAL27.filter(g=>g.cat===c);return fold199(L)===L.map(goalBox27).join("")}));T(r,"groups without a shared lock draw as before");
r=await p.evaluate(()=>BUILD_ID);T(/^v(199|[2-9]\d\d)/.test(r),"the build says v199 or later ("+r+")");
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v199: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
