/* v85 (Session 37): project types and the board of twelve, people who fit, the faster cook, job props on portraits,
   hand-written backgrounds for rival street people, cash runs as map lines, the old save, the map window. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(600);};
await open(p);
const shot=n=>p.screenshot({path:'shots/v85_'+n+'.png'});
/* 1. the type grid opens first */
r=await p.evaluate(()=>{manage("ops","Open Projects");const v=$("#v-ops"),T=[...v.querySelectorAll(".tb85")];const g=v.querySelector(".tg85").getBoundingClientRect();
	return {n:T.length,ifs:T.every(t=>t.querySelector(".if84")&&t.querySelector(".tn85 .b")&&t.querySelector(".tn85 .l")&&t.querySelector(".tz85")&&/\$/.test(t.querySelector(".tm85").textContent)),
		cut:T.some(t=>{const a=t.getBoundingClientRect();return a.bottom>g.bottom+2||t.scrollHeight>t.clientHeight+2;}),kinds:PKIND.length,per:TYPE85.map(t=>kinds85(t.k).length),sec:G.ui.sec26["ops|"+G.ui.sub.ops]/* Open Projects sits under Business since v103 */,tut:/sixteen project TYPES/.test(TUTOR["ops|Open Projects"])};});
ok(r.sec==="Open Projects"&&r.n===16&&r.ifs,"Open Projects opens on 16 type boxes, each with on the board / ours / locked, budget, sizes and an ⓘ");
ok(!r.cut,"every box fits its cell and the grid fits the view");
ok(r.kinds>=200&&r.per.every(n=>n>=10),"many sub-types: "+r.kinds+" kinds, at least 10 per type ("+r.per.join(",")+")");ok(r.tut,"the tutorial explains types and the board");
await shot("grid");
/* 2. the board: start with six, at most twelve, at most two new a quarter, REMOVE makes room */
r=await p.evaluate(()=>{const V=v85Fix(G),B=board85();return {n:B.length,q:V.q,ids:B.map(x=>x.p.id),locked:locked85().length,all:prjAll().length,types:new Set(B.map(x=>type85(x.p))).size};});
ok(r.n===6&&r.q,"a new game starts with "+r.n+" projects on the board ("+r.types+" types)");
ok(r.locked>100,"most projects are locked: "+r.locked+" in places not open yet");
r=await p.evaluate(()=>{const out=[];let last=v85Fix(G).b.length;for(let i=0;i<800;i++){G.t+=1;const d=Math.floor(G.t);quarter85(d);clean85();const n=v85Fix(G).b.length;const D=dateOf(d);if(D.d===1&&D.m%3===0)out.push({d,n,add:0});last=n;}
	return {max:Math.max(...out.map(x=>x.n)),qs:out.length,log:v85Fix(G).log.filter(l=>/^New on the board/.test(l.t)).map(l=>l.t.split(" · ").length)};});
ok(r.max<=12&&r.log.length>0&&r.log.every(n=>n<=2),"over "+r.qs+" quarters the board never passes 12 ("+r.max+") and each quarter adds at most two ("+r.log.join(",")+")");
r=await p.evaluate(()=>{const V=v85Fix(G);let B=board85();const before=B.length,id=B[0].p.id;remove85(id);const after=board85().length;const back=board85().some(x=>x.p.id===id);
	/* fill to the cap at a quarter */V.b=[];V.q="x";for(let i=0;i<8;i++){const n=fill85(2);}const cap=v85Fix(G).b.length;fill85(5);return {before,after,back,gone:!!V.gone[id],cap,cap2:v85Fix(G).b.length};});
ok(r.after===r.before-1&&!r.back&&r.gone,"REMOVE takes one off the board for good and frees a place");
ok(r.cap<=12&&r.cap2<=12,"the board never holds more than twelve ("+r.cap+")");
/* 3. one type: the card, people who fit, REMOVE on the card, locked boxes */
r=await p.evaluate(()=>{G.cash+=1e9;manage("ops","Open Projects");const B=board85(),LK=locked85(),t=type85((B.find(x=>LK.some(l=>type85(l.p)===type85(x.p)))||B[0]).p);$(`#v-ops [data-t85="${t}"]`).click();const v=$("#v-ops");
	return {t,card:!!v.querySelector(".ml79 .pc59a"),bn:(v.querySelector(".ml79 .bn59a span")||{}).textContent||"",fit:!!v.querySelector(".ml79 .fp85"),rm:!!v.querySelector(".ml79 [data-rm85]"),boxes:v.querySelectorAll(".mg79 [data-mb79]").length,lk:v.querySelectorAll(".mg79 .mb79.lk").length,back:!!v.querySelector('[data-t85=""]')};});
