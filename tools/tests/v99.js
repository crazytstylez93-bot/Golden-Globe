/* v99 (Session 46): recruitment — word of mouth, the try-out month, scouts and The List, the prison list (wait · bail · break out), Jail Breakout,
   poaching; v99b: the seat picker on heist places, the Organigram, guards and front jobs; no browser dialog. Run from tools/tests. 2560×1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();const errs=[],dlg=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));p.on('dialog',d=>{dlg.push(d.message());d.dismiss();});
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();/* v104: every target, not only Can do now */["r","h","j"].forEach(k=>{try{ui94(k).cn104=0;}catch(e){}});save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};G.cash+=8e6;G.dirty+=3e6;G.rep.respect=20;G.rep.fear=20;
	for(let i=0;i<8;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}});
const run=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}},n);
/* 1. the tabs */
const tb=await p.evaluate(()=>({r:merged26("crew","Recruiting")[1],j:merged26("missions","Jobs")[1]}));
T(tb.r.slice(0,3).join(",")==="Recruit,The List,Prison List"&&tb.r[tb.r.length-1]==="Poaching","Recruiting: Recruit · The List · Prison List … Poaching (v103 order; "+tb.r.join(", ")+")");
T(tb.j.join(",")==="Raids,Heists,Jail Breakout,Scientist Retrieval","Jobs: Raids · Heists · Jail Breakout · Scientist Retrieval (v244)");
for(const s of ["The List","Prison List","Poaching"]){await p.evaluate(s=>manage("crew",s),s);await p.waitForTimeout(500);T(await p.evaluate(s=>G.ui.sec26["crew|Recruiting"]===s&&!!document.querySelector("#v-crew h2"),s),s+" opens");}
/* 2. word of mouth on the 1st */
const wm=await p.evaluate(()=>{const V=v99Fix();V.ls=[];G.crew.forEach(n=>{if(G.recruits&&G.recruits[n])G.recruits[n].loy=90;G.trust[n]=90;});const keep=V99.wm;V99.wm=1;const d=Math.floor(G.t)+1;let day=d;while(dateOf(day).d!==1)day++;wordMonth99(day);V99.wm=keep;
	return {n:V.ls.length,by:V.ls.map(c=>c.by),w:V.ls.map(c=>c.w),loy:V.ls.map(c=>c.loy)};});
