/* v100 (Session 47): the seat picker's ON THE JOB stamp and the % per name, no loop back to the picker, the plan's box column (red · orange ·
   green) with its panels, same roles side by side, owned measures on by themselves, the blood oath without a level, the Organigram left to
   right, failed asks come back, Legal grows slower, green / orange interest and 🤝 CONVINCE (talk · gift · promise). Run from tools/tests. 2560×1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();const errs=[],dlg=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));p.on('dialog',d=>{dlg.push(d.message());d.dismiss();});
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};G.cash+=8e6;G.dirty+=3e6;G.rep.respect=20;G.rep.fear=20;
	for(let i=0;i<8;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}G.v92.own.swap=1;G.v92.own.scan=1;});
/* 1. a raid plan: the box column, no tabs, no step chips */
let r=await p.evaluate(()=>{const T=reg94().find(T=>T.loc&&T.dist&&!lock92(T).length&&org94(T).kind==="gang");G.known[T.loc]=1;open94(T.id);window.__T=T.id;const m=$("#modal");
	const bx=[...m.querySelectorAll("[data-bx100]")],vis=s=>{const e=m.querySelector(s);return !!(e&&e.offsetParent);};
	return {n:bx.length,keys:bx.map(x=>x.dataset.bx100),cls:bx.every(x=>/\b(r|o|g)\b/.test(x.className)),pct:bx.every(x=>/%|for |None|Half|Ready/.test(x.textContent)),tabs:vis(".tk92"),steps:vis(".ck94"),fill:vis(".bc100 [data-fl94]"),ch:!!m.querySelector(".bd92 + .ch92s, .bw100 .ch92s")};});
T(r.n===9&&r.keys.join(",")==="rides,cover,gear,arms,dis,esc,after,ally,frame","a raid has nine boxes on the right: "+r.keys.join(", "));T(r.cls&&r.pct,"every box is red, orange or green and shows its state (v267: None, Half, Ready)");
T(!r.tabs&&!r.steps&&!r.ch&&r.fill,"the bottom tabs and the step chips are gone; ⚡ FILL THE REST sits on top of the column");
await p.click('#modal [data-bx100="gear"]');await p.waitForTimeout(300);
r=await p.evaluate(()=>{const m=$("#modal");return {ov:!!m.querySelector(".ov100"),eq:m.querySelectorAll(".ov100 [data-eq92]").length,on:!!m.querySelector('[data-bx100="gear"].on')};});
T(r.ov&&r.eq>=10&&r.on,"a click on a box opens its panel with the choices ("+r.eq+" gear options)");
await p.evaluate(()=>$('#modal .ov100 [data-eq92]:not([disabled])').click());await p.waitForTimeout(200);T(await p.evaluate(()=>!!$("#modal .ov100")),"a choice keeps the panel open");
await p.click('#modal [data-ox100]');await p.waitForTimeout(200);T(await p.evaluate(()=>!$("#modal .ov100")&&!!$("#modal.on .pl94p")),"✔ DONE closes the panel, the plan stays");
await p.click('#modal [data-bx100="ally"]');await p.waitForTimeout(200);r=await p.evaluate(()=>!!$("#modal .ov100 .ag94"));await p.keyboard.press("Escape");await p.waitForTimeout(200);
T(r&&await p.evaluate(()=>!$("#modal .ov100")&&!!$("#modal.on .pl94p")),"the Allies box opens the ally boxes; Esc closes only the panel");
r=await p.evaluate(()=>{const T=HSBY92[__T],P=planOf92(__T),R=esc92(T,P).R.map(x=>x[0]);const on=R.includes("Switch cars")&&R.some(x=>/scanner/.test(x));P.ms.swap=false;const off=!esc92(T,P).R.some(x=>x[0]==="Switch cars");P.ms.swap=true;return {on,off};});
T(r.on&&r.off,"owned getaway measures count in the escape by themselves and can be turned off");
/* 2. the seats of the cars: the men the job needs first, the extras after them (v242: the round board became cars) */
r=await p.evaluate(()=>{const P=planOf92(__T),n=base92(HSBY92[__T]).length;P.rl.push("muscle");P.crew.push("");const S=[],x=[];cars242(P).forEach(c=>{CAR242={t:__T,i:c.i};rd92();document.querySelectorAll("#modal [data-se242]").forEach(e=>{S.push(+e.dataset.se242);if(e.classList.contains("ex"))x.push(+e.dataset.se242);});});
	return {o:S,ex:x.length&&x.every(i=>i>=n),up:S.every((v,i)=>v===i),f:ord100(["a","b","a","c","b"]).join(",")};});
