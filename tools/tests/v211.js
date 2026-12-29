// v211 (Session 115): the owner's three pictures.
// 1. Bone 17 Tree: every crew box is lined in purple (a living line); 🏆 counts the hustler's best months. (The gold line: v212's league.)
// 2. The Wall: 20 names on the left, the same 20 as portraits in the middle, NEXT / PREVIOUS, a new filter starts at the first page;
//    the portraits stay inside their room, the page does not scroll, the seats and AUTO-FILL stand, a name opens the file.
// 3. The legend of the skills: Recruit (left column, clear of the Well box), By Job, and every list that shows skill chips.
// Crews and hands are made by hand in the test; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};
	window.go211=async(t,sec)=>{try{document.querySelector('#modal').classList.remove('on');STK32.length=0;shut182();}catch(e){}manage(t,sec);await new Promise(r=>setTimeout(r,650));};
	window.over211=t=>{const V=document.querySelector('#v-'+t);return {y:V.scrollHeight-V.clientHeight,x:V.scrollWidth-V.clientWidth};};});
console.log("seed "+await p.evaluate(()=>G.seed));
let r;
/* ---------- 1. the hustler's box (since v212 the gold line is the city league's: v212.js) ---------- */
r=await p.evaluate(async()=>{const o={};v130Fix().mig=1;window.H211=[0,1,2].map(()=>hand24("enforcer","sla"));
	H211.forEach((n,i)=>G.sc24.crews.push({id:"t211_"+i,dist:"sla",trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:n,dealers:[],lookout:"",xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0}));
	const win=i=>G.sc24.best.push({d:Math.floor(G.t),id:"t211_"+i,n:H211[i],dist:"sla",e:1000,bonus:100});G.sc24.best=[];win(0);win(1);win(0);
	G.ui.b107="Los Angeles";await go211('crew','Bone 17 Tree');const C=[...document.querySelectorAll('#v-crew .cw107')];o.n=C.length;o.medal=C.filter(x=>x.classList.contains('md212')).length;
	o.purple=getComputedStyle(C[0]).borderTopColor;o.anim=getComputedStyle(C[0],'::before').animationName;
	o.bm=[...document.querySelectorAll('#v-crew .bm211')].map(e=>e.textContent.trim()).join("|");o.tip=/best month/.test(C[0].dataset.tip||"");o.ov=over211('crew');return o;});
T(r.n>=3&&r.medal===0&&r.purple==="rgb(154, 90, 216)"&&r.anim==="cw211","every crew box has the living purple line (no output yet: no medal): "+JSON.stringify(r));
T(/🏆 2/.test(r.bm)&&/🏆 1/.test(r.bm)&&r.tip&&r.ov.y<=2&&r.ov.x<=2,"🏆 counts the best months on the box and in its hover: "+JSON.stringify(r));
/* ---------- 2. the Wall ---------- */
r=await p.evaluate(async()=>{const o={};for(let i=0;i<45;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}G.ui.wf26="free";await go211('crew','Wall');
	const V=document.querySelector('#v-crew'),P=V.querySelector('.wl26'),m=P.querySelector('.wm211').getBoundingClientRect();const names=()=>[...document.querySelectorAll('#v-crew .wb211')].map(e=>e.dataset.wn211),faces=()=>[...document.querySelectorAll('#v-crew .fc26')].map(e=>e.dataset.fc26);
	o.free=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle").length;o.names=names().length;o.same=names().join("|")===faces().join("|");o.nav=P.querySelector('.wv211').innerText.replace(/\s+/g," ");o.prev=!P.querySelector('[data-wp211="-1"]')&&P.querySelectorAll('.wo211').length===1;
	const F=[...P.querySelectorAll('.fc26')].filter(x=>x.offsetParent);/* v275: a few at a time, + more */o.cut=F.filter(x=>{const q=x.getBoundingClientRect();return q.bottom>m.bottom+2||q.right>m.right+2||q.left<m.left-2;}).length;o.drag=F.every(x=>x.getAttribute('draggable')==="true");
	const fr=P.querySelector('.wf26').getBoundingClientRect();o.fill=Math.max(fr.width/m.width,fr.height/m.height);o.ov=over211('crew');o.bx=!!V.querySelector('.bx78');o.af=!!V.querySelector('[data-afall43c]');o.seats=V.querySelectorAll('.ws26 .st26').length;o.first=names()[0];
	P.querySelector('[data-wp211="1"]').click();await new Promise(r=>setTimeout(r,650));o.nav2=document.querySelector('#v-crew .wv211').innerText.replace(/\s+/g," ");o.first2=names()[0];o.same2=names().join("|")===faces().join("|");o.ov2=over211('crew');
	const all=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");o.order=all[0]===o.first&&all[20]===o.first2;
	document.querySelector('#v-crew [data-wp211="1"]').click();await new Promise(r=>setTimeout(r,650));o.last=names().length;o.next=!document.querySelector('#v-crew [data-wp211="1"]');
	G.ui.wf26="all";renderPage("crew");await new Promise(r=>setTimeout(r,650));o.reset=G.ui.wp211===0;
	document.querySelector('#v-crew .wb211').click();await new Promise(r=>setTimeout(r,500));o.file=document.querySelector('#modal').classList.contains('on');document.querySelector('#modal').classList.remove('on');STK32.length=0;return o;});
