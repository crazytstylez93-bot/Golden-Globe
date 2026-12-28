// v299: the small faults (names that stay after a reload, new officials abroad with names of their country, one search field in the
// seat picker) and the speed pass (one change never restyles the whole page; pages and pop-ups open quickly).
// Run: node v299.js   (SLOW=<n> multiplies the time limits on a slow machine)
const {chromium}=require('playwright');const path=require('path');const U='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}},K=+(process.env.SLOW||1);
(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:2515,height:1331}}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
const up=async q=>{await q.goto(U);await q.waitForFunction(()=>typeof G!=='undefined'&&G);await q.waitForTimeout(800);};await up(p);
console.log("Names");
const a=await p.evaluate(()=>{G=newState("GG-my7i7r69");start();$("#modal").classList.remove("on");pause();const n=fill128().stay.map(x=>x.id+"|"+x.n),m=new Map(W2.bribes.map(b=>[b.id,b.n]));for(let i=0;i<36;i++){G.t+=1;dayTick(Math.floor(G.t));}
	const ab=W2.bribes.find(x=>/^c:/.test(x.scope)&&ctry299(x)&&ctry299(x)!=="Mexico"),r=rng("t299"),L=[];for(let i=0;i<12;i++)L.push(abroad299(ab,r));return {n,g:JSON.stringify(G),L,us:abroad299(W2.bribes.find(x=>/^d:/.test(x.scope)),r)};});
await p.evaluate(g=>{save=()=>{};localStorage.clear();localStorage.setItem(SAVE_KEY,g);},a.g);const q=await ctx.newPage();await up(q);
const c=await q.evaluate(()=>({s:G.seed,n:fill128().stay.map(x=>x.id+"|"+x.n)}));const ch=a.n.filter(x=>!c.n.includes(x));T(c.s==="GG-my7i7r69"&&!ch.length&&c.n.length===a.n.length,"a job seeker keeps the name after a reload ("+a.n.length+" people, "+ch.length+" changed)");await q.close();
T(a.L.every(Boolean)&&a.us==="","a new official abroad gets a name of the country: "+a.L.slice(0,4).join(", "));
console.log("Seat picker");
await p.evaluate(()=>{G=newState("GG-spd");start();$("#modal").classList.remove("on");showDinner33=function(){};storyShow=function(){};storyDaily=function(){};G.cash=5e7;pause();for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");showTab("map");});await p.waitForTimeout(800);
for(const tab of ["all","fam"]){await p.evaluate(tab=>{seat98({id:"t",title:"Guard",role:"guard",put:()=>true});const t=$("#modal [data-t98='"+tab+"']");if(t)t.click();},tab);await p.waitForTimeout(1000);const n=await p.evaluate(()=>[...$("#modal.on .pop.st98").querySelectorAll("input")].filter(e=>e.offsetWidth).length);T(n===1,tab+": one search field ("+n+")");}
await p.evaluate(()=>{$("#modal").classList.remove("on");$("#modal").innerHTML="";});
console.log("One change restyles only what changed");
const lone=async(name,open)=>{await p.evaluate(open);await p.waitForTimeout(1300);await b.startTracing(p,{categories:['devtools.timeline','disabled-by-default-devtools.timeline']});
	const all=await p.evaluate(()=>{const R=$("#modal.on > .pop")||$("#v-"+G.ui.tab),e=[...R.querySelectorAll("b")].filter(x=>x.offsetWidth).pop();document.body.offsetHeight;for(let i=0;i<8;i++){e.style.width=(50+i)+"px";document.body.offsetHeight;}const w=$("#tip");for(let i=0;i<8;i++){w.style.left=i+"px";document.body.offsetHeight;}for(let i=0;i<8;i++){e.textContent="x"+i;document.body.offsetHeight;}return document.querySelectorAll("*").length;});
	const ev=JSON.parse((await b.stopTracing()).toString()).traceEvents.filter(e=>e.name==='UpdateLayoutTree'&&e.args&&e.args.elementCount!=null).map(e=>e.args.elementCount),big=ev.filter(n=>n>700).length;T(big===0,name+": no change restyles the page (largest "+Math.max(...ev)+" elements, "+big+" times above 700)");};
await lone("Family",()=>{manage("crew","Family");});await lone("Drug Prices",()=>{manage("ops","Drug Prices");});await lone("a person's file",()=>{showTab("map");prof24(reg118().rows[900].n);});
await p.evaluate(()=>{$("#modal").classList.remove("on");$("#modal").innerHTML="";});
console.log("How fast a page opens");
const L=[["crew","Parish Families"],["crew","Family"],["crew","Who We Know"],["fin","under:Officials"],["under","Street Gang Rankings"],["ops","Drug Prices"],["missions","Heists"],["crew","By Job"]];
for(const [t,s] of L){const ms=await p.evaluate(async([t,s])=>{showTab("map");await new Promise(r=>setTimeout(r,250));const a=performance.now();manage(t,s);return Math.round(performance.now()-a);},[t,s]);T(ms<1200*K,s+" opens in "+ms+" ms");await p.waitForTimeout(200);}
const pop=async(n,f)=>{await p.evaluate(()=>{showTab("map");});const ms=await p.evaluate(async s=>{const LT=[];const o=new PerformanceObserver(l=>l.getEntries().forEach(e=>LT.push(e.duration)));o.observe({entryTypes:["longtask"]});const a=performance.now();(0,eval)(s);const m=performance.now()-a;await new Promise(r=>setTimeout(r,1300));o.disconnect();return Math.round(Math.max(m,LT.reduce((x,y)=>x+y,0)));},f);T(ms<1500*K,"pop-up "+n+": "+ms+" ms of work");await p.evaluate(()=>{$("#modal").classList.remove("on");$("#modal").innerHTML="";});};
await pop("person",'prof24(reg118().rows[901].n)');await pop("officials",'offPop62("la")');await pop("city",'cityPop90("Los Angeles")');
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));console.log(`v299: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
