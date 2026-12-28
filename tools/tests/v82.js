/* v82: the Underworld and Recruiting patch — three rankings (organisations, street gangs, motor clubs) as cards, the organisation file by kind,
   the Connections Board by cartel, Who's Who and Relations gone (old names redirect), Meeting Rooms with the moves on the right, The Plug in
   Finances (The Plug · Deal Book · Trade Deals: tastes, fixed end dates, the come-back table, the bargaining bars), Affiliates (muscle) and
   Gang Crews in Recruiting, People's rank boxes for the law / politics / business, recruits by place, the Hired tabs and info chips, Activities
   as cards with one popup. 2560×1294 (the owner's window). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const open=async pg=>{await pg.goto(FILE);await pg.waitForFunction(()=>typeof G!=='undefined'&&G);await pg.waitForTimeout(500);
	await pg.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await pg.waitForTimeout(900);};
await open(p);
const closeAll=()=>p.evaluate(()=>{$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const t=$("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await closeAll();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over0=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
const over=async()=>{const x=await over0();if(x<=1)return x;await p.waitForTimeout(700);/* the page settles a moment after a click */return over0();};
const days=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}},n);
const where=()=>p.evaluate(()=>{const t=G.ui.tab,s=G.ui.sub[t];return t+"|"+s+"|"+((G.ui.sec26||{})[t+"|"+s]||"");});
await p.evaluate(()=>{G.cash+=5e7;G.dirty+=5e6;G.rep.respect=20;window.alert0=alert;});

/* 1. the tabs and the old names */
r=await p.evaluate(()=>({u:MERGE26.under.map(m=>m[0]+":"+m[1].join(",")).join(" / "),f:SUBS.fin.join("|"),pl:(MERGE26.fin.find(m=>m[0]==="The Plug")||[0,[]])[1].join(","),fam:MERGE26.crew.find(m=>m[0]==="Family")[1].join(","),rec:MERGE26.crew.find(m=>m[0]==="Recruiting")[1].join(","),
	tut:["under|Streets","under|Meeting Rooms","fin|The Plug","crew|Recruiting","crew|People"].every(k=>!!TUTOR[k])}));
ok(r.u==="Streets:Criminal Organisation Ranking,Street Gang Rankings,Motor Club Rankings,Street War,Connections Board / War:Ongoing Wars,War Room,Claimed Turf / Meeting Rooms:The Table,Kingpins,Motor Clubs,Ears","Underworld = Streets (three rankings, Street War, Connections Board) · Meeting Rooms (v207: Ears) — "+r.u);
ok(r.f.split("|")[1]==="The Plug"&&r.pl==="The Plug,Deal Book,Trade Deals","Finances › The Plug = The Plug · Deal Book · Trade Deals, right after The Books — "+r.f);
ok(/Hearts,Ambitious(,Parish Families)?(,Next Generation)?$/.test(r.fam),"Ambitious stands behind Hearts in Family (v88: Parish Families, v230: Next Generation last) — "+r.fam);
ok(/^Recruit,The List,Prison List,By Job,Recruit Well,Affiliates,Gang Crews,Lawyers,Specialists,Professionals,Poaching$/.test(r.rec),"Recruiting = Recruit (v103: The List · Prison List chips, the Well folded in) · By Job (v133) · Affiliates · Gang Crews · Lawyers · Specialists · Professionals — "+r.rec);ok(r.tut,"every moved page has its tutorial");
for(const [a,s,want] of [["under","Who's Who","under|Streets|Street Gang Rankings"],["under","Rankings","under|Streets|Street Gang Rankings"],["under","Syndicates","under|Streets|Criminal Organisation Ranking"],["under","Biker Clubs","under|Streets|Motor Club Rankings"],
	["under","Diplomacy","fin|The Plug|Trade Deals"],["under","The Plug","fin|The Plug|Deal Book"],["under","Deal Book","fin|The Plug|Deal Book"],["under","Affiliates","crew|Recruiting|Affiliates"],["under","Street Crews","crew|Recruiting|Gang Crews"],["under","Ambitious","crew|Family|Ambitious"],["under","Connections","under|Streets|Criminal Organisation Ranking"]]){
	await go(a,s);r=await where();ok(r===want,`the old link ${a} › ${s} lands on ${want} — ${r}`);}

