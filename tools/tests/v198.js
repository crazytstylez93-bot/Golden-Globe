// v198 (Session 114): the quiet rooms.
// 1. each of the ten empty pages shows its room: the picture (measured), a kicker, a title of 12 px or more, a line, a GO; the page fits.
// 2. every GO lands: on the page it names, or on the page's own button (ASK A LAWYER, SEND A SCOUT).
// 3. HOW DO I GET THERE still answers where the page had a lock.
// 4. a page that is no longer empty shows no room (dirty money).
// 5. without a painted picture the room draws its own scene; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});
const shut=()=>p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');document.querySelectorAll('#rc112,#mo182').forEach(e=>e.remove());});
const R=[["under","Street War","war"],["crew","Prison List","prison"],["crew","The List","list"],["crew","Inside","inside"],["ops","Street Fame","fame"],["codex","Queen's Night","fame"],["fin","Bribe Ledger","bribe"],["fin","Evidence Ledger","evid"],["fin","Dirty Cash","dirty"],["fin","Trade Deals","deals"]];
const open=async a=>{await shut();await p.evaluate(a=>manage(a[0],a[1]),a);await p.waitForTimeout(700);};
const read=a=>p.evaluate(a=>{const v=document.querySelector("#v-"+a[0]),V=v.getBoundingClientRect(),m=[...v.querySelectorAll(".rm198")].filter(e=>e.offsetParent);if(m.length!==1)return {n:m.length};const e=m[0],r=e.getBoundingClientRect(),A=e.querySelector(".ra198").getBoundingClientRect(),im=e.querySelector(".ri198"),z=e.currentCSSZoom||1;
 const fs=s=>{const x=e.querySelector(s);return x?Math.round(parseFloat(getComputedStyle(x).fontSize)*z*10)/10:0;};const tx=e.querySelector(".rt198").getBoundingClientRect();
 return {n:1,key:e.dataset.room198,in:r.top>=V.top-1&&r.bottom<=V.bottom+1&&r.right<=V.right+1,aw:Math.round(A.width),ah:Math.round(A.height),img:!!im&&im.complete&&im.naturalWidth>0,drawn:!!e.querySelector(".rd198"),k:fs(".rk198"),t:fs(".rt198>b"),l:fs(".rl198"),title:e.querySelector(".rt198>b").textContent,line:e.querySelector(".rl198").textContent.length,tw:Math.round(tx.width),cut:e.querySelector(".rt198").scrollHeight>e.querySelector(".rt198").clientHeight+1,go:[...e.querySelectorAll("[data-rm198]")].map(x=>x.dataset.rm198),how:e.querySelectorAll("[data-how107]").length,over:over71(v),sub:G.ui.sub[a[0]]};},a);
// 1
const seen={};
for(const a of R){await open(a);await p.waitForTimeout(300);const r=await read(a);seen[a[1]]=r;
 T(r.n===1&&r.key===a[2]&&r.in&&r.over<=2,a[1]+": one room, inside the view, the page fits "+JSON.stringify(r).slice(0,300));
 T(r.n===1&&r.img&&r.aw>=400&&r.ah>=250,a[1]+": the painted picture stands large ("+r.aw+"×"+r.ah+")");
 T(r.n===1&&r.k>=11.9&&r.t>=24&&r.l>=14&&r.line>20&&r.tw>=300&&!r.cut&&r.go.length>=1,a[1]+": kicker "+r.k+" px, title "+r.t+" px, line "+r.l+" px, nothing cut, GO "+JSON.stringify(r.go));}
T(/No gang has an eye on us/.test(seen["Street War"].title||""),"Street War keeps its words");
// 2
for(const a of R){const r=seen[a[1]];if(!r||!r.go)continue;for(let i=0;i<r.go.length;i++){const g=r.go[i];await open(a);
 if(g.indexOf("click:")===0){const q=await p.evaluate(async([a,i,g])=>{const v=document.querySelector("#v-"+a[0]),x=v.querySelector(g.slice(6));let n=0;if(x)x.addEventListener("click",()=>n++,{once:true});const m0=document.querySelector("#modal").classList.contains("on");v.querySelectorAll(".rm198 [data-rm198]")[i].click();await new Promise(z=>setTimeout(z,400));return {x:!!x,n,modal:document.querySelector("#modal").classList.contains("on"),m0,txt:document.querySelector("#modal").innerText.slice(0,200)};},[a,i,g]);
  T(q.x&&q.modal&&!q.m0&&(a[2]==="prison"?/lawyer/i:/scout/i).test(q.txt),a[1]+" › GO presses the page's own button and its window opens "+JSON.stringify(q).slice(0,200));}
 else{const want=g.split("|");const q=await p.evaluate(async([a,i])=>{document.querySelector("#v-"+a[0]).querySelectorAll(".rm198 [data-rm198]")[i].click();await new Promise(z=>setTimeout(z,600));const on=document.querySelector(".view.on");const t=on?on.id.slice(2):"";return {t,sub:G.ui.sub[t],sec:(G.ui.sec26||{})[t+"|"+G.ui.sub[t]],txt:on?on.innerText.slice(0,4000):""};},[a,i]);
  const hit=q.t===want[0]&&(!want[1]||q.sub===want[1]||q.sec===want[1]||String(q.sec||"").replace(/^[a-z]+:/,"")===want[1]||q.txt.indexOf(want[1])>=0);
  T(hit,a[1]+" › GO "+g+" lands there "+JSON.stringify({t:q.t,sub:q.sub,sec:q.sec}));}}}
