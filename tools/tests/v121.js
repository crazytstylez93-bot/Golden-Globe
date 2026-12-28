// v121: the city links — roads and sister cities, the echo of a name, the state's word, family across the map, letters of introduction,
// sister chapters that remember, news that travels, prices that ripple, heat that follows our cargo, the real local outfits, the mother chapters.
// Run: node v121.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V121!=='undefined');await p.waitForTimeout(1500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();});await p.waitForTimeout(600);
const day=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}},n||1);

console.log("roads and sister cities");
let r=await p.evaluate(()=>{const us=[];cities90().forEach((C,n)=>{if(C.ctry===USA23)us.push([n,roads121(n).length]);});const all=[];cities90().forEach((C,n)=>all.push([n,roads121(n).length]));
	return {la:roads121("Los Angeles").map(e=>e.to+" "+e.road),us,none:all.filter(x=>!x[1]).map(x=>x[0]),hop:[hop121("Los Angeles","San Diego"),hop121("Los Angeles","Tijuana"),hop121("Fresno","San Francisco"),hop121("Los Angeles","Miami")],
		km:[km121("Los Angeles","San Diego"),km121("Detroit","Chicago")],sis:["Los Angeles","San Diego","Fresno","San Jose","San Bernardino","Miami","Detroit","Las Vegas"].map(c=>c+": "+sisters121(c).map(s=>s.c).join(" + ")),
		sym:[...roadMap121()].every(([a,L])=>L.every(e=>roads121(e.to).some(x=>x.to===a)))};});
T(r.la.length>=4&&r.la.includes("San Diego I-5")&&r.la.includes("Fresno SR-99")&&new Set(r.la).size===r.la.length,"Los Angeles has its roads ("+r.la.length+"; US-101 to San Jose since v126): "+r.la.join(", "));
T(r.us.every(x=>x[1]>0),"every US city is on a road ("+r.us.length+" cities)");T(r.none.length<=5/* v146: Manaus (the Amazon) and Bissau stand as far from every other city as Lagos and Auckland */,"cities with no road (islands): "+(r.none.join(", ")||"none"));T(r.sym,"every road runs both ways");
T(r.hop.join()==="1,2,2,9","one road to San Diego, two to Tijuana, two from Fresno to San Francisco, none near Miami");T(r.km[0]>150&&r.km[0]<210&&r.km[1]>350&&r.km[1]<420,"distances: LA–San Diego "+r.km[0]+" km, Detroit–Chicago "+r.km[1]+" km");
T(r.sis[0]==="Los Angeles: San Diego"&&r.sis[2]==="Fresno: San Jose"&&/Santa Ana.*Las Vegas|Las Vegas.*Santa Ana/.test(r.sis[4])&&/^Miami: New York City( \+|$)/.test(r.sis[5])/* v150: a later painted city may take Miami for a sister too */&&r.sis[6]==="Detroit: Chicago","sister cities: "+r.sis.slice(0,7).join(" · "));

console.log("the real local outfits");
r=await p.evaluate(()=>{const O=[...orgs34().values()],ids=O.map(o=>o.id),nw=O.filter(o=>o.loc121),T0=trees118b();
	const pw=z=>findPlace(z).pw.map(x=>(FAC[x[0]]||{}).n+":"+x[1]);
	const rb=relOf("x121_logan");/* v243: it starts low */addRel("x121_logan",12);const o=org34o("x121_logan");
	return {want:OUT121.filter(O=>O.id).length,n:nw.length,last:ids.slice(-nw.length).every(id=>/^x1(21|47)_/.test(id))/* v147: the farm towns' outfits follow */,names:nw.map(o=>o.n),trees:Object.keys(T0.o).length,hid:Object.keys(FAC).some(k=>/^x121_|^x147_|^x_/.test(k)),facN:FAC.x121_logan.n,
		sd:hubOf23("San Diego").gangs.slice(0,4).map(g=>g[0]+g[1]),fr:hubOf23("Fresno").gangs.slice(0,3).map(g=>g[0]+g[1]),old:hubOf23("San Diego").gangs0.length,
		barrio:pw("sd_barrio"),ysidro:pw("sd_ysidro"),roose:pw("fr_roose"),west:pw("fr_west"),sw:pw("fr_sw"),ctl:control("sd_barrio").reduce((s,x)=>s+x.p,0),all:[...SD_BY55.values()].every(z=>z.pw.length===3&&z.pw.every(x=>FAC[x[0]]&&x[1]===5)),
		logan:T0.o.x121_logan.units.map(unm118b),ld:T0.o.x121_logan.ppl[0].dist,bull:T0.o.x_fresno_bulldogs.units.map(unm118b).pop(),asn:T0.o.x121_obs.nk,
		rb,rel:[relOf("x121_logan"),rel82(o),G.rel.x121_logan],raid:reg94().filter(T=>/_x1(21|47)_/.test(T.id)).length,cityInfo:cityInfo({city:"San Diego",state:"California"}).gang,aff:hubGangs30("San Diego").slice(0,2).map(g=>g[0])};});
