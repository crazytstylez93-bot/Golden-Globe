/* The scripted player of the pacing run (v137) — injected into the game page by pace.js. Reads and plays through the game's own functions; never tops money up. */
(function(){
const P=window.PACE={ev:[],months:[],steps:{},chap:{},acts:[],blocked:{},cnt:{}};
const day=()=>Math.floor(G.t);
function ev(k,t,x){P.ev.push({d:day(),k,t:String(t||"").slice(0,90),x:x==null?undefined:x});}
function shutModal(){const m=$("#modal");if(m){m.classList.remove("on");}try{STK32.length=0;}catch(e){}const pp=$("#paper");if(pp)pp.classList.remove("on");}
/* what stands open after a day: a story with choices is a DECISION, anything else that opened by itself is a NOTICE */
function answer(){let lastT=null,tries=0;for(let i=0;i<12;i++){const m=$("#modal");const pp=$("#paper.on");if(pp){ev("notice","newspaper");pp.classList.remove("on");continue;}
	if(!m||!m.classList.contains("on"))return;const ch=[...m.querySelectorAll(".ch")];
	if(ch.length){const title=(m.querySelector("h3")||{}).textContent||"";let ix=0;if(P.pick==="last")ix=ch.length-1;else if(P.pick==="second")ix=1;else if(P.pick==="seed")ix=Math.floor(frac(G.seed,"pace",P.ev.length)*ch.length);
		/* never a choice the game shows as closed */
		const open=ch.filter(b=>!b.disabled&&!b.classList.contains("off")&&!b.classList.contains("lock"));
		/* a window that stays open after an answer (an answer the player cannot pay): the next answer, and it counts as one decision */
		if(title===lastT){tries++;if(tries>=Math.max(1,open.length)){ev("stuck",title);shutModal();lastT=null;tries=0;continue;}}else{lastT=title;tries=0;ev("decision",title,ch.length);}
		const b=open.length?open[(Math.min(ix,open.length-1)+tries)%open.length]:ch[0];
		try{b.click();}catch(e){ev("err","choice: "+e.message);m.classList.remove("on");}continue;}
	const h=(m.querySelector("h3,h2,.head")||{}).textContent||(m.textContent||"").slice(0,60);ev("notice",h.replace(/\s+/g," ").trim());shutModal();}
	shutModal();}
function pathNow(){const S=LSTEPS[G.lad||0];return S?{lad:G.lad||0,ti:S.ti,t:(S.g&&S.g[0])||""}:{lad:LSTEPS.length,ti:LADDER.length,t:"done"};}
function readSteps(){LADDER.forEach((c,ti)=>c.steps.forEach((s,j)=>{const k=ti+"."+j;if(P.steps[k]!=null)return;let v;try{v=s[1]();}catch(e){return;}if(v&&v[0]>=v[1])P.steps[k]=day();}));
	const n=pathNow();if(P.lastLad!==n.lad){if(P.lastLad!=null)ev("path","step "+P.lastLad+" → "+n.lad+" · "+n.t);P.lastLad=n.lad;}if(P.chap[n.ti]==null){P.chap[n.ti]=day();ev("chapter",(LADDER[n.ti]||{n:"the end"}).n,n.ti);}}
function money(){return {dirty:Math.round(G.dirty||0),clean:Math.round(clean())};}
window.paceStart=function(seed,player,pick){P.player=player;P.pick=pick||"first";G=newState(seed);start();try{openingStory();}catch(e){}
	/* an alert counts only when it reaches the list the player sees (older versions send some to the Log instead: "Shipment dropped", "a buyer") */
	const _alert=alert;alert=function(o){const A0=G.alerts||[],n0=A0.length,l0=A0[n0-1],r=_alert.apply(this,arguments);try{const A=G.alerts||[],seen=A.length>n0||A[A.length-1]!==l0;ev(seen?"alert":"logged",(o&&o.title)||"",(o&&o.cat)||"street");if(/monthly earnings|wages paid|Renta to|van robbed|hit Trap|hit back|Monthly briefing/i.test(o.title||""))P.ev[P.ev.length-1].l=(o.lines||[]).join(" | ").slice(0,700);}catch(e){}return r;};
	try{pause();}catch(e){}answer();P.d0=day();P.m0=money();P.needSeen=new Set();readSteps();P.mark={ev:0,d:day(),m:money()};return G.seed;};
function needs(){let N=[];try{N=needsAll64();}catch(e){return 0;}let fresh=0;N.forEach(x=>{const k=String(x.id||x.sig117||x.t||"");if(!P.needSeen.has(k)){P.needSeen.add(k);fresh++;ev("need",(x.t||x.title||x.n||x.k||"")+"",x.k||x.kind);}});return N.length;}
/* a story opens after the map's zoom (a timer): wait for its poster, at most 6 s of real time */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function settle(){let busy=false;try{busy=!!storyBusy;}catch(e){}if(!busy)return;for(let i=0;i<60;i++){const m=$("#modal");if(m&&m.classList.contains("on")&&m.querySelector(".ch"))break;await sleep(100);}answer();try{storyBusy=false;}catch(e){}}
window.paceDay=async function(){G.t=Math.floor(G.t)+1;try{dayTick(Math.floor(G.t));}catch(e){ev("err","dayTick: "+e.message);}answer();
	if(P.player!=="idle"&&window.paceAct){for(let i=0;i<4;i++){const n=P.ev.length;try{paceAct();}catch(e){ev("err","act: "+e.message);}await settle();answer();if(P.ev.length===n)break;}}
	readSteps();P.needN=needs();};
window.paceMonth=async function(){let guard=0;do{await paceDay();guard++;}while(dateOf(day()+1).d!==1&&guard<40);
	const E=P.ev.slice(P.mark.ev),c=k=>E.filter(e=>e.k===k).length,m=money(),n=pathNow();
	/* the longest run of days in the month on which the game asked nothing and nothing on the Path moved */
	const busy=new Set(E.filter(e=>["decision","need","path","chapter","did"].includes(e.k)).map(e=>e.d));let quiet=0,run=0;for(let d=P.mark.d+1;d<=day();d++){if(busy.has(d))run=0;else{run++;quiet=Math.max(quiet,run);}}
	P.minDirty=Math.min(P.minDirty||0,m.dirty);const r={m:P.months.length+1,date:fmtDate(day(),1),dirty:m.dirty,clean:m.clean,dDirty:m.dirty-P.mark.m.dirty,dClean:m.clean-P.mark.m.clean,dec:c("decision"),notice:c("notice"),alert:c("alert"),need:c("need"),needOpen:P.needN||0,did:c("did"),quiet,ch:n.ti,lad:n.lad,crew:G.crew.length,own:(G.own||[]).length,crews:((G.sc24||{}).crews||[]).length,err:c("err")};
	P.months.push(r);P.mark={ev:P.ev.length,d:day(),m};
	r.line=[String(r.m).padStart(3),r.date.padEnd(12),"ch"+String(r.ch).padStart(2)+" step"+String(r.lad).padStart(3),"dirty "+String(r.dirty).padStart(10),"clean "+String(r.clean).padStart(9),"ask "+r.dec,"note "+r.notice,"alert "+String(r.alert).padStart(2),"need+"+r.need+"/"+r.needOpen,"did "+String(r.did).padStart(2),"quiet "+String(r.quiet).padStart(2)+"d","crew "+r.crew,"own "+r.own,"corners "+r.crews,r.err?"ERR "+r.err:""].join(" · ");return r;};
window.paceReport=function(){const M=P.months,S=[];const sum=k=>M.reduce((s,r)=>s+r[k],0);
	S.push("player "+P.player+" · seed "+G.seed+" · "+M.length+" months · "+fmtDate(P.d0,1)+" → "+fmtDate(day(),1));
	S.push("the game asked: "+sum("dec")+" story decisions ("+(sum("dec")/M.length).toFixed(1)+" a month) · "+sum("need")+" new needs · "+sum("alert")+" alerts ("+(sum("alert")/M.length).toFixed(1)+" a month) · "+sum("notice")+" windows that opened by themselves");
	S.push("the player did: "+sum("did")+" actions");
	const q=M.map(r=>r.quiet),dead=M.filter(r=>r.dec===0&&r.need===0&&r.did===0).length;S.push("months in which nothing was asked and nothing was done: "+dead+" of "+M.length+" · longest quiet run inside a month: "+Math.max(...q)+" days");
	S.push("chapters reached (day): "+Object.entries(P.chap).map(([k,v])=>k+":"+(v-P.d0)).join("  "));
	S.push("the Path stands at chapter "+pathNow().ti+" ("+(LADDER[pathNow().ti]||{n:"the end"}).n+"), step "+pathNow().lad+" of "+LSTEPS.length+": "+pathNow().t);
	S.push("money: dirty "+P.m0.dirty+" → "+money().dirty+" · clean "+P.m0.clean+" → "+money().clean);
	try{if(typeof v138Fix==="function"){const V=v138Fix(),c={},rs={};V.mv.forEach(m=>{c[m.k]=(c[m.k]||0)+1;if(m.res)rs[m.res]=(rs[m.res]||0)+1;});const st=Object.entries(V.o).filter(([f,o])=>o.st).map(([f,o])=>f+" "+o.st).join(", ");
		S.push("their eye on us: "+V.mv.length+" moves ("+(Object.entries(c).map(([k,n])=>k+" "+n).join(", ")||"none")+") · ended: "+(Object.entries(rs).map(([k,n])=>k+" "+n).join(", ")||"—")+" · unseen "+V.mv.filter(m=>!m.seen).length+" · scouts seen "+V.sc.filter(s=>s.seen).length+" · places they found "+Object.keys(V.fd).filter(id=>Object.keys(V.fd[id]).length).length+" · steps now: "+(st||"all quiet")+" · paid to gangs and cartels "+(V.sum||0));
		if(typeof v139Fix==="function"){const W=v139Fix();S.push("the cartels: "+(syns139().map(x=>FAC[x].n+" step "+((V.o[x]||{}).st||0)+", "+take139(x).v+" kg a month not theirs").join(" · ")||"none")+" · taken "+V.mv.filter(m=>m.res==="taken").length+" · ransoms paid "+(P.ransom||0)+" · Queen's Night: "+(Object.keys(W.qn).map(c=>c+" "+PH139[W.qn[c].ph].toLowerCase()).join(", ")||"nowhere"));}}}catch(e){}
	const bl=Object.entries(P.blocked).sort((a,b)=>b[1]-a[1]).slice(0,12);if(bl.length)S.push("what held the player back (days): "+bl.map(([k,v])=>k+" "+v).join(" · "));
	return {summary:S,months:M,ev:P.ev,steps:P.steps,chap:P.chap,acts:P.acts,blocked:P.blocked,d0:P.d0};};
window.paceEv=ev;
})();
/* ---------- the players ---------- */
(function(){
const P=window.PACE,ev=window.paceEv,day=()=>Math.floor(G.t);
const did=(t,x)=>ev("did",t,x);
function modalOn(){const m=$("#modal");return m&&m.classList.contains("on");}
/* a story that waits is opened through the game's own Needs-you tile; the choice is taken by paceDay's answer() */
function openStories(){const S=G.story&&G.story.pend;if(!S||modalOn())return;try{storyOpen();}catch(e){ev("err","storyOpen: "+e.message);}
	/* storyOpen may draw the poster a moment later: the choice is taken by answer() now or after the next day */}
window.paceAct=function(){openStories();if(P.player==="path"&&window.pacePath)pacePath();};
})();
/* ---------- the Path follower: one hand for every kind of step it knows ---------- */
(function(){
const P=window.PACE,ev=window.paceEv,day=()=>Math.floor(G.t);
const did=(t,x)=>{ev("did",t,x);return "";};
const cash=()=>clean()+G.dirty;
const idle=()=>G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle"&&!((G.recruits||{})[n]&&G.recruits[n].arrive>day())&&!(G.fam22&&G.fam22.p[n]&&!adult22(G.fam22.p[n])));
const own=k=>(G.own||[]).filter(o=>o.k===k||(SPECS.find(s=>s.id===o.spec)||{}).k===k);
const crews=()=>((G.sc24||{}).crews||[]);
function hireOne(){const c=v9Pool().filter(c=>!(G.hired||{})[c.id]&&c.fee<=cash()).filter(c=>{const S=RSRC.find(s=>s.id===c.src);try{return S&&!S.lock();}catch(e){return false;}}).sort((a,b)=>a.fee-b.fee)[0];if(!c)return "nobody to hire that we can pay";const n=G.crew.length;v9Hire(c.id);return G.crew.length>n?did("hired "+c.n+" for "+c.fee):"the hire did not go through";}
function house(kind,dist){const S=SPECS.filter(s=>s.k===kind).find(s=>{try{return specFits(s,findPlace(dist))[0];}catch(e){return false;}});if(!S)return "no "+kind+" fits in "+dist;const n=(G.own||[]).length;try{rent45(S.id,dist);}catch(e){return "rent: "+e.message;}if((G.own||[]).length>n)return did("rented a "+kind+" house in "+dist);try{buyBuilding(S.id,dist);}catch(e){return "buy: "+e.message;}return (G.own||[]).length>n?did("bought a "+kind+" house in "+dist):"not enough money for a "+kind+" house";}
/* the drug the Path's chapter asks to deal (a crew is opened on it and the first kilo is bought of it when it is offered) */
function wantDrug(){try{return drugOf113(Math.max(1,LSTEPS[G.lad||0].ti));}catch(e){return null;}}
function stashKg(){return Object.values(G.stash||{}).reduce((s,v)=>s+(+v||0),0);}
/* the telegrams this player would take. Since v137 it reads the split: it never takes a lot that leaves nothing for La Cattedrale (a stricter rule — a quarter of the price — starved its crews: an idle crew costs more than a thin kilo), takes the
   best kilo first, and sets a first lot's kilos to what it wants (at most what 60% of its cash pays, 1 to 10). want = the kilos it is after. */
function lots(prod,want){const F=o=>o.side==="buy"&&(!prod||o.prod===prod),w=Math.max(1,Math.ceil(want||1));if(typeof setLot137==="function")offers24().filter(F).forEach(o=>{if(!o.l137)return;const k=Math.max(1,Math.min(10,w,Math.floor(cash()*.6/o.price)));if(k!==o.kg)setLot137(o.id,k-o.kg);});
	let O=offers24().filter(F).filter(o=>o.rec||cash()>=cost25(o)||(typeof front137==="function"&&front137(o)));
	if(typeof split137==="function")O=O.map(o=>({o,s:split137(o.prod,o.pur,o.kg,o.price,0)})).filter(x=>!x.s||x.s.left>0).sort((a,b)=>((b.s?b.s.leftKg:0)-(a.s?a.s.leftKg:0))||a.o.price-b.o.price).map(x=>x.o);else O.sort((a,b)=>a.price-b.price);
	return O;}
/* how many kilos of a product the crews sell in a month, and what the player wants in the stash: six weeks of it */
function monthKg(prod){return crews().filter(c=>!prod||c.prod===prod).reduce((s,c)=>{try{return s+needWk25(c)*30/7;}catch(e){return s;}},0);}
function shortKg(prod,extra){return Math.max(0,monthKg(prod)*1.5+(extra||0)-(G.stash[prod]||0));}
function takeSupply(){const d=wantDrug(),O=(d&&lots(d,1)[0])||lots()[0];if(!O)return "no supply offered on The Plug";try{accept24(O.id);}catch(e){return "accept: "+e.message;}return did("took a telegram: "+O.kg+" kg of "+O.prod);}
function openCrew(dist){const men=idle();if(!men.length)return "no free man to lead a crew";const T=own("trap").filter(o=>!(o.ready>G.t)).find(o=>unit28(o.dist).city===unit28(dist||o.dist).city&&(!dist||o.dist===dist))||own("trap")[0];if(!T)return "no trap house";
	const pref=wantDrug(),prod=pref&&(G.stash[pref]||0)>0&&prodOk25(pref)?pref:Object.keys(G.stash||{}).filter(p=>prodOk25(p)).sort((a,b)=>(G.stash[b]||0)-(G.stash[a]||0))[0];if(!prod)return "no product in the stash";const n=crews().length;try{newCrew25(dist||T.dist,{hustler:men[0],house:T.id,prod,pur:0,tier:0,arm:0,veh:""});}catch(e){return "newCrew: "+e.message;}return crews().length>n?did("opened a corner crew in "+(dist||T.dist)+" on "+prod):"the crew did not open";}
function lieutenant(){const T=own("trap").find(o=>{try{return !ltOf37(o);}catch(e){return true;}});if(!T)return "no trap house without a lieutenant";const men=idle();if(!men.length)return "no free man to name";const n0=lts113();try{setLt37(T.id,men[0]);}catch(e){return "setLt: "+e.message;}answerWord();return lts113()>n0?did("named "+men[0]+" lieutenant"):"the seat was refused";}
/* a seat given by hand may ask for the Don's word (v129): say yes */
function answerWord(){const b=$("#modal.on [data-w129],#modal.on .ok129,#modal.on [data-yes]");if(b){try{b.click();}catch(e){}}}
function spot(){const L=W.locs.filter(l=>!G.known[l.id]&&GEO.dist[l.dist]).sort((a,b)=>(a.dist==="sla"?0:1)-(b.dist==="sla"?0:1)||a.lvl-b.lvl)[0];return L;}
function scoutSpot(){if((G.missions||[]).some(m=>m.act==="scout"&&!m.done))return "the scout is out";const L=spot();if(!L)return "no rival spot left to scout";const men=idle();if(!men.length)return "no free man to send";
	try{openPlanner("scout",{type:"loc",dist:L.dist,f:L.fac,id:L.id});PLAN.team=[men[0]];PLAN.leader=men[0];renderPlanner();const g=$("#plGo");if(!g||g.disabled)return "the planner will not start";const n=(G.missions||[]).length;g.click();return (G.missions||[]).length>n?did("sent "+men[0]+" to scout "+L.name):"the scout did not leave";}catch(e){return "scout: "+e.message;}}
function job(kind,pick){const V=v92Fix();let p=(V.pl||[]).find(p=>{const T=HSBY92[p.t];return T&&pick(T,1);});
	if(!p){const T=pool94(kind).filter(T=>!planOf92(T.id)&&!lock92(T).length&&pick(T,0)).sort((a,b)=>(a.s||0)-(b.s||0)||((G.known[(a.id||"").replace(/^r94_/,"")]?0:1)-(G.known[(b.id||"").replace(/^r94_/,"")]?0:1)))[0];if(!T)return "no target open to us";
		try{plan92(T.id);}catch(e){return "plan: "+e.message;}p=planOf92(T.id);if(!p)return "the plan was refused";return did("planned: "+(T.n||T.id));}
	const T=HSBY92[p.t];if(p.st==="intel")return "intel is being gathered";if(p.st==="setup"||p.st==="chase")return "the job is running";
	if(p.st==="plan"&&p.intel<intelN92(T)){const i0=p.intel,s0=p.st;try{scout92(T.id);}catch(e){return "intel: "+e.message;}return p.st!==s0||p.intel!==i0?did("intel step "+(p.intel+1)+" on "+(T.n||T.id)):"no money for the intel";}
	try{fill94x(T,p);}catch(e){}const w=why92(T,p);if(w.length){if(/fill every place|driver/i.test(w[0])){const h=hireOne();if(!h)return "";return "the plan lacks men ("+p.crew.filter(x=>!x).length+" of "+p.crew.length+" places empty) and "+h;}return "the plan lacks: "+w[0];}
	try{go92(T.id);const b=$("#modal [data-gn92='1']");if(b)b.click();}catch(e){return "go: "+e.message;}return p.st!=="plan"?did("GO: "+(T.n||T.id)):"GO did not start";}
/* product: keep every running crew stocked, cheapest affordable offer first; `want` = the drug the Path asks for */
function buy(prod,want){let n=0,left=Math.max(1,want||1);for(let i=0;i<6&&left>0;i++){const O=lots(prod,left)[0];if(!O)break;left-=O.kg*(O.rec?O.drops||1:1);const k0=offers24().length;try{accept24(O.id);}catch(e){break;}if(offers24().length>=k0&&!(G.stash[O.prod]>0))break;did("bought "+O.kg+" kg of "+O.prod+" at "+O.price+" a kg from "+O.sup,cost25(O));n++;}return n;}
/* v138: answer what we see coming — pay a price that is small against our money, arm a crew once, pull it back when they would win, let a lieutenant lie low, run a scout off */
window.paceEye=function(){if(typeof v138Fix!=="function")return;const V=v138Fix(),have=()=>clean()+G.dirty;
	live138().forEach(m=>{if(!m.seen||m.done||m.ans)return;
		if(m.price&&m.price<=have()*.15){const pr=m.price;pay138(m.id);did("paid "+FAC[m.f].n+" their price",pr);return;}
		if(m.k==="push"||m.k==="push2"){const cur=(G.v25.arm||{})[m.t]||0,nx=ARM25[cur+1];if(nx&&cur<2&&nx.cost-ARM25[cur].cost<=have()*.2){arm25(m.t,cur+1);did("armed a crew against "+FAC[m.f].n);m.ans="arm";}else if(pushCh138(m)>.5){back138(m.id);did("pulled a crew back from "+FAC[m.f].n);}else m.ans="stand";}
		if((m.k==="lt"||m.k==="cmd"||m.k==="abduct")&&!(V.low[m.t]>G.t)&&have()>=V138.lieCost){lieLow138(m.t);did(m.t+" lies low");}
		if(m.k==="convoy"){m.ans="split";did("split a load against "+FAC[m.f].n);}});
	/* v139: a held man is bought back before he talks when the ransom is small against our money */
	if(typeof v139Fix==="function"){const W=v139Fix();Object.keys(W.hd).forEach(n=>{const h=W.hd[n];if(!h.told&&h.ransom<=have()*.1){ransom139(n);did("paid the ransom for "+n,h.ransom);P.ransom=(P.ransom||0)+1;}});}
	V.sc.forEach(s=>{if(s.seen&&!s.done&&!s.tried&&best138()){runOff138(s.id);did("tried to run "+FAC[s.f].n+"'s scout off");}});};
window.paceUpkeep=function(){/* a debt is paid the day it is asked for */(dl24().deals||[]).filter(d=>d.owed>0).forEach(d=>{const a=Math.round(d.owed);try{if(pay24(d))did("paid "+a+" to "+d.sup,a);}catch(e){}});[...new Set(crews().map(c=>c.prod))].forEach(pr=>{if((G.stash[pr]||0)<Math.max(.2,monthKg(pr)*7/30))buy(pr,shortKg(pr));});};
function dealKg(S,v,drug){const d=drug==="all"?null:drug,tgt=Array.isArray(v)?+v[1]:1,sh=d?shortKg(d,tgt/2):Math.max(0,tgt-Object.values(G.stash||{}).reduce((s,x)=>s+(x>0?x:0),0));const got=sh>0?buy(d,sh):1;const onIt=crews().filter(c=>!d||c.prod===d).length;
	if(d&&!onIt&&crews().length){/* the crews sell what the stash holds: put the first one on the wanted drug */}
	/* one crew sells about 3 kg a month: a second and a third crew on the same trap house when the month's target is above that */
	const want=Array.isArray(v)?Math.ceil(v[1]/3):1;let oc="";if(onIt<want&&prodOk25(d||Object.keys(G.stash)[0])){const r=openCrew();if(!r)return "";if(/no free man/.test(r)){const h=hireOne();if(!h)return "";}oc=" · "+onIt+" of "+want+" crews on it: "+r;}
	return "sold "+(Array.isArray(v)?(+v[0]).toFixed(1)+" of "+v[1]:"?")+" kg this month"+(got?"":" · no lot on The Plug that we can pay and that leaves something")+oc;}
/* a Master Plan step: its open items one by one — a house in the district it names, a relation warmed at their table (a toast, a gift),
   a contact talked into the business (talk and dinner raise the trust, then Luis asks). One action a day; the rest waits for the game. */
function warm(id,need){if(relOf(id)>=need)return "";const o=org34o(id);if(!o)return "no table for "+id;for(const k of ["toast","gift"]){let m;try{m=mv82(o,k);}catch(e){continue;}if(m[0]==="g"){const r0=relOf(id);try{do82("room",k,id);}catch(e){return k+": "+e.message;}closeWin();return did(k+" for "+id+": relation "+Math.round(r0)+" → "+Math.round(relOf(id)));}}return "relation "+Math.round(relOf(id))+" of "+need+" with "+id+" · a toast or a gift is not open today";}
function closeWin(){const m=document.querySelector("#modal");if(m&&m.classList.contains("on")&&!m.querySelector(".ch")){m.classList.remove("on");try{STK32.length=0;}catch(e){}}}
function talkIn(names){const L=names.filter(n=>!G.crew.includes(n));if(L.length<names.length)return "";let met=L.filter(n=>G.met&&G.met[n]);
	/* not met yet: drinks for $100, as the 🤝 Meet button on a contact's page does (its handler is bound to the button, so the player does the same by hand) */
	if(!met.length){if(cash()<100)return "not met yet and no $100 for drinks: "+L.map(n=>n.split(" ")[0]).join(", ");const n=L[0];payAny(100);G.met[n]=1;G.trust[n]=Math.min(100,trustOf32(n)+3);return did("met "+n+" over drinks",100);}
	const n=met.sort((a,b)=>convinceChance32(b)-convinceChance32(a))[0];for(const k of ["convince","dinner","talk"]){if(k==="dinner"&&cash()<500)continue;if(wait32(n,k))continue;const c0=G.crew.length;try{act32(n,k);}catch(e){return k+": "+e.message;}closeWin();return G.crew.includes(n)?did("talked "+n+" into the business"):did(k+" with "+n+(k==="convince"?" — said no ("+convinceChance32(n)+"%)":""));}
	return "waiting to see "+n.split(" ")[0]+" again";}
function masterPlan(S){const t=String(S[0]||""),m=t.match(/step (\d+): (.+)$/);if(!m)return "cannot read the step";let St=null;Object.keys(MP22).forEach(k=>{const x=MP22[k].steps[+m[1]-1];if(!St&&x&&x.t===m[2]&&!(G.mp22&&G.mp22.done&&G.mp22.done[k+"|"+(+m[1]-1)]!=null))St=x;});if(!St)return "the plan's step was not found";
	const open=mpStep22(St).it.filter(x=>!x.ok);if(!open.length){try{mpCheck22(1);}catch(e){}return "every item stands · waiting for the plan to count it";}const why=[];
	for(const x of open){const T=x.I.t,go=(x.I.go||[])[0]||"";let r;
		if(/^map:/.test(go)&&/Safe house|Trap house|Stash house/.test(T))r=house(/Safe/.test(T)?"safe":/Trap/.test(T)?"trap":"stash",go.slice(4));
		else if(/(?:relation|respect towards us) (\d+)\+/.test(T)){const need=+T.match(/(?:relation|respect towards us) (\d+)\+/)[1],nm=T.split(":")[0],id=Object.keys(FAC).find(f=>{try{return fn22(f)===nm;}catch(e){return false;}});r=id?warm(id,need):"who is "+nm+"?";}
		else if(/Adri in the crew/.test(T))r=talkIn(["Adriano “Adri” Romano"]);
		else if(/a (\w+) contact recruited/.test(T)){const g=T.match(/a (\w+) contact recruited/)[1],L=CONTACTS.filter(c=>String(c[4]||"").indexOf(g)===0).map(c=>c[0]);r=L.some(n=>G.crew.includes(n))?"":talkIn(L);}
		else r="no hand for: "+T.slice(0,50);
		if(r==="")return "";   /* something was done today */
		why.push(r);}
	return why.join(" · ");}
/* corner crews in n districts: a trap house in a district without a crew of ours (one we own, else rent one), a leader, then the crew */
function crewsIn(n){const have=new Set(crews().map(c=>c.dist));if(have.size>=n)return "";const T=own("trap").filter(o=>!have.has(o.dist)&&GEO.dist[o.dist]&&!(o.ready>G.t))[0];
	if(!T){const d=["watts","compton","ela","midc","ingle","ktown"].find(x=>!have.has(x)&&!own("trap").some(o=>o.dist===x));return d?house("trap",d):"no district left to try";}
	const r=openCrew(T.dist);if(/no free man/.test(r))return hireOne();if(/no product/.test(r)){const d=wantDrug();return buy(d,3)?"":"no product in the stash and no lot to buy";}return r;}
const HANDS=[
	[/^Corner crews in (\d+) districts/,(S,v)=>crewsIn(Array.isArray(v)?+v[1]:2)],
	[/^Master Plan .*step \d+: /,(S)=>masterPlan(S)],
	[/^Deal [\d.]+ kg of our own drug/,(S,v)=>"our own drug needs a lab (no hand yet)"],
	[/^Deal [\d.]+ kg of /,(S,v)=>{const ti=LSTEPS[G.lad].ti;let d;try{d=drugOf113(ti);}catch(e){d=null;}return dealKg(S,v,d);}],
	[/^Deal [\d.]+ kg in one month/,(S,v)=>dealKg(S,v,"all")],
	[/^Name a lieutenant|lieutenants on the street/,()=>lieutenant()],
	[/^Scout a rival spot/,()=>scoutSpot()],
	[/^Raid a rival spot/,()=>job("r",(T)=>true)],
	[/small heist/,()=>job("h",(T)=>(T.s||0)<=1)],
	[/^Recruit \d+ people/,()=>hireOne()],
	[/^Buy a trap house/,()=>house("trap","sla")],
	[/first kilo into the stash/,()=>stashKg()>=1?"":takeSupply()],
	[/^Open a corner crew/,()=>openCrew()],
	[/^Sell your first kilo/,()=>crews().length?"waiting for the crew's first week":openCrew()],
	[/^Buy a safe house/,()=>house("safe","sla")],
];
window.PACE_HANDS=HANDS;
window.pacePath=function(){const S0=LSTEPS[G.lad||0];if(!S0)return;const S=S0.g,t=String(S[0]||"");let v;try{v=S[1]();}catch(e){v=[0,1];}
	const h=HANDS.find(([re])=>re.test(t));let why;if(!h)why="no hand for this step";else{try{why=h[1](S,v);}catch(e){why="hand failed: "+e.message;}}
	if(why){const k=t.slice(0,60)+" ← "+why;P.blocked[k]=(P.blocked[k]||0)+1;}
	if(window.paceUpkeep)try{paceUpkeep();}catch(e){ev("err","upkeep: "+e.message);}};
})();
/* v138: the suppliers are paid first, the gangs after */
{const _pu=window.paceUpkeep;window.paceUpkeep=function(){_pu.apply(this,arguments);try{paceEye();}catch(e){paceEv("err","eye: "+e.message);}};}
