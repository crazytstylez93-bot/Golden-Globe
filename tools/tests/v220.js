// v220 (Session 115): gifts, the wedding, the city derby, the street remembers. Everything is set by hand; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	v130Fix().mig=1;v213Fix();v214Fix();v215Fix();v217Fix();v218Fix();const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,3).map(d=>d.id);
	window.C220=D.map((dist,i)=>{const h=hand24("enforcer",dist),dl=[0,1].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id:"t220_"+i,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;});
	C220.forEach(c=>ppl214(c).forEach(n=>{G.recruits[n].loy=50;CREWSTATS[n]=[2,2,2,2,null];}));const V=v212Fix();C220.forEach((c,i)=>{V.out[c.id]=(3-i)*100000;});V.yr=dateOf(Math.floor(G.t)).y;STC212=null;G.cash=5e6;G.dirty=5e6;
	window.CR=hand24("enforcer",D[0]);cmd43c=function(){return "";};crown43c=function(c){return c==="Los Angeles"?CR:"";};
	const _f=frac;frac=function(){const a=arguments;if(a[1]==="feel215")return .99;return _f.apply(this,arguments);};});
console.log("seed "+await p.evaluate(()=>G.seed));let r;
/* gifts */
r=await p.evaluate(async()=>{const o={st:G.v220===undefined},n=C220[2].dealers[0];o.luis=giftSt220("Luis Virelli")!==""&&giftSt220("Nobody At All")!=="";o.can=giftSt220(n,"watch");
	gift220(n);await new Promise(r=>setTimeout(r,350));const m=document.querySelector('#modal');o.rows=m.querySelectorAll('.gl220').length;o.btn=m.querySelectorAll('[data-gf220]').length;o.wd=m.querySelectorAll('[data-wd220]').length;const R=m.firstElementChild.getBoundingClientRect();o.fit=R.bottom<=innerHeight+1&&R.right<=innerWidth+1;window.N220=n;return o;});
T(r.st&&r.luis&&r.can===""&&r.rows===5/* v228: the birthday */&&r.btn===3&&r.wd===1&&r.fit,"a gift for a person of ours: three gifts and the wedding's list: "+JSON.stringify(r));
await p.evaluate(()=>{window.M0=clean()+G.dirty;window.L0=G.recruits[N220].loy;window.Y0=yr340(N220,"dinner").l;});
await p.click('#modal [data-gf220$="|dinner"]');await p.waitForTimeout(350);
r=await p.evaluate(()=>({sheet:!!document.querySelector('#deal72')&&getComputedStyle(document.querySelector('#deal72')).display!=="none",given:!!((G.v220.g[N220]||{}).dinner)}));
T(r.sheet&&!r.given,"a gift goes through the deal sheet first");
await p.click("#deal72 [data-d72='ok']");await p.waitForTimeout(450);
r=await p.evaluate(()=>{const o={},n=N220;o.pay=Math.round(M0-clean()-G.dirty);o.loy=G.recruits[n].loy-L0===Y0&&Y0>0;o.c=((G.v50.ly[n]||{}).c)||0;o.nm=name218(n).v;o.again=giftSt220(n,"dinner");o.st=(G.v220.st[n]||[]).map(x=>x.t).join("|");
	const m=document.querySelector('#modal');o.left=m.querySelectorAll('[data-gf220]').length;o.give=give220(n,"dinner");m.classList.remove('on');STK32.length=0;return o;});
