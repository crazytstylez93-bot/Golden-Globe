// v125: the living world — newcomers and leavers in the Registry, people looking for work in every city, strangers who become contacts,
// the parish that grows, the seat picker's job chips with HOW to meet, the Rolodex; no deadlines on asks, requests and contracts;
// one view, the old save, the map window.
// Run: node v125.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V125!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;const x=document.querySelector('#rc112');if(x)x.remove();const pp=document.querySelector('#paper.on');if(pp)pp.classList.remove("on");});
await shut();
await p.evaluate(()=>{G.cash=5e6;G.dirty=5e6;G.secPerDay=1e9;});
const days=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");STK32.length=0;}},n);

console.log("the month: who came to town, who left");
/* v161: an official's career hands his seat, and the ties to it, to a new holder (as v34 does for a man killed or framed); this check is about the month's newcomers, so the careers rest while it runs */
let r=await p.evaluate(()=>{try{career161=function(){};}catch(e){}const R0=reg118(),n0=R0.rows.length,probe=R0.rows.filter(x=>x.src==="wf"&&x.city==="Los Angeles").slice(0,40).map(x=>[x.n,ties118(x.n).filter(t=>t.ctx!=="pl125").map(t=>t.x+"|"+t.k).join(",")]);window.PROBE=probe;return {n0};});
await days(95);
r=await p.evaluate(()=>{const V=G.v125,R=reg118(),nc=V.nc,rows=nc.map(c=>R.ix.get(c.n)),la=nc.filter(c=>c.city==="Los Angeles"),hl=G.v91.hl.filter(h=>/who came to town/.test(h.t));
	const same=window.PROBE.filter(([n,t])=>{const now=ties118(n).filter(x=>x.ctx!=="nc125"&&x.ctx!=="wed125"&&x.ctx!=="pl125").map(x=>x.x+"|"+x.k).join(",");return now===t;}).length;
	const c=nc.find(x=>x.tie)||nc[0],x=R.ix.get(c.n),bg=bg76(c.n),s=bg.replace(/\b[A-Z]\. /g,"").split(/(?<=[.!?])\s+/).filter(Boolean);
	const t1=c.tie?ties118(c.n).find(t=>t.x===c.tie[0]):null,t2=c.tie?ties118(c.tie[0]).find(t=>t.x===c.n):null;
	return {mo:V.mo,n:nc.length,la:la.length,src:rows.every(x=>x&&x.src==="nc"),uniq:new Set(nc.map(c=>c.n)).size===nc.length,hl:hl.length,hlT:(hl[hl.length-1]||{}).t,same,probe:window.PROBE.length,
		name:c.n,bgN:s.length,bg,age:age44(c.n),g:gender53(c.n),cg:c.g,place:place118(x),unitOk:nc.every(c=>(city90(c.city)||{units:[]}).units.includes(c.unit)),street:nc.every(c=>c.street),
		tie:!!c.tie,t1:!!t1,t2:!!t2,four:t1?four118(c.n,t1).join(" "):"",mv:Object.keys(V.mv).length,mvK:Object.values(V.mv).map(m=>m.k).join(","),log:V.log.length,
		drawOut:(()=>{const out=new Set(Object.keys(V.mv));for(let i=0;i<300;i++){const d=draw118({src:["wf","loc"],city:"Los Angeles"});if(d&&out.has(d.n))return false;}return true;})(),
		drawNc:(()=>{for(let i=0;i<4000;i++){const d=draw118({src:["wf","loc"],met:false,city:"Los Angeles"});if(d&&d.src==="nc")return true;}return false;})(),
		outRow:Object.keys(V.mv).every(n=>(R.ix.get(n)||{}).out),bad:/undefined|NaN|\[object/.test(bg+JSON.stringify(V.log))};});
T(r.mo>0&&r.n>=3&&r.la>=3,"three months bring newcomers: "+r.n+" in all, "+r.la+" in Los Angeles");T(r.src&&r.uniq,"they are in the Registry as their own source, no name twice");
T(r.unitOk&&r.street,"each lives in a real district on a real street: "+r.place);T(r.hl>=2&&/🧳 /.test(r.hlT),"the ticker says who came to town: "+String(r.hlT).slice(0,110));
T(r.bgN===6&&!r.bad,"six sentences for a newcomer: "+r.bg.slice(0,150)+"…");T(r.g===r.cg&&r.age>=18&&r.age<90,"gender and age hold ("+r.g+", "+r.age+")");
T(!r.tie||(r.t1&&r.t2),"a newcomer's tie is seen from both sides");T(!r.tie||(/came to/.test(r.four)&&r.four.split(/(?<=[.!?])\s+/).length>=4),"four sentences on the tie: "+r.four.slice(0,140));
T(r.same===r.probe,"nobody else's ties moved ("+r.same+" of "+r.probe+" checked)");T(r.mv>=3&&r.outRow,"people left too: "+r.mv+" ("+r.mvK+")");T(r.drawOut,"no system draws someone who is gone");T(r.drawNc,"a draw can bring a newcomer");

console.log("back from jail");
r=await p.evaluate(()=>{const V=G.v125,n=Object.keys(V.mv).find(n=>V.mv[n].k==="jail");if(!n)return {skip:1};V.mv[n].until=Math.floor(G.t)+1;return {n};});
if(!r.skip){const nm=r.n;await days(40);r=await p.evaluate(n=>({back:!G.v125.mv[n],row:!(rg118(n)||{}).out,log:G.v125.log.some(x=>x[1].includes(n)&&/out of jail/.test(x[1]))}),nm);T(r.back&&r.row&&r.log,"a jailed man is back after his time: "+nm);}else T(true,"(nobody was jailed on this seed)");

console.log("looking for work");
/* a job-seeker lands on The List half the months: run on until one has (a seed can stay dry for three months) */
for(let i=0;i<8;i++){if(await p.evaluate(()=>G.v99.ls.some(c=>/looking for work/.test(c.how||""))))break;await days(30);}
r=await p.evaluate(()=>{const L=cityRecs125("Los Angeles"),L2=cityRecs125("Los Angeles"),R=reg118(),c=L[0];return {n:L.filter(c=>!c.stay128).length,stay:L.filter(c=>c.stay128).length,same:L===L2||JSON.stringify(L)===JSON.stringify(L2),ppl:L.every(c=>{const x=R.ix.get(c.n);return x&&x.city==="Los Angeles"&&["wf","loc","nc","stay"].includes(x.src);}),
	nums:L.every(c=>c.fee>0&&c.wage>0&&c.st.length===5&&c.roles.length&&FOCBY99[c.f]),home:L.every(c=>!!findPlace(c.home)),ls:G.v99.ls.filter(c=>/looking for work/.test(c.how||"")).length,al:(G.alerts||[]).filter(a=>/is looking for work/.test(a.title||"")).length+G.v125.log.length,
	c:c&&{id:c.id,n:c.n,g:gender53(c.n),a:age44(c.n),fee:c.fee}};});
T(r.n===3&&r.stay>=10&&r.same&&r.ppl,"three people of Los Angeles look for work this month, real people of the city (and since v128 "+r.stay+" who stay)");T(r.nums&&r.home,"each has a fee, a wage, stats, a role and a home district");T(r.ls>=1,"one put a name on The List ("+r.ls+")");
const c0=r.c;
r=await p.evaluate(id=>{const c=findRec125(id),m0=clean()+G.dirty,ok=hire125(c,{quiet:1});return {ok,crew:G.crew.includes(c.n),paid:m0-(clean()+G.dirty),g:gender53(c.n),a:age44(c.n),src:(rg118(c.n)||{}).src,again:cityRecs125("Los Angeles").some(x=>x.n===c.n),home:(G.recruits[c.n]||{}).home};},c0.id);
T(r.ok&&r.crew&&r.paid===c0.fee,"hired: in the crew, the fee paid ("+r.paid+")");T(r.g===c0.g&&r.a===c0.a,"the same gender and age after the hire ("+r.g+", "+r.a+")");T(!r.again,"and no longer offered");
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;cityPop90("Los Angeles","ppl");});await p.waitForTimeout(900);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop'),B=P&&P.querySelector('.lw125');if(!B)return {no:1};const R=P.getBoundingClientRect();return {hire:B.querySelectorAll('[data-hr125]').length,nw:/NEW IN TOWN/.test(B.textContent),fit:R.bottom<=innerHeight+1&&R.top>=-1,
	sc:[...P.querySelectorAll('*')].filter(x=>x.scrollHeight>x.clientHeight+3&&/auto|scroll/.test(getComputedStyle(x).overflowY)).length,bad:/undefined|NaN/.test(B.textContent),hw:B.querySelectorAll('.hb107').length};});
