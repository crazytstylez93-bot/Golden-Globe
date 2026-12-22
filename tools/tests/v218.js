// v218 (Session 115): a name of one's own — the hustler's name, the heir, mentors, jealousy. Everything is set by hand; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	v130Fix().mig=1;v213Fix();v214Fix();v215Fix();const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,3).map(d=>d.id);
	window.C218=D.map((dist,i)=>{const h=hand24("enforcer",dist),dl=[0,1,2].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id:"t218_"+i,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;});
	C218.forEach(c=>ppl214(c).forEach(n=>{G.recruits[n].loy=50;CREWSTATS[n]=[2,2,2,2,null];}));const V=v212Fix();C218.forEach((c,i)=>{V.out[c.id]=(3-i)*100000;});V.yr=dateOf(Math.floor(G.t)).y;STC212=null;G.cash=5e6;G.dirty=5e6;
	cmd43c=function(){return "";};crown43c=function(){return "";};
	/* the last crew admires the first; every other look is a grudge */const _f=frac;frac=function(){const a=arguments;if(a[1]==="feel215")return a[2]==="t218_2"&&a[3]==="t218_0"?0:.99;return _f.apply(this,arguments);};});
console.log("seed "+await p.evaluate(()=>G.seed));let r;
/* the name */
r=await p.evaluate(()=>{const o={st:G.v218===undefined},top=C218[0],h=top.hustler;o.n0=name218(h).v;o.live=name218(h,1).v;give213(top.id,"s");o.bon=name218(h).v;
	G.v212.hall=[];close212(G.v212.yr);o.med=name218(h).v;o.mem=name218(top.dealers[0]).v;o.t=name218(h).t;o.chip=/nc218 t2/.test(nchip218(h));o.second=name218(C218[1].hustler).v;
	const V=v212Fix();C218.forEach((c,i)=>{V.out[c.id]=(3-i)*100000;});STC212=null;return o;});
T(r.st&&r.n0===0&&r.live===1&&r.bon===1&&r.med===13&&r.mem===6&&r.second===9,"a bonus, a year-end medal (half for the crew behind) and a crew that looks up make a name: "+JSON.stringify(r));
T(r.t===1&&!r.chip,"13 is 'known on the corner': "+r.t);
r=await p.evaluate(()=>{const o={},top=C218[0],h=top.hustler;const I={id:"x",rule:"fine",an:h,bn:C218[1].hustler};tbl218(I,true);o.won=name218(h).v;o.lost=name218(C218[1].hustler).v;tbl218(I,null);o.same=name218(h).v;
	G.sc24.lt[top.dist]=h;RC214=null;const a=resp214(h,"b");const sv=V218.resp;V218.resp=0;RC214=null;const z=resp214(h,"b");V218.resp=sv;RC214=null;o.resp=a.v-z.v;o.u=a.u;delete G.sc24.lt[top.dist];return o;});
T(r.won===15&&r.lost===6&&r.same===15,"a sit-down won or lost counts; nobody pays, nothing counts: "+JSON.stringify(r));
T(r.u>0&&r.resp===4,"the name goes with him: as a lieutenant those under him respect it (+2 a step): "+r.resp);
/* the heir */
r=await p.evaluate(()=>{const o={},c=C218[1],old=c.hustler,best=c.dealers[1];CREWSTATS[best]=[4,4,4,4,null];const n0=c.dealers.length;quiet13(()=>promote24(old,"lt",c.dist));o.heir=c.hustler===best;o.n=c.dealers.length===n0;o.nw=c.dealers[c.dealers.length-1];o.newOk=!!G.recruits[o.nw]&&crewStatus(o.nw)!=="idle";o.lt=G.sc24.lt[c.dist]===old;o.keep=name218(old).v;
	const d=c.dealers[0],h=c.hustler,l0=G.recruits[h].loy;o.sw=swap218(c.id,d);o.swOk=c.hustler===d&&c.dealers[0]===h;o.snub=G.recruits[h].loy-l0;o.no=swap218(c.id,"Nobody");swap218(c.id,h);delete G.sc24.lt[c.dist];return o;});
T(r.heir&&r.n&&r.newOk&&r.lt&&r.keep===6,"a hustler is promoted: the best of the crew takes over, a new hand joins, and his name goes with him: "+JSON.stringify(r).slice(0,110));
T(r.sw&&r.swOk&&r.snub===-8&&r.no===false,"by my word another leads the crew; the old hustler goes back on the corner");
/* mentors */
r=await p.evaluate(()=>{const o={},last=C218[2],top=C218[0];C218.forEach(c=>{c.xp=0;c.xm218=0;c.xd215=0;c.xc212=0;});const sv=V215.xp;V215.xp=0;V215.seenXp=0;const d=Math.floor(G.t);for(let i=0;i<4;i++)week218(d);V215.xp=sv;o.xp=last.xp;o.mt=last.mt218===top.id;o.none=C218[1].mt218===undefined&&C218[1].xp===0;
	const m0=G.v218.p[top.hustler].ment;month218();month218();o.ment=G.v218.p[top.hustler].ment-m0;return o;});
