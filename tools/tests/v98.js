/* v98 (Session 45): clicks that land, the top row, time, pins, the tree, one seat picker, the corner crew, The Flow, the word "stash". Run from tools/tests. 2560×1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));p.on('dialog',d=>d.dismiss());
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);
/* 1. the newspaper no longer eats clicks */
await p.evaluate(()=>{paper("A test headline","A test line","Los Angeles");checkPapers();});await p.waitForTimeout(200);
T(await p.evaluate(()=>$("#paper")&&$("#paper").classList.contains("on")),"a front page shows");
await p.evaluate(()=>{$("#paper").classList.remove("on");});await p.waitForTimeout(500);
T((await p.evaluate(()=>ghost98())).length===0,"no invisible layer catches clicks after the paper fades: "+JSON.stringify(await p.evaluate(()=>ghost98())));
await p.click('#tabs button[data-tab="crew"]');await p.waitForTimeout(400);
const xy=await p.evaluate(()=>{const e=[...document.querySelectorAll('.view.page.on button')].find(b=>b.textContent.trim()==="La Cattedrale");const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2];});
await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(400);T(await p.evaluate(()=>G.ui.sub.crew==="La Cattedrale"),"La Cattedrale opens with a mouse click after a newspaper");
await p.click('#tabs button[data-tab="menu"]');await p.waitForTimeout(300);await p.click('#mNew');await p.waitForTimeout(200);
T(await p.evaluate(()=>!!$("#modal.on .ask98")),"New game asks in a game popup");await p.click('#no98');
T(await p.evaluate(()=>/v9[89]|v[1-9]\d\d/.test(document.querySelector('#v-menu').textContent)),"the Menu shows the build (v98 or later)");
/* 2. a story does not pull us to the map */
await p.evaluate(()=>{showTab("fin");const ev=STORY.find(e=>e.id&&storyPlace(e));if(ev){G.story=G.story||{q:[],last:-99,done:{}};G.story.pend={id:ev.id,arg:null,dist:"sla",day:Math.floor(G.t)};storyBusy=false;storyOpen();}});await p.waitForTimeout(300);
T(await p.evaluate(()=>G.ui.tab==="fin"),"a story opening by itself keeps the open tab");await p.evaluate(()=>{$("#modal").classList.remove("on");storyBusy=false;if(G.story)G.story.pend=null;});await p.waitForTimeout(400);await p.evaluate(()=>{if($("#modal.on")){$("#modal").classList.remove("on");storyBusy=false;}});
/* 3. time */
T(await p.evaluate(()=>$("#bplay").textContent==="❚❚"),"the first time button is a pause");
await p.click('#timectl [data-sp="4"]');T(await p.evaluate(()=>G.playing&&G.speed===4),"×4 starts the game at ×4");
await p.click('#bplay');T(await p.evaluate(()=>!G.playing),"❚❚ pauses");await p.click('#bplay');T(await p.evaluate(()=>!G.playing),"❚❚ again keeps it paused");
await p.click('#timectl [data-sp="1"]');T(await p.evaluate(()=>G.playing&&G.speed===1),"×1 starts it");await p.evaluate(()=>pause());
/* 4. the top row */
await p.evaluate(()=>{storyShow=function(){};showDinner33=function(){};showFeast35=function(){};G.cash+=3e6;G.dirty+=2e6;G.stash.coke=60;G.stash.meth=30;
 try{buyBuilding("trap_apt","sla");}catch(e){}G.own.forEach(o=>o.ready=0);for(let i=0;i<8;i++){const n=hand24("dealer","sla");G.crewState[n]={st:"idle",until:0};}
 const H=houses25();for(let k=0;k<2;k++){const ld=hand24("dealer","sla");G.crewState[ld]={st:"idle",until:0};try{newCrew25("sla",{hustler:ld,house:H[0].id,prod:k?"meth":"coke",pur:0,tier:0,arm:0,veh:(freeCars24()[0]||{}).id||""});}catch(e){}}
 for(let i=0;i<24;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}showTab("map");NC64.k="";renderAlerts();renderTop();});await p.waitForTimeout(400);
