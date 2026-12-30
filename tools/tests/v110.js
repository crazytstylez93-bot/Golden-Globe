/* v110 (Session 54): the person page tightened (the picture larger, the spouse under it, the rail full height), a gold SOCIAL button,
   Close shuts every stacked card at once (◀ BACK in the banner steps one back), ◀ ▶ walk through the people opened before,
   and the family tree's boxes wear their job's colour with the job at the bottom. Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);const path=require('path');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
for(let i=0;i<4;i++){const c=await p.$('#modal .ch');if(c)await c.click().catch(()=>{});await p.waitForTimeout(250);}
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};const m=$("#modal");m.classList.remove("on");m.innerHTML="";});
let r=await p.evaluate(()=>BUILD_ID);T(/^v1(1\d|[2-9]\d)|^v[2-9]\d\d/.test(r),"BUILD_ID "+r);
const shut=()=>p.evaluate(()=>{STK32.length=0;const m=$("#modal");m.classList.remove("on");m.innerHTML="";});
/* 1. the person page */
const fam=await p.evaluate(()=>Object.values(G.fam22.p).filter(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli").map(x=>x.n));
await p.evaluate(()=>prof24("Luis Virelli"));await p.waitForTimeout(700);
r=await p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);return e?e.getBoundingClientRect():null;},pop=q("#modal .pop.pf49"),pic=q(".pf49 .c1-49>.pic40"),sp=q(".pf49 .c1-49>.c2-49"),rail=q(".pf49 .b2-49"),so=q(".pf49 .b2-49>.so110"),fm=q(".pf49 .fm49"),sk=q(".pf49 .c3-49");
	return {v:!!document.querySelector("#modal .pop.v110"),pop:pop&&[pop.top,pop.bottom,pop.width],pic:pic&&[pic.width,pic.height],under:!!(pic&&sp&&sp.top>=pic.bottom-1&&Math.abs(sp.left-pic.left)<2),
		rail:rail&&[rail.top,rail.bottom,fm&&fm.bottom,sk&&sk.top],so:so&&[so.top,so.height],first:document.querySelector(".pf49 .b2-49>.bt49")===document.querySelector(".so110"),vh:innerHeight,
		anim:getComputedStyle(document.querySelector(".so110")).animationName,col:getComputedStyle(document.querySelector(".so110")).borderTopColor};});
