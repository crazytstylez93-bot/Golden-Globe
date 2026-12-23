// v167 (Session 97): the drug's fame. Lazy state G.v167 {f fame by drug and city, m kilos this month, mk rungs reached, st stamps, sh stamp history, b batches, lr rivals who learned, bur, log}.
// 1. lazy: no G.v167 at start; the numbers stand in V167.
// 2. the stamp: chosen in the buy popup when a lab opens; a lab without one carries Bone 17; every batch records its stamp.
// 3. fame: kilos sold (v139's add139) climb the four rungs — on the street, the city talks, the state, the continent —
//    each rung once, as a Feed post on the platform of its size and an alert; it never cools by itself.
// 4. fame pays: price ×(1 + rung), a Trade Deals sell order pays more; the city's demand.
// 5. the month: word travels inside a state; an overdose cluster on a pure batch (a post, heat); a rival learns of its stamp.
// 6. a new drug from the same source starts with a quarter of the other's fame; links and the fingerprint card.
// 7. the stamp changes in the lab (the STAMP button in the purity popup): fame −15 %, the history, the next batch carries it.
// 8. a burial: the 🪦 button opens the deal sheet; BURY IT pays and halves the fame there; the rung falls back; a Hush post.
// 10. contacts (the owner): a gang's District Crown, a cartel's regional lieutenant, a club's chapter president becomes our contact on a
//    designer-drug deal; through each, another head of the same kind reaches us with an offer.
// 9. screens: Operations › Farms & Labs › Street Fame, the lab card's stamp, the district panel's line; an old save; the map window; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v167/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.addStyleTag({content:'#tip{display:none!important}'});
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.flags_qn=1;G.dirty+=8e6;G.stash=G.stash||{};G.stash.qp=2000;
	window.A167=[];const _a=alert;alert=function(o){A167.push(o||{});return _a.apply(this,arguments);};
	window.shut167=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}const pp=$("#paper");if(pp)pp.classList.remove("on");const d=$("#deal72");if(d)d.classList.remove("on");};
	window.month167=()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;while(Math.floor(G.t)<d){G.t+=1;dayTick(Math.floor(G.t));shut167();}};
	window.P167=()=>(G.v166?G.v166.posts:[]).filter(x=>x.src==="v167");});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v167,rung:V167.rung.join(","),dr:DR167.join(","),bone:V167.stamp.bone17.f,rival:V167.stamp.rival.learn.length}));
T(r.lazy&&r.rung==="1,10,40,150"&&r.dr==="qp,gr,lg"&&r.bone===1.25&&r.rival===5,"1 lazy state; V167 "+JSON.stringify(r));
/* 2 */
r=await p.evaluate(()=>new Promise(res=>{const o={};window.N35=need35;need35=()=>"";buy35("anatra","sfv","production");setTimeout(()=>{o.chips=document.querySelectorAll("#modal .stp167 [data-ps167]").length;res(o);},400);}));
await p.click('#modal .stp167 [data-ps167="catt"]');
r=await p.evaluate(o=>{o.sel=PKS167.k;const L=buyNow35("anatra","sfv",{});need35=N35;shut167();o.lab=L&&L.k;if(L){L.ready=0;L.make="gr";o.st=stampOf167(L);window.LAB=L.id;}
	buyBuilding("capra","dtla");const M=G.own[G.own.length-1];M.ready=0;M.make="lg";window.LAB2=M.id;o.st2=!G.v167.st[M.id];month167();o.b=(G.v167.b.gr||[]).slice(-1)[0];o.b2=(G.v167.b.lg||[]).slice(-1)[0];o.def=stampOf167(M);return o;},r);
T(r.chips>=3&&r.sel==="catt"&&r.lab==="lab"&&r.st==="catt","2 the buy popup offers "+r.chips+" stamps; the Church picked there marks the new lab");
T(r.st2&&r.def==="bone17"&&r.b&&r.b.s==="catt"&&r.b2&&r.b2.s==="bone17","  a lab without a stamp carries Bone 17; each batch records its stamp ("+JSON.stringify([r.b,r.b2])+")");
/* 3 */
r=await p.evaluate(()=>{const o={};A167.length=0;add139("Los Angeles","gr",2);o.r1=rung167("gr","Los Angeles");add139("Los Angeles","gr",20);o.r2=rung167("gr","Los Angeles");
	add139("San Diego","gr",40);o.r3=rung167("gr","San Diego");o.la3=rung167("gr","Los Angeles");const C=[...cities90().values()].filter(c=>c.cont==="na"&&c.prov&&c.prov!=="California").map(c=>c.n)[0];o.C=C;add139(C,"gr",140);o.r4=rung167("gr",C);
	const P=P167().filter(x=>/Gold Rocks|GOLD ROCKS/.test(x.h));o.pf=P.map(x=>x.pf+":"+x.sz).join(",");o.al=A167.filter(a=>/Gold Rocks:/.test(a.title||"")).length;
	add139("Los Angeles","gr",1);o.again=P167().length===P.length+P167().filter(x=>!/Gold Rocks|GOLD ROCKS/.test(x.h)).length;
	const f0=G.v167.f.gr["Los Angeles"];month167();month167();o.cool=G.v167.f.gr["Los Angeles"]>=f0;return o;});
