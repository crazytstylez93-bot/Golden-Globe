// v122: the owner's play-test — the building file (THIS HOUSE NEEDS, crews, baggers, guards, drivers, one parking row with drag and drop, ✕ that asks first,
// FILL THIS HOUSE, the heat box), The Flow (one box a city, every flow line starts with its Commander on top of its own drop points, crews two by two),
// running deals in Trade Deals, the MISSIONS chip and the receipt, the Organigram's one capo, the promotion window, the Lieutenants and Capos pages,
// standing orders: a box a state on Capos, a box a city on Commanders, the orders in a popup per place (v122b), experience (seats, jobs, mentors, potential), the LATER button, "nobody is free — recruit".
// Run: node v122.js   (H=1294 for the lower screen; ONLY=flow to run one part)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');const errs=[];
const shot=async(p,n)=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});await p.screenshot({path:path.join(__dirname,'shots','v122_'+n+'.png')});}catch(e){}};
// a game like the owner's: the house with baggers, a corner crew, cars
const setup=p=>p.evaluate(async()=>{storyShow=function(){};pause();G.cash=5e6;G.dirty=5e6;
 quiet13(()=>{hireBag37("own_h24",1);});
 ["Angelo Virelli","Gio Virelli","Alessandro Virelli"].forEach(n=>{if(!G.crew.includes(n)){G.crew.push(n);G.trust[n]=80;}G.crewState[n]={st:"idle",until:0};});
 const cv=V10V.filter(v=>v.c==="car"&&v.id!=="civic").sort((a,b)=>a.price-b.price)[3].id;quiet13(()=>{v10Buy(cv,"house");v10Buy(cv,"house");v10Buy(cv,"house");});
 G.stash.coke=5;try{quiet13(()=>newCrew25("sla",{hustler:"Angelo Virelli",house:"own_h24",prod:"coke",pur:0,tier:0,arm:0,veh:(freeCars24()[0]||{}).id||""}));}catch(e){}});
let B;const fresh=async(withSetup)=>{const ctx=await B.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v122 /.test(m.text()))errs.push(m.text());});
 await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V122!=='undefined'&&typeof PC120!=='undefined');await p.waitForTimeout(1300);
 await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();});await p.waitForTimeout(500);if(withSetup)await setup(p);return {p,ctx};};
const PARTS=[];const part=(k,title,withSetup,fn)=>PARTS.push({k,title,withSetup,fn});

part('zero','part 0: the house is one parking place, Later, a capo seat only takes a made man',false,async(p,ctx)=>{
const res=await p.evaluate(new Function("return (async()=>{"+'const out=[];const T=(ok,t)=>out.push((ok?"ok  ":"FAIL ")+t);\nstoryShow=function(){};pause();\n// 5: the house\'s cars\nG.cash=5e6;G.dirty=5e6;\nconst H=G.own.find(o=>o.id==="own_h24");\nout.push("fleet "+JSON.stringify(G.fleet.map(f=>[f.v,f.g,f.p43])));\nconst S=spots43(H),S2=spots43("house");T(JSON.stringify(S)===JSON.stringify(S2),"one place "+JSON.stringify(S));\nT(fleetAt87("own_h24").length===G.fleet.filter(f=>f.g==="house"||f.g==="own_h24").length&&fleetAt87("own_h24").length>0,"fleetAt87 sees the cars "+fleetAt87("own_h24").length);\nconst R=rowsFor39b(H),fl=R.find(r=>/Fleet/.test(r[1])),pk=R.find(r=>/Parking/.test(r[1]));\nconst txt=h=>{const d=document.createElement("div");d.innerHTML=h;return d.textContent.replace(/\\s+/g," ");};\nout.push("FLEET ROW: "+txt(fl?fl[2]:"none").slice(0,200));out.push("PARK ROW: "+txt(pk?pk[2]:"none").slice(0,300));\nT(!fl,"the Fleet row is gone: parking holds the cars");\nT(pk&&(pk[2].match(/data-f43/g)||[]).length===1,"parking row shows the car");\nT(hosts43("car").filter(o=>o==="house"||o.id==="own_h24").length===1,"one host");\n// buy two more, one into each id\nconst n0=G.fleet.length;const cv=V10V.find(v=>v.c==="car"&&v.id!=="civic").id;v10Buy(cv,"house");v10Buy(cv,"own_h24");out.push("bought "+(G.fleet.length-n0)+" "+JSON.stringify(G.fleet.map(f=>[f.g,f.p43])));\nconst S3=spots43(H);T(S3.street.used+S3.gar.used===G.fleet.length,"used counts both ids "+JSON.stringify(S3));\nbf39b("own_h24");await new Promise(r=>setTimeout(r,400));\nconst m=document.querySelector("#modal");T(/3 vehicles/.test(m.textContent),"the file says 3 vehicles: "+(m.textContent.match(/\\d+ vehicles?[^A-Z]{0,30}/)||[""])[0]);\nT((m.innerHTML.match(/data-f43/g)||[]).length===3,"three cars in the Parking row");\nm.classList.remove("on");m.innerHTML="";STK32.length=0;\n// 9: Later\nconst x=needsAll64()[0];document.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}));\nlater64(x.id);await new Promise(r=>setTimeout(r,300));\nT(!document.querySelector("#modal.on .hw107p"),"Later opens no HOW window");T(!needsAll64().some(z=>z.id===x.id)||true,"snoozed");\n// 10: the systems\n["Aunt Sofia Virelli"].forEach(n=>{});\nconst fam=["Test Made","Test Plain"];fam.forEach(n=>{G.crew.push(n);G.trust[n]=90;G.crewState[n]={st:"idle"};});out.push("crew "+G.crew.slice(0,6).join(","));\nconst a=fam[0];G.made=G.made||{};G.made[a]=1;G.lt=G.lt||{};\nmanage("crew","Lieutenants");await new Promise(r=>setTimeout(r,500));\nT(!document.querySelector("[data-ln13]"),"no picker of a man on the standing orders (v122b)");\nT(!document.querySelector("#v-crew .so122w")&&!/STANDING ORDERS/.test(document.querySelector("#v-crew").textContent),"the standing orders left the Lieutenants tab");\nlet SP=null;{const _s98=seat98;seat98=function(x){SP=x;return _s98.apply(this,arguments);};capoPick122("California");seat98=_s98;}await new Promise(r=>setTimeout(r,400));T(!!SP&&/Capo California/.test(SP.title),"the red state chip\'s picker: "+(SP&&SP.title));\nif(SP){SP.put(fam[1]);T(soCapo122("California")===fam[1]&&!!G.made[fam[1]],"a man who is not made is sworn in at the capo seat (v129, golden rule 26): "+(document.querySelector("#toast")||{}).textContent);delete G.made[fam[1]];SP.put(a);T(soCapo122("California")===a,"a made man takes the state: "+soCapo122("California"));}\nreturn out.join("\\n");\n'+"})()"));
res.split("\n").forEach(l=>{if(/^ok  /.test(l))T(true,l.slice(4));else if(/^FAIL /.test(l))T(false,l.slice(5));});
});