T(!r.no&&r.hire>=2&&r.nw,"the city page's People tab: who looks for work ("+r.hire+" HIRE) and who is new in town");T(r.fit&&!r.sc&&!r.bad,"in one view, nothing scrolls");
await p.screenshot({path:'shots/v125_city_people_'+H+'.png'});
r=await p.evaluate(()=>{const b=document.querySelector('#modal [data-hr125]'),id=b.dataset.hr125,c=findRec125(id);b.click();return {crew:G.crew.includes(c.n),gone:!document.querySelector('#modal [data-hr125="'+id+'"]')};});
T(r.crew&&r.gone,"HIRE on the city page hires");await shut();
r=await p.evaluate(()=>{hubOpen23&&0;const C=[...cities90().keys()].find(n=>n!=="Los Angeles"&&cityRecs125(n).length>=2&&city90(n).kind==="open");const u=city90(C).units[0];G.own.push({id:"t125b",spec:"trap",dist:u,ready:0,size:"S"});cityRecs125.c=null;
	const P=recPool98({id:"x",role:"corner"}),mine=P.filter(x=>x.l125&&!x.far133);/* v133: the ✈️ rows from other cities fill the floor and are not this check's */G.own=G.own.filter(o=>o.id!=="t125b");const there=mine.filter(x=>x.c.city===C);return {C,n:there.length,city:there.length>0&&mine.every(x=>x.c.city===C||x.c.city==="Los Angeles")};/* v128: the Los Angeles stayers are in the picker too */});
