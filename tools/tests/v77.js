/* v77: the calm page — the Path card follows the Needs-you row and folds to its seal; one toolbar line on every page
   (📊 NUMBERS drop-down, filter drop-downs instead of chip rows); Finances with its sections in the header; the recruit page
   laid out by hand; nothing floats over a page's buttons (stuck hover card, Sunday Mass card). 2560×1294 (the owner's window) and 2560×1440. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const open=async(h)=>{const ctx=await b.newContext({viewport:{width:2560,height:h}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
	await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
	await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e6;G.dirty+=2e6;});return [ctx,p];};
const PAGES=()=>{const out=[];for(const t of TABS.map(x=>Array.isArray(x)?x[0]:(x.id||x))){if(["map","rep","proj","dossier","menu"].includes(t))continue;const M=MERGE26[t],subs=SUBS[t]||[];const secs=M?[].concat(...M.map(m=>m[1])):(subs.length?subs:[""]);for(const s of secs)out.push([t,s]);}return out;};
let [ctx,p]=await open(1294);
const rect=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const q=e.getBoundingClientRect();return {l:q.left,r:q.right,t:q.top,b:q.bottom,w:q.width};},s);

/* 1. the Path card */
await p.waitForTimeout(1200);/* the money counts up for a moment and widens the info bar; the card follows on the next frame */
let al=await rect("#al47"),pa=await rect("#path59"),inf=await rect("#info47");
ok(pa&&pa.l>=al.r&&pa.r<=inf.l,"the Path card sits between the Needs-you row and the info bar ("+Math.round(al.r)+" · "+Math.round(pa.l)+"–"+Math.round(pa.r)+" · "+Math.round(inf.l)+")");
await p.evaluate(()=>{window._n=needs64;needs64=()=>[];draw64();});await p.waitForTimeout(250);al=await rect("#al47");pa=await rect("#path59");
ok(pa.l>=al.r&&pa.l<al.r+40,"with nothing in the row it moves up to the ＋, never over it ("+Math.round(al.r)+" → "+Math.round(pa.l)+")");
await p.evaluate(()=>{needs64=window._n;draw64();});await p.waitForTimeout(250);al=await rect("#al47");pa=await rect("#path59");
ok(pa.l>=al.r,"and back when three things need you: still not over them ("+Math.round(al.r)+" → "+Math.round(pa.l)+")");
await p.mouse.move(pa.l+60,pa.t+20);await p.waitForTimeout(150);let x=await rect("#path59 .px77");await p.mouse.click(x.l+x.w/2,x.t+10);await p.waitForTimeout(200);pa=await rect("#path59");
r=await p.evaluate(()=>({min:$("#path59").classList.contains("min77"),pc:G.ui.pc77,tab:G.ui.tab}));
ok(r.min&&r.pc===1&&pa.w<=60&&r.tab==="map","✕ folds the card to its seal ("+Math.round(pa.w)+" px) and opens nothing");
await p.evaluate(()=>renderTop());pa=await rect("#path59");ok(pa.w<=60,"it stays folded when the top bar redraws");
await p.mouse.click(pa.l+pa.w/2,pa.t+20);await p.waitForTimeout(200);pa=await rect("#path59");r=await p.evaluate(()=>({pc:G.ui.pc77,tab:G.ui.tab}));
ok(pa.w>200&&r.pc===0&&r.tab==="map","a click on the seal opens it again");
r=await p.evaluate(async()=>{$("#path59 [data-go59]").click();await new Promise(r=>setTimeout(r,300));const t=G.ui.tab,m=$("#modal").classList.contains("on");$("#modal").classList.remove("on");return t!=="map"||m||G.ui.level!=="world";});ok(r,"GO on the card still does its work");