T(r.names===20&&r.same&&/1–20 of /.test(r.nav)&&r.prev,"the Wall: twenty names on the left, the same twenty as portraits: "+JSON.stringify(r));
T(r.cut===0&&r.fill>.8&&r.drag&&r.ov.y<=2&&r.ov.x<=2&&!r.bx,"the portraits fill their room and stay inside it; nothing scrolls: "+JSON.stringify({cut:r.cut,fill:r.fill,ov:r.ov,bx:r.bx}));
T(r.af&&r.seats>0,"the empty seats and AUTO-FILL still stand on the right: "+r.seats);
T(/21–40 of /.test(r.nav2)&&r.same2&&r.order&&r.ov2.y<=2,"NEXT 20 brings the next twenty, list and portraits together: "+JSON.stringify({nav2:r.nav2,order:r.order}));
T(r.last===r.free-40&&r.next,"the last page holds the rest and NEXT rests: "+JSON.stringify({last:r.last,free:r.free}));
T(r.reset&&r.file,"a new filter starts at the first page; a name opens the file: "+JSON.stringify({reset:r.reset,file:r.file}));
/* ---------- 3. the legend ---------- */
r=await p.evaluate(async()=>{const o={};await go211('crew','Recruit');const V=document.querySelector('#v-crew'),box=V.querySelector('.rs77'),l=box&&box.querySelector('.lg211'),w=box&&box.querySelector('.wl77');
	if(l){o.rows=l.querySelectorAll('.lr211 span').length;o.vis=!l.hidden&&l.offsetHeight>0;o.in=l.getBoundingClientRect().bottom<=box.getBoundingClientRect().bottom;o.clear=!w||w.getBoundingClientRect().bottom<=l.getBoundingClientRect().top+1;o.txt=l.innerText.replace(/\s+/g," ").slice(0,260);}o.ov=over211('crew');
	await go211('crew','By Job');const P=document.querySelector('#v-crew .rol125'),j=P&&P.querySelector('.lg211');o.job=j?(j.hidden?"hidden":j.getBoundingClientRect().bottom<=P.getBoundingClientRect().bottom+1?"in":"out"):"none";o.jov=over211('crew');
	o.row=legend211("list","row");const hl=ORIG26.pages.crew("The List"),hp=ORIG26.pages.crew("Prison List");o.list=(hl.indexOf('class="sv99"')>=0)===(hl.indexOf('lg211 row')>=0);o.pz=(hp.indexOf('class="sv99"')>=0)===(hp.indexOf('lg211 row')>=0);
	for(const s of ["The List","Prison List","Poaching"]){await go211('crew',s);o["ov_"+s]=over211('crew').y;}return o;});
T(r.rows===6&&(!r.vis/* no room beside the wells: it steps aside */||r.in&&r.clear)&&/Combat/.test(r.txt)&&/Loyalty/.test(r.txt)&&r.ov.y<=2,"Recruit: the legend of the six icons stands lower left, clear of the Well box: "+JSON.stringify(r).slice(0,300));
T(r.job!=="out"&&r.job!=="none"&&r.jov.y<=2,"By Job: the legend stands under the jobs when there is room ("+r.job+")");
T(/💪/.test(r.row)&&/🕶️/.test(r.row)&&/try-out/.test(r.row)&&r.list&&r.pz,"a list with skill chips carries its legend, a list without them none");
T(r["ov_The List"]<=2&&r["ov_Prison List"]<=2&&r["ov_Poaching"]<=2,"the three lists stay on one view: "+JSON.stringify([r["ov_The List"],r["ov_Prison List"],r["ov_Poaching"]]));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v211 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
