/* v71: one page, one view — no tab or sub-tab scrolls (2560×1440 and 2560×1300, a new game and a bigger one), tabs for blocks,
   pages for long lists (buttons and the wheel), the Organigram whole, 🔍 Find anything. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const open=async(h)=>{const ctx=await b.newContext({viewport:{width:2560,height:h}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
	await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
	await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e6;G.dirty+=2e6;});return p;};
const audit=p=>p.evaluate(()=>{const out=[];let tot=0;for(const t of TABS.map(x=>Array.isArray(x)?x[0]:(x.id||x))){if(["map","rep","proj","dossier"].includes(t))continue;const M=MERGE26[t],subs=SUBS[t]||[];const secs=M?[].concat(...M.map(m=>m[1])):(subs.length?subs:[""]);
	for(const sec of secs){try{$('#modal').classList.remove('on');if(sec)manage(t,sec);else showTab(t);}catch(e){out.push("ERR "+t+"/"+sec+" "+e.message);continue;}if(G.ui.tab!==t)continue;const v=$("#v-"+t);tot++;const o=v.scrollHeight-v.clientHeight,w=v.scrollWidth-v.clientWidth;if(o>2||w>2)out.push(t+"/"+sec+" +"+o+"/"+w);}}return {tot,out};});

let p=await open(1440);
r=await audit(p);ok(r.tot>=110&&r.out.length===0,"2560×1440: none of the "+r.tot+" pages scrolls "+r.out.slice(0,6).join(" | "));
/* a bigger game */
await p.evaluate(()=>{for(let i=0;i<8;i++){const D=DISTRICTS.filter(d=>GEO.dist[d.id])[i%5];["trap","safe","front"].forEach(k=>{const S=SPECS.find(s=>s.k===k&&specFits(s,findPlace(D.id))[0]);try{if(S)buyBuilding(S.id,D.id);}catch(e){}});for(let j=0;j<4;j++){try{const n=hand24(j%2?"dealer":"enforcer",D.id);G.crewState[n]={st:"idle",until:0};}catch(e){}}}G.own.forEach(o=>o.ready=0);for(let i=0;i<70;i++){G.t+=1;dayTick(Math.floor(G.t));}$('#modal').classList.remove('on');});
r=await audit(p);ok(r.out.length===0,"after 70 days with buildings and people: still none scrolls "+r.out.slice(0,6).join(" | "));

/* tabs for blocks */
r=await p.evaluate(()=>{manage("under","Connections");const v=$("#v-under"),bar=v.querySelector(".bar71");if(!bar)return {bar:false};const bs=[...bar.querySelectorAll("button")],vis=()=>[...v.querySelectorAll("h3")].filter(h=>h.offsetHeight>0).length;const a=vis();bs[1].click();const v2=$("#v-under"),on=[...v2.querySelectorAll(".bar71 button")].findIndex(x=>x.classList.contains("on"));return {bar:true,n:bs.length,a,b:[...v2.querySelectorAll("h3")].filter(h=>h.offsetHeight>0).length,on,fit:v2.scrollHeight-v2.clientHeight<=2};});
ok(r.bar&&r.n>=2&&r.a===1&&r.b===1&&r.on===1&&r.fit,"a page with several blocks shows them as tabs, one at a time "+JSON.stringify(r));
/* pages for long lists */
r=await p.evaluate(async()=>{manage("codex","A–Z");let v=$("#v-codex");const pg=v.querySelector(".pg71");if(!pg)return {pg:false};const t0=pg.querySelector("b").textContent,first=()=>{const e=[...$("#v-codex").querySelectorAll("*")].find(x=>x.children.length===0&&x.offsetHeight>0&&x.closest(".pg71")===null&&x.closest(".lc-header")===null&&x.textContent.trim().length>3&&x.getBoundingClientRect().top>$("#v-codex").querySelector(".pg71").getBoundingClientRect().bottom);return e?e.textContent.trim():"";};const f0=first();
	pg.querySelector('[data-p71="1"]').click();v=$("#v-codex");const pg2=v.querySelector(".pg71"),t1=pg2.querySelector("b").textContent,f1=first(),all1=[...v.querySelectorAll(".pg71 b")].map(x=>x.textContent).join(" · ");
	const host=[...v.querySelectorAll("[data-w71]")].pop()||v;host.dispatchEvent(new WheelEvent("wheel",{deltaY:120,bubbles:true,cancelable:true}));await new Promise(r=>setTimeout(r,50));const t2=[...$("#v-codex").querySelectorAll(".pg71 b")].map(x=>x.textContent).join(" · ");
	return {pg:true,t0,t1,t2,all1,diff:f0!==f1,fit:v.scrollHeight-v.clientHeight<=2,top:v.scrollTop};});
