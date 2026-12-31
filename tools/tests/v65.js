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
ok(r.subs==="Family|La Cattedrale|Bone 17|People|Recruiting|Social life","six sub-tabs since v81 (the Organisation is two): "+r.subs);
ok(r.rep==="Overview|Standing by place|Our Estates","Reputation keeps "+r.rep);
ok(r.dup===0&&r.both===0&&!r.act&&!r.luis,"nothing in two places, no Luis section");ok(r.tut,"every sub-tab has its tutorial text");

r=await p.evaluate(()=>{const out=[];MERGE26.crew.forEach(m=>m[1].forEach(o=>{manage("crew",o);const v=$("#v-crew");out.push({o,sub:G.ui.sub.crew,want:m[0],sec:G.ui.sec26["crew|"+m[0]],len:v.innerHTML.length,ii:!!v.querySelector("h2 .ii.tut"),wide:document.documentElement.scrollWidth>innerWidth});}));return out;});
ok(r.every(x=>x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide),"all "+r.length+" sections draw in their sub-tab with the ⓘ, no sideways scroll "+r.filter(x=>!(x.sub===x.want&&x.sec===x.o&&x.len>800&&x.ii&&!x.wide)).map(x=>x.o).join(","));

/* Family (v81: Family · Dinner · Church Mass · Hearts, no Luis tile) */
r=await p.evaluate(()=>{manage("crew","Family");const v=$("#v-crew");const t=[...v.querySelectorAll(".tl26 b")].map(x=>x.textContent);
	return {t:t.join("|"),lu:!!v.querySelector("[data-lu65]"),m22:[...v.querySelectorAll(".v9sum")].filter(x=>x.offsetParent).length+v.querySelectorAll(".np77 .v9sum").length-1,tree:!!v.querySelector(".fy53")};});
ok(r.t==="Family|Dinner|Church Mass|Hearts|Ambitious|Parish Families|Next Generation"/* v82: Ambitious stands behind Hearts; v88: Parish Families; v230: Next Generation last */&&r.tree,"Family: the tree first, tiles "+r.t);ok(!r.lu,"no Luis tile any more (v81): he stands in the tree");ok(r.m22<=0,"Family has at most one card row (behind NUMBERS since v77)");

/* The Organisation is two sub-tabs since v81 */
r=await p.evaluate(()=>{const v=()=>$("#v-crew"),T=()=>[...v().querySelectorAll(".tl26 b")].map(x=>x.textContent).join("|");const o={};manage("crew","Organigram");o.sw=v().querySelectorAll("[data-o65]").length;o.cs=G.ui.sub.crew;o.catt=T();
	manage("crew","Lieutenants");o.bs=G.ui.sub.crew;o.b17=T();manage("crew","Made Men");o.back=G.ui.sub.crew+"/"+sec65();o.hot=tile26("crew","Made Men").hot;return o;});
ok(r.sw===0&&r.cs==="La Cattedrale"&&r.catt==="Organigram|Capos|Made Men|Cathedral Table|Who knows whom"/* v264 */,"La Cattedrale: "+r.catt);
ok(r.bs==="Bone 17"&&r.b17==="Bone 17 Tree|Commanders|Lieutenants|Street Crews|The Bench|Who knows whom"/* v264 *//* v134: the Bench is Bone 17's fifth section */,"Bone 17: "+r.b17);
ok(r.back==="La Cattedrale/Made Men","an old link picks the right organisation");ok(!r.hot,"the Made Men tile is not red for a plain count");

