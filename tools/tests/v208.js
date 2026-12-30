// v208 (Session 114): homes.
// 1. No state in a new game; the ⓘ text stands.
// 2. Everyone has an address (number, street, district): the family, the contacts, every kind of person in the Registry; the family in California, mostly Los Angeles, at least one household elsewhere; one roof = one address; the same twice.
// 3. The file: the chip, the Estate tile, the home card; a child and Luis get no gift button.
// 4. The home popup: the plate, the facts, the tree under the roof.
// 5. The gift popup: state, city and district of every city in the game; every kind of estate (PROP22) and its steps; a poor district sells no palace; twelve reasons and none; nothing is paid before a reason is picked.
// 6. The gift: somebody who never asks; somebody who asks (the roll is replayed from the seed); no reason; the same story again; a grown child gets a household of their own; a head moves the whole house; a child, Luis and an empty purse are refused; the button goes through the deal sheet.
// 6b. A grown child at home: the parents' home shows the button; who wants what (the rules, by hand); against a will it is BY MY WORD and costs loyalty; parents who agree gain; the family's loyalty starts from its own 80; the head of the family is whoever sits at the head of La Cattedrale.
// 7. Moving out: nobody when the chance is nought; the first grown child by name when it is certain; one a month; with the one they are seeing; never Luis, never a child alone; the alert.
// 8. An emptied household goes and its gifted home goes with the people.
// 9. Nothing under 12 px; the popups fit; a saved game keeps the homes; an older save loads; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
const shut=()=>p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;});
await p.goto(URL);await start();
console.log("seed "+await p.evaluate(()=>G.seed));
// 1
let r=await p.evaluate(()=>({st:G.v208===undefined,t:/HOMES\./.test(TUTOR["crew|Favours"]||""),why:WHY208.length,ids:new Set(WHY208.map(x=>x[0])).size}));
T(r.st,"a new game carries v208 state");T(r.t&&r.why===13&&r.ids===13,"the ⓘ and the reasons: "+JSON.stringify(r));
// 2
r=await p.evaluate(()=>{const o={bad:[]};hhInit44();const P=G.fam22.p,chk=n=>{const H=home208(n),H2=home208(n);if(!(H.no>=100&&H.no<10000)||!H.st||!H.un||!H.city||!H.name||!H.rooms||H.line!==H2.line||!(H.val>0))o.bad.push(n+":"+H.line);return H;};
 const fam=Object.keys(P).filter(n=>P[n].dd==null);o.fam=fam.length;const FH=fam.map(n=>[n,chk(n)]);o.ca=FH.every(([n,H])=>(place90(H.u)||{prov:"California"}).prov==="California");o.la=FH.filter(([n,H])=>H.city==="Los Angeles").length;
 o.roof=Object.keys(G.v44.hh).every(id=>new Set(hhMembers44(id).map(x=>home208(x.n).line)).size<=1);o.hh=Object.keys(G.v44.hh).length;o.away=Object.keys(G.v44.hh).filter(id=>{const m=hhMembers44(id)[0];return m&&home208(m.n).city!=="Los Angeles";}).length;
 o.nonna=home208(Object.keys(P).find(n=>hhOf44(n)==="nonna")).st;o.luis=home208("Luis Virelli").un;
 CONTACTS.forEach(c=>chk(c[0]));const by={};reg118().rows.forEach(x=>{by[x.src]=by[x.src]||[];if(by[x.src].length<60)by[x.src].push(x.n);});o.src=Object.keys(by).length;Object.values(by).forEach(L=>L.forEach(chk));
 const R=reg118().rows.find(x=>x.src==="loc"&&x.street&&x.unit&&reg118().ix.get(x.n)===x);const HR=home208(R.n);o.own=HR.st===R.street&&HR.u===R.unit;o.st=G.v208&&Object.keys(G.v208.h).length;return o;});