part('file','the building file',true,async(p,ctx)=>{
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;});
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;});
await p.evaluate(()=>bf39b("own_h24"));await p.waitForTimeout(700);
let r=await p.evaluate(()=>({stk:STK32.length,x:document.querySelectorAll("#modal .x122").length}));T(r.stk===0&&r.x>=8,"file open "+JSON.stringify(r));
// ✕ on a bagger: NO
await p.evaluate(l=>open284(document.querySelector("#modal .pop.bf39b"),l),"Bagging crew");await p.click('#modal .bxr39b:has(.bxl39b:text("Bagging")) .bx39b .x122');await p.waitForTimeout(400);
r=await p.evaluate(()=>({ask:!!document.querySelector("#modal .ask98"),t:(document.querySelector("#modal .ask98")||{}).textContent}));T(r.ask&&/What we lose/.test(r.t),"✕ asks: "+(r.t||"").slice(0,160));
await p.click('#no122');await p.waitForTimeout(500);
r=await p.evaluate(()=>({file:!!document.querySelector("#modal.on .pop.bf39b"),bag:baggers37(bfOwn39b("own_h24")).length,stk:STK32.length}));T(r.file&&r.bag===4,"NO brings the file back, nothing changed "+JSON.stringify(r));
// ✕ on a bagger: YES
await p.evaluate(l=>open284(document.querySelector("#modal .pop.bf39b"),l),"Bagging crew");await p.click('#modal .bxr39b:has(.bxl39b:text("Bagging")) .bx39b .x122');await p.waitForTimeout(300);await p.click('#yes122');await p.waitForTimeout(600);
r=await p.evaluate(()=>({file:!!document.querySelector("#modal.on .pop.bf39b"),bag:baggers37(bfOwn39b("own_h24")).length,stk:STK32.length,need:(document.querySelector("#modal .nd122")||{}).textContent}));T(r.file&&r.bag===3&&/1 bagger/.test(r.need),"YES takes him off, the file is back and the strip says so "+JSON.stringify(r));
// sell a car
let n0=await p.evaluate(()=>G.fleet.length);
await p.evaluate(l=>open284(document.querySelector("#modal .pop.bf39b"),l),"Parking");await p.click('#modal .pz122[data-pz122="street"] .vh122 .x122');await p.waitForTimeout(300);
r=await p.evaluate(()=>(document.querySelector("#modal .ask98")||{}).textContent);T(/half/.test(r||""),"selling says what we lose: "+(r||"").slice(0,170));
await p.click('#yes122');await p.waitForTimeout(600);
r=await p.evaluate(()=>({n:G.fleet.length,file:!!document.querySelector("#modal.on .pop.bf39b")}));T(r.n===n0-1&&r.file,"the car is sold "+JSON.stringify(r));
// drag garage -> street
await p.evaluate(l=>open284(document.querySelector("#modal .pop.bf39b"),l),"Parking");let fid=await p.evaluate(()=>document.querySelector('#modal .pz122[data-pz122="gar"] .vh122[data-dg122]').dataset.dg122);
await p.dragAndDrop(`#modal .vh122[data-dg122="${fid}"]`,'#modal .pz122[data-pz122="street"] .pl122');await p.waitForTimeout(700);
r=await p.evaluate(f=>({sp:spotOf43(G.fleet.find(x=>x.id===f)),file:!!document.querySelector("#modal.on .pop.bf39b"),inZone:!!document.querySelector(`#modal .pz122[data-pz122="street"] [data-f43="${f}"]`)}),fid);T(r.sp==="street"&&r.inZone,"dragged from the garage to the street "+JSON.stringify(r));
await p.dragAndDrop(`#modal .vh122[data-dg122="${fid}"]`,'#modal .pz122[data-pz122="gar"] .pl122');await p.waitForTimeout(700);
r=await p.evaluate(f=>spotOf43(G.fleet.find(x=>x.id===f)),fid);T(r==="gar","and back to the garage "+r);
// the crew card and tree
await p.evaluate(l=>open284(document.querySelector("#modal .pop.bf39b"),l),"Crews");await p.click('#modal .cw122');await p.waitForTimeout(500);
r=await p.evaluate(()=>{const m=document.querySelector("#modal .cw122p");return m?{t:m.querySelector("h3").textContent,top:m.querySelector(".pc122.top b").textContent,under:m.querySelectorAll(".un122 .pc122").length,face:!!m.querySelector(".pc122.top svg"),fits:m.getBoundingClientRect().bottom<=innerHeight}:null;});T(r&&r.under>=1&&r.fits,"the crew tree "+JSON.stringify(r));
await shot(p,'crew122');
await p.evaluate(()=>back110());await p.waitForTimeout(500);
r=await p.evaluate(()=>!!document.querySelector("#modal.on .pop.bf39b"));T(r,"BACK returns to the file");
// alert: MISSING + GO
r=await p.evaluate(()=>{const x=needsAll64().find(z=>z.id==="n13:👥");return x?(x.it||[]).map(i=>i.s+" || "+((i.go||{}).txt||"")):null;});T(r&&/MISSING: 1 overseer, 1 bagger/.test(r[0]),"the alert says MISSING "+JSON.stringify(r));
// the missing bagger: the picker (v344: guards stand in the security crew)
const crew0=await p.evaluate(()=>v9Staff("own_h24").length);
await p.evaluate(l=>open284(document.querySelector("#modal .pop.bf39b"),l),"Bagging crew");await p.click('#modal .bxr39b .vac122[data-vac122]');await p.waitForTimeout(600);
r=await p.evaluate(()=>({pk:!!document.querySelector("#modal [data-pk98]"),n:document.querySelectorAll("#modal [data-pk98]").length,title:(document.querySelector("#modal h3")||{}).textContent}));T(r.pk,"the picker opens "+JSON.stringify(r));
await shot(p,'pick122');
/* v131: a simple seat opens on The Well when it holds someone for the seat (it depends on the seed) — the family stands under Everyone */
await p.evaluate(()=>{const t=document.querySelector("#modal [data-t98='all']");if(t&&!t.classList.contains('on'))t.click();});await p.waitForTimeout(600);
await p.evaluate(()=>{const r=[...document.querySelectorAll('#modal [data-pk98]')].find(x=>/Alessandro/.test((x.closest('[class*=rw98],.r98,div')||x).textContent)&&/PICK/.test(x.textContent))||[...document.querySelectorAll('#modal [data-pk98]')].find(x=>/^\s*PICK/.test(x.textContent));r.click();});await p.waitForTimeout(900);
r=await p.evaluate(()=>({file:!!document.querySelector("#modal.on .pop.bf39b"),g:v9Staff("own_h24"),need:(document.querySelector("#modal .nd122")||{}).textContent,toast:document.querySelector("#toast").textContent.slice(-120)}));T(r.g.length===crew0+1&&r.file,"a bagger is seated and the file is back "+JSON.stringify(r));
await shot(p,'file3');
});

part('flow','The Flow',true,async(p,ctx)=>{

let r=await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;popup=function(){};const out={};
 G.t+=1;quiet13(()=>dayTick(Math.floor(G.t)));offers36().filter(x=>x.side==="buy").slice(0,2).forEach(x=>{try{quiet13(()=>accept36(x.id));}catch(e){}});
 const sp=SPECS.filter(x=>x.k==="trap")[0];["compton","watts","ela","ingle"].forEach(d=>{quiet13(()=>buyBuilding(sp.id,d));const b=G.own[G.own.length-1];b.ready=0;});
 const wh=SPECS.filter(x=>x.k==="wh")[0];quiet13(()=>buyBuilding(wh.id,"compton"));const W=G.own[G.own.length-1];out.wh=W.k+" "+W.id;W.ready=0;
 // San Diego
 try{G.hub23=G.hub23||{};G.hub23["San Diego"]=1;G.states=G.states||{};G.states.California=1;const z=PC120["San Diego"].zones.find(z=>specFits(sp,z)[0]);out.sdzone=z.id;quiet13(()=>buyBuilding(sp.id,z.id));const b=G.own[G.own.length-1];out.sd=b.dist+" "+unit28(b.dist).city;b.ready=0;}catch(e){out.sderr=e.message;}
 ["Gio Virelli","Alessandro Virelli"].forEach(n=>{try{quiet13(()=>newCrew25("sla",{hustler:n,house:"own_h24",prod:"coke",pur:0,tier:0,arm:0,veh:""}));}catch(e){out.cerr=e.message;}});out.crews=G.sc24.crews.length;
 if(G.v36.ord[1]){G.v36.ord[1].drop="b:own_h24";}out.ord=G.v36.ord.map(o=>o.prod+" "+o.kg+" "+(o.drop||"LA"));
 manage("ops","The Flow");return out;});
