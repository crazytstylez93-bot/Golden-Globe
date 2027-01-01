// v196 (Session 112): everyone is the same in every new game — every source of the Registry, and what a person is.
// 1. two new games (two seeds): every Registry row equal; 2. a sample's face, look, ties, file, skills, traits, background equal;
// 3. a save and a reload keep everyone; 4. a save from before v196 keeps the people of its own seed; 5. the recruitment pool draws from people already made.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const snap=()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');const R=reg118();const rows={},by={};R.rows.forEach(x=>{if(x.src==="mu"||/^x298_/.test(x.id||""))return;/* since v295 the stage, since v298 the small officials abroad: other people in every new game */rows[x.src+":"+x.n]=[x.city||"",x.unit||"",x.street||"",x.tag||"",x.org||"",x.id==null?"":x.id,x.g||"",x.age==null?"":x.age].join("|");(by[x.src]=by[x.src]||[]).push(x.n);});
 const S=s=>{try{return typeof s==="string"?s:JSON.stringify(s,(k,v)=>typeof v==="function"?undefined:v);}catch(e){return "ERR";}};
 const F={face:n=>pp109(n),lk:n=>lk4_119(n),age:n=>age44(n),ties:n=>(ties118(n)||[]).filter(t=>{const r=rg118(t.x)||{};return r.src!=="mu"&&!/^x298_/.test(r.id||"");}/* a friend on the stage (v295) or a small official abroad (v298) is another person in every new game */).map(t=>[t.x||t.n||t[0],t.rel||t.k||t[1]]),file:n=>file119(n),sk:n=>sk32(n),tr:n=>tr44(n),past:n=>past134(n),bg:n=>{const own=(ties118(n)||[]).some(t=>{const r=rg118(t.x)||{};return r.src==="mu"||/^x298_/.test(r.id||"");});return own?"":bg76(n);}/* a friend on the stage may stand in the text */};
 const att={};Object.entries(by).forEach(([src,L])=>{const st=Math.max(1,Math.floor(L.length/8));for(let i=0;i<L.length&&i<8*st;i+=st){const n=L[i];Object.entries(F).forEach(([k,f])=>{let v;try{v=S(f(n));}catch(e){v="ERR "+String(e.message).slice(0,40);}att[src+":"+n+":"+k]=v;});}});
 return {seed:G.seed,fix:G.v196&&G.v196.fix,rows,att,src:Object.keys(by).length,luck:[frac(G.seed,"k113",1),frac(G.seed,"dr118",1)].join()};};
