// v123: the city-links ladder — the Links tab of the city page as four rungs (Always · First contact · A building here · The crown):
// the rung a city stands on, what opens the next one, ❓ HOW, the links under their rung (running, dim, ⏳ coming), BUILD HERE and CONQUEST,
// the map's hover card of a locked city, one view, the map window, the old save.
// Run: node v123.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V123!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;const x=document.querySelector('#rc112');if(x)x.remove();});
const open=(c)=>p.evaluate(c=>{$("#modal").classList.remove("on");STK32.length=0;cityPop90(c,"lnk");},c).then(()=>p.waitForTimeout(800));
const read=()=>p.evaluate(()=>{const P=document.querySelector('#modal.on .pop'),L=P&&P.querySelector('.lad123');if(!L)return {no:1};const R=P.getBoundingClientRect(),z=+getComputedStyle(P).zoom||1,RG=[...L.querySelectorAll('.rg123')];
	return {n:RG.length,cls:RG.map(x=>x.className.replace("rg123 ","").replace(" x297","")),strip:[...L.querySelectorAll('.ls123>span:not(.ii)')].map(x=>x.className.replace(/ ?sel297/,"")||"-"),heads:RG.map(x=>x.querySelector('h4').textContent.trim()),
		lock:RG.map(x=>(x.querySelector('.lp123')||{}).textContent||""),btn:RG.map(x=>[...x.querySelectorAll('.rh123 button')].map(b=>b.textContent.trim()).join("|")),gives:(L.querySelector('.rh123 .gv123')||{}).textContent||"",
		rows:RG.map(x=>x.querySelectorAll('.lr123,.lw123').length),soon:RG.map(x=>x.querySelectorAll('.lc123.sn').length),t:L.textContent,rt:RG.map(x=>x.textContent),
		fit:R.bottom<=innerHeight+1&&R.top>=-1&&R.right<=innerWidth+1,in:RG.every(x=>{const r=x.getBoundingClientRect();return r.bottom<=R.bottom+1&&r.right<=R.right+1;}),
		over:[...L.querySelectorAll('.lr123,.lw123,.lc123')].filter(x=>x.scrollWidth>x.clientWidth+2).length,
		sc:[...P.querySelectorAll('*')].filter(x=>x.scrollHeight>x.clientHeight+3&&/auto|scroll/.test(getComputedStyle(x).overflowY)).length,bad:/undefined|NaN|\[object/.test(L.textContent),
		small:[...L.querySelectorAll('*')].filter(x=>x.children.length===0&&!x.classList.contains("ii")&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)*z<11.5).length,
		hw:[...L.querySelectorAll('[data-how107]')].length,tips:[...L.querySelectorAll('.lr123[data-tip],.lw123[data-tip],.lc123[data-tip]')].length};});