T(r.n===r.want&&r.n>=13&&r.last,r.n+" new organisations, at the end of the list: "+r.names.join(", "));T(r.trees===76+r.want,r.trees+" trees (76 + "+r.want+")");T(!r.hid&&r.facN==="Logan Heights","the outfits are hidden rows of FAC: no list or seeded pick changes");
T(r.sd[0]==="Logan Heights5"&&r.fr[0]==="Fresno Bulldogs5"&&r.old===26,"the hub lists: "+r.sd.join(", ")+" · "+r.fr.join(", "));
T(/Logan Heights/.test(r.barrio[0])&&r.ysidro.some(x=>/Sidro/.test(x))&&/Bulldogs/.test(r.roose[0])&&r.west.some(x=>/Norteños/.test(x))&&/Dog Pound/.test(r.sw[0]),"district powers by district: Barrio Logan "+r.barrio.join(", ")+" · West Fresno "+r.sw.join(", "));
T(r.all&&Math.abs(r.ctl-7.5)<.01,"every painted district has three powers at 5 (control totals unchanged)");
T(/Barrio Logan/.test(r.logan[0])&&r.ld==="sd_barrio"&&/Roosevelt/.test(r.bull),"sets live in their home district: "+r.logan[0]+" · "+r.bull);T(r.asn==="asn","the Oriental Boy Soldiers draw their names from the Asian pool");
T(r.rel[0]===r.rel[1]&&r.rel[0]===r.rb+12&&r.rb<0&&r.rel[2]==null,"a hidden outfit's relation lives in one place (v82)");T(r.raid===r.want,"every new outfit has a house to raid ("+r.raid+")");T(r.cityInfo==="Logan Heights"&&r.aff[0]==="Logan Heights","the city story and the affiliates name the real outfit");
await p.evaluate(()=>org34("x121_logan"));await p.waitForTimeout(500);
r=await p.evaluate(()=>{const m=document.querySelector('#modal .pop');return {t:m?m.textContent.slice(0,400):"",tree:!!document.querySelector('#modal [data-t118b]')};});
T(/Logan Heights/.test(r.t),"the organisation file opens for Logan Heights");
if(r.tree){await p.evaluate(()=>tree118b("x121_logan"));await p.waitForTimeout(500);T(await p.evaluate(()=>/Barrio Logan/.test(document.querySelector('#modal').textContent)),"its tree shows the Barrio Logan set");}
await p.screenshot({path:'shots/v121_tree_'+H+'.png'});await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});

console.log("the mother chapters");
r=await p.evaluate(()=>{const T0=trees118b(),f=id=>{const B=T0.o[id],u=B.units.find(U=>U.mother);return B.city+" | "+(u?unm118b(u):"—")+" | "+B.ppl[0].city;};return {ha:f("mc0"),ban:f("mc1"),out:f("mc2"),mon:f("mc3"),pag:f("mc4"),vag:f("mc5"),hw:f("mc8"),sos:home121("mc6"),tier:org34o("mc0").cities.find(c=>c[0]==="San Bernardino")[1]};});
T(/^San Bernardino \| San Bernardino · mother chapter/.test(r.ha)&&/San Bernardino$/.test(r.ha),"Hells Angels: "+r.ha);T(/^Houston/.test(r.ban)&&/^Chicago/.test(r.out)&&/^Los Angeles/.test(r.mon)&&/^Philadelphia/.test(r.pag)&&/^San Bernardino/.test(r.vag)&&/^Detroit/.test(r.hw),"Bandidos Houston, Outlaws Chicago, Mongols Los Angeles, Pagans Philadelphia, Vagos San Bernardino, Highwaymen Detroit");
T(r.sos===""&&r.tier===5,"a club founded off the map has no mother chapter; the home city is one stronger");