const open=async()=>{const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);return p;};
const diff=(a,c)=>{const k=Object.keys(a);return k.filter(x=>a[x]!==c[x]);};
const p1=await open(),A=await p1.evaluate(snap);const p2=await open(),B=await p2.evaluate(snap);
T(A.seed!==B.seed&&A.fix===1&&B.fix===1&&A.luck!==B.luck,"two new games with two seeds, both started on v196; the game's own draws still differ");
const n=Object.keys(A.rows).length,d=diff(A.rows,B.rows);
T(n>25000&&A.src>=15&&n===Object.keys(B.rows).length&&d.length===0,"every person of the Registry is the same in both: name, city, district, street, job, organisation ("+n+" people, "+A.src+" sources, "+d.length+" differ) "+d.slice(0,3).join(" ; "));
const da=diff(A.att,B.att);
if(da.length)console.log(da.slice(0,3).map(k=>k+"\n A "+A.att[k]+"\n B "+B.att[k]).join("\n"));T(Object.keys(A.att).length>900&&da.length===0,"face, look, age, ties, file, skills, traits, past and background of a sample are the same ("+Object.keys(A.att).length+" read, "+da.length+" differ) "+da.slice(0,4).join(" ; "));
await p1.evaluate(()=>{save();});await p1.reload();await p1.waitForFunction(()=>typeof G!=='undefined'&&G);await p1.waitForTimeout(1000);const A2=await p1.evaluate(snap);
T(A2.fix===1&&A2.seed===A.seed&&diff(A.rows,A2.rows).length===0&&diff(A.att,A2.att).length===0,"a save and a reload keep everyone");
// the recruitment pool: 40 days on in both games — everyone in it is a ready-made recruit, a person of the Registry, or the n-th fixed recruit of a source (the same person in both games)
const poolOf=()=>{const R0=new Set(reg118().rows.filter(x=>x.src!=="pool").map(x=>x.n)),pre=new Set(PRE25.map(p=>p.n));G.rep.respect=60;for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}document.querySelector('#modal').classList.remove('on');const L=(G.pool22&&G.pool22.list)||[];
 const gen={};L.filter(c=>!pre.has(c.n)&&!R0.has(c.n)).forEach(c=>{(gen[c.src]=gen[c.src]||[]).push(c.n+"|"+c.st.slice(0,4).join()+"|"+c.loy+"|"+c.home);});
 const stock={};Object.keys(gen).forEach(src=>{const S=RSRC.find(x=>x.id===src);stock[src]=[];for(let i=1;i<=80;i++){const c=mkCand22("x",new Set(),rng(V186.seed+"|rc196|"+src+"|"+i),S);stock[src].push(c.n+"|"+c.st.slice(0,4).join()+"|"+c.loy+"|"+c.home);}});
 return {n:L.length,names:L.map(c=>c.n).sort().join("|"),pre:L.filter(c=>pre.has(c.n)||R0.has(c.n)).length,gen,off:Object.keys(gen).reduce((t,k)=>t+gen[k].filter(x=>!stock[k].includes(x)).length,0),stock,rc:G.v196.rc};};
const PA=await p1.evaluate(poolOf),pb=await open(),PB=await pb.evaluate(poolOf);const gA=Object.values(PA.gen).flat().length,gB=Object.values(PB.gen).flat().length;
T(PA.n>10&&PB.n>10&&PA.off===0&&PB.off===0&&gA>0&&JSON.stringify(Object.keys(PA.stock).sort().map(k=>PA.stock[k].slice(0,5)))===JSON.stringify(Object.keys(PA.stock).sort().map(k=>(PB.stock[k]||PA.stock[k]).slice(0,5))),"the pool holds only people already made: ready-made recruits ("+PA.pre+" / "+PB.pre+") and the fixed recruits of a source ("+gA+" / "+gB+", "+(PA.off+PB.off)+" unknown)");
T(PA.names!==PB.names,"… and the pool itself differs from game to game ("+PA.n+" / "+PB.n+" waiting)");
// a save from before v196: its own people
await p2.evaluate(()=>{delete G.v196;delete G.v186;save();});await p2.reload();await p2.waitForFunction(()=>typeof G!=='undefined'&&G);await p2.waitForTimeout(1000);const O=await p2.evaluate(snap);
const same=Object.keys(B.rows).filter(k=>/^(loc|wf|off|pro|law|stay):/.test(k)&&O.rows[k]===B.rows[k]).length,all=Object.keys(B.rows).filter(k=>/^(loc|wf|off|pro|law|stay):/.test(k)).length;
T(O.fix===0&&O.seed===B.seed&&same/all<.5,"a save from before v196 is marked as such and has the people of its own seed ("+(same/all*100).toFixed(1)+" % equal by chance)");
await p2.evaluate(()=>{for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}document.querySelector('#modal').classList.remove('on');save();});await p2.reload();await p2.waitForFunction(()=>typeof G!=='undefined'&&G);await p2.waitForTimeout(1000);const O2=await p2.evaluate(snap);
const keep=Object.keys(O.rows).filter(k=>!/^(pool|crew):/.test(k)),lost=keep.filter(k=>O2.rows[k]==null||O2.rows[k].split("|")[0]!==O.rows[k].split("|")[0]);
T(O2.fix===0&&lost.length<=keep.length*.005,"… and keeps them over three days and another reload ("+lost.length+" of "+keep.length+" moved) "+lost.slice(0,3).join(" ; "));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v196: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
