// v347 (Session 128): the money of the holdings. One co-founder with 9%, 5% a branch with a Head of Board, the rest Luis; a real founding price that comes back clean in twelve months;
// a pot a holding, building from the pot, 10% to a sister once a quarter, a payout by the shares; Luis's secret accounts and bringing money home; HOLDINGS in the bar, Who has what.
// Run: node v347.js   (SHOT=<folder> saves pictures, GGF=<file> tests another copy, H=<height>)
const {chromium}=require('playwright');const path=require('path');
let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,1400));}};
const URL='file://'+(process.env.GGF||path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));
(async()=>{const b=await chromium.launch(),errs=[];
const open=async st=>{const ctx=await b.newContext({viewport:{width:2515,height:+(process.env.H||1331)}});await ctx.addInitScript(s=>{try{localStorage.setItem("gg-in321","0");localStorage.setItem("gg-nw344","0");}catch(e){}if(s&&!sessionStorage.getItem("m")){localStorage.setItem(s[0],s[1]);sessionStorage.setItem("m","1");}},st);
	const p=await ctx.newPage();p.setDefaultTimeout(25000);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'&&/^v3\d\d\w? /.test(m.text()))errs.push(m.text());});await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V347!=='undefined',null,{timeout:60000});
	await p.evaluate(()=>{showDinner33=brief64=paper=storyShow=storyDaily=show245=function(){};window.off=()=>{STK32.length=0;document.querySelector("#modal").classList.remove("on");["rc112","wh108"].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});};
		window.fit=()=>{const P=document.querySelector("#modal > .pop"),R=P.getBoundingClientRect(),o=[];if(R.left<-1||R.top<-1||R.right>innerWidth+1||R.bottom>innerHeight+1)o.push("outside the screen");const bd=P.querySelector(".bd62"),B=bd.getBoundingClientRect();bd.querySelectorAll("button,td,select,img,.bx347").forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.right>B.right+1||q.left<B.left-1))o.push("out: "+(e.className||e.tagName)+" "+e.textContent.slice(0,30));});if(bd.scrollWidth>bd.clientWidth+3)o.push("wide");return o;};
		window.all=()=>Math.round(clean()+G.dirty+pots347()+G.v36.luis+G.v347.mv.reduce((s,m)=>s+m.net,0));window.even=()=>G.v36.luis===Object.values(G.v347.sec).reduce((s,v)=>s+v,0);
		window.first=()=>{let d=Math.floor(G.t);do{d++;}while(dateOf(d).d!==1);G.t=d;dayTick(d);off();return d;};});return p;};
const shot=async(p,n)=>{if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+"/"+n+".png"});};
let p=await open();
console.log("1. The owners");
r=await p.evaluate(()=>{off();G=newState("GG-V347");start();off();G.v321b=Object.assign(G.v321b||{},{on:0,own:0});sign247();off();return {g:gate321b(),f:hd35("vch").f,on:on347("vch"),ch:chair321b("vch"),pots:pots347(),fd:Object.keys(v347Fix().fd).length,two:H35.map(h=>hd35(h.id).f.length)};});
T(r.g&&!r.on&&/Nonna|Lupa/.test(r.ch)&&r.pots===0&&!r.fd,"a new game: Nonna holds the three shops, no pot, nothing owed");
T(r.f.length===1&&/Paolo/.test(r.f[0])&&r.two.every(n=>n===1),"every holding has one co-founder's seat; Paolo keeps his in Cultural Holdings");
r=await p.evaluate(()=>{const n=document.querySelector("#info47 .stat.pots347"),e=document.querySelector("#info47 .stat.clean");return {t:n&&n.textContent,after:!!n&&e.nextElementSibling===n};});
T(r.after&&/Holdings/.test(r.t),"HOLDINGS stands in the bar after Clean");
r=await p.evaluate(()=>{G.t+=1;dayTick(Math.floor(G.t));off();G.v321b={on:0,own:0};G.cash=G.dirty=G.bank=9e6;sit321b();off();const z=signed35;signed35=()=>true;const C=cand35();window.C=C;let i=0;H35.forEach(H=>H.specs.forEach(s=>{if(s!=="proj")appoint35(s,"head",C[i++%C.length]);}));H35.forEach((H,k)=>{if(H.id!=="vch")founder35(H.id,0,C[k]);});signed35=z;return H35.map(H=>[H.id,own347(H.id).luis,own347(H.id).co,own347(H.id).heads]);});
T(JSON.stringify(r.map(x=>x[1]))===JSON.stringify([71,76,71,71,86,71])&&r.every(x=>x[1]+x[2]+x[3]===100&&x[2]===9),"with every seat filled Luis holds 71 · 76 · 71 · 71 · 86 · 71, the co-founder 9, the heads at most 20 (v349)");
r=await p.evaluate(()=>{const h=br35("piz").head,c=br35("cuts").head;appoint35("piz","head","");appoint35("cuts","head","");const a=own347("vch").luis;appoint35("piz","head",h);appoint35("cuts","head",c);return [a,own347("vch").luis];});
T(r[0]===76&&r[1]===71,"an empty seat is Luis's again");

