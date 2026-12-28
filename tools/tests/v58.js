/* v58: the owner's minor fixes after the ChatGPT update — summary boxes like The Flow (Estate, Farms, Labs, Research), the Map icon's level ladder,
   names in reports clickable (mission alert, reward receipt, the Log). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. boxes (since v198 and v268 a page without a building of its kind shows its picture: own one of each) */
await p.evaluate(()=>{["trap","safe","lab"].forEach((k,i)=>{const S=SPECS.find(s=>s.k===k);G.own.push({id:"t58"+i,k,spec:S.id,name:S.n||k,dist:"sla",ready:0});});});
for(const [sub,sec] of [["Estate","Estate"],["Estate","Trap Houses"],["Estate","Safe Houses"],["Labs","Labs"],["Labs","Research"]]){
	r=await p.evaluate(([sub,sec])=>{G.ui.sub.ops=sub;G.ui.sec26=G.ui.sec26||{};G.ui.sec26["ops|"+sub]=sec;showTab("ops");renderPage("ops");const v=$("#v-ops");
		const s=v.querySelector(".v9sum.b58"),fl=s&&s.getBoundingClientRect();return {old:v.querySelectorAll(".lcestat").length,cards:s?s.querySelectorAll(".card").length:0,w:fl?Math.round(fl.width):0,np:!!(s&&s.closest(".np77")),tip:s?!!s.querySelector(".card[data-tip]"):false,side:document.documentElement.scrollWidth>innerWidth};},[sub,sec]);
	ok(!r.old&&r.cards>=3&&r.np&&!r.side,`${sub} › ${sec}: ${r.cards} wide cards behind 📊 NUMBERS (v77), no small boxes left, hover text ${r.tip}`);
	await p.screenshot({path:`shots/v58_${sec.replace(/ /g,"_")}.png`,clip:{x:0,y:0,width:2560,height:700}});}
/* the same look as The Flow */
r=await p.evaluate(()=>{G.ui.sub.ops="The Flow";showTab("ops");renderPage("ops");const a=$("#v-ops .v9sum .card");const cs=getComputedStyle(a);const A={pad:cs.padding,bg:cs.backgroundColor,bd:cs.borderTopColor};
	G.ui.sub.ops="Estate";G.ui.sec26["ops|Estate"]="Estate";renderPage("ops");const b=$("#v-ops .v9sum.b58 .card"),cb=getComputedStyle(b);return [A,{pad:cb.padding,bg:cb.backgroundColor,bd:cb.borderTopColor}];});
ok(JSON.stringify(r[0])===JSON.stringify(r[1]),"Estate's cards look like The Flow's "+JSON.stringify(r));
/* 2. map ladder */
await p.mouse.move(1200,700);await p.waitForTimeout(300);let bb=await p.evaluate(()=>{const r=$('#tabs button[data-tab="map"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};});
/* v79: no hover menu on the Map icon; a click on it while the map is open shows the ladder */
await p.mouse.move(bb.x,bb.y,{steps:3});await p.waitForTimeout(350);ok(await p.evaluate(()=>!$("#fly54").classList.contains("on")),"hovering the Map icon opens no menu (v79)");
await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(400);await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(300);r=await p.evaluate(()=>[...$$("#fly54.on [data-g54]")].map(x=>x.textContent.trim()));
ok(r.length===6&&/World/.test(r[0])&&/District/.test(r[5]),"the Map icon gives the level ladder: "+r.join(" · "));
const lb=await p.evaluate(()=>{const r=$('#fly54 [data-g54="lv:4"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};});
await p.mouse.move(bb.x-40,bb.y,{steps:3});await p.mouse.move(lb.x,lb.y,{steps:5});await p.mouse.click(lb.x,lb.y);await p.waitForTimeout(900);
r=await p.evaluate(()=>({tab:G.ui.tab,lvl:G.ui.level}));ok(r.tab==="map"&&r.lvl==="city","City opens the map on LA "+JSON.stringify(r));
/* 3. names in reports */
r=await p.evaluate(()=>{const got=[RW27.recruit("street",2)||RW27.recruit("hood",2)||"",RW27.hostage(Object.keys(FAC).find(f=>FAC[f].kind==="gang"&&W.people.some(x=>x.fac===f)))].filter(Boolean);
	alert({ic:"🎁",imp:1,cat:"ops",title:"Mission done: test",lines:got});const a=G.alerts[G.alerts.length-1];openAlert(a.id);const L=[...$$("#modal .alpop .lines u.lk58")].map(u=>u.dataset.p24);
	pop37("🎁","MISSION COMPLETE","test",`<ul>${got.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`);const R=[...$$("#modal .pk37 u.lk58")].map(u=>u.dataset.p24);$("#modal").classList.remove("on");
	return {got,L,R};});
console.log(JSON.stringify(r));ok(r.L.length>=2&&r.R.length>=2,"the names in a mission report and its receipt are links ("+r.L.length+" / "+r.R.length+")");
await p.evaluate(n=>{const u=document.createElement("u");},r.L[0]);
r=await p.evaluate(n=>{alert({ic:"🎁",cat:"ops",title:"x",lines:["with "+n]});openAlert(G.alerts[G.alerts.length-1].id);$("#modal .alpop u.lk58").click();return {pf:!!$("#modal .pop.pf40, #modal .pg49, #modal .pop")&&$("#modal").textContent.includes(n.split(" ").slice(-1)[0])};},r.L[0]);
ok(r.pf,"a click on the name opens the person page");await p.screenshot({path:'shots/v58_person.png'});
r=await p.evaluate(()=>{$("#modal").classList.remove("on");document.querySelector("#logpanel")&&renderLog();return $$("#logbody u.lk58").length;});ok(r>=1,"the Log links names too ("+r+")");
/* a month */
await p.evaluate(()=>{for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");});
ok(!errs.length,"no page errors "+errs.slice(0,5).join(" | "));await b.close();})();