/* 2. the three rankings */
for(const [sec,cls,us] of [["Criminal Organisation Ranking","k-cartel","La Cattedrale"],["Street Gang Rankings","k-gang","Bone 17"],["Motor Club Rankings","k-biker",""]]){await go("under",sec);
	r=await p.evaluate(([cls,us])=>{const C=[...document.querySelectorAll("#v-under .rc82")],vis=C.filter(c=>c.offsetParent&&c.getBoundingClientRect().height>20),v=$("#v-under").getBoundingClientRect();
		return {n:C.length,vis:vis.length,kind:C.filter(c=>c.classList.contains(cls)).length,us:us?C.some(c=>c.classList.contains("us")&&c.textContent.includes(us)):true,in:vis.every(c=>{const q=c.getBoundingClientRect();return q.bottom<=v.bottom+1&&q.right<=v.right+1;}),
			rk:vis.slice(0,3).map(c=>(c.querySelector(".rk82")||{}).textContent).join(","),prof:vis.filter(c=>c.querySelector(".rf82 [data-o34],.rf82 [data-cw82],.rf82 [data-go82]")).length,sit:C.filter(c=>c.querySelector("[data-sit82]")).length};},[cls,us]);
	ok(r.n>=5&&r.kind>=r.n-1&&r.us,`${sec}: ${r.n} cards of its kind${us?", "+us+" among them":""}`);ok(r.rk==="#1,#2,#3","… ranked from #1 — "+r.rk);ok(r.in&&await over()<=1,"… and all of it inside one view");ok(r.prof===r.vis&&r.sit>=Math.floor(r.n/2),"… every card has OPEN PROFILE, the others a SIT-DOWN button");}
/* scope: the country and Los Angeles */
await go("under","Street Gang Rankings");r=await p.evaluate(()=>{const b=[...document.querySelectorAll("#v-under [data-sc82]")];const a=document.querySelectorAll("#v-under .rc82").length;const o=b.find(x=>!x.classList.contains("on")&&!x.classList.contains("gold"));const t=b.map(x=>x.textContent.trim()).join("|");if(o)o.click();return {t,a,b:document.querySelectorAll("#v-under .rc82").length,sel:[...document.querySelectorAll("#v-under select[data-s77] option")].map(x=>x.textContent).join("|")};});
ok(/USA/.test(r.t+r.sel)&&/Los Angeles|LA/.test(r.t+r.sel),"the street gangs rank for the USA and for Los Angeles — "+(r.t||r.sel));
/* the file by kind */
r=await p.evaluate(()=>{const out={};for(const [k,id] of [["syn",([...orgs34().values()].find(o=>o.kind==="syn")||{}).id],["gang",([...orgs34().values()].find(o=>o.kind==="gang"&&o.fac)||{}).id],["biker",([...orgs34().values()].find(o=>o.kind==="biker")||{}).id]]){$("#modal").classList.remove("on");STK32.length=0;org34(id);const pop=$("#modal .pop");out[k]={on:$("#modal").classList.contains("on"),cls:pop?((pop.querySelector(".mk82")||{dataset:{}}).dataset.k82||"")+" "+getComputedStyle(pop).borderTopColor:"",sit:!!document.querySelector("#modal [data-sit82]"),links:document.querySelectorAll("#modal [data-go82],#modal [data-rm82],#modal [data-cb82go]").length};}$("#modal").classList.remove("on");STK32.length=0;return out;});
ok(r.syn.on&&r.gang.on&&r.biker.on&&new Set([r.syn.cls,r.gang.cls,r.biker.cls]).size===3,"the organisation file looks different for a cartel, a gang and a club — "+[r.syn.cls,r.gang.cls,r.biker.cls].join(" / "));
ok(r.syn.sit&&r.gang.sit&&r.biker.sit&&r.syn.links+r.gang.links+r.biker.links>=3,"… each asks for a sit-down and links to its pages");

/* 3. the Connections Board by cartel */
await go("under","Connections Board");r=await p.evaluate(()=>{const L=[...document.querySelectorAll("#v-under .cc82")],B=()=>($("#v-under .bd82")||$("#v-under .cb82")||{}).innerHTML||"";const a=B(),on0=(document.querySelector("#v-under .cc82.on")||{}).textContent;const o=L.find(x=>!x.classList.contains("on"));if(o)o.click();return {n:L.length,ch:B()!==a,on0:!!on0,on1:(document.querySelector("#v-under .cc82.on")||{}).textContent!==on0,left:L[0]?L[0].getBoundingClientRect().left<500:false};});
ok(r.n>=3&&r.left&&r.on0,"the Connections Board has the cartel list at the left ("+r.n+")");ok(r.ch&&r.on1,"a click on a cartel draws its own board");ok(await over()<=1,"… in one view");

/* 4. the deals: tastes, end dates, the come-back, the bars */
r=await p.evaluate(()=>{G.t=Math.floor(G.t);for(let i=0;i<12;i++){G.t+=1;dayTick(G.t);}$("#modal").classList.remove("on");STK32.length=0;for(let i=0;i<60&&offers36().filter(o=>o.taste&&(org34o(o.org)||{}).kind!=="syn").length<3;i++)fill36(Math.floor(G.t),1);/* no luck: three first deals wait */const O=offers36(),org=o=>org34o(o.org)||{},cart=O.filter(o=>org(o).kind==="syn"),small=O.filter(o=>org(o).kind!=="syn");
	return {n:O.length,cart:cart.length,taste:small.filter(o=>o.taste).length,tkg:small.filter(o=>o.taste).every(o=>o.min<=1.01&&o.scale>=1&&o.scale<=10.01),sell:O.filter(o=>o.side==="sell").length,des:designer82().length,term:O.every(o=>!o.term&&!o.end),un:Math.round(repUnder().earned)};});
