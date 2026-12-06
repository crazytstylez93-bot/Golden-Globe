/* Golden Globe autopilot: plays the game by itself for balance backtests. Loaded into the page by tools/backtest.js. Uses only the game's own functions. */
/* AUTOPILOT for the 20-year backtest. Runs inside the page. Uses only the game's own functions. */
window.BOT={err:{},stats:[],ev:{}};
function bE(k,e){BOT.err[k]=(BOT.err[k]||0)+1;if(BOT.err[k]<=3)console.warn("BOT "+k+": "+(e&&e.message));}
function bEv(k){BOT.ev[k]=(BOT.ev[k]||0)+1;}
function bMoney(){return clean()+G.dirty;}
function bIdle(){return G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle"&&!(typeof ltBusy==="function"&&ltBusy().includes(n)));}
function bModal(){const m=$("#modal");if(!m.classList.contains("on"))return;const ch=[...m.querySelectorAll(".ch")];
	if(ch.length){const pick_=m.querySelector(".ch.b")||m.querySelector(".ch.a")||ch[0];bEv("popup");pick_.click();}else m.classList.remove("on");if(m.classList.contains("on"))m.classList.remove("on");}
function bBuyKind(k,budget,places){const specs=SPECS.filter(s=>s.k===k).sort((a,b)=>(specCost(a,findPlace("sla"))||1e9)-(specCost(b,findPlace("sla"))||1e9));
	for(const S of specs){for(const d of places){const D=findPlace(d);if(!D)continue;const [ok]=specFits(S,D);if(!ok||!freeSlots(D,S.k))continue;const c=specCost(S,D)||0;if(c>budget)continue;const n=G.own.length;buyBuilding(S.id,d);if(G.own.length>n){bEv("buy_"+k);return true;}}}return false;}
function bLA(){const cnt={};G.own.filter(o=>GEO.dist[o.dist]).forEach(o=>cnt[o.dist]=(cnt[o.dist]||0)+1);const mine=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);const rest=DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id).sort((a,b)=>(G.heat[a]||0)-(G.heat[b]||0));return ["sla",...mine,...rest];}
function bEcon(day){const m=bMoney(),own=G.own,cnt=k=>own.filter(o=>o.k===k).length,idle=bIdle();
	/* contacts: meet ($100) and recruit for free when trust allows */
	try{CONTACTS.forEach(c=>{const n=c[0];if(G.crew.includes(n))return;if(!G.met[n]&&canMeet(n)[0]&&bMoney()>=150){if(G.cash>=100)G.cash-=100;else if(G.dirty>=100)G.dirty-=100;else G.bank-=100;G.met[n]=1;bEv("meet");}else if(G.met[n]&&canRecruit(n)[0]){G.crew.push(n);bEv("contact");}});}catch(e){bE("contacts",e);}
	/* recruits (paid) only when the money flows */
	try{const H=(G.mhist||[]).slice(-1)[0]||{inc:0,cost:1};const want=Math.min(90,14+cnt("trap")*5+cnt("safe")*2+Object.keys(G.made||{}).length);if(G.crew.length<want&&m>60000){const P=v9Pool().filter(c=>!(G.hired||{})[c.id]&&c.fee<m*.15&&!c.plant).sort((a,b)=>v9Score(b)-v9Score(a));if(P[0]){const n=G.crew.length;v9Hire(P[0].id);if(G.crew.length>n)bEv("hire");}}}catch(e){bE("hire",e);}
	/* LA buildings */
	try{const bud=G.own.length<4?m*.7:m*.35;const ratio=[["safe",cnt("safe")<Math.max(1,Math.ceil(cnt("trap")/2))],["hq_wait",false],["front",cnt("front")<Math.max(4,Math.ceil(cnt("trap")*.8))],["trap",(G.lines||[]).length>=cnt("trap")*1.5&&cnt("trap")<24]];for(const [k,need] of ratio){if(need&&bBuyKind(k,bud,bLA()))break;}}catch(e){bE("buy",e);}
	/* cartel buildings */
	try{if((G.lad||0)>=LSTEPS.findIndex(s=>s.ti===5)&&m>300000){if(!cnt("hq"))bBuyKind("hq",m*.4,bLA());else if(cnt("wh")<1+Math.floor((G.lad||0)/6))bBuyKind("wh",m*.3,bLA());else if(cnt("lab")<1+Math.floor((G.lad||0)/5))bBuyKind("lab",m*.3,bLA().concat(REGIONS.map(r=>r.id)));
		else if(cnt("farm")<Math.floor((G.lad||0)/5))bBuyKind("farm",m*.3,REGIONS.map(r=>r.id));else if(m>5e6)bBuyKind(pick(rng("x"+day),["wh","lab","farm"]),m*.2,REGIONS.map(r=>r.id));}}catch(e){bE("cartelbuy",e);}
	/* lines */
	try{own.filter(o=>o.k==="trap"&&v10Ready(o)&&(G.lines||[]).filter(l=>l.trap===o.id).length<2).forEach(o=>{const id=bIdle();if(id.length<2)return;const prod=["meth","coke","crack","heroin"].sort((a,b)=>lineInfo(b,0,0).net*pxIdx("Los Angeles",b)-lineInfo(a,0,0).net*pxIdx("Los Angeles",a))[0];const tier=id.length>=3&&m>200000?1:0,I=lineInfo(prod,0,tier);if(m<I.startup*3)return;const n=(G.lines||[]).length;startLine(o.id,prod,0,tier,id.slice(0,tier?3:2));if((G.lines||[]).length>n)bEv("line");});}catch(e){bE("line",e);}
	/* crews on buildings */
	try{if(day%9===0&&bIdle().length>8)own.filter(o=>CREWT[o.k]&&v10Ready(o)&&v9Fill(o)<1).slice(0,2).forEach(o=>quiet13(()=>v10FillCrew(o.id)));}catch(e){bE("crew",e);}
	/* payroll: cheapest eligible, keep it under ~25% of the last month's income */
	try{const H=(G.mhist||[]).slice(-1)[0]||{inc:30000},pay=W2.bribes.filter(b=>onPay(b.id)).reduce((s,b)=>s+bprice(b),0);if(pay<H.inc*.2&&m>150000&&day-(BOT.lastPay||-99)>=30){BOT.lastPay=day;const mine=new Set(own.map(o=>"d:"+o.dist));const lawD=W2.bribes.some(b=>onPay(b.id)&&b.cat==="law"&&b.scope.startsWith("d:"));const C=W2.bribes.filter(b=>lawD||(b.cat==="law"&&mine.has(b.scope))).filter(b=>!onPay(b.id)&&!(G.honest||{})[b.id]&&!bribeNeed(b).length&&(mine.has(b.scope)||b.scope==="c:Los Angeles"||b.scope.startsWith("s:")||b.scope==="n:usa"||b.scope.startsWith("k:"))&&bprice(b)<H.inc*.08).sort((a,b)=>(b.rk-a.rk)||(bprice(a)-bprice(b)));if(C[0]){approach(C[0].id);bEv("payroll");}}}catch(e){bE("payroll",e);}
	/* oath, lieutenants, high command */
	try{const el=G.crew.filter(n=>n!=="Luis Virelli"&&!G.made[n]&&v10LoyOf(n)>=70&&(!(G.recruits||{})[n]||G.t-G.recruits[n].day>=30));if(el[0]&&m>250000&&Object.keys(G.made).length<Math.min(10,2+Math.floor((G.lad||0)/3))){v10Oath(el[0]);bEv("oath");}
		const made=Object.keys(G.made).filter(n=>G.crew.includes(n)&&crewStatus(n)!=="in prison");Object.keys(LT_SYS).forEach(k=>{if(!ltMan(k)){const f=made.find(n=>!ltBusy().includes(n));if(f){G.lt[k].n=f;G.lt[k].on=1;}}});
		G.lt.wash.x=Math.max(25000,Math.round(m*.05));G.lt.street.b=Math.max(50000,Math.round(m*.05));G.lt.scout.b=12000;
		const freeMade=made.filter(n=>!Object.values(G.hc||{}).includes(n));HIGH_COMMAND.forEach(([t])=>{if(t.startsWith("Gino")||v10HC(t))return;const n=freeMade.shift();if(n)G.hc[t]=n;});}catch(e){bE("made",e);}
	/* capos on the focus districts, and answers to their requests */
	try{const made=Object.keys(G.made).filter(n=>G.crew.includes(n)&&crewStatus(n)!=="in prison"&&!_ltb20c().includes(n)&&!capoBusy().includes(n));bFocus().forEach(d=>{if(!capo(d)&&made.length){const n=made.shift();G.rl20[d]=Object.assign({n:"",on:1,b:100000,spent:0,grow:1,log:[]},G.rl20[d]||{},{n,grow:1});bEv("capo");}if(G.rl20[d])G.rl20[d].b=Math.max(100000,Math.round(m*.05));});
		G.req20.filter(q=>q.st==="open").forEach(q=>{const K=RQ_KIND[q.k],tgt=rqTgt(q),act=K.act;let ok=false;if(q.d==="sla"&&["raid","burn"].includes(act))ok=true;else if(act==="war")ok=bMoney()>500000;else if(tgt&&ACTS[act]){const team=rqTeam(q,act);ok=team.length>=ACTS[act].min&&riskOf(act,tgt,team,team[0]).risk<50;}
			if(q.council&&ok){const yes=HIGH_COMMAND.filter(h=>v10HC(h[0])).length;ok=frac(G.seed,"bc",q.id)<.6;}rqDecide(q.id,ok?"ok":K.alt[0][0]==="wait"||!K.alt.length?"deny":"alt",K.alt[0]&&K.alt[0][0]);bEv("rq_"+(ok?"ok":"no"));});}catch(e){bE("capo",e);}
	/* upgrades, home */
	try{if(m>2e6){const o=own.filter(o=>UPG19[o.k]&&v10Ready(o)&&!(o.up19&&(o.up19.ready>G.t||o.up19.t>=3)))[0];if(o&&upgCost(o,o.up19?o.up19.t:0)<m*.05){upgBuy(o.id,o.k==="trap"?"A":o.k==="front"?"A":o.k==="lab"?"B":"A");bEv("upgrade");}}
		const L=G.home19.lvl;if(HOMES19[L+1]&&clean()>HOMES19[L+1].price*4&&!homeLock(L+1).length){homeMove(L+1);bEv("home");}}catch(e){bE("upg",e);}
	/* states, continents, land */
	try{if(m>500000){const st=[...new Set(HUBS.map(h=>h.state))].find(s=>!stateOpen(s));if(st&&empirePower()>=stateNeed()){const n=nStates();unlockState(st);if(nStates()>n)bEv("state");}}
		if(m>300000&&(G.lad||0)>=LSTEPS.findIndex(s=>s.ti===3)){const c=Object.keys(CONT_INFO).find(k=>!contState(k).open&&!G.missions.some(x=>x.act==="connect"&&x.tgt.cont===k));const tm=bIdle().sort((a,b)=>cs(b)[3]-cs(a)[3]).slice(0,2);if(c&&tm.length===2&&G.missions.filter(x=>x.act==="connect").length<1){startConnect(c,tm);bEv("connect");}}
		if(m>1e6)Object.keys(CONT_INFO).filter(k=>contState(k).open).forEach(k=>(CONT_INFO[k].offers||[]).filter(o=>o.kind==="land"&&!(G.deals||{})[o.id]&&!((G.offerCd||{})[o.id]>G.t)).slice(0,1).forEach(o=>{const n=G.crew.find(x=>x!=="Luis Virelli"&&cs(x)[3]>=3)||"Luis Virelli";negotiate(o.id,n,"resp");bEv("negotiate");}));}catch(e){bE("expand",e);}
	/* fleet: one car per district with buildings, then boats and planes when there is stock abroad */
	try{if(m>3e6&&!(G.fleet||[]).some(f=>VBY[f.v]&&VBY[f.v].c==="plane")&&own.some(o=>!GEO.dist[o.dist])){v10Buy("prop");bEv("plane");}if(m>500000&&(G.fleet||[]).filter(f=>VBY[f.v]&&VBY[f.v].c==="car").length<Math.min(6,1+cnt("trap")/3)){v10Buy("beater");}}catch(e){bE("fleet",e);}
	/* projects and stocks */
	try{if(clean()>8e6&&day%15===0){const L=prjAll().filter(({p})=>{const ph=prjPhase(p,PMON());return ph>=0&&ph<4&&!prjLock(p).length&&prjFree(p,ph)>0&&!prjMine(p.id).length;}).map(({p})=>({p,pr:prjPrice(p,prjPhase(p,PMON()),1).unit})).filter(x=>x.pr*.25<clean()*.15).sort((a,b)=>b.p.y-a.p.y);if(L[0]){prjJoin(L[0].p.id,1,0);bEv("project");}}
		if(clean()>5e6&&day%30===0){const c=COMP20[Math.floor(frac(G.seed,"bs",day)*COMP20.length)];const n=Math.floor(clean()*.03/px20(c[0]));if(n>0){trade20(c[0],n);bEv("stock");}}
		if(!G.st20.ipo&&day%60===0)ipo20();}catch(e){bE("invest",e);}}
