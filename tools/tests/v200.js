// v200 (Session 114): things in motion.
// 1. Logistics › Network: ON THE ROAD NOW — empty: one line and PLAN A MOVE; with a load in each of the five books: five cards in the order they land,
//    each with its road, its day and its risk, inside the map, no text under 12 px; a click opens the load's page; more than six fold into "+N more";
//    drawing the strip changes nothing in the game.
// 2. Missions › Expansion › Conquest: the next city as a poster on every continent — the city furthest along, five steps, the next step; OPEN opens its window.
// 3. Underworld › the rankings: no arrow in a new game; against an older picture a card shows ▲ / ▼ with the places; a small power move shows nothing;
//    the race line names who is ahead, who is behind (closing in when near) and the climber; no card loses its name; the picture is taken on the 1st
//    before the day runs; G.v200 is lazy and an old save loads.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));p.on('console',m=>{if(m.type()==='warning'&&/v200/.test(m.text()))errs.push(m.text().slice(0,160));});
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
await p.goto(URL);await start();
const go=async(t,s)=>{await p.evaluate(a=>{document.querySelector('#modal').classList.remove('on');document.querySelectorAll('#rc112,#mo182').forEach(e=>e.remove());manage(a[0],a[1]);},[t,s]);await p.waitForTimeout(650);};
const fit=t=>p.evaluate(t=>{const v=document.querySelector('#v-'+t);return v.scrollHeight<=v.clientHeight+2;},t);/* the tolerance of the game itself (over71 <= 2) */
let r;
r=await p.evaluate(()=>({ns:newState().v200===undefined,g:G.v200===undefined,b:BUILD_ID}));T(r.ns&&r.g,"G.v200 is not made in newState nor at the start");T(/^v(200|[2-9]\d\d)/.test(r.b),"the build says v200 or later ("+r.b+")");
/* ---------- 1. the road ---------- */
await go('logistics','Map');
const strip=()=>p.evaluate(()=>{const v=document.querySelector('#v-logistics'),s=v.querySelector('.rd200'),w=v.querySelector('.lgw23'),pn=v.querySelector('.lgp23');if(!s)return null;const a=s.getBoundingClientRect(),c=w.getBoundingClientRect(),d=pn.getBoundingClientRect();
	const cards=[...s.querySelectorAll('.rc200')];return {n:+s.dataset.n200,cards:cards.length,ids:cards.map(x=>x.dataset.road200),tx:s.innerText.replace(/\s+/g,' '),inside:a.left>=c.left-1&&a.right<=c.right+1&&a.bottom<=c.bottom+1&&a.top>=c.top,clear:d.bottom<=a.top+1,
		small:[...s.querySelectorAll('*')].filter(x=>x.children.length===0&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)*(a.width/s.offsetWidth)<11.9).map(x=>x.className).slice(0,4),
		cut:cards.filter(x=>x.scrollHeight>x.clientHeight+1||x.getBoundingClientRect().right>a.right+1).length,more:(s.querySelector('.rm200')||{}).textContent||"",risk:cards.map(x=>x.querySelector('.rr200').textContent),bars:cards.map(x=>x.querySelector('.rb200 i').style.transform),
		go:cards.map(x=>x.dataset.rm198),h:Math.round(a.height)};});
