// v322 (Session 123): cases, how they start and how we are safe. A new file is a secret (no page, no alert, no NEEDS YOU) until somebody of ours hears of it
// or the police are a step further; the early warning line and its pop-up, paid with a real click through the deal sheet; protection by levels, paid by the month,
// what it does to new files, to their proof and to the trail; seized loads, sales, labs, guns, a jailbreak and a refused envelope lead to a file;
// THIS WEEK in a case file; an old save keeps its open files.
// Run: node v322.js   (SHOT=<folder> saves pictures, GGF=<file> tests another copy, H=<height>, OLD=<older game file> makes the old save there)
const {chromium}=require('playwright');const path=require('path');
let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
const URL='file://'+(process.env.GGF||path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));
(async()=>{const b=await chromium.launch();const errs=[];
const open=async(st,url)=>{const ctx=await b.newContext({viewport:{width:2515,height:+(process.env.H||1331)}});await ctx.addInitScript(s=>{try{localStorage.setItem("gg-in321","0");}catch(e){}if(s&&!sessionStorage.getItem("m")){localStorage.setItem(s[0],s[1]);sessionStorage.setItem("m","1");}},st);
	const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'&&/^v(1[4-9]\d|2\d\d|3\d\d)\w? /.test(m.text()))errs.push(m.text());});await p.goto(url||URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V320!=='undefined');
	await p.evaluate(()=>{showDinner33=brief64=paper=storyShow=storyDaily=show245=function(){};window.off=()=>{STK32.length=0;document.querySelector("#modal").classList.remove("on");};window.days=n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(G.t);}off();};
		window.fresh=(s,cash)=>{off();G=newState(s||"GG-t322");start();pause();off();G.cash+=cash==null?5e6:cash;G.dirty+=cash==null?5e6:0;G.payroll=G.payroll||{};G.honest=G.honest||{};v130Fix().mig=1;v322Fix();};
		window.AL=[];const a=alert;alert=function(o){AL.push(o&&o.title||"");return a.apply(this,arguments);};window.raw=()=>G.cs17.cases;
		window.man=(role,f)=>W2.bribes.find(b=>b.role===role&&!b.honest&&!G.payroll[b.id]&&(!f||f(b)));
		window.fit=()=>{const P=document.querySelector("#modal > .pop"),R=P.getBoundingClientRect(),o=[];if(R.left<-1||R.top<-1||R.right>innerWidth+1||R.bottom>innerHeight+1)o.push("outside");P.querySelectorAll("b,span,button,em,strong,td,th").forEach(e=>{if(e.offsetWidth&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=="inline")o.push((e.className||e.tagName)+" cut: "+e.textContent.slice(0,40));});const bd=P.querySelector(".bd62");if(bd&&bd.scrollHeight>bd.clientHeight+3)o.push("scrolls "+(bd.scrollHeight-bd.clientHeight));return o;};});return p;};
const p=await open(),wait=ms=>p.waitForTimeout(ms),shot=async n=>{if(process.env.SHOT){await p.mouse.move(4,4);await wait(500);await p.screenshot({path:process.env.SHOT+'/v322_'+n+'.png'});}};
const pay=async()=>{await p.waitForSelector("#deal72 [data-d72='ok']",{timeout:8000});await p.mouse.move(4,4);await p.click("#deal72 [data-d72='ok']");await wait(400);};

