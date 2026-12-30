// v333 (Session 124): the game saves itself every game day and when the player leaves the window; an older window never writes over a newer game; a save that does not open is kept.
// Its own browser profile (no help from steady.js): the window is shut WITHOUT the closing events, as when a browser drops them.
// Run: node v333.js   (H=1440, SHOT=<folder>)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),os=require('os');const H=+(process.env.H||1331),SH=process.env.SHOT;let ok=0,bad=0;const T=(c,m,r)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r===undefined?null:r).slice(0,1500));}};
(async()=>{const D=fs.mkdtempSync(path.join(os.tmpdir(),"gg333-")),F='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'),errs=[],W=ms=>new Promise(r=>setTimeout(r,ms));
const ctx=()=>chromium.launchPersistentContext(D,{viewport:{width:2515,height:H}});let c=await ctx();
const open=async()=>{const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(F);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await W(600);await p.evaluate(()=>{pause();const m=$("#modal");if(m)m.classList.remove("on");});return p;};
const at=p=>p.evaluate(()=>[Math.floor(G.t),Math.round(G.dirty),G.own.length,G.seed]),day=(p,n)=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}},n),idle=async p=>{await W(4600);await p.evaluate(()=>SQ31);};
let p=await open();await p.evaluate(()=>{["gg-in321","gg-sh245"].forEach(k=>localStorage.setItem(k,"0"));G=newState("GG-t333");start();$("#modal").classList.remove("on");pause();brief64=function(){};storyShow=function(){};G.dirty=5e6;});
/* 1. a game day */
await day(p,1);await idle(p);
let r=await p.evaluate(()=>{const n=TS333;let k=0;const s=save;save=function(){k++;return s.apply(this,arguments);};for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}const a=k;save=s;return {z:(localStorage.getItem(ZK31)||"").slice(0,4),plain:!!localStorage.getItem(SAVE_KEY),a,at:at333()};});
T(r.z==="GZ1:"&&!r.plain&&/Saved at \d\d:\d\d/.test(r.at),"a game day passes and the game is saved",r);T(r.a<=1,"three days in a moment: not three saves",r);
/* 2. he buys a house while the clock stands still, moves the mouse out of the window, and the window goes without a word */
await idle(p);await p.evaluate(()=>{const sp=SPECS.find(s=>s.id==="trow"),d=DISTRICTS.find(d=>specFits(sp,d)[0]);buyBuilding("trow",d.id);G.own[G.own.length-1].ready=0;});const a0=await at(p);
await p.evaluate(()=>document.documentElement.dispatchEvent(new MouseEvent("mouseleave")));await p.evaluate(()=>SQ31);await W(200);await p.close({runBeforeUnload:false});
p=await open();r=await at(p);T(JSON.stringify(r)===JSON.stringify(a0)&&r[2]>=1,"leave the window, it goes: the house is there when he comes back",[a0,r]);
await p.evaluate(()=>{G.dirty=1234567;window.dispatchEvent(new Event("blur"));});await p.evaluate(()=>SQ31);await W(200);await p.close({runBeforeUnload:false});p=await open();r=await at(p);T(r[1]===1234567,"another window in front does the same",r);
/* 3. the whole browser goes */
await day(p,1);await idle(p);const b0=await at(p);await W(6000);await c.close();c=await ctx();p=await open();r=await at(p);T(JSON.stringify(r)===JSON.stringify(b0),"the whole browser closed and opened again",[b0,r]);
/* 4. two windows of the game */
const q=await open();await q.evaluate(()=>{G.dirty=2222222;window.dispatchEvent(new Event("blur"));});await q.evaluate(()=>SQ31);await W(200);
r=await p.evaluate(()=>{G.dirty=1;const L=[];const t=toast;toast=function(m){L.push(m);return t.apply(this,arguments);};TS333=-1e9;auto333();save(true);toast=t;return L;});await p.evaluate(()=>SQ31);await W(200);T(r.length===1&&/newer window/.test(r[0]),"the older window says so, once",r);
await p.close({runBeforeUnload:true});await W(800);let k=await open();r=await at(k);T(r[1]===2222222,"the older window, also when it closes, never writes over the newer game",r);await q.close({runBeforeUnload:false});
/* 5. Save now, a real click */
await k.evaluate(()=>{manage("menu","Menu");});await W(700);const l=await open();await l.close({runBeforeUnload:false});await k.bringToFront();await k.evaluate(()=>{G.dirty=3333333;});await k.click('#mSave');await k.evaluate(()=>SQ31);await W(500);
r=await k.evaluate(()=>[$("#at333").textContent,/in-game week/.test($("#v-menu").textContent)]);T(/Saved at/.test(r[0])&&!r[1],"Menu names the time of the last save",r);if(SH)await k.screenshot({path:path.join(SH,"v333_menu.png")});
await k.close({runBeforeUnload:false});k=await open();r=await at(k);T(r[1]===3333333,"Save now makes this window the one that counts",r);
/* 6. a save that does not open */
await k.evaluate(()=>{localStorage.removeItem(SAVE_KEY);localStorage.setItem(ZK31,"GZ1:AAAA");});await k.close({runBeforeUnload:false});k=await open();r=await k.evaluate(()=>[localStorage.getItem(V333.bad),!!G]);T(r[0]==="GZ1:AAAA"&&r[1],"a save that does not open is kept beside the new game",r);
/* 7. the closing save against a packed one still under way */
r=await k.evaluate(async()=>{G.dirty=10;save(true);UNLOAD31=1;G.dirty=20;save(true);await SQ31;await new Promise(r=>setTimeout(r,200));const o=JSON.parse(localStorage.getItem(SAVE_KEY)||"{}");UNLOAD31=0;return o.dirty;});T(r===20,"the packed save under way never wipes the newer one written at the close",r);
T(!errs.length,"no page errors",errs);await c.close();try{fs.rmSync(D,{recursive:true,force:true});}catch(e){}
console.log(`v333: ${ok} ok, ${bad} bad`);process.exit(bad?1:0);})();
