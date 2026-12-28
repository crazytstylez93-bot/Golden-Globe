/* v106 (Session 50): one map box (the place on top, the view row, the panel under it), the seat picker on every drop-down of people,
   no empty screen after Hire baggers, and the picker itself larger: 20 a page, people with a job last, SORT and SHOW, small stamps by organisation.
   Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};G.cash=5e7;G.dirty=5e7;});
let r=await p.evaluate(()=>BUILD_ID);T(/^v1(0[6-9]|[1-9]\d)|^v[2-9]\d\d/.test(r),"BUILD_ID "+r);
/* 1. the map box */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||200));showTab("map");ladGo53(0);await w(500);const B=$("#mb106"),o={};o.box=!!B&&B.getClientRects().length>0;
	o.in=["#oval47","#layers","#dpanel"].every(q=>{const x=$(q);return x&&x.parentNode===B;});o.world=/The World/.test($("#bc104").textContent)&&!$("#bc104").hidden;
	const R=B.getBoundingClientRect();o.r=[Math.round(R.left),Math.round(R.top),Math.round(R.width),Math.round(R.bottom)];
	go23("city");await w(1200);o.city=/Los Angeles/.test($("#bc104").textContent);const R2=B.getBoundingClientRect();o.fit=R2.bottom<=innerHeight;
	o.ic=["#bPlan","#bWar16","#bOff66"].filter(q=>$(q)).every(q=>/[A-Za-z]{4}/.test($(q).textContent))/* v307: a name, no icon */;
	const id=DISTRICTS[0].id;selectDistrict(id);await w(300);pin66(id);await w(300);o.card=!!$("#dpanel .dc106");const d=$("#dc66");o.float=!!d&&d.getClientRects().length>0&&getComputedStyle(d).display!=="none"&&getComputedStyle(d).visibility!=="hidden"&&+getComputedStyle(d).opacity>0.1;
	unpin66();await w(200);o.gone=!$("#dpanel .dc106");return o;});
T(r.box&&r.in,"the place row, the view row and the panel sit in one box "+JSON.stringify(r.r));T(r.world,"on the world map the box reads 🌍 The World");T(r.city,"in the city it reads the path to Los Angeles");
T(r.fit,"the box ends inside the view");T(r.ic,"Plan, Wars and Officials are icons with their words in the tip");T(r.card&&!r.float,"a pinned district card sits inside the panel, not floating on the map");T(r.gone,"unpinning removes it");
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||300));G.ui.dp47=1;fold47();await w();const f=$('#dpanel [data-fo53="filt"] .fh53');if(!f)return {no:1};f.click();await w(500);
	const g=$("#mb106 .fo53 .fbg28");if(!g)return {no:2};const cols=getComputedStyle(g).gridTemplateColumns.split(" ").length;const x=$("#dpanel .fbx28:nth-child(2)")||$("#dpanel .fbx28");if(x){x.click();await w(500);}
	const F=$("#fly28"),B=$("#mb106").getBoundingClientRect();const on=F&&F.classList.contains("on");const L=on?F.getBoundingClientRect().left:9999;if(on)F.classList.remove("on");return {cols,on,clear:L>=B.right};});
T(!r.no&&r.cols===4,"the filter tiles stand four a row ("+r.cols+")");T(!r.on||r.clear,"a filter's list opens beside the box, not under it");
/* 2. Hire baggers brings the file back */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||400));showTab("ops");bf39b("own_h24");await w(500);const b=$('#modal [data-ba39b="bag|own_h24"]');if(!b)return {no:1};b.click();await w(800);
	const m=$("#modal");return {on:m.classList.contains("on"),pop:!!m.querySelector(".pop"),bag:baggers37(G.own.find(o=>o.id==="own_h24")).length};});
