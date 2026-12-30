// v192 (Session 112): the Foundation tree — part 1 of docs/NONPROFIT_PLAN.md.
// 1. nothing before the mother; how many; the six ways (needs, costs, starts); 2. the two streams (donors, our cut, real work, the line, gifts, grants, trust);
// 3. the board (three seats, one a person, effects, the person's page); 4. the five sizes; 5. the scandal and the bequest; 6. the page, the file, the map panel, The Books, Needs you, the whisper, pictures; 7. an old save.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v192|v191/.test(m.text()))errs.push(m.text().slice(0,200));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
let r=await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();const off=()=>document.querySelector('#modal').classList.remove('on');off();const out={fresh:!G.v192};on163=()=>null;G.cash=9e6;G.bank=9e6;G.dirty=9e6;G.rep.respect=0;G.rep.image=0;
 manage("fin","Non-Profits");out.sec=G.ui.sub.fin+"/"+G.ui.sec26["fin|"+G.ui.sub.fin];out.noM=/Found the Virelli Foundation first/.test(document.querySelector('#v-fin').textContent);out.lock=need192("found");out.none=open192("found","youth",null)===null;
 foundFn189();off();out.max0=maxNp192();G.rep.respect=45;out.max1=maxNp192();G.rep.respect=999;out.max2=maxNp192();G.rep.respect=45;
 out.d=dists192().length;const d=dists192()[0];out.pr=need192("priest",d);G.rep.image=5;out.pr2=need192("priest",d);out.wife=need192("wife");out.beq=need192("beq");
 const c0=clean();const A=open192("found","youth",d);out.a=A&&{nm:A.nm,tr:A.tr,don:A.don,t:A.t};out.paid=Math.round(c0-clean());off();
 const B=open192("priest","arts",d);out.b=B&&{c:B.c,tr:B.tr,don:B.don};out.prTwice=need192("priest",d);off();
 const C=open192("take","youth",d);out.c=C&&{nm:C.nm,don:C.don,old:OLD192.includes(C.nm.replace(/ \(.*$/,""))};out.takeQ=need192("take");off();
 const PB=payB97;payB97=()=>[{id:"tb1",n:"Councilman Test Bianchi"}];out.wifeOk=need192("wife");const W=open192("wife","health",d);out.w=W&&{nm:W.nm,off:W.off,don:W.don};out.wife2=need192("wife");payB97=PB;off();
 out.n=G.v192.np.length;G.rep.respect=30;out.full=need192("found");G.rep.respect=200;return out;});
T(r.fresh&&r.sec==="The Books/Non-Profits"&&r.noM&&/Found the Virelli Foundation first/.test(r.lock)&&r.none,"nothing before the mother: the page says so and no way opens ("+r.sec+")");
T(r.max0===2&&r.max1===5&&r.max2===12,"how many: 2, one more every 15 respect, 12 at most ("+r.max0+", "+r.max1+", "+r.max2+")");
T(/Image 3/.test(r.pr)&&r.pr2===""&&/payroll/.test(r.wife)&&/No will/.test(r.beq),"a lock names its need: the Father wants image, the wife a man on our payroll, a bequest a will");
T(r.a&&r.a.tr===50&&r.a.don===0&&r.a.t===0&&/Virelli Youth League of/.test(r.a.nm)&&r.paid===15000,"found it ourselves: $15,000, trust 50, no donors yet ("+(r.a&&r.a.nm)+")");
T(r.b&&r.b.c==="church"&&r.b.tr===65&&r.b.don===600&&/already has his fund/.test(r.prTwice),"the Father's fund is a parish cause, trust 65, once a district");
T(r.c&&r.c.old&&r.c.don===1600&&/next quarter/.test(r.takeQ),"a dying charity keeps its name and 40% of its donors; one a quarter ("+(r.c&&r.c.nm)+")");
T(r.wifeOk===""&&r.w&&/Bianchi Family Fund/.test(r.w.nm)&&r.w.off==="tb1"&&/payroll/.test(r.wife2),"a politician's wife: named after her husband on our payroll, one fund a wife ("+(r.w&&r.w.nm)+")");
T(r.n===4&&/More respect/.test(r.full),"at the limit the next one asks for more respect");

