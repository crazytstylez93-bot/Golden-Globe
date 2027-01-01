// v203 (Session 114): loyalty to the Don, the outfit badge, the pull of the life.
// 1. Luis is never promoted: no promotion popup opens for him, from the button or from a list; the popup shows the painting of its own person.
// 2. Loyalty: blood +10, married in +5, a stranger nothing; a member +6 and more a rung; never over 100.
// 3. A promotion: what prev203 foretells is what happens — much in its own house, less in the other.
// 4. Hovering a promotion button shows it on the two rings (number, +n, the mark) and leaving puts them back; nothing else on the popup changes.
// 5. The pull of the life: five bars instead of faces, five different words; no face is left on the family tree or in its legend.
// 6. The outfit badge: a gang man, a cartel man, a mafia man, an MC man, a friend without outfit, Luis; on the person's file (12 px or more),
//    in a picker's row and on hover over a bare name.
// 6b. Luis, Rosie and Enzo are Sofia and Alessandro's children (Nonna the grandmother); an older save is brought in line by itself.
// 7. No state of its own; a saved game loads; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
await p.goto(URL);await start();
console.log("seed "+await p.evaluate(()=>G.seed));
// 1
let r=await p.evaluate(()=>{const M=document.querySelector('#modal');const o={};promote49("Luis Virelli");o.a=!M.querySelector('.pr50');M.classList.remove('on');promo50("Luis Virelli");o.b=!(M.classList.contains('on')&&M.querySelector('.pr50'));M.classList.remove('on');STK32.length=0;
 promo50("Marco Virelli");o.c=!!(M.classList.contains('on')&&M.querySelector('.pr50[data-n50="Marco Virelli"]'));M.classList.remove('on');STK32.length=0;return o;});
T(r.a&&r.b,"Luis can be promoted "+JSON.stringify(r));T(r.c,"another of the family cannot be promoted any more");
// 1b: the popup shows the painting of the person it is opened for, also the third in a row
r=await p.evaluate(async()=>{const M=document.querySelector('#modal');const L=Object.keys(G.fam22.p).filter(n=>n!=="Luis Virelli"&&adult22(G.fam22.p[n])&&pic185(n)).slice(0,3);const out=[];for(const n of L){STK32.length=0;M.classList.remove('on');promo50(n);await new Promise(r=>setTimeout(r,350));const f=M.querySelector('.fc114');out.push(!!(f&&f.innerHTML.includes(pic185(n)+".webp")));}M.classList.remove('on');STK32.length=0;return out;});
T(r.length===3&&r.every(x=>x),"the promotion popup shows another face than its person's: "+r);
// 2
r=await p.evaluate(()=>{v50Fix();const P=G.fam22.p;const blood=Object.keys(P).find(n=>!P[n].inl&&n!=="Luis Virelli"&&G.trust[n]<=85&&!G.crew.includes(n)),inl=Object.keys(P).find(n=>P[n].inl&&G.trust[n]<=85&&!G.crew.includes(n));const con=CONTACTS.find(c=>!G.crew.includes(c[0])&&!P[c[0]])[0];
 const o={blood:[G.trust[blood],loyO50(blood,"b"),loyO50(blood,"c")],inl:[G.trust[inl],loyO50(inl,"b")],con:[Math.round(loy24(con,who24(con))),loyO50(con,"b")]};G.trust[blood]=99;o.cap=loyO50(blood,"b");return o;});
T(r.blood[1]===r.blood[0]+10&&r.blood[2]===r.blood[0]+10,"blood +10: "+r.blood);T(r.inl[1]===r.inl[0]+5,"married in +5: "+r.inl);T(r.con[1]===r.con[0],"a stranger gets a bonus: "+r.con);T(r.cap===100,"loyalty over 100: "+r.cap);
// 3
r=await p.evaluate(()=>{const n=CONTACTS.find(c=>!G.crew.includes(c[0])&&!G.fam22.p[c[0]]&&orgOf32(c[0])==="neutral")[0];const b0=loyO50(n,"b");join50(n);G.trust[n]=50;v130Fix().mig=1;const o={n,r0:rung50(n,"b")};o.in=[loyO50(n,"b"),loyO50(n,"c")];
 const P=prev203(n,"b");ACT50.promote(n,"b");o.r1=rung50(n,"b");o.after=[loyO50(n,"b"),loyO50(n,"c")];o.P=P;
 const Q=prev203(n,"c"),rc=rung50(n,"c");ACT50.promote(n,"c");o.rc=[rc,rung50(n,"c")];o.after2=[loyO50(n,"b"),loyO50(n,"c")];o.Q=Q;window.N203=n;return o;});
