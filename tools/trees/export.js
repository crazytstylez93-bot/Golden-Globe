/* v321: writes people.json, what trees.py needs: the parish families of every city outside Los Angeles, the first names and surnames of each city, every name in the game.
   node tools/trees/export.js <out.json>   (playwright must be found: run it from tools/tests or with NODE_PATH) */
let chromium;try{({chromium}=require('playwright'));}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'));}
const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:30000});
const r=await p.evaluate(()=>{localStorage.setItem("gg-sh245","0");G=newState("GG-TREES");start();pause();const R=reg118(),C={},all=new Set(),kin=new Set(typeof TR321==="undefined"?[]:TR321.names());
 R.rows.forEach(x=>{all.add(x.n);const c=C[x.city]=C[x.city]||{m:{},f:{},l:{},w:[]};if(!["wk","loc","wf"].includes(x.src))return;const w=x.n.split(" ");c[x.g==="f"?"f":"m"][w[0]]=1;const s=sur310(x.n);if(s){c.l[s]=1;c.w.push([w[0],s,x.g==="f"?"f":"m"]);}});nb118().forEach(n=>all.add(n));
 const P={},F=[];[...CHM310.values()].forEach(x=>{if(x.city==="Los Angeles")return;const c=C[x.city],q=cities90().get(x.city)||{};P[x.city]={m:Object.keys(c.m),f:Object.keys(c.f),l:Object.keys(c.l),w:c.w,ctry:q.ctry||""};
  clus310(x.city).forEach(f=>F.push([x.city,f.sur,f.m.map(m=>{const r=R.ix.get(m.n);return [m.n,gender53(m.n),age44(m.n),jobOf118(r)];})]));});
 return {F,P,all:[...all].filter(n=>!kin.has(n)),it:[ITM88,ITF88]};});
fs.writeFileSync(process.argv[2],JSON.stringify(r));console.log(r.F.length+" families, "+r.F.reduce((a,f)=>a+f[2].length,0)+" people, "+r.all.length+" names");await b.close();})();