T(r.v,"the person page carries v110");T(r.pop&&r.pop[0]>=0&&r.pop[1]<=r.vh,"the person page fits the view ("+(r.pop||[]).map(Math.round).join(", ")+")");
T(r.pic&&r.pic[0]>=480&&r.pic[1]>=560,"the picture is larger ("+(r.pic||[]).map(Math.round).join("×")+"; was 330 wide)");
T(r.under,"the spouse sits under the picture");T(r.rail&&Math.abs(r.rail[0]-r.rail[3])<3&&Math.abs(r.rail[1]-r.rail[2])<3,"the rail runs the full height, from the skills to the family panel's bottom");
T(r.first&&r.so&&r.so[1]>=100,"SOCIAL is the first and largest button on the right ("+(r.so?Math.round(r.so[1]):0)+" px)");T(/gold110/.test(r.anim)&&/226, 194, 113|230, 201, 138/.test(r.col)/* v305: the gold line of the metal buttons */,"SOCIAL is gold and moves ("+r.anim+")");
await p.screenshot({path:'shots/v110_luis.png'});
const who=fam[0];await shut();await p.evaluate(n=>prof24(n),who);await p.waitForTimeout(600);
r=await p.evaluate(()=>(document.querySelector(".so110 small")||{}).textContent||"");T(/\d+ of \d+ open now/.test(r),"SOCIAL counts the actions open now ("+r+")");
await p.click(".so110");await p.waitForTimeout(250);r=await p.evaluate(()=>{const pop=document.querySelector("#modal .pop.pf49");return {o:pop.dataset.o49,t:(document.querySelector("#ot49")||{}).textContent,n:pop.querySelectorAll("#ob49 .sa40").length};});
T(r.o==="soc"&&r.n>0,"a click on SOCIAL opens the social actions ("+r.n+" in "+r.t+")");
await p.screenshot({path:'shots/v110_social.png'});await p.keyboard.press("Escape");await p.waitForTimeout(150);
r=await p.evaluate(()=>!!document.querySelector("#modal.on .pop.pf49")&&!document.querySelector("#modal .pop.pf49").dataset.o49);T(r,"Esc closes the panel, the page stays");
/* 2. Close shuts every card at once; ◀ BACK steps one */
await shut();await p.evaluate(()=>{H75.L=[];H75.i=-1;FRESH75=true;});
await p.evaluate(n=>prof24(n),fam[0]);await p.waitForTimeout(400);await p.evaluate(n=>prof24(n),fam[1]);await p.waitForTimeout(400);await p.evaluate(n=>prof24(n),fam[2]);await p.waitForTimeout(400);
r=await p.evaluate(()=>({k:STK32.length,b:!!document.querySelector("#modal .bk32 .bb110"),t:(document.querySelector("#modal .bk32")||{}).textContent||""}));
T(r.k===2&&r.b,"three people opened one from the other: two cards under the top one, the banner has ◀ BACK ("+r.t.trim()+")");
await p.click("#modal .bk32 .bb110");await p.waitForTimeout(300);r=await p.evaluate(()=>({on:$("#modal").classList.contains("on"),who:who32(),k:STK32.length}));
T(r.on&&r.who==="p:"+fam[1]&&r.k===1,"◀ BACK returns to the card before ("+r.who+", "+r.k+" under it)");
await p.evaluate(n=>prof24(n),fam[2]);await p.waitForTimeout(400);
const cl=await p.$("#modal #alClose")||await p.$("#modal .x62");await cl.click();
await p.waitForTimeout(300);r=await p.evaluate(()=>({on:$("#modal").classList.contains("on"),k:STK32.length}));T(!r.on&&r.k===0,"Close shuts every card at once (none left: "+r.k+")");
/* the building file on top of a person: Close shuts both */
r=await p.evaluate(n=>{prof24(n);const o=G.own.find(x=>x.id);if(!o)return null;bf39b(o.id);return {k:STK32.length,top:who32()};},fam[3]);await p.waitForTimeout(300);
if(r){const x=await p.$("#modal #alClose")||await p.$("#modal .x62");await x.click();await p.waitForTimeout(300);
	const s=await p.evaluate(()=>({on:$("#modal").classList.contains("on"),k:STK32.length}));T(r.k>=1&&!s.on&&s.k===0,"a building file over a person page: Close shuts both");}
r={};r.code=await p.evaluate(async()=>{const a=Object.keys(G.fam22.p)[1],b=Object.keys(G.fam22.p)[2];prof24(a);prof24(b);$("#modal #alClose").click();await new Promise(r=>setTimeout(r,200));const o={on:$("#modal").classList.contains("on"),who:who32()};STK32.length=0;$("#modal").classList.remove("on");return o;});
T(r.code.on&&/^p:/.test(r.code.who),"code that clicks Close (📂 What we hold on them) still steps one card back ("+r.code.who+")");
/* the history survives Close */
await p.evaluate(n=>prof24(n),fam[4]);await p.waitForTimeout(500);
r=await p.evaluate(()=>({L:H75.L.slice(),i:H75.i,dis:document.querySelector('#modal [data-h75="-1"]').disabled,tip:document.querySelector('#modal [data-h75="-1"]').title}));
T(!r.dis&&r.L.length>=4,"◀ after Close still knows the people opened before ("+r.L.length+": "+r.tip+")");
await p.click('#modal [data-h75="-1"]');await p.waitForTimeout(400);r=await p.evaluate(()=>(document.querySelector("#modal .pop.pf49")||{}).dataset.n40);
const prev=await p.evaluate(()=>H75.L[H75.i]);T(r&&r===prev&&r!==fam[4],"◀ goes back to the person opened before ("+r+")");
await p.click('#modal [data-h75="1"]');await p.waitForTimeout(400);r=await p.evaluate(()=>(document.querySelector("#modal .pop.pf49")||{}).dataset.n40);T(r===fam[4],"▶ comes forward again ("+r+")");
r=await p.evaluate(()=>{for(let i=0;i<80;i++)hist75("Nobody "+i);return H75.L.length;});T(r<=60,"the history keeps the last 60 ("+r+")");
await shut();
/* 3. the family tree */
await p.evaluate(()=>manage("crew","Family"));await p.waitForTimeout(900);
r=await p.evaluate(()=>{const C=[...document.querySelectorAll("#v-crew .pc22")];const one=c=>({n:c.dataset.fam22,k:(c.className.match(/jb110 (\w)/)||[])[1],t:(c.querySelector(".jl110")||{}).textContent||"",bc:getComputedStyle(c).borderTopColor,last:c.lastElementChild&&c.lastElementChild.classList.contains("jl110")});
	const A=C.map(one),P=G.fam22.p;return {n:C.length,all:A.filter(x=>P[x.n]&&P[x.n].dd==null).every(x=>x.k&&x.t&&x.last),luis:A.find(x=>x.n==="Luis Virelli"),
		job:A.filter(x=>P[x.n]&&job106(x.n)&&x.n!=="Luis Virelli"),none:A.filter(x=>P[x.n]&&P[x.n].dd==null&&adult22(P[x.n])&&!job106(x.n)&&x.n!=="Luis Virelli"),kid:A.filter(x=>P[x.n]&&P[x.n].dd==null&&!adult22(P[x.n]))};});
