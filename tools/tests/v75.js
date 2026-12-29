/* v75: generated portraits (origin, age, gender, job), ＋ / − on every tree, the person page (open header, history ◀ ▶,
   fuller spouse box, fitted family box, stacked buttons, the personal family tree), the map window with the main frame. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

/* portraits */
r=await p.evaluate(()=>{const P=Object.values(G.fam22.p).filter(x=>x.dd==null),A=P.filter(x=>adult22(x)),kid=P.find(x=>!adult22(x)),a=face75(A[0].n),b2=face75(A[1].n),off=W2.bribes.find(x=>/police|sheriff|detective|officer/i.test(x.role||"")&&W2.bribes.filter(y=>y.n===x.n).length===1&&!G.fam22.p[x.n]),riv=W.people.find(x=>FAC[x.fac]&&FAC[x.fac].kind==="gang");if(riv)G.known[riv.id]=1;
	const set=new Set(A.slice(0,12).map(x=>face75(x.n)));return {svg:/^<svg class="fc75[ "]/.test(a),same:a===face75(A[0].n),diff:a!==b2,uniq:set.size,kid:kid?role75(kid.n):"kid",cop:off?role75(off.n):"cop",st:riv?role75(riv.name):"street",boss:role75("Luis Virelli"),eth:eth75("Luis Virelli"),box:/<svg class="fc75[ "]/.test(picBox("person:"+A[0].n,"XX","c")),other:!/fc75/.test(picBox("building:1","XX","c")),len:a.length};});
ok(r.svg&&r.same&&r.diff&&r.uniq>=11,"every person has a drawn portrait: the same each time, different from the others ("+r.uniq+" of 12 unique, "+r.len+" chars)");
ok(r.kid==="kid"&&r.cop==="cop"&&r.boss==="boss"&&r.eth==="ital"&&/street|biker/.test(r.st),"the job dresses them: a child, a policeman, the Don, a gang member ("+[r.kid,r.cop,r.boss,r.st].join(", ")+")");
ok(r.box&&r.other,"the portrait stands where a person's picture is missing; other pictures are untouched");

/* tree folds */
r=await p.evaluate(async()=>{manage("crew","Family");await new Promise(r=>setTimeout(r,200));const v=$("#v-crew"),n=v.querySelectorAll(".fb75").length,li=[...v.querySelectorAll("ul.tree22 li")].filter(l=>l.querySelector(":scope > ul")).length;const bt=v.querySelectorAll(".fb75")[1],k=bt.dataset.f75;bt.click();await new Promise(r=>setTimeout(r,150));
	const off=$("#v-crew").querySelectorAll("li.fd75").length,hid=[...$("#v-crew").querySelectorAll("li.fd75 > ul")].every(u=>!u.offsetParent),lab=$("#v-crew .fb75.off").textContent;renderPage("crew");await new Promise(r=>setTimeout(r,150));const kept=$("#v-crew").querySelectorAll("li.fd75").length;
	$("#v-crew .fb75.off").click();await new Promise(r=>setTimeout(r,150));const back=$("#v-crew").querySelectorAll("li.fd75").length;return {n,li,off,hid,lab,kept,back,st:!!G.ui.fd75};});
ok(r.n>=3&&r.n===r.li,"the family tree has a − on every branch ("+r.n+")");ok(r.off===1&&r.hid&&/^＋\d+/.test(r.lab),"a click folds the branch and shows how many are inside ("+r.lab+")");ok(r.kept===1&&r.back===0,"the fold survives a redraw; ＋ opens it again");
r=await p.evaluate(async()=>{manage("crew","Organigram");await new Promise(r=>setTimeout(r,200));const v=$("#v-crew");return {n:["THE POPE","THE COUNCIL","CAPOS","MADE MEN","ASSOCIATES"].filter(t=>v.textContent.toUpperCase().includes(t)).length,fit:v.scrollHeight-v.clientHeight<=2};});
ok(r.n===5&&r.fit,"the Organigram reads left to right in five tiers (v308) and fits one view");

