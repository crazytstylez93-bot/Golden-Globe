// v212 (Session 115): the league of the crews, the champions in the Hall of Fame, the prompts for the painter.
// Crews, outputs and dates are set by hand; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	window.go212=async(t,sec)=>{try{document.querySelector('#modal').classList.remove('on');STK32.length=0;shut182();}catch(e){}manage(t,sec);await new Promise(r=>setTimeout(r,650));};
	window.over212=t=>{const V=document.querySelector('#v-'+t);return {y:V.scrollHeight-V.clientHeight,x:V.scrollWidth-V.clientWidth};};});
console.log("seed "+await p.evaluate(()=>G.seed));let r;
/* ---------- 1. the standing ---------- */
r=await p.evaluate(()=>{const o={st:G.v212===undefined,m0:stand212().size};v130Fix().mig=1;const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,6).map(d=>d.id);o.d=D.length;
	window.MK212=(i,dist)=>{const h=hand24("enforcer",dist),dl=[0,1].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id:"t212_"+i,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;};
	window.C212=D.map((d,i)=>MK212(i,d));o.none=C212.every(c=>!medal212(c));const V=v212Fix();C212.forEach((c,i)=>{V.out[c.id]=(6-i)*100000;});STC212=null;o.m=C212.map(c=>medal212(c)||"-").join("");
	C212[5].earnM=900000;STC212=null;o.m2=C212.map(c=>medal212(c)||"-").join("");C212[5].earnM=0;
	const save=G.sc24.crews;G.sc24.crews=C212.slice(0,2);STC212=null;o.two=G.sc24.crews.map(c=>medal212(c)||"-").join("");G.sc24.crews=C212.slice(0,1);STC212=null;o.one=medal212(C212[0])||"-";G.sc24.crews=save;STC212=null;return o;});
T(r.st&&r.m0===0&&r.none,"a new game: no state, no medal without an output: "+JSON.stringify(r));
T(r.d===6&&r.m==="pgsb--","a city's crews by their output of the year: platinum, gold, silver, bronze, then none: "+r.m);
T(r.m2==="gsb--p","the running month counts: the standing follows the output: "+r.m2);
T(r.two==="p-"&&r.one==="-","the last crew of a city never holds a medal; a lone crew has no league: "+r.two+" "+r.one);
/* ---------- 2. the week: pay, experience, loyalty ---------- */
r=await p.evaluate(()=>{const o={};G.dirty=1e7;const c=C212[0],e=C212[4];C212.forEach(x=>{x.earnW=11000;x.xp=0;});const base=crewWeek24;const d0=G.dirty;week212();o.pm=C212.map(x=>x.pm212);o.paid=Math.round(d0-G.dirty);
	const g=11000/V212.house;o.want=Math.round(g*V212.pay.p*(SPLIT24.hustler*V212.hus+2*SPLIT24.dealer+SPLIT24.lookout));o.sum=o.pm.reduce((a,b)=>a+b,0);
	o.xp=C212.map(x=>x.xp).join(",");for(let i=0;i<3;i++)week212();o.xp4=C212.map(x=>x.xp).join(",");c.xp=LVL24[1]-1;week212();o.lvl=c.lvl;
	G.dirty=10;week212();o.poor=G.dirty;G.dirty=1e7;
	const n=G.crew.find(x=>x!=="Luis Virelli"&&G.recruits[x]);STC212=null;o.loy=loy212();const withM=loyO50(n,"b");const sv=G.v212.out;G.v212.out={};STC212=null;LB212=null;const without=loyO50(n,"b");o.dl=loy212();G.v212.out=sv;STC212=null;LB212=null;o.diff=[withM,without];o.luis=loyO50("Luis Virelli","b");return o;});
T(r.pm[0]===r.want&&r.pm[0]>r.pm[1]&&r.pm[1]>r.pm[2]&&r.pm[2]>r.pm[3]&&r.pm[3]>0&&r.pm[4]===0&&r.paid===r.sum,"a medal pays more on every cut, the hustler twice; paid from the street money: "+JSON.stringify(r).slice(0,200));
T(r.xp==="1,0,0,0,0,0"&&r.xp4==="4,3,2,1,0,0"&&r.lvl===2,"a medal crew learns faster — platinum a week a week, bronze a quarter — and levels: "+r.xp+" / "+r.xp4);
T(r.poor===0,"the premium never takes the street money below zero: "+r.poor);
T(r.loy===6&&r.dl===0&&(r.diff[0]>r.diff[1]||r.diff[1]===100),"every medal crew raises the loyalty to the houses: "+JSON.stringify(r.diff)+" +"+r.loy);
/* ---------- 3. the box and the city's table ---------- */
r=await p.evaluate(async()=>{const o={};G.ui.b107="Los Angeles";await go212('crew','Bone 17 Tree');const V=document.querySelector('#v-crew');const cl=id=>{const e=V.querySelector('[data-cw107="'+id+'"]');return e?[...e.classList].filter(x=>/^m-/.test(x)).join("")+"|"+getComputedStyle(e).borderTopColor+"|"+((e.querySelector('.mc212')||{}).textContent||"").trim()+"|"+/Platinum in Los Angeles/.test(e.dataset.tip):"none";};
	o.p=cl("t212_0");o.g=cl("t212_1");o.s=cl("t212_2");o.b=cl("t212_3");o.x=cl("t212_4");o.ov=over212('crew');V.querySelector('[data-lg212]').click();await new Promise(r=>setTimeout(r,500));
	const m=document.querySelector('#modal');o.on=m.classList.contains('on');o.rows=[...m.querySelectorAll('tbody tr')].filter(t=>t.querySelector('td')).slice(0,5).map(t=>t.innerText.replace(/\s+/g," ").slice(0,40));o.fit=m.firstElementChild.getBoundingClientRect().bottom<=innerHeight;m.classList.remove('on');STK32.length=0;return o;});