/* People (v81: by rank; tiles on the left, cards on the right — the details are in v81.js) */
r=await p.evaluate(async()=>{manage("crew","People");await new Promise(r=>setTimeout(r,250));const v=()=>$("#v-crew"),U=G.ui.pp81;const o={sec:sec65(),tiles:v().querySelectorAll(".tl26").length,kinds:v().querySelectorAll("[data-k81]").length};v().querySelector('[data-k81="all"]').click();await new Promise(r=>setTimeout(r,200));for(let i=0;i<20;i++){/* v82: The law, Politics and Business open alone as rank boxes (v82.js) — the other ranks open side by side */const c=v().querySelector('.rk81:not(.on):not([data-rk81="law"]):not([data-rk81="pol"]):not([data-rk81="biz"])');if(!c)break;c.click();}await new Promise(r=>setTimeout(r,200));o.cards=v().querySelectorAll(".pk81").length;o.ranks=v().querySelectorAll(".gh81").length;
	v().querySelector('[data-k81="contact"]').click();await new Promise(r=>setTimeout(r,150));o.nC=v().querySelectorAll(".pk81").length;o.kC=U.k;
	v().querySelector('[data-k81="all"]').click();const q=v().querySelector("#q81");q.value="bianchi";q.dispatchEvent(new Event("input",{bubbles:true}));q.dispatchEvent(new Event("change",{bubbles:true}));await new Promise(r=>setTimeout(r,400));o.found=v().querySelectorAll(".pk81").length;o.name=(v().querySelector(".pk81 b")||{}).textContent;
	const c=v().querySelector(".pk81");if(c)c.click();o.pop=$("#modal").classList.contains("on")&&/Bianchi/.test($("#modal").textContent);$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}U.q="";
	manage("crew","Who We Know");o.wk=G.ui.sub.crew+"/"+sec65();manage("crew","Wall");o.wall=sec65();manage("crew","People");o.landing=sec65();return o;});
console.log(JSON.stringify(r));
ok(r.sec==="Roster"&&r.tiles===6&&r.kinds>=5,"People opens on the roster: six tiles (v103: Roster + Wall; v125: Rolodex; v207: Favours; v287: Public Stars; v349: Investors), the kinds on the left");
ok(r.cards>=5&&r.ranks>=2,"cards under their ranks, every rank opened from its tile ("+r.cards+" cards, "+r.ranks+" ranks open)");
ok(r.kC==="contact"&&r.nC>0&&r.found>=1&&/Bianchi/.test(r.name||""),"kind and search filter the roster");ok(r.pop,"a card opens the person page");
ok(r.wk==="People/Who We Know"&&r.wall==="Wall"&&r.landing==="Roster","the old tables are still reached by name; People lands on the roster");

/* Social life */
r=await p.evaluate(()=>{manage("crew","Calendar");const v=()=>$("#v-crew");const o={rows:v().querySelectorAll(".ce81").length,days:v().querySelectorAll(".dy81").length,din:/dinner/i.test(v().textContent),mass:/Mass/.test(v().textContent)};
	manage("crew","Trips");o.trips=G.ui.sec26["crew|Social life"];o.pl=v().querySelectorAll("[data-pl43b]").length;
	const f=v().querySelector("[data-f43b]");if(f)f.click();o.tab=G.ui.tab;o.pl2=v().querySelectorAll("[data-pl43b]").length;o.ids=!!document.getElementById("v-rep")&&!!document.getElementById("v-crew")&&!document.getElementById("v-rep-x65");
	manage("rep","Voyages");o.voy=G.ui.tab+"/"+G.ui.sec26["crew|Social life"];manage("rep","Activities");o.act=G.ui.tab+"/"+G.ui.sec26["crew|Social life"];o.actp=v().innerHTML.length>5000;
	manage("rep","Vacations");o.vac=G.ui.tab+"/"+G.ui.sec26["crew|Social life"];/* v67: the breakdown popup and Social life */$("#modal").classList.remove("on");manage("rep","Standing & Activities");o.st=$("#modal").classList.contains("on")&&/breakdown/.test($("#modal").innerText)?"popup":"none";$("#modal").classList.remove("on");manage("rep","Our Estates");o.est=G.ui.tab+"/"+G.ui.sec26["crew|Social life"]+"/"+$("#v-crew").innerHTML.length;return o;});
