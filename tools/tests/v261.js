// v261 (Session 123): the temper of a gang in play (how soon, how often, the price, the quiet, the eyes, who dies, the hit first) and a tip that ends in court.
// Run: node v261.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
p.on('console',m=>{if(m.type()==='warning'&&/v261/.test(m.text()))errs.push(m.text());});
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V261!=='undefined');await p.waitForTimeout(600);
await p.evaluate(()=>{G=newState("GG-t261");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await p.waitForTimeout(500);
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
await p.evaluate(()=>{v130Fix().mig=1;G.cash=5e7;G.dirty=3e6;const V=v138Fix();V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;
	window.day=()=>Math.floor(G.t);window.F0=frac;
	window.days=n=>{const ss=storyShow;storyShow=function(){};for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}storyShow=ss;document.querySelector("#modal").classList.remove("on");};
	window.dice=(v)=>{frac=function(...k){for(const x in v)if(k.includes(x))return v[x];return F0(...k);};};
	window.crew=(dist,n,prod)=>{for(let i=0;i<n;i++){const N=[0,1,2,3,4].map(j=>"Tst"+dist+i+" Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});startLine("own_h24",prod||"coke",0,0,N);adopt24();const c=G.sc24.crews[G.sc24.crews.length-1];c.dist=dist;}};
	window.file=(kind,dist,st)=>{TR140.on=1;let c;try{c=case17Add(kind,"A report was written.",0,dist||"sla",{wit:0,title:"Test "+kind+" "+(++window.NF)});}finally{TR140.on=0;}delete c.tr140;c.stage=st||0;c.prog=40;c.stall=0;return c;};window.NF=0;});

/* 1. everybody has a temper */
r=await p.evaluate(()=>{const O=[...orgs34().values()].filter(o=>o.kind!=="own"),no=O.filter(o=>!TM261[TMK261[o.n.replace(/'/g,"\u2019")]]).map(o=>o.n),K={};O.forEach(o=>{const k=TMK261[o.n.replace(/'/g,"\u2019")];K[k]=(K[k]||0)+1;});return {n:O.length,no,K,own:tmk261("bone17"),la:gangs139().map(f=>tmk261(f))};});
T(r.n>=266&&!r.no.length&&Object.keys(r.K).length===7&&!r.own,"all "+r.n+" organisations have one of the seven tempers, we have none");
T(new Set(r.la).size===7,"all seven stand in Los Angeles");
/* 2. the numbers: the same dice, another temper */
r=await p.evaluate(()=>{crew("sla",3);const f="crips",n=FAC[f].n,was=TMK261[n];allow138=(a=>function(x){return x===f?2:a.apply(this,arguments);})(allow138);take138=(a=>function(x){return x===f?{v:.3,d:"sla"}:a.apply(this,arguments);})(take138);const out={};
	for(const k of ["",...Object.keys(TM261)]){TMK261[n]=k;const D=[],S=[],SK=[];let pr=0,gap=0;const N=300;for(let i=0;i<N;i++){const V=v138Fix();V.mv=[];V.o[f]={st:1,d:-99,low:0,paid:0,ref:0,pd:0};const m=mkMove138(f,1000+i);if(!m)continue;D.push(m.due-1000-i);S.push(m.seen);pr=m.price;gap+=v139Fix().x||0;
			V.o[f]={st:0,d:-99,low:0,paid:0,ref:0,pd:0};const m2=mkMove138(f,1000+i);SK.push(m2&&m2.k!=="warn"?1:0);}
		const A=x=>x.reduce((s,y)=>s+y,0)/x.length,P=price138(f);const V=v138Fix();V.o[f]={st:0,d:-99,low:0,paid:0,ref:0,pd:0};const c=crewsIn24("sla")[0],m={id:"mx",f,k:"push",t:c.id,dist:"sla",price:100,st:1};V.mv=[m];const d0=day();pay138("mx");
		out[k||"none"]={due:+A(D).toFixed(2),seen:+A(S).toFixed(2),skip:+A(SK).toFixed(2),price:P,quiet:V.o[f].paid-d0,push:+pushCh138({f,k:"push",t:c.id,dist:"sla"}).toFixed(3)};}
	TMK261[n]=was;v138Fix().mv=[];G.alerts=[];document.querySelector("#modal").classList.remove("on");return out;});
T(r.hot.due<r.none.due*.75&&r.patient.due>r.none.due*1.3&&r.hot.skip>.25&&r.none.skip===0,"the hot-headed come sooner and skip the price; the patient wait");
T(r.quiet.seen<r.none.seen-.08&&r.proud.seen>r.none.seen+.2&&r.hot.seen>r.none.seen+.08,"the quiet are seen less, the proud and the hot-headed more");
T(r.trade.quiet===45&&r.none.quiet===30&&r.trade.price<=r.none.price&&r.cruel.price>=r.none.price&&r.soldier.push>r.none.push&&r.trade.push<r.none.push,"business first: 45 quiet days for less; the drilled push harder");
r=await p.evaluate(()=>{const f="crips",n=FAC[f].n,was=TMK261[n],id=blds138()[0],O={};for(const k of ["","patient","quiet"]){TMK261[n]=k;O[k||"none"]=find138(id,f);}
	/* who dies, money after blood */TMK261[n]="cruel";const V=v138Fix(),crews=crewsIn24("sla");allow138=(a=>function(x){return x===f?3:a.apply(this,arguments);})(allow138);V.o[f]={st:2,d:-99,low:0,paid:0,ref:0,pd:0};V.pk={};const m=mkMove138(f,2000);O.cr={k:m&&m.k,p:m&&m.price};TMK261[n]="hot";V.mv=[];V.o[f]={st:2,d:-99,low:0,paid:0,ref:0,pd:0};const h=mkMove138(f,2000);O.ho={k:h&&h.k,p:h&&h.price};
	/* our hit first */TMK261[n]="soldier";V.mv=[];const x={id:"q1",f,k:"push",dist:"sla",due:day()+5,seen:1};dice({off261:.7});O.stay=off261(x);const a=G.alerts[G.alerts.length-1];O.al=a&&a.title;dice({off261:.3});O.off=off261({id:"q2",f,due:day()});TMK261[n]="hot";dice({off261:.99});O.hotOff=off261({id:"q3",f,due:day()});frac=F0;TMK261[n]=was;V.mv=[];return O;});
T(r.patient>r.none&&r.quiet>r.none,"the patient and the quiet find our houses more often");
T(r.cr.k==="push2"&&r.cr.p===0&&r.ho.p>0,"the cruel take no money from the third step on");
T(r.stay===false&&/come all the same/.test(r.al)&&r.off===true&&r.hotOff===true,"our hit first does not always stop the drilled");
/* 3. what the player sees */
await p.evaluate(()=>{const V=v138Fix();V.mv=[];const c=crewsIn24("sla")[0];V.o.crips={st:2,d:0,low:0,paid:0,ref:0,pd:0};V.mv.push({id:"mm1",f:"crips",st:2,k:"push",t:c.id,dist:"sla",d0:day(),due:day()+5,seen:1,price:3000,roll:.5,roll2:.5,roll3:.5,ans:""});});
await go("under","Street War");r=await p.evaluate(()=>{const e=document.querySelector(".view.page.on .tm261"),s=document.querySelector(".view.page.on");return {t:e&&e.textContent,tip:e&&e.dataset.tip,over:s.scrollHeight-s.clientHeight,tut:/TEMPER:/.test(TUTOR["under|Street War"])};});
T(/Hot-headed/.test(r.t||"")&&/WHAT WORKS/.test(r.tip)&&r.tut&&r.over<=2,"Street War: the chip next to the gang, its numbers on hover, no scroll");
await p.evaluate(()=>pop138("mm1"));await p.waitForTimeout(400);r=await p.evaluate(()=>{const b=document.querySelector("#modal .cd138 .tm261"),P=document.querySelector("#modal .pop").getBoundingClientRect(),q=b&&b.getBoundingClientRect(),d=b&&b.closest("div").getBoundingClientRect();return {t:b&&b.textContent,in:q&&q.right<=d.right+2&&q.bottom<=d.bottom+2,P:[P.bottom,innerHeight]};});
T(/Hot-headed/.test(r.t||"")&&r.in&&r.P[0]<=r.P[1],"the card of their move says who they are, inside its box");
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+"/v261_move.png"});
for(const id of ["crips","sinaloa"]){await shut();await p.evaluate(id=>{const o=[...orgs34().values()].find(o=>o.fac===id);org34(o.id);},id).catch(()=>{});await p.waitForTimeout(1500);await p.evaluate(()=>{const e=document.querySelector("#modal .cr261");e&&e.scrollIntoView({block:"nearest"});});
	r=await p.evaluate(()=>{const e=document.querySelector("#modal .cr261");const q=e&&e.getBoundingClientRect(),P=document.querySelector("#modal .pop"),x=P&&P.getBoundingClientRect();return {t:e&&e.textContent.slice(0,160),n:document.querySelectorAll("#modal .cr261").length,in:q&&x&&q.bottom<=x.bottom+1&&q.height>20};});
	T(r.n===1&&/What works/.test(r.t||"")&&r.in,"the file of "+id+" says its temper and what works");if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+"/v261_file_"+id+".png"});}