function bFocus(){const sla=control("sla").find(x=>x.f==="bone17"),L=bLA().filter(d=>d!=="sla").slice(0,2);return (sla&&sla.pct>=40)?bLA().slice(0,3):["sla",...L];}
function bMissions(day){const low=G.cd14.on>G.t||G.cd14.v>=65||G.heatSelf>90;if(low)bEv("lielow");
	try{let done=false;if(!low){const S=sugg15(),F=bFocus(),X=S.list.filter(x=>F.includes(x.L.dist)).concat(S.list);const x=X[0];
		if(x&&x.risk<55&&bIdle().length>=4){const team=bIdle().sort((a,b)=>cs(b)[0]-cs(a)[0]).slice(0,4),lead=team[0],opts=frameOpts16(x.tgt),fr=opts.length&&frac(G.seed,"bf",day)<.35?opts[0]:null;G.ai16.nextFrame=fr;startMission("raid",x.tgt,team,lead,riskOf("raid",x.tgt,team,lead).risk);bEv("raid");if(fr)bEv("frame");done=true;}
		if(!done&&bIdle().length>=3&&day%7===2){const L=W.locs.filter(l=>F.includes(l.dist)&&l.fac!=="bone17"&&G.known[l.id]&&!(G.locState[l.id]&&G.locState[l.id].out>G.t))[0];if(L){const tgt={type:"loc",dist:L.dist,f:L.fac,id:L.id},team=bIdle().sort((a,b)=>cs(b)[1]-cs(a)[1]).slice(0,3);startMission("burn",tgt,team,team[0],riskOf("burn",tgt,team,team[0]).risk);bEv("burn");}}}}catch(e){bE("raid",e);}
	try{const d=bFocus().concat(bLA()).find(id=>{const D=DISTRICTS.find(x=>x.id===id);return D.pw.some(p=>intelOf(id,p[0])<20);});if(d&&bIdle().length>=2){const D=DISTRICTS.find(x=>x.id===d),f=D.pw.find(p=>intelOf(d,p[0])<20)[0],tgt={type:"area",dist:d,f},team=bIdle().sort((a,b)=>cs(b)[1]-cs(a)[1]).slice(0,2);startMission("area",tgt,team,team[0],riskOf("area",tgt,team,team[0]).risk);bEv("scout");}}catch(e){bE("scout",e);}
	try{G.threats.filter(t=>!t.done&&t.strike-G.t<=3).forEach(t=>{const L=W.locs.find(l=>l.fac===t.f&&l.dist===t.dist&&G.known[l.id]&&!(G.locState[l.id]&&G.locState[l.id].out>G.t));const team=bIdle().sort((a,b)=>cs(b)[0]-cs(a)[0]).slice(0,4);if(L&&team.length>=3){const tgt={type:"loc",dist:L.dist,f:L.fac,id:L.id};startMission("raid",tgt,team,team[0],riskOf("raid",tgt,team,team[0]).risk);bEv("counter");}});}catch(e){bE("counter",e);}}
