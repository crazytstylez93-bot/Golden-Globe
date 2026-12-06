/* v66: Underworld — four sub-tabs (Streets · Who's Who · Relations · The Plug), Streets one district at a time, the organisations roster,
   Officials under Finances › Bribes & Law, the district card on the LA map (hover, pin, buttons, both windows), the Officials layer,
   the Recruit Well as the pool's ＋ box, old names, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};pay59=function(){};G.cash+=5e6;G.dirty+=2e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

r=await p.evaluate(()=>{const all=[].concat(...MERGE26.under.map(m=>m[1]));return {subs:SUBS.under.join("|"),dup:all.length-new Set(all).size,off:all.includes("Officials"),fin:/* v67: Bribes & Law is a section of Law */MERGE26.fin.find(m=>m[0]==="Law")[1].includes("under:Officials"),tut:SUBS.under.every(s=>TUTOR["under|"+s])};});
ok(r.subs==="Streets|Who's Who|Relations|The Plug","four sub-tabs: "+r.subs);ok(r.dup===0&&!r.off&&r.fin,"nothing in two places; Officials live in Finances › Bribes & Law");ok(r.tut,"every sub-tab has its tutorial text");

r=await p.evaluate(()=>{const out=[];MERGE26.under.forEach(m=>m[1].forEach(o=>{manage("under",o);const v=$("#v-under");out.push({o,sub:G.ui.sub.under,want:m[0],sec:G.ui.sec26["under|"+m[0]],len:v.innerHTML.length,ii:!!v.querySelector("h2 .ii.tut"),wide:document.documentElement.scrollWidth>innerWidth});}));return out;});
ok(r.every(x=>x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide),"all "+r.length+" sections draw in their sub-tab with the ⓘ, no sideways scroll "+r.filter(x=>!(x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide)).map(x=>x.o).join(","));

/* Streets: one district at a time */
r=await p.evaluate(()=>{delete G.ui.d66;G.ui.sel="sla";manage("under","Street Crews");const v=()=>$("#v-under");const o={d:G.ui.d66,opts:v().querySelectorAll("#d66 option").length,h:v().scrollHeight,all:streetCrews39().length,
	rows:[...v().querySelectorAll("table tbody tr:has(td)")].length,one:[...v().querySelectorAll("table tbody tr:has(td)")].every(t=>/South Los Angeles/.test(t.textContent)),hid:getComputedStyle(v().querySelector('select[data-f39="d"]')).display};
	const s=v().querySelector("#d66");s.value="watts";s.onchange();o.d2=G.ui.d66+"/"+G.ui.f39.d;o.watts=[...v().querySelectorAll("table tbody tr:has(td)")].every(t=>/Watts/.test(t.textContent))&&v().querySelectorAll("table tbody tr:has(td)").length>0;
	manage("under","Affiliates");o.affSel=v().querySelector("#d66").value;o.affH=v().scrollHeight;o.affRows=[...v().querySelectorAll("table tbody tr:has(td)")].length;o.affOne=[...v().querySelectorAll("table tbody tr:has(td)")].every(t=>/Watts/.test(t.textContent));
	const s2=v().querySelector("#d66");s2.value="all";s2.onchange();o.allRows=[...v().querySelectorAll("table tbody tr:has(td)")].length;o.allH=v().scrollHeight;
	manage("under","Street Crews");o.allCrews=G.ui.f39.d;G.ui.d66="sla";v().querySelector("[data-dmap66]");return o;});
console.log(JSON.stringify(r));
ok(r.d==="sla"&&r.opts===25&&r.hid==="none","the DISTRICT drop-down starts on the district picked on the map; the old district filter is hidden");
ok(r.one&&r.rows>0&&r.rows<r.all&&r.h<1500,"Street Crews shows one district ("+r.rows+" of "+r.all+" crews, "+r.h+" px)");
ok(r.d2==="watts/watts"&&r.watts,"changing the district redraws the list");
ok(r.affSel==="watts"&&r.affOne&&r.affRows>0&&r.affH<1500,"Affiliates follows the same district ("+r.affRows+" rows, "+r.affH+" px)");
ok(r.allRows>r.affRows&&r.allCrews==="","\"Every district\" still shows the long lists ("+r.allRows+" rows)");