console.log("2. Founding, with a real click");
for(const [h,sh,P] of [["snr",0,150000],["dmi",.5,300000],["vcn",1,200000]]){
	await p.evaluate(([h])=>{off();G.cash=0;G.bank=9e6;G.dirty=9e6;if(h==="snr")v287Fix().fg=["hip"];trust35(h);},[h]);await p.click("#modal #sg35");await p.waitForSelector("#deal72 .dc72");
	r=await p.evaluate(([sh])=>{const s=S300;if(!s)return null;const rg=document.querySelector("#deal72 input[type=range]");if(rg){rg.value=Math.round(sh*(+rg.max||100));rg.dispatchEvent(new Event("input",{bubbles:true}));}const D=[G.dirty,clean()];window.D0=D;return {t:document.querySelector("#deal72").textContent.slice(0,400),mx:rg&&rg.max};},[sh]);if(h==="snr")await shot(p,"347_sheet");const t=r;
	await p.click("#deal72 .dc72");r=await p.evaluate(h=>({s:signed35(h),dd:Math.round(D0[0]-G.dirty),dc:Math.round(D0[1]-clean()),fd:G.v347.fd[h],own:own347(h).luis,put:put347(h)}),h);r.t=t;
	T(r.s&&r.dd+r.dc===P&&Math.abs(r.dd-P*sh)<=P*.011&&r.fd.p===P&&r.put===P*.09,`${h}: ${P} leaves, ${Math.round(sh*100)}% of it dirty; the co-founder is bought in for 9%`);}
r=await p.evaluate(()=>{off();const c=cand35();founder35("sva",0,c[3]);sign35("sva");return {s:signed35("sva"),fd:G.v347.fd.sva};});T(r.s&&r.fd.p===250000,"Sangue Verde: 250,000");

console.log("3. The pots, month by month");
await p.evaluate(()=>{["pace","hotel","piz","silk","sound","talent","club","linea","linea"].forEach(s=>{const P=places35(sp287(s)).filter(x=>!(G.own||[]).some(o=>o.dist===x.id&&o.spec===s));const n=G.own.length;if(P[0])buyBuilding(s,P[0].id);if(G.own[n])G.own[n].ready=0;});off();});
r=await p.evaluate(()=>{first();const E=G.v36.led[G.v36.led.length-1],b=pots347();return {pot:G.v347.pot,q:G.v347.qu,ev:even(),l:G.v36.luis,fd:G.v347.fd,none:pot347("vat"),b};});
T(r.pot.vch>0&&r.pot.snr>0&&!r.none&&r.q.vch.i.hotel>0&&r.ev,"after the first month the profit of the branches stands in the pots, nothing where nothing is founded");
T(r.fd.snr.a===11375&&r.l>=11375,"the first of twelve parts is on Luis's secret account, clean");
r=await p.evaluate(()=>{const a0=pots347(),p0=JSON.stringify(G.v347.qu),d=G.dirty;const T0=all();G.dirty-=100000;G.bank+=93000;const o=[pots347()===a0,JSON.stringify(G.v347.qu)===p0];G.dirty+=100000;G.bank-=93000;return {o,t:T0===all()};});T(r.o.every(Boolean),"washed money changes no pot and no profit");
r=await p.evaluate(()=>{const o=[];for(let i=0;i<11;i++){first();o.push([G.v347.fd.snr.a,G.v347.fd.snr.c,even()]);}const m=G.v347.fd;return {o,fd:m,l:G.v36.luis};});
T(r.fd.snr.a+r.fd.snr.c===150000&&r.fd.snr.z&&r.o.every(x=>x[2]),"twelve good months: exactly the 150,000 is back, and the accounts always add up");
T(!r.fd.sva.z&&r.fd.sva.a===0&&r.fd.vcn.a===0,"an empty pot pays nothing back; it goes on until the price is there");
r=await p.evaluate(()=>{const V=G.v347;V.pot.sva=30000;const l=G.v36.luis;const F=V.fd.sva,a=F.a;month347(Math.floor(G.t));const x=F.a-a;V.pot.sva=1e6;month347(Math.floor(G.t));return {x,a:F.a,c:F.c,p:pot347("sva"),m:mon347};});
T(r.x===30000&&r.a===227500,"a small pot pays what is there, the rest moves on and is caught up");

