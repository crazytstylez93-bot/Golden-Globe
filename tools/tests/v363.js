// v363 (Session 137): the ledger of every holding: every profit, where it comes from, the numbers of the board.
// Run: node v363.js   (SHOT=<folder> saves pictures, GGF=<file> tests another copy, H=<height>)
const {chromium}=require('playwright');const path=require('path');const SET=require('./artset361.js');
let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",(JSON.stringify(r)||"").slice(0,1500));}};
const URL='file://'+(process.env.GGF||path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));
(async()=>{const b=await chromium.launch(),errs=[];
const ctx=await b.newContext({viewport:{width:2515,height:+(process.env.H||1331)},deviceScaleFactor:+process.env.DSF||1});await ctx.addInitScript(()=>{try{localStorage.setItem("gg-in321","0");localStorage.setItem("gg-nw344","0");localStorage.setItem("gg-qt334","0");}catch(e){}});
const p=await ctx.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'&&/^v[23]\d\d\w? /.test(m.text()))errs.push(m.text());});await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V363!=='undefined',null,{timeout:60000});
const shot=async n=>{if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+"/"+n+".png"});},wait=n=>p.waitForTimeout(n);
await p.evaluate(s=>{window.off=()=>{STK32.length=0;const m=document.querySelector("#modal");m.classList.remove("on");m.innerHTML="";document.querySelector("#deal72")&&document.querySelector("#deal72").classList.remove("on");};window.days=n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(G.t);}};
	window.to1=()=>{do days(1);while(dateOf(Math.floor(G.t)).d!==1);off();};window.R=(h,k)=>(v363Fix().m[h]||{})[k]||{p:0,L:{},X:{}};window.net=(h,q)=>Object.values(v363Fix().m[h]||{}).reduce((s,x)=>s+(x.L[q]?x.L[q][0]-x.L[q][1]:0),0);
	G=newState("GG-V363");start();pause();off();(0,eval)(s);off();},SET);

console.log("1 · Three months: every pot, every month, the label");
r=await p.evaluate(()=>{const o={bad:[],m:[]};G.mstat.mus288=0;let mus=0;const _b=book14;let out=sum363(v363Fix().q.o);book14=function(c,n,k){if(c==="mus288"&&n>0)out+=Math.round(n);return _b.call(this,c,n,k);};
	for(let i=0;i<3;i++){const i0=G.mstat.mus288;to1();const k=mk36(Math.floor(G.t)-1);H35.forEach(H=>{if(!on347(H.id))return;const x=R(H.id,k),s=Object.values(x.L).reduce((t,y)=>t+y[0]-y[1],0),X=Object.values(x.X).reduce((t,y)=>t+y,0);if(s!==x.p)o.bad.push([H.id,"lines",s,x.p]);if(x.e==null||Math.abs(x.s+x.p+X-x.e)>1)o.bad.push([H.id,"pot",x.s,x.p,X,x.e]);if(x.e!==pot347(H.id))o.bad.push([H.id,"now"]);if(hs350(H.id)[0]!==x.p)o.bad.push([H.id,"board",hs350(H.id)[0],x.p]);});o.m.push([R("snr",k).p,Object.keys(R("snr",k).L).length]);}
	const L=Object.values(v363Fix().m.snr).flatMap(x=>Object.entries(x.L)).filter(x=>x[0].startsWith("mus|"));o.ti=L.reduce((s,x)=>s+x[1][0],0);o.to=L.reduce((s,x)=>s+x[1][1],0);o.out=out;book14=_b;o.log=G.v288.log.slice(-3).map(x=>x.slice(1));o.kinds=[...new Set(L.map(x=>x[0].slice(4)))];o.avg=[Math.round(avg350("snr")),Math.round(hs350("snr").slice(0,3).reduce((a,b)=>a+b,0)/3)];return o;});
T(!r.bad.length&&r.m.every(x=>x[1]>8),"three months: the lines make the profit, the pot follows it to the dollar, the board has the same number");
T(r.ti>=r.log.reduce((s,x)=>s+x[0],0)&&Math.abs(r.to-r.out)<=3&&["st","sh","ma","share"].every(k=>r.kinds.includes(k))&&r.avg[0]===r.avg[1],"all the money of the artists stands in Virelli Records, in and out, by its kind");

