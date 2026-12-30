/* v89 (Session 41): the speed pass. No superseded bodies left (dup.js), the memo gives the same answers and never outlives its job,
   callers get their own copies, who24's index follows a seat that changes holder, a day's speed, the top bar redraws only on change,
   alerts raised in a day are drawn once, the family tree, every tab, the map window. 2560×1294. */
const {chromium}=require('playwright');const {execSync}=require('child_process');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
/* 1. double code */
const d=execSync('node '+__dirname+'/dup.js').toString().split("\n")[0];
ok(/superseded bodies 0 /.test(d),"no superseded bodies left: "+d);
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};brief64=function(){};paper=function(){};
	G.cash+=80e6;G.dirty+=20e6;["respect","trust","honor","fear","influence"].forEach(k=>G.rep[k]=60);});await p.waitForTimeout(300);
/* 2. the memo: same answers, a copy for each caller, nothing kept after the job */
r=await p.evaluate(()=>{const ds=DISTRICTS.map(x=>x.id),out=ds.map(x=>JSON.stringify(control(x)));let inside=null,copy=true,kept=0;
	const f=scope89(()=>{inside=ds.map(x=>JSON.stringify(control(x)));const a=control(ds[0]);a.push({f:"x"});a[0].pct=-1;const b=control(ds[0]);copy=!b.some(x=>x.f==="x")&&b[0].pct!==-1;kept=M89.c.size;});f();
	return {same:out.every((x,i)=>x===inside[i]),copy,kept,after:M89.c.size,d:M89.d};});
ok(r.same,"control inside a memo scope = outside");
ok(r.copy&&r.kept>0,"each caller gets its own copy of the rows ("+r.kept+" entries kept during the job)");
ok(r.after===0&&r.d===0,"the memo is empty once the job ends");
r=await p.evaluate(()=>{const d="sla",bp=()=>control(d).find(x=>x.f==="bone17").p;let a=0;const X={dist:d,pw:5};scope89(()=>{a=bp();G.v30.aff.push(X);})();const b2=bp();G.v30.aff.splice(G.v30.aff.indexOf(X),1);return {a,b:b2};});
ok(r.b>r.a+4,"a change of power counts at once after the job ("+r.a.toFixed(2)+" → "+r.b.toFixed(2)+")");
r=await p.evaluate(()=>{const a=repUnder().earned;setName115("U",(G.rep23.U||0)+300);const b2=repUnder().earned;setName115("U",a);return {a,b:b2,c:repUnder().earned};});
ok(r.b>r.a&&r.c===r.a,"the Underworld name follows its ledger at once ("+r.a+" → "+r.b+" → "+r.c+")");
/* 3. who24's index */
r=await p.evaluate(()=>{const b=W2.bribes[5],old=b.n,w0=who24(old).off===b;clear34(b.id);b.n="Zed Testman";const w1=who24("Zed Testman").off===b,w2=who24(old).off!==b;b.n=old;WI24.v++;return {w0,w1,w2,back:who24(old).off===b};});
ok(r.w0&&r.w1&&r.w2&&r.back,"who24 finds an official by name, also after the seat changes holder "+JSON.stringify(r));
/* 4. a day */const REF89=26;
/* v260: the machine first: a fixed piece of work (names, maps, sorting: what a day does), so that the limit follows the machine and not the hour */
r=await p.evaluate(()=>{save=function(){};let best=1e9,cal=1e9;const work=()=>{const a=performance.now();let s=0;for(let j=0;j<6;j++){const m=new Map(),L=[];for(let i=0;i<9000;i++){const k="n"+(i*7919%9000)+"|"+j;m.set(k,{n:k,v:i%97});L.push(k);}L.sort();for(const k of L)s+=m.get(k).v;}return performance.now()-a+s*0;};for(let k=0;k<3;k++){for(let q=0;q<4;q++)cal=Math.min(cal,work());const a=performance.now();for(let i=0;i<60;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}best=Math.min(best,(performance.now()-a)/60);}return {best,cal};});
{const REF=+(process.env.REF89||0)||REF89,lim=60*Math.max/* v336: 225 ms before the repair of the Registry, 46 after it; the first of the month alone takes 600 */(1,r.cal/REF);ok(r.best<lim,"a day takes "+r.best.toFixed(1)+" ms, limit "+lim.toFixed(1)+" (a rich new game, the best of three rounds of sixty days; the machine's fixed work "+r.cal.toFixed(1)+" ms, "+REF+" on a quiet one)");}
/* 5. alerts raised in a day are drawn once */
r=await p.evaluate(()=>{let n=0;const f=draw64;draw64=function(){n++;return f.apply(this,arguments);};const a=ach79Daily;ach79Daily=function(){for(let i=0;i<5;i++)alert({ic:"🧪",title:"Test alert "+i,imp:1});return a.apply(this,arguments);};
	G.t+=1;dayTick(Math.floor(G.t));ach79Daily=a;draw64=f;const shown=(G.alerts||[]).filter(x=>/Test alert/.test(x.title)).length;return {n,shown};});
ok(r.n<=2&&r.shown===5,"five alerts in one day: the Needs-you row drawn "+r.n+" time(s), all five kept");
/* 6. the top bar from the frame loop */
await p.evaluate(()=>{showTab("map");window.__n89=0;const f=place78;place78=function(){window.__n89++;return f.apply(this,arguments);};});
await p.waitForTimeout(3000);r=await p.evaluate(()=>window.__n89);
ok(r<=6,"paused on the map, the top bar drew "+r+" times in 3 s (20 before v89)");
await p.mouse.click(1300,40);await p.waitForTimeout(400);
/* 7. the family tree */
r=await p.evaluate(()=>{const a=performance.now();manage("crew","Family");const t=performance.now()-a,zc=$("#v-crew .zc53");return {t,z:zc?+zc.style.zoom:null};});
ok(r.z>0&&r.z<=1.6,"the family tree fits (zoom "+r.z+") in "+Math.round(r.t)+" ms");
/* 8. every tab */
r=await p.evaluate(()=>{const bad=[];TABS.forEach(([t])=>{try{showTab(t);(SUBS[t]||[]).forEach(s=>{try{manage(t,s);}catch(e){bad.push(t+"|"+s+": "+e.message);}});}catch(e){bad.push(t+": "+e.message);}});showTab("map");return bad;});
ok(r.length===0,"every tab and sub-tab draws "+r.slice(0,3).join(" | "));
/* 9. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('map: '+e.message));
await mw.waitForFunction(()=>typeof G!=='undefined'&&G);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{renderTop();return {top:!!$("#sDirty"),d:M89.d};});
ok(r.top&&r.d===0,"the map window draws its top bar");
await mw.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
await b.close();})();