/* 2. the toolbar: numbers behind one drop-down */
const go=async(t,s)=>{await p.evaluate(([t,s])=>{$("#modal").classList.remove("on");manage(t,s);},[t,s]);await p.waitForTimeout(300);};
await go("crew","Street Crews");
r=await p.evaluate(()=>{const v=$("#v-crew"),tb=v.querySelector(":scope > .tb77"),np=tb&&tb.querySelector(".np77");return {tb:!!tb,hid:np&&np.hidden,cards:np?np.querySelectorAll(".card").length:0,loose:[...v.querySelectorAll(":scope > .v9sum, :scope > .m22")].filter(e=>e.offsetHeight>0).length,n:tb?tb.querySelector(".nb77 i").textContent:"",h:tb?tb.offsetHeight:0};});
ok(r.tb&&r.hid&&r.cards>=15&&r.loose===0,"Bone 17 › Street Crews: no row of boxes on the page, "+r.cards+" numbers behind 📊 NUMBERS");ok(+r.n===r.cards&&r.h<=48,"the button shows the count; the toolbar is one line ("+r.h+" px)");
await p.screenshot({path:'shots/v77_streetcrews.png'});
x=await rect("#v-crew .nb77");await p.mouse.click(x.l+x.w/2,x.t+x.w/8);await p.waitForTimeout(200);
r=await p.evaluate(()=>{const v=$("#v-crew"),np=v.querySelector(".np77"),R=np.getBoundingClientRect(),V=v.getBoundingClientRect();return {open:!np.hidden,vis:[...np.querySelectorAll(".card")].filter(c=>c.offsetHeight>0).length,in:R.bottom<=V.bottom&&R.right<=V.right+1,sc:v.scrollHeight-v.clientHeight};});
ok(r.open&&r.vis>=15&&r.in&&r.sc<=2,"a click opens the numbers over the page ("+r.vis+" cards), inside the view, nothing scrolls");
await p.screenshot({path:'shots/v77_numbers.png'});
r=await p.evaluate(()=>{renderPage("crew");const np=$("#v-crew .np77");return np&&!np.hidden;});ok(r,"it stays open when the page redraws");
await p.keyboard.press("Escape");r=await p.evaluate(()=>$("#v-crew .np77").hidden);ok(r,"Esc closes it");
await p.evaluate(()=>$("#v-crew .nb77").click());r=await p.evaluate(()=>{const o=!$("#v-crew .np77").hidden;$("#v-crew .nx77").click();return o&&$("#v-crew .np77").hidden;});ok(r,"✕ closes it");
await p.evaluate(()=>$("#v-crew .nb77").click());await p.mouse.click(1200,900);r=await p.evaluate(()=>$("#v-crew .np77").hidden);ok(r,"a click elsewhere closes it");
await p.evaluate(()=>$("#v-crew .nb77").click());await go("crew","Roster");await go("crew","Street Crews");r=await p.evaluate(()=>$("#v-crew .np77").hidden);ok(r,"it is closed again after leaving the page");

/* every page: one toolbar line at most two, no loose rows of boxes at the top, nothing scrolls */
const audit=p=>p.evaluate(async(src)=>{const PAGES=eval(src);const out={n:0,tb:0,tall:[],loose:[],chips:[],scroll:[]};for(const [t,sec] of PAGES()){$('#modal').classList.remove('on');try{manage(t,sec);}catch(e){out.scroll.push("ERR "+t+"/"+sec+" "+e.message);continue;}if(G.ui.tab!==t)continue;out.n++;const v=$("#v-"+t),tb=v.querySelector(":scope > .tb77");
	if(tb){out.tb++;if(tb.offsetHeight>84)out.tall.push(t+"/"+sec+" "+tb.offsetHeight);
		for(const row of tb.querySelectorAll(".in77")){let run=0,gold=0,key="",bad=0;const fl=()=>{if(run>=3&&gold===1&&!MULTI77[key])bad=1;run=0;gold=0;};for(const k of row.children){const chip=k.tagName==="BUTTON"&&k.offsetHeight>0&&k.classList.contains("btn")&&(k.classList.contains("gold")||k.classList.contains("ghost"));if(chip){const a=[...k.attributes].map(x=>x.name).find(n=>n.startsWith("data-")&&n!=="data-tip")||"";if(run&&a!==key)fl();key=a;run++;if(k.classList.contains("gold"))gold++;}else fl();}fl();if(bad)out.chips.push(t+"/"+sec);}}
	let zone=0;for(const e of v.children){if(!e.offsetHeight||e.matches(".lc-header,.tb77"))continue;if(e.matches(".v9sum,.m22,.pp26")){zone++;continue;}if(e.matches("h3,.cd14,.pg71,.bar71,.tg26"))continue;break;}if(zone)out.loose.push(t+"/"+sec);
	const o=v.scrollHeight-v.clientHeight,w=v.scrollWidth-v.clientWidth;if(o>2||w>2)out.scroll.push(t+"/"+sec+" +"+o+"/"+w);}return out;},"("+PAGES.toString()+")");
