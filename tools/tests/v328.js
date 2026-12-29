// v328 (Session 124): a pop-up dragged by its bar out of the window goes on in a window of its own on the other screen, with everything filled in;
// the game is free again. If it cannot be carried over whole, it stays and the game goes on in the new window. Real mouse drags on two screens.
// Run: node v328.js   (H=1294, SEED=…, SHOT=<folder>)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1331),SH=process.env.SHOT;let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r===undefined?null:r).slice(0,500));}};
(async()=>{const b=await chromium.launch({args:['--screen-info={0,0 2560x1440}{2560,0 2560x1440}']}),ctx=await b.newContext({viewport:{width:2515,height:H}}),p=await ctx.newPage(),errs=[];
const ear=(q,n)=>{q.on('pageerror',e=>{if(!/network error/i.test(e.message))errs.push(n+": "+e.message);});q.on('console',m=>{if(/^v3(12|28)/.test(m.text()))errs.push(n+": "+m.text().slice(0,160));});q.on('dialog',d=>d.dismiss().catch(()=>{}));};ear(p,"game");
await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(700);
await p.evaluate(s=>{localStorage.setItem("gg-in321","0");localStorage.setItem("gg-sh245","0");G=newState(s);start();},process.env.SEED||"GG-t328");await p.waitForTimeout(700);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");brief64=function(){};storyShow=function(){};showDinner33=function(){};pause();G.dirty=5e5;manage("missions","Heists");});await p.waitForTimeout(500);
const w=ms=>p.waitForTimeout(ms),look=q=>q.evaluate(()=>look328()),id=q=>q.evaluate(()=>{const P=top328();return P?P.dataset.t94||P.dataset.who32||P.className:"";});
const bar=async()=>{const B=await p.evaluate(()=>{const h=[...top328().querySelectorAll(V328.head)][0],r=h.getBoundingClientRect();for(let x=r.left+20;x<r.right-20;x+=15){const y=r.top+r.height/2,e=document.elementFromPoint(x,y);if(e&&h.contains(e)&&!e.closest(V328.off))return [x,y];}return null;});return B;};
const grab=async(x,y,hold)=>{const B=await bar();await p.mouse.move(B[0],B[1]);await p.mouse.down();await p.mouse.move(B[0]+60,B[1]+40,{steps:3});if(hold)await w(hold);await p.mouse.move(x,y,{steps:4});};
const out=async(hold)=>{await grab(3300,400,hold);const e=ctx.waitForEvent('page',{timeout:6000}).catch(()=>null);await p.mouse.up();const q=await e;if(q){ear(q,"out");await q.waitForFunction(()=>typeof OUT328!=='undefined'&&OUT328!==0,null,{timeout:60000});await q.waitForTimeout(500);}return q;};
const job=await p.evaluate(()=>pool94("h").find(t=>!lock92(t).length&&!t.away).id);

console.log("1. the drag inside the window");
await p.evaluate(j=>open94(j),job);await w(500);await p.click('#modal [data-fl94]:visible');await w(400);const a0=await look(p);
await grab(1500,700);r=await p.evaluate(()=>[top328().style.translate,document.documentElement.className]);T(/px/.test(r[0])&&/drag328/.test(r[1])&&!/off328/.test(r[1]),"the pop-up follows the mouse");
await p.mouse.up();await w(200);r=[await p.evaluate(()=>[top328().style.translate,document.documentElement.className]),await look(p)===a0];T(r[0][0]===""&&!/328/.test(r[0][1])&&r[1],"let go inside: it goes back to its place, nothing changed");
await grab(3300,400);r=await p.evaluate(()=>getComputedStyle(document.documentElement,"::after").content);T(/LET GO/.test(r),"past the edge: LET GO");if(SH)await p.screenshot({path:SH+"/v328_1.png"});await p.keyboard.press("Escape");await p.mouse.up();await w(200);r=[ctx.pages().length,await id(p)];T(r[0]===1&&r[1]===job,"Escape puts it back");

console.log("2. out to the other screen");
const c=await ctx.newCDPSession(p),inf=await c.send('Target.getTargetInfo');await c.send('Browser.grantPermissions',{permissions:['windowManagement'],browserContextId:inf.targetInfo.browserContextId});
let q=await out();T(!!q,"let go outside opens a window");r=[await look(q)===a0,await id(q),await id(p)];T(r[0]&&r[1]===job&&r[2]==="","the job stands there with the crew filled in, the game is free again");
r=await q.evaluate(()=>[screenX,screenY,innerWidth,innerHeight]);T(r[0]>=2400,"it stands on the second screen");if(SH)await q.screenshot({path:SH+"/v328_2.png"});
r=await q.evaluate(()=>[document.querySelector("#app").getClientRects().length,document.querySelectorAll("#modal [data-b328]").length,document.querySelectorAll("#modal .zm267 [data-o312]").length]);T(!r[0]&&r[1]&&!r[2],"the window holds the pop-up alone, with ⤶");
await p.evaluate(()=>manage("crew","Family"));await w(400);await p.evaluate(()=>prof24("Salvatore “Sal” Bianchi"));await w(500);r=[await id(p),await id(q)];T(/Bianchi/.test(r[0])&&r[1]===job,"look something up in the game, the job stays open");
await p.evaluate(()=>{$("#modal").classList.remove("on");});await p.mouse.click(1200,H-3);await p.evaluate(()=>{const d=Math.floor(G.t);window.D0=d;G.t+=2;dayTick(Math.floor(G.t));});await w(2500);r=[await id(q),await q.evaluate(()=>Math.floor(G.t)),await p.evaluate(()=>D0+2)];T(r[0]===job&&r[1]===r[2],"days pass in the game, the job stays and knows the date");
const n0=await p.evaluate(j=>JSON.stringify(planOf92(j)),job);await q.evaluate(()=>{const s=[...document.querySelectorAll("#modal button")].find(e=>e.offsetHeight&&/^\W*Lookout/.test(e.textContent.trim()));if(s)s.click();});await q.waitForTimeout(500);r=[n0,await p.evaluate(j=>JSON.stringify(planOf92(j)),job)];T(r[0]!==r[1],"a choice made there counts in the game");
const a1=await look(q);

console.log("3. the way back, and closing");
await p.bringToFront();await q.click('#modal [data-b328]:visible');await w(2500);r=[q.isClosed(),await id(p),(await look(p)).length,a1.length];T(r[0]&&r[1]===job&&await look(p)===a1,"⤶ puts it back in the game as it stood, the window closes");
q=await out();await q.evaluate(()=>{$("#modal .x62,#modal #alClose").click();});await w(1800);r=[q.isClosed(),await id(p)];T(r[0]&&r[1]==="","✕ there closes its window");
await p.evaluate(()=>{manage("missions","Heists");});await p.evaluate(j=>open94(j),job);await w(300);await p.evaluate(()=>prof24("Salvatore “Sal” Bianchi"));await w(600);q=await out();r=[await id(q),await id(p)];T(/Bianchi/.test(r[0])&&r[1]===job,"a file on top of a job goes out alone, the job below stays");
await q.evaluate(()=>{manage("fin","Law");});await w(700);r=[await p.evaluate(()=>G.ui.tab),await id(q)];T(r[0]==="fin"&&/Bianchi/.test(r[1]),"a link to a page opens it in the game, not in the small window");await q.close();await w(700);

console.log("4. what cannot be carried over stays");
await p.evaluate(()=>{$("#modal").classList.remove("on");manage("crew","Family");const m=$("#modal");m.innerHTML=`<div class="pop alpop" id="odd328"><div class="head"><h3>An odd one</h3><button class="x62">✕</button></div><div class="lines"><input id="odi"></div></div>`;m.classList.add("on");$("#odi").value="half a word";});await w(300);
q=await out();r=[await p.evaluate(()=>[!!$("#odd328"),($("#odi")||{}).value]),await id(q),await q.evaluate(()=>[G.ui.tab,!!document.querySelector("#app").getClientRects().length])];T(r[0][0]&&r[0][1]==="half a word"&&r[1]===""&&r[2][0]==="crew"&&r[2][1],"a pop-up nobody can open again stays, the game goes on in the new window");await q.close();
await p.evaluate(()=>{$("#modal").classList.remove("on");});await w(300);await p.evaluate(()=>{const _l=look328;window.LK=_l;look328=()=>"x"+_l();prof24("Salvatore “Sal” Bianchi");});await w(500);q=await out();await w(600);r=[await id(p),await id(q),await p.evaluate(()=>top328().classList.contains("go328")),await q.evaluate(()=>[G.ui.tab,document.documentElement.classList.contains("out328")])];T(/Bianchi/.test(r[0])&&r[1]===""&&!r[2]&&r[3][0]==="crew"&&!r[3][1],"a pop-up that would come over differently stays too");await q.close();await p.evaluate(()=>{look328=LK;$("#modal").classList.remove("on");});await w(300);

console.log("5. a slow hand and a blocked window");
await p.evaluate(j=>open94(j),job);await w(400);q=await out(7000);if(q){T(true,"held for seven seconds: it still opens");await q.close();await w(500);}else{r=await p.evaluate(()=>!!$("#ch328"));T(r,"held for seven seconds: a button offers it");}
await p.evaluate(j=>{const c=$("#ch328");if(c)c.remove();$("#modal").classList.remove("on");open94(j);window.WO=window.open;window.open=()=>null;},job);await w(500);q=await out();r=[!!q,await p.evaluate(()=>[!!$("#ch328"),!!top328(),top328()&&top328().classList.contains("go328")])];T(!r[0]&&r[1][0]&&r[1][1]&&!r[1][2],"blocked: the pop-up stays, a button offers it again");
{await p.evaluate(()=>{window.open=WO;});const e=ctx.waitForEvent('page',{timeout:6000}).catch(()=>null);await p.click("#ch328");q=await e;T(!!q,"the button opens it");if(q){ear(q,"chip");await q.waitForFunction(()=>typeof OUT328!=='undefined'&&OUT328===1,null,{timeout:60000}).catch(()=>{});await q.close();}}
await w(1800);r=await p.evaluate(()=>{save(true);return [LK312.tabs.length,typeof G.cash];});T(r[0]===0&&r[1]==="number","all windows closed: the game goes on alone");
r=errs;T(!errs.length,"no page error");console.log(`v328: ${ok} ok, ${bad} bad`);await b.close();process.exit(bad?1:0);})().catch(e=>{console.log("  ✘ stopped:",e.message.slice(0,400));process.exit(1);});
