/* v92 (Session 42): the heists rebuilt. 152 hand-written targets in four sizes (LA and abroad), every one with its type's intel and jobs; the
   payout runs from ~$15k to ~$325M and is never round; intel narrows the range, lowers the risk, reveals ?? jobs; the costs add up; GO pays and
   sets the hit; a clean job; the chase (run / fight), prison, only a man who talks brings a case; the haul room and the fences (click to fence,
   the cut, cooled goods, product to the stash); drivers and measures; Needs you; the old save; every tab; the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};
	G.cash+=900e6;G.dirty+=200e6;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Joey Bianchi","Nick Moretti","Carlo Ferri","Dino Vitale","Vic Moreno","Lou Bianco","Ana Ruiz","Ben Cole","Carl Diaz","Dom Vitale"].forEach(n=>{if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
/* 1. the targets */
r=await p.evaluate(()=>{const o={n:HS92.length,sz:[0,1,2,3].map(s=>HS92.filter(T=>T.s===s).length),bad:[],ab:HS92.filter(T=>T.away).length,ids:new Set(HS92.map(T=>T.id)).size};
	HS92.forEach(T=>{if(!HT92[T.type])o.bad.push("type "+T.id);if(!T.away&&!findPlace(T.dist))o.bad.push("dist "+T.id);if(T.away&&!city90(T.city))o.bad.push("city "+T.city);if(!T.roles.length||T.roles.some(r=>!HROLE[r]))o.bad.push("role "+T.id);
		if(T.txt.split(/(?<=[.!?"”])\s+/).length<2)o.bad.push("txt "+T.id);});
	Object.entries(HT92).forEach(([k,t])=>{if(t.intel.length<5||t.jobs.length<6)o.bad.push("type "+k);});
	const W=HS92.map(worth92);o.min=Math.min(...W);o.max=Math.max(...W);o.round=W.filter(w=>w%10000===0).length;o.names=new Set(HS92.map(T=>T.n)).size;return o;});
ok(r.n>=150&&r.sz.every(x=>x>=30)&&r.ids===r.n&&r.names===r.n&&r.ab>=30&&!r.bad.length,"152 hand-written targets: "+r.sz.join(" / ")+" by size, "+r.ab+" abroad, every one with a place, a crew and two sentences "+r.bad.slice(0,4).join(" | "));
ok(r.min>=12000&&r.min<25000&&r.max>250e6&&r.max<340e6&&r.round<=3,"payouts run from "+r.min+" to "+r.max+", almost never round ("+r.round+")");
/* 2. the page */
await p.evaluate(()=>manage("missions","Heists"));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-missions"),o={hs:!!v.querySelector(".hs92"),rows:v.querySelectorAll("[data-t92]").length,tg:!!v.querySelector(".tg92"),cost:!!v.querySelector(".cl92")};const R=v.querySelector(".hs92").getBoundingClientRect();o.bot=R.bottom;o.sc=document.scrollingElement.scrollHeight<=innerHeight+2;return o;});
ok(r.hs&&r.rows>=30&&r.tg&&r.cost&&r.bot<=1294,"the page: targets left ("+r.rows+"), the target in the middle, the costs right, one view");
await p.screenshot({path:__dirname+'/shots/v92_page.png'});
/* 3. intel narrows the payout and reveals the jobs */
r=await p.evaluate(()=>{const T=HS92.find(t=>t.s===2&&!t.away&&t.loot.some(L=>L.k!=="c"&&L.k!=="x"));ui92().s=2;ui92().t=T.id;G.rep23.U=5000;rep23Monthly&&0;plan92(T.id);const P=planOf92(T.id);if(!P)return {lock:lock92(T)};
	const raw=()=>risk92(T,P).R.reduce((s,x)=>s+x[1],0);const r0=range92(T,P),k0=raw(),s0=seen92(T,P),c0=clean()+G.dirty;scout92(T.id);const paid=Math.round(c0-(clean()+G.dirty));G.t+=V92.sz[2].intelD;daily92(Math.floor(G.t));
	const r1=range92(T,P),k1=raw(),s1=seen92(T,P);while(P.intel<intelN92(T)){scout92(T.id);G.t+=V92.sz[2].intelD+.01;daily92(Math.floor(G.t));}const r2=range92(T,P),W=worth92(T);
	return {id:T.id,w0:r0[1]-r0[0],w1:r1[1]-r1[0],w2:r2[1]-r2[0],k0,k1,s0,s1,s2:seen92(T,P),paid,in:r2[0]<=W&&r2[1]>=W,W,n:P.intel};});
ok(r.w1<r.w0&&r.w2<r.w1&&r.in&&r.w2<r.W*.15,"each intel phase narrows the payout ("+r.w0+" → "+r.w1+" → "+r.w2+", true "+r.W+")");
ok(r.k1<r.k0&&r.s1===r.s0+1&&r.s2===4&&r.paid===38700,"intel lowers the risk ("+r.k0+" → "+r.k1+"), reveals a ?? job ("+r.s0+" → "+r.s1+" → "+r.s2+"), the first costs $38,700");
const MID=r.id;
/* 4. the costs and the crew */
r=await p.evaluate(id=>{const T=HSBY92[id],P=planOf92(id),idle=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");const c0=costs92(T,P).all,k0=risk92(T,P).v;
	T.roles.forEach((x,i)=>P.crew[i]=idle[i]);const k1=risk92(T,P).v;jobsL92(T).forEach((J,i)=>P.jobs[i]=idle[T.roles.length+i]);const c1=costs92(T,P).all,k2=risk92(T,P).v;
	P.load=2;P.dis.mask=1;P.dis.glove=1;const c2=costs92(T,P);rd92();return {k0,k1,k2,c0,c1,c2:c2.all,rows:c2.rows.length,w:why92(T,P)};},MID);
ok(r.k1<r.k0&&r.k2<r.k1,"filling the crew and the jobs lowers the risk ("+r.k0+" → "+r.k1+" → "+r.k2+")");
ok(r.c1>r.c0&&r.c2>r.c1&&r.rows>=8&&!r.w.length,"the costs add up as things are added ("+r.c0+" → "+r.c1+" → "+r.c2+", "+r.rows+" rows); nothing stands in the way");
await p.waitForTimeout(200);await p.screenshot({path:__dirname+'/shots/v92_plan.png'});
/* 5. getaway: a driver and a measure */
r=await p.evaluate(id=>{const T=HSBY92[id],P=planOf92(id),e0=esc92(T,P).v;getaway92();const f=!!$("#modal .ga92p");const free=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle"&&!P.crew.includes(n)&&!P.jobs.includes(n));
	const s=$("#modal [data-da92]");s.value=free[0];s.onchange();$("#modal [data-dt92]").click();$('#modal [data-mb92="scan"]').click();P.drv=free[0];P.ms.scan=1;const e1=esc92(T,P).v;
	return {f,lv:G.v92.drv[free[0]],own:G.v92.own.scan,e0,e1,fee:costs92(T,P).rows.some(x=>/scanner/.test(x[1]))};},MID);
ok(r.f&&r.lv===2&&r.own&&r.e1>r.e0&&r.fee,"GETAWAY: a driver made and trained, a scanner bought; the escape "+r.e0+"% → "+r.e1+"%, its fee on the bill");
await p.screenshot({path:__dirname+'/shots/v92_getaway.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 6. GO: the popup, the money, the setup, a clean hit */
r=await p.evaluate(id=>{const T=HSBY92[id],P=planOf92(id);go92(id);const pop=!!$("#modal .go92p"),txt=$("#modal .gn92").textContent;const c0=clean()+G.dirty,need=costs92(T,P).go;$('#modal [data-gn92="1"]').click();
	const paid=Math.round(c0-(clean()+G.dirty));const busy=crewStatus(P.crew[0]);P.risk=0;const d0=G.dirty;G.t=P.d1+.01;daily92(Math.floor(G.t));const gone=!planOf92(id),done=G.v92.done.slice(-1)[0];
	return {pop,txt:/%/.test(txt)&&/day/.test(txt),paid,need,busy,gone,res:done&&done.res,cash:Math.round(G.dirty-d0),hold:G.v92.hold.length,idle:crewStatus(P.crew[0]),cd:lock92(T).length};},MID);
ok(r.pop&&r.txt&&r.paid===r.need&&r.busy==="on a heist","GO: the popup with costs, time and the chance; "+r.paid+" paid; the crew is on a heist");
ok(r.gone&&r.res==="ok"&&r.idle==="idle"&&r.cd>0,"the hit: a clean job, the crew comes home, the target is on guard for a while");
ok(r.cash>=0&&r.hold>0,"cash goes to the dirty money ("+r.cash+"), the rest waits in the haul room ("+r.hold+" items)");
await p.waitForTimeout(100);r=await p.evaluate(()=>({f:!!$("#modal .fh92p")}));ok(r.f,"after the haul the haul room opens by itself");
await p.screenshot({path:__dirname+'/shots/v92_haul.png'});
/* 7. the fence: click to pick, the cut, cooled goods, product to the stash */
r=await p.evaluate(()=>{const V=G.v92;V.hold.push({id:"i92_t1",k:"j",v:100000,from:"test",d:Math.floor(G.t)},{id:"i92_t2",k:"j",v:100000,from:"test",d:Math.floor(G.t)-80},{id:"i92_t3",k:"d",prod:"coke",kg:12,v:288000,from:"test",d:Math.floor(G.t)});
	fence92([]);$('#modal [data-fi92="i92_t1"]').click();const sel=$('#modal [data-fi92="i92_t1"]').classList.contains("on");const d0=G.dirty;$('#modal [data-fs92="fence"]').click();const a=Math.round(G.dirty-d0);
	fence92(["i92_t2"]);const d1=G.dirty;$('#modal [data-fs92="fence"]').click();const c=Math.round(G.dirty-d1);
	const s0=G.stash.coke||0;fence92(["i92_t3"]);$('#modal [data-fs92="stash"]').click();return {sel,a,c,st:(G.stash.coke||0)-s0,left:V.hold.some(i=>/i92_t/.test(i.id))};});
ok(r.sel&&r.a===Math.round(100000*.45)-Math.round(Math.round(100000*.45)*.25),"a click picks an item; the stone fence takes 55%, the crew 25%: $"+r.a);
ok(r.c>r.a&&r.st===12&&!r.left,"cooled goods fetch more ($"+r.c+"); product goes to the stash (+"+r.st+" kg)");
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 8. the chase: run and fight, prison, talking */
r=await p.evaluate(()=>{const T=HS92.find(t=>t.s===1&&!t.away&&!lock92(t).length);plan92(T.id);const P=planOf92(T.id),idle=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");T.roles.forEach((x,i)=>P.crew[i]=idle[i]);
	P.st="setup";P.risk=100;P.d1=Math.floor(G.t);P.esc=0;hit92(P,T);const ch=P.st==="chase";const need=needsAll64().some(x=>x.id==="hs92:"+P.id);
	const ncase=(G.cs17&&G.cs17.cases||[]).length;esc92=(function(f){return function(){const o=f.apply(this,arguments);o.v=0;return o;};})(esc92);
	const oldT=talk92;talk92=()=>false;run92(P.id,"run");const caught=P.crew.filter(n=>crewStatus(n)==="in prison").length,n1=(G.cs17&&G.cs17.cases||[]).length;talk92=oldT;
	return {ch,need,caught,nocase:n1===ncase,gone:!planOf92(T.id),res:G.v92.done.slice(-1)[0].res};});
ok(r.ch&&r.need,"the alarm: the plan is in a chase and Needs you asks: run or fight");
ok(r.gone&&r.res==="caught"&&r.caught>=1&&r.nocase,"caught running: "+r.caught+" in prison; nobody talked, so no case on the family");
r=await p.evaluate(()=>{const T=HS92.find(t=>t.s===2&&!t.away&&!lock92(t).length&&!planOf92(t.id));plan92(T.id);const P=planOf92(T.id),idle=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");T.roles.forEach((x,i)=>P.crew[i]=idle[i]||idle[0]);
	P.st="chase";P.c0=Math.floor(G.t);P.load=3;P.risk=100;const n0=JSON.stringify(G.cs17||{}).length;talk92=()=>true;run92(P.id,"fight");const pr=P.crew.map(n=>G.crewState[n]).filter(s=>s&&s.st==="in prison");
	const cs=(G.cs17&&G.cs17.cases||[]).some(c=>/talked/.test(c.title||c.txt||""));return {cs,pr:pr.length,d:pr.length?Math.round(pr[0].until-G.t):0,need:V92.sz[2].prison};});
ok(r.cs&&r.pr>=1&&r.d>=r.need*1.5-1,"caught fighting: the sentence is longer ("+r.d+" days), and a man who talks brings a case");
/* 9. the size gates */
r=await p.evaluate(()=>{const L=HS92.find(t=>t.s===3&&!t.away);const m=G.made;G.made={};G.rep23.U=0;const a=lock92(L);G.made=m;const ab=HS92.find(t=>t.away&&!open90(t.city));return {a,ab:ab?lock92(ab):["x opened to us"]};});
ok(r.a.some(w=>/Underworld/.test(w))&&r.a.some(w=>/made man/.test(w))&&r.ab.some(w=>/opened/.test(w)),"large jobs need the Underworld name and a made man; abroad needs the city open ("+r.a.join(", ")+")");
/* 10. every tab, the old save, the map window */
for(const t of ["map","missions","circle","ops","logistics","crew","under","fin","codex"]){await p.evaluate(t=>{try{showTab(t);}catch(e){}},t);await p.waitForTimeout(120);}
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v92;localStorage.removeItem(SAVE_KEY+".z");localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();manage("missions","Heists");return {v:!!G.v92&&Array.isArray(G.v92.pl),pg:!!document.querySelector("#v-missions .hs92")};});
ok(r.v&&r.pg,"an old save without v92 gets it and opens the page");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v92);await mw.waitForTimeout(800);
r=await mw.evaluate(()=>({v:!!G.v92,n:HS92.length}));ok(r.v&&r.n===152,"the map window knows the heists");
ok(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));
await b.close();})();
