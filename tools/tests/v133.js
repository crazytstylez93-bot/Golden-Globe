// v133: The Well reads the world — people with a normal job who want in stand in The Well for the seats their trade and skills suit,
// a floor a job (50, 100 for dealer / lookout / driver / scout), the seat's city first and ✈️ where it is short, a recruit offered for
// what he fits best, a signature a source, what you see is what you get after hiring, counts a job, "why he fits". Golden rules 20, 26, 27.
// Run: node v133.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const shot=async n=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});/* a clean picture: the story's card closed, the hire stamp gone */await p.evaluate(()=>{document.querySelectorAll('.x112').forEach(x=>x.click());document.querySelectorAll('.stamp').forEach(x=>x.remove());});await p.waitForTimeout(250);await p.screenshot({path:path.join(__dirname,'shots','v133_'+n+'_'+H+'.png')});}catch(e){}};
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V133!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=$("#paper");if(pp)pp.classList.remove("on");const d=$("#deal72");if(d)d.classList.remove("on");document.querySelectorAll(".st113,.pop113").forEach(x=>x.remove());});
await shut();let r;

console.log("1. The Well reads the world");
r=await p.evaluate(()=>{const t0=performance.now(),W=well133(),ms=Math.round(performance.now()-t0),o={ok:W.ok,ms,E:W.E,n:W.mem.size,bad:[],src:{}},RK=Object.keys(ROLES),crew=new Set(G.crew),y=Math.floor(G.t/365.25);
	W.mem.forEach((e,n)=>{const x=e.x,a=(x.age||30)+y;o.src[x.src]=(o.src[x.src]||0)+1;if(!ord133(x)||crew.has(n)||x.minor||x.out||a<V133.age[0]||a>V133.age[1]||!e.L.length||e.L.some(l=>!ROLES[l[0]]))o.bad.push(n);
		for(let i=1;i<Math.min(e.L.length,V133.top);i++)if(e.L[i][1]>e.L[i-1][1])o.bad.push("order "+n);});
	o.want=[...W.mem.values()].filter(e=>e.in===1).length;o.pull=[...W.mem.values()].filter(e=>e.in===2).length;o.stay=[...W.mem.values()].filter(e=>e.x.src==="stay").length;
	const cour=[...W.mem.values()].filter(e=>e.x.tag==="courier"),chem=[...W.mem.values()].filter(e=>e.x.tag==="chemist"),bnc=[...W.mem.values()].filter(e=>e.x.tag==="bouncer");
	o.cour=cour.length&&cour.every(e=>e.L.some(l=>l[0]==="runner"||l[0]==="driver"));o.chem=chem.length&&chem.every(e=>e.L.some(l=>l[0]==="cook"||l[0]==="presser"||l[0]==="bagger"));o.bnc=!bnc.length||bnc.every(e=>e.L.some(l=>l[0]==="guard"||l[0]==="enforcer"));
	o.trade=[...W.mem.values()].filter(e=>e.L[0][2]).length;const a=[...W.mem.keys()].join("|");W133=null;const W2=well133();o.same=[...W2.mem.keys()].join("|")===a;o.keys=Object.keys(G).filter(k=>/133/.test(k)).length;
	o.none=R=>0;const doc=reg118().rows.find(x=>x.src==="off");o.off=doc?!W2.mem.has(doc.n):true;return o;});
T(r.ok&&r.n>=600,"The Well of the world stands: "+r.n+" people with a normal job want in, out of "+r.E+" who could ("+r.ms+" ms; "+JSON.stringify(r.src)+")");
T(!r.bad.length,"every one of them is an ordinary adult of the right age, not ours, with seats that exist, best first "+r.bad.slice(0,3).join(","));
T(r.want>0&&r.stay>0,"they come by their own will ("+r.want+"), and "+r.pull+" more were asked by the floor; the "+r.stay+" who look for work are all in");
T(r.cour&&r.chem&&r.bnc,"the trade decides the seat: a courier runs or drives, a chemist cooks, presses or bags, a bouncer guards");
T(r.trade>=r.n*.6,"most stand first for the seat of their trade ("+r.trade+" of "+r.n+")");
T(r.same&&r.keys===0&&r.off,"worked out again: the same people; nothing of it is stored; no official among them");