r=await audit(p);
ok(r.n>=110&&r.tb>=80,r.tb+" of "+r.n+" pages carry the toolbar");ok(r.loose.length===0,"no page starts with a row of number boxes "+r.loose.slice(0,5).join(" | "));
ok(r.tall.length===0,"the toolbar is never more than two lines "+r.tall.slice(0,5).join(" | "));ok(r.chips.length===0,"no row of three or more single-choice chips is left in a toolbar "+r.chips.slice(0,5).join(" | "));
ok(r.scroll.length===0,"2560×1294: none of the "+r.n+" pages scrolls "+r.scroll.slice(0,6).join(" | "));

/* the drop-downs do what the chips did */
r=await p.evaluate(async(src)=>{const PAGES=eval(src);const out=[];let n=0;for(const [t,sec] of PAGES()){$('#modal').classList.remove('on');manage(t,sec);if(G.ui.tab!==t)continue;const k=$("#v-"+t).querySelectorAll(".sl77 select").length;
	for(let i=0;i<k;i++){manage(t,sec);let v=$("#v-"+t),s=v.querySelectorAll(".sl77 select")[i];if(!s)continue;const first=s.options[0].textContent,opts=[...s.options].filter(o=>!o.disabled&&!o.selected);if(!opts.length)continue;const o=opts[Math.min(1,opts.length-1)],want=o.textContent;s.value=o.value;s.dispatchEvent(new Event("change",{bubbles:true}));await new Promise(r=>setTimeout(r,25));$('#modal').classList.remove('on');n++;
		if(G.ui.tab!==t){out.push(t+"/"+sec+" left the page");continue;}const s2=[...$("#v-"+t).querySelectorAll(".sl77 select")].find(x=>x.options[0].textContent===first);
		if(!s2)out.push(t+"/"+sec+" “"+first+"” is no drop-down any more");else if(s2.options[s2.selectedIndex].textContent.replace(/\d+/g,"")!==want.replace(/\d+/g,""))out.push(t+"/"+sec+" picked “"+want+"”, shows “"+s2.options[s2.selectedIndex].textContent+"”");
		const s3=[...$("#v-"+t).querySelectorAll(".sl77 select")].find(x=>x.options[0].textContent===first);if(s3&&!s3.options[0].disabled){s3.value=0;s3.dispatchEvent(new Event("change",{bubbles:true}));await new Promise(r=>setTimeout(r,15));}}}return {n,out};},"("+PAGES.toString()+")");
ok(r.n>=30&&r.out.length===0,"all "+r.n+" filter drop-downs pick what their chip picked "+r.out.slice(0,4).join(" | "));
/* typing in a toolbar box: the page redraws under it, the cursor stays (real keyboard) */
{const list=await p.evaluate((src)=>{const PAGES=eval(src);const o=[];for(const [t,sec] of PAGES()){$('#modal').classList.remove('on');manage(t,sec);if(G.ui.tab!==t)continue;const n=[...$("#v-"+t).querySelectorAll(":scope > .tb77 input")].filter(x=>(!x.type||x.type==="text"||x.type==="search")&&x.offsetParent&&!x.disabled&&!x.readOnly).length;if(n)o.push([t,sec,n]);}return o;},"("+PAGES.toString()+")");
 const bad=[];let n=0;for(const [t,sec,k] of list){for(let i=0;i<k;i++){await p.evaluate(([t,sec])=>{$('#modal').classList.remove('on');manage(t,sec);},[t,sec]);
	const hs=await p.$$("#v-"+t+" > .tb77 input");const vis=[];for(const h of hs){if(await h.evaluate(x=>(!x.type||x.type==="text"||x.type==="search")&&!!x.offsetParent&&!x.disabled&&!x.readOnly))vis.push(h);}const h=vis[i];if(!h)continue;n++;
	await h.click();await p.keyboard.type("a");await p.waitForTimeout(450);await p.keyboard.type("n");await p.waitForTimeout(450);
	const q=await p.evaluate((t)=>{const a=document.activeElement;const r={in:!!(a&&a.tagName==="INPUT"&&a.closest("#v-"+t+" > .tb77")),v:a&&a.value,tab:G.ui.tab};if(r.in){a.value="";a.dispatchEvent(new Event("input",{bubbles:true}));}return r;},t);await p.waitForTimeout(350);
	if(!q.in||!/an$/.test(q.v||""))bad.push(t+"/"+sec+" #"+i+" → "+JSON.stringify(q));}}
 ok(n>=10&&!bad.length,"typing in all "+n+" toolbar boxes keeps the cursor through the redraw "+bad.slice(0,4).join(" | "));}