T(r.xp===1&&r.mt&&r.none&&r.ment===2,"a crew with an idol learns from it by itself; the idol's hustler makes a name month by month: "+JSON.stringify(r));
/* jealousy */
r=await p.evaluate(async()=>{const o={},c=C218[0],d=c.dealers[0],e=c.dealers[1],day=Math.floor(G.t);CREWSTATS[d]=[5,5,5,5,null];G.recruits[d].loy=50;G.v218.j={};G.v218.ask={};const n0=(G.alerts||[]).length;
	for(let i=0;i<5;i++)week218(day);o.j5=G.v218.j[d];o.e=G.v218.j[e]||0;o.ask5=!!G.v218.ask[d];week218(day);o.ask=!!G.v218.ask[d];o.j=G.v218.j[d];
	G.recruits[d].loy=80;const j0=G.v218.j[d];week218(day);o.calm=G.v218.j[d]-j0;G.recruits[d].loy=50;
	o.nu=nums218(d).ok;c.lvl=1;o.why=nums218(d).why;o.line=/wants a crew of/.test(askLine218("Los Angeles"));
	document.querySelector('#modal').classList.remove('on');STK32.length=0;league212("Los Angeles");await new Promise(r=>setTimeout(r,300));o.btn=document.querySelectorAll('#modal [data-cw218]').length;document.querySelector('#modal [data-cw218="'+c.id+'"]').click();await new Promise(r=>setTimeout(r,400));
	const m=document.querySelector('#modal');o.rows=m.querySelectorAll('.cr218').length;o.askRow=m.querySelectorAll('.cr218.ask').length;o.word=(m.querySelector('[data-ow218]')||{innerText:""}).innerText;o.sw=m.querySelectorAll('[data-sw218]').length;const R=m.firstElementChild.getBoundingClientRect();o.fit=R.bottom<=innerHeight+1&&R.right<=innerWidth+1;
	o.wide=[...m.querySelectorAll('.cr218')].every(x=>x.scrollWidth<=x.clientWidth+1);return o;});
T(r.j5===10&&r.e===0&&!r.ask5&&r.ask&&r.j===12&&r.calm===-1,"a dealer better than his hustler in a medal crew grows jealous week by week and asks at 12; loyalty calms it: "+JSON.stringify(r).slice(0,90));
T(r.line&&r.btn===3&&r.rows===5&&r.askRow===1&&/BY MY WORD/.test(r.word)&&/level 1/.test(r.why)&&r.sw===2&&r.fit&&r.wide,"the crew's page: its people, the one who asks, the numbers or 👑 by my word; it fits: "+JSON.stringify(r).slice(90,330));
r=await p.evaluate(()=>{const o={},c=C218[0],d=c.dealers[0],e=c.dealers[1],day=Math.floor(G.t);const l0=G.recruits[d].loy,m0=clean()+G.dirty;pay218(d);o.pay=Math.round(m0-clean()-G.dirty);o.loy=G.recruits[d].loy-l0;o.quiet=!G.v218.ask[d]&&!G.v218.j[d];
	G.v218.ask[d]={d:day-V218.jl.wait,id:c.id};const xp0=(c.xp=20);week218(day);o.walk=!c.dealers.includes(d)&&c.dealers.length===3&&crewStatus(d)==="idle";o.xp=c.xp;
	const f=c.dealers[1];G.v218.ask[f]={d:day,id:c.id};c.lvl=2;o.nu=nums218(f).ok;crewOpen25=function(){};o.own=own218(f);o.out=!c.dealers.includes(f)&&c.dealers.length===3&&!!G.v218.own[f];
	const s=JSON.parse(JSON.stringify(G));delete s.v218;try{const U=upgrade(s);o.old=!(U||s).v218;}catch(x){o.old="ERR "+x.message;}o.tut=/A NAME OF ONE'S OWN/.test(TUTOR["crew|Bone 17 Tree"]);return o;});
T(r.pay===8000&&r.loy===6&&r.quiet,"paid to stay: the wish is quiet: "+r.pay);
T(r.walk&&r.xp===17&&r.nu&&r.own&&r.out,"unanswered for eight weeks he walks; with the numbers he gets his own crew and a new hand takes his place: "+JSON.stringify(r).slice(40,140));
T(r.old===true&&r.tut,"an old save loads; the ⓘ explains it");
/* the pay button goes through the deal sheet (a real click) */
await p.evaluate(()=>{const c=C218[0],d=c.dealers[2];G.v218.ask[d]={d:Math.floor(G.t),id:c.id};window.PD=d;window.PM=clean()+G.dirty;document.querySelector('#modal').classList.remove('on');STK32.length=0;crew218(c.id);});await p.waitForTimeout(350);
await p.click('#modal [data-py218]');await p.waitForTimeout(350);const sh=await p.evaluate(()=>!!document.querySelector('#deal72 [data-d72="ok"]')&&!!G.v218.ask[PD]);
await p.click("#deal72 [data-d72='ok']");await p.waitForTimeout(450);r=await p.evaluate(()=>({pay:Math.round(PM-clean()-G.dirty),quiet:!G.v218.ask[PD],page:!!document.querySelector('#modal.on .cr218')}));
T(sh&&r.pay===8000&&r.quiet&&r.page,"PAY goes through the deal sheet and the crew's page comes back: "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v218 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