console.log("the echo of a name");
r=await p.evaluate(()=>{G.cash=5e7;G.dirty=5e7;G.rep23.pl["p:sla"]={l:100,u:300};const st0=JSON.stringify(aggState23("California")),h0=JSON.stringify(G.rep23.pl["h:San Diego"]||null);
	echoMonthly121();const one=echo121("San Diego");for(let i=0;i<14;i++)echoMonthly121();const e={sd:echo121("San Diego"),sj:echo121("San Jose"),mia:echo121("Miami"),tj:echo121("Tijuana"),lon:echo121("London"),la:echo121("Los Angeles")};
	G.rep23.pl["p:sla"]={l:-100,u:-300};for(let i=0;i<20;i++)echoMonthly121();const bad=echo121("San Diego");const h=hubOf23("San Diego"),cBad=talkCost23(h),chBad=chance121("San Diego");
	G.rep23.pl["p:sla"]={l:100,u:300};for(let i=0;i<20;i++)echoMonthly121();
	return {one,e,bad,cBad,chBad,st:st0===JSON.stringify(aggState23("California")),h:h0===JSON.stringify(G.rep23.pl["h:San Diego"]||null),c0:TC121(h),c1:talkCost23(h),K:cost121(h,TC121(h)),ch:chance121("San Diego"),locked:!hubOpen23("San Diego")};});
T(Math.abs(r.one.u-5)<.2,"after one month a third of the way: ☠ +"+r.one.u+" in San Diego (5% of 300 = 15)");T(Math.abs(r.e.sd.u-15)<.3&&Math.abs(r.e.sd.l-5)<.2,"it settles at 5% within 200 km: San Diego ☠ +"+r.e.sd.u+" ⚖️ +"+r.e.sd.l);
T(Math.abs(r.e.sj.u-6)<.2&&Math.abs(r.e.mia.u-3)<.2&&Math.abs(r.e.tj.u-.9)<.15&&r.e.lon.u===0,"2% in the state (San Jose +"+r.e.sj.u+"), 1% in the country (Miami +"+r.e.mia.u+"), 0.3% on the continent (Tijuana +"+r.e.tj.u+"), nothing across the sea");
T(Math.abs(r.bad.u+22.5)<.4,"a bad name travels half as fast again: ☠ "+r.bad.u);T(r.st&&r.h&&r.locked,"the echo is stored apart: the earned name of a locked city and the state's sum do not move");
T(r.cBad>r.c0&&r.chBad<0,"a bad echo makes first contact dearer ("+r.c0+" → "+r.cBad+") and the talks harder ("+r.chBad+")");
T(r.c1<r.c0&&r.K.word>0&&r.ch>0,"a good echo and the state's word make it cheaper: "+r.c0+" → "+r.c1+" (echo "+Math.round(r.K.echo*1000)/10+"%, the state's word level "+r.K.lv+" −"+Math.round(r.K.word*100)+"%), chance +"+r.ch);

console.log("family across the map");
r=await p.evaluate(()=>{const R=reg118(),K=R.rows.filter(x=>x.src==="kin"),need=PRE25.filter(p=>kinRule121(p)),names=new Set(R.rows.map(x=>x.n));const by={};K.forEach(x=>by[x.city]=(by[x.city]||0)+1);
	const k0=K.find(x=>x.city==="Miami"&&x.ref.rel==="brother"),bg=String(bg76(k0.n)),b8=bg8_119(k0.n),back=kin121(k0.n),fw=kin121(k0.ref.of);
	const loc=[...R.k121].filter(([a,L])=>{const ra=R.ix.get(a);return ra&&ra.src==="loc"&&ra.city==="Los Angeles"&&L.some(k=>(R.ix.get(k.x)||{}).city==="San Diego");}).length;
	const sym=[...R.k121].every(([a,L])=>L.every(k=>(R.k121.get(k.x)||[]).some(z=>z.x===a)));
	return {n:K.length,need:need.length,miss:need.filter(p=>!kin121(p.n).length).length,dup:K.length!==new Set(K.map(x=>x.n)).size,by,ages:K.every(x=>x.age>=18&&x.age<=80),k0:k0.n+" · "+k0.street+" · "+jobOf118(k0),bg,sent:(bg.match(/[.!?](\s|$)/g)||[]).length,b8:b8.length,
		back:back.map(k=>k.rel+" "+k.x),fw:fw.map(k=>k.rel+" "+k.x+" "+k.city),g:gender53(k0.n),age:[Math.floor(age44(k0.n)),k0.age],who:!!who24(k0.n).rg,loc,sym,stored:JSON.stringify(G).includes(k0.n),txt:kinTxt121(k0.ref.of,fw[0]),facts:facts119(k0.ref.of).find(f=>f[0]==="Family elsewhere")};});
