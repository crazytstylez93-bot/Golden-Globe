/* v90 (Session 42): the place engine. place.js says 0 gaps; the old seats keep their ids and names; new seats have stable ids;
   heat in every place; the payroll cools an open city; officials abroad wait for the continent; a crackdown in an open city; contracts and heists
   away from LA; projects and estates in the open cities; the names fixed; the city page from a glowing dot, closed by the wheel; the gap seal on
   a locked continent; every tab; the old save; the map window. 2560×1294. */
const {chromium}=require('playwright');const {execSync}=require('child_process');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
/* 1. the gaps */
let pl="";try{pl=execSync('node '+__dirname+'/place.js').toString();}catch(e){pl=String(e.stdout||e.message);}
ok(/gaps 0/.test(pl),"place.js: "+pl.trim().split("\n").slice(-2).join(" · "));
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};brief64=function(){};paper=function(){};
	G.cash+=80e6;G.dirty+=20e6;["respect","trust","honor","fear","influence"].forEach(k=>G.rep[k]=60);});await p.waitForTimeout(300);
/* 2. seats (v162: the governments' seats carry v90 too, with ids of their own g162_…; they are counted by v162.js) */
r=await p.evaluate(()=>{const A=W2.bribes.map(b=>b.id+"|"+b.n),old=W2.bribes.filter(b=>!b.v90),pos=old.filter(b=>/^b\d+$/.test(b.id)).every((b,i)=>b.id==="b"+i);genBribes();const B=W2.bribes.map(b=>b.id+"|"+b.n);
	const nw=W2.bribes.filter(b=>b.v90&&!b.g162&&!/^x298_/.test(b.id)/* v298: the lower ranks abroad, ids of their own */),ids=new Set(W2.bribes.map(b=>b.id));return {same:A.join()===B.join(),pos,n:nw.length,uniq:ids.size===W2.bribes.length,form:nw.every(b=>/^p90_[a-z0-9_]+_[a-z]+_\d+$/.test(b.id)),
		tokyo:nw.filter(b=>b.scope==="c:Tokyo").length,sd:nw.filter(b=>b.scope.startsWith("d:sd_")).length,sa:nw.filter(b=>b.scope==="c:"+OC23.city).length};});
ok(r.same&&r.pos&&r.uniq,"the seats are the same after a second generation, the old ids keep their places, every id is unique");
ok(r.n>200&&r.form&&r.tokyo>=8&&r.sd>=60&&r.sa>=8,"new seats with stable ids p90_<scope>_<role>_<i>: "+r.n+" (Tokyo "+r.tokyo+", San Diego's districts "+r.sd+", Santa Ana "+r.sa+")");
r=await p.evaluate(()=>{const nm=W2.bribes.filter(b=>b.scope==="c:Tokyo"&&!/^x298_/.test(b.id)).map(b=>b.id+b.n).join();const T=W2.bribes.filter(b=>b.scope==="c:Tokyo");W2.bribes=W2.bribes.filter(b=>!b.v90||b.scope==="c:Tokyo");
	W2.bribes=W2.bribes.filter(b=>b.scope!=="c:Tokyo");seats90();return nm===W2.bribes.filter(b=>b.scope==="c:Tokyo"&&!/^x298_/.test(b.id)).map(b=>b.id+b.n).join();});
ok(r,"a city's officials have the same ids and names whatever else is generated (one seeded generator per scope)");
/* 3. names */
r=await p.evaluate(()=>({us:REGIONS.filter(x=>x.country==="USA"||x.country==="UAE").length,tj:ORI46.find(x=>x[0]==="Tijuana")[2],sa:CQ29.some(q=>q.c===OC23.city),
	tok:unit28("oc_tokyo").city+"|"+unit28("oc_tokyo").ctry,hou:unit28("oc_houston").prov+"|"+unit28("oc_houston").ctry,gl:placeGeo23(REGIONS.find(x=>x.id==="fl_glades")).c,
	dc:districtsOf("Los Angeles").length+"|"+districtsOf(SD55).length+"|"+districtsOf("Tokyo").join()}));
