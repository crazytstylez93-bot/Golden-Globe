// v127: Miami, Detroit (with Springwells) and New York City painted — the first district cities outside California.
// Each city has its outlines, streets, focus, outfits, officials and people in its own state; New York names its boroughs;
// the people the three cities add carry surnames from their own state's page of the late name book, so every old name stays.
// Run: node v127.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V125!=='undefined'&&typeof LATE127!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;const x=document.querySelector('#rc112');if(x)x.remove();G.cash=5e7;G.dirty=5e7;});
const CITIES=[["Miami",14,"mia_downtown","oc_miami","Florida","miami"],["Detroit",18,"det_downtown","oc_detroit","Michigan","detroit"],["New York City",35,"nyc_midtown","oc_new_york_city","New York","new_york"]];let r;

console.log("the hub table is untouched");
r=await p.evaluate(()=>({len:HUBS.length,pc:Object.keys(PC120),zones:Object.keys(PC120).slice(0,8).reduce((n,c)=>n+PC120[c].zones.length,0),orgs:orgs34().size,trees:Object.keys(trees118b().o).length,out:OUT121.length}));
T(r.len===21,"HUBS still has its 21 rows");T(r.pc.length>=8&&r.pc.slice(5,8).join()==="Miami,Detroit,New York City","the first eight painted cities end with Miami, Detroit and New York City (later ones follow them): "+r.pc.join(", "));
T(r.zones===144,"144 painted districts in the first eight ("+r.zones+")");T(r.orgs===266&&r.trees===266,"266 organisations and 266 trees — v127's 120, v128's two and the 144 of the farm towns (v147) ("+r.orgs+", "+r.trees+")");