const top=await p.evaluate(()=>{const n=$$("#need64 .nd64"),w=n.map(x=>x.getBoundingClientRect()),c=cur59();return {n:n.length,sq:n.every(x=>x.classList.contains("sq98")),maxw:Math.max(0,...w.map(r=>r.width)),tip:n[0]?(n[0].dataset.tip||n[0].getAttribute("aria-label")||""):"" /* v117: the hover card replaced the plain tip; the name stays in aria-label */,dup:c?needs64().some(x=>norm98(x.t)===norm98(c.S.g[0])):false,path:$("#path59").classList.contains("sq98p")&&!!$("#path59").dataset.tip};});
T(top.sq&&top.maxw<=240,"Needs you are small cards with one or two words (v102, v275) ("+top.n+", "+Math.round(top.maxw)+" px)");T(!top.n||top.tip.length>3,"a square's hover tells what it is ("+top.tip+")");T(!top.dup,"the Path's step is not shown again as a need");T(top.path,"the Path card is a seal with a hover text");
const ov=await p.evaluate(()=>{const L=[...$$("#need64 .nd64"),$("#plus47"),$("#ms78"),$("#path59"),$("#info47")].filter(e=>e&&e.offsetWidth&&getComputedStyle(e).visibility!=="hidden").map(e=>[e.id||e.className,e.getBoundingClientRect()]);let o=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i][1],c=L[j][1];if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)o.push(L[i][0]+" × "+L[j][0]);}return o;});
T(!ov.length,"nothing overlaps in the top row "+JSON.stringify(ov));
await p.screenshot({path:'shots/v98_top.png',clip:{x:0,y:0,width:2560,height:130}});
/* 5. pins */
const pins=await p.evaluate(()=>{const H=HS92.find(t=>!t.away)||HS92[0];try{plan92(H.id);}catch(e){}showTab("map");const out={};for(const lv of ["world","usa"]){try{setLevel(lv);drawLevel();out[lv]=$$("#map2 .pw95").length;}catch(e){out[lv]="err "+e.message;}}return out;});
T(pins.world===0&&pins.usa===0,"no job pins on the world and USA maps "+JSON.stringify(pins));
/* 6. the tree */
await p.evaluate(()=>{showTab("map");manage("crew","Family");});await p.waitForTimeout(500);
const tz=await p.evaluate(()=>{const zv=$(".fy53 .zv53");return zv?{z:zNow53(zv.closest(".fy53")),hint:1}:null;});
const zr=await p.evaluate(()=>{const r=$(".fy53 .zv53").getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});await p.mouse.move(zr[0],zr[1]);await p.mouse.wheel(0,-300);await p.waitForTimeout(150);await p.mouse.wheel(0,-300);await p.waitForTimeout(200);
const tz2=await p.evaluate(()=>zNow53($(".fy53")));T(tz&&tz2>tz.z,"the wheel zooms the tree in ("+tz.z+" → "+tz2+")");
await p.mouse.down();await p.mouse.move(zr[0]-250,zr[1]-80,{steps:8});await p.mouse.up();const sc=await p.evaluate(()=>{const zv=$(".fy53 .zv53");return [zv.scrollLeft,zv.scrollTop];});
T(sc[0]>0||sc[1]>0,"a drag moves the zoomed tree "+JSON.stringify(sc));await p.mouse.wheel(0,600);await p.waitForTimeout(200);T(await p.evaluate(()=>zNow53($(".fy53")))<tz2,"the wheel zooms out");
await p.evaluate(()=>{G.ui.fz53=null;});
/* 7. the seat picker */
await p.evaluate(()=>{G.rep.honour=6;G.rep.image=6;G.rep.fear=6;G.rep.respect=6;G.rep.cred=6;if(typeof V9P!=="undefined")try{V9P.t=-1;}catch(e){}manage("ops","The Flow");});await p.waitForTimeout(500);await p.click('#v-ops [data-cm37]');await p.waitForTimeout(300);
const sp=await p.evaluate(()=>({tabs:$$("#modal [data-t98]").length,rows:$$("#modal .r98").length,g:$$("#modal .r98.g").length,r:$$("#modal .r98.r").length,o:$$("#modal .r98.o").length}));
T(sp.tabs===6&&sp.rows>3,"the seat picker has Everyone and five tabs (Friends of the family since v130), and a list (v107) "+JSON.stringify(sp));T(sp.g>=1,"green marks the family who are interested (v100: green interested, orange needs convincing)");
const fit=await p.evaluate(()=>[...$$("#modal .r98:not(.hj106)")].filter(x=>!x.querySelector(".no130")).map(x=>+x.querySelector(".ft98 b").textContent));T(fit.every((v,i)=>!i||v<=fit[i-1]),"the family is listed best to worst (the ✕ NOT FOR A SEAT rows stand last, whatever their fit — v130; since v133 a person of the world is read with his skills)");
await p.click('#modal .dd280[data-dd280="t98"]')/* v280: FROM is a drop-down */;await p.click('#modal [data-t98="rec"]');await p.waitForTimeout(200);const rec=await p.evaluate(()=>({n:$$("#modal .r98").length,first:($("#modal .r98 .nm98 b")||{}).textContent}));if(!rec.n)console.log("DBG",await p.evaluate(()=>{try{const P=v9Pool()||[];return [P.length,P.filter(c=>(G.hired||{})[c.id]).length,P.map(c=>{const R=RSRC.find(s=>s.id===c.src);let lk="";try{lk=R&&R.lock&&R.lock();}catch(e){lk="err";}return c.src+(R?(R.story?":story":"")+(lk?":lock="+lk:""):":nosrc")+(c.roles?":"+c.roles.join("/"):"");}).slice(0,10),JSON.stringify(G.ui.s98)];}catch(e){return e.message;}}));T(rec.n>0&&rec.n<=20,"Recruits: the twenty best at most (v133: The Well reads the world; ten before) ("+rec.n+")");
await p.click('#modal [data-rf98]');await p.waitForTimeout(200);T(await p.evaluate(f=>($("#modal .r98 .nm98 b")||{}).textContent!==f,rec.first),"🔄 brings a new face");
await p.click('#modal .dd280[data-dd280="t98"]')/* v280: FROM is a drop-down */;await p.click('#modal [data-t98="crew"]');await p.waitForTimeout(200);await p.fill('#modal .q98','zzzz');await p.waitForTimeout(200);T(await p.evaluate(()=>$$("#modal .r98").length===0),"the search box filters our people");await p.fill('#modal .q98','');await p.waitForTimeout(150);
await p.click('#modal .dd280[data-dd280="t98"]')/* v280: FROM is a drop-down */;await p.click('#modal [data-t98="con"]');await p.waitForTimeout(200);T(await p.evaluate(()=>!!$("#modal .f98")),"Connections can be filtered");
await p.click('#modal .dd280[data-dd280="t98"]')/* v280: FROM is a drop-down */;await p.click('#modal [data-t98="fam"]');await p.waitForTimeout(200);const who=await p.evaluate(()=>{const r=$("#modal .r98.g");return r?r.querySelector(".nm98 b").textContent:"";});
await p.evaluate(()=>{const b=$("#modal .r98.g [data-pk98]");if(b)b.click();});await p.waitForTimeout(300);
T(await p.evaluate(()=>!!cmd43c("Los Angeles")),"a family member picked becomes the commander ("+who+")");
/* the Wall's empty seats open the picker */
await p.evaluate(()=>{$("#modal").classList.remove("on");manage("crew","Wall");});await p.waitForTimeout(400);const st=await p.$('[data-st26]');
if(st){await st.click();await p.waitForTimeout(300);T(await p.evaluate(()=>!!$("#modal.on .st98")),"a click on an empty seat of the Wall opens the seat picker");await p.evaluate(()=>$("#modal").classList.remove("on"));}
/* FILL AUTOMATICALLY on a vehicle */
await p.evaluate(()=>{v10Buy("van");const f=G.fleet[G.fleet.length-1];fleetPop43("f:"+f.id);});await p.waitForTimeout(300);
if(await p.$('#modal #au43b')){await p.click('#modal #au43b');await p.waitForTimeout(200);T(await p.evaluate(()=>!!$("#modal.on .fl98p")),"Fill automatically asks: the best recruits or one of ours");
	await p.click('#fo98');await p.waitForTimeout(200);T(await p.evaluate(()=>!!$("#modal.on .st98")),"ONE OF OURS opens the seat picker");
	const before=await p.evaluate(()=>G.fleet[G.fleet.length-1].crew.length);await p.evaluate(()=>{const b=$("#modal [data-pk98]:not(.cv100b)");if(b)b.click();});await p.waitForTimeout(300);
	T(await p.evaluate(b=>G.fleet[G.fleet.length-1].crew.length>b&&!!$("#modal.on")&&!$("#modal .st98"),before),"the pick sits in the vehicle and the vehicle's window comes back");}
