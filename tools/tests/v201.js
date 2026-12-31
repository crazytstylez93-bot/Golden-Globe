// v201 (Session 114): a seat's own portrait (Group 13, the 142 priority portraits).
// 1. The folder: every listed picture is a file; the seat files, 106 since v321 (oc_<org>_p<nnn>_<slug>) over the 15 trees; of the 16 retired names a plain file is there again only for a man whose name is his alone (his portraits of v321).
// 2. Every seat file: the tree card shows it; the same name anywhere else does not; the file's seat number is the person's place in the tree.
// 3. Leaders whose name is theirs alone show their plain file on the card; no two people of the trees share a picture file.
// 4. A click on a tree card: the outfit's man opens with the seat's face; a leader whose name is an official's opens his SEAT (face, age, outfit) with a
//    button to the namesake's file, which keeps its own face; a click elsewhere shows no seat face; a person of the world on a seat opens the file as before.
// 5. No state; the game loads again from its save; no page errors.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const ROOT=path.resolve(__dirname,'../..');const URL='file://'+path.join(ROOT,'GOLDEN_GLOBE.html');
const GONE=["bojan_or_evic","caio_c_ferreira","diego_el_tigre_salazar","giuseppe_k_greco","haruto_b_watanabe","ilir_krasniqi","kenji_s_ishikawa","miguel_el_chacal_vargas","pablo_el_primo_mendoza","pablo_el_toro_vargas","pasquale_j_esposito","pasquale_w_russo","rafael_el_cuervo_navarro","rafael_el_toro_herrera","shkelzen_dervishi","uche_nwosu"];
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
await p.goto(URL);await start();
console.log("seed "+await p.evaluate(()=>G.seed));
// 1
const keys=await p.evaluate(()=>Object.keys(HAVEP185).filter(k=>HAVEP185[k]===1));
const files=fs.readdirSync(path.join(ROOT,'images/people')).filter(f=>/\.webp$/.test(f)).map(f=>f.replace(/\.webp$/,''));
T(keys.length===files.length&&keys.every(k=>files.includes(k)),"the list and the folder differ: "+keys.length+" / "+files.length);
const oc=keys.filter(k=>/^oc_/.test(k));T(oc.length>=106,"seat files: "+oc.length);
{const x=await p.evaluate(L=>{const T=trees118b(),by={};for(const id in T.o)T.o[id].ppl.forEach(P=>{if(P&&P.n){const k=slug185(P.n);by[k]=(by[k]||0)+1;}});const src={};reg118();L.forEach(k=>{for(const id in T.o)T.o[id].ppl.forEach(P=>{if(P&&P.n&&slug185(P.n)===k)src[k]=(rg118(P.n)||{}).src;});});return L.filter(k=>HAVEP185[k]===1&&(by[k]!==1||src[k]!=="tree"));},GONE);T(!x.length,"a plain picture of a name that is not one man's alone: "+x.join());}
T(await p.evaluate(()=>+BUILD_ID.slice(1,4)>=201),"build");
// 2 + 3
const R=await p.evaluate(()=>{const T=trees118b();const o={n:0,card:0,else_:0,seat:0,orgs:{},plain:0,plainOk:0,share:0,miss:[]};const used={};
 for(const id in T.o){const B=T.o[id];for(let k=0;k<B.ppl.length;k++){const P=B.ppl[k];if(!P||!P.n)continue;const f=oc201(id,P.n)||(HAVEP185[slug185(P.n)]===1&&rg118(P.n)&&["tree","riv"].includes(rg118(P.n).src)?slug185(P.n):"");if(!f)continue;
   if(used[f]&&used[f]!==id+"#"+P.n)o.share++;used[f]=id+"#"+P.n;
   learnK118b(B,k);let seat=-1;for(let i=0;i<B.seats.length;i++)if(holder118b(B,i)===k){seat=i;break;}if(seat<0)continue;const h=card118b(B,seat);
   if(/^oc_/.test(f)){o.n++;o.orgs[id]=1;if(h.includes('data-oc201k="'+f+'"')&&h.includes(f+".webp"))o.card++;else o.miss.push(f);if(!face75(P.n).includes(f))o.else_++;if(+/_p(\d{3})_/.exec(f)[1]===k)o.seat++;}
   else{o.plain++;o.orgs[id]=1;if(h.includes(f+".webp")&&h.includes('data-oc201="'+id+'"'))o.plainOk++;}}}
 o.orgs=Object.keys(o.orgs).length;return o;});