T(r.bad.length===0,"an address for everyone: "+r.bad.slice(0,5).join(" | "));T(r.ca&&r.la>r.fam/2&&r.away>=1,"the family in California, mostly Los Angeles, some elsewhere: "+JSON.stringify(r));
T(r.roof&&/Florence/.test(r.nonna)&&r.luis==="South Los Angeles","one roof one address, Nonna on Florence: "+JSON.stringify(r));T(r.own&&r.src>=10&&r.st===0,"the Registry's own street stays, nothing stored: "+JSON.stringify(r));
// 3
r=await p.evaluate(()=>{const P=G.fam22.p;window.KID=Object.keys(P).find(n=>P[n].dd==null&&!adult22(P[n]));window.AD=Object.keys(P).find(n=>P[n].dd==null&&adult22(P[n])&&n!=="Luis Virelli"&&P[n].sp&&hhOf44(n)!=="nonna");prof24(AD);return AD;});await p.waitForTimeout(700);
r=await p.evaluate(()=>{const m=document.querySelector('#modal'),H=home208(AD),o={};o.chip=(m.querySelector('.hc208')||{}).textContent||"";o.tile=(m.querySelector('.bt49[data-pan49="e"] small')||{}).textContent||"";o.addr=H.addr;const pop=m.querySelector('.pop.pf49');pop._open49&&pop._open49("e");return o;});await p.waitForTimeout(400);
let r2=await p.evaluate(()=>{const m=document.querySelector('#modal');const h=est49(AD),k=est49(KID),l=est49("Luis Virelli");return {card:/hm208/.test(h)&&/data-gp208/.test(h),old:/lives here/.test(h),kid:/hm208/.test(k)&&!/data-gp208/.test(k),luis:/hm208/.test(l)&&!/data-gp208/.test(l),kw:giftSt208(KID),lw:giftSt208("Luis Virelli")};});
T(r.chip.includes(r.addr)&&r.tile.includes(r.addr),"the chip and the tile name the address: "+JSON.stringify(r));T(r2.card&&!r2.old&&r2.kid&&r2.luis&&/child/i.test(r2.kw)&&r2.lw,"the home card; no gift for a child or Luis: "+JSON.stringify(r2));
// 4
await p.click('#modal .hc208');await p.waitForTimeout(500);
r=await p.evaluate(()=>{const m=document.querySelector('#modal .pop'),H=home208(AD),M=mates208(AD),o={};o.pl=(m.querySelector('.pn208')||{}).textContent==String(H.no)&&(m.querySelector('.pa208 b')||{}).textContent===H.st;o.facts=m.querySelectorAll('.hx208 div').length;o.chips=m.querySelectorAll('.rc208').length;o.m=M.length;o.names=M.every(x=>[...m.querySelectorAll('.rc208 b')].some(b=>b.textContent===(x.ext?x.n:short22(x.n))));o.me=m.querySelectorAll('.rc208.me').length;o.gp=!!m.querySelector('[data-gp208]');
 const R=m.getBoundingClientRect();o.fit=R.bottom<=innerHeight+1&&R.right<=innerWidth+1;o.small=[...m.querySelectorAll('.hp208 *')].filter(e=>e.children.length===0&&e.textContent.trim()&&e.getBoundingClientRect().width>0&&parseFloat(getComputedStyle(e).fontSize)<12).length;return o;});