console.log("1. A new file is a secret");
r=await p.evaluate(()=>{fresh();AL.length=0;const n0=(G.news16||[]).length;const c=case17Add("drug","A courier was stopped with 2 kg.",12,"sla",{});window.C=c.id;const seen=openCases().length,all=G.cs17.cases.length;manage("fin","Cases");const pg=document.querySelector(".view.page.on").innerText,need=needsAll64().filter(x=>JSON.stringify(x).includes(c.title)).length,tile=(TILE26["fin|Cases"]||(()=>["0"]))();return {seen,all,find:!!caseOf(c.id),al:AL.slice(),pg:pg.includes(c.title),need,tile:String(tile&&tile[0]),day:AL322};});
T(r.seen===0&&r.all===1&&r.find&&r.al.length===0&&!r.pg&&!r.need&&r.day===0,"no page, no alert, nothing in NEEDS YOU; the game itself still finds it");
r=await p.evaluate(()=>{let inDay=0;const L=listen322;listen322=function(d){inDay=openCases().length;return L(d);};days(1);listen322=L;return [inDay,openCases().length,G.v322.n];});
T(r[0]===1&&r[1]===0,"the day works on it as on every file, the pages do not show it");
r=await p.evaluate(()=>{const c=caseOf(C),f=frac;frac=function(s,k){return k==="hr322"?1:f.apply(this,arguments);};try{days(3);const a=!!c.hd322;AL.length=0;c.stage=1;days(1);return {a,b:!!c.hd322,s:c.sr322,n:openCases().length};}finally{frac=f;}});
T(r.a&&!r.b&&r.s&&!r.s.n&&!r.s.t&&r.n===1,"with nobody who listens we hear of it when it is a step further");

console.log("2. Heard through a source");
r=await p.evaluate(()=>{fresh();const d=man("det",x=>x.scope==="d:sla")||man("det",x=>has322(x,0,spot322("sla")));G.payroll[d.id]=1;const c=case17Add("drug","A courier was stopped with 2 kg.",12,"sla",{});window.C=c.id;days(1);const f=frac;AL.length=0;frac=function(s,k){return k==="hr322"||k==="hw322"?0:f.apply(this,arguments);};try{if(c.hd322)days(1);}finally{frac=f;}const N=needsAll64().find(x=>x.id==="hd322:"+c.id);return {who:d.n,s:c.sr322,al:AL.filter(t=>/^New file/.test(t)),n:N&&[N.t,N.s],vis:openCases().length,hid:c.hd322||0};});
T(r.s&&r.s.n===r.who&&r.al.length===1&&r.n&&r.vis===1&&!r.hid,"a detective of ours tells us: alert and NEEDS YOU with the name");
r=await p.evaluate(()=>{const x=needsAll64().find(x=>x.id==="hd322:"+C);go64(x);return [G.ui.c17===C,!!needsAll64().find(x=>x.id==="hd322:"+C)];});await wait(500);
T(r[0]&&!r[1],"a click opens that file, and the line is gone");
r=await p.evaluate(()=>{off();fresh("GG-t322b");const out=[];["threat41"].forEach(k=>{});const c=case17Add("drug","x",10,"sla",{arrested:["Marco Virelli"]});out.push(!!c.hd322);const d=case17Add("violent","y",10,"carson",{});alert({ic:"📁",cat:"law",title:"It went wrong",lines:["A violent case is open."]});out.push(!!d.hd322);const e=case17Add("robbery","z",10,"dtla",{});alert({ic:"☀️",title:"A sunny day",lines:["Nothing."]});out.push(!!e.hd322);return out;});
T(!r[0]&&!r[1]&&r[2],"an arrest and a file the game speaks of are known at once, another one stays secret");