T(r.n>=1&&r.city,"a building in "+r.C+" puts its job-seekers in the seat picker's Recruits ("+r.n+")");

console.log("strangers become contacts");
r=await p.evaluate(()=>{const before=Object.keys(v118Fix().met).length;let mass=0;for(let d=0;d<200&&!mass;d++){if(!G.v33.ch||!G.v33.ch.go)G.v33.ch={wk:-1,go:[],luis:0};G.v33.ch.luis=0;const k=Object.keys(v118Fix().met).length;const t0=G.t;G.t=Math.floor(t0)+d*1000;try{churchGo33();}catch(e){window.CHE=String(e);}G.t=t0;if(Object.keys(v118Fix().met).length>k)mass=1;}
	const k2=Object.keys(v118Fix().met).length;let job=0;for(let i=0;i<60&&!job;i++){const t0=G.t;G.t=t0+i*1000;try{end92.call(null,{id:"p"+i,crew:[],rl:[]},{id:"h92_1",away:false,dist:"sla",city:"Los Angeles",size:"s",t:"x",n:"x"},"zz");}catch(e){}G.t=t0;}
	const x=draw118({grp:"in",src:["wf","loc","nc"],met:false,city:"Los Angeles"});meet118(x,"met on the job in Los Angeles");const K=known33().some(y=>y.n===x.n),C=conL98({role:"any"}).some(y=>y.n===x.n);
	$("#modal").classList.remove("on");return {mass,n:x.n,tag:x.tag,K,C,al:(G.alerts||[]).some(a=>(a.title||"").includes(x.n))};});