T(r.n===r.need&&!r.miss&&!r.dup,r.n+" relatives: one for every hand-written recruit whose background names another city ("+Object.entries(r.by).map(x=>x[0]+" "+x[1]).join(", ")+")");
T(r.ages&&r.g==="m"&&r.age[0]===r.age[1]&&r.who,"adults with one age, a gender and a page: "+r.k0);T(r.sent===6&&r.b8===8&&/car shop/.test(r.bg),"six sentences, eight in the file; the brother in Miami runs a car shop");
T(r.back.length===1&&/^(brother|sister) /.test(r.back[0])&&/^brother .* Miami$/.test(r.fw[0])&&r.sym,"both sides see the tie: "+r.fw[0]+" ↔ "+r.back[0]);T(r.loc>=5,"locals of sister cities are cousins, in-laws and godparents ("+r.loc+" in Los Angeles with family in San Diego)");
T(!r.stored,"derived from the seed, never stored");T(r.facts&&/Miami/.test(r.facts[1])&&/will speak for us/.test(r.txt),"the file says: "+(r.facts||[])[1]);
const kn=await p.evaluate(()=>{const p=PRE25.find(x=>x.from==="San Diego"),k=kin121(p.n)[0];return {of:p.n,x:k.x,rel:k.rel};});
await p.evaluate(n=>prof24(n),kn.of);await p.waitForTimeout(700);
await p.evaluate(()=>{const b=[...$("#modal").querySelectorAll("button,[data-pn49]")].find(e=>/RELATION/i.test(e.textContent));if(b)b.click();});await p.waitForTimeout(600);
r=await p.evaluate(()=>{const k=document.querySelector('#modal .kin121');return {row:!!k,t:k?k.textContent.slice(0,120):"",tip:k?(k.querySelector('[data-tip]')||{dataset:{}}).dataset.tip:""};});
T(r.row&&/FAMILY ELSEWHERE/.test(r.t)&&/San Diego/.test(r.tip||""),"the person page shows 🧳 FAMILY ELSEWHERE: "+(r.tip||"").slice(0,90));
await p.screenshot({path:'shots/v121_person_'+H+'.png'});await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});

console.log("a city opens");
r=await p.evaluate(kn=>{G.crew.push(kn.of);const R=reg118();/* a met contact with family in San Diego */let lt=null;R.k121.forEach((L,a)=>{if(lt)return;const ra=R.ix.get(a);if(!ra||ra.src!=="loc"||ra.city!=="Los Angeles")return;const k=L.find(z=>(R.ix.get(z.x)||{}).city==="San Diego");if(k){lt={a,b:k.x};}});
	if(lt)v118Fix().met[lt.a]=1;const syn=city90("San Diego").q.syn,rel0=relOf(syn),al0=G.alerts.length,L0=locals91("San Diego")[0],o0=(G.v91.op||{})[L0.id]||0;G.hub23=G.hub23||{};G.hub23["San Diego"]=Math.floor(G.t);G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));
	const al=G.alerts.slice(al0).find(a=>/heard of us/.test(a.title));const n1=Object.keys(G.v121.intro).length;kinSweep121("San Diego");
	return {al:al?al.lines:[],rel:relOf(syn)-rel0,lv:word121("San Diego").lv,met:met118(rg118(kn.x)),op:rel44(kn.x,"Luis Virelli").v-compat44(kn.x,"Luis Virelli").v,lt,ltMet:lt?met118(rg118(lt.b)):null,once:n1===Object.keys(G.v121.intro).length,seen:G.v121.seen["San Diego"]!=null,loc:((G.v91.op||{})[L0.id]||0)-o0};},kn);
