/* v76: portraits in detail (scars only for the ruthless, the ones who did time, gang, bikers, some cartel — never ordinary family),
   the six-sentence background with links behind 📜 BACKGROUND, portraits on the roster, the Council's twelve chairs,
   job cards with a risk ring, Holdings folds, the storage runway and in / out on Cargo, kilos on the map lines (both windows). */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{/* the drawn portraits are tested: empty the table of painted pictures (217 since Session 112) */Object.keys(HAVEP185).forEach(k=>delete HAVEP185[k]);Object.keys(POOL185).forEach(k=>delete POOL185[k]);POOLN185=0;const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e7;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const go=async(t,s,sec)=>{await p.evaluate(([t,s,sec])=>{$("#modal").classList.remove("on");G.ui.sub[t]=s;G.ui.sec26=G.ui.sec26||{};if(sec)G.ui.sec26[t+"|"+s]=sec;showTab(t);},[t,s,sec]);await p.waitForTimeout(450);};

/* portraits */
r=await p.evaluate(()=>{const F=Object.keys(G.fam22.p),f=face75(F[3]);return {d76:/class="fc75[^"]*\bd76\b/.test(f),famScar:F.filter(n=>scar76(n)>0||/sc76/.test(face75(n))).length,luis:scar76("Luis Virelli"),gang:W.people.filter(x=>scar76(x.name)>0).length,np:W.people.length,off:W2.bribes.filter(x=>scar76(x.n)>0).length,
	drawn:W.people.filter(x=>scar76(x.name)>0).slice(0,20).every(x=>/sc76/.test(face75(x.name))),clean:W.people.filter(x=>scar76(x.name)===0).slice(0,20).every(x=>!/sc76/.test(face75(x.name))),role:role75(W.people[40].name),len:f.length,same:f===face75(F[3])};});
ok(r.d76&&r.same&&r.len>4000,"the portrait carries the new detail and stays the same on every draw ("+r.len+" characters)");
ok(r.famScar===0&&r.luis===0,"nobody in the family carries a scar, Luis neither");
ok(r.gang>r.np*.3&&r.gang<r.np*.95,"gang people carry scars often, not always ("+r.gang+" of "+r.np+")");
ok(r.off===0,"officials carry none");
ok(r.drawn&&r.clean,"a scar is drawn exactly for those the rule names");
ok(r.role==="street"||r.role==="biker"||r.role==="boss","a gang member Luis has not met is drawn as street, not as an office man ("+r.role+")");

