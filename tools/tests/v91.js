/* v91 (Session 42): the living world. place.js says 0; every city has twelve locals placed on its own streets (names of its language, the same
   every time), six sentences, MEET; officials for every country abroad with stable ids; the city page's night plan and seven tabs; the opening
   story; a warehouse's focus and a hidden dock; the city sit-down and the three cartels, the cut, the relations by distance, a war that reaches us;
   the ticker; a job away names a local; every tab; the old save; the map window. 2560×1294. */
const {chromium}=require('playwright');const {execSync}=require('child_process');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
let pl="";try{pl=execSync('node '+__dirname+'/place.js').toString();}catch(e){pl=String(e.stdout||e.message);}
ok(/gaps 0/.test(pl),"place.js: "+pl.trim().split("\n").slice(-1).join(""));
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};brief64=function(){};paper=function(){};
	G.cash+=80e6;G.dirty+=20e6;["respect","trust","honor","fear","influence"].forEach(k=>G.rep[k]=60);});await p.waitForTimeout(300);
/* 1. the locals */
r=await p.evaluate(()=>{let bad=[],n=0;cities90().forEach((C,c)=>{const L=locals91(c);n++;if(L.length<V91.locals)bad.push(c+" has "+L.length);L.forEach(x=>{if(!C.units.includes(x.unit))bad.push(x.n+" not in "+c);if(!streets91(x.unit).includes(x.street))bad.push(x.n+" street");});});
	locals91.c=new Map();const A=locals91("Naples").map(x=>x.n).join(),B=(locals91.c=new Map(),locals91("Naples").map(x=>x.n).join());
	const it=locals91("Naples").every(x=>NM91.it[2].some(s=>x.n.endsWith(" "+s))),tk=locals91("Tokyo").every(x=>NM91.ja[2].some(s=>x.n.endsWith(" "+s)));
	return {n,bad,same:A===B,it,tk,la:streets91(DISTRICTS[0].id).every(s=>STREETS[DISTRICTS[0].id].includes(s))};});
ok(r.bad.length===0&&r.n>=48,"every city ("+r.n+") has at least "+12+" locals (v118 adds more), each on a street of their own unit "+r.bad.slice(0,3).join(" | "));
ok(r.same&&r.it&&r.tk&&r.la,"the locals are the same every time; Naples gets Italian names, Tokyo Japanese; LA keeps its own street names");
r=await p.evaluate(()=>{const L=locals91("Naples")[0],t=bg91(L),x=t.replace(/<[^>]+>/g,"");return {n:x.split(/(?<=[.!?])\s+/).filter(Boolean).length,st:x.includes(L.street),c:x.includes("Naples"),lk:/lk76|data-p24|data-pl76/.test(t)};});
ok(r.n===6&&r.st&&r.c,"a local's background is six sentences with the street and the city (links "+r.lk+")");
r=await p.evaluate(()=>{const L=locals91("Naples")[1],o0=op91(L),c0=clean()+G.dirty;local91(L.id);const f=!!$("#modal .lc91p"),face=!!$("#modal .lf91 svg");$("#modal [data-l91]").click();
	const o1=op91(L),dis=$("#modal [data-l91]").disabled;return {f,face,d:o1-o0,paid:Math.round(c0-(clean()+G.dirty)),dis};});
ok(r.f&&r.face&&r.d>=8&&r.d<=12&&r.paid===2450&&r.dis,"a local's file (portrait, six sentences); MEET costs $2,450, opinion +8 or more (v97: nearer the street, warmer), then waits a month "+JSON.stringify(r));
/* 2. country officials */
r=await p.evaluate(()=>{const A=W2.bribes.filter(b=>/^y:/.test(b.scope)).map(b=>b.id+"|"+b.n).join();genBribes();const B=W2.bribes.filter(b=>/^y:/.test(b.scope)).map(b=>b.id+"|"+b.n).join();
	const it=W2.bribes.filter(b=>b.scope==="y:Italy"&&!b.g162);/* v162: the cabinets' new seats are counted by v162.js */G.cont.eu={open:0,rep:0};const lock=bribeNeed(it[0]).some(w=>/continent/.test(w));
	const ids=new Set(W2.bribes.map(b=>b.id)).size===W2.bribes.length;G.payroll=G.payroll||[];const o5=it.filter(b=>!b.x129);return {n:o5.length,all:it.length,same:A===B&&A.length>0,lock,ids,form:o5.every(b=>/^p90_y_italy_[a-z]+_\d+$/.test(b.id)),nm:o5.every(b=>NM91.it[2].some(s=>b.n.endsWith(" "+s)))};});
