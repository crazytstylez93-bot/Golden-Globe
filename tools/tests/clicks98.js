// v98 click test: every tab, sub-tab and section tile clicked at a human's speed while the game runs, no ghost layer on any page,
// no empty-box text spilling out, and the main popups open and close. HEAVY=1 builds a big game first. W,H env (2560×1294).
const {chromium}=require('playwright');(async()=>{const W=+(process.env.W||2560),H=+(process.env.H||1294),SP=+(process.env.SP||2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});
p.on('dialog',d=>d.dismiss());const errs=[];p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
let ok=0,fail=0;const T=(c,m)=>{if(c)ok++;else fail++;console.log((c?"OK   ":"FAIL ")+m);};
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
if(process.env.HEAVY)await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};storyDaily=function(){};openMapWindow=function(){};$('#modal').classList.remove('on');
 G.cash+=5e9;G.bank+=5e9;G.dirty+=1e9;G.rep.respect=60;G.rep.fear=40;G.rep.image=40;G.rep.honour=30;G.rep.cred=40;
 const places=[...DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id),...REGIONS.map(r=>r.id)];let n0=G.own.length;
 for(const S of SPECS){for(const d of places){const D=findPlace(d);if(!D)continue;try{if(!specFits(S,D)[0]||!freeSlots(D,S.k))continue;buyBuilding(S.id,d);}catch(e){}if(G.own.length>=n0+300)break;}if(G.own.length>=n0+300)break;}
 G.own.forEach(o=>o.ready=0);for(let i=0;i<200;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}
 G.stash.coke=800;G.stash.meth=500;for(let i=0;i<60;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}});
await p.evaluate(SP=>{storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};G.speed=SP;play();},SP);
const hclick=async(x,y)=>{await p.mouse.move(x,y,{steps:4});await p.waitForTimeout(50);await p.mouse.down();await p.waitForTimeout(110);await p.mouse.up();await p.waitForTimeout(350);};
const pos=sel=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return null;const Q=e.getBoundingClientRect();if(Q.width<2||Q.height<2)return null;const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2];},sel);
const closeM=()=>p.evaluate(()=>{const m=document.querySelector('#modal');if(m.classList.contains('on')){m.classList.remove('on');return 1;}return 0;});
/* what a page must never have: an invisible layer on top, an empty message spilling out of its box */
const audit=where=>p.evaluate(where=>{const out=[];try{const g=ghost98();if(g.length)out.push("ghost layer "+g.slice(0,2).join(","));}catch(e){}
 document.querySelectorAll('.view.page.on .em59a,.view.page.on .nil85,.view.page.on .empty69,.view.page.on .em98').forEach(e=>{if(e.offsetParent&&e.scrollHeight>e.clientHeight+3)out.push("text spills out of "+e.className+" '"+e.textContent.trim().slice(0,30)+"'");});
 return out.map(x=>where+": "+x);},where);
const bad=[],miss=[];
const tabs=await p.evaluate(()=>[...document.querySelectorAll('#tabs button[data-tab]')].filter(b=>b.offsetParent).map(b=>b.dataset.tab));
for(const t of tabs){if(t==="map"||t==="menu")continue;await closeM();const tp=await pos(`#tabs button[data-tab="${t}"]`);if(!tp){miss.push("tab "+t);continue;}await hclick(...tp);
 const now=await p.evaluate(()=>G.ui.tab);if(now!==t){bad.push("tab "+t+" → "+now);continue;}
 const subs=await p.evaluate(()=>SUBS[G.ui.tab]||[]);
 for(const s of subs){await closeM();const xy=await p.evaluate(s=>{const v=document.querySelector('.view.page.on');const nm=(typeof SUBNM103!=="undefined"&&SUBNM103[G.ui.tab+"|"+s])||s;const e=[...v.querySelectorAll('button')].find(b=>b.textContent.trim()===nm&&!b.classList.contains('tl26')&&b.offsetParent);if(!e)return null;const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2];},s);
  if(!xy){miss.push("sub "+t+"|"+s);continue;}await hclick(...xy);const n=await p.evaluate(()=>G.ui.tab+"|"+(G.ui.sub||{})[G.ui.tab]);if(n!==t+"|"+s){bad.push("sub "+t+"|"+s+" → "+n);continue;}
  bad.push(...await audit(t+"|"+s));
  const secs=await p.evaluate(()=>[...document.querySelectorAll('.view.page.on .tl26')].length);
  for(let i=0;i<secs;i++){await closeM();const xy2=await p.evaluate(i=>{const e=document.querySelectorAll('.view.page.on .tl26')[i];if(!e||!e.offsetParent)return null;const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2,e.dataset.sec26||""];},i);if(!xy2)continue;
   await hclick(xy2[0],xy2[1]);const st=await p.evaluate(([t,s])=>(G.ui.sec26||{})[t+"|"+s],[t,s]);
   if(xy2[2]&&st!==xy2[2])bad.push("section "+t+"|"+s+"|"+xy2[2]+" → "+st);else bad.push(...await audit(t+"|"+s+"|"+xy2[2]));}}}
