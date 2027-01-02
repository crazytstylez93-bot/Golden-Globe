/* v74: Operations order (Business · The Flow · Estate · Farms & Labs · Stock), Production and Stash gone (old names land on Cargo),
   the cargo chart (columns, lines with product and kilos, hover, click, ＋ boxes, one view), the meeting room (The Table · Kingpins · Motor Clubs:
   list, seats across the table, actions, the title opens the organisation file), an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e7;G.dirty+=2e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

r=await p.evaluate(()=>{const secs=[].concat(...MERGE26.ops.map(m=>m[1])),land={};["Production","Stash & Inventory","Stash","Cargo"].forEach(s=>{manage("ops",s);land[s]=G.ui.sub.ops+"/"+G.ui.sec26["ops|Stock"];});
	return {subs:SUBS.ops.join(" · "),gone:!secs.includes("Production")&&!secs.includes("Stash & Inventory"),stock:MERGE26.ops.find(m=>m[0]==="Stock")[1].join(","),land,tut:!!TUTOR["ops|Cargo"],tiles:$("#v-ops").textContent.includes("Production")};});
ok(r.subs==="Business · Entertainment Business · The Flow · Estate · Farms & Labs · Stock","Operations: "+r.subs);ok(r.gone&&r.stock==="Cargo,Warehouses,Ports & Landings"/* v174 */&&!r.tiles,"Production and Stash are gone; Stock = "+r.stock);
ok(Object.values(r.land).every(v=>v==="Stock/Cargo")&&r.tut,"the old names land on Cargo, which has its ⓘ");

/* an empty chart: ＋ boxes */
r=await p.evaluate(()=>{manage("ops","Cargo");const v=$("#v-ops"),g=v.querySelector(".cg74");const add=[...g.querySelectorAll(".nd74.add")];const n=add.length;add[0].click();return {cols:g.querySelectorAll(".cl74").length,n,went:G.ui.sub.ops+"/"+sec69("ops")};});
ok(r.cols===5&&r.n>=2,"five columns; an empty one shows a ＋ box ("+r.n+")");ok(r.went==="Farms & Labs/Farms","the ＋ box leads to the page that buys it ("+r.went+")");

/* a chain: farms, labs, warehouses, trap houses, crews */
r=await p.evaluate(()=>{const D=DISTRICTS.filter(d=>GEO.dist[d.id]);["lab","wh","trap"].forEach(k=>{let n=0;SPECS.filter(s=>s.k===k).forEach(S=>{if(n>=2)return;for(const d of D){try{if(specFits(S,d)[0]&&specCost(S,d)!=null&&freeSlots(d,S.k)){const b=G.own.length;buyBuilding(S.id,d.id);if(G.own.length>b){n++;break;}}}catch(e){}}});});
	const S=SPECS.filter(s=>s.k==="farm"),L=G.own.find(x=>x.k==="lab");[0,1,2].forEach(i=>G.own.push(Object.assign({},L,{id:"ownF"+i,k:"farm",spec:S[i%S.length].id,ic:"🌿",name:S[i%S.length].n+" — Valle "+(i+1),to:null})));
	G.own.forEach(x=>x.ready=0);$("#modal").classList.remove("on");const f=G.own.filter(x=>x.k==="farm"),l=G.own.filter(x=>x.k==="lab"),w=G.own.filter(x=>x.k==="wh"),t=G.own.filter(x=>x.k==="trap");
	v10Link(f[0].id,l[0].id);v10Link(f[1].id,w[0].id);v10Link(l[0].id,w[0].id);v10Link(w[0].id,t[0].id);G.stash.coke=40;G.stash.meth=12;
	const hs=houses25();window.__nw=needWk25;needWk25=c=>c.kg!=null?c.kg:window.__nw(c);[0,1,2,3].forEach(i=>G.sc24.crews.push({id:"cx"+i,trap:hs[i%hs.length].id,prod:i%2?"meth":"coke",kg:3+i,dist:hs[0].dist,m:[]}));
	const C=cargo74();return {cols:C.cols.map(c=>c.length),E:C.E.length,loose:C.loose,f0:C.E.find(e=>e.a===f[0].id),wh:C.N[w[0].id].flow,fy:C.N[f[0].id].kg+C.N[f[1].id].kg*0,in:C.E.filter(e=>e.b===w[0].id).reduce((a,e)=>a+e.kg,0)};});
