// v210 (Session 115): the repair version — the breaks of the full look-over (docs/AUDIT_SESSION_115.md › 1).
// A. A new game keeps its small layouts: the tree's WHERE column, the Wall's seats one a row, the place table of a few places.
// B. A large game (buildings in many cities, a hundred hands; made by hand, no days run, nothing left to luck):
//    1 Bone 17 Tree: a city drop-down, the page no wider than its view.   2 The Wall: seats of a kind are one row, no page overflow.
//    3 Recruit: a card has its hover text, no HIRE button under 22 px.     4 Commanders and Capos: every place box inside its panel.
//    5 Stock Market: the list and its BUY buttons on the view.             6 your name by place: four columns inside the popup, sortable.
//    7 no trait is printed raw.                                            8/9 the house card: the place line whole, the name without "… house — ".
//    10 Organigram: no cut name in a branch card.                          11 the family tree opens on a whole row.
//    12 The Flow: no "show more", every city a chip, the picked city opens, the chosen set readable.
//    13 Distribution: no arrow to a hidden card.                           14 Cases: no "????" in the table.
//    15 Menu: New game is bordeaux, a button is one line.                  16 no text sends to "Estate › Open Projects".
//    17 an official's file fits its popup; a notice to quit closes when the lease ends.   18 Sit-downs: a seat's name may wrap.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const FILE=path.resolve(__dirname,'../../GOLDEN_GLOBE.html'),URL='file://'+FILE;
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));p.on('dialog',d=>d.dismiss().catch(()=>{}));c.on('page',q=>q.close().catch(()=>{}));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};openMapWindow=function(){};
	window.go210=async(t,sec)=>{try{document.querySelector('#modal').classList.remove('on');STK32.length=0;shut182();}catch(e){}manage(t,sec);await new Promise(r=>setTimeout(r,650));};
	window.over210=t=>{const V=document.querySelector('#v-'+t);return {y:V.scrollHeight-V.clientHeight,x:V.scrollWidth-V.clientWidth};};});
console.log("seed "+await p.evaluate(()=>G.seed));
let r;
/* ---------- A. a new game keeps its small layouts ---------- */
r=await p.evaluate(async()=>{const o={};await go210('crew','Bone 17 Tree');o.fl=!!document.querySelector('#v-crew .fl107');o.sel=!!document.querySelector('#v-crew .wh210');o.n=cities43c().length;
	await go210('crew','Wall');o.seats=seats26().length;o.rows=document.querySelectorAll('#v-crew .ws26 .st26').length;return o;});
T(r.fl&&!r.sel&&r.n<=12,"a new game: the tree keeps its WHERE column: "+JSON.stringify(r));
T(r.seats>14||r.rows===r.seats,"a new game: the Wall lists its seats one a row when they are few: "+JSON.stringify(r));
/* ---------- B. a large game, made by hand ---------- */
await p.evaluate(()=>{G.cash+=5e9;G.bank+=5e9;G.dirty+=1e9;G.rep.respect=60;G.rep.fear=42.000000000000014;G.rep.image=40;G.rep.honour=30;G.rep.cred=40;
	G.cont=G.cont||{};["sa","eu","as","af","oc"].forEach(c=>G.cont[c]={open:1,rep:20});
	const places=[...DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id),...REGIONS.map(r=>r.id)];const n0=G.own.length;
	for(const S of SPECS){for(const d of places){const D=findPlace(d);if(!D)continue;try{if(!specFits(S,D)[0]||!freeSlots(D,S.k))continue;buyBuilding(S.id,d);}catch(e){}if(G.own.length>=n0+120)break;}if(G.own.length>=n0+120)break;}
	G.own.forEach(o=>o.ready=0);v130Fix().mig=1;for(let i=0;i<100;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}
	document.querySelector('#modal').classList.remove('on');});
r=await p.evaluate(async()=>{const o={};await go210('crew','Bone 17 Tree');const V=document.querySelector('#v-crew');o.n=cities43c().length;o.fl=!!V.querySelector('.fl107');const s=V.querySelector('.wh210');o.sel=!!s;if(s)fillLz30(s);o.opts=s?s.options.length:0;o.ov=over210('crew');
	o.own=G.own.length;o.crew=G.crew.length;if(s&&s.options.length>1){const c=[...s.options].find(x=>x.value!==s.value).value;s.value=c;s.onchange();await new Promise(r=>setTimeout(r,500));o.picked=G.ui.b107===c&&document.querySelector('#v-crew .wh210').value===c;}return o;});