T(r.mass,"Sunday Mass can bring a new face");T(r.K&&r.C,"someone we met counts as a connection: at the nights and in the seat picker ("+r.n+", "+r.tag+")");T(r.al,"and an alert names the new name");
r=await p.evaluate(()=>{const R=reg118();let f=null,L=[];for(const x of R.rows){if(x.src!=="wf"||x.city!=="Los Angeles"||x.out)continue;const U=unmetTies125(x.n);if(U.length){f=x;L=U;break;}}if(!f)return {no:1};v118Fix().met[f.n]=Math.floor(G.t);G.v44.rel[key44(f.n,"Luis Virelli")]=60;
	const n0=Object.keys(v118Fix().met).length;let x=null;for(let i=0;i<40&&!x;i++){const rr=rng("t|"+i);const y=intro125(rr);if(y)x=y;}return {f:f.n,x:x&&x.n,more:Object.keys(v118Fix().met).length>n0,tie:x?ties118(x.n).length>0:false};});
T(!r.no&&r.x&&r.more,"a friend introduces someone he knows: "+(r.x||"—"));await shut();

console.log("the parish grows");
r=await p.evaluate(()=>{const P=v125Fix().par,n0=fams88().length,k0=fams88().reduce((a,F)=>a+F.kids,0),s0=singles88(0).length,day=Math.floor(G.t);let i=0;
	for(;i<4000&&!(P.born.length&&Object.keys(P.wed).length&&P.fam.length);i++){parish125(rng("par|"+i),day+i);}
	const L=fams88(),R=reg118(),b=P.born[0],w=Object.keys(P.wed)[0],F=L.find(f=>f.id==="f125_0"),br=R.ix.get(b.n),wt=ties118(w).find(t=>t.x===P.wed[w].to),wt2=ties118(P.wed[w].to).find(t=>t.x===w);
	return {i,born:P.born.length,wed:Object.keys(P.wed).length,fam:P.fam.length,n0,n1:L.length,kids:L.reduce((a,F)=>a+F.kids,0)-k0,minor:br&&br.minor,par:br&&br.src,age:age44(b.n),stillSingle:singles88(0).some(p=>p.n===w),
		wt:!!wt,wt2:!!wt2,how:wt?how118(w,wt):"",F:F&&{sur:F.sur,from:F.from,g1:F.g1.length,g3:F.g3.length,singles:F.g3.filter(p=>!p.mar).length},cous:cous88().length>0&&!!pp88(cous88()[0].n),
		hl:G.v91.hl.filter(h=>/The parish/.test(h.t)).length,metWed:Object.keys(P.wed).some(n=>G.v88&&G.v88.met&&G.v88.met[n]!=null)};});
T(r.born>=1&&r.kids>=1&&r.minor&&r.par==="par"&&r.age<18,"a child is born into a parish family, a minor in the Registry (age "+r.age+")");
T(r.wed>=1&&!r.stillSingle&&r.wt&&r.wt2,"a single married an outsider: no longer single, a family tie on both sides — "+r.how);T(!r.metWed,"nobody we had met was married off");
T(r.fam>=1&&r.n1===r.n0+r.fam&&r.F&&r.F.g1===2&&r.F.singles>=2,"a new family moved in: the "+(r.F||{}).sur+"s from "+(r.F||{}).from+", "+(r.F||{}).singles+" singles");T(r.cous,"the cousins in Sicily are still there");T(r.hl>=2,"the ticker tells the parish's news ("+r.hl+")");
await p.evaluate(()=>{manage("crew","Parish Families");});await p.waitForTimeout(1200);await shut();
r=await p.evaluate(()=>{const v=document.querySelector('#v-crew'),g=v.querySelector('.pg88');if(!g)return {no:1,sec:G.ui.sec26};const R=g.getBoundingClientRect(),cards=[...g.querySelectorAll('.fc88')];return {cards:cards.length,in:cards.every(c=>{const r=c.getBoundingClientRect();return r.bottom<=innerHeight+1&&r.right<=innerWidth+1;}),
	sc:document.scrollingElement.scrollHeight>innerHeight+2||v.scrollHeight>v.clientHeight+3,bad:/undefined|NaN/.test(g.textContent)};});