/* Who's Who */
r=await p.evaluate(()=>{manage("under","Who's Who");const v=()=>$("#v-under"),U=G.ui.w66;const o={sec:G.ui.sec26["under|Who's Who"],tiles:v().querySelectorAll(".tl26").length,cards:v().querySelectorAll(".oc66").length,sum:v().querySelectorAll(".sm65 .card").length,total:orgs34().size,two:[...v().querySelectorAll(".oc66")].every(c=>c.querySelectorAll("small").length===2&&c.querySelector(".op62")),comma:[...v().querySelectorAll(".oc66 small")].some(s=>/,\d/.test(s.textContent))};
	v().querySelector("#wmore66").click();o.more=v().querySelectorAll(".oc66").length;
	const k=v().querySelector("#wk66");k.value="biker";k.onchange();o.biker=v().querySelectorAll(".oc66").length;o.bk=[...v().querySelectorAll(".oc66 small")].filter(s=>/Biker club/.test(s.textContent)).length;
	const q=v().querySelector("#wq66");q.value="hells";q.onchange();o.found=v().querySelectorAll(".oc66").length;
	v().querySelector(".oc66").click();o.pop=$("#modal").classList.contains("on");$("#modal").classList.remove("on");U.q="";
	let s=v().querySelector("#wv66");s.value="table";s.onchange();o.tbl=G.ui.sec26["under|Who's Who"];s=v().querySelector("#wv66");s.value="album";s.onchange();o.alb=G.ui.sec26["under|Who's Who"];
	s=v().querySelector("#wv66");s.value="cards";s.onchange();o.cd=G.ui.sec26["under|Who's Who"];manage("under","Gangs");o.g=v().querySelector("#wk66").value+"/"+v().querySelector("#wv66").value;manage("under","Who's Who");o.land=G.ui.sec26["under|Who's Who"];o.plus=v().querySelectorAll(".add65").length;return o;});
console.log(JSON.stringify(r));
ok(r.sec==="Organisations"&&r.tiles===0&&r.sum===6&&r.cards===60&&r.two&&!r.comma,"Who's Who opens on the roster: 60 cards of "+r.total+", two lines and the relation bar");
ok(r.more===Math.min(120,r.total)&&r.biker===r.bk&&r.biker>0&&r.found>=1,"Show more, kind and search work");ok(r.pop,"a card opens the organisation's file");
ok(r.tbl==="Biker Clubs"&&r.alb==="Cards"&&r.cd==="Organisations"&&r.g==="gang/table"&&r.land==="Organisations"&&r.plus===1,"the view switch and old links; the list ends with the ＋ box");

/* Officials under Finances */
r=await p.evaluate(()=>{manage("under","Officials");const v=$("#v-fin");const o={tab:G.ui.tab,/* v67 */sec:G.ui.sec26["fin|Law"],len:v.innerHTML.length,ii:!!v.querySelector("h2 .ii.tut")};const b=v.querySelector("[data-off34]");if(b){b.click();o.pop=$("#modal").classList.contains("on");$("#modal").classList.remove("on");}
	o.ids=!!document.getElementById("v-under")&&!!document.getElementById("v-fin")&&!document.getElementById("v-under-x66");renderPage("under");o.still=G.ui.tab;manage("fin","Bribes & Law");o.bl=G.ui.tab+"/"+G.ui.sub.fin;return o;});
ok(r.tab==="fin"&&r.sec==="under:Officials"&&r.len>3000&&r.ii&&r.pop&&r.ids&&r.still==="fin","Officials open and work under Finances › Bribes & Law "+JSON.stringify(r));

/* tiles are red only for a need */
r=await p.evaluate(()=>({amb:tile26("under","Ambitious"),badge:$$("#v-under .sub [data-bd26]").length}));ok(!r.amb.hot&&r.amb.v==="none","the Ambitious tile is not red without an offer");

/* the Recruit Well as the pool's + box */
r=await p.evaluate(()=>{manage("crew","Recruit");const v=()=>$("#v-crew");const o={tiles:[...v().querySelectorAll(".tl26 b")].map(x=>x.textContent).join("|"),box:!!v().querySelector(".well66 [data-go65='Recruit Well']"),txt:(v().querySelector(".well66 b")||{}).textContent};
	v().querySelector(".well66 [data-go65]").click();o.sec=G.ui.sec26["crew|Recruiting"];o.on=(v().querySelector(".tl26.on b")||{}).textContent;o.len=v().innerHTML.length;v().querySelector("#bk66").click();o.back=G.ui.sec26["crew|Recruiting"];
	manage("crew","Recruit Well");o.link=G.ui.sec26["crew|Recruiting"];const l=preLeft25();o.hot=tile26("crew","Recruit").hot===(l<40);return o;});