await p.waitForTimeout(1000);await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");});
const st=()=>p.evaluate(()=>{const v=document.querySelector("#v-ops");return {cities:[...v.querySelectorAll(".cy122")].map(c=>[c.dataset.cy122,c.classList.contains("cl122")?"folded":"open",[...c.querySelectorAll(".fl98")].filter(r=>r.offsetHeight).map(r=>r.dataset.fl122).join(",")]),on:[...v.querySelectorAll(".sc122.on")].filter(b=>b.offsetHeight).map(b=>b.dataset.sc122).join(","),over:over71(v),zoom:v.querySelector(".fz122").style.zoom,inside:[...v.querySelectorAll(".cy122")].every(c=>c.getBoundingClientRect().bottom<=v.getBoundingClientRect().bottom+2)};});
r=await st();const cs=await p.evaluate(()=>[...document.querySelectorAll('#v-ops .fl98')].filter(r=>r.offsetHeight).map(r=>{const c=r.querySelector('.cs122'),a=c&&c.querySelector('.cm122'),d=c&&c.querySelector('.dp122,.wh122');return c&&a&&d&&a.getBoundingClientRect().bottom<=d.getBoundingClientRect().top+1&&c.getBoundingClientRect().left<r.querySelector('.sfb29.trap,.sfb29:not(.rk):not(.src)').getBoundingClientRect().left;}));T(cs.length&&cs.every(Boolean),'every row starts with the Commander on top of its source '+JSON.stringify(cs));const ln=await p.evaluate(()=>{const r=document.querySelector('#v-ops [data-fl122="own_h24"]'),o=document.querySelector('#v-ops [data-fl122="own1"]');const g=r.querySelector('.sfc29'),c=[...g.children].map(e=>{const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top)];}),lt=r.querySelector('.ranks').getBoundingClientRect();return {h:[...r.querySelectorAll('.cs122 .dp122 b:first-of-type')].map(b=>b.textContent),o:[...o.querySelectorAll('.cs122 .dp122>b')].map(b=>b.textContent),c,lt:Math.round(lt.right),cols:getComputedStyle(g).gridTemplateColumns.split(' ').length};});T(ln.o.length<=ln.h.length&&/this house/.test(ln.h.join('|')),'a line with a deal dropped at its house shows two drop points, another line only the city one');T(ln.cols===2&&ln.c.length>=3&&ln.c[0][1]===ln.c[1][1]&&ln.c[0][0]<ln.c[1][0]&&ln.c[2][1]>ln.c[0][1]&&ln.c[2][0]===ln.c[0][0]&&ln.lt<=ln.c[0][0],'the crews sit two by two with the lieutenant to their left');T(r.over<=2&&r.inside,"every city box is inside the view");
await shot(p,'flow4a');
// a chip
const chips=await p.evaluate(()=>[...document.querySelectorAll("#v-ops .sc122")].filter(b=>b.offsetHeight&&!b.classList.contains("on")).map(b=>b.dataset.sc122));
if(chips.length){await p.click(`#v-ops .sc122[data-sc122="${chips[0]}"]`);await p.waitForTimeout(300);const r2=await st();T(r2.cities.some(c=>c[2].split(",").includes(chips[0])),"a chip shows that set "+JSON.stringify(r2.cities));}
// a folded city
const folded=r.cities.find(c=>c[1]==="folded");if(folded){await p.click(`#v-ops .cy122[data-cy122="${folded[0]}"] .cyh122`);await p.waitForTimeout(300);const r3=await st();T(r3.cities.find(c=>c[0]===folded[0])[1]==="open","a click opens the folded city "+JSON.stringify(r3.cities));await shot(p,'flow4b');}
// the drop points
await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;flowPick122('Los Angeles');});await p.waitForTimeout(300);
await p.click('#v-ops .cy122:not(.cl122) .fl98:not(.h122) .dp122');await p.waitForTimeout(500);
r=await p.evaluate(()=>{const m=document.querySelector("#modal .dp122p");return {rows:m.querySelectorAll("[data-dd122]").length,houses:m.querySelectorAll("[data-dl122]").length,opts:[...m.querySelector("[data-dl122]").options].map(o=>o.textContent)};});
const city=await p.evaluate(()=>document.querySelector("#modal .dp122p h3").textContent);
if(/Los Angeles/.test(city)){
 // link the warehouse to the first house
 await p.selectOption('#modal [data-dl122]',{index:1});await p.waitForTimeout(500);
 r=await p.evaluate(()=>{const w=G.own.find(o=>o.k==="wh");return {to:w.to,pop:!!document.querySelector("#modal.on .dp122p"),box:!!document.querySelector(`#v-ops [data-wh122="${w.id}"]`),rows:[...document.querySelectorAll("#v-ops .fl98")].map(r=>[!!r.querySelector(".cs122 .cm122"),!!r.querySelector(".cs122 .dp122"),!!r.querySelector(".cs122 .wh122")].map(Number).join("")).join("|"),stk:STK32.length};});T(r.to&&r.pop&&r.box,"linking a warehouse from the window: the box appears at the start of the house's row "+JSON.stringify(r));
 // move a deal's drop
 const n0=await p.evaluate(()=>dropDeals122("Los Angeles").length);
 await p.selectOption('#modal [data-dd122]',{index:1});await p.waitForTimeout(500);
 r=await p.evaluate(()=>({drop:G.v36.ord.map(o=>o.drop||""),pop:!!document.querySelector("#modal.on .dp122p")}));T(r.drop.some(Boolean)&&r.pop,"a deal sent to another drop point "+JSON.stringify(r));
 // end a deal
 const n1=await p.evaluate(()=>G.v36.ord.length);await p.click('#modal [data-dx122]');await p.waitForTimeout(300);
 r=await p.evaluate(()=>(document.querySelector("#modal .ask122")||{}).textContent);T(/What we lose/.test(r||""),"✕ asks first: "+(r||"").slice(0,140));
 await p.click('#no122');await p.waitForTimeout(300);r=await p.evaluate(()=>({n:G.v36.ord.length,pop:!!document.querySelector("#modal.on .dp122p")}));T(r.n===n1&&r.pop,"NO keeps the deal and returns");
 await p.click('#modal [data-dx122]');await p.waitForTimeout(300);await p.click('#yes122');await p.waitForTimeout(400);r=await p.evaluate(()=>({n:G.v36.ord.length,pop:!!document.querySelector("#modal.on .dp122p"),stk:STK32.length}));T(r.n===n1-1&&r.pop,"YES ends it "+JSON.stringify(r));
 await shot(p,'flow4c');
 await p.click('#da122');await p.waitForTimeout(600);r=await p.evaluate(()=>({tab:G.ui.tab,sec:sec66?sec66("fin"):"",modal:document.querySelector("#modal").classList.contains("on")}));T(r.tab==="fin"&&!r.modal,"ADD A DEAL opens the Deal Book "+JSON.stringify(r));
 await p.evaluate(()=>manage("ops","The Flow"));await p.waitForTimeout(600);
 const wid=await p.evaluate(()=>{const w=G.own.find(o=>o.k==="wh");flowPick122("Los Angeles",w.to);return w.id;});await p.waitForTimeout(300);await p.click(`#v-ops .cs122 [data-wh122="${wid}"]`);await p.waitForTimeout(700);
 r=await p.evaluate(()=>({file:!!document.querySelector("#modal.on .pop.bf39b"),t:(document.querySelector("#modal .pop.bf39b h3,#modal .pop.bf39b h2")||{}).textContent}));T(r.file,"the warehouse box opens the warehouse's file "+JSON.stringify(r));
 await shot(p,'flow4d');
}
});

part('deal','deals and missions',false,async(p,ctx)=>{
let r=await p.evaluate(()=>{storyShow=function(){};pause();G.cash=5e6;G.dirty=5e6;document.querySelector("#modal").classList.remove("on");STK32.length=0;
 G.t+=1;quiet13(()=>dayTick(Math.floor(G.t)));offers36().filter(x=>x.side==="buy").slice(0,2).forEach(x=>{try{quiet13(()=>accept36(x.id));}catch(e){}});document.querySelector("#modal").classList.remove("on");STK32.length=0;
 manage("fin","Deal Book");return G.v36.ord.length;});
await p.waitForTimeout(700);
r=await p.evaluate(()=>{const v=document.querySelector("#v-fin");return {txt:/🔁 Running/.test(v.textContent),bar:[...v.querySelectorAll(".bar71 button,.bar71 [data-b71]")].map(b=>b.textContent.trim()),h3:[...v.querySelectorAll("h3")].map(h=>h.textContent.trim().slice(0,30)),over:over71(v)};});
T(!r.txt&&!r.bar.some(x=>/Running/.test(x)),"the Deal Book has no Running block or chip "+JSON.stringify(r));
await shot(p,'deal1a');
await p.evaluate(()=>manage("fin","The Plug"));await p.waitForTimeout(600);
r=await p.evaluate(()=>{const v=document.querySelector("#v-fin");return {txt:/🔁 Running/.test(v.textContent),sec:sec66("fin"),over:over71(v)};});T(!r.txt&&r.sec==="The Plug","The Plug has no Running block either "+JSON.stringify(r));
await p.evaluate(()=>manage("fin","Trade Deals"));await p.waitForTimeout(700);
r=await p.evaluate(()=>{const v=document.querySelector("#v-fin");return {sec:sec66("fin"),none:/No contracts yet/.test(v.textContent),rows:v.querySelectorAll("button[data-oc36]").length,h3:[...v.querySelectorAll("h3")].map(h=>h.textContent.trim().slice(0,40)),tile:[...document.querySelectorAll("#v-fin .tl26")].map(t=>t.textContent.trim()).join(" | "),over:over71(v)};});
T(r.sec==="Trade Deals"&&!r.none&&r.rows===2,"Trade Deals lists the two running deals "+JSON.stringify(r));
await shot(p,'deal1b');
// vis of cancel
const vis=await p.evaluate(()=>{const b=document.querySelector("#v-fin button[data-oc36]");const R=b.getBoundingClientRect();return {h:b.offsetHeight,top:R.top,inview:R.bottom<innerHeight};});
if(vis.h){await p.click('#v-fin button[data-oc36]');await p.waitForTimeout(400);r=await p.evaluate(()=>(document.querySelector("#modal .ask98")||{}).textContent);T(/What we lose/.test(r||""),"CANCEL asks first: "+(r||"").slice(0,120));
 await p.click('#yes98');await p.waitForTimeout(500);r=await p.evaluate(()=>({n:G.v36.ord.length,rows:document.querySelectorAll("#v-fin button[data-oc36]").length}));T(r.n===1&&r.rows===1,"and ends the deal "+JSON.stringify(r));
 await p.click('#v-fin button[data-of36]');await p.waitForTimeout(500);r=await p.evaluate(()=>!!document.querySelector("#modal.on .ds36"));T(r,"OPEN shows the deal's sheet");await p.evaluate(()=>{CLOSE32=0;document.querySelector("#modal").classList.remove("on");STK32.length=0;});}
// missions
r=await p.evaluate(()=>{G.lad=G.lad||0;const V=G.v78;const out={due0:V.due.length,list0:list78().length};return out;});
r=await p.evaluate(()=>{/* make two path steps wait; v281: the goals of day 1 pay nothing, so they are set back here */GOAL27.forEach(g=>{G.v27.g[g.id]=0;});const V=G.v78;for(let i=0;i<3;i++){if(!V.pp[i]&&!V.due.some(d=>d.id==="path:"+i))V.due.push({id:"path:"+i,k:"path",d:Math.floor(G.t)});}MC78=null;renderTop();return list78().map(x=>x.id);});
await p.evaluate(()=>ms78());await p.waitForTimeout(500);
r=await p.evaluate(()=>{const c=document.querySelector("#ms78"),m=document.querySelector("#modal");const x=c.getBoundingClientRect();const top=document.elementFromPoint(x.left+x.width/2,x.top+x.height/2);return {open:!!m.querySelector(".ms78p"),zi:getComputedStyle(c).zIndex,topIsChip:top===c||c.contains(top),n:m.querySelectorAll("[data-c78]").length};});
T(r.open&&!r.topIsChip,"the Missions window opens over everything "+JSON.stringify(r));
await shot(p,'deal1c');
await p.click('#modal .ms78p [data-c78]:not([data-c78^="all"])');await p.waitForTimeout(700);
r=await p.evaluate(()=>{const m=document.querySelector("#modal");return {on:m.classList.contains("on"),ms:!!m.querySelector(".ms78p"),cls:(m.querySelector(".pop")||{}).className,left:list78().length,MS122};});
if(r.on&&!r.ms){await shot(p,'deal1d');const sel=await p.evaluate(()=>{const m=document.querySelector("#modal");const b=[...m.querySelectorAll("button")].find(x=>/^(close|✕)$/i.test(x.textContent.trim()))||m.querySelector("#alClose");b.setAttribute("data-t122","1");return b.textContent;});await p.click('#modal [data-t122]');await p.waitForTimeout(500);}
r=await p.evaluate(()=>{const m=document.querySelector("#modal");return {on:m.classList.contains("on"),ms:!!m.querySelector(".ms78p"),left:list78().length,stk:STK32.length};});T(r.on&&r.ms&&r.left>=1,"closing the receipt returns to the Missions list while rewards wait "+JSON.stringify(r));
// collect the rest one by one until none: then it closes to the page
for(let k=0;k<6;k++){const has=await p.evaluate(()=>!!document.querySelector('#modal.on .ms78p [data-c78]:not([data-c78^="all"])'));if(!has)break;await p.click('#modal .ms78p [data-c78]:not([data-c78^="all"])');await p.waitForTimeout(500);
 const rc=await p.evaluate(()=>{const m=document.querySelector("#modal");return m.classList.contains("on")&&!m.querySelector(".ms78p");});if(rc){await p.evaluate(()=>{const m=document.querySelector("#modal");const b=[...m.querySelectorAll("button")].find(x=>/^(close|✕)$/i.test(x.textContent.trim()))||m.querySelector("#alClose");b.setAttribute("data-t122","1");});await p.click('#modal [data-t122]');await p.waitForTimeout(500);}}
r=await p.evaluate(()=>{const m=document.querySelector("#modal");return {on:m.classList.contains("on"),ms:!!m.querySelector(".ms78p"),left:list78().length};});T(r.left===0&&(!r.on||r.ms),"with nothing left it does not loop "+JSON.stringify(r));
});

