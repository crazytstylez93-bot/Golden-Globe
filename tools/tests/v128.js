// v128: Session C — New York's boroughs with their own names, an estate bought before its city was painted, the nine city links
// that were ⏳ Coming, about ten job-seekers in every city who stay, and the 400-people engine (golden rule 25.1).
// Run: node v128.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V128!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;const x=document.querySelector('#rc112');if(x)x.remove();const pp=$("#paper");if(pp)pp.classList.remove("on");});
await shut();await p.evaluate(()=>{G.cash=5e7;G.dirty=5e7;["Aldo Uno","Bruno Due","Carlo Tre","Dino Quattro","Enzo Cinque","Franco Sei","Gino Sette","Italo Otto"].forEach(n=>{G.crew.push(n);G.trust[n]=90;G.crewState[n]={st:"idle",until:0};});G.made=G.made||{};["Enzo Cinque","Franco Sei","Gino Sette","Italo Otto"].forEach(n=>G.made[n]=1);
	G.hub23=G.hub23||{};["San Diego","San Jose","Fresno"].forEach(c=>{G.hub23[c]=1;try{open121(c,1);}catch(e){}});
	window.buy128=(k,d)=>{const n0=G.own.length;for(const S of SPECS.filter(s=>s.k===k)){try{quiet13(()=>buyBuilding(S.id,d));}catch(e){}if(G.own.length>n0)break;}const o=G.own.length>n0?G.own[G.own.length-1]:null;if(o)o.ready=0;return o;};});let r;

console.log("New York's boroughs have their own names");
r=await p.evaluate(()=>{const P=PC120["New York City"],by={};P.zones.forEach(z=>{const w=pw121(z.id,"New York City").map(x=>x[0]);(by[z.boro]=by[z.boro]||[]).push(w);});
	const nm=f=>{const O=OUT121.find(o=>o.oid===f);return O?O.n:(FAC[f]||{n:f}).n;},top=Object.fromEntries(Object.entries(by).map(([b,L])=>{const c={};L.forEach(w=>w.forEach(f=>c[nm(f)]=(c[nm(f)]||0)+1));return [b,Object.keys(c).sort((x,y)=>c[y]-c[x])];}));
	const homeIn=(f,b)=>(homes121(f,"New York City")||[]).some(h=>SD_BY55.get(h).boro===b);
	return {top,ok:Object.entries(by).every(([b,L])=>L.every(w=>w.length===3&&homeIn(w[0],b))),si:by["Staten Island"].filter(w=>nm(w[0])==="New Springville Boys").length,bath:by["Staten Island"].concat(by["The Bronx"],by["Queens"],by["Manhattan"]).filter(w=>w.some(f=>nm(f)==="Bath Avenue Crew")).length,
		trin:by["Brooklyn"].concat(by["Staten Island"],by["Queens"]).filter(w=>w.some(f=>nm(f)==="Trinitarios")).length,orgs:orgs34().size,trees:Object.keys(trees118b().o).length,tail:[...orgs34().keys()].filter(k=>!/^x147_/.test(k)/* v147: the farm towns' outfits come after them */).slice(-2).join()};});
T(r.ok,"every district's first name has a home in its own borough");T(r.si===4,"the New Springville Boys come first in their four Staten Island districts ("+r.si+")");
T(r.bath===0,"the Bath Avenue Crew is named in Brooklyn only");T(r.trin===0,"the Trinitarios are named in Manhattan and the Bronx only");
T(r.orgs===266&&r.trees===266&&r.tail==="x121_springville,x121_spades","266 organisations and trees; the two outfits of v128 stand last before the farm towns' (v147) ("+r.tail+")");
console.log("    "+Object.entries(r.top).map(([b,L])=>b+": "+L.slice(0,4).join(", ")).join("\n    "));

console.log("an estate bought before its city was painted keeps a place");
r=await p.evaluate(()=>Object.keys(PC120).map(C=>{const k="c90:"+PC120[C].place,x=place52(k);return C+"="+(x&&x.city===C?"ok":"none");}).concat([String(place52("c90:nowhere")),String(place52("la:sla")&&place52("la:sla").key)]));
T(r.slice(0,-2).every(x=>/=ok$/.test(x)),"the old city-wide key of every painted city resolves to a place in that city ("+r.slice(0,-2).length+" cities)");T(r[r.length-2]==="null"&&r[r.length-1]==="la:sla","an unknown key is still nothing; other keys are untouched");
r=await p.evaluate(()=>{try{const L=market52().find(l=>/^pc:det_/.test(l.key))||market52().find(l=>/^pc:/.test(l.key));if(!L)return "no listing";const fake=Object.assign({},L,{key:"c90:oc_detroit"}),d=det52(fake);return d&&!/undefined|NaN/.test(JSON.stringify(d).slice(0,4000))?"ok":"bad";}catch(e){return "err "+e.message;}});
T(r==="ok"||r==="no listing","an old listing's details still build ("+r+")");