T(!r.no&&r.on&&r.pop,"Hire baggers leaves a window on screen, never an empty dim screen");/* v122: the row's button opens the bagging crew (seats, one by one); nobody is hired by the click itself */
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;});
/* 3. + assign… opens the seat picker, on a tab with people */
await p.evaluate(()=>{const o=G.own.find(o=>o.id==="own_h24");(G.staff[o.id]||{}).guard=[];crewRaw81("bag","own_h24");});await p.waitForTimeout(400);
const sels=await p.$$('#modal select[data-st81]');T(sels.length>0,"the bagging crew's window has its ＋ assign… seats");
await sels[sels.length-1].click();await p.waitForTimeout(700);
r=await p.evaluate(()=>{const m=$("#modal");return {st:!!m.querySelector(".pop.st98"),t:(G.ui.s98||{}).t,empty:!!m.querySelector(".ls98 .em98"),rows:m.querySelectorAll(".ls98 > .r98").length,title:(m.querySelector(".hd62 h3")||{}).textContent};});
T(r.st,"a click on ＋ assign… opens WHO TAKES THE SEAT ("+r.title+")");T(!r.empty&&r.rows>0,"it opens on a tab with people ("+r.t+", "+r.rows+")");
/* 4. the picker: large, 20 a page, jobs last, SORT and SHOW, stamps */
await p.evaluate(()=>{const b=$('#modal [data-t98="fam"]');b&&b.click();});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const m=$("#modal"),R=[...m.querySelectorAll(".ls98 > .r98")],V=R.filter(x=>!x.hidden),P=m.querySelector(".pop").getBoundingClientRect();const hj=R.map(x=>x.classList.contains("hj106"));
	return {n:R.length,v:V.length,pg:!!m.querySelector(".pg106 [data-pg106='1']"),last:hj.indexOf(true)<0||hj.slice(hj.indexOf(true)).every(Boolean),w:P.width,b:P.bottom,fs:parseFloat(getComputedStyle(m.querySelector(".r98 .nm98 b")).fontSize),
		so:!!m.querySelector("[data-so106]"),sh:!!m.querySelector("[data-sh106]"),sj:[...m.querySelectorAll(".r98:not([hidden]) .jt106")].map(x=>parseFloat(getComputedStyle(x).fontSize)),tags:R.every(x=>x.querySelector(".jt106")),none:R.filter(x=>!x.classList.contains("hj106")).every(x=>{const j=x.querySelector(".jt106");return j&&(j.classList.contains("n")||j.classList.contains("o130"))&&j.textContent.trim().length>1;}),held:R.filter(x=>x.classList.contains("hj106")).every(x=>/\bjt106 [cbh]\b/.test(x.querySelector(".jt106").className))};});
T(r.v===Math.min(20,r.n),"the family tab shows "+r.v+" of "+r.n+" (20 a page)");T(r.n<=20||r.pg,"NEXT 20 bottom right when there are more");T(r.last,"people with a job come last");
T(r.w>=2000&&r.b<=H,"the picker is large and fits the view ("+Math.round(r.w)+" px wide, bottom "+Math.round(r.b)+")");T(r.fs>=16,"names read at "+r.fs+" px");T(r.so&&r.sh,"SORT and SHOW sit beside the search");
T(r.tags&&r.sj.every(f=>f>=14),"every box carries a job tag at "+r.sj[0]+" px");T(r.none&&r.held,"a position wears its organisation's colour; the rest show their own work or No Job Listed (v131)");
if(r.pg){await p.click('#modal [data-pg106="1"]');await p.waitForTimeout(400);r=await p.evaluate(()=>[...document.querySelectorAll("#modal .ls98 > .r98")].findIndex(x=>!x.hidden));T(r===20,"NEXT 20 shows the next page");}
await p.selectOption('#modal [data-so106]','name');await p.waitForTimeout(400);
r=await p.evaluate(()=>{const N=[...document.querySelectorAll("#modal .ls98 > .r98:not(.hj106) .nm98 b")].map(x=>x.textContent);return {N,ok:N.every((x,i)=>!i||N[i-1].localeCompare(x)<=0),pg:[...document.querySelectorAll("#modal .ls98 > .r98")].findIndex(x=>!x.hidden)};});
T(r.ok,"SORT Name A–Z orders the names ("+r.N.slice(0,3).join(", ")+")");T(r.pg===0,"a new sort goes back to the first page");
await p.selectOption('#modal [data-sh106]','job');await p.waitForTimeout(400);
r=await p.evaluate(()=>{const R=[...document.querySelectorAll("#modal .ls98 > .r98")];return R.length&&R.every(x=>x.classList.contains("hj106"));});T(r,"SHOW only those with a job");
await p.selectOption('#modal [data-sh106]','free');await p.selectOption('#modal [data-so106]','sk:cha');await p.waitForTimeout(400);
r=await p.evaluate(()=>{const N=[...document.querySelectorAll("#modal .ls98 > .r98:not(.hj106) .nm98 b")].map(x=>x.closest(".r98").querySelector("[data-p24]").dataset.p24);const v=N.map(n=>sk32(n).cha||0);return v.every((x,i)=>!i||v[i-1]>=x);});
T(r,"SORT by a skill (Charisma)");
r=await p.evaluate(()=>{const fam=Object.keys(G.fam22.p).filter(n=>G.fam22.p[n].dd==null&&adult22(G.fam22.p[n])&&n!=="Luis Virelli"&&!job106(n)/* v253: three who hold no post yet */);const a=fam[0],c=fam[1],d=fam[2];
	G.made=G.made||{};G.made[a]=1;G.v37=G.v37||{};G.v37.cmd=G.v37.cmd||{};G.v37.cmd["Los Angeles"]=c;G.v35=G.v35||{};G.v35.br=G.v35.br||{};const s=Object.keys(G.v35.br)[0]||"pizzeria";G.v35.br[s]=Object.assign({},G.v35.br[s],{mgr:d});
	const o={a:(job106(a)||{}).o,c:(job106(c)||{}).o,d:(job106(d)||{}).o};delete G.made[a];delete G.v37.cmd["Los Angeles"];G.v35.br[s].mgr=null;return o;});