console.log("2. a floor a job");
r=await p.evaluate(()=>{const W=well133(),pool=poolBy133(),o={low:[],rows:[],la:{},fr:{}};Object.keys(ROLES).forEach(q=>{const n=W.by[q].length+(pool[q]||0);o.rows.push(q+" "+n);if(n<floor133(q))o.low.push(q+" "+n+"/"+floor133(q));o.la[q]=local133(W,q,"Los Angeles").length;});
	o.f=[floor133("guard"),floor133("dealer"),floor133("lookout"),floor133("driver"),floor133("scout"),floor133("cook")].join(",");o.need=(needsAll64()||[]).filter(x=>x.id==="wl133").length;o.short=short133().length;
	const L=local133(W,"guard","Los Angeles");o.laOnly=L.every(e=>e.x.city==="Los Angeles");o.laCap=Object.keys(ROLES).every(q=>{const L=local133(W,q,"Los Angeles"),want=L.filter(e=>e.in&&e.L.some(l=>l[0]===q)).length;return L.length<=Math.max(want,floor133(q));});return o;});
T(r.f==="50,100,100,100,100,50","the floor: 50 a job, 100 for dealer, lookout, driver and scout");
T(!r.low.length,"every job of The Well stands at its floor or above ("+r.rows.join(", ")+") "+r.low.join(","));
T(r.need===0&&r.short===0,"so no alert under the floor");
T(r.laOnly&&r.laCap,"a city is asked first: its own people who want the seat, then the next most willing up to the floor (Los Angeles: "+JSON.stringify(r.la)+")");
r=await p.evaluate(()=>{const W=well133(),e=W.by.pilot.filter(x=>x.in)[0];const k=W133.k;const save=W.by.pilot;W.by.pilot=save.slice(0,3);const s=short133(),n=(needsAll64()||[]).find(x=>x.id==="wl133"),it=n?items117(n):[];W.by.pilot=save;return {s:s.length,n:n?n.t:"",it:it.length,k:kOf117({id:"wl133"}),go:n&&n.go&&n.go.join(">")};});
T(r.s===1&&/Pilot/.test(r.n)&&r.it===1&&r.k==="wl133"&&r.go==="tab>crew>By Job","when a job falls under its floor an alert names it and leads to By Job ("+r.n+")");

console.log("3. a recruit is offered for what he fits best; every source has a signature");
r=await p.evaluate(()=>{(v9Pool()||[]).forEach(c=>delete c.r133);/* the pool drawn while the world was still being filled keeps its first labels: label it again */const P=v9Pool()||[],o={n:P.length,bad:[],sig:[],vis:[]};P.forEach(c=>{const R=RSRC.find(s=>s.id===c.src);if(!R||R.story)return;if(!c.r133||c.roles.length!==V133.top||c.roles.join()!==proles133(c).join())o.bad.push(c.n+":"+c.roles);
		const s=sk32(c.n),S=SIG133[c.src]||{};Object.keys(S).forEach(k=>{if(k==="_or"){if(!(s[S._or[0]]>=S._or[2]-1||s[S._or[1]]>=S._or[2]-1))o.sig.push(c.n+" "+c.src+" or");}else if(!(s[k]>=S[k]-1))o.sig.push(c.n+" "+c.src+" "+k+" "+s[k]);});
		const top=Object.keys(ROLES).map(q=>rf133(s,q)).sort((a,b)=>b-a)[0];if(rf133(s,c.roles[0])<top-V133.own)o.vis.push(c.n);});
	o.all=Object.keys(SIG133).length;o.src=RSRC.every(S=>SIG133[S.id]);const used=new Set();["dealer","lookout","driver","scout"].forEach(q=>Object.values(SRCX133).forEach(L=>{if(L.includes(q))used.add(q);}));o.four=used.size;
	{const c=genCand22("t133|0",new Set(G.crew));c.src="chem";c.st=[0,2,1,2,null];LAST133=[c].concat(v9Pool());POOL133.k="";const pr=proles133(c),s=sk32(c.n);o.chem={roles:pr.join("/"),chm:s.chm};}LAST133=v9Pool();POOL133.k="";return o;});
T(r.n>0&&!r.bad.length,"every recruit of the pool ("+r.n+") is offered for the three seats his own numbers fit best "+r.bad.slice(0,2).join(" "));
T(!r.vis.length,"and his first seat is one he truly fits (within the source's own bonus of the best) "+r.vis.slice(0,3).join(","));
T(r.src&&r.all>=22&&!r.sig.length,"every source has a signature and its recruits carry it ("+r.all+" sources) "+r.sig.slice(0,3).join(","));
T(r.four===4,"dealer, lookout, driver and scout have joined the sources");
T(r.chem&&/cook|presser/.test(r.chem.roles)&&r.chem.chm>=7,"a chemist of the sources knows Chemistry and stands for the cook's seat ("+JSON.stringify(r.chem)+")");