r=await strip();T(r&&r.n===0&&r.cards===0&&/Nothing is on the road/.test(r.tx)&&/PLAN A MOVE/.test(r.tx),"an empty road says so and offers PLAN A MOVE "+JSON.stringify(r&&r.tx));
T(r.inside&&r.clear,"the strip lies inside the map and under the panel");T(!r.small.length,"no text under 12 px in the empty strip "+r.small);T(await fit('logistics'),"the Network page fits");
await p.click('#v-logistics .rd200 [data-rm198]');await p.waitForTimeout(600);r=await p.evaluate(()=>[G.ui.tab,(G.ui.sec26||{})["logistics|Routes"]||G.ui.sub.logistics].join("|"));T(/logistics\|Distribution/.test(r),"PLAN A MOVE opens Distribution ("+r+")");
/* a load in each of the five books */
await p.evaluate(()=>{const d=Math.floor(G.t);G.ships=G.ships||[];G.ships.push({id:"sx1",oid:"",cont:"sa",prod:PRODUCTS[0].id,kg:400,vid:DELIVERY[0].id,t0:G.t-3,t1:G.t+9,trips:1,done:0});
	G.v31.ship.push({id:"sx2",city:HUBS[1].city,prod:PRODUCTS[0].id,kg:25.5,day:d-1,at:d+2});G.v39.ship.push({id:"dx3",prod:PRODUCTS[0].id,kg:50,to:"",from:"Miami",who:"A partner",day:d-2,at:d+4});
	const V=v173Fix();V.tr.push({id:999,f:"nope",t:"nope",c:"sa",p:PRODUCTS[0].id,kg:120,d0:d-1,d1:d+1});
	const W=v175Fix();W.run.push({id:"rx5",r:"none",n:"Test route",p:{},kg:900,L:[{t:"ship",a:"na1",b:"na2",days:4,risk:4},{t:"van",a:"na2",b:"stash",days:1,risk:1}],i:0,d0:d-1,t1:d+2,cost:0});});
await go('logistics','Map');r=await strip();
T(r.n===5&&r.cards===5,"five loads, five cards ("+r.n+")");T(r.ids.join()==="t:999,h:sx2,r:rx5,d:dx3,s:sx1","the cards stand in the order they land ("+r.ids+")");
T(r.inside&&r.clear&&!r.cut,"the cards lie inside the map, none cut ("+r.cut+")");T(!r.small.length,"no text under 12 px on a card "+r.small);
T(/quiet road/.test(r.risk[0])&&r.risk.slice(1).every(x=>/% risk/.test(x)),"each card says what it risks ("+r.risk.join(" | ")+")");
T(r.bars.every(x=>{const m=/scaleX\(([\d.]+)\)/.exec(x);return m&&+m[1]>0&&+m[1]<1;}),"each card shows how far the load is ("+r.bars.join(" ")+")");
T(/Los Angeles → /.test(r.tx)&&/South America → Los Angeles/.test(r.tx)&&/leg 1 of 2/.test(r.tx)&&/lands /.test(r.tx),"a card names its road, its leg and its day");
T(r.go.join()==="logistics|Distribution,logistics|Distribution,logistics|Sea & Air Routes,fin|Deal Book,logistics|Distribution","each card knows its page ("+r.go+")");
T(await fit('logistics'),"the Network page fits with loads");
r=await p.evaluate(()=>{const a=JSON.stringify(G);road200();road200();return JSON.stringify(G)===a;});T(r,"drawing the strip changes nothing in the game");
await p.click('#v-logistics .rc200[data-road200="r:rx5"]');await p.waitForTimeout(600);r=await p.evaluate(()=>G.ui.tab+"|"+((G.ui.sec26||{})["logistics|Routes"]||""));T(r==="logistics|Sea & Air Routes","a click on a route's card opens Sea & Air Routes ("+r+")");
await p.evaluate(()=>{const d=Math.floor(G.t);for(let i=0;i<4;i++)G.v31.ship.push({id:"sy"+i,city:HUBS[2].city,prod:PRODUCTS[0].id,kg:5+i,day:d,at:d+6+i});});
await go('logistics','Map');r=await strip();T(r.n===9&&r.cards===6&&/\+3 more/.test(r.more),"more than six fold into +N more ("+r.cards+", "+r.more+")");T(r.inside&&!r.cut&&await fit('logistics'),"nine loads still fit");
r=await p.evaluate(()=>/ON THE ROAD NOW/.test(TUTOR["logistics|Map"]||""));T(r,"the page's ⓘ explains the strip");
await p.evaluate(()=>{G.ships=G.ships.filter(x=>x.id!=="sx1");G.v31.ship=G.v31.ship.filter(x=>!/^s[xy]/.test(x.id));G.v39.ship=G.v39.ship.filter(x=>x.id!=="dx3");G.v173.tr=G.v173.tr.filter(x=>x.id!==999);G.v175.run=G.v175.run.filter(x=>x.id!=="rx5");});
/* ---------- 2. the next city ---------- */
await go('missions','Conquest');
const poster=()=>p.evaluate(()=>{const v=document.querySelector('#v-missions'),c=v.querySelector('.cq200');if(!c)return null;const k=c.getBoundingClientRect().width/c.offsetWidth;
	return {city:c.dataset.cq200,tx:c.innerText.replace(/\s+/g,' '),chips:c.querySelectorAll('.cs200 span').length,okc:c.querySelectorAll('.cs200 .ok').length,nx:c.querySelectorAll('.cs200 .nx').length,art:!!c.querySelector('.ri198,.rd198'),
		small:[...c.querySelectorAll('*')].filter(x=>x.children.length===0&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)*k<11.9).map(x=>x.className).slice(0,4),first:v.querySelector('.cq200').compareDocumentPosition(v.querySelector('.cqg26'))&4,h:c.offsetHeight};});