function bHits(day){try{if(day%30!==11||G.cd14.on>G.t)return;const P=W.people.filter(x=>x.dist==="sla"&&!gone(x)&&G.known[x.id]&&x.rank!=="crown")[0];const team=bIdle().sort((a,b)=>cs(b)[0]-cs(a)[0]).slice(0,3);if(P&&team.length>=2){const tgt={type:"person",dist:P.dist,f:P.fac,id:P.id};const R=riskOf("kill",tgt,team,team[0]);if(R.risk<55){startMission("kill",tgt,team,team[0],R.risk);bEv("kill");}}}catch(e){bE("hit",e);}}
function bHeists(day){try{if(!G.hs15.act.length){const o=hOffers().find(o=>!hLock(o.k).length&&!G.hs15.taken[o.id]);if(o){hTake(o.id);bEv("heist_take");}}
	G.hs15.act.filter(h=>h.st==="plan").forEach(h=>{const H=HEISTS[h.k];const pool=bIdle().filter(n=>!h.crew.includes(n));h.crew=h.crew.map((n,i)=>n&&crewStatus(n)==="idle"?n:(pool.sort((a,b)=>hSkill(b,H.roles[i])-hSkill(a,H.roles[i])).shift()||""));
		H.ph.forEach((p,i)=>{if(!h.ph[i]&&bMoney()>p[2]*3)hPhase(h.id,i);});if(h.ph.every(x=>x===2)&&h.crew.every(Boolean)&&hRisk(h).risk<55){hGo(h.id);bEv("heist_go");}else if(G.t-h.day>90)hDrop(h.id);});}catch(e){bE("heist",e);}}