ok(r.n>=3&&r.taste>=3&&r.tkg,`the first offers of gangs and clubs are first deals of 1 to 10 kg (v137; ${r.taste} of ${r.n})`);ok(r.cart===0,"no cartel deals at the start (nobody of ours knows them, v243) — "+r.cart);ok(r.sell===0&&r.des===0,"nobody buys from us before a designer drug is researched");ok(r.term,"no offer has a term (v243)");
r=await p.evaluate(()=>{const o=offers36().filter(x=>x.side==="buy"&&x.taste).sort((a,b)=>a.ppk-b.ppk)[0];window.OID=o.org;const n=G.v36.ord.length;accept36(o.id,o.min);$("#modal").classList.remove("on");STK32.length=0;const d=G.v36.ord[G.v36.ord.length-1];return {more:G.v36.ord.length===n+1,end:d&&d.end,nx:dateOf(next243(d)+1).d,org:o.org};});
ok(r.more&&!r.end&&r.nx===1,"an accepted first deal runs without an end date, next on the last day of the month (v243)");
await p.evaluate(()=>{window.TB=0;const _t=table82;table82=function(){window.TB++;return _t.apply(this,arguments);};});
await p.evaluate(()=>{addRel82(org34o(window.OID),25);});for(let i=0;i<60&&!(await p.evaluate(()=>(G.v82.done||{})[window.OID]||0));i++)await days(1);
r=await p.evaluate(()=>{const id=window.OID,A=asks82(),a=A.find(x=>x.org===id);return {done:(G.v82.done||{})[id]||0,run:G.v36.ord.some(o=>o.org===id),ask:a&&{kg:a.askKg||a.scale,min:a.min,id:a.id},need:needsAll64().some(n=>String(n.id).startsWith("tb82")),tb:window.TB};});
ok(r.done>=1&&r.run,"clean months count as a deal done, and it runs on");ok(r.ask&&r.ask.kg>1,"they offer a bigger deal — "+JSON.stringify(r.ask));ok(r.need||r.tb>0,"… as a popup and as a Needs card");
if(r.ask){const id=r.ask.id;r=await p.evaluate(id=>{$("#modal").classList.remove("on");STK32.length=0;sheet36(id);const pop=$("#modal .pop"),R=[...document.querySelectorAll("#modal input[type=range]")];const o=G.v36.off.find(x=>x.id===id);const rg=rng;rng=s=>String(s).includes("|ng82|")?()=>.999:rg(s);/* v252: a lucky yes to 30% is luck, not the rule */const low=prop82(id,o.min,Math.round(o.p0*.3));rng=rg;
	return {on:$("#modal").classList.contains("on"),bars:R.length,ch:!!document.querySelector("#modal .ch82"),low,left:(G.v36.off.find(x=>x.id===id)||{}).tr};},id);
	ok(r.on&&r.bars>=2&&r.ch,"the deal sheet bargains with bars (price, kilos) and shows the chance — "+r.bars+" bars");ok(r.low==="no"||r.low==="gone","an insulting price is refused ("+r.low+")");
	r=await p.evaluate(id=>{const o=G.v36.off.find(x=>x.id===id);if(!o)return {skip:1};const n=G.v36.ord.length;const res=prop82(id,o.min,Math.round(o.p0*1.15));return {res,more:G.v36.ord.some(x=>x.org===o.org),gone:!G.v36.off.some(x=>x.id===id)};},id);
	ok(r.skip||r.res==="ok"&&r.more||r.res==="no"||r.res==="gone","a generous price is taken or counted as a round ("+(r.res||"skipped")+")");}
await closeAll();
/* the two pages */
await go("fin","The Plug");r=await p.evaluate(()=>({info:!!document.querySelector("#v-fin .pi82"),lad:!!document.querySelector("#v-fin .ld82"),cards:document.querySelectorAll("#v-fin .pc82").length,lk:document.querySelectorAll("#v-fin .pc82.lk").length,ask:document.querySelectorAll("#v-fin [data-ask82]").length}));
ok(r.info&&r.lad,"The Plug explains itself in a box with the bulk ladder");ok(r.cards>=3,"… and shows the cartels as cards ("+r.cards+", "+r.lk+" still locked)");ok(await over()<=1,"… in one view");
await go("fin","Deal Book");r=await p.evaluate(()=>{const f=[...document.querySelectorAll("#v-fin [data-f82]")].map(x=>x.dataset.f82).join(","),fp=document.querySelectorAll("#v-fin [data-fp82]").length,rows=document.querySelectorAll("#v-fin [data-of36]").length;const s=document.querySelector('#v-fin [data-f82="sell"]');if(s)s.click();
	return {f,fp,rows,sell:(G.ui.db82||{}).s,after:document.querySelectorAll("#v-fin [data-of36]").length};});
