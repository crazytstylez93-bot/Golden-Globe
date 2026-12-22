// v213 (Session 115): the bonus by hand for a medal crew, and a home for a champion of the Hall of Fame.
// Crews, outputs and money are set by hand; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	window.go213=async(t,sec)=>{try{document.querySelector('#modal').classList.remove('on');STK32.length=0;shut182();}catch(e){}manage(t,sec);await new Promise(r=>setTimeout(r,650));};
	v130Fix().mig=1;const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,6).map(d=>d.id);
	window.C213=D.map((dist,i)=>{const h=hand24("enforcer",dist),dl=[0,1].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id:"t213_"+i,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;});
	const V=v212Fix();C213.forEach((c,i)=>{V.out[c.id]=(6-i)*100000;});V.yr=dateOf(Math.floor(G.t)).y;STC212=null;G.cash=5e6;G.dirty=5e6;});
console.log("seed "+await p.evaluate(()=>G.seed));let r;
/* ---------- 1. who may be given what ---------- */
r=await p.evaluate(()=>{const o={st:G.v213===undefined};o.may=C213.map(c=>{const m=medal212(c);return m?V213.may[m].join(""):"-";}).join(",");o.no=bonusSt213(C213[4]);o.yes=bonusSt213(C213[0]);
	const m0=clean()+G.dirty;o.big=give213("t213_3","x");o.none=give213("t213_4","s");o.paid0=m0-(clean()+G.dirty);return o;});
T(r.st&&r.may==="smlx,sml,sm,s,-,-","the better the place, the larger the sizes: platinum four, gold three, silver two, bronze one: "+r.may);
T(r.yes===""&&/medal/.test(r.no)&&r.big===false&&r.none===false&&r.paid0===0,"no bonus without a medal, no size above the place; nothing paid: "+JSON.stringify(r));
/* ---------- 2. the table, the popup, the deal sheet, the payment ---------- */
r=await p.evaluate(async()=>{const o={};G.ui.b107="Los Angeles";await go213('crew','Bone 17 Tree');document.querySelector('#v-crew [data-lg212]').click();await new Promise(r=>setTimeout(r,500));const m=document.querySelector('#modal');
	o.btn=m.querySelectorAll('[data-pn221="t"] [data-bo213]').length;m.querySelector('[data-bo213="t213_0"]').click();await new Promise(r=>setTimeout(r,500));o.tiles=m.querySelectorAll('.bt213').length;o.pay=m.querySelectorAll('[data-bn213]').length;o.fit=m.firstElementChild.getBoundingClientRect().bottom<=innerHeight;
	window.M213=clean()+G.dirty;window.L213=G.recruits[C213[0].hustler].loy;window.O213=loyO50(C213[0].dealers[0],"c");return o;});
await p.click('#modal [data-bn213="t213_0|x"]');await p.waitForTimeout(500);
Object.assign(r,await p.evaluate(()=>{const o={};
	o.sheet=!!document.querySelector('#deal72 [data-d72="ok"]');o.txt=(document.querySelector('#deal72')||{innerText:""}).innerText.replace(/\s+/g," ").slice(0,200);o.paid=M213-(clean()+G.dirty);return o;}));
T(r.btn===4&&r.tiles===4&&r.pay===4&&r.fit,"🏆 THE LEAGUE: a 🎁 BONUS button for every medal crew; the popup offers the sizes: "+JSON.stringify(r).slice(0,120));
T(r.sheet&&r.paid===0&&/A BONUS BY HAND/.test(r.txt)&&/120,000/.test(r.txt),"the deal sheet first, nothing paid yet: "+r.txt.slice(0,120));
await p.click("#deal72 [data-d72='ok']");await p.waitForTimeout(900);
r=await p.evaluate(()=>{const o={},c=C213[0],P=[c.hustler,...c.dealers,c.lookout],m=document.querySelector('#modal');o.paid=M213-(clean()+G.dirty);o.loy=G.recruits[c.hustler].loy-L213;o.ly=P.map(n=>{const L=G.v50.ly[n]||{};return (L.b||0)+"/"+(L.c||0);}).join(",");o.org=loyO50(c.dealers[0],"c")-O213;
	o.fav=P.map(n=>G.v207.fav.filter(f=>f.n===n&&f.dir==="in"&&/bonus/.test(f.why)).map(f=>f.sz).join("")).join(",");o.back=m.classList.contains('on')&&!!m.querySelector('.bp213')&&m.querySelectorAll('[data-pn221="t"] [data-bo213]').length===3;
	o.again=bonusSt213(c);const m0=clean()+G.dirty;o.g2=give213("t213_0","s");o.p2=m0-(clean()+G.dirty);
	give213("t213_3","s");const q=C213[3];o.small=G.v207.fav.filter(f=>f.n===q.hustler&&/bonus/.test(f.why)).map(f=>f.sz).join("");o.lyS=(G.v50.ly[q.hustler]||{}).c;return o;});