r=await poster();const want=await p.evaluate(()=>{const L=CQ29.filter(q=>q.cont==="na"),st=L.map(q=>cqSteps29(q).filter(s=>s[2]).length);let i=-1;L.forEach((q,k)=>{if(st[k]>=5)return;if(i<0||st[k]>st[i])i=k;});return {c:L[i].c,n:st[i]};});
T(r&&r.city===want.c,"the poster shows the city furthest along ("+(r&&r.city)+" / "+want.c+")");T(r.chips===5&&r.okc===want.n&&r.nx===1,"five steps, the done ones marked, one next ("+r.okc+" done)");
T(r.nx===1/* v267: the marked step, its sentence is in the hover */&&/OPEN THE CITY/.test(r.tx)&&/ON THE MAP/.test(r.tx)&&new RegExp(want.n+" OF 5").test(r.tx),"it names the next step and carries its two buttons");T(r.art&&r.first,"it has its picture and stands above the cities");
T(!r.small.length,"no text under 12 px on the poster "+r.small);T(await fit('missions'),"Conquest fits with the poster");
await p.click('#v-missions .cq200 [data-cq29]');await p.waitForTimeout(700);r=await p.evaluate(c=>{const m=document.querySelector('#modal');return m.classList.contains('on')&&m.innerText.includes(c);},want.c);T(r,"OPEN THE CITY opens the city's window");
await p.evaluate(()=>{try{back110();}catch(e){}document.querySelector('#modal').classList.remove('on');});
r=await p.evaluate(()=>{const o={};Object.keys(CQC29).forEach(c=>{const L=CQ29.filter(q=>q.cont===c),st=L.map(q=>cqSteps29(q).filter(s=>s[2]).length),h=cq200(L,st);const d=document.createElement('div');d.innerHTML=h;const x=d.querySelector('.cq200');o[c]=x?x.dataset.cq200:null;});
	const L=CQ29.filter(q=>q.cont==="na");const d=document.createElement('div');d.innerHTML=cq200(L,L.map(()=>5));o.won=d.innerText||d.textContent;const hq=CQ29.filter(q=>q.cont==="eu");o.euHq=(hq.find(q=>q.hq)||hq[0]).c;return o;});
