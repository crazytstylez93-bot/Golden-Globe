// v264 (Session 123): who knows whom — a man gives up only the people he really works with, a file reaches Luis only through somebody who
// knows him, the City Crown needs no oath, and somebody who finds out: a word, a threat, the road or silence.
// Run: node v264.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,1800));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H},deviceScaleFactor:process.env.SHOT?2:1});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
p.on('console',m=>{if(m.type()==='warning'&&/v264|v169/.test(m.text()))errs.push(m.text());});
await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V264!=='undefined');await p.waitForTimeout(600);
const wait=ms=>p.waitForTimeout(ms),shot=async n=>{if(process.env.SHOT){await p.evaluate(()=>{for(let i=0;i<4;i++){const x=document.querySelector(".x112,[data-mo182=x]");if(x)x.click();}document.querySelectorAll(".p166w").forEach(e=>e.remove());});await wait(500);await p.screenshot({path:process.env.SHOT+"/v264_"+n+".png"});}};
const shut=()=>p.evaluate(()=>off());
const fit=s=>p.evaluate(s=>{const P=document.querySelector("#modal .pop");if(!P)return "no popup";const R=P.getBoundingClientRect();if(R.bottom>innerHeight+1||R.right>innerWidth+1)return "popup "+Math.round(R.bottom);const o=[...document.querySelectorAll("#modal "+s)].filter(e=>e.scrollWidth>e.clientWidth+2||e.getBoundingClientRect().right>R.right+1);return o.length?"over: "+o[0].className+" "+o[0].textContent.slice(0,60):P.scrollHeight>P.clientHeight+2?"scrolls "+P.scrollHeight+"/"+P.clientHeight:"";},s);
const pay=async()=>{await wait(350);const t=await p.evaluate(()=>(document.querySelector("#deal72")||{textContent:""}).textContent);await p.click("#deal72 [data-d72='ok']",{timeout:4000}).catch(()=>{});await wait(400);return t;};
await p.evaluate(()=>{G=newState("GG-t264");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();save=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};storyShow=function(){};celebrate=function(){};
	window.off=()=>{document.querySelector("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const d=document.querySelector("#deal72");if(d)d.classList.remove("on");};window.day=()=>Math.floor(G.t);window.last=()=>G.alerts[G.alerts.length-1];
	window.F0=frac;window.dice=v=>{frac=function(...k){for(const x in v)if(k[1]==="v264"&&k.includes(x))return v[x];return F0(...k);};};v130Fix().mig=1;G.cash=5e7;G.dirty=5e6;});

/* 0. the start: Luis alone */
r=await p.evaluate(()=>{const c=case17Add("drug","A bag on the corner",8,"sla",{title:"The first corner"}),o={lazy:!G.v264,s:sus42(c).map(s=>s.n),w:way264(c),veil:veil264()};c.closed=1;return o;});
T(r.s.join()==="Luis Virelli"&&r.w.k==="street"&&!r.veil,"at the start nobody stands between Luis and the corner: a file is about him");
/* the house */
await p.evaluate(()=>{const R=reg118();window.N=R.rows.filter(x=>R.ix.get(x.n)===x&&x.city==="Los Angeles"&&!x.minor&&!x.dead&&["loc","stay"].includes(x.src)&&!G.crew.includes(x.n)&&!/Virelli/.test(x.n)).map(x=>x.n).filter(n=>age44(n)>=20&&age44(n)<60).slice(0,20);
	N.forEach(n=>{G.crew.push(n);G.recruits[n]={loy:60,wage:0,src:"street"};G.crewState[n]={st:"idle",until:0};});const S=G.sc24;S.crews.push({id:"k1",dist:"sla",trap:"",hustler:N[0],dealers:[N[1],N[2]]},{id:"k2",dist:"watts",trap:"",hustler:N[3],dealers:[N[4]]});
	S.lt.sla=N[5];S.lt.watts=N[6];ACT43C.cmd("Los Angeles",N[7]);ACT43C.crown("Los Angeles",N[8]);[9,10,11,12,13].forEach(i=>G.made[N[i]]=1);G.v43c.capo.push({n:N[11],c:"California"});G.hc.Consigliere=N[12];G.hc.Underboss=N[13];men169.k=null;off();
	window.kn=n=>knows169(n).map(x=>x.n);window.L="Luis Virelli";});

/* 1. who knows whom */
r=await p.evaluate(()=>{const k=N.slice(0,14).map(kn),I=n=>N.indexOf(n);return {rk:N.map(rk169).join(),k:k.map(x=>x.map(n=>n===L?"L":I(n)))};});
const K=r.k,has=(i,...x)=>x.every(y=>K[i].includes(y));
T(K[1].sort().join()==="0,2"&&K[4].join()==="3","a corner man knows his hustler and the men on his corner, and nobody else");
T(has(0,1,2,5)&&!K[0].includes(6)&&!K[0].includes(7)&&has(3,4,6),"a hustler knows his own crew and the lieutenant of his district, not the Commander");
T(has(5,0,7)&&!K[5].includes(8)&&!K[5].includes(3),"a lieutenant knows his own hustlers and the Commander");
T(has(7,5,6,8)&&K[7].some(x=>x>=9)&&has(8,7)&&K[8].some(x=>x>=9),"Commander and Crown know each other, the lieutenants and the bridge to La Cattedrale");
T([9,10,11,12,13].every(i=>K[i].includes("L"))&&[0,1,2,3,4,5,6,7,8].every(i=>!K[i].includes("L")),"only the made men, the capo and the High Command know Luis");
T(has(9,8)&&has(9,11)&&has(12,13),"a made man knows the Crown and his capo; the High Command knows each other");
r=await p.evaluate(()=>{const o={a:knows263(N[8]),need:rungNeed122(N[8],"b",5).need.map(x=>x[1]).join(),made:!!G.made[N[8]]};G.made[N[8]]=1;men169.k=null;o.b=kn(N[8]).includes(L);delete G.made[N[8]];men169.k=null;return o;});
T(!r.a&&!r.made&&!/oath|made/.test(r.need)&&r.b,"the City Crown wears the crown without the oath and without Luis; sworn in, he knows him");

/* 2. what a talker can give the police */
r=await p.evaluate(()=>{const mk=(n,d,t)=>{const c=case17Add("drug","A word",8,d||"sla",{title:t,att:5});delete c.tr140;const q=addRat(c,{crew:n,how:"Talks."});return {c,q};};G.cs17.cases.forEach(c=>c.closed=1);const A=mk(N[1],"sla","Rat one");window.CA=A.c;const o={w:A.q.w,how:A.q.how,k:A.q.k264.map(x=>x[0]),way:way264(A.c),s:sus42(A.c).map(s=>[s.n,s.why])};
	A.c.stage=3;A.c.prog=94;o.s3=sus42(A.c).map(s=>s.n);o.row=Object.keys(caseRows(A.c));for(let i=0;i<30;i++)cases17Daily(day());o.st=A.c.stage;o.pr=A.c.prog;return o;});
T(r.w===9&&/Can give them/.test(r.how)&&/nobody else/.test(r.how)&&r.k.length===2,"a corner man's word weighs 9 and names two people");
T(!r.way&&!r.s3.includes("Luis Virelli")&&r.s.some(x=>/^named by /.test(x[1])||/runs/.test(x[1]))&&r.row.some(x=>/nobody in this file knows Luis/.test(x)),"at the grand jury Luis is no suspect: nobody in the file knows him");
T(r.st===3&&r.pr<100,"and the file never climbs to RICO");
r=await p.evaluate(()=>{const o={},rc=rico170;rico170=()=>true;CA.closed=1;const c=case17Add("drug","A made man talks",8,"sla",{title:"Rat two"});delete c.tr140;const q=addRat(c,{crew:N[9],how:"Talks."});window.CB=c;o.w=q.w;o.way=way264(c);o.s=sus42(c).map(s=>s.n);c.stage=3;c.prog=99;c.att=60;for(let i=0;i<40&&c.stage<4;i++){c.prog=Math.max(c.prog,97);cases17Daily(day());}o.st=c.stage;c.stage=3;c.prog=50;q.st="gone";o.way2=way264(c);o.s2=sus42(c).map(s=>s.n);q.st="free";rico170=rc;off();return o;});
T(r.w===19&&r.way&&r.way.k==="rat"&&r.s.includes("Luis Virelli"),"a made man who talks weighs 19 and puts Luis in the file");
T(!r.way2&&!r.s2.includes("Luis Virelli"),"take that witness away and Luis is out of it again");
r=await p.evaluate(()=>{const o={};const m=case17Add("money","A wire",8,"sla",{});delete m.tr140;o.money=(way264(m)||{}).k;m.closed=1;CB.closed=1;CA.closed=0;v169Fix().tr.push({id:"wx",n:L,rk:9,c:"Los Angeles",by:N[12],brk:7,w:"x",cid:CA.id,ev:"",d:day(),st:"paper",law:0});o.nm=(way264(CA)||{}).k;G.v169.tr.pop();o.off=way264(CA);const x=N[9];o.gone=(()=>{const c=CB;return talkers264(c)[0].k264.some(y=>y[0]===L);})();return o;});
T(r.money==="paper"&&r.nm==="named"&&!r.off,"a money file leads to the owner on paper; a name given in the interview room opens every file until that track closes");
/* an old file that already had Luis in it */
r=await p.evaluate(()=>{CA.sus42=[{n:N[0],why:"runs a crew",fr:"",lk:[]},{n:L,why:"the man at the top",fr:"",lk:[{t:"e",r:"zz",k:0}]}];const a=sus42(CA).map(s=>[s.n,s.lk.some(x=>x.r==="zz")]);const c=case17Add("robbery","x",5,"watts",{});delete c.tr140;c.sus42=[{n:L,why:"the man at the top",fr:"",lk:[]}];const b=sus42(c).map(s=>s.n);c.closed=1;return {a,b,lt:N[6],hu:N[0]};});
T(r.a.every(x=>x[0]!=="Luis Virelli")&&r.a[0][1]&&r.b.length>=1&&!r.b.includes("Luis Virelli"),"an older file: the links on Luis go to the man they really have, or to the lieutenant");
/* the interview room uses the same web */
r=await p.evaluate(()=>{G.v169=null;const t=talk169;talk169=()=>1;const A=ask169(N[1],day()),B=ask169(N[5],day());talk169=t;const o={a:A.names.map(x=>x.n),b:B.names.map(x=>x.n)};o.ok=o.a.every(n=>kn(N[1]).includes(n))&&o.b.every(n=>kn(N[5]).includes(n));G.v169=null;G.cs17.cases.forEach(c=>{if(c!==CA)c.closed=1;});off();return o;});
T(r.ok&&r.a.length&&r.b.length,"the interview room: only names from the same chain");

/* 3. the case page and the chain */
await p.evaluate(()=>{const q=CA.ppl.map(per).find(p=>p.role==="rat");q.st="free";CA.stage=2;G.ui.c17=CA.id;manage("fin","Cases");const tb=[...document.querySelectorAll(".bar71 [data-b71]")].find(b=>/🕸️/.test(b.textContent));if(tb)tb.click();});await wait(500);
r=await p.evaluate(()=>{const f=document.querySelector(".fr264"),o=f?[...f.querySelectorAll(".cl264>div")].filter(e=>e.scrollWidth>e.clientWidth+1).length:-1;const R=f&&f.getBoundingClientRect();return {t:f&&f.textContent,n:f&&f.querySelectorAll(".cl264>div").length,o,vis:!!R&&R.width>800&&R.bottom<innerHeight,q:short22(N[1])};});
T(r.t&&/THE TRAIL STOPS AT/.test(r.t)&&r.n===8&&r.o===0&&r.vis&&/nobody here knows you/.test(r.t),"the case shows how far it reaches: eight rungs, where the trail stops");await shot("case");
await p.click(".fr264 [data-ch264]").catch(()=>{});await wait(400);r=await p.evaluate(()=>{const P=document.querySelector("#modal .ch264");return {n:P&&P.querySelectorAll(".rw264").length,t:P&&P.textContent,ch:P&&P.querySelectorAll(".cp264 [data-p24]").length};});const f1=await fit(".rm264,.rs264,.cp264");
T(r.n===8&&/ABOVE THIS LINE/.test(r.t)&&r.ch>10&&!f1,"WHO KNOWS WHOM: the whole chain with the line under the made men "+f1);await shot("chain");await shut();
for(const s of ["La Cattedrale","Bone 17"]){await p.evaluate(s=>{manage("crew",s);},s);await wait(300);r=await p.evaluate(()=>{const b=document.querySelector("#v-crew .wk264");return {b:!!b,o:b&&b.offsetParent!==null};});T(r.b&&r.o,"a tile on "+s+" opens it");if(s==="Bone 17")await shot("tile");}
await p.click("#v-crew .wk264").catch(()=>{});await wait(300);r=await p.evaluate(()=>!!document.querySelector("#modal .ch264"));T(r,"and it opens");await shut();

/* 4. somebody finds out */
r=await p.evaluate(()=>{const o={};const d0=day();v264Fix();dice({m:.001,n:.5});let d=d0+1;while(dateOf(d).d!==12)d++;tick264(d-1);o.none=G.v264.op.length;tick264(d);o.n=G.v264.op.length;const x=G.v264.op[0];o.who=N.indexOf(x.n);o.al=last().title;o.li=last().lines.join(" ");o.k=kn(x.n).includes(L);o.kn=knows263(x.n);frac=F0;window.X1=x.n;o.need=needsAll64().filter(y=>y.id==="fo264:"+x.n).length;const hc=G.hc,md=G.made;G.hc={};G.made={};o.veil=veil264();G.hc=hc;G.made=md;return o;});
T(r.none===0&&r.n===1&&r.who>=0&&!r.kn&&/knows who you are/.test(r.al)&&r.need===1&&r.k&&!r.veil,"on the 12th somebody below the line finds out: an alert, Needs you, and he can give your name now");
await p.evaluate(()=>{G.t=day();const o=G.v264.op[0];o.due=day()+20;go64(needsAll64().find(y=>y.id==="fo264:"+X1));});await wait(400);r=await p.evaluate(()=>({n:document.querySelectorAll("#modal [data-fo264]:not([disabled])").length,t:document.querySelector("#modal .pop").textContent}));const f2=await fit(".sg263 button");
T(r.n===4&&/CONVINCE/.test(r.t)&&/FRIGHTEN/.test(r.t)&&/AWAY/.test(r.t)&&/SILENCE/.test(r.t)&&!/SWEAR|oath/i.test(r.t)&&!f2,"the card: convince, frighten, send away or silence, and no oath for having seen something "+f2);await shot("found");
r=await p.evaluate(()=>{const L=speak264(X1);return {n:L.length,know:L.every(x=>knows263(x.n)),b:document.querySelectorAll("#modal [data-sp264]").length,on:document.querySelector("#modal [data-sp264].on").dataset.sp264,last:L[L.length-1].n};});T(r.n>=3&&r.know&&r.b===r.n,"only people who know Luis can speak for him");
{const d=await p.$("#modal .sp264 .dd280");if(d){await d.click();await wait(200);}}await p.click("#modal [data-sp264]:last-of-type");await wait(300);r=await p.evaluate(l=>[document.querySelector("#modal [data-sp264].on").dataset.sp264.endsWith("|"+l),STK32.length],r.last);T(r[0]&&r[1]<=1,"another speaker, other chances");
/* convince: no, then yes */
await p.evaluate(()=>{window.L0=v10LoyOf(X1);dice({talk:.999});});await p.click("#modal [data-fo264$='|talk']");await wait(300);r=await p.evaluate(()=>{const b=document.querySelector("#modal [data-fo264$='|talk']");return {d:b&&b.classList.contains("no")&&do264(X1,"talk")==="",t:b&&b.textContent,op:!!op264(X1)};});T(r.d&&/promised nothing/.test(r.t)&&r.op,"he listens and promises nothing: that way is closed for a while, the others stay");
r=await p.evaluate(()=>{kn264(X1).tr={};dice({talk:.001});const l=v10LoyOf(X1),t=do264(X1,"talk");frac=F0;const o={t,q:kn264(X1).q,k:kn(X1).includes(L),op:!!op264(X1),l:v10LoyOf(X1)-l,made:!!G.made[X1]};let d=day()+1;while(dateOf(d).d!==12)d++;dice({brk:.01,m:.99});tick264(d);o.hold=kn264(X1).q;G.recruits[X1].loy=20;G.trust&&(G.trust[X1]=20);const v=v10LoyOf;v10LoyOf=()=>20;tick264(d);v10LoyOf=v;frac=F0;o.brk=kn264(X1).q;o.op2=!!op264(X1);o.al=last().title;off();return o;});
T(/gave .* word/.test(r.t)&&r.q===1&&!r.k&&!r.op&&r.l>0&&!r.made,"convinced: he gave his word, police get nothing, and he is no made man");
T(r.hold===1&&r.brk===0&&r.op2&&/forgets/.test(r.al),"a word holds while he is loyal, and breaks when he is not");
/* frighten */
r=await p.evaluate(()=>{const w=speak264(X1)[0].n,h=hard262,o={};hard262=n=>n===X1?0:h(n);o.a=ch264(X1,"fear",w);hard262=n=>n===X1?5:h(n);o.b=ch264(X1,"fear",w);hard262=h;kn264(X1).tr={};dice({fear:.001});const l=v10LoyOf(X1);o.t=do264(X1,"fear");o.l=v10LoyOf(X1)-l;o.q=kn264(X1).q;frac=F0;off();return o;});
T(r.a>r.b&&r.q===1&&r.l<0&&/understood/.test(r.t),"frightened: harder with a man who does not scare, and it costs loyalty");
let m0,dl;
/* away */
await p.evaluate(()=>{window.X2=N[14];dice({w:.1});find264(X2,day());frac=F0;off();foundPop264(X2);});await wait(300);m0=await p.evaluate(()=>clean()+G.dirty);await p.click("#modal [data-fo264$='|away']");dl=await pay();
r=await p.evaluate(m0=>{const o={st:crewStatus(X2),b:kn264(X2).back-day(),p:Math.round(m0-clean()-G.dirty),op:!!op264(X2),held:held169(X2)};dice({keep:.01});const d=kn264(X2).back;tick264(d);o.q=kn264(X2).q;o.k=kn(X2).includes(L);frac=F0;return o;},m0);
T(/20,000/.test(dl)&&r.st==="sent away"&&r.b===180&&r.p===20000&&!r.op&&r.held&&r.q===1&&!r.k,"sent away: gone 180 days, nobody questions him; back, he takes the name to the grave");await shut();
r=await p.evaluate(()=>{const x=N[15];dice({w:.1,keep:.99});find264(x,day());do264(x,"away");tick264(kn264(x).back);const o={op:!!op264(x),k:kn(x).includes(L)};frac=F0;settle264(x);delete G.v264.kn[x];G.crewState[x]={st:"idle",until:0};off();return o;});
T(r.op&&r.k,"or the distance changed nothing: he asks for a decision again");
/* silence: the way and the hands */
await p.evaluate(()=>{window.X3=N[16];dice({w:.1});find264(X3,day());frac=F0;off();foundPop264(X3);});await wait(300);await p.click("#modal [data-fo264$='|plan']");await wait(400);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop.bl46");return {w:P&&P.querySelectorAll("[data-tp46]").length,tabs:P&&[...P.querySelectorAll("[data-bt46]")].map(b=>b.dataset.bt46).join(),ow:P&&(P.querySelector(".ow264")||{}).textContent,self:P&&!!P.querySelector('[data-pc46b="'+X3+'"]'),hands:P&&P.querySelectorAll("[data-pc46b]").length};});
T(r.w===8&&r.tabs==="kill"&&/One of ours/.test(r.ow)&&!r.self&&r.hands>=2,"silence is a choice: eight ways, our own hands or a specialist, never himself");
await p.click("#modal [data-tp46='drown']");await wait(300);await p.click("#modal [data-tp46='street']");await wait(300);r=await p.evaluate(()=>{const b=document.querySelector("#bgo46");return {on:b&&!b.disabled,t:(document.querySelector("#modal .ow264")||{}).textContent};});T(r.on&&/One of ours/.test(r.t),"the board stays right when you change the way");await shot("silence");
r=await p.evaluate(()=>[document.querySelector("#bgo46").textContent,document.querySelectorAll("#modal .tg357").length]);if(r[1]>1&&/WHO PULLS/.test(r[0])){await p.click("#modal .tg357 >> nth=0");await wait(300);}m0=await p.evaluate(()=>clean()+G.dirty);await p.click("#bgo46");await wait(300);dl=await pay();
r=await p.evaluate(m0=>{const J=G.v46.jobs.find(j=>j.n===X3),o={j:!!J,p:Math.round(m0-clean()-G.dirty),no:no264(X3),need:needsAll64().some(x=>x.id==="fo264:"+X3)};off();if(J){J.ch=101;res46(J);}o.st=crewStatus(X3);o.in=G.crew.includes(X3);o.kn=!!kn264(X3);off();return o;},m0);
T(r.j&&r.p>0&&/order is given/.test(r.no)&&!r.need,"the order is given and paid; the card rests");T(r.st==="dead"&&!r.in&&!r.kn,"done: he is dead and off the crew");
r=await p.evaluate(()=>{const x=N[17],K0=kin205,A=N[0],o={};kin205=n=>n===x||n==="zz"?[A]:K0(n);o.l=[loud264("🗡️ Shot in the street"),loud264("🗡️ An accident on the stairs")];const l0=v10LoyOf(A);dice({w:.1});find264(x,day());frac=F0;const J={id:"tq",k:"kill",t:"accident",n:x,who:"crew",team:[],d0:day(),d1:day(),ch:101,pr:0,dist:"sla",pl:""};G.v46.jobs.push(J);res46(J);o.same=v10LoyOf(A)===l0;o.d=crewStatus(x);kin205=K0;off();return o;});
T(r.l[0]===1&&r.l[1]===0&&r.same&&r.d==="dead","a quiet way costs nothing among his friends, a loud one does");
r=await p.evaluate(()=>{const x=N[19];dice({w:.1});find264(x,day());frac=F0;const J={id:"tr",k:"kill",t:"street",n:x,who:"crew",team:[],d0:day(),d1:day(),ch:-1,pr:0,dist:"sla",pl:""};G.v46.jobs.push(J);res46(J);const t=last().title;off();const c=openCases().find(c=>c.ppl.some(id=>per(id).crew===x));return {t,in:G.crew.includes(x),w:c&&way264(c),s:c&&sus42(c).map(s=>s.n)};});
T(!r.in&&/ran to the police/.test(r.t)&&r.w&&r.w.k==="rat"&&r.s.includes("Luis Virelli"),"a failure runs to the police, and that file reaches Luis");
r=await p.evaluate(()=>{const n=N[0],o=tg46(n);return [o.ok,!!o.ours];});T(!r[0]&&r[1],"anybody else of ours is still judged by the Circle only");
/* no word */
r=await p.evaluate(()=>{const x=N[18];dice({w:.1});find264(x,day());frac=F0;const o=op264(x).due;tick264(o+1);off();window.X4=x;return {op:!!op264(x),k:kn(x).includes(L)};});
T(!r.op&&r.k,"no word from you: he stays, and can give your name");
await p.evaluate(()=>{pf40(X4);});await wait(600);r=await p.evaluate(()=>{const e=document.querySelector("#modal .kn263");return {t:e&&e.textContent,b:e&&!!e.querySelector("[data-kn264]"),c:e&&!!e.querySelector("[data-ch264]")};});
T(/should not/.test(r.t)&&r.b&&r.c,"his file says it, with DECIDE and the chain");await shot("file");await p.click("#modal [data-kn264]").catch(()=>{});await wait(300);r=await p.evaluate(()=>document.querySelectorAll("#modal [data-fo264]").length);T(r===4,"DECIDE still works later");await shut();
/* old save, quiet days */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v264;G=upgrade(o);men169.k=null;let e="";try{for(let i=0;i<40;i++){G.t+=1;dayTick(day());off();}renderAll();}catch(x){e=x.message;}return {e,v:!!G.v264};});
T(!r.e&&r.v,"an old save loads and lives forty days");
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log(`${ok} ok, ${bad} bad`);await b.close();process.exit(bad?1:0);})();