console.log("the 400-people engine");
r=await p.evaluate(()=>{const C=states128().map(count128),R=reg118(),X=W2.bribes.filter(b=>b.x128),F=fill128();const names=new Map();R.rows.forEach(x=>{if(x.src!=="tree")names.set(x.n,(names.get(x.n)||0)+1);});
	const mine=R.rows.filter(x=>x.src==="stay"||(x.ref&&x.ref.x128)),sent=s=>(String(s).match(/[.!?](\s|$)/g)||[]).length;
	const sample=k=>{const L=mine.filter(x=>x.src===k);return L.filter((x,i)=>i%Math.max(1,Math.floor(L.length/25))===0);},chk=k=>sample(k).every(x=>{const g=gender53(x.n),a=age44(x.n),bg=bg76(x.n);return (g==="m"||g==="f")&&a>=18&&a<=100&&sent(bg)>=6&&!/undefined|NaN|\{[A-Za-z]+\}/.test(bg)&&(x.src==="off"||ties118(x.n).length>0);});
	const late=new Set();Object.values(LATE127).forEach(S=>Object.values(S).forEach(P=>{if(P&&P.l)P.l.forEach(l=>late.add(l));}));
	return {C,x:X.length,ini:X.every(b=>/^\S+ [A-Z]\. \S/.test(b.n)),ids:X.every(b=>/^p90_[scy]_.*x128_[a-z]+_\d+$/.test(b.id))/* v146: y = a country with a page (Guatemala, Albania) */,price:X.every(b=>b.p>0&&b.t&&b.role),lateSur:X.filter(b=>late.has(b.n.split(" ").slice(-1)[0])||late.has(b.n.split(" ").slice(2).join(" "))).length,
		dup:mine.filter(x=>names.get(x.n)>1).length,off:chk("off"),pro:chk("pro"),sp:chk("sp"),law:chk("law"),stay:chk("stay"),pros:F.pro.length,sps:F.sp.length,laws:F.law.length,spM:F.sp.every(s=>gender53(s.n)==="m"),
		last:[allPros41(),sp46(),lawyers42()].every(L=>{const K=L.filter(q=>!q.x135)/* v135: a later order of people follows the engine's */;return K.slice(-1)[0].x128===1&&L.slice(0,K.length).every((q,i)=>q===K[i]);}),need:V128.need,met:F.pro.filter(q=>(G.v41.met||{})[q.id]).length};});
for(const c of r.C)T(c.tot>=r.need&&c.off>=150&&c.rec>=120&&c.pro>=50&&c.sp>=40&&c.law>=40,c.st+" holds "+c.tot+" people: "+c.off+" officials, "+c.rec+" recruits and job-seekers, "+c.pro+" professionals, "+c.sp+" specialists, "+c.law+" lawyers");
T(r.x>60&&r.ini&&r.ids&&r.price,r.x+" new officials, each with a middle initial, an id of its own and a price");T(r.lateSur===r.x,"every one carries a surname of its state's page");T(r.dup===0,"no new person shares a name with anyone");
T(r.off&&r.pro&&r.sp&&r.law&&r.stay,"gender, age, six sentences and a tie for the new officials, professionals, specialists, lawyers and job-seekers");T(r.spM,"the new specialists are men, as the old ones");
T(r.last,"the engine's people stand at the end of their lists, before the later orders of v135 ("+r.pros+" professionals, "+r.sps+" specialists, "+r.laws+" lawyers)");
r=await p.evaluate(()=>{const snap=()=>JSON.stringify([W2.bribes.map(b=>b.n),allPros41().map(x=>x.n),sp46().map(x=>x.n),lawyers42().map(x=>x.n),fill128().stay.map(x=>x.n+x.unit+x.tag)]);const a=snap();F128=null;allPros41().x128=0;sp46().x128=0;lawyers42().x128=0;RG118=null;const b=snap();genBribes();const c=snap();return [a===b,a===c,W2.bribes.filter(x=>x.x128).length];});
T(r[0]&&r[1],"a fresh fill and fresh seats give the same names ("+r[2]+" engine seats)");