T(!bad.length,"every tab, sub-tab and section clicks, no ghost layer, no spilled text"+(bad.length?" "+JSON.stringify(bad.slice(0,12)):""));
if(miss.length)console.log("     (no button found, skipped: "+miss.slice(0,10).join(" · ")+")");
/* the Menu */
await closeM();const mp=await pos('#opt47')||await pos('#tabs button[data-tab="menu"]');if(mp){await hclick(...mp);T(await p.evaluate(()=>G.ui.tab==="menu"&&/v9[89]|v1\d\d/.test(document.querySelector('#v-menu').innerText)),"the Menu opens and shows v98");
 const nb=await pos('#mNew');if(nb){await hclick(...nb);T(await p.evaluate(()=>!!document.querySelector('#modal.on .ask98')),"New game asks first, in the game");await closeM();}else T(false,"New game is on the Menu");}
/* the front page: a click on it closes it and reaches the sub-tab under it */
await closeM();await p.evaluate(()=>{G.ui.sub.missions="The Path";showTab("missions");});await p.waitForTimeout(300);
await p.evaluate(()=>{paper("A TEST FRONT PAGE","It lies over the bars.");checkPapers();});await p.waitForTimeout(900);
const pp=await p.evaluate(()=>{const n=document.getElementById("paper");if(!n||!n.classList.contains("on"))return null;const P=n.getBoundingClientRect();
 const e=[...document.querySelectorAll('.view.page.on button')].filter(b=>b.offsetParent&&(SUBS.missions||[]).includes(b.textContent.trim())&&b.textContent.trim()!==G.ui.sub.missions).find(b=>{const R=b.getBoundingClientRect(),x=R.left+R.width/2,y=R.top+R.height/2;return x>P.left&&x<P.right&&y>P.top&&y<P.bottom;});
 if(!e)return {none:1,P:[P.left,P.top,P.right,P.bottom].map(Math.round),subs:[...document.querySelectorAll('.view.page.on button')].filter(b=>b.offsetParent&&(SUBS.missions||[]).includes(b.textContent.trim())).map(b=>{const R=b.getBoundingClientRect();return b.textContent.trim()+"@"+Math.round(R.left)+","+Math.round(R.top);})};const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2,e.textContent.trim()];});
if(pp&&!pp.none){await hclick(pp[0],pp[1]);T(await p.evaluate(s=>!document.getElementById("paper").classList.contains("on")&&G.ui.sub.missions===s,pp[2]),"a click on the front page closes it and opens "+pp[2]+" under it");}
else console.log("     (the front page covers no sub-tab here: "+JSON.stringify(pp)+")");
/* the main popups open with a human click on their button, and ✕ closes them */
await p.evaluate(()=>showTab("missions"));await p.waitForTimeout(300);
const pops=[["#path59","the Path card"],["#need64 .nd64:last-of-type","a Needs-you square"],["#plus47","＋ more"],["#cal81","the date box"],["#ms78","the Missions chip"],["#crest47 [data-c47], #crest47 > *","a crest"]];
for(const [sel,name] of pops){await closeM();if(name==="a crest"){await p.evaluate(()=>showTab("missions"));await p.waitForTimeout(300);}const before=await p.evaluate(()=>G.ui.tab+"|"+JSON.stringify(G.ui.sub)+"|"+JSON.stringify(G.ui.sec26));const xy=await p.evaluate(sel=>{const e=[...document.querySelectorAll(sel)].find(x=>{const R=x.getBoundingClientRect();return R.width>2&&R.height>2&&getComputedStyle(x).visibility!=="hidden";});if(!e)return null;const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2];},sel);
 if(!xy){console.log("     (not on screen: "+name+")");continue;}await hclick(...xy);const st=await p.evaluate(()=>({m:document.querySelector('#modal').classList.contains('on'),at:G.ui.tab+"|"+JSON.stringify(G.ui.sub)+"|"+JSON.stringify(G.ui.sec26)}));
 if(!(st.m||st.at!==before))console.log("     debug",await p.evaluate(([sel,x,y])=>{const u=document.elementFromPoint(x,y);return JSON.stringify({top:u&&(u.id||u.className),txt:u&&u.textContent.slice(0,40),sq:[...document.querySelectorAll(sel)].map(e=>e.getAttribute("aria-label")),at:G.ui.tab+"|"+JSON.stringify(G.ui.sub)});},[sel,xy[0],xy[1]]),before);
 T(st.m||st.at!==before,name+" does something when clicked");
 if(st.m){const x=await pos('#modal #alClose')||await pos('#modal .x69');if(x){await hclick(...x);T(!await p.evaluate(()=>document.querySelector('#modal').classList.contains('on')),name+": ✕ closes it");}}}
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,4)));
console.log(`clicks98: ${ok} ok, ${fail} failed`);await b.close();process.exit(fail?1:0);})();