T(r.seen&&r.al.length>=4,"the alert: San Diego has heard of us ("+r.al.length+" lines)");T(r.rel===r.lv*3&&r.lv>0,"the state's word: level "+r.lv+" → the partner cartel starts "+r.rel+" points warmer");
T(r.met&&r.op===20,"the relative of our man is met and 20 points warmer");T(r.lt&&r.ltMet,"a letter of introduction from a contact we know: "+(r.lt?r.lt.a+" → "+r.lt.b:"—"));T(r.once,"each tie counts once");T(r.loc>=1,"the locals start from the echo (+"+r.loc+")");

console.log("sister chapters remember");
r=await p.evaluate(()=>{const B=tree118bOf("sur"),u=B.units.findIndex(U=>U.city==="San Diego"),i=B.units[u].root;const cs=citiesOf118b(B);us118b(B,i,"killed");const m=c=>mem121("sur",c);
	const far=cs.find(c=>km121(c,"San Diego")>250);const out={sd:m("San Diego"),la:m("Los Angeles"),far:far+" "+m(far),news:G.v121.news.filter(x=>x.k==="kill").length};
	const HA=tree118bOf("mc0"),hu=HA.units.findIndex(U=>U.city==="San Bernardino"),lu=HA.units.findIndex(U=>U.city==="San Diego");us118b(HA,HA.units[lu].root,"killed");const a=mem121("mc0","Los Angeles");G.v121.mem={};us118b(HA,HA.units[hu].root,"killed");out.mother=[a,mem121("mc0","Los Angeles")];
	G.v121.mem={"sur|San Diego":-30};memMonthly121();out.decay=G.v121.mem["sur|San Diego"];G.v121.mem={};addRel("bloods",10);out.warm=mem121("bloods","Los Angeles");addRel("bloods",3);out.small=mem121("bloods","Los Angeles");
	G.v121.mem={"x121_logan|San Diego":-40};const T=reg94().find(t=>t.id==="r94_san_diego_x121_logan"),R=risk92(T,null);out.risk=R.R.find(x=>/streets remember/.test(x[0]));G.v121.mem={};out.norisk=!risk92(T,null).R.some(x=>/streets remember/.test(x[0]));return out;});
T(r.sd===-15&&r.la===-7.5,"a shot-caller killed in San Diego (−30): half stays in the city's memory ("+r.sd+"), a quarter within 200 km (Los Angeles "+r.la+")");T(/ -3$/.test(r.far),"a tenth beyond: "+r.far);
T(r.mother[1]===r.mother[0]*2&&r.mother[0]<0,"a hit in the mother city counts double ("+r.mother.join(" → ")+")");T(Math.abs(r.decay+25.5)<.01,"the memory fades 15% a month");T(r.warm===5&&r.small===5,"a treaty warms the sister sets (+10 → +"+r.warm+"), small change does not");
T(r.risk&&r.risk[1]===4&&r.norisk,"a raid on a set that remembers us is riskier (+"+(r.risk||[])[1]+"%)");T(r.news>=1,"the kill is news");

console.log("the news travels");
r=await p.evaluate(()=>{G.v121.news=[];G.v121.pat={};news121("San Diego","a test headline","raid");const z=districtsOf("Los Angeles")[0],h0=G.heat[z],p0=patrols90("Los Angeles"),hl0=G.v91.hl.length;return {z,h0,p0,hl0,reach:reach121("San Diego")};});
await day(6);let r2=await p.evaluate(()=>({sent:!!G.v121.news[0].to,hl:G.v91.hl.length}));await day(1);
r=Object.assign(r,await p.evaluate(a=>({to:G.v121.news[0].to,hl:G.v91.hl.slice(a.hl0).map(x=>x.c+": "+x.t),p1:patrols90("Los Angeles"),pat:G.v121.pat["Los Angeles"]-Math.floor(G.t),far:G.v121.pat["Miami"]}),r));
T(!r2.sent,"nothing for six days");T(r.to&&r.to.includes("Los Angeles")&&r.to.includes("Tijuana")&&!r.to.includes("Miami"),"a week later the headline is in the cities within 400 km: "+(r.to||[]).join(", "));
T(r.hl.some(x=>/^Los Angeles: .*word from San Diego/.test(x)),"the ticker in Los Angeles carries it");T(r.p1===r.p0+1&&r.pat===30&&r.far==null,"one more patrol there for 30 days");
r=await p.evaluate(()=>{G.v121.news=[];G.v121.px=[];G.v90=G.v90||{cd:{}};G.v90.cd=G.v90.cd||{};G.v90.cd["San Diego"]={v:0,on:G.t+20,n:1};flags121(Math.floor(G.t));const n=G.v121.news.map(x=>x.k+" "+x.c),px=G.v121.px.map(x=>x.k+" "+x.c+" "+x.v);flags121(Math.floor(G.t));return {n,px,again:G.v121.news.length};});
T(r.n.join()==="cd San Diego"&&r.again===1,"a crackdown that starts is news, once");T(r.px.join()==="cd San Diego 0.04","and it moves the price there (+4%)");