T(r.pl&&r.facts===4&&r.chips===r.m&&r.names&&r.me===1&&r.gp,"the home popup: "+JSON.stringify(r));T(r.fit&&r.small===0,"the home popup fits, nothing under 12 px: "+JSON.stringify(r));
// 5
await p.evaluate(()=>{G.cash=9e6;});await p.click('#modal [data-gp208]');await p.waitForTimeout(500);
r=await p.evaluate(()=>{const m=document.querySelector('#modal .pop'),o={};const sel=k=>m.querySelector('[data-gs208="'+k+'"]');o.st=sel("st").options.length;o.stv=sel("st").value;o.ci=sel("city").options.length;o.un=sel("u").options.length;o.all=geo208().reduce((t,x)=>t+x.cities.length,0)===[...cities90().values()].filter(c=>c.units&&c.units.length).length;
 o.k=m.querySelectorAll('[data-gk208]').length;o.kk=PROP22.length;o.t=m.querySelectorAll('[data-gt208]').length;o.r=m.querySelectorAll('[data-gr208]').length;const gb=m.querySelector('[data-gf208]');o.dis=gb.disabled||gb.getAttribute('aria-disabled')==='true';
 const R=m.getBoundingClientRect();o.fit=R.bottom<=innerHeight+1&&R.right<=innerWidth+1;o.small=[...m.querySelectorAll('.gp208 *')].filter(e=>e.tagName!=="OPTION"&&e.children.length===0&&e.textContent.trim()&&e.getBoundingClientRect().width>0&&parseFloat(getComputedStyle(e).fontSize)<12).length;
 const V=PROP22.find(x=>x.id==="villa");o.p=V.rows.map(x=>price208("villa",x[0]));o.up=o.p.every((v,i)=>!i||v>o.p[i-1])&&o.p[0]===Math.round((V.rows[0][2]+V.rows[0][3])/2000)*1000;o.poor=rows208("villa","watts").length;o.rich=rows208("villa","bev").length;o.rm=rooms208("villa",1)<rooms208("villa",3)&&rooms208("apt",1)===2;return o;});
