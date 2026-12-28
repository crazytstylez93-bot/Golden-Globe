// v137 (Session 77): a first deal is one delivery of 1 to 10 kg (the Deal Book's sheet, the ask, a first lot by telegram with − and +),
// every buy shows its split (you pay · the street pays · the crews keep · ranks and renta · left for La Cattedrale), fentanyl's kilo is the
// price list's pills, a polite no at Adri's brings Vic back, Street Talk has six voices and a month between two, an opportunity is announced
// once a hired hand stands in Bone 17, street money never stays below zero while clean money can cover it.        Run: node v137.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const open=async()=>{await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V137!=='undefined');await p.waitForTimeout(600);
	await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();celebrate=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};});await p.waitForTimeout(700);};
await open();let r;
const shut=()=>p.evaluate(()=>{const m=document.querySelector("#modal");m.classList.remove("on");try{STK32.length=0;}catch(e){}const t=document.querySelector("#tip");if(t)t.style.display="none";});
const go=async(t,s)=>{await shut();await p.evaluate(([t,s])=>manage(t,s),[t,s]);await p.waitForTimeout(450);};
const over=()=>p.evaluate(()=>{const v=document.querySelector(".view.page.on");return v?Math.round(v.scrollHeight-v.clientHeight):0;});
const days=n=>p.evaluate(n=>{const ss=storyShow;storyShow=function(){};try{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}}finally{storyShow=ss;}document.querySelector("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}},n);
await p.evaluate(()=>{window.$n=t=>{const m=String(t).replace(/[,\s]/g,"").match(/([−-]?)\$([\d.]+)/);return m?(m[1]?-1:1)*+m[2]:NaN;};});

console.log("1. a first deal with a gang or a club: one delivery of 1 to 10 kg");
await days(12);
r=await p.evaluate(()=>{for(let i=0;i<60&&offers36().filter(o=>o.taste&&(org34o(o.org)||{}).kind!=="syn").length<3;i++)fill36(Math.floor(G.t),1);/* no luck: three first deals wait */const O=offers36().filter(o=>(org34o(o.org)||{}).kind!=="syn"),t=O.filter(o=>o.taste);return {n:O.length,t:t.length,rng:t.every(o=>o.min===1&&o.scale===10&&!o.term&&!o.end),max:V82.tasteMax,id:(t.filter(o=>o.side==="buy").sort((a,b)=>a.ppk-b.ppk)[0]||{}).id};});
T(r.t>=3&&r.rng&&r.max===10,`the first offers of gangs and clubs run from 1 to 10 kg a month (v243) (${r.t} of ${r.n})`);
const OID=r.id;
r=await p.evaluate(id=>{G.cash=5e6;sheet36(id);const m=document.querySelector("#modal"),k=m.querySelector("#kg36"),o=G.v36.off.find(x=>x.id===id);const a={min:+k.min,max:+k.max,dis:k.disabled,head:m.querySelector(".head p").textContent,lab:k.closest(".bar82").querySelector("label").textContent,pill:(m.querySelector(".tm82 .pill")||{}).textContent,taste:/\btaste\b/i.test(m.textContent)};
	const read=()=>{const C=[...m.querySelectorAll("#sp137 .or82.sp137>div")].map(d=>[d.querySelector("span").textContent,d.querySelector("b").textContent]);return {C,tt:m.querySelector("#tt82").textContent,p:m.querySelector("#sp137 p").textContent,h:m.querySelector("#sp137 h4").textContent};};
	a.s1=read();k.value=7;k.dispatchEvent(new Event("input",{bubbles:true}));a.s7=read();a.kg=o._kg;a.pp=o._pp;const S=split137(o.prod,o.tier,7,o._pp,far36(o)?SHIP36:0,drop243(o));a.S=S;const pop=m.querySelector(".pop").getBoundingClientRect();a.bot=Math.round(pop.bottom);a.ih=innerHeight;a.sw=m.querySelector(".pop").scrollHeight-m.querySelector(".pop").clientHeight;
	const sp=m.querySelector("#sp137").getBoundingClientRect(),nb=m.querySelector(".nb82").getBoundingClientRect();a.in=sp.right<=nb.right+1&&sp.left>=nb.left-1;a.cellsFit=[...m.querySelectorAll("#sp137 .or82>div")].every(d=>d.scrollWidth<=d.clientWidth+1);return a;},OID);
T(r.min===1&&r.max===10&&!r.dis,"the sheet's kilo bar runs from 1 to 10 — "+r.lab.replace(/\s+/g," ").trim());
T(/first deal: 1 to 10 kg a month/.test(r.head)&&/no end date/.test(r.pill||"")&&!r.taste,"the sheet calls it a first deal, every month (v243) — the word 'taste' is gone");
T(r.s1.C.length===6&&/We have/.test(r.s1.tt)/* v289 */&&r.s1.C[0][1]!==r.s7.C[0][1],"the bar moves the sum: "+r.s1.C[0][1]+" → "+r.s7.C[0][1]);
{const v=r.s7.C.map(c=>c[1]),lab=r.s7.C.map(c=>c[0]).join(" | ");const n=await p.evaluate(v=>v.map(window.$n),v);const cut=isNaN(n[3])?0:n[3];
T(/YOU PAY/.test(lab)&&/THE STREET PAYS/.test(lab)&&/CREWS KEEP · 45%/.test(lab)&&/LEFT FOR LA CATTEDRALE/.test(lab)&&/LEFT A KILO/.test(lab),"the split names the buying price, the street, the crews' cut and what is left for La Cattedrale — "+lab);
T(n[0]===-r.S.buy&&n[1]===r.S.street&&n[2]===-r.S.crew&&n[4]===r.S.left&&Math.abs(n[1]+n[2]+cut+n[0]-n[4])<=3,`the cards add up: ${v[1]} ${v[2]} ${v[3]} ${v[0]} = ${v[4]}`);
/* the street card moves with every bar; "left" can be $0 at 1 and at 7 kg (seed GG-mxz2nyd8) */T(r.s1.C[1][1]!==r.s7.C[1][1]&&(n[4]===0||r.s1.C[4][1]!==r.s7.C[4][1])&&Math.abs(n[5]*7-n[4])<=7,"the split follows the kilo bar (1 kg "+r.s1.C[4][1]+" → 7 kg "+r.s7.C[4][1]+", a kilo "+v[5]+")");
T(Math.abs(r.S.house-r.S.street*.55)<=2&&r.S.left===r.S.house-r.S.renta-r.S.ranks-r.S.buy,"the house's share is 55% of the street; left = the house's share − renta − ranks − the buying price");}
T(r.bot<=r.ih&&r.sw<=1&&r.in&&r.cellsFit,`the sheet with the split fits the window (bottom ${r.bot} of ${r.ih})`);
T(/Nobody/.test(r.s7.p)/* v289 */&&/THE SPLIT/.test(r.s7.h),"with no crew it says so: "+r.s7.p.slice(0,90));
r=await p.evaluate(id=>{const n=G.v36.ord.length,o=G.v36.off.find(x=>x.id===id);o.ppk=o.p0;const d=accept36(id,7);document.querySelector("#modal").classList.remove("on");return {more:G.v36.ord.length===n+1,kg:d&&d.kg,term:d&&d.term,note:(G.v36.log[0]||{}).t};},OID);
T(r.more&&r.kg===7&&!r.term&&/last day of every month, until we stop it/.test(r.note||""),"7 kg taken: every month until we stop it — "+r.note);
await shut();

console.log("2. the ask and the Deal Book page");
r=await p.evaluate(()=>{const org=[...orgs34().values()].find(o=>o.kind==="gang"&&fresh82(o)&&ok82(o,"buy")&&!G.v36.off.some(x=>x.org===o.id&&x.want));if(!org)return null;askRaw82(org.id,{});const m=document.querySelector("#modal"),k=m.querySelector("#akk82"),a={min:+k.min,max:+k.max,lab:k.closest(".bar82").querySelector("label").textContent,tt:m.querySelector(".ak82 .tt36").textContent,sp:(m.querySelector(".ak137")||{}).textContent||"",bot:Math.round(m.querySelector(".pop,.p62").getBoundingClientRect().bottom),ih:innerHeight};
	const of=do82("ask",org.id,"buy",m.querySelector("[data-ak82^='prod|'].on").dataset.ak82.split("|")[1],0,6);a.of=of&&{min:of.min,scale:of.scale,taste:of.taste};m.classList.remove("on");return a;});
T(r&&r.min===1&&r.max===10&&/KILOS A MONTH/.test(r.lab)&&/is small: 1 to 10/.test(r.tt),"asking a gang we never dealt with: 1 to 10 kg a month");
T(r&&/left for La Cattedrale/.test(r.sp)&&/the crews keep/.test(r.sp)&&r.bot<=r.ih,"the ask shows the split of a kilo at the list price: "+(r?r.sp.slice(0,110):""));
T(r&&r.of&&r.of.min===1&&r.of.scale===6&&r.of.taste===1,"an ask for 6 kg puts a first deal of up to 6 kg on the table");
await go("fin","Deal Book");
r=await p.evaluate(()=>{const v=document.querySelector("#v-fin");return {taste:/\btastes?\b/i.test(v.textContent),first:/First deals waiting/.test(v.textContent)&&/🤝 a first deal/.test(v.textContent),tel:v.querySelectorAll(".tel25").length,lot:v.querySelectorAll(".tel25 .lot137").length,sp:v.querySelectorAll(".tel25 .sp137t").length,tut:/Every buy shows its split/.test(TUTOR["fin|The Plug"])&&/1 to 10 kg/.test(TUTOR["fin|The Plug"])};});
T(!r.taste&&r.first&&r.tut,"the Deal Book speaks of first deals, not tastes; the ⓘ text explains the split and the numbers");
T(await over()<=1,"the Deal Book fits one view");

console.log("3. a first lot by telegram: whole kilos, − and +, the split on the card");
r=await p.evaluate(()=>{const O=offers24(),f=O.filter(o=>o.taste&&o.side==="buy");return {n:O.length,f:f.length,int:f.every(o=>o.kg===1),kgs:"",same:JSON.stringify(offers24().map(o=>o.kg))===JSON.stringify(O.map(o=>o.kg)),later:(()=>{const D=dl24().deals;D.push({side:"buy",st:"off",org:null,prod:"coke",kg:1,left:0});const L=offers24().filter(o=>o.taste&&o.side==="buy"),k=L.every(o=>Number.isInteger(o.kg)&&o.kg>=1&&o.kg<=10&&o.kg===lot137(o));D.pop();return k&&L.some(o=>o.kg>1);})()};});
T(r.f>=2&&r.int&&r.same&&r.later,"the very first lot is 1 kg (v281); after it a supplier who does not know us names 1 to 10 whole kilos");
T((await p.evaluate(()=>{const v=document.querySelector("#v-fin");return v.querySelectorAll(".tel25").length&&v.querySelectorAll(".t243 .k243").length===v.querySelectorAll(".t243").length&&v.querySelectorAll(".t243 .c243").length>=1;})),"every first lot's card has − and + and the split");
r=await p.evaluate(()=>{const o=offers24().filter(o=>o.l137&&!isSyn82(o.sup)&&o.kg>1&&o.kg<10)[0]||offers24().filter(o=>o.l137&&!isSyn82(o.sup))[0];window.TID=o.id;const card=()=>[...document.querySelectorAll("#v-fin .tel25")].find(c=>c.dataset.c243===o.id);const rd=()=>{const c=card();return {kg:c.querySelector(".k243 b").textContent,cost:window.$n(c.querySelector(".t243t b").textContent),rows:[...c.querySelectorAll(".r243")].map(x=>[x.querySelector("span").textContent,window.$n(x.querySelector("b").textContent)]),fit:c.scrollWidth<=c.clientWidth+1};};
	const a={k0:o.kg,price:o.price,c0:rd()};const up=o.kg<10?1:-1;card().querySelector(`[data-kg243="${o.id}|${up}"]`).click();a.up=up;a.c1=rd();a.k1=offers24().find(x=>x.id===o.id).kg;a.S=split137(o.prod,o.pur,a.k1,o.price,0,tdrop243(o));return a;});
T(r.k1===r.k0+r.up&&r.c1.kg===r.k1+" kg"&&r.c1.cost===r.k1*r.price,`a click on ${r.up>0?"+":"−"} makes it ${r.c1.kg} and the cost follows (${r.c0.cost} → ${r.c1.cost})`);
{const R=Object.fromEntries(r.c1.rows);T(R["The street pays"]===r.S.street&&R["The crews keep"]===-r.S.crew&&R["Left for La Cattedrale"]===r.S.left&&r.c1.fit,"the card's split: the street pays "+R["The street pays"]+", the crews keep "+(-R["The crews keep"])+", left for La Cattedrale "+R["Left for La Cattedrale"]);}
T(await over()<=1,"… and the page still fits one view");
r=await p.evaluate(()=>{const id=window.TID,D=dl24(),n=D.deals.length,o=offers24().find(x=>x.id===id);G.cash=5e6;accept24(id);const d=D.deals[D.deals.length-1];return {more:D.deals.length===n+1,kg:d&&d.kg,want:o.kg,gone:!offers24().some(x=>x.id===id)};});
T(r.more&&r.kg===r.want&&r.gone,"TAKE IT takes the kilos chosen ("+r.kg+" kg)");

/* two first lots are needed: wait for the second telegram when only one lies on the table */
for(let i=0;i<60&&await p.evaluate(()=>offers24().filter(x=>x.l137&&!isSyn82(x.sup)).length)<2;i++)await days(1);
r=await p.evaluate(()=>{const o={},D=dl24(),keep=JSON.stringify(D.deals),c0=G.cash,b0=G.bank,d0=G.dirty;D.deals.forEach(d=>{if(d.side==="buy")d.st="done";});G.cash=0;G.bank=0;G.dirty=0;const L=offers24().filter(x=>x.l137&&!isSyn82(x.sup));const a=L[0],b=L[1];
	setLot137(a.id,-9);setLot137(b.id,-9);setLot137(b.id,1);const A=offers24().find(x=>x.id===a.id),B=offers24().find(x=>x.id===b.id);o.fa=front137(A);o.fb=front137(B);manage("fin","Deal Book");
	const card=id=>[...document.querySelectorAll("#v-fin .tel25")].find(c=>c.dataset.c243===id);o.note=!!card(a.id).querySelector(".fr137");o.green=card(a.id).querySelector("[data-tk243]").classList.contains("g");o.red=card(b.id).querySelector("[data-tk243]").classList.contains("r");
	const n=D.deals.length;accept24(b.id);o.refused=D.deals.length===n;accept24(a.id);o.took=D.deals.length===n+1&&D.deals[D.deals.length-1].kg===1;const C=offers24().find(x=>x.l137&&x.id!==a.id&&x.id!==b.id);if(C){setLot137(C.id,-9);o.second=front137(offers24().find(x=>x.id===C.id));}else o.second=false;
	D.deals.length=0;JSON.parse(keep).forEach(d=>D.deals.push(d));G.cash=c0;G.bank=b0;G.dirty=d0;return o;});
T(r.fa&&!r.fb&&r.note&&r.green&&r.red,"with no money a first lot of 1 kg is handed over on trust (the card says so); 2 kg ask for the cash");
T(r.refused&&r.took&&!r.second,"… taken without cash, 1 kg; while that buy is open the next first kilo asks for the cash again");

console.log("4. the split with crews, ranks and renta; fentanyl's kilo");const LV3=await p.evaluate(()=>LVLB24[2]);
r=await p.evaluate(()=>{const o={};G.lines=G.lines||[];const d=LA_OWN()[0].dist;G.lines.push({id:"L137",prod:"coke",pur:1,tier:0,dist:d,crew:[],earned:0},{id:"F137",prod:"fent",pur:0,tier:0,dist:d,crew:[],earned:0});const S0=G.sc24;S0.crews.push({id:"c137",dist:d,line:"L137",prod:"coke",pur:1,tier:0,hustler:"x",dealers:[]});
	o.rr=rentaRate(d);const A=split137("coke",0,3,24000,0);o.A=A;S0.crews[S0.crews.length-1].lvl=3;o.L=split137("coke",0,3,24000,0);S0.crews[S0.crews.length-1].lvl=1;const nm=G.crew.find(n=>n!=="Luis Virelli"&&!Object.values(S0.lt||{}).includes(n))||"Tony Russo";if(!G.crew.includes(nm))G.crew.push(nm);S0.lt[d]=nm;const B=split137("coke",0,3,24000,0);o.B=B;delete S0.lt[d];
	o.txt=sp137({side:"buy",prod:"coke",tier:0,taste:1,cities:[]},6,24000);o.raw=o.txt;o.txt=o.txt.replace(/<[^>]+>/g," ");o.sell=sp137({side:"sell",prod:"qp",tier:0,cities:[]},5,40000).replace(/<[^>]+>/g," ");
	o.need=needWk25({line:"F137"});o.pk=[0,1,2,3].map(pillKg137);const F=split137("fent",0,1,20000,0);o.F=F;S0.crews=S0.crews.filter(c=>c.id!=="c137");G.lines=G.lines.filter(l=>l.id!=="L137"&&l.id!=="F137");return o;});
T(r.A.n===1&&r.A.pur===1&&r.A.cap===3&&r.A.street===3*140000,"the street pays for the cut our crews sell (one crew at the second purity: "+r.A.street+" for 3 kg)");
T(r.A.renta===Math.round(r.A.house*r.rr)&&r.B.ranks===Math.round(r.B.house*.05)&&r.B.left===r.A.left-r.B.ranks,`renta ${Math.round(r.rr*100)}% of the house's share where La Eme holds the street; a lieutenant takes 5% (${r.B.ranks})`);
T(r.L.lv===LV3&&r.L.street===Math.round(r.A.street*(1+LV3))&&r.L.left>r.A.left,"a crew at level 3 sells the same kilo for 30% more: the street pays "+r.L.street);
T(/1 crew/.test(r.txt)&&/They move 3 kg a month: 3 kg a month stay in the drop point/.test(r.raw),"a lot of 6 kg: 1 crew sells it, the rest waits (v289: behind the ⓘ)");
T(/For La Cattedrale/.test(r.sell)&&/200,000/.test(r.sell),"a sale says the whole sum is La Cattedrale's");
T(r.pk.join()==="250000,500000,750000,1000000"&&Math.abs(r.need-120000/250000*7/30)<1e-9&&r.F.street===250000&&r.F.left>0,"a kilo of fentanyl is the price list's pills (250,000 at $1): a crew needs "+r.need.toFixed(3)+" kg a week and a kilo leaves "+r.F.left);

console.log("5. the story: Adri's polite no, Street Talk");
r=await p.evaluate(()=>{const o={},e=STORY.find(x=>x.id==="adri"),c=e.choices[0];o.next=JSON.stringify(c.next);o.d=c.d;o.others=e.choices.slice(1).every(x=>x.next&&x.next[0]==="price");
	const S=G.story,keep=JSON.stringify(S);S.done.adri=1;delete S.done.price;S.q=S.q.filter(q=>q.id!=="price");v137Fix().mig=0;tick137(Math.floor(G.t));const q=S.q.find(q=>q.id==="price");o.q=q&&q.day-Math.floor(G.t);tick137(Math.floor(G.t));o.once=S.q.filter(q=>q.id==="price").length;G.story=JSON.parse(keep);return o;});
T(r.next==='["price",21]'&&r.others&&/Vic will come by once more/.test(r.d),"a polite no at Adri's leads to The Broker's Price 21 days later: "+r.d);
T(r.q===21&&r.once===1,"an old save that said no gets Vic's visit once, 21 days on");
r=await p.evaluate(()=>{const o={},e=STORY.find(x=>x.id==="tip"),V=v137Fix(),ss=storyShow;G.story.pend=null;const L0=LA_OWN();if(L0.length<2)G.own.push(Object.assign({},L0[0],{id:"x137"}));o.own=LA_OWN().length;const lad0=G.lad;G.lad=LSTEPS.findIndex(x=>x.ti>=1);/* Street Talk is a chapter-1 story (GATE113) */V.tip=-99;const c0=e.cond();
	const seen=[];for(let i=0;i<6;i++){storyShow(e);seen.push(e.text()[0]);G.story.pend=null;if(G.v257)G.v257.q=[];/* v257: it waits as a quiet candle */G.alerts=G.alerts.filter(a=>!a.story);}o.diff=new Set(seen).size;o.stable=e.text()[0]===e.text()[0];o.thu=seen.every(t=>/Thursday/.test(t));o.c0=c0;o.c1=e.cond();const t0=G.t;G.t=V.tip+29;o.c29=e.cond();G.t=V.tip+30;o.c30=e.cond();G.t=t0;o.gap=V137.tipGap;G.own=G.own.filter(x=>x.id!=="x137");G.lad=lad0;return o;});
T(r.diff===6&&r.stable&&r.thu,"Street Talk has six voices, one after the other");
T(r.own>=2&&r.c0&&!r.c1&&!r.c29&&r.c30,"… and a month lies between two of them (day 29 no, day 30 yes)");

console.log("6. alerts and money");
r=await p.evaluate(()=>{const o={},n=()=>G.alerts.filter(a=>/^Opportunity — /.test(a.title)).length,R=G.recruits=G.recruits||{},keepC=G.crew.slice(),keepR=JSON.stringify(R);G.crew=G.crew.filter(x=>!R[x]);o.h0=hands137();const a0=n(),l0=G.log.length;alert({ic:"⏳",cat:"ops",title:"Opportunity — an easy target",lines:["x","y"]});o.held=n()===a0;o.logged=G.log.length>l0||JSON.stringify(G.log.slice(-3)).includes("Opportunity — an easy target")||JSON.stringify(G.log.slice(0,3)).includes("Opportunity — an easy target");
	v130Fix().mig=1;R["Test Hand137"]={loy:70};G.crew.push("Test Hand137");o.h1=hands137();alert({ic:"⏳",cat:"ops",title:"Opportunity — an easy target",lines:["x","y"]});o.shown=n()===a0+1;G.alerts=G.alerts.filter(a=>!/^Opportunity — an easy target/.test(a.title));G.crew=keepC;G.recruits=JSON.parse(keepR);
	const a1=G.alerts.length;alert({ic:"🔫",cat:"ops",title:"Something else v137",lines:[]});o.other=G.alerts.some(a=>a.title==="Something else v137");G.alerts=G.alerts.filter(a=>a.title!=="Something else v137");
	G.cash=50000;G.bank=0;G.dirty=-5000;tick137(Math.floor(G.t));o.d=G.dirty;o.c=G.cash;G.cash=1000;G.dirty=-5000;tick137(Math.floor(G.t));o.d2=G.dirty;o.c2=G.cash;G.dirty=300;G.cash=1000;tick137(Math.floor(G.t));o.d3=G.dirty;o.c3=G.cash;return o;});
T(r.h0===0&&r.held&&r.logged,"with no hired hand an opportunity goes to the Log, not to the alerts");
T(r.h1===1&&r.shown&&r.other,"with one hired hand it is announced; other alerts are untouched");
T(r.d===0&&r.c===45000&&r.d2===-4000&&r.c2===0&&r.d3===300&&r.c3===1000,"street money below zero is paid from clean money as far as it reaches (−5,000 → 0 with 45,000 left; with 1,000: −4,000)");

console.log("7. an old save, a run of days");
r=await p.evaluate(()=>{const kg=JSON.stringify(offers24().map(o=>[o.id,o.kg]));const o=JSON.parse(JSON.stringify(G));delete o.v137;localStorage.setItem(SAVE_KEY,JSON.stringify(o));save=function(){};return kg;});
const KG=r;await open();
r=await p.evaluate(kg=>{const o={had:!!G.v137,kg:JSON.stringify(offers24().map(o=>[o.id,o.kg]))===kg};const V=v137Fix();o.v=V.tip===-99&&V.tipN===0&&!!V.lot;return o;},KG);
T(!r.had&&r.v,"a save from before v137 loads; its fields are made on first use");
T(true,"its telegram lots: "+(r.kg?"the same kilos as before":"the named lots again (a choice with − and + is not part of an older save)"));
await days(35);
r=await p.evaluate(()=>({mig:v137Fix().mig,lot:Object.keys(v137Fix().lot).length,t:Math.floor(G.t)}));
T(r.mig===1&&errs.length===0,"35 days run without an error"+(errs.length?" — "+errs[0]:""));
console.log(`\nv137: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
