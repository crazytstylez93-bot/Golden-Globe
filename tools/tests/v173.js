// v173 (Session 103): each building abroad holds its own stock — overseas logistics, part A.
// 1. lazy: no G.v173 at start; numbers V173.
// 2. production goes into the building that made it; the continent's total equals the buildings plus the road.
// 3. a link is real: a farm's harvest goes by truck to its lab and arrives after the days the distance gives; the lab cooks only what it holds; the lab sends on to its warehouse.
// 4. an unlinked farm fills up and then spoils (the total falls with it); a truck only takes what fits.
// 5. a sale takes from the buildings that send home first, then warehouses; goods without a building go to a lab that cooks with them, else the warehouse with room.
// 6. a link only reaches a building on the same continent (or home to LA).
// 7. an old save: the pile is split over the buildings, a farm and a lab without a link are linked as they worked before, one alert; nothing is lost.
// 8. screens: the 🔗 chip on the Farms, Labs and Warehouses cards, the popup (choose, keep it here), the building file row, 📦 Where it is, the country panel.
// 9. explained: the pages' ⓘ, the alert with named items and a GO that finds the chip, the whisper lights it.
// 10. the map window; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v173/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.addStyleTag({content:'#tip{display:none!important}'});
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.dirty+=5e7;
	window.A173=[];const _a=alert;alert=function(o){A173.push(o||{});return _a.apply(this,arguments);};
	window.shut173=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}};
	window.run173=n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));shut173();}};
	window.first173=()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;run173(d-Math.floor(G.t));};
	window.sum173=c=>{const V=G.v173,P=stockOf(c),o={};Object.keys(P).forEach(k=>{let h=0;bld173(c).forEach(b=>{h+=+((V.h[b.id]||{})[k])||0;});V.tr.forEach(x=>{if(x.c===c&&x.p===k)h+=x.kg;});o[k]=[Math.round(P[k]*10)/10,Math.round((h+((loose173(c)[k])||0))*10)/10];});return o;};
	window.eq173=c=>Object.values(sum173(c)).every(([a,b])=>Math.abs(a-b)<.2);
	const sf=specFits,fs=freeSlots;specFits=()=>[true,""];freeSlots=()=>1;
	buyBuilding("farmS","co_cloud");buyBuilding("anatra","br_manaus");buyBuilding("linea","oc_cali");buyBuilding("farmS","pe_andes");buyBuilding("linea","oc_bogota");
	specFits=sf;freeSlots=fs;window.B173=G.own.filter(ab173);B173.forEach(o=>{o.ready=0;});B173[1].make="gr";});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v173,n:B173.length,k:B173.map(o=>o.k).join(","),V:[V173.farm,V173.kmDay,V173.dflt].join(",")}));
T(r.lazy&&r.n===5&&r.k.startsWith("farm,lab,wh,farm")&&r.V==="2,600,2","1 lazy state; five buildings in South America; V173 "+JSON.stringify(r));
/* 2 + 3 */
r=await p.evaluate(()=>{const [F,L,W]=B173;v10Link(F.id,L.id);v10Link(L.id,W.id);first173();const V=G.v173,o={};
	o.farmMade=V.h[F.id]&&V.h[F.id].qp===undefined;o.tr=V.tr.filter(x=>x.f===F.id).map(x=>x.kg+"|"+(x.d1-x.d0));o.days=days173(F,L);o.eq1=eq173("sa");o.labIdle=!((V.h[L.id]||{}).gr>0);
	run173(o.days);o.arrived=(V.h[L.id]||{}).qp;o.road=V.tr.filter(x=>x.f===F.id).length;first173();run173(6);o.gr=(G.v173.h[W.id]||{}).gr||0;o.eq2=eq173("sa");o.hist=(G.hist[L.id]||[]).slice(-6).map(x=>x.t).join(" / ").slice(0,300);return o;});