console.log(JSON.stringify(r));
ok(r.rows>=3&&r.days>=28&&r.din&&r.mass,"the calendar (v81: a real month grid) lists what is coming under it (Mass, the dinner)");
ok(r.trips==="rep:Trips"&&r.pl===50&&r.tab==="crew"&&r.pl2>0&&r.ids,"Trips works under Social life (filters redraw the crew page, ids restored)");
ok(r.voy==="crew/rep:Voyages"&&r.act==="crew/Activities"&&r.actp&&r.vac==="crew/rep:Trips","Reputation's old links land in Social life");
ok(r.st==="popup"&&/^crew\/rep:Our Estates\/\d{3,}/.test(r.est),"Reputation's own pages open in their new home (v67)");

/* a booked trip shows in the calendar */
r=await p.evaluate(()=>{const t=Math.floor(G.t);G.v43b.trips.push({id:"tX",k:"trip",n:"Test in Rome",ic:"🧳",day:t+5,len:4,st:"set",who:["Luis Virelli"],si:[]});G.v44.wed.push({a:"Nico Virelli",b:"Anna Test",day:t+9,id:"w1"});CAL81.y=null;manage("crew","Calendar");const tx=$("#v-crew").textContent;const tile=tile26("crew","Calendar");G.v43b.trips.pop();G.v44.wed.pop();return {trip:/Test in Rome/.test(tx),wed:/Wedding/.test(tx),tile:tile.v,hot:tile.hot};});
ok(r.trip&&r.wed&&!r.hot,"a booked trip and a wedding appear in the calendar ("+r.tile+")");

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
	manage("crew","Crews");o.crews=G.ui.sub.crew+"/"+sec65();manage("crew","Street Crews");o.sc=sec65();manage("crew","Recruit");o.rec=G.ui.sub.crew;manage("crew","Home");o.home=G.ui.tab;return o;});
ok(r.luis==="Family/true"&&r.lf==="Family"&&r.org==="La Cattedrale"&&r.crews==="Bone 17/Street Crews"&&r.sc==="Street Crews"&&r.rec==="Recruiting"&&r.home==="ops","old names land in the new home "+JSON.stringify(r));

/* an old save with the old sub-tab names */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));o.ui.sub.crew="Crews";o.ui.sub.rep="Vacations";o.ui.tab="crew";delete o.ui.p65;delete o.ui.o65;const u=upgrade(o);return {c:u.ui.sub.crew,s:(u.ui.sec26||{})["crew|Organisation"],r:u.ui.sub.rep};});
ok(r.c===undefined&&r.s===undefined,"an old save: since v81 every tab opens on its first sub-tab (nothing is kept)");

/* a big roster stays fast */
r=await p.evaluate(async()=>{for(let i=0;i<600;i++){const n="Test Soldier "+i;G.crew.push(n);G.trust[n]=40+i%60;}manage("crew","People");G.ui.pp81.k="all";const a=performance.now();renderPage("crew");const ms=performance.now()-a;await new Promise(r=>setTimeout(r,300));const v=$("#v-crew");const o={ms:Math.round(ms),cards:v.querySelectorAll(".pk81").length,crew:+v.querySelector('[data-k81="crew"] u').textContent.replace(/\D/g,""),wide:document.documentElement.scrollWidth>innerWidth,sc:v.scrollHeight-v.clientHeight,over:[...v.querySelectorAll(".pk81")].some(c=>c.scrollWidth>c.clientWidth+1)};G.crew=G.crew.filter(n=>!/^Test Soldier/.test(n));return o;});
ok(r.cards>=60&&r.crew>=600&&r.ms<600,"600 extra people: "+r.cards+" boxes drawn in "+r.ms+" ms");ok(!r.wide&&!r.over&&r.sc<=2,"no sideways scroll, no card overflows, nothing scrolls");

await p.evaluate(()=>{manage("crew","People");G.ui.pp81.k="all";G.ui.pp81.q="";renderPage("crew");});await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_people.png'});
await p.evaluate(()=>manage("crew","Organigram"));await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_org.png'});
await p.evaluate(()=>manage("crew","Calendar"));await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_social.png'});
await p.evaluate(()=>manage("crew","Family"));await p.waitForTimeout(300);await p.screenshot({path:'shots/v65_family.png'});
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
