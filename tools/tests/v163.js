// v163 (Session 93): governments bite and change. Lazy state G.v163 {bd, el, fz, seq, log}.
// 1. the world calendar: worked out from the seed (the same twice, nothing stored), storms only in their season, border and banking clampdowns.
// 2. customs: a drop of bought kilos gets pickup-risk points from the US meter, a US border crackdown, the supplier's home country; a sale gets none.
// 3. ports: a load to a port shut by a storm waits and goes on after; a country against you seizes a load kept out three weeks; the road loss rises.
// 4. the grey list costs a share of a wash; a frozen bank lets no wash through and tells it once a month.
// 5. extradition: a man named in an open case is picked up on a trip abroad; Luis only gets a warning; the chance follows treaty and meter.
// 6. the ambassador: a country falling to "watched" warns once; nothing on the first month a save sees.
// 7. elections: every country votes within its term; the US in January after the vote; a new government changes its head and part of its
//    cabinet, and its meter is pulled halfway to zero and comes back over a year.
// 8. a minister of ours named in a case falls (the payroll goes with him).
// 9. the screens: the popup's "What it does to you", the country panel line, the world line on the Officials box; the ⓘ.
// 10. an old save loads; 400 days run with no page error and the state stays small.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v163/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};
	window.A163=[];const _a=alert;alert=function(o){A163.push(o&&o.title||"");return _a.apply(this,arguments);};});
/* 1 */
let r=await p.evaluate(()=>{const D=dateOf(Math.floor(G.t)),M=[];for(let i=0;i<24;i++)M.push([D.y+Math.floor((D.m+i)/12),(D.m+i)%12]);
	const a=JSON.stringify(M.map(([y,m])=>cal163(y,m)));CAL163.clear();const b2=JSON.stringify(M.map(([y,m])=>cal163(y,m)));const L=M.flatMap(([y,m])=>cal163(y,m).map(e=>Object.assign({m},e)));
	const season=L.filter(e=>e.k==="storm").every(e=>PORT163.find(q=>q[0]===e.city)[3].includes(e.m));
	return {same:a===b2,st:L.filter(e=>e.k==="storm").length,bd:L.filter(e=>e.k==="border").length,bk:L.filter(e=>e.k==="bank").length,season,state:!!G.v163,days:L.every(e=>e.d0>=1&&e.d1>=e.d0&&e.d1<=31)};});
T(r.same&&r.st>0&&r.bd>0&&r.bk>0&&r.season&&r.days&&!r.state,`the world calendar over two years: ${r.st} storms (each in its season), ${r.bd} border and ${r.bk} banking clampdowns — the same when worked out again, nothing stored`);
/* 2 */
r=await p.evaluate(()=>{const _rv=rv163,_on=on163,o={};const d={side:"buy",sup:"sinaloa",kg:20,dist:"sla",veh:""};let us=0,bd=null,mx=0;
	rv163=c=>c===USA23?us:c==="Mexico"?mx:0;on163=(k,c,day,city)=>k==="border"&&c===bd?{k}:null;
	try{const base=pickupRisk24(d);us=-60;o.low=pickupRisk24(d)-base;bd=USA23;o.border=pickupRisk24(d)-base-o.low;bd=null;us=70;o.friend=pickupRisk24(d)-base;us=0;mx=-70;o.home=pickupRisk24(d)-base;
		o.sell=pickupRisk24(Object.assign({},d,{side:"sell"}))===pickupRisk24(Object.assign({},d,{side:"sell"}))&&cus163(Object.assign({},d,{side:"sell"})).n===0;o.rows=cus163(d).rows.length;}finally{rv163=_rv;on163=_on;}return o;});
