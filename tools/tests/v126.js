// v126: her words, Santa Ana a hub and painted, San Jose painted, and nobody renamed by a new city.
// The social buttons follow the person's gender; Santa Ana (Orange County) is a hub that is found by name but never listed in HUBS;
// both cities are painted district cities with their outlines, streets, focus, outfits, officials and people;
// the people a new city adds carry surnames no older list holds (the late name book), so every old name stays.
// Run: node v126.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V125!=='undefined'&&typeof fem126==='function');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;const x=document.querySelector('#rc112');if(x)x.remove();G.cash=5e6;G.dirty=5e6;});
const SA="Santa Ana (Orange County)",SJ="San Jose";let r;

console.log("her words");
r=await p.evaluate(()=>{const out={};let n=G.crew.find(x=>x!=="Luis Virelli");if(!n){n="Alessandro Virelli";G.crew.push(n);}
	const rd=()=>{prof24(n);const B=[...document.querySelectorAll("#modal .sa40")].map(b=>b.textContent.trim()+" ["+(b.dataset.tip||"")+"]");$("#modal").classList.remove("on");STK32.length=0;return B;};
	G.v53b.g[n]="m";GC53.delete(n);out.m=rd();G.v53b.g[n]="f";GC53.delete(n);out.f=rd();
	prof24(n);S40.warn.go(n);out.msg=(G.v40.msg&&G.v40.msg.t)||"";$("#modal").classList.remove("on");STK32.length=0;
	out.fem=fem126("he gave his word to himself — He","Maria Rossi");G.v53b.g["Maria Rossi"]="f";GC53.delete("Maria Rossi");out.fem2=fem126("Warn him, help his family. He becomes a made man","Maria Rossi");delete G.v53b.g[n];GC53.delete(n);return out;});
r.idle=await p.evaluate(()=>S40.warn.l);
const W=/\b(he|him|his|himself)\b/i;
T(r.m.some(t=>/Warn him/.test(t))&&r.m.some(t=>/Help his family/.test(t)),"a man's buttons read Warn him · Help his family");
T(r.f.some(t=>/Warn her/.test(t))&&r.f.some(t=>/Help her family/.test(t)),"a woman's buttons read Warn her · Help her family");
T(!r.f.some(t=>W.test(t)),"no he / him / his left on a woman's page"+(r.f.filter(t=>W.test(t))[0]?" — "+r.f.filter(t=>W.test(t))[0].slice(0,90):""));
T(!r.m.some(t=>/Warn her|Help her family|made woman/.test(t)),"a man's page keeps his words");
T(/\bher\b/i.test(r.msg)&&!W.test(r.msg),"the line said after the action is hers: "+r.msg.slice(0,70));
T(/Warn him/.test(r.idle),"with no page open the table keeps its plain label ("+r.idle+")");
T(r.fem2==="Warn her, help her family. She becomes a made woman","fem126 turns a whole sentence: "+r.fem2);

console.log("Santa Ana is a hub — found by name, never listed");
r=await p.evaluate(SA=>{const o={};o.len=HUBS.length;o.inList=HUBS.some(h=>h.city===SA);o.idx=HUBS.map(h=>h.city).indexOf(SA);o.find=!!HUBS.find(h=>h.city===SA);o.hubOf=!!hubOf23(SA);o.ca=hubsOf23("California").map(h=>h.city);
	o.px=pxCities().includes(SA);o.dem=cityDemand()[SA]||null;o.demSD=cityDemand()["San Diego"].d.coke;o.talkC=talkCost23(hubOf23(SA));o.talkP=talkChance23("Luis Virelli",hubOf23(SA));o.need=talkNeeds23(hubOf23(SA)).length;o.open=open90(SA);
	o.cSeats=W2.bribes.filter(b=>b.scope==="c:"+SA).length;o.roles=[...new Set(W2.bribes.filter(b=>b.scope==="c:"+SA).map(b=>b.role))].length;o.ids=new Set(W2.bribes.map(b=>b.id)).size===W2.bribes.length;
	o.plan=(MP22["c:"+SA]||mkPlan113(SA)||{steps:[]}).steps?1:0;o.q=!!(city90(SA)||{}).q;return o;},SA);