T(r.r1>r.r0,"the promotion did not happen "+JSON.stringify(r));
T(r.after[0]===r.P.b[1]&&r.after[1]===r.P.c[1],"Bone 17's promotion: foretold "+JSON.stringify(r.P)+" got "+r.after);
T(r.P.b[1]-r.P.b[0]>r.P.c[1]-r.P.c[0]&&r.P.c[1]>r.P.c[0],"its own house gains more than the other: "+JSON.stringify(r.P));
if(r.rc[1]>r.rc[0]){T(r.after2[0]===r.Q.b[1]&&r.after2[1]===r.Q.c[1],"La Cattedrale's promotion: foretold "+JSON.stringify(r.Q)+" got "+r.after2);T(r.Q.c[1]-r.Q.c[0]>r.Q.b[1]-r.Q.b[0],"La Cattedrale gains more than Bone 17 there");}
// 4
await p.evaluate(()=>{G.trust[window.N203]=40;G.v50.ly[window.N203]={};STK32.length=0;promo50(window.N203);});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const M=document.querySelector('#modal');const R=[...M.querySelectorAll('.rg114 .rr114 .r62')];return {rings:R.length,was:R.map(x=>x.querySelector('b').textContent),btn:M.querySelectorAll('.pr50 [data-pm50]').length,P:prev203(window.N203,M.querySelector('.pr50 [data-pm50]').dataset.pm50),txt:M.querySelector('.pop').innerText.length};});
T(r.rings===2&&r.btn>=1,"the promotion popup: rings "+r.rings+", buttons "+r.btn);
await p.hover('#modal .pr50 [data-pm50]');await p.waitForTimeout(150);
let h=await p.evaluate(()=>{const M=document.querySelector('#modal');const R=[...M.querySelectorAll('.rg114 .rr114 .r62')];return {now:R.map(x=>x.querySelector('b').textContent),plus:R.map(x=>x.querySelector('small').textContent),mark:R.map(x=>x.classList.contains('pv203')),p:R.map(x=>x.style.getPropertyValue('--p').trim()),fs:R.map(x=>parseFloat(getComputedStyle(x.querySelector('small')).fontSize))};});
T(h.mark[0]&&h.mark[1]&&+h.now[0]===r.P.b[1]&&+h.now[1]===r.P.c[1],"hover: the rings show "+h.now+" for "+JSON.stringify(r.P));
T(h.plus[0]==="+"+(r.P.b[1]-r.P.b[0])&&h.plus[1]==="+"+(r.P.c[1]-r.P.c[0])&&h.fs.every(x=>x>=12),"hover: the gain under the number "+h.plus+" at "+h.fs+" px");
T(+h.p[0]===r.P.b[1],"hover: the ring's arc "+h.p);
await p.mouse.move(5,5);await p.waitForTimeout(150);
h=await p.evaluate(()=>{const M=document.querySelector('#modal');const R=[...M.querySelectorAll('.rg114 .rr114 .r62')];return {now:R.map(x=>x.querySelector('b').textContent),mark:R.some(x=>x.classList.contains('pv203')),plus:R.map(x=>x.querySelector('small').textContent).join(""),txt:M.querySelector('.pop').innerText.length};});
T(!h.mark&&h.now.join()===r.was.join()&&h.plus===""&&h.txt===r.txt,"leaving puts the rings back: "+h.now+" was "+r.was);
await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');STK32.length=0;});
// 5
r=await p.evaluate(()=>{const A=[2,1,0,-1,-2].map(a=>att22(a));return {ic:A.map(x=>x[0]),tx:A.map(x=>x[1]),face:A.some(x=>/[😈🙂😐🙁😠]/u.test(x[0]))};});
T(!r.face&&new Set(r.ic).size===5&&new Set(r.tx).size===5&&r.ic.every(x=>/pl204/.test(x)),"the pull of the life: "+r.ic+" "+r.tx);
await p.evaluate(()=>manage("crew"));await p.waitForTimeout(900);
r=await p.evaluate(()=>{const pg=document.querySelector('#page')||document.body;const t=pg.innerText+[...pg.querySelectorAll('[data-tip]')].map(e=>e.dataset.tip).join(' ');return {face:/[😈🙁😠]/u.test(t),pull:/pull of the life/.test(t),bars:pg.querySelectorAll('.pl204').length>=5};});
T(!r.face&&r.pull&&r.bars,"the family page: "+JSON.stringify(r));
// 6
r=await p.evaluate(()=>{const T=trees118b();const pick=(id,f)=>{const B=T.o[id];if(!B)return "";const P=B.ppl.find(x=>{const R=rg118(x.n);return R&&(R.src==="tree"||R.src==="riv");});return P?P.n:"";};
 const mcId=Object.keys(T.o).find(i=>T.o[i].kind==="biker"),gId=Object.keys(T.o).find(i=>T.o[i].kind==="gang");
 const o={art:aff203("Arturo “Art” Velásquez"),sin:aff203(pick("sinaloa")),ndr:aff203(pick("ndr")),mc:aff203(pick(mcId)),gang:aff203(pick(gId)),giu:aff203("Giulia Marino"),luis:aff203("Luis Virelli"),own:aff203(window.N203)};
 const M=document.querySelector('#modal');pf40("Arturo “Art” Velásquez");const c=M.querySelector('.tb40 .af203');o.chip=c?[c.dataset.af203,c.innerText,parseFloat(getComputedStyle(c).fontSize),c.dataset.tip]:null;M.classList.remove('on');STK32.length=0;
 pf40("Giulia Marino");const c2=M.querySelector('.tb40 .af203');o.chip2=c2?c2.dataset.af203:null;o.one=M.querySelectorAll('.tb40 [data-af203]').length/* v348: what she earned stands in the same dress */;M.classList.remove('on');STK32.length=0;
 o.cell=cell131("Arturo “Art” Velásquez");o.cell2=cell131("Giulia Marino");return o;});
