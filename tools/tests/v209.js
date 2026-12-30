// v209 (Session 115): the Papal seat — somebody else can sit at the head of La Cattedrale.
// 1. No state in a new game; Luis leads; ⛪ THE SEAT stands under the Pope's frame; the popup opens, fits and explains itself.
// 2. Stepping down: an age from 50 up, never younger than today; on that birthday the story is queued once and a need stands.
// 3. The seat given by word: the new head leads everywhere (the Chair of the non-profits, the buyer of a home, the title, the tree),
//    leaves the seat he held; Luis is "stepped down"; a child never; a dead person never.
// 4. Luis dies with a grown son: the oldest grown son sits the same day (an older daughter and a younger son do not).
// 5. Luis dies without a son: the Consigliere holds the keys, the vote is 7 to 28 days away, the hand waits, a need stands;
//    the vote takes one of the council (the draw is fixed in the test, never left to luck) and frees his seat.
// 6. The new head dies: the same rule again (no Consigliere → the Underboss holds the keys). No council at all: the best made man.
// 7. A saved game keeps the chair; an older save (no v209 state, Luis already dead) is succeeded by itself; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const open=async()=>{const c=await b.newContext({viewport:{width:2560,height:H}});const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message.slice(0,160)));await q.goto(URL);return q;};let p=await open();
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
/* a new game in its own browser context: a reload would bring the last game back */
const fresh=async()=>{await p.close();p=await open();await start();
	await p.evaluate(()=>{v130Fix().mig=1;window.N209=["Tano Prova","Rocco Prova","Dino Prova","Salvo Prova","Bruno Prova"];N209.forEach(n=>{G.crew.push(n);G.made[n]=1;G.crewState[n]={st:"idle",until:0};});
		G.hc["Consigliere"]=N209[0];G.hc["Underboss"]=N209[1];G.v43c.capo[0].n=N209[2];G.v43c.capo.push({n:N209[3],c:"Nevada",d:Math.floor(G.t)});
		window.die209=n=>{if(G.fam22.p[n])famDie23(n,"age");else G.crewState[n]={st:"dead",until:1e9};};window.day209=()=>{G.t+=1;dayTick(Math.floor(G.t));};});};