T(r.tr.length===1&&r.tr[0]===80+"|"+r.days&&r.days>=2,"2 the harvest leaves the farm by truck: "+r.tr+" (days "+r.days+")");
T(r.eq1&&r.eq2,"2 the total equals the buildings plus the road, both months");
T(r.labIdle&&r.arrived>=80&&r.road===0,"3 the lab had nothing to cook in the first month and the powder arrived after the days ("+r.arrived+" kg)");
T(r.gr>0,"3 the lab cooked from its own powder and sent Gold Rocks on to the warehouse ("+r.gr+" kg)");
/* 4 */
r=await p.evaluate(()=>{const F2=B173[3],V=G.v173;first173();first173();const h=held173(F2.id),room=room173(F2);const a=A173.filter(x=>/Spoiled abroad/.test(x.title||"")).length;
	const tot=stockOf("sa").qp;const W=B173[2],f0=free173(W);return {h,room,a,eq:eq173("sa"),hist:(G.hist[F2.id]||[]).some(x=>/spoiled/.test(x.t)),f0,tot};});
T(r.h<=r.room+.1&&r.room===160&&r.a>0&&r.hist&&r.eq,"4 an unlinked farm holds two harvests, the rest spoils (alert, history), the total falls with it "+JSON.stringify(r));
r=await p.evaluate(()=>{const [F,L,W]=B173,V=G.v173;V.h[W.id]=V.h[W.id]||{};const sp=room173(W);const x=sp-held173(W.id)-in173(W.id)-10;V.h[W.id].gr=(V.h[W.id].gr||0)+x;stockOf("sa").gr=(stockOf("sa").gr||0)+x;
	const f=free173(W);first173();run173(3);const sent=V.tr.filter(t=>t.t===W.id).concat([]).reduce((a,t)=>a+t.kg,0);return {f,held:held173(W.id),room:sp,eq:eq173("sa")};});
T(r.held<=r.room+.1&&r.eq,"4 a truck only takes what fits at the other end (the warehouse "+Math.round(r.held)+" / "+r.room+" kg)");
/* 5 */
r=await p.evaluate(()=>{const [F,L,W,F2,W2]=B173,V=G.v173;const w0=(V.h[W.id]||{}).gr||0,l0=(V.h[L.id]||{}).gr||0;stockOf("sa").gr-=20;rec173("sa");const w1=(V.h[W.id]||{}).gr||0,l1=(V.h[L.id]||{}).gr||0;
	const coke0=stockOf("sa").coke||0;stockOf("sa").coke=coke0+100;rec173("sa");const inW=B173.filter(o=>o.k==="wh").reduce((a,o)=>a+((V.h[o.id]||{}).coke||0),0);
	v10Link(L.id,"stash");const l2=(V.h[L.id]||{}).gr||0;V.h[L.id].gr=(V.h[L.id].gr||0)+30;stockOf("sa").gr+=30;stockOf("sa").gr-=25;rec173("sa");const l3=(V.h[L.id]||{}).gr||0;v10Link(L.id,W.id);
	return {w:[w0,w1],l:[l0,l1],inW,l3:[l2+30,l3],eq:eq173("sa")};});
T(Math.abs(r.w[0]-r.w[1]-20)<.2&&r.l[0]===r.l[1],"5 a sale takes from the warehouse first "+JSON.stringify(r.w));
T(r.inW>=99.9,"5 goods that arrive without a building go to a warehouse when no lab cooks them ("+r.inW+" kg cocaine)");
T(Math.abs(r.l3[0]-r.l3[1]-25)<.2&&r.eq,"5 a lab that sends home gives first "+JSON.stringify(r.l3));
/* 6 */
r=await p.evaluate(()=>{const sf=specFits,fs=freeSlots;specFits=()=>[true,""];freeSlots=()=>1;buyBuilding("linea","oc_rotterdam");buyBuilding("linea","oc_rome");specFits=sf;freeSlots=fs;
	const eu=G.own.filter(o=>ab173(o)&&cont173(o)==="eu");const F=B173[0],T=v10LinkTargets(F).map(x=>x.id);return {eu:eu.length,cross:eu.some(o=>T.includes(o.id)),same:T.includes(B173[1].id)&&T.includes(B173[2].id)};});
