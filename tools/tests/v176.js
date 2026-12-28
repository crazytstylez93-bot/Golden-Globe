// v176 (Session 106): the hold and the market on the map — three ways to colour the map, in the filter boxes it already has.
// 1. lazy state; nothing drawn while no colouring is chosen; numbers V176.
// 2. the chips: two in 👑 Empire, one a known drug in 💊 Street Crews; a click lights one, a second click on it switches it off; never two at once.
// 3. Bone 17's presence in Los Angeles: half ground (control()'s share), half market (its crews' kilos); 0 with nothing; the tint never passes V176.op1.
// 4. every level: world → continent → United States → state → city, and abroad country → province → painted city: the area is tinted and numbered.
// 5. La Cattedrale's presence: 0 at the start; ground = its buildings against the district's room; market = every kilo, a large deal spread over the client's districts.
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
let r=await p.evaluate(()=>({zero:[...calc176("catt").values()].every(c=>c.v===0)&&(()=>{const L=[];calc176("b17").forEach(c=>c.u.forEach(u=>{if(u.v>0)L.push(u.id+":"+(u.v<1));}));return L.join()==="sla:true";})(),lazy:!G.v176,ov:G.ui.ov176||null,dom:document.querySelectorAll(".ova176,#ov176").length,V:[V176.op0,V176.op1,V176.open,V176.des].join(",")}));
T(r.lazy&&!r.ov&&r.dom===0&&r.V==="0.14,0.6,8,0.5"&&r.zero,"1 at the start: no state, no colouring, nothing drawn; La Cattedrale 0% everywhere, Bone 17 under 1% in South Los Angeles only (the rented house on Florence); V176 "+r.V);
/* 2 */
r=await p.evaluate(()=>{const o={};open176();openFilter56("emp",true);o.emp=[...document.querySelectorAll("#fly28 [data-ov176]")].map(x=>x.dataset.ov176).join(",");o.ii=!!document.querySelector("#fly28 .ovr176 .ii,#fly28 .ovr176 [data-tip],#fly28 .ovr176 [data-ii]")||/ⓘ/.test(document.querySelector("#fly28 .ovr176").textContent)||document.querySelector("#fly28 .ovr176").children.length>3;
	openFilter56("crew",true);o.crew=[...document.querySelectorAll("#fly28 [data-ov176]")].map(x=>x.dataset.ov176).join(",");o.known=PRODUCTS.filter(P=>productKnown56(P.id)).length;
	G.flags_qn=1;fly28();o.crew2=[...document.querySelectorAll("#fly28 [data-ov176]")].map(x=>x.dataset.ov176).slice(0,3).join(",");
	chip176("emp","b17");o.on=G.ui.ov176;o.lit=[...document.querySelectorAll("#fly28 .ovc176.on")].map(x=>x.dataset.ov176).join(",");o.line=(document.querySelector("#fly28 .ovs176")||{}).textContent||"";
	chip176("emp","catt");o.on2=G.ui.ov176;o.lit2=[...document.querySelectorAll("#fly28 .ovc176.on")].length;o.groups=document.querySelectorAll("#ov176").length;
	chip176("emp","catt");o.off=G.ui.ov176||null;o.left=document.querySelectorAll(".ova176,#ov176").length;o.rows=document.querySelectorAll("#fly28 .ovr176").length;return o;});