ok(/buy/.test(r.f)&&/sell/.test(r.f)&&r.fp>=2,"the Deal Book filters Buy / Sell and by product — "+r.f+" · "+r.fp+" products");ok(r.sell==="sell"&&r.after<=r.rows,"… the SELL filter leaves only what they want to buy ("+r.rows+" → "+r.after+")");
await p.evaluate(()=>{G.ui.db82={s:"all",p:""};});await go("fin","Deal Book");ok(await over()<=1,"the Deal Book fits one view");
await go("fin","Trade Deals");r=await p.evaluate(()=>$("#v-fin").textContent.length);ok(r>200&&await over()<=1,"Trade Deals (the old Diplomacy page) opens in Finances and fits");
/* a designer drug opens selling */
r=await p.evaluate(()=>{const d0=designer82().length;try{const P=LC56_PRODUCTS||[];const X=G.lc56=G.lc56||{};}catch(e){}return {d0,fn:typeof isDes82};});ok(r.fn==="function","designer drugs are told apart ("+r.d0+" researched)");

/* 5. the meeting rooms */
await go("under","Kingpins");r=await p.evaluate(()=>{const v=$("#v-under"),L=v.querySelectorAll(".ls74 [data-o74],.ls74 button,.ls74 .li74").length,mv=[...v.querySelectorAll(".mv82")].map(b=>b.dataset.mv82.split("|")[0]);const ppl=v.querySelectorAll(".tb74 [data-p24]").length;return {L,mv:[...new Set(mv)].join(","),ppl,cold:!!v.querySelector(".cold82")};});
ok(/toast/.test(r.mv)&&/gift/.test(r.mv)&&/deal/.test(r.mv)&&/fav/.test(r.mv)&&/slight/.test(r.mv)&&/threat/.test(r.mv)&&/walk/.test(r.mv)&&/war/.test(r.mv),"the room's right side: warm the table, ask (favour, monthly deal), turn cold — "+r.mv);ok(await over()<=1,"the meeting room fits one view");
r=await p.evaluate(()=>{const v=$("#v-under"),b=v.querySelector('.mv82[data-mv82^="toast|"]'),id=b.dataset.mv82.split("|")[1],o=org34o(id),r0=rel34(o)||0;window.RID=id;if(b.disabled)return {dis:1};b.click();return {r0,r1:rel34(org34o(id))||0};});
ok(r.dis||r.r1>r.r0,"a toast warms the relation ("+r.r0+" → "+r.r1+")");
r=await p.evaluate(()=>{const v=$("#v-under"),b=v.querySelector('.mv82[data-mv82^="deal|"]');if(!b||b.disabled)return {dis:1};b.click();const on=$("#modal").classList.contains("on"),t=($("#modal .pop")||{}).textContent||"";$("#modal").classList.remove("on");STK32.length=0;return {on,ask:/kg|kilo/i.test(t)};});
ok(r.dis||r.on&&r.ask,"ASK FOR A MONTHLY DEAL opens the ask (product, purity, kilos) — the deal then lands in the deal pages");
await go("under","Kingpins");
r=await p.evaluate(()=>{const v=$("#v-under"),id=window.RID,b=v.querySelector('.mv82[data-mv82^="threat|"]'),r0=rel34(org34o(id))||0;if(!b||b.disabled)return {dis:1};b.click();return {r0,r1:rel34(org34o(id))||0,log:(G.v82.log||[]).length};});
ok(r.dis||r.r1<r.r0,"a threat cools it ("+r.r0+" → "+r.r1+")");
r=await p.evaluate(()=>{const o=[...orgs34().values()].find(o=>o.kind==="gang"&&o.fac&&ok82(o,"buy"));const n0=G.v36.off.length;ACT82.ask(o.id,"buy",(goods82(o,"buy")||["coke"])[0]||"coke",0,3);$("#modal").classList.remove("on");STK32.length=0;const of=G.v36.off[G.v36.off.length-1];return {more:G.v36.off.length>n0,org:of&&of.org===o.id,ask:of&&of.ask};});
ok(r.more&&r.org,"an ask at the table makes an offer in the Deal Book at once");