T(r.n>12&&!r.fl&&r.sel&&r.opts===r.n&&r.ov.x<=2&&r.ov.y<=2&&r.picked,"1 Bone 17 Tree: a city drop-down, nothing off the view, a pick changes the city: "+JSON.stringify(r));
r=await p.evaluate(async()=>{await go210('crew','Wall');const V=document.querySelector('#v-crew'),o={seats:seats26().length,rows:V.querySelectorAll('.ws26 .st26').length,ov:over210('crew')};
	o.title=(V.querySelector('.ws26 h3')||{}).textContent;o.inner=[...V.querySelectorAll('*')].filter(e=>/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+6&&e.offsetHeight).length;
	const st=V.querySelector('.ws26 .st26');o.key=st&&st.dataset.st26;return o;});
T(r.seats>14&&r.rows<r.seats&&r.rows<=16&&r.ov.y<=2&&r.ov.x<=2&&!r.inner&&String(r.title).indexOf("("+r.seats+")")>0&&r.key,"2 The Wall: seats of a kind are one row, the count stays whole, no scroll: "+JSON.stringify(r));
r=await p.evaluate(async()=>{await go210('crew','Recruit');const V=document.querySelector('#v-crew'),C=[...V.querySelectorAll('.rc77 .v9cand')].filter(e=>e.offsetHeight);
	return {n:C.length,noTip:C.filter(c=>!c.firstElementChild.title).length,tiny:C.filter(c=>{const b=c.querySelector('.buy');return b&&b.getBoundingClientRect().height<22;}).length,ov:over210('crew')};});
T(r.n>0&&!r.noTip&&!r.tiny&&r.ov.y<=2,"3 Recruit: every card has its hover text and a HIRE button of 22 px or more: "+JSON.stringify(r));
for(const sec of ["Commanders","Capos"]){r=await p.evaluate(async sec=>{await go210('crew',sec);const P=document.querySelector('#v-crew .pg122'),b=P&&P.querySelector('.sob122'),g=b&&b.parentNode;if(!g)return {none:1};const R=P.getBoundingClientRect();
	return {boxes:g.children.length,out:[...g.children].filter(x=>x.offsetHeight&&x.getBoundingClientRect().bottom>R.bottom+2).length,hid:[...g.children].filter(x=>!x.offsetHeight).length,more:/* v267: the rest behind the pager */!!P.querySelector(".mr266"),cls:g.className,ov:over210('crew')};},sec);
	T(!r.none&&r.boxes>0&&!r.out&&(!r.hid||r.more)&&r.ov.y<=2,"4 "+sec+": every place box stands inside its panel: "+JSON.stringify(r));}
r=await p.evaluate(async()=>{await go210('fin','Stock Market');const V=document.querySelector('#v-fin');const vis=e=>e.offsetHeight>0;
	return {rows:[...V.querySelectorAll('.skt210 tbody tr')].filter(vis).length,buy:[...V.querySelectorAll('[data-tr20]')].filter(vis).length,chart:!!V.querySelector('.ch210 svg polyline'),tabs:!!V.querySelector('.bar71'),ov:over210('fin')};});
T(r.rows>=8&&r.buy>=24&&r.chart&&!r.tabs&&r.ov.y<=2,"5 Stock Market: the list and its BUY buttons stand beside the chart: "+JSON.stringify(r));
r=await p.evaluate(async()=>{const o={};G.rep23.pl=G.rep23.pl||{};const K=Object.keys(G.rep23.pl);o.k0=K.length;
	const few=Object.fromEntries(DISTRICTS.slice(0,5).map(d=>["d:"+d.id,{l:3,u:4}]));const all=G.rep23.pl;G.rep23.pl=few;G.ui.t53="pl";full53("name|L");await new Promise(r=>setTimeout(r,400));o.fewTable=!!document.querySelector('#modal .bd53 table')&&!document.querySelector('#modal .pg210');
	G.rep23.pl=all;let i=0;for(const d of [...DISTRICTS,...REGIONS]){if(i>=60)break;const k="d:"+d.id;G.rep23.pl[k]=G.rep23.pl[k]||{l:0,u:0};G.rep23.pl[k].l=10+i;G.rep23.pl[k].u=5;i++;}
	full53("name|L");await new Promise(r=>setTimeout(r,500));const P=document.querySelector('#modal .pop'),g=P.querySelector('.pg210');if(!g)return o;const f=P.querySelector('.foot').getBoundingClientRect();
	o.n=g.children.length;o.inside=g.getBoundingClientRect().bottom<=f.top+2;o.scr=[...P.querySelectorAll('*')].filter(e=>/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+4&&e.clientHeight>40).length;
	o.first=+g.children[0].dataset.v;P.querySelector('[data-ps210="n"]').click();const N=[...document.querySelector('#modal .pg210').children].map(x=>x.dataset.n);o.sorted=N.join("|")===N.slice().sort((a,b)=>a.localeCompare(b)).join("|");
	G.ui.t53="lv115";full53("name|L");await new Promise(r=>setTimeout(r,400));o.raw=(document.querySelector('#modal').innerText.match(/\d+\.\d{4,}/g)||[]).length;document.querySelector('#modal').classList.remove('on');STK32.length=0;return o;});