ok(r.cols[0]===3&&r.cols[1]===2&&r.cols[2]===3&&r.cols[3]>=2&&r.cols[4]===4,"farms, labs, warehouses + the LA stash, houses and one box per team (v386) ("+r.cols.join("/")+")");
ok(r.E>=8&&r.f0&&r.f0.p==="qp"&&r.f0.kg>0,"a line carries its product and its kilos ("+r.E+" lines)");ok(r.loose>=1,"a farm with no route is a loose end ("+r.loose+")");ok(Math.abs(r.wh-r.in)<.01&&r.wh>0,"a warehouse passes on what comes in ("+r.wh+" kg)");
await p.evaluate(()=>manage("ops","Cargo"));await p.waitForTimeout(250);
r=await p.evaluate(()=>{const v=$("#v-ops"),g=v.querySelector(".cg74"),R=g.getBoundingClientRect();const lab=[...g.querySelectorAll(".el74")],nodes=[...g.querySelectorAll(".nd74")];
	return {paths:g.querySelectorAll(".ln74 path").length,dots:g.querySelectorAll(".ln74 circle").length,lab:lab.length,inside:lab.concat(nodes).every(e=>{const r=e.getBoundingClientRect();return r.left>=R.left-2&&r.right<=R.right+2&&r.top>=R.top-2&&r.bottom<=R.bottom+2;}),fit:v.scrollHeight-v.clientHeight<=2&&v.scrollWidth<=v.clientWidth+1,loose:g.querySelectorAll(".nd74.loose").length,cards:v.querySelectorAll(".v9sum > *").length,pager:!!g.querySelector(".pg71")};});
ok(r.paths===0&&r.lab===0,"all buildings without a line (v390) ("+r.paths+" / "+r.dots+" / "+r.lab+")");ok(r.inside&&r.fit&&!r.pager,"everything sits inside the chart; the page does not scroll");ok(r.loose>=1&&r.cards<=6,"the loose end is marked red; one row of cards");
await p.screenshot({path:'shots/v74_cargo.png'});
await p.hover('#v-ops .nd74[data-n74="stash"]');
r=await p.evaluate(()=>{const g=$("#v-ops .cg74");return {hov:g.classList.contains("hov"),on:g.querySelectorAll(".nd74.on").length,all:g.querySelectorAll(".nd74").length};});
ok(r.hov&&r.on>=2&&r.on<r.all,"hover a box: only what it is linked to stays lit ("+r.on+" of "+r.all+")");await p.screenshot({path:'shots/v74_cargo_hover.png'});
await p.mouse.move(5,700);
r=await p.evaluate(async()=>{const w=cargo74().cols[2].filter(n=>!n.virt&&n.nl)[0];focus390(w.id);renderPage("ops");await new Promise(r=>setTimeout(r,120));const g=$("#v-ops .tr390"),q=s=>g?g.querySelectorAll(s).length:0,o={p:q(".ln74 path"),l:q(".el74"),d:q(".ln74 circle"),c:q("[data-k390]")};focus390("");renderPage("ops");return o;});
ok(r.p>=2&&r.p===r.c-1&&r.l>=1&&r.d>=1,"a click on a box draws its tree: lines, moving dots and kilo labels ("+r.p+" / "+r.d+" / "+r.l+")");
r=await p.evaluate(async()=>{const id=G.own.find(x=>x.k==="wh").id;$(`#v-ops .nd74[data-n74="${id}"]`).click();await new Promise(r=>setTimeout(r,60));const s=G.ui.cg386.sel===id;$('#v-ops [data-c386="file"]').click();await new Promise(r=>setTimeout(r,60));const on=$("#modal").classList.contains("on");$("#modal").classList.remove("on");$('#v-ops [data-c386="x"]').click();return s&&on;});
ok(r,"a click picks the building, 📂 FILE opens its file (v386)");
r=await p.evaluate(()=>{const L=G.own.find(x=>x.k==="lab");for(let i=0;i<14;i++)G.own.push(Object.assign({},L,{id:"ownL"+i,name:"Lab — Extra "+i,to:null}));manage("ops","Cargo");const g=$("#v-ops .cg74"),v=$("#v-ops");const n=g.querySelectorAll(".cl74")[1].querySelectorAll(".nd74").length,more=!!g.querySelector('[data-g386="1|1"]');G.own=G.own.filter(o=>!/^ownL/.test(o.id));return {n,more,fit:v.scrollHeight-v.clientHeight<=2};});
ok(r.n<=7&&r.more&&r.fit,"sixteen labs: the biggest stay, the rest behind ›, still one view ("+r.n+")");
r=await p.evaluate(()=>{manage("ops","Farms");return [...$("#v-ops").querySelectorAll(".cn73 [data-go71]")].map(b=>b.dataset.go71).join(",");});
ok(/ops\|Cargo/.test(r)&&!/Stash/.test(r),"the product chain's fourth stage opens Cargo");