console.log("4. what you see in The Well is what you get after hiring");
r=await p.evaluate(()=>{G.cash=5e6;const o={},P=(v9Pool()||[]).filter(c=>{const R=RSRC.find(s=>s.id===c.src);if(!R||R.story)return false;try{if(R.lock&&R.lock())return false;}catch(e){}return true;}),c=P[0];
	if(c){const b=JSON.stringify(sk32(c.n)),f=rf133(sk32(c.n),c.roles[0]);try{quiet13(()=>v9Hire(c.id));}catch(e){o.e=e.message;}o.pin=G.crew.includes(c.n);o.psame=JSON.stringify(sk32(c.n))===b;o.pf=rf133(sk32(c.n),c.roles[0])===f;o.pn=c.n+" ("+c.src+")";}
	const W=well133(),e=W.by.driver.find(x=>x.in&&JOBSK132[x.x.tag]&&x.x.city==="Los Angeles")||W.by.driver.find(x=>JOBSK132[x.x.tag]),cd=cand133(W,e),n=e.x.n,b=JSON.stringify(sk32(n)),card=cd.st.slice(0,4).join(""),tag=e.x.tag,t=JOBSK132[tag],id=cd.id;
	{const f=findRec125(id);o.find=f===cd||(!!f&&f.id===cd.id&&f.n===cd.n&&String(f.st)===String(cd.st)&&f.fee===cd.fee&&f.wage===cd.wage);}/* a job-seeker of v128 (stay) stands on his city page as a record of his own: the same person, the same numbers (v156: the check no longer depends on who stands first) */o.in0=G.crew.includes(n);o.ok=hire125(cd,{quiet:1});o.in1=G.crew.includes(n);o.same=JSON.stringify(sk32(n))===b;o.was=((G.v125.was||{})[n]||{}).tag===tag;o.st=((G.recruits||{})[n]||{}).st.slice(0,4).join("")===card;
	const s=sk32(n);o.job=Object.keys(t).every(k=>s[k]>=t[k]-1);o.n=n+" ("+tag+")";const W2=well133();o.gone=!W2.mem.has(n)&&!W2.by.driver.some(x=>x.x.n===n);o.job130=!(job130(n)||{}).no;o.tmp=Object.values(G.recruits||{}).filter(x=>x.x133).length;return o;});
T(r.pin&&r.psame&&r.pf,"a recruit of a source: the same thirteen skills and the same fit before and after the hire — "+r.pn+(r.e?" "+r.e:""));
T(r.find&&!r.in0&&r.ok&&r.in1,"someone with a normal job is hired from The Well — "+r.n);
T(r.same&&r.st,"the same thirteen skills before and after; the card's four numbers are the ones stored");
T(r.was&&r.job,"the job is remembered on the hire and what it taught stays ("+r.n+")");
T(r.gone&&r.tmp===0,"once hired he has left The Well; no borrowed record is left behind");
r=await p.evaluate(()=>{G.cash=5e7;const W=well133(),L=[...W.mem.values()].filter(e=>e.x.city==="Los Angeles").slice(0,25).map(e=>[e.x.n,cand133(W,e)]);let k=0,bad=[];L.forEach(([n,cd])=>{const b0=JSON.stringify(sk32(n));if(!hire125(cd,{quiet:1}))return;k++;if(JSON.stringify(sk32(n))!==b0)bad.push(n);});return {k,bad};});
T(r.k>=10&&!r.bad.length,r.k+" more hires from Los Angeles' Well: every one keeps the skills his card showed "+r.bad.slice(0,3).join(","));

console.log("5. the seat picker's Well");
r=await p.evaluate(()=>{window.PUT133=[];window.SG={id:"t133g",ic:"🛡️",title:"Guard — the test house",sub:"the guards",role:"guard",put:n=>{PUT133.push(n);return true;}};const t=performance.now();seat98(SG);return Math.round(performance.now()-t);});await p.waitForTimeout(800);
const ms=r;r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),L=[...P.querySelectorAll('.r98')],A=recPool98(SG),pr=P.getBoundingClientRect(),W=well133(),la=local133(W,"guard","Los Angeles");
	return {tab:(P.querySelector('[data-t98].on')||{dataset:{}}).dataset.t98,cnt:+P.querySelector('[data-t98="rec"] b').textContent,all:A.length,rows:L.length,lg:P.querySelector('.lg98').innerText,why:L.filter(x=>x.querySelector('.why133')).length,tip:L.filter(x=>/^Why .+ fits Guard/.test((x.querySelector('.why133')||{dataset:{}}).dataset.tip||"")).length,
		obj:L.filter(x=>/object Object/.test(x.className)).length,in:pr.bottom<=innerHeight+1&&pr.top>=-1,ov:L.filter(x=>x.scrollWidth>x.clientWidth+1).length,far:A.filter(x=>x.far133).length,here:A.here133,fly:L.filter(x=>x.querySelector('.fly131')).length,
		laAll:la.every(e=>A.some(x=>x.n===e.x.n)),sorted:A.every((x,i)=>!i||A[i-1].fit>=x.fit),job:L.filter(x=>x.querySelector('.jt106,.jb106,[class*="jt"]')).length};});
