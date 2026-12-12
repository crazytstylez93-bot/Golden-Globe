// v141 (Session 81): the block, and the patrols of a district we hold. A trap house can be a whole apartment block: room for 4 more guards, more
// hidden kilos, better known and hotter, but far fewer police raids. By our share of a district: from 60 % the police patrol it, from 80 % our
// own cars do — the police hardly raid, a gang that is not at war sends no more than a word, a gang at war inside hits harder, one from outside
// takes a crazy risk.   Run: node v141.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V141!=='undefined');await p.waitForTimeout(600);
await p.evaluate(()=>{G=newState("GG-t141");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await p.waitForTimeout(500);
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
await p.evaluate(()=>{v130Fix().mig=1;G.cash=2e7;G.dirty=3e6;const V=v138Fix();V.next=1e9;V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;v139Fix().cn={sinaloa:1e9,gulf:1e9};
	window.P0=pct141;window.setPct=v=>{pct141=function(){return v;};band141.d=-1;};});

console.log("1. the block: a whole apartment block as a trap house");
r=await p.evaluate(()=>{const S=SPECS.find(s=>s.id==="tblk"),D=findPlace("sla"),flat=SPECS.find(s=>s.id==="tapt"),o={spec:!!S,k:S&&S.k,cost:specCost(S,D),flatCost:specCost(flat,D),fits:specFits(S,D)};
	const n0=G.own.length;buyBuilding("tblk","sla");buyBuilding("tapt","sla");G.own.forEach(x=>{x.ready=0;});const B=G.own.find(x=>x.spec==="tblk"),F=G.own.find(x=>x.spec==="tapt");o.bought=G.own.length-n0;if(!B||!F)return o;window.BLK=B.id;
	o.slots=[gSlots87(B.id),gSlots87(F.id)];o.cop=[cop138(B),cop138(F)];o.find=[form138(B).known,form138(F).known];o.hold=[hold37(B),hold37(F)];o.form=form138(B).n;o.h122=heat122(B).tot;
	G.heat.sla=20;const h0=G.heat.sla;tick141(Math.floor(G.t)+1);o.heat=+(G.heat.sla-h0).toFixed(2);G.heat.sla=70;tick141(Math.floor(G.t)+2);o.cap=G.heat.sla;
	let e="";try{bf39b(B.id);}catch(x){e=x.message;}const pop=document.querySelector("#modal .pop.bf39b");o.file=!!pop&&!e;o.seal=pop?(pop.querySelector(".fm138")||{textContent:""}).textContent:"";document.querySelector("#modal").classList.remove("on");return o;});
T(r.spec&&r.k==="trap"&&r.fits&&r.fits[0]&&r.cost>r.flatCost*3&&r.bought===2,`Build › Trap house offers the whole block: ${r.cost} against ${r.flatCost} for a flat here`);
T(r.slots&&r.slots[0]===r.slots[1]+2&&r.hold[0]>r.hold[1]*4,`room for a high security: ${r.slots&&r.slots[0]} guards against ${r.slots&&r.slots[1]} in a flat; it hides ${r.hold&&r.hold[0]} kg against ${r.hold&&r.hold[1]}`);
T(r.cop&&r.cop[0]<r.cop[1]*.7&&r.find[0]>r.find[1],`the police raid it far less (×${r.cop&&r.cop[0].toFixed(2)} against ×${r.cop&&r.cop[1].toFixed(2)}), but everybody knows it: found ×${r.find&&r.find[0]} sooner against ×${r.find&&r.find[1]}`);
T(r.heat===.25&&r.cap===70&&r.h122>=7.5,"more heat: +0.25 a day in its district, up to 70 — and its file says so (HEAT THIS HOUSE MAKES +7.5 a month)");
T(r.file&&/block/.test(r.form),`its file opens and names the form: "${r.form}"`);

console.log("2. the patrols by our share of a district");
r=await p.evaluate(()=>{const o={},B=G.own.find(x=>x.id===BLK),bd=v=>{setPct(v);return band141("sla");};o.b=[bd(59.9),bd(60),bd(79.9),bd(80),bd(100)];
	setPct(0);const c0=cop138(B),s0=see138("f13","sla",null);setPct(70);o.c1=cop138(B)/c0;o.s1=+(see138("f13","sla",null)-s0).toFixed(2);G.heat.sla=10;tick141(Math.floor(G.t)+3);o.h1=+(G.heat.sla-10).toFixed(2);G.heat.sla=65;tick141(Math.floor(G.t)+4);o.h1cap=G.heat.sla<=70&&G.heat.sla>=65;
	setPct(90);o.c2=cop138(B);o.c2r=cop138(B)/c0;o.s2=+(see138("f13","sla",null)-s0).toFixed(2);G.heat.sla=10;const hb=G.heat.sla;return o;});
T(r.b.join()==="0,1,1,2,2","under 60 % nothing; from 60 % the police patrol; from 80 % our own cars");
T(Math.abs(r.c1-1.15)<.01&&r.s1===.1&&r.h1>=.3,`60–80 %: police patrols — raids ×1.15, heat +${r.h1} a day (the patrols 0.3, the block 0.25), we see a move a little sooner`);
T(r.c2r<=.26&&r.c2>=.05&&r.s2>=.29,`80–100 %: the police are scared — raids ×0.25 (now ×${r.c2.toFixed(2)}); our cars see nearly every move (+${r.s2})`);
// a crew on the corner; a gang that stands in the district and one from outside
r=await p.evaluate(()=>{const N=[0,1,2,3,4,5].map(j=>{const n="Tst Man"+j;G.crew.push(n);G.recruits[n]={loy:70,src:"street",roles:["corner"],home:"sla"};return n;});startLine("own_h24","coke",0,0,N.slice(0,5));adopt24();const c=G.sc24.crews[0];if(!c.lookout)c.lookout=N[5];[c.hustler,...c.dealers,c.lookout].forEach(x=>{G.crewState[x]={st:"on the corner",until:1e9};});
	const pw=(findPlace("sla").pw||[]).map(x=>x[0]).filter(f=>FAC[f]&&FAC[f].kind==="gang"),IN=pw[0],OUT=gangs139().find(f=>!pw.includes(f));window.IN=IN;window.OUT=OUT;const day=Math.floor(G.t),o={IN,OUT};
	const t0=take138,a0=allow138;take138=function(f){return {v:.6,d:"sla"};};allow138=function(){return 4;};const V=v138Fix();
	const tryMv=(f,rel,st)=>{V.mv.length=0;G.alerts=[];G.rel[f]=rel;o138(f).st=st;o138(f).pd=0;const m=mkMove138(f,day);return m?m.k:null;};
	setPct(90);o.calm=tryMv(IN,-30,1);o.word=tryMv(IN,-30,0);o.war=tryMv(IN,-80,1);setPct(50);o.free=tryMv(IN,-30,1);take138=t0;allow138=a0;V.mv.length=0;
	const m={id:"x1",f:IN,st:2,k:"push",t:c.id,dist:"sla"},mo={id:"x2",f:OUT,st:2,k:"push",t:c.id,dist:"sla"},ml={id:"x3",f:IN,st:3,k:"lt",t:"Tst Man0",dist:"sla"};setPct(50);const p0=pushCh138(m),po0=pushCh138(mo),h0=hitCh138(ml);setPct(90);
	o.in=+(pushCh138(m)-p0).toFixed(2);o.out=+(pushCh138(mo)-po0).toFixed(2);o.hit=+(hitCh138(ml)-h0).toFixed(2);o.cartel=+(hitCh138(Object.assign({c:1},ml))-hitCh138(ml)).toFixed(2);
	const O=o138(OUT);O.st=3;const f0=G.rep.fear||0;G.alerts=[];end138(Object.assign({},mo,{st:3}),"missed",day);o.fall=O.st;o.fear=(G.rep.fear||0)-f0;o.al=G.alerts.some(a=>/Our cars caught/.test(a.title));
	const OI=o138(IN);OI.st=3;end138(Object.assign({},m,{st:3}),"missed",day);o.inFall=OI.st;return o;});
T(r.IN&&r.OUT&&r.calm===null&&r.word==="warn"&&r.war&&r.war!=="warn"&&r.free&&r.free!=="warn",`where our cars patrol, a gang that is not at war sends its word and nothing more; at war it comes (${r.war}); under 80 % it comes as before (${r.free})`);
T(r.in>=.14&&r.in<=.16&&r.hit>=.14&&r.out<=-.2,`a gang at war that stands in the district hits harder (+${r.in}); one from outside takes a crazy risk (${r.out})`);
T(r.fall===2&&r.fear===2&&r.al&&r.inFall===3,"an outside gang that fails is caught by our cars on the way out: it falls back a step, Fear +2 — a gang of the district is not");
r=await p.evaluate(()=>{const day=Math.floor(G.t),V=v138Fix(),c=G.sc24.crews[0],o={},a0=allow139,st0=JSON.stringify(G.stash||{});allow139=function(){return 3;};Object.keys(G.stash||{}).forEach(k=>{G.stash[k]=0;});
	const tryC=rel=>{V.mv.length=0;G.alerts=[];G.rel.sinaloa=rel;const O=o138("sinaloa");O.st=2;O.pd=0;O.ref=0;const m=mkMove139("sinaloa",day);return m?m.k:null;};
	setPct(90);o.calm=tryC(-26);o.war=tryC(-80);setPct(50);o.free=tryC(-26);allow139=a0;G.stash=JSON.parse(st0);V.mv.length=0;G.rel.sinaloa=-26;
	const m={id:"y1",f:"sinaloa",c:1,st:3,k:"abduct",t:c.dealers[0],dist:"sla"};setPct(50);const a=abCh139(m);setPct(90);o.ab=+(abCh139(m)-a).toFixed(2);return o;});
T(r.calm===null&&r.war==="abduct"&&r.free==="abduct"&&r.ab>=.14&&r.ab<=.16,`the cartels are held to it like the gangs: where our cars patrol, a cartel that is not at war takes no man; at war it comes, and harder (+${r.ab}); under 80 % as before`);
await go("under","Street War");
r=await p.evaluate(()=>{const v=document.querySelector(".view.page.on"),P=v.querySelector(".pt141");return {txt:P?P.textContent:"",ii:!!(P&&P.querySelector(".ii")),tut:/THE BLOCK/.test(TUTOR["under|Street War"]||"")};});
T(/Our cars patrol:/.test(r.txt)&&/90%/.test(r.txt)&&r.ii&&r.tut,`Street War names the patrolled districts: "${r.txt.trim().slice(0,60)}"`);
r={over:await over()};T(r.over<=0,"the page still fits the view");

console.log("3. a v140 save");
r=await p.evaluate(()=>{pct141=P0;band141.d=-1;let e="";try{const g=JSON.parse(JSON.stringify(G));G=upgrade(g);const ss=storyShow;storyShow=function(){};for(let i=0;i<35;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}storyShow=ss;}catch(x){e=x.message;}document.querySelector("#modal").classList.remove("on");return {e,blk:!!G.own.find(x=>x.spec==="tblk"),band:band141("sla")};});
T(!r.e&&r.blk,"a save loads by itself and 35 days run with the block in it");
console.log(`\nv141: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