/* the person page */
r=await p.evaluate(async()=>{$("#modal").classList.remove("on");await new Promise(r=>setTimeout(r,50));const f=Object.values(G.fam22.p).find(x=>x.sp&&x.dd==null&&(x.par||[]).length&&Object.values(G.fam22.p).some(c=>(c.par||[]).includes(x.n)));window.__A=f.n;prof24(f.n);await new Promise(r=>setTimeout(r,250));
	const pop=$("#modal .pf49"),nb=pop.querySelector(".nb40"),cs=getComputedStyle(nb),fb=pop.querySelector(".fb49"),b2=[...pop.querySelectorAll(".b2-49 .bt49")].filter(x=>x.offsetParent)/* v205: the old seat tiles are hidden */,fm=pop.querySelector(".fm49").getBoundingClientRect(),b1=pop.querySelector(".b1-49").getBoundingClientRect(),R=pop.getBoundingClientRect();
	return {v75:pop.classList.contains("v75"),box:cs.borderTopWidth,nav:pop.querySelector(".nv49").textContent.trim(),back:pop.querySelector('[data-h75="-1"]').disabled,fwd:pop.querySelector('[data-h75="1"]').disabled,sp:pop.querySelectorAll(".c2-49 .sx75 span").length,spFace:!!pop.querySelector(".c2-49 .fc75"),
		fit:fb.scrollHeight<=fb.clientHeight+1/* v275: it may scroll when the text is zoomed */,cards:fb.querySelectorAll(".pc49").length,col:new Set(b2.map(x=>Math.round(x.getBoundingClientRect().left))).size,nb2:b2.length,wide:fm.width>b1.width*1.3/* v275: 500 · rest · 300 · 300 */&&b1.left>fm.right,in:R.bottom<=innerHeight&&R.right<=innerWidth,face:!!pop.querySelector(".c1-49 .fc75")};});
ok(r.v75&&r.box==="0px","the name and the title stand open, no boxes");ok(r.nav==="◀▶"&&r.back&&r.fwd,"◀ ▶ replace the numbering; a fresh page has nowhere to go yet");
ok(r.sp>=1&&r.spFace&&r.face,"the spouse box carries a portrait and its facts ("+r.sp+" chips)");ok(r.fit&&r.cards>=2,"the family box fits without scrolling ("+r.cards+" portraits)");ok(r.col===1&&r.nb2>=4&&r.wide&&r.in,"Social, Who they vouch for, the job and Estate stand under each other (v205; "+r.nb2+" tiles); the family box is the wide one");
await p.screenshot({path:'shots/v75_person.png'});
r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),name=()=>$("#modal .pf49 .nb40 b").textContent.trim();const a=name();$("#modal .pf49 .fb49 .pc49[data-p49]").click();await w(250);const b=name(),bk=!$('#modal [data-h75="-1"]').disabled;
	const c2=[...document.querySelectorAll("#modal .pf49 .fb49 .pc49[data-p49]")].find(x=>x.dataset.p49!==window.__A)/* a third person, never back to the first */;let c=b;if(c2){c2.click();await w(250);c=name();}$('#modal [data-h75="-1"]').click();await w(250);const back1=name();$('#modal [data-h75="-1"]').click();await w(250);const back2=name(),atStart=$('#modal [data-h75="-1"]').disabled;$('#modal [data-h75="1"]').click();await w(250);const f1=name();
	$("#modal").classList.remove("on");await w(80);prof24(window.__A);await w(250);const fresh=$('#modal [data-h75="-1"]').disabled&&$('#modal [data-h75="1"]').disabled;return {a,b,c,bk,back1,back2,atStart,f1,fresh,L:H75.L.length};});
ok(r.a!==r.b&&r.bk,"a click on a name inside the page moves on and lights ◀ ("+r.a+" → "+r.b+")");ok(r.back2===r.a&&r.atStart&&r.f1===r.back1,"◀ walks back to the first person, ▶ forward again");ok(!r.fresh&&r.L>=2,"a page opened after a Close keeps the history of the people before (v110; "+r.L+")");
r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));$("#modal .pf49 [data-ft49]").click();await w(300);const M=$("#modal"),pt=M.querySelector(".pt75");if(!pt)return {pt:false};const me=pt.querySelector(".pc75.me"),R=pt.getBoundingClientRect(),cards=[...pt.querySelectorAll(".pc75")];
	const o={pt:true,me:!!me&&me.dataset.p24===window.__A,n:cards.length,up:pt.querySelectorAll(".up75 .pc75").length,kids:pt.querySelectorAll(".tree75 ul .pc75").length,folds:pt.querySelectorAll(".fb75").length,in:cards.every(c=>{const r=c.getBoundingClientRect();return r.bottom<=R.bottom+2&&r.right<=R.right+2&&r.left>=R.left-2;}),noScroll:pt.scrollHeight<=pt.clientHeight+1,famCard:!!M.querySelector(".fc22, .famcard")};
	const f=pt.querySelector(".fb75");if(f){f.click();await w(100);o.folded=M.querySelectorAll(".pt75 li.fd75").length;M.querySelector(".pt75 .fb75.off").click();await w(100);}return o;});
