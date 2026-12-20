// v157 (Session 90): the large game's day. No state of its own.
// 1. the space look-ups (cap29, hold37, fx38, sourceOf) give inside a read-only scope exactly what they give outside it, for every building;
//    a kept answer is a copy (changing it changes nothing), and an object that only carries a building's id is never served the building's answer.
// 2. the whole alert check is one scope: miss117 runs inside it.
// 3. the ties: every pair group of a sample of about 600 (places, the hand-written recruits' work, every other work) is the very same as the old
//    pairOf118 draws it — including the groups that hold a doubled name (the v129 repair); the group index is made again when the Registry grows.
// 4. a heavy-ish game runs ten days with no page error; a save loads by itself.
// Optional, the proof that nothing the game decides changes: SAVE=<a saved G as JSON> OLD=<the last commit's file> DAYS=30 node v157.js
//    plays the same save on both files and compares the whole world after DAYS days (Session 90: 40 days of lag97's heavy game, the same world).
const {chromium}=require('playwright');const fs=require('fs'),crypto=require('crypto');
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const boot=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});};
await p.goto(FILE);await boot();
await p.evaluate(s=>{G=newState(s);G.v196={fix:0};/* v196: this test needs the people of its own seed (they hold doubled names), as an older save has them */start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();},process.env.SEED||"GG-t157b");await p.waitForTimeout(400);   // a fixed seed: the same game every run (it holds doubled names)
const g=await p.evaluate(()=>{save=function(){};storyShow=function(){};storyDaily=function(){};openMapWindow=function(){};celebrate=function(){};
	G.cash+=5e9;G.bank+=5e9;G.dirty+=1e9;if(G.rep23){G.rep23.U=700;G.rep23.L=600;}
	const places=[...DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id),...REGIONS.map(r=>r.id)];const n0=G.own.length;
	for(const S of SPECS){for(const d of places){const D=findPlace(d);if(!D)continue;try{if(!specFits(S,D)[0]||!freeSlots(D,S.k))continue;buyBuilding(S.id,d);}catch(e){}if(G.own.length>=n0+150)break;}if(G.own.length>=n0+150)break;}
	G.own.forEach(o=>o.ready=0);G.stash.coke=800;G.stash.meth=500;
	const H=houses25(),LA=DISTRICTS.filter(d=>GEO.dist[d.id]).slice(0,10);for(const d of LA){const ld=hand24("dealer",d.id);G.crewState[ld]={st:"idle",until:0};try{newCrew25(d.id,{hustler:ld,house:H[0].id,prod:"coke",pur:0,tier:0});}catch(e){}}
	const D=[];for(let i=0;i<10;i++){const t=performance.now();G.t+=1;dayTick(Math.floor(G.t));document.querySelector("#modal").classList.remove("on");D.push(performance.now()-t);}
	return {own:G.own.length,houses:G.own.filter(o=>o.k==="trap"||o.k==="safe").length,crews:((G.sc24||{}).crews||[]).length,day:Math.round(D.reduce((a,b)=>a+b,0)/D.length)};});
console.log("the game: "+JSON.stringify(g));
T(g.own>=140&&g.houses>=20,"a heavy-ish game: "+g.own+" buildings, "+g.houses+" houses, "+g.crews+" crews, a day "+g.day+" ms");
/* 1. the space look-ups */
let r=await p.evaluate(()=>{const S=o=>JSON.stringify([cap29(o),hold37(o),fx38(o),sourceOf(o)===G.stash?"stash":Object.keys(sourceOf(o)||{}).length]);
	const out=G.own.map(S),inn=scope89(()=>G.own.map(o=>{S(o);return S(o);}))();let same=0;out.forEach((x,i)=>{if(x===inn[i])same++;});
	const copy=scope89(()=>{const o=G.own.find(x=>x.k==="trap"||x.k==="safe")||G.own[0],a=cap29(o);const was=JSON.stringify(a);a.space=-1;a.used=-1;return JSON.stringify(cap29(o))===was;})();
	const look=scope89(()=>{const o=G.own.find(x=>x.k==="trap"||x.k==="safe")||G.own[0];cap29(o);const f=Object.assign({},o,{spec:"__none__"});return JSON.stringify(cap29(f))===JSON.stringify((()=>{const d=M89.d;M89.d=0;try{return cap29(f);}finally{M89.d=d;}})());})();
	return {n:out.length,same,copy,look};});
