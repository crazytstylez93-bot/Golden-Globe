/* v37: trap houses & The Flow — fixed hidden stock by type, bagging rooms (hire / fill / free), what the baggers bag is what the corners sell,
   the Flow page (filters with red TBA, one row per set, runner, commander + lieutenant with their effect), cash-run drivers with rules, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};pay59=function(){};/* v63: the Path's step rewards (v59) would hide what a hire costs */if(typeof showDinner33!=='undefined')showDinner33=function(){};if(typeof showFeast35!=='undefined')showFeast35=function(){};
	G.cash+=5e6;G.dirty+=2e6;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Vic Moreno","Lou Bianco"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const page=(tab,s)=>p.evaluate(([tab,s])=>{G.ui.sub[tab]=OLDSUB26[tab+"|"+s]||s;G.ui.sec26=G.ui.sec26||{};G.ui.sec26[tab+"|"+G.ui.sub[tab]]=s;showTab(tab);renderPage(tab);return $("#v-"+tab).textContent;},[tab,s]);
const run=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}},n);
const shot=async n=>{await p.evaluate(()=>{$('#modal').classList.remove('on');window.scrollTo(0,0);});await p.screenshot({path:'shots/v37_'+n+'.png'});};
/* 1. a new game */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");return {v:!!G.v37,sec:merged26("ops","The Flow")[1],tut:!!TUTOR["ops|The Flow"]&&/ADD DRIVER/.test(TUTOR["logistics|Cash Runs"]),hold:hold37(h),rooms:rooms37(h),wk:wk31(h)};});
console.log(JSON.stringify(r));ok(r.v&&r.sec[0]==="The Flow"&&!r.sec.includes("Street Lines"),"Operations › Street opens on The Flow (Street Lines replaced)");ok(r.tut,"tutorials for The Flow and Cash Runs");
ok(r.hold===50&&r.rooms===1&&r.wk===3,"Luis's row house hides 50 kg, one room, the hustlers bag 3 kg a week");
/* 2. crews on the house; the bag limit */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");G.stash.coke=200;const c0=GEO.dist[h.dist];const D=DISTRICTS.filter(d=>GEO.dist[d.id]).sort((a,b)=>Math.hypot(GEO.dist[a.id].cx-c0.cx,GEO.dist[a.id].cy-c0.cy)-Math.hypot(GEO.dist[b.id].cx-c0.cx,GEO.dist[b.id].cy-c0.cy));
	["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Vic Moreno","Lou Bianco"].forEach(n=>{for(const d of D){if(!freeCorners24(d))continue;const k=G.sc24.crews.length;quiet13(()=>newCrew25(d.id,{hustler:n,house:h.id,prod:"coke",pur:0,tier:0,arm:0,veh:""}));if(G.sc24.crews.length>k)break;}});
	["Ana Ruiz","Ben Cole","Carl Diaz","Dom Vitale"].forEach(n=>{if(!G.crew.includes(n))G.crew.push(n);});
	const crews=G.sc24.crews.filter(c=>c.trap===h.id),need=crews.reduce((s,c)=>s+needWk25(c),0);return {n:crews.length,need:+need.toFixed(2),wk:wk31(h)};});
console.log(JSON.stringify(r));ok(r.n>=3,"crews opened on Luis's house ("+r.n+")");
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24"),c0=G.cash+G.dirty,w0=wk31(h);do37("bagHire",h.id);const B=baggers37(h);return {b:B.length,paid:Math.round(c0-G.cash-G.dirty),w0,w1:+wk31(h).toFixed(2),free:bagFree37(h),again:(do37("bagHire",h.id),baggers37(h).length)};});
console.log(JSON.stringify(r));ok(r.b===4&&r.paid===2000&&r.w1>r.w0+4,"HIRE: four baggers for $2,000, bagged a week "+r.w0+" → "+r.w1);ok(r.free===0&&r.again===4,"one room only: a second hire is refused");
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");do37("bagFree",[h.id,0]);const a=baggers37(h).length;const idle=G.crew.filter(n=>crewStatus(n)==="idle"&&v9Fits(n,"bagger")).length;do37("bagFill",h.id);return {a,idle,b:baggers37(h).length};});
console.log(JSON.stringify(r));ok(r.a===0&&(r.b===Math.min(4,r.idle)),"✕ frees the room; FILL puts free people of ours in it ("+r.b+")");
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");if(baggers37(h).length<4){do37("bagFree",[h.id,0]);do37("bagHire",h.id);}h.up19={b:"B",t:1};SC37=null;return {hold:hold37(h),rooms:rooms37(h),free:bagFree37(h)};});
ok(r.hold===63&&r.rooms===2&&r.free===4,"a Volume tier: 25% more hiding space ("+r.hold+" kg) and a second room");
/* 3. the bag limit sells: a full house passes on about what it bags */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");h.up19=null;delete h.up38;if(G.v38)G.v38.seq++;SC37=null;const cr=G.sc24.crews.filter(c=>c.trap===h.id);G.stash.coke=5000;const C0=G.sc24.crews;G.sc24.crews=C0.concat(cr.map(c=>({...c,id:c.id+"x"})));/* v336: four crews need less than 3 kg now, so for this check they count twice */const before=G.stash.coke,need=cr.reduce((s,c)=>s+needWk25(c),0),wk=wk31(h);
	const keep=G.staff[h.id];G.staff[h.id]=[];const wk0=wk31(h);supply25();const used0=before-G.stash.coke;G.staff[h.id]=keep;G.stash.coke=5000;supply25();const used1=5000-G.stash.coke;G.sc24.crews=C0;return {need:+need.toFixed(2),wk0,wk:+wk.toFixed(2),used0:+used0.toFixed(2),used1:+used1.toFixed(2)};});
