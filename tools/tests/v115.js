/* v115: the name in levels (Lv 0 … Lv 10, the owner's costs), the daily gains from seats and buildings, the gold box in The Flow, the locks on whole levels,
   and popups part 3 (the money, missions and organisation files in the person-page frame).
   Run from tools/tests: node v115.js (H=1294 for the smaller screen; SHOTS=1 saves pictures to shots/v115/). */
const {boot,rich}=require('./pops111.js');const {LIST2}=require('./pops111b.js');const fs=require('fs');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('  ✔ '+m);}else{bad++;console.log('  ✘ '+m);}};
const LIST=fs.readFileSync(__dirname+'/pops111.js','utf8').match(/const LIST=`([\s\S]*?)`;/)[1];
const P3="ledger,deal sheet,number,reputation,blackmail,frame,search,risk,evidence board,raid heads-up,interrogation,fall guy,contract team,conquest,new corner crew,a hit,operation,get rid of a body,organisation,office,blood,the council,X asks,before the council,council request".split(",");
(async()=>{const H=+(process.env.H||1440);console.log('v115 at 2560×'+H);const {b,p,errs}=await boot(H);const ctx=p.context();
	if(process.env.SHOTS)fs.mkdirSync('shots/v115',{recursive:true});
	/* 1. the levels */
	console.log('1. the levels');
	let R=await p.evaluate(()=>{const o={};o.cost=[0,1,2,3,4,5,6,7,8,9].map(cost115);o.mo=[0,1,2,3,4,5,6,7,8,9].map(months115);o.tot=o.mo.reduce((a,b)=>a+b,0);o.start={L:{...G.v115.L},U:{...G.v115.U}};
		o.whole=OPEN115.every(x=>{const i=lvAt115(x[0],x[1]).i;return EF115[i]>=x[1]&&(i===LO115||EF115[i-1]<x[1]);});
		o.txt=lvTxt115("U",350);o.top=$("#sUnd28").textContent;
		const S=G.v115.U;S.lv=1;S.bar=0;RAW115=1;try{G.rep23.U+=0;}finally{RAW115=0;}
		apply115("U",260);o.up={...S};apply115("U",-(S.bar+.25*cost115(S.lv)+1));o.down={...S};
		S.lv=0;S.bar=0;const M=mo115();M.got.U=0;M.cut.U={};pipe115("U",1000,"📌 test");o.cap={got:M.got.U,cut:M.cut.U["📌 test"],c:cap115("U")};return o;});
	T(JSON.stringify(R.cost)==="[100,250,400,550,800,1100,1500,2000,2700,3600]"&&R.mo.every(m=>m>=2&&m<=5)&&R.tot>=30&&R.tot<=42,'the bars worked out level by level: '+R.cost.join(", ")+' (about '+R.mo.join(" · ")+' months a level with what the empire holds then; '+R.tot+' months to Lv 10)');
	T(R.start.L.lv===0&&R.start.U.lv===0,'a new game starts on Lv 0 on both names (Legal bar '+R.start.L.bar+', Underworld '+R.start.U.bar+')');
	T(R.whole,'every lock in the list opens at one whole level (no lock between two levels)');
	T(/^☠ Underworld level 6 \(you have \d+\)$/.test(R.txt)/* v281 */,'a lock reads a level: '+R.txt);
	T(/Lv 0/.test(R.top),'the top bar shows the level ('+R.top.replace(/\s+/g," ").trim()+')');
	T(R.up.lv===2&&R.up.bar===10,'a full bar lifts a level and starts the bar over (Lv 1 + 260 → Lv 2, bar 10)');
	T(R.down.lv===1&&R.down.bar===.75*250,'a quarter under the start drops back one, landing at 75% ('+JSON.stringify(R.down)+')');
	T(R.cap.got===40&&R.cap.cut===960,'one-time gains: at most 40% of the level\'s bar a month, the rest cut ('+JSON.stringify(R.cap)+')');
	/* 2. the locks on levels */
	console.log('2. the locks');
	R=await p.evaluate(()=>{const o={};o.t1=txt115("Needs Underworld name 350 and Legal reputation 30.");o.parse=parse107(o.t1).map(x=>x.k+":"+x.n).join(",");
		const b4=W2.bribes.find(x=>or342(x)===4);o.bribe=b4?bribeNeed(b4).join(" | "):"";G.v115.L={lv:0,bar:0};G.v115.U={lv:0,bar:0};o.s0=[allow41("acc"),allowL42()];
		G.v115.L={lv:5,bar:0};o.s5=[allow41("acc"),allowL42()];G.v115.U={lv:9,bar:0};o.s9=[allow41("det"),allowL42()];o.e=repUnder().earned;
		o.ok=NEED107.under.ok(750);o.no=NEED107.under.ok(900);G.v115.L={lv:0,bar:0};G.v115.U={lv:0,bar:0};return o;});
	T(/^Needs ☠ Underworld level 6 \(you have \d+\) and ⚖️ Legal level 6 \(you have \d+\)\.$/.test(R.t1)/* v281 */,'old texts read as levels: '+R.t1);
	T(R.parse==="under:350,legal:350",'❓ HOW reads the levels back ('+R.parse+')');
	T(/level 5/.test(R.bribe),'an official of rank 4 asks a level ('+R.bribe+')');
	T(R.s0.join()==="1,1"&&R.s5.join()==="3,3"&&R.s9.join()==="5,4",'the ★ we may meet come at Lv 3, 5, 7, 9 ('+[R.s0,R.s5,R.s9].map(x=>x.join("/")).join(" · ")+')');
	T(R.e===750&&R.ok&&!R.no,'the number every gate reads is the floor of the level (Lv 9 = 750)');
	/* 3. falling is told */
	R=await p.evaluate(()=>{G.v115.U={lv:2,bar:-50};NC64=null;const n=needsAll64().find(x=>x.id==="rp115:U");G.v115.U={lv:0,bar:0};return n?n.t+" — "+n.s:"";});
	T(/slipping/.test(R)&&/Lv 1/.test(R),'a bar under its start is a Needs-you card ('+R.slice(0,90)+')');
	/* 4. the daily gains, the gold box */
	console.log('3. the daily gains');await rich(p);
	R=await p.evaluate(()=>{const o={},pts115=ax=>{const S=G.v115[ax];let q=S.bar;for(let i=0;i<S.lv;i++)q+=cost115(i);for(let i=S.lv;i<0;i++)q-=cost115(i);return q;};const tr=G.own.find(x=>x.k==="trap"),cr=(G.sc24.crews||[]).filter(c=>c.trap===tr.id);const lt=G.crew.find(n=>n!=="Luis Virelli"&&!cr.some(c=>c.hustler===n));
		G.v37.lt[tr.id]=lt;cr.forEach((c,i)=>c.lm28=1000*(i+1));GD115=null;IC115C=null;o.gold=gold115().size;o.U=inc115("U");o.L=inc115("L");
		const u0=pts115("U"),l0=pts115("L"),on0=JSON.parse(JSON.stringify(G.v115.mo.on||{L:0,U:0}));G.v115.mo.got={L:0,U:0};const d=Math.floor(G.t);let n=0;while(dateOf(Math.floor(G.t)+1).d!==1){G.t+=1;dayTick(Math.floor(G.t));n++;}
		o.days=n;o.du=pts115("U")-u0;o.dl=pts115("L")-l0;o.on={L:(G.v115.mo.on||{L:0}).L-on0.L,U:(G.v115.mo.on||{U:0}).U-on0.U};G.t+=1;dayTick(Math.floor(G.t));
		o.led=(G.v53.rl||[]).filter(r=>/Seats & buildings/.test(r[3]||"")).length;o.hist=!!(G.v115.hist[0]&&G.v115.hist[0].on);
		showTab("ops");manage("ops","The Flow");const g=document.querySelector(".sfb29.crew.gd115");o.box=g?g.dataset.tip:"";o.bg=g?getComputedStyle(g).backgroundImage:"";return o;});
	const rk=R.U.rows.map(r=>r.t).join(", ");
	T(R.gold>=1,'the best hustler of a lieutenant is picked for the month');
	T(/Lieutenants/.test(rk)&&/Best hustler/.test(rk)&&/Trap houses/.test(rk)&&/Labs/.test(rk),'Underworld every day: '+R.U.rows.map(r=>r.t+" +"+r.v).join(" · "));
	T(R.L.rows.some(r=>/Holdings/.test(r.t))&&R.L.rows.some(r=>/Branch heads/.test(r.t)),'Legal every day: '+R.L.rows.map(r=>r.t+" +"+r.v).join(" · "));
	T(Math.abs(R.du-R.U.eff*R.days)<R.U.eff*2+12&&R.du>0,'the Underworld bar grew '+R.du.toFixed(1)+' in '+R.days+' days (+'+R.U.eff+' a day plus the month\'s events)');
	T(R.dl>0&&Math.abs(R.on.L-R.L.eff*R.days)<.5,'the Legal bar grew '+R.dl.toFixed(1)+' ('+R.on.L+' from seats and buildings)');
	T(R.led>=2&&R.hist,'the month closes with one ledger line a side and the month\'s record');
	T(/best hustler/.test(R.box)&&/gradient/.test(R.bg),'The Flow: the gold box, with its tip ('+R.box.slice(0,70)+'…)');
	if(process.env.SHOTS)await p.screenshot({path:'shots/v115/flow_'+H+'.png'});
	/* the story receipt reads the name as progress on the bar (live and in a dry run's copy) */
	R=await p.evaluate(()=>{const M=mo115();M.got.U=0;const a=snap112(G);G.rep23.U+=5;const b=snap112(G);const c=JSON.parse(JSON.stringify(G)),x=snap112(c);c.rep23.U+=7;const y=snap112(c);return {live:Math.round((b.U-a.U)*10)/10,dry:Math.round((y.U-x.U)*10)/10};});
	T(R.live===5&&R.dry===7,'the story receipt sees the name move: +'+R.live+' live, +'+R.dry+' in a dry run (not the level\'s floor)');
	/* 5. the breakdown */
	R=await p.evaluate(()=>{$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}G.ui.t53="";full53("name|U");return new Promise(res=>setTimeout(()=>{const P=$("#modal.on > .pop");const r=P.getBoundingClientRect();
		res({lv:P.querySelectorAll(".lr115").length,cur:!!P.querySelector(".lr115.cur"),inc:!!P.querySelector(".in115"),fit:r.bottom<=innerHeight+2&&r.top>=-2,f:P.dataset.f114,ring:[...P.querySelectorAll(".rg114")].map(x=>x.textContent.replace(/\s+/g," ").trim()).join(" | ")});},400));});
	T(R.lv>=11&&R.cur&&R.inc,'🪜 Levels: Lv 10 down to Lv 0, YOU ARE HERE, what pays every day ('+R.lv+' rows)');
	T(R.f==="rep"&&R.fit&&!/undefined/.test(R.ring),'the breakdown in the file frame, fits ('+R.ring+')');
	if(process.env.SHOTS)await p.screenshot({path:'shots/v115/levels_'+H+'.png'});
	/* 6. popups part 3 */
	console.log('4. popups part 3');await p.evaluate(()=>{try{if(!G.v27.off.length)jOffer27(Object.keys(JK27)[0],{});}catch(e){}});
	for(const n of P3){const r=await p.evaluate(([L,L2,n])=>{const all=eval(L).concat(eval(L2));const x=all.find(y=>y[0]===n);if(!x)return "no opener";try{STK32.length=0;}catch(e){}const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{x[1]();}catch(e){return "ERR "+e.message;}
		return new Promise(res=>setTimeout(()=>{const P=$("#modal.on > .pop");if(!P)return res("none");const r=P.getBoundingClientRect();let sc=0;P.querySelectorAll("*").forEach(e=>{if(e.scrollHeight>e.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.clientHeight>40&&!e.closest(".st114,[hidden]"))sc++;});
			res({f:P.dataset.f114||"",pic:!!P.querySelector(".pi114 svg"),rings:P.querySelectorAll(".pi114 .rr114").length,x:P.querySelectorAll(".x62,.x111").length,fit:r.bottom<=innerHeight+2&&r.top>=-2&&r.right<=innerWidth+2,sc});},400));},[LIST,LIST2,n]);
		if(typeof r==="string"){T(false,n+': '+r);continue;}
		/* v347: Who has what is a page of its own; v354: the board is its own picture */const own=n==='number'||n==='evidence board';T((own||r.f&&r.pic)&&r.x>=1&&r.fit&&r.sc<=1/* v275: 22 px, one list may roll */,n+': the file frame ('+r.f+'), picture, ✕, fits, no inner scroll'+((own||r.f&&r.pic)&&r.x>=1&&r.fit&&r.sc<=1?'':' '+JSON.stringify(r)));
		if(["deal sheet","contract team","get rid of a body","organisation","office","reputation","ledger"].includes(n))T(r.rings>=1,n+': rings ('+r.rings+')');
		if(process.env.SHOTS)await p.screenshot({path:'shots/v115/p3_'+n.replace(/\W+/g,"_")+'_'+H+'.png'});}
	/* the body's locked ways behind the rail */
	R=await p.evaluate(([L,L2])=>{const x=eval(L).concat(eval(L2)).find(y=>y[0]==="get rid of a body");$("#modal").classList.remove("on");x[1]();return new Promise(res=>setTimeout(()=>{const P=$("#modal.on > .pop"),b=P.querySelector('[data-op114="lk"]');
		const main=P.querySelectorAll(".mb114 tr.lk").length;if(b)b.click();setTimeout(()=>res({b:!!b,main,ov:!!P.querySelector(".ov114:not([hidden]) table.lk115 tr")}),300);},400));},[LIST,LIST2]);
	T(R.b&&!R.main&&R.ov,'get rid of a body: the ways not open yet behind 🗝️ in the rail, open in the panel');
	/* 7. the old save */
	console.log('5. the old save');
	await p.evaluate(async()=>{$("#modal").classList.remove("on");if(typeof SQ31!=="undefined")await SQ31;const g=JSON.parse(JSON.stringify(G));delete g.v115;g.rep23.U=400;g.rep23.L=-300;save=function(){};localStorage.setItem(SAVE_KEY,JSON.stringify(g));});
	await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v115,null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(1500);
	const R2=await p.evaluate(()=>({U:G.v115.U,L:G.v115.L,top:$("#sUnd28")&&$("#sUnd28").textContent}));
	T(R2.U.lv===6&&R2.U.bar===750&&R2.L.lv===-2,'an old save converts its name to a level and a bar (Underworld 400 → Lv 6 at 750 / 1,500; Legal −300 → Lv −2: '+JSON.stringify([R2.U,R2.L])+')');
	/* 8. the map window */
	console.log('6. the map window');
	const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=="undefined"&&G&&G.v115,null,{timeout:60000});await mw.waitForTimeout(1500);
	const R3=await mw.evaluate(()=>({lv:typeof lvTxt115==="function"?lvTxt115("U",350):"",e:repUnder().earned}));
	T(/^☠ Underworld level 6 \(you have \d+\)$/.test(R3.lv),'the map window reads the same levels');
	T(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
	console.log(`\nv115: ${ok} ✔, ${bad} ✘`);await b.close();process.exit(bad?1:0);})();
