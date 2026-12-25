/* v94 (Session 43): raids — ~360 targets of gangs, motor clubs and cartels (LA spots, US hubs, abroad) on the heist engine; the start
   from what we know (a scouted spot, gang intel, rats, an earlier raid); the ally boxes (allied gangs with a cut, our own sets); framing
   with collected materials; the cops (the heist chase) or the gang's own chase; THEY KNOW; the end (damage, the spot out of work,
   opinion, war, the blame); the new Raids and Heists pages (list, card, our jobs) in one view; the plan window (the steps, FILL THE REST,
   the bill by group, BACK); Contracts; the old save; the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause();/* v104: every target, not only Can do now */["r","h","j"].forEach(k=>{try{ui94(k).cn104=0;}catch(e){}});storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};
	G.cash+=900e6;G.dirty+=200e6;G.rep.fear=(G.rep.fear||0)+40;
	["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti","Carlo Ferri","Dino Vitale","Vito Calla","Paulie Nardo","Rocco Spina","Gino Fusco","Lenny Bruno","Frankie Russo"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
/* 1. the targets */
r=await p.evaluate(()=>{const L=reg94(),o={n:L.length,hs:HS92.length,k:{},w:{},ty:{},bad:[],loc:0,mask:0};L.forEach(T=>{const K=org94(T).kind;o.k[K]=(o.k[K]||0)+1;o.w[scope94(T)]=(o.w[scope94(T)]||0)+1;o.ty[T.type]=1;
		if(!T.raid||!T.org||!HSBY92[T.id]||!T.loot.length||!T.txt||T.txt.split(/(?<=[.!?])\s+/).length<2)o.bad.push(T.id);if(T.loc){o.loc++;if(!G.known[T.loc]&&/^\?\?\?\?/.test(T.n))o.mask++;}});
	Object.keys(o.ty).forEach(t=>{const H=HT92[t];if(!H||H.intel.length<10||H.jobs.length<6||(CARD92[t]||[]).length<10)o.bad.push("type "+t);});o.inHS=HS92.some(T=>T.raid);return o;});
ok(r.n>=300&&r.hs===162&&!r.inHS&&r.k.gang&&r.k.biker&&r.k.syn&&r.w.la&&r.w.usa&&r.w.away&&Object.keys(r.ty).length===9&&!r.bad.length,"raid targets: "+r.n+" ("+JSON.stringify(r.k)+", "+JSON.stringify(r.w)+"), 9 types with their intel, jobs and cards; the heists stay "+r.hs+" "+r.bad.slice(0,4).join(" | "));
ok(r.loc>=150&&r.mask>=r.loc*0.8,"LA spots ("+r.loc+") keep their names hidden until scouted ("+r.mask+" as ????)");
/* 2. the start from what we know */
r=await p.evaluate(()=>{const T=reg94().find(T=>T.loc&&T.dist&&!lock92(T).length&&org94(T).kind==="gang");const n0=T.n;G.known[T.loc]=1;const n1=T.n;const S=start94(T);plan92(T.id);const P=planOf92(T.id);
	const c=costs92(T,P),kn=c.rows.filter(x=>/we knew it/.test(x[1])).length;window.__T94=T.id;return {n0,n1,s:S.n,R:S.R.map(x=>x[0]),i:P.intel,fi:P.fi94,kn,al:Array.isArray(P.al94),fr:P.fr94};});
ok(/^\?\?\?\?/.test(r.n0)&&!/^\?\?\?\?/.test(r.n1),"a scouted spot shows its name ("+r.n1+")");
ok(r.s>=1&&r.i===r.s&&r.fi===r.i&&r.kn===r.i&&r.al&&r.fr==="","a scouted spot starts with "+r.i+" intel steps ("+r.R.join(", ")+"), the bill marks them \"we knew it\"");
/* 3. the ally boxes */
r=await p.evaluate(()=>{const T=HSBY92[__T94],P=planOf92(T.id);const C=alCands94(T),g=C.find(a=>!a.own);if(!g)return {none:1};addRel82(org34o(g.k.slice(2)),100);
	const C2=alCands94(T),g2=C2.find(a=>a.k===g.k);const r0=risk92(T,P).v,k0=know94(T,P).v,h0=gang94(T,P).v,e0=esc92(T,P).v;P.al94=[g.k];const r1=risk92(T,P).v,k1=know94(T,P).v,h1=gang94(T,P).v,e1=esc92(T,P).v;
	const row=costs92(T,P).rows.some(x=>x[0]==="🤝");const mine=alCands94(T).some(a=>T.org&&a.k==="g:"+T.org);return {n:C.length,ok2:!g2.ok,r0,r1,k0,k1,h0,h1,e0,e1,row,mine,cut:g2.cut};});
ok(!r.none&&r.ok2&&r.r1<r.r0&&r.k1>r.k0&&r.h1<r.h0&&r.e1>r.e0&&r.row&&!r.mine,"an allied gang joins: risk "+r.r0+"→"+r.r1+"%, their chase "+r.h0+"→"+r.h1+"%, escape "+r.e0+"→"+r.e1+"%, THEY KNOW "+r.k0+"→"+r.k1+"%, "+Math.round(r.cut*100)+"% of the haul on the bill; the target is never its own ally");
/* 4. framing with materials */
r=await p.evaluate(()=>{const T=HSBY92[__T94],P=planOf92(T.id),F=frCands94(T);const f=F[0].id;P.fr94=f;P.fm94={};const V=v94Fix();const pc0=frIntel94(f);const c0=clean()+G.dirty;
	const before=((V.mat[f])||{}).colours;if(pc0<V94.frIntel){V.gi[f]=Math.floor(G.t);}const pc=frIntel94(f);mat94(f,"colours");mat94(f,"car");mat94(f,"guns");const paid=Math.round(c0-(clean()+G.dirty));
	const v0=frCh94(T,P).v,k0=know94(T,P).v;for(let d=0;d<7;d++){G.t+=1;dayTick(Math.floor(G.t));}P.fm94={colours:true,car:true,guns:true};const v1=frCh94(T,P).v,k1=know94(T,P).v;
	return {n:F.length,f,pc0,pc,paid,v0,v1,k0,k1,on:matOn94(f,"car")};});
ok(r.n>=3&&r.pc>=20&&r.paid>0&&r.v0===0&&r.v1>0&&r.k1<r.k0&&r.on,"framing: "+r.n+" gangs to blame; with intel "+r.pc+"% their colours, a car and guns are collected ("+"$"+r.paid+"), ready after days; they believe it "+r.v1+"%, THEY KNOW "+r.k0+"→"+r.k1+"%");
/* 5. the page in one view, sorting, the plan window, FILL THE REST, the bill, BACK */
r=await p.evaluate(()=>{manage("missions","Raids");const v=$("#v-missions"),jp=v.querySelector(".jp94");if(!jp)return {none:1};const o={rows:v.querySelectorAll(".rw94").length,card:!!v.querySelector(".tc94"),right:!!v.querySelector(".rt94"),blk:v.querySelectorAll("[data-op94]").length};
	const rc=jp.getBoundingClientRect();o.bot=Math.round(rc.bottom);o.h=innerHeight;o.scr=[...v.querySelectorAll(".cL94,.cM94,.cR94,.tr94,.jl94,.dl94")].filter(e=>getComputedStyle(e).overflowY!=="hidden"&&e.scrollHeight>e.clientHeight+2).length;
	o.vs=v.scrollHeight>v.clientHeight+2;const btn=v.querySelector('[data-so94="c"]');btn.click();const ch=()=>[...$("#v-missions").querySelectorAll(".rw94:not(.lk) .c94")].map(e=>parseInt(e.textContent)).filter(x=>!isNaN(x));
	const a=ch();$("#v-missions").querySelector('[data-so94="c"]').click();const b=ch();o.desc=a.every((x,i)=>!i||a[i-1]>=x);o.asc=b.every((x,i)=>!i||b[i-1]<=x);
	$("#v-missions").querySelector('[data-ok94="biker"]').click();o.bik=[...$("#v-missions").querySelectorAll(".rw94")].every(e=>org94(HSBY92[e.dataset.t94]).kind==="biker");$("#v-missions").querySelector('[data-ok94=""]').click();
	return o;});
ok(!r.none&&r.rows>20&&r.card&&r.right&&r.blk>=1&&r.bot<=r.h&&!r.scr&&!r.vs,"Missions › Jobs › Raids: list "+r.rows+" rows, the card, our jobs ("+r.blk+" on the board), one view (bottom "+r.bot+" of "+r.h+")");
ok(r.desc&&r.asc&&r.bik,"the list sorts by chance both ways and filters motor clubs");
r=await p.evaluate(()=>{const T=HSBY92[__T94],P=planOf92(T.id);ui94("r").t=T.id;rd92();$("#v-missions").querySelector('[data-pl94="'+T.id+'"]').click();const m=$("#modal.on .pl94p");if(!m)return {none:1};
	const o={steps:m.querySelectorAll("[data-sp94]").length,ally:!!m.querySelector('[data-sp94="ally"]'),frame:!!m.querySelector('[data-sp94="frame"]'),rings:m.querySelectorAll(".rg94").length,groups:m.querySelectorAll("[data-og94]").length};
	o.crew0=steps94(T,P).find(s=>s.k==="crew").st;m.querySelector("[data-fl94]").click();o.crew1=steps94(T,P).find(s=>s.k==="crew").st;o.esc=steps94(T,P).find(s=>s.k==="esc").st;o.rides=steps94(T,P).find(s=>s.k==="rides").st;
	const m2=$("#modal.on .pl94p");m2.querySelector('[data-og94="plan"]').click();o.open=!!$("#modal.on .pl94p .gi94");$("#modal.on .pl94p").querySelector('[data-sp94="ally"]').click();o.tabA=!!$("#modal.on .pl94p [data-al94]");
	$("#modal.on .pl94p").querySelector('[data-sp94="frame"]').click();o.tabF=!!$("#modal.on .pl94p [data-fm94]");const md=$("#modal.on .p62")||$("#modal.on .pl94p");const rc=md.getBoundingClientRect();o.fit=rc.bottom<=innerHeight+1&&rc.top>=-1;o.why=why92(T,P);o.ok=[o.crew1,o.esc,o.open,o.tabA,o.tabF,o.fit].join(",");
	$("#modal.on [data-bk94]").click();o.closed=!$("#modal.on .pl94p");o.page=!!$("#v-missions .jp94");return o;});
ok(!r.none&&r.steps>=9&&r.ally&&r.frame&&r.rings===9&&r.groups>=3,"PLAN opens the plan window: "+r.steps+" steps (allies and frame among them), 9 rings (v262: nerves, all in all), the bill in "+r.groups+" groups");
ok(r.crew0!=="ok"&&r.crew1==="ok"&&r.esc!=="no"&&r.open&&r.tabA&&r.tabF&&r.fit,"⚡ FILL THE REST fills the crew ("+r.crew0+"→"+r.crew1+", rides "+r.rides+", escape "+r.esc+"), a bill group opens, the ally and frame tabs, the window fits ("+r.ok+" "+r.why.join(", ")+")");
ok(r.closed&&r.page,"◀ BACK closes the window and leaves the Raids page");
/* 6. a clean raid: the cut, the damage, the spot out of work, THEY KNOW, the frame */
r=await p.evaluate(()=>{const T=HSBY92[__T94],P=planOf92(T.id),o=org94(T),V=v94Fix();const rel0=rel82(o),d0=G.dirty,dm0=G.dmg[T.dist+"|"+T.org]||0;P.st="setup";P.risk=0;P.d1=Math.floor(G.t);
	const of=frac;frac=function(){const k=arguments[1];return k==="hit92"?.99:k==="know94"?.99:k==="fr94"?0:of.apply(this,arguments);};let L=[];const _e=end92;end92=function(p,T,res,got,lines){L=lines;return _e.apply(this,arguments);};
	hit92(P,T);end92=_e;frac=of;$("#modal").classList.toggle("on",false);const D=V.done.slice(-1)[0]||{};
	return {gone:!planOf92(T.id),res:D.res,know:D.know,fr:D.fr,got:D.got,hit:V.hit[T.org],out:(G.locState[T.loc]||{}).out>G.t,dmg:(G.dmg[T.dist+"|"+T.org]||0)>dm0,rel:rel82(o)-rel0,cut:L.some(x=>/took their/.test(x)),bl:V.bl.slice(-1)[0],used:!((V.mat[P.fr94]||{}).car),L:L.slice(-4)};});
ok(r.gone&&r.res==="ok"&&r.got>0&&r.hit===1&&r.out&&r.dmg&&r.cut,"a clean raid: "+(r.got/1e3).toFixed(0)+"k, the ally's cut, the spot out of work, they lose power in the district");
ok(r.know===0&&r.fr===1&&r.bl&&r.bl.ok===1&&r.used,"they do not know it was us, the frame held ("+(r.L||[]).filter(x=>/🎨|🕶️/.test(x)).join(" ")+"), the materials are used up");
/* 7. it goes wrong: the cops come (the heist chase) */
r=await p.evaluate(()=>{const T=reg94().find(T=>!T.away&&T.loc&&!lock92(T).length&&!planOf92(T.id)&&T.id!==__T94);G.known[T.loc]=1;plan92(T.id);const P=planOf92(T.id);fill94x(T,P);P.st="setup";P.risk=100;P.d1=Math.floor(G.t);
	const of=frac;frac=function(){const k=arguments[1];return k==="hit92"?0:k==="cop94"?0:of.apply(this,arguments);};hit92(P,T);frac=of;$("#modal").classList.toggle("on",false);const o={st:P.st,cop:P.cop94,need:needsAll64().some(x=>x.id==="hs92:"+P.id)};
	manage("missions","Raids");o.blk=!!$("#v-missions .jb94.st-chase");P.st="setup";drop92(T.id);return o;});
ok(r.st==="chase"&&r.cop===1&&r.need&&r.blk,"a raid gone wrong with sirens: the heist chase (Needs you, 🚨 on our jobs)");
/* 8. the gang's own chase: caught, then got away */
r=await p.evaluate(()=>{const pick=()=>reg94().find(T=>!T.away&&T.loc&&!lock92(T).length&&!planOf92(T.id)&&T.id!==__T94&&!v94Fix().hit[T.org]);const o={};
	const T=pick();G.known[T.loc]=1;plan92(T.id);let P=planOf92(T.id);fill94x(T,P);P.st="setup";P.risk=100;P.d1=Math.floor(G.t);const crew=people92(P).slice();const r0=rel82(org94(T));
	let of=frac;frac=function(){const k=arguments[1];return k==="hit92"?0:k==="cop94"?.99:k==="gang94"?0:of.apply(this,arguments);};hit92(P,T);frac=of;$("#modal").classList.toggle("on",false);
	const D=v94Fix().done.slice(-1)[0]||{};o.res=D.res;o.know=D.know;o.hurt=crew.filter(n=>G.crewState[n]&&/hurt|dead/.test(G.crewState[n].st)).length;o.rel=rel82(org94(T))-r0;o.gone=!planOf92(T.id);
	const T2=pick();G.known[T2.loc]=1;plan92(T2.id);P=planOf92(T2.id);fill94x(T2,P);P.st="setup";P.risk=100;P.d1=Math.floor(G.t);const h0=G.v92.hold.reduce((s,i)=>s+i.v,0),d0=G.dirty;
	of=frac;frac=function(){const k=arguments[1];return k==="hit92"?0:k==="cop94"?.99:k==="gang94"?.99:of.apply(this,arguments);};hit92(P,T2);frac=of;$("#modal").classList.toggle("on",false);
	const D2=v94Fix().done.slice(-1)[0]||{};o.res2=D2.res;o.got2=D2.got;
	/* a second raid on the same gang: their chase falls */
	const T3=reg94().find(x=>x.org===T.org&&x.id!==T.id&&!lock92(x).length&&!planOf92(x.id));if(T3){plan92(T3.id);const P3=planOf92(T3.id);const g1=gang94(T3,P3).R.some(x=>/hit them before/.test(x[0]));o.before=g1;drop92(T3.id);}
	return o;});
ok(r.res==="gang"&&r.hurt>=1&&r.know===1&&r.rel<0&&r.gone,"their own men catch us: "+r.hurt+" hurt, no haul, they know it was us (opinion "+r.rel+")");
ok(r.res2==="esc"&&r.got2>0&&r.before!==false,"we get away from their cars with part of the haul ("+(r.got2/1e3).toFixed(0)+"k); a second raid on them counts the first");
/* 9. the Heists page, the DONE block, Contracts */
r=await p.evaluate(()=>{manage("missions","Heists");const v=$("#v-missions"),o={hs:v.querySelectorAll(".jp94 .rw94").length,raid:[...v.querySelectorAll(".rw94")].some(e=>HSBY92[e.dataset.t94].raid)};
	o.fit=v.querySelector(".jp94").getBoundingClientRect().bottom<=innerHeight;manage("missions","Raids");o.done=$("#v-missions").querySelectorAll(".dl94 .dn94").length;
	o.tiles=[...document.querySelectorAll("#v-missions button")].map(b=>b.textContent.trim()).filter(t=>/Contracts|Board|Raids|Heists/.test(t)).slice(0,8);
	const sk=()=>Object.entries(G.ui.sec26||{}).filter(([k])=>/^missions\|/.test(k)).map(([k,v])=>v).join(",");manage("missions","Board");o.board=sk();manage("missions","Contracts");o.con=ui93().w;o.conPg=!!$("#v-missions [data-q93w='ct'].on");return o;});
ok(r.hs>20&&!r.raid&&r.fit&&r.done>=3,"Missions › Jobs › Heists in the same layout ("+r.hs+" rows, no raids); DONE shows "+r.done+" raids");
ok(r.tiles.some(t=>/Raids/.test(t))&&!r.tiles.some(t=>/^📜?\s*(Board|Contracts)$/.test(t))&&/Raids/.test(r.board)&&r.con==="ct"&&r.conPg,"the tiles read Raids · Heists (v96: Contracts moved to Quests); old links: Board → "+r.board+", Contracts → Quests › "+r.con);
/* 10. every tab, the old save, the map window */
for(const t of ["map","missions","circle","ops","logistics","crew","under","fin","codex"]){await p.evaluate(t=>{try{showTab(t);}catch(e){}},t);await p.waitForTimeout(120);}
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v94;localStorage.removeItem(SAVE_KEY+".z");localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause();["r","h","j"].forEach(k=>{try{ui94(k).cn104=0;}catch(e){}});manage("missions","Raids");for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}return {v:!!G.v94&&!!G.v94.hit,pg:!!document.querySelector("#v-missions .jp94")};});
ok(r.v&&r.pg,"an old save without v94 gets it and opens the Raids page");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G);await mw.waitForTimeout(800);
r=await mw.evaluate(()=>({n:reg94().length,h:HS92.length}));ok(r.n>=300&&r.h===162,"the map window knows the raid targets ("+r.n+")");
await p.screenshot({path:'shots/v94_raids.png'});
ok(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));
await b.close();})();
