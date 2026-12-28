/* v108 (Session 52): the Consigliere's whisper — one quiet line of guidance in the bottom strip, written from what the game already has
   (a page's tutorial, the page's main button, mistakes, the Path, the same lock twice, tricks), with strict limits, Menu › Comfort (Normal · Quiet · Off)
   and Codex › Start here › Tips & Tricks. Run from tools/tests. H=1440 or 1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);const path=require('path');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
/* 1. nothing while the opening story is up */
await p.waitForTimeout(5200);let r=await p.evaluate(()=>({modal:$("#modal").classList.contains("on"),on:!!$("#wh108.on")}));
T(r.modal&&!r.on,"no whisper while the opening story is up");
await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;});
r=await p.evaluate(()=>BUILD_ID);T(/^v1(0[8-9]|[1-9]\d)|^v[2-9]\d\d/.test(r),"BUILD_ID "+r);
const reset=()=>p.evaluate(()=>{hide108();RT108.last=-1e9;RT108.hr=[];RT108.used=false;RT108.lk=null;if(SP107)SP107();});
const tick=()=>p.evaluate(()=>{tick108();const e=$("#wh108");return {on:!!(e&&e.classList.contains("on")),g:e?e.className.replace(/\s*on\s*/,"").replace("g-",""):"",t:e?e.querySelector(".tx108 span").textContent:"",id:RT108.cur?RT108.cur.id:""};});
const ago=(ms,page)=>p.evaluate(([ms,page])=>{RT108.in=Date.now()-ms;if(page)RT108.p0=Date.now()-page;},[ms,page]);
/* 2. a first visit: the page's first words */
await p.evaluate(()=>{manage("ops","Labs");G.dirty=0;});await p.waitForTimeout(300);await reset();
r=await tick();T(!r.on,"nothing in a page's first seconds");
await ago(0,4500);r=await tick();T(r.on&&r.g==="page","a first visit: THIS PAGE ("+r.g+")");
const first=await p.evaluate(()=>first108(TUTOR["ops|Labs"]));T(r.t===first&&first.length<=210&&/^Your labs/.test(first),"the page's tutorial, first sentence ("+first.slice(0,60)+"…)");
r=await p.evaluate(()=>{const e=$("#wh108").getBoundingClientRect(),d=$("#dock47").getBoundingClientRect(),v=$(".view.page.on").getBoundingClientRect();return {e:e.toJSON(),gapDock:d.left-e.right,overPage:e.top<v.bottom-2&&e.left<v.right,tx:parseFloat(getComputedStyle($("#wh108 .tx108 span")).fontSize),btn:$$("#wh108 [data-w108]").length};});
T(r.gapDock>=4&&!r.overPage,"left of the clock, under the page ("+Math.round(r.gapDock)+" px from the dock)");T(r.tx>=14&&r.e.height<=140/* v275: the frame is drawn 2.15 times as large */,"one line of readable text ("+r.tx+" px, "+Math.round(r.e.height)+" px high)");T(r.btn===3,"SHOW ME · GOT IT · ✕");
await p.screenshot({path:'shots/v108_page.png'});
await p.hover('#wh108');await p.waitForTimeout(250);await p.click('#wh108 [data-w108="go"]');await p.waitForTimeout(500);r=await p.evaluate(()=>({on:!!$("#wh108.on"),hl:!!$(".hl107"),b:($("#hl107b.on")||{}).textContent||""}));
T(!r.on&&r.hl&&/tutorial/i.test(r.b),"SHOW ME lights the page's ⓘ ("+r.b.trim()+")");
/* 3. limits */
await p.evaluate(()=>{RT108.last=-1e9;RT108.hr=[];if(SP107)SP107();});await ago(0,6000);r=await tick();T(!r.on,"nothing more on the same visit (one a page visit)");
await p.evaluate(()=>{RT108.used=true;});await ago(60000,60000);r=await tick();T(!r.on,"once a page visit is used, no idle tip, Path or trick on it ("+(r.id||"none")+")");
await reset();await p.evaluate(()=>{RT108.last=Date.now()-10000;manage("ops","Farms");});await p.waitForTimeout(200);await p.evaluate(()=>tick108());await ago(0,5000);r=await tick();T(!r.on,"a gap between two whispers");
await reset();await p.evaluate(()=>{RT108.hr=[1,2,3,4,5,6].map(()=>Date.now()-1000);});await ago(0,5000);r=await tick();T(!r.on,"at most "+6+" an hour");
await reset();await p.evaluate(()=>{$("#modal").classList.add("on");});await ago(0,5000);r=await tick();T(!r.on,"never while a popup is open");
await p.evaluate(()=>{$("#modal").classList.remove("on");});r=await tick();T(r.on&&r.g==="page","…and it speaks once the popup is gone (Farms' first words)");
await p.evaluate(()=>{$("#modal").classList.add("on");RT108.t0=Date.now()-2000;tick108();});r=await p.evaluate(()=>!!$("#wh108.on"));T(!r,"a whisper on screen steps aside when a popup opens");await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 4. GOT IT and twice at most */
await reset();await p.evaluate(()=>{manage("ops","Research");});await p.waitForTimeout(200);await p.evaluate(()=>tick108());await ago(0,5000);r=await tick();T(r.on&&r.id==="page:ops|Research","Research's first words");
await p.hover('#wh108');await p.waitForTimeout(250);await p.click('#wh108 [data-w108="got"]');await p.waitForTimeout(400);r=await p.evaluate(()=>({on:!!$("#wh108.on"),got:st108().s["page:ops|Research"].got}));T(!r.on&&r.got===1,"GOT IT retires it");
await reset();await p.evaluate(()=>{manage("ops","Labs");});await p.waitForTimeout(100);await p.evaluate(()=>{tick108();manage("ops","Research");});await p.waitForTimeout(100);await p.evaluate(()=>tick108());await ago(0,5000);r=await tick();T(!(r.on&&r.id==="page:ops|Research"),"a retired tip never comes back");
await reset();await p.evaluate(()=>{manage("ops","Labs");});await p.waitForTimeout(100);await p.evaluate(()=>tick108());await ago(0,5000);r=await tick();T(r.on&&r.id==="page:ops|Labs","Labs once more on the next visit (2nd time)");
await reset();await p.evaluate(()=>{manage("ops","Farms");});await p.waitForTimeout(100);await p.evaluate(()=>{tick108();manage("ops","Labs");});await p.waitForTimeout(100);await p.evaluate(()=>tick108());await ago(0,5000);r=await tick();T(!(r.on&&r.id==="page:ops|Labs"),"…and never a third time ("+r.id+")");
/* 5. mistakes */
await reset();await p.evaluate(()=>{G.dirty=2e6;manage("ops","Labs");});await p.waitForTimeout(100);r=await tick();T(r.on&&r.id==="mis:dirty"&&/dirty cash/.test(r.t),"a mistake comes first, at once: dirty cash piling up");
await p.hover('#wh108');await p.waitForTimeout(250);await p.click('#wh108 [data-w108="go"]');await p.waitForTimeout(700);r=await p.evaluate(()=>key108());T(r==="fin|Laundering","GO opens Laundering ("+r+")");
await reset();r=await tick();T(r.id!=="mis:dirty","no dirty-cash whisper on the Laundering page itself");
await p.evaluate(()=>{manage("ops","Labs");});await reset();await p.evaluate(()=>{st108().s["mis:dirty"].last=Date.now()-1000;});r=await tick();T(r.id!=="mis:dirty","a mistake waits "+10+" minutes before it speaks again");
await reset();await p.evaluate(()=>{G.dirty=0;tick108();});r=await p.evaluate(()=>({n:st108().s["mis:dirty"].n,cl:st108().s["mis:dirty"].cl}));T(r.n===0&&r.cl===1,"the trouble gone, the hint may come back the next time it happens");
await reset();await p.evaluate(()=>{G.dirty=0;G.heat=88;});r=await tick();T(r.id==="mis:heat"&&/88/.test(r.t),"heat: "+r.t.slice(0,60));await p.evaluate(()=>{G.heat=20;});
await reset();await p.evaluate(()=>{RT108.ps=Date.now()-100000;st108().s["mis:heat"].got=1;});r=await tick();T(r.id==="mis:paused","a clock stopped too long");
await p.hover('#wh108');await p.waitForTimeout(250);await p.click('#wh108 [data-w108="go"]');await p.waitForTimeout(400);r=await p.evaluate(()=>!!$("#timectl.hl107"));T(r,"GO lights the clock");await p.evaluate(()=>{st108().s["mis:paused"].got=1;RT108.ps=0;});
/* 6. standing still: the page's main button */
await reset();await p.evaluate(()=>{manage("ops","Labs");st108().s["page:ops|Labs"].got=1;});await p.waitForTimeout(200);await p.evaluate(()=>tick108());await ago(25000,25000);r=await tick();
T(r.on&&r.g==="idle"&&/Add lab/i.test(r.t),"standing still: where to start ("+r.t+")");
await p.hover('#wh108');await p.waitForTimeout(250);await p.click('#wh108 [data-w108="go"]');await p.waitForTimeout(400);r=await p.evaluate(()=>{const e=$(".hl107");return e?e.textContent.trim().slice(0,30):"";});T(/Add lab/i.test(r),"SHOW ME lights the button ("+r+")");
/* 7. the Path */
await reset();await p.evaluate(()=>{manage("ops","Farms");});await p.waitForTimeout(200);await p.evaluate(()=>{tick108();st108().s["page:ops|Farms"]={n:9,t:"x",g:"page"};hide108();RT108.last=-1e9;RT108.hr=[];RT108.used=false;RT108.lk=null;});await ago(35000,35000);r=await tick();
const step=await p.evaluate(()=>cur59().S.g[0]);T(r.on&&r.g==="path"&&r.t.includes(step),"standing still: the Path's next step ("+r.t+") "+await p.evaluate(()=>JSON.stringify({i:cur59().i,lad:G.lad,ks:Object.entries(st108().s).filter(([k])=>/^(path|idle|page:ops)/.test(k)).map(([k,v])=>k+"="+v.n+"/"+(v.got||0)),m:mode108(),RT:{in:Date.now()-RT108.in,last:Date.now()-RT108.last}})));
await p.hover('#wh108');await p.waitForTimeout(250);await p.click('#wh108 [data-w108="go"]');await p.waitForTimeout(700);r=await p.evaluate(()=>key108());T(r!=="ops|Farms","GO follows the Path ("+r+")");
await reset();await p.evaluate(()=>manage("missions","The Path"));await p.waitForTimeout(300);await p.evaluate(()=>{tick108();st108().s["path:"+cur59().i].n=0;st108().s["page:"+key108()]={n:9,t:"x",g:"page"};});await ago(35000,35000);r=await tick();T(r.g!=="path","…but not on Missions ("+(r.id||"none")+" on "+await p.evaluate(()=>key108())+")");
/* 8. a trick */
await reset();await p.evaluate(()=>{manage("ops","Farms");});await p.waitForTimeout(200);await p.evaluate(()=>{RT108.in=Date.now();tick108();const c=cur59();st108().s["path:"+c.i]={n:9,t:"x",g:"path"};const v="page:"+key108();st108().s[v]={n:9,t:"x",g:"page"};st108().s["idle:"+key108()]={n:9,t:"x",g:"idle"};hide108();RT108.last=-1e9;RT108.hr=[];RT108.used=false;RT108.lk=null;});
await ago(50000,50000);r=await tick();T(r.on&&r.g==="trick","standing still longer: a trick ("+r.t.slice(0,50)+") "+await p.evaluate(()=>JSON.stringify({i:cur59().i,key:key108(),page:RT108.page,ks:Object.entries(st108().s).filter(([k])=>/^(path|idle|page:ops)/.test(k)).map(([k,v])=>k+"="+v.n+"/"+(v.got||0)),day:Math.floor(G.t),play:G.playing})));
/* 9. the same lock twice */
await reset();await p.evaluate(()=>{how107("Needs Respect 3",{act:"Meet"});how107("Needs Respect 3",{act:"Meet"});const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;});r=await tick();
T(r.on&&r.id==="lock:track"&&/TRACK IT/.test(r.t),"the same lock twice: TRACK IT");
/* 10. Quiet and Off, from the Menu */
await reset();await p.evaluate(()=>showTab("menu"));await p.waitForTimeout(400);await p.click('#v-menu [data-wm108="q"]');await p.waitForTimeout(300);r=await p.evaluate(()=>mode108());T(r==="q","Menu › Comfort: Quiet");
await reset();await p.evaluate(()=>{manage("fin","Loans");});await p.waitForTimeout(200);await p.evaluate(()=>tick108());await ago(60000,5000);r=await tick();T(!r.on||/^(mis|path|lock)$/.test(r.g),"Quiet: no page tips or tricks ("+(r.g||"none")+")");
await reset();await p.evaluate(()=>{G.dirty=2e6;st108().s["mis:dirty"]={n:0,t:"",g:"mis"};});r=await tick();T(r.on&&r.id==="mis:dirty","Quiet: mistakes still speak");
await p.evaluate(()=>showTab("menu"));await p.waitForTimeout(300);await p.click('#v-menu [data-wm108="o"]');await p.waitForTimeout(300);await reset();await p.evaluate(()=>{st108().s["mis:dirty"]={n:0,t:"",g:"mis"};});r=await tick();T(!r.on&&await p.evaluate(()=>mode108())==="o","Off: not a word");
await p.screenshot({path:'shots/v108_menu.png'});
await p.click('#v-menu [data-wm108="n"]');await p.waitForTimeout(200);await p.evaluate(()=>{G.dirty=0;});
/* 11. the book */
await reset();await p.evaluate(()=>manage("codex","Tips & Tricks"));await p.waitForTimeout(700);
r=await p.evaluate(()=>{const v=$("#v-codex");const rows=v.querySelectorAll(".tp108 tr").length-1;return {h:(v.querySelector("h2")||{}).textContent||"",rows,go:v.querySelectorAll("[data-wg108]").length,again:v.querySelectorAll("[data-wb108]").length,modes:v.querySelectorAll("[data-wm108]").length,fit:v.scrollHeight<=v.clientHeight+4,sub:/Tips & Tricks/.test(($("#v-codex .sec102,#v-codex .sub")||{}).textContent||v.textContent)};});
T(r.rows>=6,"Codex › Start here › Tips & Tricks keeps every whisper seen ("+r.rows+" rows)");T(r.go>=4&&r.again>=2&&r.modes===3,"GO, ↺ AGAIN on the retired ones, Normal · Quiet · Off");T(r.fit,"the book fits the view");
await p.screenshot({path:'shots/v108_book.png'});
await p.evaluate(()=>{const b=$('#v-codex [data-wb108="page:ops|Research"]');b.click();});await p.waitForTimeout(300);r=await p.evaluate(()=>st108().s["page:ops|Research"]);T(!r.got&&!r.n,"↺ AGAIN lets a retired tip come back");
await p.evaluate(()=>{$('#v-codex [data-wg108="page:ops|Labs"]').click();});await p.waitForTimeout(600);r=await p.evaluate(()=>key108());T(r==="ops|Labs","GO opens the page of a page tip ("+r+")");
r=await p.evaluate(()=>{let s=null;try{s=JSON.parse(localStorage.getItem("gg-wh108"));}catch(e){}return {m:s&&s.m,n:s&&Object.keys(s.s).length,inSave:JSON.stringify(G).includes("gg-wh108")||!!G.v108};});T(r.m==="n"&&r.n>=6&&!r.inSave,"kept per player in localStorage, not in the save");
/* 12. toasts and the whisper side by side */
await reset();await p.evaluate(()=>{manage("fin","Loans");});await p.waitForTimeout(150);await p.evaluate(()=>{tick108();st108().s["page:fin|Loans"]={n:0};});await ago(0,5000);await tick();
r=await p.evaluate(()=>{toast("A test message long enough to fill the strip with words and more words and more words.");toast("Another message for the strip.");const e=$("#wh108").getBoundingClientRect();const T=[...$$("#toast .tst")].map(x=>x.getBoundingClientRect());return {on:!!$("#wh108.on"),over:T.some(t=>t.right>e.left+1&&t.bottom>e.top)};});
T(r.on&&!r.over,"the toasts stay left of the whisper");
/* 13. the map window: no whisper there */
const mw=ctx.waitForEvent('page');await p.evaluate(()=>openMapWindow());const m=await mw;await m.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:15000}).catch(()=>{});await m.waitForTimeout(6000);
r=await m.evaluate(()=>({w:!!document.querySelector("#wh108.on"),tm:typeof RT108!=="undefined"?RT108.tm:0}));T(!r.w&&!r.tm,"the map window has no whisper (the main window speaks)");await m.close();
/* 14. an old save loads */
r=await p.evaluate(()=>{try{const o=JSON.parse(JSON.stringify(G));delete o.v108;const u=upgrade(o);return !!u;}catch(e){return "ERR "+e.message;}});T(r===true,"an old save upgrades");
T(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
