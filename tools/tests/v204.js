// v204 (Session 114): a word behind you — introductions, where loyalty comes from, the oath, who drifts, the pull meter.
// 1. Who a contact knows: a man of an outfit names people inside it (more with more trust); a friend without outfit names nobody and opens no door.
// 2. The doors: his own house at first hand, others at second hand with weaker odds; no door to our own houses.
// 3. The tile WHO THEY VOUCH FOR stands under SOCIAL on the file (v205); the sheet shows the names, the doors, the odds; nothing under 12 px.
// 4. Locks: never met, trust under 70, one word a month — each with its reason; nothing changes on a locked ask.
// 5. A sit-down that goes well: relation up, the word has an end date, an offer in The Plug (a gang) or direct access (a cartel), they buy from us.
// 6. A sit-down that goes cold: relation down, no door.
// 7. The word runs out on its end date; a burned outfit makes the one who vouched pay; two cancelled orders too.
// 8. Where loyalty comes from: the rows add up to the number, for both houses; the ring of the promotion popup and the file carry it.
// 9. Who drifts: named with the house, the number and the why; the monthly alert once, not again within the wait.
// 10. The oath: joining and the blood oath each show their card once; never for Luis.
// 11. The pull of the life: a drawn meter with one to five lit bars, five words.
// 12. No state in a new game; a saved game loads; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
await p.goto(URL);await start();
console.log("seed "+await p.evaluate(()=>G.seed));
let r=await p.evaluate(()=>({st:G.v204===undefined}));T(r.st,"a new game carries v204 state");
// 1, 2
r=await p.evaluate(()=>{const C=CONTACTS.map(c=>c[0]),g=C.find(n=>oid204(n)==="e18"),f=C.find(n=>orgOf32(n)==="neutral"&&!oid204(n)),it=C.find(n=>orgOf32(n)==="xita");window.N1=g;window.N0=f;
 const t0=G.trust[g];G.trust[g]=40;const a=knows204(g).length;G.trust[g]=95;const K=knows204(g),D=doors204(g);G.trust[g]=t0;
 return {g,f,a,k:K.length,names:K.every(x=>x.n&&x.n!==g&&x.how),uniq:new Set(K.map(x=>x.n)).size===K.length,D:D.map(d=>d.org+":"+d.hand),own:D.some(d=>FAC[d.org].kind==="own"||FAC[d.org].kind==="broker"),
  c1:chance204(g,D[0].org,1),c2:chance204(g,D[0].org,2),fk:knows204(f).length,fd:doors204(f).length,itd:it?doors204(it).map(d=>d.org+":"+d.hand):null,same:JSON.stringify(knows204(g))===JSON.stringify(knows204(g))};});
