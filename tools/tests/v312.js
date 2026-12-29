// v312 (Session 123): every page, sub-page, job and file opens in its own browser tab, all on ONE live game (the tab's G is a view on the same
// object, with a place - G.ui - of its own). One tab at a time runs the clock; the others draw themselves again when something changed.
// Closing, F5 on the game and on a tab, a new game, full screen.   Run: node v312.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1331);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,600));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2515,height:H}});const p=await ctx.newPage();const errs=[];
const ear=(q,n)=>{q.on('pageerror',e=>{if(!/network error/i.test(e.message))errs.push(n+": "+e.message);});q.on('console',m=>{if(/^v\d+/.test(m.text())&&!/^v9[01] upgrade/.test(m.text())&&/warn/.test(m.type()))errs.push(n+": "+m.text().slice(0,160));});q.on('dialog',d=>d.dismiss().catch(()=>{}));};ear(p,"game");
await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);
const quiet=q=>q.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");brief64=function(){};celebrate=function(){};showDinner33=function(){};pause();});
await p.evaluate(()=>{G=newState("GG-t312");start();});await p.waitForTimeout(500);await quiet(p);await p.evaluate(()=>{G.dirty=500000;G.cash=300000;G.met={};});
const up=async(act,n)=>{const w=ctx.waitForEvent('page');await act();const q=await w;ear(q,n);await q.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof BOOT312!=='undefined'&&!BOOT312,null,{timeout:60000});await q.waitForTimeout(900);return q;};
const go=async(q,t,s)=>{await q.evaluate(([t,s])=>{document.querySelector("#modal").classList.remove("on");manage(t,s);},[t,s]);await q.waitForTimeout(600);};
const at=q=>q.evaluate(()=>[G.ui.tab,G.ui.tab==="map"?"":secOf312(G.ui.tab),document.title]);

console.log("1. ways to open: the button of a page, the corner of a job, the middle button, Ctrl and a name");
await go(p,"missions","Heists");r=await p.evaluate(()=>[names312().length,STACK312.length,!!document.querySelector("#v-missions .zm267 [data-o312]"),!!document.querySelector("#v-missions .zm267 [data-fs312]"),pool94("h").filter(t=>!lock92(t).length&&!t.away).slice(0,3).map(t=>t.id)]);
T(r[0]===r[1]&&r[2]&&r[3],"every page has ⧉ and ⛶ beside its zoom; every opener of a pop-up has its name");
const J=await p.evaluate(()=>[...document.querySelectorAll("#v-missions [data-t94]")].map(e=>e.dataset.t94));
await p.hover(`#v-missions [data-t94="${J[0]}"]`);await p.waitForTimeout(150);const a=await up(()=>p.click(".in312"),"job 1");
r=[await at(a),await a.evaluate(()=>(document.querySelector("#modal.on .pl94p")||{dataset:{}}).dataset.t94),await at(p)];T(r[1]===J[0]&&/Golden Globe$/.test(r[0][2])&&r[2][0]==="missions","the corner of a job opens that job, the tab bears its name");
const c=await up(()=>p.click(`#v-missions [data-t94="${J[1]}"]`,{button:"middle"}),"job 2");
r=[await c.evaluate(()=>document.querySelector("#modal.on .pl94p").dataset.t94),await a.evaluate(()=>document.querySelector("#modal.on .pl94p").dataset.t94),await p.evaluate(()=>lk312().tabs.length)];T(r[0]===J[1]&&r[1]===J[0]&&r[2]===2,"a second job beside it, each tab keeps its own");
const f=await up(()=>p.click('#tabs button[data-tab="fin"]',{modifiers:["Control"]}),"finances");
r=[await at(f),await at(p)];T(r[0][0]==="fin"&&r[1][0]==="missions","Ctrl and a click on a tab opens it, this tab stays where it is");

const cv=[];for(const t of ["circle","under","fin"]){await p.evaluate(t=>{$("#modal").classList.remove("on");showTab(t);},t);await p.waitForTimeout(300);const n=(await p.$$(".view.page.on .lc-header .sub button")).length;for(let i=0;i<n;i++){const B=await (await p.$$(".view.page.on .lc-header .sub button"))[i].boundingBox();if(!B)continue;await p.mouse.move(B.x+B.width/2,B.y+B.height/2);await p.waitForTimeout(40);const w=await p.evaluate(([x,y])=>{const u=document.elementFromPoint(x,y),m=document.querySelector(".in312"),q=m&&m.getBoundingClientRect();return [!!(u&&u.closest(".in312")),!!q&&document.elementFromPoint(q.left+q.width/2,q.top+q.height/2)===m];},[B.x+B.width/2,B.y+B.height/2]);if(w[0]||!w[1])cv.push(t+" "+i);}}
T(!cv.length,"the small mark never covers the middle of a tab, and nothing covers the mark"+(cv.length?" · "+cv.join(", "):""));await p.evaluate(()=>manage("missions","Heists"));