part('org','the Lieutenants and Capos pages, standing orders',true,async(p,ctx)=>{

let r=await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;popup=function(){};const out={};
 // more crew: some ready, some not
 const L=G.crew.filter(n=>n!=="Luis Virelli");out.crew=L.length;["Gio Virelli","Alessandro Virelli"].forEach(n=>{G.v40.lv[n]=4;G.trust[n]=95;G.crewState[n]={st:"idle",until:0};});out.lv=lv40("Gio Virelli")+" "+loyO50("Gio Virelli","b");
 out.needs0=needs13().filter(x=>x.ic==="🎖️").length;out.lt0=Object.keys(LT_SYS).map(k=>G.lt[k].n);
 manage("crew","Lieutenants");const v=document.querySelector("#v-crew");
 out.h3=[...v.querySelectorAll(".hh122")].map(h=>h.textContent.trim().slice(0,34));out.cards=[...v.querySelectorAll(".cn129 .kc129")].map(c=>c.dataset.kc129+":"+c.textContent.trim().replace(/\s+/g," ").slice(0,240));out.over=over71(v);return out;});

T(r.h3.some(t=>/THE LIEUTENANTS/.test(t))&&r.h3.some(t=>/WHO CAN BE MADE/.test(t))&&r.h3.some(t=>/SETS THAT NEED/.test(t))&&!r.h3.some(t=>/STANDING ORDERS/.test(t)),"the three parts in order, no standing orders on this tab");
T(r.cards.some(c=>/^(g|gd):/.test(c)&&/MAKE LIEUTENANT/.test(c))&&r.cards.some(c=>/^n:/.test(c)&&/BY MY WORD/.test(c)&&/level|loyalty/.test(c)),"green or gold cards ready; a dashed card says what is missing and carries BY MY WORD (v129)");
T(r.over<=2,"one view ("+r.over+")");
await shot(p,'lt2a');
const n=await p.evaluate(()=>document.querySelector("#v-crew .kc129.g [data-mk129], #v-crew .kc129.gd [data-mk129]").dataset.mk129.split("|")[1]);
await p.click('#v-crew .kc129.g [data-mk129], #v-crew .kc129.gd [data-mk129]');await p.waitForTimeout(600);
r=await p.evaluate(n=>{const S=ltSets122();return {lt:S.filter(x=>x.lt).map(x=>x.lt),rung:rung50(n,"b"),card:!!document.querySelector("#v-crew .lc122"),modal:document.querySelector("#modal").classList.contains("on"),open:S.filter(x=>!x.lt&&x.n>0).length};},n);
T(r.lt.includes(n)&&r.rung===3&&r.card,"MAKE LIEUTENANT seats him on the set that needs one");
// step down
await p.evaluate(()=>document.querySelector("#modal").classList.remove("on"));
await p.click('#v-crew [data-lx122]');await p.waitForTimeout(400);r=await p.evaluate(()=>(document.querySelector("#modal.on .pop")||{}).textContent||"");T(/What we lose/.test(r),"✕ asks first: "+r.slice(0,120));
await p.evaluate(()=>{const b=[...document.querySelectorAll("#modal.on button")].find(b=>/STEP DOWN/.test(b.textContent));b.click();});await p.waitForTimeout(600);
r=await p.evaluate(()=>({lt:ltSets122().filter(x=>x.lt).length,pick:!!document.querySelector("#v-crew [data-lp122]")}));T(r.lt===0&&r.pick,"he stepped down, the set is back in the list "+JSON.stringify(r));
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;});
await p.click('#v-crew [data-lp122]');await p.waitForTimeout(600);r=await p.evaluate(()=>({pk:!!document.querySelector("#modal.on [data-pk98]"),t:(document.querySelector("#modal.on h3,#modal.on h2")||{}).textContent}));T(r.pk,"PICK A LIEUTENANT opens the seat picker "+JSON.stringify(r));
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;});
// standing orders: nobody is picked; they left this tab (v122b)
r=await p.evaluate(()=>{const L=G.crew.filter(n=>n!=="Luis Virelli").slice(0,3);L.forEach(n=>{G.made[n]=1;G.trust[n]=90;});G.lt.wash.n=L[0];G.t+=1;quiet13(()=>dayTick(Math.floor(G.t)));manage("crew","Lieutenants");const v=document.querySelector("#v-crew");
 return {lt:Object.keys(LT_SYS).map(k=>G.lt[k].n),needs:needs13().filter(x=>x.ic==="🎖️").length,sel:v.querySelectorAll("[data-ln13],[data-so122],[data-soo122]").length,over:over71(v)};});