// 3
for(const a of R.filter(a=>seen[a[1]]&&seen[a[1]].how)){await open(a);const q=await p.evaluate(async a=>{const v=document.querySelector("#v-"+a[0]);v.querySelector(".rm198 [data-how107]").click();await new Promise(z=>setTimeout(z,500));const m=document.querySelector("#modal");return {on:m.classList.contains("on"),len:m.innerText.length};},a);
 T(q.on&&q.len>40,a[1]+": HOW DO I GET THERE answers "+JSON.stringify(q));}
T(R.filter(a=>seen[a[1]]&&seen[a[1]].how).length>=3,"the pages that had a lock keep their HOW");
// 4
await shut();let r=await p.evaluate(async()=>{G.dirty=5000;manage("fin","Dirty Cash");await new Promise(z=>setTimeout(z,600));const v=document.querySelector("#v-fin");const n=v.querySelectorAll(".rm198").length;G.dirty=0;return {n,t:/Nothing came in yet this month|Source/.test(v.innerText)};});
T(r.n===0&&r.t,"with dirty money the room is gone "+JSON.stringify(r));
// 5
await shut();r=await p.evaluate(async()=>{const k=ROOM198.bribe.pic,was=HAVE181[k];HAVE181[k]=0;manage("fin","Bribe Ledger");await new Promise(z=>setTimeout(z,600));const e=document.querySelector("#v-fin .rm198");const d=e&&e.querySelector(".rd198");const o={img:!!(e&&e.querySelector(".ri198")),drawn:!!d,w:d?Math.round(d.getBoundingClientRect().width):0,ic:d?d.textContent:""};HAVE181[k]=was;return o;});
T(!r.img&&r.drawn&&r.w>=400&&r.ic==="✉️","without the painting the room draws its scene "+JSON.stringify(r));
r=await p.evaluate(async()=>{const o={};const see=async(tab,sub)=>{manage(tab,sub);await new Promise(z=>setTimeout(z,600));const i=document.querySelector("#v-"+tab+" .rm198 .ri198");return i?i.dataset.k198+"|"+/([a-z_0-9]+)\.webp/.exec(i.src)[1]:"";};
 const own=["room_inside","room_queen","room_fame"],was=own.map(k=>HAVE181[k]);own.forEach(k=>delete HAVE181[k]);/* since v199 the paintings are in the folder: the check empties them first */
 o.a=await see("crew","Inside");HAVE181.room_inside=1;showTab("map");o.b=await see("crew","Inside");delete HAVE181.room_inside;
 HAVE181.room_queen=1;HAVE181.room_fame=1;showTab("map");o.c=await see("codex","Queen's Night");showTab("map");o.d=await see("ops","Street Fame");own.forEach((k,i)=>{if(was[i])HAVE181[k]=was[i];else delete HAVE181[k];});return o;});
T(r.a==="m_arrest|m_arrest"&&r.b==="room_inside|room_inside"&&r.c==="room_queen|room_queen"&&r.d==="room_fame|room_fame","a room asks for its own painting first and borrows until it is there "+JSON.stringify(r));
r=await p.evaluate(()=>({rows:Object.keys(ROOM198).length,ok:Object.values(ROOM198).every(x=>x.pic&&x.ic&&x.k&&x.t&&x.l&&x.go.length),none:room198("nope")}));
T(r.rows>=15&&r.ok&&r.none==="","fifteen rooms or more (v212: the champions; v267: Cases, the Evidence Board, Ears, homes, HQs), each whole; an unknown key draws nothing "+JSON.stringify(r));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v198: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