function bCases(day){const m=bMoney();try{
	C17().bodies.filter(b=>b.st==="wait").forEach(b=>{const opts=DISP17.map(D=>({D,o:D.need(),F:dispFound17(b,D)})).filter(x=>x.o.length&&x.D.cost<m*.2&&x.D.kind!=="message").sort((a,b)=>a.F.p-b.F.p);if(opts[0]&&pay17(opts[0].D.cost)){dispose17(b,opts[0].D,opts[0].o[0]);bEv("dispose_"+opts[0].D.id);}});
	Object.values(C17().ppl).filter(p=>p.st==="held"&&!(p.held.until>G.t)).forEach(p=>{if(!(p.held.done||[]).length)interrogate17(p.id,"week");else{release17(p.id,"turn");if(p.st==="held"){killed17(p,"in the basement");bEv("killheld");}else bEv("turn");}});
	openCases().forEach(c=>{const ppl=c.ppl.map(per).filter(Boolean),busy=new Set(C17().ops.filter(o=>!o.done).map(o=>o.pid));
		if(c.stage>=1||c.prog>40)ppl.filter(p=>p.st==="free"&&p.role!=="lead"&&p.role!=="inv"&&!busy.has(p.id)&&p.star&&!p.botTried).slice(0,1).forEach(p=>{p.botTried=(p.known.name&&p.known.home)?1:0;const id=bIdle();
			if(!p.known.name||!p.known.home){if(id.length){opStart17("scout",p.id,id.sort((a,b)=>cs(b)[1]-cs(a)[1]).slice(0,1),opRisk17("scout",p,id.slice(0,1)).risk);bEv("c_scout");}return;}
			if(p.star&&bribeCost17(p)<m*.03){act17(p.id,"bribe");bEv("c_bribe");return;}
			if(p.star&&c.stage>=2&&id.length>=3&&opRisk17("kidnap",p,id.slice(0,3)).risk<45){opStart17("kidnap",p.id,id.slice(0,3),opRisk17("kidnap",p,id.slice(0,3)).risk);bEv("c_kidnap");return;}
			act17(p.id,"scare");bEv("c_scare");});
		if(c.stage>=1&&!(c.stall>G.t)&&m>25000*c.stage*20){caseAct17(c.id,"stall");bEv("c_stall");}
		if(c.stage>=3&&m>2e6)caseAct17(c.id,"lawyer");
		const obl=F18().deals.filter(d=>d.st==="inside").reduce((s2,d)=>s2+d.mo,0),inc=((G.mhist||[]).slice(-1)[0]||{inc:0}).inc;if((c.stage>=3||(c.stage>=2&&c.prog>90))&&obl<Math.max(4000,inc*.1)){const C=candidates18(c).sort((a,b)=>b.cred-a.cred||a.up-b.up)[0];if(C&&C.cred>=50){const law=m>5e6?2:m>500000?1:0;take18(c,C,law);bEv("fallguy");}}
		C17().media.filter(x=>x.c===c.id&&!x.used).forEach(x=>{const O=PLAY17.find(o=>o[0]===x.opts[0]);if(O&&O[4]<m*.02&&O[6]<=25){play17(x.id,O[0]);bEv("media");}});});}catch(e){bE("cases",e);}
	try{F18().deals.filter(d=>d.st==="out"&&d.owed&&bMoney()>d.owed).forEach(d=>inAct18(d.id,"owed"));F18().deals.filter(d=>d.st==="inside").forEach(d=>{if(d.loy<50&&!(d.visit>G.t))inAct18(d.id,"visit");if(!d.prot&&prison18(d.prison).sec>=4)inAct18(d.id,"prot");});
		F18().offers.filter(o=>!o.taken&&bMoney()>o.fee*10).slice(0,1).forEach(o=>{hire18(o.id);bEv("inmate");});}catch(e){bE("inside",e);}
	try{Object.values(G.q19).filter(q=>q.st==="open"&&QARCH[q.a].steps[q.step][0]==="pay"&&bMoney()>QARCH[q.a].steps[q.step][2]*5).forEach(q=>{pay17(QARCH[q.a].steps[q.step][2]);q.paid=1;qDaily(Math.floor(G.t));q.paid=0;bEv("questpay");});}catch(e){bE("quest",e);}
	try{const t=G.tm20.cur;if(t&&t.st==="open"&&t.exp>G.t){if(!t.checked&&bMoney()>100000){pay17(2000);t.checked=1;t.c=Math.round(t.c*.7);}if((t.checked?t.c:99)<=12&&(t.p<0||t.p<bMoney()*.1)){tmTake();bEv("tempt_take");}}}catch(e){bE("tempt",e);}
	try{const A=G.ai16;if(A.coal&&bMoney()>coalCost16(A.coal.f[0])*10){const f=A.coal.f[0];pay17(coalCost16(f));A.coal.f=A.coal.f.filter(x=>x!==f);if(A.coal.f.length<2)A.coal=null;bEv("coalbuy");}}catch(e){bE("coal",e);}}
