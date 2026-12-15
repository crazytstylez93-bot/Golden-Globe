// v166 (Session 96): the Feed. Invented social platforms and news sites replace the paper pop-ups. Lazy state G.v166 {posts, seq, seen, sel}.
// 1. lazy: no G.v166 at start; the numbers stand in V166; nine platforms, four sizes.
// 2. the sources: a paper story → a city site (with its reporter), and the street answers it on Chirp, LoopTV, Snaplane or The Corner; world words → Continental Dispatch; a seat change abroad → the world,
//    at home in a state seat → Stateline; v164's task force → Stateline, our own block → The Block Report; the month's edition → a digest;
//    v163's governments → the world; v165's cases → Hush (private), Snaplane (a wedding), the city's obituary.
// 3. voices: 3–6 comments, seeded and the same every time; Hush has none; a story about us may carry a clue; nothing of it is stored.
// 4. the pop-up: a post (#paper.p166w) in place of the newspaper; INVESTIGATE opens the Press Room; OPEN THE FEED opens the page on it.
// 5. the page: Codex › Story › The Feed (the key stays Front Pages), its icon, filters by platform and by size, a click shows the post;
//    the month's edition banner of v164 stays on it.
// 6. the cap of 240; an old save without G.v166 loads; 120 days run; the map window shows no error.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v166/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};
	window.last166=()=>G.v166.posts[G.v166.posts.length-1];window.shut166=()=>{const m=$("#modal");m.classList.remove("on");const pp=$("#paper");if(pp)pp.classList.remove("on");};});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v166,keep:V166.keep,cm:V166.cm.join("-"),pf:Object.keys(PF166).length,sz:Object.keys(SZ166).join(","),wire:PF166.wire.n}));
T(r.lazy&&r.keep===240&&r.cm==="3-6"&&r.pf===9&&r.sz==="street,city,state,world"&&r.wire==="Stateline","1 lazy state; V166, nine platforms, four sizes "+JSON.stringify(r));
/* 2 */
r=await p.evaluate(()=>{const o={};paper("SHOTS FIRED ON FLORENCE AVENUE","Two men were seen running toward a car.","Los Angeles");let x=G.v166.posts.filter(y=>y.src==="paper").pop();o.a=[x.src,x.pf,x.sz,x.c,x.by!=null,!!x.pid,x.k].join("|");
	const e=last166();o.echo=[e.src,e.re===x.id,["chirp","loop","snap","corner"].includes(e.pf),e.sz,!/undefined|\{p\}/.test(e.t)].join("|");
	paper("INTERPOL ASKS ABOUT A CARGO","A notice goes out to forty ports.","Los Angeles");x=last166();o.b=[x.pf,x.sz].join("|");
	const co=Object.keys(typeof CAB162!=="undefined"?CAB162:{}).find(c=>c!==USA23)||"France";
	SEAT166={scope:"y:"+co,place:co};paper("PRIME MINISTER OUT: TEST NAME","Test Other takes the seat.","Los Angeles");SEAT166=null;x=last166();o.c=[x.pf,x.sz,x.c===co,x.by==null].join("|");
	SEAT166={scope:"s:California",place:"California"};paper("GOVERNOR OUT: TEST NAME","Test Other takes the seat.","Los Angeles");SEAT166=null;x=last166();o.d=[x.pf,x.sz].join("|");
	logA164({d:G.t,ic:"🚔",s:40,head:"FEDERAL TASK FORCE TARGETS THE BLOODS",sub:"Agents move in.",line:"a task force opens on the Bloods"});x=last166();o.e=[x.src,x.pf,x.sz].join("|");
	logA164({d:G.t,ic:"🏠",s:80,head:"QUIET STREETS ON OUR BLOCK",sub:"The corner is calm.",line:"our block is calm"});x=last166();o.f=[x.pf,x.sz].join("|");
	let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;const ed=fpMake164(d);x=last166();o.g=[x.k,x.pf,/^THE MONTH ON THE STREET/.test(x.h),!!ed].join("|");
	log163("🏛️ Germany: a new government — the chancellor falls.");x=last166();o.h=[x.src,x.pf,x.sz,x.c].join("|");
	log165("🪑 Tony Russo asked to retire");x=last166();o.i=[x.pf,x.who].join("|");
	log165("💍 Ana Diaz married Marco Ruiz");x=last166();o.j=[x.pf,x.sz].join("|");
	log165("🕯️ Judge Hall died of old age; Ann Lee takes the seat");x=last166();o.k=[x.pf,/^OBITUARY/.test(x.h)].join("|");
	o.n=G.v166.posts.length;o.pap=G.papers.length;return o;});