/* the meeting room */
r=await p.evaluate(async()=>{const R=MERGE26.under.find(m=>m[0]==="Meeting Rooms")[1],out={order:R.slice(0,3).join(" · "),n:{}};for(const k of Object.keys(ROOM74)){manage("under",k);await new Promise(r=>setTimeout(r,160));const v=$("#v-under"),rm=v.querySelector(".rm74");const vis=[...rm.querySelectorAll(".rw74")].filter(x=>x.offsetParent);
	out.n[k]={all:rm.querySelectorAll(".rw74").length,vis:vis.length,kinds:[...new Set(list74(k).map(o=>o.kind))].join("+"),them:rm.querySelectorAll(".sd74.them .se74").length,us:rm.querySelectorAll(".sd74.us .se74").length,acts:rm.querySelectorAll(".ab74 button").length,fit:v.scrollHeight-v.clientHeight<=2&&v.scrollWidth<=v.clientWidth+1,in:vis.every(x=>x.getBoundingClientRect().bottom<=rm.querySelector(".ls74").getBoundingClientRect().bottom+1),tut:!!v.querySelector("h2 .ii.tut"),ic:ICON26[k]};}return out;});
ok(r.order==="The Table · Kingpins · Motor Clubs","Meeting Rooms (v82: Relations before) opens with "+r.order);
ok(r.n["The Table"].kinds==="syn+broker"||r.n["The Table"].kinds==="broker+syn","The Table lists the organised crime ("+r.n["The Table"].all+")");ok(r.n.Kingpins.kinds==="gang"&&r.n.Kingpins.ic==="👑","Kingpins lists the gangs under a crown ("+r.n.Kingpins.all+")");ok(r.n["Motor Clubs"].kinds==="biker"&&r.n["Motor Clubs"].all>=8,"Motor Clubs lists the clubs ("+r.n["Motor Clubs"].all+")");
const bad=Object.keys(r.n).filter(k=>{const x=r.n[k];return !(x.them>=1&&x.them<=4&&x.us>=2&&x.acts>=1&&x.fit&&x.in&&x.tut);});
ok(bad.length===0,"each room: their seats across, ours near, actions on the right, an ⓘ, one view "+JSON.stringify(bad.map(k=>r.n[k])));
r=await p.evaluate(()=>{manage("under","Kingpins");const rm=$("#v-under .rm74"),a=rm.querySelector(".tt74 b").textContent,vis=[...rm.querySelectorAll(".rw74")].filter(x=>x.offsetParent&&!x.classList.contains("on"));vis[1].click();const rm2=$("#v-under .rm74"),b=rm2.querySelector(".tt74 b").textContent;
	/* v78: no pages — every organisation of the room stands in the list */const all=rm2.querySelectorAll(".rw74").length,v2=[...rm2.querySelectorAll(".rw74")].filter(x=>x.offsetParent).length,lp=rm2.querySelector(".lp74"),box=rm2.querySelector(".lr74");return {a,b,all,v2,more:/more/i.test(rm2.innerText),lp:!!(lp&&lp.offsetParent),cut:box.scrollHeight-box.clientHeight};});
