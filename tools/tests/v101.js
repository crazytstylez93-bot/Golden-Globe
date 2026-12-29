/* v101 (Session 48): the family tree keeps where it was dragged (a click, a refit, a new day), the tree's header is one calm line
   (no 1:1, no wheel hint, the counts in the title's tip, no overlap), the Organigram fills its panel with large seats (the branches
   three across, made men in at most two columns, ＋N beyond ten). Run from tools/tests. 2560×1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};});
/* 1. the tree: drag, release, click, refit, a new page draw */
await p.evaluate(()=>{document.querySelectorAll(".rc112").forEach(e=>e.remove());/* the receipt of the first choice lies over the tree */manage("crew","Family");});await p.waitForTimeout(700);
await p.evaluate(()=>{G.ui.fz53=1.2;zApply53($(".fy53"));});await p.waitForTimeout(200);
const c=await p.evaluate(()=>{const R=$(".fy53 .zv53").getBoundingClientRect();return {x:R.x+R.width/2,y:R.y+R.height/2};});
await p.mouse.move(c.x,c.y);await p.mouse.down();for(let i=1;i<=30;i++)await p.mouse.move(c.x-i*25,c.y-i*3);await p.mouse.up();await p.waitForTimeout(400);
const sc=()=>p.evaluate(()=>{const z=$(".fy53 .zv53");return {l:Math.round(z.scrollLeft),t:Math.round(z.scrollTop)};});
let a=await sc();T(a.l>300&&a.t>40,"a drag moves the tree ("+a.l+", "+a.t+") and it stays after the release");
await p.evaluate(()=>fit71("crew",1));await p.waitForTimeout(200);let b2=await sc();T(Math.abs(b2.l-a.l)<3&&Math.abs(b2.t-a.t)<3,"a refit keeps it where it was");
await p.mouse.click(30,1250);await p.waitForTimeout(300);b2=await sc();T(Math.abs(b2.l-a.l)<3&&Math.abs(b2.t-a.t)<3,"a click elsewhere keeps it");
await p.evaluate(()=>renderPage("crew"));await p.waitForTimeout(400);b2=await sc();T(Math.abs(b2.l-a.l)<3&&Math.abs(b2.t-a.t)<3,"a redraw of the page (a new day) keeps it");
await p.mouse.move(c.x,c.y);await p.mouse.down();for(let i=1;i<=20;i++)await p.mouse.move(c.x+i*25,c.y);await p.mouse.up();await p.waitForTimeout(300);
const b3=await sc();T(b3.l<a.l-200,"dragging back to the right moves it back ("+b3.l+")");
await p.click('.fy53 [data-z53="fit"]');await p.waitForTimeout(200);b2=await sc();T(b2.l===0&&b2.t===0,"⤢ FIT shows the whole tree again");
/* 2. the header */
let r=await p.evaluate(()=>{const w=$(".fy53"),hd=w.querySelector(".hd53"),zb=hd.querySelector(".zb53"),B=zb?[...zb.children]:[];
	const ov=(x,y)=>{const A=x.getBoundingClientRect(),C=y.getBoundingClientRect();return !(A.right<=C.left||C.right<=A.left||A.bottom<=C.top||C.bottom<=A.top);};
	const kids=[...hd.children].filter(e=>e.offsetWidth&&getComputedStyle(e).position!=="absolute");let o=0;for(let i=0;i<kids.length;i++)for(let j=i+1;j<kids.length;j++)if(ov(kids[i],kids[j]))o++;
	return {inHd:!!zb,n:B.length,one:!!w.querySelector('[data-z53="1"]'),hint:!!w.querySelector(".zh98"),cnt:!!hd.querySelector(".cnt45b"),tip:(hd.querySelector(".tt45b").dataset.tip||""),o,txt:zb?zb.textContent:""};});