T(r.r1===1&&r.r2===2&&r.r3===3&&r.la3===3&&r.r4===4,"3 kilos climb the rungs: street → city → state → continent ("+[r.r1,r.r2,r.r3,r.r4].join(" → ")+", "+r.C+")");
T(/corner:street/.test(r.pf)&&/city:city/.test(r.pf)&&/wire:state/.test(r.pf)&&/disp:world/.test(r.pf)&&r.al>=5,"  every rung is a Feed post on its size's platform and an alert ("+r.pf+")");
T(r.again&&r.cool,"  a rung is told once; fame never cools by itself");
/* 4 */
r=await p.evaluate(()=>{const o={};const f=pxF167("gr","Los Angeles"),r=rung167("gr","Los Angeles");o.f=f;o.r=r;o.want=+((1+V167.px[r])*(1+V167.stamp.catt.px)).toFixed(4);
	const off={side:"sell",prod:"gr",ppk:10000,cities:["Los Angeles"]},off2={side:"sell",prod:"meth",ppk:10000,cities:["Los Angeles"]};o.p=price36(off,1);o.p2=price36(off2,1);
	const s0=salePrice("gr","fence");const V=G.v167,keep=V.f.gr;V.f.gr={};const s1=salePrice("gr","fence");V.f.gr=keep;o.sale=+(s0/s1).toFixed(2);return o;});
T(Math.abs(r.f-r.want)<.001&&r.p===Math.round(10000*r.f)&&r.p2===10000,"4 fame pays: a sell order of Gold Rocks in Los Angeles ×"+r.f.toFixed(2)+" (rung "+r.r+", the Church's mark); meth untouched");
T(Math.abs(r.sale-r.f)<.03,"  the stash price follows the rung ("+r.sale+")");
/* 5 */
r=await p.evaluate(()=>{const o={},V=G.v167;V.f.lg={"Los Angeles":0};const day0=Math.floor(G.t);
	v83Fix(G).q.gr=3;const kp=V167.od.p;V167.od.p=1;add139("Los Angeles","gr",5);const h0=JSON.stringify(G.heat);const n0=P167().length;month167();V167.od.p=kp;
	o.od=P167().slice(n0).some(x=>x.pf==="block"&&/hospital/.test(x.h));o.heat=h0!==JSON.stringify(G.heat);o.odA=A167.some(a=>/overdose cluster/.test(a.title||""));
	const L=G.own.find(x=>x.id===LAB2);G.v167.st[L.id]="crips";const kl=V167.stamp.rival.learn.slice();V167.stamp.rival.learn=[1,1,1,1,1];G.v167.f.lg={"Los Angeles":30};G.v167.b.lg.push({d:Math.floor(G.t),l:L.id,s:"crips"});
	/* Session 114: the heat is read where it is added — on some seeds another monthly effect lowers the district first, and a before/after comparison missed it */const _ha=heatAdd46;let got=0;heatAdd46=function(d,v){if(d===L.dist&&v===V167.stamp.rival.heat)got++;return _ha.apply(this,arguments);};try{month167();}finally{heatAdd46=_ha;}V167.stamp.rival.learn=kl;o.lr=!!G.v167.lr.crips;o.lrA=A167.some(a=>/know we sell under their mark/.test(a.title||""));o.lh=got===1;return o;});
T(r.od&&r.odA&&r.heat,"5 an overdose cluster on a pure batch: a Block Report post, an alert, heat");
T(r.lr&&r.lrA&&r.lh,"  a rival learns that our drug carries its mark: an alert and heat at the lab");
/* 6 */
r=await p.evaluate(()=>{const o={};const V=G.v167;delete V.f.qp;A167.length=0;add139("Los Angeles","qp",1);o.seed=V.f.qp["San Diego"];o.want=+(V.f.gr["San Diego"]*V167.seed).toFixed(2);o.al=A167.some(a=>/is not new to the street/.test(a.title||""));
	const L=links167("gr").find(l=>l.d==="qp");o.why=L?L.why.join("; "):"";const F=fp167("gr");o.fp=[F.labs.length,F.st.length,/→/.test(F.route),F.pur].join("|");return o;});