console.log("ten people in every city who stay");
r=await p.evaluate(()=>{const F=fill128(),R=reg118(),bad=[];let n=0;cities90().forEach((C,c)=>{const L=(F.byCity.get(c)||[]).filter(s=>!s.rot);n++;if(L.length!==V128.stay)bad.push(c+" "+L.length);L.forEach(s=>{if(!C.units.includes(s.unit))bad.push(s.n+" unit");const S=streets91(s.unit)||[];if(S.length&&!S.includes(s.street))bad.push(s.n+" street");if(!TBY118[s.tag]||!TAGF125[s.tag])bad.push(s.n+" tag");const x=R.ix.get(s.n);if(!x||x.src!=="stay")bad.push(s.n+" row");});});
	const la=cityRecs125("Los Angeles"),G0=JSON.stringify(la.filter(c=>c.stay128).map(c=>c.n));return {n,bad:bad.slice(0,5),la:la.length,stay:la.filter(c=>c.stay128).length,ids:la.every(c=>/^c125_/.test(c.id)&&findRec125(c.id)===c),G0,ours:ourCities125().join()};});
T(r.n>=60&&!r.bad.length,"ten in each of the "+r.n+" cities, on a street of their own district, with a job tag"+(r.bad.length?": "+r.bad.join(" | "):""));
T(r.stay===10&&r.la===13&&r.ids,"Los Angeles offers the ten who stay and this month's three ("+r.la+")");const stay0=r.G0;
await p.evaluate(()=>{cityPop90("San Diego","ppl");});await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal .pop'),B=P.querySelector('.lw125');return {hire:B?B.querySelectorAll('[data-hr125]').length:0,more:(B&&B.querySelector('[data-lw128]')||{}).textContent||"",fit:P.getBoundingClientRect().bottom<=innerHeight+1&&P.scrollHeight<=P.clientHeight+2};});
T(r.hire===2&&/＋11 more/.test(r.more)/* v297: two whole names instead of six cut ones */,"the city page shows two and a button for the rest ("+r.more.trim()+")");T(r.fit,"the city page still fits one view");
await p.click('#modal [data-lw128]');await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal .pop.lw128p');if(!P)return {n:0};const R=P.getBoundingClientRect();return {n:P.querySelectorAll('[data-hr125]').length,fit:R.bottom<=innerHeight+1&&R.right<=innerWidth+1,txt:!/undefined|NaN/.test(P.textContent),small:[...P.querySelectorAll('small,a,button,p')].every(e=>parseFloat(getComputedStyle(e).fontSize)*(parseFloat(getComputedStyle(P).zoom)||1)>=12)};});
T(r.n===13&&r.fit&&r.txt&&r.small,"the popup lists all thirteen, readable, in one view");await p.screenshot({path:'shots/v128_seekers_'+H+'.png'});
r=await p.evaluate(async()=>{const b=document.querySelector('#modal .lw128p [data-hr125]'),id=b.dataset.hr125,c=findRec125(id),n0=G.crew.length;b.click();if(document.querySelector('#modal .pop.op204')){back110();await new Promise(r=>setTimeout(r,500));}/* v204: the FOR LIFE card opens on top of the list; ◀ BACK returns to it */return {n:c.n,stay:c.stay128,joined:G.crew.includes(c.n),plus:G.crew.length-n0,left:document.querySelectorAll('#modal .lw128p [data-hr125]').length,again:!!findRec125(id),g:gender53(c.n),age:age44(c.n)};});
T(r.joined&&r.plus===1&&r.left===12&&!r.again,"HIRE in the popup: "+r.n+" works for us and leaves the list");T((r.g==="m"||r.g==="f")&&r.age>=18,"hired, the person keeps a gender and an age ("+r.g+", "+r.age+")");await shut();
r=await p.evaluate(()=>{const P=recPool98({id:"x",role:"zz"}).map(x=>x.n),sd=cityRecs125("San Diego").map(c=>c.n),la=cityRecs125("Los Angeles").filter(c=>c.stay128).map(c=>c.n);return {la:la.filter(i=>P.includes(i)).length,laN:la.length,sd:sd.filter(i=>P.includes(i)).length};});
T(r.la===r.laN&&r.laN>=9&&r.sd===0,"the seat picker's Recruits list them where we hold a building ("+r.la+" of Los Angeles) and not elsewhere ("+r.sd+" of San Diego)");
r=await p.evaluate(s0=>{const d0=Math.floor(G.t);for(let d=d0+1;d<=d0+35;d++){G.t=d;dayTick(d);}$("#modal").classList.remove("on");STK32.length=0;const la=cityRecs125("Los Angeles");return {same:JSON.stringify(la.filter(c=>c.stay128).map(c=>c.n))===s0,n:la.length};},stay0);
T(r.same,"a month later the same ten are still looking for work in Los Angeles ("+r.n+" in all)");await shut();