console.log(JSON.stringify(r));ok(r.used0<=r.wk0*1.6+.01&&r.used1>r.used0,"without baggers the corners get about 3 kg; with a bagging crew more ("+r.used0+" → "+r.used1+" kg)");
/* 4. hidden stock per product */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");G.stash.coke=30;SC37=null;const S=stock37().get(h.id),C=cap29(h);return {sum:+S.sum.toFixed(1),coke:+(S.p.coke||0).toFixed(1),space:C.space,used:+C.used.toFixed(1)};});
console.log(JSON.stringify(r));ok(r.coke>0&&r.space===50&&r.used===r.sum&&r.sum<=50,"the house lists its kilos per product, never more than it hides ("+r.used+" / "+r.space+")");
/* 5. The Flow page */
let t=await page("ops","Street Lines");r=await p.evaluate(()=>({rows:$$("#v-ops .fl37r").length,bag:$$("#v-ops .sfb29.bag").length,run:$$("#v-ops [data-rn37]").length,rk:$$("#v-ops .sfb29.rk").length,need:$$("#v-ops .sfb29.rk.need").length,flt:$$("#v-ops .fl37 select").length,w:document.documentElement.scrollWidth}));
console.log(JSON.stringify(r));ok(r.rows>=1&&r.bag>=1&&r.run>=1&&r.rk===2*r.rows&&r.flt===4,"The Flow: a row per set with bagging rooms, runner, the two ranks and four filters");ok(/Tony Russo/.test(t)&&/kg (hidden|estimated pool share)/.test(t),"the row shows the crew and the hidden kilos");
ok(r.need>=2,"commander and lieutenant pulse red on a set of 3+ crews");ok(r.w<=2560,"no sideways scrolling ("+r.w+" px)");await shot("flow");
r=await p.evaluate(()=>{const s=$("#v-ops [data-f37='flow|cont']");s.value="eu";s.onchange();const a=$$("#v-ops .fl37s.tba").length,txt=$("#v-ops").textContent;const s2=$("#v-ops [data-f37='flow|cont']");s2.value="na";s2.onchange();const s3=$("#v-ops [data-f37='flow|st']");s3.value="California";s3.onchange();const s4=$("#v-ops [data-f37='flow|city']");s4.value="Los Angeles";s4.onchange();
	const rows=$$("#v-ops .fl37r").length;$("#v-ops [data-fa37='flow']").click();return {a,tba:/TBA/.test(txt),rows,cleared:JSON.stringify(G.ui.f37.flow)};});
console.log(JSON.stringify(r));ok(r.a>=1&&r.tba,"Europe: the filters behind it turn red, TBA");ok(r.rows>=1&&r.cleared==="{}","North America › California › Los Angeles shows the sets; ☐ All clears");
/* 6. ranks */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24"),c=G.sc24.crews.find(x=>x.trap===h.id),d=DISTRICTS.find(x=>x.id===c.dist);/* v63: a bad week (patrol, rain) pins the factor to its floor and hides the ranks' effect: take a week in the open range */let k63=0;while((why24(c,d)[0]<.5||why24(c,d)[0]>1.1)&&k63++<40)G.t+=7;const f0=why24(c,d)[0],w0=why24(c,d)[1];
	const cand=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");do37("lt",[h.id,cand[0]]);do37("cmd",cand[1]);const f1=why24(c,d)[0],g=typeof SKU40!=="undefined"?Math.round((sk32(ltOf37(h)).itm-5)*.01*1000)/1000:0;const b0=_why37(c,d)[0];return {ex:clamp(b0+RANK37.both,.4,1.7)-clamp(b0+RANK37.lt+RANK37.cmd,.4,1.7)/* v336: a raided, hot corner stands on the floor of 0.4 */,f0:+f0.toFixed(3),f1:+f1.toFixed(3),g:Math.abs(g)>=.005?g:0,w0,lt:ltOf37(h),cmd:cmdOf37(),st:G.crewState[cand[0]].st,cmdD:(G.sc24.cmd[cand[1]]||[]).length};});