T(r.a==="paper|city|city|Los Angeles|true|true|shots","2 a paper story posts on the city's site with its reporter ("+r.a+")");
T(r.echo==="echo|true|true|street|true","  the street answers it on a social platform ("+r.echo+")");
T(r.b==="disp|world","  world words go to Continental Dispatch ("+r.b+")");
T(r.c==="disp|world|true|true","  a seat change abroad posts on the world site under the country ("+r.c+")");
T(r.d==="wire|state","  a state seat posts on Stateline ("+r.d+")");
T(r.e==="v164|wire|state"&&r.f==="block|street","  v164: a task force → Stateline; our own block → The Block Report ("+r.e+"; "+r.f+")");
T(r.g==="digest|city|true|true","  the 1st's edition becomes the month's digest ("+r.g+")");
T(r.h==="v163|disp|world|Germany","  v163: a government abroad → the world ("+r.h+")");
T(r.i==="hush|Tony Russo"&&r.j==="snap|street"&&r.k==="city|true","  v165: an ask → Hush; a wedding → Snaplane; an official's death → the city's obituary");
/* 3 */
r=await p.evaluate(()=>{const P=G.v166.posts,o={};const n=P.filter(x=>x.pf!=="hush").map(x=>comments166(x).filter(c=>!c.clue).length);o.min=Math.min(...n);o.max=Math.max(...n);
	const a=P[0],s1=JSON.stringify(comments166(a)),s2=JSON.stringify(comments166(a));o.same=s1===s2;o.hush=comments166(P.find(x=>x.pf==="hush")).length;
	o.stored=P.some(x=>x.cm||x.likes);let cl=0;for(let i=0;i<40;i++){const x=post166({h:"BONE 17 NAMED IN A NEW STORY "+i,t:"…",sz:"city"});if(comments166(x).some(c=>c.clue))cl++;}o.cl=cl;o.us=last166().us;return o;});
T(r.min>=3&&r.max<=6&&r.same&&r.hush===0&&!r.stored,"3 3–6 comments, seeded and stable; Hush has none; none stored "+JSON.stringify(r));
T(r.us===1&&r.cl>=10&&r.cl<=36,"  a story about us carries a clue in about 60% ("+r.cl+" of 40)");
/* 4 */
r=await p.evaluate(()=>new Promise(res=>{shut166();G.v166.seen=G.v166.seq;paper("SHOTS FIRED ON VERNON AVENUE","A quiet night ends badly.","Los Angeles");checkPapers();
	setTimeout(()=>{const P=$("#paper"),o={w:P.classList.contains("p166w"),on:P.classList.contains("on"),card:!!P.querySelector(".po166"),old:!!P.querySelector(".cl")&&!P.querySelector(".c166"),
		cm:P.querySelectorAll(".c166").length,inv:!!P.querySelector("[data-rc25]"),fd:!!P.querySelector("[data-fd166]")};const b=P.querySelector("[data-rc25]");if(b)b.click();
		o.press=G.ui.tab==="codex"&&/Press Room/.test(JSON.stringify([G.ui.sub,G.ui.sec26]));paper("SHOTS FIRED ON MAIN STREET","Again.","Los Angeles");checkPapers();
		setTimeout(()=>{const f=$("#paper [data-fd166]"),id=f?+f.dataset.fd166:0;if(f)f.click();o.feed=/Front Pages/.test(JSON.stringify([G.ui.sub,G.ui.sec26]))&&G.v166.sel===id&&!!document.querySelector('.fdr166 [data-po166="'+id+'"]');res(o);},500);},500);}));