console.log("rung 3 · a building here");
r=await p.evaluate(()=>{const c="San Diego",t0=truck80(c),f0=HUB31.fee;learn128("Los Angeles",c);learn128("Los Angeles",c);learn128("Los Angeles",c);const t1=truck80(c),R=road128("Los Angeles",c);
	G.stash.coke=(G.stash.coke||0)+60;const m0=G.cash+G.dirty+clean();const kg=ship31(c,"coke",10,1);const paid=m0-(G.cash+G.dirty+clean()),R2=road128("Los Angeles",c);G.v128.road[rk128("Los Angeles",c)].d-=70;const old=road128("Los Angeles",c);G.v128.road[rk128("Los Angeles",c)].d+=70;
	return {p0:t0.p,p1:t1.p,row:t1.rows.some(x=>/road knows us/.test(x[0])),n:R.n,fee:R.fee,kg,paid,want:Math.round(10*f0*(1-R.fee)),n2:R2.n,feeBack:HUB31.fee===f0,old:old.n};});
T(r.n===3&&r.p1<r.p0&&r.row,"three runs: the trucks are stopped less ("+r.p0+"% → "+r.p1+"%) and the row says why");T(r.kg>0&&Math.abs(r.paid-r.want)<=2&&r.feeBack,"the next load pays the lower fee ("+r.paid+" for "+r.kg+" kg) and the fee table is untouched");
T(r.n2===4&&r.old===0,"the run is learned (4) and forgotten after 60 days without one");
r=await p.evaluate(()=>{const A=buy128("trap","sla"),B=buy128("trap","sd_torrey");if(!A||!B)return {e:"no traps "+!!A+" "+!!B};window.B128=B.id;
	const idle=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle"&&!G.fam22.p[n]);const n=idle[0],m=idle[1];setLt37(A.id,n);const one=ltOf37(A)===n;const can=lt2Ok128(n,B),cands=lt2Cands128(B);setLt37(B.id,n);const two=ltOf37(B)===n&&ltOf37(A)===n;
	const C=buy128("trap","sd_mira");let third=null;if(C){setLt37(C.id,n);third=ltOf37(C)===n;if(third===false)rm45&&0;G.own=G.own.filter(o=>o.id!==C.id);}
	setLt37(B.id,"");const st=(G.crewState[n]||{}).st;return {one,can,cands:cands.join(),two,third,st,km:Math.round(km121("Los Angeles","San Diego")),n,B:B.id};});
T(!r.e&&r.one&&r.can&&r.two,"a Los Angeles lieutenant leads a second set in San Diego, "+r.km+" km away"+(r.e?": "+r.e:""));T(r.third===false,"never a third set");T(/^lieutenant/.test(r.st||""),"stepping down from one leaves him lieutenant of the other");
await p.evaluate(()=>{const B=G.own.find(o=>o.id===window.B128);G.sc24.crews.push({id:"cx128",trap:B.id,prod:"coke",kg:3,dist:B.dist,m:[],dealers:[],hustler:"",lookout:""});manage("crew","Lieutenants");});await p.waitForTimeout(900);
r=await p.evaluate(()=>{const S=document.querySelector('#v-crew .l2s128'),b=S&&S.querySelector('[data-l2128]');return {sec:!!S,btn:b?b.textContent.trim():"",tip:b?b.dataset.tip:""};});
T(r.sec&&/COVERS IT/.test(r.btn)&&/km away/.test(r.tip),"the Lieutenants page offers it in one click ("+r.btn+")");
if(r.sec){await p.click('#v-crew [data-l2128]');await p.waitForTimeout(700);r=await p.evaluate(()=>{const B=G.own.find(o=>o.id===window.B128);return {lt:ltOf37(B),gone:!document.querySelector('#v-crew [data-l2128="'+B.id+'|'+ltOf37(B)+'"]')};});T(!!r.lt&&r.gone,"one click seats "+r.lt+" there as well");}
await p.screenshot({path:'shots/v128_lieutenants_'+H+'.png'});await p.evaluate(()=>{G.sc24.crews=G.sc24.crews.filter(c=>c.id!=="cx128");});
r=await p.evaluate(()=>{const z=pcZones120().find(z=>z.city==="San Jose"&&focus119(z.id).m==="wash")||pcZones120().find(z=>z.city==="San Jose");let o=buy128("front",z.id);if(!o)return {e:"no front in "+z.id};
	WC128=null;const b=wash128(o),v=launderCap(o);const our=ourCities125().filter(c=>c!=="San Jose"&&reg107(c)==="California");const la=G.own.find(x=>GEO.dist[x.dist]&&launderCap(x)>0);return {b,v,our:our.join(),isW:washCity128("San Jose"),k:o.k,laB:la?wash128(la):null,laF:la?focus119(la.dist).m:""};});