T(r.g&&r.k>=4&&r.names&&r.uniq,"an 18th Street man names people inside: "+JSON.stringify(r));T(r.k>r.a,"more trust names more people: "+r.a+" → "+r.k);
T(r.D[0]==="e18:1"&&r.D.length>=2&&r.D.slice(1).every(x=>/:2$/.test(x)),"the doors: "+r.D);T(!r.own,"a door to our own house or a broker");
T(r.c1-r.c2===20||r.c2===10,"second hand is weaker: "+r.c1+" / "+r.c2);T(r.fk===0&&r.fd===0,"a friend without outfit opens a door: "+r.fk+" "+r.fd);
T(!r.itd||(r.itd.length===1&&/:2$/.test(r.itd[0])),"an Italian friend: one door at second hand: "+r.itd);T(r.same,"the list changes between two looks");
// 3
await p.evaluate(()=>{G.met[window.N1]=1;G.trust[window.N1]=90;prof24(window.N1);});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),b=M.querySelector('.b2-49 .vo205'),s=M.querySelector('.b2-49 .so110');return {b:!!b,cls:b&&b.className,f:!!M.querySelector('.pf40'),under:!!(s&&s.nextElementSibling===b),soc:!!M.querySelector('[data-a40="vouch"]')};});
T(r.b&&/\bg\b/.test(r.cls||"")&&r.under&&!r.soc,"the tile WHO THEY VOUCH FOR under SOCIAL (v205): "+JSON.stringify(r));
await p.evaluate(()=>document.querySelector('#modal .b2-49 .vo205').click());await p.waitForTimeout(500);
r=await p.evaluate(()=>{const M=document.querySelector('#modal'),S=M.querySelector('.vo204');if(!S)return {no:1};const small=[...S.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length;
 const R=S.getBoundingClientRect();return {n:S.dataset.vo204===window.N1,k:S.querySelectorAll('.kc204').length,face:[...S.querySelectorAll('.kc204 .kf204')].filter(x=>x.querySelector('svg,img')).length,d:S.querySelectorAll('.dr204').length,ask:S.querySelectorAll('[data-ask204]').length,ring:S.querySelectorAll('.dr204 .r62').length,small,fit:R.bottom<=innerHeight+1&&R.right<=innerWidth+1,ii:!!M.querySelector('.hd62 .ii')};});
T(!r.no&&r.n&&r.k>=4&&r.face===r.k&&r.d>=2&&r.ring===r.d&&r.ask===r.d,"the sheet: "+JSON.stringify(r));T(r.small===0,"text under 12 px on the sheet: "+r.small);T(r.fit,"the sheet runs out of the view");T(r.ii,"no ⓘ on the sheet");
// 4
r=await p.evaluate(()=>{const n=window.N1,o={};const rel0=relOf("e18");G.met[n]=0;o.a=lock204(n,"e18");G.met[n]=1;G.trust[n]=60;o.b=lock204(n,"e18");const t=G.trust[n];o.r=ask204(n,"e18");o.same=G.trust[n]===t&&relOf("e18")===rel0&&!G.v204.in.e18;G.trust[n]=90;o.c=lock204(n,"e18");return o;});
T(/never met/.test(r.a)&&/trust 60 of 70/.test(r.b)&&r.c==="","the locks name their reason: "+JSON.stringify(r));T(r.r===null&&r.same,"a locked ask changed something");
// 5: a sit-down that goes well (the day is searched: seeded, no luck)
r=await p.evaluate(()=>{const n=window.N1,o={};const rel0=relOf("e18"),t0=G.trust[n];G.rel.e18=-10;let d=0;for(;d<400;d++){if(rng(G.seed+"|vouch204|"+n+"|e18|"+(Math.floor(G.t)+d))()*100<chance204(n,"e18",1))break;}G.t+=d;const off0=G.v36.off.length;
 o.buy0=buys25("e18");const res=ask204(n,"e18"),x=G.v204.in.e18;o.ok=res&&res.ok;o.rel=relOf("e18");o.tr=t0-G.trust[n];o.x=x&&[x.by===n,x.until-x.d,x.st];o.in=in204("e18");o.lock=lock204(n,"e18");o.wait=wait32(n,"vouch");
 G.dirty=5e6;try{repAdd33("U",50);}catch(e){}const O=offers24().filter(q=>q.sup==="e18"&&q.side==="buy");o.plug=O.length;o.v=O.some(q=>q.v204===n);o.off=G.v36.off.filter(q=>q.v204===n).map(q=>[q.org,q.exp-Math.floor(G.t),q.side]);o.offN=G.v36.off.length-off0;
 const id=(O.find(q=>q.v204)||O[0]||{}).id;if(id){const n0=dl24().deals.length;accept24(id);o.acc=dl24().deals.length-n0;o.gone=!offers24().some(q=>q.id===id);}o.lock2=lock204(window.N1,doors204(n)[1].org);return o;});
T(r.ok&&r.rel>=5&&r.tr===4,"the sit-down went well: relation "+r.rel+", trust −"+r.tr);T(r.x&&r.x[0]&&r.x[1]===360&&r.x[2]==="open"&&r.in,"the word has an end date: "+r.x);
T(/stands there until/.test(r.lock)&&r.wait===30&&/One word a month/.test(r.lock2),"asked twice: "+r.lock+" | "+r.lock2);T(r.plug>=1,"no offer from 18th Street in The Plug");T(r.acc===1&&r.gone,"the Plug offer cannot be taken: "+JSON.stringify([r.acc,r.gone]));
T(r.off.every(q=>q[0]==="e18"&&q[1]===30),"the Deal Book offer: "+JSON.stringify(r.off));
// 5b: a cartel through a word; they buy from us
r=await p.evaluate(()=>{const o={};o.a0=access24("sinaloa");v204Fix().in.sinaloa={by:window.N1,d:Math.floor(G.t),until:Math.floor(G.t)+360,hand:2,st:"open"};o.a1=access24("sinaloa");delete G.v204.in.sinaloa;o.a2=access24("sinaloa");
 const cs=canSell25();G.rel.ms13=5;const b0=buys25("ms13");G.v204.in.ms13={by:window.N1,d:Math.floor(G.t),until:Math.floor(G.t)+360,hand:2,st:"open"};o.buy=[cs,b0,buys25("ms13")];o.ms=offers24().filter(q=>q.sup==="ms13"&&q.side==="buy").length;delete G.v204.in.ms13;return o;});
T(!r.a0&&r.a1==="direct"&&!r.a2,"a cartel opens through a word: "+JSON.stringify(r));T(r.ms===1,"MS-13 (sells nothing by itself) brings no offer: "+r.ms);T(!r.buy[0]||r.buy[2],"a vouched gang does not buy: "+r.buy);
// 6: a sit-down that goes cold
r=await p.evaluate(()=>{const n=CONTACTS.map(c=>c[0]).find(x=>oid204(x)==="f13"),o={n};G.met[n]=1;G.trust[n]=90;const rel0=relOf("f13");let d=0;for(;d<400;d++){if(rng(G.seed+"|vouch204|"+n+"|f13|"+(Math.floor(G.t)+d))()*100>=chance204(n,"f13",1))break;}G.t+=d;
 const res=ask204(n,"f13");o.ok=res&&res.ok;o.rel=relOf("f13")-rel0;o.in=in204("f13");o.no=G.v204.no.f13!=null;window.N2=n;return o;});
T(r.ok===0&&r.rel===-3&&!r.in&&r.no,"the sit-down went cold: "+JSON.stringify(r));
// 7
r=await p.evaluate(()=>{const n=window.N1,o={};const V=G.v204,x=V.in.e18;const t0=G.trust[n];
 V.in.sur={by:n,d:Math.floor(G.t),until:Math.floor(G.t)+2,hand:2,st:"open"};G.t+=3;dayTick(Math.floor(G.t));o.end=V.in.sur.st;o.t1=G.trust[n]===t0;
 V.in.wf={by:n,d:Math.floor(G.t),until:Math.floor(G.t)+360,hand:2,st:"open"};G.v36.ord.push({id:"zz1",fac:"wf",on:"White Fence"},{id:"zz2",fac:"wf",on:"White Fence"});cancel36("zz1");o.c1=t0-G.trust[n];o.wf1=V.in.wf.st;cancel36("zz2");o.c2=t0-G.trust[n];o.wf2=V.in.wf.st;
 const t1=G.trust[n];dl24().burned.e18=Math.floor(G.t);const al0=G.alerts.length;G.t+=1;dayTick(Math.floor(G.t));o.b=t1-G.trust[n];o.st=x.st;o.in=in204("e18");o.al=G.alerts.slice(al0).some(a=>/pays for your broken word/.test(a.title));o.lock=lock204(n,"e18");
 o.plug=offers24().some(q=>q.sup==="e18"&&q.v204);return o;});
T(r.end==="ended"&&r.t1,"the word did not run out on its end date: "+JSON.stringify(r));T(r.c1===8&&r.wf1==="open"&&r.c2===33&&r.wf2==="burned","cancelled orders: "+JSON.stringify([r.c1,r.wf1,r.c2,r.wf2]));
T(r.b===25&&r.st==="burned"&&!r.in&&r.al,"burned: the one who vouched pays: "+JSON.stringify(r));T(/burned/.test(r.lock)&&!r.plug,"a burned door stays open: "+r.lock);
// 8
r=await p.evaluate(()=>{const o={};v130Fix().mig=1;const n=CONTACTS.find(c=>!G.crew.includes(c[0])&&!G.fam22.p[c[0]]&&orgOf32(c[0])==="neutral")[0];join50(n);G.trust[n]=62;ACT50.promote(n,"b");window.N3=n;
 const fam=Object.keys(G.fam22.p).find(x=>x!=="Luis Virelli"&&adult22(G.fam22.p[x])&&!G.fam22.p[x].inl);
 o.sum=[[n,"b"],[n,"c"],[fam,"b"],[fam,"c"]].map(([x,h])=>{const W=why204(x,h);return [W.tot,W.rows.reduce((s,q)=>s+q[1],0),loyO50(x,h)];});o.rows=why204(n,"b").rows.map(q=>q[0]);o.hist=why204(n,"b").hist.map(q=>q.t);o.txt=whyTxt204(n,"b");o.fam=why204(fam,"b").rows.map(q=>q[0]);return o;});
T(r.sum.every(x=>x[0]===x[1]&&x[0]===x[2]),"the rows do not add up: "+JSON.stringify(r.sum));T(r.rows.includes("a member, for life")&&r.rows.some(x=>/rung/.test(x))&&r.hist.includes("a promotion"),"a promoted member's rows: "+r.rows+" | "+r.hist);
T(r.fam.includes("blood"),"blood is missing: "+r.fam);T(/loyal to you through Bone 17: \d+ of 100\n\+\d+  trust in you/.test(r.txt),"the text: "+r.txt);
await p.evaluate(()=>{STK32.length=0;promo50(window.N3);});await p.waitForTimeout(400);
const ring=await p.$('#modal .pr50 .rg114 .rr114');if(ring){await ring.hover();await p.waitForTimeout(200);}
r=await p.evaluate(()=>{const R=[...document.querySelectorAll('#modal .pr50 .rg114 .rr114')],tip=document.querySelector('#tip');return {n:R.length,t:(R[0]&&R[0].dataset.tip)||"",shown:tip&&tip.style.display==="block"&&/trust in you/.test(tip.textContent)};});
T(r.n===2&&/Bone 17/.test(r.t)&&r.shown,"the ring's hover text: "+JSON.stringify(r));
await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;prof24(window.N3);});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const c=document.querySelector('#modal .tb40 .ly204');return c?{t:c.textContent,tip:c.dataset.tip,fs:parseFloat(getComputedStyle(c).fontSize)}:null;});
T(r&&/BONE 17 \d+ · LA CATTEDRALE \d+/.test(r.t)&&/La Cattedrale/.test(r.tip)&&r.fs>=12,"the loyalty chip on the file: "+JSON.stringify(r));
// 9
r=await p.evaluate(()=>{const n=window.N3,o={};document.querySelector('#modal').classList.remove('on');STK32.length=0;G.trust[n]=70;o.none=low204().some(x=>x.n===n);G.trust[n]=50;addLy50(n,"b",-10);passed50.call&&0;G.v204.why[n].push({d:Math.floor(G.t),o:"b",v:-30,t:"passed over for a promotion"});G.v50.ly[n].b-=30;
 const L=low204(),x=L.find(q=>q.n===n);o.x=x&&[x.house,x.v,x.cause,x.risk,x.v===loyO50(n,"b")];const N=needsAll64().find(q=>q.id==="loy117");o.need=N&&[N.t,(N.it117||[]).find(i=>i.t===n).s];
 const a0=G.alerts.length;warn204(Math.floor(G.t));o.al=G.alerts.slice(a0).filter(a=>/is drifting/.test(a.title)).map(a=>a.lines[0]);const a1=G.alerts.length;warn204(Math.floor(G.t)+10);o.again=G.alerts.length-a1;warn204(Math.floor(G.t)+61);o.later=G.alerts.length-a1;return o;});
