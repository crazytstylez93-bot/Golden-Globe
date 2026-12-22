// v216 (Session 115): the leaders over a good crew — the six the owner said yes to. Everything is set by hand; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	v130Fix().mig=1;const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,4).map(d=>d.id);
	window.C216=D.map((dist,i)=>{const h=hand24("enforcer",dist),dl=[0,1].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id:"t216_"+i,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;});
	const V=v212Fix();C216.forEach((c,i)=>{V.out[c.id]=(4-i)*100000;});V.yr=dateOf(Math.floor(G.t)).y;STC212=null;G.cash=5e6;G.dirty=5e6;
	window.LT=hand24("enforcer",D[0]);window.CM=hand24("enforcer",D[0]);window.CR=hand24("enforcer",D[0]);[LT,CM,CR].forEach(n=>{G.recruits[n].loy=50;});G.sc24.lt[D[0]]=LT;
	/* the commander and the crown of the city, by hand */cmd43c=function(c){return c==="Los Angeles"?CM:"";};crown43c=function(c){return c==="Los Angeles"?CR:"";};});
console.log("seed "+await p.evaluate(()=>G.seed));let r;
/* (1) the weekly cut */
r=await p.evaluate(()=>{const o={st:G.v216===undefined};C216.forEach(c=>{c.earnW=10000;});const d0=G.dirty,l0=G.recruits[LT].loy;week216();o.e=G.v216.e;o.lt=G.v216.e[LT];o.cm=G.v216.e[CM];o.cr=G.v216.e[CR]||0;o.paid=Math.round(d0-G.dirty);o.loy=G.recruits[LT].loy-l0;return o;});
T(r.st&&r.lt===Math.round(10000*.05*.5)&&r.cm===Math.round(10000*.03*(.5+.35+.2))&&r.cr===0&&r.paid===r.lt+r.cm&&r.loy===.25,"a medal crew raises the weekly cut of its lieutenant and its commander: "+JSON.stringify({lt:r.lt,cm:r.cm,paid:r.paid}));
/* (3) (4) a medal under you */
r=await p.evaluate(()=>{const o={};o.hu=medals216(C216[0].hustler,"b");o.hu4=medals216(C216[3].hustler,"b");o.lt=medals216(LT,"b");o.cm=medals216(CM,"b");o.cr=medals216(CR,"b");o.dealer=medals216(C216[0].dealers[0],"b");
	const sv=V216.prom;MC216=null;const a=loyO50(CM,"b");V216.prom=0;MC216=null;const z=loyO50(CM,"b");V216.prom=sv;MC216=null;o.diff=a-z;
	const mm=hand24("enforcer",C216[0].dist);G.made=G.made||{};G.made[mm]=1;MC216=null;o.rung=rung50(mm,"c");o.made=medals216(mm,"c");delete G.made[mm];MC216=null;return o;});
T(r.hu===2&&r.hu4===0&&r.lt===2&&r.cm===6&&r.cr===6&&r.dealer===0&&r.diff===6,"every medal under a hustler, a lieutenant, a commander, a crown makes him surer of Bone 17 — what a promotion reads: "+JSON.stringify(r));
T(r.rung!==1||r.made===3,"a made man of the city is surer of La Cattedrale with every medal there: "+r.rung+" "+r.made);
/* (6) the Crown gives; they ask */
r=await p.evaluate(()=>{const o={},c=C216[0];o.g=giver216(c).r;o.by=by214(c).replace(/<[^>]+>/g,"");const sv=crown43c;crown43c=function(){return "";};o.g2=giver216(c).r;crown43c=sv;o.g3=giver216(C216[1]).r;
	give213(c.id,"x");o.h=[G.v214.h[CR],G.v214.h[CM],G.v214.h[LT]].join(",");G.v213.b={};
	let d=Math.floor(G.t);while(dateOf(d).d!==V216.askDay)d++;G.t=d;const n0=(G.alerts||[]).length;ask216(d);o.ask=JSON.stringify(G.v216.ask["Los Angeles"]||null);o.who=(G.v216.ask["Los Angeles"]||{}).n===CR;o.line=askLine216("Los Angeles").replace(/<[^>]+>/g,"");
	const b0=(G.v50.ly[CR]||{}).b||0;while(dateOf(d).d!==1)d++;G.t=d;ask216(d);o.snub=((G.v50.ly[CR]||{}).b||0)-b0;o.gone=!G.v216.ask["Los Angeles"];
	while(dateOf(d).d!==V216.askDay)d++;G.t=d;ask216(d);give213(G.v216.ask["Los Angeles"].id,"s");o.lineOff=askLine216("Los Angeles");const b1=(G.v50.ly[CR]||{}).b||0;while(dateOf(d).d!==1)d++;G.t=d;ask216(d);o.thanks=((G.v50.ly[CR]||{}).b||0)-b1;return o;});