T(r.w&&r.on&&r.card&&r.cm>=3&&r.inv&&r.fd,"4 the news pops up as a post with its comments "+JSON.stringify(r));
T(r.press&&r.feed,"  INVESTIGATE opens the Press Room; OPEN THE FEED opens the page on that post "+JSON.stringify({p:r.press,f:r.feed}));
/* 5 */
r=await p.evaluate(()=>new Promise(res=>{shut166();manage("dossier","Front Pages");setTimeout(()=>{const o={};o.tile=[...document.querySelectorAll('[data-sec26$="Front Pages"] b')].map(x=>x.textContent).join("|");
	o.ic=ICON26["dossier:Front Pages"];o.how=!!TUTOR["dossier|Front Pages"];o.rows=document.querySelectorAll(".lk166").length;o.banner=!!document.querySelector(".fpb164w");
	o.fn=(document.querySelector(".fn166")||{}).textContent||"";const z=document.querySelector('[data-z166="world"]');if(z)z.click();
	setTimeout(()=>{const ids=[...document.querySelectorAll(".lk166")].map(x=>+x.dataset.p166);o.world=ids.length>0&&ids.every(i=>G.v166.posts.find(x=>x.id===i).sz==="world");
		const h=document.querySelector('[data-f166="hush"]');o.hb=!!h;document.querySelector('[data-z166="all"]').click();
		setTimeout(()=>{const hb=document.querySelector('[data-f166="hush"]');if(hb)hb.click();setTimeout(()=>{const L=[...document.querySelectorAll(".lk166")];o.hush=L.length>0&&L.every(x=>G.v166.posts.find(y=>y.id===+x.dataset.p166).pf==="hush");
			const k=L[L.length-1];if(k)k.click();o.sel=!!k&&document.querySelector(".fdr166 .po166.pf-hush")!=null&&k.classList.contains("on");o.err=0;
			G.ui.f166="all";G.ui.z166="all";res(o);},300);},300);},300);},500);}));
T(r.tile==="The Feed"&&r.ic==="📱"&&r.how,"5 Codex › Story › The Feed, its icon and its ⓘ ("+r.tile+")");
T(r.rows>10&&r.banner&&/This month/.test(r.fn),"  the page lists "+r.rows+" posts under the month's edition banner");
T(r.world&&r.hush&&r.sel,"  the size and platform filters work; a click shows the post "+JSON.stringify({w:r.world,h:r.hush,s:r.sel}));
await p.screenshot({path:path.resolve(__dirname,'shots/v166_page_'+(process.env.H||1440)+'.png')});
/* 6 */
r=await p.evaluate(()=>{shut166();for(let i=0;i<300;i++)post166({h:"FILLER "+i,t:"…",sz:"street"});const o={n:G.v166.posts.length,first:G.v166.posts[0].id,seq:G.v166.seq};
	const t0=performance.now();const n0=G.v166.seq;for(let i=0;i<120;i++){G.t+=1;dayTick(Math.floor(G.t));shut166();}o.ms=Math.round((performance.now()-t0)/120);o.grew=G.v166.seq-n0;
	o.kb=Math.round(JSON.stringify(G.v166).length/1024);return o;});
T(r.n===240&&r.first===r.seq-239,"6 the Feed keeps the newest 240 ("+r.n+")");
T(r.grew>0&&r.kb<120,"  120 days post "+r.grew+" times by themselves; the Feed weighs "+r.kb+" KB ("+r.ms+" ms a day)");
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v166;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};const o={no:!G.v166};
	paper("SHOTS FIRED AFTER THE LOAD","Fine.","Los Angeles");o.post=!!G.v166&&G.v166.posts.filter(x=>x.src==="paper").length===1;manage("dossier","Front Pages");o.page=!!document.querySelector(".fd166");return o;});
T(r.no&&r.post&&r.page,"  an old save without the Feed loads and posts "+JSON.stringify(r));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));
await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{const n=G.v166?G.v166.posts.length:0;try{paper("MAP WINDOW TEST","…","Los Angeles");checkPapers();}catch(e){return "err "+e.message;}return (G.v166?G.v166.posts.length:0)===n?"none":"posted";});
T(r==="none"&&!merr.length,"  the map window posts nothing and shows no error ("+r+(merr[0]?"; "+merr[0]:"")+")");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`v166: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