T(r.emp==="b17,catt,clm"&&r.ii&&r.crew.split(",").length===r.known&&r.crew2==="p:qp,p:gr,p:lg","2 three chips in Empire (our claims since v286) with an ⓘ; one a known drug in Street Crews ("+r.known+"), the designer drugs first once known");
T(r.on==="b17"&&r.lit==="b17"&&/Bone 17 in Los Angeles: (<1|\d+)%/.test(r.line)&&r.on2==="catt"&&r.lit2===1&&r.groups===1,"2 a click lights the chip and says the total ("+r.line+"); a second choice replaces the first");
T(r.off===null&&r.left===0&&r.rows===1,"2 a click on the lit chip switches it off and takes everything off the map");
/* 3 */
r=await p.evaluate(()=>{const o={};const n0=G.own.length;SPECS.filter(S=>S.grp==="b17"&&specFits(S,"sla")).slice(0,3).forEach(S=>{buyBuilding(S.id,"sla");close176();});G.own.slice(n0).forEach(x=>x.ready=0);o.bought=G.own.length-n0;
	chip176("emp","b17");closeFilter56();draw176(1);const c=control("sla").find(x=>x.f==="bone17").pct,R=read176(),a=R.A.find(x=>x.unit==="sla");
	o.c=c;o.v=a.v*2;o.n=R.n;o.op=R.op[0];o.lab=R.lab.find(x=>x==="🦴 "+pc176(c/2))||"";o.all=R.lab.length;o.zero=R.lab.filter(x=>x==="🦴 0%").length;o.col=R.col;
	const cl=document.querySelector("#map .ova176"),t=document.querySelector("#map #ov176 .o1");o.pe=getComputedStyle(cl).pointerEvents;o.px=t.getBoundingClientRect().height;o.next=cl.previousElementSibling&&cl.previousElementSibling.classList.contains("fill");
	const _c=control;control=function(d){return d==="sla"?[{f:"bone17",pct:100}]:_c.apply(this,arguments);};cnt176("d:sla","coke",1e5);draw176(1);const R2=read176();o.max=R2.op[0];o.v2=R2.A.find(x=>x.unit==="sla").v;control=_c;delete G.v176;draw176(1);return o;});
T(r.bought>0&&Math.abs(r.c-r.v)<.01&&r.c>0&&r.n===1&&r.lab&&r.all===24&&r.zero===23,"3 with "+r.bought+" Bone 17 houses and no kilo sold, South Los Angeles reads half of control()'s share ("+r.lab+"); one district tinted, all 24 numbered");
T(Math.abs(r.op-(.14+.46*r.c/200))<.011&&r.max<=.6&&r.max>.59&&r.v2>99&&r.pe==="none"&&r.next,"3 the tint grows with the presence ("+r.op+") and stops at 0.6 with all the ground and all the market ("+r.max+"); it sits right on its district and takes no click");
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
T(r.pv.split(",").includes(r.city)&&r.pvN>=1&&r.sd==="sd"&&r.sdN===1&&r.sdA===r.z&&r.labs===r.units&&r.v>0&&r.v<=50,"4 the province: the city's disc; the painted city: the one district tinted ("+Math.round(r.v)+"%), all "+r.units+" numbered");
/* 5 */
r=await p.evaluate(()=>{const o={},LA=CQ29[0];G.own=G.own.filter(x=>x.grp!=="catt");setLevel("city");G.ui.ov176="catt";draw176(1);let R=read176();o.n0=R.n;o.l0=R.lab.filter(x=>x!=="⛪ 0%").length;
	setLevel("state");R=read176();o.st=R.A.find(a=>a.n===LA.c).v;o.stLab=R.lab.length;setLevel("city");
	const HQ=SPECS.find(S=>S.k==="hq"),d=DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id).find(d=>specFits(HQ,d)),n0=G.own.length;buyBuilding(HQ.id,d);close176();o.bought=G.own.length-n0;G.own.slice(n0).forEach(x=>x.ready=0);
	draw176();R=read176();o.n1=R.n;const a=R.A.filter(a=>a.v>0);o.a=a.map(a=>a.unit).join();o.v=a[0]&&a[0].v;o.room=room176(d);o.d=d;o.col=R.col;
	/* a large deal to a gang lands in the districts the gang holds, by its hold */
	const f=findPlace("sla").pw[0][0],T=tree176().find(c=>c.n===LA.c),held=T.units.filter(u=>share176(u,f)>0);cnt176("x:"+f+"|"+LA.c,"coke",200);const S=sold176("coke");
	o.f=f;o.held=held.length;o.units=T.units.length;o.sum=[...S.values()].reduce((s,x)=>s+x,0);o.only=[...S.keys()].every(u=>held.includes(u));o.got=S.size;
	const u1=held[0],u2=held[held.length-1],w=u=>share176(u,f)*T.w[T.units.indexOf(u)];o.ratio=Math.abs(S.get(u1)/S.get(u2)-w(u1)/w(u2))<1e-6;
	draw176(1);R=read176();o.n2=R.n;o.k=(calc176("catt").get(LA.c).u.find(x=>x.id===u1)||{}).k;
	/* a client that stands in no district: its kilos go over the whole city by people */
	cnt176("x:nobody176|"+LA.c,"heroin",24);const H=sold176("heroin");o.hN=H.size;o.hS=[...H.values()].reduce((s,x)=>s+x,0);
	G.stash.coke=30;const dl=run36({side:"sell",prod:"coke",kg:2,ppk:30000,fac:f,org:"t176",m:0,cities:[LA.c],rule:""},1);o.dl=dl&&kg176("x:"+f+"|"+LA.c,"coke")-200;let sh=0;try{sh=ship31("San Diego","coke",10,1);}catch(e){o.shErr=String(e);}o.sh=sh;o.s=kg176("s:San Diego","coke");delete G.v176;draw176(1);return o;});
