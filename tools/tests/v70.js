/* v70: balance and the first hour — the Path pays more and says HOW, a crew without product books no income and never pushes
   money below zero, Needs you names the dry crews, the Deal Book carries a corner order, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};dec68=function(){};});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

/* the Path: rewards and HOW */
r=await p.evaluate(()=>{const R=LSTEPS.map(S=>rew59(S).cash),inc=R.every((v,i)=>i===0||LSTEPS[i].ti<LSTEPS[i-1].ti||v>=R[i-1]/3.01);const miss=[];const l0=G.lad;for(let i=0;i<LSTEPS.length;i++){G.lad=i;const w=how70();if(!w||w.how.length<40)miss.push(LSTEPS[i].g[0]);}G.lad=l0;
	manage("missions","The Path");const v=$("#v-missions"),box=v.querySelector(".how70"),c=cur59();const boxOk=!!box&&box.innerText.toUpperCase().includes(c.S.g[0].toUpperCase().slice(0,10)),fitOk=!!box&&box.getBoundingClientRect().right<=v.getBoundingClientRect().right&&v.scrollWidth<=v.clientWidth+1;G.lad=Math.max(0,LSTEPS.findIndex(S=>BUY70.some(x=>x[0].test(S.g[0]))));/* v113: the first buying step */renderPage("missions");const b2=$("#v-missions .how70"),t2=b2?b2.innerText:"";G.lad=l0;renderPage("missions");renderTop();
	return {first:R[0],last:R[R.length-1],inc,miss,box:boxOk,fit:fitOk,rent:/Buy \$/.test(t2)&&/Rent \$/.test(t2)&&/You hold/.test(t2),t2:t2.replace(/\n/g," ").slice(0,260),tip:(($("#path59")||{dataset:{}}).dataset.tip||"").slice(0,60),tut:/HOW box/.test(TUTOR["missions|The Path"]||"")};});
ok(r.first===10000&&r.last>=6.5e6,"the Path pays from "+r.first+" to "+r.last+" [PROPOSED]");ok(r.miss.length===0,"every one of the Path's steps has a HOW line "+r.miss.join(" | "));
ok(r.box&&r.fit,"the HOW box is on the Path page, inside the page");ok(r.rent,"a buying step says what it costs, what renting costs and what you hold: "+r.t2);ok(r.tip.startsWith("HOW:")&&r.tut,"the pinned card carries it as a tip; the ⓘ explains it");
await p.screenshot({path:'shots/v70_path.png'});
r=await p.evaluate(()=>{manage("missions","The Path");const l0=G.lad;$("#v-missions [data-how70]").click();const t=G.ui.tab;G.lad=l0;return t;});ok(r==="crew","GO on the HOW box leads to the step's page ("+r+")");

/* a crew without product: honest books, money never below zero */
r=await p.evaluate(()=>{G.cash+=3e6;G.dirty+=5e5;const h=G.own.find(o=>o.id==="own_h24"),c0=GEO.dist[h.dist];const D=DISTRICTS.filter(d=>GEO.dist[d.id]).sort((a,b)=>Math.hypot(GEO.dist[a.id].cx-c0.cx,GEO.dist[a.id].cy-c0.cy)-Math.hypot(GEO.dist[b.id].cx-c0.cx,GEO.dist[b.id].cy-c0.cy));
	G.stash.heroin=50;const lead=hand24("dealer",h.dist);G.crewState[lead]={st:"idle",until:0};let err="";try{for(const d of D){if(!freeCorners24(d))continue;const k=G.sc24.crews.length;quiet13(()=>newCrew25(d.id,{hustler:lead,house:h.id,prod:"heroin",pur:0,tier:0,arm:0,veh:""}));if(G.sc24.crews.length>k)break;}}catch(e){err=e.message;}
	return {crews:G.sc24.crews.length,lines:(G.lines||[]).length,err};});
