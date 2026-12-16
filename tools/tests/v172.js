// v172 (Session 102): a big game stays fast, part two — the same answers, cheaper. Each cut is checked against the old way on the same data:
// 1. tagTxt118 remembers its answer: the same tag as the old search for every job text in the game (and odd arguments pass straight through).
// 2. cityOfScope118 remembers a scope's city: the same city for every scope; an empty answer is asked again.
// 3. seat140 reads an index while turnWho142 runs: the same seat for every name, with names in corner crews, on staff and guard posts, as founders of
//    hidden holdings and heads / managers of branches — twice over, so "the first one" counts — and with a list the index cannot read.
// 4. turnWho142: the same person for every open file as the old body (rebuilt from its own source), with men of ours in the files.
// 5. ori109 reads an index of the three lists while relatives are made: the same origin for every name, a name standing twice included.
// 6. the Registry built with v172 off and on: the same rows, names, tag lists, relatives and genders. No state; a few days; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.flags_qn=1;storyShow=function(){};
	for(let i=0;i<20;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}});
/* 1 */
let r=await p.evaluate(()=>{const texts=new Set();W2.bribes.forEach(b=>texts.add(b.t));CONTACTS.forEach(c=>texts.add(c[3]+" "+c[4]));reg118().rows.forEach(x=>{if(x.ref&&x.ref.job)texts.add(x.ref.job);});
	["","Customs officer","PRISON WARDEN","señor juez","a fed agent","x"].forEach(t=>texts.add(t));const L=[...texts];let diff=0,n=0;
	const ask=on=>{V172.on=on;const o=[];L.forEach(t=>["recruit","family","",undefined].forEach(d=>o.push(tagTxt118(t,d))));o.push(tagTxt118(null,"shop"),tagTxt118(undefined),tagTxt118(5,"x"),tagTxt118("Driver",7));V172.on=1;return o;};
	const A=ask(0),B=ask(1),C=ask(1);A.forEach((v,i)=>{n++;if(v!==B[i]||v!==C[i])diff++;});return {n,diff,texts:L.length};});
T(r.diff===0&&r.n>1000,"tagTxt118: the same tag as the old search for "+r.n+" asks ("+r.texts+" job texts × 4 defaults, odd arguments too), asked twice");
/* 2 */
r=await p.evaluate(()=>{const S=[...new Set(W2.bribes.map(b=>b.scope))].concat(["d:zz172","c:Nowhere","y:Italy","n:usa","d:","",":"]);const ask=on=>{V172.on=on;const o=S.map(s=>cityOfScope118(s));o.push(cityOfScope118(null),cityOfScope118(undefined));V172.on=1;return o;};
	const A=ask(0),B=ask(1),C=ask(1);return {n:A.length,same:A.every((v,i)=>v===B[i]&&v===C[i]),empty:cityOfScope118("q:zz172")===""&&cityOfScope118("q:zz172")===""};});
T(r.same&&r.empty,"cityOfScope118: the same city for "+r.n+" scopes, asked twice (an unknown district falls back as before); a scope with no city stays empty");
/* 3 + 4: our people on every kind of post, twice over, and in the files */
r=await p.evaluate(()=>{v130Fix().mig=1;const add=[];for(let i=0;i<40;i++){const n="Tess Vance"+String.fromCharCode(65+i%26)+i;G.crew.push(n);add.push(n);}
	const own=(G.own||[]).slice(0,6).map(o=>o.id);G.staff=G.staff||{};G.v87=G.v87||{};G.v87.gd=G.v87.gd||{};G.v35=G.v35||{};G.v35.hd=G.v35.hd||{};G.v35.br=G.v35.br||{};G.sc24=G.sc24||{};G.sc24.crews=G.sc24.crews||[];
	const sv={staff:JSON.stringify(G.staff),gd:JSON.stringify(G.v87.gd),hd:JSON.stringify(G.v35.hd),br:JSON.stringify(G.v35.br),crews:JSON.stringify(G.sc24.crews)};
	own.forEach((id,i)=>{G.staff[id]=(G.staff[id]||[]).concat([add[i],add[i+1],add[20]]);G.v87.gd[id]={w:[add[6+i],add[7+i],add[21]]};});
	G.v35.hd.h172a={f:[add[12],add[22]]};G.v35.hd.h172b={f:[add[22]]};G.v35.hd.h172c=null;G.v35.br.b172a={head:add[13],mgr:add[23]};G.v35.br.b172b={head:add[23],mgr:add[13]};
	G.sc24.crews.push({id:"cr172a",hustler:add[14],dealers:[add[15],add[24]],lookout:add[16],trap:own[0]||"",dist:"holly"},{id:"cr172b",hustler:add[24],dealers:[add[14]],lookout:"",trap:"",dist:"sla"});
	const names=[...new Set([...G.crew,...W2.bribes.slice(0,200).map(x=>x.n),"Nobody At All"])];
	const look=()=>names.map(n=>JSON.stringify(seat140(n)));const cmp=()=>{const A=look();self.IX172=ix172();const B=look();self.IX172=null;return {n:A.length,same:A.every((v,i)=>v===B[i])};};
	const a=cmp();G.staff.x172="not a list";G.v87.gd.x172=null;const b2=cmp();delete G.staff.x172;delete G.v87.gd.x172;
	/* files with our men in them */
	const files=[];["holly","sla","ktown"].forEach((d,i)=>{const c=case17Add("drug","a bag "+i,6,d,{title:"File "+i,arrested:[add[30+i]]});c.stage=2;c.team=[add[31+i]];files.push(c);});
	const oldTW=(0,eval)("("+turnWho142.toString().replace(/const ix0=self\.IX172;/,"").replace(/\/\*[^*]*\*\/let inC=null;self\.IX172=[^;]*;/,"").replace(/if\(!inC\)\{inC=new Set\(\);c\.ppl\.forEach\(id=>\{const q=per\(id\);if\(q&&q\.crew!=null\)inC\.add\(q\.crew\);\}\);\}if\(inC\.has\(n\)\)return;/,"").replace("(G.fam22&&G.fam22.p&&G.fam22.p[n]))return;","(G.fam22&&G.fam22.p&&G.fam22.p[n])||c.ppl.some(id=>(per(id)||{}).crew===n))return;").replace("finally{self.IX172=ix0;}","")+")");
	const oldOk=!/IX172|inC/.test(oldTW.toString())&&oldTW.toString().includes("c.ppl.some(");const C=openCases();const W0=C.map(c=>oldTW(c)),W1=C.map(c=>turnWho142(c));
	const res={a,b2,oldOk,cases:C.length,inFiles:files.reduce((s,c)=>s+c.ppl.length,0),tw:W0.every((v,i)=>v===W1[i]),found:W1.filter(Boolean).length,left:self.IX172==null};
	G.staff=JSON.parse(sv.staff);G.v87.gd=JSON.parse(sv.gd);G.v35.hd=JSON.parse(sv.hd);G.v35.br=JSON.parse(sv.br);G.sc24.crews=JSON.parse(sv.crews);return res;});