T(r.g==="City Crown"&&r.g2==="Set Commander"&&/given by City Crown .*; present: Set Commander .*Lieutenant /.test(r.by),"the City Crown gives the bonus, the commander and the lieutenant present; without a crown the commander: "+r.by.slice(0,150));
T(r.h==="4,3,3","the one who gives gains most with the crews: "+r.h);
T(r.who&&/asks a bonus for/.test(r.line)&&r.snub===-1&&r.gone,"on the 15th the Crown asks a bonus for the best crew that had none; not given by the 1st, he remembers it: "+r.line.slice(0,80));
T(r.lineOff===""&&r.thanks>=1,"given, he thanks you: +"+r.thanks);
/* (2) (5) the year's end */
r=await p.evaluate(async()=>{const o={};const V=v212Fix();V.out={};C216.forEach((c,i)=>{V.out[c.id]=(4-i)*100000;});STC212=null;G.v216.e={};V.hall=[];const m0=clean()+G.dirty,l0=G.recruits[CR].loy;close212(V.yr);
	o.lt=G.v216.e[LT];o.cm=G.v216.e[CM];o.cr=G.v216.e[CR];o.loy=G.recruits[CR].loy-l0;o.ld=JSON.stringify(V.hall.map(e=>e.ld));o.ld0=V.hall[0].ld.crown===CR&&V.hall[0].ld.cmd===CM&&V.hall[0].ld.lt===LT&&V.hall[1].ld.lt==="";
	G.ui.hf79="lg";manage("missions","Hall of Fame");await new Promise(r=>setTimeout(r,650));const P=document.querySelector('#v-missions'),card=P.querySelector('.hc212');o.card=(card.querySelector('.hl216')||{innerText:""}).innerText;const g=P.querySelector('.hg212').getBoundingClientRect();o.cut=[...P.querySelectorAll('.hc212')].filter(x=>x.getBoundingClientRect().bottom>g.bottom+2).length;o.ov=P.scrollHeight-P.clientHeight;
	champ213(0);await new Promise(r=>setTimeout(r,400));o.pop=/Over this crew that year/.test(document.querySelector('#modal').innerText);document.querySelector('#modal').classList.remove('on');STK32.length=0;
	const s=JSON.parse(JSON.stringify(G));delete s.v216;s.v212.hall.forEach(e=>delete e.ld);try{const U=upgrade(s);o.old=!(U||s).v216;}catch(x){o.old="ERR "+x.message;}o.oldCard=ld216({y:1})==="";o.tut=/THE LEADERS OVER A GOOD CREW/.test(TUTOR["crew|Bone 17 Tree"]);return o;});
T(r.lt===3000&&r.cm===3300&&r.cr===3300&&r.loy>=3,"the year bonus has a share for the lieutenant, the commander and the crown: "+JSON.stringify({lt:r.lt,cm:r.cm,cr:r.cr}));
T(r.ld0&&/👑/.test(r.card)&&/🏅/.test(r.card)&&/🥈/.test(r.card)&&r.cut===0&&r.ov<=2&&r.pop,"their names hang on the champion's card and in its popup: "+r.card);
T(r.old===true&&r.oldCard&&r.tut,"an old save and an older champion without names load; the ⓘ explains it");
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v216 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