T(R.n===oc.length&&R.card===R.n,"a tree card without its seat's picture: "+R.card+"/"+R.n+" "+R.miss.slice(0,3));
T(R.else_===0,"a leader without his own face outside the tree (v358: no namesakes any more): "+R.else_);
T(R.seat===R.n,"a seat file's number is not its person's place: "+R.seat);
T(R.plain>=53&&R.plainOk===R.plain,"plain files on the cards: "+R.plainOk+"/"+R.plain);
T(R.share===0,"two people share a picture: "+R.share);
T(R.orgs>=15,"trees with a painted leader: "+R.orgs);
// 4
const C=await p.evaluate(()=>{const T=trees118b();const M=document.querySelector('#modal');const o={gang:0,gangOk:0,other:0,otherOk:0,out:0,outOk:0,open:0};
 const click=(html)=>{const d=document.createElement('div');d.innerHTML=html;document.body.appendChild(d);d.querySelector('b').click();const r=[M.classList.contains('on'),M.querySelectorAll('[data-oc201k]').length];M.classList.remove('on');d.remove();return r;};
 for(const f of Object.keys(HAVEP185)){const m=/^oc_(.+?)_p(\d{3})_/.exec(f);if(!m)continue;const B=T.o[m[1]],P=B.ppl[+m[2]];const q=P.n.replace(/"/g,'&quot;');const g=kind40(P.n)==="gang";if((g?o.gang:o.other)>=6)continue;
  const r=click('<div data-oc201="'+B.id+'"><b data-p24="'+q+'">x</b></div>');if(r[0])o.open++;
  if(g){o.gang++;if(r[1]>=1&&M.querySelector('[data-oc201k="'+f+'"]'))o.gangOk++;const r2=click('<div><b data-p24="'+q+'">x</b></div>');o.out++;if(r2[1]===0)o.outOk++;}
  else{o.other++;const d=document.createElement('div');d.innerHTML='<div data-oc201="'+B.id+'"><b data-p24="'+q+'">x</b></div>';document.body.appendChild(d);d.querySelector('b').click();d.remove();
   const S=M.querySelector('.st201[data-st201="'+B.id+'"]');const tx=S?S.innerText:"";const small=S?[...S.querySelectorAll('p,span,button')].filter(e=>parseFloat(getComputedStyle(e).fontSize)<12).length:1;
   if(S&&S.querySelector('[data-oc201k="'+f+'"]')&&tx.includes(P.n)&&tx.includes(B.n)&&tx.includes("Age "+P.age)&&!small){const nb=S.querySelector('[data-nm201]');nb.click();if(M.classList.contains('on')&&!M.querySelector('.st201')&&M.querySelectorAll('[data-oc201k]').length===0&&/Legal world|One of ours/.test(M.innerText))o.otherOk++;}
   M.classList.remove('on');
   const r3=click('<div><b data-p24="'+q+'">x</b></div>');if(r3[1]!==0)o.otherOk--; }}
 /* a person of the world on a seat keeps the own file */
 o.link=0;o.linkOk=0;for(const id in T.o){const B=T.o[id];for(let k=0;k<B.base&&o.link<4;k++){const P=pers118b(B,k);if(!P||!P.pid||!P.n||P.n==="?")continue;CTX201={n:P.n,org:id};o.link++;if(!other201(P.n))o.linkOk++;CTX201=null;}}
 return o;});
T(C.linkOk===C.link,"a person of the world on a seat opens a seat sheet instead of the file: "+C.linkOk+"/"+C.link);
T(C.gang>=3&&C.gangOk===C.gang,"the file from the tree lacks the seat's face: "+C.gangOk+"/"+C.gang);
T(C.otherOk===C.other/* v358: nobody shares a name, so there is no seat sheet to open */,"the seat sheet of a leader with a namesake (his face, his age, his outfit, then the namesake's own file): "+C.otherOk+"/"+C.other);
T(C.outOk===C.out,"a click outside the tree shows the seat's face: "+C.outOk+"/"+C.out);
T(C.open===C.gang+C.other,"a file did not open: "+C.open);
// the pictures load
const L=await p.evaluate(async()=>{const ks=Object.keys(HAVEP185).filter(k=>/^oc_/.test(k)).slice(0,12);let n=0;for(const k of ks){await new Promise(r=>{const i=new Image();i.onload=()=>{if(i.naturalWidth===1000&&i.naturalHeight===1200)n++;r();};i.onerror=r;i.src=urlP185(k);});}return n;});
T(L===12,"seat pictures that load at 1000 × 1200: "+L);
// 5
T(await p.evaluate(()=>typeof G.v201==="undefined"),"v201 keeps state");
await p.evaluate(()=>save());await p.reload();await start();
T(await p.evaluate(()=>{const T=trees118b();return Object.keys(T.o).length>=15;}),"the saved game loads");
T(errs.length===0,"page errors: "+errs.slice(0,3).join(" | "));
console.log((bad?"FAILED ":"ok ")+"v201: "+ok+" ok, "+bad+" bad");await b.close();process.exit(bad?1:0);})();
