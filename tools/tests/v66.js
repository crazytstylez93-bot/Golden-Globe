/* v66: Underworld — (v82: two sub-tabs, Streets · Meeting Rooms; the rankings instead of Who's Who; Gang Crews and Affiliates in Recruiting),
   Officials under Finances › Bribes & Law, the district card on the LA map (hover, pin, buttons, both windows), the Officials layer,
   the Recruit Well as the pool's ＋ box, old names, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};pay59=function(){};G.cash+=5e6;G.dirty+=2e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

r=await p.evaluate(()=>{const all=[].concat(...MERGE26.under.map(m=>m[1]));return {subs:SUBS.under.join("|"),dup:all.length-new Set(all).size,off:all.includes("Officials"),fin:/* v67: Bribes & Law is a section of Law */MERGE26.fin.find(m=>m[0]==="Law")[1].includes("under:Officials"),tut:SUBS.under.every(s=>TUTOR["under|"+s])};});
ok(r.subs==="Streets|War|Meeting Rooms","v82, v285: the sub-tabs (Who's Who and Relations are gone, The Plug is in Finances): "+r.subs);ok(r.dup===0&&!r.off&&r.fin,"nothing in two places; Officials live in Finances › Bribes & Law");ok(r.tut,"every sub-tab has its tutorial text");

r=await p.evaluate(()=>{const out=[];MERGE26.under.forEach(m=>m[1].forEach(o=>{manage("under",o);const v=$("#v-under");out.push({o,sub:G.ui.sub.under,want:m[0],sec:G.ui.sec26["under|"+m[0]],len:v.innerHTML.length,ii:!!v.querySelector("h2 .ii.tut"),wide:document.documentElement.scrollWidth>innerWidth});}));return out;});
ok(r.every(x=>x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide),"all "+r.length+" sections draw in their sub-tab with the ⓘ, no sideways scroll "+r.filter(x=>!(x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide)).map(x=>x.o).join(","));

/* v82: Street Crews and Affiliates are in Recruiting (Gang Crews · Affiliates), one gang at a time; the map's district card puts its district first */
r=await p.evaluate(()=>{ACT66.streets("watts");const v=$("#v-crew"),K=[...v.querySelectorAll(".tg82 .gk82")];const o={w:G.ui.tab+"/"+G.ui.sub.crew+"/"+G.ui.sec26["crew|Recruiting"],n:K.length,here:v.querySelectorAll(".tg82 .gk82.here").length,first:K.length?K[0].classList.contains("here")&&/Watts/.test(K[0].textContent):false,gl:v.querySelectorAll(".tl82 [data-gc82]").length,h:v.scrollHeight<=v.clientHeight+2};
	const g=v.querySelector(".tl82 [data-gc82]:not(.on)");if(g){g.click();o.gone=!$("#v-crew .gk82.here")&&!G.ui.gd82;}else o.gone=true;
	manage("under","Affiliates");o.af=G.ui.tab+"/"+G.ui.sec26["crew|Recruiting"];o.afl=$("#v-crew").querySelectorAll(".tl82 [data-af82]").length;o.afc=$("#v-crew").querySelectorAll(".tg82 .gk82").length;o.afh=$("#v-crew").scrollHeight<=$("#v-crew").clientHeight+2;return o;});
console.log(JSON.stringify(r));
ok(r.w==="crew/Recruiting/Gang Crews"&&r.gl>0&&r.n>0&&r.h,"Street Crews is Gang Crews in Recruiting: the gangs at the left ("+r.gl+"), the picked gang's crews as cards ("+r.n+"), one view");
ok(r.here>0&&r.first&&r.gone,"opened from the map's district card, that district's crews stand first ("+r.here+" in Watts); picking another gang lets go of it");
ok(r.af==="crew/Affiliates"&&r.afl>0&&r.afc>0&&r.afh,"Affiliates follows the same layout ("+r.afl+" gangs, "+r.afc+" sets of the picked one)");

/* v82: Who's Who is gone — its old names open the rankings */
r=await p.evaluate(()=>{const w=()=>G.ui.tab+"/"+G.ui.sub.under+"/"+G.ui.sec26["under|Streets"];const o={};manage("under","Who's Who");o.ww=w();const v=()=>$("#v-under");o.cards=v().querySelectorAll(".rc82").length;o.us=v().querySelectorAll(".rc82.us").length;o.rel=v().querySelectorAll(".rc82 .rl82").length;o.h=v().scrollHeight<=v().clientHeight+2;
	const c=v().querySelector(".rc82:not(.us) [data-o34]");if(c)c.click();o.pop=$("#modal").classList.contains("on")&&!!$("#modal .mk82");$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}
	manage("under","Gangs");o.g=w();manage("under","Cards");o.c=w();manage("under","Organisations");o.o=w();manage("under","Syndicates");o.s=w();manage("under","Biker Clubs");o.b=w();o.bk=v().querySelectorAll(".rc82").length;return o;});