/* 6. Affiliates: the smallest gangs first, the muscle */
await p.evaluate(()=>{G.dirty+=9e6;alert=function(){};});await go("crew","Affiliates");
r=await p.evaluate(()=>{const v=$("#v-crew"),L=[...v.querySelectorAll(".tl82 [data-af82]")].map(b=>b.dataset.af82),t=L.map(k=>{const o=[...orgs34().values()].find(o=>o.fac===k||o.id===k);return o?o.tier||1:0;});const sorted=t.every((x,i)=>!i||t[i-1]<=x);return {n:L.length,sorted,t:t.slice(0,8).join(""),fl:v.querySelectorAll("[data-fl30]").length,tri:!!v.querySelector(".tri82")};});
ok(r.tri&&r.n>=3&&r.fl>=1,"Affiliates sits in Recruiting: the gangs at the left ("+r.n+"), their sets in the middle, ours at the right");ok(r.sorted,"the smallest gangs come first — tiers "+r.t);ok(await over()<=1,"… in one view");
r=await p.evaluate(()=>{const b=document.querySelector("#v-crew [data-fl30]"),x=b.dataset.fl30,k=x.slice(0,x.lastIndexOf("|"));for(let i=0;i<60&&!G.v30.aff.length;i++){G.v30.cd={};G.t+=1;flip30(k,"buy");}return G.v30.aff.length;});ok(r>=1,"a set comes over");
await go("crew","Affiliates");r=await p.evaluate(()=>{const b=document.querySelector("#v-crew [data-ms82]");if(!b)return {};b.click();const pop=$("#modal .pop"),t=pop?pop.textContent:"";const o={on:$("#modal").classList.contains("on"),war:/STREET WAR/i.test(t),hit:!!document.querySelector("#mh82"),job:/DIRTY JOB/i.test(t),prod:document.querySelectorAll("#modal [data-mp82]").length};$("#modal").classList.remove("on");STK32.length=0;return o;});
ok(r.on&&r.war&&r.hit&&r.job&&r.prod>=2,"a set's window: send it to a street war, take it on a hit, a dirty job, what it deals");
r=await p.evaluate(()=>{const a=G.v30.aff[0],n=(W.people.find(p=>p.fac&&p.rank>1)||W.people[5]).name;blood46(n);const inp=document.querySelector("#modal .mu82 input");if(!inp)return {};inp.checked=true;inp.dispatchEvent(new Event("change",{bubbles:true}));const w=BL46.w.kill,go=document.querySelector("#bgo46"),dis=!go||go.disabled;if(go)go.click();const J=G.v46.jobs[G.v46.jobs.length-1];$("#modal").classList.remove("on");STK32.length=0;window.L0=a.loy;return {w,dis,who:J&&J.who,busy:!!a.busy39,n:G.v46.jobs.length};});
ok(r.w&&r.w.startsWith("aff:")&&!r.dis&&r.who===r.w&&r.busy,"the Kill / Abduct window offers the affiliates as muscle, and the order goes to the set");
await days(10);r=await p.evaluate(()=>{const a=G.v30.aff[0],e=(G.v46b.dl||[])[(G.v46b.dl||[]).length-1]||{};return {jobs:G.v46.jobs.length,loy:a?a.loy:null,l0:window.L0,who:(e.who||[]).length,free:a?!busy39(a):true};});
ok(r.jobs===0&&r.loy!==r.l0&&r.who===0&&r.free,"the job ends: the set's loyalty moves ("+r.l0+" → "+r.loy+"), no dirt on our own people, the set is free again");

