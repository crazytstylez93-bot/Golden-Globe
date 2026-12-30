// v219 (Session 115): leaders are judged by their crews; the Crown hands out the bonuses. Everything is set by hand; nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	v130Fix().mig=1;v213Fix();v214Fix();v215Fix();v217Fix();v218Fix();const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,4).map(d=>d.id);
	window.C219=D.map((dist,i)=>{const h=hand24("enforcer",dist),dl=[0,1].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id:"t219_"+i,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;});
	C219.forEach(c=>ppl214(c).forEach(n=>{G.recruits[n].loy=50;CREWSTATS[n]=[2,2,2,2,null];}));const V=v212Fix();C219.forEach((c,i)=>{V.out[c.id]=(4-i)*100000;});V.yr=dateOf(Math.floor(G.t)).y;STC212=null;G.cash=5e6;G.dirty=5e6;
	window.LT=hand24("enforcer",D[0]);window.CR=hand24("enforcer",D[0]);G.sc24.lt[D[0]]=LT;window.CMD="";cmd43c=function(){return CMD;};crown43c=function(c){return c==="Los Angeles"?CR:"";};
	const _f=frac;frac=function(){const a=arguments;if(a[1]==="feel215")return .99;return _f.apply(this,arguments);};});
console.log("seed "+await p.evaluate(()=>G.seed));let r;
/* the score */
r=await p.evaluate(()=>{const o={st:G.v219===undefined};const a=score219(LT),b=score219(CR);o.lt=a.v+":"+a.k+":"+a.n;o.cr=b.v+":"+b.k+":"+b.n;o.none=score219("Nobody");o.hu=score219(C219[3].hustler).v;
	const d=Math.floor(G.t);G.v217.inc.push({id:"o1",st:"open",a:"t219_0",b:"t219_1",city:"Los Angeles",d},{id:"o2",st:"done",rule:"city",by:CR,dd:d,a:"t219_2",b:"t219_1",d},{id:"o3",st:"done",fl:LT,rule:"fine",dd:d,d,a:"t219_3",b:"t219_0"});
	G.v217.fav["t219_0"]=[mon213()-1];const a2=score219(LT),b2=score219(CR);o.lt2=a2.v;o.cr2=b2.v;o.parts=b2.P.join("|");G.v215.g["t219_3|t219_0"]=6;o.hot=score219(CR).v;o.chip=sc219(CR).replace(/<[^>]+>/g,"");return o;});
T(r.st&&r.lt==="12:strong:1"&&r.cr==="27:strong:4"&&r.none===null&&r.hu===0,"a score from the crews under a lieutenant (his district) and a Crown (the city): "+JSON.stringify(r).slice(0,110));
T(r.lt2===12-4-3+1&&r.cr2===27-4+5+1&&r.hot===r.cr2-2&&/sit-downs settled/.test(r.parts)&&/strong/.test(r.chip),"open incidents, sit-downs settled or sent up, bonuses spread and heavy grudges move it: "+r.lt2+" "+r.cr2+" "+r.parts);
/* the rank pages */
r=await p.evaluate(()=>{const o={};const _l=ltNames129;ltNames129=function(){const s=_l();s.add(LT);return s;};G.crew.includes(LT)||G.crew.push(LT);const keep=G.v217.inc;G.v217.inc=[];const L=cands129("cmd"),c=L.find(x=>x.n===LT);G.v217.inc=keep;o.in=!!c;if(c){o.need=c.X.need[c.X.need.length-1].join(":");o.s=c.s219&&c.s219.k;}
	G.v217.inc.push({id:"o4",st:"open",a:"t219_0",b:"t219_2",city:"Los Angeles",d:0},{id:"o5",st:"open",a:"t219_0",b:"t219_3",city:"Los Angeles",d:0},{id:"o6",st:"done",fl:LT,d:Math.floor(G.t),a:"t219_0",b:"t219_3"},{id:"o7",st:"done",fl:LT,d:Math.floor(G.t),a:"t219_0",b:"t219_3"});
	o.v=score219(LT).v;const L2=cands129("cmd"),c2=L2.find(x=>x.n===LT);if(c2){o.need2=c2.X.need[c2.X.need.length-1].join(":");o.rd=c2.rd;o.gold=c2.gold;}return o;});
