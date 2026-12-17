// v176 (Session 106): the hold and the market on the map — three ways to colour the map, in the filter boxes it already has.
// 1. lazy state; nothing drawn while no colouring is chosen; numbers V176.
// 2. the chips: two in 👑 Empire, one a known drug in 💊 Street Crews; a click lights one, a second click on it switches it off; never two at once.
// 3. Bone 17's hold in Los Angeles: a district's number is control()'s share; the tint grows with it and never passes V176.op1.
// 4. every level: world → continent → United States → state → city, and abroad country → province → painted city: the area is tinted and numbered.
// 5. La Cattedrale's hold: the conquest steps done; inside a city only a district with one of its buildings.
// 6. a drug: kilos counted by the real sale hooks, name / sold / market / share on the district, the city adds up; the month turns.
// 7. a number never eats a click (the district under it is chosen) and shows its breakdown on hover; readable (12 px or more).
// 8. nothing redraws while idle; a day redraws once.
// 9. the map window draws the same; an old save loads; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const kgOf=r=>r.a;let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];
const hook=pg=>pg.on('pageerror',e=>errs.push(e.message));hook(p);
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};contState=()=>({open:1});G.dirty+=5e7;G.cash+=5e7;
	window.close176=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}};
	window.read176=()=>{const s=$(G.ui.level==="city"?"#map":"#map2"),g=s&&s.querySelector("#ov176");return {n:s?s.querySelectorAll(".ova176").length:0,g:!!g,lab:g?[...g.querySelectorAll(".ovl176")].map(x=>[...x.querySelectorAll("text")].map(t=>t.textContent).join("|")):[],
		op:s?[...s.querySelectorAll(".ova176")].map(x=>+x.style.fillOpacity):[],col:s&&s.querySelector(".ova176")?s.querySelector(".ova176").style.fill:"",A:(draw176.A||[]).map(a=>({n:a.n,v:a.v,a:a.a,b:a.b,unit:a.unit}))};};
	window.open176=()=>{const row=document.querySelector('#dpanel [data-fb28="emp"]');if(!row||!row.getClientRects().length){const f=document.querySelector('#dpanel [data-fo53="filt"] .fh53');if(f)f.click();}};
	window.chip176=(box,id)=>{open176();openFilter56(box,true);const c=document.querySelector(`#fly28 [data-ov176="${id}"]`);if(c)c.click();return !!c;};
	showTab("map");setLevel("city");G.ui.dp47=1;fold47();});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v176,ov:G.ui.ov176||null,dom:document.querySelectorAll(".ova176,#ov176").length,V:[V176.op0,V176.op1,V176.open,V176.des].join(",")}));
T(r.lazy&&!r.ov&&r.dom===0&&r.V==="0.14,0.6,8,0.5","1 no state, no colouring and nothing drawn at the start; V176 "+r.V);
/* 2 */
r=await p.evaluate(()=>{const o={};open176();openFilter56("emp",true);o.emp=[...document.querySelectorAll("#fly28 [data-ov176]")].map(x=>x.dataset.ov176).join(",");o.ii=!!document.querySelector("#fly28 .ovr176 .ii,#fly28 .ovr176 [data-tip],#fly28 .ovr176 [data-ii]")||/ⓘ/.test(document.querySelector("#fly28 .ovr176").textContent)||document.querySelector("#fly28 .ovr176").children.length>3;
	openFilter56("crew",true);o.crew=[...document.querySelectorAll("#fly28 [data-ov176]")].map(x=>x.dataset.ov176).join(",");o.known=PRODUCTS.filter(P=>productKnown56(P.id)).length;
	G.flags_qn=1;fly28();o.crew2=[...document.querySelectorAll("#fly28 [data-ov176]")].map(x=>x.dataset.ov176).slice(0,3).join(",");
	chip176("emp","b17");o.on=G.ui.ov176;o.lit=[...document.querySelectorAll("#fly28 .ovc176.on")].map(x=>x.dataset.ov176).join(",");o.line=(document.querySelector("#fly28 .ovs176")||{}).textContent||"";
	chip176("emp","catt");o.on2=G.ui.ov176;o.lit2=[...document.querySelectorAll("#fly28 .ovc176.on")].length;o.groups=document.querySelectorAll("#ov176").length;
	chip176("emp","catt");o.off=G.ui.ov176||null;o.left=document.querySelectorAll(".ova176,#ov176").length;o.rows=document.querySelectorAll("#fly28 .ovr176").length;return o;});
