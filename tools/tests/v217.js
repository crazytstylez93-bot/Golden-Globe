// v217 (Session 115): incidents, the sit-down in the city, La Cattedrale's table, favouritism. Every roll is set in the test (frac); nothing is left to luck.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const c=await b.newContext({viewport:{width:2560,height:H}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};adopt24=function(){};
	v130Fix().mig=1;const D=DISTRICTS.filter(d=>city79(d.id)==="Los Angeles").slice(0,3).map(d=>d.id);
	window.C217=D.map((dist,i)=>{const h=hand24("enforcer",dist),dl=[0,1].map(()=>hand24("dealer",dist)),lo=hand24("lookout",dist);const c={id:"t217_"+i,dist,trap:"own_h24",line:"none",prod:"coke",pur:1,tier:1,hustler:h,dealers:dl,lookout:lo,xp:0,lvl:1,wk:0,earnM:0,earnW:0,fx:1,why:"",day:0};G.sc24.crews.push(c);return c;});
	C217.forEach(c=>ppl214(c).forEach(n=>{G.recruits[n].loy=50;}));const V=v212Fix();C217.forEach((c,i)=>{V.out[c.id]=(3-i)*100000;});V.yr=dateOf(Math.floor(G.t)).y;STC212=null;G.cash=5e6;G.dirty=5e6;
	window.CR=hand24("enforcer",D[0]);G.recruits[CR].loy=50;window.CROWN=CR;cmd43c=function(){return "";};crown43c=function(c){return c==="Los Angeles"?CROWN:"";};
	v213Fix();v214Fix();v215Fix();G.hc.Underboss=hand24("enforcer",D[0]);G.hc.Consigliere=hand24("enforcer",D[0]);
	/* the rolls by hand: every look is a grudge; the rest through window.F217 */window.F217={vic223:.99,watch223:.99,feed223:.99};const _f=frac;frac=function(){const a=arguments;if(a[1]==="feel215")return .99;if(a[1] in F217)return typeof F217[a[1]]==="function"?F217[a[1]].apply(null,a):F217[a[1]];return _f.apply(this,arguments);};});
console.log("seed "+await p.evaluate(()=>G.seed));let r;
/* favouritism */
r=await p.evaluate(()=>{const o={st:G.v217===undefined},top=C217[0],last=C217[2],k="t217_2|t217_0";for(let i=0;i<3;i++){G.v213.b={};give213(top.id,"s");o["g"+i]=G.v215.g[k];o["s"+i]=streak217(top);if(i<2){const m=mon213();mon213=function(){return m+1;};}}
	o.line=/favouritism/.test(favLine217(top));o.line2=favLine217(last);G.v215.g={};G.v213.b={};return o;});
T(r.st&&r.g0===1&&r.g1===2&&r.g2===4&&r.s2===3&&r.line&&r.line2==="","the same crew given the bonus three months running: the others' grudge counts double and the popup warns: "+JSON.stringify(r));
/* an incident is born */
r=await p.evaluate(()=>{const o={};let d=Math.floor(G.t);while(dateOf(d).d!==V217.day)d++;G.t=d;F217.inc217=0;F217.kind217=.6;F217.truth217=0.1;tick217(d);o.none=open217().length;
	G.v215.g["t217_2|t217_0"]=6;tick217(d);const I=open217()[0];o.n=open217().length;o.k=I&&I.k;o.ab=I&&I.a+">"+I.b;o.lvl=I&&I.lvl;o.t=I&&I.t;o.x=I&&I.x.map(x=>x.r).join(",");window.I1=I.id;tick217(d);o.one=open217().length;
	const l0=G.recruits[C217[2].hustler].loy;const _a=adopt24;crewWeek24(d);o.sour=G.recruits[C217[2].hustler].loy<l0;o.line=incLine217("Los Angeles").replace(/<[^>]+>/g,"").replace(/\s+/g," ").slice(0,200);return o;});