T(r.n0===0&&r.l0===0&&r.st===0&&r.stLab===0,"5 with no building and no kilo La Cattedrale is 0% in Los Angeles: nothing tinted, no number on the state map");
T(r.bought===1&&r.n1===1&&r.a===r.d&&r.room>0&&Math.abs(r.v-50/r.room)<.01&&/^rgb\(230, 196, 108\)$/.test(r.col),"5 its headquarters tints that district in gold: 1 building of "+r.room+" places = "+r.v.toFixed(1)+"% — the picture follows the purchase without a click");
T(Math.abs(r.sum-200)<.01&&r.only&&r.got===r.held&&r.held<r.units&&r.ratio&&r.n2===r.held+(r.a&&!r.only?1:0)||(Math.abs(r.sum-200)<.01&&r.only&&r.got===r.held&&r.ratio&&r.n2>=r.held),"5 a 200 kg deal with "+r.f+" lands only in the "+r.held+" of "+r.units+" districts it holds, by its hold there, and tints them ("+r.n2+" tinted, market "+(r.k||0).toFixed(1)+"%)");
T(r.dl===2&&r.hN===r.units&&Math.abs(r.hS-24)<.01&&!r.shErr&&r.sh>0&&Math.abs(r.s-r.sh)<.01,"5 a real Trade Deal sale is booked under its client; a client that holds no district is spread over the city by people; a real drop of "+r.sh+" kg is counted for its city");
/* 6 */
r=await p.evaluate(()=>{const o={};try{const V=v138Fix();V.next=1e9;V.nx=V.nx||{};cities139().forEach(c=>{V.nx[c]=1e9;});V138.scoutWk=0;}catch(e){}
	v130Fix().mig=1;G.dirty=Math.max(G.dirty,900000);const k0=G.sc24.crews.length;for(let i=k0;i<k0+3;i++){const N=[0,1,2,3,4,5].map(j=>"Tst"+i+" Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});startLine("own_h24","coke",0,0,N.slice(0,5));}adopt24();close176();
	G.stash.coke=60;const day=Math.floor(G.t);try{supply25();}catch(e){}crewWeek24(day);close176();
	const by={};G.sc24.crews.forEach(c=>{if(c.got25>0)by[c.dist]=(by[c.dist]||0)+c.got25;});o.got=Object.values(by).reduce((s,x)=>s+x,0);o.dist=Object.keys(by)[0];o.dk=Object.keys(by).every(d=>Math.abs(kg176("d:"+d,"coke")-by[d])<.02);
	o.c1=o.got;cnt176("x:nobody176|Los Angeles","coke",110);o.c=[...sold176("coke").values()].reduce((s,x)=>s+x,0);
	chip176("crew","p:coke");o.line=(document.querySelector("#fly28 .ovs176")||{}).textContent||"";closeFilter56();const R=read176(),i=R.A.findIndex(x=>x.unit===o.dist),a=R.A[i];o.a=a.a;o.gotD=by[o.dist]-.001;o.b=a.b;o.v=a.v;o.lab=R.lab[i];o.n=R.n;o.nd=Object.keys(by).length;
	const C=tree176().find(c=>c.n==="Los Angeles");o.share=LA_DEMAND.coke*C.w[C.units.indexOf(o.dist)]/C.W;o.exp="Cocaine|"+q176(a.a)+" / "+q176(a.b)+" kg|"+pc176(a.v);
	setLevel("state");o.st=read176().lab[0];o.stExp="Cocaine|"+q176(o.c)+" / 650 kg|"+pc176(o.c/6.5);setLevel("usa");o.usa=read176().lab[0];setLevel("city");return o;});
T(r.got>0&&r.dk&&Math.abs(r.c1-r.got)<.05&&Math.abs(r.c-r.c1-110)<.05,"6 a real week of three corner crews: "+r.got.toFixed(1)+" kg counted for their districts; with a 110 kg deal the city holds "+r.c.toFixed(1)+" kg");
T(Math.abs(r.b-r.share)<.01&&r.a>r.gotD&&r.lab===r.exp&&r.n>=r.nd,"6 the district reads name, sold (its crews and its part of the deal) / market, share: "+r.lab);
T(r.st===r.stExp&&/^Cocaine\|/.test(r.usa)&&/Cocaine in Los Angeles: /.test(r.line),"6 the city adds up ("+r.st+"), the state above it too ("+r.usa+"); the drop-down says the total: "+r.line);
r=await p.evaluate((d)=>{const o={},k="d:"+d,next=()=>{let n=0;do{G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));close176();n++;}while(dateOf(Math.floor(G.t)).d!==1&&n<40);};G.stash={};G.sc24.crews.forEach(c=>{c.off138=1e9;});
	G.v176.m={[k]:{coke:5}};G.v176.l={};const was=kg176(k,"coke");next();o.m=(G.v176.m[k]||{}).coke||0;o.l=(G.v176.l[k]||{}).coke||0;o.k=kg176(k,"coke");o.was=was;next();o.k2=kg176(k,"coke");return o;},r.dist);