function botDay(day){bModal();if(day%3===0)bEcon(day);if(day%7===2)bMissions(day);if(day%10===5)bHeists(day);bHits(day);if(day%4===1)bCases(day);}
function bStat(day){const own=G.own,la=DISTRICTS.filter(d=>GEO.dist[d.id]),share=la.reduce((s,d)=>s+((control(d.id).find(x=>x.f==="bone17")||{}).pct||0),0)/la.length,H=(G.mhist||[]).slice(-12),inc=H.reduce((s,x)=>s+x.inc,0),cost=H.reduce((s,x)=>s+x.cost,0),cs_=G.cs17.cases;
	return {yr:Math.round(day/365),title:empireTitle(),lad:G.lad||0,clean:Math.round(clean()),dirty:Math.round(G.dirty),pf:Math.round(pf20()),inc12:Math.round(inc),cost12:Math.round(cost),own:own.length,k:["safe","trap","front","hq","wh","lab","farm"].map(k=>own.filter(o=>o.k===k).length).join("/"),abroad:own.filter(o=>!GEO.dist[o.dist]).length,
		lines:(G.lines||[]).length,crew:G.crew.length,made:Object.keys(G.made||{}).length,payroll:Object.keys(G.payroll||{}).length,states:nStates(),conts:nConts(),pow:+empirePower().toFixed(0),cpow:+cartelPow().toFixed(0),b17:+share.toFixed(1),
		heat:+(la.reduce((s,d)=>s+(G.heat[d.id]||0),0)/la.length).toFixed(0),own_heat:+G.heatSelf.toFixed(0),fed:+(G.heatFed||0).toFixed(0),cd:+G.cd14.v.toFixed(0),cdN:G.cd14.count||0,
		cases:cs_.filter(c=>!c.closed).length,cmax:Math.max(0,...cs_.filter(c=>!c.closed).map(c=>c.stage)),cclosed:cs_.filter(c=>c.closed).length,inside:G.fg18.deals.filter(d=>d.st==="inside").length,flipped:G.fg18.deals.filter(d=>d.st==="flipped").length,
		wars:G.ai16.wars.filter(w=>!w.end).length,heists:G.hs15.done.map(h=>h.st[0]).join("").replace(/(.)\1*/g,m=>m[0]+m.length),ach:Object.keys(G.ach20).length,home:G.home19.lvl,rep:[G.rep.respect,G.rep.image,G.rep.fear].join("/"),legal:typeof repLegal==="function"?repLegal().total:0,under:typeof repUnder==="function"?repUnder().total:0};}