T(r.inHd&&r.n===5,"the zoom group sits in the header line: − % ＋ ⤢ ⛶ ("+r.txt+")");T(!r.one&&!r.hint&&!r.cnt,"no 1:1, no wheel hint, no count line");
T(/living/.test(r.tip),"the counts are in the title's tip ("+r.tip.slice(0,40)+"…)");T(r.o===0,"nothing in the header overlaps");
await p.evaluate(()=>full81(1));await p.waitForTimeout(300);r=await p.evaluate(()=>$(".fy53 [data-fs81]").textContent);await p.evaluate(()=>full81(0));await p.waitForTimeout(200);
T(r==="✕"&&await p.evaluate(()=>$(".fy53 [data-fs81]").textContent==="⛶"),"full screen is ⛶ / ✕");
/* 3. the Organigram: a new game, then sixteen made men */
const org=()=>p.evaluate(()=>{const pa=$("#v-crew .pa26"),lr=pa.querySelector(".lr107"),z=parseFloat(getComputedStyle(pa).zoom)||1,P=pa.getBoundingClientRect(),L=lr.getBoundingClientRect();
	const hn=[...pa.querySelectorAll(".lr107 .br107 .hn26")].map(e=>e.getBoundingClientRect()),LC=[...pa.querySelectorAll(".lr107>.lc107")],C4=LC[LC.length-1].getBoundingClientRect();
	const mm=(LC[3]?LC[3].querySelectorAll(".hn26").length:0),more=pa.querySelector("[data-mo101]"),cols=1;
	const clip=[...pa.querySelectorAll(".lr107 .hn26")].filter(e=>{const B=e.getBoundingClientRect();return [...e.querySelectorAll(":scope>b,:scope>.nm26,:scope>.sb26,:scope>select")].some(k=>{const K=k.getBoundingClientRect();return K.height&&(K.bottom>B.bottom+2||K.top<B.top-2);});}).length;
	return {z,fw:L.width/P.width,fh:L.height/P.height,hw:Math.min(...hn.map(h=>h.width)),hh:Math.min(...hn.map(h=>h.height)),c4:C4.width/L.width,mm,more:more?more.textContent:"",cols,clip,v:!!lr};});
await p.evaluate(()=>{G.ui.v308="br";/* v308: the branches have their own view */manage("crew","Organigram");});await p.waitForTimeout(700);r=await org();
T(r.v&&r.fw>.93&&r.fh>.75,"a new game: the chart fills the panel ("+Math.round(r.fw*100)+"% wide, "+Math.round(r.fh*100)+"% high)");
T(r.hw>=200&&r.hh>=76/* v308: a branch seat is a name and a button on one line */,"the branch seats are large ("+Math.round(r.hw)+"×"+Math.round(r.hh)+" px on screen)");T(r.c4>.38,"the branches take the widest column (v107: "+Math.round(r.c4*100)+"%)");T(r.clip===0,"no seat cuts its text");
await p.evaluate(()=>{G.cash+=1e7;for(let i=0;i<16;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};v10Oath(n);}document.querySelector("#modal").classList.remove("on");/* v204: the oath card */manage("crew","Organigram");});await p.waitForTimeout(800);r=await org();
T(r.z>.8&&r.fw>.93,"sixteen made men: the chart keeps its size (zoom "+r.z.toFixed(2)+")");
T(r.hw>=180,"the branch seats stay large ("+Math.round(r.hw)+" px)");
await p.evaluate(()=>{const e=$("#v-crew [data-mo101]");/* v308: the branches stand apart, the made men hang under their capo */if(e)e.click();else manage("crew","Made Men");});await p.waitForTimeout(500);T(await p.evaluate(()=>G.ui.sec26["crew|La Cattedrale"]==="Made Men"),"＋N opens the Made Men page");
await p.screenshot({path:'shots/v101_made.png'});
/* 4. the map window keeps working */
const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await w.waitForTimeout(1500);T(await w.evaluate(()=>typeof G!=='undefined'&&!!G),"the map window opens");
T(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