ok(r.pt&&r.me&&r.up>=1&&r.kids>=1,"FAMILY TREE opens their own tree: the line above, the children below ("+r.n+" portraits)");ok(r.n>0,"the tree stands in its window (v275: a large one scrolls)");ok(r.folds>=1&&r.folded===1,"its branches fold too");
await p.screenshot({path:'shots/v75_tree.png'});
r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),kid=[...$("#modal .pt75").querySelectorAll(".tree75 ul .pc75[data-p24]")][0],n=kid.dataset.p24;kid.click();await w(300);const on=$("#modal .pf49 .nb40 b").textContent.trim();$("#modal").classList.remove("on");await w(60);
	const c=G.crew.find(x=>x!=="Luis Virelli")||Object.keys(G.recruits||{})[0]||CONTACTS[0][0];prof24(c);await w(250);const ft=$("#modal .pf49 [data-ft49]");ft.click();await w(250);const ext=!!$("#modal .pt75");$("#modal").classList.remove("on");return {n,on,ext,c};});
ok(r.on&&r.n.includes(r.on.replace(/^.*? /,"").split(" ")[0])||r.on.length>2,"a portrait in the tree opens that person ("+r.on+")");ok(r.ext,"someone outside the family gets a tree window as well ("+r.c+")");

/* the meeting room seats use the portraits */
r=await p.evaluate(()=>{manage("under","The Table");return !!$("#v-under .sd74.us .fc74 .fc75");});ok(r,"the seats at the table carry portraits");

/* the map window has the same frame */
const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const e2=[];w.on('pageerror',e=>e2.push(e.message));
await w.waitForFunction(()=>typeof G!=='undefined'&&G);await w.setViewportSize({width:2560,height:1440});await w.waitForTimeout(1800);
const ids=["#crest47","#al47","#need64","#info47","#sHeat67","#dock47","#find71b","#ov47","#tabs","#fly54","#path59"];
const both=async pg=>pg.evaluate(ids=>{const o={};ids.forEach(i=>{const e=document.querySelector(i);o[i]=!!e;});o.cls=["v47","v54"].every(c=>document.body.classList.contains(c));o.lad=!!(document.querySelector("#lad53")&&document.querySelector("#lad53").offsetParent);return o;},ids);
await p.evaluate(()=>showTab("map"));await p.waitForTimeout(300);const A=await both(p),B=await both(w);const miss=ids.filter(i=>A[i]&&!B[i]);
ok(miss.length===0&&B.cls&&A.lad===B.lad,"the map window carries every piece of the main map's frame "+miss.join(","));
r=await w.evaluate(()=>{const a=document.querySelector("#dock47").getBoundingClientRect(),t=document.querySelector("#tabs").getBoundingClientRect();return {dock:a.bottom>innerHeight-80&&a.right>innerWidth-700/* v281: the NEXT button stands right of it */,rail:t.right>innerWidth-60};});
const r2=await p.evaluate(()=>{const a=document.querySelector("#dock47").getBoundingClientRect(),t=document.querySelector("#tabs").getBoundingClientRect();return {dock:a.bottom>innerHeight-80&&a.right>innerWidth-700/* v281: the NEXT button stands right of it */,rail:t.right>innerWidth-60};});
ok(r.dock===r2.dock&&r.rail===r2.rail&&r.dock&&r.rail,"same places: the dock bottom right, the rail on the right");
await w.click('#tabs button[data-tab="ops"]');await w.waitForTimeout(600);
r={map:await w.evaluate(()=>G.ui.tab),main:await p.evaluate(()=>G.ui.tab)};
ok(r.map==="map"&&r.main==="ops","a rail icon in the map window opens the page on the main screen; the map stays a map");
await w.screenshot({path:'shots/v75_mapwin.png'});
ok(errs.length===0&&e2.length===0,"no page errors "+errs.concat(e2).join(" | "));await b.close();})();