console.log("2. the two streams");
r=await p.evaluate(()=>{const out={},V=G.v192,N=V.np[0],off=()=>document.querySelector('#modal').classList.remove('on');out.line0=line192(N);N.don=2000;const d0=G.dirty;out.g=give192(N.id,3000);out.pot=N.pot;out.tr0=N.tr;give192(N.id,3000);out.tr1=Math.round(N.tr);out.took=Math.round(d0-G.dirty);
 V.np.slice(1).forEach(x=>{x.don=0;x.sk=1;});N.tr=50;N.sk=1;const b0=G.bank,img0=G.rep.image,lt=G.launderedTotal||0;V.img=0;month192(Math.floor(G.t));out.bank=Math.round(G.bank-b0);out.last=N.last;out.pot2=N.pot;out.in2=N.in;out.lt=Math.round((G.launderedTotal||0)-lt);out.line1=line192(N);out.don=Math.round(N.don);out.img=V.img;
 N.sk=0;N.tr=50;month192(Math.floor(G.t));out.hon=N.tr;N.sk=2;N.tr=50;month192(Math.floor(G.t));out.gre=N.tr;N.tr=30;N.don=1000;month192(Math.floor(G.t));out.fall=Math.round(N.don);N.tr=50;N.sk=1;
 V.img=49000;N.don=4000;N.sk=0;const i1=G.rep.image;month192(Math.floor(G.t));out.imgUp=G.rep.image-i1;N.sk=1;off();return out;});
T(r.line0===3000&&r.g&&r.pot===3000&&r.tr0===50&&r.tr1===20&&r.took===6000,"a parish non-profit explains $3,000 with no donors; a gift over the line costs trust ("+r.tr1+")");
T(r.bank===Math.round(2000*.3)+Math.round(6000*.92)&&r.last===2000&&r.pot2===0&&r.in2===0&&r.lt===6000,"the 1st: our cut of the real donors (30%) and the gifts back as grants (8% kept) land clean ("+r.bank+")");
T(r.line1===5000&&r.don>2000&&r.img===1400,"what real donors gave explains as much dirty money next month; donors grow; the rest did real work ("+r.line1+", "+r.don+")");
T(r.hon===53&&r.gre===46&&r.fall===880,"an honest cut raises trust, a greedy one lowers it; under 40 the donors leave ("+r.hon+", "+r.gre+", "+r.fall+")");
T(r.imgUp===1,"real work lifts the image (+1 every $50,000)");

console.log("3. the board");
r=await p.evaluate(()=>{const out={},V=G.v192,N=V.np[0],M=V.np[1];v130Fix().mig=1;["Test Chair","Test Purse","Test Face"].forEach(n=>{if(!G.crew.includes(n))G.crew.push(n);});const SK=sk32;sk32=n=>/^Test /.test(n)?{cha:5,neg:5,hak:1}:SK(n);
 G.hc=G.hc||{};delete G.hc["The Money Man"];out.vac=bd192(N,"treas192").n===null;const l0=line192(N),a0=adm192(N);setBoard192(N.id,"treas192","Test Chair");out.noSet=!(N.b&&N.b.treas192);G.hc["The Money Man"]="Test Purse";out.line=line192(N)/l0;out.adm=a0-adm192(N);setBoard192(N.id,"chair192","Test Chair");setBoard192(N.id,"face192","Test Face");
 out.fix=[bd192(N,"chair192").n,bd192(M,"chair192").n,bd192(N,"treas192").n,bd192(M,"treas192").n,!(N.b&&N.b.chair192)].join("|");out.tl=titles24("Luis Virelli").map(x=>x[1]).join("|");out.tp=titles24("Test Purse").map(x=>x[1]).join("|");
 out.t=titles24("Test Face").map(x=>x[1]).join("|");setBoard192(M.id,"face192","Test Face");out.moved=!N.b.face192&&M.b.face192==="Test Face";setBoard192(N.id,"face192","Test Face");out.back=!M.b.face192;
 N.tr=50;N.sk=1;N.don=1000;const X=JSON.parse(JSON.stringify(N));month192(Math.floor(G.t));out.tr=N.tr;out.don=N.don;const b=N.b,FX=fixed195;N.b={};fixed195=k=>k==="face192"?undefined:null;N.tr=50;N.don=1000;N.last=X.last;month192(Math.floor(G.t));out.don0=N.don;out.tr0=N.tr;N.b=b;fixed195=FX;
 manage("fin","Non-Profits");const c=document.querySelector('#v-fin [data-np192="'+N.id+'"]');out.card=!!c;c.click();const P=document.querySelector('#modal.on .po192');out.pop=!!P;out.seats=P?P.querySelectorAll('[data-bs192]').length:0;out.down=P?P.querySelectorAll('[data-bx192]').length:0;out.skim=P?P.querySelectorAll('[data-sk192]').length:0;out.fx=P?P.querySelectorAll('.fx195').length:0;out.fxt=P?[...P.querySelectorAll('.fx195')].map(e=>e.textContent).join('|'):'';
 delete G.hc['The Money Man'];pop192(N.id);{const Q=document.querySelector('#modal.on .po192');out.go=Q.querySelectorAll('[data-go195]').length;Q.querySelector('[data-go195]').click();out.went=G.ui.tab+'/'+(document.querySelector('#modal.on')?'open':'closed');G.hc['The Money Man']='Test Purse';manage('fin','Non-Profits');pop192(N.id);}
 document.querySelector('#modal.on .po192 [data-bx192="face192"]').click();out.stood=!N.b.face192&&!!document.querySelector('#modal.on .po192');setBoard192(N.id,"face192","Test Face");
 document.querySelector('#modal [data-bs192="face192"]').click();out.picker=!!document.querySelector('#modal.on')&&/Public face/.test(document.querySelector('#modal').textContent);document.querySelector('#modal').classList.remove('on');window.SK192=SK;return out;});