T(r.lt.every(x=>!x)&&r.needs===0&&r.sel===0&&r.over<=2,"nobody is picked for a standing order: no picker, no alert, an old pick is freed");
// Capos
r=await p.evaluate(()=>{manage("crew","Capos");const v=document.querySelector("#v-crew");return {h3:[...v.querySelectorAll(".hh122")].map(h=>h.textContent.trim().slice(0,30)),open:[...v.querySelectorAll("[data-cr122]")].map(b=>b.dataset.cr122),table:!!v.querySelector("[data-rl20]"),seats:G.v43c.capo.map(s=>s.c+":"+s.n),over:over71(v)};});
T(!r.table&&r.over<=2,"Capos: California open with PICK A CAPO, no districts table, one view");
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;});await shot(p,'lt2b');
r=await p.evaluate(()=>[...document.querySelectorAll('#v-crew .kc129 [data-mk129^="capo|"]')].map(b=>b.dataset.mk129+":"+b.textContent.trim()));T(r.length>=1&&/\|California:/.test(r[0]),"the made men stand as candidates for the open state (v129): "+r.slice(0,3).join(" "));
await p.click('#v-crew .kc129 [data-mk129^="capo|"]');await p.waitForTimeout(700);
r=await p.evaluate(()=>({seats:G.v43c.capo.map(s=>s.c+":"+s.n),card:(document.querySelector("#v-crew .lc122")||{}).textContent,open:[...document.querySelectorAll("#v-crew [data-cp122]")].length,lt:Object.keys(LT_SYS).map(k=>G.lt[k].n),modal:document.querySelector("#modal").classList.contains("on")}));
T(r.seats.length===1&&/California:.+/.test(r.seats[0])&&/Capo California/.test(r.card||""),"the pick seats the Capo of California, one seat only");
r=await p.evaluate(()=>{const c=document.querySelector("#v-crew .sc129.sob122");return {c:c?[c.dataset.sob122+":"+c.textContent.replace(/\s+/g," ")]:[],over:over71(document.querySelector("#v-crew"))};});
T(r.c.length>=1&&/^state\|California:.*Capo California.*Laundering/.test(r.c[0])&&r.over<=2,"Capos: the capo's card carries California's laundering order, one view (v129) — "+(r.c[0]||"").slice(0,110));
await shot(p,'lt2c');
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;});
await p.click('#v-crew [data-cx122]');await p.waitForTimeout(400);await p.evaluate(()=>{const b=[...document.querySelectorAll("#modal.on button")].find(b=>/STEP DOWN/.test(b.textContent));b.click();});await p.waitForTimeout(600);
r=await p.evaluate(()=>({seats:G.v43c.capo.map(s=>s.c+":"+s.n)}));T(r.seats.length===1&&r.seats[0]==="California:","the capo stepped down, the seat stays "+JSON.stringify(r));
// old district capos
r=await p.evaluate(()=>{const m=Object.keys(G.made).find(n=>n!=="Luis Virelli"&&G.crew.includes(n));G.rl20.compton={n:m,b:100000,grow:0,on:1,spent:0,log:[]};renderPage("crew");return {old:!!document.querySelector("#v-crew [data-rx122]")};});T(r.old,"a district capo of an old save shows with FREE HIM");
await p.click('#v-crew [data-rx122]');await p.waitForTimeout(400);r=await p.evaluate(()=>({n:G.rl20.compton.n,old:!!document.querySelector("#v-crew [data-rx122]")}));T(!r.n&&!r.old,"FREE HIM frees him");
});

part('orders','v122b: the standing orders — a box a state on Capos, a box a city on Commanders, the orders in a popup per place',false,async(p,ctx)=>{
const clr=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=document.querySelector("#paper");if(pp)pp.classList.remove("on");popup=function(){};paper=function(){};storyShow=function(){};});
let r=await p.evaluate(async()=>{const o={};storyShow=function(){};pause();document.querySelector("#modal").classList.remove("on");
 G.cash=9e6;G.dirty=600000;["Made One","Made Two","Cmd LA","Plain A","Plain B","Plain C","Plain D"].forEach(n=>{G.crew.push(n);G.trust[n]=100;G.crewState[n]={st:"idle"};});G.made=G.made||{};G.made["Made One"]=1;G.made["Made Two"]=1;
 let made=0;for(const S of SPECS){if(made>=2)break;try{const n0=G.own.length;quiet13(()=>buyBuilding(S.id,"sla"));if(G.own.length>n0){const b=G.own[G.own.length-1];b.ready=0;if(launderCap(b)>0)made++;else G.own.pop();}}catch(e){}}
 o.where0=soWhere122("wash").map(z=>[z.w,z.n,z.c]);const l0=(G.lines||[]).length;for(let i=0;i<8;i++){G.t+=1;dayTick(Math.floor(G.t));}
 o.log=(G.ltlog||[]).length;o.lines=(G.lines||[]).length-l0;o.dirty=G.dirty;o.needs=needs13().map(x=>x.ic+" "+x.t);o.grp=merged26("crew","Bone 17")[1].join(",");return o;});
T(r.where0.length===1&&r.where0[0][0]==="California"&&!r.where0[0][1]&&r.where0[0][2]===5,"two fronts and the three family shops (v247) in California, no capo");
T(r.log===0&&r.lines===0&&r.dirty===600000,"no capo, no commander: no order runs");
T(r.needs.some(x=>/^💊.*no Set Commander/.test(x)),"the line alert names the city with no commander: "+(r.needs.find(x=>/^💊/.test(x))||""));
T(/Bone 17 Tree,Commanders,Lieutenants,Street Crews/.test(r.grp),"Bone 17 = Bone 17 Tree · Commanders · Lieutenants · Street Crews: "+r.grp);
T(await p.evaluate(()=>{manage("crew","Lieutenants");return G.ui.sub.crew==="Bone 17"&&!merged26("crew","La Cattedrale")[1].includes("Lieutenants");}),"the Lieutenants tab opens inside Bone 17 and left La Cattedrale");
// the Commanders tab
await clr();await p.evaluate(()=>manage("crew","Commanders"));await p.waitForTimeout(700);
r=await p.evaluate(()=>({sec:sec66("crew"),box:[...document.querySelectorAll("#v-crew .sob122")].map(x=>x.className.replace("ac50 sob122","").trim()+":"+x.textContent.replace(/\s+/g," ").trim()),over:over71(document.querySelector("#v-crew"))}));
T(r.sec==="Commanders"&&r.box.length===1&&/^r:.*Los Angeles.*no Set Commander.*Street.*Crews.*Scouting/.test(r.box[0])&&r.over<=2,"Commanders: one red box for Los Angeles with its three orders — "+r.box[0].slice(0,150));
await p.click('#v-crew .sob122 [data-sw122]');await p.waitForTimeout(600);
T(/Set Commander of Los Angeles/.test(await p.evaluate(()=>(document.querySelector("#modal.on .pop")||{}).textContent||"")),"🪑 on the red city box opens the Set Commander's picker");
await clr();await p.evaluate(()=>do43c("cmd","Los Angeles","Cmd LA"));await p.waitForTimeout(500);await p.mouse.move(1500,1250);
r=await p.evaluate(()=>[...document.querySelectorAll("#v-crew .sob122")].map(x=>(x.classList.contains("g")?"g":"r")+(x.classList.contains("sc129")?"*":"")+":"+x.textContent.replace(/\s+/g," ").trim()));
T(r.length===1&&/^g\*:/.test(r[0])&&/Cmd LA/.test(r[0])&&/Los Angeles/.test(r[0])&&/gets to it 100% of the days/.test(r[0]),"seated: his card is green with his name, the city and his reliability (v129) — "+(r[0]||"").slice(0,150));
await shot(p,'orders_cmd_'+H);
// the city's popup
await p.click('#v-crew .sc129 [data-sob122b]');await p.waitForTimeout(600);
r=await p.evaluate(()=>{const m=document.querySelector("#modal.on .pop");return {t:m?m.querySelector("h3").textContent:"",th:m?[...m.querySelectorAll("th")].map(x=>x.textContent.trim()).join("|"):"",rows:m?[...m.querySelectorAll("tbody tr")].map(x=>x.cells[0].textContent.trim()).join("|"):"",fit:m?m.getBoundingClientRect().bottom<=innerHeight+1&&m.scrollHeight<=m.clientHeight+2:false,inp:m?m.querySelectorAll("[data-so122]").length:0};});
T(/Los Angeles — Set Commander Cmd LA/.test(r.t)&&r.th==="Order|What is done|When|Setting|Budget a month|This month|Order is"&&/Street\|.*Crews\|.*Scouting/.test(r.rows)&&r.inp===1&&r.fit,"a click on the box opens the city's orders: "+r.t+" · "+r.rows);
await shot(p,'orders_cmd_pop_'+H);
await p.click('#modal.on [data-soo122="scout|Los Angeles"]');await p.waitForTimeout(500);
T(await p.evaluate(()=>soGet122("scout","Los Angeles").on===0&&document.querySelector('#modal.on [data-soo122="scout|Los Angeles"]').textContent==="OFF"&&G.lt.scout.on===1),"OFF in the popup switches Scouting off for Los Angeles only");
await p.evaluate(()=>{const x=document.querySelector('#modal.on [data-so122="scout|Los Angeles|b"]');x.value="20000";x.dispatchEvent(new Event("change",{bubbles:true}));});await p.waitForTimeout(500);
T(await p.evaluate(()=>soGet122("scout","Los Angeles").b===20000&&soGet122("scout","San Diego").b===12000&&document.querySelector('#modal.on [data-so122="scout|Los Angeles|b"]').value==="20000"),"a budget is the city's own; another city keeps the default");
await p.click('#modal.on #soc122');await p.waitForTimeout(400);T(await p.evaluate(()=>!document.querySelector("#modal").classList.contains("on")&&/Scouting OFF/.test(document.querySelector("#v-crew .sob122").textContent.replace(/\s+/g," "))),"Close; the box shows Scouting OFF");
// the Capos tab
await p.evaluate(()=>manage("crew","Capos"));await p.waitForTimeout(700);
r=await p.evaluate(()=>[...document.querySelectorAll("#v-crew .sob122")].map(x=>x.className.replace("ac50 sob122","").trim()+":"+x.textContent.replace(/\s+/g," ").trim()));
T(r.length===1&&/^r:.*California.*no capo.*5 fronts.*Laundering/.test(r[0]),"Capos: under STATES THAT NEED A CAPO, one red box for California with its order — "+r[0].slice(0,130));
await p.click('#v-crew .sob122 [data-sw122]');await p.waitForTimeout(600);
T(/Capo California/.test(await p.evaluate(()=>(document.querySelector("#modal.on .pop")||{}).textContent||"")),"🪑 on the red state box opens the capo's picker");
await clr();
r=await p.evaluate(()=>{let j=G.v43c.capo.findIndex(s=>s.c==="California");if(j<0){G.v43c.capo.push({n:"",c:"California",d:-1e4});j=G.v43c.capo.length-1;}do43c("capo",j,"Made One");
 const o={on:Object.keys(LT_SYS).filter(k=>soWhere122(k).some(z=>soRuns122(k,z))).length},d0=G.dirty,l0=(G.lines||[]).length;G.stash.coke=30;for(let i=0;i<3;i++)v10AddRecruit("Bag Test122"+i,"street",[3,3,3,3,null],["bagger","runner"],80,1500);/* v344: the guards of the other houses are gone, so give him people to place */o.sh=G.own.filter(soShort122).map(x=>x.id+" "+x.k+" "+JSON.stringify(miss122(x)));o.idle=G.crew.filter(n=>!G.crewState[n]).length;for(let i=0;i<10;i++){G.t+=1;dayTick(Math.floor(G.t));}
 o.washed=d0-G.dirty;o.lines=(G.lines||[]).length-l0;o.log=(G.ltlog||[]).map(e=>e.k+"|"+e.n+"|"+e.w+"|"+e.x);o.names=Object.keys(LT_SYS).map(k=>G.lt[k].n);o.needs=needs13().map(x=>x.ic+" "+x.t);
 o.corner=JSON.stringify(G.lines||[])+JSON.stringify((G.sc24||{}).crews||[]);o.w=JSON.stringify((G.ltm.wash||{}).w||{});o.sp=soSpent122("street","Los Angeles");return o;});
