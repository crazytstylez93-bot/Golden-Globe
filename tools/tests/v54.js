/* v54: the rail's hover menus (every tab: its sub-tabs only; the map: the level ladder), the zoom buttons gone, go straight to the page; the icon still opens the page;
   drag pans the zoomed world / continent / country map and a drag is not a click; the map window; no errors. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}});
await p.waitForTimeout(300);const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const box=async s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left,r:r.right,t:r.top,b:r.bottom,x:r.left+r.width/2,y:r.top+r.height/2};},s);
ok(await p.evaluate(()=>!!$("#fly54")&&getComputedStyle($("#lad53")).display==="none"),"the hover menu is ready; the ladder left the map");
ok(await p.evaluate(()=>{const z=$("#zoomctl");return !z||getComputedStyle(z).display==="none";}),"the zoom buttons (+ - home) are gone");
/* 1. every tab icon */
const tabs=await p.evaluate(()=>[...$$("#tabs button[data-tab]")].filter(b=>b.offsetParent).map(b=>b.dataset.tab));let bad=[],cnt=0;
for(const t of tabs){const bb=await box(`#tabs button[data-tab="${t}"]`);await p.mouse.move(bb.x,bb.y);await p.waitForTimeout(220);
	r=await p.evaluate(()=>{const F=$("#fly54"),on=F.classList.contains("on"),fr=F.getBoundingClientRect();return {on,n:F.querySelectorAll("[data-g54]").length,r:fr.right,t:fr.top,b:fr.bottom};});
	if(r.on){cnt++;if(!(r.r<=bb.l)||r.t<0||r.b>1440)bad.push(t);}await p.mouse.move(1200,700);await p.waitForTimeout(300);}