T(r.same===r.n,"inside a scope every building's space, hold, upgrades and stock pool are the same as outside it ("+r.same+" of "+r.n+")");
T(r.copy,"a kept answer is handed out as a copy: changing it changes nothing");
T(r.look,"an object that only carries a building's id gets its own answer, not the building's");
/* 2. the alert check is one scope */
r=await p.evaluate(()=>{const _m=miss117;let d=-1;miss117=function(){d=M89.d;return _m.apply(this,arguments);};try{needsAll64();}finally{miss117=_m;}const t=performance.now();for(let i=0;i<5;i++)needsAll64();return {d,ms:Math.round((performance.now()-t)/5)};});
T(r.d>0,"the alert check (miss117) runs inside the read-only scope (depth "+r.d+"; the whole check "+r.ms+" ms)");
/* 3. the ties */
r=await p.evaluate(()=>{const R=reg118();const keys=new Set();R.rows.forEach(x=>{const a=pkey118(x),b=wkey118(x);if(a)keys.add(a);if(b&&b!=="w:ours")keys.add(b);});
	const all=[...keys].sort(),pick=[];const rr=rng("v157|keys");const P=all.filter(k=>k.startsWith("p:")),WP=all.filter(k=>/^w:pre:/.test(k)),W=all.filter(k=>k.startsWith("w:")&&!/^w:pre:/.test(k));
	[[P,250],[WP,100],[W,250]].forEach(([L,n])=>{const c=L.slice();for(let i=0;i<n&&c.length;i++)pick.push(c.splice(Math.floor(rr()*c.length),1)[0]);});
	R.gx157=null;gx157(R,"p");gx157(R,"wp");const pd=R.gx157.pd;const dupKeys=all.filter(k=>{const m=k.startsWith("p:")?"p":/^w:pre:/.test(k)?"wp":null;if(!m)return false;const g=R.gx157[m].get(k);return g&&g.L.some(d=>pd.has(d)&&pd.get(d)<=g.at.get(d));});
	dupKeys.slice(0,40).forEach(k=>{if(!pick.includes(k))pick.push(k);});
	const run=f=>{R.pair=new Map();R.gx157=null;const out={};pick.forEach(k=>["a","b"].forEach(s=>{f(k,"__none__",s);out[k+"|"+s]=JSON.stringify([...R.pair.get(k+"|"+s)].sort());}));return out;};
	const A=run(PO157),B=run(pairOf118);let diff=0,pairs=0;Object.keys(A).forEach(k=>{pairs+=JSON.parse(A[k]).length;if(A[k]!==B[k])diff++;});
	const n0=R.gx157.n;R.rows.push({n:"Zz Test157",src:"wf",tag:"shop",city:"Los Angeles",unit:"sla"});gx157(R,"p");const grew=R.gx157.n===n0+1;R.rows.pop();R.gx157=null;R.pair=new Map();
	return {groups:pick.length,pairs,diff,dup:dupKeys.length,dupIn:dupKeys.slice(0,40).every(k=>pick.includes(k)),grew,P:P.length,WP:WP.length,W:W.length};});
T(r.diff===0&&r.pairs>1000,"the ties: "+r.groups+" groups of "+(r.P+r.WP+r.W)+" (places, the recruits' work, other work), "+r.pairs+" pairs — "+r.diff+" different from the old draw");
T(r.dup>0&&r.dupIn,"the groups with a doubled name (the v129 repair) are in the sample ("+r.dup+" in the game)");
T(r.grew,"the group index is made again when the Registry grows");
/* 4. a save loads by itself */
r=await p.evaluate(()=>{const s=JSON.stringify(G);localStorage.setItem(SAVE_KEY,s);return {seed:G.seed,own:G.own.length,v:typeof G.v157};});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.own&&G.own.length>100);await p.waitForTimeout(500);
const r2=await p.evaluate(()=>{pause();document.querySelector("#modal").classList.remove("on");storyShow=function(){};for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}return {seed:G.seed,own:G.own.length,v:typeof G.v157,n:needsAll64().length};});
T(r.v==="undefined"&&r2.v==="undefined"&&r2.seed===r.seed&&r2.own===r.own&&r2.n>=0,"the version keeps no state; the save loads and three days pass ("+r2.own+" buildings, "+r2.n+" alerts)");
/* optional: the same save on the old and the new file */
if(process.env.SAVE&&process.env.OLD){const DAYS=+(process.env.DAYS||30),save=fs.readFileSync(process.env.SAVE,'utf8'),H={};
	for(const [k,url] of [["old","file://"+process.env.OLD],["new",FILE]]){await p.goto(url);await p.waitForFunction(()=>typeof G!=='undefined'&&G);
		await p.evaluate(async s=>{if(typeof SQ31!=="undefined")await SQ31;save=function(){};localStorage.setItem(SAVE_KEY,s);},save);await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.own);await p.waitForTimeout(500);
		const o=await p.evaluate(D=>{pause();save=function(){};storyShow=function(){};storyDaily=function(){};openMapWindow=function(){};celebrate=function(){};const t=performance.now();
			for(let i=0;i<D;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector("#modal").classList.remove("on");}const ms=(performance.now()-t)/D;const x=JSON.parse(JSON.stringify(G));delete x.ui;return {ms,g:JSON.stringify(x)};},DAYS);
		H[k]={ms:o.ms,h:crypto.createHash('md5').update(o.g).digest('hex')};}
	T(H.old.h===H.new.h,"the same save, "+DAYS+" days on the old and the new file: the same world ("+H.new.h.slice(0,10)+"); a day "+H.old.ms.toFixed(0)+" → "+H.new.ms.toFixed(0)+" ms");}
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv157: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