T(Math.abs(r.line-1.15)<.01&&Math.abs(r.adm-.025)<1e-9,"a treasurer explains more (3% a point) and keeps less of the grants");
T(/Public face of /.test(r.t)&&r.moved&&r.back,"the public face stands on the person's page; one face a person ("+r.t+")");
T(r.vac&&r.noSet&&r.fix==="Luis Virelli|Luis Virelli|Test Purse|Test Purse|true"&&/Chair of the Foundation/.test(r.tl)&&/Treasurer of the Foundation/.test(r.tp),"v195: the Don chairs every non-profit, The Money Man is every treasurer, neither seat can be given ("+r.fix+")");
T(r.tr===51.5&&r.tr0===50&&r.don>r.don0,"a public face raises trust every month, a chair brings donors faster ("+r.tr+", "+Math.round(r.don)+" > "+Math.round(r.don0)+")");
T(r.card&&r.pop&&r.seats===1&&r.down===1&&r.skim===3&&r.stood&&r.fx===2&&/head of La Cattedrale/.test(r.fxt)&&r.go===1&&/^crew\/closed/.test(r.went),"a card opens the file: one seat to give, two fixed, SEAT IL NOTAIO leads to the Organigram ("+r.went+" "+r.fxt+")");
T(r.picker,"a seat opens the one picker (seat98)");

console.log("4. the five sizes");
r=await p.evaluate(()=>{const out={},V=G.v192,N=V.np[0],day=Math.floor(G.t);N.tr=45;N.don=0;N.td=day;out.n1=growNeed192(N);N.td=day-61;out.n2=growNeed192(N);N.tr=55;out.n3=growNeed192(N);N.don=3300;out.n4=growNeed192(N);const c0=clean(),i0=G.rep.image;out.ok=grow192(N.id);out.paid=Math.round(c0-clean());out.t=N.t;out.cap=cap192(N);out.img=G.rep.image-i0;document.querySelector('#modal').classList.remove('on');
 N.td=day-130;N.tr=65;N.don=21000;const b=N.b;N.b={};out.n5=growNeed192(N);N.b=b;out.n6=growNeed192(N);grow192(N.id);N.td=day-250;N.tr=75;N.don=100000;const np=V.np;V.np=np.slice(0,2);out.n7=growNeed192(N);V.np=np;grow192(N.id);out.t3=N.t;
 N.td=day-400;N.tr=85;N.don=500000;const A=G.v190;G.v190=undefined;out.n8=growNeed192(N);G.v190=A;v190Fix().acc.Italy={bal:0,d:day,m:0,inv:0,frz:0};out.n9=growNeed192(N);grow192(N.id);out.t4=N.t;out.cap4=cap192(N);out.top=growNeed192(N);delete G.v190.acc.Italy;document.querySelector('#modal').classList.remove('on');return out;});