T(!r.none,"a loyal member is named as drifting");T(r.x&&r.x[0]==="Bone 17"&&r.x[4]&&/passed over/.test(r.x[2]),"who drifts: "+JSON.stringify(r.x));T(r.need&&/losing faith/.test(r.need[0])&&/Bone 17 \d+ — .*passed over/.test(r.need[1]),"the Needs-you row: "+JSON.stringify(r.need));
T(r.al.length===1&&/Bone 17: loyalty \d+ of 100 — /.test(r.al[0])&&r.again===0&&r.later===1,"the alert: "+JSON.stringify(r));
// 10
r=await p.evaluate(()=>{const o={},M=document.querySelector('#modal');M.classList.remove('on');STK32.length=0;const n=window.N3;
 G.dirty=5e5;v10Oath(n);const C=M.querySelector('.oa204');o.card=!!(M.classList.contains('on')&&C&&C.dataset.oa204===n&&C.classList.contains('k-blood'));o.face=!!(C&&C.querySelector('.of204 svg,.of204 img'));o.rings=C?C.querySelectorAll('.r62').length:0;o.title=(M.querySelector('.hd62 h3')||{}).textContent;
 o.small=C?[...C.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length:-1;
 M.classList.remove('on');STK32.length=0;delete G.made[n];v10Oath(n);o.twice=!!(M.classList.contains('on')&&M.querySelector('.oa204'));M.classList.remove('on');
 oath204("Luis Virelli","join");o.luis=!!(M.classList.contains('on')&&M.querySelector('.oa204'));
 const m2=CONTACTS.find(c=>!G.crew.includes(c[0])&&!G.fam22.p[c[0]]&&orgOf32(c[0])==="neutral")[0];oath204(m2,"join");const D=M.querySelector('.oa204');o.join=!!(D&&D.classList.contains('k-join')&&/joins Bone 17/.test(M.querySelector('.hd62 h3').textContent));M.classList.remove('on');STK32.length=0;return o;});
T(r.card&&r.face&&r.rings===2&&/takes the blood oath/.test(r.title||""),"the oath card: "+JSON.stringify(r));T(r.small===0,"text under 12 px on the oath card");T(!r.twice,"the card shows twice for one person");T(!r.luis,"Luis gets an oath card");T(r.join,"the joining card");
// 11
r=await p.evaluate(()=>{const o={};o.w=[2,1,0,-1,-2].map(a=>att22(a)[1]);const d=document.createElement('div');d.innerHTML=[2,1,0,-1,-2].map(a=>att22(a)[0]).join("");document.body.appendChild(d);o.on=[...d.querySelectorAll('.pl204')].map(x=>x.querySelectorAll('span.on').length);o.bars=[...d.querySelectorAll('.pl204')].every(x=>x.children.length===5);
 const s=d.querySelector('.pl204 span.on');o.h=s.offsetHeight>0;o.tip=d.querySelector('.pl204').dataset.tip;d.remove();return o;});
T(new Set(r.w).size===5&&r.on.join()==="5,4,3,2,1"&&r.bars&&r.h&&/Wants in/.test(r.tip),"the pull meter: "+JSON.stringify(r));
await p.evaluate(()=>manage("crew","Family"));await p.waitForTimeout(900);
r=await p.evaluate(()=>{const V=document.querySelector('.view.page.on');return {m:V.querySelectorAll('.pl204').length,old:/[▮▯]/.test(V.textContent)};});
T(r.m>=5&&!r.old,"the family page: meters "+r.m+", old bars "+r.old);
// 12
r=await p.evaluate(()=>{save();return Object.keys(G.v204).sort().join();});await p.reload();await start();
r=await p.evaluate(()=>({k:Object.keys(G.v204||{}).length,in:!!(G.v204&&G.v204.in&&G.v204.in.e18),b:BUILD_ID}));T(r.k>=5&&r.in,"the saved game lost v204: "+JSON.stringify(r));T(/^v20[4-9]|^v2[1-9]|^v[3-9]/.test(r.b),"build "+r.b);
await p.evaluate(()=>{delete G.v204;save();});await p.reload();await start();
r=await p.evaluate(()=>{const o={};o.u=G.v204===undefined;o.low=Array.isArray(low204());o.acc=access24("sinaloa")||"";dayTick(Math.floor(G.t)+1);return o;});T(r.u&&r.low,"an older save: "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v204 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