T(r.a.same&&r.a.n>200,"seat140 with the index: the same seat for "+r.a.n+" names (crew, staff, guards, founders, branch heads and managers, each post held twice)");
T(r.b2.same,"  a staff list that is not a list and an empty guard post: searched as before, the same seats");
T(r.oldOk&&r.tw&&r.cases>=3&&r.inFiles>0&&r.left,"turnWho142: the same person as the old body for all "+r.cases+" open files ("+r.found+" with a name; our men stand in them), and the index is closed after");
/* 5 */
r=await p.evaluate(()=>{const names=[...sp46().map(x=>x.n),...allPros41().map(x=>x.n),...lawyers42().map(x=>x.n),...G.crew.slice(0,50),"Nobody At All"];
	const ask=on=>{self.OX172=on?{}:null;const o=names.map(n=>ori109(n));self.OX172=null;return o;};const A=ask(0),B=ask(1);
	/* a name that stands twice, the second with another origin: the first one counts */
	const S0=sp46,L=sp46().slice(),dup=Object.assign({},L[0],{from:"Tokyo, Japan"}),d2=Object.assign({},L[1],{n:L[0].n,from:"Lagos, Nigeria"});const X=[d2,...L,dup];sp46=()=>X;
	let dupSame=false;try{const a=ask(0),b2=ask(1);dupSame=a.every((v,i)=>v===b2[i]);}finally{sp46=S0;}
	return {n:names.length,same:A.every((v,i)=>v===B[i]),dupSame,some:A.filter(Boolean).length};});
T(r.same&&r.dupSame&&r.n>50,"ori109 with the index: the same origin for "+r.n+" names ("+r.some+" from the lists), and the first of a name that stands twice");
/* 6 */
r=await p.evaluate(()=>{const sig=R=>{const rows=R.rows.map(r=>{const o={};for(const k of Object.keys(r)){const v=r[k];o[k]=k==="ref"?(v&&typeof v==="object"?JSON.stringify(Object.keys(v).filter(j=>v[j]==null||typeof v[j]!=="object").map(j=>[j,v[j]])):v):v;}return JSON.stringify(o);});
		const ri=new Map(R.rows.map((r,i)=>[r,i]));return rows.join("\n")+"#"+[...R.ix].map(([k,v])=>k+"→"+ri.get(v)).join("\n")+"#"+[...R.byTag].map(([k,L])=>k+":"+L.map(x=>ri.get(x)).join(",")).join("\n")+"#"+(R.k121?[...R.k121].map(([k,L])=>k+":"+JSON.stringify(L)).join("\n"):"")+"#"+[...LG129].map(([k,v])=>k+v).join("|");};
	const build=on=>{V172.on=on;RG118=null;const t=performance.now();const R=reg118();const ms=performance.now()-t;V172.on=1;return {s:sig(R),ms,n:R.rows.length,kin:R.rows.filter(x=>x.src==="kin").length};};
	const A=build(0),B=build(1),C=build(1),D=build(0);return {same:A.s===B.s&&A.s===C.s&&A.s===D.s,n:A.n,kin:A.kin,off:Math.round((A.ms+D.ms)/2),on:Math.round((B.ms+C.ms)/2)};});
T(r.same&&r.n>1000&&r.kin>0,"the Registry with v172 off and on: the same "+r.n+" rows ("+r.kin+" relatives), names, tag lists, ties and genders ("+r.off+" → "+r.on+" ms)");
/* no state, days, no errors */
r=await p.evaluate(()=>{for(let i=0;i<12;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}return {st:Object.keys(G).filter(k=>/172/.test(k)),ix:self.IX172==null&&self.OX172==null};});
T(!r.st.length&&r.ix,"nothing stored in the save; the indexes are closed after their work; 12 more days run");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