T(r.seed>0&&Math.abs(r.seed-r.want)<.05&&r.al,"6 a new drug from the same source starts with a quarter of the other's fame ("+r.seed+")");
T(/same Queens Powder/.test(r.why)&&/^1\|/.test(r.fp)&&/\|true\|/.test(r.fp),"  links ("+r.why+") and the fingerprint card ("+r.fp+")");
/* 7 */
await p.evaluate(()=>{shut167();purPop83(LAB);});await p.waitForTimeout(400);
r=await p.evaluate(()=>({btn:!!document.querySelector("#modal [data-so167]"),f0:G.v167.f.gr["Los Angeles"]}));
await p.click("#modal [data-so167]");await p.waitForTimeout(300);
const chips=await p.evaluate(()=>document.querySelectorAll("#modal [data-sp167]").length);
await p.click('#modal [data-sp167$="|bone17"]');await p.waitForTimeout(200);
r=await p.evaluate(o=>{const L=G.own.find(x=>x.id===LAB);o.st=stampOf167(L);o.f1=G.v167.f.gr["Los Angeles"];o.sh=(G.v167.sh[LAB]||[]).slice(-1)[0];o.on=!!document.querySelector('#modal .stc167.on[data-sp167$="|bone17"]');shut167();month167();o.b=(G.v167.b.gr||[]).slice(-1)[0].s;return o;},r);
T(r.btn&&chips>=3&&r.on,"7 the lab's purity popup has 🏷️ STAMP; the stamp popup lists "+chips+" stamps");
T(r.st==="bone17"&&Math.abs(r.f1-r.f0*.85)<.05&&r.sh&&r.sh.from==="catt"&&r.b==="bone17","  a new stamp: fame −15 % ("+r.f0+" → "+r.f1+"), the history, the next batch carries it");
/* 8 */
await p.evaluate(()=>{shut167();manage("ops","Street Fame");});await p.waitForTimeout(500);
r=await p.evaluate(()=>({cards:document.querySelectorAll(".dc167").length,tile:[...document.querySelectorAll('[data-sec26$="Street Fame"] b')].map(x=>x.textContent).join("|"),ic:ICON26["ops:Street Fame"],how:!!TUTOR["ops|Street Fame"],ld:document.querySelectorAll(".ld167 span.on").length,fp:document.querySelectorAll(".fp167").length,
	bu:!!document.querySelector('[data-bu167="gr|c|San Diego"]'),f0:G.v167.f.gr["San Diego"],r0:rung167("gr","San Diego"),c0:Math.round(G.dirty+clean()),cost:buryCost167("c",rung167("gr","San Diego"))}));
