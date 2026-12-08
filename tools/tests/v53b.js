/* v53b: gender read from the names, a man and a woman marry, women are introduced too, the spouse box opens "who fits", 🔎 look for a spouse,
   filters and sorting, proposing (yes → courting → the wedding day, no → opinion and 30 days), the twelve social actions (7 good, 5 bad) and the divided panel,
   the Family Firewall, the ledger label, the map window command, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}G.cash=1e7;G.dirty=1e7;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. gender */
r=await p.evaluate(()=>{const want={"Luis Virelli":"m","Nonna “Mamma Lupa” Virelli":"f","Aunt Lucia Virelli":"f","Uncle Paolo Virelli":"m","Elena Virelli":"f","Toni Virelli":"m","Rosetta “Rosie” Virelli":"f","Nicola Russo":"m","Luca Greco":"m","Chiara Virelli":"f"};
	const bad=Object.entries(want).filter(([n,g])=>gender53(n)!==g).map(x=>x[0]);const su=suitors44(),f=su.filter(s=>gender53(s.n)==="f").length;
	const P=Object.values(G.fam22.p),a=P.find(x=>gender53(x.n)==="m"&&single44(x.n)&&romance44(x.n)),c=P.find(x=>x!==a&&gender53(x.n)==="m"&&single44(x.n)&&romance44(x.n)&&!close51(a.n,x.n)&&Math.abs(age44(a.n)-age44(x.n))<8);
	return {bad,f,su:su.length,same:c?canWed44(a.n,c.n):false};});
ok(!r.bad.length,"gender read from titles, names and the family's words"+(r.bad.length?": wrong "+r.bad.join(", "):""));
ok(r.f>=5,"women are introduced too ("+r.f+" of "+r.su+" suitors)");ok(!r.same,"two men cannot marry in this family's books");
/* 2. the spouse box → who fits */
await p.evaluate(()=>prof24("Luis Virelli"));await p.waitForTimeout(400);
ok(await p.evaluate(()=>!!$("#modal [data-sp53]")),"Luis's single spouse box opens who fits");
await p.click(await p.$('#modal [data-sp53] .mh105')?'#modal [data-sp53] .mh105':'#modal [data-sp53]');await p.waitForTimeout(400);
r=await p.evaluate(()=>{const R=[...$$("#modal .sp53t tbody tr")];return {pop:!!$("#modal.on .pop.sp53p"),n:R.length,all:R.every(t=>/♀/.test(t.textContent)),fits:R.map(t=>parseInt(t.querySelector(".ft53b").textContent)),ii:!!$("#modal .sp53p h3 .ii,#modal .sp53p h3 [data-ii],#modal .sp53p h3 i"),side:$("#modal .pop").scrollWidth<=$("#modal .pop").clientWidth+2};});
console.log(JSON.stringify(r));ok(r.pop&&r.n>=3,"who fits lists "+r.n+" women");ok(r.all,"only the other gender");ok(r.fits.every((v,i,a)=>!i||a[i-1]>=v),"best fit first");ok(r.side,"no sideways scroll");
await p.screenshot({path:'shots/v53b_fits.png'});
await p.click('#modal [data-look53]');await p.waitForTimeout(400);
r=await p.evaluate(()=>({n:$$("#modal .sp53t tbody tr").length,red:$$("#modal [data-pp53].r").length,src:$$("#modal [data-f53^='src:']").length}));
ok(r.n>=3,"🔎 look for a spouse lists every single woman we know ("+r.n+", "+r.red+" who cannot yet)");
await p.evaluate(()=>{$("#modal [data-f53='age:18']").click();});await p.waitForTimeout(200);
r=await p.evaluate(()=>[...$$("#modal .sp53t tbody tr")].map(t=>+t.children[1].textContent).filter(x=>x));ok(r.every(a=>a>=18&&a<=25),"the age filter works ("+r.join(",")+")");
await p.evaluate(()=>{$("#modal [data-f53='age:all']").click();});await p.waitForTimeout(200);
await p.evaluate(()=>{$("#modal [data-s53='ag']").click();});await p.waitForTimeout(200);
r=await p.evaluate(()=>[...$$("#modal .sp53t tbody tr")].map(t=>+t.children[1].textContent));ok(r.every((v,i,a)=>!i||a[i-1]<=v),"sorting by age works");
await p.screenshot({path:'shots/v53b_look.png'});
/* 3. a profile from the list offers the proposal; propose */
const nm=await p.evaluate(()=>{const b=$("#modal [data-pp53].g");return b&&b.dataset.pp53;});
await p.click(`#modal [data-pf53="${nm}"]`);await p.waitForTimeout(400);
r=await p.evaluate(()=>{const b=$("#modal [data-a40='propose53']");return {b:!!b,g:b&&b.classList.contains("g"),grp:[...$$("#modal .gs53 h5")].map(h=>h.textContent.replace(/\s+/g," ").trim().slice(0,22))};});
ok(r.b&&r.g,"her page offers 💍 Propose marriage");ok(r.grp.length>=3,"the social panel is divided: "+r.grp.join(" · "));
r=await p.evaluate(n=>{let yes=0,no=0,tries=0;const L=cand53("Luis Virelli","best");for(const x of L){if(tries>=6)break;tries++;const a="Luis Virelli";quiet13(()=>ACT53B.propose(a,x.n));if(dating44(a)===x.n){yes++;break;}else if(prCd53(a,x.n))no++;}
	const d=dating44("Luis Virelli");return {yes,no,d,cd:no?Object.keys(G.v53b.pr).length:0};},nm);
