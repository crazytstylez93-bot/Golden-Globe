// v139 (Session 79): the cartels, Queen's Night known in phases, the other cities. A cartel counts the kilos we sell in its cities that did not
// come from it (what we buy from it comes off), and climbs seven steps: a word with a plaza fee → our supply squeezed → an abduction → a hit on a
// load → sicarios or a lieutenant → a commander → war. It does not scout: it takes a man and asks him. Queen's Night is nobody's market until a
// city knows it (a rumour → on the street → wanted → a threat). Every city where we stand counts like Los Angeles.   Run: node v139.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,700));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const open=async()=>{await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V139!=='undefined');await p.waitForTimeout(600);
	await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await p.waitForTimeout(700);};
await open();await p.evaluate(()=>{G=newState("GG-t139");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});await p.waitForTimeout(400);   // a fixed seed: the same game every run
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
const days=n=>p.evaluate(n=>{const ss=storyShow;storyShow=function(){};try{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}}finally{storyShow=ss;}document.querySelector("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}},n);
// crews of six on Luis's block; the gangs are kept still (this test is about the cartel); a cartel move made by hand
await p.evaluate(()=>{window.mkCrews=(n,prod)=>{v130Fix().mig=1;G.dirty=Math.max(G.dirty,900000);const k0=G.sc24.crews.length;for(let i=k0;i<k0+n;i++){const N=[0,1,2,3,4,5].map(j=>"Tst"+i+" Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});startLine("own_h24",prod||"coke",0,0,N.slice(0,5));}adopt24();
		G.sc24.crews.forEach((c,i)=>{if(!c.lookout){c.lookout="Tst"+i+" Man5";}[c.hustler,...c.dealers,c.lookout].forEach(x=>{G.crewState[x]={st:"on the corner",until:1e9};});G.v25.arm[c.id]=G.v25.arm[c.id]||0;});};
	window.still=()=>{const V=v138Fix();V.next=1e9;V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;};
	window.hand=(o)=>{const V=v138Fix(),day=Math.floor(G.t),m=Object.assign({id:"h"+(++V.seq),f:"sinaloa",c:1,st:3,k:"abduct",t:"",dist:"sla",d0:day,due:day,seen:1,price:0,roll:0,roll2:0,roll3:0,ans:""},o);V.mv.push(m);return m;};
	window.kg=(c,p,n)=>{add139(c,p,n);};});

console.log("1. a quiet start: no cartel counts our kilos; who answers to whom");
r=await p.evaluate(()=>({s:[synC139("Los Angeles"),synC139("San Diego"),syn139("eme"),syn139("f13"),syn139("bloods"),syn139("xita")],A:syns139().filter(x=>allow139(x)).length,lock:/No cartel counts our kilos yet/.test(eye139()),tip:/THE CARTELS/.test(TUTOR["under|Street War"]||""),save:JSON.stringify(newState("x")).includes('"v139"')}));
T(r.s[0]==="sinaloa"&&r.s[1]==="sinaloa"&&r.s[2]==="sinaloa"&&r.s[3]==="sinaloa"&&r.s[4]===""&&r.s[5]==="","the city names its cartel (Los Angeles: Sinaloa); the Mexican Mafia and its gangs answer to it; an independent gang and an independent supplier to nobody");
T(r.A===0&&r.lock&&r.tip&&!r.save,"a new game: no cartel is allowed a step, the page says so, the ⓘ explains it, a new state carries no v139");
await days(20);
r=await p.evaluate(()=>({mv:v138Fix().mv.filter(m=>m.c).length,hd:Object.keys(v139Fix().hd).length}));
T(r.mv===0&&r.hd===0,"20 days with nothing sold: no move of a cartel, nobody taken");

console.log("2. the count: kilos sold in its cities, less the kilos bought from it; a month and the month before");
r=await p.evaluate(()=>{still();mkCrews(3);G.stash.coke=60;const day=Math.floor(G.t);try{supply25();}catch(e){}crewWeek24(day);const got=G.sc24.crews.reduce((s,c)=>s+(c.got25||0),0),K=(v139Fix().kg["Los Angeles"]||{}).c||0;
	v139Fix().kg={};kg("Los Angeles","coke",10);const t1=take139("sinaloa"),a1=allow139("sinaloa");G.dirty=Math.max(G.dirty,5e6);
	const o={side:"buy",prod:"coke",kg:4,ppk:20000,fac:"sinaloa",org:"t139",m:0,cities:["Los Angeles"],rule:""};const ran=run36(o,1);const t2=take139("sinaloa"),a2=allow139("sinaloa");
	G.deals2=G.deals2||[];G.deals2.push({side:"buy",prod:"coke",kg:3,price:1000,f:"eme",strikes:0,left:1});v10DealsMonthly();G.deals2=G.deals2.filter(d=>d.f!=="eme");const t3=take139("sinaloa");
	run36({side:"buy",prod:"coke",kg:50,ppk:20000,fac:"cjng",org:"t139b",m:0,cities:["Los Angeles"],rule:""},1);const t4=take139("sinaloa");
	run36({side:"sell",prod:"coke",kg:2,ppk:30000,fac:"bloods",org:"t139c",m:0,cities:["Los Angeles"],rule:""},1);const t5=take139("sinaloa");
	return {got:+got.toFixed(3),K:+K.toFixed(3),t1:t1.v,a1,ran,t2:t2.v,b2:t2.b,a2,t3:t3.v,t4:t4.v,t5:t5.v,fee:fee139("sinaloa")};});
T(r.got>0&&Math.abs(r.got-r.K)<.02,`a week of three corner crews: ${r.got} kg from the stash, ${r.K} kg on the count of Los Angeles`);
T(r.t1===10&&r.a1===1,"10 kg sold in Los Angeles that are not Sinaloa's: step 1 is allowed (from 10 kg)");
T(r.ran&&r.t2===6&&r.b2===4&&r.a2===0,"4 kg bought from Sinaloa come off: 6 kg, nothing allowed");
T(r.t3===3&&r.t4===3,"3 kg from the Mexican Mafia count as Sinaloa's too; 50 kg from another cartel do not");
T(r.t5===5,"2 kg sold wholesale to a gang of the city count as sold there");
r=await p.evaluate(()=>{const W=v139Fix();W.kg={"Los Angeles":{c:30,q:0}};W.buy={};W.kgl={};W.buyl={};const D=Math.floor(G.t);let d=D+1;while(dateOf(d).d!==1)d++;tick139(d);const a=take139("sinaloa").v,l=(W.kgl["Los Angeles"]||{}).c,n=Object.keys(W.kg).length;d++;while(dateOf(d).d!==1)d++;tick139(d);return {a,l,n,b:take139("sinaloa").v};});
T(r.a===30&&r.l===30&&r.n===0&&r.b===0,"the 1st of the month: the count starts again; last month still counts for a month, then it is gone");

console.log("3. Queen's Night: nobody's market until a city knows it");
r=await p.evaluate(()=>{G.alerts=[];const W=v139Fix();W.kg={};W.kgl={};W.qn={};const c=G.sc24.crews[0],top=control("sla").filter(x=>FAC[x.f]&&FAC[x.f].kind==="gang")[0].f;G.sc24.crews.forEach(x=>{x.prod="qp";});const out={ph:[],own:[],tk:[],car:[],sd:[],mi:[]};
	[0,.5,5,25,100].forEach((n,i)=>{if(n){W.kg={};W.qn["Los Angeles"]&&(W.qn["Los Angeles"].tot=0);kg("Los Angeles","qp",n);}out.ph.push(ph139("Los Angeles"));out.own.push(own139(c));out.tk.push(+take138(top).v.toFixed(3));out.car.push(take139("sinaloa").v);out.sd.push(ph139("San Diego"));out.mi.push(ph139("Miami"));});
	G.sc24.crews.forEach(x=>{x.prod="coke";});out.al=G.alerts.filter(a=>/Queen's Night in Los Angeles/.test(a.title)).length;out.strip=/QUEEN'S NIGHT/.test(qStrip139())&&/Los Angeles · A threat/.test(qStrip139());out.cor=corners24(DISTRICTS.find(d=>d.id==="sla"));return out;});
T(r.ph.join()==="0,1,2,3,4"&&r.al===4,"the kilos we sold there: a rumour from 0.5 kg, on the street from 5, wanted from 25, a threat from 100 — each told once");
T(r.own.join()==="0,0,0.5,1,1"&&r.tk[1]===0&&r.tk[2]>0&&Math.abs(r.tk[3]-2*r.tk[2])<.002,`to the gangs a Queen's Night corner counts 0 · 0 · ½ · 1 · 1 (three crews on ${r.cor} corners: ${r.tk.map(x=>Math.round(x*100)+"%").join(" · ")})`);
T(r.car.join()==="0,0,0,12.5,100","to the cartel its kilos count from 'wanted' by half (25 kg → 12.5) and from 'a threat' in full");
T(r.sd.join()==="0,0,0,1,1"&&r.mi.join()==="0,0,0,0,0"&&r.strip,"once Los Angeles wants it, San Diego (the same state) has heard the rumour; Miami has not; the page shows the phase a city");

console.log("4. step 1 and 2: a word with a plaza fee, then the squeeze");
r=await p.evaluate(()=>{const W=v139Fix(),V=v138Fix();W.kg={"Los Angeles":{c:30,q:0}};W.qn={};W.kgl={};W.buy={};W.buyl={};W.cn={};G.alerts=[];V.mv.forEach(m=>{m.done=1;});still();const day=Math.floor(G.t)+1;G.t=day;const ss=storyShow;storyShow=function(){};try{dayTick(day);}finally{storyShow=ss;}
	const m=V.mv.find(x=>x.c&&!x.done);if(!m)return {A:allow139("sinaloa")};const N=needsAll64().find(x=>x.id==="mv138:"+m.id);return {k:m.k,st:m.st,seen:m.seen,price:m.price,tk:take139("sinaloa").v,due:m.due-day,need:!!N,t:N&&N.t,id:m.id,al:G.alerts.some(a=>/a word from the cartel/.test(a.title)),A:allow139("sinaloa")};});
T(r.k==="word"&&r.st===1&&r.seen===1&&r.A===2,"30 kg a month that are not theirs (two steps allowed): the first move is a word, step 1, told to us");
T(r.tk>=30&&r.price===Math.round(r.tk*12)*100&&r.due>=5&&r.due<=9,`the plaza fee: $1,200 for every kilo a month that is not theirs (${r.tk} kg) → ${r.price}, the day ${r.due} days ahead`);
T(r.need&&/our kilos/.test(r.t||"")&&r.al,"it stands in Needs you and in the alerts");
const M1=r.id;
await p.evaluate(id=>{go64(needsAll64().find(x=>x.id==="mv138:"+id));},M1);await p.waitForTimeout(300);
r=await p.evaluate(()=>{const m=document.querySelector("#modal .pop.mv138p");if(!m)return {};const c=[...m.querySelectorAll(".cd138>div")],B=[...m.querySelectorAll(".ft62 button")].map(x=>x.textContent.trim()),PR=m.getBoundingClientRect();return {c:c.map(x=>x.querySelector("span").textContent),B,kick:(m.textContent.match(/THE CARTEL · [A-Z ]+/)||[""])[0],fit:m.scrollHeight<=m.clientHeight+2&&PR.bottom<=innerHeight+1,inside:[...m.querySelectorAll(".ft62 button")].every(x=>{const q=x.getBoundingClientRect();return q.right<=PR.right+1&&q.bottom<=PR.bottom+1;}),cnt:/They count: Los Angeles [\d.]+ kg/.test(m.textContent)};});
T(r.c&&r.c.length===6&&r.c.includes("NOT THEIR KILOS")&&r.c.includes("BOUGHT FROM THEM")&&r.c.includes("THEIR FEE")&&r.B.some(x=>/^💵 PAY THE PLAZA/.test(x)),"GO opens the cartel's popup: six cards (who, step, when, not their kilos, bought from them, their fee) and 💵 PAY THE PLAZA");
T(r.fit&&r.inside&&r.cnt,"the popup fits the view, its buttons stand inside, and it says what they count");
r=await p.evaluate(id=>{const V=v138Fix(),m=V.mv.find(x=>x.id===id),day=m.due;G.t=day;const ss=storyShow;storyShow=function(){};try{tick138(day);tick139(day);for(let d=day+1;d<day+40&&!V.mv.some(x=>x.c&&!x.done);d++){G.t=d;tick138(d);tick139(d);}}finally{storyShow=ss;}document.querySelector("#modal").classList.remove("on");
	const m2=V.mv.find(x=>x.c&&!x.done);return {res:m.res,ref:o138("sinaloa").ref,k2:m2&&m2.k,st2:m2&&m2.st,gap:m2&&m2.d0-m.due,p2:m2&&m2.price,id:m2&&m2.id};},M1);
T(r.res==="refused"&&r.ref===1,"no answer on their day: refused");
T(r.k2==="squeeze"&&r.st2===2&&r.gap>=10&&r.gap<=18&&r.p2>=54000,`${r.gap} days later step 2: our supply squeezed (their price to call it off: ${r.p2})`);
const M2=r.id;
r=await p.evaluate(id=>{const V=v138Fix(),m=V.mv.find(x=>x.id===id),o={side:"buy",prod:"coke",kg:4,ppk:20000,fac:"xita",org:"q",m:0,cities:["Los Angeles"],rule:""},o2=Object.assign({},o,{fac:"eme"}),o3=Object.assign({},o,{side:"sell"});const p0=price36(o,4),m0=priceMul24();G.t=m.due;tick138(m.due);
	const O=o138("sinaloa"),out={res:m.res,sq:O.sq-m.due,p0,p1:price36(o,4),own:price36(o2,4),sell:price36(o3,4),mul:+(priceMul24()/m0).toFixed(3),page:/🧊 squeezed/.test(eye139())};
	const m3=hand({k:"abduct",st:3,t:G.sc24.crews[0].dealers[0],due:m.due+5,price:54000});G.dirty=Math.max(G.dirty,1e6);pay138(m3.id);G.rel.sinaloa=-26;out.paid=m3.res;out.sq2=O.sq;out.p2=price36(o,4);out.st=O.st;out.q=O.paid-m.due;return out;},M2);
T(r.res==="squeezed"&&r.sq===30&&r.p1===Math.round(r.p0*1.25)&&r.mul===1.25&&r.page,"the squeeze: for 30 days every kilo we buy costs 25% more (a standing order and the Plug's offers); the page shows 🧊 squeezed");
T(r.own===r.p0&&r.sell===r.p0,"the cartel's own kilos (and its Mexican Mafia's) stay at their price; what we sell is not touched");
T(r.paid==="paid"&&!r.sq2&&r.p2===r.p0&&r.st===1&&r.q===30,"paying them off lifts the squeeze, sets them back to step 1 and buys 30 quiet days");

console.log("5. step 3: an abduction — he talks, he comes home hurt; the ransom; lying low; never Luis or the family");
r=await p.evaluate(()=>{const V=v138Fix(),W=v139Fix(),day=Math.floor(G.t);G.alerts=[];V.mv.forEach(m=>{m.done=1;});V.fd={};V.pk={};G.cash=5e6;G.dirty=2e6;["apt","tapt"].forEach(s=>buyBuilding(s,"sla"));G.own.forEach(o=>{o.ready=0;});["Tst Lt","Tst Cmd"].forEach(n=>{G.crew.push(n);G.recruits[n]={loy:70,src:"street"};});G.sc24.lt.sla="Tst Lt";G.sc24.cmd["Tst Cmd"]=["sla"];
	const c=G.sc24.crews[0],n=c.dealers[0],m=hand({t:n,roll:0}),ch=abCh139(m);pop139(m.id);const B=[...document.querySelectorAll("#modal .ft62 button")].map(x=>x.textContent.trim());document.querySelector("#modal").classList.remove("on");resolve138(m,day);
	const N=needsAll64().find(x=>x.id==="hd139:"+n),h=W.hd[n];go64(N);const pop=document.querySelector("#modal .pop.mv138p"),cards=pop?[...pop.querySelectorAll(".cd138>div span")].map(x=>x.textContent):[],rb=pop?[...pop.querySelectorAll(".ft62 button")].map(x=>x.textContent.trim()):[];document.querySelector("#modal").classList.remove("on");
	return {n,ch,B,res:m.res,st:crewStatus(n),held:(G.crewState[n]||{}).st,need:!!N,lv:N&&N.lv,h:h&&{talk:h.talk-day,due:h.due-day,ransom:h.ransom},cards,rb,al:G.alerts.some(a=>/ took /.test(a.title)),fd:Object.keys(V.fd).length,page:/🕳️/.test(eye139())};});
T(r.B.some(x=>/LIE LOW \$2,000/.test(x))&&r.B.some(x=>/HIT THEM FIRST/.test(x)),"an abduction seen coming: 🚗 LIE LOW · ⚔️ HIT THEM FIRST");
T(r.res==="taken"&&r.held==="held"&&r.al&&r.fd===0,`they get him (their chance ${Math.round(r.ch*100)}%): he is held, and so far they know nothing`);
T(r.need&&r.lv==="hot"&&r.h&&r.h.talk===2&&r.h.due>=4&&r.h.due<=8&&r.h.ransom===25000,`Needs you: he talks in 2 days, home in ${r.h&&r.h.due}; the ransom is $25,000`);
T(r.cards.includes("HE TALKS")&&r.cards.includes("RANSOM")&&r.rb.some(x=>/^💵 RANSOM \$25,000/.test(x))&&r.page,"his popup: he talks · home · ransom — 💵 RANSOM; the page lists him under 'They hold'");
const MAN=r.n;
r=await p.evaluate(n=>{const V=v138Fix(),W=v139Fix(),h=W.hd[n],day=Math.floor(G.t);G.alerts=[];tick139(day+1);const early=Object.keys(V.fd).length;tick139(day+2);const B=blds138().filter(id=>gBld87(id).dist==="sla"),all=B.every(id=>fnd139(id,"sinaloa")&&found138(id,"f13")&&found138(id,"sinaloa").kn===1),other=B.some(id=>found138(id,"bloods"));
	const lt=knows139("Tst Lt","sinaloa"),cmd=knows139("Tst Cmd","sinaloa");bf39b(B[B.length-1]);const seal=(document.querySelector("#modal .pop.bf39b .fd138")||{dataset:{}}).dataset.tip||"";document.querySelector("#modal").classList.remove("on");
	const N=needsAll64().find(x=>x.id==="hd139:"+n);G.t=h.due;tick139(h.due);G.t=day;return {early,n:B.length,all,other,lt,cmd,seal,lv:N&&N.lv,told:/ talked/.test(G.alerts.map(a=>a.title).join("|")),home:!W.hd[n],st:crewStatus(n),until:Math.round((G.crewState[n]||{}).until-h.due),in:G.crew.includes(n)};},MAN);
T(r.early===0&&r.told&&r.n>=3&&r.all&&!r.other,`after two days he has talked: all ${r.n} places of ours in his district are found — by the cartel and by its gangs there, not by the others`);
T(r.lt&&!r.cmd&&/Sinaloa/.test(r.seal),"they know his lieutenant's ways (not yet the commander's); the building file says 👁️ FOUND by the cartel");
T(r.home&&r.in&&r.st==="hurt"&&r.until>=14&&r.until<=30&&r.lv==="wat",`on his day he comes home, hurt for ${r.until} days`);
r=await p.evaluate(()=>{const V=v138Fix(),W=v139Fix(),day=Math.floor(G.t),c=G.sc24.crews[1],n=c.dealers[0];V.fd={};const m=hand({t:n,roll:0});resolve138(m,day);const have=clean()+G.dirty,b0=(G.out14||{}).eye138||0;hpop139(n);document.querySelector("#modal [data-rs139]").click();
	const out={paid:have-(clean()+G.dirty),book:((G.out14||{}).eye138||0)-b0,home:!W.hd[n],st:crewStatus(n),shut:!document.querySelector("#modal").classList.contains("on")};tick139(day+3);out.fd=Object.keys(V.fd).length;
	const n2=c.dealers[1],m2=hand({t:n2,roll:0});told139(n2,{f:"sinaloa",d0:day,dist:"sla",st:3},day);out.cmd=knows139("Tst Cmd","sinaloa");m2.done=1;
	const m3=hand({t:n2,roll:.99}),f0=G.rep.fear||0;resolve138(m3,day);out.away=m3.res;out.fear=(G.rep.fear||0)-f0;
	lieLow138(n2);const m4=hand({t:n2,roll:0});resolve138(m4,day);out.low=m4.res;delete V.low[n2];
	const k=V139.ab.kill;V139.ab.kill=1;const m5=hand({t:n2,roll:0,st:5});resolve138(m5,day);const h=W.hd[n2];tick139(h.due);V139.ab.kill=k;out.dead=!G.crew.includes(n2)&&(G.crewState[n2]||{}).st==="dead";
	const a0=abCh139(hand({t:c.dealers[2],done:1}));G.v25.arm[c.id]=3;out.arm=[a0,abCh139(hand({t:c.dealers[2],done:1}))];G.v25.arm[c.id]=0;return out;});
T(r.paid===25000&&r.book===25000&&r.home&&r.st!=="hurt"&&r.st!=="held"&&r.shut&&r.fd===0,"the RANSOM before he talks: $25,000 (booked), he is home unhurt, and they learned nothing");
T(r.cmd,"a second man who talks, the lieutenant already known: now the commander's ways");
T(r.away==="missed"&&Math.abs(r.fear-1)<1e-6&&r.low==="missed","a try that fails: he got away, Fear +1; a man who lies low is not found");
T(r.dead,"from step 5 a held man may not come home");
T(r.arm[1]<r.arm[0]-.2,`an armed crew is harder to take a man from: ${Math.round(r.arm[0]*100)}% → ${Math.round(r.arm[1]*100)}%`);
r=await p.evaluate(()=>{const V=v138Fix(),W=v139Fix(),day=Math.floor(G.t),fam=FAMILY.map(f=>f[0]).find(n=>n!=="Luis Virelli");if(!G.crew.includes(fam))G.crew.push(fam);V.mv.forEach(m=>{m.done=1;});const c=G.sc24.crews[2],keep=c.lookout,h0=c.hustler;c.lookout=fam;c.hustler="Luis Virelli";
	W.kg={"Los Angeles":{c:60,q:0}};W.buy={};const O=o138("sinaloa");const T=new Set();let n=0;for(let d=0;d<60;d++){O.st=2;O.pd=0;O.paid=0;const m=mkMove139("sinaloa",day+d);if(m){n++;T.add(m.t);m.done=1;}}c.lookout=keep;c.hustler=h0;O.st=0;return {n,fam:T.has(fam),luis:T.has("Luis Virelli"),k:T.size};});
T(r.n>=30&&!r.fam&&!r.luis,`${r.n} abductions planned over a crew with Luis and ${"a member of the family"} on it: ${r.k} different men, never one of them`);

console.log("6. steps 4 to 7: a load, sicarios, the lieutenants, the commander, war — one step at a time");
r=await p.evaluate(()=>{const V=v138Fix(),day=Math.floor(G.t);G.stash.coke=100;const m=hand({k:"convoy",st:4,t:"coke"});resolve138(m,day);const a=100-G.stash.coke;G.stash.coke=100;const m2=hand({k:"convoy",st:4,t:"coke",due:day+3});pop139(m2.id);const B=[...document.querySelectorAll("#modal .ft62 button")].map(x=>x.textContent.trim());document.querySelector('#modal [data-a139^="split:"]').click();document.querySelector("#modal").classList.remove("on");resolve138(m2,day);const b=100-G.stash.coke;
	G.stash.coke=10;const m3=hand({k:"convoy",st:4,t:"coke"});resolve138(m3,day);return {a,b,B,c:+(10-G.stash.coke).toFixed(1),res:m.res};});
T(r.res==="robbed"&&r.a===20&&r.c===3,"a hit on a load: 30% of the largest stash, 20 kg at most (100 kg → 20 gone; 10 kg → 3 gone)");
T(r.B.some(x=>/SPLIT THE LOAD/.test(x))&&r.b===10,"🚚 SPLIT THE LOAD: two cars, they find half (10 kg)");
r=await p.evaluate(()=>{const V=v138Fix(),day=Math.floor(G.t);V.mv.forEach(m=>{m.done=1;});G.threats=[];G.alerts=[];const B=blds138().filter(id=>fnd139(id,"sinaloa")&&gBld87(id).dist==="sla"),t=B[0];const m=hand({k:"sic",st:5,t,due:day+4,seen:1});thr138(m);const th=(G.threats||[]).find(x=>x.v138===m.id);
	pop139(m.id);const Bn=[...document.querySelectorAll("#modal .ft62 button")].map(x=>x.textContent.trim());document.querySelector("#modal").classList.remove("on");const need=needsAll64().some(x=>x.id==="mv138:"+m.id);
	G.threats=G.threats.filter(x=>x.v138!==m.id);m.seen=0;const sk=V139.sicKill;V139.sicKill=1;const n0=G.crew.length;G.t=day+4;tick138(day+4);G.t=day;V139.sicKill=sk;
	return {thr:!!th,own:th&&th.own===t,Bn,need,res:m.res,dead:n0-G.crew.length,al:G.alerts.some(a=>/sicarios killed/.test(a.title)),fam:G.crew.includes(FAMILY.map(f=>f[0]).find(n=>n!=="Luis Virelli")),luis:G.crew.includes("Luis Virelli")};});
T(r.thr&&r.own&&!r.need&&r.Bn.some(x=>/GUARD THE HOUSE/.test(x)),"sicarios seen coming are an announced strike of the old kind (guards and the quick reaction force work on it)");
T(r.res==="struck"&&r.dead===1&&r.al&&r.fam&&r.luis,"sicarios who get through kill: one of ours at the place is dead (never Luis, never the family)");
r=await p.evaluate(()=>{const V=v138Fix(),W=v139Fix(),day=Math.floor(G.t);V.mv.length=0;W.kg={"Los Angeles":{c:400,q:0}};W.buy={};W.hd={};W.cn={};const O=o138("sinaloa");O.st=0;O.pd=0;O.paid=0;O.ref=0;O.d=-99;still();G.rel.sinaloa=-26;G.stash.coke=50;G.dirty=Math.max(G.dirty,3e6);
	const L=[];let okStep=true,was=0;const ss=storyShow;storyShow=function(){};try{for(let i=0;i<260;i++){G.rel.sinaloa=-26;G.t=Math.floor(G.t)+1;const d=Math.floor(G.t),b=V.mv.length;Object.keys(W.hd).forEach(n=>ransom139(n));dayTick(d);W.kg={"Los Angeles":{c:400,q:0}};V.mv.slice(b).filter(m=>m.c).forEach(m=>{L.push([m.k,m.st,m.d0,m.due]);if(m.st>was+1)okStep=false;was=Math.max(was,m.st);});}}finally{storyShow=ss;}document.querySelector("#modal").classList.remove("on");
	const gaps=[];for(let i=1;i<L.length;i++)gaps.push(L[i][2]-L[i-1][3]);const live=V.mv.filter(m=>m.c&&!m.done).length;return {n:L.length,okStep,first:L.slice(0,7).map(x=>x[0]+" "+x[1]).join(" · "),max:was,gapMin:Math.min(...gaps),live,A:allow139("sinaloa"),kinds:[...new Set(L.map(x=>x[0]))]};});
T(r.A===6&&r.n>=8&&r.okStep&&/^word 1 · squeeze 2 · abduct 3/.test(r.first),`260 days at 400 kg a month, no answer: ${r.n} moves, one step up at a time (${r.first})`);
T(r.max===6&&r.kinds.includes("convoy")&&(r.kinds.includes("sic")||r.kinds.includes("lt")),`they reach step ${r.max} — the top — with a load hit and ${r.kinds.filter(k=>["sic","lt","cmd"].includes(k)).join(", ")}; war only when they hate us`);
T(r.gapMin>=1&&r.live<=1,"never two open moves of one cartel; the next comes after the last one's day (shortest gap "+r.gapMin+" days)");
r=await p.evaluate(()=>{const V=v138Fix(),W=v139Fix(),O=o138("sinaloa");V.mv.forEach(m=>{m.done=1;});W.kg={};W.kgl={};W.cn={sinaloa:1e9};O.st=3;O.low=0;const a=allow139("sinaloa");const ss=storyShow;storyShow=function(){};try{for(let i=0;i<92;i++){G.t=Math.floor(G.t)+1;tick139(Math.floor(G.t));}}finally{storyShow=ss;}const st=O.st;G.rel.sinaloa=-26;const sv=G.rel.sinaloa;W.kg={"Los Angeles":{c:12,q:0}};G.rel.sinaloa=-80;const war=allow139("sinaloa");G.rel.sinaloa=sv;W.kg={};return {a,st,war};});
T(r.a===0&&r.st===0,"we sell none of it any more (or buy it from them): a step down every 30 days, back to quiet");
T(r.war===7,"a cartel that hates us (−70) and has anything to count is at war: step 7");

console.log("7. the other cities: a district of San Diego counts like a district of Los Angeles");
r=await p.evaluate(()=>{const V=v138Fix(),W=v139Fix(),day=Math.floor(G.t);V.mv.length=0;G.sc24.crews.forEach(c=>{delete c.off138;});const la0=gangs139().length,d0=D139().length;
	for(let i=0;i<3;i++){const N=[0,1,2].map(j=>"TstSD"+i+" Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};G.crewState[x]={st:"on the corner",until:1e9};});G.sc24.crews.push({id:"scSD"+i,dist:"sd_barrio",trap:"",line:"",prod:"coke",pur:0,tier:0,hustler:N[0],dealers:N.slice(1),lookout:"",lvl:1,earnW:0,earnM:0,fx:1,why:""});}
	const C=cities139(),g=gangs139().filter(f=>cityOf139(f)==="San Diego"),A=g.map(f=>[f,FAC[f].n,+take138(f).v.toFixed(3),allow138(f)]).filter(x=>x[3]);V.next=day;V.nx={};V138.scoutWk=0;W.cn={sinaloa:1e9};
	const ss=storyShow;storyShow=function(){};try{for(let i=0;i<3;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}}finally{storyShow=ss;}document.querySelector("#modal").classList.remove("on");
	const live=V.mv.filter(m=>!m.done&&!m.c),by={};live.forEach(m=>{const c=cityOf139(m.f);by[c]=(by[c]||0)+1;});const sd=live.find(m=>cityOf139(m.f)==="San Diego");
	return {C,la0,g1:gangs139().length,d0,d1:D139().length,A,by,sd:sd&&{k:sd.k,dist:sd.dist,n:FAC[sd.f].n},page:sd?eye138().includes(esc(FAC[sd.f].n)):false,need:sd?needsAll64().some(x=>x.id==="mv138:"+sd.id):false,laN:laGangs().length};});
T(r.C.includes("San Diego")&&r.d1>r.d0&&r.g1>r.la0&&r.la0===r.laN,`three crews in Barrio Logan: San Diego joins (${r.d1-r.d0} more districts, ${r.g1-r.la0} more gangs); Los Angeles alone as before`);
T(r.A.length>=1&&r.A.every(x=>x[3]>=1),`its gangs mind what we take: ${r.A.map(x=>x[1]+" "+Math.round(x[2]*100)+"%").join(", ")}`);
T(r.by["San Diego"]===1&&r.by["Los Angeles"]===1&&r.sd&&r.sd.k==="warn"&&r.sd.dist==="sd_barrio","each city has its own moves: one open in Los Angeles and one in San Diego, each a warning first");
T(r.page&&r.need,"the San Diego gang stands on the page and in Needs you");
r=await p.evaluate(()=>{const W=v139Fix();W.kg={};W.kgl={};const day=Math.floor(G.t);const k0=JSON.stringify(W.kg);ship31&&0;add139("San Diego","coke",12);add139("Miami","coke",9);const sdC=synC139("San Diego"),miC=synC139("Miami");return {sd:take139(sdC).rows.map(x=>x.city+" "+x.c),mi:miC?take139(miC).v:null,miC,sdC,one:miC!==sdC,S:syns139()};});
T(r.sd.includes("San Diego 12")&&(!r.miC||(r.one?r.mi===9:true)),`kilos count for the cartel of the city they are sold in (San Diego: ${r.sdC}; Miami: ${r.miC||"none"})`);

console.log("8. the split names whose kilos these are; an old save; the page");
r=await p.evaluate(()=>{const W=v139Fix();W.kg={"Los Angeles":{c:12,q:0}};W.buy={};W.kgl={};W.buyl={};const a=line139({side:"buy",fac:"xita"}),b=line139({side:"buy",fac:"eme"}),c=line139({side:"sell",fac:"xita"});W.kg={};const d=line139({side:"buy",fac:"xita"});W.kg={"Los Angeles":{c:12,q:0}};
	let h="";try{h=sp137({side:"buy",prod:"coke",tier:0,kg:5,ppk:20000,fac:"xita",org:"q",cities:["Los Angeles"]},5,20000);}catch(e){h="THROW "+e.message;}return {a,b,c,d,sp:/class="ey139"/.test(h),end:/<\/div>$/.test(h.trim())};});
T(/Not Sinaloa Cartel's kilos/.test(r.a)&&/12 kg a month/.test(r.a)&&/comes off its count/.test(r.b)&&r.c===""&&r.d==="","under a buy: 'not Sinaloa's kilos — now 12 kg a month, a word at 10'; from the cartel itself: 'comes off its count'; nothing while no cartel counts");
T(r.sp&&r.end,"the line stands inside THE SPLIT of the deal");
await go("under","Street War");
r=await p.evaluate(()=>{const v=document.querySelector(".view.page.on"),h=[...v.querySelectorAll("h3")].map(x=>x.textContent.trim().slice(0,16)),E=v.querySelector(".ey139");return {h,rows:E?E.querySelectorAll("tr").length:0,pip:E?E.querySelectorAll(".pp138 i").length:0,ii:!!v.querySelector("h3 .ii")};});
T(r.h.some(x=>/The cartels/.test(x))&&r.rows>=2&&r.pip>=7&&r.ii&&await over()===0,`Underworld › Streets › Street War lists the cartels (${r.rows-1}) with seven step pips and an ⓘ, and fits`);
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v139;delete o.v138.nx;o.v138.mv=o.v138.mv.filter(m=>!m.c);Object.keys(o.v138.o).forEach(f=>{delete o.v138.o[f].sq;});localStorage.setItem(SAVE_KEY,JSON.stringify(o));save=function(){};return 1;});
await open();
r=await p.evaluate(()=>{const had=!!G.v139;let e="";try{const ss=storyShow;storyShow=function(){};for(let i=0;i<35;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}storyShow=ss;}catch(x){e=x.message;}document.querySelector("#modal").classList.remove("on");return {had,e,now:!!G.v139,page:eye139().length>100,crews:G.sc24.crews.length};});
T(!r.e&&r.now&&r.page,"a v138 save (no v139, no city clocks) loads by itself: 35 days run, the page opens, v139 is made on first use");
console.log(`\nv139: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