ok(r.tiles==="Recruit|Lawyers|Specialists|Professionals"&&r.box&&/Recruit Well/.test(r.txt),"Recruiting has four tiles; the pool ends with the Recruit Well box ("+r.txt+")");
ok(r.sec==="Recruit Well"&&r.on==="Recruit"&&r.len>3000&&r.back==="Recruit"&&r.link==="Recruit Well"&&r.hot,"the box opens the Well, Back returns, old links still work, the Recruit tile carries the low-well warning");

/* the district card on the map */
r=await p.evaluate(()=>{showTab("map");setLevel("city");renderLayers();const svg=M.svg,g=svg.querySelector('.dist[data-id="sla"]'),path=g.querySelector("path")||g,bb=path.getBoundingClientRect();return {x:bb.left+bb.width/2,y:bb.top+bb.height/2,btn:!!$("#bOff66")};});
await p.mouse.move(r.x+3,r.y+3);await p.mouse.move(r.x,r.y);await p.waitForTimeout(450);
let c=await p.evaluate(()=>{const c=$("#dc66");const R=c.getBoundingClientRect(),B=$("#mapbox").getBoundingClientRect();return {on:c.classList.contains("on"),pin:c.classList.contains("pin"),tx:c.innerText,in:R.left>=B.left&&R.right<=B.right+1&&R.top>=B.top&&R.bottom<=B.bottom+1,pe:getComputedStyle(c).pointerEvents};});
ok(r.btn&&c.on&&!c.pin&&c.in&&c.pe==="none","hovering a district shows its card inside the map");
ok(/HELD BY/.test(c.tx)&&/OUR INCOME/.test(c.tx)&&/RISK/.test(c.tx)&&/ON OUR PAYROLL/.test(c.tx)&&/HOT|WATCHED|QUIET|CALM/.test(c.tx),"the card shows control, income, the risk chip and the payroll");
await p.mouse.click(r.x,r.y);await p.waitForTimeout(300);
c=await p.evaluate(()=>{const c=$("#dc66");return {pin:c.classList.contains("pin"),x:!!c.querySelector(".dx66"),btns:[...c.querySelectorAll(".dcf66 button")].map(b=>b.textContent.trim()),sel:G.ui.sel,bc:getComputedStyle(c).borderTopColor};});
ok(c.pin&&c.x&&c.btns.length>=2&&c.sel,"a click pins the card: gold border, ✕ and buttons "+c.btns.join(" · "));
r=await p.evaluate(()=>{const id=PIN66;$("#dc66 [data-dc66='off']").click();const o={pop:$("#modal").classList.contains("on")&&/officials/i.test($("#modal").textContent),pin:PIN66===id};$("#modal").classList.remove("on");
	$("#dc66 [data-dc66='streets']").click();o.st=G.ui.tab+"/"+G.ui.sec26["under|Streets"]+"/"+G.ui.d66+"/"+id;o.un=PIN66;showTab("map");setLevel("city");selectDistrict("watts",true);o.re=PIN66;$("#dc66 .dx66").click();o.x=PIN66===null&&!$("#dc66").classList.contains("on");return o;});
ok(r.pop&&r.pin,"⚖️ OFFICIALS opens the district's officials list");ok(/^under\/Street Crews\/(\w+)\/\1$/.test(r.st)&&r.un===null,"🏙️ STREETS opens Street Crews on that district ("+r.st+")");ok(r.re==="watts"&&r.x,"another click re-pins; ✕ closes");