T(r.art.k==="gang"&&/18th/.test(r.art.org),"Art: "+JSON.stringify(r.art));T(r.sin.k==="cartel","a Sinaloa man: "+JSON.stringify(r.sin));T(r.ndr.k==="mafia","an 'Ndrangheta man: "+JSON.stringify(r.ndr));
T(r.mc.k==="mc","an MC man: "+JSON.stringify(r.mc));T(r.gang.k==="gang","a gang's man: "+JSON.stringify(r.gang));T(r.giu.k==="none"&&!r.giu.org,"Giulia: "+JSON.stringify(r.giu));
T(r.luis.k==="ours","Luis: "+JSON.stringify(r.luis));T(r.own.k==="ours"||r.own.ours,"one of ours: "+JSON.stringify(r.own));
T(r.chip&&r.chip[0]==="gang"&&/GANG/.test(r.chip[1])&&/18th/.test(r.chip[1])&&r.chip[2]>=12&&/18th/.test(r.chip[3]),"the badge on the file: "+JSON.stringify(r.chip));
T(r.chip2==="none"&&r.one===1,"the badge of someone without outfit: "+r.chip2+" ×"+r.one);
T(/data-af203="gang"/.test(r.cell)&&/🔫/.test(r.cell)&&!/data-af203/.test(r.cell2),"the picker's row");
r=await p.evaluate(()=>{const d=document.createElement('div');d.id="t203";d.style.cssText="position:fixed;left:300px;top:300px;z-index:99999;font-size:20px";d.innerHTML='<b data-p24="Arturo “Art” Velásquez">Art</b>';document.body.appendChild(d);return 1;});
await p.hover('#t203 b');await p.waitForTimeout(200);
r=await p.evaluate(()=>{const x=document.querySelector('#t203 b'),t=document.querySelector('#tip');const o={tip:x.dataset.tip||"",shown:t&&getComputedStyle(t).display!=="none"?t.innerText:""};document.querySelector('#t203').remove();return o;});
T(/Gang/.test(r.tip)&&/18th/.test(r.tip)&&/18th/.test(r.shown),"hover over a bare name: "+JSON.stringify(r));
await p.mouse.move(5,5);
// 6b: Luis, Rosie and Enzo are Sofia and Alessandro's children; an older save is brought in line
r=await p.evaluate(()=>{const P=G.fam22.p,L="Luis Virelli",R="Rosetta “Rosie” Virelli",E="Lorenzo “Enzo” Virelli",S="Aunt Sofia Virelli",A="Alessandro Virelli",N="Nonna “Mamma Lupa” Virelli",o={};
 o.rel=[relLbl44(L,R),relLbl44(L,E),relLbl44(R,E),relLbl44(L,S),relLbl44(L,A),relLbl44(L,N),relLbl44(L,"Uncle Paolo Virelli"),relLbl44(L,"Marco Virelli"),relLbl44(R,"Daniel “Danny” Virelli")];
 o.par=[P[R].par.join(),P[E].par.join(),P[L].par.join()];o.who=[P[R].who,P[E].who,P[L].who,P[N].who];o.raised=P[L].raised||0;
 const g=JSON.parse(JSON.stringify(G));g.fam22.p[L].par=[N];g.fam22.p[L].raised=1;g.fam22.p[L].who="You. Born above the pizzeria; raised by Nonna.";g.fam22.p[R].who="Keeps things clean on paper. Mother of Danny & Nina.";g.fam22.p[E].who="Quiet, effective. Keeps the name off paperwork.";g.fam22.p[N].who="Great aunt and guardian. Ran Nonna's Cuts for decades.";const u=upgrade(g);
 o.old=[u.fam22.p[L].par.join(),u.fam22.p[L].raised||0,u.fam22.p[L].who.slice(0,30),u.fam22.p[R].who.slice(0,20),u.fam22.p[E].who.slice(0,14),u.fam22.p[N].who.slice(0,16),Object.keys(u.fam22.p).length===Object.keys(P).length];const u2=upgrade(JSON.parse(JSON.stringify(u)));o.twice=u2.fam22.p[R].who===u.fam22.p[R].who&&u2.fam22.p[L].par.join()===u.fam22.p[L].par.join();return o;});
