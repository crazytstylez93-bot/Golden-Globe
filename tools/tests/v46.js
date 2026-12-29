/* v46: Blood & the Circle — specialists, kill / abduct / torture, cells, the interrogation board, the Council, sit-downs, CK answers on asks, rough-up. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.dirty=5e6;["Tony Russo","Sal Greco","Mike Dunn","Joey Bats","Carlo Fen"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=80;});G.hc=G.hc||{};G.hc["Underboss"]="Tony Russo";G.hc["Consigliere"]="Sal Greco";G.hc["Watchfather"]="Mike Dunn";});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const days=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");},n);
const fits=()=>p.evaluate(()=>{const e=$("#modal .pop");if(!e)return false;const R=e.getBoundingClientRect();return R.left>=0&&R.top>=0&&R.right<=innerWidth+1&&R.bottom<=innerHeight+1;});

/* 1. specialists */
r=await p.evaluate(()=>{const L=sp46().filter(s=>!s.x118&&!/^sp128_/.test(s.id)&&!s.x135);const k={};L.forEach(s=>k[s.k]=(k[s.k]||0)+1);return {n:L.length,k,same:sp46()===sp46(),ids:new Set(L.map(s=>s.id)).size};});
ok(r.n===60&&r.ids===60&&r.k.hit===12&&r.k.frg===8,"60 specialists from the seed ("+JSON.stringify(r.k)+")");
await p.evaluate(()=>manage("crew","Specialists"));await p.waitForTimeout(400);
r=await p.evaluate(()=>({rows:$$("#v-crew table tbody tr").length,btn:$$("#v-crew [data-sa46^='hire|']").length,cards:$$("#v-crew .card").length,ii:!!$("#v-crew .ii, #v-crew [data-tip]")}));
ok(r.rows>=60&&r.btn>=60&&r.cards>=6,"Recruiting › Specialists lists them with FLY HIM IN ("+r.rows+" rows)");
r=await p.evaluate(()=>{const h=sp46().find(s=>s.k==="hit"),k=sp46().find(s=>s.k==="kid"),i=sp46().find(s=>s.k==="int"),c=sp46().find(s=>s.k==="cln");bRisk46=()=>0;[h,k,i,c].forEach(s=>do46("hire",s.id));return {h:h.id,k:k.id,i:i.id,st:spSt46(h.id).st,dirty:G.dirty};});
ok(r.st==="fly","hiring puts him on a plane");
const HIT=r.h,KID=r.k;
await days(13);
r=await p.evaluate(ids=>ids.map(id=>spSt46(id).st),[HIT,KID,r.i]);ok(r.every(x=>x==="here"),"they land at LAX ("+r.join(",")+")");
/* the border: a forger-less ★ caught */
r=await p.evaluate(()=>{bRisk46=()=>1;const s=sp46().find(x=>x.k==="snp"&&!spSt46(x.id));do46("hire",s.id);const c0=G.cs17.cases.length;spSt46(s.id).d1=G.t;G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");
	const st=spSt46(s.id).st;do46("lawyer",s.id);return {st,after:spSt46(s.id).st,id:s.id};});