console.log(JSON.stringify(r));ok(r.yes||r.no,"a proposal gets an answer (yes "+r.yes+", no "+r.no+")");ok(!r.no||r.cd>=1,"a no waits 30 days");
if(r.d){r=await p.evaluate(()=>{$("#modal").classList.remove("on");const d=dating44("Luis Virelli");wed53("Luis Virelli",d);return {pt:!!$("#modal.on .pop.pt44"),sel:PT44.pick===d};});ok(r.pt&&r.sel,"a yes leads to the wedding day with the partner picked");}
/* 4. the twelve social actions */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const n="Alessandro Virelli";if(!G.crew.includes(n))G.crew.push(n);const W=who24(n),K=kind40(n,W),L=set40(n,W,K);
	return {K,good:L.filter(k=>k.startsWith("s53_")&&SOC53[k.slice(4)].g).length,bad:L.filter(k=>k.startsWith("s53_")&&!SOC53[k.slice(4)].g).length,n:Object.keys(SOC53).length};});
ok(r.n===12&&r.good===7&&r.bad===5,"twelve actions: "+r.good+" to win them over, "+r.bad+" to put them in their place (one of ours)");
r=await p.evaluate(()=>{const n="Alessandro Virelli",k=key44(n,"Luis Virelli"),o0=G.v44.rel[k]||0,t0=trustOf32(n),c0=clean()+G.dirty,f0=G.rep.fear||0;
	do40("soc",n,"s53_opera");const o1=G.v44.rel[k],t1=trustOf32(n),c1=clean()+G.dirty;do40("soc",n,"s53_opera");const again=G.v44.rel[k];
	do40("soc",n,"s53_rat");const o2=G.v44.rel[k],f2=G.rep.fear;return {op:o1-o0,cost:Math.round(c0-c1),cd:again===o1,bad:o2-o1,fear:f2-f0,lab:G.v53.rl.length?G.v53.rl[G.v53.rl.length-1][3]:""};});
console.log(JSON.stringify(r));ok(r.op===8&&r.cost===2500,"a night at the opera: opinion +8 for $2,500");ok(r.cd,"each action has its wait");ok(r.bad===-12&&r.fear===2,"calling them a rat: opinion −12, Fear +2");
r=await p.evaluate(()=>{const n="Nina Virelli";const W=who24(n),K=kind40(n,W),L=set40(n,W,K);return {K,s:L.filter(k=>k.startsWith("s53_")).map(k=>st40(n,k,W,K)[0]).join("")};});
ok(r.K==="minor"?!/g/.test(r.s):!/s53_shame/.test(r.s),"Family Firewall: a child gets none of them ("+r.K+")");
r=await p.evaluate(()=>{const n=CONTACTS[0][0];G.met[n]=1;const W=who24(n),K=kind40(n,W),L=set40(n,W,K);return {K,n:L.filter(k=>k.startsWith("s53_")).length,rat:L.includes("s53_rat")};});
ok(r.n>=6&&!r.rat,"a contact gets the ones that fit them ("+r.n+", no crew-only ones)");
await p.evaluate(()=>{prof24("Alessandro Virelli");const q=$("#modal .pop.pf40");q._open49&&q._open49("soc");});await p.waitForTimeout(700);await p.screenshot({path:'shots/v53b_social.png'});
r=await p.evaluate(()=>{const o=$("#modal .ob49");return o?o.scrollWidth<=o.clientWidth+2:true;});ok(r,"the panel does not scroll sideways");
/* 5. the map window sends its commands */
r=await p.evaluate(()=>typeof CMDS.act53b==="function");ok(r,"map-window command CMDS.act53b");
/* 6. an old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));g.v53b=undefined;g.ui.sp53=undefined;const u=upgrade(g)||g;return !!u.v53b&&!!u.v53b.pr&&!!u.ui.sp53;});ok(r,"an old save without v53b upgrades by itself");
ok(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,5).join(" | "):""));await b.close();})();