console.log(JSON.stringify(r));ok(/no lieutenant/.test(r.w0)&&/no commander/.test(r.w0),"a set of 3+ without ranks says why it sells less");ok(r.lt&&r.cmd&&Math.abs(r.f1-r.f0-r.ex-r.g)<.002,"lieutenant + commander: −15% becomes +5% ("+r.f0+" → "+r.f1+(r.g?", v40 the lieutenant's intimidation "+r.g:"")+")");
ok(/^lieutenant/.test(r.st)&&r.cmdD>=20,"the lieutenant is busy with the set; the commander covers every LA district ("+r.cmdD+")");
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");rankPop37(h.id,"lt");/* v98: the seat opens the one seat picker (rows data-pk98) */const n=$$("#modal [data-pk98]").length,t=/WHO TAKES THE SEAT/.test($("#modal").textContent)&&/Lieutenant/.test($("#modal").textContent);$("#modal").classList.remove("on");$("#modal").innerHTML="";return t?n:0;});ok(r>=2,"the lieutenant's seat opens the seat picker with candidates ("+r+")");
/* 7. a runner bought here */
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24"),R0=runners37(h).have.length,f0=G.fleet.length;do37("runner",[h.id,"v:beater"]);return {R0,R1:runners37(h).have.length,f:G.fleet.length-f0};});
console.log(JSON.stringify(r));ok(r.R1===r.R0+1&&r.f===1,"＋ RUNNER buys a car and recruits a driver");
/* 8. cash runs: ADD DRIVER, rules, no-driver throttle */
t=await page("logistics","Cash Runs");r=await p.evaluate(()=>({add:$$("#v-logistics [data-dr37]").length,txt:/ADD DRIVER/.test($("#v-logistics").textContent),send:/SEND NOW/.test($("#v-logistics table").textContent)}));
ok(r.add>=1&&r.txt&&!r.send,"Cash Runs: SEND NOW became ＋ ADD DRIVER");
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24");G.fleet.push({id:"fT37",v:"sedan",g:"own_h24",crew:[],day:0});carPop37(h.id,"drv");const cars=$$("#modal [data-ca37]").length,rules=$$("#modal [data-ru37]").length;$$("#modal [data-ru37]").find(b=>b.dataset.ru37==="a100000").click();$("#go37").click();
	const D=drv37(h.id);G.cv14.held[h.id]=50000;const r0=cvRisk(h,50000,0).rows.map(x=>x[0]).join("|");return {cars,rules,D:!!D,rule:D&&D.rule,r0};});
console.log(JSON.stringify(r));ok(r.cars>=3&&r.rules===7&&r.D&&r.rule==="a100000","the driver popup: cars, 7 rules; driver added with 'at $100,000'");ok(/Driver/.test(r.r0),"his driving skill is in the risk rows");
r=await p.evaluate(()=>{const h=G.own.find(o=>o.id==="own_h24"),d=Math.floor(G.t);runs37(d);const a=G.cv14.runs.filter(x=>x.from===h.id&&!x.done).length;G.cv14.held[h.id]=150000;runs37(d);const b2=G.cv14.runs.filter(x=>x.from===h.id).length;return {a,b:b2,held:G.cv14.held[h.id]};});
console.log(JSON.stringify(r));ok(r.a===0&&r.b>=1&&r.held===0,"at $100,000: no run at $50,000, a run at $150,000");
r=await p.evaluate(()=>{const o=G.own.find(x=>x.k==="trap"&&x.id!=="own_h24")||(buyBuilding("tapt","sla"),G.own[G.own.length-1]);o.ready=0;G.cv14.held[o.id]=60000;G.cv14.cfg.min=2000;const d=Math.floor(G.t);G.cv14.last[o.id]=d-3;const a=cvSend(o.id,false);G.cv14.last[o.id]=d-8;const b2=cvSend(o.id,false);const R=cvRisk(o,1000,0);return {a,b:b2,rows:R.rows.map(x=>x[0]).join("|")};});
console.log(JSON.stringify(r));ok(r.a===false&&r.b===true&&/borrowed car/.test(r.rows),"no driver: at most once a week, × 1.5 risk");
/* 9. a month runs clean; the page after the month */
await run(35);t=await page("ops","The Flow");r=await p.evaluate(()=>({rows:$$("#v-ops .fl37r").length,tile:TILE26["ops|The Flow"]()}));ok(r.rows>=1,"35 days run; The Flow still draws ("+JSON.stringify(r.tile)+")");await shot("flow_month");
await page("logistics","Cash Runs");await shot("cash");
/* 10. an old save: no v37, a trap house with crews and no baggers gets a bagging crew */
const save=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v37;const h=o.own.find(x=>x.id==="own_h24");o.staff[h.id]=[];return o;});
const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push("old: "+e.message));await p2.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p2.waitForFunction(()=>typeof G!=='undefined'&&G);
r=await p2.evaluate(s=>{const o=upgrade(s);G=o;pause();const h=G.own.find(x=>x.id==="own_h24");const a=baggers37(h).length;G.t+=1;dayTick(Math.floor(G.t));return {old:G.v37.old,a,b:baggers37(h).length,crews:G.sc24.crews.filter(c=>c.trap===h.id).length};},save);
console.log(JSON.stringify(r));ok(r.a===0&&r.b===4&&r.old===2,"old save: the house with crews got one bagging crew (the hustlers' cousins)");
console.log(errs.length?"FAIL page errors:\n"+errs.join("\n"):"OK   no page errors");await b.close();})();