T(/2 months/.test(r.n1)&&/Trust 50/.test(r.n2)&&/80%/.test(r.n3)&&r.n4==="","a step up needs months, trust and donors at 80%");
T(r.ok&&r.paid===30000&&r.t===1&&r.cap===25000&&r.img===1,"Parish → City: $30,000, up to $25,000 a month, image +1");
T(/public face/i.test(r.n5)&&r.n6===""&&/Three non-profits/.test(r.n7)&&r.t3===3,"State wants a public face (and The Money Man), National three non-profits");
T(/account abroad/.test(r.n8)&&r.n9===""&&r.t4===4&&r.cap4===3000000&&/As large/.test(r.top),"International wants an account abroad: up to $3,000,000 a month "+JSON.stringify([r.n8,r.n9,r.t4,r.cap4,r.top]));

console.log("5. the scandal and the bequest");
r=await p.evaluate(()=>{const out={},V=G.v192,N=V.np[2],off=()=>document.querySelector('#modal').classList.remove('on');off();G.t=Math.floor(G.t)+5;V.q.length=0;N.tr=20;N.sc=-999;N.skel=0;V.np.forEach(x=>{if(x!==N)x.tr=Math.max(x.tr,60);});const F=frac;frac=function(a,b){return b==="beq192"?1:F.apply(this,arguments);};month192(Math.floor(G.t));
 out.q=V.q.filter(x=>x.k==="scan"&&x.id===N.id).length;flush192();const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.ch=document.querySelectorAll('#modal .ch').length;out.key=chain184({id:"scandal192"},"night","story")[0];
 const n0=V.np.length;[...document.querySelectorAll('#modal .ch')][2].click();off();out.closed=V.np.length===n0-1;month192(Math.floor(G.t));out.gap=!V.q.some(x=>x.k==="scan");
 const S=V.np[1];S.skel=Math.floor(G.t);S.tr=70;V.q.length=0;month192(Math.floor(G.t));out.skel=V.q.some(x=>x.why==="skel")&&Math.round(S.tr)<=50;out.skelD=[V.q,S.tr,S.id];V.q.length=0;
 V.beq=null;frac=function(a,b){return b==="beq192"?0:F.apply(this,arguments);};month192(Math.floor(G.t));frac=F;out.beq=V.beq&&{a:V.beq.amt,s:V.beq.sur,u:V.beq.until-Math.floor(G.t)};flush192();const B=document.querySelector('#modal.on .pop');out.bt=B&&B.querySelector('h3').textContent;out.need=need192("beq");[...document.querySelectorAll('#modal .ch')][0].click();off();
 const Z=open192("beq","youth",dists192()[0]);out.z=Z&&{nm:Z.nm,tr:Z.tr,last:Z.last,don:Z.don};out.used=!V.beq;off();const R=rows187();out.rows=R.length;out.pics=["story_scandal192","story_bequest192"].every(k=>R.some(x=>x.k===k&&x.d.length>40));return out;});
T(r.q===1&&r.title==="A Question About a Charity"&&r.ch===4&&r.key==="story_scandal192","trust under 25: a question in the paper, four answers, its own picture");
T(r.closed&&r.gap,"wound up quietly it is gone; no second question at once");
T(r.skel,"what the last treasurer left behind comes out: trust −25 and a question "+JSON.stringify(r.skelD));
T(r.beq&&r.beq.a>=20000&&r.beq.a<=80000&&r.beq.u===60&&r.bt==="A Widow's Will"&&r.need==="","a will names the family: 60 days to choose ("+JSON.stringify(r.beq)+")");
T(r.z&&/Bequest/.test(r.z.nm)&&r.z.tr===75&&r.z.last===(r.beq&&r.beq.a)&&r.z.don===2400&&r.used,"in her name: trust 75, her money explains the first month ("+(r.z&&r.z.nm)+")");
T(r.rows===117&&r.pics,"both pop-ups have their own picture row ("+r.rows+")");