T(r.up&&r.ex,"every place has its seat, the extras after the men the job needs ("+r.o.join(" · ")+")");T(r.f==="0,2,1,4,3","ord100 groups by first appearance");
/* 3. the seat picker from the plan: ON THE JOB, the % and no loop */
r=await p.evaluate(()=>{const P=planOf92(__T);P.crew[0]=G.crew.find(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");CAR242={t:__T,i:0};rd92();$('#modal [data-pk99="cr"]:nth-of-type(1)');const b=[...document.querySelectorAll('#modal .pn242 [data-pk99]')][1];b.click();
	const m=$("#modal"),rows=[...m.querySelectorAll(".r98")],st=rows.filter(x=>x.querySelector(".sj100")||(x.querySelector(".jt106 b")||{}).textContent==="ON THE JOB"),idx=rows.indexOf(st[0]);return {pick:!!m.querySelector(".st98"),st:st.length,last:rows.slice(idx).every(x=>x.classList.contains("hj106")||x.querySelector(".sj100")),dl:m.querySelectorAll(".dl100").length,txt:(m.querySelector(".dl100")||{}).textContent,who:P.crew[0],stTxt:st.some(x=>x.textContent.includes(short22(P.crew[0])))};});
T(r.pick&&r.st>=1&&r.stTxt,"the man already in the plan is stamped ON THE JOB in the picker");T(r.last,"the stamped rows sit last");T(r.dl>=3&&/risk [−+±]\d+%/.test(r.txt),"every free name shows what it does to the risk ("+r.txt+")");
await p.evaluate(()=>$("#modal [data-pk98]").click());await p.waitForTimeout(300);r=await p.evaluate(()=>({plan:!!$("#modal.on .pl94p"),stk:STK32.length}));T(r.plan&&r.stk===0,"after a pick the plan comes back and nothing is left on the stack");
await p.click('#alClose');await p.waitForTimeout(400);T(await p.evaluate(()=>!$("#modal").classList.contains("on")),"✕ on the plan closes it — no loop back to the picker");
r=await p.evaluate(()=>{open94(__T);$('#modal [data-bx100="rides"]').click();[...document.querySelectorAll('#modal .ov100 [data-pk99="vd"]')][0].click();const t=($("#modal .dl100")||{}).textContent||"";$("#x98").click();const back=!!$("#modal.on .pl94p .ov100 [data-vd92]");$("#alClose").click();return {t,back,off:!$("#modal").classList.contains("on")};});
T(/escape [−+±]\d+%/.test(r.t),"a driver's row shows the escape ("+r.t+")");T(r.back&&r.off,"✕ on the picker goes back to the plan with the Rides panel open, ✕ on the plan closes it");
/* a heist plan has the same column */
r=await p.evaluate(()=>{const T=HS92.find(t=>!lock92(t).length&&t.s===0);open94(T.id);const n=document.querySelectorAll("#modal [data-bx100]").length;$("#modal").classList.remove("on");drop92(T.id);return n;});T(r===7,"a heist plan has seven boxes (no allies, no frame)");
await p.evaluate(()=>drop92(__T));
/* 4. green and orange; CONVINCE */
r=await p.evaluate(()=>{const S={id:"t100",title:"A test seat",role:"any",put:()=>true};seat98(S,"fam");{const tb=$('#modal [data-t98="fam"]');if(tb)tb.click();}const m=$("#modal"),rows=[...m.querySelectorAll(".r98")],c=rows.map(x=>x.classList.contains("g")?"g":x.classList.contains("o")?"o":x.classList.contains("r")?"r":"-");
	return {g:c.filter(x=>x==="g").length,o:c.filter(x=>x==="o").length,r:c.filter(x=>x==="r").length,btn:m.querySelectorAll(".cv100b").length,lg:(m.querySelector(".lg98")||{}).textContent};});
T(r.r===0&&r.g+r.o>0,"family rows are green or orange only (green "+r.g+", orange "+r.o+")");T(r.btn===r.o&&/needs convincing/.test(r.lg),"every orange row has 🤝 CONVINCE; the legend explains");
r=await p.evaluate(()=>{const P=G.fam22.p,n=Object.keys(P).find(k=>P[k]&&P[k].dd==null&&adult22(P[k])&&k!=="Luis Virelli"&&P[k].from!=="friend"&&!G.crew.includes(k));P[n].att=-1;G.v100=undefined;
	const S={id:"t100b",title:"A test seat",role:"any",put:()=>true};seat98(S,"fam");{const tb=$('#modal [data-t98="fam"]');if(tb)tb.click();}const row=[...$("#modal").querySelectorAll(".r98")].find(x=>x.querySelector(`[data-p24="${n}"]`));row.querySelector("[data-pk98]").click();
	const m=$("#modal"),pop=!!m.querySelector(".cv100p"),w=[...m.querySelectorAll("[data-cv100]")].map(b=>b.dataset.cv100+":"+b.querySelector("em").textContent);
	const _w=cvWays100;cvWays100=(...a)=>_w(...a).map(x=>Object.assign(x,{ch:100}));try{row.isConnected;cvPop100({id:"t100b",title:"A test seat",role:"any",put:()=>true},"fam",{n,c:"o",int100:30});$("#modal [data-cv100='prom']").click();}finally{cvWays100=_w;}const back=!!$("#modal .st98"),green=[...$("#modal").querySelectorAll(".r98.g")].some(x=>x.querySelector(`[data-p24="${n}"]`));return {n,pop,w,back,green,pr:G.v100.pr[n]};});
T(r.pop&&r.w.length===3,"🤝 CONVINCE opens three ways: "+r.w.join(", "));T(r.back&&r.green&&r.pr&&r.pr.st==="open","a promise convinces: the picker comes back with the name green, the promise open");
r=await p.evaluate(n=>{const l0=trustOf32(n);hist40({n,ic:"📋",t:"a test",k:"task",day:Math.floor(G.t)},"❌ failed — loyalty −2");return {d:Math.round(l0-trustOf32(n)),st:G.v100.pr[n].st};},r.n);
T(r.d===2&&r.st==="broken","a failed ask after a promise: the loss counts double (−2 more)");
/* 5. the blood oath needs no level */
r=await p.evaluate(()=>{const n=G.crew.find(n=>n!=="Luis Virelli"&&!(G.made||{})[n]);G.trust[n]=90;if(G.recruits&&G.recruits[n])G.recruits[n].loy=90;const s=S40.oath.st(n);return {lv:lv40(n),s:s[1]};});
T(!/level/i.test(r.s),"the blood oath needs no level (★ "+r.lv+": "+r.s+")");
/* 6. the Organigram left to right */
await p.evaluate(()=>manage("crew","Organigram"));await p.waitForTimeout(700);
r=await p.evaluate(()=>{const v=$("#v-crew"),C=[...v.querySelectorAll(".lr107>.lc107")],x=C.map(c=>c.getBoundingClientRect().left);return {n:C.length,lr:x.slice(0,4).every((a,i)=>!i||a>x[i-1])&&C[4]&&C[4].getBoundingClientRect().top>C[0].getBoundingClientRect().top,pope:!!C[0].querySelector(".hn26.big"),made:!!C[3]&&!!C[3].querySelector(".ops26,.opr26,.hn26,.lb107"),crowns:v.querySelectorAll(".bc107.b17 .hn26").length,fit:v.scrollHeight<=v.clientHeight+2,w:v.querySelector(".lr107").getBoundingClientRect().width/v.getBoundingClientRect().width};});
T(r.n===5&&r.lr&&r.pope&&r.made,"the Organigram reads left to right: the Pope · the Council · capos · made men (v107), the branches in a row of their own under them (v275)");T(r.crowns>=1&&r.fit&&r.w>.85,"it fills the width ("+Math.round(r.w*100)+"%) and one view; the crowns are there");
/* 7. failed asks come back */
r=await p.evaluate(()=>{const V=G.v40,ppl=posPeople40().filter(n=>pos40(n).length);if(!ppl.length)return {skip:1};const keepP=V100.askP;V100.askP=1;V.asks=[];V.hist=ppl.map(n=>({d:Math.floor(G.t)-30,n,ic:"📋",t:"old",k:"task",res:"❌ failed — loyalty −2"}));const n=asks100(Math.floor(G.t));V100.askP=keepP;
	V.asks=[];V.hist=ppl.map(n=>({d:Math.floor(G.t)-5,n,ic:"📋",t:"old",k:"task",res:"❌ failed — loyalty −2"}));const n2=asks100(Math.floor(G.t));return {n,n2,ppl:ppl.length};});
T(r.skip||(r.n>=1&&r.n<=2&&r.n2===0),"people whose ask failed ask again after "+21+" days, two a day at most ("+JSON.stringify(r)+")");
/* 8. Legal from goals and tasks */
r=await p.evaluate(()=>{/* since v115 the stored number is the level's floor: measure the bar */const P=()=>{const S=G.v115.L;let q=S.bar;for(let i=0;i<S.lv;i++)q+=cost115(i);for(let i=S.lv;i<0;i++)q-=cost115(i);return q;};try{mo115().got.L=0;mo115().lost.L=0;}catch(e){}const f=lg100(()=>{G.rep23.L+=10;});const b=P(),n0=G.v53.rl.length;f();const d=Math.round((P()-b)*10)/10,row=G.v53.rl.slice(n0).filter(x=>x[1]==="L").map(x=>x[2]);const g=lg100(()=>{G.rep23.L-=5;});const b2=P();g();return {d,row,neg:Math.round((P()-b2)*10)/10,wr:claim27.toString().includes("LG100")};});
T(r.d===4&&r.row.join()==="4","a goal's +10 Legal becomes +4, the ledger says +4");T(r.neg===-5&&r.wr,"losses stay as they are; goals, the Path, plans, quests and tasks are wrapped");
/* 9. the old save and the map window */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v100;const x=v100Fix(g);return !!(x.v100&&x.v100.cv&&x.v100.pr);});T(r,"an old save gets the v100 state");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof bx100==="function").catch(()=>false),"the map window loads");
await p.screenshot({path:'shots/v100_org.png'});
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));T(!dlg.length,"no browser dialog");
console.log(`\n${ok} OK, ${bad} FAIL`);await b.close();process.exit(bad?1:0);})();