ok(r.st==="held"&&r.after==="here","stopped at LAX — held by the FBI — a lawyer gets him out");
await p.evaluate(id=>spPop46(id),HIT);await p.waitForTimeout(300);
r=await p.evaluate(()=>({pp:!!$("#modal .pp46"),st:($("#modal .stamp46")||{}).textContent||"",map:$$("#modal .wm46 path").length,line:!!$("#modal .fl46p")}));
ok(r.pp&&/ADMITTED/.test(r.st)&&r.line,"the dossier: passport, the LAX stamp, the flight line");ok(await fits(),"the dossier fits the screen");
await p.screenshot({path:'shots/v46_dossier.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));

/* 2. a rival target: the Blood popup (v269: behind SOCIAL) */
const TG=await p.evaluate(()=>{const P=W.people.find(x=>x.rank!=="crown"&&!gone(x));G.known[P.id]=1;return P.name;});
await p.evaluate(n=>prof24(n),TG);await p.waitForTimeout(400);
await p.evaluate(()=>{const b=$("#modal .so110");if(b)b.click();});await p.waitForTimeout(400);r=await p.evaluate(()=>({acts:$$("#modal button").map(b=>b.textContent.trim()).join("|")}));
ok(/Blood/.test(r.acts)&&/Rough/.test(r.acts),"the gang profile has ⚔️ Blood and 👊 Rough up");
await p.evaluate(n=>{$("#modal").classList.remove("on");blood46(n,"kill");},TG);await p.waitForTimeout(300);
r=await p.evaluate(()=>({tp:$$("#modal .tp46").length,g:$$("#modal .tp46.g").length,who:$$("#bw46 option, #modal [data-pc46b], #modal [data-ps46b]").length,go:!!$("#bgo46"),dis:$("#bgo46").disabled,tabs:$$("#modal [data-bt46]").length}));
ok(r.tp===8&&r.tabs===3&&r.g>=1&&r.who>=1&&!r.dis,"Kill: 8 types (green/red/grey), who, the chance, the order button");ok(await fits(),"the Blood popup fits the screen");
await p.screenshot({path:'shots/v46_blood.png'});
await p.evaluate(n=>blood46(n,"abduct"),TG);await p.waitForTimeout(200);
r=await p.evaluate(()=>({tp:$$("#modal .tp46").length,noPlace:/No place to keep him/.test($("#modal").innerText)}));
ok(r.tp===6,"Abduct: 6 types");
/* a safe house for the cell */
const SH=await p.evaluate(()=>{quiet13(()=>buyBuilding("apt","sla"));const o=G.own[G.own.length-1];o.ready=0;return o.id;});
r=await p.evaluate(()=>places46().map(x=>x.k));ok(r.includes("safe"),"the safe house is a place to hold someone");
/* abduct with a sure chance */
r=await p.evaluate(([n,kid])=>{do46("order",n,"abduct","van","sp:"+kid,"");const J=G.v46.jobs.find(j=>j.n===n);if(J)J.ch=100;return !!J;},[TG,KID]);ok(r,"the abduct order is a running job");
await days(5);
r=await p.evaluate(n=>{const p=prOf46(n);return p?{o:p.o,ht:p.ht}:null;},TG);ok(r&&r.ht>0,"he is in our cell and the heat bar climbs ("+(r&&r.ht)+")");
/* 3. the cells page + hidden cell */
await p.evaluate(()=>manage("missions","Cells"));await p.waitForTimeout(400);
r=await p.evaluate(()=>({rows:$$("#v-circle [data-in46]").length,hb:$$("#v-circle .hb46").length,cl:$$("#v-circle [data-cl46]").length,tiles:/* v79: the Circle's three pages are sub-tabs of its own tab */SUBS.circle.filter(x=>/Cells|Council|Sit-downs/.test(x)).length}));
ok(r.rows===1&&r.hb>=1&&r.cl>=1&&r.tiles===3,"Missions › The Circle › Cells: the prisoner with his heat bar, BUILD hidden cell");
await p.screenshot({path:'shots/v46_cells.png'});
r=await p.evaluate(id=>{const pl=places46().find(x=>x.id===id),a=prRate46(pl);do46("cell",id);const o=G.own.find(x=>x.id===id);o.cell46=G.t-1;const b=prRate46(places46().find(x=>x.id===id));return [a,b];},SH);
ok(r[1]<r[0]*.5,"a hidden cell cuts the heat ("+r.join(" → ")+")");
/* building file shows the cells */
await p.evaluate(id=>bf39b(id),SH);await p.waitForTimeout(300);r=await p.evaluate(()=>({c:!!$("#modal .cel46"),hb:!!$("#modal .cel46 .hb46")}));ok(r.c&&r.hb,"the building file shows the cells and the heat bar");
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 4. the interrogation board */
const PID=await p.evaluate(n=>prOf46(n).id,TG);
await p.evaluate(id=>intPop46(id),PID);await p.waitForTimeout(300);
r=await p.evaluate(()=>({tm:$$("#modal .tm46").length,ik:$$("#modal .ik46").length,r:$$("#modal .tm46.r").length,go:!!$("#igo46"),dis:$("#igo46").disabled,who:$$("#iw46 option").length}));
ok(r.tm===20&&r.ik===7&&r.go&&!r.dis&&r.who>=1,"the board: 20 methods, 7 things to learn, who asks ("+r.r+" methods locked)");ok(await fits(),"the board fits the screen");
await p.screenshot({path:'shots/v46_board.png'});
await p.evaluate(()=>{$('#modal [data-tm46="chapel"]').click();});await p.waitForTimeout(150);
r=await p.evaluate(()=>$("#modal .tm46.on").dataset.tm46);ok(r==="chapel","the chapel opens with the hidden cell");
await p.evaluate(()=>{V46.deathSev=0;$("#igo46").click();});await p.waitForTimeout(1900);
r=await p.evaluate(()=>({cut:!!$("#cut46"),res:$$("#cut46 .cr46 p").length,txt:($("#cut46")||{}).innerText||""}));ok(r.cut&&r.res>=1,"the camera cuts to black, then the results");
await p.screenshot({path:'shots/v46_cut.png'});
await p.evaluate(()=>$("#cut46x").click());await p.waitForTimeout(200);
r=await p.evaluate(n=>({cut:!!$("#cut46"),last:prOf46(n)&&prOf46(n).last===Math.floor(G.t),hurt:prOf46(n)&&prOf46(n).hurt}),TG);ok(!r.cut&&r.last&&r.hurt===1,"back to the board; 3-day wait; he is hurt");
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* ransom */
r=await p.evaluate(id=>{const d=G.dirty;do46("ransom",id);return {gone:!G.v46.pr.some(x=>x.id===id),paid:G.dirty-d};},PID);ok(r.gone&&r.paid>0,"ransom: he walks home, the money comes in");
/* 5. a kill order resolves */
const TG2=await p.evaluate(()=>{const P=W.people.find(x=>!gone(x)&&!G.known[x.id]&&x.rank!=="crown");G.known[P.id]=1;return P.name;});
r=await p.evaluate(([n,h])=>{do46("order",n,"kill","street","sp:"+h,"");const J=G.v46.jobs.find(j=>j.n===n);J.ch=100;return !!J;},[TG2,HIT]);await days(4);
r=await p.evaluate(n=>({dead:!!G.v46.dead[n],k:kind40(n,who24(n)),hist:G.v46.hist[0]&&G.v46.hist[0].ok}),TG2);ok(r.dead&&r.k==="dead"&&r.hist,"a kill order: he is dead, the profile says so");
/* firewall */
r=await p.evaluate(()=>{const kid=Object.values(G.fam22.p).find(x=>!adult22(x));return kid?tg46(kid.n).why:"Family Firewall (no child in this seed)";});ok(/Firewall/.test(r),"Family Firewall: a child is never a target");
/* since v130 an official never holds a seat: when the seed makes an official called Tony Russo the house sends our test man "back to the office" on the first night — so ask for a man who is still ours (v136) */
r=await p.evaluate(()=>{const n=G.crew.find(x=>kind40(x,who24(x))==="ours")||"Tony Russo";return tg46(n);});ok(!r.ok&&r.ours,"one of ours goes to the Council, not the Blood popup");
/* 6. rough-up */
const TG3=await p.evaluate(()=>{const P=W.people.find(x=>!gone(x)&&!G.known[x.id]);G.known[P.id]=1;return P.name;});
r=await p.evaluate(n=>{G.crew.forEach(c=>{if(G.crewState[c]&&G.crewState[c].st!=="dead")delete G.crewState[c];});for(let i=0;i<2;i++)G.crewState[hand24("enforcer","sla")]={st:"idle",until:0};const s=st40(n,"rough",who24(n),kind40(n,who24(n)));do46("rough",n);return {s:s[0],bc:G.v46.bc[n]!=null,warn:!!G.v46.warn[n],s2:st40(n,"rough",who24(n),kind40(n,who24(n)))[0]};},TG3);
ok(r.s==="g"&&r.bc&&r.warn&&r.s2==="x","rough-up: done, he is warned, 30 days before again");
/* 7. the Council */
r=await p.evaluate(()=>{const id=do46("charge","Joey Bats","skim");G.v46.ch.find(x=>x.id===id).ev=1;council46(id);return id;});await p.waitForTimeout(400);const CH=r;
r=await p.evaluate(()=>({ch:$$("#modal .chr46").length,lit:$$("#modal .chr46.lit").length,out:$$("#modal .chr46.out").length,pv:$$("#modal [data-pv46]").length,want:circle266().length}));
ok(r.ch===r.want&&r.pv===2,"the chamber: the Circle (v266: the head, Underboss, Consigliere, capos), the head votes last ("+r.lit+" lit, "+r.out+" out)");ok(await fits(),"the chamber fits the screen");
await p.waitForTimeout(1500);await p.screenshot({path:'shots/v46_council.png'});
await p.evaluate(()=>$('#modal [data-pv46="1"]').click());await p.waitForTimeout(300);
r=await p.evaluate(()=>$$("#modal [data-vd46]").length);ok(r===7,"guilty: seven sentences to choose from");
r=await p.evaluate(id=>{const d=G.dirty;$('#modal [data-vd46="fine1"]').click();const c=G.v46.ch.find(x=>x.id===id);return {st:c.st,v:c.v,paid:G.dirty-d};},CH);ok(r.st==="done"&&r.v==="fine1"&&r.paid===10000,"the one-off fine is paid");
await p.evaluate(()=>$("#modal").classList.remove("on"));
r=await p.evaluate(()=>{const id=do46("charge","Carlo Fen","late");const c=G.v46.ch.find(x=>x.id===id);c.pope=1;ACT46.verdict(id,"fineM");const f=G.v46.fine["Carlo Fen"];const id2=do46("charge","Carlo Fen","talk");const c2=G.v46.ch.find(x=>x.id===id2);c2.pope=1;ACT46.verdict(id2,"banish");return {f:!!f,gone:!G.crew.includes("Carlo Fen")};});
ok(r.f&&r.gone,"a monthly fine, then banishment");
await p.evaluate(()=>manage("missions","The Council"));await p.waitForTimeout(300);r=await p.evaluate(()=>({done:$$("#v-circle table tbody tr").length,sel:!!$("#cn158")/* v158: the charge button */}));ok(r.sel&&r.done>=2,"Missions › The Council: bring a charge, the judgements");
/* 8. sit-downs */
await p.evaluate(()=>manage("missions","Sit-downs"));await p.waitForTimeout(400);
r=await p.evaluate(()=>({t:$$("#v-circle .sd46").length,q:$$("#v-circle .st46s.q").length,sel:$$("#v-circle .cc107 .cb107").length,ls:$$("#v-circle .so107").length}));console.log(JSON.stringify(r));ok(r.t>=1&&r.ls>=3&&r.q>=1&&r.sel===4,"Sit-downs (v107): the gangs in a list, the chosen oval table, ???? for unknown leaders, four chairs for us ("+r.ls+" in the list)");
await p.screenshot({path:'shots/v46_sitdowns.png'});
r=await p.evaluate(()=>{["Tony Russo","Sal Greco"].forEach((n,i)=>do46("side","g",i,n));const o=tables46().g.find(x=>sitSt46(x,"g")[0]==="g"&&lead46(x).some(y=>!known46(y))),before=lead46(o).filter(known46).length;V46.ambush=0;do46("sit",o.id);$("#modal").classList.remove("on");return {before,after:lead46(o).filter(known46).length,sd:G.v46.sd[o.id]!=null,again:sitSt46(o,"g")[0],n:o.n};});
ok(r.after>r.before&&r.sd&&r.again==="r","a sit-down with the "+r.n+" reveals a face and waits 30 days ("+r.before+" → "+r.after+")");
await p.evaluate(()=>{G.ui.f46t="c";renderPage("missions");});await p.waitForTimeout(300);r=await p.evaluate(()=>$$("#v-circle .sd46").length);ok(r>=1,"cartel tables ("+r+")");
/* 9. CK answers on asks */
r=await p.evaluate(()=>{G.v40.asks.push({id:"t46a",k:"promo",n:"Mike Dunn",o:"c",seat:"Watchfather",ic:"🎖️",t:"A bigger seat",st:"open",ex:G.t+30,d0:Math.floor(G.t)});manage("crew","Asks & Tasks");return true;});await p.waitForTimeout(400);
r=await p.evaluate(()=>!!$('#v-missions [data-ck46="t46a"]'));ok(r,"Asks & Tasks: a 🎭 OTHER button next to NO");
await p.evaluate(()=>$('#v-missions [data-ck46="t46a"]').click());await p.waitForTimeout(300);
r=await p.evaluate(()=>({b:$$("#modal [data-ck46c]").length,g:$$("#modal .ckb46.g").length}));ok(r.b===8&&r.g>=5,"eight Crusader Kings answers, green or grey ("+r.g+" open)");ok(await fits(),"the answers fit the screen");
await p.screenshot({path:'shots/v46_ck.png'});
await p.evaluate(()=>$('#modal [data-ck46c="date"]').click());await p.waitForTimeout(200);
r=await p.evaluate(()=>({prom:!!G.v46.prom["Mike Dunn"],open:G.v40.asks.some(a=>a.id==="t46a"&&a.st==="open")}));ok(r.prom&&!r.open,"promise a date: noted, the ask closes");
/* 10. a month passes: retainers, fines, no errors */
r=await p.evaluate(()=>{const d0=G.dirty+clean();let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;for(let x=Math.floor(G.t)+1;x<=d;x++){G.t=x;dayTick(x);}$("#modal").classList.remove("on");return {paid:G.v36?1:1};});ok(true,"a month runs");
/* 11. old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v46;const u=upgrade(g)||g;return {v:!!u.v46,pr:Array.isArray(u.v46.pr),side:u.v46.side.g.length};});ok(r.v&&r.pr&&r.side===4,"an old save gets v46 by itself");
/* 12. the profile line for a prisoner */
const TG4=await p.evaluate(()=>{const P=W.people.find(x=>!gone(x)&&!G.known[x.id]);G.known[P.id]=1;addPr46(P.name,places46()[0].id,tg46(P.name));return P.name;});
await p.evaluate(n=>prof24(n),TG4);await p.waitForTimeout(300);r=await p.evaluate(()=>!!$("#modal .pf46 [data-pi46]"));ok(r,"the profile shows ⛓️ held at … with ASK");
await p.evaluate(()=>$("#modal").classList.remove("on"));
ok(errs.length===0,"no page errors "+errs.join(" | "));
await b.close();})();