T(r.low===6&&r.border===6&&r.friend===-4&&r.home===5&&r.sell&&r.rows===1,`customs at a drop: US meter −60 → +${r.low}, a US border crackdown +${r.border}, friends in Washington ${r.friend}, the supplier's country against you +${r.home}; a sale gets nothing`);
/* 3 */
r=await p.evaluate(()=>{const _on=on163,_rv=rv163,V=G.v31,day=Math.floor(G.t),o={};const st0=(hs31("Houston").coke||0);
	V.ship.push({id:"s163a",city:"Houston",prod:"coke",kg:5,day,at:day});let storm=1;on163=(k,c,d,city)=>storm&&k==="storm"&&city==="Houston"?{k:"storm",kind:"hurricane",city:"Houston"}:null;
	try{hubDaily31(day);const s=V.ship.find(x=>x.id==="s163a");o.wait=!!s&&s.at===day+1&&s.w163===1;o.told=A163.includes("Loads wait outside a shut port");storm=0;
		hubDaily31(day+1);o.arrived=!V.ship.find(x=>x.id==="s163a");
		on163=()=>null;rv163=c=>c==="Colombia"?-80:0;V.ship.push({id:"s163b",city:"Bogotá",prod:"coke",kg:7,day,at:day});let n=0;for(let i=0;i<22&&V.ship.find(x=>x.id==="s163b");i++){hubDaily31(day+2+i);n++;}
		o.seized=!V.ship.find(x=>x.id==="s163b")&&A163.includes("A load seized at a closed port");o.n=n;
		on163=()=>null;rv163=()=>0;const t0=truck80("Houston").p;on163=(k,c)=>k==="border"&&c===USA23?{k}:null;const t1=truck80("Houston");o.road=Math.round((t1.p-t0)*10)/10;o.rows=t1.rows.some(x=>/border crackdown/.test(x[0]));
}finally{on163=_on;rv163=_rv;}return o;});
T(r.wait&&r.told&&r.arrived&&r.seized&&r.n>=20&&r.road===4&&r.rows,`ports: a hurricane keeps a load for Houston waiting and it goes on after; Colombia against you seizes a load after ${r.n} days outside; a US border crackdown adds ${r.road} points to a truck's chance of a stop`);
/* 4 */
r=await p.evaluate(()=>{const o={},_g=grey163,_f=frz163;G.cash=(G.cash||0)+5e6;G.bank=(G.bank||0)+5e6;let B=null;for(const S of SPECS){if(!S.rev)continue;for(const d of ["sla","watts","ela","dtla","compton"]){const D=DISTRICTS.find(x=>x.id===d);if(!D)continue;try{if(!specFits(S,D)[0]||!freeSlots(D,S.k))continue;const n=G.own.length;buyBuilding(S.id,d);if(G.own.length>n){B=G.own[G.own.length-1];break;}}catch(e){}}if(B)break;}if(!B)return {none:1};$("#modal").classList.remove("on");B.ready=0;G.laund={};G.dirty=200000;
	try{grey163=()=>0;let b0=G.bank;launder(B.id,1000);const plain=G.bank-b0;G.laund={};grey163=()=>.05;b0=G.bank;launder(B.id,1000);const grey=G.bank-b0;o.d=plain-grey;
		G.laund={};frz163=()=>({k:"bank"});const d0=G.dirty;b0=G.bank;launder(B.id,1000);launder(B.id,1000);o.frozen=G.dirty===d0&&G.bank===b0;o.told=A163.filter(t=>t==="The bank froze your washing").length;}finally{grey163=_g;frz163=_f;G.laund={};}return o;});
T(r.d===50&&r.frozen&&r.told===1,`the grey list kept ${r.d} more of a 1,000 wash (5 %); a frozen bank let no wash through and said so once`);
/* 5 */
r=await p.evaluate(()=>{const o={},_x=exr163,_s=sus163,day=Math.floor(G.t);const n=G.crew.find(x=>x!=="Luis Virelli"&&crewStatus(x)==="idle");v43bFix&&v43bFix(G);
	try{sus163=()=>new Set([n,"Luis Virelli"]);exr163=()=>1;const t={id:"t163",k:"trip",pid:"rome",who:[n,"Luis Virelli"],st:"on"};const A0=A163.length;const took=ex163(t,day);
		o.took=took.includes(n)&&!t.who.includes(n)&&t.who.includes("Luis Virelli")&&crewStatus(n)==="arrested";o.warn=A163.slice(A0).some(x=>/^Your lawyer about/.test(x))&&A163.slice(A0).some(x=>x==="Picked up in Italy");
		exr163=_x;o.it=exr163("Italy");o.cn=exr163("China");o.fr=exr163("France");o.us=exr163(USA23);delete G.crewState[n];
		const Rp=rep162;rep162=id=>id==="c:Italy"?{v:-50,parts:[]}:Rp(id);o.itLow=exr163("Italy");rep162=Rp;}finally{exr163=_x;sus163=_s;}return o;});