T(!r.no&&r.cards>=15&&r.in&&!r.sc&&!r.bad,"the Parish Families page holds the new family in one view ("+(r.cards||0)+" families)");await p.screenshot({path:'shots/v125_parish_'+H+'.png'});

console.log("the seat picker: by job, and HOW to meet");
await p.evaluate(()=>{window.PUT125=null;seat98({id:"t125",ic:"🪑",title:"A test seat",sub:"the test",role:"corner",put:n=>{window.PUT125=n;return true;}});});await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),J=P&&P.querySelector('.jc125');return J?{g:J.querySelectorAll('[data-jg125]').length,sel:!!J.querySelector('.js125'),rows:P.querySelectorAll('.r98').length}:{no:1};});
T(!r.no&&r.g===12&&!r.sel&&r.rows>0,"BY JOB: twelve groups under the tabs (v132: Everyday work; v134: Crafts & machines, Service & shops), the list untouched until one is picked");
await p.click('#modal [data-jg125="trade"]');await p.waitForTimeout(500);
r=await p.evaluate(()=>{const s=document.querySelector('#modal .js125');return s?{n:s.options.length,t:[...s.options].slice(1,4).map(o=>o.textContent).join(" · ")}:{no:1};});T(!r.no&&r.n>=10,"a group opens its jobs: "+r.t);
await p.selectOption('#modal .js125','mechanic');await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),R=[...P.querySelectorAll('.r125')],B=P.getBoundingClientRect();return {n:R.length,un:P.querySelectorAll('[data-hw125]').length,lg:P.querySelector('.lg98').textContent,pg:!!P.querySelector('.pj125'),old:P.querySelectorAll('.pg106:not(.pj125)').length,
	fit:B.bottom<=innerHeight+1&&B.top>=-1,bad:/undefined|NaN/.test(P.textContent),sc:[...P.querySelectorAll('*')].filter(x=>x.scrollHeight>x.clientHeight+3&&/auto|scroll/.test(getComputedStyle(x).overflowY)).length};});