T(r.st>=20&&r.stv==="California"&&r.ci===7&&r.un>=1&&r.all,"where: every state, city and district: "+JSON.stringify(r));T(r.k===r.kk&&r.kk>=7&&r.t>=1&&r.r===13&&r.dis&&r.up&&r.poor<r.rich&&r.rich===5&&r.rm,"every kind of estate, its steps, the reasons: "+JSON.stringify(r));T(r.fit&&r.small===0,"the gift popup fits, nothing under 12 px: "+JSON.stringify(r));
await p.selectOption('#modal [data-gs208="st"]',{index:1});await p.waitForTimeout(200);
r=await p.evaluate(()=>{const m=document.querySelector('#modal .pop'),S=GS208,I=unitInfo208(S.u);return {st:S.st,city:S.city,ok:S.st!=="California"&&I.city===S.city&&(I.prov===S.st||I.ctry===S.st),sel:m.querySelector('[data-gs208="city"]').value===S.city};});T(r.ok&&r.sel,"another state: its cities and districts: "+JSON.stringify(r));
await p.selectOption('#modal [data-gs208="st"]',"California");await p.selectOption('#modal [data-gs208="city"]',"San Diego");await p.waitForTimeout(200);
r=await p.evaluate(()=>{const m=document.querySelector('#modal .pop');return {u:GS208.u,city:unitInfo208(GS208.u).city,n:m.querySelector('[data-gs208="u"]').options.length};});T(r.city==="San Diego"&&r.n>5,"another city, its districts: "+JSON.stringify(r));
await p.selectOption('#modal [data-gs208="u"]',await p.evaluate(()=>cities90().get("San Diego").units.slice().sort((a,b)=>unitInfo208(a).w-unitInfo208(b).w)[0]));await p.evaluate(()=>document.querySelector('#modal [data-gk208="villa"]').click());await p.waitForTimeout(200);
r=await p.evaluate(()=>{const m=document.querySelector('#modal .pop'),w=unitInfo208(GS208.u).w,no=m.querySelectorAll('[data-gt208][data-no208]').length,all=m.querySelectorAll('[data-gt208]').length;const top=m.querySelector('[data-gt208="5"]');const t0=GS208.tr;top.click();return {w,no,all,stay:GS208.tr===t0,ok:all-no===Math.min(5,w+1)};});T(r.all===5&&r.no>=1&&r.stay&&r.ok,"a poor district sells no palace: "+JSON.stringify(r));
// 6 — through the deal sheet
await p.evaluate(()=>document.querySelector('#modal [data-gk208="apt"]').click());await p.evaluate(()=>document.querySelector('#modal [data-gt208="1"]').click());await p.evaluate(()=>document.querySelector('#modal [data-gr208="bank"]').click());await p.waitForTimeout(200);
r=await p.evaluate(()=>{const S=GS208;window.M0=clean()+G.dirty;window.PR=price208(S.k,S.tr);window.HH0=hhOf44(AD);window.N0=hhMembers44(HH0).filter(x=>x.dd==null).length;window.L0=home208(AD).line;const gb=document.querySelector('#modal [data-gf208]');return {dis:gb.disabled||gb.getAttribute('aria-disabled')==='true',st:Object.keys(v208Fix().h).length};});T(!r.dis&&r.st===0,"a reason picked: the button opens: "+JSON.stringify(r));
await p.click('#modal [data-gf208]');await p.waitForTimeout(500);
r=await p.evaluate(()=>({sheet:!!document.querySelector('#deal72 [data-d72="ok"]'),paid:M0-(clean()+G.dirty)}));T(r.sheet&&r.paid===0,"the deal sheet first, nothing paid yet: "+JSON.stringify(r));
await p.click("#deal72 [data-d72='ok']");await p.waitForTimeout(900);
r=await p.evaluate(()=>{const H=home208(AD),sp=G.fam22.p[AD].sp,o={};o.paid=M0-(clean()+G.dirty)===PR;o.g=!!H.gift&&H.gift.price===PR&&H.gift.r==="bank";o.city=H.city;o.t=H.k+H.tr;o.same=hhOf44(AD)===HH0&&hhMembers44(HH0).filter(x=>x.dd==null).length===N0;o.new=H.line!==L0;o.sp=home208(sp).line===H.line;o.used=G.v208.used.bank;o.file=!!document.querySelector('#modal .pop.pf49');o.chip=(document.querySelector('#modal .hc208')||{}).textContent||"";o.addr=H.addr;return o;});
T(r.paid&&r.g&&r.city==="San Diego"&&r.t==="apt1"&&r.same&&r.new&&r.sp&&r.used===1,"the keys handed over: the whole house moves: "+JSON.stringify(r));T(r.file&&r.chip.includes(r.addr),"back on the file with the new address: "+JSON.stringify(r));
await shut();
// 6 — the rules, by hand
r=await p.evaluate(()=>{const o={},P=G.fam22.p;G.cash=5e7;const L=CONTACTS.map(c=>c[0]).filter(x=>okWho207(x)&&!P[x]);
 const IN=L.find(x=>!clean208(x)),CL=L.filter(x=>clean208(x));window.CL=CL;o.have=!!IN&&CL.length>=3;[IN,...CL.slice(0,3)].forEach(x=>{G.trust[x]=50;});
 /* never asks */
 let t0=trustOf32(IN),f0=owes207(IN).length,m0=clean()+G.dirty;let g=gift208(IN,"watts","sfh",2,"none");o.in={ok:g.ok,paid:m0-(clean()+G.dirty)===price208("sfh",2),name:home208(IN).name,loy:trustOf32(IN)-t0,fav:owes207(IN).length-f0,sz:(owes207(IN)[0]||{}).sz,key:g.key==="p:"+IN,line:home208(IN).un,b:believe208(IN,"none",9e9)};
 /* asks: the roll replayed */
 const A=CL[0],day=Math.floor(G.t),pr=price208("apt",1),pb=believe208(A,"piz",pr),roll=frac(G.seed,"gf208",A,"piz",day,"carson","apt",1);t0=trustOf32(A);f0=owes207(A).length;const r0=G.rep.respect||0;g=gift208(A,"carson","apt",1,"piz");
 o.ask={p:pb,want:roll<pb,ok:g.ok,loy:trustOf32(A)-t0,fav:owes207(A).length-f0,resp:(G.rep.respect||0)-r0,stored:!!G.v208.h["p:"+A]};
 /* no reason */
 const B=CL[1];G.rep.respect=5;t0=trustOf32(B);f0=owes207(B).length;g=gift208(B,"carson","apt",1,"none");o.none={ok:g.ok,loy:trustOf32(B)-t0,fav:owes207(B).length-f0,resp:G.rep.respect-5,home:!!home208(B).gift,p:believe208(B,"none",1)};
 /* the same story again; a price the story cannot carry; a loyal ear */
 G.ui.d233=1;/* v233: a home paid clean is easier to explain; the plain chance is the dirty one */const C=CL[2];G.trust[C]=10;G.v208.used={};const b0=believe208(C,"save",100000);G.v208.used.save=2;const b1=believe208(C,"save",100000);G.v208.used={};const b2=believe208(C,"save",600000);G.trust[C]=95;const b3=believe208(C,"save",100000);G.ui.d233=0;o.bel=[b0,b1,b2,b3].map(x=>+x.toFixed(3));o.belOk=Math.abs(b0-b1-2*V208.gift.again)<1e-9&&Math.abs(b2-b0*150000/600000)<1e-9&&b3>b0;
 /* refused */
 const n0=Object.keys(G.v208.h).length;m0=clean()+G.dirty;o.kid=gift208(KID,"watts","apt",1,"piz");o.luis=gift208("Luis Virelli","watts","apt",1,"piz");o.nosale=gift208(C,"watts","villa",5,"piz");const c0=G.cash,k0=G.bank,d0=G.dirty;G.cash=10;G.bank=0;G.dirty=0;o.poor=gift208(C,"bev","villa",5,"piz");G.cash=c0;G.bank=k0;G.dirty=d0;o.none2=Object.keys(G.v208.h).length===n0&&clean()+G.dirty===m0;
 /* a grown child living with the parents */
 const D=Object.values(P).find(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli"&&dep208(x)&&!x.sp);const old=hhOf44(D.n),cnt=hhMembers44(old).filter(x=>x.dd==null).length,ol=home208(D.n).line,par=D.par.find(x=>P[x]&&hhOf44(x)===old);
 g=gift208(D.n,"gard","row",1,"piz");o.dep={hh:hhOf44(D.n)!==old,left:hhMembers44(old).filter(x=>x.dd==null).length===cnt-1,alone:mates208(D.n).length===1,par:home208(par).line===ol,mine:home208(D.n).un==="Gardena",out:G.v208.out[0].n===D.n&&G.v208.out[0].why==="gift"&&G.v208.out[0].from===old,name:/household/.test(G.v44.hh[hhOf44(D.n)].n)};window.OLD=old;window.DEP=D.n;return o;});
T(r.have&&r.in.ok&&r.in.paid&&r.in.loy===30&&r.in.fav===1&&r.in.sz===2&&r.in.key&&r.in.line==="Watts"&&r.in.name==="Standard 3BR House"&&r.in.b===1,"somebody who never asks: "+JSON.stringify(r.in));
T(r.ask.ok===r.ask.want&&r.ask.stored&&(r.ask.ok?(r.ask.loy===30&&r.ask.fav===1&&r.ask.resp===0):(r.ask.loy===-4&&r.ask.fav===0&&r.ask.resp===-1)),"somebody who asks: the roll decides: "+JSON.stringify(r.ask));
T(r.none.ok===false&&r.none.loy===-4&&r.none.fav===0&&r.none.resp===-1&&r.none.home&&r.none.p===0,"no reason: the keys, no thanks: "+JSON.stringify(r.none));
T(r.belOk,"the story wears out, a dear house, a loyal ear: "+JSON.stringify(r.bel));T(r.kid===false&&r.luis===false&&r.poor===false&&r.nosale===false&&r.none2,"a child, Luis, an empty purse, a home not sold there: "+JSON.stringify([r.kid,r.luis,r.poor,r.nosale,r.none2]));
T(Object.values(r.dep).every(Boolean),"a grown child gets a household of their own: "+JSON.stringify(r.dep));
await p.evaluate(()=>homePop208(G.fam22.p[DEP].par.find(x=>hhOf44(x)===OLD)));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const m=document.querySelector('#modal .pop');return {out:(m.querySelector('.ho208')||{}).textContent||"",gone:![...m.querySelectorAll('.rc208 b')].some(b=>b.textContent===short22(DEP)),n:short22(DEP)};});T(r.out.includes(r.n)&&/your gift/.test(r.out)&&r.gone,"the old house: gone from the tree, listed as moved out: "+JSON.stringify(r));await shut();
// 6b
r=await p.evaluate(()=>{const o={},P=G.fam22.p,W=V208.will,keep={...W};G.cash=5e7;
 const K=Object.values(P).filter(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli"&&dep208(x)&&!x.sp&&parents208(x.n).length&&hhOf44(x.n)!==hhOf44("Luis Virelli"));o.n=K.length;const A=K[0].n,PA=parents208(A),id=hhOf44(A);window.KA=A;window.KP=PA[0];
 o.kids=kids208(PA[0]).includes(A)&&!kids208(A).length;o.card=est49(PA[0]).includes('data-gp208="'+A+'"');
 /* roomy house, nobody dating: the rules alone */
 G.v208.h["h:"+id]={u:"bev",st:"Test Drive",no:100,k:"villa",tr:5,g:null};Object.keys(G.v44.dt).forEach(k=>{if(G.v44.dt[k].a===A||G.v44.dt[k].b===A)delete G.v44.dt[k];});o.roomy=!crowd208(A);
 const near=home208(PA[0]).u,far=cities90().get("San Francisco").units[0];
 W.age=99;W.young=0;PA.forEach(x=>{G.trust[x]=10;});o.no=[wants208(A).ok,let208(A,near).ok];W.young=1;o.young=wants208(A).ok;W.young=0;
 PA.forEach(x=>{G.trust[x]=70;});o.loy=let208(A,near).ok;o.far=let208(A,far).ok;PA.forEach(x=>{G.trust[x]=85;});o.farLoyal=let208(A,far).ok;W.age=18;PA.forEach(x=>{G.trust[x]=10;});o.old=[wants208(A).ok,let208(A,near).ok];
 /* against both wills */
 W.age=99;W.young=0;G.trust[A]=50;const f0=owes207(A).length,day=Math.floor(G.t),asks=clean208(A),pr=price208("apt",1),want=!asks||frac(G.seed,"gf208",A,"piz",day,near,"apt",1)<believe208(A,"piz",pr);
 const g=gift208(A,near,"apt",1,"piz");o.word={w:g.word,ok:g.ok===want,kid:G.trust[A]-50,exp:want?-W.push.kid:-V208.gift.cold.loy,fav:owes207(A).length-f0,par:PA.map(x=>G.trust[x]-10).join(),own:hhOf44(A)!==id,by:home208(A).gift.by,al:G.alerts.some(a=>/by your word/i.test(a.title+a.lines.join(" ")))};
 /* with both wills: the parents gain */
 Object.assign(W,keep);const B=K.find(x=>x.n!==A&&hhOf44(x.n)!==id);if(B){const PB=parents208(B.n);W.age=18;PB.forEach(x=>{G.trust[x]=50;});G.trust[B.n]=50;const asks2=clean208(B.n),want2=!asks2||frac(G.seed,"gf208",B.n,"save",day,home208(PB[0]).u,"apt",1)<believe208(B.n,"save",pr);
  const g2=gift208(B.n,home208(PB[0]).u,"apt",1,"save");o.yes={w:g2.word,ok:g2.ok===want2,par:PB.map(x=>G.trust[x]-50).join(),exp:PB.map(()=>want2?W.thanks:0).join()};}
 Object.assign(W,keep);
 /* the family's loyalty starts from its own 80 */
 const F=Object.keys(P).find(x=>P[x].dd==null&&adult22(P[x])&&G.trust[x]==null&&!(G.recruits||{})[x]);if(F){o.l0=loy208(F);addLoy208(F,-4);o.l1=G.trust[F];}
 /* the head of the family */
 o.h0=head208();const C=CONTACTS.map(c=>c[0]).find(x=>okWho207(x)&&!P[x]);v130Fix().mig=1;if(!G.crew.includes(C))G.crew.push(C);/* v209: the chair is G.v209.head */v209Fix().head=C;o.h1=head208()===C;o.self=!!giftSt208(C);
 const D=CONTACTS.map(c=>c[0]).find(x=>okWho207(x)&&!P[x]&&x!==C&&!home208(x).gift);gift208(D,"watts","apt",1,"none");o.by=home208(D).gift.by===C;G.v209.head="";o.h2=head208();return o;});
T(r.n>=1&&r.kids&&r.card&&r.roomy,"the parents' home offers a home for the grown child: "+JSON.stringify([r.n,r.kids,r.card,r.roomy]));
T(r.no.join()==="0,0"&&r.young===1&&r.loy===1&&r.far===0&&r.farLoyal===1&&r.old.join()==="1,1","who wants what: "+JSON.stringify([r.no,r.young,r.loy,r.far,r.farLoyal,r.old]));
T(r.word.w===1&&r.word.ok&&r.word.kid===r.word.exp&&r.word.fav===0&&r.word.par.split(",").every(x=>+x===-3)&&r.word.own&&r.word.by==="Luis Virelli"&&r.word.al,"against a will: by my word, it costs: "+JSON.stringify(r.word));
T(!r.yes||(r.yes.w===0&&r.yes.ok&&r.yes.par===r.yes.exp),"with every will: the parents gain: "+JSON.stringify(r.yes));
T(r.l0===undefined||(r.l0===80&&r.l1===76),"the family's loyalty starts from 80: "+JSON.stringify([r.l0,r.l1]));
T(r.h0==="Luis Virelli"&&r.h1&&r.self&&r.by&&r.h2==="Luis Virelli","the head of the family buys: "+JSON.stringify([r.h0,r.h1,r.self,r.by,r.h2]));
r=await p.evaluate(()=>{const P=G.fam22.p,W=V208.will;const K=Object.values(P).find(x=>x.dd==null&&adult22(x)&&x.n!=="Luis Virelli"&&dep208(x)&&!x.sp&&parents208(x.n).length);if(!K)return null;window.KW={...W};W.age=99;W.young=0;parents208(K.n).forEach(x=>{G.trust[x]=10;});G.v208.h["h:"+hhOf44(K.n)]={u:"bev",st:"Test Drive",no:100,k:"villa",tr:5,g:null};Object.keys(G.v44.dt).forEach(k=>{if(G.v44.dt[k].a===K.n||G.v44.dt[k].b===K.n)delete G.v44.dt[k];});homePop208(parents208(K.n)[0]);return K.n;});
if(r){await p.waitForTimeout(400);await p.click('#modal .hl208 [data-gp208="'+r+'"]');await p.waitForTimeout(500);await p.evaluate(()=>document.querySelector('#modal [data-gr208="piz"]').click());await p.waitForTimeout(300);
 const q=await p.evaluate(()=>{const m=document.querySelector('#modal .pop'),o={};o.rows=m.querySelectorAll('.wl208 span.r').length;o.btn=m.querySelector('[data-gf208]').textContent;o.small=[...m.querySelectorAll('.wl208 *')].filter(e=>e.children.length===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length;Object.assign(V208.will,KW);return o;});
 T(q.rows===2&&/BY MY WORD/.test(q.btn)&&q.small===0,"the popup names both wills and words the button: "+JSON.stringify(q));await shut();}
// 7
r=await p.evaluate(()=>{const o={},P=G.fam22.p,M=V208.move,keep={...M},day=Math.floor(G.t);G.alerts.length=0;
 const C=()=>Object.values(P).filter(x=>x.dd==null&&x.n!=="Luis Virelli"&&age22(x)>=M.age&&dep208(x)).sort((a,b)=>a.n<b.n?-1:1);o.c=C().length;
 M.ch=0;M.crowd=0;M.dating=0;o.zero=moveDay208(day);
 M.ch=1;const first=C()[0],old=hhOf44(first.n),luis0=hhOf44("Luis Virelli");G.v44.dt[key44(first.n,"Test Partner Zed")]={a:first.n,b:"Test Partner Zed",since:day};o.one=moveDay208(day);
 o.first=hhOf44(first.n)!==old&&G.v208.out[0].n===first.n&&G.v208.out[0].w==="Test Partner Zed";o.mates=mates208(first.n).map(x=>x.n+(x.ext?"*":"")).join();o.al=G.alerts.some(a=>/moved out/.test(a.title)&&a.lines.join(" ").includes(home208(first.n).addr));
 for(let i=1;i<40;i++)moveDay208(day+i*31);o.left=C().length;o.luis=hhOf44("Luis Virelli")===luis0;
 o.kids=Object.values(P).filter(x=>x.dd==null&&!adult22(x)).every(k=>hhMembers44(hhOf44(k.n)).some(a=>a.dd==null&&adult22(a)&&((k.par||[]).includes(a.n)||hhOf44(k.n)==="nonna")));
 o.roof=Object.keys(G.v44.hh).every(id=>new Set(hhMembers44(id).filter(x=>x.dd==null).map(x=>home208(x.n).line)).size<=1);Object.assign(M,keep);delete G.v44.dt[key44(first.n,"Test Partner Zed")];o.w=mates208(first.n).some(x=>x.ext);return o;});
T(r.c>=2&&r.zero===0&&r.one===1&&r.first&&/Test Partner Zed\*/.test(r.mates)&&r.al,"moving out: none at nought, one when certain, with the one they see, told: "+JSON.stringify(r));
T(r.left===0&&r.luis&&r.kids&&r.roof&&!r.w,"everyone grown moved in the end; Luis stays; no child alone; the partner leaves with the break-up: "+JSON.stringify(r));
// 8
r=await p.evaluate(()=>{const o={},P=G.fam22.p,A=DEP,id=hhOf44(A),rec=G.v208.h["h:"+id];o.rec=!!rec;const id2=newHh208([A],"");o.moved=hhOf44(A)===id2&&hhMembers44(id).length===0;tidy208();o.gone=!G.v44.hh[id]&&!G.v208.h["h:"+id];o.with=G.v208.h["h:"+id2]===rec;o.nonna=!!G.v44.hh.nonna;return o;});
T(Object.values(r).every(Boolean),"an emptied household goes, its home goes with the people: "+JSON.stringify(r));
// 9
await p.evaluate(()=>{G.t+=1;dayTick(Math.floor(G.t));window.SNAP=JSON.stringify(G.v208.h);save();});await p.reload();await start();
r=await p.evaluate(()=>({h:Object.keys((G.v208||{}).h||{}).length,dep:home208(Object.keys(G.fam22.p).find(n=>((G.v208.h["h:"+hhOf44(n)]||{}).g||{}).r==="piz")).gift.r}));T(r.h>=4&&r.dep==="piz","a saved game keeps the homes: "+JSON.stringify(r));
await p.evaluate(()=>{delete G.v208;save();});await p.reload();await start();
r=await p.evaluate(()=>{const u=G.v208===undefined;G.t+=1;dayTick(Math.floor(G.t));const n=Object.keys(G.fam22.p).find(x=>x!=="Luis Virelli"&&G.fam22.p[x].dd==null);prof24(n);return {u,v:!!G.v208,chip:!!document.querySelector('#modal .hc208'),gift:!!home208(n).gift};});
T(r.u&&r.v&&r.chip,"an older save: "+JSON.stringify(r));
T(errs.length===0,"page errors: "+errs.join(" | "));
console.log(`v208 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