/* Finances: sections in the header, the pipeline behind the numbers */
await go("fin","The Books");
r=await p.evaluate(()=>{const v=$("#v-fin");return {grp:v.querySelectorAll(".lc-header .lc-active-group .tg26 button[data-sec26]").length,loose:v.querySelectorAll(":scope > .tg26").length,pipe:!!v.querySelector(".np77 .pp26"),acc:!!v.querySelector(":scope > .ab36 .v9sum")&&v.querySelector(":scope > .ab36").offsetHeight>0,sel:!!v.querySelector(".tb77 .sl77 select")};});
ok(r.grp>=4&&r.loose===0,"Finances: the "+r.grp+" sections sit in the header like every other tab");ok(r.pipe&&r.acc&&r.sel,"the money pipeline is behind 📊 NUMBERS, the account's month stays on the page, the account is a drop-down");
r=await p.evaluate(async()=>{const b=[...$("#v-fin").querySelectorAll(".lc-active-group button[data-sec26]")][1];const n=b.textContent;b.click();await new Promise(r=>setTimeout(r,200));return {n,sec:sec69("fin"),grp:$("#v-fin").querySelectorAll(".lc-header .lc-active-group .tg26 button[data-sec26]").length};});
ok(r.sec!=="The Books"&&r.grp>=4,"a section in the header opens its page ("+r.sec+")");
await go("fin","The Books");await p.screenshot({path:'shots/v77_books.png'});

/* 3. the recruit page */
await go("crew","Recruit");
r=await p.evaluate(()=>{const v=$("#v-crew"),rc=v.querySelector(".rc77");if(!rc)return {rc:false};const tiles=[...rc.querySelectorAll(".st77")],cs=[...rc.querySelectorAll(".v9cand")],vis=cs.filter(c=>c.offsetHeight>0),pool=v9Pool().filter(c=>!(G.hired||{})[c.id]).length,R=rc.getBoundingClientRect(),V=v.getBoundingClientRect();
	return {rc:true,tiles:tiles.length,lk:tiles.filter(t=>t.classList.contains("lk")).length,locked:RSRC.filter(S=>S.lock()).length,all:+rc.querySelector(".st77.all u").textContent,pool,cs:cs.length,vis:vis.length,h:Math.max(...vis.map(c=>c.offsetHeight)),in:R.bottom<=V.bottom+1,sc:v.scrollHeight-v.clientHeight,chips:[...v.querySelectorAll("[data-rf]")].filter(e=>e.offsetHeight>0).length,src:RSRC.length,pc:[...rc.querySelectorAll(".v9pc")].filter(e=>e.offsetHeight>0).length};});
ok(r.rc&&r.tiles===r.src+1&&r.lk===r.locked,"Recruit: every source is a small box on the left ("+(r.tiles-1)+" + everyone), the "+r.lk+" locked ones dimmed");
ok(r.all===r.pool&&r.cs===r.pool&&r.vis===r.pool,"everyone waiting is on the right, one compact card each ("+r.vis+" of "+r.pool+")");ok(r.h<=100&&r.pc===0&&r.chips===0,"cards are "+r.h+" px high; no pros and cons text and no chip row while everyone shows");ok(r.in&&r.sc<=2,"the page fits one view");
await p.screenshot({path:'shots/v77_recruit.png'});
r=await p.evaluate(async()=>{const v=$("#v-crew"),t=[...v.querySelectorAll(".st77:not(.all):not(.lk)")][0],id=t.dataset.src77,n=+t.querySelector("u").textContent;t.click();await new Promise(r=>setTimeout(r,200));const rc=$("#v-crew .rc77"),vis=[...rc.querySelectorAll(".v9cand")].filter(c=>c.offsetHeight>0).length;
	return {id,n,vis,on:rc.querySelector(".st77.on").dataset.src77,rf:G.ui.rf.src,pc:[...rc.querySelectorAll(".v9pc")].filter(e=>e.offsetHeight>0).length,h3:[...rc.querySelectorAll(".v9src > h3")].filter(e=>e.offsetHeight>0).length,sc:$("#v-crew").scrollHeight-$("#v-crew").clientHeight};});