T(!r.e&&r.isW&&r.b>0&&r.b<=.3,"a front in San Jose, a washing city, launders +"+Math.round((r.b||0)*100)+"% for our other California cities ("+r.our+")"+(r.e?": "+r.e:""));
r=await p.evaluate(()=>{const a=W2.bribes.find(b=>b.scope==="c:San Diego"&&b.role==="cc"),c=W2.bribes.find(b=>b.scope==="c:Fresno"&&b.role==="cc"),o=W2.bribes.find(b=>b.scope==="c:Fresno"&&b.role==="mayor");OT128=null;const p0=bprice(c),m0=bprice(o);G.payroll=G.payroll||{};const was=G.payroll[a.id];G.payroll[a.id]=G.payroll[a.id]||{since:G.t,p:a.p};OT128=null;
	const on=onPay(a.id);const p1=bprice(c),m1=bprice(o);return {on,p0,p1,m0,m1,t:talk128(c)};});
T(r.on&&r.p1<r.p0&&Math.abs(r.p1/r.p0-.9)<.03&&r.m1===r.m0,"a council member on the payroll in San Diego makes Fresno's council member 10% cheaper ("+r.p0+" → "+r.p1+"), and nobody else");
r=await p.evaluate(()=>{const V=v97Fix(),day=Math.floor(G.t),nb=roads121("San Diego").map(x=>x.to).find(c=>c!=="Los Angeles"&&!own123(c).length)||roads121("San Diego")[0].to;V.ar[nb]={at:day+50,done:0};hear128(day);const a1=V.ar[nb].at;hear128(day);return {nb,d:day+50-a1,from:V.ar[nb].h128,once:V.ar[nb].at===a1};});
T(r.d===20&&r.once&&!!r.from,"the rival cartel comes 20 days sooner to "+r.nb+" (it heard from "+r.from+"), once");

console.log("rung 4 · the crown");
r=await p.evaluate(()=>{v43cFix&&v43cFix();const SA="Santa Ana (Orange County)",b17=G.b17r22.crown;G.b17r22.crown="";const e0=echoSrc121(SA).u,sh0=shadow128(SA).join();G.v43c.crown["San Diego"]="Dino Quattro";SC128=null;const cr=crown43c("San Diego");const e1=echoSrc121(SA),far=shadow128("San Francisco").join();G.b17r22.crown=b17;
	return {cr:!!cr,sh0,d:Math.round((e1.u-e0)*10)/10,row:e1.rows.some(x=>x.c==="San Diego"&&x.r==="crown"),far,km:Math.round(km121("San Diego",SA))};});
T(r.cr&&r.sh0===""&&r.d===9&&r.row&&r.far==="","a crown in San Diego adds 9 to the echo of our name in Santa Ana, "+r.km+" km away, and nothing in San Francisco ("+JSON.stringify(r)+")");
r=await p.evaluate(()=>{const V=v128Fix(),day=Math.floor(G.t);const n=own123("San Diego").length;
	G.v43c.capo=[];const d0=G.dirty;tribute128(day);const none=G.dirty-d0;G.v43c.capo=[{n:"Enzo Cinque",c:"California",d:day}];const cp=capoIn128("California");const loy0=(G.recruits[cp]||{}).loy||0,m0=G.mstat.cities||0,d1=G.dirty;tribute128(day);
	return {n,none,cp:!!cp,paid:G.dirty-d1,want:n*V128.trib+own123("Los Angeles").length*(crown43c("Los Angeles")?V128.trib:0),book:(G.mstat.cities||0)-m0,loy:((G.recruits[cp]||{}).loy||0)-loy0,capoOk:capos43c().length};});