console.log("prices ripple");
r=await p.evaluate(()=>{G.v90.cd={};G.v121.flag={};G.v121.px=[];PXC121.clear();const d=Math.floor(G.t),b={sd:pxIdx("San Diego","coke",d),la:pxIdx("Los Angeles","coke",d+20)};shock121("San Diego",.06,"seize");const f=(c,k)=>Math.round((ripple121(c,d+k))*1000)/10;
	return {b,sd0:f("San Diego",0),la0:f("Los Angeles",5),la1:f("Los Angeles",14),la2:f("Los Angeles",43),la3:f("Los Angeles",44),fr1:f("Fresno",20),fr2:f("Fresno",28),mia:f("Miami",30),tj:f("Tijuana",15),px:[pxIdx("San Diego","coke",d),pxIdx("Los Angeles","coke",d+20)]};});
T(r.sd0===6&&r.la0===0&&r.la1===3&&r.la2===3&&r.la3===0,"a seized load: +6% at once in San Diego, +3% in Los Angeles from day 14 for 30 days");T(r.fr1===0&&r.fr2===1.5&&r.mia===0&&r.tj===3,"a quarter two roads away after four weeks (Fresno +1.5%), nothing in Miami");
T(Math.abs(r.px[0]/r.b.sd-1.06)<.002&&Math.abs(r.px[1]/r.b.la-1.03)<.002,"the street price follows");
r=await p.evaluate(()=>{G.v121.px=[];G.v121.kgm={};kgAdd97("San Jose",100);const a=G.v121.px.length;kgAdd97("San Jose",80);kgAdd97("San Jose",80);const fl=G.v121.px.map(x=>x.k+" "+x.v);
	G.v121.px=[];const _t=truck80;truck80=()=>({p:100,raw:100,rows:[],st:[]});try{G.v31.ship.push({id:"sT121",city:"San Jose",prod:"coke",kg:5,day:Math.floor(G.t)-3,at:Math.floor(G.t)});arrive80(Math.floor(G.t));}finally{truck80=_t;}return {a,fl,sz:G.v121.px.map(x=>x.k+" "+x.c)};});
T(r.a===0&&r.fl.join()==="flood -0.06","150 kilos into a city in a month flood it (−6%), once");T(r.sz.join()==="seize San Jose","a load lost on the highway moves the price where it was going");

console.log("heat follows the cargo");
r=await p.evaluate(()=>{G.v121.px=[];G.v121.lane={};G.hub23["San Jose"]=1;G.stash.coke=(G.stash.coke||0)+50;const kg=ship31("San Jose","coke",10,1);const P=allPlaces23().find(x=>cityOf90(x.id)==="San Jose"),b0=heatBase90(P);G.cd14=G.cd14||{};const on0=G.cd14.on;G.cd14.on=G.t+10;LH121={d:-1,m:new Map()};const b1=heatBase90(P);
	G.cd14.on=on0||0;G.v90.cd["San Jose"]={v:0,on:G.t+10,n:1};LH121={d:-1,m:new Map()};const z=districtsOf("Los Angeles")[3],h0=G.heat[z];laneDaily121(Math.floor(G.t));const h1=G.heat[z];G.v90.cd={};LH121={d:-1,m:new Map()};return {kg,lanes:lanes121("Los Angeles"),b0,b1,push:Math.round((h1-h0)*100)/100};});
T(r.kg===10&&r.lanes.join()==="San Jose","a load to San Jose makes a lane");T(r.b1===r.b0+5,"a crackdown in Los Angeles raises San Jose's base heat (+"+(r.b1-r.b0)+")");T(r.push===.15,"a crackdown in San Jose warms the Los Angeles districts a little each day (+"+r.push+")");