T(r.n>0&&r.n<=20&&r.un>0&&/Mechanic/.test(r.lg)&&/not met/.test(r.lg),"mechanics: "+r.n+" rows, strangers with ❓ HOW — "+r.lg.slice(0,110));T(r.fit&&!r.bad&&!r.old&&!r.sc,"one view, one pager, nothing scrolls");
await p.click('#modal [data-hw125]');await p.waitForTimeout(500);
r=await p.evaluate(()=>{const B=document.querySelector('#modal .hw125');if(!B)return {no:1};const P=document.querySelector('#modal.on .pop.st98').getBoundingClientRect();return {ways:B.querySelectorAll('.wy125').length,meet:!!B.querySelector('[data-wy125^="meet|"]'),t:B.textContent.replace(/\s+/g," ")/* whole: a long introduction pushed BY CHANCE past the cut */,fit:P.bottom<=innerHeight+1,n:(B.querySelector('[data-wy125]')||{dataset:{}}).dataset.wy125,pops:document.querySelectorAll('#modal .pop').length};});
T(!r.no&&r.ways>=2&&r.meet&&/ARRANGE A MEETING/.test(r.t)&&/BY CHANCE/.test(r.t),"HOW opens under the row, no new window: "+r.t.slice(0,150));T(r.fit&&r.pops===1,"still one window, in one view");
await p.screenshot({path:'shots/v125_picker_how_'+H+'.png'});
const who=(r.n||"").split("|")[1];
r=await p.evaluate(()=>{const m0=clean()+G.dirty;document.querySelector('#modal [data-wy125^="meet|"]').click();return {paid:m0-(clean()+G.dirty)};});await p.waitForTimeout(600);
const paid=r.paid;r=await p.evaluate(n=>{const P=document.querySelector('#modal.on .pop.st98'),row=[...P.querySelectorAll('.r125')].find(x=>x.querySelector('[data-p24]').dataset.p24===n);return {met:met118(rg118(n)),row:!!row,pick:row&&!!row.querySelector('[data-pj125]'),no:row&&!!row.querySelector('.no130'),how:!!P.querySelector('.hw125'),well:!!(job130(n)||{}).w133};},who);
T(paid===2000&&r.met,"ARRANGE A MEETING: $2,000 paid, "+who+" knows us");T(r.row&&!r.how&&(r.well?r.pick&&!r.no:!r.pick&&r.no),r.well?"and the row reads PICK: this mechanic stands in The Well and wants in (v133)":"and the row reads ✕ NOT FOR A SEAT: a mechanic has his own work (v130)");
let who2="";await p.click('#modal [data-jg125="st"]');await p.waitForTimeout(400);
for(const job of ["recruit","muscle","dealer","smuggler","cracker"]){if(who2)break;await p.selectOption('#modal .js125',job).catch(()=>{});await p.waitForTimeout(500);
	who2=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98');const N=[...P.querySelectorAll('.r125.un [data-p24]')].map(q=>q.dataset.p24);const n=N.find(n=>!(job130(n)||{}).no&&!G.crew.includes(n));if(!n)return "";meet118(rg118(n),"a test",true);return n;});}
r=await p.evaluate(n=>{G.v44.rel[key44(n,"Luis Virelli")]=80;seat98(S125);const b=document.querySelector('#modal [data-pj125="'+CSS.escape(n)+'"]');const t=b&&b.textContent;if(b)b.click();return {t,put:window.PUT125,crew:G.crew.includes(n)};},who2);await p.waitForTimeout(500);
T(r.t==="PICK"&&r.put===who2&&r.crew,"PICK seats a met street stranger: "+who2+" joined and took the seat");await shut();
r=await p.evaluate(()=>{const R=reg118();let x=null,f=null;for(const y of R.rows){if(y.src!=="wf"||y.city!=="Los Angeles"||y.out||met118(y))continue;const t=ties118(y.n).find(t=>t.k!=="enemy"&&t.good!==false&&R.ix.get(t.x)&&!R.ix.get(t.x).out);if(t){x=y;f=t.x;break;}}if(!x)return {no:1};
	v118Fix().met[f]=Math.floor(G.t);G.v44.rel[key44(f,"Luis Virelli")]=90;const W=ways125(x).find(w=>w.k==="ask");if(!W)return {noW:1,f,x:x.n};let ok=false,tries=0;for(let d=0;d<12&&!ok;d++){G.v125.ask={};const t0=G.t;G.t=t0+d*40;ok=doWay125(x.n,"ask",f);tries++;G.t=t0;}
	const cd=ways125(rg118(x.n)).find(w=>w.k==="ask");return {t:W.t,p:W.p,ok,tries,met:met118(rg118(x.n))};});
T(!r.no&&!r.noW&&/ASK .* TO INTRODUCE · \d+%/.test(r.t)&&r.ok&&r.met,"ASK A FRIEND TO INTRODUCE: "+(r.t||"")+" — worked after "+r.tries+" asks");

console.log("the Rolodex");
await p.evaluate(()=>{manage("crew","Rolodex");});await p.waitForTimeout(1300);await shut();
const rol=()=>p.evaluate(()=>{const v=document.querySelector('#v-crew'),g=v.querySelector('.rol125');if(!g)return {no:1,sec:G.ui.sec26,sub:G.ui.sub};const R=g.getBoundingClientRect(),B=[...g.querySelectorAll('.rb125')],N=[...g.querySelectorAll('.rx125')],z=+getComputedStyle(v).zoom||1;
	return {boxes:B.length,gaps:g.querySelectorAll('.rb125.gap').length,grp:g.querySelectorAll('.rgp125').length,names:N.length,on:(g.querySelector('.rb125.on b')||{}).textContent,head:(g.querySelector('.rh125 b')||{}).textContent,what:(g.querySelector('.rh125 span')||{}).textContent,
		in:B.concat(N).every(x=>{const r=x.getBoundingClientRect();return r.bottom<=Math.min(innerHeight,R.bottom)+1&&r.right<=innerWidth+1;}),bot:R.bottom<=innerHeight+1,sc:v.scrollHeight>v.clientHeight+3,bad:/undefined|NaN|\[object/.test(g.textContent),
		small:[...g.querySelectorAll('*')].filter(x=>x.children.length===0&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)*z<11.5).length,tile:[...v.querySelectorAll('.tl26,.t26,[data-sec26]')].some(x=>/Rolodex/.test(x.textContent)),
		k:[0,1,2,3].map(k=>g.querySelectorAll('.rx125.k'+k).length).join(","),tool:(v.querySelector('.rt125')||v).textContent.replace(/\s+/g," ").slice(0,500)};});
r=await rol();
T(!r.no&&r.boxes===218&&r.grp===12,r.boxes+" jobs, 218 expected, in twelve groups (v383: the musician; v358: the investor; v355: the money investigator; v335: the vocal trainer; v132: one group shows at a time; v134: 55 more jobs)");T(r.gaps>0&&r.gaps<212,"jobs where we know nobody are red ("+r.gaps+")");T(r.head===r.on&&r.what&&r.names>0,"the open job says what it is for: "+r.head+" — "+String(r.what).slice(0,70));
T(r.in&&r.bot&&!r.sc,"one view, nothing cut, nothing scrolls");T(!r.bad&&!r.small,"no undefined, nothing too small");
await p.screenshot({path:'shots/v125_rolodex_'+H+'.png'});
await p.evaluate(()=>{document.querySelector('#v-crew [data-rt125="mechanic"]').click();});await p.waitForTimeout(900);r=await rol();
T(r.head==="Mechanic"&&/^\d+,\d+,\d+,\d+$/.test(r.k)&&+r.k.split(",")[0]>=1,"a click opens the job: ours, known, not met, gone = "+r.k);T(r.in&&r.bot&&!r.sc,"still one view");
await p.evaluate(()=>{const s=document.querySelector('#v-crew [data-rc125]');s.value="Los Angeles";s.dispatchEvent(new Event("change",{bubbles:true}));});await p.waitForTimeout(900);r=await rol();
T(/in Los Angeles/.test(r.tool)&&r.names>0,"WHERE narrows it to a city: "+r.tool.slice(-70));
await p.evaluate(()=>{const s=document.querySelector('#v-crew [data-rs125]');s.value="met";s.dispatchEvent(new Event("change",{bubbles:true}));});await p.waitForTimeout(900);r=await rol();
T(+r.k.split(",")[2]===0&&+r.k.split(",")[3]===0,"SHOW people we know hides the strangers ("+r.k+")");
await p.evaluate(()=>{const x=document.querySelector('#v-crew .rx125');if(x)x.click();});await p.waitForTimeout(900);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .pop')),"a name opens the person's page");await shut();
T(await p.evaluate(()=>/Rolodex/.test(TUTOR["crew|Rolodex"])&&/1st/.test(TUTOR["main|The living world, month by month"])),"the tutorials explain the Rolodex and the month");

console.log("no deadlines (asks, requests, contracts) and no demand report");
r=await p.evaluate(()=>{const J=(G.v27.off||[]).filter(j=>j.st==="offer"),A=(G.v40.asks||[]).filter(a=>a.st==="open");return {exp:J.filter(j=>j.exp!=null).length,ex:A.filter(a=>a.ex!=null).length,j:J.length,a:A.length,gone:(G.v40.asks||[]).filter(a=>a.st==="gone").length,
	due:((G.v88&&G.v88.rq)||[]).filter(q=>q.due!=null&&q.st==null).length,dist:typeof distPage36};});
T(r.exp===0&&r.ex===0&&r.gone===0,"after "+"four months: "+r.j+" contracts and "+r.a+" asks wait with no date, none expired");T(r.dist==="undefined","the demand report is gone");

console.log("every Family & Crew page");
r=await p.evaluate(()=>{const out=[];try{(SUBS.crew||[]).forEach(s=>{const m=merged26("crew",s);(m?m[1]:[s]).forEach(sec=>{try{manage("crew",sec);}catch(e){out.push(sec+": "+e.message);}});});}catch(e){out.push(String(e));}return out;});
T(!r.length,"every section opens"+(r.length?": "+r.slice(0,3).join(" | "):""));await shut();
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));

