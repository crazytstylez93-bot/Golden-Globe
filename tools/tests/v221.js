// v221 (Session 115): the city's one screen, the money line, sister cities. Everything is set by hand; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	v130Fix().mig=1;v213Fix();v214Fix();v215Fix();v217Fix();v218Fix();v220Fix();const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,3).map(d=>d.id);
	window.CITY2="San Diego";const D2=districtsOf(CITY2).slice(0,2).map(d=>d.id||d);
	const mk=(dist,id)=>{const h=hand24("enforcer",dist),dl=[0,1].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;};
	window.C221=D.map((d,i)=>mk(d,"t221_"+i));window.E221=D2.map((d,i)=>mk(d,"u221_"+i));
	const V=v212Fix();C221.forEach((c,i)=>{V.out[c.id]=(3-i)*100000;});E221.forEach((c,i)=>{V.out[c.id]=(5-i)*100000;});V.yr=dateOf(Math.floor(G.t)).y;STC212=null;G.cash=5e6;G.dirty=5e6;
	window.CR=hand24("enforcer",D[0]);window.CMD2="";window.CMDLA="";cmd43c=function(c){return c==="Los Angeles"?CMDLA:c===CITY2?CMD2:"";};crown43c=function(c){return c==="Los Angeles"?CR:"";};
	window.IDOL={};const _f=frac;frac=function(){const a=arguments;if(a[1]==="feel215")return IDOL[a[2]+"|"+a[3]]?0:.99;return _f.apply(this,arguments);};});
console.log("seed "+await p.evaluate(()=>G.seed+" · "+CITY2));let r;
/* sister cities */
r=await p.evaluate(()=>{const o={st:G.v221===undefined},a=C221[0],b=E221[0];o.s0=sisters221("Los Angeles").length;o.x0=xfeel221(a,b);o.l0=looks215(a).n;
	const X=hand24("enforcer",a.dist);CMDLA=X;CMD2=X;o.s=sisters221("Los Angeles").join(",")===CITY2;const f=xfeel221(a,b);o.f=f&&f.k+f.v;o.rev=xfeel221(b,a);o.second=xfeel221(C221[1],b);
	const S=looks215(a);o.riv=S.riv&&S.riv.c.id;o.g=S.g;o.n=S.n;o.ab=JSON.stringify(about215(b));G.v215.g["t221_0|u221_0"]=5;o.v2=looks215(a).riv.v;IDOL["t221_0|u221_0"]=1;const S2=looks215(a);o.idol=S2.idol&&S2.idol.c.id;o.g2=S2.g;IDOL={};return o;});
T(r.st&&r.s0===0&&r.x0===null&&r.l0===0,"two cities without a shared leader: nobody looks across: "+JSON.stringify(r).slice(0,60));
T(r.s&&r.f==="grudge2"&&r.rev===null&&r.second===null&&r.riv==="u221_0"&&r.g===2&&r.n===1&&r.ab==='{"g":2,"i":0}'&&r.v2===7&&r.idol==="u221_0"&&r.g2===0,"one commander over two cities: the best crew of the one looks at the best of the other that earns more — a grudge or an idol: "+JSON.stringify(r).slice(60));
/* the money line */
r=await p.evaluate(()=>{const o={},y=G.v212.yr;const m0=money221("Los Angeles",y);o.out=m0.out;o.house=m0.house;o.cost0=m0.cost;
	give213("t221_0","s");C221.forEach(c=>{c.earnW=10000;});G.sc24.lt[C221[0].dist]=CR;week216();const m1=money221("Los Angeles",y);o.bon=m1.bon;/* v316 */o.want=amt213("s");o.lead=m1.lead;o.net=m1.net===m1.house-m1.cost;o.other=money221(CITY2,y).bon;
	G.v220.dn["Los Angeles"]={y,k:"cash",a:"t221_0",b:"t221_1",va:5,vb:1,xa:0,xb:0};derbyEnd220(Math.floor(G.t));o.prize=money221("Los Angeles",y).prize;
	G.v212.hall=[];close212(y);const m2=money221("Los Angeles",y);o.year=m2.year;o.kept=m2.out;o.now=m2.now;return o;});