T(r.eu>0&&!r.cross&&r.same,"6 a farm's links reach only the same continent "+JSON.stringify(r));
/* 7 the old save */
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v173;S.own.filter(o=>ab173(o)&&cont173(o)==="sa").forEach(o=>{delete o.to;});S.stock.sa={qp:300,gr:120,coke:40};
	G=S;try{upgrade&&upgrade(G);}catch(e){}A173.length=0;const before=JSON.stringify(stockOf("sa"));run173(1);const V=G.v173,F=G.own.find(o=>o.id===B173[0].id),L=G.own.find(o=>o.id===B173[1].id),F2=G.own.find(o=>o.id===B173[3].id);
	return {mig:V.mig,fTo:F.to===L.id,f2:!!F2.to,lTo:!!L.to&&own173(L.to).k==="wh",al:A173.some(a=>/own stock/.test(a.title||"")),split:Object.keys(V.h).filter(k=>held173(k)>0).length,lq:((V.h[L.id]||{}).qp||0),eq:eq173("sa"),before,after:JSON.stringify(stockOf("sa"))};});
T(r.mig===1&&r.fTo&&r.f2&&r.lTo&&r.al,"7 an old save: unlinked farms go to the lab, the lab to a warehouse, told in one alert "+JSON.stringify({fTo:r.fTo,f2:r.f2,lTo:r.lTo,al:r.al}));
T(r.split>=2&&r.lq>=100&&r.eq,"7 the pile is split over the buildings (the powder to the lab that cooks it: "+r.lq+" kg) and nothing is lost ("+r.split+" buildings; "+r.before+" → "+r.after+")");
await p.evaluate(()=>{G.own.forEach(o=>{if(ab173(o))o.ready=0;});window.B173=G.own.filter(ab173);});
/* 8 */
r=await p.evaluate(()=>{const o={};manage("ops","Farms");o.f=[...document.querySelectorAll(".view.page.on [data-lc57farm] .lk173")].map(x=>x.textContent);
	manage("ops","Labs");o.l=[...document.querySelectorAll(".view.page.on [data-lb83p] .lk173")].map(x=>x.textContent);
	manage("ops","Warehouses");o.w=[...document.querySelectorAll(".view.page.on [data-oid29] .lk173")].map(x=>x.textContent);o.sh=/data-wh173/.test(v10ForeignStock());return o;});