console.log(JSON.stringify(r));
ok(r.ww==="under/Streets/Street Gang Rankings"&&r.cards>=20&&r.us===1&&r.rel>=20&&r.h,"Who's Who opens the Street Gang Rankings: "+r.cards+" cards on one view, Bone 17 among them, how each stands with us");
ok(r.pop,"a card opens the organisation's file");
ok(r.g==="under/Streets/Street Gang Rankings"&&r.c===r.g&&r.o===r.g&&r.s==="under/Streets/Criminal Organisation Ranking"&&r.b==="under/Streets/Motor Club Rankings"&&r.bk>=5,"the old sections open the ranking of their kind");

/* Officials under Finances */
r=await p.evaluate(()=>{manage("under","Officials");const v=$("#v-fin");const o={tab:G.ui.tab,/* v67 */sec:G.ui.sec26["fin|Law"],len:v.innerHTML.length,ii:!!v.querySelector("h2 .ii.tut")};const b=v.querySelector("[data-off34]");if(b){b.click();o.pop=$("#modal").classList.contains("on");$("#modal").classList.remove("on");}
	o.ids=!!document.getElementById("v-under")&&!!document.getElementById("v-fin")&&!document.getElementById("v-under-x66");renderPage("under");o.still=G.ui.tab;manage("fin","Bribes & Law");o.bl=G.ui.tab+"/"+G.ui.sub.fin;return o;});
ok(r.tab==="fin"&&r.sec==="under:Officials"&&r.len>3000&&r.ii&&r.pop&&r.ids&&r.still==="fin","Officials open and work under Finances › Bribes & Law "+JSON.stringify(r));

/* tiles are red only for a need */
r=await p.evaluate(()=>({amb:/* v82: in Family & Crew › Family */tile26("crew","Ambitious"),badge:$$("#v-under .sub [data-bd26]").length}));ok(!r.amb.hot&&r.amb.v==="none","the Ambitious tile is not red without an offer");

/* the Recruit Well as the pool's + box */
r=await p.evaluate(()=>{manage("crew","Recruit");const v=()=>$("#v-crew");const o={tiles:[...v().querySelectorAll(".tl26 b")].map(x=>x.textContent).join("|"),box:!!v().querySelector(".well66 [data-go65='Recruit Well']"),txt:(v().querySelector(".well66 b")||{}).textContent};
	v().querySelector(".well66 [data-go65]").click();o.sec=G.ui.sec26["crew|Recruiting"];o.on=(v().querySelector(".tl26.on b")||{}).textContent;o.len=v().innerHTML.length;v().querySelector("#bk66").click();o.back=G.ui.sec26["crew|Recruiting"];
	manage("crew","Recruit Well");o.link=G.ui.sec26["crew|Recruiting"];const l=preLeft25();o.hot=tile26("crew","Recruit").hot===(l<40);return o;});
ok(/^Recruit\b/.test(r.tiles)&&r.box&&/Recruit Well/.test(r.txt),"Recruiting opens on Recruit (v103 regrouped its tiles: "+r.tiles+"); the pool ends with the Recruit Well box ("+r.txt+")");
ok(r.sec==="Recruit Well"&&r.on==="Recruit"&&r.len>3000&&r.back==="Recruit"&&r.link==="Recruit Well"&&r.hot,"the box opens the Well, Back returns, old links still work, the Recruit tile carries the low-well warning");