ok(r.crews>=1&&r.lines>=1,"a street crew stands ("+r.crews+" crew, "+r.lines+" line) "+r.err);
r=await p.evaluate(()=>{G.v25.supFrom=0;Object.keys(G.stash).forEach(k=>G.stash[k]=0);G.v36.ord=[];G.dirty=0;const m0=(G.mstat||{}).lines||0;let min=0;for(let i=0;i<21;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");Object.keys(G.stash).forEach(k=>G.stash[k]=0);if(i>8)min=Math.min(min,G.dirty);}
	const dry=dry70(),nd=needsAll64().find(x=>x.id==="sup70"),held=Object.values(G.cv14.held||{}).reduce((s,x)=>s+x,0),c=G.sc24.crews[0];
	const L0=(G.mstat||{}).lines||0,D0=G.dirty;linesDaily();const dl=((G.mstat||{}).lines||0)-L0;
	const full=(G.lines||[]).reduce((t,l)=>t+lineInfo(l.prod,l.pur,l.tier).net/30,0);return {full:Math.round(full),sup:c.sup25,dry:dry.length,need:!!nd,nt:nd&&nd.t,go:nd&&nd.go.join("/"),neg:G.dirty<D0-1,dl:Math.round(dl),min:Math.round(min)};});
ok(r.dry>=1&&r.sup<.5,"with an empty stash the crew is dry (supply "+r.sup+")");ok(r.need&&/The Plug/.test(r.go),"Needs you says so and leads to the Plug: "+r.nt);ok(!r.neg&&r.dl<=Math.max(1,r.full*(r.sup+.1)),"a dry day books only what was sold and takes nothing from the pocket (booked "+r.dl+" of a full day's "+r.full+", supply "+r.sup+")");
await p.evaluate(()=>{renderTop();});await p.screenshot({path:'shots/v70_need.png'});

/* the corner order */
r=await p.evaluate(()=>{const day=Math.floor(G.t);corner70(day);const o=G.v36.off.find(x=>x.c70&&x.prod==="heroin"),n=G.v36.off.filter(x=>x.c70&&x.prod==="heroin").length;corner70(day);const n2=G.v36.off.filter(x=>x.c70&&x.prod==="heroin").length;if(!o)return {o:null};
	const P=PRODUCTS.find(p=>p.id==="heroin"),cost=o.min*price36(o,o.min),s0=G.stash.heroin||0;G.dirty+=200000;const rr=accept36(o.id,o.scale);return {o:1,min:o.min,scale:o.scale,ppk:o.ppk,list:P.tiers[0][0],cost,one:n===1&&n2===1,/* v260: since v243 the load drives to the corner's own house: on the road counts */got:(G.stash.heroin||0)-s0+G.v39.ship.filter(x=>x.prod==="heroin"&&x.day===day).reduce((s,x)=>s+x.kg,0),home:(()=>{const x=G.v39.ship.find(x=>x.prod==="heroin"&&x.day===day);if(!x)return 1;const W=where39(x.to),b=W.store().heroin||0;daily39(x.at);return +((W.store().heroin||0)-b).toFixed(2);})(),ord:!!rr&&G.v36.ord.some(x=>x.c70),short:Object.keys(short70()).includes("heroin")};});
ok(r.o&&r.min===1&&r.ppk===r.list,"the Deal Book carries a corner order: from "+r.min+" kg at list price ("+r.ppk+")");ok(r.one,"one per product, never doubled");ok(r.got>=2&&r.home>=1&&r.ord&&!r.short,"accepting it fills the stash and covers the crews ("+r.got+" kg a month, "+r.home+" arrived)");
r=await p.evaluate(()=>{for(let i=0;i<9;i++){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}return {dry:dry70().length,need:needsAll64().some(x=>x.id==="sup70"),sup:G.sc24.crews[0].sup25};});
ok(r.dry===0&&!r.need,"a week later the crew sells again and the card is gone (supply "+r.sup+")");

/* an old save */
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.v70;const u=upgrade(s);return !!u.v70&&Array.isArray(u.v70.log);});ok(r,"a save without v70 loads and gets its state");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
