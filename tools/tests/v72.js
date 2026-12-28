/* v72: the deal sheet (buy, rent, hire, envelope, standing order — only on a real click), rank meters and the live standing in the
   organisation file, Rankings with a size ladder and sort chips, the wax seal, reduced motion, nothing scrolls. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e6;G.dirty+=2e6;});
await p.addStyleTag({content:'#fx112{display:none!important}'});/* v297: the receipt of the opening choice waits under the mouse: not part of this test */
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const sheet=()=>p.evaluate(()=>{const f=$("#deal72");if(!f||!f.classList.contains("on"))return null;const B=f.querySelector(".ds72").getBoundingClientRect();return {kick:f.querySelector(".dk72").textContent,title:f.querySelector("h3").textContent,pay:f.querySelector(".dt72 b").textContent,tiles:f.querySelectorAll(".dg72>div").length,btn:f.querySelector(".dc72").textContent,dis:f.querySelector(".dc72").disabled,inside:B.top>=0&&B.bottom<=innerHeight&&B.left>=0&&B.right<=innerWidth};});

/* rent: a real click opens the sheet, nothing is paid yet */
await p.evaluate(()=>{const S=SPECS.find(s=>s.k==="safe");buy35(S.id);});await p.waitForTimeout(150);
r=await p.evaluate(()=>({own:G.own.length,money:Math.round(clean()+G.dirty)}));const own0=r.own,m0=r.money;
await p.click("#rn45");r=await sheet();const st=await p.evaluate(()=>({own:G.own.length,money:Math.round(clean()+G.dirty)}));
ok(r&&r.kick==="RENT"&&r.tiles===3&&r.inside&&/RENT/.test(r.btn),"a click on RENT opens the deal sheet "+JSON.stringify(r));ok(st.own===own0&&st.money===m0,"nothing is paid before the confirm");
await p.screenshot({path:'shots/v72_deal_rent.png'});
await p.keyboard.press("Escape");r=await p.evaluate(()=>({on:$("#deal72").classList.contains("on"),own:G.own.length,pop:!!$("#modal .by35")&&$("#modal").classList.contains("on")}));
ok(!r.on&&r.own===own0&&r.pop,"Esc closes only the sheet: nothing bought, the buy window still there");
await p.click("#rn45");await p.click("#deal72 .dc72");await p.waitForTimeout(100);
r=await p.evaluate(()=>{const o=G.own[G.own.length-1];return {own:G.own.length,rented:!!(o&&o.rented),dep:o&&o.dep45,money:Math.round(clean()+G.dirty),seal:!!$("#fx68 .sl72"),on:$("#deal72").classList.contains("on")};});
ok(r.own===own0+1&&r.rented&&!r.on,"CONFIRM rents it through the old button");ok(m0-r.money===r.dep,"exactly the deposit on the sheet left the purse ("+r.dep+")");ok(r.seal,"a wax seal is pressed");
/* buy */
await p.evaluate(()=>{$("#modal").classList.remove("on");const S=SPECS.find(s=>s.k==="trap");buy35(S.id);});await p.waitForTimeout(150);
const n1=await p.evaluate(()=>G.own.length);await p.click("#bxG");r=await sheet();ok(r&&r.kick==="BUY"&&/BUY/.test(r.btn)&&/\$/.test(r.pay),"BUY shows the price on the sheet and on the button ("+(r&&r.btn)+")");
await p.click("#deal72 .dc72");await p.waitForTimeout(100);r=await p.evaluate(()=>G.own.length);ok(r===n1+1,"confirmed: bought");
/* a script calling the function is not asked */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const n=G.own.length,S=SPECS.find(s=>s.k==="safe"),P=places35(S)[0];buyNow35(S.id,P.id,{});const b=document.createElement("button");b.id="bxGx";return {n:G.own.length-n,on:$("#deal72").classList.contains("on")};});
ok(r.n===1&&!r.on,"functions called by the game itself are never held up");
/* hire */
await p.evaluate(()=>{manage("crew","Recruit");});await p.waitForTimeout(200);
r=await p.evaluate(()=>{const v=$("#v-crew");const b=[...v.querySelectorAll("[data-hire]")].find(x=>x.offsetHeight>0&&!x.classList.contains("r"));if(!b)return null;b.id="hireT";return {id:b.dataset.hire,crew:G.crew.length};});
if(r){const c0=r.crew;await p.click("#hireT");r=await sheet();ok(r&&r.kick==="HIRE"&&r.tiles===3,"HIRE opens the sheet with the fee, the wage and the loyalty ("+(r&&r.title)+")");await p.screenshot({path:'shots/v72_deal_hire.png'});await p.click("#deal72 .dc72");await p.waitForTimeout(100);r=await p.evaluate(()=>G.crew.length);ok(r===c0+1,"confirmed: hired");}else ok(false,"no hire button found on Recruit");
/* a standing order */
await p.evaluate(()=>{for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");const f=G.v36.off.find(o=>o.side==="buy")||G.v36.off[0];sheet36(f.id);});await p.waitForTimeout(150);
const o0=await p.evaluate(()=>G.v36.ord.length);await p.click("#ac36");r=await sheet();ok(r&&/STANDING ORDER/.test(r.kick)&&/SHAKE/.test(r.btn),"a Deal Book offer opens the sheet ("+(r&&r.title)+")");
await p.click("#deal72 .dc72");await p.waitForTimeout(100);r=await p.evaluate(()=>G.v36.ord.length);ok(r===o0+1,"confirmed: the order stands");
/* not enough money */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const sv=[G.cash,G.dirty,G.bank];G.cash=0;G.dirty=0;G.bank=0;const f=deal72({ic:"🏛️",kick:"BUY",title:"Test",who:"",lines:[["Price",5000]],pay:5000,tiles:[],ok:"BUY"},null);const d=f.querySelector(".dc72").disabled,t=f.querySelector(".dc72").textContent;dealClose72();[G.cash,G.dirty,G.bank]=sv;return {d,t};});
ok(r.d&&/short$/.test(r.t)/* v282: the button says what is missing */,"without the money the gold button is closed and says so");