T(r.n>=10&&r.all,"every living box in the tree has a job strip at its bottom ("+r.n+")");
T(r.luis&&r.luis.k==="c"&&/The Don/.test(r.luis.t)&&/210, 58, 58/.test(r.luis.bc),"Luis: red, The Don");
const col={c:"210, 58, 58",b:"154, 90, 216",h:"61, 138, 216",n:"107, 90, 68"};
T(r.job.length&&r.job.every(x=>x.bc.includes(col[x.k])&&x.t.length>2),"a box with a job wears its colour and names the job ("+r.job.map(x=>x.k+": "+x.t.trim()).slice(0,3).join(" · ")+")");
T(r.none.length&&r.none.every(x=>x.k==="n"&&/No job yet/.test(x.t)&&x.bc.includes(col.n)),"an adult without a job: grey, No job yet ("+r.none.length+")");
T(!r.kid.length||r.kid.every(x=>x.k==="n"&&/Too young/.test(x.t)),"a child: Too young for a job (Family Firewall; "+r.kid.length+")");
await p.screenshot({path:'shots/v110_tree.png'});
r=await p.evaluate(()=>{const hh=G.v44&&G.v44.hh?Object.keys(G.v44.hh)[0]:null;const a=hh?hhTree44(hh):"";return {hh:!hh||/jb110/.test(a)&&/jl110/.test(a)};});
T(r.hh,"a household's tree has the job colours and strips");
await p.evaluate(()=>ptree75("Luis Virelli"));await p.waitForTimeout(400);r=await p.evaluate(()=>{const B=[...document.querySelectorAll("#modal .pt75 button.pc75:not(.dead)")]/* v321: the dead have a skull, no job */;return {n:B.length,j:B.filter(b=>b.classList.contains("jb110")&&b.querySelector(".jl110")).length};});
T(r.n>=3&&r.j===r.n,"the personal tree (FAMILY TREE on the person page): every box shows its job ("+r.j+" of "+r.n+")");
await p.screenshot({path:'shots/v110_ptree.png'});await shut();
/* 4. the map window */
const mw=ctx.waitForEvent('page');await p.evaluate(()=>openMapWindow());const m=await mw;const merr=[];m.on('pageerror',e=>merr.push(e.message));await m.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:15000}).catch(()=>{});await m.waitForTimeout(4000);
r=await m.evaluate(()=>{try{prof24("Luis Virelli");return !!document.querySelector("#modal.on");}catch(e){return "ERR "+e.message;}});T(r===true&&!merr.length,"the map window opens a person"+(merr.length?": "+merr[0]:""));await m.close();
/* 5. an old save */
r=await p.evaluate(()=>{try{const o=JSON.parse(JSON.stringify(G));o.build="v109 (2026-12-08)";return !!upgrade(o);}catch(e){return "ERR "+e.message;}});T(r===true,"an old save upgrades");
T(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