console.log("a locked city: San Diego on rung 1");
await open("San Diego");let r=await read();
T(!r.no&&r.n===4&&r.heads.join("|")==="🌍 ALWAYS|🤝 FIRST CONTACT|🏚️ A BUILDING HERE|👑 THE CROWN","four rungs in order: "+(r.heads||[]).join(" · "));
T(r.cls.join()==="on,nx,lk,lk"&&r.strip.join()==="on,nx,-,-","rung 1 is lit, first contact is NEXT, the rest locked (also on the strip)");
T(/NEXT/.test(r.lock[1])&&/First-contact talks in San Diego/.test(r.lock[1])&&/made man/.test(r.lock[1]),"NEXT says what opens it: "+r.lock[1].replace(/\s+/g," ").slice(0,110));
T(/Gives:/.test(r.gives)&&/sister city Los Angeles/.test(r.gives)&&/local outfits/.test(r.gives),"and what it gives: "+r.gives);
T(r.btn[1]==="❓ HOW"&&!r.btn[2]&&!r.btn[3],"one ❓ HOW, on the next rung only");T(/First contact comes first/.test(r.lock[2])&&/Conquest 0 \/ 5/.test(r.lock[3]),"the later rungs say what they wait for");
T(/Echo of our name/.test(r.rt[0])&&/👯 Los Angeles/.test(r.rt[0])&&/Logan Heights/.test(r.rt[0])&&/Tijuana/.test(r.rt[0])&&/state's word/.test(r.rt[0]),"rung 1 holds the echo, the state's word, the roads and the local outfits");
T(/First contact/.test(r.rt[1])&&/→/.test(r.rt[1])&&/Letters of introduction/.test(r.rt[1])&&/cartel starts warmer/.test(r.rt[1])&&/Its people start/.test(r.rt[1]),"rung 2 holds first contact before and after, the letters, the cartel and the people");
T(/cargo lanes/.test(r.rt[2])&&/Heat follows the cargo/.test(r.rt[2])&&/Flooding the street/.test(r.rt[2])&&r.soon[2]===0&&/A road learns/.test(r.rt[2])&&/The cartel hears/.test(r.rt[2]),"rung 3 holds the cargo links and the five links built in v128 (nothing ⏳ coming)");
T(/City Crown/.test(r.rt[3])&&/sister's gift/.test(r.rt[3])&&/headline/.test(r.rt[3])&&r.soon[3]===0&&/Tribute upward/.test(r.rt[3])&&/Snitch chains/.test(r.rt[3]),"rung 4 holds the crown, the headline, the sister's gift and the four links built in v128 (nothing ⏳ coming)");
T(r.fit&&r.in&&!r.sc&&!r.over,"one view, nothing cut, no scrolling");T(!r.bad&&!r.small,"no undefined, nothing too small");T(r.hw===0,"the game's automatic HOW adds no second button ("+r.hw+")");T(r.tips>=14,"every link explains itself on hover ("+r.tips+" tips)");
await p.screenshot({path:'shots/v123_san_diego_locked_'+H+'.png'});

console.log("❓ HOW");
await p.evaluate(()=>{document.querySelector('#modal [data-hw123]').click();});await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .hw107p');return P?{t:P.textContent.slice(0,900),h:P.innerHTML,ways:P.querySelectorAll('[data-wy107]').length}:{no:1};});
T(!r.no&&r.ways>=2&&/made man/i.test(r.t)&&/open city|talks/i.test(r.h),"HOW opens with the made man, the money and the talks ("+(r.ways||0)+" ways)"+(r.t?" "+r.t.slice(0,300):""));
await p.screenshot({path:'shots/v123_how_'+H+'.png'});

console.log("first contact made: rung 2");
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;G.hub23=G.hub23||{};G.hub23["San Diego"]=Math.floor(G.t);try{open121("San Diego",1);}catch(e){}});await open("San Diego");r=await read();
T(r.cls.join()==="on,on,nx,lk","San Diego stands on rung 2, a building is NEXT");T(/Buy or build anything in San Diego/.test(r.lock[2])&&r.btn[2]==="🏗️ BUILD HERE"&&!r.btn[1],"NEXT: build here, with its button; HOW is gone");
T(/First contact\s*open/.test(r.rt[1].replace(/\s+/g," ")),"first contact reads open");
await p.evaluate(()=>{document.querySelector('#modal [data-c123^="build"]').click();});await p.waitForTimeout(900);
r=await p.evaluate(()=>({lvl:G.ui.level,pc:G.ui.pc120||"",modal:document.querySelector('#modal').classList.contains("on"),tab:(document.querySelector('#modal.on [data-t91].on,#modal.on [data-t91].sel')||{}).dataset||{} }));
T(r.lvl==="sd"&&r.pc==="San Diego"||r.modal,"BUILD HERE leads to building in the city (level "+r.lvl+(r.modal?", the build tab":"")+")");

console.log("a building: rung 3");
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;G.cash=5e6;G.dirty=5e6;const u=districtsOf("San Diego")[0];for(const z of districtsOf("San Diego")){const S=SPECS.find(S=>{try{return specFits(S,SD_BY55.get(z)||findPlace(z))[0];}catch(e){return false;}});if(!S)continue;const n0=G.own.length;try{quiet13(()=>buyBuilding(S.id,z));}catch(e){}if(G.own.length>n0)break;}
	const own=own123("San Diego");own.forEach(x=>x.ready=0);return {n:own.length,step:step123("San Diego")};});
T(r.n>=1&&r.step===3,"a building in San Diego puts it on rung 3 ("+r.n+" building)");
await p.evaluate(()=>{const V=v121Fix();V.lane["Los Angeles|San Diego"]=Math.floor(G.t);const D=dateOf(G.t);V.kgm={k:D.y+"-"+D.m,"San Diego":80};});
await open("San Diego");r=await read();
T(r.cls.join()==="on,on,on,nx"&&r.btn[3]==="🏴 CONQUEST","rungs 1–3 lit, the crown is NEXT with CONQUEST");T(/Our cargo lanes\s*Los Angeles/.test(r.rt[2].replace(/\s+/g," "))&&/80 \/ 150 kg/.test(r.rt[2]),"the lane to Los Angeles and 80 / 150 kg show under rung 3");
T(r.fit&&r.in&&!r.sc&&!r.over&&!r.bad,"one view, no undefined");await p.screenshot({path:'shots/v123_san_diego_building_'+H+'.png'});
await p.evaluate(()=>{document.querySelector('#modal [data-c123^="cq"]').click();});await p.waitForTimeout(900);
T(await p.evaluate(()=>G.ui.tab==="missions"&&!document.querySelector('#modal').classList.contains("on")),"CONQUEST opens Missions › Conquest");
await p.evaluate(()=>showTab("map"));await p.waitForTimeout(400);