await start();
console.log("seed "+await p.evaluate(()=>G.seed));
// 1
let r=await p.evaluate(async()=>{const o={st:G.v209===undefined,h:[head209(),don195(),head208(),seated209()].join("|")};manage("crew","Organigram");await new Promise(r=>setTimeout(r,700));
	const bt=document.querySelector("#v-crew [data-st209]");o.btn=!!bt;o.st2=G.v209===undefined;if(bt)bt.click();await new Promise(r=>setTimeout(r,300));
	const P=document.querySelector("#modal.on .pop.p209");o.pop=!!P;if(P){const R=P.getBoundingClientRect();o.fit=R.top>=0&&R.bottom<=innerHeight&&R.right<=innerWidth;
		o.small=[...P.querySelectorAll("*")].filter(e=>e.children.length===0&&e.textContent.trim()&&!e.closest(".k62,.ii")&&parseFloat(getComputedStyle(e).fontSize)<12).length;
		o.txt=P.innerText;o.ii=P.querySelectorAll(".sl209 h4 [data-tip],.sl209 h4 .ii,.sl209 h4 *").length;o.gv=!!P.querySelector("[data-gv209]");}
	o.tut=/THE DON'S CHAIR/.test(TUTOR["crew|Organigram"]||"")&&!!TUTOR["main|The Don's chair"];return o;});
T(r.st&&r.st2,"a new game carries v209 state: "+JSON.stringify([r.st,r.st2]));T(r.h==="Luis Virelli|Luis Virelli|Luis Virelli|Luis Virelli","Luis leads a new game: "+r.h);
T(r.btn&&r.pop&&r.fit&&r.gv,"the button and the popup: "+JSON.stringify({b:r.btn,p:r.pop,f:r.fit,g:r.gv}));T(r.small===0,"text under 12 px in the popup: "+r.small);
T(/SITS IN THE CHAIR/.test(r.txt||"")&&/OLDEST GROWN SON/.test(r.txt)&&/THE REGENT/.test(r.txt)&&/COUNCIL VOTES/.test(r.txt)&&/STEPPING DOWN/.test(r.txt),"the popup's four parts: "+(r.txt||"").slice(0,200));
T(r.ii>=2&&r.tut,"the ⓘ and the tutor: "+r.ii+" "+r.tut);
// 2
await fresh();
r=await p.evaluate(()=>{const o={},L="Luis Virelli",a0=age44(L);setRet209(30);o.low=G.v209.ret.age;setRet209(200);o.high=G.v209.ret.age;setRet209(60);o.set=G.v209.ret.age;
	day209();o.early=(G.story.q||[]).filter(x=>x.id==="ret209").length;
	G.fam22.p[L].b-=Math.round((60-a0)*365.25)+10;o.age=age44(L);day209();o.q=(G.story.q||[]).filter(x=>x.id==="ret209").length+((G.story.done||{}).ret209?1:0);o.asked=!!G.v209.ret.asked;
	day209();o.q2=(G.story.q||[]).filter(x=>x.id==="ret209").length;o.need=needsAll64().filter(x=>x.id==="ret209").length;
	const E=STORY.find(s=>s.id==="ret209"),C=E.choices({n:L});o.ch=C.length;C[1].fx();o.more=G.v209.ret.age;C[3].fx();o.none=G.v209.ret;o.need2=needsAll64().filter(x=>x.id==="ret209").length;o.txt=E.text({n:L}).join(" ");return o;});
T(r.low===50&&r.high===95&&r.set===60,"the age is held between 50 and 95: "+JSON.stringify([r.low,r.high,r.set]));T(r.early===0,"asked before the day");
T(r.age>=60&&r.asked&&r.q2<=1&&r.need===1,"the birthday asks once and a need stands: "+JSON.stringify(r));T(r.ch===4&&r.more===r.age+1&&r.none===null&&r.need2===0,"one more year / no age: "+JSON.stringify([r.ch,r.more,r.none,r.need2]));
T(/60/.test(r.txt)&&!/undefined|NaN/.test(r.txt),"the story's text: "+r.txt);
// 3
r=await p.evaluate(async()=>{const o={},N=N209,L="Luis Virelli";famAdd22({n:"Pino Prova Virelli",b:Math.floor(G.t-9*365.25),par:[L],g:3,from:"born",job:"—"},80);
	o.child=give209("Pino Prova Virelli");o.self=give209(L);G.crewState[N[4]]={st:"dead",until:1e9};o.dead=give209(N[4]);o.still=seated209();
	o.ok=give209(N[1]);o.h=[head209(),don195(),head208(),seated209()].join("|");o.luis=G.v209.luis;o.ub=G.hc["Underboss"]||"";o.rk=rank25(N[1],who24(N[1]))[1];o.rl=rank25(L,who24(L))[1];
	o.tt=titles24(N[1]).some(t=>/head of La Cattedrale/.test(t[1]));o.hist=G.v209.hist.map(x=>x.n+":"+x.how).join(",");
	manage("crew","Organigram");await new Promise(r=>setTimeout(r,700));o.tree=(document.querySelector("#v-crew .tree26")||{innerText:""}).innerText.includes("Rocco")||!!document.querySelector('#v-crew [data-p24="'+N[1]+'"]');
	document.querySelector("#v-crew [data-st209]").click();await new Promise(r=>setTimeout(r,300));o.pop=document.querySelector("#modal .sb209").innerText.slice(0,160);
	document.querySelector("#modal [data-gv209]").click();await new Promise(r=>setTimeout(r,500));o.pick=!!document.querySelector("#modal.on .tb98");document.querySelector("#modal").classList.remove("on");STK32.length=0;
	o.back=give209(L);o.h2=seated209()+"|"+G.v209.luis;return o;});
T(r.child===false&&r.self===false&&r.dead===false&&r.still==="Luis Virelli","a child, himself and a dead man never sit: "+JSON.stringify(r));
T(r.ok===true&&r.h==="Rocco Prova|Rocco Prova|Rocco Prova|Rocco Prova"&&r.luis==="ret","the new head leads everywhere: "+r.h+" "+r.luis);
T(r.ub===""&&/^The Don/.test(r.rk)&&/stepped down/.test(r.rl)&&r.tt,"he left his seat and carries the title: "+JSON.stringify([r.ub,r.rk,r.rl,r.tt]));
T(r.hist==="Luis Virelli:stepped down"&&r.tree&&/Rocco Prova/.test(r.pop)&&/by word/.test(r.pop)&&r.pick,"the record, the tree, the popup, the picker: "+JSON.stringify([r.hist,r.tree,r.pop,r.pick]));
T(r.back===true&&r.h2==="Luis Virelli|","Luis can be given the chair back: "+r.h2);
// 4
await fresh();
r=await p.evaluate(()=>{const o={},L="Luis Virelli",d=Math.floor(G.t);famAdd22({n:"Carla Prova Virelli",b:d-30*365,par:[L],g:3,from:"born",job:"—"},80);famAdd22({n:"Marco Prova Virelli",b:d-26*365,par:[L],g:3,from:"born",job:"—"},80);
	famAdd22({n:"Paolo Prova Virelli",b:d-21*365,par:[L],g:3,from:"born",job:"—"},80);famAdd22({n:"Gino Prova Virelli",b:d-12*365,par:[L],g:3,from:"born",job:"—"},80);
	o.g=["Carla Prova Virelli","Marco Prova Virelli","Paolo Prova Virelli"].map(gender53).join("");o.sons=sons209(L).join(",");die209(L);day209();
	o.h=[head209(),seated209(),don195()].join("|");o.how=G.v209.how;o.luis=G.v209.luis;o.vote=G.v209.vote;o.crew=G.crew.includes("Marco Prova Virelli")&&!!G.made["Marco Prova Virelli"];
	o.story=(G.story.q||[]).some(x=>x.id==="don209");const E=STORY.find(s=>s.id==="don209");o.txt=E.text({n:L,heir:"Marco Prova Virelli"}).join(" ");o.ch=E.choices({}).length;o.rl=rank25(L,who24(L))[1];day209();o.h2=seated209();o.hist=G.v209.hist.length;return o;});
T(r.g==="fmm"&&r.sons==="Marco Prova Virelli,Paolo Prova Virelli","the grown sons, oldest first (no daughter, no child): "+r.g+" "+r.sons);
T(r.h==="Marco Prova Virelli|Marco Prova Virelli|Marco Prova Virelli"&&r.how==="blood"&&r.luis==="dead"&&r.vote===null&&r.crew,"the oldest son sits the same day: "+JSON.stringify(r));
T(r.story&&r.ch===4&&/Marco Prova Virelli/.test(r.txt)&&!/undefined|NaN/.test(r.txt)&&/founder/.test(r.rl),"the story and the founder's line: "+r.txt.slice(0,120));T(r.h2==="Marco Prova Virelli"&&r.hist===1,"a second day changes nothing: "+r.h2+" "+r.hist);
// 5
await fresh();
r=await p.evaluate(()=>{const o={},L="Luis Virelli",N=N209,d0=Math.floor(G.t);o.council=council209().join(",");o.reg0=regent209();die209(L);day209();const v=G.v209;
	o.h=[head209(),seated209(),don195()].join("|");o.reg=v.reg;o.days=v.vote?v.vote.d-(d0+1):-1;o.give=give209(N[1]);o.need=needsAll64().filter(x=>x.id==="vote209").length;o.rk=rank25(N[0],who24(N[0]))[1];
	const E=STORY.find(s=>s.id==="don209");o.txt=E.text({n:L,heir:"",reg:v.reg,d:v.vote.d}).join(" ");
	const _f=frac;frac=function(){return arguments[1]==="vote209"?0.999:_f.apply(this,arguments);};let n=0;while(G.v209.vote&&n++<40)day209();frac=_f;
	o.n=n;o.won=G.v209.head;o.how=G.v209.how;o.capo=G.v43c.capo.map(s=>s.n).join(",");o.h2=[head209(),seated209()].join("|");o.smoke=(G.story.q||[]).some(x=>x.id==="smoke209")||!!(G.story.done||{}).smoke209;
	const S=STORY.find(s=>s.id==="smoke209");o.st=S.text({n:o.won,c:council209().concat([o.won])}).join(" ");o.sc=S.choices({n:o.won,c:[N[0],o.won]}).length;o.need2=needsAll64().filter(x=>x.id==="vote209").length;return o;});
T(r.council==="Tano Prova,Rocco Prova,Dino Prova,Salvo Prova"&&r.reg0==="Tano Prova","the council and the regent: "+r.council);
T(r.h==="Tano Prova||Tano Prova"&&r.reg==="Tano Prova"&&r.days>=7&&r.days<=28&&r.give===false&&r.need===1&&/Regent/.test(r.rk),"the Consigliere holds the keys, the vote within a month, the hand waits: "+JSON.stringify(r));
T(/Tano Prova/.test(r.txt)&&!/undefined|NaN/.test(r.txt),"the story names the regent: "+r.txt.slice(0,160));
T(r.won==="Salvo Prova"&&r.how==="vote"&&r.h2==="Salvo Prova|Salvo Prova"&&!/Salvo/.test(r.capo)&&r.need2===0,"the vote seats one of the council and frees his seat: "+JSON.stringify([r.won,r.how,r.capo,r.n]));
T(r.smoke&&r.sc===4&&/Salvo Prova/.test(r.st)&&!/undefined|NaN/.test(r.st),"white smoke: "+r.st.slice(0,120));
// 6
r=await p.evaluate(()=>{const o={},N=N209;delete G.hc["Consigliere"];die209(G.v209.head);day209();o.reg=G.v209.reg;o.h=head209()+"|"+seated209();
	const _f=frac;frac=function(){return arguments[1]==="vote209"?0:_f.apply(this,arguments);};let n=0;while(G.v209.vote&&n++<40)day209();frac=_f;o.won=G.v209.head;o.ub=G.hc["Underboss"]||"";o.hist=G.v209.hist.map(x=>x.n+":"+x.how).join(",");
	/* no council at all */G.v43c.capo.forEach(s=>s.n="");Object.keys(G.hc).forEach(k=>delete G.hc[k]);o.c0=council209().length;die209(G.v209.head);day209();o.reg2=G.v209.reg;o.h3=head209();n=0;while(G.v209.vote&&n++<40)day209();
	o.won2=G.v209.head;o.alive=G.crew.includes(o.won2)&&crewStatus(o.won2)!=="dead";return o;});
T(r.reg==="Rocco Prova"&&r.h==="Rocco Prova|","no Consigliere: the Underboss holds the keys: "+JSON.stringify(r));T(r.won==="Rocco Prova"&&r.ub==="","the first of the council wins a draw of 0 and leaves the Underboss's seat: "+r.won+" "+r.ub);
T(r.hist==="Luis Virelli:died,Salvo Prova:died","the record of the chair: "+r.hist);T(r.c0===0&&r.reg2===""&&r.h3==="Luis Virelli"&&!!r.won2&&r.alive,"no council: the best made man takes it: "+JSON.stringify([r.c0,r.reg2,r.h3,r.won2,r.alive]));
// 7
const won=r.won2;
await p.evaluate(()=>{save();});await p.reload();await start();
r=await p.evaluate(async()=>{const o={h:head209(),hist:G.v209.hist.length};for(let i=0;i<32;i++){G.t+=1;dayTick(Math.floor(G.t));}o.h2=head209();
	for(const [t,s] of [["crew","Organigram"],["crew","Made Men"],["fin","Non-Profits"],["crew","Family"]]){manage(t,s);await new Promise(r=>setTimeout(r,400));}manage("crew","Organigram");await new Promise(r=>setTimeout(r,500));o.fr=!!document.querySelector('#v-crew [data-st209]');return o;});
T(r.h===won&&r.hist===3&&r.h2===won&&r.fr,"the saved game keeps the chair through a month: "+JSON.stringify(r)+" "+won);
await p.evaluate(()=>{delete G.v209;save();});await p.reload();await start();
r=await p.evaluate(()=>{const o={st:G.v209===undefined,dd:G.fam22.p["Luis Virelli"].dd!=null};G.t+=1;dayTick(Math.floor(G.t));o.v=!!G.v209;o.luis=(G.v209||{}).luis;o.led=!!((G.v209||{}).head||(G.v209||{}).vote);return o;});
T(r.st&&r.dd&&r.v&&r.luis==="dead"&&r.led,"an older save with a dead Luis is succeeded by itself: "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v209 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