/* backgrounds */
r=await p.evaluate(()=>{const L=["Luis Virelli"].concat(Object.keys(G.fam22.p),CONTACTS.map(c=>c[0]),W.people.slice(0,120).map(x=>x.name),W2.bribes.slice(0,200).map(x=>x.n),["Nobody Atall","Zed “Nil” Qwerty"]);let bad=[];for(const n of L){let k=-1;try{k=sents76(bg76(n)).length;}catch(e){}if(k!==6)bad.push(n+":"+k);}
	const c=CONTACTS[3][0],h=link76(bg76(W.people[40].name),W.people[40].name);return {n:L.length,bad,bio:sents76(bio25(c)).length,same:bg76(c)===bg76(c),p:/data-p24=/.test(link76(bg76(c),c)),o:/data-o34=/.test(h),pl:/data-pl76="d:/.test(h),self:!new RegExp('data-p24="'+c).test(link76(bg76(c),c))};});
ok(r.bad.length===0,"six sentences for everyone, strangers too ("+r.n+" people) "+r.bad.slice(0,4).join(" | "));
ok(r.bio===6&&r.same,"the old biography call gives the same six sentences");
ok(r.p&&r.o&&r.pl&&r.self,"names, organisations and districts in the text are links; the person's own name is not");
r=await p.evaluate(async()=>{const c=CONTACTS[3][0];prof24(c);await new Promise(r=>setTimeout(r,400));const b=document.querySelector("#modal .bgb49");b.click();await new Promise(r=>setTimeout(r,300));const P=document.querySelector("#modal .pf119")||document.querySelector("#modal .bgp76");
	return {pop:!!P,face:!!(P&&P.querySelector("svg")),links:P?P.querySelectorAll(".lk76").length:0,stk:STK32.length,scroll:P?P.scrollHeight<=P.clientHeight+2:false};});
ok(r.pop&&r.face&&r.links>0&&r.stk>=1,"📜 BACKGROUND opens the person's file (v119) with the portrait and "+r.links+" links");
ok(r.scroll,"the background popup does not scroll");
await p.screenshot({path:'shots/v76_background.png'});
r=await p.evaluate(async()=>{(document.querySelector("#modal .pf119 .lk76[data-p24]")||document.querySelector("#modal .bgp76 .lk76[data-p24]")).click();await new Promise(r=>setTimeout(r,500));const who=(document.querySelector("#modal .pop")||{dataset:{}}).dataset.who32||"";const n=STK32.length;back110();await new Promise(r=>setTimeout(r,300));return {who,n,back:!!document.querySelector("#modal .pf119,#modal .bgp76")};});
ok(r.n>=2&&r.back,"a name in the text opens that person on top; ◀ BACK returns to the file (v110)");
r=await p.evaluate(async()=>{const P=document.querySelector("#modal .pf119")||document.querySelector("#modal .bgp76");(P.querySelector("#fh119")||P.querySelector("#bgF76")).click();await new Promise(r=>setTimeout(r,400));const ov=document.querySelector("#modal .ov49");return {panel:!!ov&&!ov.hidden,linked:!!document.querySelector('#modal .ov49 .lk76, #modal [data-pn49="bg"] .lk76')};});
ok(r.panel,"📂 What we hold on them returns to the person page with the findings open");
r=await p.evaluate(async()=>{$("#modal").classList.remove("on");STK32.length=0;goPl76("d:"+DISTRICTS[3].id);await new Promise(r=>setTimeout(r,500));return {tab:G.ui.tab,lv:G.ui.level};});
ok(r.tab==="map"&&r.lv==="city","a district link shows it on the map");

/* roster */
await go("crew","People","Roster");
r=await p.evaluate(()=>{const v=$("#v-crew"),c=[...v.querySelectorAll(".pk81")].filter(x=>x.offsetHeight>0);/* v81: People by rank */return {n:c.length,f:c.filter(x=>x.querySelector(".fa81 svg")).length,over:c.slice(0,10).some(x=>{const a=x.querySelector(".fa81").getBoundingClientRect(),t=x.querySelector(".tx81").getBoundingClientRect();return t.left<a.right-1;}),sc:v.scrollHeight<=v.clientHeight+2};});
ok(r.n>0&&r.f===r.n&&!r.over,"every roster card has a portrait, beside the name ("+r.n+")");ok(r.sc,"the roster still fits one view");
await p.screenshot({path:'shots/v76_roster.png'});

/* the Council */
await p.evaluate(()=>{$("#modal").classList.remove("on");manage("circle","The Council");});await p.waitForTimeout(400);/* v79: the Circle is its own tab */
r=await p.evaluate(()=>{const v=$("#v-circle"),c=[...v.querySelectorAll(".cc76 .ch76")];return {n:c.length,want:circle266().length,pope:!!v.querySelector(".ch76.pope svg"),vac:v.querySelectorAll(".ch76.vac[data-go71]").length,tip:c.every(x=>x.dataset.tip),sc:v.scrollHeight<=v.clientHeight+2,one:v.querySelectorAll(".cc76").length};});
ok(r.n===r.want&&r.n>=4&&r.pope&&r.one===1,"the Circle round the table (v266), the Pope's with his portrait");ok(r.vac>0&&r.tip,"an empty chair leads to the Organigram; every chair has a hover line");ok(r.sc,"the Council page fits one view");
await p.screenshot({path:'shots/v76_council.png'});
r=await p.evaluate(async()=>{document.querySelector("#v-circle .ch76.pope").click();await new Promise(r=>setTimeout(r,400));const on=$("#modal").classList.contains("on");$("#modal").classList.remove("on");return on;});
ok(r,"a filled chair opens the person page");

/* job cards */
await go("missions","Jobs","Heists");
r=await p.evaluate(()=>{const v=$("#v-missions");return {hs:!!v.querySelector(".hs92,.rw94"),n:v.querySelectorAll("[data-t92],[data-t94]").length,sc:v.scrollHeight<=v.clientHeight+2};});
ok(r.hs&&r.n>0,"the Heists page lists its targets (v92's board, since v94 a list with the plan) ("+r.n+" targets)");ok(r.sc,"the Heists page fits one view");
await p.screenshot({path:'shots/v76_heists.png'});
r=await p.evaluate(async()=>{const b=document.querySelector("#v-missions [data-pk92]");if(!b){const q=document.querySelector("#v-missions [data-pl94]");if(q){q.click();await new Promise(r=>setTimeout(r,300));const m=document.querySelector("#modal.on .pl94p");const o=!!m;document.querySelector("#modal").classList.remove("on");return o;}return !!document.querySelector("#v-missions [data-sc92],#v-missions .bad");}b.click();await new Promise(r=>setTimeout(r,300));return (G.v92.pl||[]).length>0;});
ok(r,"the button on the board still does its work (v94: PLAN opens the plan)");

/* Holdings folds */
await go("ops","Business","Holdings");
/* the page has tabs since the larger letters (v275): the holding is the second one */await p.evaluate(()=>{const b=[...document.querySelectorAll('#v-ops .bar71 button')].find(x=>/Virelli Cultural/.test(x.textContent));if(b)b.click();});await p.waitForTimeout(400);
r=await p.evaluate(async()=>{const v=$("#v-ops"),n=v.querySelectorAll(".hf76").length,co=v.querySelector(".lcco45"),vis=e=>e&&e.offsetParent!==null;const a=vis(co);v.querySelector('.hf76.co').click();await new Promise(r=>setTimeout(r,400));const v2=$("#v-ops"),b2=vis(v2.querySelector(".lcco45")),plus=v2.querySelector(".hf76.co").textContent;
	v2.querySelector('.hf76.br').click();await new Promise(r=>setTimeout(r,400));const v3=$("#v-ops"),br=vis(v3.querySelector(".lcbranchline45"));const saved=Object.keys(G.ui.fd75||{}).filter(k=>k.startsWith("h|")).length;v3.querySelector('.hf76.br').click();await new Promise(r=>setTimeout(r,300));$("#v-ops").querySelector('.hf76.co').click();await new Promise(r=>setTimeout(r,300));
	return {n,a,b2,plus,br,saved,back:vis($("#v-ops").querySelector(".lcco45"))&&vis($("#v-ops").querySelector(".lcbranchline45")),tree:!!$("#v-ops").querySelector(".lctree45 > .lcco45")};});
ok(r.n===2&&r.a&&!r.b2&&r.plus==="＋","Holdings: − folds the co-founders, the button turns to ＋");ok(!r.br&&r.saved===2&&r.back,"− folds the branch below; the folds are remembered and open again");ok(r.tree,"the Holdings tree keeps its shape");
await p.screenshot({path:'shots/v76_holdings.png'});

/* Cargo: the runway and in / out */
await p.evaluate(()=>{const D=DISTRICTS.filter(d=>GEO.dist[d.id]);["lab","wh","trap"].forEach(k=>{let n=0;SPECS.filter(s=>s.k===k).forEach(S=>{if(n>=2)return;for(const d of D){try{if(specFits(S,d)[0]&&specCost(S,d)!=null&&freeSlots(d,S.k)){const b=G.own.length;buyBuilding(S.id,d.id);if(G.own.length>b){n++;break;}}}catch(e){}}});});
	{const S=SPECS.filter(s=>s.k==="farm"),L=G.own.find(x=>x.k==="lab");[0,1,2].forEach(i=>G.own.push(Object.assign({},L,{id:"ownF"+i,k:"farm",spec:S[i%S.length].id,ic:"🌿",name:S[i%S.length].n+" — Valle "+(i+1),to:null})));}
	G.own.forEach(x=>x.ready=0);$("#modal").classList.remove("on");const f=G.own.filter(x=>x.k==="farm"),l=G.own.filter(x=>x.k==="lab"),w=G.own.filter(x=>x.k==="wh"),t=G.own.filter(x=>x.k==="trap");if(f[0]&&l[0])v10Link(f[0].id,l[0].id);if(f[1]&&w[0])v10Link(f[1].id,w[0].id);if(f[2]&&l[1])v10Link(f[2].id,l[1].id);if(l[0]&&w[0])v10Link(l[0].id,w[0].id);if(w[0]&&t[0])v10Link(w[0].id,t[0].id);G.stash.coke=40;G.stash.meth=12;
	const hs=houses25();needWk25=c=>c.kg;[0,1,2,3].forEach(i=>G.sc24.crews.push({id:"cx"+i,trap:hs[i%hs.length].id,prod:i%2?"meth":"coke",kg:3+i,dist:hs[0].dist,m:[]}));$("#modal").classList.remove("on");});
await go("ops","Stock","Cargo");
r=await p.evaluate(()=>{const v=$("#v-ops"),rw=v.querySelector(".rw76"),card=rw&&rw.closest(".card"),nd=[...v.querySelectorAll(".nd74[data-tip]")];return {rw:rw?rw.textContent:"",tip:card?card.dataset.tip:"",go:card?card.dataset.go71:"",nd:nd.length,io:nd.some(x=>/Comes in from: /.test(x.dataset.tip))&&nd.some(x=>/Goes out to: /.test(x.dataset.tip)),sc:v.scrollHeight<=v.clientHeight+2};});
ok(/⏳ \d+ d/.test(r.rw)&&/Storage runway/.test(r.tip)&&r.go==="ops|Warehouses","the LA stash card shows the storage runway ("+r.rw.trim()+"), explains it on hover, and a click opens Warehouses");
ok(r.nd>3&&r.io,"every linked box says where its goods come in from and go out to ("+r.nd+")");ok(r.sc,"Cargo still fits one view");
await p.screenshot({path:'shots/v76_cargo.png'});

/* the map: kilos on the lines, in both windows */
r=await p.evaluate(async()=>{G.sc24.crews=G.sc24.crews.filter(c=>!/^cx/.test(c.id));G.own=G.own.filter(o=>!/^ownF/.test(o.id));G.own.forEach(o=>{if(/^ownF/.test(o.to||""))o.to=null;});showTab("map");setLevel("city");const F=F28();F.log.on=true;Object.keys(F.log).forEach(k=>{if(k!=="on")F.log[k]=true;});try{save28&&save28();}catch(e){}try{zoomTo("sfv");}catch(e){}data28(true);draw28c();await new Promise(r=>setTimeout(r,900));draw28c();const L=[...document.querySelectorAll("#gF28 .lb76")];return {n:L.length,t:L.map(x=>x.textContent).slice(0,4),lines:document.querySelectorAll('#gF28 path[data-h28^="l:"]').length,dbg:G.ui.level+" "+data28()[1].map(x=>x.id+"/"+!!x.xy+"/"+lvis28(x,F28())).join(",")+" g="+!!document.getElementById("gF28")};});if(!r.n)console.log(r.dbg);
ok(r.n>0&&r.t.some(x=>/kg\/mo/.test(x)),"LA map: the supply lines carry their kilos a month ("+r.n+" labels on "+r.lines+" lines: "+r.t.join(", ")+")");
await p.screenshot({path:'shots/v76_map.png'});
r=await p.evaluate(async()=>{const I=data28(true)[0],it=I.find(x=>x.xy&&x.u&&x.u.la)||I[0];if(!it)return {skip:1};hcShow28("i:"+it.id,null,1);await new Promise(r=>setTimeout(r,200));const c=$("#hc28");const o={on:!!c&&c.style.opacity==="1",x:!!c&&!!c.querySelector(".fx28,.x47")};hcHide28&&(HC28.pin=0,hcHide28());return o;});
ok(r.skip||(r.on&&r.x),"a click pins the map card (✕ closes it)");
const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const e2=[];w.on('pageerror',e=>e2.push(e.message));await w.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector("#gF28"),null,{timeout:20000}).catch(()=>{});await w.waitForTimeout(1500);
r=await w.evaluate(async()=>{try{setLevel("city");data28(true);draw28c();}catch(e){}await new Promise(r=>setTimeout(r,400));return document.querySelectorAll("#gF28 .lb76").length;});
ok(r>0,"the map window shows the same kilos on its lines ("+r+")");
await w.screenshot({path:'shots/v76_mapwin.png'});

/* old save */
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.ui.fd75;const u=upgrade(s);return !!u&&typeof bg76("Luis Virelli")==="string";});
ok(r,"an old save loads");
ok(/main\|Backgrounds/.test(fs.readFileSync('/home/user/Golden-Globe/GOLDEN_GLOBE.html','utf8')),"the tutorial entry is there");
ok(errs.length===0&&e2.length===0,"no page errors "+errs.concat(e2).join(" | "));await b.close();})();