ok(r.pg&&r.t0!==r.t1&&r.diff,"a long list turns pages with ◀ ▶ ("+r.t0+" → "+r.t1+")");ok(r.pg&&r.t2!==r.all1,"the mouse wheel turns the page ("+r.t2+")");ok(r.fit&&r.top===0,"and the page still does not scroll");
await p.screenshot({path:'shots/v71_az.png'});
/* the Organigram */
r=await p.evaluate(()=>{manage("crew","Organigram");const v=$("#v-crew"),pa=v.querySelector(".pa26"),R=pa.getBoundingClientRect(),V=v.getBoundingClientRect(),seats=[...pa.querySelectorAll(".hn26")].filter(e=>e.offsetHeight>0),inside=seats.every(s=>{const q=s.getBoundingClientRect();return q.bottom<=V.bottom+1&&q.right<=V.right+1&&q.left>=V.left-1;});
	const nm=seats[0].querySelector(".nm26"),fs=parseFloat(getComputedStyle(nm).fontSize)*(parseFloat(pa.style.zoom)||1);return {seats:seats.length,inside,fs:Math.round(fs*10)/10,lk:!!pa.querySelector(".lk71"),rules:!!pa.querySelector(".br45b")&&pa.querySelector(".br45b").offsetHeight===0,bottom:R.bottom<=V.bottom+1};});
ok(r.seats>=14&&r.inside&&r.bottom,"the La Cattedrale Organigram: all "+r.seats+" seats on one view");ok(r.fs>=10,"its names stay readable ("+r.fs+" px)");ok(r.lk&&r.rules,"the Blood Rules moved behind a link to the Codex");
await p.screenshot({path:'shots/v71_organigram.png'});
r=await p.evaluate(()=>{$(".lk71").click();return G.ui.tab+"/"+sec69("codex");});ok(/^codex\/.*Blood Rules$/.test(r),"the link opens them ("+r+")");
await p.evaluate(()=>manage("under","The Table"));await p.screenshot({path:'shots/v71_table.png'});
await p.evaluate(()=>manage("ops","Open Projects"));await p.screenshot({path:'shots/v71_projects.png'});

/* 🔍 Find anything */
r=await p.evaluate(()=>{renderTop();const btn=$("#find71b");btn.click();const f=$("#find71"),q=$("#fq71");const open=f.classList.contains("on")&&document.activeElement===q;q.value="blood rul";q.dispatchEvent(new Event("input"));const n=f.querySelectorAll(".fo71").length,first=FR71[0]&&FR71[0].n;q.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}));
	const went=G.ui.tab==="codex"&&!f.classList.contains("on");document.dispatchEvent(new KeyboardEvent("keydown",{key:"/",bubbles:true}));const slash=f.classList.contains("on");const who=G.crew[0]||"Luis Virelli";$("#fq71").value=who.slice(0,6);$("#fq71").dispatchEvent(new Event("input"));const per=FR71.some(x=>x.n===who);
	$("#fq71").value="zzzqqq";$("#fq71").dispatchEvent(new Event("input"));const none=f.querySelectorAll(".fo71").length===0&&!!f.querySelector(".fe71");$("#fq71").value="a";$("#fq71").dispatchEvent(new Event("input"));const cap=f.querySelectorAll(".fo71").length<=V71.find,box=f.querySelector(".fb71").getBoundingClientRect();
	$("#fq71").dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));return {btn:!!btn,open,n,first,went,slash,per,none,cap,in:box.bottom<=innerHeight,closed:!f.classList.contains("on"),idx:index71().length,tut:!!TUTOR["main|Find anything"]};});
ok(r.btn&&r.open,"🔍 in the dock opens the search bar, ready to type");ok(r.n>=1&&r.first==="Blood Rules"&&r.went,"typing a page's name and Enter opens it");ok(r.slash&&r.per,"the / key opens it too; people are found");ok(r.none&&r.cap&&r.in&&r.closed,"at most "+10+" results, inside the screen, Esc closes");ok(r.idx>=300&&r.tut,"the index holds "+r.idx+" things; the ⓘ text is there");
await p.evaluate(()=>{find71();$("#fq71").value="bone";$("#fq71").dispatchEvent(new Event("input"));});await p.screenshot({path:'shots/v71_find.png'});
await p.close();

p=await open(1300);r=await audit(p);ok(r.out.length===0,"2560×1300: none of the "+r.tot+" pages scrolls "+r.out.slice(0,6).join(" | "));
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.ui.f71;const u=upgrade(s);manage("under","The Table");return !!u&&$("#v-under").scrollHeight-$("#v-under").clientHeight<=2;});ok(r,"an old save loads; The Table fits");
ok(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));await b.close();})();