T(r.tab==="rec","a simple seat opens on ⛲ The Well ("+ms+" ms)");
T(r.cnt===r.all&&r.all>=50&&r.rows===Math.min(r.all,20),"the tab counts everyone who stands for the seat ("+r.cnt+"), the list shows the "+r.rows+" best");
T(/the floor is 50/.test(r.lg)&&/best first/.test(r.lg),"the line under the tabs says how many, the floor and where they are: "+r.lg.slice(0,120));
T(r.laAll&&r.sorted,"all of the city's own are in the list, the best fit first");
T(r.far>0?r.all===50&&/from other cities/.test(r.lg):r.all>=50,"where the city is short the best from elsewhere fill it to the floor ("+r.here+" of the city, "+r.far+" from other cities)");
T(r.why===r.rows&&r.tip===r.rows&&r.obj===0,"every row says why he fits (the trade or the best skill, the place; the whole reason on hover)");
T(r.in&&!r.ov,"the picker fits the view and no row spills ("+r.ov+")");await shot("picker");
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),L=[...P.querySelectorAll('.r98')],i=L.findIndex(x=>!x.querySelector('.fly131')&&x.querySelector('.why133')),n=L[i].querySelector('.pn24').dataset.p24,b=L[i].querySelector('[data-pk98]');const b0=JSON.stringify(sk32(n));b.click();return {n,b0};});await p.waitForTimeout(900);
const r5=await p.evaluate(a=>({in:G.crew.includes(a.n),put:PUT133.includes(a.n),same:JSON.stringify(sk32(a.n))===a.b0,open:!!document.querySelector('#modal.on .pop.st98')}),r);
T(r5.in&&r5.put&&r5.same,"HIRE · PICK on a local row hires and seats in one click — "+r.n+" — with the skills the row showed "+JSON.stringify(r5));await shut();

console.log("6. Family & Crew › Recruiting › By Job");
await p.evaluate(()=>{G.ui.w133=null;manage("crew","By Job");});await p.waitForTimeout(1200);
const page=()=>p.evaluate(()=>{const v=document.querySelector('#v-crew'),P=v.querySelector('.wl133'),tx=e=>[e.innerText,e.dataset.tip||'',...[...e.querySelectorAll('[data-tip]')].map(x=>x.dataset.tip)].join(' ').replace(/\s+/g,' ');if(!P)return {no:1};const C=[...v.querySelectorAll('.wc133')].filter(x=>!x.hidden),pr=P.getBoundingClientRect(),tl=[...v.querySelectorAll('[data-wr133]')];
	return {tiles:tl.length,names:tl.map(b=>b.querySelector('b').textContent),cut:tl.filter(b=>{const x=b.querySelector('b');return x.scrollWidth>x.clientWidth+1;}).length,gap:tl.filter(b=>b.classList.contains('gap')).length,cards:C.length,first:C[0]?C[0].querySelector('.pn24').dataset.p24:"",hire:C.filter(x=>x.querySelector('[data-hr125]')).length,why:C.filter(x=>x.querySelector('em').textContent.length>3).length,
		fits:C.map(x=>+x.querySelector('.wf133 b').textContent),in:pr.bottom<=innerHeight+1,low:C.every(x=>x.getBoundingClientRect().bottom<=pr.bottom+1),sw:document.documentElement.scrollHeight<=innerHeight+1,/* v267: the sentences stand in the hover */head:tx(v.querySelector('.rh125')),ws:tx(v.querySelector('.ws133')),tool:tx(v.querySelector('.rt125')||v).slice(0,400),
		tile:[...v.querySelectorAll('.tl26')].map(x=>x.innerText.replace(/\s+/g,' ')).join('|'),sel:(v.querySelector('[data-wc133]')||{}).value,ii:!!TUTOR["crew|By Job"]};});