console.log("4. Money leaves the pot three ways");
r=await p.evaluate(()=>{const V=G.v347,t=all(),pt=pot347("vch");V.pot.vch=1000000;const t1=all(),l=G.v36.luis,P=parts347("vch",400000),a=payout347("vch",400000);return {a,pot:pot347("vch"),l:G.v36.luis-l,P,d:t1-all(),ev:even()};});
T(r.a===400000&&r.pot===600000&&r.l===4000*r.P.O.luis&&r.d===400000-r.l&&r.ev&&r.P.hs.length>=3&&r.P.luis+r.P.co+r.P.heads===400000,"a payout of 400,000 by the shares: Luis, Paolo and the heads");
r=await p.evaluate(()=>{const t=all(),q=q347("vch"),qs=q347("snr").p;q.p=500000;const a=send347("vch","snr"),b2=send347("vch","snr");return {a,b2,t:t-all(),qs:q347("snr").p===qs,p:pot347("vch")};});
T(r.a===50000&&r.b2===0&&r.t===0&&r.qs&&r.p===550000,"10% of the quarter's profit goes to a sister, once a quarter, and is no profit there");
await p.evaluate(()=>{off();G.cash=0;G.bank=4e6;G.dirty=4e6;G.v347.pot.vch=300000;const S=sp287("pace");buy35("pace");});await p.click("#modal #bxG");await p.waitForSelector("#deal72 .pp347");
r=await p.evaluate(()=>({on:document.querySelector(".pp347").classList.contains("on"),t:document.querySelector("#deal72 .dc72").textContent,c:document.querySelector("#modal #bxG").textContent}));await shot(p,"347_pot_sheet");
const N=s=>+(String(s).match(/\$([\d,]+)/)||[0,"0"])[1].replace(/,/g,"");
const rest=N(r.t);await p.evaluate(()=>{window.K=[clean()+G.dirty,G.own.length];});await p.click("#deal72 .pp347");const full=await p.evaluate(()=>document.querySelector("#deal72 .dc72").textContent);await p.click("#deal72 .pp347");await p.click("#deal72 .dc72");
r=await p.evaluate(()=>({pot:pot347("vch"),paid:Math.round(K[0]-clean()-G.dirty),n:G.own.length-K[1],o:q347("vch").o,sp:G.v347.sp.vch}));r.rest=rest;r.full=full;
T(r.n===1&&r.pot===0&&r.paid===rest&&N(full)===rest+300000,"FROM THE POT: the pot pays its part, La Cattedrale the rest; a click puts it off and on");
T(r.sp&&r.sp.length===1&&r.sp[0][1]<=r.paid&&r.sp[0][1]>0,"the clean part La Cattedrale added is noted as sponsoring");
await p.evaluate(()=>{off();G.v347.pot.vch=5e6;buy35("pace");});await p.click("#modal #bxG");await p.waitForSelector("#deal72 .pp347");await shot(p,"347_pot_all");r=await p.evaluate(()=>{window.K=[clean(),G.dirty,G.own.length];return document.querySelector("#deal72").textContent.slice(0,300);});await p.click("#deal72 .dc72");
r=await p.evaluate(()=>({c:clean()-K[0],d:G.dirty-K[1],n:G.own.length-K[2],p:5e6-pot347("vch"),ok:!!document.querySelector("#deal72")}));T(r.n===1&&Math.abs(r.c)<1&&r.d===0&&r.p>1000,"a full pot pays it all; not a dollar of La Cattedrale moves");