T(Object.keys(r).filter(k=>k.length===2).every(k=>r[k]),"every continent has its poster "+JSON.stringify(r).slice(0,160));T(r.eu===r.euHq,"where nothing is begun the HQ city comes first ("+r.eu+")");T(/Every city here is yours/.test(r.won),"a continent taken whole says so");
for(const c of ["Europe","Asia"]){await p.evaluate(c=>{const k=Object.keys(CQC29).find(k=>CQC29[k]===c);manage("missions","Conquest · "+c);},c);await p.waitForTimeout(600);r=await poster();T(r&&r.city&&await fit('missions'),"Conquest · "+c+" shows its poster and fits ("+(r&&r.city)+")");}
/* ---------- 3. the rankings ---------- */
await go('under','Street Gang Rankings');
const rank=()=>p.evaluate(()=>{const v=document.querySelector('#v-under'),q=s=>[...v.querySelectorAll(s)],L=v.querySelector('.rl200');
	return {cards:q('.rc82').length,mv:q('.mv200').map(x=>x.textContent+"|"+x.dataset.mv200+"|"+x.className.replace("mv200 ","")+"|"+x.dataset.tip),line:L?L.innerText.replace(/\s+/g,' '):"",kinds:q('[data-race200]').map(x=>x.dataset.race200+(x.classList.contains('hot')?"!":"")),
		noName:q('.rc82 .tx82').filter(x=>x.closest('.rc82').offsetHeight&&(x.querySelector('b')||x).getBoundingClientRect().width<20).length,cut:q('.rc82').filter(c=>c.offsetHeight).filter(c=>{const a=c.getBoundingClientRect(),b=c.querySelector('.pb82').getBoundingClientRect();return b.bottom>a.bottom+1||b.right>a.right+1;}).length,
		small:L?[...L.querySelectorAll('*')].filter(x=>x.children.length===0&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)*(L.getBoundingClientRect().width/L.offsetWidth)<11.9).length:0,
		us:(q('.rc82.us .rk82')[0]||{}).textContent,d:G.v200&&G.v200.d,keys:G.v200?Object.keys(G.v200.rk).sort().join():""};});
r=await rank();T(r.cards>=50&&r.mv.length===0,"a new game shows no move ("+r.mv.length+")");T(r.d>=1&&/cartel\|w/.test(r.keys)&&/gang\|la/.test(r.keys)&&/gang\|usa/.test(r.keys),"the first look takes the picture of every ranking ("+r.keys+")");
T(r.kinds.includes("ahead")||r.kinds.includes("top"),"the line names who is ahead of us ("+r.line.slice(0,90)+")");T(!r.kinds.includes("climber"),"no climber without a move");T(r.noName===0&&r.cut===0,"no card loses its name or cuts its bar");T(r.small===0&&await fit('under'),"the line has no text under 12 px and the page fits");
/* an older picture: two outfits traded places, we stood three higher, one grew a little, one grew a lot */
const fake=await p.evaluate(()=>{const S=G.v200.rk["gang|usa"],R=rows82("gang","usa"),id=r=>r.us?"us":r.o.id,a=R[2],b=R[5],me=R.find(r=>r.us),o={a:a.o.n,b:b.o.n};
	[S[id(a)],S[id(b)]]=[S[id(b)],S[id(a)]];S.us=[Math.max(1,me.rank-3),S.us[1]+20];const s=R[8],g=R[10];S[id(s)]=[s.rank,Math.round(s.p)-1];S[id(g)]=[g.rank,Math.round(g.p*.8)];o.s=s.rank;o.g=g.rank;o.me=me.rank;return o;});