r=await page();
T(!r.no&&/By Job/.test(r.tile)&&r.ii,"the page stands beside Recruit, with its ⓘ");
T(r.tiles===22&&r.cut===0&&r.names.includes("Dealer")&&r.names.includes("Scout")&&r.names.includes("Medic")&&r.names.includes("Tech"),"twenty-two job boxes (v134: the four posts of The Bench), every name whole");
T(r.gap===0&&/every job stands above its floor/.test(r.tool),"the whole world: no job under its floor ("+r.tool.slice(0,140)+")");
T(r.cards>0&&r.cards<=18&&r.hire===r.cards&&r.why===r.cards,"the open job shows its best people as cards with HIRE and the reason ("+r.cards+" cards)");
T(r.fits.every((f,i)=>!i||r.fits[i-1]>=f)&&/the seat reads/i.test(r.head),"the best fit first; the header says what the seat reads: "+r.head.slice(0,110));
T(r.in&&r.low&&r.sw,"one view: nothing under the fold, no card cut");await shot("byjob");
const first=r.first;await p.click('#v-crew [data-wn133]');await p.waitForTimeout(700);r=await page();T(r.first&&r.first!==first&&/2 \/ \d/.test(r.ws),"▶ NEXT shows the next eighteen ("+r.ws.slice(-40)+")");
await p.click('#v-crew [data-wr133="pilot"]');await p.waitForTimeout(700);r=await page();T(/Pilot/.test(r.head)&&r.cards>0,"a click on a job opens it — Pilot ("+r.cards+" cards)");
await p.selectOption('#v-crew [data-wc133]','Los Angeles');await p.waitForTimeout(800);r=await page();
T(r.sel==="Los Angeles"&&r.gap>0&&/from other cities|short in Los Angeles/.test(r.ws+r.tool),"WHERE Los Angeles: the city's own people, and red where the rest come from other cities ("+r.gap+" jobs short; "+r.ws.slice(0,110)+")");await shot("byjob_la");
r=await p.evaluate(()=>{const c=document.querySelector('#v-crew .wc133:not([hidden])'),n=c.querySelector('.pn24').dataset.p24,b0=JSON.stringify(sk32(n));c.querySelector('[data-hr125]').click();return {n,b0};});await p.waitForTimeout(900);
const r6=await p.evaluate(a=>({in:G.crew.includes(a.n),same:JSON.stringify(sk32(a.n))===a.b0,gone:![...document.querySelectorAll('#v-crew .wc133 .pn24')].some(x=>x.dataset.p24===a.n)}),r);
T(r6.in&&r6.same&&r6.gone,"HIRE on a card takes him into the crew with the same skills, and the card is gone — "+r.n);

console.log("7. nothing moves; old saves");
r=await p.evaluate(()=>{const W=well133();return {n:W.mem.size,names:[...W.mem.keys()].slice(0,300).join("|"),k:W.k};});const n0=r;
await p.evaluate(()=>{for(let i=0;i<12;i++){G.t+=1;dayTick(Math.floor(G.t));}});r=await p.evaluate(()=>{const W=well133();return {names:[...W.mem.keys()].slice(0,300).join("|"),same:W.k};});
T(r.names===n0.names,"twelve days on (the same month): the same people stand in The Well");
r=await p.evaluate(()=>{save();const s=JSON.stringify(G);return {x:/x133/.test(s),w:/"w133"/.test(s),keys:Object.keys(G).filter(k=>/133/.test(k)).length,r133:(G.pool22.list||[]).every(c=>c.r133||(RSRC.find(s=>s.id===c.src)||{}).story!==undefined&&c.r133)};});
T(!r.x&&r.keys===0,"the save holds no borrowed record and no v133 state");
await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));(g.pool22.list||[]).forEach(c=>{delete c.r133;c.roles=["runner","corner"];});Object.keys((g.v125||{}).was||{}).forEach(n=>delete g.v125.was[n].tag);localStorage.setItem(typeof SAVE_KEY!=="undefined"?SAVE_KEY:"gg-save",JSON.stringify(g));window.__g=JSON.stringify(g);});
r=await p.evaluate(()=>{try{G=upgrade(JSON.parse(window.__g));}catch(e){return {e:e.message};}W133=null;POOL133.k="";V9P.wk=-1;const P=v9Pool()||[],W=well133();return {n:P.length,re:P.filter(c=>{const R=RSRC.find(s=>s.id===c.src);return R&&!R.story;}).every(c=>c.r133&&c.roles.length===V133.top),ok:W.ok,m:W.mem.size};});
T(!r.e&&r.re&&r.ok&&r.m>=600,"an older save loads: its recruits are read again for what they fit, The Well stands ("+r.m+")"+(r.e?" "+r.e:""));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof well133==="function").catch(()=>false),"the map window loads");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv133 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