console.log("the map window");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1800);
const merr=[];mw.on('pageerror',e=>merr.push(e.message));
r=await mw.evaluate(()=>{const R=reg118(),nc=R.rows.filter(x=>x.src==="nc").length;cityPop90("Los Angeles","ppl");const P=document.querySelector('#modal .pop');return {nc,hire:P?P.querySelectorAll('[data-hr125]').length:-1,bad:P?/undefined|NaN/.test(P.textContent):true};});
T(r.nc>0&&!r.bad&&r.hire===0,"the map window knows the newcomers ("+r.nc+") and offers no hire there");T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();

console.log("an old save");
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v125;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V125!=='undefined');await p2.waitForTimeout(2200);
r=await p2.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;const had=!!G.v125,n0=reg118().rows.length,f0=fams88().length;G.secPerDay=1e9;for(let i=0;i<40;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");STK32.length=0;}
	return {had,nc:(G.v125&&G.v125.nc.length)||0,f0,recs:cityRecs125("Los Angeles").length,crew:G.crew.length};});
T(!r.had&&r.nc>=1&&r.f0===14&&r.recs>=1,"an old save starts with the seeded world and moves on its first month ("+r.nc+" newcomers)");T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));
console.log("a century of the parish (v234)");
r=await p2.evaluate(()=>{const F0=fams88(),age=q=>age88(q),live=()=>fams88().reduce((a,F)=>a.concat(F.g3.filter(q=>!dead88(q))),[]),o={from:live().length,at:[]},t0=G.t;
	for(let i=0;i<1200;i++){G.t+=30.44;const d=Math.floor(G.t);parish125(rng(G.seed+"|p|"+d),d);if(i%240===239)o.at.push(live().length);}
	const L=live(),W=G.v125.par.wed,B=G.v125.par.born;o.young=L.filter(q=>age(q)<45).length;o.names=new Set(B.map(b=>b.n)).size===B.length;
	o.both=Object.keys(W).every(n=>!W[W[n].to]||W[W[n].to].to===n);const by={};B.forEach(b=>by[b.n]=b);o.grand=B.filter(b=>by[b.par]).length;o.self=Object.keys(W).every(n=>W[n].to!==n);G.t=t0;return o;});
T(r.at.every(n=>n>=60&&n<=420)&&r.young>=30,"after a hundred years the parish still lives, not empty and not full: "+JSON.stringify(r.at)+", under 45: "+r.young);
T(r.grand>20&&r.names&&r.both&&r.self,"children born there have children of their own ("+r.grand+"), every newborn a name of its own, a couple is a couple from both sides: "+JSON.stringify([r.names,r.both,r.self]));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