console.log("6. screens");
r=await p.evaluate(async()=>{const out={},V=G.v192,N=V.np[0],off=()=>document.querySelector('#modal').classList.remove('on');off();manage("fin","Non-Profits");const v=document.querySelector('#v-fin');out.cards=v.querySelectorAll('.np192').length===V.np.length;out.ways=v.querySelectorAll('.wy192').length;out.mother=!!v.querySelector('.mo192');
 const R=v.getBoundingClientRect(),over=[...v.querySelectorAll('.np192,.wy192')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.bottom>innerHeight+2||r.right>innerWidth+2);}).length;out.fit=over===0&&document.documentElement.scrollHeight<=innerHeight+2;
 N.tr=30;NC64.k="";out.need=needsAll64().some(x=>x.id==="np192");const it=items117({id:"np192"});out.sel=it.length&&!!document.querySelector(it[0].go.sel[0]);N.tr=60;NC64.k="";out.gone=!needsAll64().some(x=>x.id==="np192");
 const h=MIS108.find(x=>x.id==="np192");out.h0=h.when();const np=V.np;V.np=[];out.h1=h.when();V.np=np;N.pot=7000;out.away=away191().fn>=7000;N.pot=0;
 out.tut=/Six ways/.test(TUTOR["fin|Non-Profits"])&&/\$15,000/.test(TUTOR["fin|Non-Profits"]);showOnMap(N.dist);await new Promise(z=>setTimeout(z,700));renderPanel();const s=document.querySelector('#dpanel .pl191');out.strip=s?s.textContent:"";const b=document.querySelector('#dpanel .pl191 [data-go191="Non-Profits"]');if(b)b.click();await new Promise(z=>setTimeout(z,300));out.back=G.ui.tab+"/"+G.ui.sec26["fin|"+G.ui.sub.fin];
 const c=document.querySelector('#v-fin [data-np192="'+N.id+'"]');c.click();const g=document.querySelector('#modal #gg192');document.querySelector('#modal #ga192').value=1000;const d0=G.dirty;g.click();out.gave=Math.round(d0-G.dirty)===1000&&!!document.querySelector('#modal.on .po192');
 document.querySelector('#modal [data-sk192="0"]').click();out.cut=N.sk===0;document.querySelector('#modal [data-cl192]').click();out.wound=!np192(N.id)&&!document.querySelector('#modal.on');return out;});
T(r.cards&&r.ways===6&&r.mother,"the page: the mother, a card a daughter, six ways");
T(r.fit,"the page fits the view");
T(r.need&&r.sel&&r.gone,"Needs you: a non-profit losing trust lights its card, and leaves when trusted");
T(!r.h0&&r.h1,"the Consigliere whispers when the mother has no daughter");
T(r.away&&r.tut,"gifts waiting count on The Books' line; the ⓘ reads the tables");
T(new RegExp("VIRELLI FOUNDATION").test(r.strip)&&r.back==="fin/Non-Profits","the district's panel names its non-profits and opens the page ("+r.back+")");
T(r.gave&&r.cut&&r.wound,"in the file: GIVE, the cut and WIND IT UP work");

console.log("7. an old save");
r=await p.evaluate(()=>{const out={};const s=JSON.parse(JSON.stringify(G));delete s.v192;G=upgrade(s);out.clean=!G.v192;try{renderPanel();manage("fin","Non-Profits");out.made=!!G.v192&&G.v192.np.length===0;out.t=titles24("Test Chair").some(x=>/Chair of/.test(x[1]));G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));out.ok=1;}catch(e){out.e=e.message;}
 const s2=JSON.parse(JSON.stringify(G));delete s2.v192;delete s2.v189;delete s2.v190;G=upgrade(s2);try{G.t+=1;dayTick(Math.floor(G.t));out.idle=!G.v192;away191();renderPanel();}catch(e){out.e=e.message;}return out;});
T(r.clean&&r.made&&!r.t&&r.ok&&r.idle,"a save from before v192 loads by itself; with no Foundation nothing ticks "+JSON.stringify(r));
T(errs.length===0,"no page errors: "+errs.slice(0,3).join(" | "));
console.log(`v192 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