T(r.paid===120000&&r.loy===Math.min(9,100-0)&&r.ly==="9/9,9/9,9/9,9/9","paid; every member is more loyal to Bone 17 and to La Cattedrale: "+JSON.stringify(r).slice(0,160));
T(r.fav==="2,2,2,2"&&r.small==="1"&&r.lyS===2&&r.org>0,"each owes a favour — medium for the grand size, small for the small one: "+r.fav+" / "+r.small);
T(r.back&&/this month/.test(r.again)&&r.g2===false&&r.p2===0,"once a month: the table shows ✔ paid, a second bonus is refused: "+r.again);
r=await p.evaluate(()=>{let d=Math.floor(G.t);const m=dateOf(d).m;while(dateOf(d).m===m)d++;G.t=d;return {st:bonusSt213(C213[0])};});
T(r.st==="","the next month it can be given again");
/* ---------- 3. a champion's people, and a home ---------- */
r=await p.evaluate(async()=>{const o={};const y=G.v212.yr;close212(y);G.ui.hf79="lg";await go213('missions','Hall of Fame');const P=document.querySelector('#v-missions'),card=P.querySelector('.hc212[data-ch213]');o.cards=P.querySelectorAll('.hc212[data-ch213]').length;
	card.querySelector('.ht212 em').click();await new Promise(r=>setTimeout(r,500));const m=document.querySelector('#modal');o.on=m.classList.contains('on');o.tiles=m.querySelectorAll('.ct213').length;o.hu=m.querySelectorAll('.ct213.hu').length;o.gift=m.querySelectorAll('[data-gp208]').length;o.fit=m.firstElementChild.getBoundingClientRect().bottom<=innerHeight;
	const e=G.v212.hall[+card.dataset.ch213];G.crewState[e.lo]={st:"dead",until:1e9};champ213(+card.dataset.ch213);await new Promise(r=>setTimeout(r,400));o.gift2=m.querySelectorAll('[data-gp208]').length;o.dead=/dead/.test(m.innerText);
	m.querySelector('[data-gp208]').click();await new Promise(r=>setTimeout(r,600));o.pop=/BUY THEM A HOME/.test(m.innerText)&&!!m.querySelector('[data-gs208],[data-gk208]');m.classList.remove('on');STK32.length=0;
	P.querySelector('.hc212 [data-p24]').click();await new Promise(r=>setTimeout(r,500));o.name=m.classList.contains('on')&&!m.querySelector('.ct213');m.classList.remove('on');STK32.length=0;
	const s=JSON.parse(JSON.stringify(G));delete s.v213;try{const U=upgrade(s);o.old=!(U||s).v213;}catch(x){o.old="ERR "+x.message;}o.tut=/A BONUS BY HAND/.test(TUTOR["crew|Bone 17 Tree"]);return o;});
T(r.cards===2&&r.on&&r.tiles===4&&r.hu===1&&r.gift===4&&r.fit,"Hall of Fame: a click on a champion crew shows its people, the hustler on top, a home for each: "+JSON.stringify(r).slice(0,140));
T(r.gift2===3&&r.dead&&r.pop,"the dead get no home; 🏠 GIFT A HOME opens the gift of a home as before");
T(r.name&&r.old===true&&r.tut,"a name on the card still opens the file; an old save loads; the ⓘ explains the bonus: "+JSON.stringify({name:r.name,old:r.old,tut:r.tut}));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v213 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