console.log("2. one game: what happens in one tab counts in all");
r=await a.evaluate(()=>{const T=HSBY92[document.querySelector("#modal.on .pl94p").dataset.t94];buyBuilding("trow","sla");G.dirty-=1111;return [G.dirty,G.own.length];});
r=[r,await p.evaluate(()=>[G.dirty,G.own.length]),await f.evaluate(()=>[G.dirty,G.own.length])];T(r[0].join()===r[1].join()&&r[1].join()===r[2].join(),"a house bought in the job tab stands in the game and in the finances");
await a.bringToFront();const n0=await p.evaluate(id=>JSON.stringify(planOf92(id)),J[0]);
await a.click("#modal .pl94p [data-fl94]:visible");await a.waitForTimeout(500);r=await a.evaluate(()=>[JSON.stringify(planOf92(document.querySelector("#modal.on .pl94p").dataset.t94)),lk312().rev,ME312.rev]);
const same=await p.evaluate(id=>JSON.stringify(planOf92(id)),J[0]);r.push(same,n0);T(r[0]===same&&same!==n0&&r[1]>0&&r[1]===r[2],"a plan filled with a real click there is filled here");
await go(f,"crew","Family");await p.waitForTimeout(100);r=[await at(f),await at(p),await at(a)];T(r[0][0]==="crew"&&r[1][0]==="missions"&&r[2][0]==="missions","each tab has a place of its own");
await go(f,"missions","Heists");await f.evaluate(()=>{window.MARK=document.querySelector("#v-missions").firstElementChild;});await p.bringToFront();await p.evaluate(()=>{G.dirty=77777;touch312();});await f.waitForFunction(()=>ME312.rev===lk312().rev,null,{timeout:20000}).catch(()=>{});await f.waitForTimeout(400);
r=await f.evaluate(()=>[document.contains(window.MARK),ME312.rev===lk312().rev,(document.querySelector("#top")||{}).textContent.includes("77")]);T(!r[0]&&r[1]&&r[2],"a page on the second screen draws itself again after a change elsewhere");
await a.evaluate(()=>{G.log.push({d:0,c:"ops",x:"t312"});touch312();});await c.waitForFunction(()=>ME312.rev===lk312().rev,null,{timeout:20000}).catch(()=>{});r=await c.evaluate(()=>[!!document.querySelector("#modal.on .pl94p"),ME312.rev===lk312().rev,COST312,document.hidden,Date.now()-DOWN312,SOON312?Date.now()-SOON312:0,SH245.on]);T(r[0]&&r[1],"an open job stays open while it is brought up to date");

console.log("3. one clock");
await f.bringToFront();await f.evaluate(()=>{document.querySelector("#modal").classList.remove("on");});await f.mouse.click(1200,1320);
await p.evaluate(()=>{window.DD=[];const L=lk312();L.dd=[];});for(const [q,n] of [[p,"p"],[a,"a"],[c,"c"],[f,"f"]])await q.evaluate(n=>{const _d=dayTick;dayTick=function(d){lk312().dd.push(n+d);return _d.apply(this,arguments);};},n);
const t0=await f.evaluate(()=>{storyShow=function(){};window.KP=setInterval(()=>{const m=document.querySelector("#modal");if(m.classList.contains("on")){m.classList.remove("on");play();}},40);G.speed=8;play();return Math.floor(G.t);});await f.waitForTimeout(3600);r=await f.evaluate(()=>{clearInterval(KP);pause();return [lk312().dd,Math.floor(G.t),lk312().lead===window,document.querySelector("#modal").className,(document.querySelector("#modal.on .pop")||{dataset:{}}).dataset.who32,COST312];});
T(r[2]&&r[0].length===r[1]-t0&&r[0].length>1&&r[0].every(x=>x[0]==="f"),"the tab in front runs the time, every day passes once");
r=[await p.evaluate(()=>[G.t,G.playing]),await f.evaluate(()=>[G.t,G.playing])];T(r[0].join()===r[1].join(),"the same date and the same pause everywhere");

console.log("4. saving");
await f.evaluate(()=>{G.dirty=424242;save();});await p.waitForTimeout(900);r=await p.evaluate(async()=>{await SQ31;const z=localStorage.getItem(ZK31);const o=JSON.parse(z?await gunz31(b64d31(z.slice(4))):localStorage.getItem(SAVE_KEY));return [o.dirty,o.ui.tab,o.own.length===G.own.length];});T(r[0]===424242&&r[1]==="missions"&&r[2],"a save from a tab writes the whole game, with the place of the first tab");