T(r.took&&r.warn&&r.it===.25&&r.cn===.1&&r.fr===.15&&r.us===0&&r.itLow===.5,`extradition: a man named in a case is arrested in Italy, Luis gets his lawyer's warning; the chance — Italy ${r.it} (a treaty), China ${r.cn}, France ${r.fr} (no government in the game), Italy at −50 ${r.itLow}`);
/* 6 */
r=await p.evaluate(()=>{const W=v163Fix(),_rv=rv163,day=Math.floor(G.t);W.bd={};const A0=A163.length;let mx=0;rv163=c=>c==="Mexico"?mx:_rv(c);
	try{amb163(day,true);const first=A163.length-A0;mx=-30;amb163(day,false);const one=A163.slice(A0).filter(t=>t==="A warning from the embassy of Mexico").length;amb163(day,false);const again=A163.slice(A0).filter(t=>t==="A warning from the embassy of Mexico").length;
		return {first,one,again,band:W.bd["c:Mexico"]};}finally{rv163=_rv;}});
T(r.first===0&&r.one===1&&r.again===1&&r.band===3,`the ambassador: nothing on the first look, one warning when Mexico falls to "watched", not again while it stays`);
/* 7 */
r=await p.evaluate(()=>{const o={},day0=Math.floor(G.t),D0=dateOf(day0),C=govs162().filter(g=>g.kind==="ctry");
	o.all=C.filter(g=>{for(let y=D0.y;y<D0.y+8;y++)if(elYear163(g.c,y))return true;return false;}).length;o.n=C.length;
	o.us=[2026,2027,2028,2029,2030,2031,2032,2033].filter(y=>elYear163(USA23,y)).join(",")+" m"+elMonth163(USA23);
	/* a country whose next vote changes the government */
	let pick=null;for(const g of C){const N=nextEl163(g.c,day0);if(N&&frac(G.seed,"vote163",g.c,N.y)<V163.el.change&&g.c!==USA23){pick={g,N};break;}}if(!pick)return o;
	let d=day0;while(!(dateOf(d).y===pick.N.y&&dateOf(d).m===pick.N.m&&dateOf(d).d===1))d++;const h=head162(pick.g),was=h.n,cab=CAB162.ctry.map(r=>(seatOf162(pick.g,r)||{}).n);
	const t0=G.t;G.payroll=G.payroll||{};G.t=d;const out=el163(d);o.c=pick.g.c;o.changed=out.some(x=>x.c===pick.g.c)&&h.n!==was;o.cab=CAB162.ctry.map(r=>(seatOf162(pick.g,r)||{}).n).filter((n,i)=>n!==cab[i]).length;
	o.el=G.v163.el["c:"+pick.g.c]===d;const id="c:"+pick.g.c;pick.g.seats.slice(0,12).forEach(b=>G.payroll[b.id]=d);RP162.d=-1;
	delete G.v163.el[id];const raw=rep162(id).v;o.raw=raw;const at=age=>{G.v163.el[id]=d-age;return rep162(id).v;};o.damp=[at(0),at(182),at(364),at(365)].join("/");
	o.want=[0,182,364,365].map(a=>a>=365?raw:Math.round(raw*(1-V163.el.reset*(1-a/V163.el.days)))).join("/");G.v163.el[id]=d;o.part=raw===0||rep162(id).parts.some(p=>/A new government/.test(p[0]));
	pick.g.seats.slice(0,12).forEach(b=>delete G.payroll[b.id]);G.t=t0;return o;});
