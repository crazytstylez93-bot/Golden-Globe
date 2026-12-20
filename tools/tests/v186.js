// v186 (Session 112): the same people in every new game — and a running save keeps its own.
// 1. two new games (two seeds): the organisations' people, the street bosses and the look lines of named people are the same.
// 2. a save and a reload keep them; 3. a save from before v186 (no G.v186) keeps the people of its own seed, also after a second reload.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const snap=()=>{const R=reg118(),T_=trees118b();const tree={};Object.keys(T_.o).forEach(id=>{const B=T_.o[id];for(let k=0;k<B.base;k++){const P=pers118b(B,k);if(P)tree[id+"|"+k]=P.n+"|"+P.g+"|"+P.age;}});
 const who=["Vincent Virelli","Elena Virelli","Salvatore “Sal” Bianchi",W.people[0].name,W.people[40].name];
 return {seed:G.seed,fix:G.v186&&G.v186.fix,tree,riv:W.people.map(p=>p.name),look:who.map(n=>{const L=lk4_119(n);/* height and build, skin and hair: the clothes and small things follow the person's role in the game */return n+"|"+L[0].split(", ")[0]+"|"+L[1].split(", ").slice(0,2).join(", ")+"|"+age44(n);}),face:who.map(n=>{const P=pp109(n);return n+"|"+[P.g,P.skin,P.hair,P.hairC,P.beard].join();}),heads:groups185().heads.map(p=>p.n+"|"+p.r)};};
const open=async()=>{const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);return p;};
const same=(a,c)=>{const k=Object.keys(a);return k.filter(x=>a[x]===c[x]).length/k.length;};
const p1=await open(),A=await p1.evaluate(snap);const p2=await open(),B=await p2.evaluate(snap);
T(A.seed!==B.seed&&A.fix===1&&B.fix===1,"two new games with two seeds, both marked as started on v186");
const st=same(A.tree,B.tree),sr=A.riv.filter((n,i)=>B.riv[i]===n).length/A.riv.length,sh=A.heads.filter(x=>B.heads.includes(x)).length/A.heads.length;
T(st>=.94&&Object.keys(A.tree).length>8000,"the people of the organisations are the same in both ("+(st*100).toFixed(1)+" % of "+Object.keys(A.tree).length+", name, gender and age)");
T(sr>=.95&&sh>=.97,"the street bosses ("+(sr*100).toFixed(1)+" %) and the leaders with their seats ("+(sh*100).toFixed(1)+" % of "+A.heads.length+")");
const lk=A.look.filter(x=>B.look.some(y=>y.split("|")[0]===x.split("|")[0])),fc=A.face.filter(x=>B.face.some(y=>y.split("|")[0]===x.split("|")[0]));
T(lk.length>=4&&lk.every(x=>B.look.includes(x))&&fc.every(x=>B.face.includes(x)),"a named person's height, skin, hair, beard and age are the same in both ("+lk.length+" people) "+lk.filter(x=>!B.look.includes(x)).map(x=>x+" <> "+B.look.find(y=>y.split("|")[0]===x.split("|")[0])).join(" || "));
await p1.evaluate(()=>{save();});await p1.reload();await p1.waitForFunction(()=>typeof G!=='undefined'&&G);await p1.waitForTimeout(1000);const A2=await p1.evaluate(snap);
T(A2.fix===1&&same(A.tree,A2.tree)===1&&A2.riv.join()===A.riv.join()&&A2.look.join()===A.look.join(),"a save and a reload keep everyone");
await p2.evaluate(()=>{delete G.v186;save();});await p2.reload();await p2.waitForFunction(()=>typeof G!=='undefined'&&G);await p2.waitForTimeout(1000);const O=await p2.evaluate(snap);
T(O.fix===0&&O.seed===B.seed,"a save from before v186 is marked as such");
T(same(B.tree,O.tree)<.2&&O.riv.filter((n,i)=>B.riv[i]===n).length/O.riv.length<.4,"… and has the people of its own seed, not the fixed ones ("+(same(B.tree,O.tree)*100).toFixed(1)+" % equal by chance)");
await p2.evaluate(()=>{for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}document.querySelector('#modal').classList.remove('on');save();});await p2.reload();await p2.waitForFunction(()=>typeof G!=='undefined'&&G);await p2.waitForTimeout(1000);const O2=await p2.evaluate(snap);
T(O2.fix===0&&same(O.tree,O2.tree)>=.995&&O2.riv.join()===O.riv.join()&&O2.look[0].slice(0,60)===O.look[0].slice(0,60),"… and keeps them over three days and another reload ("+(same(O.tree,O2.tree)*100).toFixed(2)+" %)");
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v186: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