/* rank meters + the organisation file */
r=await p.evaluate(async()=>{const h=meter72("Test",2,9,.6,.4,"60 power","#c33");const d=document.createElement("div");d.innerHTML=h;const pw=laPower(),top=pw.slice().sort((a,b)=>b.p-a.p)[0].f;org34(top);await new Promise(r=>setTimeout(r,150));const L=$("#modal .ls72"),P=$("#modal .pop");
	const out={m:!!d.querySelector(".mt72 .mb72 i")&&/#2/.test(d.textContent)&&/of 9/.test(d.textContent),ls:!!L,n:L?L.querySelectorAll(".mt72").length:0,first:L?L.querySelector(".mr72").textContent:"",fit:P.getBoundingClientRect().bottom<=innerHeight&&P.scrollWidth<=P.clientWidth+1};$("#modal").classList.remove("on");return out;});
ok(r.m,"a rank meter says #2 of 9 with its bar");ok(r.ls&&r.n===3&&/^#1 of/.test(r.first)&&r.fit,"the organisation file shows the live standing: three meters, the strongest gang is "+r.first);
await p.evaluate(async()=>{org34(laPower()[1].f);});await p.waitForTimeout(200);await p.screenshot({path:'shots/v72_standing.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* Rankings */
/* v82: the ladder page became the three rankings — cards with a power bar; this is the Street Gang Rankings for Los Angeles */
r=await p.evaluate(async()=>{G.ui.rk82={gang:"la"};manage("under","Rankings");let v=$("#v-under");const R=rows82("gang","la");const o={ld:v.querySelectorAll(".rc82 .pb82").length,n:R.length,us:v.querySelectorAll(".rc82.us").length,so:v.querySelectorAll("[data-rs82]").length,fit:v.scrollHeight-v.clientHeight<=2};
	const cards=()=>[...$("#v-under").querySelectorAll(".rc82:not(.us)")].map(e=>{const b=e.querySelector("[data-o34],[data-cw82]");return [b.dataset.o34||b.dataset.cw82,e.querySelector(".rk82").textContent];});const row=id=>R.find(x=>!x.us&&x.o.id===id),rel=id=>{const x=row(id);return x.rel==null?-999:x.rel;};
	const a=cards();v.querySelector('[data-rs82="r"]').click();await new Promise(r=>setTimeout(r,80));const c=cards();o.sorted=c.length>=2&&c.every((f,i)=>!i||rel(c[i-1][0])>=rel(f[0]));o.changed=a.join()!==c.join();
	o.rankKept=c.every(([id,t])=>(t.match(/^#\d+/)||[""])[0]==="#"+row(id).rank); /* v200: the card may add ▲ ▼ after the rank */o.fit2=$("#v-under").scrollHeight-$("#v-under").clientHeight<=2;
	$("#v-under").querySelector('[data-rs82="p"]').click();return o;});
ok(r.ld===r.n&&r.us===1,"Rankings: a card with its power bar for every gang and Bone 17 ("+r.ld+")");ok(r.so===4&&r.sorted&&r.changed,"sort chips: by relation puts the warmest first");ok(r.rankKept,"the # on a card stays its rank by power");ok(r.fit&&r.fit2,"the page still fits one view");
await p.screenshot({path:'shots/v72_rankings.png'});
r=await p.evaluate(()=>!!TUTOR["main|The deal sheet"]);ok(r,"the ⓘ text is there");
/* reduced motion */
const c2=await b.newContext({viewport:{width:2560,height:1440},reducedMotion:'reduce'});const p2=await c2.newPage();await p2.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p2.waitForFunction(()=>typeof G!=='undefined'&&G);await p2.waitForTimeout(400);
r=await p2.evaluate(()=>{$("#modal").classList.remove("on");pause();seal72();manage("under","Rankings");const h=$("#v-under .lc-header h2");return {seal:!!document.querySelector(".sl72"),an:h?getComputedStyle(h,"::after").animationName:"none"};});
ok(!r.seal&&r.an==="none","reduced motion: no seal, no moving ink");await c2.close();
ok(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));await b.close();})();
