/* v111b: the second half of the popup audit. Every old popup that pops111.js could not reach in a plain running game: each line
   first builds the game state the popup needs (a case and its people, a body, a prisoner, a charge, an ask, a temptation, a feast,
   a notice to quit, a raid heads-up, a council request, a trip home, a planned night …), then opens it.
   Used by pops111.js (the two lists run as one audit) and v111.js. */
const LIST2=`(()=>{const own=k=>(G.own||[]).find(o=>o.k===k&&o.id&&o.id!=="own_h24")||(G.own||[]).find(o=>o.k===k);const ow=k=>(own(k)||{}).id;
	const fam=Object.values(G.fam22.p).filter(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli").map(x=>x.n);const cr=G.crew.filter(n=>n!=="Luis Virelli");
	const kid=()=>Object.values(G.fam22.p).find(x=>x.dd==null&&!adult22(x));
	const cas=()=>{let c=(C17().cases||[]).find(x=>!x.closed&&(x.ppl||[]).length);if(!c){quiet13(()=>case17Add("drug","A test case on the corner of 108th.",40,"watts"));c=(C17().cases||[]).find(x=>!x.closed);}return c;};
	const pp=()=>{const c=cas();return (c.ppl||[]).map(per).find(p=>p&&p.st==="free")||(c.ppl||[]).map(per).find(Boolean);};
	const CI=Object.keys(CONT_INFO);const off=()=>{for(const k of CI){G.cont=G.cont||{};G.cont[k]=G.cont[k]||{open:1,rep:15};const o=(CONT_INFO[k].offers||[])[0];if(o)return o;}return null;};
	return [
	["street person file",()=>{const p=pp();p&&pfile17(p.id);}],
	["operation",()=>{const p=pp();p&&opModal17(Object.keys(OP17)[0],p.id);}],
	["get rid of a body",()=>{const p=pp(),c=cas();const b={id:"b"+(++C17().seq),pid:p.id,name:p.name,dist:p.dist||"watts",cop:0,case:c.id,st:"wait",since:Math.floor(G.t)};C17().bodies.push(b);dispModal17(b.id);}],
	["fall guy",()=>{fgModal18(cas().id);}],
	["evidence board",()=>{board42(cas().id);}],
	["raid heads-up",()=>{const o=own("trap");const R={id:"rt111",o:o.id,c:cas().id,day:Math.floor(G.t)+9,st:"set",cov:[]};G.v42.raid.push(R);coverPop42(R.id);}],
	["bone dice",()=>{const P=Object.values(G.fam22.p).find(x=>x.par&&x.dd==null&&x.n!=="Luis Virelli")||Object.values(G.fam22.p).find(x=>x.par);delete G.v44.tr[P.n];roll44(P.n);dicePop44(P.n);}],
	["appoint",()=>{prof24(cr[0]);appoint24(cr[0]);}],
	["estate file",()=>{let p=(G.est22.props||[])[0];if(!p){const P=PROP22[0];G.est22.props.push(p={id:"e111",k:P.k||P.id||P[0],dist:"watts",city:"Los Angeles",d0:Math.floor(G.t)});}estFile29(p.id);}],
	["seat a crew",()=>seatPick29("own_h24")],
	["mission planner",()=>{const L=W.locs[0];openPlanner("raid",{type:"loc",dist:L.dist,f:L.fac,id:L.id});}],
	["action plan",()=>{const a=actList()[0];openActPlan(a.id);}],
	["outcome",()=>show51({k:"bm",res:"ok",n:"Someone",id:"x",way:"Pictures",tt:"Councilman",pl:"Watts",t:Math.floor(G.t),s:["He read it twice.","Then he signed."],fx:["Payroll −25%"]})],
	["temptation",()=>{const D=TEMPT20[0];G.tm20.cur={k:D.k,day:Math.floor(G.t),exp:Math.floor(G.t)+3,st:"open",g:Object.keys(FAC)[0],d:"watts",p:D.price(),c:D.c,checked:0,t:D.t};tmModal();}],
	["connections trade",()=>openConnect(CI[0])],
	["cartel sit-down",()=>{const o=off();o&&openNegotiation(o.id);}],
	["a shipment",()=>{const o=off();G.deals=G.deals||{};G.deals[o.id]={disc:5,neg:cr[0],day:1};openOrder(o.id);}],
	["ship it home",()=>{off();stockOf(CI[0]).coke=200;openShipHome(CI[0]);}],
	["first contact",()=>{let n=G.crew.find(x=>x!=="Luis Virelli"&&crewStatus(x)==="idle");if(!n){n="Carmine Esposito";G.crew.push(n);}G.made=G.made||{};G.made[n]=G.made[n]||1;const H=HUBS.find(h=>(h.city||h.n)!=="Los Angeles");talkOpen23(H.city||H.n);}],
	["tutorial",()=>{TUT103={on:1,seen:{}};manage("fin","The Books");TUT103.seen={};tut103("fin");}],
	["feast",()=>{feast35(Math.floor(G.t));showFeast35();}],
	["route",()=>{const E=(v9Flow().E||[])[0];E&&v10RoutePop(E);}],
	["trucks",()=>{if(!hubCities31().length)G.v30.aff.push({id:9991,dist:"h:Chicago",f:"x",n:"Test set",a:"x",day:0});hubRaw82();}],
	["older person page",()=>{OLD40=1;try{prof24(fam[0]);}finally{OLD40=0;}}],
	["family card",()=>{FC40=1;try{famOpen22(fam[0]);}finally{FC40=0;}}],
	["leaders & security",()=>{manage("ops","Holdings");lcHoldPop45("leaders");}],
	["research node",()=>{const k=(RS83||[])[0];lc56Node(k&&(k.key||k[0]));}],
	["SD crown",()=>appointment55()],["SD ledger",()=>ledgerSD55()],
	["mission claimed",()=>pop37("🏆","Mission claimed","A test",["<p>Done.</p>"])],
	["notice to quit",()=>{const o=own("trap");o.rented=1;o.rent45=o.rent45||1000;G.v45.nq[o.id]={d0:Math.floor(G.t),d1:Math.floor(G.t)+30,cause:"raid",t:0,tried:[],who:""};nqPop45(o.id);}],
	["vincent sit-down",()=>{G.v45.familyCutsLinked=0;ncPop45();}],
	["interrogation",()=>{const p=addPr46("Tomás Reyes","own_h24",{org:Object.keys(FAC)[0],dist:"watts"});intPop46((p||G.v46.pr[0]).id);}],
	["the council",()=>{const ch={id:seq46(),n:cr[0],c:CHG46[0][0],by:"Luis Virelli",d:Math.floor(G.t),st:"open",ev:.2};G.v46.ch.unshift(ch);council46(ch.id);}],
	["X asks",()=>{asksMonthly40();const a=G.v40.asks.find(a=>a.st==="open");a&&ckPop46(a.id);}],
	["ransom",()=>ransom24({hostage:"Tony Russo",owed:250000,id:"d111"})],
	["council request",()=>{const k=Object.keys(RQ_KIND)[0];G.req20=G.req20||[];G.req20.push({id:"rq111",k,st:"open",by:cr[0],d:Math.floor(G.t),g:Object.keys(FAC)[0],dist:"watts",l:"trap"});rqMeeting("rq111");}],
	["an alert",()=>{alert({ic:"📣",imp:0,cat:"ops",title:"A test alert",lines:["One line."]});openAlert(G.alerts[G.alerts.length-1].id);}],
	["calendar night",()=>calPop43({id:ACT33[0][0],g:[],o:0})],
	["the night is over",()=>{const a=(ACT33||[])[0];showFin43({id:"c111",a:a.id||a[0],n:a.n||"A night",g:[cr[0]],o:0,day:Math.floor(G.t),len:1,st:"done",dist:"watts",res:{}});}],
	["home from a trip",()=>{const T=(G.v43b.trips||[])[0]||{id:"t111",k:"trip",tier:1,n:"A week in Naples",ic:"🏖️",day:Math.floor(G.t)-7,len:7,who:[fam[0]],cost:1,st:"done",pend:1};show43b(T);}],
	["trip review",()=>{const P=PL43B[0];bld43b("trip",P.id||P.k||P[0]);rev43b();}],
	["buy a vehicle",()=>pick43(ow("wh")||ow("trap"),"car")],
	["a hit",()=>{const P=W.people.find(x=>x.fac&&x.dist);G.known[P.id]=1;hit25(cr[0],"kill",{riv:P});}],
	["street line (old)",()=>{const f=mapArea55;mapArea55=()=>false;try{openLineModal(ow("trap"));}finally{mapArea55=f;}}],/* v25 sends a trap inside LA / San Diego to the corner crew; the old screen is for one outside */
	["story from a candle",()=>{const ev=STORY.find(e=>e.id!=="open"&&typeof e.choices!=="function")||STORY[1];storyShowNow(ev);}],
	["path chapter",()=>chPop59(0)],
	];})()`;
module.exports={LIST2};