ok(r.us===0&&r.tj==="na"&&r.sa,"the names: no 'USA' / 'UAE' in REGIONS, Tijuana in North America, Santa Ana a conquest city");
ok(r.tok==="Tokyo|Japan"&&r.hou==="Texas|United States of America"&&r.gl==="United States of America","open cities sit in their country and state ("+r.tok+", "+r.hou+")");
ok(r.dc==="24|21|oc_tokyo","districtsOf: Los Angeles 24, San Diego 21, Tokyo one unit ("+r.dc+")");
/* 4. heat, cover, the gate */
r=await p.evaluate(()=>{save=function(){};G.cont.as={open:0,rep:0};const b=W2.bribes.find(x=>x.scope==="c:Tokyo"&&x.role==="chief");const closed=bribeNeed(b).join();G.cont.as={open:1,rep:30};const open=bribeNeed(b).join();
	G.heat.oc_tokyo=90;G.heat.oc_moscow=90;G.payroll=G.payroll||{};G.payroll[b.id]=Math.floor(G.t);const lp=localPct("oc_tokyo");
	for(let i=0;i<20;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}const t=G.heat.oc_tokyo,m=G.heat.oc_moscow;delete G.payroll[b.id];return {closed,open,lp,t,m};});
ok(/connections on that continent/.test(r.closed)&&!/connections/.test(r.open),"an official in Tokyo waits for connections in Asia ("+r.closed+")");
ok(r.lp>0&&r.t<r.m&&r.m<90,"heat drifts down in every place, and faster with the chief of Tokyo paid (cover "+r.lp+"%, Tokyo "+Math.round(r.t)+", Moscow "+Math.round(r.m)+")");
/* 5. a crackdown in Chicago, contracts and heists away from LA */
r=await p.evaluate(()=>{G.hub23=G.hub23||{};G.hub23.Chicago=1;G.states.Illinois=1;const n0=G.own.length;quiet13(()=>buyBuilding("apt","oc_chicago"));const o=G.own[n0];if(o)o.ready=0;
	const A=[];alert=(f=>function(a){A.push(a.title);return f.apply(this,arguments);})(alert);for(let i=0;i<80;i++){G.heat.oc_chicago=100;G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}
	const on=cdOn90("Chicago"),j={k:Object.keys(JK27).find(k=>!JK27[k].ms),dist:"oc_chicago",f:"sinaloa"},jr=jRisk27(j,[]);G.v90.cd.Chicago.on=0;const jr0=jRisk27(j,[]);
	let away=0,txt="";G.v27.off=[];for(let i=0;i<40;i++){const k=Object.keys(JK27).filter(k=>!JK27[k].ms&&/\{d\}/.test(JK27[k].txt))[i%3];G.v27.off=G.v27.off.filter(x=>x.k!==k);const J=jOffer27(k,{quiet:1});if(J&&J.dist==="oc_chicago"){away++;txt=jfill27(J);}}
	let hz=0;for(let m=0;m<6;m++){G.t+=31;try{const L=hOffers()||[];hz+=L.filter(x=>x.away90).length;}catch(e){}}
	return {own:!!o,on,cdA:A.some(t=>/Crackdown in Chicago/.test(t)),jr,jr0,away,txt,hz};});
