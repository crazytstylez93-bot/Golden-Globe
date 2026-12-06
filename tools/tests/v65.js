/* v65: Family & Crew — five sub-tabs (Family · Organisation · People · Recruiting · Social life), nothing in two places,
   the Organisation's two tabs, the People roster (kind, view, search, more, the + box, the person page), the social calendar,
   Trips and Voyages under Social life (drawn by Reputation's code), Luis's tile, old names and links, an old save, a big roster. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};pay59=function(){};G.cash+=5e6;G.dirty+=2e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

r=await p.evaluate(()=>{const all=[].concat(...MERGE26.crew.map(m=>m[1])),rep=[].concat(...MERGE26.rep.map(m=>m[1]));
	return {subs:SUBS.crew.join("|"),rep:SUBS.rep.join("|"),dup:all.length-new Set(all).size,/* v67: Our Estates is shown in Social life; the Reputation tab is hidden */both:all.filter(s=>s!=="rep:Our Estates"&&rep.includes(s.replace(/^rep:/,""))).length,act:rep.some(s=>/Activities/.test(s)),luis:all.includes("Luis"),tut:SUBS.crew.every(s=>TUTOR["crew|"+s])&&SUBS.rep.every(s=>TUTOR["rep|"+s])};});
ok(r.subs==="Family|Organisation|People|Recruiting|Social life","five sub-tabs: "+r.subs);
ok(r.rep==="Overview|Standing by place|Our Estates","Reputation keeps "+r.rep);
ok(r.dup===0&&r.both===0&&!r.act&&!r.luis,"nothing in two places, no Luis section");ok(r.tut,"every sub-tab has its tutorial text");

r=await p.evaluate(()=>{const out=[];MERGE26.crew.forEach(m=>m[1].forEach(o=>{manage("crew",o);const v=$("#v-crew");out.push({o,sub:G.ui.sub.crew,want:m[0],sec:G.ui.sec26["crew|"+m[0]],len:v.innerHTML.length,ii:!!v.querySelector("h2 .ii.tut"),wide:document.documentElement.scrollWidth>innerWidth});}));return out;});
ok(r.every(x=>x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide),"all "+r.length+" sections draw in their sub-tab with the ⓘ, no sideways scroll "+r.filter(x=>!(x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide)).map(x=>x.o).join(","));

/* Family */
r=await p.evaluate(()=>{manage("crew","Family");const v=$("#v-crew");const t=[...v.querySelectorAll(".tl26 b")].map(x=>x.textContent);v.querySelector("[data-lu65]").click();const pop=$("#modal").classList.contains("on")&&/Luis Virelli/.test($("#modal").textContent);$("#modal").classList.remove("on");
	return {t:t.join("|"),pop,m22:[...v.querySelectorAll(".v9sum")].filter(x=>x.offsetParent).length+v.querySelectorAll(".np77 .v9sum").length-1,tree:!!v.querySelector(".fy53")};});
ok(r.t==="Family|Hearts|Dinner|Luis"&&r.tree,"Family: the tree first, tiles "+r.t);ok(r.pop,"the Luis tile opens his person page");ok(r.m22===0,"Family has one card row (behind NUMBERS since v77)");

/* Organisation */
r=await p.evaluate(()=>{manage("crew","Organigram");const v=()=>$("#v-crew"),T=()=>[...v().querySelectorAll(".tl26 b")].map(x=>x.textContent).join("|");const o={sw:v().querySelectorAll("[data-o65]").length,on:v().querySelector("[data-o65].on").dataset.o65,catt:T()};
	manage("crew","Made Men");v().querySelector('[data-o65="b17"]').click();o.b17=T();o.sec=G.ui.sec26["crew|Organisation"];o.on2=v().querySelector("[data-o65].on").dataset.o65;
	v().querySelector('[data-o65="catt"]').click();o.back=G.ui.sec26["crew|Organisation"];manage("crew","Lieutenants");o.on3=v().querySelector("[data-o65].on").dataset.o65;o.hot=tile26("crew","Made Men").hot;return o;});