T(/^m-p\|rgb\(223, 243, 255\)\|💎 PLATINUM\|true/.test(r.p)&&/^m-g\|rgb\(240, 214, 138\)/.test(r.g)&&/^m-s\|rgb\(207, 211, 216\)/.test(r.s)&&/^m-b\|rgb\(205, 138, 82\)/.test(r.b)&&/^\|rgb\(154, 90, 216\)/.test(r.x),"the four borders on the tree, purple without a medal: "+JSON.stringify(r).slice(0,330));
T(r.ov.y<=2&&r.on&&r.rows.length===5&&/PLATINUM/.test(r.rows[0])&&/BRONZE/.test(r.rows[3])&&r.fit,"🏆 THE LEAGUE opens the city's table: "+JSON.stringify(r.rows));
/* ---------- 4. the months stack; the year ends ---------- */
r=await p.evaluate(()=>{const o={};const V=v212Fix();V.out={};V.mo=0;V.yr=0;V.hall=[];C212.forEach((c,i)=>{c.earnM=(6-i)*1000;});const day=d=>{G.t=d;};
	let d=Math.floor(G.t);while(!(dateOf(d).m===11&&dateOf(d).d===1))d++;day(d);bestMonth24();o.yr=V.yr;o.y0=dateOf(d).y;o.out=V.out["t212_0"];o.mo=V.mo;o.reset=C212[0].earnM;o.hall0=V.hall.length;
	C212.forEach((c,i)=>{c.earnM=(6-i)*1000;});while(!(dateOf(d).m===0&&dateOf(d).d===1))d++;day(d);const R=G.recruits[C212[0].hustler];R.loy=50;const money0=clean()+G.dirty;bestMonth24();
	o.hall=V.hall.map(e=>e.m+e.y+e.city).join(",");o.e=V.hall[0];o.yr2=V.yr;o.left=Object.keys(V.out).length;o.loyUp=R.loy;o.paid=Math.round(money0-(clean()+G.dirty));o.after=C212.map(c=>medal212(c)||"-").join("");return o;});
T(r.yr===r.y0&&r.out===6000&&r.mo===1&&r.reset===0&&r.hall0===0,"a month's output is added to the year: "+JSON.stringify(r).slice(0,160));
T(r.hall==="p"+r.y0+"Los Angeles,g"+r.y0+"Los Angeles"&&r.e.out===12000&&r.e.dl.length===2&&r.e.lo,"1 January: gold and platinum into the Hall, with their crew: "+r.hall);
T(r.yr2===r.y0+1&&r.left===0&&r.after==="------"&&r.loyUp>=60&&r.paid>0,"the year starts at zero; the bonus is paid and the crew's loyalty rises: "+JSON.stringify({yr2:r.yr2,loy:r.loyUp,paid:r.paid}));
/* ---------- 5. the Hall of Fame ---------- */
r=await p.evaluate(async()=>{const o={};const V=v212Fix(),e0=V.hall[0];for(let i=0;i<9;i++)V.hall.push(Object.assign({},e0,{city:"Town "+i}));V.hall.push(Object.assign({},e0,{y:e0.y-1}));G.ui.hf79="lg";G.ui.hy212=0;await go212('missions','Hall of Fame');
	const P=document.querySelector('#v-missions');o.tab=!!P.querySelector('[data-hf79="lg"].on');o.cards=P.querySelectorAll('.hc212').length;o.years=[...P.querySelectorAll('[data-hy212] option')].map(x=>x.value).join(",");o.nav=P.querySelector('.hv212').innerText.replace(/\s+/g," ");o.ov=over212('missions');
	const g=P.querySelector('.hg212').getBoundingClientRect();o.cut=[...P.querySelectorAll('.hc212')].filter(x=>x.getBoundingClientRect().bottom>g.bottom+2).length;o.faces=P.querySelector('.hc212').querySelectorAll('.hf212 [data-p24]').length;o.file=P.querySelector('.hw212').textContent;o.btn=P.querySelector('[data-pr212]').innerText;
	P.querySelector('[data-hp212="1"]').click();await new Promise(r=>setTimeout(r,650));o.c2=document.querySelectorAll('#v-missions .hc212').length;o.ov2=over212('missions');
	HAVEP185[key212(e0)]=1;G.ui.hp212=0;renderPage("missions");await new Promise(r=>setTimeout(r,650));const im=document.querySelector('#v-missions .hc212.m-p .hp212 img');o.img=im?im.getAttribute('src'):"";delete HAVEP185[key212(e0)];
	const sv=V.hall;V.hall=[];renderPage("missions");await new Promise(r=>setTimeout(r,650));o.empty=!!document.querySelector('#v-missions [data-room198="lg212"]');o.ov3=over212('missions');V.hall=sv;return o;});