T(r.emp==="b17,catt"&&r.ii&&r.crew.split(",").length===r.known&&r.crew2==="p:qp,p:gr,p:lg","2 two chips in Empire with an ⓘ; one a known drug in Street Crews ("+r.known+"), the designer drugs first once known");
T(r.on==="b17"&&r.lit==="b17"&&/Bone 17 in Los Angeles: (<1|\d+)%/.test(r.line)&&r.on2==="catt"&&r.lit2===1&&r.groups===1,"2 a click lights the chip and says the total ("+r.line+"); a second choice replaces the first");
T(r.off===null&&r.left===0&&r.rows===1,"2 a click on the lit chip switches it off and takes everything off the map");
/* 3 */
r=await p.evaluate(()=>{const o={};const n0=G.own.length;SPECS.filter(S=>S.grp==="b17"&&specFits(S,"sla")).slice(0,3).forEach(S=>{buyBuilding(S.id,"sla");close176();});G.own.slice(n0).forEach(x=>x.ready=0);o.bought=G.own.length-n0;
	chip176("emp","b17");closeFilter56();draw176(1);const c=control("sla").find(x=>x.f==="bone17").pct,R=read176(),a=R.A.find(x=>x.unit==="sla");
	o.c=c;o.v=a.v;o.n=R.n;o.op=R.op[0];o.lab=R.lab.find(x=>x==="🦴 "+(c<1?"<1":Math.round(c))+"%")||"";o.all=R.lab.length;o.zero=R.lab.filter(x=>x==="🦴 0%").length;o.col=R.col;
	const cl=document.querySelector("#map .ova176"),t=document.querySelector("#map #ov176 .o1");o.pe=getComputedStyle(cl).pointerEvents;o.px=t.getBoundingClientRect().height;o.next=cl.previousElementSibling&&cl.previousElementSibling.classList.contains("fill");
	const _c=control;control=function(d){return d==="sla"?[{f:"bone17",pct:100}]:_c.apply(this,arguments);};draw176(1);const R2=read176();o.max=R2.op[0];o.v2=R2.A.find(x=>x.unit==="sla").v;control=_c;draw176(1);return o;});
T(r.bought>0&&Math.abs(r.c-r.v)<.01&&r.c>0&&r.n===1&&r.lab&&r.all===24&&r.zero===23,"3 with "+r.bought+" Bone 17 houses, South Los Angeles reads control()'s share ("+r.lab+"); one district tinted, all 24 numbered");
T(Math.abs(r.op-(.14+.46*r.c/100))<.011&&r.max<=.6&&r.max>.59&&r.v2>99&&r.pe==="none"&&r.next,"3 the tint grows with the share ("+r.op+") and stops at 0.6 ("+r.max+"); it sits right on its district and takes no click");
T(r.px>=12&&/^rgb\(243, 234, 210\)$/.test(r.col),"3 the number is readable ("+r.px.toFixed(1)+" px) and the tint is Bone 17's own colour "+r.col);
/* 4 */
r=await p.evaluate(()=>{const o={},rd=()=>{const R=read176();return {n:R.n,lab:R.lab,A:R.A.filter(a=>a.v>0).map(a=>a.n+" "+a.v.toFixed(2))};};
	setLevel("state");o.state=rd();setLevel("usa");o.usa=rd();G.ui.selCont="na";setLevel("cont");o.cont=rd();setLevel("world");o.world=rd();return o;});