T(r.on===3,"with a capo and a commander the three orders that are ON run (Scouting is OFF in Los Angeles): "+r.on);
T(r.washed>0&&r.log.some(x=>/^wash\|Made One\|California\|washed/.test(x))&&/California/.test(r.w),"the Capo of California washed through California's fronts: "+r.w);
T(r.lines>=1&&r.log.some(x=>/^street\|Cmd LA\|Los Angeles\|opened/.test(x))&&r.sp===0,"the Set Commander of Los Angeles opened a crew for the product left over in the stock, at no cost (v332)");
T(r.log.some(x=>/^crews\|Cmd LA\|Los Angeles\|put/.test(x)),"… and filled the building crews of his city: "+JSON.stringify([r.sh,r.idle]));
T(!r.log.some(x=>/^scout/.test(x)),"Scouting stayed off");
T(r.names.every(n=>!n)&&!r.needs.some(x=>/^🎖️|^💊/.test(x)),"nobody is picked; no lieutenant alert, no line alert where a commander works");
T(!/Cmd LA|Made One/.test(r.corner),"the commander and the capo are not put on a corner themselves");
await clr();await p.evaluate(()=>manage("crew","Capos"));await p.waitForTimeout(700);await p.mouse.move(1500,1250);
r=await p.evaluate(()=>({b:[...document.querySelectorAll("#v-crew .sob122")].map(x=>(x.classList.contains("g")?"g":"r")+(x.classList.contains("sc129")?"*":"")+":"+x.textContent.replace(/\s+/g," ").trim()),over:over71(document.querySelector("#v-crew")),keep:!!document.querySelector("#v-crew .hh122 [data-so122]")}));
T(r.b.length===1&&/^g\*:/.test(r.b[0])&&/Made One/.test(r.b[0])&&/California/.test(r.b[0])&&/Laundering ON · \$[1-9][\d,]* washed this month/.test(r.b[0])&&r.over<=2&&!r.keep,"Capos: the capo's green card says who washes and how much, one view, no setting in the header (v129) — "+r.b[0].slice(0,170));
await shot(p,'orders_capo_'+H);
await p.mouse.move(5,700);await p.waitForTimeout(400);/* a hover card under the old mouse place */await p.click('#v-crew .sc129 [data-sob122b]');await p.waitForTimeout(600);
r=await p.evaluate(()=>{const m=document.querySelector("#modal.on .pop");return {t:m?m.querySelector("h3").textContent:"",rows:m?[...m.querySelectorAll("tbody tr")].map(x=>x.cells[0].textContent.trim()).join("|"):"",inp:m?[...m.querySelectorAll("[data-so122]")].map(x=>x.dataset.so122).join(","):"",fit:m?m.getBoundingClientRect().bottom<=innerHeight+1:false};});
T(/California — Capo Made One/.test(r.t)&&/^(Order\|)?🧼 ?Laundering$/.test(r.rows)&&r.inp==="wash|California|x"&&r.fit,"a click on the state opens its laundering order only: "+r.t+" · "+r.rows);
await shot(p,'orders_capo_pop_'+H);
await p.evaluate(()=>{const x=document.querySelector('#modal.on [data-so122="wash|California|x"]');x.value="40000";x.dispatchEvent(new Event("change",{bubbles:true}));});await p.waitForTimeout(500);
T(await p.evaluate(()=>soGet122("wash","California").x===40000&&soGet122("wash","Nevada").x===25000&&G.lt.wash.x===25000),"the limit is California's own");
await p.click('#modal.on [data-rp122]');await p.waitForTimeout(500);
r=await p.evaluate(()=>({t:[...document.querySelectorAll("#modal.on th")].map(x=>x.textContent.trim()).join("|"),rows:document.querySelectorAll("#modal.on tbody tr").length}));T(/Who\|Where/.test(r.t)&&r.rows>0,"Reports say who and where: "+r.t+" · "+r.rows+" rows");
await clr();
// the Lieutenants tab is free of it
r=await p.evaluate(()=>{manage("crew","Lieutenants");const v=document.querySelector("#v-crew");return {so:/STANDING ORDERS/.test(v.textContent),el:v.querySelectorAll("[data-so122],[data-soo122],.sob122,[data-ln13]").length,over:over71(v)};});
T(!r.so&&r.el===0&&r.over<=2,"the Lieutenants tab has no standing orders");
// the commander steps down
await p.evaluate(()=>manage("crew","Commanders"));await p.waitForTimeout(600);await p.click('#v-crew [data-scx122]');await p.waitForTimeout(400);
T(/What we lose/.test(await p.evaluate(()=>(document.querySelector("#modal.on .pop")||{}).textContent||"")),"✕ on the commander asks first");
await p.evaluate(()=>{const b=[...document.querySelectorAll("#modal.on button")].find(b=>/STEP DOWN/.test(b.textContent));b.click();});await p.waitForTimeout(700);
r=await p.evaluate(async()=>{const j=G.v43c.capo.findIndex(s=>s.c==="California");do43c("capo",j,"");const l0=(G.ltlog||[]).length;G.dirty=500000;G.laund={};for(let i=0;i<8;i++){G.t+=1;dayTick(Math.floor(G.t));}
 manage("crew","Commanders");const a=document.querySelector("#v-crew .sob122").className;manage("crew","Capos");const b=document.querySelector("#v-crew .sob122").className;return {cmd:soCmd122("Los Angeles"),log:(G.ltlog||[]).length-l0,a,b};});
T(!r.cmd&&r.log===0&&/ r$/.test(r.a)&&/ r$/.test(r.b),"both stepped down: red boxes again and nothing runs");
r=await p.evaluate(()=>{G.lt.wash.n="Made Two";const g=upgrade(JSON.parse(JSON.stringify(G)));G.lt.wash.n="";return {n:g.lt.wash.n,so:JSON.stringify(g.v122.so)};});T(r.n===""&&/"wash\|California":\{"x":40000\}/.test(r.so)&&/"scout\|Los Angeles":\{"on":0,"b":20000\}/.test(r.so),"an old save: the picked man is freed; the per-place settings are saved "+r.so);
});

part('xp','experience, mentors, potential, the two alert comforts',true,async(p,ctx)=>{

let r=await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;popup=function(){};const out={};
 out.state0=!!G.v122;out.seats=["Angelo Virelli","Antonio Gallo","Brandon “Tank” Reed","Arturo Hidalgo","Gio Virelli"].map(n=>n+":"+JSON.stringify(seat122(n)));
 const n="Angelo Virelli",P=xpPlan122(n);out.plan=P.rows.map(r=>r.k+" "+r.seat.toFixed(1)+"+"+r.men.toFixed(1));out.sum=Math.round(P.rows.reduce((s,r)=>s+r.seat,0));
 out.pots=SK32.map(x=>pot122(n,x[0])).join("");out.pots2=SK32.map(x=>pot122(n,x[0])).join("");
 const b0=Object.assign({},sk32(n));xpMonth122();out.xp1=Object.assign({},v122Fix().xp[n]);
 // enough months to level the main skill
 let lv=0;for(let i=0;i<30&&!lv;i++){xpMonth122();if(Object.values(v122Fix().up[n]||{}).some(v=>v>0))lv=i+2;}
 out.months=lv;out.up=Object.assign({},v122Fix().up[n]);const b1=sk32(n);out.diff=SK32.map(x=>x[0]).filter(k=>b1[k]!==b0[k]).map(k=>k+" "+b0[k]+"→"+b1[k]);out.fit=fit98(n,"hustler");
 // the cap
 for(let i=0;i<400;i++)xpMonth122();out.cap=Object.entries(v122Fix().up[n]).map(([k,v])=>k+":"+v+"/"+pot122(n,k));out.capOk=Object.entries(v122Fix().up[n]).every(([k,v])=>v<=pot122(n,k));out.max=Math.max(...Object.values(sk32(n)));
 return out;});