ok(r.own&&r.on&&r.cdA,"Chicago: a safe house of ours, heat at 100 → a crackdown with its alert");
ok(r.jr===r.jr0+8||r.jr>r.jr0,"a contract in Chicago is riskier during the crackdown ("+r.jr0+"% → "+r.jr+"%)");
ok(r.away>0&&/Chicago/.test(r.txt),"contracts come from Chicago too ("+r.away+" of 40; \""+r.txt.slice(0,90)+"…\")");
ok(r.hz>0,"heists in our other cities ("+r.hz+" in six months)");
/* 6. projects and estates */
r=await p.evaluate(()=>{const P=prjPlaces0().filter(x=>x.city90==="Tokyo"),E=places52().filter(x=>x.city==="Tokyo"||x.c90==="Tokyo"),H=prjPlaces0().filter(x=>x.key==="r:oc_houston");return {p:P.length,k:P[0]&&P[0].kind,e:E.length,h:H.length};});
ok(r.p===1&&r.k==="city"&&r.e>=1&&r.h===0,"Tokyo is a project city and has estates; Houston comes once, as a hub");
/* 7. the map: a glowing city, its page, the wheel out */
r=await p.evaluate(()=>{showTab("map");G.ui.selCont="as";G.ui.selCtry23="Japan";setLevel("ctry");const n=$$("#map2 .gl90").length;const d=$("#map2 [data-pid='oc_tokyo']");return {n,d:!!d};});
ok(r.n>0&&r.d,"open cities glow on the country map ("+r.n+")");
const dot=await p.$("#map2 [data-pid='oc_tokyo']");if(dot){const bb=await dot.boundingBox();await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(500);}
r=await p.evaluate(()=>{const m=$("#modal.on .cy90");if(!m)return {on:false};const R=m.getBoundingClientRect();return {on:true,t:m.querySelector("h2,h3,.tt62,.title")?.textContent||m.textContent.slice(0,60),h:R.height,b:R.bottom,txt:m.textContent};});
ok(r.on&&/Tokyo/.test(r.txt)&&/Open city/.test(r.txt)&&r.b<=1294,"a click on Tokyo opens its city page, which fits the view ("+Math.round(r.h||0)+" px)");
await p.screenshot({path:__dirname+'/shots/v90_city.png'});
await p.mouse.move(1300,700);await p.mouse.wheel(0,300);await p.waitForTimeout(400);
r=await p.evaluate(()=>!$("#modal.on .cy90"));ok(r,"the wheel out closes the city page");
/* 8. the gap seal on a locked continent */
r=await p.evaluate(()=>{G.cont.af={open:0,rep:0};setLevel("world");const L=[...document.querySelectorAll("#map2 .w21.lock[data-c='af']")];for(const e of L){const R=e.getBoundingClientRect();for(let i=1;i<10;i++)for(let j=1;j<10;j++){const x=R.left+R.width*i/10,y=R.top+R.height*j/10,h=document.elementFromPoint(x,y);if(h&&h.closest&&h.closest(".w21.lock"))return [x,y];}}return null;});
if(r){await p.mouse.click(r[0],r[1]);await p.waitForTimeout(400);
	const s=await p.evaluate(()=>{$("#modal").classList.remove("on");const s=$("#seal53");return {on:s&&s.classList.contains("on")&&s.classList.contains("gs90"),li:s?s.querySelectorAll(".gp90 li").length:0,no:s?s.querySelectorAll(".gp90 li.no").length:0,txt:s?s.textContent:""};});
	ok(s.on&&s.li>=3&&s.no>=1,"a click on a locked continent shows the wax seal with what it takes ("+s.li+" lines, "+s.no+" missing)");
	await p.screenshot({path:__dirname+'/shots/v90_seal.png'});}
else ok(false,"no locked continent to click");
/* 9. every tab */
r=await p.evaluate(()=>{const bad=[];TABS.forEach(([t])=>{try{showTab(t);(SUBS[t]||[]).forEach(s=>{try{manage(t,s);}catch(e){bad.push(t+"|"+s+": "+e.message);}});}catch(e){bad.push(t+": "+e.message);}});showTab("map");return bad;});
ok(r.length===0,"every tab and sub-tab draws "+r.slice(0,3).join(" | "));
r=await p.evaluate(()=>{manage("missions","Conquest · Asia");return !!$$("[data-cq29]").length;});ok(r,"the Conquest page draws with the open cities");
/* 10. the old save */
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v90;Object.keys(S.heat).forEach(k=>{if(!GEO.dist[k]&&!/^sd_/.test(k))delete S.heat[k];});S.own=S.own.filter(o=>!/^oc_/.test(o.dist));
	localStorage.removeItem(SAVE_KEY+".z");localStorage.setItem(SAVE_KEY,JSON.stringify(S));return 1;});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>({v:!!(G.v90&&G.v90.cd),h:G.heat.oc_tokyo!=null&&G.heat.hk!=null,s:W2.bribes.some(b=>b.v90)}));
ok(r.v&&r.h&&r.s,"an old save loads: G.v90, heat in every place, the new seats");
/* 11. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push('map: '+e.message));
await mw.waitForFunction(()=>typeof G!=='undefined'&&G);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{G.ui.selCont="as";G.ui.selCtry23="Japan";setLevel("ctry");return {g:$$("#map2 .gl90").length,c:typeof cityPop90};});
ok(r.g>0,"the map window draws the glowing cities too ("+r.g+")");
await mw.close();
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
await b.close();})();