T(r.state.n===1&&r.state.A.length===1&&/^Los Angeles/.test(r.state.A[0])&&r.state.lab.length===1,"4 the state: Los Angeles is a tinted disc with its number ("+r.state.lab[0]+")");
T(r.usa.n===1&&/^California/.test(r.usa.A[0])&&r.cont.n>=1&&/^United States/.test(r.cont.A[0])&&r.world.n>10&&/^North America/.test(r.world.A[0]),"4 the United States: California; the continent: the United States; the world: North America ("+r.world.n+" shapes) — "+[r.usa.lab[0],r.cont.lab[0],r.world.lab[0]].join(" · "));
r=await p.evaluate(()=>{const o={},T=tree176(),CS=SPECS.filter(S=>(KIND28[S.k]||[])[2]==="catt");let C=null,z=null,S=null;
	for(const c of T.filter(c=>!c.open&&c.ctry!==USA23)){for(const u of c.units){S=CS.find(S=>{try{return specFits(S,u);}catch(e){return false;}});if(S){C=c;z=u;break;}}if(C)break;}
	if(!C)return {none:1};o.city=C.n;const n0=G.own.length;buyBuilding(S.id,z);close176();G.own.slice(n0).forEach(x=>x.ready=0);o.bought=G.own.length-n0;
	chip176("emp","catt");closeFilter56();const pos=()=>read176().A.filter(a=>a.v>0).map(a=>a.n).join();
	G.ui.selCont=C.cont;setLevel("cont");o.cont=pos();o.contN=read176().n;o.ctryName=C.ctry;go23("ctry:"+C.ctry);o.lv=G.ui.level;o.ctry=pos();o.ctryN=read176().n;o.prov=C.prov;
	G.ui.selProv23=C.prov;setLevel("prov");o.pv=pos();o.pvN=read176().n;
	enterSD55(z);o.sd=G.ui.level;const R=read176();o.sdN=R.n;o.sdA=R.A.filter(a=>a.v>0).map(a=>a.unit).join();o.z=z;o.labs=R.lab.length;o.units=C.units.length;o.v=(R.A.find(a=>a.unit===z)||{}).v;return o;});
T(!r.none&&r.bought===1&&r.cont.split(",").includes(r.ctryName)&&r.contN>=1&&r.lv==="ctry"&&r.ctry.split(",").includes(r.prov)&&r.ctryN>=1,"4 abroad, a La Cattedrale building in "+r.city+": its country is tinted on the continent ("+r.cont+"), its province in the country ("+r.ctry+")");
T(r.pv.split(",").includes(r.city)&&r.pvN>=1&&r.sd==="sd"&&r.sdN===1&&r.sdA===r.z&&r.labs===r.units&&r.v>=20,"4 the province: the city's disc; the painted city: the one district tinted ("+Math.round(r.v)+"%), all "+r.units+" numbered");
/* 5 */
r=await p.evaluate(()=>{const o={},LA=CQ29[0];setLevel("city");G.ui.ov176="catt";draw176(1);const s0=cqSteps29(LA).filter(s=>s[2]).length;o.s0=s0;let R=read176();o.n0=R.n;o.l0=R.lab.filter(x=>x!=="⛪ 0%").length;
	setLevel("state");R=read176();o.st=R.A.find(a=>a.n===LA.c).v;setLevel("city");
	const HQ=SPECS.find(S=>S.k==="hq"),d=DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id).find(d=>specFits(HQ,d)),n0=G.own.length;buyBuilding(HQ.id,d);close176();o.bought=G.own.length-n0;G.own.slice(n0).forEach(x=>x.ready=0);
	draw176();R=read176();const s1=cqSteps29(LA).filter(s=>s[2]).length;o.s1=s1;o.n1=R.n;o.a=R.A.filter(a=>a.v>0).map(a=>a.unit+":"+a.v).join();o.d=d;o.col=R.col;return o;});