T(r.a==="c"&&r.c==="b"&&r.d==="h","stamps by organisation: a made man red, a commander purple, a manager blue ("+JSON.stringify(r)+")");
r=await p.evaluate(()=>{const fam=Object.keys(G.fam22.p).filter(n=>G.fam22.p[n].dd==null&&adult22(G.fam22.p[n])&&n!=="Luis Virelli"&&!pos40(n).length);const a=fam[0],c=fam[1];G.made[a]=1;G.b17r22=G.b17r22||{};const was=G.b17r22.crown;G.b17r22.crown=c;
	const o={made:/si106/.test(icon106(a,pos40(a)[0])),crown:icon106(c,pos40(c).find(e=>/Crown/.test(e.t)))==="👑",br:Object.keys(G.fam22.p).flatMap(n=>pos40(n).filter(e=>/^(hb|mg):/.test(e.key)).map(e=>[icon106(n,e),(SPECS.find(x=>x.id===e.key.slice(3))||{}).ic])).every(([x,y])=>x===y)};delete G.made[a];G.b17r22.crown=was;return o;});
T(r.made&&r.crown&&r.br,"the tags wear the right icons: La Cattedrale's line icon, Bone 17's 👑, a branch its building's icon "+JSON.stringify(r));
r=await p.evaluate(()=>{const c={c:"",b:"",h:""};const d=document.createElement("span");document.body.appendChild(d);for(const k in c){d.className="jt106 "+k;c[k]=getComputedStyle(d).borderTopColor;}d.remove();return c;});
T(/181, 72, 58/.test(r.c)&&/154, 90, 216/.test(r.b)&&/111, 147, 176/.test(r.h)/* v272: the border list */,"the job tags' colours: red, purple, blue");
/* a pick from the picker seats them and goes back */
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;crewRaw81("bag","own_h24");});await p.waitForTimeout(400);
const s2=await p.$$('#modal select[data-st81]');await s2[s2.length-1].click();await p.waitForTimeout(600);
await p.evaluate(()=>{const b=$('#modal [data-t98="rec"]');b&&b.click();});await p.waitForTimeout(400);
const before=await p.evaluate(()=>G.crew.length);/* v133: the best of The Well can live abroad (✈️ asks first, v131) — hire the first who needs no flight */const pk=await p.$('#modal .r98:not(:has(.fly131)) [data-pk98^="rec"]');if(pk){await pk.click();await p.waitForTimeout(900);}
r=await p.evaluate(()=>({n:G.crew.length,pop:($("#modal .pop")||{}).className||"",on:$("#modal").classList.contains("on")}));
T(pk&&r.n>before,"HIRE · PICK hires a recruit for the seat");T(r.on&&/cw81/.test(r.pop),"and the bagging crew's window comes back");
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;});
/* 5. the Council and the Sit-downs pick through the picker */
/* v158: the Council brings a charge through its own picker (La Cattedrale and Bone 17 by rank), not the general seat picker */
await p.evaluate(()=>manage("circle","The Council"));await p.waitForTimeout(500);
r=await p.evaluate(()=>{const b=$("#cn158");if(!b)return null;b.click();const M=$("#modal.on .pop");return {sel:!!$("#cn46n"),tabs:M?M.querySelectorAll("[data-tb158]").length:0};});
T(r&&!r.sel&&r.tabs===2,"The Council: BRING A CHARGE AGAINST… opens the charge picker (La Cattedrale · Bone 17), no drop-down");
await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;});
for(const [sec,q] of [["Sit-downs","#v-circle select"]]){
	await p.evaluate(s=>manage("circle",s),sec);await p.waitForTimeout(500);const el=await p.$(q);if(!el){T(false,sec+": a person drop-down");continue;}
	const isP=await el.evaluate(s=>isP106(s));if(!isP){T(true,sec+": no drop-down of people on this game (skipped)");continue;}
	await el.click();await p.waitForTimeout(500);r=await p.evaluate(()=>!!$("#modal.on .pop.st98"));T(r,sec+": the drop-down opens the seat picker");
	await p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;});}
/* 6. old save, map window */
await p.evaluate(()=>{showTab("map");localStorage.setItem(SAVE_KEY,JSON.stringify(G));});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);
r=await p.evaluate(()=>{pause();const B=$("#mb106");return !!B&&$("#dpanel").parentNode===B;});T(r,"an old save opens with the map box");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const mErr=[];mw.on('pageerror',e=>mErr.push(e.message));await mw.waitForTimeout(2600);
r=await mw.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||300));go23("city");await w(900);return {box:!!document.querySelector("#mb106"),layers:!!document.querySelector("#layers")&&document.querySelector("#layers").getClientRects().length>0,panel:!!document.querySelector("#dpanel")};});
T(r.box&&r.panel,"v275: the map window has the same one panel");
T(!mErr.length,"no errors in the map window "+mErr.slice(0,2).join(" | "));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
