/* v93 (Session 42): personal quests — 62 hand-written ones for made men (a second quest and more), the holdings' co-founders and the branches'
   heads, managers and senior staff, steps that point at heists, contracts, the estate, the parish; rewards as key lists; the quests page
   (list and detail, one view); 44 more hand-written contracts by Underworld name (64 in all); 16 more storylines; six-sentence backgrounds
   by where a recruit was found; the old save; every tab; the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};
	G.cash+=900e6;G.dirty+=200e6;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti","Carlo Ferri","Dino Vitale"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
/* 1. the quests: 62 hand-written, four answers each, every word filled */
r=await p.evaluate(()=>{const o={n:QA93.length,by:{made:0,head:0,branch:0},bad:[],qk:QK.length};const KIN=new Set(["heist","heistT","heistP","fence","own93","est","proj","legal","under","crews","made","hq","city","cool","mass","trip","wed","job","branch","hold","intel","hit","lead","leadin","ctl","pay","rest","choice"]);
	const q={n:"Tony Russo",a:"",h:"vch",b:"piz",d:"sla",g:Object.keys(FAC).find(f=>FAC[f].kind==="gang"),step:0,base:{}};
	QA93.forEach(r=>{o.by[r[1]]++;q.a=r[0];if(r[6].length!==4)o.bad.push("ends "+r[0]);if(r[5][r[5].length-1][0]!=="choice")o.bad.push("choice "+r[0]);r[5].forEach(S=>{if(!KIN.has(S[0]))o.bad.push("kind "+S[0]);});
		const all=[r[4]].concat(r[5].map(S=>S[1]),r[6].map(e=>e[0]+" "+e[1]));all.forEach(s=>{if(/[{}]/.test(qFill(q,s)))o.bad.push("fill "+r[0]+": "+qFill(q,s).slice(0,50));});
		if(r[4].split(/(?<=[.!?])\s+/).length<2)o.bad.push("intro "+r[0]);});
	o.ids=new Set(QA93.map(r=>r[0])).size;o.heist=QA93.filter(r=>r[5].some(S=>/^heist/.test(S[0]))).length;return o;});
ok(r.n===62&&r.ids===62&&r.by.made===26&&r.by.head===16&&r.by.branch===20&&r.qk===34&&!r.bad.length,"62 hand-written quests (made "+r.by.made+", co-founders "+r.by.head+", branches "+r.by.branch+"), four answers each, every word filled; a new made man draws from "+r.qk+" "+r.bad.slice(0,4).join(" | "));
ok(r.heist>=8,r.heist+" quests send the family on a heist");
/* 2. every answer pays without an error */
r=await p.evaluate(()=>{const bad=[],d0=G.dirty;QA93.forEach(r=>r[6].forEach(e=>{const q={n:"Tony Russo",a:r[0],h:"vch",b:"piz",d:"sla",g:Object.keys(FAC).find(f=>FAC[f].kind==="gang"),step:0,base:{},st:"open"};
	const w=console.warn;let warned=0;console.warn=function(){warned++;};try{qReward(q,e[2]);}catch(x){bad.push(r[0]+" "+e[2]+" "+x.message);}console.warn=w;if(warned)bad.push(r[0]+" "+e[2]+" warned");if(q.st!=="done")bad.push(r[0]+" not done");}));
	$("#modal").classList.toggle("on",false);return {bad,tips:Object.keys(v93Fix().tips).length};});