console.log("2 · What used to pass by");
r=await p.evaluate(()=>{const o={},e0=net("vcn","estate|sale"),j0=net("vcn","proj|sale"),h=(q)=>net("snr",q)+net("vch",q);gain363("estate",120000,100000);o.es=net("vcn","estate|sale")-e0;gain363("proj",70000,100000);o.pj=net("vcn","proj|sale")-j0;const c0=h("club|camp"),t0=clean()+G.dirty,q0=pot347("snr");pay238(4000,"club");o.camp=h("club|camp")-c0;o.pot=[pot347("snr")-q0,clean()+G.dirty-t0];
	o.bon=["talent","club"].map(s=>net("snr",s+"|bon"));o.p0=q347("snr").p;put363("snr","club|night",1000,400);o.p1=q347("snr").p-o.p0;const a=G.cash+G.bank,P=pots347();put363("snr","club|night",5000,0);o.sum=[Math.round(G.cash+G.bank-a),pots347()-P];
	const g0=JSON.stringify(v363Fix().q);const n=AR[0],A=art288(n);G.dirty+=5e4;try{ghost293(n,2e4);const V=v293Fix();ghostM293(Math.floor(G.t)+400);}catch(x){o.er=x.message;}o.ghost=JSON.stringify(v363Fix().q)===g0;return o;});
T(r.es===20000&&r.pj===-30000&&r.camp===-4000&&r.pot[0]===-4000&&r.pot[1]===0&&r.p1===600&&r.sum[0]===-5000&&r.sum[1]===5000,"sales, campaigns and nights: the gain or the loss goes to the holding and its pot, no money is made or lost");
T(r.ghost&&!r.er,"washed money never stands in the ledger");
r=await p.evaluate(()=>{const H="sva",s=H347(H).specs[0],b=on347(H),c0=clean(),q=net(H,s+"|night");put363(H,s+"|night",900,0);return {b,d:net(H,s+"|night")-q,c:clean()-c0,pot:pot347(H)};});
T(!r.b&&r.d===900&&r.c===0&&r.pot===0,"a holding that is not founded yet is written down too, its money stays with La Cattedrale");

console.log("3 · Paid from the pot, by a real click");
r=await p.evaluate(()=>{off();G.cash=9e6;G.bank=0;days(3);off();const n=AR[3],A=art288(n);A.bk=[];A.el=[];v362Fix().bk=[];const E=evs292(n).find(e=>e&&!FIX362.includes(e.id)&&e.id!=="po"&&!no292(n,e)&&e.i>e.c&&e.c>0);U362.sel=[];cal362(n,{k:"ev",e:E.id,c:"Los Angeles"});return {c:cost362(n,U362.pd)};});const cost=r.c;await wait(400);
await p.click("#modal #pok362");await wait(500);r=await p.evaluate(()=>{window.C363={q0:pot347("snr"),c0:clean()+G.dirty,l0:net("snr","mus|cal")+net("snr","mus|ev"),p0:q347("snr").p,u:sum363(v363Fix().q.o)};return {pp:(document.querySelector("#deal72 .pp347")||{}).textContent};});
T(/Virelli Records/.test(r.pp||""),"a deal for an artist offers the pot of Virelli Records");await shot("deal");
await p.click('#deal72.on [data-d72="ok"]');await wait(500);r=await p.evaluate(()=>{const C=C363;return {pot:pot347("snr")-C.q0,cash:clean()+G.dirty-C.c0,l:net("snr","mus|cal")+net("snr","mus|ev")-C.l0,p:q347("snr").p-C.p0,u:sum363(v363Fix().q.o)-C.u};});r.cost=cost;T(cost>0&&r.pot===-cost&&r.cash===0&&r.l===-cost&&r.p===-cost&&r.u===0,"paid once, from the pot, and written down once");