console.log("3. The early warning line");
r=await p.evaluate(()=>{off();fresh();manage("fin","Bribes & Law");return net322().map(n=>[n.s[0],n.p]);});await wait(700);
T(r.length===4&&r.slice(1).every(x=>x[0]==="OPEN"),"at the start the city, the state and the federal circle are open");
await p.click('.view.page.on [data-ew322="1"]');await wait(600);r=await p.evaluate(()=>[fit(),document.querySelectorAll("#modal [data-ap322]").length,document.querySelectorAll("#modal .tw322 th").length,document.querySelector("#modal .pn24[data-p24]")?1:0]);await shot("warning");
T(!r[0].length&&r[1]>0&&r[3],"its pop-up: who watches, who could, with column titles and names to click");
r=await p.evaluate(()=>{const b=document.querySelector("#modal [data-ap322]:not(.no282)");b.id="pay1";window.B1=b.dataset.ap322;return [watch322(1,spot322("sla")).p,clean()+G.dirty,bprice(bb41(B1))];});const w0=r;await p.click("#pay1");await pay();
r=await p.evaluate(()=>[onPay(B1)||(G.honest||{})[B1],watch322(1,spot322("sla")).p,clean()+G.dirty,0]);if(await p.evaluate(()=>{const b=!document.querySelector("#modal.on .p322");if(b)back110();return b;}))await wait(500);r[3]=await p.evaluate(()=>{const q=document.querySelector("#modal.on .p322");return q&&!q.querySelector(`[data-ap322="${B1}"]`)?1:0;});
T(r[0]&&(r[1]>w0[0]||w0[1]-r[2]>=0)&&r[3]===1,"PAY goes through the deal sheet, the pop-up stays open with the new state");
r=await p.evaluate(()=>{const S=spot322("sla"),o=[];[["det",0],["capt",1],["ag",2],["usatty",3]].forEach(([k,l])=>{const x=man(k,b=>has322(b,l,S)&&hears322(b,l,S)>0);const a=watch322(l,S).p;if(x)G.payroll[x.id]=1;o.push([k,!!x,a,watch322(l,S).p]);});return o;});
T(r.every(x=>x[1]&&x[3]>x[2]),"a detective, a captain, a state attorney and a US attorney each close their own circle");
r=await p.evaluate(()=>{const far=spot322("sla").slice();const C=[...cities90().values()].find(c=>c.ctry!==USA23&&c.units&&c.units.length);const S=[C.units[0],C.n,C.ctry,C.cont];return [C.n,watch322(1,S).L.map(x=>x.t),watch322(3,S).L.map(x=>x.t)];});
T(!r[1].some(t=>/captain/i.test(t))&&!r[2].some(t=>/US Attorney/i.test(t)),"our people in Los Angeles hear nothing of another country");

console.log("4. Protection");
await p.evaluate(()=>{off();fresh();manage("fin","Protection");});await wait(700);
r=await p.evaluate(()=>({rows:document.querySelectorAll(".view.page.on [data-pr322]").length,ew:document.querySelectorAll(".view.page.on [data-ew322]").length,over:document.querySelector(".view.page.on").scrollWidth>document.querySelector(".view.page.on").clientWidth+2,h1:document.querySelector(".view.page.on").scrollHeight-document.querySelector(".view.page.on").clientHeight}));await shot("protection");
T(r.rows===7&&r.ew===4&&!r.over&&r.h1<4,"seven kinds of protection on one page, nothing cut");
await p.click('.view.page.on [data-pr322="sw"]');await wait(500);r=await p.evaluate(()=>[fit(),document.querySelectorAll("#modal .lv322>button").length,clean()+G.dirty,cost322("sw",2)]);await shot("level");const m0=r[2],c2=r[3];
T(!r[0].length&&r[1]===4,"a pop-up with four steps");
await p.click('#modal [data-pb322="sw|2"]');await pay();r=await p.evaluate(()=>[G.v322.pr.sw,clean()+G.dirty,(G.out14||{}).prot322||0]);
T(r[0]===2&&Math.abs(m0-r[1]-c2)<1&&r[2]===c2,"two levels up with a real click: the first month is paid and in the books");
await p.click('#modal [data-pb322="sw|1"]');await wait(300);r=await p.evaluate(()=>[G.v322.pr.sw,clean()+G.dirty]);T(r[0]===1&&Math.abs(m0-r[1]-c2)<1,"a level down is free");
r=await p.evaluate(()=>{off();fresh();G.v322.pr={lw:1,ph:1};const m=clean()+G.dirty;let n=0;const o=month322;month322=function(){const a=clean()+G.dirty;o();n+=a-clean()-G.dirty;};try{days(62);}finally{month322=o;}const s=sum322();G.cash=0;G.dirty=0;AL.length=0;month322();return {n,s,pr:G.v322.pr,al:AL.slice()};});
T(r.n===2*r.s&&!r.pr.lw&&r.al.some(t=>/Protection stopped/.test(t)),"on the first of every month; without money it stops, with an alert");
r=await p.evaluate(()=>{fresh();const o={k0:keep322("drug"),c0:cut322("wire")};const c=case17Add("drug","A tap.",20,"sla",{});c.ev.forEach(e=>e.st="open");delete c.hd322;count322();if(c.tr140)c.tr140.us=1;const a=Object.values(caseRows(c)).reduce((s,v)=>s+v,0);G.v322.pr=Object.fromEntries(PR322.map(r=>[r[0],3]));o.k1=keep322("drug");o.c1=cut322("wire");o.m=keep322("murder");const R=caseRows(c);o.row=R["Our protection"];o.a=a;o.b=Object.values(R).reduce((s,v)=>s+v,0);
	let n=0,K=0;for(let i=0;i<300;i++){const m=raw().length,x=case17Add("drug","Nr "+i,5,"sla",{title:"T"+i});if(raw().length>m){n++;if(x.closed)K++;}x.closed=1;}o.kept=K/n;o.v=G.v322.kept;return o;});