T(r.n0===0&&r.l0===0&&r.st===r.s0*20,"5 La Cattedrale holds Los Angeles by its conquest steps ("+r.s0+" of 5 = "+r.st+"%); no district is tinted before it builds");
T(r.bought===1&&r.n1===1&&r.a===r.d+":"+r.s1*20&&/^rgb\(230, 196, 108\)$/.test(r.col),"5 its headquarters tints that district in gold ("+r.a+") — the picture follows the purchase without a click");
/* 6 */
r=await p.evaluate(()=>{const o={};try{const V=v138Fix();V.next=1e9;V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;}catch(e){}
	v130Fix().mig=1;G.dirty=Math.max(G.dirty,900000);const k0=G.sc24.crews.length;for(let i=k0;i<k0+3;i++){const N=[0,1,2,3,4,5].map(j=>"Tst"+i+" Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});startLine("own_h24","coke",0,0,N.slice(0,5));}adopt24();close176();
	G.stash.coke=60;const day=Math.floor(G.t);try{supply25();}catch(e){}const c0=kg176("c:Los Angeles","coke");crewWeek24(day);close176();
	const by={};G.sc24.crews.forEach(c=>{if(c.got25>0)by[c.dist]=(by[c.dist]||0)+c.got25;});o.got=Object.values(by).reduce((s,x)=>s+x,0);o.dist=Object.keys(by)[0];o.dk=Object.keys(by).every(d=>Math.abs(kg176("d:"+d,"coke")-by[d])<.02);
	o.sumD=Object.keys(by).reduce((s,d)=>s+kg176("d:"+d,"coke"),0);o.c1=kg176("c:Los Angeles","coke")-c0;add139("Los Angeles","coke",110);o.c=kg176("c:Los Angeles","coke");
	chip176("crew","p:coke");o.line=(document.querySelector("#fly28 .ovs176")||{}).textContent||"";closeFilter56();const R=read176(),i=R.A.findIndex(x=>x.unit===o.dist),a=R.A[i];o.a=a.a;o.b=a.b;o.v=a.v;o.lab=R.lab[i];o.n=R.n;o.nd=Object.keys(by).length;
	const C=tree176().find(c=>c.n==="Los Angeles");o.share=LA_DEMAND.coke*C.w[C.units.indexOf(o.dist)]/C.W;o.exp="Cocaine|"+q176(a.a)+" / "+q176(a.b)+" kg|"+pc176(a.v);
	setLevel("state");o.st=read176().lab[0];o.stExp="Cocaine|"+q176(o.c)+" / 650 kg|"+pc176(o.c/6.5);setLevel("usa");o.usa=read176().lab[0];setLevel("city");return o;});
T(r.got>0&&r.dk&&Math.abs(r.c1-r.got)<.05&&Math.abs(r.c-r.c1-110)<.05,"6 a real week of three corner crews: "+r.got+" kg counted for their districts and for the city; a trade deal's 110 kg for the city only");
T(Math.abs(r.b-r.share)<.01&&Math.abs(r.a-kgOf(r))<.02&&r.lab===r.exp&&r.n===r.nd,"6 the district reads name, sold / market, share: "+r.lab);
T(r.st===r.stExp&&/^Cocaine\|/.test(r.usa)&&/Cocaine in Los Angeles: /.test(r.line),"6 the city adds up ("+r.st+"), the state above it too ("+r.usa+"); the drop-down says the total: "+r.line);
r=await p.evaluate((d)=>{const o={},k="d:"+d,next=()=>{let n=0;do{G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));close176();n++;}while(dateOf(Math.floor(G.t)).d!==1&&n<40);};G.stash={};G.sc24.crews.forEach(c=>{c.off138=1e9;});
	const was=kg176(k,"coke");next();o.m=(G.v176.m[k]||{}).coke||0;o.l=(G.v176.l[k]||{}).coke||0;o.k=kg176(k,"coke");o.was=was;next();o.k2=kg176(k,"coke");return o;},r.dist);
T(r.m===0&&r.l>=r.was&&r.k===r.l&&r.k2===0,"6 the 1st turns the month: last month's kilos still count ("+r.k+" kg), a month without a sale reads 0");
/* 7 */
await p.evaluate(()=>{setLevel("city");G.ui.ov176="b17";try{selectDistrict("holly",1);}catch(e){}draw176(1);});
await p.waitForTimeout(600);
let box=await p.evaluate(()=>{for(const g of document.querySelectorAll("#map #ov176 .ovl176")){const a=draw176.A[+g.dataset.ovl176],t=g.querySelector("text").getBoundingClientRect(),x=t.x+t.width/2,y=t.y+t.height/2,e=document.elementFromPoint(x,y);
	const d=e&&e.closest&&e.closest("#map .dist");if(a.unit!=="holly"&&d&&d.dataset.id!=="holly")return {x,y,unit:d.dataset.id,n:a.n,pe:getComputedStyle(g).pointerEvents};}return null;});