T(r.fewTable,"6 a few places stay a table: "+JSON.stringify(r));
T(r.n>24&&r.inside&&r.scr<=1&&r.sorted,"6 many places are four columns inside the popup, and sort: "+JSON.stringify(r));
T(r.raw===0,"7 no trait is printed raw in the name's breakdown: "+JSON.stringify(r));
r=await p.evaluate(async()=>{await go210('ops','Trap Houses');const V=document.querySelector('#v-ops'),c=V.querySelector('.lcestslot.filled');if(!c)return {none:1};const w=c.querySelector('.lcestcardwhere'),n=c.querySelector('.lcestcardtop b');
	const o={whereH:w.getBoundingClientRect().height/(parseFloat(getComputedStyle(V).zoom)||1),lh:parseFloat(getComputedStyle(w).lineHeight)||14,name:n.textContent};
	await go210('ops','Safe Houses');o.pre=[...document.querySelectorAll('#v-ops .lcestcardtop b')].filter(x=>/house — /.test(x.textContent)).length;o.ov=over210('ops');return o;});
T(!r.none&&r.whereH>=11&&!/house — /.test(r.name)&&!r.pre&&r.ov.y<=2,"8/9 the house card: the place line whole, the name without the shared words: "+JSON.stringify(r));
r=await p.evaluate(async()=>{await go210('crew','Organigram');const V=document.querySelector('#v-crew');const N=[...V.querySelectorAll('.bc107 .hn26 .nm26')];
	return {n:N.length,cut:N.filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible').length,ov:over210('crew')};});
T(r.n>0&&!r.cut&&r.ov.y<=2&&r.ov.x<=2,"10 Organigram: no name is cut in a branch card: "+JSON.stringify(r));
r=await p.evaluate(async()=>{TR104=1;await go210('crew','Family');await new Promise(r=>setTimeout(r,600));const zv=document.querySelector('#v-crew .zv53'),zc=zv&&zv.querySelector('.zc53');if(!zc)return {none:1};
	const z=parseFloat(zc.style.zoom)||1,tops=[...zc.querySelectorAll('.gb81')].map(b=>Math.max(0,(parseFloat(b.style.top)||0)*z-6));return {st:zv.scrollTop,near:Math.min(...tops.map(t=>Math.abs(t-zv.scrollTop))),tops:tops.length,max:zv.scrollHeight-zv.clientHeight};});
T(!r.none&&r.tops>0&&(r.near<=8||r.st>=r.max-2),"11 the family tree opens on a whole row: "+JSON.stringify(r));
r=await p.evaluate(async()=>{await go210('ops','The Flow');const V=document.querySelector('#v-ops'),P=V.querySelector('.fw122'),z=P&&P.querySelector('.fz122');if(!z)return {none:1};const o={sets:(G.own||[]).filter(x=>x.k==="trap"||/safe/.test(x.spec||"")).length};
	o.more=!!document.querySelector('#mo37');o.rest=V.querySelectorAll('.rc210').length;o.fits=z.getBoundingClientRect().height<=P.getBoundingClientRect().height+1||getComputedStyle(P).overflowY==="auto";o.ov=over210('ops');
	const a=V.querySelector('.sc122.on');o.col=a?getComputedStyle(a).color:"";const b=V.querySelector('.rc210');if(b){const c=b.dataset.rc210;b.click();await new Promise(r=>setTimeout(r,800));const s=document.querySelector('#v-ops .cy122:not(.cl122)');o.open=!!s&&s.dataset.cy122===c;
		const P2=document.querySelector('#v-ops .fw122'),z2=P2.querySelector('.fz122');o.fits2=z2.getBoundingClientRect().height<=P2.getBoundingClientRect().height+1||getComputedStyle(P2).overflowY==="auto";}return o;});
T(!r.none&&!r.more&&r.fits&&r.ov.y<=2,"12 The Flow: no 'show more', the cities fit the panel: "+JSON.stringify(r));
T(r.rest===0||(r.open&&r.fits2),"12 The Flow: a chip of the rest opens its city, still on one view: "+JSON.stringify(r));
T(!r.col||r.col==="rgb(32, 20, 5)","12 The Flow: the chosen set is dark on gold: "+r.col);
r=await p.evaluate(async()=>{await go210('logistics','Distribution');const o={zero:[...document.querySelectorAll('#v9edges path')].filter(e=>/ 0,0$/.test(e.getAttribute('d'))).length};
	try{case17Add("violent","A test file.",6,"sla",{});}catch(e){}await go210('fin','Cases');o.q=/\?\?\?\?\)/.test(document.querySelector('#v-fin').innerText);o.rows=document.querySelectorAll('#v-fin [data-co17]').length;return o;});
T(r.zero===0,"13 Distribution: no arrow runs to a hidden card: "+JSON.stringify(r));
T(!r.q&&r.rows>0,"14 Cases: the people column says it in words: "+JSON.stringify(r));
r=await p.evaluate(async()=>{showTab('menu');renderPage('menu');await new Promise(r=>setTimeout(r,500));const V=document.querySelector('#v-menu'),n=document.querySelector('#mNew'),l=document.querySelector('#mImport').parentNode,z=parseFloat(getComputedStyle(V).zoom)||1;
	return {r:n.classList.contains('r'),imp:l.getBoundingClientRect().height/z,lines:[...V.querySelectorAll('button,label.btn')].filter(e=>e.offsetHeight&&e.getBoundingClientRect().height/z>47).length,ii:V.querySelectorAll('.ii').length,ov:over210('menu')};});
T(r.r&&r.imp<47&&!r.lines&&r.ii>0&&r.ov.y<=2,"15 Menu: New game is bordeaux, every button on one line, the ⓘ is there: "+JSON.stringify(r));
{const s=fs.readFileSync(FILE,'utf8');const n=(s.match(/"Operations › Estate › Open Projects/g)||[]).length+(s.match(/where:"Operations › Estate › Open Projects"/g)||[]).length;T(n===0,"16 no text sends to Operations › Estate › Open Projects: "+n);}
r=await p.evaluate(async()=>{const o={};document.querySelector('#modal').classList.remove('on');STK32.length=0;const R=BROLES.map(x=>[x.id,W2.bribes.filter(b=>b.role===x.id).length]).sort((a,b)=>b[1]-a[1])[0];o.seats=R[1];
	offRole34(R[0]);await new Promise(r=>setTimeout(r,700));const P=document.querySelector('#modal .pop'),f=P.querySelector('.foot').getBoundingClientRect(),rows=[...P.querySelectorAll('tbody tr')].filter(x=>x.querySelector('td'));
	o.rows=rows.length;o.out=rows.filter(x=>x.getBoundingClientRect().bottom>f.top+2).length;o.note=!!P.querySelector('.mo210');o.scr=[...P.querySelectorAll('*')].filter(e=>/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+4&&e.clientHeight>40).length;
	const q=document.querySelector('#oq34');q.value=rows[0].innerText.split(/\s/)[0];q.oninput();await new Promise(r=>setTimeout(r,300));o.found=[...document.querySelectorAll('#modal tbody tr')].filter(x=>x.querySelector('td')).length;
	document.querySelector('#modal').classList.remove('on');STK32.length=0;
	const t=G.own.find(x=>x.id==="own_h24");if(t){t.rented=1;t.rent45=t.rent45||1000;G.v45.nq[t.id]={d0:Math.floor(G.t),d1:Math.floor(G.t)+30,cause:"raid",t:"x",tried:[],who:"The landlord"};nqPop45(t.id);await new Promise(r=>setTimeout(r,300));
		const e=document.querySelector('#modal [data-an45="end"]');o.btn=!!e;if(e)e.click();await new Promise(r=>setTimeout(r,400));o.gone=!G.own.some(x=>x.id==="own_h24");o.shut=!document.querySelector('#modal.on .nq45');o.nq=!G.v45.nq["own_h24"];}return o;});
T(r.seats>60?(r.rows<r.seats&&r.note&&r.scr<=1/* v275: the rest scrolls */):(!r.out),"17 an official's file shows the rows its popup holds, and says so: "+JSON.stringify(r));
T(r.found>=1,"17 the search finds a seat by name: "+JSON.stringify(r));
T(r.btn&&r.gone&&r.shut&&r.nq,"17 a notice to quit closes when the lease ends: "+JSON.stringify(r));
r=await p.evaluate(async()=>{await go210('circle','Sit-downs');const e=document.querySelector('#v-circle .st46s b');return e?{ws:getComputedStyle(e).whiteSpace,mw:parseFloat(getComputedStyle(e).maxWidth)}:{none:1};});
T(!r.none&&r.ws==="normal"&&r.mw>=110,"18 Sit-downs: a seat's name may take two lines: "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v210 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
