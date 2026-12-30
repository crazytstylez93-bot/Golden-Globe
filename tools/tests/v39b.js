/* v39b: the building file — one clean popup for every building: five clickable stats, the ID card, rows of boxes per type, the weekly
   inventory, type colours and movement, the old file one click away, the map window. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};if(typeof showFeast35!=='undefined')showFeast35=function(){};
	G.cash+=80e6;G.dirty+=20e6;G.stash.coke=(G.stash.coke||0)+60;G.stash.meth=(G.stash.meth||0)+30;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. one building of each type */
r=await p.evaluate(()=>{const want={trap:["watts","sla","compton"],safe:["sla","watts","ingle"],wh:["ela","sla","carson","compton"],lab:["mx_sinaloa","mx_michoacan","ca_fr","ca_sb"],farm:["mx_sinaloa","mx_michoacan","co_antioquia"]},out={};
	want.farm=want.farm.concat(REGIONS.map(x=>x.id));want.lab=want.lab.concat(REGIONS.map(x=>x.id));
	Object.entries(want).forEach(([k,places])=>{for(const S of SPECS.filter(s=>s.k===k)){for(const pl of places){const d=findPlace(pl);if(!d)continue;let f=[0];try{f=specFits(S,d);}catch(e){}if(!f[0])continue;const n=G.own.length;try{buyBuilding(S.id,pl);}catch(e){}if(G.own.length>n){const o=G.own[G.own.length-1];o.ready=0;out[k]=o.id;break;}}if(out[k])break;}});
	if(!out.farm){const o={id:"own"+(G.oseq=(G.oseq||0)+1),spec:"farmS",k:"farm",grp:"catt",dist:"mx_sinaloa",x:0,y:0,ic:"🌾",pw:3,name:"Small hidden plantation — Sierra of Sinaloa",day:Math.floor(G.t),cost:1300000,ready:0};G.own.push(o);out.farm=o.id;}
	const tr=G.own.find(o=>o.id===out.trap);if(tr){try{buy38(tr.id,"walls");}catch(e){}}if(G.v38)G.v38.seq++;SC37=null;for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");return out;});
console.log(JSON.stringify(r));const ids=r;ok(["trap","safe","wh","lab","farm"].every(k=>ids[k]),"a trap house, safe house, warehouse, lab and farm");
/* 2. each file */
for(const k of ["trap","safe","wh","lab","farm"]){if(!ids[k])continue;
	r=await p.evaluate(id=>{openLocation(id);const pop=$("#modal .bf39b");if(!pop)return {none:1};const cs=getComputedStyle(pop);
		return {cls:pop.className,col:cs.getPropertyValue("--bf").trim(),stats:$$("#modal [data-bs39b]").length,id:$$("#modal .idr39b").length,rows:$$("#modal .bxr39b .bxl39b").map(x=>x.textContent.trim()),add:$$("#modal .bx39b.add").length,inv:!!$("#modal .bfv39b"),wk:/^(trap|safe)$/.test(G.own.find(x=>x.id===id).k)?!$("#modal .wk39b"):/Week of/.test($("#modal .wk39b").textContent),ii:!!$("#modal .bfk39b .ii,#modal .bfk39b [data-tip],#modal .bfk39b i"),w:pop.offsetWidth};},ids[k]);
	console.log(k,JSON.stringify(r));ok(!r.none&&r.stats===5&&r.id>=7&&r.inv&&r.wk,k+": five stats, the ID card, the inventory (a week for a warehouse, lab and farm; today for a trap or safe house, v332)");ok(r.rows.length>=2&&r.add>=1,k+": rows "+(r.rows||[]).join(" · "));
	await p.waitForTimeout(700);await p.screenshot({path:'shots/v39b_'+k+'.png'});}
r=await p.evaluate(ids=>{const col={};["trap","safe","wh","lab","farm"].forEach(k=>{openLocation(ids[k]);col[k]=getComputedStyle($("#modal .bf39b")).getPropertyValue("--bf").trim();});return col;},ids);ok(new Set(Object.values(r)).size===5,"five colours: "+Object.values(r).join(" "));
r=await p.evaluate(ids=>{const want={trap:["Crews","Bagging crew","Drivers"],safe:["Guests","Hidden"],wh:["Parking","Links"],lab:["Chemists","Production"],farm:["Pickers","Fields"]},bad=[];Object.entries(want).forEach(([k,L])=>{openLocation(ids[k]);const t=$$("#modal .bxl39b").map(x=>x.textContent);L.forEach(n=>{if(!t.some(x=>x.includes(n)))bad.push(k+":"+n);});});return bad;},ids);ok(!r.length,"each type has its own rows "+r.join(","));
/* 3. stats are clickable with a popup of + / − */
r=await p.evaluate(id=>{openLocation(id);const out={};["monthly","value","level","crew","space"].forEach(k=>{$(`#modal [data-bs39b="${k}"]`).click();const po=$("#bpo39b");out[k]=po.classList.contains("on")?po.querySelectorAll(".idr39b").length:-1;});$("#modal [data-bs39b=space]").click();const closed=!$("#bpo39b").classList.contains("on");return {out,closed};},ids.trap);
console.log(JSON.stringify(r));ok(Object.values(r.out).every(n=>n>=1)&&r.closed,"each stat opens its popup (and closes again)");
await p.evaluate(id=>{openLocation(id);$('#modal [data-bs39b="monthly"]').click();},ids.trap);await p.waitForTimeout(300);await p.screenshot({path:'shots/v39b_popup.png'});
/* 4. boxes and ➕ do things */
r=await p.evaluate(id=>{openLocation(id);const u=$('#modal [data-ba39b^="up|"]');u.click();const up=!!$("#modal .up38m,#modal [data-ub38]");$("#modal").classList.remove("on");
	openLocation(id);const c=$('#modal [data-ba39b^="crew|"]');let crew=null;if(c){c.click();crew=$("#modal").textContent.slice(0,60);}$("#modal").classList.remove("on");
	openLocation(id);const full=!$('#modal [data-ba39b^="full|"]');$("#modal").classList.remove("on");return {up,crew,full};},ids.trap);
console.log(JSON.stringify(r));ok(r.up,"⬆ opens the upgrade window");ok(r.crew!==null,"➕ New crew opens the crew window");ok(r.full,"no 📜 Full file (v105: the owner removed it)");
await p.evaluate(id=>{openLocation(id);$('#modal [data-ba39b^="up|"]').click();$("#alClose").click();},ids.trap);await p.waitForTimeout(200);
r=await p.evaluate(()=>({back:!!$("#modal .bf39b")&&$("#modal").classList.contains("on")}));ok(r.back,"closing the upgrade window brings the file back (stack)");
/* 5. the week: the inventory refreshes */
r=await p.evaluate(id=>{const o=G.own.find(x=>x.id===id),w0=inv39b(o).w;for(let i=0;i<8;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");openLocation(id);return {w0,w1:inv39b(o).w,flip:$("#modal .wk39b").classList.contains("flip")};},ids.wh);ok(r.w1>r.w0&&r.flip,"a new week: the inventory is refreshed and the stamp flips");
/* 6. other places open it too: data-oid, the Estate page, an old-style building (front) */
r=await p.evaluate(()=>{let pz=G.own.find(o=>o.k==="front");if(!pz){buyBuilding("piz","sla");pz=G.own.find(o=>o.k==="front");}openLocation(pz.id);const a=!!$("#modal .bf39b.k-front");$("#modal").classList.remove("on");
	G.ui.sub.ops="Estate";G.ui.sec26=G.ui.sec26||{};showTab("ops");renderPage("ops");const x=$("#v-ops [data-oid]");if(x)x.click();return {a,b:!!$("#modal .bf39b")};});ok(r.a&&r.b,"fronts too, and from a 📍 link on a page");
/* 7. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(2000);
r=await mw.evaluate(id=>{try{openLocation(id);}catch(e){return {e:e.message};}return {pop:!!$("#modal .bf39b"),cmd:typeof CMDS.act39b};},ids.lab);ok(r.pop&&r.cmd==="function","the map window shows the same file ("+JSON.stringify(r)+")");
ok(!errs.length,errs.length?"page errors: "+errs.slice(0,5).join(" | "):"no page errors");
await b.close();})();
