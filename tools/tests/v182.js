// v182 (Session 111): moment cards.
// 1. nothing stored at the start, no card; an alert that is no moment shows none.
// 2. an alert that is a moment: the card is seen (measured), with its title and line, and kept in the album's log.
// 3. with a painted picture: the picture in the card, 🔍 opens it large.
// 4. a click on the card closes it and reaches what lies under it; a card that slides in under a pressed mouse does not eat the click.
// 5. the ladders: the first look takes stock silently; a rise shows a card; the blood oath shows one card, not two.
// 6. the first corner crew; a dry run and the map window show nothing.
// 7. the album, the switch (off: kept, not shown), the Menu button, the list (hooked moments are no longer "soon"), the cap, an old save, no errors.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');const PIC=fs.readFileSync(path.resolve(__dirname,'../../images/maps/los_angeles.webp'));
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const ctx=await b.newContext({viewport:{width:2560,height:H}});const errs=[];
await ctx.route(u=>/images\/banners\/pictures\.js/.test(u.href),r=>r.fulfill({status:200,contentType:'text/javascript',body:'window.PICS181=[];'}));/* the test brings its own pictures (the folder is full since Session 112) */
await ctx.route(u=>/images\/banners\/.*\.webp/.test(u.href),r=>r.fulfill({status:200,contentType:'image/webp',body:PIC}));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(700);
await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');pause();});
const card=`(()=>{const n=document.getElementById('mo182');if(!n)return {n:0};const R=n.getBoundingClientRect(),cs=getComputedStyle(n),a=n.querySelector('.ma182,.md182'),A=a?a.getBoundingClientRect():{width:0,height:0};return {n:1,on:n.classList.contains('on'),vis:cs.visibility,w:Math.round(R.width),h:Math.round(R.height),top:Math.round(R.top),cx:Math.round(R.left+R.width/2),art:[Math.round(A.width),Math.round(A.height)],img:!!n.querySelector('img.ma182'),t:(n.querySelector('.mc182 b')||{}).textContent,x:(n.querySelector('.mc182 span')||{}).textContent,k:n.dataset.k182,big:!!n.querySelector('[data-mo182="big"]')};})()`;
let r;
/* 1 */
r=await p.evaluate(card=>{const o={st:G.v182===undefined};alert({ic:"💵",title:"Payroll paid: a test",lines:["nothing to see"]});o.c=eval(card);o.st2=G.v182===undefined;return o;},card);
T(r.st&&r.st2&&(!r.c.n||!r.c.on),"nothing stored at the start; an alert that is no moment shows no card "+JSON.stringify(r));
/* 2 */
await p.evaluate(()=>{alert({ic:"🏆",imp:1,cat:"ops",title:"Best earner: Rico's crew, South Los Angeles",lines:["$12,000 this month. A bonus of $1,200."]});});await p.waitForTimeout(700);
r=await p.evaluate(card=>({c:eval(card),log:G.v182.log.length,k:G.v182.log[0].k}),card);
T(r.c.on&&r.c.vis==="visible"&&r.c.w>=400&&r.c.w<=530&&r.c.art[1]>=90&&r.c.cx>900&&r.c.cx<1500&&r.c.top>60/* v281: a small card above the clock, at the top while the story receipt stands there */,"a moment: the card is seen, small, in the middle, "+r.c.w+"×"+r.c.h+" "+JSON.stringify(r.c));
T(/^Best earner/.test(r.c.t)&&/bonus/.test(r.c.x)&&r.k==="m_crewmonth"&&r.log===1&&!r.c.img&&!r.c.big,"its title and line; kept in the log; with no painting the drawn scene "+JSON.stringify([r.k,r.log,r.c.img]));
/* 3 */
r=await p.evaluate(()=>{const a=document.getElementById("mo182").getBoundingClientRect(),q=document.querySelector("#rc112"),z=q&&q.getBoundingClientRect();return {rc:!!q,over:!!z&&a.top<z.bottom&&a.bottom>z.top&&a.left<z.right&&a.right>z.left};});T(!r.over,"the card never lies on the story receipt "+JSON.stringify(r));
await p.evaluate(()=>{const q=document.querySelector("#rc112");if(q)q.remove();shut182();});
await p.evaluate(()=>{HAVE181.m_crewmonth=1;alert({ic:"🏆",title:"Best earner: Rico's crew, South Los Angeles",lines:["again"]});});await p.waitForTimeout(900);
r=await p.evaluate(card=>{const c=eval(card),im=document.querySelector('#mo182 img.ma182');return {c,nat:im?im.naturalWidth:0};},card);
T(r.c.on&&r.c.img&&r.nat>0&&r.c.big,"with a painted picture: the picture is in the card "+JSON.stringify(r));
let xy=await p.evaluate(()=>{const R=document.querySelector('#mo182 [data-mo182="big"]').getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2];});await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(600);
r=await p.evaluate(()=>({lb:!!document.querySelector('#modal.on .pop.lb181 .big181'),on:document.getElementById('mo182').classList.contains('on')}));T(r.lb&&!r.on,"🔍 opens the picture large and the card closes "+JSON.stringify(r));
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
/* 4 */
await p.evaluate(()=>{const t=document.createElement("button");t.id="t182";t.textContent="under";t.style.cssText="position:fixed;left:1180px;top:"+(innerHeight-190)+"px;width:200px;height:60px;z-index:3";t.onclick=()=>{window.__hit182=(window.__hit182||0)+1;};document.body.appendChild(t);
 alert({ic:"🏴",title:"Corner taken: 54th and Normandie",lines:["The slot is yours."]});});await p.waitForTimeout(600);