for(const [C,NZ,first,pl,ST,img] of CITIES){
	console.log(C+" is painted");
	r=await p.evaluate(([C,first,pl,ST])=>{const P=PC120[C],o={};o.row=!!P;o.n=P?P.zones.length:0;o.first=P&&P.first;o.kind=(city90(C)||{}).kind;o.units=districtsOf(C).length;o.prov=(city90(C)||{}).prov;o.pl=P.place;
		o.state=P.zones.every(z=>z.state===ST&&(place90(z.id)||{}).prov===ST&&unit28(z.id).prov===ST&&unit28(z.id).city===C);o.back=pcCity120(pl)===C&&pcCity120(first)===C;
		o.st=P.zones.every(z=>{const S=streets91(z.id);return S&&S.length===8&&new Set(S).size===8;});const all=P.zones.flatMap(z=>streets91(z.id));o.stU=new Set(all).size===all.length;
		o.foc=P.zones.every(z=>{const f=focus119(z.id);return f&&f.m&&f.src!=="tags";});o.cfoc=(focus119(C)||{}).m;
		o.path=P.zones.every(z=>z.path&&z.path.length>40&&z.geo&&z.geo.poly.length>5);o.note=P.zones.every(z=>z.note&&z.note.length>40&&!/undefined/.test(z.note));
		o.dSeats=P.zones.every(z=>W2.bribes.filter(b=>b.scope==="d:"+z.id).length===3);
		o.pw=P.zones.every(z=>{const w=pw121(z.id,C);return w&&w.length===3;});o.out=OUT121.filter(O=>O.city===C).map(O=>O.n);o.orgs=OUT121.filter(O=>O.city===C&&!O.old).every(O=>orgs34().has(O.id));
		o.home=OUT121.filter(O=>O.city===C).every(O=>O.home.every(z=>P.zones.some(q=>q.id===z))&&pw121(O.home[0],C).some(x=>x[0]===O.oid));
		o.trees=OUT121.filter(O=>O.city===C&&!O.old).every(O=>{const B=tree118bOf(O.id);return B&&B.ppl&&B.ppl.length>5&&B.ppl.every(q=>!q||q.pid||P.zones.some(z=>z.id===q.dist)||!q.dist);});
		{const R=new Set(reg94().map(T=>T.id));o.raid=OUT121.filter(O=>O.city===C).every(O=>R.has("r94_"+slug34(C)+"_"+O.oid));}
		const L=locals91(C);o.loc=L.length;o.locU=new Set(L.map(x=>x.unit)).size;o.street=P.zones.every(z=>L.some(x=>x.unit===z.id&&x.kind==="street"));o.bg=L.slice(-6).every(x=>{const t=bg76(x.n);return t&&t.split(/(?<=[.!?])\s+/).length>=6&&!/undefined|NaN/.test(t);});
		o.roads=roads121(C).map(x=>x.to);o.sis=sisters121(C).map(x=>x.c);o.plan=mkPlan113(C).steps.length;{const E=places52();o.est=P.zones.filter(z=>E.some(x=>x.dist===z.id)).length;}
		o.reg=reg107(C);o.open=open90(C);o.hub=!!hubOf23(C);o.gen=hubOf23(C).gangs.slice(0,4).map(g=>g[0]);return o;},[C,first,pl,ST]);
	T(r.row&&r.n===NZ&&r.first===first&&r.kind==="district"&&r.units===NZ,C+": "+NZ+" districts, a district city");
	T(r.prov===ST&&r.state&&r.reg===ST,"every district lies in "+ST+" (the place table, the map unit, the capo's region)");T(r.back,"the old place "+r.pl+" and a district both lead to the city");
	T(r.path,"every district has its traced outline");T(r.note,"every district has its note");T(r.st&&r.stU,"eight real streets in every district, none twice in the city");T(r.foc,"a focus in every district (the city: "+r.cfoc+")");T(r.dSeats,"three officials in every district");
	T(r.pw,"three powers in every district");T(r.out.length>=6&&r.orgs&&r.trees,"its real outfits with their trees: "+r.out.join(", "));T(r.home,"every outfit holds its home district");T(r.raid,"every outfit has a house to raid");
	T(r.loc>=NZ&&r.locU===NZ&&r.street,r.loc+" locals, someone of the street in every one of the "+r.locU+" districts");T(r.bg,"the new locals have their six sentences");
	T(r.roads.length>=2&&r.sis.length>=1,"roads to "+r.roads.join(", ")+" · sister "+r.sis.join(", "));T(r.plan===7,"a master plan in seven steps");T(r.est===NZ,"an estate place in every district ("+r.est+")");
	T(r.hub&&r.open===false,"it opens by its hub's first-contact talks (closed in a new game); the streets: "+r.gen.join(", "));
	// on screen
	await p.evaluate(([C,first])=>{$("#modal").classList.remove("on");STK32.length=0;G.hub23=G.hub23||{};G.hub23[C]=G.hub23[C]||{open:1,d:G.day||0};if(typeof G.hub23[C]!=="object")G.hub23[C]={open:1};showTab("map");enterSD55(first,C);},[C,first]);await p.waitForTimeout(900);
	r=await p.evaluate(C=>({lv:G.ui.level,pc:G.ui.pc120,open:open90(C),pj:prjPlaces0().filter(x=>x.city===C&&x.kind==="district").length,img:[...document.querySelectorAll('image')].map(i=>i.getAttribute('href')||i.getAttribute('xlink:href')||"").filter(h=>/maps\//.test(h)).join(",")}),C);
	T(r.lv==="sd"&&r.pc===C&&r.open===true,"after the talks the painted level opens on "+C);T(new RegExp(img).test(r.img),"its own poster is on screen ("+r.img+")");T(r.pj===NZ,"once open, a project place in every district ("+r.pj+")");
	await p.screenshot({path:'shots/v127_'+img+'_'+H+'.png'});
	r=await p.evaluate(([C,first])=>{selectSD55(first);const P=document.querySelector('#dpanel');const t=P?P.textContent:"";return {t:t.slice(0,400),bad:/undefined|NaN|\[object|California/.test(t),has:t.length>80};},[C,first]);
	T(r.has&&!r.bad,"a district's panel reads clean and never says California");
	r=await p.evaluate(([C,first])=>{const o={};try{const b=buyBuilding("tapt",first);const own=G.own[G.own.length-1];o.ok=!!own&&own.dist===first;if(own){own.ready=0;o.city=cityOf90(own.dist);o.so=typeof soCity122==="function"?soCity122(own):"";o.st=typeof soState122==="function"?soState122(o.so||C):"";o.addr=own.addr;o.onSt=(ST120[first]||[]).some(x=>String(own.addr).endsWith(" "+x));}}catch(e){o.e=e.message;}return o;},[C,first]);
	T(r.ok&&r.city===C&&!r.e,"a trap house bought in "+first+" stands in "+C+(r.e?" — "+r.e:""));T(r.so===C&&r.st===ST,"its standing orders belong to the commander of "+r.so+" and the capo of "+r.st);T(r.onSt,"it stands on a street of its own district ("+r.addr+")");
	await p.evaluate(C=>{$("#modal").classList.remove("on");STK32.length=0;cityPop90(C);},C);await p.waitForTimeout(900);
	r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop');if(!P)return {no:1};const R=P.getBoundingClientRect();return {fit:R.bottom<=innerHeight+1&&R.top>=-1&&R.right<=innerWidth+1,bad:/undefined|NaN|\[object/.test(P.textContent),tabs:P.querySelectorAll('[data-t91]').length};});
	T(!r.no&&r.fit&&!r.bad&&r.tabs>=8,"the city page fits one view with its "+r.tabs+" tabs");
	await p.screenshot({path:'shots/v127_page_'+img+'_'+H+'.png'});
	await p.evaluate(C=>{$("#modal").classList.remove("on");STK32.length=0;cityPop90(C,"lnk");},C);await p.waitForTimeout(700);
	r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop');if(!P)return {no:1};const R=P.getBoundingClientRect();return {fit:R.bottom<=innerHeight+1&&R.right<=innerWidth+1,bad:/undefined|NaN|\[object/.test(P.textContent),rungs:P.querySelectorAll('.rg123').length,out:P.querySelectorAll('.lc123 [data-o34]').length};});
	T(!r.no&&r.fit&&!r.bad&&r.rungs===4&&r.out>=3,"the Links tab: four rungs and its outfits ("+r.out+"), one view");
	await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});}

console.log("New York names its boroughs");
r=await p.evaluate(()=>{const Z=PC120["New York City"].zones,B={};Z.forEach(z=>{B[z.boro]=(B[z.boro]||0)+1;});return {B,note:Z.every(z=>z.boro&&z.note.indexOf(z.boro+". ")===0),other:pcZones120().filter(z=>z.city!=="New York City").every(z=>!z.boro)};});
T(Object.keys(r.B).length===5&&r.B["Manhattan"]===7&&r.B["The Bronx"]===7&&r.B["Queens"]===7&&r.B["Brooklyn"]===8&&r.B["Staten Island"]===6,"five boroughs: "+Object.entries(r.B).map(x=>x[0]+" "+x[1]).join(" · "));
T(r.note&&r.other,"every New York district opens its note with its borough; no other city has one");

console.log("the late name book has a page a state: nobody old is renamed");
r=await p.evaluate(()=>{const o={};const last=n=>String(n).split(" ").slice(-1)[0];const PG={},ALL=new Set();let dup=0;
	Object.keys(LATE127).forEach(st=>{PG[st]=new Set();LATE127[st].mix.forEach(([k])=>LATE127[st][k].l.forEach(x=>{if(ALL.has(x))dup++;ALL.add(x);PG[st].add(x);}));});
	const CA=new Set();Object.values(LATE126N).forEach(P=>P.l.forEach(x=>{CA.add(x);if(ALL.has(x))dup++;}));o.dup=dup;o.sizes=Object.keys(PG).map(s=>s+" "+PG[s].size).join(" · ");
	o.mix=Object.values(LATE127).every(S=>Math.abs(S.mix.reduce((a,x)=>a+x[1],0)-1)<1e-9&&S.mix.every(([k])=>S[k]&&S[k].m.length>=8&&S[k].f.length>=8&&S[k].l.length>=12));
	const by={Florida:/^p90_d_mia_/,Michigan:/^p90_d_det_/,"New York":/^p90_d_nyc_/};o.n={};o.book=true;o.uniq=true;const late=[];
	Object.keys(by).forEach(st=>{const L=W2.bribes.filter(b=>by[st].test(b.id));late.push(...L);o.n[st]=L.length;if(!L.every(b=>PG[st].has(last(b.n))))o.book=false;});o.uniq=new Set(late.map(b=>b.n)).size===late.length;
	o.oldClean=W2.bribes.filter(b=>!late.includes(b)&&!b.x128).every(b=>!ALL.has(last(b.n)));
	const bg=[];Object.values(LATE127).forEach(S=>S.mix.forEach(([k])=>{const P=S[k];["m","f"].forEach(g=>P[g].forEach(n=>{if(gender53(n+" "+P.l[0])!==g)bg.push(n);}));}));o.bg=bg;
	o.eth=late.every(b=>["latino","white","asian","black","ital","slav"].includes(eth75(b.n)));o.ethMix=[...new Set(late.map(b=>eth75(b.n)))].sort().join(",");
	const mine={"Miami":"Florida","Detroit":"Michigan","New York City":"New York"};o.loc={};o.locOk=true;
	Object.keys(mine).forEach(c=>{const x=locals91(c).filter(q=>q.x118),nw=x.filter(q=>PG[mine[c]].has(last(q.n)));o.loc[c]=nw.length+" new, "+(x.length-nw.length)+" earlier";if(nw.length<5)o.locOk=false;if(x.some(q=>ALL.has(last(q.n))&&!PG[mine[c]].has(last(q.n))))o.locOk=false;});
	const others=[];cities90().forEach((C,c)=>{if(mine[c])return;if(locals91(c).some(q=>ALL.has(last(q.n))))others.push(c);});o.others=others;
	o.ca=W2.bribes.filter(b=>/^p90_d_(sa|sj)_/.test(b.id)).every(b=>CA.has(last(b.n)));
	const o128=q=>!/^(p|sp|lw)128_/.test(q.id||"");/* v128: the engine's people come from their state's page on purpose */o.pro=allPros41().filter(o128).some(q=>ALL.has(last(q.n)))||lawyers42().filter(o128).some(q=>ALL.has(last(q.n)))||sp46().filter(o128).some(q=>ALL.has(last(q.n)));
	const NEW=new Set(OUT121.filter(O=>["Miami","Detroit","New York City"].includes(O.city)&&!O.old).map(O=>O.id));const T=trees118b();let tl=0,nn=0;const used=new Set();let clash=0;
	Object.keys(T.o).forEach(id=>{const B=T.o[id];B.ppl.forEach((P,i)=>{let n="";try{n=name118b(B,i);}catch(e){}if(!n)return;if(ALL.has(last(n))||CA.has(last(n)))tl++;});});o.treeLate=tl;
	o.keys=[...orgs34().keys()];o.cul=["x121_zoe","x121_chaldean","x121_bath","x121_potato","x121_ghost","x121_rudaj","x121_westies","x121_corp"].map(id=>{const B=T.o[id];const e=[...new Set(B.ppl.filter(q=>q&&!q.pid).map(q=>q.e))].join("+");return id.slice(5)+":"+e;});
	o.old=["x_trinitarios"].map(id=>{const B=T.o[id];return B?[...new Set(B.ppl.filter(q=>q&&!q.pid).map(q=>q.e))].join("+"):"none";});
	o.order=fillOrder126().filter(x=>x[2]&&(typeof Z146==="undefined"||!Z146.has(x[0]))/* v146: the late cities come after them */).map(x=>x[0]+(x[3]?"+":""));return o;});
T(r.dup===0,"no surname stands on two pages, nor in California's ("+r.sizes+")");T(r.mix,"every page's mix adds up to 1 and every group has names enough");
T(r.n.Florida===42&&r.n.Michigan===54&&r.n["New York"]===105,"201 new district officials: Florida "+r.n.Florida+", Michigan "+r.n.Michigan+", New York "+r.n["New York"]);
T(r.book&&r.uniq,"each carries a surname from its own state's page, and no name twice");T(r.oldClean,"no older official has one (v128's engine seats aside)");T(r.ca,"Santa Ana's and San Jose's officials keep California's page");
T(!r.bg.length,"every first name of the pages reads as its gender"+(r.bg.length?": "+r.bg.join(","):""));T(r.eth,"the faces get their colour from the surname ("+r.ethMix+")");
T(r.locOk,"the district people come from their state's page — "+Object.entries(r.loc).map(x=>x[0]+": "+x[1]).join(" · "));
T(!r.others.length,"no other city has one of these names"+(r.others.length?": "+r.others.slice(0,4).join(","):""));T(!r.pro,"no older professional, lawyer or specialist has one (v128's engine people aside)");T(r.treeLate===0,"no tree has one (the outfits have their own pools)");
{const i=r.keys.indexOf("x121_spv"),tail=r.keys.slice(i+1,i+21);T(i>0&&tail.length===20&&tail[0]==="x121_zoe"&&tail[19]==="x121_westies"&&tail.every(k=>/^x121_/.test(k)),"the twenty new outfits stand at the end of the list, after San Jose's");}
T(r.cul.join(" ")==="zoe:black chaldean:latino bath:ital potato:slav ghost:asian rudaj:white westies:white corp:latino","the outfits' people look like their own: "+r.cul.join(" "));
T(r.order.join(" · ").indexOf("Miami")>=0&&r.order.filter(c=>c!=="Bogotá"&&c!=="Palermo"&&c!=="Tangier").length===5&&r.order.length<=8,"the five late cities of the United States keep their turn in the fill (and Bogotá since v151, Palermo since v152, Tangier since v154 — an older open city that got its map): "+r.order.join(" · "));
r=await p.evaluate(()=>{const snap=()=>JSON.stringify([W2.bribes.map(b=>b.n),[...cities90().keys()].map(c=>locals91(c).map(x=>x.n))]);const a=snap();WF118=null;const b=snap();return a===b;});
T(r,"a fresh fill gives the same names");

console.log("the map window, every tab, the old save");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof PC120!=='undefined');await mw.waitForTimeout(1800);
for(const [C,NZ,first,pl,ST,img] of CITIES){r=await mw.evaluate(([C,first])=>{try{enterSD55(first,C);}catch(e){return {e:e.message};}return {lv:G.ui.level,pc:G.ui.pc120,img:[...document.querySelectorAll('image')].map(i=>i.getAttribute('href')||"").join(",")};},[C,first]);await mw.waitForTimeout(700);
	T(!r.e&&r.lv==="sd"&&r.pc===C&&new RegExp(img).test(r.img),"the map window paints "+C+(r.e?": "+r.e:""));}
await mw.screenshot({path:'shots/v127_mapwin_'+H+'.png'});T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();
r=await p.evaluate(()=>{const bad=[];TABS.forEach(t=>{const id=Array.isArray(t)?t[0]:(t.id||t);try{showTab(id);}catch(e){bad.push(id+": "+e.message);}});showTab("map");return bad;});
T(!r.length,"every tab opens"+(r.length?": "+r[0]:""));
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v125;delete S.v121;S.own=(S.own||[]).filter(o=>!/^(mia|det|nyc)_/.test(o.dist));localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V125!=='undefined');await p2.waitForTimeout(2200);
r=await p2.evaluate(()=>({k:["Miami","Detroit","New York City"].map(c=>(city90(c)||{}).kind).join(),seats:W2.bribes.filter(b=>/^p90_d_(mia|det|nyc)_/.test(b.id)).length,page:(()=>{try{$("#modal").classList.remove("on");cityPop90("New York City","lnk");return !/undefined|NaN/.test(document.querySelector('#modal .pop').textContent);}catch(e){return e.message;}})()}));
T(r.k==="district,district,district"&&r.seats===201&&r.page===true,"an old save gets the three cities ("+r.k+", "+r.seats+" district seats) and New York's page reads clean");T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));
T(!errs.length,"no page errors"+(errs.length?": "+errs[0]:""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