T(r.cards===3&&r.tile==="Street Fame"&&r.ic==="👑"&&r.how&&r.ld>=4&&r.fp===3,"8 Operations › Farms & Labs › Street Fame: three drug cards, the ladder, the fingerprint ("+r.tile+")");
await p.evaluate(()=>{const t=[...document.querySelectorAll("#v-ops button")].find(b=>/Gold Rocks/.test(b.textContent)&&!b.closest(".dc167"));if(t)t.click();});await p.waitForTimeout(400);
await p.evaluate(()=>{const x=$("#paper");if(x)x.classList.remove("on");});await p.screenshot({path:path.resolve(__dirname,'shots/v167_fame_'+(process.env.H||1440)+'.png')});
await p.click('[data-bu167="gr|c|San Diego"]');await p.waitForTimeout(400);
const sh=await p.evaluate(()=>{const s=$("#deal72");return {on:!!s&&s.classList.contains("on"),txt:s?s.textContent:""};});
await p.evaluate(()=>{const s=$("#deal72");const b=s&&[...s.querySelectorAll("button")].find(x=>/BURY IT/.test(x.textContent));if(b)b.click();});await p.waitForTimeout(400);
r=await p.evaluate(o=>{o.f1=G.v167.f.gr["San Diego"];o.paid=o.c0-Math.round(G.dirty+clean());o.hush=P167().some(x=>x.pf==="hush"&&/San Diego/.test(x.t));o.bur=G.v167.bur.length;return o;},r);
T(sh.on&&/BURY THE NAME/.test(sh.txt),"  🪦 opens the deal sheet (BURY THE NAME)");
T(Math.abs(r.f1-r.f0*.5)<.05&&r.paid===r.cost&&r.hush&&r.bur===1,"  BURY IT pays "+r.paid+" and halves San Diego's fame ("+r.f0+" → "+r.f1+"); a Hush post");
/* 9 */
r=await p.evaluate(()=>{shut167();manage("ops","Labs");const st=[...document.querySelectorAll(".lb83 .st167")].map(x=>x.textContent).join("|");G.ui.level="city";G.ui.sel="sfv";G.ui.dsub="info";renderPanel();return {st,pn:(document.querySelector("#dpanel .fm167")||{}).textContent||""};});
T(/🦴 Bone 17/.test(r.st)&&/Gold Rocks/.test(r.pn)&&/×/.test(r.pn),"9 the lab card shows its stamp ("+r.st+"); the district panel names the fame ("+r.pn.slice(0,80)+")");
await p.screenshot({path:path.resolve(__dirname,'shots/v167_panel_'+(process.env.H||1440)+'.png')});
await p.evaluate(()=>{manage("ops","Street Fame");});await p.waitForTimeout(400);await p.screenshot({path:path.resolve(__dirname,'shots/v167_page_'+(process.env.H||1440)+'.png')});
/* 10 */
r=await p.evaluate(()=>{shut167();const o={},O=[...orgs34().values()],day=Math.floor(G.t),ko=open82;open82=()=>true;G.stash.gr=(G.stash.gr||0)+900;A167.length=0;
	["gang","syn","biker"].forEach(k=>{/* v243: a deal needs a connect */const g=O.find(x=>okind167(x)===k&&heads167(x.id).length);if(g){G.v204=G.v204||{};G.v204.in=G.v204.in||{};G.v204.in[g.id]={by:"Rafael Ortega",d:day,st:"open",until:day+900};cons243.c=null;}const z={org:g&&g.id};if(g){const of=gen36(day,{org:g.id,side:"sell",prod:"gr"});
		if(of){z.cr=of.cr167;z.t=of.crt167;z.row=card243(of,0).includes(esc(short22(of.crn167)));G.v36.off.push(of);z.acc=!!accept36(of.id,of.min);z.ct=(G.v167.ct||{})[g.id]===of.cr167;
			z.al=A167.some(a=>(a.title||"").includes("is our contact in the "+g.n));z.over=k!=="syn"||((G.v167.cr[of.cr167]||{}).over||[]).length>0;}}o[k]=z;});
	const keep=V167.crown.p;V167.crown.p=1;const n0=G.v36.off.length,p0=P167().length;A167.length=0;tickCrown167(day+1);V167.crown.p=keep;open82=ko;
	const N=G.v36.off.slice(n0);o.ref=N.length;o.via=N.every(x=>x.via167&&x.cr167&&!G.v167.cr[x.cr167]&&x.exp===day+1+V167.crown.exp);o.hush=P167().slice(p0).filter(x=>x.pf==="hush").length;o.al=A167.filter(a=>/wants in — through/.test(a.title||"")).length;
	const x=N[0];if(x){x.d=day;o.acc2=!!accept36(x.id,x.min);o.two=Object.keys(G.v167.cr).length;o.first=G.v167.ct[x.org]!==x.cr167||Object.keys(G.v167.ct).length>=3;}
	manage("ops","Street Fame");const t=[...document.querySelectorAll("#v-ops button")].find(b=>/Our contacts/.test(b.textContent));if(t)t.click();o.box=document.querySelectorAll("#v-ops .dc167 tr").length;o.tab=!!t;return o;});
const k10=["gang","syn","biker"].map(k=>k+":"+(r[k].org||"-")+(r[k].cr?" "+r[k].t:""));
T(["gang","syn","biker"].every(k=>r[k].cr&&r[k].row&&r[k].acc&&r[k].ct&&r[k].al&&r[k].over),"10 a designer-drug deal in the Plug makes a head our contact: "+k10.join(", "));
T(r.ref>=3&&r.via&&r.hush>=3&&r.al>=3,"  through each contact another head reaches us: "+r.ref+" new offers via our contacts, Hush posts, alerts");
T(r.acc2&&r.two>=4&&r.tab&&r.box>=5,"  a referred deal adds the head to Our contacts (Street Fame › 🤝 Our contacts, "+r.box+" rows)");
await p.evaluate(()=>{const x=$("#paper");if(x)x.classList.remove("on");document.querySelectorAll("#rc112,#fx112").forEach(e=>e.style.display="none");});await p.waitForTimeout(300);await p.screenshot({path:path.resolve(__dirname,'shots/v167_contacts_'+(process.env.H||1440)+'.png')});
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v167;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};const o={no:!G.v167};add139("Los Angeles","gr",3);o.f=!!G.v167&&G.v167.f.gr["Los Angeles"]>0;manage("ops","Street Fame");o.page=document.querySelectorAll(".dc167").length>0;return o;});
T(r.no&&r.f&&r.page,"  an old save without v167 loads, sells and shows the page "+JSON.stringify(r));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));
await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{const f=JSON.stringify((G.v167||{}).f||{});try{add139("Los Angeles","gr",50);}catch(e){return "err "+e.message;}return JSON.stringify((G.v167||{}).f||{})===f?"none":"changed";});
T(r==="none"&&!merr.length,"  the map window changes nothing and shows no error ("+r+(merr[0]?"; "+merr[0]:"")+")");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`v167: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