ok(r.sw===2&&r.on==="catt"&&r.catt==="Organigram|Made Men|Capos|Asks & Tasks|Quests","La Cattedrale tab: "+r.catt);
ok(r.b17==="Street Crews|Crews|Lieutenants"&&r.sec==="Street Crews"&&r.on2==="b17","Bone 17 tab: "+r.b17);
ok(r.back==="Made Men"&&r.on3==="b17","the tab remembers its section; an old link picks the right organisation");ok(!r.hot,"the Made Men tile is not red for a plain count");

/* People */
r=await p.evaluate(()=>{manage("crew","People");const v=()=>$("#v-crew"),U=G.ui.p65;const o={sec:G.ui.sec26["crew|People"],tiles:v().querySelectorAll(".tl26").length,cards:v().querySelectorAll(".pc65[data-p65]").length,plus:v().querySelectorAll(".add65").length,sum:v().querySelectorAll(".sm65 .card").length,op:v().querySelectorAll(".pc65 .op62").length,two:[...v().querySelectorAll(".pc65[data-p65]")].every(c=>c.querySelectorAll("small").length===2)};
	v().querySelector("#more65").click();o.more=v().querySelectorAll(".pc65[data-p65]").length;
	const k=v().querySelector("#k65");k.value="contact";k.onchange();o.contact=[...v().querySelectorAll(".pc65[data-p65] .kd65")].every(x=>/Contacts/.test(x.textContent));o.nC=v().querySelectorAll(".pc65[data-p65]").length;
	const q=v().querySelector("#q65");q.value="bianchi";q.onchange();o.found=v().querySelectorAll(".pc65[data-p65]").length;o.name=(v().querySelector(".pc65[data-p65] b")||{}).textContent;
	v().querySelector(".pc65[data-p65]").click();o.pop=$("#modal").classList.contains("on")&&/Bianchi/.test($("#modal").textContent);$("#modal").classList.remove("on");
	const q2=v().querySelector("#q65");q2.value="zzzz";q2.onchange();o.none=v().querySelectorAll(".pc65[data-p65]").length;o.plus0=v().querySelectorAll(".add65").length;U.q="";
	let s=v().querySelector("#vw65");s.value="table";s.onchange();o.tbl=G.ui.sec26["crew|People"];o.hasT=v().querySelectorAll("table").length>0||v().innerHTML.length>5000;
	s=v().querySelector("#vw65");s.value="faces";s.onchange();o.faces=G.ui.sec26["crew|People"];
	s=v().querySelector("#vw65");s.value="cards";s.onchange();o.cardsSec=G.ui.sec26["crew|People"];
	manage("crew","Who We Know");o.wk=v().querySelector("#k65").value+"/"+v().querySelector("#vw65").value;
	v().querySelector('.sm65 [data-k65="all"]');manage("crew","People");o.landing=G.ui.sec26["crew|People"];return o;});
console.log(JSON.stringify(r));
ok(r.sec==="Roster"&&r.tiles===0&&r.sum===6,"People opens on the roster: no tiles, six summary cards");
ok(r.cards===60&&r.more===120&&r.op===r.cards+0&&r.two,"60 cards with the opinion bar and two lines; Show more adds 60");
ok(r.contact&&r.nC>0&&r.found===1&&/Bianchi/.test(r.name||""),"kind and search filter the roster");ok(r.pop,"a card opens the person page");
ok(r.none===0&&r.plus0===1&&r.plus===1,"an empty list ends with the ＋ next-step box");
ok(r.tbl==="Contacts"&&r.faces==="Wall"&&r.cardsSec==="Roster","the view switch: table → the old page, faces → the Wall, cards → the roster");
ok(r.wk==="know/table"&&r.landing==="Roster","an old link opens its table with the bar set; People lands on the roster");