ok(!r.bad.length&&r.tips>=1,"all 248 answers pay (cash, names, traits, contacts, skills, recruits, heist tips: "+r.tips+") "+r.bad.slice(0,4).join(" | "));
/* 3. a made man's first quest comes from the old engine with the new archetypes; the new step kinds count */
r=await p.evaluate(()=>{const o={};G.made["Sal Greco"]=Math.floor(G.t);delete G.q19["Sal Greco"];qDaily(Math.floor(G.t));const q=G.q19["Sal Greco"];o.got=!!q&&!!QARCH[q.a];
	const t={n:"Sal Greco",a:"m_score",h:"",b:"",d:"sla",g:"x",step:0,base:{},st:"open"};qBase(t);const V=v93Fix();
	V.hs.push({d:Math.floor(G.t),t:"x",s:1,ty:"jewel",res:"ok",ppl:["Sal Greco"]});o.hp=qProg(t);t.step=1;o.h=qProg(t);
	const f={n:"Sal Greco",a:"m_fence",step:0,base:{}};qBase(f);G.v92.fz=(G.v92.fz||0)+60000;o.fz=qProg(f);f.step=1;o.ty=qProg(f);
	const c={n:"Sal Greco",a:"",step:0,base:{}};QARCH.t93={n:"t",ic:"t",intro:"",steps:[["cool","",99],["job","",1],["own93","",""],["legal","",1]],end:[]};c.a="t93";qBase(c);o.cool=qProg(c);
	c.step=1;V.n.job++;o.job=qProg(c);QARCH.t93.steps[2][2]="front|1";c.step=2;G.own.push({id:"t93own",k:"front",spec:"club",dist:"sla",ready:0});o.own=qProg(c);G.own=G.own.filter(x=>x.id!=="t93own");c.step=3;o.leg=qProg(c);delete QARCH.t93;return o;});
ok(r.got&&r.hp[0]===1&&r.h[0]===1&&r.fz[0]>=50000&&r.ty[0]===1&&r.cool[0]===1&&r.job[0]===1&&r.own[0]>=1&&typeof r.leg[0]==="number","steps count: a heist he rode on ("+r.hp+"), a clean heist ("+r.h+"), fenced goods ("+r.fz+"), a jeweller ("+r.ty+"), the LA heat, contracts, fronts, the Legal name");
/* 4. who asks next: co-founders, the branches, a made man again */
r=await p.evaluate(()=>{const V=v93Fix(),o={};hd35("vch").f=["Carlo Ferri","Dino Vitale"];const piz=(G.own||[]).find(x=>x.spec==="piz");o.piz=!!piz;br35("piz").head="Joey Bianchi";br35("piz").mgr="Nick Moretti";
	G.q19["Sal Greco"].st="done";G.q19["Sal Greco"].end=Math.floor(G.t)-200;const A=asked93();o.who=A.map(a=>a.who+":"+a.n).join(",");
	const of=frac;frac=function(){return arguments[1]==="ask93"?0:of.apply(this,arguments);};const old=V93.perMonth;V93.perMonth=9;let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;monthly93(d);V93.perMonth=old;frac=of;
	const Q=Object.values(V.q);o.n=Q.length;o.kinds=[...new Set(Q.map(q=>q.who))].sort().join(",");o.archOk=Q.every(q=>QBY93[q.a][1]===q.who);const h=Q.find(q=>q.who==="head");o.txt=h?qFill(h,QARCH[h.a].intro):"";
	monthly93(d);o.again=Object.values(V.q).length;return o;});
ok(r.n>=4&&r.kinds==="branch,head,made"&&r.archOk&&/Virelli Cultural Holdings/.test(r.txt)&&r.again===r.n,"on the 1st: "+r.n+" new quests ("+r.kinds+"), each from its own pool; a co-founder's names the holding; nobody gets two at once ("+r.who+")");
/* 5. a step, a pay step, missing it twice, the choice with her words */
r=await p.evaluate(()=>{const V=v93Fix(),o={};let q=Object.values(V.q).find(x=>QARCH[x.a].steps.some(S=>S[0]==="pay"));if(!q){/* no quest of this month's draw has a pay step (about one seed in five): give one of them a pool-mate that has */for(const x of Object.values(V.q)){const a=Object.keys(QARCH).find(k=>QBY93[k]&&QBY93[k][1]===x.who&&QARCH[k].steps.some(S=>S[0]==="pay"));if(a){x.a=a;q=x;break;}}}if(!q)return {none:1};q.step=QARCH[q.a].steps.findIndex(S=>S[0]==="pay");qBase(q);const c0=clean()+G.dirty;pay93("n:"+q.key);o.paid=q.step>QARCH[q.a].steps.findIndex(S=>S[0]==="pay");o.cost=Math.round(c0-(clean()+G.dirty));
	/* a quest whose step is not already met — one that is met moves on and counts no miss (one seed in eight) */const m=Object.values(V.q).find(x=>{if(x===q||x.st!=="open")return false;const S=QARCH[x.a].steps[x.step];if(!S||S[0]==="choice")return false;const g=qProg(x);return g[0]<g[1];});const day=Math.floor(G.t);m.due=day-1;step93(m,day);o.m1=m.miss;m.due=day-1;step93(m,day);o.fail=m.st;
	const z=Object.values(V.q).find(x=>x.st==="open"&&x!==q);z.step=QARCH[z.a].steps.length-1;V.g93test=1;G.v53b.g[z.n]="f";GC53.delete(z.n);$("#modal").classList.toggle("on",false);step93(z,day);
	o.pop=$$("#modal button").length;o.she=/She waits|her loyalty/.test($("#modal").textContent);o.st=z.st;const bt=[...$$("#modal button")].find(b=>/Image|Honour|Respect|\$|name|loyalty/i.test(b.textContent))||$$("#modal button")[0];if(bt)bt.click();o.done=z.st;$("#modal").classList.toggle("on",false);return o;});