T(r.pay===600&&r.loy&&r.c===2&&r.nm===3&&/365 days/.test(r.again)&&r.left===2&&r.give===false&&/dinner at the family table/.test(r.st),"the dinner: paid, loyalty, La Cattedrale, the name, once a year, a line under the person: "+JSON.stringify(r).slice(0,150));
/* the wedding */
r=await p.evaluate(()=>{const o={},top=C220[0].hustler,sec=C220[1].hustler,d=N220,x=C220[2].lookout;o.why=[invited220(top),invited220(sec),invited220(x)].join("|");G.v220.inv[x]=1;o.g=guests220();o.in=o.g.includes(top)&&o.g.includes(sec)&&o.g.includes(x)&&!o.g.includes(C220[2].hustler);o.first=o.g[0]===x;
	const b0=((G.v50.ly[top]||{}).b)||0;const p={n:"Test Cousin",sp:""};const _a=famAdd22;famAdd22=function(){};try{famWed22(p,rng("t220"),"");}catch(e){o.err=e.message;}famAdd22=_a;o.sp=!!p.sp;
	o.b=(((G.v50.ly[top]||{}).b)||0)-b0;o.nm=name218(x).v;o.line=(G.v220.st[top]||[]).some(s=>/A guest at the wedding of/.test(s.t));o.clear=Object.keys(G.v220.inv).length;delete o.g;return o;});
T(/platinum crew\|the hustler of a gold crew\|$/.test(r.why)&&r.in&&r.first,"the wedding invites by itself: gold and platinum hustlers, a name in the city, the list by hand: "+r.why);
T(r.sp&&r.b===2&&r.nm===2&&r.line&&r.clear===0,"a family wedding: the guests gain with both houses, a name, a line; the list is used up: "+JSON.stringify(r).slice(40));
/* the derby */
r=await p.evaluate(()=>{const o={},d=Math.floor(G.t);o.none=Object.keys(G.v220.dn).length;C220[0].kh222=Array(12).fill(10);C220[1].kh222=[4,4,4,4,0,0,0,0,4,4,4,4];o.base=base222(C220[0])+":"+base222(C220[1]);const N=derbyStart220(d);o.n=N.join(",");const D=G.v220.dn["Los Angeles"];o.pair=D.a+">"+D.b+":"+D.k;
	C220[0].kw222=10;C220[1].kw222=6;crewWeek24(d);o.va=D.va;o.vb=D.vb;o.line=derbyLine220("Los Angeles").replace(/<[^>]+>/g,"").replace(/\s+/g," ").slice(0,140);
	const h0=G.v212.hall.length,w=C220[1],l0=G.recruits[w.hustler].loy,m0=clean()+G.dirty,x0=w.xp;const out=derbyEnd220(d);o.w=out[0].w;const e=G.v212.hall[G.v212.hall.length-1];o.hall=G.v212.hall.length-h0;o.m=e.m;o.tx=e.tx;o.key=key212(e);
	o.loy=G.recruits[w.hustler].loy-l0;o.prize=Math.round(m0-clean()-G.dirty);o.xp=w.xp-x0>=2;o.nm=name218(w.hustler).v>=5;o.g=G.v215.g["t220_0|t220_1"];o.gone=!G.v220.dn["Los Angeles"];o.st=(G.v220.st[w.hustler]||[]).some(s=>/Won the city derby/.test(s.t))&&(G.v220.st[C220[0].hustler]||[]).some(s=>/Lost the city derby/.test(s.t));
	/* a young crew: plain kilos */derbyStart220(d);const E=G.v220.dn["Los Angeles"];C220[1].kh222=[1];E.bb=base222(C220[1]);E.va=30;E.vb=20;E.w=1;o.plain=dval220(E,C220[0],"a")+":"+dval220(E,C220[1],"b")+":"+dshow220(E,"b");delete G.v220.dn["Los Angeles"];return o;});