ok(r.n===5&&r.all===17&&r.same&&r.ids&&r.form&&r.nm,"every country abroad has its officials: Italy "+r.n+" of v91 (ids p90_y_italy_…, Italian names, the same every time) and "+r.all+" with v129's national offices");
ok(r.lock,"a country's officials wait for the continent's connections");
/* 3. the city page */
r=await p.evaluate(()=>{cityPop90("Naples");const m=$("#modal .cy90"),R=m.getBoundingClientRect();const tabs=$$("#modal [data-t91]").length,pins=$$("#modal .np91 [data-l91o]").length;const out={tabs,pins,h:R.height,bot:R.bottom,txt:{}};
	["build","off","jobs","prj","est","ppl"].forEach(t=>{$(`#modal [data-t91="${t}"]`).click();const M=$("#modal .cy90"),B=M.getBoundingClientRect();out.txt[t]=(M.querySelector(".cp90")||{}).textContent.length;out["b_"+t]=B.bottom;});
	$$("#modal .pc91")[0].click();out.loc=!!$("#modal .lc91p");return out;});
ok(r.tabs===8&&r.pins===12,"the city page: eight tabs (v121 adds Links) and a night plan with the twelve locals ("+r.pins+")");
ok(Object.values(r.txt).every(n=>n>10)&&["build","off","jobs","prj","est","ppl"].every(t=>r["b_"+t]<=1294),"every tab draws and the page fits the view ("+JSON.stringify(r.txt)+")");
ok(r.loc,"a person card on the People tab opens the local's file");
await p.evaluate(()=>{cityPop90("Naples","ppl");});await p.waitForTimeout(200);await p.screenshot({path:__dirname+'/shots/v91_city.png'});
await p.evaluate(()=>{local91(locals91("Naples")[2].id);});await p.waitForTimeout(200);await p.screenshot({path:__dirname+'/shots/v91_local.png'});
/* 4. the opening story */
r=await p.evaluate(()=>{const o=open90;open90=n=>n==="Naples"||o(n);delete G.v91.seen.Naples;const a=(G.alerts||[]).length;G.t=Math.max(G.t,5);opening91();open90=o;
	return {seen:!!G.v91.seen.Naples,hl:G.v91.hl.some(h=>h.c==="Naples"),al:(G.alerts||[]).slice(-3).some(x=>/Naples opens/.test(x.title||""))||((G.alerts||[]).length>a)};});
ok(r.seen&&r.hl&&r.al,"a city that opens tells its story once: an alert with three people to know and a headline");
/* 5. the focus and a hidden dock */
r=await p.evaluate(()=>{const D=DISTRICTS.find(d=>(d.t||[]).includes("port")),S=SPECS.filter(s=>s.k==="wh");let o=null;for(const s of S){try{const n=(G.own||[]).length;buyBuilding(s.id,D.id);if(G.own.length>n){o=G.own[G.own.length-1];break;}}catch(e){}}
	if(!o)return {err:"no warehouse"};o.ready=0;$("#modal").classList.remove("on");const c0=v10Cap(o);const rows=rowsFor39b(o).some(x=>x[1]==="Focus");
	focus91(o.id);$('#modal [data-fo91="land"]').click();const c1=v10Cap(o);$('#modal [data-fo91="sea"]').click();const opts=$$("#modal [data-hb91]").length,where=$$('#modal [data-at91="dock"] option').length;
	const m0=clean()+G.dirty;$('#modal [data-hb91="dock|0"]').click();const H=G.v91.hd.find(h=>h.o===o.id),c2=v10Cap(o).boat;G.t=H.d1+1;const c3=v10Cap(o).boat;
	return {rows,t0:c0.truck,t1:c1.truck,opts,where,paid:Math.round(m0-(clean()+G.dirty)),c2,c3,b0:c0.boat,id:o.id};});
ok(r.rows,"a warehouse's file has a 🧭 Focus row "+(r.err||""));
ok(r.t1===Math.ceil(r.t0*1.5),"land: +50% truck room ("+r.t0+" → "+r.t1+")");
ok(r.opts===3&&r.where>0&&r.paid===245000&&r.c2===r.b0&&r.c3===r.b0+2,"sea: a hidden dock S / M / L somewhere quiet ("+r.where+" places); small = $245,000, 21 days, then 2 more boats");
r=await p.evaluate(id=>{bf39b(id);const b=$("#modal [data-fx91]");if(!b)return {};b.click();return {f:!!$("#modal .fo91p")};},r.id);
ok(r.f,"the Focus button in the building file opens the focus window");
await p.screenshot({path:__dirname+'/shots/v91_focus.png'});
/* 6. the city sit-down */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");for(let i=0;i<3;i++)G.own.push({id:"t91n"+i,k:"safe",spec:"apt",dist:"it_naples",name:"Naples flat "+(i+1),ready:0});
	const d=Math.floor(G.t)+1;G.t=d;dayTick(d);const N=needsAll64().find(x=>x.id==="sd91:c:Naples");if(!N)return {ask:!!G.v91.ask["c:Naples"]};go64(N);const cards=$$("#modal [data-sf91]").map(x=>x.dataset.sf91);
	const rc=relOf("camorra"),rs=relOf("sinaloa");$('#modal [data-sf91="camorra"]').click();const P=G.v91.pt["c:Naples"];
	G.out14={};pt91Monthly();return {ask:1,need:!!N,cards,pt:P&&P.f,end:P&&P.end-P.d0,cut:G.out14.pt91,rc:relOf("camorra")-rc,rs:relOf("sinaloa")-rs,partner:partnerOf91("Naples")&&partnerOf91("Naples").f};});