r=await p.evaluate(()=>{const n=document.getElementById('mo182'),R=n.getBoundingClientRect();return {covered:n.classList.contains('on')&&1280>R.left&&1280<R.right&&innerHeight-160>R.top&&innerHeight-160<R.bottom,through:!n.contains(document.elementFromPoint(1280,innerHeight-160)),k:n.dataset.k182};});
await p.mouse.click(1280,H-160);await p.waitForTimeout(400);
const r4=await p.evaluate(()=>({hit:window.__hit182||0,on:document.getElementById('mo182').classList.contains('on')}));
T(r.covered&&r.through&&r.k==="m_district"&&r4.hit===1&&!r4.on,"a click on the card closes it and reaches the button under it "+JSON.stringify([r,r4]));
await p.mouse.move(1280,H-160);await p.mouse.down();await p.waitForTimeout(40);await p.evaluate(()=>alert({ic:"🏴",title:"Corner taken: another",lines:["x"]}));await p.waitForTimeout(80);await p.mouse.up();await p.waitForTimeout(400);
r=await p.evaluate(()=>({hit:window.__hit182||0,on:document.getElementById('mo182').classList.contains('on'),lay:LAY98.n}));
T(r.hit===2&&!r.on,"a card that slides in under a pressed mouse does not eat the click "+JSON.stringify(r));
await p.evaluate(()=>{document.getElementById("t182").remove();});
/* 5 */
r=await p.evaluate(card=>{const o={};v130Fix().mig=1;const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};o.n=n;const L0=G.v182.log.length;shut182();
 G.t+=1;dayTick(Math.floor(G.t));o.first=G.v182.log.slice(L0).filter(x=>/^rank/.test(x.k)).length;/* another moment of that day is no rank card */o.rk=!!G.v182.rk;o.r0=rung50(n,"b");
 G.b17r22=G.b17r22||{};G.b17r22.lt=(G.b17r22.lt||[]).concat([n]);o.r1=rung50(n,"b");G.t+=1;dayTick(Math.floor(G.t));const m=G.v182.log[G.v182.log.length-1];o.m=m;o.c=eval(card);
 G.t+=1;dayTick(Math.floor(G.t));o.again=G.v182.log.filter(x=>x.k===m.k&&x.t===m.t).length;return o;},card);