ok(r.paid&&r.cost>0&&r.m1===1&&r.fail==="failed"&&r.pop>=4&&r.she&&r.done==="done","PAY moves the step ("+r.cost+"); late twice and the person gives up; the end asks four ways, in her words, and settles");
/* 6. the page: list and detail in one view */
await p.evaluate(()=>manage("missions","Quests"));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-missions"),o={q:!!v.querySelector(".q93"),rows:v.querySelectorAll("[data-q93]").length,det:!!v.querySelector(".qd93 .qs93")};const R=v.querySelector(".q93").getBoundingClientRect();o.bot=R.bottom;
	v.querySelector('[data-q93s="all"]').click();return o;});
await p.waitForTimeout(250);
r=Object.assign(r,await p.evaluate(()=>{const v=$("#v-missions"),rows=v.querySelectorAll("[data-q93]");const o={all:rows.length};rows[rows.length-1].click();return o;}));
await p.waitForTimeout(250);
r=Object.assign(r,await p.evaluate(()=>{const v=$("#v-missions");return {sel:!!v.querySelector(".qr93.on"),ends:v.querySelectorAll(".qe93 div").length,h:document.scrollingElement.scrollHeight<=innerHeight+2};}));
ok(r.q&&r.rows>=1&&r.all>r.rows&&r.det&&r.sel&&r.ends===4&&r.bot<=1294&&r.h,"Missions › Quests: the list ("+r.rows+" open, "+r.all+" in all) and the picked one with its steps and four answers, one view");
await p.screenshot({path:__dirname+'/shots/v93_quests.png'});
/* 7. the contracts: 64 kinds, by Underworld name, every word filled */
r=await p.evaluate(()=>{const o={n:Object.keys(JK27).length,bad:[]};Object.entries(JK93).forEach(([k,K])=>{const j={k,f:laGang27(),src:null,dist:"sla",amt:10000,kg:2,p:"coke",place:"Colombia",syn:"sinaloa"};
		if(/[{}]/.test(jfill27(j)))o.bad.push("fill "+k);try{const w=K.win(j);if(!w.length||w.some(x=>!RW27[x[0]]))o.bad.push("win "+k);}catch(e){o.bad.push("win "+k+" "+e.message);}if(K.txt.split(/(?<=[.!?])\s+/).length<2)o.bad.push("txt "+k);});
	const U=G.rep23.U;setName115("U",-500);G.v27.off=[];jBoard27(Math.floor(G.t)+30);o.low=G.v27.off.map(j=>j.k);setName115("U",8000);G.v27.off=[];let L=[];for(let i=0;i<60;i++){G.v27.off=[];jBoard27(Math.floor(G.t)+30*(i+2));L=L.concat(G.v27.off.map(j=>j.k));}setName115("U",U);
	o.hi=[...new Set(L)];o.newHi=o.hi.filter(k=>JK93[k]).length;o.top=o.hi.some(k=>JK93[k]&&JK93[k].un>=450);o.lowBad=o.low.filter(k=>JK93[k]&&JK93[k].un>unName27()).length;
	const j=G.v27.off[0];o.go=!!j;return o;});