ok(r.card&&r.bn.indexOf(TYPEN85(r.t))>=0&&r.fit&&r.rm&&r.back,"a type opens its projects: the card names the type, PEOPLE WHO FIT and REMOVE FROM THE BOARD; ◀ ALL TYPES");
function TYPEN85(t){return {res:"RESIDENTIAL",com:"COMMERCIAL",biz:"BUSINESS",ind:"INDUSTRIAL",log:"LOGISTICS",sea:"PORTS",cmn:"COMMUNITY",hea:"HEALTH",edu:"EDUCATION",gov:"GOVERNMENT",cul:"CULTURE",hos:"HOSPITALITY",gam:"GAMING",nrg:"ENERGY",trn:"TRANSPORT",agr:"AGRICULTURE"}[t];}
ok(r.boxes>1&&r.lk>0,"the boxes show the board and the locked projects of the type ("+r.boxes+" boxes, "+r.lk+" locked)");
await shot("type");
r=await p.evaluate(()=>{const v=$("#v-ops"),lb=v.querySelector(".mg79 .mb79.lk");lb.click();const c=$("#v-ops .ml79 .pc59a");return {lk:!!c.querySelector(".lk59a"),buy:!!c.querySelector("button.buy"),txt:(c.querySelector(".lk59a")||{}).textContent||""};});
ok(r.lk&&!r.buy&&/open .* to join/i.test(r.txt),"a locked project says what to open and has no BUY IN: "+r.txt.slice(0,80));
r=await p.evaluate(()=>{const B=board85(),x=B[0],d0=prjDisc(x.p).tot,t=type85(x.p);const role=FITR85[t][0];const s=W2.bribes.find(b=>b.role===role);if(!s)return {skip:1};G.payroll=G.payroll||{};G.payroll[s.id]=Math.floor(G.t);FC85.k="";const d1=prjDisc(x.p).tot,f=fit85(x.p);
	return {d0,d1,has:f.some(y=>y.n===s.n),title:x.p.org.title,org:ORG85[t]};});
ok(r.skip||(r.has&&r.d1>r.d0),"a payroll seat whose job fits the type is named and lowers the price ("+(r.d0*100).toFixed(1)+"% → "+(r.d1*100).toFixed(1)+"%)");
ok(r.skip||r.org.split(/[|;]/).includes(r.title),"the organiser's title fits the type: "+r.title);
/* 4. everything on the board, then back to the grid when the tab opens again (v81) */
r=await p.evaluate(()=>{manage("ops","Open Projects");$('#v-ops [data-t85="*"]').click();const n=$$("#v-ops .mg79 [data-mb79]").length,e=board85().length+(G.proj.stakes||[]).filter(s=>s.st!=="sold").length;showTab("map");showTab("ops");return {n,e,grid:!!$("#v-ops .tg85")||ui59a().t85===""};});
ok(r.n===r.e,"📋 Everything on the board lists the board ("+r.n+")");ok(r.grid,"opening the tab again shows the type grid");
/* 5. a stake keeps its own project */
r=await p.evaluate(()=>{const x=board85()[0];prjJoin(x.p.id,1,0);$("#modal").classList.remove("on");const st=(G.proj.stakes||[]).find(s=>s.p.id===x.p.id);if(!st)return {};const onB=onBoard85(x.p.id);const A=prjAll().find(y=>y.p.id===x.p.id);return {st:!!st,onB,same:A&&A.p===st.p};});
ok(r.st&&!r.onB&&r.same,"a bought project leaves the board (stakes never count) and stays the stake's own copy");
/* 6. the faster cook */
r=await p.evaluate(()=>{const keys=lc56Keys("meth");const o={make:"meth"};const f0=kgF83(o,3);lc56Project("meth","fast1").done=true;const f1=kgF83(o,3);lc56Project("meth","fast2").done=true;const f2=kgF83(o,3),m=kgF83(o,1);
	lc56Project("meth","fast1").done=false;lc56Project("meth","fast2").done=false;return {has:keys.includes("fast1")&&keys.includes("fast2"),last:keys[keys.length-1],f0,f1,f2,m,t:lc56Title("fast2")};});
ok(r.has&&r.last==="sig1"&&r.t==="Faster cook II","research idea 4: Faster cook I–II, the Signature drug still last");
ok(Math.abs(r.f0-1/3)<.01&&Math.abs(r.f1-.5)<.01&&Math.abs(r.f2-2/3)<.01&&Math.abs(r.m-1)<.01,"at 100% purity the kilos go ⅓ → ½ → ⅔; 50% is unchanged");
/* 7. portraits carry a prop for the job; rival street people have hand-written backgrounds */
r=await p.evaluate(()=>{const s=W2.bribes.find(b=>/judge/i.test(b.t)),c=W2.bribes.find(b=>b.role==="patrol");G.known=G.known||{};const P=W.people.find(x=>x.rank==="crown"&&HBF85[x.fac]);if(P)G.known[P.id]=1;
	return {j:job85(s.n),jf:face75(s.n).indexOf('data-j85="gavel"')>0,c:job85(c.n),kid:job85("Luis Virelli"),bg:P?bg76(P.name):"",fac:P?P.fac:""};});
ok(r.j==="gavel"&&r.jf&&r.c==="badge"&&!r.kid,"portraits get a prop for the job: a judge's gavel, a patrol officer's badge");
ok((r.bg.match(/[.!?](?=\s|$)/g)||[]).length===6&&/crown of a district/.test(r.bg),"a rival District Crown has a six-sentence hand-written background ("+r.fac+")");
/* 8. cash runs as lines on the LA map */
r=await p.evaluate(()=>{const t=(G.own||[]).find(o=>o.k==="trap");if(!t)return {skip:1};G.cv14.held[t.id]=20000;showTab("map");try{setLevel("city");}catch(e){}animate();const g=document.getElementById("gCash85");return {g:!!g,n:g?g.querySelectorAll("line.cl85").length:0};});
ok(r.skip||(r.g&&r.n>=1),"a trap house with cash waiting draws a dashed green line to where its van goes ("+(r.n||0)+")");
/* 9. old saves */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v85;const u=upgrade(o)||o;return !!(u.v85&&Array.isArray(u.v85.b));});ok(r,"an old save without v85 upgrades");
/* 10. the map window */
const [mp]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mp.on('pageerror',e=>merr.push(e.message));await mp.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:15000});await mp.waitForTimeout(1200);
ok(!merr.length,"the map window opens without errors"+(merr.length?": "+merr[0]:""));await mp.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
await b.close();})();