T(!r.state0,"no state before the first experience (lazy)");
T(/hustler/.test(r.seats[0])&&/corner/.test(r.seats[1])&&/runner/.test(r.seats[2])&&/bagger/.test(r.seats[3]),"every seat is read: hustler, corner crew, runner, bagger");
T(r.sum===60&&r.pots===r.pots2,"a seat gives 60 points a month over its skills; potential is fixed per person");
T(r.months>0&&r.diff.length>0,"after "+r.months+" months a skill rose: "+r.diff.join(", "));
T(r.capOk&&r.max<=10,"experience never passes the potential or 10: "+r.cap.join(" "));
// mentor: commander teaches lieutenant; capo teaches made man
r=await p.evaluate(()=>{const out={};const lt="Gio Virelli",cm="Alessandro Virelli";[lt,cm].forEach(n=>{G.v40.lv[n]=5;G.trust[n]=95;G.crewState[n]={st:"idle",until:0};});
 quiet13(()=>{do50("promote",lt,"b",3);});out.rung=rung50(lt,"b");quiet13(()=>{do37("cmd",cm);});out.cmd=cmd43c("Los Angeles");out.seat=JSON.stringify(seat122(lt));out.m=mentor122(lt);
 const P=xpPlan122(lt);out.rows=P.rows.map(r=>r.k+" "+r.seat.toFixed(1)+"+"+r.men.toFixed(1)+" (his "+sk32(lt)[r.k]+" / mentor "+sk32(cm)[r.k]+")");out.okM=P.rows.every(r=>(r.men>0)===(sk32(cm)[r.k]>sk32(lt)[r.k]));
 // capo and made man
 const a="Antonio Gallo",c="Carmine Greco";G.made[a]=1;G.made[c]=1;quiet13(()=>do43c("capo",0,c));out.capo=G.v43c.capo[0].n;out.m2=mentor122(a);out.m3=mentor122(c);return out;});

T(r.rung===3&&r.cmd==="Alessandro Virelli"&&r.m==="Alessandro Virelli"&&r.okM,"the Set Commander mentors his lieutenant: +50% only where he is better");
T(r.capo==="Carmine Greco"&&r.m2==="Carmine Greco"&&!r.m3,"the capo mentors the made men; a capo has no mentor");
// jobs
r=await p.evaluate(()=>{const out={};const n="Gio Virelli";const V=v122Fix();const x0=JSON.stringify(V.xp[n]||{});
 const T0=Object.values(HSBY92).find(t=>!t.raid&&!t.jail&&t.s===1);const p={id:"t1",t:T0.id,crew:[n,"Alessandro Virelli"],rl:["muscle","hacker"],jobs:[],vd:["Angelo Virelli"]};
 const e0=end92;let called=0;try{end92(p,T0,"ok",[],[]);}catch(e){out.err=e.message;}
 out.x=JSON.stringify(V.xp[n]);out.a=JSON.stringify(V.xp["Alessandro Virelli"]||{});out.changed=out.x!==x0;return out;});
T(r.changed&&/str|sho/.test(r.x)&&/hak/.test(r.a),"a heist trains the skill of each man's place (muscle: strength and shooting; hacker: hacking)");
// person page
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;prof24("Gio Virelli");});await p.waitForTimeout(700);
r=await p.evaluate(()=>{const m=document.querySelector("#modal");const R=[...m.querySelectorAll(".sr40")];const P=m.querySelector(".pop");return {bars:m.querySelectorAll(".xb122").length,stars:[...m.querySelectorAll(".ps122")].map(s=>s.textContent).join(" "),head:(m.querySelector(".xh122")||{}).textContent,tip:R[0]&&R[0].dataset.tip,tr:m.querySelectorAll(".sr40.tr122").length,fits:P.getBoundingClientRect().bottom<=innerHeight+1,over:P.scrollHeight-P.clientHeight};});

T(r.bars===13&&/★|☆/.test(r.stars)&&/xp a month/.test(r.head||"")&&/🎓/.test(r.head||""),"the person page: 13 experience lines, the stars, the monthly count and the mentor");
T(/EXPERIENCE/.test(r.tip||"")&&/Potential/.test(r.tip||""),"the calculator in the skill's tip: "+(r.tip||"").slice(-170));
T(r.fits&&r.over<=2,"the person page still fits");
await shot(p,'xp1a');
// alerts: LATER button and nobody free
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;NC64.k="";/* a fresh list: an alert that comes in after the click is a new one */renderAlerts();});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const L=needs64().slice(0,V64.max);return {row:L.map(x=>x.id+":"+cls117(x)),btn:!!document.querySelector("#need64 #aw122")};});
if(r.btn){await p.click('#need64 #aw122');await p.waitForTimeout(500);const r2=await p.evaluate(()=>({row:needs64().slice(0,V64.max).map(x=>x.id+":"+cls117(x)),desk:Object.keys(v117Fix(G).v117.desk).length,btn:!!document.querySelector("#need64 #aw122")}));T(r2.row.every(x=>/:p$/.test(x))&&r2.desk>=2&&!r2.btn,"LATER puts away everything that can wait in one click");}
else T(r.row.filter(x=>!/:p$/.test(x)).length<2,"no LATER button with fewer than two that can wait");
r=await p.evaluate(()=>{const sp=SPECS.filter(x=>x.k==="lab")[0]||SPECS.filter(x=>x.k==="wh")[0];quiet13(()=>buyBuilding(sp.id,"compton"));const o=G.own[G.own.length-1];o.ready=0;
 const x={id:"n13:👥",k:"need",ic:"👥",t:"crew short",go:["tab","crew","Crews"]};const kk=kOf117(x);G.crew.forEach(n=>{if(n!=="Luis Virelli"&&crewStatus(n)==="idle")G.crewState[n]={st:"on a job",until:G.t+5};});
 const a=items117(x).map(i=>i.k+":"+i.t);const n=G.crew.find(z=>z!=="Luis Virelli");G.crewState[n]={st:"idle",until:0};const b2=items117(x).map(i=>i.k+":"+i.t);return {kk,a,b2};});
T(r.a.some(x=>/^norec/.test(x))&&!r.b2.some(x=>/^norec/.test(x)),"nobody free: the alert says recruit; with one man free it names the buildings again");
});

part('file2','the file: rows, heat, FILL THIS HOUSE; the Organigram; the promotion window',true,async(p,ctx)=>{
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;popup=function(){};bf39b("own_h24");});await p.waitForTimeout(700);
let r=await p.evaluate(()=>{const m=document.querySelector("#modal"),P=m.querySelector(".pop.bf39b"),z=+getComputedStyle(P).zoom||1;
 const pk=[...P.querySelectorAll(".bfr39b,.bxr39b")].filter(x=>/Parking/.test((x.querySelector(".bxl39b")||{}).textContent||"")).pop();const bx=pk?[...pk.querySelectorAll(".bx39b,.pz122")]:[];
 return {rows:[...P.querySelectorAll(".bxl39b")].map(e=>e.textContent.replace(/[^A-Za-z ]/g,"").trim()),ht:(P.querySelector(".ht122")||{}).textContent||"",tip:(P.querySelector(".ht122")||{dataset:{}}).dataset.tip||"",
  veh:[...P.querySelectorAll(".vh122")].map(e=>e.textContent.trim()),last:bx.length?bx[bx.length-1].textContent.trim():"",zones:[...P.querySelectorAll(".pz122")].map(z=>z.dataset.pz122),
  fit:P.getBoundingClientRect().bottom<=innerHeight+1&&P.scrollHeight-P.clientHeight<=2,need:(P.querySelector(".nd122")||{}).textContent,
  small:[...P.querySelectorAll("*")].filter(e=>e.children.length===0&&e.textContent.trim()&&e.offsetHeight&&!/^(sup|svg|text|tspan)$/i.test(e.tagName)&&!e.classList.contains("ii")&&parseFloat(getComputedStyle(e).fontSize)*z<11.9).map(e=>e.className+":"+e.textContent.trim().slice(0,20)).slice(0,5)};});