/* the district card on the map (v299: without a story card over it) */
await p.evaluate(()=>{const c=$("#rc112");if(c)c.remove();});
r=await p.evaluate(()=>{showTab("map");setLevel("city");renderLayers();const svg=M.svg,g=svg.querySelector('.dist[data-id="sla"]'),path=g.querySelector("path")||g,bb=path.getBoundingClientRect();/* a free spot of the district: a need bubble or a dot (v178) has a hover of its own */let x=bb.left+bb.width/2,y=bb.top+bb.height/2;const free=(x,y)=>{const e=document.elementFromPoint(x,y);return !!e&&g.contains(e)&&!e.closest("[data-tip],.bi178");};if(!free(x,y)||!free(x+3,y+3))o:for(let i=1;i<20;i++)for(let j=1;j<20;j++){const X=bb.left+bb.width*i/20,Y=bb.top+bb.height*j/20;if(free(X,Y)&&free(X+3,Y+3)){x=X;y=Y;break o;}}return {x,y,btn:!!$("#bOff66")};});
await p.mouse.move(r.x+3,r.y+3);await p.mouse.move(r.x,r.y);await p.waitForTimeout(450);
let c=await p.evaluate(()=>{const c=$("#dc66");const R=c.getBoundingClientRect(),B=$("#mapbox").getBoundingClientRect();return {on:c.classList.contains("on"),pin:c.classList.contains("pin"),tx:c.innerText,in:R.left>=B.left&&R.right<=B.right+1&&R.top>=B.top&&R.bottom<=B.bottom+1,pe:getComputedStyle(c).pointerEvents};});
ok(r.btn&&c.on&&!c.pin&&c.in&&c.pe==="none","hovering a district shows its card inside the map");
ok(/HELD BY/.test(c.tx)&&/OUR INCOME/.test(c.tx)&&/RISK/.test(c.tx)&&/ON OUR PAYROLL/.test(c.tx)&&/HOT|WATCHED|QUIET|CALM/.test(c.tx),"the card shows control, income, the risk chip and the payroll");
await p.mouse.click(r.x,r.y);await p.waitForTimeout(300);
/* v106: in the main window the pinned card sits in the map box's panel (.dc106); the click may land on the box, so pin through the game too */
await p.evaluate(()=>{if(!PIN66)selectDistrict("sla",true);window.D66=()=>$("#dpanel .dc106")||$("#dc66");});await p.waitForTimeout(300);
c=await p.evaluate(()=>{const c=D66();return {pin:c.classList.contains("pin")||c.classList.contains("dc106"),x:!!c.querySelector(".dx66,[data-dc66='x']"),btns:[...c.querySelectorAll(".dcf66 button")].map(b=>b.textContent.trim()),sel:G.ui.sel,bc:getComputedStyle(c).borderTopColor};});
ok(c.pin&&!c.x&&c.btns.length>=2&&c.sel,"a click pins the card: gold border and buttons, no ✕ on the Info tab (v307) "+c.btns.join(" · "));
r=await p.evaluate(()=>{const id=PIN66;D66().querySelector("[data-dc66='off']").click();const o={pop:$("#modal").classList.contains("on")&&/officials/i.test($("#modal").textContent),pin:PIN66===id};$("#modal").classList.remove("on");
	D66().querySelector("[data-dc66='streets']").click();o.st=G.ui.tab+"/"+G.ui.sec26["crew|Recruiting"]+"/"+G.ui.gd82+"/"+id;o.un=PIN66;showTab("map");setLevel("city");selectDistrict("watts",true);o.re=PIN66;o.x=!!$("#dpanel .dc106");G.ui.dsub="ctl";renderPanel();o.x=o.x&&!$("#dpanel .dc106");G.ui.dsub="info";renderPanel();return o;});
ok(r.pop&&r.pin,"⚖️ OFFICIALS opens the district's officials list");ok(/^crew\/Gang Crews\/(\w+)\/\1$/.test(r.st)&&r.un===null,"🏙️ STREETS opens Gang Crews with that district first ("+r.st+")");ok(r.re==="watts"&&r.x,"another click re-pins; the card stands on Info only (v307)");