T(r.rel[0]==="sibling"&&r.rel[1]==="sibling"&&r.rel[2]==="sibling","Luis, Rosie, Enzo: "+r.rel.slice(0,3));
T(r.rel[3]==="parent"&&r.rel[4]==="parent"&&r.rel[5]==="grandparent","Sofia, Alessandro, Nonna to Luis: "+r.rel.slice(3,6));
T(r.rel[6]==="aunt / uncle"&&r.rel[7]==="cousin"&&r.rel[8]==="child","Paolo an uncle, Marco a cousin, Danny Rosie's child: "+r.rel.slice(6));
T(r.par[0]===r.par[2]&&r.par[1]===r.par[2]&&/Sofia/.test(r.par[2])&&/Alessandro/.test(r.par[2])&&!r.raised,"the three share their parents: "+r.par);
T(/^Luis's older sister/.test(r.who[0])&&/^Luis's brother/.test(r.who[1])&&/Sofia and Alessandro's youngest/.test(r.who[2])&&/^Your grandmother/.test(r.who[3]),"the lines under the names: "+r.who.join(" | "));
T(r.old[0]===r.par[2]&&!r.old[1]&&/Sofia and Alessandro/.test(r.old[2])&&/^Luis's older sister/.test(r.old[3])&&/^Luis's brother/.test(r.old[4])&&/^Your grandmother/.test(r.old[5])&&r.old[6]&&r.twice,"an older save: "+r.old+" twice "+r.twice);
// 7
T(await p.evaluate(()=>typeof G.v203==="undefined"),"v203 keeps state");
await p.evaluate(()=>save());await p.reload();await start();
T(await p.evaluate(()=>G.crew.length>=1&&typeof loyO50("Marco Virelli","b")==="number"),"the saved game loads");
T(errs.length===0,"page errors: "+errs.slice(0,3).join(" | "));
console.log((bad?"FAILED ":"ok ")+"v203: "+ok+" ok, "+bad+" bad");await b.close();process.exit(bad?1:0);})();
