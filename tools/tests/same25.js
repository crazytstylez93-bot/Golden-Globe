// same25: golden rule 25 — a change that adds people renames nobody.
// Starts a game on the OLD file, saves it, loads that save in the new file, and compares by id → name (and job, city):
// officials, organisation trees, locals, the world fill, professionals, specialists, lawyers, cartel contacts, the people
// who stay and every Registry row. Then saves in the new file, loads again and compares once more.
// Run:  git show HEAD:GOLDEN_GLOBE.html > /scratch/old/GOLDEN_GLOBE.html ; ln -s <repo>/images /scratch/old/images
//       OLD=/scratch/old/GOLDEN_GLOBE.html node same25.js      (SKIP="wk" = the sources that are new in this version)
const {chromium}=require('playwright');const path=require('path');
const OLD=process.env.OLD,NEW=path.resolve(__dirname,'../../GOLDEN_GLOBE.html'),SKIP=(process.env.SKIP||"wk").split(","),NEWF=process.env.NEWF?JSON.parse(require("fs").readFileSync(path.resolve(__dirname,process.env.NEWF),"utf8")):null,NEWRE=NEWF?new RegExp(NEWF.key):process.env.NEW?new RegExp(process.env.NEW):null,NEWV=NEWF&&NEWF.val?new RegExp(NEWF.val):null;
//       SKIP=none NEWF=same146.json node same25.js   = the people of new cities: a key that matches the file's "key", or a row whose value (name|job|city) matches its "val" — v146
//       SKIP=none NEW="135a_" node same25.js   = nothing is skipped; a key that matches NEW is a person of this version (counted, not "an older list grew") — v135
const ALL=process.env.ALL?999:6; // ALL=1 lists every changed and every missing key
if(!OLD){console.log("set OLD=<path of the last commit's GOLDEN_GLOBE.html>");process.exit(2);}
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
const snap=SKIPS=>{const o={};const put=(k,v)=>{o[k]=String(v);};
	try{W2.bribes.forEach(b=>put("official|"+b.id,b.n));}catch(e){put("ERR official",e.message);}
	try{const T=trees118b();Object.keys(T.o).forEach(id=>{const B=T.o[id];for(let k=0;k<B.base;k++){const P=pers118b(B,k);if(P)put("tree|"+id+"|"+k,P.n);}});}catch(e){put("ERR tree",e.message);}
	try{cities90().forEach((C,c)=>{locals91(c).forEach((x,i)=>put("local|"+c+"|"+i,x.n));wf118(c).forEach((x,i)=>put("fill|"+c+"|"+i,x.n));});}catch(e){put("ERR local",e.message);}
	try{allPros41().forEach((p,i)=>put("pro|"+(p.id||i),p.n+"|"+(p.from||"")));sp46().forEach((p,i)=>put("spec|"+(p.id||i),p.n+"|"+(p.from||"")));lawyers42().forEach((p,i)=>put("lawyer|"+(p.id||i),p.n+"|"+(p.from||"")));}catch(e){put("ERR pro",e.message);}
	try{W.people.forEach((p,i)=>put("cartel|"+i,p.name));}catch(e){put("ERR cartel",e.message);}
	try{const F=fill128();F.stay.forEach(s=>put("stay|"+s.id,s.n+"|"+s.tag+"|"+s.city));}catch(e){put("ERR stay",e.message);}
	try{const R=reg118(),c={};R.rows.forEach(x=>{if(SKIPS.includes(x.src))return;const i=c[x.src]=(c[x.src]||0)+1;put("registry|"+x.src+"|"+(x.id||i),x.n+"|"+x.tag+"|"+x.city);});const nv=typeof NEWV146==="string"?new RegExp(NEWV146):null;const nk=typeof NEWK146==="string"?new RegExp(NEWK146):null;o["#rows"]=String(R.rows.filter(x=>!SKIPS.includes(x.src)&&!(nv&&nv.test(x.n+"|"+x.tag+"|"+x.city))&&!(nk&&nk.test(x.id||""))&&!(x.ref&&(x.ref.x135||x.ref.x298||x.ref.x287)&&typeof NEW135==="string"&&new RegExp(NEW135).test(x.id||(x.ref&&x.ref.id)||""))).length);}catch(e){put("ERR registry",e.message);}
	return o;};