console.log("4 · The window");
await p.evaluate(()=>{off();to1();holding35("snr");});await wait(500);
await p.click('#modal [data-led363="snr"]');await wait(700);await shot("ledger_records");
const see=()=>p.evaluate(()=>{const P=document.querySelector("#modal.on .pop"),R=P.getBoundingClientRect(),o={cut:[]};P.querySelectorAll(".rw363>span,.ls363 span,.bx347 b,.k347,.tl363 *,.btn62").forEach(e=>{if(e.clientWidth&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=="inline"&&!e.matches("select"))o.cut.push(e.textContent.slice(0,30));});o.out=R.left<-1||R.right>innerWidth+1||R.top<-1||R.bottom>innerHeight+1;o.heads=[...P.querySelectorAll(".th363 span")].map(x=>x.textContent);o.rows=P.querySelectorAll(".gr363").length;o.kids=P.querySelectorAll(".kd363").length;o.bars=P.querySelectorAll(".ba363 button").length;o.p=P.querySelector(".t3363 b").textContent;o.t=(P.querySelector(".rw363.tot")||{}).textContent;return o;});
r=await see();T(!r.out&&!r.cut.length&&r.heads.join()==="SOURCE,IN,COSTS,PROFIT,PART,TREND,GROWTH"&&r.rows>=1&&r.kids>5&&r.bars===18&&r.t.includes(r.p),"opened from the holding: titles over the columns, the biggest source open, nothing cut, the total is the profit");
await p.selectOption('#modal [data-p363]',"1");await wait(400);r=await p.evaluate(()=>({p:document.querySelector("#modal .t3363 b").textContent,q:money(hs350("snr")[0]),n:document.querySelectorAll("#modal .ba363 .on").length}));T(r.p===r.q&&r.n===1,"last month is the number of the board");
await p.click('#modal .ba363 button:nth-child(16)');await wait(400);r=await p.evaluate(()=>[document.querySelector("#modal [data-p363]").value,U363.p,mk36(Math.floor(G.t))]);T(r[0]===r[1]&&r[1]==="m"+(r[2]-2),"a bar opens its month");
await p.selectOption('#modal [data-h363]',"all");await wait(400);await p.selectOption('#modal [data-p363]',"12");await wait(400);await shot("ledger_all");r=await see();const all=r;T(!r.out&&!r.cut.length&&r.rows>=2&&r.heads[0]==="HOLDING","all holdings together");
await p.click('#modal .gr363:not(.on) [data-o363]');await wait(300);r=await p.evaluate(()=>[U363.o,document.querySelectorAll("#modal .kd363").length]);T(r[1]>0,"a line opens its parts");
r=await p.evaluate(()=>{off();manage("fin","The Books");return !!document.querySelector('[data-led363="all"]');});T(r,"The Books have the way to it");

console.log("5 · Old saves, three years");
r=await p.evaluate(()=>{const o={},s=JSON.parse(JSON.stringify(G));delete s.v363;s.v349.h={snr:[70000,60000,50000],vch:[8000,7000]};s.v349.b={club:[40000,30000,20000],silk:[35000,35000,35000]};s.v288.log=[[Math.floor(G.t),900000,400000]];const g=G;G=upgrade(s);const V=v363Fix(),k=mk36(Math.floor(G.t))-1;o.p=V.m.snr[k].p;o.l=V.m.snr[k].L;o.h=G.v349.h.snr[0];o.n=Object.keys(V.m.snr).length;G=g;const M=v363Fix().m.snr,k0=mk36(Math.floor(G.t));for(let i=60;i>5;i--)M[k0-i]={p:1,L:{club:[1,0]},X:{}};rec363("snr","club",1,0);delete M[k0+1];o.keep=Object.keys(M).length;row363("snr",k0+1);o.keep2=Object.keys(M).length;delete M[k0+1];o.big=JSON.stringify(v363Fix()).length;return o;});
T(r.p===570000&&r.h===570000&&r.l["mus|old"][0]===900000&&r.l.club[0]===40000&&r.n===3&&r.keep2<=36,"an old save starts with its own history, the label in it; 36 months are kept");
T(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));
console.log(bad?`FAIL ${bad}`:"ALL OK",ok+"/"+(ok+bad));await b.close();process.exit(bad?1:0);})().catch(e=>{console.error(e);process.exit(1);});