T(r.cp&&r.none===0&&r.paid===r.want&&r.book===r.paid&&r.paid>0,"no capo, no tribute; with a capo San Diego pays "+r.paid+" for its "+r.n+" buildings, booked as income");T(r.loy>=0,"the capo grows more loyal (+"+r.loy+")");
r=await p.evaluate(()=>{const cp=capoIn128("California");const o=G.own.find(x=>x.dist==="sd_torrey"),e0=fx38(o),t0=titles24(cp).some(t=>/State Crown/.test(t[1]));
	G.v43c.crown["Fresno"]="Franco Sei";G.v43c.crown["San Jose"]="Gino Sette";SC128=null;const sc=stCrown128("California"),e1=fx38(o),t1=titles24(cp).filter(t=>/State Crown/.test(t[1])).map(t=>t[1]).join();const a0=G.alerts.length;tribute128(Math.floor(G.t));
	return {sc:sc===cp,t0,t1,d:Math.round(((e1.out||0)-(e0.out||0))*100)/100,al:G.alerts.some(a=>/State Crown of California/.test(a.title||"")),fl:stCrown128("Florida")};});
T(r.sc&&!r.t0&&r.t1==="State Crown of California"&&r.d===.05&&r.al&&r.fl==="","three crowns in California make its capo the State Crown: the title, +5% on a building there, an alert");await shut();
r=await p.evaluate(()=>{const T=HS92.find(t=>!t.away)||HS92[0],pl={crew:[],veh:{},rl:[],vd:[],eq:{},dis:[],ms:{}};let M=[],e="";try{M=moves92(T,pl,"hide");}catch(x){e=x.message;}const m=M.find(x=>x.id==="refuge128"),run=moves92(T,pl,"run").some(x=>x.id==="refuge128");const c0=G.v43c.crown;G.v43c.crown={};const b17=G.b17r22.crown;G.b17r22.crown="";SC128=null;let m2=null;try{m2=moves92(T,pl,"hide").find(x=>x.id==="refuge128");}catch(x){}G.v43c.crown=c0;G.b17r22.crown=b17;
	return {e,ok:m&&m.ok,t:m&&m.t,b:m&&m.b,run,off:m2&&!m2.ok&&m2.why};});
T(!r.e&&r.ok&&r.b===12&&!r.run,"HIDE offers "+r.t+" (escape +12%), RUN does not"+(r.e?": "+r.e:""));T(/no other city/.test(r.off||""),"without a crowned city it is switched off and says why");
r=await p.evaluate(()=>{const day=Math.floor(G.t),V=v128Fix();const sis=sisters121("San Diego").map(s=>s.c);let c=openCases()[0];if(!c){case17Add("drug","A test case",30,"sd_torrey");c=openCases()[0];}if(!c)return {e:"no case"};c.dist="sd_torrey";const rat=addRat(c,{gang:Object.keys(FAC)[0]});if(!rat)return {e:"no rat"};
	const R=rats42().filter(x=>x.c===c);let hit=null,tries=0;const S=sis.filter(s=>own123(s).length);const h0={};(G.own||[]).forEach(o=>h0[o.dist]=G.heat[o.dist]||0);
	R.forEach(x=>{x.p.id=x.p.id||("t"+Math.random());});V.rat={};const sd0=G.seed;for(let i=0;i<40&&!hit;i++){tries++;V.rat={};G.seed=sd0+"|"+i;rats128(day);hit=Object.values(V.rat).find(x=>x.to)||null;}G.seed=sd0;const again=JSON.stringify(V.rat);rats128(day);
	return {sis:sis.join(),S:S.join(),hit,tries,once:JSON.stringify(V.rat)===again,heat:hit?(G.heat[G.own.find(o=>o.id===hit.b).dist]||0)-(h0[G.own.find(o=>o.id===hit.b).dist]||0):0,al:G.alerts.some(a=>/A rat in San Diego names a house/.test(a.title||""))};});
T(!r.e&&(!r.S||(r.hit&&r.heat>=1&&r.al&&r.once)),r.S?"a rat in San Diego names a house of ours in "+(r.hit&&r.hit.to)+" (after "+r.tries+" seeds): heat +"+Math.round(r.heat)+", an alert, once a rat":"no house of ours in the sister city ("+r.sis+"): nothing to name"+(r.e?": "+r.e:""));await shut();