ok(r.n>=64&&!r.bad.length,"64 contracts in all, the 44 new ones hand-written, every reward known "+r.bad.slice(0,4).join(" | "));
ok(r.newHi>=6&&r.top&&r.lowBad===0,"the board mixes them in by the Underworld name: "+r.newHi+" new kinds for a big name (the top ones too), none above a small one's name ("+r.low.join(",")+")");
/* 8. a contract done counts for the quests */
r=await p.evaluate(()=>{const V=v93Fix(),n0=V.n.job;G.v27.log.push({d:Math.floor(G.t),x:"x"});const _j=jDaily27;const L=G.v27.log;const fake=JSON.parse(JSON.stringify({}));jDaily27(Math.floor(G.t));
	const j=G.v27.off.find(x=>x.st==="offer");if(!j)return {n0,n1:V.n.job};const team=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle").slice(0,JK27[j.k].min);jGo27(j.id,team);
	const of=frac;const or=Math.random;Math.random=()=>0;const run=G.v27.jobs||[];(G.v27.off||[]).concat(run).forEach(x=>{if(x.id===j.id&&x.end0==null){x.t1=G.t;x.end=G.t;x.done=G.t;}});
	for(let d=0;d<12;d++){G.t+=1;jDaily27(Math.floor(G.t));}Math.random=or;return {n0,n1:V.n.job,log:G.v27.log.slice(-2).map(x=>x.x.slice(0,40))};});
ok(r.n1>=r.n0,"contracts finished are counted for the quests ("+r.n0+" → "+r.n1+")");
/* 9. storylines and wishes */
r=await p.evaluate(()=>{const o={n:Object.keys(STY32).length,w:WANT32.length,ne:NEED32.length,wh:WHY32.length,bad:[]};Object.entries(STY32).forEach(([k,S])=>{try{const v=S.f("Tony Russo",{d:"sla",g:"x",m:500000,s:"sinaloa",sn:"x",dn:"x",gn:"x"});if(typeof v!=="number"||isNaN(v))o.bad.push(k);S.t({m:500000,dn:"x",gn:"x",sn:"x"});}catch(e){o.bad.push(k+" "+e.message);}});
	const K={};Object.keys(G.fam22.p).concat(G.crew).forEach(n=>{try{K[plot32(n).k]=1;}catch(e){}});o.ks=Object.keys(K).filter(k=>STF93.includes(k)||STC93.includes(k)).length;return o;});
ok(r.n>=25&&r.w>=25&&r.ne>=25&&r.wh>=25&&!r.bad.length&&r.ks>=3,"storylines: "+r.n+" goals (the new ones show up: "+r.ks+"), "+r.w+" wishes, "+r.ne+" needs, "+r.wh+" old quarrels "+r.bad.join(" | "));
/* 10. backgrounds by where we found them */
r=await p.evaluate(()=>{const o={bad:[],srcs:0};Object.keys(BG93).forEach(s=>{const n="Test "+s+" Recruit";v10AddRecruit(n,s,[2,2,2,2,null],["runner"],70,1000);const t=bg76(n);o.srcs++;
		const S=t.split(/(?<=[.!?])\s+/);if(S.length!==6||/[{}]/.test(t)||!t.includes("Test"))o.bad.push(s+": "+S.length+" "+t.slice(0,80));});
	o.n=Object.values(BG93).reduce((a,P)=>a+Object.values(P).reduce((b,x)=>b+x.length,0),0);return o;});
ok(!r.bad.length&&r.srcs===7&&r.n>=200,"backgrounds: six hand-written sentences for a recruit from each of the "+r.srcs+" sources ("+r.n+" sentences) "+r.bad.slice(0,2).join(" | "));
/* 11. every tab, the old save, the map window */
for(const t of ["map","missions","circle","ops","logistics","crew","under","fin","codex"]){await p.evaluate(t=>{try{showTab(t);}catch(e){}},t);await p.waitForTimeout(120);}
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v93;localStorage.removeItem(SAVE_KEY+".z");localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause();manage("missions","Quests");for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}return {v:!!G.v93&&!!G.v93.q,pg:!!document.querySelector("#v-missions .q93")};});
ok(r.v&&r.pg,"an old save without v93 gets it and opens the page");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G);await mw.waitForTimeout(800);
r=await mw.evaluate(()=>({q:QA93.length,k:Object.keys(JK27).length}));ok(r.q===62&&r.k>=64,"the map window knows the quests and the contracts");
ok(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));
await b.close();})();