T(r.rk&&r.first===0,"the ladders: the first look only takes stock ("+r.first+" cards)");
T(r.r1>r.r0&&r.m.k==="rank_b_"+r.r1&&r.m.t.indexOf(r.n)===0&&/Lieutenant/.test(r.m.t)&&r.c.on&&r.again===1,"a rise shows one card: "+JSON.stringify([r.m,r.r0,r.r1,r.again]));
r=await p.evaluate(()=>{const n=G.crew.find(x=>x!=="Luis Virelli"&&!G.made[x]);G.cash=5e5;G.bank=5e5;const L0=G.v182.log.length;v10Oath(n);const a=G.v182.log.length-L0,k=G.v182.log[G.v182.log.length-1].k;G.t+=1;dayTick(Math.floor(G.t));
 return {n,made:!!G.made[n],a,k,total:G.v182.log.filter(m=>/^rank_c_1$/.test(m.k)).length,rung:rung50(n,"c")};});
T(r.made&&r.a===1&&r.k==="rank_c_1"&&r.total===1,"the blood oath: one card, not a second one from the ladder next morning "+JSON.stringify(r));
/* 6 */
r=await p.evaluate(()=>{const V=G.v182,o={};const keep=G.sc24.crews;V.cr=0;G.sc24.crews=[{}];const L0=V.log.length;ranks182();o.fc=V.log.length-L0;o.k=V.log[V.log.length-1].k;ranks182();o.once=V.log.length-L0;G.sc24.crews=keep;V.cr=keep.length;
 DRY112=1;const L1=V.log.length;alert({title:"Best earner: dry",lines:[]});o.dry=V.log.length-L1;DRY112=0;return o;});
T(r.fc===1&&r.k==="m_firstcorner"&&r.once===1&&r.dry===0,"the first corner crew shows once; a story's dry run shows nothing "+JSON.stringify(r));
/* 7 */
await p.evaluate(()=>{showTab("menu");});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const b=document.querySelector('#v-menu #mMo182');if(!b)return {none:1};b.click();const P=document.querySelector('#modal.on .pop.ab182');if(!P)return {noPop:1};const n=G.v182.log.length,tiles=P.querySelectorAll('.tl181').length;
 document.querySelector('#tog182').click();const off=G.v182.off;const L0=G.v182.log.length;shut182();alert({title:"Best earner: off",lines:[]});const c=document.getElementById('mo182').classList.contains('on');const kept=G.v182.log.length-L0;
 document.querySelector('#tog182').click();const on=!G.v182.off;for(let i=0;i<80;i++)alert({title:"Best earner: "+i,lines:[]});
 const C=cat181(),soon=C.reduce((a,g)=>a.concat(g.rows.filter(x=>x.soon).map(x=>x.k)),[]);return {n,tiles,off,c,kept,on,cap:G.v182.log.length,soon,tut:!!TUTOR["main|Moments"],ranksSoon:soon.filter(k=>/^rank_/.test(k)).length,hooked:[...HOOK182].filter(k=>soon.includes(k)).length};});
T(r.tiles===r.n&&r.n>0&&r.off===1&&!r.c&&r.kept===1&&r.on,"Menu › 🎞️ Moments: the album shows every kept moment; switched off, a moment is kept but not shown "+JSON.stringify(r));
T(r.cap===60&&r.tut&&r.ranksSoon===0&&r.hooked===0&&r.soon.length>0&&r.soon.length<12,"the log keeps the last 60; in the list only the moments without a card are still soon: "+JSON.stringify(r.soon));
await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');shut182();});
const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await w.waitForFunction(()=>typeof G!=='undefined'&&G);await w.waitForTimeout(1200);
r=await w.evaluate(()=>{alert({title:"Best earner: map window",lines:[]});const n=document.getElementById('mo182');return {card:!!(n&&n.classList.contains('on'))};});T(!r.card,"the map window shows no card "+JSON.stringify(r));
r=await p.evaluate(()=>{delete G.v182;G.t+=1;dayTick(Math.floor(G.t));const a=!!G.v182.rk&&G.v182.log.length===0;G.v182={log:"x"};alert({title:"Best earner: old",lines:[]});return {a,b:Array.isArray(G.v182.log)&&G.v182.log.length===1};});
T(r.a&&r.b,"an old save: the state is made on first use, the first look takes stock silently "+JSON.stringify(r));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v182: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
