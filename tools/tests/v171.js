// v171 (Session 101): a big game stays fast — the same results, cheaper. Each in-place change is checked against its old form, rebuilt in the page from
// the function's own source with the old line put back, on the same data:
// 1. frac: the same number as rng(args.join("|"))() for 100,000 mixed argument lists (numbers, text, accents, null, undefined, lists, booleans, objects).
// 2. ages162: every official's age equals a fresh build of the table; a seat filled by seat34 counts again (SEATV171), a new seat table too.
// 3. sus42: the same links in the same order (duplicates injected); 4. the pairing sort: the same order on the Registry's real groups.
// 5. tkCands143: the same candidates when men of ours already stand in the file. 6. sim30 pauses after each day.
// 7. a story pop-up's previews take their snapshot when they run (one taken at the poster put a day that passed back). No state; the map window; no errors.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.flags_qn=1;
	window.old171=(fn,newPart,oldPart)=>{const s=fn.toString();if(!s.includes(newPart))return null;return (0,eval)("("+s.replace(newPart,oldPart)+")");};});
/* 1 */
let r=await p.evaluate(()=>{const old=function(){return rng([...arguments].join("|"))();};let x=4242;const R=()=>{x=(Math.imul(x,1103515245)+12345)>>>0;return x/4294967296;};
	const v=()=>{const k=Math.floor(R()*10);return k===0?undefined:k===1?null:k===2?Math.floor(R()*1e6):k===3?R()*100-50:k===4?"Señor Ñúñez "+Math.floor(R()*99):k===5?[1,"a",null,[2,3]]:k===6?R()<.5:k===7?"":k===8?{a:1}:"c"+Math.floor(R()*9999);};
	let n=0,diff=0;for(let i=0;i<100000;i++){const a=[];const m=Math.floor(R()*6);for(let j=0;j<m;j++)a.push(v());n++;if(frac(...a)!==old(...a))diff++;}
	const A=[G.seed,"t118","x"];let t=performance.now();for(let i=0;i<200000;i++)old(...A,i);const to=performance.now()-t;t=performance.now();for(let i=0;i<200000;i++)frac(...A,i);const tn=performance.now()-t;
	return {n,diff,fast:to/Math.max(1,tn)};});
T(r.diff===0,"frac: the same number as before for "+r.n+" mixed argument lists ("+r.fast.toFixed(1)+"× faster)");
/* 2 */
r=await p.evaluate(()=>{const g=W2.bribes.filter(b=>b.g162),fresh=()=>{AG162.k="#";AG162.s=null;return ages162();};
	const names=g.map(b=>b.n),A1=names.map(n=>age44(n)),F=fresh(),A2=names.map(n=>age44(n));let same=A1.every((a,i)=>a===A2[i]);
	const map1=ages162();const sv=self.SEATV171||0,id=W2.bribes.find(b=>!G.v34.seat[b.id]&&b.kind!=="police")||W2.bribes[0];let ran=0;try{seat34(id.id);ran=1;}catch(e){try{seat34(id);ran=1;}catch(e2){}}
	const bumped=(self.SEATV171||0)>sv,re=ages162()!==map1||AG162.c===Object.keys(G.v34.seat).length;
	const S0=G.v34.seat;G.v34.seat=Object.assign({},S0);G.v34.seat["x171"]={n:"Test Person"};const c0=AG162.c;ages162();const newTab=AG162.c===c0+1||AG162.c===Object.keys(G.v34.seat).length;G.v34.seat=S0;ages162();
	return {n:names.length,same,bumped,ran,re,newTab,size:F.size};});
T(r.n>0&&r.same,"ages162: "+r.n+" officials' ages equal a fresh build of the table");
T(r.bumped&&r.re&&r.newTab,"  a seat filled by seat34 (SEATV171) and a new seat table both make it count the seats again");
/* 3 */
r=await p.evaluate(()=>{/* the wraps of v354 and v357 stand over it now: the body itself is read from the page */const src=[...document.scripts].map(s=>s.textContent).find(s=>s.includes("function sus42(c){")),at=src.indexOf("function sus42(c){"),body=src.slice(at,src.indexOf("\nfunction ",at+5)),base=(0,eval)("("+body+")"),oldF=old171(base,"S.forEach(s=>{const m={};s.lk=s.lk.filter(x=>{const q=m[x.t]||(m[x.t]=new Set());if(q.has(x.r))return false;q.add(x.r);return true;});});","S.forEach(s=>s.lk=s.lk.filter((x,i,a)=>a.findIndex(y=>y.t===x.t&&y.r===x.r)===i));");
	if(!oldF)return {src:0};const c=case17Add("drug","a bag",5,"holly",{title:"Links"});for(let i=0;i<30;i++)c.ev.push({id:"e171"+i,txt:"x",w:3,known:1,d:Math.floor(G.t),st:"open"});
	const a=JSON.parse(JSON.stringify(c)),bb=JSON.parse(JSON.stringify(c));const Sa=base(a),Sb=oldF(bb);
	Sa.forEach((s,i)=>{s.lk.push(...s.lk.slice(0,5),{t:"e",r:1},{t:"e",r:"1"});Sb[i].lk.push(...Sb[i].lk.slice(0,5),{t:"e",r:1},{t:"e",r:"1"});});const A=JSON.stringify(base(a)),B=JSON.stringify(oldF(bb));
	return {src:1,same:A===B,n:Sa.reduce((s,x)=>s+x.lk.length,0)};});