window.botRun=function(days,seedTag){const t0=performance.now();for(let i=0;i<days;i++){G.t+=1;const day=Math.floor(G.t);try{dayTick(day);}catch(e){bE("dayTick",e);}try{G.t+=.6;tickMissions();tickShips&&tickShips();G.t-=.6;tickMissions();}catch(e){bE("tick",e);}try{checkGoal();}catch(e){bE("goal",e);}
	try{botDay(day);}catch(e){bE("bot",e);}if(day%365===0){BOT.stats.push(bStat(day));}}return (performance.now()-t0)/days;};
/* v25+ (Session 9): the Plug — buy product for the corner crews (they sell from the stash since v25d), pay every debt before it is late, sell a surplus */
function bPlug(day){try{if(typeof dl24!=="function")return;const D=dl24();
	D.deals.filter(d=>d.st==="on"&&d.owed>0&&(d.due-day<=3||bMoney()>d.owed*4)).forEach(d=>{if(bMoney()>=d.owed&&pay24(d))bEv("plug_pay");});
	if(day%7!==0)return;const crews=(G.sc24&&G.sc24.crews)||[],need={};crews.forEach(c=>{need[c.prod]=(need[c.prod]||0)+needWk25(c);});const prods=Object.keys(need).length?Object.keys(need):["coke","meth"];
	prods.forEach(p=>{if((G.stash[p]||0)>=(need[p]||1)*3)return;if(D.deals.some(d=>d.st==="on"&&d.side==="buy"&&d.prod===p&&d.left>0))return;
		const o=offers24().filter(x=>x.side==="buy"&&x.prod===p&&!x.rec&&cost25(x)<=bMoney()*.4).sort((a,b)=>b.kg-a.kg)[0];if(o){accept24(o.id);bEv("plug_buy");}});
	offers24().filter(x=>x.side==="sell"&&(G.stash[x.prod]||0)>=x.kg+(need[x.prod]||0)*3).slice(0,1).forEach(o=>{accept24(o.id);bEv("plug_sell");});}catch(e){bE("plug",e);}}