/* 7. Gang Crews: a Boss and his crew, seated like ours */
r=await p.evaluate(()=>{G.stash=G.stash||{};G.stash.coke=(G.stash.coke||0)+60;if(!houses39().length){buyBuilding("tapt","sla");const o=G.own[G.own.length-1];o.ready=0;}return houses39().length;});ok(r>=1,"a trap house with a free seat stands ready");
await go("crew","Gang Crews");r=await p.evaluate(()=>{const v=$("#v-crew");return {tri:!!v.querySelector(".tri82"),gangs:v.querySelectorAll(".tl82 [data-gc82]").length,cards:v.querySelectorAll(".gk82").length,keep:/keeps \d+%/.test(v.textContent),boss:/Boss/.test(v.textContent),lv:v.querySelectorAll(".gk82 .lv82").length};});
ok(r.tri&&r.gangs>=2&&r.cards>=1,"Gang Crews: the gangs at the left ("+r.gangs+"), their crews as cards ("+r.cards+")");ok(r.keep&&r.boss&&r.lv>=1,"a card names the Boss, the 1–3 product level and what the crew keeps");ok(await over()<=1,"… in one view");
r=await p.evaluate(()=>{const n0=G.sc24.crews.length;for(let i=0;i<60&&G.sc24.crews.length===n0;i++){G.v39.cd={};G.t+=1;manage("crew","Gang Crews");const bb=document.querySelector("#v-crew [data-sc39]");if(!bb)break;bb.click();$("#modal").classList.remove("on");STK32.length=0;}const c=G.sc24.crews.find(c=>c.flip39);return c?{h:c.hustler,d:(c.dealers||[]).length,house:!!c.house,t:titles24(c.hustler).map(x=>x[1]).join(","),own:(G.sc24.crews.find(x=>!x.flip39)||{dealers:[]}).dealers.length}:{};});
ok(r.h&&r.house&&r.d>=1,"a gang crew is hired and seated in a trap house with its dealers ("+r.d+")");ok(/Boss/.test(r.t||""),"its hustler carries the title Boss — "+r.t);
await go("ops","The Flow");r=await p.evaluate(()=>document.querySelectorAll("#v-ops .bs82").length);ok(r>=1,"the gang crew stands among the crews in The Flow, tagged BOSS");
r=await p.evaluate(()=>{const c=G.sc24.crews.find(c=>c.flip39);G.stash.coke=200;G.stash[c.prod]=200;/* what this crew sells depends on the seed */const d0=G.dirty;const e0=c.earnM||0;for(let i=0;i<15;i++){G.t=Math.floor(G.t)+1;dayTick(G.t);}$("#modal").classList.remove("on");STK32.length=0;return {w:Math.round(c.earnW||0),keep:V82.gcKeep,own:V82.ownKeep,why:JSON.stringify(c.why||"").slice(0,200)+" sup "+c.sup25+" prod "+c.prod+" stash "+JSON.stringify(G.stash).slice(0,80)};});
ok(r.w>0&&r.keep<r.own,"it deals and earns ("+r.w+" a week), keeping "+r.keep*100+"% where our own keep "+r.own*100+"%"+(r.w>0?"":" — "+r.why));
await go("crew","Street Crews");ok(await over()<=1,"Street Crews still fits with a gang crew on the list");

/* 8. People: the rank boxes for the law, politics, business */
await go("crew","People");
for(const g of ["law","pol","biz"]){r=await p.evaluate(g=>{const b=document.querySelector(`#v-crew .ps81 [data-rk81="${g}"]`);if(!b)return {no:1};b.click();const v=$("#v-crew"),B=[...v.querySelectorAll(".rb82")],P=v.querySelectorAll(".rp82 .pk81").length;const st=B.slice(1).map(x=>(x.querySelector("i")||{}).textContent.length);const desc=st.every((x,i)=>!i||st[i-1]>=x);
	const pick=B.find(x=>!x.classList.contains("on")&&!x.classList.contains("all"));let P2=null,t="";if(pick){pick.click();P2=$("#v-crew").querySelectorAll(".rp82 .pk81").length;t=($("#v-crew .rt82 b")||{}).textContent;}const lx=B[0]?B[0].getBoundingClientRect().left:0,rx=($("#v-crew .rp82")||v).getBoundingClientRect().left;return {n:B.length,P,desc,P2,t,pk:pick&&pick.dataset.rb82,left:lx<rx};},g);
	ok(!r.no&&r.n>=3&&r.left&&r.desc,`People › ${g}: rank boxes at the left, high → low (${r.n})`);ok(r.P>=1&&r.P2>=1&&r.t===r.pk,"… a click on a box shows its people at the right ("+r.pk+": "+r.P2+")");ok(await over()<=1,"… in one view");}
r=await p.evaluate(()=>{const b=document.querySelector('#v-crew .ps81 [data-rk81]:not([data-rk81="law"]):not([data-rk81="pol"]):not([data-rk81="biz"])');if(b)b.click();return {rg:!!document.querySelector("#v-crew .prg82"),gr:document.querySelectorAll("#v-crew .gr81").length};});ok(!r.rg&&r.gr>=1,"another rank brings the usual view back");

/* 9. Recruit: your recruits by place */
await p.evaluate(()=>{v9Pool().filter(c=>!(G.hired||{})[c.id]).slice(0,5).forEach(c=>{try{v9Hire(c.id);}catch(e){}});$("#modal").classList.remove("on");STK32.length=0;});await go("crew","Recruit");
r=await p.evaluate(()=>{const v=$("#v-crew"),t=[...v.querySelectorAll(".bar71 button")].find(b=>/Your recruits/.test(b.textContent));if(t)t.click();const B=[...v.querySelectorAll(".yb82")].map(b=>b.textContent.trim());const rows=()=>[...v.querySelectorAll(".yr82 table tr")].filter(tr=>tr.querySelector("td")).length;const a=rows();const ca=[...v.querySelectorAll(".yb82")].find(b=>/California/.test(b.textContent));if(ca)ca.click();
	const v2=$("#v-crew"),t2=[...v2.querySelectorAll(".bar71 button")].find(b=>/Your recruits/.test(b.textContent));if(t2&&!v2.querySelector(".yb82"))t2.click();const B2=[...$("#v-crew").querySelectorAll(".yb82")];return {B:B.slice(0,4),a,la:B2.some(b=>/Los Angeles/.test(b.textContent)),on:B2.some(b=>b.classList.contains("on")&&/California/.test(b.textContent)),info:/recruit/.test(B[0]||"")&&/month/.test(B[0]||"")};});