console.log("sister cities: the gift");
r=await p.evaluate(()=>{G.v121.gift={};G.cityOps=G.cityOps||{};G.cityOps["San Diego"]={state:"California",step:0,inc:0,pw:0,start:0};G.cityOps["Fresno"]={state:"California",step:CITY_STEPS.length,inc:0,pw:0};G.cityOps["San Jose"]={state:"California",step:2,inc:0,pw:0};
	const n=G.crew.find(x=>rk22ok(x)&&x!=="Luis Virelli")||G.crew[0];G.b17r22=G.b17r22||{};G.b17r22.crown=n;const d0=G.dirty;giftDaily121(Math.floor(G.t));const g=JSON.parse(JSON.stringify(G.v121.gift)),back=G.dirty-d0;
	const ev=STORY.find(e=>e.id==="citystep"),a={city:"San Diego",state:"California",step:0},L=ev.choices(a),m0=G.dirty+clean();L[1].fx();const paid=m0-(G.dirty+clean()),used=!!G.v121.gift["San Diego"].used,L2=ev.choices({city:"San Diego",state:"California",step:0});
	return {told:told121("Los Angeles"),g,back,d:L.map(o=>o.d.slice(0,50)),paid,used,step:G.cityOps["San Diego"].step,again:/^FREE/.test(L2[0].d),la:G.v121.gift["Los Angeles"]};});
T(r.told&&r.g["San Diego"]&&r.g["San Diego"].from==="Los Angeles"&&!r.la,"Los Angeles has its crown: San Diego's first step is a gift (Los Angeles takes none)");T(r.d.every(x=>/^FREE — a gift from Los Angeles/.test(x)),"the poster's four choices read FREE");
T(r.paid===0&&r.used&&r.step===1&&!r.again,"the step is taken for nothing, once");T(r.g["San Jose"]&&r.g["San Jose"].back===r.back&&r.back===15000,"Fresno's story is told and San Jose was past its first step: it is paid back ("+r.back+")");

console.log("the city page: 🔗 Links");
for(const c of ["San Diego","Los Angeles","Fresno","Miami"]){await p.evaluate(c=>{$("#modal").classList.remove("on");STK32.length=0;cityPop90(c,"lnk");},c);await p.waitForTimeout(900);
	r=await p.evaluate(()=>{const P=document.querySelector('#modal .pop'),g=P&&P.querySelector('.lad123');if(!g)return {no:1,t:P?P.textContent.slice(0,200):""};const R=P.getBoundingClientRect(),B=[...g.querySelectorAll('.rg123')];
		return {boxes:B.length,h:B.map(x=>x.querySelector('h4').textContent.trim().slice(0,14)),fit:R.bottom<=innerHeight+1&&R.top>=-1&&R.right<=innerWidth+1,in:B.filter(x=>x.offsetHeight)/* v297: one rung at a time */.every(x=>{const r=x.getBoundingClientRect();return r.bottom<=R.bottom+1&&r.right<=R.right+1&&r.height>20;}),
			sc:[...P.querySelectorAll('*')].filter(x=>x.scrollHeight>x.clientHeight+3&&/auto|scroll/.test(getComputedStyle(x).overflowY)).length,bad:/undefined|NaN|\[object/.test(g.textContent),rail:[...P.querySelectorAll('[data-t91]')].map(x=>x.dataset.t91).includes("lnk"),t:g.textContent,small:[...g.querySelectorAll('*')].some(x=>x.children.length===0&&!x.classList.contains("ii")&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)*(+getComputedStyle(P).zoom||1)<11.5)};});
	T(!r.no&&r.boxes===4&&r.rail,c+": four rungs (v123's ladder) and the tab in the rail"+(r.no?" — "+r.t:""));T(r.fit&&r.in&&!r.sc,c+": one view, nothing cut, no scrolling");T(!r.bad&&!r.small,c+": no undefined, nothing too small");
	if(c==="San Diego"){T(/👯 Los Angeles/.test(r.t)&&/Logan Heights/.test(r.t)&&/I-5/.test(r.t)&&/Tijuana/.test(r.t),"San Diego: the sister city, the roads and Logan Heights");T(/Family (here|met)/.test(r.t)&&new RegExp(kn.x.split(" ")[0]).test(r.t),"San Diego: our man's relative is listed");}
	if(c==="Los Angeles")T(/Mongols MC/.test(r.t)&&/mother chapter/.test(r.t)&&/San Jose/.test(r.t),"Los Angeles: the Mongols' mother chapter and the cargo lane to San Jose");
	if(c==="Miami")T(/First contact/.test(r.t)&&/→/.test(r.t)&&/Warlocks MC/.test(r.t)&&/New York City/.test(r.t),"Miami (locked): first contact before and after, the Warlocks, the sister city");
	await p.screenshot({path:'shots/v121_links_'+c.replace(/\W+/g,"_")+'_'+H+'.png'});}