const _bDay25=botDay; botDay=function(day){_bDay25(day);bPlug(day);};
/* v25+ strategy (Session 20): since v24 the money comes from street crews that sell from the stash, the dirty money only gets clean through fronts,
   cash vans get robbed without an escort, and baggers limit what a trap house passes on. The bot now: washes through every front each week,
   pays for van escorts once it can, puts baggers in the trap houses, keeps a Deal Book standing order per product the crews sell, opens street crews
   on free corners, and buys fronts, trap houses and safe houses by what the crews need (no longer by the old lines). */
function bCheap(k,place){const D=findPlace(place);if(!D)return 1e12;return Math.min(1e12,...SPECS.filter(s=>s.k===k&&specFits(s,D)[0]).map(s=>specCost(s,D)||1e12));}
function bV25(day){const m=bMoney(),own=G.own,cnt=k=>own.filter(o=>o.k===k).length,crews=(G.sc24&&G.sc24.crews)||[];
	/* wash: every front, every week, as much as it takes */
	try{if(day%7===3&&G.dirty>2000)quiet13(()=>own.filter(o=>v10Ready(o)&&launderLeft(o)>0).forEach(o=>{if(G.dirty>2000){launder(o.id,Math.min(launderLeft(o),G.dirty-1000));bEv("wash");}}));}catch(e){bE("wash25",e);}
	/* cash vans: an escort once the money allows */
	try{if(G.cv14&&G.cv14.cfg){const C=G.cv14.cfg;C.escort=m>CV_ESCORT*60?1:0;C.every=1;C.min=1000;}}catch(e){bE("escort",e);}
	/* a cash driver for every ready trap house (since v37 the vans only run with one): a car first, then the driver, daily runs */
	try{if(day%4===2&&typeof addDrv37==="function")own.filter(o=>(o.k==="trap"||o.k==="safe")&&v10Ready(o)&&GEO.dist[o.dist]&&!drv37(o.id)).slice(0,1).forEach(o=>{const used=new Set(Object.values(G.v37.drv||{}).map(d=>d.veh));
		const car=freeCars24().find(f=>!used.has(f.id));if(!car){if(m>30000){v10Buy("beater");bEv("car");}return;}quiet13(()=>addDrv37(o.id,"f:"+car.id,RULE37[0][0]));if(drv37(o.id))bEv("cashdriver");});}catch(e){bE("drv",e);}
	/* bagging crews in every ready trap house */
	try{if(day%7===1&&typeof fillBag37==="function")own.filter(o=>o.k==="trap"&&v10Ready(o)).forEach(o=>{if(bagFree37(o)>0&&bIdle().length>3){quiet13(()=>fillBag37(o.id));bEv("bag");}});}catch(e){bE("bag",e);}
	/* supply first from the Plug's telegrams (small lots fit a small empire): the cheapest a kilo for each product under three weeks of need */
	try{if(day%3===0){const need={};crews.forEach(c=>{need[c.prod]=(need[c.prod]||0)+needWk25(c);});
		Object.keys(need).sort((a,b)=>((G.stash[a]||0)/need[a])-((G.stash[b]||0)/need[b])).forEach(p=>{if((G.stash[p]||0)>=need[p]*3)return;
			const o=offers24().filter(x=>x.side==="buy"&&x.prod===p&&!x.rec&&cost25(x)<=bMoney()*.5).sort((a,b)=>cost25(a)/a.kg-cost25(b)/b.kg)[0];if(o){quiet13(()=>accept24(o.id));bEv("tele_buy");}});}}catch(e){bE("tele",e);}
	/* supply: a Deal Book standing order per product the crews sell */
	try{if(day%5===0&&G.v36){const need={};crews.forEach(c=>{need[c.prod]=(need[c.prod]||0)+needWk25(c);});
		Object.keys(need).forEach(p=>{if((G.stash[p]||0)>=need[p]*6)return;if(G.v36.ord.some(r=>r.side==="buy"&&r.prod===p))return;
			const o=offers36().filter(x=>x.side==="buy"&&x.prod===p).sort((a,b)=>price36(a,a.min)-price36(b,b.min))[0];if(!o)return;const kg=clamp(Math.ceil(need[p]*4.3),o.min,o.scale);
			if(price36(o,kg)*kg<m*.3){quiet13(()=>accept36(o.id,kg));bEv("deal_buy");}});}}catch(e){bE("deal",e);}
	/* street crews on free corners near our trap houses */
	try{if(day%6===0){const traps=own.filter(o=>o.k==="trap"&&v10Ready(o)&&GEO.dist[o.dist]);for(const t of traps){const d=DISTRICTS.find(x=>x.id===t.dist);if(!d||!freeCorners24(d))continue;
		const h=bIdle().sort((a,b)=>cs(b)[0]+cs(b)[1]-cs(a)[0]-cs(a)[1])[0];if(!h)break;const prod=["coke","meth","heroin","crack"].sort((a,b)=>((G.stash[b]||0)-(G.stash[a]||0))||lineInfo(b,0,0).net-lineInfo(a,0,0).net)[0];
		const I=lineInfo(prod,0,0);if(m<(I.startup+HANDFEE24*5)*3)break;const car=(G.fleet||[]).find(f=>VBY[f.v]&&VBY[f.v].c==="car"&&!crews.some(c=>c.veh===f.id));
		const n=crews.length;quiet13(()=>newCrew24(t.dist,{hustler:h,prod,pur:0,tier:0,veh:car?car.id:undefined}));if(((G.sc24&&G.sc24.crews)||[]).length>n){bEv("crew25");break;}
		else if(!car&&m>40000){v10Buy("beater");bEv("car");}}}}catch(e){bE("crew25",e);}
	/* buildings by need: a front to wash with, a trap house when the corners near ours are full, a safe house for every two trap houses */
	try{if(day%9===4){const wash=own.reduce((s,o)=>s+launderCap(o),0),dirtyIn=((G.mhist||[]).slice(-1)[0]||{inc:0}).inc,place=bLA();
		const full=own.filter(o=>o.k==="trap"&&v10Ready(o)).every(o=>{const d=DISTRICTS.find(x=>x.id===o.dist);return !d||!freeCorners24(d);});
		const want=[["front",wash<dirtyIn*.8||cnt("front")<1],["trap",full&&cnt("trap")<24],["safe",cnt("safe")<Math.ceil(cnt("trap")/2)]];
		for(const [k,go] of want){if(!go)continue;const c=bCheap(k,place[0]||"sla"),share=k==="front"&&!cnt("front")?.95:.6;if(c<m*share&&bBuyKind(k,m*share,place)){bEv("buy25_"+k);break;}if(k==="front"&&!cnt("front"))break;}}}catch(e){bE("buy25",e);}}