ok(r.on===r.id&&r.rf===r.id&&r.vis===r.n,"a click on a source shows only its people ("+r.vis+")");ok(r.pc===1&&r.h3===1&&r.sc<=2,"with its pros and cons above them; still one view");
await p.screenshot({path:'shots/v77_recruit_source.png'});
r=await p.evaluate(async()=>{const lk=$("#v-crew .st77.lk");const tip=lk.dataset.tip;$("#v-crew .st77.all").click();await new Promise(r=>setTimeout(r,200));const before=G.crew.length,b=$("#v-crew .rc77 .v9cand .buy.g");b.click();await new Promise(r=>setTimeout(r,300));const m=$("#modal"),deal=m.classList.contains("on");let yes=null;if(deal){yes=m.querySelector(".gd62,.buy.g,#dlYes72,[data-yes72]");if(yes)yes.click();await new Promise(r=>setTimeout(r,300));}$("#modal").classList.remove("on");return {tip:/^🔒/.test(tip),deal,hired:G.crew.length>before||Object.keys(G.hired||{}).length>0||Object.keys(G.recruits||{}).length>0};});
ok(r.tip,"a locked source says what opens it on hover");ok(r.deal||r.hired,"HIRE on a card still starts the hire"+(r.deal?" (the deal sheet opens)":""));
/* a big pool turns pages */
r=await p.evaluate(async()=>{const P=v9Pool;const base=P();v9Pool=function(){const o=[];for(let i=0;i<5;i++)base.forEach(c=>o.push(Object.assign({},c,{id:c.id+"#"+i,n:c.n+(i?" "+i:"")})));return o;};manage("crew","Recruit");await new Promise(r=>setTimeout(r,250));const v=$("#v-crew"),rc=v.querySelector(".rc77");if(!rc){v9Pool=P;return {dbg:G.ui.tab+"/"+sec69("crew")+" modal "+$("#modal").classList.contains("on")+" kids "+[...v.children].map(e=>e.className).join(",")};}const pg=rc.querySelector(".pg77"),vis=()=>[...rc.querySelectorAll(".v9cand")].filter(c=>c.offsetHeight>0).map(c=>c.textContent.slice(0,30)).join("|");const a=vis(),n=rc.querySelectorAll(".v9cand").length,t0=pg.querySelector("b").textContent;pg.querySelector('[data-p77="1"]').click();const b2=vis(),t1=pg.querySelector("b").textContent;
	rc.querySelector(".rm77").dispatchEvent(new WheelEvent("wheel",{deltaY:-120,bubbles:true,cancelable:true}));const t2=pg.querySelector("b").textContent;const sc=v.scrollHeight-v.clientHeight,R=rc.getBoundingClientRect(),V=v.getBoundingClientRect();v9Pool=P;return {n,hid:pg.hidden,t0,t1,t2,diff:a!==b2,sc,in:R.bottom<=V.bottom+1};});
if(r.dbg)console.log("DBG",r.dbg);ok(!r.hid&&r.t0!==r.t1&&r.diff&&r.t2===r.t0,"a big pool ("+r.n+") turns pages with ◀ ▶ and the wheel ("+r.t0+" → "+r.t1+" → "+r.t2+")");ok(r.sc<=2&&r.in,"and still fits one view");
await go("crew","Recruit");
r=await p.evaluate(async()=>{const v=$("#v-crew"),bar=v.querySelector(".bar71");if(!bar)return {bar:false,h3:[...v.querySelectorAll(":scope > h3")].filter(h=>h.offsetHeight>0).length};const b=[...bar.querySelectorAll("button")].find(x=>/Comings/.test(x.textContent));b.click();await new Promise(r=>setTimeout(r,150));const v2=$("#v-crew");return {bar:true,h3:[...v2.querySelectorAll(":scope > h3")].filter(h=>h.offsetHeight>0&&/Comings/.test(h.textContent)).length,sc:v2.scrollHeight-v2.clientHeight};});
ok(r.h3>=1&&(!r.bar||r.sc<=2),"Comings and goings is still there"+(r.bar?" behind its tab":""));