console.log("the crown: rung 4");
await p.evaluate(()=>{v43cFix&&v43cFix();G.v43c.crown["San Diego"]=G.crew.find(x=>x!=="Luis Virelli")||"Luis Virelli";});
r=await p.evaluate(()=>({cr:crown43c("San Diego"),st:step123("San Diego")}));
if(!r.cr){await p.evaluate(()=>{const n=G.v43c.crown["San Diego"];G.made=G.made||{};G.made[n]=1;});r=await p.evaluate(()=>({cr:crown43c("San Diego"),st:step123("San Diego")}));}
await open("San Diego");const r4=await read();
T(r.st===4&&r4.cls.join()==="on,on,on,on"&&r4.strip.join()==="on,on,on,on","a seated City Crown lights all four rungs"+(r.cr?" ("+r.cr+")":" — no crown could be seated: "+JSON.stringify(r)));
T(/wears the crown/.test(r4.rt[3])&&/told within 400 km/.test(r4.rt[3]),"rung 4 names the crown and the headline");T(r4.fit&&!r4.bad&&!r4.over,"one view, no undefined");
await p.screenshot({path:'shots/v123_san_diego_crown_'+H+'.png'});

console.log("other cities");
for(const c of ["Los Angeles","Miami","Naples","Fresno","San Bernardino"]){await open(c);r=await read();
	T(!r.no&&r.n===4&&r.fit&&r.in&&!r.sc&&!r.bad&&!r.small&&!r.over,c+": four rungs, one view, no undefined ("+(r.cls||[]).join()+")");
	if(c==="Los Angeles")T(r.cls[0]==="on"&&r.cls[1]==="on"&&/Home\./.test(r.rt[1])&&/Mongols MC/.test(r.rt[0])&&/mother chapter/.test(r.rt[0]),"Los Angeles is home: first contact lit, the Mongols' mother chapter under ALWAYS");
	if(c==="Miami")T(/empire power to enter Florida/.test(r.lock[1])&&r.btn[1]==="❓ HOW"&&/New York City/.test(r.rt[0]),"Miami: Florida's power is the first thing on the next rung, with HOW");
	if(c==="Naples")T(/Connections made on Europe/.test(r.lock[1])&&/opens with its country/.test(r.rt[1]),"Naples (abroad): the continent's connections open it");
	await p.screenshot({path:'shots/v123_'+c.replace(/\W+/g,"_")+'_'+H+'.png'});}
await p.evaluate(()=>{const a=document.querySelector('#modal .lad123 [data-c121]');if(a)a.click();});await p.waitForTimeout(700);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .lad123')&&document.querySelector('#modal .lad123').dataset.n123!=="San Bernardino"),"a road chip opens that city's ladder");
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});

console.log("the map's hover card");
r=await p.evaluate(()=>{gapSeal90(900,600,"city","Fresno");const s=document.querySelector('#seal53');const a={on:s.classList.contains("on"),t:s.textContent,g:(s.querySelector('.gv123')||{}).textContent||""};gapSeal90(900,600,"state","Texas");const b=!!document.querySelector('#seal53 .gv123');s.classList.remove("on","gs90");return {a,b};});
T(r.a.on&&/What it takes/.test(r.a.t)&&/Opening it gives/.test(r.a.g)&&/sister city San Jose/.test(r.a.g),"a locked city's card says what it takes and what it gives: "+r.a.g);T(!r.b,"a state's card has no such line");
T(await p.evaluate(()=>/THE LADDER/.test(TUTOR["main|City links"]||"")),"the tutorial explains the ladder");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));

console.log("the map window");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1800);
const merr=[];mw.on('pageerror',e=>merr.push(e.message));
r=await mw.evaluate(()=>{cityPop90("Fresno","lnk");const L=document.querySelector('#modal .lad123');return L?{n:L.querySelectorAll('.rg123').length,how:L.querySelectorAll('[data-hw123]').length,bad:/undefined|NaN/.test(L.textContent),fit:document.querySelector('#modal .pop').getBoundingClientRect().bottom<=innerHeight+1}:{no:1};});
T(!r.no&&r.n===4&&!r.bad&&r.fit,"the map window's city page has the ladder in one view");T(r.how===0,"and no HOW button there (HOW lives in the main window)");
await mw.screenshot({path:'shots/v123_mapwin_'+H+'.png'});T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();

console.log("an old save");
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v121;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V123!=='undefined');await p2.waitForTimeout(2200);
r=await p2.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;cityPop90("San Diego","lnk");const L=document.querySelector('#modal .lad123');return L?{cls:[...L.querySelectorAll('.rg123')].map(x=>x.className.replace("rg123 ","").replace(" x297","")).join(),bad:/undefined|NaN/.test(L.textContent)}:{no:1};});
T(!r.no&&/^on,on,on/.test(r.cls)&&!r.bad,"an old save shows its ladder (San Diego: "+r.cls+")");T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