T(r.src&&r.same,"sus42: the same links in the same order as the old search ("+r.n+" links, duplicates and 1 / \"1\" injected)");
/* 4 */
r=await p.evaluate(()=>{const R=reg118();let groups=0,same=0,n=0;for(const mode of ["w","p","wp"]){let M;try{M=gx157(R,mode);}catch(e){continue;}if(!M)continue;let k=0;for(const [key,g] of M){if(g.L.length<3)continue;const pk=key+"|7";
	const A=g.L.map(x=>[h118(pk+"|"+x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),B=g.L.slice().sort((a,b)=>h118(pk+"|"+a)-h118(pk+"|"+b));groups++;n+=A.length;if(A.join("\u0001")===B.join("\u0001"))same++;if(++k>=40)break;}}
	return {groups,same,n};});
T(r.groups>0&&r.same===r.groups,"the pairing sort: the same order as before in "+r.groups+" groups of the Registry ("+r.n+" people)");
/* 5 */
r=await p.evaluate(()=>{v130Fix().mig=1;const oldF=old171(tkCands143,"/* v171 (in place): the crew already in the file, read once (was a search of the file for every man) */const inC=new Set();c.ppl.forEach(id=>{const q=per(id);if(q&&q.crew!=null)inC.add(q.crew);});G.crew.forEach(n=>{if(n===\"Luis Virelli\"||(G.fam22&&G.fam22.p&&G.fam22.p[n])||no.includes(crewStatus(n))||inC.has(n))return;","G.crew.forEach(n=>{if(n===\"Luis Virelli\"||(G.fam22&&G.fam22.p&&G.fam22.p[n])||no.includes(crewStatus(n))||c.ppl.some(id=>(per(id)||{}).crew===n))return;");
	if(!oldF)return {src:0};const R=reg118();const N=R.rows.filter(x=>R.ix.get(x.n)===x&&x.city==="Los Angeles"&&!x.minor&&!x.dead&&["loc","stay"].includes(x.src)&&!G.crew.includes(x.n)).map(x=>x.n).slice(0,12);
	G.recruits=G.recruits||{};N.forEach(n=>{G.crew.push(n);G.recruits[n]=G.recruits[n]||{loy:50};G.crewState[n]={st:"idle",until:0};});
	const c=case17Add("robbery","a test job",5,"holly",{title:"Talkers"});c.team=N.slice(0,8);const C=C17();N.slice(0,3).forEach((n,i)=>{const id="p171"+i;C.ppl[id]={id,case:c.id,role:"rat",st:"free",crew:n,w:4};c.ppl.push(id);});
	const A=JSON.stringify(tkCands143(c)),B=JSON.stringify(oldF(c));const L=JSON.parse(A);return {src:1,same:A===B,n:L.length,out:!L.some(x=>N.slice(0,3).includes(x.n))};});
T(r.src&&r.same&&r.n>0&&r.out,"tkCands143: the same "+r.n+" candidates as the old search; men already in the file stay out");
/* 6 */
const sim=fs.readFileSync(path.join(__dirname,'sim30.js'),'utf8'),mem=fs.readFileSync(path.join(__dirname,'mem171.js'),'utf8');
T(/await new Promise\(r=>setTimeout\(r,0\)\);\}/.test(sim)&&/const ms=sum\/days/.test(sim)&&/const ms=sum\/days/.test(mem),"sim30 and mem171 pause after each day and count only the days' own time");
/* 7: a story pop-up's previews never put back a day that passed */
r=await p.evaluate(async()=>{const t0=Math.floor(G.t);popup({id:"t171",title:"A test night",when:"now",text:["Two ways."],choices:[{k:"safe",tag:"A",t:"The quiet way",d:"Nothing",fx:()=>{G.c171=(G.c171||0)+1;}},{k:"risky",tag:"B",t:"The loud way",d:"Something",fx:()=>{G.c171=(G.c171||0)+10;}}]});
	const built=!!document.querySelector("#modal .rw112");$("#modal").classList.remove("on");G.t+=1;G.m171=1;/* the clock moves on before the previews run (no day's events: those open the next story) */
	await new Promise(r=>setTimeout(r,600));const chips=[...document.querySelectorAll("#modal .rw112")].map(x=>x.textContent.trim().slice(0,30));
	const o={built,t:Math.floor(G.t)-t0,m:G.m171,c:G.c171,read:chips.length===2&&chips.every(x=>!/reading what it gives/.test(x))};delete G.m171;document.querySelector("#modal").innerHTML="";return o;});
T(r.built&&r.read&&r.t===1&&r.m===1&&r.c===undefined,"a story pop-up's previews run on the game of their moment: a day that passed and a change made after the poster stay (the old snapshot put them back), the live game takes no choice");
/* the game still runs: a month with the clock, then an old save */
r=await p.evaluate(()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;let e=0;try{while(Math.floor(G.t)<d){G.t+=1;dayTick(Math.floor(G.t));}}catch(x){e=x.message;}
	const s=JSON.parse(JSON.stringify(G));G=s;try{upgrade(G);}catch(x){}let e2=0;try{G.t+=1;dayTick(Math.floor(G.t));}catch(x){e2=x.message;}return {e,e2,st:!G.v171};});
T(!r.e&&!r.e2&&r.st,"a month to the 1st and a reloaded save run without errors; v171 keeps no state");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(1500);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(500);
T(merr.length===0,"  the map window opens without errors");
T(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