T(r.all===r.n&&r.us==="2029,2033 m0"&&r.changed&&r.cab>=1&&r.el&&r.raw>=20&&r.damp===r.want&&r.part,`elections: all ${r.n} countries vote within eight years; the US in January ${r.us.split(" ")[0]}; ${r.c} changed its head and ${r.cab} of its cabinet; its meter (${r.raw} raw) reads ${r.damp} on the day, after half a year, a year less a day, a year`);
/* 8 */
r=await p.evaluate(()=>{const o={},day=Math.floor(G.t),g=gov162("c:"+USA23);const b=g.seats.find(x=>x.rk>=4&&!x.g162);G.payroll=G.payroll||{};G.payroll[b.id]=day;const was=b.n,st0=V163.min.st;
	const c={id:"c163",kind:"drug",title:"The test case",dist:"sla",open:day,stage:3,closed:0,ev:[],ppl:[],team:[]};C17().cases.push(c);const cp0=V163.min.cap;V163.min.cap=1;V163.min.st=[0,0,1,1,1];const h0=G.heatFed||0;
	try{const out=min163(day);o.fell=out.length>=1&&b.n!==was&&!onPay(b.id);o.fed=(G.heatFed||0)-h0;o.log=G.v163.log.some(x=>/named in the case “The test case”/.test(x.x));}finally{V163.min.st=st0;V163.min.cap=cp0;C17().cases=C17().cases.filter(x=>x!==c);}
	o.none=min163(day).length===0;return o;});
T(r.fell&&r.fed>=2&&r.log&&r.none,`a minister of ours named in a case falls: the seat changes hands, the payroll goes, the feds warm by ${r.fed}; with no case nobody falls`);
/* 9 */
r=await p.evaluate(()=>{const o={};pop162("c:Mexico");const M=$("#modal");o.rows=M.querySelectorAll(".gv163 tr").length;o.how=/Since v163 it bites/.test((M.querySelector(".gv162n")||{}).textContent||"");
	pop162("w:fatf");o.fatf=/grey list/.test(($("#modal .gv163")||{}).textContent||"");pop162("c:"+USA23);o.us=/Customs on the Plug/.test(($("#modal .gv163")||{}).textContent||"");$("#modal").classList.remove("on");
	o.line=/gv163y/.test(panel162("Mexico"))&&/extradition/.test(panel162("Mexico"));const D=dateOf(Math.floor(G.t));o.box=!cal163(D.y,D.m).length||/gv163w/.test(govBox162());o.tut=/Governments bite \(v163\)/.test(TUTOR["under|Officials"])&&TUTOR["fin|under:Officials"]===TUTOR["under|Officials"];return o;});
T(r.rows>=5&&r.how&&r.fatf&&r.us&&r.line&&r.box&&r.tut,`the screens: Mexico's popup tells what it does to you (${r.rows} rows), FATF the grey list, the US customs; the country panel line; the world line on the Officials box; the ⓘ`);
await p.evaluate(()=>manage("under","Officials"));await p.waitForTimeout(500);
r=await p.evaluate(()=>{const w=document.querySelector(".gv162d");if(w)w.open=true;const a=document.querySelector(".gv163w a");if(a)a.click();return {box:!!w,clicked:!a||!!document.querySelector("#modal.on .gv163")};});
T(r.box&&r.clicked,"the Officials page: a name in the world line opens that government's popup");
await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 10 */
r=await p.evaluate(()=>{delete G.v163;const s=JSON.stringify(G);G=JSON.parse(s);upgrade&&upgrade(G);const A0=A163.length,t0=Date.now();let due=0;/* v252: months that have news for us by this seed */
	for(let i=0;i<400;i++){G.t+=1;{const D=dateOf(Math.floor(G.t));if(D.d===1&&cal163(D.y,D.m).some(e=>mine163().has(e.ctry)))due++;}dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}
	const W=G.v163||{};return {due,ms:Date.now()-t0,bd:Object.keys(W.bd||{}).length,fz:Object.keys(W.fz||{}).length,log:(W.log||[]).length,el:Object.keys(W.el||{}).length,world:A163.slice(A0).filter(t=>/^The world in/.test(t)).length,amb:A163.slice(A0).filter(t=>/embassy/.test(t)).length};});
T(r.bd===32&&r.log<=60&&r.fz<=13&&(r.world>=1||!r.due),`an old save without v163: 400 days ran (${r.ms} ms) — ${r.bd} meters watched, ${r.el} new governments, ${r.world} of ${r.due} months of world news, ${r.amb} warnings, ${r.log} log lines`);
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`v163: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