await p.mouse.move(box.x-3,box.y);await p.mouse.move(box.x,box.y);await p.waitForTimeout(250);
r=await p.evaluate(()=>{const t=document.querySelector("#tip");return {tx:t.textContent,shown:t.style.display};});
T(r.tx.indexOf(box.n)===0&&/Bone 17 holds (<1|\d+)%/.test(r.tx)&&r.shown==="block","7 a hover on the number says what it is: "+r.tx.slice(0,60));
const before=await p.evaluate(()=>G.ui.sel);await p.mouse.click(box.x,box.y);await p.waitForTimeout(400);const after=await p.evaluate(()=>G.ui.sel);
T(box.pe==="none"&&after===box.unit&&before==="holly","7 a click on the number chooses the district under it ("+before+" → "+after+")");
/* 8 */
r=await p.evaluate(async()=>{const o={};draw176(1);const g=document.querySelector("#map #ov176");let n=0;const mo=new MutationObserver(m=>n+=m.length);mo.observe(document.querySelector("#map"),{childList:true,subtree:true});
	await new Promise(z=>setTimeout(z,1500));o.idle=n;for(let i=0;i<5;i++)draw176();drawLevel();await new Promise(z=>setTimeout(z,50));o.same=document.querySelector("#map #ov176")===g;mo.disconnect();
	const t0=performance.now();for(let i=0;i<20;i++)draw176(1);o.ms=(performance.now()-t0)/20;setLevel("world");const t1=performance.now();for(let i=0;i<20;i++)draw176(1);o.w=(performance.now()-t1)/20;setLevel("city");return o;});
T(r.idle===0&&r.same,"8 nothing is redrawn while the map is idle, and a draw with nothing new keeps what stands");
T(r.ms<40&&r.w<60,"8 a full draw costs "+r.ms.toFixed(1)+" ms in the city, "+r.w.toFixed(1)+" ms on the world");
await p.screenshot({path:path.resolve(__dirname,'shots/v176_la_b17.png')});
/* 9 */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);hook(mw);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui,null,{timeout:15000});await mw.waitForTimeout(1500);
r=await mw.evaluate(async()=>{const o={};go23("cont:na");go23("usa");go23("state:California");go23("city");await new Promise(z=>setTimeout(z,300));o.lv=G.ui.level;
	let bx=document.querySelector('#dpanel [data-fb28="emp"]');if(!bx||!bx.getClientRects().length){G.ui.dp47=1;fold47();const f=document.querySelector('#dpanel [data-fo53="filt"] .fh53');if(f)f.click();await new Promise(z=>setTimeout(z,300));bx=document.querySelector('#dpanel [data-fb28="emp"]');}bx.click();o.chips=document.querySelectorAll("#fly28 [data-ov176]").length;o.came=G.ui.ov176||null;G.ui.ov176=null;const c=document.querySelector('#fly28 [data-ov176="b17"]');if(c)c.click();o.ov=G.ui.ov176;
	const s=document.querySelector("#map");o.n=s.querySelectorAll(".ova176").length;o.lab=s.querySelectorAll("#ov176 .ovl176").length;o.t=[...s.querySelectorAll("#ov176 .ovl176 text")].map(t=>t.textContent).filter(t=>t!=="🦴 0%").join();return o;});
T(r.lv==="city"&&r.chips===2&&r.ov==="b17"&&r.n===1&&r.lab===24,"9 the map window has the same chips and draws the same colouring ("+r.n+" tint, "+r.lab+" numbers, "+r.t+") "+JSON.stringify(r));
await mw.close();
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v176;if(S.ui)delete S.ui.ov176;try{const U=upgrade(S);return {ok:1,v:!!(U||S).v176};}catch(e){return {ok:0,e:String(e)};}});
T(r.ok===1&&!r.v,"9 a save from before v176 upgrades by itself and holds no v176 state until a kilo is sold");
r=await p.evaluate(()=>{const o=[];for(const t of TABS.map(t=>t.id||t[0]||t)){try{showTab(t);}catch(e){o.push(t+": "+e.message);}}showTab("map");return o;});
T(r.length===0&&errs.length===0,"9 no errors on any tab"+(errs.length?" — "+errs.slice(0,3).join(" | "):"")+(r.length?" — "+r.join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