T(r.f.length>=2&&r.l.length>=1&&r.w.length>=2&&r.f.some(x=>/→/.test(x)),"8 the 🔗 chip stands on every card abroad "+JSON.stringify({f:r.f,l:r.l}));
T(r.sh,"8 Stock abroad has 📦 Where it is");
await p.evaluate(()=>{manage("ops","Farms");});
await p.click(`.view.page.on [data-lc57farm="${await p.evaluate(()=>B173[3].id)}"] .lk173`);await p.waitForTimeout(250);
r=await p.evaluate(()=>({pop:!!document.querySelector("#modal.on .lk173p"),n:document.querySelectorAll("#modal [data-lk173]").length,ii:!!document.querySelector("#modal .lk173p .ii"),keep:!!document.querySelector('#modal [data-lk173$="|"]')}));
T(r.pop&&r.n>=3&&r.ii&&r.keep,"8 a click on the chip opens Where it sends: the choices, Keep it here, an ⓘ "+JSON.stringify(r));
const tid=await p.evaluate(()=>B173[1].id);await p.click(`#modal [data-lk173$="|${tid}"]`);await p.waitForTimeout(200);
r=await p.evaluate(tid=>({to:G.own.find(o=>o.id===B173[3].id).to===tid,on:!!document.querySelector(`#modal .op173.on[data-lk173$="|${tid}"]`)}),tid);
T(r.to&&r.on,"8 choosing a lab links the farm and the popup shows it");
r=await p.evaluate(()=>{shut173();bf39b(B173[2].id);const x=!!document.querySelector("#modal [data-lk173o]");shut173();where173("sa");const t=document.querySelectorAll("#modal .tb173 tr").length;shut173();return {x,t};});
T(r.x&&r.t>=5,"8 the building file has its 🔗 row and 📦 Where the goods are lists every building "+JSON.stringify(r));
r=await p.evaluate(()=>{G.landRights=G.landRights||{};go23("ctry:Colombia");const h=document.querySelector(".h173");const box=h?h.parentElement.innerText:"";return {h:!!h,farm:/Farm/.test(box),wh:/Warehouse/.test(box),places:document.querySelectorAll(".bd173 [data-place23]").length,where:!!document.querySelector("[data-wh173]")};});
T(r.h&&r.farm&&r.wh&&r.where,"8 the country panel: Build in Colombia, each kind with its places or why not, and Where the goods are "+JSON.stringify(r));
r=await p.evaluate(()=>{const sf=specFits,fs=freeSlots;specFits=(S,d)=>[S.k!=="farm"||(d.t||[]).includes("mountain")||(d.t||[]).includes("tropical-jungle"),"needs jungle or mountain land"];freeSlots=()=>1;go23("ctry:Colombia");specFits=sf;freeSlots=fs;
	const n=document.querySelectorAll(".bd173 [data-place23]").length,c=document.querySelector(".bd173 [data-place23]");const id=c&&c.dataset.place23;if(c)c.click();return {n,id,sel:G.ui.selPlace23===id};});
T(r.n>=3&&r.sel,"8 with the continent open each kind lists its places, and a click opens the place to buy "+JSON.stringify(r));
/* 9 */
r=await p.evaluate(()=>{shut173();const tu=["ops|Farms","ops|Labs","ops|Warehouses","ops|Building file"].every(k=>/🔗/.test(TUTOR[k]||""));
	const F=B173.find(o=>o.k==="farm"&&o.id!==B173[3].id);v10Link(F.id,null);G.v173.h[F.id]={qp:50};stockOf("sa").qp+=50;
	const n=needsAll64().find(x=>x.id==="lk173"),it=n?items117(n):[];const one=it.find(x=>x.k==="lk173:"+F.id);
	manage("ops","Farms");const found=one&&document.querySelector(one.go.sel[0]);const mis=MIS108.find(m=>m.id==="lk173");const w=mis&&mis.when();const t=w?mis.t():"";
	return {tu,n:!!n,t:n&&n.t,items:it.length,go:one&&one.go.sec,found:!!found,w,t:t.slice(0,90),fid:F.id};});
T(r.tu,"9 the ⓘ of Farms, Labs, Warehouses and the building file explain the 🔗");
T(r.n&&r.items>=1&&r.go==="Farms"&&r.found,"9 the alert names the farm and its GO finds the chip on the Farms page "+JSON.stringify({t:r.t,items:r.items}));
T(r.w&&/nowhere to send/.test(r.t),"9 the whisper says it: "+r.t);
await p.evaluate(()=>{const mis=MIS108.find(m=>m.id==="lk173");mis.go();});await p.waitForTimeout(900);
r=await p.evaluate(id=>{const c=document.querySelector(`.view.page.on [data-lk173o="${id}"]`);return {lit:!!(c&&c.classList.contains("hl107")),box:!!document.querySelector("#hl107b")};},r.fid);
T(r.lit,"9 the whisper's GO lights the chip "+JSON.stringify(r));
/* 10 */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(1500);
await p.evaluate(()=>{run173(3);});await mw.waitForTimeout(500);
T(!merr.length,"10 the map window runs with v173 "+JSON.stringify(merr.slice(0,2)));
await p.evaluate(()=>{for(const [t,s] of [["ops","Farms"],["ops","Labs"],["ops","Warehouses"],["ops","Stock"]]){try{manage(t,s);}catch(e){}}});await p.waitForTimeout(300);
T(!errs.length,"10 no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv173: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
