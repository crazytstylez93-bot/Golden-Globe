/* v59a / v59 / v60 / v61 (Session 23): Open Projects in Operations › Estate (chain rule, no level locks, folds, cards, ask a contact,
   the receipt), The Path (pinned step, rewards, seals, page), the page frame (Family tree, Logistics map), Missions + Dossier merged. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* ---- v59a: Open Projects ---- */
r=await p.evaluate(()=>{manage("ops","Open Projects");const t=type85(board85()[0].p);$(`#v-ops [data-t85="${t}"]`).click();const v=$("#v-ops"),tb=$('#tabs button[data-tab="proj"]');return {sec:G.ui.sec26["ops|Business"],cards:v.querySelectorAll(".pc59a").length,folds:v.querySelectorAll(".fh59a").length,map:!!v.querySelector("svg"),tab:tb?getComputedStyle(tb).display:"none",side:document.documentElement.scrollWidth>innerWidth,
	pos:[...v.querySelectorAll(".lc-header .tl26 b")].map(x=>x.textContent)};});
ok(r.sec==="Open Projects"&&r.cards>0&&r.cards<=20&&!r.map&&r.tab==="none"&&!r.side,`Operations › Business › Open Projects (a type opened, v85; v103 Business): ${r.cards} card, no map, Projects tab hidden`);
/* v103: Business = Catalogue · Holdings · Open Projects */ok(r.pos.indexOf("Open Projects")===r.pos.indexOf("Holdings")+1,"Open Projects sits right of Holdings: "+r.pos.join(" · "));
r=await p.evaluate(()=>({lock:prjAll().filter(x=>prjLock(x.p).length).length,big:prjAll().filter(x=>["huge","mega"].includes(x.p.size)).length,sheen:(()=>{const x=prjAll().concat(locked85()).find(y=>["huge","mega"].includes(y.p.size));return x&&/pc59a[^"]*sheen/.test(card59a(x.p,x.P))?1:0;})(),lore:$$("#v-ops .pc59a .lo59a").length,bn:$$("#v-ops .pc59a .bn59a").length}));
ok(r.lock===0,"no project is locked by growth level ("+r.lock+")");ok(r.lore===r.bn&&r.bn>0,"every card has a banner and a lore line");ok(r.sheen>0,"huge and mega cards shine ("+r.sheen+")");
r=await p.evaluate(()=>{const P=prjPlace("d:sla"),a=prjOf(P).map(x=>x.id),ph=prjOf(P).map(x=>prjPhase(x,PMON()));G.t+=3650;const b=prjOf(P),bph=b.map(x=>prjPhase(x,PMON()));const open=b.filter((x,i)=>bph[i]<4).length;G.t-=3650;const c=prjOf(P).map(x=>x.id);
	return {a,ph,b:b.map(x=>x.id),bph,open,slots:P.slots,same:JSON.stringify(a)===JSON.stringify(c),names:new Set(b.map(x=>x.name)).size};});
ok(r.ph.every(x=>x>=0&&x<4)&&r.open===r.slots&&r.same,`the chain: every slot has a project on offer now and 10 years later (${r.open}/${r.slots}); back in time gives the same list`);
r=await p.evaluate(()=>{const n=new Set(prjAll().map(x=>x.p.name)).size,l=new Set(prjAll().map(x=>x.p.lore[0])).size;return {n,all:prjAll().length,l};});
ok(r.n>=r.all*.9&&r.l>=30,`templates: ${r.n} names for ${r.all} projects, ${r.l} lore headings`);
r=await p.evaluate(()=>{G.cash+=1e9;const x=prjAll().find(x=>prjPhase(x.p,PMON())<3&&prjFree(x.p,prjPhase(x.p,PMON()))>2&&x.p.size==="small");prjJoin(x.p.id,1,0);const h=$("#modal.on h3")?.textContent||"";$("#modal").classList.remove("on");
	const y=prjAll().find(z=>z.p.id!==x.p.id&&prjPhase(z.p,PMON())<3&&prjFree(z.p,prjPhase(z.p,PMON()))>2&&z.p.size==="small");const f0=prjFree(y.p,prjPhase(y.p,PMON()));Object.values(G.proj.contacts).forEach(c=>c.rel=95);
	askPop59a(y.p.id);const rows=$$("#modal .ar62").length;const rng0=rng;rng=()=>()=>0;/* the answer is fixed: 95 % is not sure (Session 114) */$("#modal [data-ago59a]")?.click();rng=rng0;const res=($("#modal.on .hero62 h2")?.textContent||"");$("#modal").classList.remove("on");return {h,rows,res,f0,f1:prjFree(y.p,prjPhase(y.p,PMON())),log:G.proj.log[0]&&G.proj.log[0].t};});
ok(/Shares bought/.test(r.h),"BUY IN ends with the receipt: "+r.h);ok(r.rows>0&&/joined/.test(r.res)&&r.f1<r.f0,`ask a contact: ${r.rows} listed, "${r.res}", free shares ${r.f0} → ${r.f1}`);
r=await p.evaluate(()=>{manage("ops","Open Projects");$('#v-ops [data-t85="*"]').click();const bb=$("#v-ops .mb79.bd85");if(bb)bb.click();const id=$("#v-ops [data-rm85]").dataset.rm85;$("#v-ops [data-rm85]").click();const gone=!$(`#v-ops [data-pc59a="${id}"]`)&&!onBoard85(id);manage("proj","My stakes");return {gone,tab:G.ui.tab,pop:!!$("#modal.on .w59a"),n:$$("#modal.on .v10b").length};});
ok(r.gone,"REMOVE FROM THE BOARD takes the card away (v85; it replaced DISMISS)");ok(r.tab==="ops"&&r.pop&&r.n>0,"manage(proj, My stakes) lands on Open Projects with the stakes popup");await p.evaluate(()=>$("#modal").classList.remove("on"));
/* ---- v59: The Path ---- */
r=await p.evaluate(()=>{renderTop();const b=$("#path59"),rc=b.getBoundingClientRect();const d0=G.dirty,u0=G.rep23.U,l0=G.lad;while(G.crew.length<5)G.crew.push("Test Man "+G.crew.length);renderTop();
	/* v78: the step waits in 🎯 MISSIONS; collecting pays it and shows the popup */const held=G.dirty-d0,due=has78("path:"+l0);ACT78.collect("path:"+l0,false);
	return {pin:!!b,top:rc.top,txt:b.textContent,l0,l1:G.lad,held,due,paid:G.v59.paid,cash:G.dirty-d0,u:G.rep23.U-u0,pop:$("#modal.on h3")?.textContent||""};});
ok(r.pin&&r.top<20,"the next step is pinned at the top of the main screen");ok(r.due&&r.held===0,"a finished step waits to be collected (v78): nothing paid yet");ok(r.l1>r.l0&&r.paid===r.l1&&r.cash>0&&r.u>=0,`a collected step pays (lad ${r.l0}→${r.l1}, paid ${r.paid}): +${r.cash} dirty, Underworld +${r.u} (v115: the name at the chapter's seal), popup "${r.pop}"`);
r=await p.evaluate(()=>{$("#modal").classList.remove("on");manage("missions","The Path");return {sub:G.ui.sub.missions,seals:$$("#v-missions .sl59").length,rows:$$("#v-missions .sr59").length,go:!!$("#v-missions [data-g59]")};});
ok(r.sub==="The Path"&&r.seals>=15&&r.rows>0&&r.go,`Missions › The Path: ${r.seals} seals, ${r.rows} steps, GO`) ;
r=await p.evaluate(()=>{$("#path59").click();const m=$("#modal").classList.contains("on");$("#modal").classList.remove("on");return m;});ok(r,"v98: a click on the Path seal opens the chapter with its GO");
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v59;o.lad=5;const u=upgrade(o);return u.v59.paid;});ok(r===5,"old saves: the steps already done count as paid ("+r+")");
/* ---- v60: the page frame ---- */
r=await p.evaluate(()=>{manage("crew","Family");const v=$("#v-crew");return {rows:[...v.querySelectorAll(".v9sum")].filter(x=>x.offsetParent).length,cards:v.querySelectorAll(".v9sum.r60 .card").length,first:(v.querySelector(".v9sum.r60 .card span")||{}).textContent,bar:!!v.querySelector(".fb60 select"),chips:v.querySelector(".v12f")?getComputedStyle(v.querySelector(".v12f")).display:"none",tree:v.querySelector(".zb53")?Math.round(v.querySelector(".zb53").getBoundingClientRect().top):9999};});
ok(r.rows===0&&r.cards>0&&r.cards<=6&&r.bar&&r.chips==="none"&&r.tree<600,`Family: no loose card row (v77: ${r.cards} behind NUMBERS, first "${r.first}"), drop-downs on one line, the tree starts at ${r.tree} px`);
r=await p.evaluate(()=>{const s=$("#v-crew .fb60 select[data-s60='data-hh44']");s.value=s.options[1].value;s.onchange();return G.ui.hh44||G.ui.hh||$("#v-crew .hb44 .on")?.dataset.hh44;});ok(r&&r!=="all","Household ▾ switches the tree ("+r+")");
r=await p.evaluate(()=>{manage("logistics","Map");const v=$("#v-logistics"),w=v.querySelector(".lgw23"),m=v.querySelector(".lgm23").getBoundingClientRect(),P=v.querySelector(".lgp23").getBoundingClientRect();return {v60:w.classList.contains("v60"),mw:Math.round(m.width),float:P.left>m.left&&P.right<m.right,scroll:v.scrollHeight<=v.clientHeight+4};});
ok(r.v60&&r.mw>2000&&r.float,`Logistics map full width (${r.mw} px), the panel floats on it`);
/* ---- v61: Missions + Dossier ---- */
r=await p.evaluate(()=>({subs:SUBS.missions.join("|"),dos:$('#tabs button[data-tab="dossier"]')?getComputedStyle($('#tabs button[data-tab="dossier"]')).display:"none",codex:SUBS.codex[0],c2:SUBS.codex[1]}));
/* v79: eight sub-tabs; the Circle is its own tab */ok(r.subs==="Start here|The Path|Jobs|Quests|Expansion|Records"/* v103: five groups; v159: Start here first */&&r.dos==="none"&&r.codex==="Start here"&&r.c2==="Encyclopedia","Missions in five groups; Dossier off the rail; Codex › Start here · Encyclopedia");
for(const [t,s,want] of [["dossier","Hall of Fame","missions"],["dossier","Journal","codex"],["dossier","Press Room","codex"],["missions","Goals · Labs","missions"],["missions","Board","missions"],["missions","Conquest · Europe","missions"]]){
	r=await p.evaluate(([t,s])=>{manage(t,s);const v=$("#v-"+G.ui.tab);return {tab:G.ui.tab,h:v.innerHTML.length,sel:!!v.querySelector(".sel61 select")};},[t,s]);ok(r.tab===want&&r.h>800,`manage(${t}, ${s}) → ${r.tab}${r.sel?" (drop-down)":""}`);}
console.log(errs.length?"FAIL errors "+errs.slice(0,5).join(" | "):"no errors");await b.close();})();