T(wm.n>=1&&wm.n<=2&&wm.by.every(Boolean),"word of mouth: a loyal man brings someone, two at most a month ("+wm.n+")");T(wm.w.every(x=>x===1),"a vouched man's skills are better known (a narrower range)");
/* 3. a scout */
const sc=await p.evaluate(()=>{const w=scoutCands99()[0].n,c0=clean()+G.dirty;const ok=sendScout99(w,"sla","safe");return {w,ok,st:crewStatus(w),paid:Math.round(c0-(clean()+G.dirty))};});
T(sc.ok&&sc.st==="scouting"&&sc.paid===2250,"SEND A SCOUT: he walks the district, a focus costs half again ("+sc.paid+")");
await run(12);
const sb=await p.evaluate(w=>{const s=G.v99.sc[0];return {st:s.st,n:s.found.length,f:s.found.filter(c=>c.f==="safe").length,idle:crewStatus(w),need:needsAll64().some(x=>/^sc99:/.test(x.id))};},sc.w);
T(sb.st==="back"&&sb.n>=3&&sb.n<=6&&sb.idle==="idle","the scout comes back with "+sb.n+" names and is free again");T(sb.f>=sb.n-1,"they are what we asked for (safecrackers "+sb.f+"/"+sb.n+")");T(sb.need,"Needs you: the scout is back");
await p.evaluate(()=>found99(G.v99.sc[0].id));await p.waitForTimeout(300);
const fd=await p.evaluate(()=>{const m=$("#modal");return {cards:m.querySelectorAll(".rc99").length,rng:[...m.querySelectorAll(".sv99")].every(x=>/\d–\d|\d$/.test(x.textContent)),btn:m.querySelectorAll("[data-fr99]").length===m.querySelectorAll("[data-fl99]").length};});
T(fd.cards===sb.n&&fd.btn,"the popup: every name with RECRUIT NOW and ADD TO THE LIST");T(fd.rng,"the skills in the popup are ranges");
const fr=await p.evaluate(()=>{const m=$("#modal"),n0=G.crew.length,l0=G.v99.ls.length;m.querySelector("[data-fr99]").click();const hired=G.crew.length===n0+1,who=G.crew[G.crew.length-1];m.querySelector("[data-fl99]").click();return {hired,who,list:G.v99.ls.length===l0+1,tr:G.v99.try[who]!=null};});
T(fr.hired&&fr.list,"RECRUIT NOW hires, ADD TO THE LIST keeps him on The List");T(fr.tr,"a new man starts the try-out month");
/* 4. the try-out month: ranges in the skills, the profile and the picker */
const tr=await p.evaluate(n=>{const h=skHtml32(n),t=top98(n,"any");$('#modal').classList.remove('on');prof24(n);return {h:/\d–\d+<\/em>/.test(h),t:/–/.test(t)};},fr.who);await p.waitForTimeout(500);
const tp=await p.evaluate(()=>({tr:!!document.querySelector("#modal .tr99"),r:[...document.querySelectorAll("#modal .sr40 em")].some(e=>/–/.test(e.textContent))}));
T(tr.h&&tr.t,"the skills show as a range (skills box, the seat picker)");T(tp.tr&&tp.r,"the person page: 🧪 TRY-OUT and the ranges");
await p.evaluate(()=>$('#modal').classList.remove('on'));await run(31);
T(await p.evaluate(n=>G.v99.try[n]==null&&!/–/.test(top98(n,"any")),fr.who),"after a month the skills are known exactly");
/* 5. The List and the seat picker */
const ls=await p.evaluate(()=>{manage("crew","The List");const v=$("#v-crew");return {rows:v.querySelectorAll("[data-lr99]").length,n:G.v99.ls.length};});
T(ls.rows===ls.n&&ls.n>0,"The List shows every name with RECRUIT ("+ls.n+")");
T(await p.evaluate(()=>recPool98({role:"any"}).some(x=>x.l99)),"the seat picker's Recruits tab offers the names on The List");
const lr=await p.evaluate(()=>{const c=G.v99.ls[0],n0=G.crew.length;const x={c,n:c.n};hire98(x);return G.crew.length===n0+1&&!G.v99.ls.some(y=>y.id===c.id);});
T(lr,"a pick in the seat picker hires a man from The List");
/* 6. the prison list */
const law=await p.evaluate(()=>{const L=metLaw42();if(!L.length)return {none:1};const ok=askLaw99(L[0].id,"driver");return {ok,d:lawDays99(L[0])};});
T(law.ok,"ASK A LAWYER: he reads the files ("+law.d+" days)");await run((law.d||14)+1);
const pz=await p.evaluate(()=>{const L=G.v99.pz;return {n:L.length,rel:L.every(c=>c.rel>G.t),pr:L.every(c=>PRISONS18.some(P=>P.id===c.pr)),bail:L.filter(c=>c.bail).every(c=>{const P=prison99(c.pr);return P.sec<=3&&P.sys!=="fed";}),male:L.every(c=>gender53(c.n)==="m"),f:L.filter(c=>c.f==="driver").length};});
T(pz.n>=5&&pz.n<=7&&pz.rel&&pz.pr,"the list: "+pz.n+" men inside, each with a prison and a release day");T(pz.bail,"bail only in the county and lower state prisons");T(pz.male,"men's prisons hold men");T(pz.f>=pz.n-1,"they are drivers, as asked");
const bl=await p.evaluate(()=>{const c=G.v99.pz.find(x=>x.bail);if(!c)return {none:1};bail99(c.id);const y=$("#modal #yes98");if(!y)return {noask:1};y.click();return {in:G.crew.includes(c.n),st:G.crewState[c.n]&&G.crewState[c.n].st};});
T(bl.none||(bl.in&&bl.st==="on the way"),"BAIL asks in the game, pays and he joins in two days "+JSON.stringify(bl));
const wt=await p.evaluate(()=>{const c=G.v99.pz.find(x=>!x.act);wait99(c.id);const keep=c.rel;c.rel=Math.floor(G.t)+1;return {n:c.n,act:c.act};});
await run(2);T(await p.evaluate(n=>G.crew.includes(n)&&G.v99.pz.every(c=>c.n!==n),wt.n),"WAIT: he joins on the day he is released");
/* 7. Jail Breakout */
const jb=await p.evaluate(()=>{const c=G.v99.pz.find(x=>!x.act);brk99(c.id);const T=jails99().find(t=>t.pid===c.id);return {n:c.n,id:T&&T.id,tab:G.ui.tab,sec:G.ui.sec26["missions|Jobs"],sel:ui94("j").t};});
await p.waitForTimeout(600);
T(jb.id&&jb.tab==="missions"&&jb.sec==="Jail Breakout"&&jb.sel===jb.id,"BREAK OUT opens Missions › Jobs › Jail Breakout on his card");
const jp=await p.evaluate(id=>{const v=$("#v-missions");return {rows:v.querySelectorAll(".rw94").length,card:!!v.querySelector(".py92.j99"),heist:pool94("h").some(T=>T.jail),plan:!!v.querySelector("[data-pl94]")||!!v.querySelector(".pl94.lkd")};},jb.id);
T(jp.rows>=1&&jp.card&&!jp.heist,"the page: the man on the left, the prison on the card; Heists do not list him");
const jr=await p.evaluate(id=>{unName27=()=>900;const T=HSBY92[id];{/* the hardest prisons are locked for a new boss (seed GG-mxz21z4v): the lock is not what this checks */const k=lock92;lock92=()=>[];plan92(id);lock92=k;}const pl=planOf92(id);if(!pl)return {no:1};const pn=v99Fix().pz.find(x=>x.id===T.pid).n,fill=()=>{let n=hand24("enforcer","sla");while(n===pn){G.crew.splice(G.crew.lastIndexOf(n),1);delete G.crewState[n];n=hand24("enforcer","sla");}/* v132: a hired hand can draw the name of the man in prison (about one game in twelve) — the test takes another */G.crewState[n]={st:"idle",until:0};return n;};
	pl.crew=pl.crew.map(fill);pl.vd=(pl.vd||[]).map(fill);pl.risk=0;pl.st="setup";pl.d1=G.t;const f0=G.heatFed||0,c=v99Fix().pz.find(x=>x.id===T.pid),n=c.n;hit92(pl,T);
	return {n,in:G.crew.includes(n),st:(G.crewState[n]||{}).st,fed:(G.heatFed||0)-f0,gone:!jails99().some(t=>t.id===id),done:(G.v92.done.slice(-1)[0]||{}).t===id,label:right94("j").includes("BREAKOUTS ON THE BOARD")};},jb.id);