console.log("5. Luis's secret accounts");
r=await p.evaluate(()=>{off();const V=G.v347;return {a:Object.keys(V.ac),to:V.to,k:openCost190()};});T(r.a.length===1&&r.a[0]==="Switzerland","the first account opened by itself");
await p.evaluate(()=>new347());await p.click('#modal [data-ac347="Monaco"]');await p.waitForSelector("#deal72 .dc72");await p.evaluate(()=>{window.K=clean()+G.dirty;});await p.click("#deal72 .dc72");
r=await p.evaluate(()=>({a:Object.keys(G.v347.ac),paid:Math.round(K-clean()-G.dirty),k:openCost190(),big:V347.bank.length}));T(r.a.includes("Monaco")&&[20000,40000].includes(r.paid)&&r.big===7,"a second account opens through the lawyer, with a real click, at his price");
r=await p.evaluate(()=>{off();const V=G.v347;V.to="*";const s=Object.assign({},V.sec);luis347(1001,"x");const d=Object.keys(V.sec).map(k=>V.sec[k]-(s[k]||0));V.to="Monaco";luis347(500,"x");return {d,m:V.sec.Monaco,ev:even()};});T(r.ev&&r.d.reduce((a,b)=>a+b,0)===1001&&r.d.length===2&&r.m===r.d[1]+500||r.m===r.d[0]+500,"new money goes to one bank, or spread over all");
r=await p.evaluate(()=>{G.v36.luis+=500000;v347Fix();const a=G.v347.sec.Switzerland;window.K=[all(),clean(),a];bring347("Switzerland");return {a,f:fit()};});await p.waitForTimeout(400);await shot(p,"347_bring");T(!r.f.length,"BRING HOME fits");
await p.evaluate(()=>{const e=document.querySelector("[data-ha347]");e.value=100000;e.dispatchEvent(new Event("input",{bubbles:true}));});r=await p.evaluate(()=>[document.querySelector("#ha347").textContent,HM347.a]);await p.click("#hg347");
r=await p.evaluate(()=>{const a=HM347,V=G.v347,m=V.mv[0],o={m,n:V.mv.length,c:clean()-K[1],ev:even(),lost:K[0]-all()};const g0=clean();for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));}off();o.after=V.mv.length;o.log=/came home clean/.test(JSON.stringify(G.log));return o;});
T(r.n===1&&r.c===0&&r.ev&&r.lost===Math.round(r.m.amt*.02)&&r.after===0&&r.log,"it leaves the account at once, the bank keeps 2%, and after three days it lands clean");
r=await p.evaluate(()=>{const a=G.v36.luis,c=clean();G.v36.pct=G.v36.pct;const x=xfer36("l2h",1000);const y=xfer36("h2l",2000);return {x,ev:even(),d:G.v36.luis-a,mv:G.v347.mv.length};});T(r.ev&&r.d===1000&&r.mv===1,"a draw in The Books and money home use the same accounts");

console.log("6. The Books add up");
r=await p.evaluate(()=>{const o=[];for(let i=0;i<3;i++)first();const E=G.v36.led[G.v36.led.length-1],A=acc36(E);["catt","hold","luis","pots"].forEach(a=>{const s=k=>A[a][k].reduce((t,x)=>t+x[1],0);o.push([a,Math.round((E.s[a]||0)+s("i")-s("o")-(E.e[a]||0)),(A[a].i.concat(A[a].o).find(x=>/Not itemised/.test(x[0]))||[0,0])[1]]);});const W=whole281(E);return {o,W,net:W.net,real:["catt","hold","luis","pots"].reduce((t,a)=>t+(E.e[a]||0)-(E.s[a]||0),0)};});
T(r.o.length===4&&r.o.every(x=>Math.abs(x[1])<=1)&&r.o[2][2]===0&&r.o[3][2]===0,"four accounts, each from its start to its end, nothing unexplained at the pots and at Luis's");T(Math.abs(r.net-r.real-(r.W.ln||0))<=2,"the whole month: in minus out is what everything grew");