T(r.in&&/^true:his crews are strong|^true:her crews are strong/.test(r.need),"on the rank page a strong lieutenant carries it as a reason: "+r.need);
T(r.v<=-6&&/^false:(his|her) crews are failing/.test(r.need2)&&r.rd===false&&r.gold===false,"a failing one is coloured not ready — the hand still works: "+r.v+" "+r.need2);
/* the 1st: the warning, the crews' request, the proposal */
r=await p.evaluate(()=>{const o={},t0=(G.alerts||[]).length,titles=()=>(G.alerts||[]).map(a=>a.title||a.t||"").join(" ## ");const d=Math.floor(G.t);judge219(d);o.w1=(G.v219.w[LT]||{}).m;o.a1=/is failing as Lieutenant/.test(titles());
	judge219(d);judge219(d);o.q=(G.v219.w[LT]||{}).q>mon213();o.a3=/ask for another Lieutenant/.test(titles());
	G.v217.inc=G.v217.inc.filter(i=>!/^o[134567]$/.test(i.id));G.v215.g={};o.v=score219(LT).k;judge219(d);o.clear=!G.v219.w[LT];o.prop=/for Set Commander/.test(titles())&&G.v219.pr[LT]===mon213();const n=(G.alerts||[]).length;judge219(d);o.once=(G.alerts||[]).length===n;return o;});
T(r.w1===1&&r.a1&&r.q&&r.a3,"a failing leader is warned; after three months his crews ask for another: "+JSON.stringify(r).slice(0,80));
T(r.v==="strong"&&r.clear&&r.prop&&r.once,"a strong lieutenant in a city without a commander is proposed, once: "+JSON.stringify(r).slice(60));
/* the Crown hands out */
r=await p.evaluate(async()=>{const o={};G.v213.b={};G.v217.fav={"t219_0":[mon213()-1,mon213()-2]};let d=Math.floor(G.t);while(dateOf(d).d!==V219.day)d++;G.t=d;o.b0=bud219("Los Angeles");auto219(d);o.none=Object.keys(G.v213.b).length;
	document.querySelector('#modal').classList.remove('on');STK32.length=0;league212("Los Angeles");await new Promise(r=>setTimeout(r,300));const m=document.querySelector('#modal'),s=m.querySelector('[data-ab219]');o.line=!!m.querySelector('.ld219')&&m.querySelectorAll('.ld219 .sc219').length;o.opts=s.options.length;s.value="120000";s.dispatchEvent(new Event('change',{bubbles:true}));o.b1=bud219("Los Angeles");
	const R=m.firstElementChild.getBoundingClientRect();o.fit=R.bottom<=innerHeight+1&&R.right<=innerWidth+1;o.wide=m.querySelector('.ld219').scrollWidth<=m.querySelector('.ld219').clientWidth+1;
	const m0=clean()+G.dirty;auto219(d);o.paid=Object.keys(G.v213.b).sort().join(",");o.sum=Math.round(m0-clean()-G.dirty);o.sp=JSON.stringify(G.v219.sp["Los Angeles"]);o.skip=!G.v213.b["t219_0"];/* since v316 a bonus grows with the size of the house */o.want=amt213("l")+amt213("m");
	m.querySelector('[data-abd219]').click();await new Promise(r=>setTimeout(r,300));o.def=G.v219.def+":"+Object.keys(G.v219.auto).length+":"+bud219("Chicago");
	/* with a budget nobody asks on the 15th */G.v213.b={};G.v216&&(G.v216.ask={});while(dateOf(d).d!==V216.askDay)d++;G.t=d;ask216(d);o.noAsk=!G.v216.ask["Los Angeles"];G.v219.def=0;ask216(d);o.ask=(G.v216.ask["Los Angeles"]||{}).id;
	document.querySelector('#modal').classList.remove('on');STK32.length=0;const s2=JSON.parse(JSON.stringify(G));delete s2.v219;try{const U=upgrade(s2);o.old=!(U||s2).v219;}catch(x){o.old="ERR "+x.message;}o.tut=/THE LEADERS ARE JUDGED/.test(TUTOR["crew|Bone 17 Tree"]);return o;});
T(r.b0===0&&r.none===0&&r.line>=2&&r.opts===5&&r.b1===120000&&r.fit&&r.wide,"no budget, nothing happens; the league shows the leaders with their score and the budget: "+JSON.stringify(r).slice(0,90));
T(r.paid==="t219_1,t219_2"&&r.skip&&r.sum===r.want,"on the 20th the Crown hands it out himself: the largest that fits, never a third month running for the same crew: "+r.paid+" "+r.sum+" "+r.sp);
T(r.def==="120000:0:120000"&&r.noAsk&&r.ask==="t219_1","for every city; with a budget he does not ask — without one he asks for the crew that waited longest: "+r.def+" "+r.ask);
T(r.old===true&&r.tut,"an old save loads; the ⓘ explains it");
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v219 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