T(jr.in&&jr.st==="lying low","a clean breakout: he joins free and lies low");T(jr.fed===3,"a manhunt: federal heat +3");T(jr.gone&&jr.done&&jr.label,"he leaves the list; the job is in DONE");
const own=await p.evaluate(()=>{const n=G.crew.find(x=>x!=="Luis Virelli"&&crewStatus(x)==="idle");G.crewState[n]={st:"in prison",until:G.t+400};const T=jails99().find(t=>t.own&&t.who===n);return {n,id:T&&T.id,ok:T&&T.s===jsz99(prison99(ownPr99(n)))};});
T(own.id&&own.ok,"one of ours inside is a target too, sized by his prison");
const lim=await p.evaluate(()=>{const n=planOf92;const L=jails99();L.forEach(T=>{if(!planOf92(T.id))plan92(T.id);});const nJ=G.v92.pl.filter(isJ94).length;return nJ<=V99.jail.board;});T(lim,"two breakouts on the board at most");
/* 8. poaching */
const po=await p.evaluate(()=>{const P=poachable99().find(x=>x.rank==="lt"),Q=poachable99().find(x=>x.rank==="crown");return {lt:poachCh99(P,0),lt2:poachCh99(P,2),cr:Q?poachCh99(Q,2):0,cost:[0,1,2].map(t=>poachCost99(P,t))};});
T(po.lt2>po.lt&&(!po.cr||po.cr<po.lt2),"poaching: a bigger offer helps, a crown is harder ("+po.lt+"% → "+po.lt2+"%, crown "+po.cr+"%)");
const pk=await p.evaluate(()=>{let yes=null,no=null;for(const P of poachable99()){const ch=poachCh99(P,2),r=frac(G.seed,"po99",P.id,Math.floor(G.t),2)*100;if(r<ch&&!yes)yes=P;if(r>=ch&&!no)no=P;if(yes&&no)break;}
	const f1=relOf(yes.fac);poach99(yes.id,2);const Y={in:G.crew.includes(yes.name),st:G.ppl[yes.id],rel:relOf(yes.fac)-f1,src:(G.recruits[yes.name]||{}).src};
	const f2=relOf(no.fac);poach99(no.id,2);return {Y,N:{in:G.crew.includes(no.name),rel:relOf(no.fac)-f2,cd:poachCd99(no)>0}};});