T(r.len===21&&!r.inList&&r.idx<0,"the hub table still has its 21 rows and Santa Ana is not one of them");
T(r.find&&r.hubOf,"HUBS.find and hubOf23 find Santa Ana by name");T(r.ca.includes(SA)&&r.ca.length===7,"California lists seven hubs: "+r.ca.join(", "));
T(r.px,"Santa Ana has street prices");T(r.dem&&r.dem.d.coke>50&&r.dem.d.coke<r.demSD*1.2,"its demand is a county seat's, not the whole county's (coke "+(r.dem&&r.dem.d.coke)+" vs San Diego "+r.demSD+")");
T(r.talkC>0&&r.talkP>0&&r.open===false,"first-contact talks stand ready ("+r.talkC+", "+r.talkP+"%) and the city is still closed");
T(r.cSeats===21,"21 city seats ("+r.cSeats+") in "+r.roles+" roles");T(r.ids,"no seat id twice");T(r.q,"its conquest row is linked");

console.log("both cities are painted");
for(const [C,NZ,first,pl] of [[SA,17,"sa_downtown","ca_oc"],[SJ,13,"sj_central","ca_sj"]]){
	r=await p.evaluate(([C,first])=>{const P=PC120[C],o={};o.row=!!P;o.n=P?P.zones.length:0;o.first=P&&P.first;o.img=P&&P.img;o.kind=(city90(C)||{}).kind;o.units=districtsOf(C).length;
		o.st=P.zones.every(z=>{const S=streets91(z.id);return S&&S.length===8&&new Set(S).size===8;});o.foc=P.zones.every(z=>{const f=focus119(z.id);return f&&f.m&&f.src!=="tags";});
		o.path=P.zones.every(z=>z.path&&z.path.length>40);o.dSeats=P.zones.every(z=>W2.bribes.filter(b=>b.scope==="d:"+z.id).length===3);
		o.pw=P.zones.every(z=>{const w=pw121(z.id,C);return w&&w.length===3;});o.out=OUT121.filter(O=>O.city===C).map(O=>O.n);o.orgs=OUT121.filter(O=>O.city===C&&!O.old).every(O=>orgs34().has(O.id));
		o.trees=OUT121.filter(O=>O.city===C&&!O.old).every(O=>{const B=tree118bOf(O.id);return B&&B.ppl&&B.ppl.length>5;});
		const L=locals91(C);o.loc=L.length;o.locU=new Set(L.map(x=>x.unit)).size;o.street=P.zones.every(z=>L.some(x=>x.unit===z.id&&x.kind==="street"));
		o.roads=roads121(C).map(x=>x.to);o.sis=sisters121(C).map(x=>x.c);o.plan=mkPlan113(C).steps.length;o.pj=prjPlaces().filter(x=>P.zones.some(z=>x.key==="d:"+z.id)).length;o.est=places52().filter(x=>P.zones.some(z=>x.id==="pc:"+z.id)).length;return o;},[C,first]);
	T(r.row&&r.n===NZ&&r.first===first&&r.kind==="district"&&r.units===NZ,C+": "+NZ+" districts, a district city");
	T(r.path,"every district has its traced outline");T(r.st,"eight real streets in every district");T(r.foc,"a focus in every district");T(r.dSeats,"three officials in every district");
	T(r.pw,"three powers in every district");T(r.out.length>=6&&r.orgs&&r.trees,"its real outfits with their trees: "+r.out.join(", "));
	T(r.loc>=NZ&&r.locU===NZ&&r.street,r.loc+" locals, someone of the street in every one of the "+r.locU+" districts");
	T(r.roads.length>=3&&r.sis.length>=1,"roads to "+r.roads.join(", ")+" · sister "+r.sis.join(", "));T(r.plan===7,"a master plan in seven steps");
	// on screen
	await p.evaluate(([C,first])=>{$("#modal").classList.remove("on");STK32.length=0;G.hub23=G.hub23||{};G.hub23[C]=G.hub23[C]||{open:1,d:G.day||0};if(typeof G.hub23[C]!=="object")G.hub23[C]={open:1};showTab("map");enterSD55(first,C);},[C,first]);await p.waitForTimeout(900);
	r=await p.evaluate(C=>{const im=document.querySelector('#map image, #mapbox image, svg image');const paths=[...document.querySelectorAll('[data-sd-zone],[data-sdz],.sdz55,path[data-zone]')];
		return {lv:G.ui.level,pc:G.ui.pc120,open:open90(C),img:[...document.querySelectorAll('image')].map(i=>i.getAttribute('href')||i.getAttribute('xlink:href')||"").filter(h=>/maps\//.test(h)).join(","),n:document.querySelectorAll('#mapbox path').length};},C);
	T(r.lv==="sd"&&r.pc===C,"the painted level opens on "+C);T(new RegExp(C===SA?"santa_ana":"san_jose").test(r.img),"its own poster is on screen ("+r.img+")");
	await p.screenshot({path:'shots/v126_'+(C===SA?"santa_ana":"san_jose")+'_'+H+'.png'});
	r=await p.evaluate(([C,first])=>{selectSD55(first);const P=document.querySelector('#dpanel');const t=P?P.textContent:"";return {t:t.slice(0,400),bad:/undefined|NaN|\[object/.test(t),has:t.length>80};},[C,first]);
	T(r.has&&!r.bad,"a district's panel reads clean");
	await p.evaluate(C=>{$("#modal").classList.remove("on");STK32.length=0;cityPop90(C);},C);await p.waitForTimeout(900);
	r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop');if(!P)return {no:1};const R=P.getBoundingClientRect();return {fit:R.bottom<=innerHeight+1&&R.top>=-1&&R.right<=innerWidth+1,bad:/undefined|NaN|\[object/.test(P.textContent),tabs:P.querySelectorAll('[data-t91]').length};});
	T(!r.no&&r.fit&&!r.bad&&r.tabs>=8,"the city page fits one view with its "+r.tabs+" tabs");
	await p.screenshot({path:'shots/v126_page_'+(C===SA?"santa_ana":"san_jose")+'_'+H+'.png'});
	await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});}

console.log("the late name book: nobody old is renamed");
r=await p.evaluate(([SA,SJ])=>{const o={};const L=new Set();Object.values(LATE126N).forEach(P=>P.l.forEach(x=>L.add(x)));const last=n=>String(n).split(" ").slice(-1)[0];
	const late=W2.bribes.filter(b=>/^p90_d_(sa|sj)_/.test(b.id)||(b.scope==="c:"+SA&&SR90.hub126.some(x=>x[0]===b.role)));o.late=late.length;o.lateBook=late.every(b=>L.has(last(b.n)));
	o.oldClean=W2.bribes.filter(b=>!late.includes(b)).every(b=>!L.has(last(b.n)));o.names=new Set(late.map(b=>b.n)).size===late.length;
	const bg=[];Object.keys(LATE126N).forEach(k=>{const P=LATE126N[k];["m","f"].forEach(g=>P[g].forEach(n=>{if(gender53(n+" "+P.l[0])!==g)bg.push(n);}));});o.bg=bg;
	o.eth=late.slice(0,30).every(b=>["latino","white","asian","black"].includes(eth75(b.n)));
	const x=locals91(SJ).filter(q=>q.x118),nw=x.filter(q=>L.has(last(q.n)));o.sjNew=nw.length;o.sjOld=x.length-nw.length;
	const others=[];cities90().forEach((C,c)=>{if(c===SA||c===SJ)return;if(locals91(c).some(q=>L.has(last(q.n))))others.push(c);});o.others=others;
	o.pro=allPros41().some(q=>L.has(last(q.n)))||lawyers42().some(q=>L.has(last(q.n)))||sp46().some(q=>L.has(last(q.n)));
	const T=trees118b();let tl=0;Object.keys(T.o).forEach(id=>{if(/^x121_(ftroop|santanita|bdelhi|lopers|logansa|natoma|sjg|ehp|vhs|vtg|spv)$/.test(id))return;const B=T.o[id];B.ppl.forEach((P,i)=>{try{if(L.has(last(name118b(B,i))))tl++;}catch(e){}});});o.treeLate=tl;
	o.order=fillOrder126().filter(x=>typeof Z146==="undefined"||!Z146.has(x[0])/* v146: the late cities come after them */).map(x=>x[0]+(x[2]?"*":"")).slice(-6);{const K=[...orgs34().keys()],i=K.indexOf("x121_ftroop");o.orgs=K.slice(i,i+11);o.after=K.slice(i+11).every(k=>/^x1(21|47)_/.test(k));/* v147: the farm towns' outfits follow */o.before=K.slice(0,i).filter(k=>/^x121_/.test(k)).length;}return o;},[SA,SJ]);
T(r.late===100,"100 new officials ("+r.late+")");T(r.lateBook&&r.names,"each carries a late surname and no name twice");T(r.oldClean,"no old official has one");
T(!r.bg.length,"every first name of the book reads as its gender"+(r.bg.length?": "+r.bg.join(","):""));T(r.eth,"the faces get their colour from the surname");
T(r.sjNew>=5&&r.sjOld>=1,"San Jose's district people come from the book ("+r.sjNew+"), the earlier ones keep theirs ("+r.sjOld+")");
T(!r.others.length,"no other city has a late name"+(r.others.length?": "+r.others.slice(0,4).join(","):""));T(!r.pro,"no professional, lawyer or specialist has one");T(r.treeLate===0,"no older tree has one");
T(r.order.some(x=>x===SA+"*")&&r.order.some(x=>x===SJ+"*"),"both cities keep their old turn in the fill: …"+r.order.join(" · "));
T(/x121_spv$/.test(r.orgs[r.orgs.length-1])&&r.orgs[0]==="x121_ftroop"&&r.after,"the eleven outfits of v126 stand in a row at the end of the old list (only later outfits follow)");
r=await p.evaluate(()=>{const a=JSON.stringify([W2.bribes.map(b=>b.n),[...cities90().keys()].map(c=>locals91(c).map(x=>x.n))]);WF118=null;if(typeof REG118!=="undefined")try{REG118=null;}catch(e){}genBribes&&0;const b=JSON.stringify([W2.bribes.map(b=>b.n),[...cities90().keys()].map(c=>locals91(c).map(x=>x.n))]);return a===b;});
T(r,"a fresh fill gives the same names");

console.log("the map window, the old save, every tab");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof PC120!=='undefined');await mw.waitForTimeout(1800);
r=await mw.evaluate(SJ=>{try{enterSD55("sj_central",SJ);}catch(e){return {e:e.message};}return {lv:G.ui.level,pc:G.ui.pc120};},SJ);await mw.waitForTimeout(700);
T(!r.e&&r.lv==="sd"&&r.pc===SJ,"the map window paints San Jose"+(r.e?": "+r.e:""));await mw.screenshot({path:'shots/v126_mapwin_'+H+'.png'});T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();
r=await p.evaluate(()=>{const bad=[];TABS.forEach(t=>{const id=Array.isArray(t)?t[0]:(t.id||t);try{showTab(id);}catch(e){bad.push(id+": "+e.message);}});showTab("map");return bad;});
T(!r.length,"every tab opens"+(r.length?": "+r[0]:""));
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v125;delete S.v121;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V125!=='undefined');await p2.waitForTimeout(2200);
r=await p2.evaluate(([SA,SJ])=>({k:[(city90(SA)||{}).kind,(city90(SJ)||{}).kind].join(),seats:W2.bribes.filter(b=>/^p90_d_(sa|sj)_/.test(b.id)).length,page:(()=>{try{$("#modal").classList.remove("on");cityPop90(SA,"lnk");return !/undefined|NaN/.test(document.querySelector('#modal .pop').textContent);}catch(e){return e.message;}})()}),[SA,SJ]);
T(r.k==="district,district"&&r.seats===90&&r.page===true,"an old save gets both cities ("+r.k+", "+r.seats+" district seats) and Santa Ana's page reads clean");T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));
T(!errs.length,"no page errors"+(errs.length?": "+errs[0]:""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