const _bDay52=botDay; botDay=function(day){_bDay52(day);bV25(day);};
/* raids provoke strike-backs that take the cash waiting at our houses: a small empire raids every three weeks, not every week */
const _bMis52=bMissions; bMissions=function(day){if(G.own.length<8&&day%21!==2){try{G.threats.filter(t=>!t.done&&t.strike-G.t<=3).length&&_bMis52(day);}catch(e){}return;}return _bMis52(day);};
/* saving for the first front: no heists, hits or paid recruits until one is bought (dirty money has nowhere else to go) */
function bSaving(){return !G.own.some(o=>o.k==="front")&&bMoney()<bCheap("front","sla")*1.05;}
const _bHe52=bHeists; bHeists=function(day){if(bSaving())return;return _bHe52(day);};
const _bHi52=bHits; bHits=function(day){if(bSaving())return;return _bHi52(day);};

/* v70: the bot also buys product through the Deal Book (v36) — one standing buy order per product its crews sell */
function bDeal36(){try{if(!G.v36||!G.sc24)return;const need={};G.sc24.crews.forEach(c=>{need[c.prod]=(need[c.prod]||0)+needWk25(c)*4.4;});
	Object.keys(need).forEach(p=>{const have=G.v36.ord.filter(o=>o.side==="buy"&&o.prod===p).reduce((s,o)=>s+o.kg,0);if(have>=need[p]*.9)return;
		const o=offers36().filter(x=>x.side==="buy"&&x.prod===p&&x.min<=Math.max(x.min,need[p]-have)*1.5).sort((a,b)=>a.ppk-b.ppk)[0];if(!o)return;
		const kg=Math.max(o.min,Math.min(o.scale,Math.ceil(need[p]-have),Math.floor(bMoney()*.5/o.ppk)));if(o.ppk*kg>bMoney()*.6)return;quiet13(()=>accept36(o.id,kg));bEv("deal36_buy");});}catch(e){bE("deal36",e);}}
{const _be=bEcon;bEcon=function(day){const r=_be(day);if(day%5===0)bDeal36();return r;};}