T(pk.Y.in&&pk.Y.st==="poached"&&pk.Y.src==="defect","a yes: he joins Bone 17 and leaves his gang");T(pk.Y.rel<=-8&&pk.N.rel<=-4,"his gang minds (yes −8, no −4)");T(!pk.N.in&&pk.N.cd,"a no: a month before we can ask him again");
await p.evaluate(()=>{manage("crew","Poaching");});await p.waitForTimeout(400);T(await p.evaluate(()=>document.querySelectorAll("#v-crew [data-pp99]").length>0),"the Poaching page lists men to ask");
/* 9. v99b: the seat picker on the last positions */
await p.evaluate(()=>{$('#modal').classList.remove('on');for(let i=0;i<3;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}});
const h=await p.evaluate(()=>{const T=HS92.find(t=>t.s===0&&!planOf92(t.id));open94(T.id);CAR242={t:T.id,i:0};rd92();/* v242: the seats stand in the car's panel */const m=$("#modal"),n=m.querySelectorAll(".pk99").length,sel=m.querySelectorAll("select[data-cr92],select[data-jb92],select[data-vd92]").length;
	m.querySelector("[data-pk99='cr']").click();const st=!!$("#modal .st98");const b=$("#modal [data-pk98]");const who=b.closest(".r98").querySelector("b").textContent;b.click();return {n,sel,st,who,crew:planOf92(T.id).crew[0],back:!!$("#modal.on .pl94p")};});
T(h.n>=h.sel&&h.st,"the heist plan: a 🪑 beside every crew and job drop-down opens the picker");T(h.crew&&h.back,"a pick fills the place and the plan window comes back");
await p.evaluate(()=>{$('#modal').classList.remove('on');manage("crew","Organigram");});await p.waitForTimeout(600);
const og=await p.evaluate(()=>{const B=[...document.querySelectorAll("#v-crew .pk99")],k=new Set(B.map(b=>b.dataset.pk99));const b=B.find(x=>x.dataset.pk99==="lz");b.click();/* v131: friends of the family stand in Everyone too — take one of ours */const r=[...document.querySelectorAll("#modal [data-pk98]")].find(x=>G.crew.includes(x.closest(".r98").querySelector(".pn24").dataset.p24))||$("#modal [data-pk98]");r.click();return {k:[...k],crown:!!crown43c(cities43c()[0])};});
T(og.k.includes("hc")&&og.k.includes("lz")&&og.crown,"the Organigram: High Command, crowns and capos have the 🪑; a pick seats the crown");
const gd=await p.evaluate(()=>{$('#modal').classList.remove('on');guardOne87("piz1");$("#modal [data-ga99]").click();{const ta=$("#modal [data-t98='all']");if(ta)ta.click();}/* v131: the picker opens on The Well */$("#modal [data-pk98]").click();const g=G.v87.gd.piz1;return {n:g&&g.n,w:g&&g.w.length,st:g&&G.crewState[g.w[0]].st,back:!!$("#modal.on .gd87p")};});
T(gd.n===1&&gd.st==="on guard"&&gd.back,"🪑 ADD A GUARD BY NAME puts that man on guard");
const jo=await p.evaluate(()=>{$('#modal').classList.remove('on');jobPop87("pz46b_1");$("#modal [data-pk99='wh']").click();{const ta=$("#modal [data-t98='all']");if(ta)ta.click();}const r=$("#modal [data-pk98]");const nm=r.closest(".r98").querySelector("b").dataset.p24;r.click();return {nm,v:JP87.pz46b_1,back:!!$("#modal #wh87")};});
T(jo.v===jo.nm&&jo.back,"a front job's WHO through the picker");
/* 10. no browser dialog */
const dg=await p.evaluate(()=>{$('#modal').classList.remove('on');inv99(0);const a=!!$("#modal.on .inv99p");$("#modal #ic99").click();return a&&(G.inv||[]).length===1;});T(dg,"Serrano Vista asks how much and which money in the game");
T(await p.evaluate(()=>{const s=[...document.scripts].map(x=>x.textContent).join("\n");return !/(^|[^\w.])(confirm|prompt)\(/.test(s.replace(/\/\*[\s\S]*?\*\//g,""));}),"no confirm() or prompt() left in the code");
T(dlg.length===0,"no browser dialog opened "+JSON.stringify(dlg));
/* 11. every new page in one view, the old save, the map window */
for(const [t,s] of [["crew","The List"],["crew","Prison List"],["crew","Poaching"],["missions","Jail Breakout"]]){await p.evaluate(([t,s])=>{$('#modal').classList.remove('on');manage(t,s);},[t,s]);await p.waitForTimeout(700);
	T(await p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v&&v.scrollHeight<=v.clientHeight+4;}),s+" fits one view");}
const old=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v99;const u=upgrade(o);return !!(u.v99&&Array.isArray(u.v99.ls)&&u.v99.try);});T(old,"an old save gets the recruitment state");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(2500);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof jails99==="function"),"the map window loads");
T(errs.length===0,"no page errors "+JSON.stringify(errs.slice(0,4)));console.log(`\nv99: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