T(r.tab&&r.cards===8&&/1–8 of 11/.test(r.nav)&&r.years.split(",").length===2&&r.ov.y<=2&&r.ov.x<=2&&r.cut===0,"Hall of Fame › Champions by year: eight cards a page on one view, a year to choose: "+JSON.stringify(r).slice(0,260));
T(r.faces===4&&/^📷 crew_\d+_los_angeles_p\.webp$/.test(r.file)&&r.c2===3&&r.ov2.y<=2,"a card without its picture shows the crew together and names the file; NEXT turns the page: "+JSON.stringify([r.file,r.faces,r.c2,r.ov2]));
T(/images\/people\/crew_\d+_los_angeles_p\.webp$/.test(r.img),"the group picture is shown when its file is there: "+r.img);
T(r.empty&&r.ov3.y<=2,"no year ended yet: the empty room");
/* ---------- 6. the prompts ---------- */
r=await p.evaluate(()=>{const o={};const R=roster212(),M=missP212(),t=prompts212(),h=C212[0].hustler;o.in=R.includes(h)&&R.includes(C212[0].dealers[0])&&!R.includes("Luis Virelli");o.miss=M.includes(h);
	o.file=t.indexOf("FILE: images/people/"+slug185(h)+".webp")>=0;o.who=new RegExp("WHO: "+h.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+" — hustler of a corner crew · [^\n]*Los Angeles · Bone 17 · \\d+").test(t);o.pr=(t.match(/PROMPT: Paint a portrait/g)||[]).length===M.length;
	o.grp=/FILE: images\/people\/crew_\d+_los_angeles_p\.webp\nWHO: Platinum crew of Los Angeles/.test(t)&&/PROMPT: Paint a group picture of a street crew of 4 adults/.test(t);o.how=/python3 tools\/pictures\.py/.test(t)&&/ChatGPT/.test(t)&&/Claude/.test(t);
	o.minor=M.every(n=>age44(n)>=18);HAVEP185[slug185(h)]=1;o.gone=!missP212().includes(h)&&prompts212().indexOf("FILE: images/people/"+slug185(h)+".webp")<0;delete HAVEP185[slug185(h)];
	let name="",txt="";const _d=dl119;dl119=function(n,x){name=n;txt=x;};document.querySelector('#v-missions [data-pr212]').click();dl119=_d;o.dl=name==="golden_globe_picture_prompts.txt"&&txt.length>500;return o;});
T(r.in&&r.miss&&r.file&&r.who&&r.pr,"the prompt file names everyone in our employ without a picture: file, who and where, prompt: "+JSON.stringify(r));
T(r.grp&&r.how&&r.minor,"it holds the champions' group pictures and says what the painter and Claude do with it; adults only");
T(r.gone&&r.dl,"a person with a picture leaves the file; ⬇ PICTURE PROMPTS saves it");
r=await p.evaluate(async()=>{const o={};try{book181();}catch(e){o.e=e.message;}await new Promise(r=>setTimeout(r,400));const b=document.querySelector('#modal [data-v185="ppl"]');if(b)b.click();await new Promise(r=>setTimeout(r,500));o.btn=!!document.querySelector('#modal #pr212');document.querySelector('#modal').classList.remove('on');STK32.length=0;
	const s=JSON.parse(JSON.stringify(G));delete s.v212;o.old=true;try{const U=upgrade(s);o.old=!(U||s).v212;}catch(e){o.old="ERR "+e.message;}o.tut=/THE LEAGUE/.test(TUTOR["crew|Bone 17 Tree"])&&/CHAMPIONS BY YEAR/.test(TUTOR["missions|Hall of Fame"]);return o;});
T(r.btn,"the picture book's people view carries the same file: "+JSON.stringify(r));
T(r.old===true&&r.tut,"an old save loads without the league's state (it is made on first use); both ⓘ texts explain it: "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v212 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