await p.evaluate(()=>{const a=document.querySelector('#modal [data-c121]');if(a)a.click();});await p.waitForTimeout(700);
T(await p.evaluate(()=>!!document.querySelector('#modal .lad123')&&!/^Miami/.test((document.querySelector('#modal .pop h2,#modal .pop h3,#modal .pop .ti62')||{}).textContent||"")),"a click on a city in the Links opens that city's Links");
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;});
T(await p.evaluate(()=>/City links|Cities talk/.test(TUTOR["main|City links"]||"")),"the tutorial explains the numbers");

console.log("speed, a month, the save");
r=await p.evaluate(()=>{const t0=performance.now();RG118=null;reg118();const reg=Math.round(performance.now()-t0);const t1=performance.now();for(let i=0;i<40;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}const d=(performance.now()-t1)/40;const t2=performance.now();for(let i=0;i<200;i++)daily121(Math.floor(G.t));const own=(performance.now()-t2)/200;
	return {reg,d:Math.round(d*10)/10,own:Math.round(own*100)/100,size:JSON.stringify(G.v121).length,log:G.v121.log.length,nan:/NaN|undefined/.test(JSON.stringify(G.v121))};});
T(r.reg<900,"the Registry with the relatives builds in "+r.reg+" ms");T(r.own<3,"v121's own day costs "+r.own+" ms (a whole day "+r.d+" ms)");T(r.size<20000&&!r.nan,"its state is small ("+r.size+" characters) and clean");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));

console.log("the map window");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1800);
const merr=[];mw.on('pageerror',e=>merr.push(e.message));
r=await mw.evaluate(()=>{cityPop90("San Diego","lnk");const g=document.querySelector('#modal .lad123');return {g:!!g,t:g?g.textContent.slice(0,2000):"",pw:findPlace("sd_barrio").pw.map(x=>FAC[x[0]].n).join()};});
T(r.g&&/Logan Heights/.test(r.t)&&/👯/.test(r.t),"the map window's city page has the Links");T(/Logan Heights/.test(r.pw),"and its districts show the real outfits");
await mw.evaluate(()=>{$("#modal").classList.remove("on");enterSD55("","San Diego");});await mw.waitForTimeout(700);await mw.evaluate(()=>selectSD55("sd_barrio"));await mw.waitForTimeout(600);
T(await mw.evaluate(()=>/Who holds it/.test(document.querySelector('#dpanel')?.textContent||"")&&/Logan Heights/.test(document.querySelector('#dpanel .hd121')?.textContent||"")),"the district panel says who holds Barrio Logan");
await mw.screenshot({path:'shots/v121_mapwin_'+H+'.png'});T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();

console.log("an old save");
const relSaved=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v121;S.rep23.pl["p:sla"]={l:100,u:300};localStorage.setItem(SAVE_KEY,JSON.stringify(S));return relOf("x121_logan");});
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V121!=='undefined');await p2.waitForTimeout(2200);
r=await p2.evaluate(()=>{const a0=G.alerts.length,rel0=relOf("x121_logan");G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));return {rel0,v:!!G.v121,seen:G.v121.seen["San Diego"]!=null,flood:G.alerts.slice(a0).filter(a=>/heard of us/.test(a.title)).length,echo:echo121("San Bernardino").u,pw:findPlace("fr_roose").pw.map(x=>FAC[x[0]].n)[0],rel:relOf("x121_logan"),tr:Object.keys(trees118b().o).length};});
T(r.v&&r.seen&&!r.flood,"an old save gets its links by itself: open cities count as seen, no flood of alerts");T(r.echo>0,"its echo starts from the name it already has (San Bernardino ☠ +"+r.echo+")");T(/Bulldogs/.test(r.pw)&&r.rel0===relSaved&&relSaved!==0&&r.tr>=89,"the outfits, their relations and the trees load (first power "+r.pw+", relation as saved "+r.rel0+", after a day "+r.rel+", trees "+r.tr+")");
T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