console.log("5. a pop-up in its own tab, full screen, F5");
await p.bringToFront();await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");prof24("Salvatore “Sal” Bianchi");});await p.waitForTimeout(900);
r=await p.evaluate(()=>{const b=document.querySelector("#modal.on .zm267 [data-o312]");return [!!b,b&&!b.hidden,document.querySelector("#modal.on .pop").dataset.who32];});T(r[0]&&r[1],"the file of a person has ⧉");
const s=await up(()=>p.click("#modal.on .zm267 [data-o312]"),"person");r=await s.evaluate(()=>[document.title,!!document.querySelector("#modal.on .pop"),document.querySelector("#modal.on .pop").textContent.includes("Bianchi")]);T(/Bianchi/i.test(r[0])&&r[1]&&r[2],"it opens the same file");
await s.bringToFront();await s.evaluate(()=>{window.FE="";document.addEventListener("fullscreenerror",()=>{FE="error";});});await s.click("#modal.on .zm267 [data-fs312]");await s.waitForTimeout(700);r=await s.evaluate(()=>[!!document.fullscreenElement,document.fullscreenEnabled,FE,document.hidden]);T(r[0],"⛶ makes the tab full screen");await s.evaluate(()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});});
await s.keyboard.press("F5");await s.waitForTimeout(700);r=await s.evaluate(()=>[typeof LINK312,!!G]);T(r[0]==="object"&&r[1],"F5 in a tab only draws it again");
await s.reload();await s.waitForTimeout(1500);r=await s.evaluate(()=>[!!document.querySelector("#lost312"),G,document.title]);T(r[0]&&!r[1]&&/Bianchi/i.test(r[2]),"the browser's own reload starts no second game");
{const w=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);await s.click("#lost312 button");const q=await w;if(q){ear(q,"again");await q.waitForFunction(()=>typeof BOOT312!=='undefined'&&!BOOT312&&G,null,{timeout:60000});await q.waitForTimeout(900);r=await at(q);T(/Bianchi/i.test(r[2]),"LINK IT AGAIN brings it back");await q.close();}else{r=await p.evaluate(()=>!!document.querySelector("#mt312"));T(r,"LINK IT AGAIN: the game tab offers it");await p.evaluate(()=>{const b=document.querySelector("#mt312");if(b)b.remove();});}}

console.log("6. a new game, closing, F5 on the game");
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");});
for(const q of [a,c])await q.close();await p.waitForTimeout(700);r=await p.evaluate(()=>lk312().tabs.length);T(r===1,"closed tabs are forgotten");
await f.evaluate(()=>document.querySelector("#modal").classList.remove("on"));await p.waitForTimeout(7000);r=await p.evaluate(()=>{const o=G.own.length;return [PX312.has(G),o,G.dirty,G.crew.includes("Luis Virelli"),Object.getPrototypeOf(base312().own)===Array.prototype];});T(r[4]&&r[2]===424242&&r[3],"after a close the game keeps nothing of the closed tab");
await p.evaluate(()=>{G=newState("GG-t312b");start();document.querySelector("#modal").classList.remove("on");G.dirty=31;});await f.waitForTimeout(3000);r=await f.evaluate(()=>[G.seed,G.dirty,G.ui.tab]);T(r[0]==="GG-t312b"&&r[1]===31,"a new game in the first tab: the others follow");
const f2=f.waitForEvent("close",{timeout:9000}).then(()=>1).catch(()=>0);await p.evaluate(()=>save());await p.waitForTimeout(500);/* steady.js carries the storage over a reload as it stands before it: so the leaving happens first */await p.evaluate(()=>{dispatchEvent(new Event("pagehide"));});await p.reload();r=await f2;T(r===1,"F5 on the game closes its tabs");
await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1500);await p.evaluate(()=>document.querySelector("#modal").classList.remove("on"));
const z=await up(()=>p.click("#mt312"),"back");r=await at(z);T(r[0]==="missions","one click opens them again where they were");
await z.close();await p.waitForTimeout(8000);r=await p.evaluate(()=>[linked312(),PX312.has(G),lead312()]);T(!r[0]&&!r[1]&&r[2],"with no tab open the game is as it always was");
r=errs;T(!errs.length,"no page errors");
console.log(`v312: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})().catch(e=>{console.log("  ✘ STOPPED",e.message.slice(0,600));process.exit(1);});