await shut();
/* 4. the tip: believed → they dig */
r=await p.evaluate(()=>{const c=file("murder","sla",1);window.C1=c.id;const f="crips";dice({tp144:0,tpl144:.99});tip144(c.id,f);frac=F0;document.querySelector("#modal").classList.remove("on");const R=c.rc261;return {sus:c.sus,R,ch:ch261(c),d:R.due-day(),need:needMore261(c)};});
T(r.sus==="crips"&&r.R.st==="dig"&&r.d>=21&&r.d<=42&&r.ch.v>=35,"a believed tip opens a file on the rival, "+r.d+" days, a charge "+r.ch.v+" in 100");
r=await p.evaluate(()=>{const c=caseOf(C1);G.dintel=G.dintel||{};const a=intelOf;window.I0=a;intelOf=function(d,f){return f==="crips"?60:a.apply(this,arguments);};return {no:needMore261(c),v:ch261(c).v};});T(!r.no&&r.v===65,"what we know of them counts half (65), and opens the second envelope");
await p.evaluate(()=>{G.ui.c17=C1;});await go("fin","Cases");r=await p.evaluate(()=>{const e=document.querySelector(".view.page.on .st261"),b=e&&e.querySelector("[data-mr261]");return {t:e&&e.textContent,b:!!b,money:clean()+G.dirty};});const m0=r.money;
T(/dig into/.test(r.t||"")&&r.b,"the file on the page says it, with the button");if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+"/v261_case.png"});
/* the pay button with a real click through the deal sheet */
/* on a full page the file is folded into its own tab: open it as a player does */if(!await p.isVisible(".view.page.on [data-mr261]")){const n=await p.evaluate(()=>{window.TB=[...document.querySelectorAll(".view.page.on button,.view.page.on [role=tab]")].filter(b=>b.offsetParent&&!b.dataset.co17&&!b.closest(".subs,.subs26,header")&&/^\W*Test murder/.test(b.textContent));return TB.map(b=>b.textContent.trim().slice(0,40));});console.log("  tabs",JSON.stringify(n));for(let i=0;i<n.length&&!await p.isVisible(".view.page.on [data-mr261]");i++){await p.evaluate(i=>TB[i]&&TB[i].isConnected&&TB[i].click(),i);await p.waitForTimeout(400);}}if(!await p.isVisible(".view.page.on [data-mr261]")){for(let i=0;i<12&&!await p.isVisible(".view.page.on [data-mr261]");i++){await p.evaluate(i=>{const q=[...document.querySelectorAll(".view.page.on [data-b71]")].filter(b=>b.offsetParent),k=q.map(b=>b.classList.contains("on")).lastIndexOf(true),b=q[k<0?i:k+1];if(b)b.click();},i);await p.waitForTimeout(300);}await p.waitForTimeout(400);}await p.click(".view.page.on [data-mr261]");await p.waitForTimeout(500);r=await p.evaluate(()=>({t:(document.querySelector("#deal72")||{textContent:""}).textContent.slice(0,400),on:!!document.querySelector("#deal72.on"),more:caseOf(C1).rc261.more||0}));
T(r.on&&/second envelope/i.test(r.t)&&!r.more,"the deal sheet comes first");
await p.click("#deal72 [data-d72='ok']");await p.waitForTimeout(600);
r=await p.evaluate(()=>({more:caseOf(C1).rc261.more,v:ch261(caseOf(C1)).v,m:clean()+G.dirty}));T(r.more===1&&r.v===90&&Math.abs(m0-r.m-10000)<1,"paid $10,000 once: the charge stands at 90");
/* 5. charged, tried, sentenced: our file closes */
r=await p.evaluate(()=>{const c=caseOf(C1);dice({chg261:0,guilty:0});days(c.rc261.due-day()+1);const z=r251(c.rc261.z);const a={st:c.rc261.st,z:z&&{n:z.n,org:z.org,src:z.src,nd:z.nd,st:z.st,no:z&&who249(z.n).org}};days(3);a.st2=z&&z.st;for(let i=0;i<90&&z&&!["in","life","row","free"].includes(z.st);i++)days(1);frac=F0;return Object.assign(a,{end:z&&z.st,y:z&&z.y,closed:c.closed,why:c.why,jail:z&&out125(z.n)});});
T(r.st==="chg"&&r.z&&r.z.src==="tip"&&r.z.nd===1,"they charge a named man: "+(r.z||{}).n);T(["chg","tri"].includes(r.st2),"he is arrested");
T(r.end==="in"&&r.closed>0&&/sits for it/.test(r.why)&&r.jail==="jail","he is sentenced and sits, and our file is closed");
/* 6. not guilty, and a trail that goes cold */
r=await p.evaluate(()=>{const c=file("robbery","sla",1);dice({tp144:0,tpl144:.99,chg261:0,guilty:.999});tip144(c.id,"crips");document.querySelector("#modal").classList.remove("on");c.rc261.due=day()+1;days(1);const z=r251(c.rc261.z);let p0=0;for(let i=0;i<90&&z&&z.st!=="free";i++){p0=c.prog;days(1);}const a={st:z&&z.st,rc:c.rc261.st,sus:c.sus,d:c.prog-p0,open:!c.closed};
	const c2=file("violent","sla",1);dice({tp144:0,tpl144:.99,chg261:.999});tip144(c2.id,"crips");document.querySelector("#modal").classList.remove("on");c2.rc261.due=day()+1;days(1);frac=F0;a.cold=[c2.rc261.st,c2.sus,twait144(c2)];a.al=G.alerts.map(x=>x.title).filter(x=>/went cold/.test(x)).length;return a;});