ok(r.B.length>=2&&/United States/.test(r.B[0])&&r.B.some(x=>/California/.test(x)),"Your recruits stand by place: United States › California … — "+r.B.map(x=>x.slice(0,22)).join(" · "));ok(r.info&&r.a>=1,"a box carries its basic numbers, the list below shows who lives there ("+r.a+")");ok(r.la&&r.on,"California opens with its city boxes (Los Angeles)");ok(await over()<=1,"… in one view");

/* 10. Lawyers · Specialists · Professionals: Hired, and the small chips */
for(const sec of ["Lawyers","Specialists","Professionals"]){await go("crew",sec);r=await p.evaluate(()=>{const v=$("#v-crew"),h=v.querySelector("h3.tt82");return {bars:[...v.querySelectorAll("details.lb33 summary b")].filter(b=>/Still out there|The ten searches/.test(b.textContent)).length,h:!!h,tabs:h?h.querySelectorAll("[data-hr82]").length:0,chips:h?[...h.querySelectorAll(".ic82 b")].map(b=>b.textContent).join(","):"",right:h&&h.querySelector(".ic82w")&&h.querySelector(".hb82")?h.querySelector(".ic82w").getBoundingClientRect().left>h.querySelector(".hb82").getBoundingClientRect().right:null};});
	ok(r.bars===0&&r.h&&r.tabs===2,`${sec}: no long bar below; Everyone / Hired at the title`);if(sec!=="Specialists")ok(/Still out there/.test(r.chips)&&(sec!=="Professionals"||/The ten searches/.test(r.chips))&&r.right,"… the old bars are small chips at the right of the title row — "+r.chips);
	r=await p.evaluate(()=>{const c=document.querySelector("#v-crew .ic82");if(!c)return {skip:1};c.click();const on=$("#modal").classList.contains("on")&&!!document.querySelector("#modal .ic82p");$("#modal").classList.remove("on");STK32.length=0;return {on};});ok(r.skip||r.on,"… a chip opens its list in a popup");
	r=await p.evaluate(()=>{document.querySelector('#v-crew [data-hr82="1"]').click();const v=$("#v-crew"),rows=[...v.querySelectorAll("table tr")].filter(t=>t.querySelector("td")).length,on=!!v.querySelector('[data-hr82="1"].on'),em=!!v.querySelector(".em82p");document.querySelector('#v-crew [data-hr82="0"]').click();return {rows,on,em,back:[...$("#v-crew").querySelectorAll("table tr")].filter(t=>t.querySelector("td")).length};});
	ok(r.on&&(r.rows===0?r.em:true)&&r.back>=r.rows,`… Hired shows only who works for us (${r.rows} of ${r.back})`);ok(await over()<=1,"… in one view");}
r=await p.evaluate(()=>{const L=lawyers42().filter(l=>lmet42(l.id))[0];if(!L)return {skip:1};try{hireL42(L.id);}catch(e){return {skip:String(e)};}return {n:Object.keys(G.v42.law||{}).length};});await go("crew","Lawyers");
if(!r.skip){r=await p.evaluate(()=>{document.querySelector('#v-crew [data-hr82="1"]').click();const rows=[...$("#v-crew").querySelectorAll("table tr")].filter(t=>t.querySelector("td"));const o={n:rows.length,fire:rows.every(t=>t.querySelector("[data-lf42]"))};document.querySelector('#v-crew [data-hr82="0"]').click();return o;});ok(r.n>=1&&r.fire,"a hired lawyer stands under Hired ("+r.n+")");}