T(r.out===600000&&r.house===330000&&r.cost0===0&&r.bon===r.want&&r.lead>0&&r.net&&r.other===0&&r.prize===25000,"the money line: what the crews brought in and the house kept, against bonuses, the leaders' cut and prizes — a city: "+JSON.stringify(r).slice(0,120));
T(r.year>0&&r.kept===600000&&r.now===false,"the year's bonuses and shares close into the year that ended: "+r.year);
/* the screen */
r=await p.evaluate(async()=>{const o={},V=G.v212;C221.forEach((c,i)=>{V.out[c.id]=(3-i)*100000;});E221.forEach((c,i)=>{V.out[c.id]=(5-i)*100000;});STC212=null;G.v217.inc.push({id:"d1",k:"skim",city:"Los Angeles",a:"t221_2",b:"t221_0",an:C221[2].hustler,bn:C221[0].hustler,d:0,dd:Math.floor(G.t),lvl:"table",st:"done",rule:"fine",by:don195(),just:true,x:[]});
	document.querySelector('#modal').classList.remove('on');STK32.length=0;league212("Los Angeles");await new Promise(r=>setTimeout(r,350));const m=document.querySelector('#modal'),pop=m.firstElementChild;o.tabs=m.querySelectorAll('[data-tb221]').length;o.on=m.querySelector('.tb221.on').dataset.tb221;
	const vis=()=>[...m.querySelectorAll('[data-pn221]')].filter(x=>!x.hidden).map(x=>x.dataset.pn221).join(",");o.v0=vis();o.table=!!m.querySelector('[data-pn221="t"] table')&&!!m.querySelector('[data-pn221="t"] .ld219');const fit=()=>{const R=pop.getBoundingClientRect();return R.bottom<=innerHeight+1&&R.right<=innerWidth+1;};o.f0=fit();
	const go=async k=>{m.querySelector('[data-tb221="'+k+'"]').click();await new Promise(r=>setTimeout(r,150));};
	await go("g");o.vg=vis();const pg=m.querySelector('[data-pn221="g"]');o.grows=pg.querySelectorAll('tr').length-1;o.gtxt=/holds a grudge against/.test(pg.innerText)&&pg.innerText.includes(CITY2);o.fg=fit();
	await go("b");o.vb=vis();const pb=m.querySelector('[data-pn221="b"]');o.mn=pb.querySelectorAll('.mn221').length;o.brow=pb.querySelectorAll('tr').length-1;o.bbtn=pb.querySelectorAll('[data-bo213]').length;o.fb=fit();
	await go("r");o.vr=vis();const pr=m.querySelector('[data-pn221="r"]');o.rec=/SIT-DOWNS AND THE TABLE/.test(pr.innerText)&&/your word/.test(pr.innerText)&&/just/.test(pr.innerText)&&/CHAMPIONS AND DERBIES/.test(pr.innerText);o.fr=fit();
	await go("t");o.back=vis();o.wide=[...m.querySelectorAll('table')].every(t=>t.scrollWidth<=pop.clientWidth+1);m.classList.remove('on');STK32.length=0;
	const s2=JSON.parse(JSON.stringify(G));delete s2.v221;try{const U=upgrade(s2);o.old=!(U||s2).v221;}catch(x){o.old="ERR "+x.message;}o.tut=/THE CITY'S SCREEN/.test(TUTOR["crew|Bone 17 Tree"]);return o;});
T(r.tabs===5&&/* v234: The rivals */r.on==="t"&&r.v0==="t"&&r.table&&r.f0,"the league opens on its table, with five tabs: "+JSON.stringify(r).slice(0,70));
T(r.vg==="g"&&r.grows>=3&&r.gtxt&&r.fg,"😤 who looks at whom — the sister city too: "+r.grows);
T(r.vb==="b"&&r.mn>=1&&r.brow===3&&r.bbtn>=1&&r.fb,"🎁 the bonuses of every crew and the year's money line: "+r.mn+" "+r.brow);
T(r.vr==="r"&&r.rec&&r.fr&&r.back==="t"&&r.wide,"📜 the record: the table's words, the champions and the derbies; back to the table");
T(r.old===true&&r.tut,"an old save loads; the ⓘ explains it");
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v221 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