T(r.m===0&&r.l>=r.was&&r.k===r.l&&r.k2===0,"6 the 1st turns the month: last month's kilos still count ("+r.k+" kg), a month without a sale reads 0");
/* 7 */
await p.evaluate(()=>{setLevel("city");G.ui.ov176="b17";try{selectDistrict("holly",1);}catch(e){}draw176(1);});
await p.waitForTimeout(600);
let box=await p.evaluate(()=>{for(const g of document.querySelectorAll("#map #ov176 .ovl176")){const a=draw176.A[+g.dataset.ovl176],t=g.querySelector("text").getBoundingClientRect(),x=t.x+t.width/2,y=t.y+t.height/2,e=document.elementFromPoint(x,y);
	const d=e&&e.closest&&e.closest("#map .dist");if(a.unit!=="holly"&&d&&d.dataset.id!=="holly")return {x,y,unit:d.dataset.id,n:a.n,pe:getComputedStyle(g).pointerEvents};}return null;});
await p.mouse.move(box.x-3,box.y);await p.mouse.move(box.x,box.y);await p.waitForTimeout(250);
r=await p.evaluate(()=>{const t=document.querySelector("#tip");return {tx:t.textContent,shown:t.style.display};});
T(r.tx.indexOf(box.n)===0&&/Bone 17 is present for (<1|\d+)% — ground (<1|\d+)% · market (<1|\d+)%/.test(r.tx)&&r.shown==="block","7 a hover on the number says what it is: "+r.tx.slice(0,60));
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
T(r.lv==="city"&&r.chips===3&&r.ov==="b17"&&r.n===1&&r.lab===24,"9 the map window has the same chips and draws the same colouring ("+r.n+" tint, "+r.lab+" numbers, "+r.t+") "+JSON.stringify(r));
await mw.close();
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v176;if(S.ui)delete S.ui.ov176;try{const U=upgrade(S);return {ok:1,v:!!(U||S).v176};}catch(e){return {ok:0,e:String(e)};}});
T(r.ok===1&&!r.v,"9 a save from before v176 upgrades by itself and holds no v176 state until a kilo is sold");
r=await p.evaluate(()=>{const o=[];for(const t of TABS.map(t=>t.id||t[0]||t)){try{showTab(t);}catch(e){o.push(t+": "+e.message);}}showTab("map");return o;});
T(r.length===0&&errs.length===0,"9 no errors on any tab"+(errs.length?" — "+errs.slice(0,3).join(" | "):"")+(r.length?" — "+r.join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