ok(r.a!==r.b,"a click in the list seats another organisation ("+r.a+" → "+r.b+")");ok(r.v2>=10&&(r.v2===r.all||r.more)&&!r.lp,"the list stands in its column: "+r.v2+" of "+r.all+", the rest behind + more (rule 31)");
await p.evaluate(()=>{manage("under","Kingpins");});await p.waitForTimeout(150);await p.screenshot({path:'shots/v74_kingpins.png'});
await p.click('#v-under .tt74');await p.waitForTimeout(150);
r=await p.evaluate(()=>{const M=$("#modal"),P=M.querySelector(".pop");const o=M.classList.contains("on")&&!!P&&/org34/.test(P.className),tab=G.ui.tab+"/"+sec69("under");M.classList.remove("on");return {o,tab};});
ok(r.o&&r.tab==="under/Kingpins","the title opens the organisation's file as a popup; the room stays");
r=await p.evaluate(async()=>{manage("under","Kingpins");const id=G.ui.t74.Kingpins.sel,o=org34o(id),b=$('#v-under .ab74 [data-a34^="trib|"]');if(!b)return {skip:1};const d=G.dirty+clean(),r0=relOf(o.fac);b.click();await new Promise(r=>setTimeout(r,60));return {paid:G.dirty+clean()<d,rel:relOf(o.fac)>=r0,still:!!$("#v-under .rm74")};});
ok(r.skip||(r.paid&&r.rel&&r.still),"a tribute paid from the room works and the room redraws");
r=await p.evaluate(async()=>{const O=offers36();let o=O[0];if(!o){for(let i=0;i<40&&!G.v36.off.length;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");o=offers36()[0];}if(!o)return {skip:1};const org=org34o(o.org),k=Object.keys(ROOM74).find(k=>ROOM74[k].kinds.includes(org.kind));G.ui.t74=G.ui.t74||{};G.ui.t74[k]={sel:org.id,pg:0,jump:1};manage("under",k);const b=$("#v-under .ab74 [data-d74]");if(!b)return {no:1,k};b.click();await new Promise(r=>setTimeout(r,60));const on=!!$("#modal .ds36");$("#modal").classList.remove("on");return {on,k};});
ok(r.skip||r.on,"a deal on offer is on the action list and opens its sheet from the room"+(r.k?" ("+r.k+")":""));
await p.evaluate(()=>manage("under","The Table"));await p.screenshot({path:'shots/v74_table.png'});
await p.evaluate(()=>manage("under","Motor Clubs"));await p.screenshot({path:'shots/v74_mc.png'});

r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));s.ui.sub.ops="Stock";s.ui.sec26["ops|Stock"]="Production";delete s.ui.t74;const u=upgrade(s);return u.ui.sec26["ops|Stock"];});
ok(r===undefined,"an old save that stood on Production: since v81 a tab opens on its first sub-tab");r=await p.evaluate(()=>{manage("ops","Production");return G.ui.sub.ops+"/"+G.ui.sec26["ops|Stock"];});ok(r==="Stock/Cargo","the old name Production still opens Stock › Cargo ("+r+")");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