/* Social life */
r=await p.evaluate(()=>{manage("crew","Calendar");const v=()=>$("#v-crew");const o={rows:v().querySelectorAll(".cal65 .li62").length,sum:v().querySelectorAll(".v9sum .card").length,din:/family dinner/.test(v().textContent)};
	v().querySelector('.cal65 [data-go65="rep:Trips"]').click();o.trips=G.ui.sec26["crew|Social life"];o.pl=v().querySelectorAll("[data-pl43b]").length;
	const f=v().querySelector("[data-f43b]");if(f)f.click();o.tab=G.ui.tab;o.pl2=v().querySelectorAll("[data-pl43b]").length;o.ids=!!document.getElementById("v-rep")&&!!document.getElementById("v-crew")&&!document.getElementById("v-rep-x65");
	manage("rep","Voyages");o.voy=G.ui.tab+"/"+G.ui.sec26["crew|Social life"];manage("rep","Activities");o.act=G.ui.tab+"/"+G.ui.sec26["crew|Social life"];o.actp=v().innerHTML.length>5000;
	manage("rep","Vacations");o.vac=G.ui.tab+"/"+G.ui.sec26["crew|Social life"];/* v67: the breakdown popup and Social life */$("#modal").classList.remove("on");manage("rep","Standing & Activities");o.st=$("#modal").classList.contains("on")&&/breakdown/.test($("#modal").innerText)?"popup":"none";$("#modal").classList.remove("on");manage("rep","Our Estates");o.est=G.ui.tab+"/"+G.ui.sec26["crew|Social life"]+"/"+$("#v-crew").innerHTML.length;return o;});
console.log(JSON.stringify(r));
ok(r.rows>=4&&r.sum===5&&r.din,"the calendar lists what is coming (Mass, the dinner, the ＋ rows)");
ok(r.trips==="rep:Trips"&&r.pl===50&&r.tab==="crew"&&r.pl2>0&&r.ids,"Trips works under Social life (filters redraw the crew page, ids restored)");
ok(r.voy==="crew/rep:Voyages"&&r.act==="crew/Activities"&&r.actp&&r.vac==="crew/rep:Trips","Reputation's old links land in Social life");
ok(r.st==="popup"&&/^crew\/rep:Our Estates\/\d{3,}/.test(r.est),"Reputation's own pages open in their new home (v67)");

/* a booked trip shows in the calendar */
r=await p.evaluate(()=>{const t=Math.floor(G.t);G.v43b.trips.push({id:"tX",k:"trip",n:"Test in Rome",ic:"🧳",day:t+5,len:4,st:"set",who:["Luis Virelli"],si:[]});G.v44.wed.push({a:"Nico Virelli",b:"Anna Test",day:t+9,id:"w1"});manage("crew","Calendar");const tx=$("#v-crew .cal65").textContent;const tile=tile26("crew","Calendar");G.v43b.trips.pop();G.v44.wed.pop();return {trip:/Test in Rome/.test(tx),wed:/Wedding/.test(tx),tile:tile.v,hot:tile.hot};});
ok(r.trip&&r.wed&&/this week/.test(r.tile)&&!r.hot,"a booked trip and a wedding appear in the calendar ("+r.tile+")");

/* v65b: the dinner every second month, the feast once a quarter, 65 days for what the family asks */
r=await p.evaluate(()=>{const day=Math.floor(G.t),D=[],F=[];for(let d=day;d<day+365;d++){const x=dateOf(d);if(x.w===0&&x.d<=7&&dinMonth65b(d))D.push(x.m);if(feastDay35(d))F.push(x.m);}
	const sd=showDinner33;showDinner33=function(){};let fs=day;while(!(dateOf(fs).w===0&&dateOf(fs).d<=7&&dinMonth65b(fs)))fs++;const n0=G.v33.todo.length;dinner33(fs);const nw=G.v33.todo.slice(0,G.v33.todo.length-n0);
	let off=fs+7;while(!(dateOf(off).w===0&&dateOf(off).d<=7))off++;const before=JSON.stringify(G.v33.din);dinner33(off);const skipped=JSON.stringify(G.v33.din)===before;showDinner33=sd;G.v33.dinPend=null;
	return {D,F,due:nw.map(t=>Math.round(t.due-t.t0)),skipped,nf:nextFeast35()!=null};});
