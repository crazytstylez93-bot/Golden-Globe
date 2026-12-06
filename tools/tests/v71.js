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
/* v82: the Connections tables became the rankings and no page of the game needs block tabs today — the rule itself is tested on a page given three long blocks */
r=await p.evaluate(async()=>{manage("fin","Arrangements");const v=$("#v-fin");const rows=n=>Array.from({length:n},(_,i)=>"<tr><td>Row "+i+"</td><td>"+i+"</td></tr>").join("");
	for(let i=1;i<=3;i++)v.insertAdjacentHTML("beforeend","<h3>Block "+i+"</h3><table class='t'><tr><th>Name</th><th>N</th></tr>"+rows(45)+"</table>");fit71("fin");await new Promise(r=>setTimeout(r,80));
	const bar=v.querySelector(".bar71");if(!bar)return {bar:false};const bs=[...bar.querySelectorAll("button")],vis=()=>[...$("#v-fin").querySelectorAll("h3")].filter(h=>h.offsetHeight>0).length;const a=vis();bs[1].click();await new Promise(r=>setTimeout(r,80));const v2=$("#v-fin");
	const o={bar:true,n:bs.length,a,b:vis(),on:[...v2.querySelectorAll(".bar71 button")].findIndex(x=>x.classList.contains("on")),fit:v2.scrollHeight-v2.clientHeight<=2};renderPage("fin");return o;});
ok(r.bar&&r.n>=2&&r.a===1&&r.b===1&&r.on===1&&r.fit,"a page with several blocks shows them as tabs, one at a time "+JSON.stringify(r));
/* a long list: every item is a box on the view, the list shows as many rows as fit from the clicked box on (v78: no pages) */
r=await p.evaluate(async()=>{manage("crew","Contacts");let v=$("#v-crew");const g=v.querySelector(".bx78");if(!g)return {g:false};const B=()=>[...$("#v-crew").querySelectorAll(".bx78 [data-b78]")],rows=()=>[...$("#v-crew").querySelectorAll("tbody tr")].filter(x=>x.offsetHeight>0&&x.querySelector("td")),first=()=>rows()[0].cells[0].textContent.trim();
	const n=B().length,all=$("#v-crew").querySelectorAll("tbody tr").length,f0=first(),on0=B().filter(b=>b.classList.contains("on")).length,sh0=rows().length;B()[Math.min(n-1,sh0+3)].click();const f1=first(),lab=B()[Math.min(n-1,sh0+3)].querySelector("b").textContent.trim();
	const host=[...$("#v-crew").querySelectorAll("[data-w71]")].pop();host.dispatchEvent(new WheelEvent("wheel",{deltaY:-120,bubbles:true,cancelable:true}));await new Promise(r=>setTimeout(r,60));const f2=first();v=$("#v-crew");
	return {g:true,n,all,f0,f1,f2,lab,on0,sh0,old:document.querySelectorAll(".pg71:not(.bx78)").length,fit:v.scrollHeight-v.clientHeight<=2,top:v.scrollTop};});
ok(r.g&&r.n>=20&&r.n>=r.all-1&&r.on0===r.sh0,"a long list: one box for each of the "+r.n+" rows, the lit boxes are the "+r.sh0+" rows shown");ok(r.g&&r.f1!==r.f0&&r.f1.indexOf(r.lab.slice(0,8))>=0,"a click on a box brings its row ("+r.f0+" → "+r.f1+")");ok(r.g&&r.f2!==r.f1,"the mouse wheel moves the window ("+r.f2+")");ok(r.fit&&r.top===0&&r.old===0,"the page does not scroll and has no page numbers");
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