ok(r.need&&r.cards&&r.cards.length===1&&r.cards[0]==="camorra","three buildings in Naples: the Camorra ask for a sit-down (Needs you)");
ok(r.pt==="camorra"&&r.end===360&&r.cut===2250,"we accept: a year's deal, the cut by size since v97 — three small buildings $2,250 a month ("+r.cut+")");
ok(r.rc>0&&r.rs<0,"the partner warms ("+r.rc+"), the other cartels cool ("+r.rs+")");
/* 7. the three cartels, opinion by distance */
r=await p.evaluate(()=>{const IT=[...cities90().values()].filter(C=>C.ctry==="Italy"&&C.n!=="Naples").map(C=>C.units[0]);for(let i=0;i<7;i++)G.own.push({id:"t91p"+i,k:"safe",spec:"apt",dist:i<4&&IT.length?IT[0]:"it_naples",name:"Italian flat "+i,ready:0});const S=scopes91();const n=(S.get("y:Italy")||[]).length;
	const A=asks91().map(a=>a.k);sit91("y:Italy");const cards=$$("#modal [data-sf91]").length;$("#modal").classList.remove("on");
	const Q=locals91("Naples").filter(x=>G.v91.met[x.id]==null),L=Q.find(x=>x.f==="camorra"&&x.rk==="street"),B=Q.find(x=>x.f==="camorra"&&x.rk==="boss");const a=L&&G.v91.op[L.id]||0,bb=B&&G.v91.op[B.id]||0;
	return {n,asks:A.includes("y:Italy"),cards,a,bb,hasB:!!B,sur:cartelOf91("sur")};});
ok(r.n>=10&&r.asks&&r.cards===3,"ten buildings in Italy: the three strongest cartels each offer to work with us ("+r.cards+", "+r.n+" buildings, asked "+r.asks+")");
ok(r.a>0&&(!r.hasB||r.bb>r.a),"opinion by distance (v97: a deal is felt most at the top): a boss ("+r.bb+") more than the street ("+r.a+")");
ok(r.sur==="sinaloa","a gang's cartel is followed through its patrons (Sureños → "+r.sur+")");
/* 8. a war reaches us */
r=await p.evaluate(()=>{G.ai16.wars.push({a:"camorra",b:"ndr",d0:Math.floor(G.t)});let hit=null;for(let i=0;i<120&&!hit;i++){G.t+=1;pt91Monthly();hit=G.own.find(o=>o.hit91>G.t);}
	return {hit:!!hit,off:hit?!v10Ready(hit):false};});
ok(r.hit&&r.off,"the partner's war reaches our buildings there: one hit, shut for ten days");
/* 9. the ticker, the job */
r=await p.evaluate(()=>{G.v91.hl.push({d:Math.floor(G.t),c:"Naples",t:"📰 Naples: test headline"});TK26=null;tick26();const s=$("#tk26 [data-tk91]");if(s)s.click();const c=!!$("#modal .cy90");$("#modal").classList.remove("on");
	const K=Object.keys(JK27).find(k=>!JK27[k].ms);const t=jfill27({k:K,dist:"it_naples",id:"x91"});return {s:!!s,c,t:/Ask for .+, the .+ on .+\./.test(t),tt:t.slice(-120)};});
ok(r.s&&r.c,"the cities' headlines run on the ticker; a click opens the city page");
ok(r.t,"a job away from LA names the local who knows the street: …"+r.tt);
/* 10. every tab */
r=await p.evaluate(()=>{const bad=[];TABS.forEach(([t])=>{try{showTab(t);(SUBS[t]||[]).forEach(s=>{try{manage(t,s);}catch(e){bad.push(t+"|"+s+": "+e.message);}});}catch(e){bad.push(t+": "+e.message);}});showTab("map");return bad;});
ok(r.length===0,"every tab and sub-tab draws "+r.slice(0,3).join(" | "));
/* 11. the old save */
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v91;localStorage.removeItem(SAVE_KEY+".z");localStorage.setItem(SAVE_KEY,JSON.stringify(S));return 1;});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>({v:!!(G.v91&&G.v91.pt&&G.v91.hd),s:Object.keys(G.v91.seen).length,y:W2.bribes.some(b=>/^y:/.test(b.scope))}));
ok(r.v&&r.s>=1&&r.y,"an old save loads: G.v91 with the open cities already seen ("+r.s+"), the country officials");
/* 12. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('map: '+e.message));
await mw.waitForFunction(()=>typeof G!=='undefined'&&G);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>({l:locals91("Naples").length,f:typeof focus91}));ok(r.l>=12,"the map window knows the locals too");
await mw.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
await b.close();})();