ok(r.D.length===6&&r.D.every(m=>m%2===0),"the family dinner comes every second month ("+r.D.length+" a year)");
ok(r.F.length===4&&r.F.every(m=>m%3===2)&&r.nf,"the Board Feast comes once a quarter ("+r.F.length+" a year)");
ok(r.skipped&&r.due.every(d=>d===65),"no dinner in the months between; asks are due after 65 days "+JSON.stringify(r.due));

/* old names */
r=await p.evaluate(()=>{const o={};manage("crew","Luis");o.luis=G.ui.sub.crew+"/"+($("#modal").classList.contains("on")&&/Luis Virelli/.test($("#modal").textContent));$("#modal").classList.remove("on");
	G.ui.sub.crew="Luis & Family";G.ui.sec26["crew|Luis & Family"]="Hearts";renderPage("crew");o.lf=G.ui.sub.crew;G.ui.sub.crew="The Organisation";renderPage("crew");o.org=G.ui.sub.crew;
	manage("crew","Crews");o.crews=G.ui.sub.crew+"/"+G.ui.sec26["crew|Organisation"];manage("crew","Street Crews");o.sc=G.ui.sec26["crew|Organisation"];manage("crew","Recruit");o.rec=G.ui.sub.crew;manage("crew","Home");o.home=G.ui.tab;return o;});
ok(r.luis==="Family/true"&&r.lf==="Family"&&r.org==="Organisation"&&r.crews==="Organisation/Crews"&&r.sc==="Street Crews"&&r.rec==="Recruiting"&&r.home==="ops","old names land in the new home "+JSON.stringify(r));

/* an old save with the old sub-tab names */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));o.ui.sub.crew="Crews";o.ui.sub.rep="Vacations";o.ui.tab="crew";delete o.ui.p65;delete o.ui.o65;const u=upgrade(o);return {c:u.ui.sub.crew,s:(u.ui.sec26||{})["crew|Organisation"],r:u.ui.sub.rep};});
ok(r.c==="Organisation"&&r.s==="Street Crews"&&r.r==="Our Estates","an old save opens on the new sub-tabs");

/* a big roster stays fast */
r=await p.evaluate(()=>{for(let i=0;i<600;i++){const n="Test Soldier "+i;G.crew.push(n);G.trust[n]=40+i%60;}manage("crew","People");G.ui.p65.k="all";const a=performance.now();renderPage("crew");const ms=performance.now()-a;const v=$("#v-crew");const o={ms:Math.round(ms),cards:v.querySelectorAll(".pc65[data-p65]").length,crew:+v.querySelector('.sm65 [data-k65="crew"] b').textContent.replace(/\D/g,""),wide:document.documentElement.scrollWidth>innerWidth,over:[...v.querySelectorAll(".pc65")].some(c=>c.scrollWidth>c.clientWidth+1)};G.crew=G.crew.filter(n=>!/^Test Soldier/.test(n));return o;});
ok(r.cards===60&&r.crew>=600&&r.ms<400,"600 extra people: 60 cards drawn in "+r.ms+" ms");ok(!r.wide&&!r.over,"no sideways scroll, no card overflows");

await p.evaluate(()=>{manage("crew","People");G.ui.p65.k="all";G.ui.p65.q="";renderPage("crew");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_people.png'});
await p.evaluate(()=>manage("crew","Organigram"));await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_org.png'});
await p.evaluate(()=>manage("crew","Calendar"));await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_social.png'});
await p.evaluate(()=>manage("crew","Family"));await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_family.png'});
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