T(r.st==="free"&&r.rc==="walk"&&!r.sus&&r.d>=12&&r.open,"not guilty: they look at us again, +12");T(r.cold[0]==="cold"&&!r.cold[1]&&r.cold[2]>=59&&r.al>=1,"no name that holds: the trail goes cold and says so");
/* 7. a big file loses a piece only */
r=await p.evaluate(()=>{const c=file("murder","sla",3);c.prog=80;dice({tp144:0,tpl144:.99,chg261:0,guilty:0});tip144(c.id,"crips");document.querySelector("#modal").classList.remove("on");c.rc261.due=day()+1;days(1);const z=r251(c.rc261.z);c.prog=80;const p0=c.prog;z.st="tri";sentence251(z,day());frac=F0;document.querySelector("#modal").classList.remove("on");return {open:!c.closed,d:p0-c.prog,st:c.rc261.st,s:strip261(c)};});
T(r.open&&r.d===30&&r.st==="sit"&&/sits for a part/.test(r.s),"a file past the detective's desk stays open and loses 30");
/* 8. the leaders' files and prompts agree; the 18th Street line */
r=await p.evaluate(()=>{intelOf=I0;const N=[...reg118().ix.keys()].filter(n=>lkr240(n));let bad=0,suit=0;N.forEach(n=>{if(JSON.stringify(lk4_119(n))!==JSON.stringify(look240(n)))bad++;if(/suit on weekdays/.test(JSON.stringify(bg8_119(n))))suit++;});return {n:N.length,bad,suit};});
T(r.n>=597&&!r.bad&&!r.suit,"all "+r.n+" leaders' files read as their portrait prompts");
/* 9. an old save, a month, the map window */
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));C17().cases.forEach(c=>{delete c.rc261;});days(31);return {d:day(),c:(C17().cases||[]).length};});T(r.d>30,"a month runs on a save without the new fields");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\nv261: ${ok} ok, ${bad} bad`);await b.close();process.exit(bad?1:0);})();