else T(false,"the van's window has Fill automatically");
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 8. the new corner crew */
await p.evaluate(()=>{G.crew.filter(n=>n!=="Luis Virelli").forEach(n=>{if(crewStatus(n)==="idle")G.crewState[n]={st:"busy test",until:1e9};});G.sc24.drv.sla=G.sc24.drv.sla||[];
 const f=G.fleet.find(x=>VBY[x.v].c==="car")||(v10Buy("beater"),G.fleet[G.fleet.length-1]);crewOpen25("sla");});await p.waitForTimeout(300);
const nc=await p.evaluate(()=>({pick:!!$("#pk98b"),car:$("#nv25")?$("#nv25").value:"none",carTxt:$("#nv25")?$("#nv25").selectedOptions[0].textContent:""}));
T(nc.pick,"nobody free: a PICK A LEADER button");T(nc.car==="none"||(nc.car!==""&&nc.carTxt.length>0),"the car fills itself ("+nc.car+": "+nc.carTxt+")");
await p.click('#pk98b');await p.waitForTimeout(300);await p.click('#modal .dd280[data-dd280="t98"]')/* v280: FROM is a drop-down */;await p.click('#modal [data-t98="rec"]');await p.waitForTimeout(200);await p.evaluate(()=>{const b=$("#modal [data-pk98]");if(b)b.click();});await p.waitForTimeout(400);
T(await p.evaluate(()=>!!$("#modal .nc25")&&!!$("#nh25").value),"a hired leader comes back into the new corner crew ("+await p.evaluate(()=>$("#nh25")&&$("#nh25").value)+")");
await p.screenshot({path:'shots/v98_corner.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 9. The Flow */
await p.evaluate(()=>{G.crew.forEach(n=>{if((G.crewState[n]||{}).st==="busy test")G.crewState[n]={st:"idle",until:0};});for(let i=0;i<10;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}manage("ops","The Flow");});await p.waitForTimeout(500);
const fl=await p.evaluate(()=>({rows:$$(".fl98").length,ar:$$(".fl98 .ar98").length,dots:$$(".fl98 .dt98").length,sum:($(".fl98 .sm98")||{}).textContent||"",kg:[...$$(".fl98 .ar98 .al98 b")].map(x=>x.textContent),seats:$$(".fl98 .es98").length,vac:$$(".fl98 .sfc29 [data-vac29]").length,text:document.querySelector("#v-ops").innerText}));
T(fl.rows>=1&&fl.ar===4*fl.rows,"every set has four arrows ("+fl.ar+")");T(fl.dots>0,"dots move along the arrows");T(/in .* kg\/wk .* bagged .* sold .* a week/.test(fl.sum),"one summary line a set: "+fl.sum.slice(0,140));
T(fl.kg.some(x=>parseFloat(x)>0),"the arrows carry kilos "+fl.kg.join(" | "));T(fl.vac<=4,"the empty seats are at most the four places of the square");T(!/\bstash\b/i.test(fl.text),"no 'stash' on The Flow");
const d0=fl.kg.join("|");await p.evaluate(()=>{for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}renderPage("ops");});const d1=await p.evaluate(()=>[...$$(".fl98 .ar98 .al98 b")].map(x=>x.textContent).join("|"));T(d0!==d1,"the numbers move with the days");
await p.evaluate(()=>{const o=G.own.find(x=>x.k==="trap");if(o){runDists37(o).forEach(d=>{G.sc24.drv[d]=[];});}renderPage("ops");});
const bn=await p.evaluate(()=>({bn:$$(".fl98 .bn98").length,sum:($(".fl98 .sm98")||{}).textContent,f:(()=>{try{const o=G.own.find(x=>x.k==="trap");const F=flow98(o,G.sc24.crews?G.sc24.crews.filter(c=>c.house===o.id):[]);return JSON.stringify({need:F.need,bagCap:F.bagCap,inWk:F.inWk,run:F.run,runNeed:F.runNeed,low:F.low,cap:cap29(o)});}catch(e){return e.message;}})()}));
T(bn.bn>0&&/⚠/.test(bn.sum),"the bottleneck is red with a reason "+(bn.bn?"":JSON.stringify(bn)));
await p.screenshot({path:'shots/v98_flow.png',clip:{x:0,y:240,width:2560,height:520}});
/* the word */
const words=[];for(const t of ["ops","fin","logistics","crew","missions"]){await p.evaluate(t=>showTab(t),t);await p.waitForTimeout(150);words.push(...await p.evaluate(t=>(document.querySelector("#v-"+t).innerText.match(/[^\n]{0,30}\bstash\b[^\n]{0,20}/gi)||[]).map(x=>t+": "+x),t));}
T(!words.length,"no 'stash' on the main pages "+JSON.stringify(words.slice(0,3)));
/* old save */
await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.ui.s98;localStorage.setItem(SAVE_KEY,JSON.stringify(g));});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
T(await p.evaluate(()=>!!G&&$("#bplay").textContent==="❚❚"),"an old save loads");
/* map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(2500);
T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&$("#bplay").textContent==="❚❚"),"the map window: the pause button");
await mw.click('#timectl [data-sp="2"]');await p.waitForTimeout(600);T(await p.evaluate(()=>G.playing&&G.speed===2),"×2 in the map window starts the game");await mw.click('#bplay');await p.waitForTimeout(600);T(await p.evaluate(()=>!G.playing),"❚❚ in the map window pauses it");
T(errs.length===0,"no page errors "+JSON.stringify(errs.slice(0,4)));console.log(`\nv98: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