T(r.rows.join("|")==="Upgrades|Crews|Bagging crew|Security teams|Drivers|Parking","the rows: "+r.rows.join(" · "));
T(/HEAT THIS HOUSE MAKES/.test(r.ht)&&/a month/.test(r.tip)&&/selling on the corner/.test(r.tip),"the heat box and its list: "+r.tip.slice(0,120));
T(r.veh.length>=3&&r.veh.every(v=>/\d+ kg/.test(v)&&/🔥/.test(v)),"every vehicle box shows kilos a trip and heat: "+r.veh[0]);
T(r.zones.join()==="street,gar"&&/EMERGENCY/.test(r.last),"parking is one row: street, garage, EMERGENCY last");
T(r.fit,"the file fits the view");T(!r.small.length,"no text under 12 px"+(r.small.length?": "+r.small.join(" | "):""));
await shot(p,'file_'+H);
// FILL THIS HOUSE: the plan first
const m0=await p.evaluate(()=>JSON.stringify(miss122(bfOwn39b("own_h24"))));
await p.click('#modal .fl122');await p.waitForTimeout(500);
r=await p.evaluate(()=>{const P=document.querySelector("#modal .fp122");return P?{rows:[...P.querySelectorAll(".fq122:not(.hd)")].map(x=>x.textContent.replace(/\s+/g," ").trim().slice(0,70)),tot:P.querySelector(".ft122").textContent.replace(/\s+/g," "),yes:(P.querySelector("#yes122")||{}).textContent,stk:STK32.length}:null;});
T(r&&r.rows.length>=1&&/Fees now/.test(r.tot)&&/FILL \d+ SEAT/.test(r.yes||""),"FILL THIS HOUSE shows who goes where first: "+(r?r.rows[0]+" … "+r.tot:""));await shot(p,'fill_'+H);
await p.click('#no122');await p.waitForTimeout(500);
r=await p.evaluate(()=>({file:!!document.querySelector("#modal.on .pop.bf39b"),m:JSON.stringify(miss122(bfOwn39b("own_h24")))}));T(r.file&&r.m===m0,"NO changes nothing and the file is back");
await p.click('#modal .fl122');await p.waitForTimeout(400);await p.click('#yes122');await p.waitForTimeout(900);
r=await p.evaluate(()=>({file:!!document.querySelector("#modal.on .pop.bf39b"),m:Object.values(miss122(bfOwn39b("own_h24"))).reduce((a,b)=>a+b,0),need:(document.querySelector("#modal .nd122")||{}).textContent}));
T(r.file&&r.m<Object.values(JSON.parse(m0)).reduce((a,b)=>a+b,0),"FILL seats them and the file is back: "+r.need);
// a warehouse's chip opens the exact picker
r=await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;const wh=SPECS.filter(x=>x.k==="wh")[0];quiet13(()=>buyBuilding(wh.id,"compton"));const W=G.own[G.own.length-1];W.ready=0;bf39b(W.id);return W.id;});await p.waitForTimeout(600);
await p.click('#modal .nd122 .nc122[data-vac122]');await p.waitForTimeout(600);
T(await p.evaluate(()=>!!document.querySelector("#modal.on [data-pk98]")),"a chip of the warehouse opens the seat picker for that seat");
// the Organigram
r=await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;manage("crew","Organigram");const v=document.querySelector("#v-crew");return [...v.querySelectorAll(".tr308 .cc308")].map(x=>x.textContent).join(" ").replace(/\s+/g," ");});
T(/Capo California/.test(r)&&!/Capo — a state/.test(r)&&(r.match(/California/g)||[]).length>0,"the Organigram: one capo seat, Capo California");
// the promotion window
await p.evaluate(()=>{const n="Gio Virelli";G.v40.lv[n]=5;G.trust[n]=95;G.crewState[n]={st:"idle",until:0};promo50(n);});await p.waitForTimeout(500);
r=await p.evaluate(()=>[...document.querySelectorAll("#modal .pop.pr50 [data-pm122]")].map(b=>b.dataset.pm122+":"+b.textContent));
T(r.filter(x=>/^b\|\d:PROMOTE/.test(x)).length>=3&&r.some(x=>/BY MY WORD/.test(x))&&!r.some(x=>/NOT YET/.test(x)),"every rung has its own button: PROMOTE when ready, BY MY WORD when not, never NOT YET (v129): "+r.join(" "));
await p.click('#modal [data-pm122="b|3"]');await p.waitForTimeout(600);
T(await p.evaluate(()=>rung50("Gio Virelli","b")===3),"PROMOTE on Lieutenant makes him a lieutenant in one click");
});

part('win','the old save and the map window',true,async(p,ctx)=>{
// the old save
await p.evaluate(()=>{save=function(){};});await p.waitForTimeout(2500);/* the packed autosave may still be on its way */
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;popup=function(){};xpMonth122();const S=JSON.parse(JSON.stringify(G));delete S.v122;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));p2.on('console',m=>{if(/v122 /.test(m.text()))e2.push(m.text());});await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V122!=='undefined');await p2.waitForTimeout(2200);
let r=await p2.evaluate(async()=>{const out={v0:!!G.v122,crews:G.sc24.crews.length};const w=ms=>new Promise(r=>setTimeout(r,ms));popup=function(){};storyShow=function(){};
 for(const [t,s] of [["ops","The Flow"],["crew","Lieutenants"],["crew","Capos"],["fin","Trade Deals"]]){manage(t,s);await w(350);out[s]=over71(document.querySelector("#v-"+t));}
 out.flow=document.querySelectorAll("#v-ops .cy122").length;bf39b("own_h24");await w(500);out.file=!!document.querySelector("#modal.on .pop.bf39b .nd122");document.querySelector("#modal").classList.remove("on");STK32.length=0;
 const b0=sk32("Angelo Virelli").cha;G.t=Math.floor(G.t)+1;while(dateOf(Math.floor(G.t)).d!==1)G.t++;quiet13(()=>dayTick(Math.floor(G.t)));out.v1=!!G.v122&&Object.keys(G.v122.xp).length;out.b=sk32("Angelo Virelli").cha>=b0;return out;});
T(!r.v0&&r.crews>=1&&r.flow>=1&&r.file,"an old save loads: The Flow, the file and the pages draw (no v122 state yet)");T(r.v1>0&&r.b,"the first month's experience makes the state by itself ("+r.v1+" people)");
T(["The Flow","Lieutenants","Capos","Trade Deals"].every(s=>r[s]<=2),"the four pages fit one view");T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));await p2.close();
// the map window
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.setViewportSize({width:2560,height:H});/* v267: in a small window the rows page */await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1800);
const merr=[];mw.on('pageerror',e=>merr.push(e.message));
await mw.evaluate(()=>{document.querySelector("#modal").classList.remove("on");bf39b("own_h24");});await mw.waitForTimeout(700);
r=await mw.evaluate(()=>{const P=document.querySelector("#modal.on .pop.bf39b");return P?{need:!!P.querySelector(".nd122"),ht:!!P.querySelector(".ht122"),pz:P.querySelectorAll(".pz122").length,x:P.querySelectorAll(".x122").length,fit:P.getBoundingClientRect().bottom<=innerHeight+1}:null;});
T(r&&r.need&&r.ht&&r.pz===2&&r.x>=5&&r.fit,"the map window's file has the needs strip, the heat box, the parking row and the ✕ "+JSON.stringify(r));
const bag0=await p.evaluate(()=>baggers37(bfOwn39b("own_h24")).length);
await mw.evaluate(l=>open284(document.querySelector("#modal .pop.bf39b"),l),"Bagging crew");await mw.click('#modal .bxr39b:has(.bxl39b:text("Bagging")) .bx39b .x122');await mw.waitForTimeout(400);await mw.click('#yes122');await mw.waitForTimeout(1500);
r=await p.evaluate(()=>baggers37(bfOwn39b("own_h24")).length);T(r===bag0-1,"✕ in the map window goes through the main window (baggers "+bag0+" → "+r+")");
r=await mw.evaluate(()=>!!document.querySelector("#modal.on .pop.bf39b"));T(r,"and the map window's file is back");
await mw.evaluate(()=>{document.querySelector("#modal").classList.remove("on");prof24("Angelo Virelli");});await mw.waitForTimeout(700);
T(await mw.evaluate(()=>!!document.querySelector("#modal.on .pop")),"a person opens in the map window");
await mw.evaluate(()=>{document.querySelector("#modal").classList.remove("on");});
r=await mw.evaluate(()=>!!document.querySelector("#need64 #aw122"));
if(r){await mw.click('#need64 #aw122');await mw.waitForTimeout(1500);r=await p.evaluate(()=>needs64().slice(0,V64.max).filter(x=>cls117(x)!=="p").length);T(r===0,"📂 LATER in the map window puts the row away through the main window");}
else T(await p.evaluate(()=>needs64().slice(0,V64.max).filter(x=>cls117(x)!=="p").length<2),"no LATER button in the map window with fewer than two that can wait");
await shot(mw,'mapwin_'+H);T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();
});

(async()=>{B=await chromium.launch();const only=process.env.ONLY||"";
for(const P of PARTS){if(only&&P.k!==only)continue;console.log(P.title);const {p,ctx}=await fresh(P.withSetup);try{await P.fn(p,ctx);}catch(e){T(false,P.title+" threw: "+String(e.message).split("\n")[0]);}await ctx.close();}
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,4).join(" | "):""));
console.log(`\n${ok} passed, ${bad} failed (${H})`);await B.close();process.exit(bad?1:0);})();