T(r.k0===0&&r.c0===0&&r.k1>.3&&r.k1<=.45&&r.m<r.k1&&r.c1>.3&&r.row<0&&r.b<r.a&&Math.abs(r.kept-r.k1)<.1&&r.v>0,"all at the top: up to 45% fewer files, weaker proof, a slower file");
r=await p.evaluate(()=>{fresh();const c=trail140("kill",{n:"Reggie Banks",kind:"rival",dist:"sla",by:"x"});c.tr140.i=1;const a=linkCh140(c);G.v322.pr={lu:3,cl:3};return [a,linkCh140(c),!!c.hd322];});
T(r[0]>0&&r[1]<r[0]&&r[2],"nobody near Luis and small cells: the trail to us needs longer");

console.log("5. More that leads to a file");
r=await p.evaluate(()=>{fresh();const o={};const K=[["weed",2],["coke",40],["coke",400]].map(([p,k])=>{const x=kg322(k,p,"carson","at the harbour"),w=Math.max(...x.ev.map(e=>e.w));x.closed=1;o.k=x.kind;return w;});o.kg=K;
	const f=frac;frac=function(s,k){return /^(rf|gn|sl|lb)322$/.test(k)?0:f.apply(this,arguments);};try{let n=raw().length;const g=W2.bribes.find(x=>x.honest&&!onPay(x.id));raw().forEach(c=>c.closed=1);bribeNeed=()=>[];approach(g.id);off();o.env=[raw().length-n,raw()[raw().length-1].title,g.n,!!(G.honest||{})[g.id]];raw().forEach(c=>c.closed=1);n=raw().length;sales322(31,5e5);o.sell=raw().length-n;raw().forEach(c=>c.closed=1);n=raw().length;sales322(31,5e4);o.low=raw().length-n;const w=(G.ai16.wars||[])[0];if(w){raw().forEach(c=>c.closed=1);n=raw().length;gun322(w.id,w.a);o.gun=raw().length-n;}}finally{frac=f;}return o;});
T(r.kg[0]<=r.kg[1]&&r.kg[1]<r.kg[2]&&r.k==="drug","a seized load, heavier with every kilo");
T(r.env[3]&&r.env[0]===1&&r.env[1].includes(r.env[2]),"a refused envelope can be written down");T(r.sell>=1&&r.low===0,"large sales can, small ones do not");T(r.gun===undefined||r.gun===1,"guns sold to a gang");
r=await p.evaluate(()=>{const s=document.documentElement.innerHTML.length?[tickShips,step175,hubDaily31,free99].map(f=>String(f).length):[];const src=[...document.scripts].map(x=>x.textContent).join("\n");return ["kg322(s.kg","kg322(lost,","kg322(lost.reduce","kg322(x.kg","gun322(id,f)","The jailbreak"].map(k=>src.includes(k));});
T(r.every(Boolean),"the four kinds of seizure, the crate of guns and the jailbreak are wired");