const diff=(A,B)=>{const ch=[],gone=[],add=[];Object.keys(A).forEach(k=>{if(!(k in B))gone.push(k);else if(A[k]!==B[k])ch.push(k+": "+A[k]+" → "+B[k]);});Object.keys(B).forEach(k=>{if(!(k in A))add.push(k);});return {ch,gone,add};};
const kinds=o=>{const c={};Object.keys(o).forEach(k=>{const t=k.split("|")[0];c[t]=(c[t]||0)+1;});return Object.keys(c).map(k=>k+" "+c[k]).join(" · ");};
(async()=>{const b=await chromium.launch();const errs=[];
const open=async(file,store)=>{const ctx=await b.newContext({viewport:{width:2560,height:1440}});if(store)await ctx.addInitScript(s=>{try{if(!sessionStorage.getItem("same25")){Object.keys(s).forEach(k=>localStorage.setItem(k,s[k]));sessionStorage.setItem("same25","1");}}catch(e){}},store);
	const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+file);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof reg118==='function');await p.waitForTimeout(1500);
	for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});return p;};
console.log("same25 — a game of the old file, loaded in the new one");
let p=await open(OLD);if(NEWV)await p.evaluate(s=>{window.NEWV146=s.val;window.NEWK146=s.key;},NEWF);/* the same rows are left out of the count on both sides */const A=await p.evaluate(snap,SKIP);const seed=await p.evaluate(()=>G.seed);
const store=await p.evaluate(async()=>{await save();const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k);}return o;});await p.context().close();
console.log("  the old game (seed "+seed+"): "+kinds(A));
p=await open(NEW,store);const seed2=await p.evaluate(()=>G.seed);T(seed2===seed,"the new file loads the old save (seed "+seed2+")");
if(NEWRE&&process.env.NEW)await p.evaluate(s=>{window.NEW135=s;},process.env.NEW);if(NEWV)await p.evaluate(s=>{window.NEWV146=s.val;window.NEWK146=s.key;},NEWF);
const B=await p.evaluate(snap,SKIP);let d=diff(A,B);if(NEWRE){const isN=k=>NEWRE.test(k)||!!(NEWV&&NEWV.test(B[k]||""));const nw=d.add.filter(isN);d.add=d.add.filter(k=>!isN(k));const c={};nw.forEach(k=>{const t=k.split("|")[0]+(k.split("|")[0]==="registry"?"|"+k.split("|")[1]:"");c[t]=(c[t]||0)+1;});console.log("  people of this version ("+nw.length+" keys): "+JSON.stringify(c));}
T(!d.ch.length,"nobody is renamed, re-jobbed or moved: "+d.ch.length+" changed "+d.ch.slice(0,ALL).join(" ; "));T(!d.gone.length,"nobody is gone: "+d.gone.length+" "+d.gone.slice(0,ALL).join(" ; "));T(!d.add.length,"no older list grew: "+d.add.length+" "+d.add.slice(0,6).join(" ; "));
const extra=await p.evaluate(S=>{const R=reg118(),c={};R.rows.forEach(x=>{if(S.includes(x.src))c[x.src]=(c[x.src]||0)+1;});return c;},SKIP);console.log("  new in this version: "+JSON.stringify(extra));
await p.evaluate(async()=>{await save();});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof reg118==='function');await p.waitForTimeout(1500);await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});
if(NEWRE&&process.env.NEW)await p.evaluate(s=>{window.NEW135=s;},process.env.NEW);if(NEWV)await p.evaluate(s=>{window.NEWV146=s.val;window.NEWK146=s.key;},NEWF);
const C=await p.evaluate(snap,SKIP);d=diff(B,C);T(!d.ch.length&&!d.gone.length&&!d.add.length,"the new file loaded in itself: 0 changed ("+d.ch.length+", "+d.gone.length+", "+d.add.length+") "+d.ch.slice(0,4).join(" ; "));
const er=Object.keys(B).filter(k=>/^ERR/.test(k));T(!er.length,"every list could be read "+er.map(k=>k+" "+B[k]).join(" ; "));T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nsame25: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