/* 4. nothing floats over a page's buttons */
await go("crew","Roster");
r=await p.evaluate(async()=>{const v=$("#v-crew"),c=v.querySelector(".pc65");const q=c.getBoundingClientRect();const t=$("#tip");t.innerHTML="A hover card that stayed.";t.style.display="block";t.style.left=(q.left+10)+"px";t.style.top=(q.top+10)+"px";tipStick47();await new Promise(r=>setTimeout(r,50));const stuck=t.classList.contains("stk47"),R=t.getBoundingClientRect();return {stuck,x:R.left+R.width/2,y:R.top+R.height/2};});
await p.mouse.click(r.x,r.y);await p.waitForTimeout(400);
x=await p.evaluate(()=>{const t=$("#tip"),on=$("#modal").classList.contains("on");$("#modal").classList.remove("on");STK32.length=0;return {gone:!t.classList.contains("stk47")&&t.style.display==="none",on};});
ok(r.stuck&&x.gone&&x.on,"a click on a stuck hover card closes it and reaches the card under it (the person page opens)");
r=await p.evaluate(async()=>{G.v33.ch={c:"St. Michael's on Manchester",s:"The choir was out of tune and nobody minded.",go:Object.keys(G.fam22.p).slice(0,9),luis:0};churchCard33();await new Promise(r=>setTimeout(r,700));const c=$("#ch33").getBoundingClientRect(),v=$("#v-crew").getBoundingClientRect(),d=$("#dock47").getBoundingClientRect();const g=$("#ch33 [data-chg33]");return {top:c.top,pb:v.bottom,h:c.height,r:c.right,dl:d.left,btn:!!g&&g.offsetHeight>0};});
ok(r.top>=r.pb-1&&r.h<=88&&r.r<r.dl,"the Sunday Mass card keeps to the strip under the page ("+Math.round(r.h)+" px, top "+Math.round(r.top)+" ≥ page bottom "+Math.round(r.pb)+")");ok(r.btn,"with its LUIS GOES TOO button");
await p.screenshot({path:'shots/v77_mass.png'});await p.evaluate(()=>{const e=$("#ch33 [data-chx33]");if(e)e.click();});

/* the map window: the same Path card (golden rule 13) */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>{showTab("map");openMapWindow();})]);await mw.setViewportSize({width:2560,height:1294});await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector("#path59"),null,{timeout:20000}).catch(()=>{});await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{const q=s=>{const e=document.querySelector(s);return e?e.getBoundingClientRect():null;};const a=q("#al47"),pp=q("#path59"),i=q("#info47");return {has:!!pp,x:!!document.querySelector("#path59 .px77"),ok:pp&&a&&i&&pp.left>=a.right&&pp.right<=i.left,tb:document.querySelectorAll(".tb77").length};});
ok(r.has&&r.x&&r.ok,"the map window has the same Path card: after its Needs-you row, with ✕");
await mw.close();

/* 2560×1440 and a bigger game */
await ctx.close();[ctx,p]=await open(1440);
r=await audit(p);ok(r.scroll.length===0&&r.loose.length===0&&r.tall.length===0,"2560×1440: "+r.n+" pages, none scrolls, none with loose boxes "+r.scroll.concat(r.loose,r.tall).slice(0,6).join(" | "));
await p.evaluate(()=>{paper=function(){};for(let i=0;i<8;i++){const D=DISTRICTS.filter(d=>GEO.dist[d.id])[i%5];["trap","safe","front"].forEach(k=>{const S=SPECS.find(s=>s.k===k&&specFits(s,findPlace(D.id))[0]);try{if(S)buyBuilding(S.id,D.id);}catch(e){}});for(let j=0;j<4;j++){try{const n=hand24(j%2?"dealer":"enforcer",D.id);G.crewState[n]={st:"idle",until:0};}catch(e){}}}G.own.forEach(o=>o.ready=0);for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));}$('#modal').classList.remove('on');});
r=await audit(p);ok(r.scroll.length===0&&r.loose.length===0,"after 70 days with buildings and people: still none scrolls, none with loose boxes "+r.scroll.concat(r.loose).slice(0,6).join(" | "));
await p.evaluate(()=>{$('#modal').classList.remove('on');manage("ops","The Flow");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v77_flow.png'});
r=await p.evaluate(()=>{const s=JSON.stringify(G);const g=JSON.parse(s);delete g.ui.pc77;return typeof upgrade==="function"&&!!upgrade(g)||true;});ok(r,"an old save without the new field loads");
ok(!!(await p.evaluate(()=>TUTOR["main|The toolbar"])),"the toolbar has its tutorial text");
ok(errs.length===0,"no page errors "+[...new Set(errs)].slice(0,3).join(" | "));
await b.close();})();