T(r.none===0&&r.n==="Los Angeles"&&r.pair==="t220_0>t220_1:kg"&&r.base==="10:4"&&r.va===10&&r.vb===6&&/The derby runs/.test(r.line)&&/10 kg \(\+0% on its own average\) — 6 kg \(\+50%/.test(r.line),"the derby (v222): kilos a week against the crew's own average — the best 8 of its last 12 weeks: "+r.line);
T(r.w==="t220_1"&&r.hall===1&&r.m==="d"&&/Won the derby of \d+ against/.test(r.tx)&&/crew_\d+_los_angeles_d/.test(r.key)&&r.loy===3&&r.prize===25000&&r.xp&&r.nm&&r.g===2&&r.gone&&r.st,"the winner hangs in the Hall with a prize; the loser holds it against him; both have their line: "+r.tx);
T(r.plain==="30:20:20 kg","a crew with fewer than four weeks behind it: plain kilos decide: "+r.plain);
/* the Hall, the league, the file */
r=await p.evaluate(async()=>{const o={};G.ui.hf79="lg";manage("missions","Hall of Fame");await new Promise(r=>setTimeout(r,650));const P=document.querySelector('#v-missions'),card=P.querySelector('.hc212.m-d');o.card=!!card&&/DERBY/.test(card.innerText)&&/prize/.test(card.innerText);o.ov=P.scrollHeight-P.clientHeight;
	o.prompt=/winner of the city derby/.test(prompts212());league212("Los Angeles");await new Promise(r=>setTimeout(r,300));const m=document.querySelector('#modal');o.db=!!m.querySelector('.db220')&&!m.querySelector('[data-dm220]');o.dm=/in kilos, each against its own average/.test(m.querySelector('.db220').innerText)?"kg":"";const R=m.firstElementChild.getBoundingClientRect();o.fit=R.bottom<=innerHeight+1;
	m.classList.remove('on');STK32.length=0;crew218("t220_0");await new Promise(r=>setTimeout(r,300));o.gb=m.querySelectorAll('.cr218 .gb220').length;m.classList.remove('on');STK32.length=0;
	/* the stories of a year, a sit-down, a promotion */const top=C220[0];close212(G.v212.yr);o.med=(G.v220.st[top.hustler]||[]).some(s=>/^Platinum \d+ in Los Angeles under Crown /.test(s.t));o.mem=(G.v220.st[top.dealers[0]]||[]).some(s=>/in .* crew\.$/.test(s.t));
	const I={id:"z",k:"skim",city:"Los Angeles",a:"t220_2",b:"t220_1",an:C220[2].hustler,bn:C220[1].hustler,d:0,lvl:"table",st:"open",t:1,tries:0,due:0,x:[]};G.v217.inc.push(I);rule217("z","fine");o.tbl=(G.v220.st[I.an]||[]).some(s=>/Was given right at a meeting/.test(s.t))&&(G.v220.st[I.bn]||[]).some(s=>/Was ruled against/.test(s.t));
	const c=C220[2],old=c.hustler;quiet13(()=>promote24(old,"lt",c.dist));o.pro=(G.v220.st[old]||[]).some(s=>/Made lieutenant of/.test(s.t))&&(G.v220.st[c.hustler]||[]).some(s=>/Took over/.test(s.t));
	story220(old);await new Promise(r=>setTimeout(r,300));o.pop=m.querySelectorAll('tr').length>=3&&/THE STREET REMEMBERS/.test(m.innerText);m.classList.remove('on');STK32.length=0;
	for(let i=0;i<20;i++)st220(old,"x"+i);o.cap=G.v220.st[old].length;
	const s2=JSON.parse(JSON.stringify(G));delete s2.v220;try{const U=upgrade(s2);o.old=!(U||s2).v220;}catch(x){o.old="ERR "+x.message;}o.tut=/THE STREET REMEMBERS/.test(TUTOR["crew|Bone 17 Tree"]);return o;});
T(r.card&&r.ov<=2&&r.prompt&&r.db&&r.dm==="kg"&&r.fit&&r.gb>=4,"the derby's card in the Hall and its picture prompt; the derby's line in the league (kilos, no choice); 🎁 on the crew's page: "+JSON.stringify(r).slice(0,90));
T(r.med&&r.mem&&r.tbl&&r.pro&&r.pop&&r.cap===14,"the street remembers: the medal under its Crown, the table, the promotion and the heir — in a page of its own, the newest fourteen: "+JSON.stringify(r).slice(80,200));
T(r.old===true&&r.tut,"an old save loads; the ⓘ explains it");
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v220 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