console.log("7. The windows");
const W=[["hold",()=>holding35("vch")],["hold_big",()=>holding35("dmi")],["hold_new",()=>holding35("vat")],["pots",()=>{G.v347.pick.vch="snr";pot347w("vch");}],["who",()=>who347()],["heads",()=>heads347("vch")],["accounts",()=>new347()],["lines",()=>lines347("Switzerland")]];
for(const [n,f] of W){await p.evaluate(()=>off());await p.evaluate(f);await p.waitForTimeout(700);r=await p.evaluate(()=>({f:fit(),e:/undefined|NaN|\[object/.test(document.querySelector("#modal").textContent)}));await shot(p,"347_"+n);T(!r.f.length&&!r.e,n+": everything inside the window");}
await p.evaluate(()=>{off();renderTop();});await p.click("#info47 .stat.pots347");await p.waitForTimeout(400);r=await p.evaluate(()=>document.querySelector("#modal.on .pop")&&document.querySelector("#modal.on .pop").textContent.slice(0,200));T(/Who has what/.test(r||""),"a click on HOLDINGS opens Who has what");
await p.click('#modal [data-pot347="snr"]');await p.waitForTimeout(300);r=await p.evaluate(()=>document.querySelector("#modal .pop").dataset.who32);T(r==="pot347:snr","a click on a pot opens it");
await p.evaluate(()=>{off();G.v347.pot.snr=80000;pot347w("snr");window.K=G.v36.luis;});await p.waitForTimeout(300);await p.click("#modal [data-out347]");r=await p.evaluate(()=>({p:pot347("snr"),l:G.v36.luis-K,o:own347("snr").luis}));T(r.p===40000&&r.l===Math.round(40000*r.o/100),"PAY OUT with a real click, half the pot");
await p.evaluate(()=>{off();holding35("vch");});await p.waitForTimeout(300);await p.click("#modal [data-cof347]");await p.waitForTimeout(500);r=await p.evaluate(()=>({t:document.querySelector("#modal .pop").textContent.slice(0,300),n:document.querySelectorAll("#modal .pop button").length}));await shot(p,"347_choose");T(/Co-founder/.test(r.t)&&r.n>5,"the co-founder is chosen in the same picker as every seat");
await p.evaluate(()=>{off();manage("fin","Banks Abroad");});await p.waitForTimeout(700);r=await p.evaluate(()=>{const e=document.querySelector(".sc347");return e&&e.textContent;});await shot(p,"347_banks");T(/secret accounts/.test(r||"")&&/Monaco/.test(r),"the accounts stand on top of Banks Abroad");
await p.evaluate(()=>{manage("fin","The Books");});await p.waitForTimeout(700);await shot(p,"347_books");await p.evaluate(()=>manage("ops","Holdings"));await p.waitForTimeout(700);await shot(p,"347_page");
r=await p.evaluate(()=>({ipo:typeof ipo20,b:!!document.querySelector("#ipo20"),ev:typeof EV255_S==="string"?/A shareholder asks/.test(EV255_S):false}));T(r.ipo==="undefined"&&!r.b&&!r.ev,"ring the bell and the shareholder's question are gone");

console.log("8. An old save");
const sv=await p.evaluate(()=>{off();const s=JSON.parse(JSON.stringify(G));delete s.v347;delete s.v36.cur.p0;const c=cand35();s.v35.hd.snr.f=[c[0],c[1]];s.v35.hd.vch.f=[NONNA22,PAOLO22];s.v35.hd.dmi={f:[c[2],c[3]],sign:null};s.v36.luis=777777;s.v36.led=s.v36.led.map(E=>{const F=Object.assign({},E);F.s={catt:E.s.catt,hold:E.s.hold,luis:E.s.luis};F.e={catt:E.e.catt,hold:E.e.hold,luis:E.e.luis};delete F.ax;return F;});window.K=0;return {s,a:c[0]};});
r=await p.evaluate(({s,a})=>{G=upgrade(s);const m0=clean()+G.dirty;v347Fix();const o={f:hd35("snr").f,v:hd35("vch").f,d:hd35("dmi").f,paid:Math.round(m0-clean()-G.dirty),sec:G.v347.sec,ev:even(),pots:pots347(),al:G.alerts.some(x=>/One co-founder/.test(x.title))};renderAll();manage("fin","The Books");first();o.after=pots347();return o;},sv);
T(r.f.length===1&&r.f[0]===sv.a&&r.v.length===1&&/Paolo/.test(r.v[0])&&r.d.length===1&&r.paid===13500&&r.al,"the first co-founder stays, the second is bought out for 13,500 and thanked; Paolo stays, Nonna needs nothing");
T(r.sec.Switzerland===777777&&r.ev&&r.pots===0&&r.after>0,"Luis's money goes into his first account; the pots start empty and fill from the next month");
console.log("9. No errors");r=errs;T(!errs.length,"no page errors, no warnings");
console.log(`v347: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})().catch(e=>{console.error(e);console.log(`v347: ${ok} passed, ${bad+1} failed`);process.exit(1);});