/* 11. Activities: levels, cards, one popup */
await go("crew","Activities");r=await p.evaluate(()=>{const v=$("#v-crew");return {det:v.querySelectorAll("details.lb33").length,tw:v.querySelectorAll("table").length,lv:v.querySelectorAll(".lvb82").length,ac:v.querySelectorAll(".ac82").length,on:v.querySelectorAll(".lvb82.on").length};});
ok(r.det===0&&r.tw===0,"Activities has no list below any more");ok(r.lv===6&&r.on===1&&r.ac>=5,"six level tiles, the nights of the picked level as cards ("+r.ac+")");ok(await over()<=1,"… in one view");
r=await p.evaluate(()=>{const v=$("#v-crew"),b=[...v.querySelectorAll(".lvb82")].find(x=>!x.classList.contains("on")&&!x.classList.contains("no"));const a=[...v.querySelectorAll(".ac82 b")].map(x=>x.textContent).join("|");b.click();const c=[...$("#v-crew").querySelectorAll(".ac82 b")].map(x=>x.textContent).join("|");return {ch:a!==c,lv:G.ui.lv82,same:new Set(c.split("|")).size===c.split("|").length};});
ok(r.ch&&r.same,"another level shows its own nights, each once");
r=await p.evaluate(()=>{G.ui.lv82=0;renderPage("crew");const c=document.querySelector("#v-crew .ac82:not(.lk)");c.click();const on=$("#modal").classList.contains("on"),t=($("#modal .pop")||{}).textContent||"",n=c.querySelector("b").textContent;const pops=document.querySelectorAll("#modal .pop").length;$("#modal").classList.remove("on");STK32.length=0;return {on,has:t.toLowerCase().includes(n.toLowerCase().slice(0,12)),pops};});
ok(r.on&&r.has&&r.pops===1,"a click on a night opens one window for it");
r=await p.evaluate(()=>{const c=document.querySelector("#v-crew .ac82.lk");if(!c){G.ui.lv82=5;renderPage("crew");}const k=document.querySelector("#v-crew .ac82.lk");if(!k)return {skip:1};k.click();const m=$("#modal"),on=m.classList.contains("on"),needs=/NEEDS/.test(m.textContent),plan=!!m.querySelector("#pl83");m.classList.remove("on");return {on,needs,plan};});ok(r.skip||(r.on&&r.needs&&!r.plan),"a locked night says what it needs (v83: its popup, no PLAN)");
await closeAll();

/* 12. Ambitious in Family; every v82 page in one view; a main tab on its first sub-tab */
await go("crew","Ambitious");r=await where();ok(r==="crew|Family|Ambitious"&&await over()<=1,"Ambitious opens in Family and fits");
for(const [t,s] of [["under","Street War"],["under","The Table"],["under","Motor Clubs"],["fin","The Plug"],["crew","Affiliates"],["crew","Gang Crews"],["crew","Recruit"],["crew","Activities"]]){await go(t,s);const o=await over();ok(o<=1,`${t} › ${s} fits one view (${o})`);}
await closeAll();await p.click('#tabs button[data-tab="map"]');await p.waitForTimeout(300);await p.click('#tabs button[data-tab="under"]');await p.waitForTimeout(500);r=await where();ok(r.startsWith("under|Streets|Criminal Organisation Ranking"),"the Underworld icon opens on the first ranking — "+r);

/* 13. an old save, and the map window */
await p.evaluate(()=>{save=function(){};});await p.waitForTimeout(6000);/* a packed save still on its way would win over the one written here */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v82;o.ui.sub.under="Who's Who";(o.v36.ord||[]).forEach(x=>{x.end=Math.floor(o.t)+40;x.term=3;});(o.v36.off||[]).forEach(x=>{delete x.term;delete x.taste;});window.sv82=JSON.stringify(o);localStorage.setItem(SAVE_KEY,sv82);save=function(){};return (o.v36.ord||[]).length;});const nOrd=r;
for(let i=0,st=0;i<20&&st<2;i++){await p.waitForTimeout(500);st=await p.evaluate(()=>{if(localStorage.getItem(SAVE_KEY)===sv82&&!localStorage.getItem(ZK31))return 1;localStorage.removeItem(ZK31);/* the packed save wins over the plain one */localStorage.setItem(SAVE_KEY,sv82);return 0;})?st+1:0;}
await open(p);r=await p.evaluate(()=>({v:!!G.v82,sub:G.ui.sub.under,ord:G.v36.ord.length,end:G.v36.ord.every(o=>!o.end&&!o.term),crews:G.sc24.crews.length}));
ok(r.v&&r.ord===nOrd&&r.end,"an old save loads by itself: v82 state made, running deals lose their end date (v243) ("+nOrd+" "+JSON.stringify(r)+")");
await p.evaluate(()=>showTab("under"));await p.waitForTimeout(400);r=await where();ok(r.startsWith("under|Streets"),"… and a save that stood on Who's Who opens on Streets — "+r);
for(let i=0;i<3;i++)await days(10);ok(true,"30 more days run on the old save");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push("MAPWIN "+e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector("#tabs button"));await mw.waitForTimeout(1800);
r=await mw.evaluate(()=>({u:SUBS.under.join("|"),cmd:typeof CMDS.act82,v:!!G.v82}));ok(r.u==="Streets|War|Meeting Rooms"&&r.v,"the map window knows the new tabs");
await mw.evaluate(()=>manage("under","Affiliates"));await p.waitForTimeout(900);r=await where();ok(r==="crew|Recruiting|Affiliates","an old link from the map window opens Recruiting › Affiliates on the main screen — "+r);
r=await p.evaluate(()=>typeof CMDS.act82);ok(r==="function","map-window actions go through CMDS.act82");
console.log(errs.length?"PAGE ERRORS "+errs.slice(0,5).join(" || "):"no page errors");
await b.close();})();