console.log("6. This week");
r=await p.evaluate(()=>{fresh();v9Pool().slice(0,6).forEach(c=>{try{v9Hire(c.id);}catch(e){}});const c=case17Add("murder","A body on Florence Avenue.",18,"sla",{vict:"Reggie Banks"});hear322(c,{n:man("det").n,t:"Detective"});if(c.tr140)c.tr140.us=1;days(9);if(c.closed)c.closed=0;off();G.ui.c17=c.id;manage("fin","Cases");const W=grew322(c);return {n:c.wk322.length,s:W.s,sum:W.R.reduce((a,x)=>a+x[1],0),t:document.querySelector(".view.page.on").innerHTML.includes("wk322"),rows:W.R.length};});await wait(700);
T(r.n===7&&Math.abs(r.s-r.sum)<.01&&r.t&&r.rows>0,"seven days of causes in the case file");
r=await p.evaluate(()=>{const P=document.querySelector(".view.page.on"),t=[...P.querySelectorAll(".wk322 th")].map(x=>x.textContent);return {t,over:P.scrollWidth>P.clientWidth+2,cut:[...P.querySelectorAll(".wk322 td,.wk322 th,.wk322 b")].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=="inline").length};});await shot("week");
T(r.t.includes("Cause")&&r.t.includes("Through")&&!r.over&&!r.cut,"what raised it, who may talk, through whom we heard of it");

console.log("7. Saves");
const op=await open(null,process.env.OLD?'file://'+process.env.OLD:null);const sv=await op.evaluate(old=>{fresh("GG-old322");try{localStorage.setItem("gg-hd322","0");}catch(e){}case17Add("drug","A courier.",12,"sla",{});case17Add("murder","A body.",12,"carson",{vict:"Reggie Banks"});days(5);if(!old)delete G.v322;const s=JSON.stringify(G);localStorage.removeItem("gg-hd322");return [SAVE_KEY,s,G.cs17.cases.filter(c=>!c.closed).length];},!!process.env.OLD).catch(async e=>{return op.evaluate(()=>{off();G=newState("GG-old322");start();pause();case17Add("drug","A courier.",12,"sla",{});case17Add("murder","A body.",12,"carson",{vict:"Reggie Banks"});for(let i=0;i<5;i++){G.t=Math.floor(G.t)+1;dayTick(G.t);}off();return [SAVE_KEY,JSON.stringify(G),G.cs17.cases.filter(c=>!c.closed).length];});});await op.context().close();
const q=await open([sv[0],sv[1]]);r=await q.evaluate(()=>{off();pause();const a=openCases().length;days(3);const c=case17Add("robbery","New.",9,"dtla",{});return {a,seed:G.seed,hid:!!c.hd322,v:!!G.v322};});
T(r.seed==="GG-old322"&&r.a===sv[2]&&r.hid&&r.v,"an old save keeps its open files in sight; a new one is a secret");
r=await q.evaluate(()=>{const s=JSON.stringify(G);G=upgrade(JSON.parse(s));const a=openCases().length,b=G.cs17.cases.filter(c=>c.hd322).length;days(35);return {a,b,n:G.v322.n};}).catch(e=>e.message);
T(r.b===1,"a secret stays one in the save");await q.context().close();
r=errs.filter((e,i)=>errs.indexOf(e)===i);T(!r.length,"no errors");
console.log(`v322: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})().catch(e=>{console.log("CRASH",e.message.slice(0,1500));process.exit(1);});