await go('under','Motor Club Rankings');await go('under','Street Gang Rankings');r=await rank();
const up=r.mv.filter(x=>/^▲3\|3\|up/.test(x)),dn=r.mv.filter(x=>/^▼3\|-3\|dn/.test(x)),pw=r.mv.filter(x=>/^▴\|0\|up/.test(x));
T(up.length===1&&dn.length>=1,"a card that climbed shows ▲3, one that fell ▼3 ("+r.mv.map(x=>x.split("|")[0]).join(" ")+")");T(pw.length===1&&r.mv.length===(fake.me>3?4:3),"a strong power move without a place shows ▴, a small one nothing ("+r.mv.length+" marks)");
T(r.mv.every(x=>/since \d/.test(x.split("|")[3])),"each mark says since when in its hover text");T(/▼/.test(r.us||"")||fake.me<=3,"our own card shows our fall ("+r.us+")");
T(r.kinds.includes("climber")&&r.line.includes(fake.a),"the line names the climber of the month ("+fake.a+")");T(r.noName===0&&r.cut===0&&await fit('under'),"with the marks no card loses its name, no bar is cut, the page fits");
/* behind us: near = closing in */
r=await p.evaluate(()=>{const mk=(p,us)=>us?{us:1,n:"Bone 17",em:"🦴",p}:{o:{id:"x"+p,n:"Outfit "+p,em:"🔫"},p};const A=[mk(300),mk(200,1),mk(195),mk(50)];A.forEach((x,i)=>x.rank=i+1);const d=document.createElement('div');d.innerHTML=race200(A,"gang");
	const B=[mk(200,1),mk(100)];B.forEach((x,i)=>x.rank=i+1);const e=document.createElement('div');e.innerHTML=race200(B,"gang");const q=(d,k)=>d.querySelector('[data-race200="'+k+'"]');
	return {ah:q(d,"ahead").textContent,bh:q(d,"behind").textContent,hot:q(d,"behind").classList.contains("hot"),top:!!q(e,"top"),cool:!q(e,"behind").classList.contains("hot"),none:race200([mk(10),mk(5)].map((x,i)=>(x.rank=i+1,x)),"biker")};});
T(/Outfit 300/.test(r.ah)&&/100 (more )?power/.test(r.ah),"ahead: the outfit one place up and the power it takes ("+r.ah+")");T(/Outfit 195/.test(r.bh)&&/5 power behind/.test(r.bh)&&r.hot&&/closing in/.test(r.bh),"behind: the outfit one place down, closing in when near ("+r.bh+")");
T(r.top&&r.cool&&r.none==="","on top nobody stands above us; far behind is not closing in; a ranking without us and without a climber draws no line");
for(const s of ["Criminal Organisation Ranking","Motor Club Rankings"]){await go('under',s);r=await rank();T(r.noName===0&&r.cut===0&&await fit('under'),s+" fits, no card loses its name");}
await p.evaluate(()=>{G.ui.rk82.gang="la";});await go('under','Street Gang Rankings');r=await rank();T(r.cards>0&&r.mv.length===0&&await fit('under'),"the Los Angeles ranking has its own picture (no mark from the other scope)");await p.evaluate(()=>{G.ui.rk82.gang="usa";});
/* the picture is taken on the 1st, before the day runs */
r=await p.evaluate(()=>{const d0=G.v200.d;let n=0,day=Math.floor(G.t);while(dateOf(day+1).d!==1&&n<40){day++;n++;}const run=()=>{G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');};for(let i=0;i<n;i++)run();
	const pre=JSON.stringify(rows82("gang","usa").map(x=>[x.us?"us":x.o.id,x.rank]));run();
	const S=G.v200.rk["gang|usa"];return {d0,d:G.v200.d,t:Math.floor(G.t),first:dateOf(Math.floor(G.t)).d,same:JSON.parse(pre).every(([id,rk])=>S[id]&&S[id][0]===rk)};});
T(r.first===1&&r.d===r.t&&r.d>r.d0,"on the 1st the picture is taken anew (day "+r.d+")");T(r.same,"it holds the ranking as it stood before that day ran");
/* an old save */
await go('logistics','Fleet');await p.evaluate(()=>{delete G.v200;document.querySelector('#modal').classList.remove('on');save();});await p.reload();await start();
r=await p.evaluate(()=>G.v200===undefined);T(r,"a save without G.v200 loads");await go('under','Street Gang Rankings');r=await rank();T(r.cards>=50&&r.d>=1&&r.mv.length===0,"and its ranking draws, the picture made on the first look");
await go('logistics','Map');r=await strip();T(r&&r.n===0,"and its road strip draws");await go('missions','Conquest');r=await poster();T(r&&r.city,"and its poster draws");
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v200: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