/* v79: the Map icon has no hover menu (and Menu never had one) */ok(cnt>=tabs.length-2,"hovering a tab icon opens its menu ("+cnt+" of "+tabs.length+" tabs)");ok(!bad.length,"the menu sits left of the icon, on screen "+bad.join(","));
await p.screenshot({path:'shots/v54_none.png',clip:{x:1900,y:0,width:660,height:1440}});
/* 2. a sub-tab straight from the menu (sub-tabs only, no sections) */
let bb=await box('#tabs button[data-tab="ops"]');await p.mouse.move(bb.x,bb.y);await p.waitForTimeout(250);await p.screenshot({path:'shots/v54_ops.png',clip:{x:1700,y:0,width:860,height:1440}});
ok(await p.evaluate(()=>!$$("#fly54 .ks54").length&&$$("#fly54 [data-g54]").length===SUBS.ops.length),"the menu lists the sub-tabs only");
const g=await p.evaluate(()=>{const L=[...$$("#fly54 [data-g54]")];return (L.find(x=>/Estate/.test(x.textContent))||L[L.length-1]).dataset.g54;});
const gb=await box(`#fly54 [data-g54="${g}"]`);await p.mouse.move(bb.x-60,bb.y,{steps:4});await p.mouse.move(gb.x,gb.y,{steps:6});await p.waitForTimeout(120);
r=await p.evaluate(()=>!!$("#fly54.on"));ok(r,"the menu stays open on the way to it");
await p.mouse.click(gb.x,gb.y);await p.waitForTimeout(400);
r=await p.evaluate(g=>({tab:G.ui.tab,s:g.slice(2),c:cur54("ops"),gone:!$("#fly54").classList.contains("on")}),g);
console.log(JSON.stringify(r));ok(r.tab==="ops"&&r.c.sub===r.s,"a click on "+g+" opens that sub-tab straight away");ok(r.gone,"and closes the menu");
/* sub-tab rows for every tab */
r=await p.evaluate(()=>{const out=[];[...$$("#tabs button[data-tab]")].filter(b=>b.offsetParent).map(b=>b.dataset.tab).filter(t=>t!=="map").forEach(t=>{items54(t).forEach(it=>{go54(t,it.g);/* v358: CASES is a door of its own to pages of Finances */const q=t==="cases"?"fin":t,c=cur54(q);if(G.ui.tab!==q||(c.sub!==it.l&&c.sec!==it.l)||it.kids)out.push(t+"|"+it.l);});});return out;});
ok(!r.length,"every sub-tab in every menu opens its own page "+r.slice(0,6).join(", "));
/* the icon itself still opens the page */
bb=await box('#tabs button[data-tab="fin"]');await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(300);ok(await p.evaluate(()=>G.ui.tab==="fin"),"a click on the icon opens the page");
/* 3. the map menu: the levels */
/* v79: hovering the Map icon shows nothing; a click on it while the map is open shows the ladder */
await p.mouse.move(1200,700);await p.waitForTimeout(300);bb=await box('#tabs button[data-tab="map"]');await p.mouse.move(bb.x,bb.y);await p.waitForTimeout(350);
ok(await p.evaluate(()=>!$("#fly54").classList.contains("on")),"hovering the Map icon opens no menu (v79)");
await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(400);await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(300);
r=await p.evaluate(()=>[...$$("#fly54.on [data-g54]")].map(x=>x.textContent.trim()));ok(r.length===6&&/World/.test(r[0])&&/District/.test(r[5]),"the map menu is the level ladder: "+r.join(" · "));
await p.screenshot({path:'shots/v54_map.png',clip:{x:1700,y:0,width:860,height:900}});
const lb=await box('#fly54 [data-g54="lv:4"]');await p.mouse.move(bb.x-60,bb.y,{steps:3});await p.mouse.move(lb.x,lb.y,{steps:5});await p.mouse.click(lb.x,lb.y);await p.waitForTimeout(900);
r=await p.evaluate(()=>({tab:G.ui.tab,lvl:G.ui.level}));ok(r.tab==="map"&&r.lvl==="city","City in the menu opens the map on LA "+JSON.stringify(r));
await p.evaluate(()=>go23("world"));await p.waitForTimeout(700);
/* 4. drag to pan the zoomed world */
const us=await p.evaluate(()=>{const r=$("#map2").getBoundingClientRect();return [r.left+r.width*.55,r.top+r.height*.5];});
await p.mouse.move(us[0],us[1]);for(let i=0;i<3;i++){await p.mouse.wheel(0,-100);await p.waitForTimeout(250);}
const lv0=await p.evaluate(()=>G.ui.level);const v0=await p.evaluate(()=>({...Z53.cur,z:z53()}));
await p.mouse.move(us[0],us[1]);await p.mouse.down();await p.mouse.move(us[0]+300,us[1]+120,{steps:12});await p.mouse.up();await p.waitForTimeout(300);
const v1=await p.evaluate(()=>({...Z53.cur,z:z53(),lvl:G.ui.level,dp:G.ui.dp47}));console.log(JSON.stringify({v0,v1}));
ok(v0.z>1.05&&v1.x<v0.x-1&&v1.y<v0.y-1,"drag moves the zoomed world map ("+lv0+", x "+v0.x.toFixed(0)+" → "+v1.x.toFixed(0)+")");ok(Math.abs(v1.z-v0.z)<.01&&v1.lvl===lv0,"the zoom and level stay, the drag is not a click");
await p.screenshot({path:'shots/v54_drag.png'});
/* a continent: drag there too */
await p.evaluate(()=>go23("cont:na"));await p.waitForTimeout(800);const c0=await p.evaluate(()=>{const r=$("#map2").getBoundingClientRect();return [r.left+r.width*.5,r.top+r.height*.55];});
await p.mouse.move(c0[0],c0[1]);for(let i=0;i<3;i++){await p.mouse.wheel(0,-100);await p.waitForTimeout(250);}const w0=await p.evaluate(()=>({...Z53.cur,lvl:G.ui.level}));
await p.mouse.down();await p.mouse.move(c0[0]-250,c0[1]-100,{steps:10});await p.mouse.up();await p.waitForTimeout(300);const w1=await p.evaluate(()=>({...Z53.cur,lvl:G.ui.level}));
ok(w1.lvl===w0.lvl&&(Math.abs(w1.x-w0.x)>1||Math.abs(w1.y-w0.y)>1),"drag moves a zoomed "+w0.lvl+" map too");
/* a plain click still works (opens the panel) */
r=await p.evaluate(()=>{G.ui.dp47=0;fold47();return 1;});
/* 5. the map window: no menu there, drag works */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(2500);
r=await mw.evaluate(()=>({fly:!!document.querySelector("#fly54"),d:!!(document.querySelector("#map2")||{}).dataset&&document.querySelector("#map2").dataset.d54})).catch(e=>({e:e.message}));
ok(!merr.length&&r.fly&&r.d,"the map window: drag ready, the same rail menu (golden rule 13) "+JSON.stringify(r));await mw.close();
ok(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,5).join(" | "):""));await b.close();})();