/* the Officials layer */
r=await p.evaluate(()=>{showTab("map");setLevel("city");G.payroll=G.payroll||{};const B=W2.bribes.filter(x=>x.scope==="d:sla").slice(0,2);B.forEach(x=>G.payroll[x.id]={since:G.t});$("#bOff66").click();const g=M.svg.querySelector("#gOff66");const o={on:$("#bOff66").classList.contains("on"),badges:g?g.querySelectorAll("g").length:0,sla:g?[...g.querySelectorAll("text")].some(t=>/2\//.test(t.textContent)):false};
	XY66=[1500,600];selectDistrict("sla",true);const c=$("#dc66");o.big=c.classList.contains("big");o.rows=c.querySelectorAll(".do66").length;o.ours=c.querySelectorAll(".do66.on").length;const R=c.getBoundingClientRect(),Bx=$("#mapbox").getBoundingClientRect();o.in=R.bottom<=Bx.bottom+1&&R.right<=Bx.right+1;
	$("#bOff66").click();o.off=!M.svg.querySelector("#gOff66");unpin66();B.forEach(x=>delete G.payroll[x.id]);setLevel("world");o.gone=!$("#dc66").classList.contains("on");return o;});
ok(r.on&&r.badges===24&&r.sla,"the ⚖️ Officials layer puts a badge on every district ("+r.badges+")");ok(r.big&&r.rows>=3&&r.ours===2&&r.in,"with the layer on the card lists the officials ("+r.rows+", "+r.ours+" ours)");ok(r.off&&r.gone,"the layer switches off; the card leaves with the LA map");
await p.evaluate(()=>{showTab("map");setLevel("city");G.payroll=G.payroll||{};W2.bribes.filter(x=>x.scope==="d:sla").slice(0,2).forEach(x=>G.payroll[x.id]={since:G.t});if(!OM66)$("#bOff66").click();XY66=[1500,700];selectDistrict("sla",true);});await p.waitForTimeout(400);await p.screenshot({path:'shots/v66_map.png'});
await p.evaluate(()=>{$("#bOff66").click();unpin66();W2.bribes.filter(x=>x.scope==="d:sla").forEach(x=>delete G.payroll[x.id]);});

/* old names and an old save */
r=await p.evaluate(()=>{const o={};manage("under","Power");o.pw=G.ui.sub.under+"/"+G.ui.sec26["under|Streets"];manage("under","Connections");o.cn=G.ui.sub.under+"/"+G.ui.sec26["under|Relations"];manage("under","The Plug");o.pl=G.ui.sub.under+"/"+G.ui.sec26["under|The Plug"];manage("under","Deal Book");o.db=G.ui.sec26["under|The Plug"];
	G.ui.sub.under="Power";renderPage("under");o.old=G.ui.sub.under;const s=JSON.parse(JSON.stringify(G));s.ui.sub.under="Connections";o.up=upgrade(s).ui.sub.under;return o;});
ok(r.pw==="Streets/Rankings"&&r.cn==="Relations/Connections"&&r.pl==="The Plug/The Plug"&&r.db==="Deal Book"&&r.old==="Streets"&&r.up===undefined/* v81: a file opened anew starts every tab on its first sub-tab */,"old names and an old save land in the new home "+JSON.stringify(r));

await p.evaluate(()=>{G.ui.d66="sla";manage("under","Street Crews");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v66_streets.png'});
await p.evaluate(()=>{G.ui.w66.k="all";manage("under","Who's Who");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v66_who.png'});
await p.evaluate(()=>manage("crew","Recruit"));await p.waitForTimeout(300);await p.evaluate(()=>{const b=$("#v-crew .well66");if(b)b.scrollIntoView({block:"center"});});await p.waitForTimeout(200);await p.screenshot({path:'shots/v66_recruit.png'});

/* the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const me=[];mw.on('pageerror',e=>me.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui,null,{timeout:15000});await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{try{setLevel("city");renderLayers();const o={btn:!!$("#bOff66")};XY66=[900,500];selectDistrict("sla",true);const c=$("#dc66");o.pin=!!c&&c.classList.contains("pin");o.tx=c?/HELD BY/.test(c.innerText):false;$("#bOff66").click();o.layer=!!M.svg.querySelector("#gOff66");c.querySelector("[data-dc66='streets']").click();return o;}catch(e){return {err:e.message};}});
await p.waitForTimeout(600);const got=await p.evaluate(()=>G.ui.tab+"/"+G.ui.sub.under+"/"+G.ui.d66);
ok(r.btn&&r.pin&&r.tx&&r.layer&&me.length===0,"map window: the card pins and the layer draws "+JSON.stringify(r)+" "+me.join(" | "));ok(got==="under/Streets/sla","map window: 🏙️ STREETS is carried out on the management screen ("+got+")");await mw.close();
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