console.log("the Links tab");
for(const C of ["San Diego","Los Angeles","Miami","Naples"]){await shut();await p.evaluate(c=>cityPop90(c,"lnk"),C);await p.waitForTimeout(600);
	r=await p.evaluate(()=>{const P=document.querySelector('#modal .pop'),G4=[...P.querySelectorAll('.rg123')],tx=G4.map(g=>g.textContent.replace(/\s+/g," ")),R=P.getBoundingClientRect();
		return {n:G4.length,soon:P.querySelectorAll('.lc123.sn').length&&/⏳/.test(P.textContent)?1:0,r3:["A road learns","One lieutenant, two towns","The washing city","Officials talk","The cartel hears"].every(t=>tx[2]&&tx[2].includes(t)),r4:["The crown's shadow","Tribute upward","State Crown","Refuge","Snitch chains"].every(t=>tx[3]&&tx[3].includes(t)),
			clean:!/undefined|NaN|\[object/.test(P.textContent),tips:[...G4[2].querySelectorAll('.lr123'),...G4[3].querySelectorAll('.lr123')].every(e=>(e.dataset.tip||"").length>20||/Our buildings|City Crown/.test(e.textContent)),fit:R.bottom<=innerHeight+1&&R.right<=innerWidth+1&&![...P.querySelectorAll('*')].some(e=>e.scrollHeight>e.clientHeight+6&&/(auto|scroll)/.test(getComputedStyle(e).overflowY)),t3:tx[2],t4:tx[3]};});
	T(r.n===4&&r.r3&&r.r4&&!r.soon,C+": five built links under rung 3, five rows under rung 4, nothing ⏳ coming");T(r.clean&&r.tips,C+": every row reads clean and has its tip");T(r.fit,C+": the tab fits one view");
	if(C==="San Diego"){T(/A road learns\s*\d+ runs?/.test(r.t3)&&/Tribute upward\s*\$[\d,.KM]+ a month/.test(r.t4)&&/State Crown\s*[^·]+· \+5%/.test(r.t4),"San Diego shows its runs, its tribute and the State Crown"+" — "+r.t3.slice(-330)+" || "+r.t4.slice(-420));await p.screenshot({path:'shots/v128_links_'+H+'.png'});}}
await shut();

console.log("the map window, every tab, the old save");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V128!=='undefined');await mw.waitForTimeout(1800);
r=await mw.evaluate(()=>{try{cityPop90("San Diego","lnk");const P=document.querySelector('#modal .pop'),a=/A road learns/.test(P.textContent)&&!/undefined|NaN/.test(P.textContent);$("#modal").classList.remove("on");cityPop90("San Diego","ppl");const b=!document.querySelector('#modal [data-hr125]');$("#modal").classList.remove("on");return [a,b,states128().map(count128).every(c=>c.tot>=400)];}catch(e){return [e.message];}});
T(r[0]===true&&r[1]&&r[2],"the map window shows the links, offers no HIRE and counts the same people"+(r.length===1?": "+r[0]:""));T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();
r=await p.evaluate(()=>{const bad=[];TABS.forEach(t=>{const id=Array.isArray(t)?t[0]:(t.id||t);try{showTab(id);}catch(e){bad.push(id+": "+e.message);}});["Professionals","Specialists","Lawyers","Rolodex","Lieutenants"].forEach(s=>{try{manage("crew",s);}catch(e){bad.push(s+": "+e.message);}});try{manage("fin","Bribes & Law");}catch(e){bad.push("law: "+e.message);}showTab("map");return bad;});
T(!r.length,"every tab and the Recruiting pages open"+(r.length?": "+r[0]:""));
await p.evaluate(()=>{/* v252: the first page saves by itself too: its own save must not land on this one, and its clock must stand while the names are read */pause();save=function(){};});
const names=await p.evaluate(()=>JSON.stringify([W2.bribes.map(b=>b.id+"|"+b.n),fill128().stay.map(x=>x.id+"|"+x.n),allPros41().filter(x=>x.x128).map(x=>x.id+"|"+x.n)]));
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v128;S.playing=false;/* v161: a running clock can reach the 1st, and a career or a vote hands a seat to a new name before the names are compared */window.sv128=JSON.stringify(S);localStorage.setItem(SAVE_KEY,sv128);});
for(let i=0,st=0;i<30&&st<4;i++){await p.waitForTimeout(500);st=await p.evaluate(()=>{if(localStorage.getItem(SAVE_KEY)===sv128&&!localStorage.getItem(ZK31))return 1;localStorage.removeItem(ZK31);/* the packed save wins over the plain one */localStorage.setItem(SAVE_KEY,sv128);return 0;})?st+1:0;}
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V128!=='undefined');await p2.waitForTimeout(2200);
r=await p2.evaluate(nm=>{const now=JSON.stringify([W2.bribes.map(b=>b.id+"|"+b.n),fill128().stay.map(x=>x.id+"|"+x.n),allPros41().filter(x=>x.x128).map(x=>x.id+"|"+x.n)]);const d0=Math.floor(G.t);let e="";try{for(let d=d0+1;d<=d0+32;d++){G.t=d;dayTick(d);}}catch(x){e=x.message;}$("#modal").classList.remove("on");const A=JSON.parse(nm),B=JSON.parse(now),df=A.map((L,i)=>[L.length,B[i].length,L.filter(x=>!B[i].includes(x)).slice(0,4),B[i].filter(x=>!L.includes(x)).slice(0,4)]);return {df,day:d0,same:now===nm,v:!!G.v128,e,lt:Object.keys(G.v37.lt).length,page:(()=>{try{cityPop90("San Diego","lnk");return !/undefined|NaN/.test(document.querySelector('#modal .pop').textContent);}catch(x){return x.message;}})()};},names);
T(r.same,"after a reload every official, job-seeker and professional has the same name"+(r.same?"":" "+JSON.stringify([r.day,r.df])));T(r.v&&!r.e&&r.page===true,"a save without v128 loads, runs a month and shows the links"+(r.e?": "+r.e:""));T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));
console.log("a page for a country (a throwaway page for Canada): the engine fills it and renames nobody");
r=await p2.evaluate(()=>{const o={};try{genBribes();F128=null;RG118=null;/* a fresh list first: the month that ran may have changed a seat's holder */const seats=new Map(W2.bribes.map(b=>[b.id,b.n])),stay=JSON.stringify(fill128().stay.filter(x=>!x.rot).map(x=>x.id+"|"+x.n)),pro=JSON.stringify(allPros41().map(x=>x.id+"|"+x.n));
	const P=JSON.parse(JSON.stringify(LATE127["New York"]));P.mix.forEach(([k])=>{P[k].l=P[k].l.map(x=>"Di"+x.toLowerCase());});LATE127["Canada"]=P;genBribes();F128=null;RG118=null;const c=count128("Canada");o.c=c;
	o.y=W2.bribes.filter(b=>b.x128&&b.scope==="y:Canada").length;o.cs=W2.bribes.filter(b=>b.x128&&/^c:/.test(b.scope)&&(city90(b.scope.slice(2))||{}).ctry==="Canada").length;/* v146: Italy had nine cities; v152: Italy holds its share by its 126 district officials, so the throwaway page moved to Canada (three cities, no map) */let ren=0;seats.forEach((n,id)=>{const b=W2.bribes.find(x=>x.id===id);if(!b||b.n!==n)ren++;});o.ren=ren;
	o.kept=JSON.stringify(fill128().stay.filter(x=>!x.rot).map(x=>x.id+"|"+x.n))===stay;const now=allPros41().map(x=>x.id+"|"+x.n);o.pros=JSON.parse(pro).every(x=>now.includes(x));
	o.from=sp46().filter(s=>/^sp128_canada/.test(s.id)).every(s=>/, Canada$/.test(s.from));o.reg=reg118().rows.filter(x=>x.ref&&x.ref.x128&&/canada/.test((x.ref.id||x.id||""))).length;o.why=[ren,o.kept,o.pros].join(",");delete LATE127["Canada"];}catch(e){o.err=String(e.message||e);}return o;});
T(!r.err&&r.c&&r.c.tot>=400&&r.c.off>=150&&r.c.pro>=50&&r.c.sp>=40&&r.c.law>=40,"a country with a page holds "+(r.c?r.c.tot:"?")+" people: "+(r.c?[r.c.off,r.c.rec,r.c.pro,r.c.sp,r.c.law].join(" / "):r.err));
T(r.y>=20&&r.cs>=20,"its national seats stand in y:Canada ("+r.y+") and its cities gain seats ("+r.cs+")");T(r.ren===0&&r.kept&&r.pros,"no official, no job-seeker who stays and no professional is renamed by the new page"+(r.ren===0&&r.kept&&r.pros?"":" ("+r.why+")"));T(r.from&&r.reg>=100,"its specialists come from Canada, and its people stand in the Registry ("+r.reg+")");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,2).join(" | "):""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