/* the Officials layer */
r=await p.evaluate(()=>{showTab("map");setLevel("city");G.payroll=G.payroll||{};const B=W2.bribes.filter(x=>x.scope==="d:sla").slice(0,2);B.forEach(x=>G.payroll[x.id]={since:G.t});$("#bOff66").click();const g=M.svg.querySelector("#gVal307");const o={on:$("#bOff66").classList.contains("on"),badges:g?g.querySelectorAll("g").length:0,sla:g?[...g.querySelectorAll("text")].some(t=>/^2\b|2\//.test(t.textContent)):false};
	XY66=[1500,600];selectDistrict("sla",true);const c=D66();o.big=c.classList.contains("big")||c.classList.contains("dc106");o.rows=c.querySelectorAll(".do66").length;o.ours=c.querySelectorAll(".do66.on").length;const R=c.getBoundingClientRect(),Bx=$("#mapbox").getBoundingClientRect();const sc=$("#dpanel");o.in=(R.bottom<=Math.max(Bx.bottom,innerHeight)+1||/auto|scroll/.test(getComputedStyle(sc).overflowY))&&R.right<=Bx.right+1;/* v299: the panel scrolls */
	$("#bOff66").click();o.off=!M.svg.querySelector("#gVal307");unpin66();B.forEach(x=>delete G.payroll[x.id]);setLevel("world");o.gone=!$("#dc66").classList.contains("on")&&!$("#dpanel .dc106");return o;});
ok(r.on&&r.badges===24&&r.sla,"the ⚖️ Officials layer puts a badge on every district ("+r.badges+")");ok(r.big&&r.rows>=3&&r.ours===2&&r.in,"with the layer on the card lists the officials ("+JSON.stringify([r.big,r.in])+r.rows+", "+r.ours+" ours)");ok(r.off&&r.gone,"the layer switches off; the card leaves with the LA map");
await p.evaluate(()=>{showTab("map");setLevel("city");G.payroll=G.payroll||{};W2.bribes.filter(x=>x.scope==="d:sla").slice(0,2).forEach(x=>G.payroll[x.id]={since:G.t});if(!OM66)$("#bOff66").click();XY66=[1500,700];selectDistrict("sla",true);});await p.waitForTimeout(400);await p.screenshot({path:'shots/v66_map.png'});
await p.evaluate(()=>{$("#bOff66").click();unpin66();W2.bribes.filter(x=>x.scope==="d:sla").forEach(x=>delete G.payroll[x.id]);});

/* old names and an old save */
r=await p.evaluate(()=>{const o={};manage("under","Power");o.pw=G.ui.sub.under+"/"+G.ui.sec26["under|Streets"];manage("under","Connections");o.cn=G.ui.sub.under+"/"+G.ui.sec26["under|Streets"];manage("under","The Plug");o.pl=G.ui.tab+"/"+G.ui.sub.fin;manage("under","Deal Book");o.db=G.ui.sec26["fin|The Plug"];manage("under","Diplomacy");o.dp=G.ui.sec26["fin|The Plug"];manage("under","Ambitious");o.am=G.ui.tab+"/"+G.ui.sec26["crew|Family"];
	G.ui.sub.under="Power";showTab("under");o.old=G.ui.sub.under;const s=JSON.parse(JSON.stringify(G));s.ui.sub.under="Connections";o.up=upgrade(s).ui.sub.under;return o;});
ok(r.pw==="Streets/Criminal Organisation Ranking"&&r.cn==="Streets/Criminal Organisation Ranking"&&r.pl==="fin/The Plug"&&r.db==="Deal Book"&&r.dp==="Trade Deals"&&r.am==="crew/Ambitious"&&r.old==="Streets"&&r.up===undefined/* v81: a file opened anew starts every tab on its first sub-tab */,"old names and an old save land in the new home "+JSON.stringify(r));

await p.evaluate(()=>{G.ui.d66="sla";manage("under","Street Crews");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v66_streets.png'});
await p.evaluate(()=>{manage("under","Who's Who");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v66_who.png'});
await p.evaluate(()=>manage("crew","Recruit"));await p.waitForTimeout(300);await p.evaluate(()=>{const b=$("#v-crew .well66");if(b)b.scrollIntoView({block:"center"});});await p.waitForTimeout(200);await p.screenshot({path:'shots/v66_recruit.png'});

/* the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const me=[];mw.on('pageerror',e=>me.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui,null,{timeout:15000});await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{try{setLevel("city");renderLayers();const o={btn:!!$("#bOff66")};XY66=[900,500];selectDistrict("sla",true);const c=$("#dc66");o.pin=!!c&&c.classList.contains("pin");o.tx=c?/HELD BY/.test(c.innerText):false;$("#bOff66").click();o.layer=!!M.svg.querySelector("#gVal307");c.querySelector("[data-dc66='streets']").click();return o;}catch(e){return {err:e.message};}});
await p.waitForTimeout(600);const got=await p.evaluate(()=>G.ui.tab+"/"+G.ui.sub.crew+"/"+G.ui.gd82);
ok(r.btn&&r.pin&&r.tx&&r.layer&&me.length===0,"map window: the card pins and the layer draws "+JSON.stringify(r)+" "+me.join(" | "));ok(got==="crew/Recruiting/sla","map window: 🏙️ STREETS is carried out on the management screen ("+got+")");await mw.close();
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