T(r.none===0&&r.n===1&&r.k==="favour"&&r.ab==="t217_2>t217_0"&&r.lvl==="city"&&r.t===1&&r.one===1,"a crew with heavy grudges brings an incident against its rival, one a city: "+JSON.stringify(r).slice(0,200));
T(r.sour&&/trap house plays favourites/.test(r.line)&&/city's sit-down on/.test(r.line),"while it is open both crews sour; the city's table shows it: "+r.line);
/* the sit-down in the city */
r=await p.evaluate(()=>{const o={},I=inc217(I1);F217.sit217=.99;const h0=(G.v214&&G.v214.h[CR])||0;let d=I.due;G.t=d;tick217(d);o.lvl=I.lvl;o.st=I.st;o.tries=I.tries;o.g=G.v215.g["t217_2|t217_0"];
	/* a second one that works */G.v217.inc.push({id:"ix",k:"corner",city:"Los Angeles",a:"t217_1",b:"t217_0",an:C217[1].hustler,bn:C217[0].hustler,d,lvl:"city",st:"open",t:1,tries:0,due:d,x:[]});G.v215.g["t217_1|t217_0"]=5;F217.sit217=0;tick217(d);const J=inc217("ix");
	o.j=J.st+":"+J.rule+":"+(J.by===CR);o.jg=G.v215.g["t217_1|t217_0"];o.peace=G.v217.peace["t217_1|t217_0"]>d;o.h=G.v214.h[CR];return o;});
T(r.lvl==="table"&&r.st==="open"&&r.tries===1&&r.g===6,"the Crown's sit-down fails: it comes to La Cattedrale's table, the grudge stands: "+JSON.stringify(r));
T(r.j==="done:city:true"&&r.jg===undefined&&r.peace&&r.h>=1,"a sit-down that works buries the grudge, keeps the peace and makes the Crown's name: "+r.j);
/* the table */
r=await p.evaluate(async()=>{const o={},I=inc217(I1);I.tb=1;/* v223: my word takes a quarrel to the table; else it is a meeting */const S=seats217(I);o.roles=S.map(s=>s.r).join("|");F217.voice217=0;const V=S.map(s=>voice217(I,s).to).join("");o.v=V;
	document.querySelector('#modal').classList.remove('on');STK32.length=0;league212("Los Angeles");await new Promise(r=>setTimeout(r,300));document.querySelector('[data-tb217]').click();await new Promise(r=>setTimeout(r,400));const m=document.querySelector('#modal');
	o.rows=m.querySelectorAll('.tl217').length;o.btn=m.querySelectorAll('[data-rl217]').length;o.faces=m.querySelectorAll('.tl217 .tf217 svg').length>=o.rows;const R=m.firstElementChild.getBoundingClientRect();o.fit=R.bottom<=innerHeight+1&&R.right<=innerWidth+1;o.count=m.querySelector('.tc217').innerText;
	const l0=G.recruits[C217[2].hustler].loy,l1=G.recruits[C217[1].hustler].loy;m.querySelector('[data-rl217$="|fine"]').click();await new Promise(r=>setTimeout(r,400));o.st=I.st+":"+I.rule+":"+I.just+":"+(I.by===don195());
	o.won=G.recruits[C217[2].hustler].loy-l0;o.all=G.recruits[C217[1].hustler].loy-l1;o.g=G.v215.g["t217_2|t217_0"];o.back=/THE LEAGUE|LEAGUE/i.test(document.querySelector('#modal').innerText)&&!document.querySelector('[data-tb217]');document.querySelector('#modal').classList.remove('on');STK32.length=0;return o;});
T(/^Underboss\|Consigliere\|City Crown\|Hustler — s?he accuses\|Hustler — the accused/.test(r.roles)&&r.v.slice(3,5)==="ba","the table: the underboss, the consigliere, the Crown, both hustlers and whoever it touches: "+r.roles);
T(r.rows>=5&&r.btn===11&&r.faces&&r.fit&&/speak against the accused/.test(r.count),"everyone speaks once, every ruling (v223), the popup fits: "+r.rows+" "+r.count);
T(r.st==="done:fine:true:true"&&r.won===6&&r.all===1&&r.g===undefined&&r.back,"a just word: the wronged crew and the city gain, the grudge is buried, the city's table comes back: "+JSON.stringify(r).slice(-120));
/* the wrong man; a table nobody holds */
r=await p.evaluate(()=>{const o={},d=Math.floor(G.t);const mk=(id,t)=>{const I={id,k:"skim",city:"Los Angeles",a:"t217_2",b:"t217_1",an:C217[2].hustler,bn:C217[1].hustler,d,lvl:"table",st:"open",t,tries:1,due:d+V217.rule,x:[]};G.v217.inc.push(I);return I;};
	mk("iw",0);const l0=G.recruits[C217[1].hustler].loy;o.j=rule217("iw","fine");o.lost=G.recruits[C217[1].hustler].loy-l0;o.g=G.v215.g["t217_1|t217_2"];
	v223Fix().auto=1;const U=mk("iu",1);F217.voice217=0;G.t=U.due;tick217(U.due);o.auto=U.st+":"+U.rule+":"+(U.by===G.hc.Underboss)+":"+U.just;
	const s=JSON.parse(JSON.stringify(G));delete s.v217;try{const X=upgrade(s);o.old=!(X||s).v217;}catch(x){o.old="ERR "+x.message;}o.tut=/INCIDENTS AND THE TABLE/.test(TUTOR["crew|Bone 17 Tree"]);return o;});
T(r.j===false&&r.lost===-6&&r.g===4,"a word against the wrong man: his crew loses heart and holds it against the other: "+JSON.stringify(r).slice(0,60));
T(r.auto==="done:fine:true:true"&&r.old===true&&r.tut,"a table not held is ruled by the underboss on the consigliere's advice; an old save loads; the ⓘ explains it: "+r.auto);
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v217 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
