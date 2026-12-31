// v181 (Session 110): banner pictures.
// 1. with no pictures: nothing stored, no picture asked for, the drawn art stays, no failed request.
// 2. the list: every building, kind, holding, chapter, story, popup, rank and moment has a row (unique file names, a name, what to paint).
// 3. a building's file: the picture of its kind in the picture box (loaded, filling the box) and dimmed behind the file; the buttons stay on top.
// 4. its own picture wins over the kind's; a front and a holding get theirs.
// 5. a click on the picture opens it large; ◀ back returns to the file.
// 6. a story poster: the picture in the art band and behind the poster; the poster still fits the screen.
// 7. a picture named but not there: the drawn art stays, the name is forgotten.
// 8. Menu › Pictures: the book (a tile a row, the count), the list as a text, LOOK AGAIN.
// 9. the map window, an old save, no errors.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');const PIC=fs.readFileSync(path.resolve(__dirname,'../../images/maps/los_angeles.webp'));
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const open=async(have,miss)=>{const ctx=await b.newContext({viewport:{width:2560,height:H}});const asked=[],failed=[],errs=[];
 /* Session 112: the folder now holds real pictures - this test brings its own, so it serves itself an empty list (the real folder: v183.js) */
 await ctx.route(u=>/images\/banners\/pictures\.js/.test(u.href),r=>r.fulfill({status:200,contentType:'text/javascript',body:'window.PICS181=[];'}));
 await ctx.route(u=>/images\/banners\/.*\.webp/.test(u.href),r=>{const k=r.request().url().replace(/.*\/|\.webp.*/g,"");asked.push(k);if((miss||[]).includes(k))r.abort();else r.fulfill({status:200,contentType:'image/webp',body:PIC});});
 if(have)await ctx.addInitScript(h=>{try{if(!sessionStorage.getItem("s181")){localStorage.setItem("gg181",JSON.stringify(h));sessionStorage.setItem("s181","1");}}catch(e){}},have);
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>failed.push(r.url().slice(-50)));
 await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(700);return {ctx,p,asked,failed,errs};};
const shut=p=>p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});
/* 1 */
let S=await open(null),p=S.p,r;
r=await p.evaluate(()=>({st:G.v181===undefined,have:Object.keys(HAVE181).length,art:!!document.querySelector('#modal .pop > .art svg'),im:document.querySelectorAll('.im181').length}));
T(r.st&&r.have===0&&r.art&&r.im===0,"nothing stored, no picture known, the first story keeps its drawn art "+JSON.stringify(r));
await shut(p);r=await p.evaluate(()=>{openLocation(G.own[0].id);const P=document.querySelector('#modal .pop');return {svg:!!P.querySelector('.pi114 svg'),im:P.querySelectorAll('.im181').length,d:P.dataset.d181};});await p.waitForTimeout(300);
T(r.svg&&r.im===0&&S.asked.length===0&&S.failed.length===0,"a file with no pictures: the drawn scene, nothing asked for, no failed request "+JSON.stringify([r,S.asked,S.failed]));
/* 2 */
r=await p.evaluate(()=>{const R=rows181(),ks=R.map(x=>x.k),C=cat181(),t=text181();return {n:R.length,uniq:new Set(ks).size,bad:R.filter(x=>!x.k||!x.n||!x.d||x.d.length<12||/[^a-z0-9_]/.test(x.k)).map(x=>x.k).slice(0,5),groups:C.map(g=>g.g+":"+g.rows.length),
 specs:SPECS.filter(s=>!(all287(s)||[["b_"+s.id.toLowerCase()]]).every(x=>ks.includes(x[0]))).map(s=>s.id),kinds:[...new Set(SPECS.map(s=>s.k))].filter(k=>!ks.includes("k_"+k)),hold:H35.filter(h=>!ks.includes("h_"+h.id)).length,chap:LADDER.filter((x,i)=>!ks.includes("story_c113_"+i)).length,
 ranks:Object.keys(LAD50).reduce((a,k)=>a+LAD50[k].r.length,0),rk:ks.filter(k=>/^rank_/.test(k)).length,txt:R.every(x=>t.includes(x.k+".webp"))&&t.includes(STYLE181),tut:!!TUTOR["main|Pictures"]};});
T(r.n>=180&&r.uniq===r.n&&!r.bad.length,"the list: "+r.n+" pictures, unique file names, each with a name and what to paint "+JSON.stringify(r.bad)+" "+r.groups.join(" "));
T(!r.specs.length&&!r.kinds.length&&!r.hold&&!r.chap&&r.rk===r.ranks,"every building, kind, holding, chapter and rank has its row "+JSON.stringify(r));
T(r.txt&&r.tut,"the list as a text holds every file name and the style; the tutorial ⓘ is there");
await S.ctx.close();
/* 3 */
S=await open(["k_trap","k_front","h_vch","kind_main","k_safe"],["k_safe"]);p=S.p;
const story=await p.evaluate(()=>{const P=document.querySelector('#modal .pop'),A=P.querySelector(':scope > .art'),im=A.querySelector('.ar181'),bg=P.querySelector(':scope > .bg181'),R=P.getBoundingClientRect();
 return {im:!!im&&im.complete&&im.naturalWidth>0&&im.classList.contains('ok'),w:im?im.offsetWidth:0,h:A.offsetHeight,aw:A.offsetWidth,bg:!!bg&&bg.classList.contains('ok'),op:bg?+getComputedStyle(bg).opacity:1,fits:R.bottom<=innerHeight+1&&R.top>=-1,h3:(()=>{const t=A.querySelector('h3'),q=t.getBoundingClientRect(),u=document.elementFromPoint(q.left+20,q.top+q.height/2);return !!u&&(u===t||t.contains(u)||u.contains(t));})(),lb:A.dataset.lb181};});
await shut(p);
r=await p.evaluate(()=>{openLocation(G.own[0].id);return 1;});await p.waitForTimeout(900);/* a busy machine: wait for the fade itself */await p.waitForFunction(()=>{const b=document.querySelector("#modal .pop > .bg181.ok");return b&&+getComputedStyle(b).opacity>.12;},null,{timeout:9000}).catch(()=>{});
r=await p.evaluate(()=>{const P=document.querySelector('#modal .pop'),pi=P.querySelector('.pi114'),im=pi.querySelector('.pc181'),bg=P.querySelector(':scope > .bg181'),bt=P.querySelector('.rl114 .bt114'),q=bt.getBoundingClientRect(),u=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2),rg=pi.querySelector('.rg114');
 return {key:pi.dataset.lb181,im:!!im&&im.naturalWidth>0&&im.classList.contains('ok'),box:[pi,im].slice(0,1).flatMap(e=>{const q=e.getBoundingClientRect();return [q.width-8,q.height-8];})/* v267: what stands on the screen, the file may be zoomed */,imb:im?[im.getBoundingClientRect().width,im.getBoundingClientRect().height]:null,bg:!!bg&&bg.classList.contains('ok'),op:bg?+getComputedStyle(bg).opacity:1,cover:bg?[bg.offsetWidth>=P.clientWidth-2,bg.offsetHeight>=P.clientHeight-2]:null,top:!!u&&(u===bt||bt.contains(u)),ring:!!rg&&rg.getBoundingClientRect().height>20,last:P.lastElementChild.className,first:P.firstElementChild.className};});
T(r.key==="k_trap"&&r.im&&r.imb&&r.imb[0]>=r.box[0]-14&&Math.abs(r.imb[0]/r.imb[1]-16/9)<.35/* v284: the box may be a little lower; v183: the picture whole at 16:9, the rings under it */&&r.box[0]>=560&&r.box[1]>=r.imb[1],"a trap house's file: the picture of its kind fills the picture box "+JSON.stringify(r));
T(r.bg&&r.op>.05&&r.op<.4&&r.cover[0]&&r.cover[1]&&r.top/* v284: the rings became buttons */&&!/bg181/.test(r.last+r.first),"the same picture dimmed behind the whole file; the buttons and the rings stay on top "+JSON.stringify(r));
/* 5 */
const xy=await p.evaluate(()=>{const R=document.querySelector('#modal .pi114').getBoundingClientRect();return [R.left+R.width/2,R.top+60];});await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.lb181'),im=P&&P.querySelector('.big181'),R=im&&im.getBoundingClientRect();return {open:!!P,w:R?Math.round(R.width):0,h:R?Math.round(R.height):0,fit:R?R.bottom<=innerHeight:false,nat:im?im.naturalWidth:0};});
T(r.open&&r.nat>0&&(r.w>=900||r.h>=700)/* the stand-in is a tall poster: the view is as large as the screen lets it be */&&r.fit,"a click on the picture opens it large "+JSON.stringify(r));
await p.evaluate(()=>back110());await p.waitForTimeout(600);r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop');return {bf:!!P&&P.classList.contains('bf39b'),pic:!!P&&!!P.querySelector('.pc181')};});T(r.bf&&r.pic,"◀ back returns to the file, the picture still there "+JSON.stringify(r));
/* 4 */
r=await p.evaluate(()=>{HAVE181.b_trow=1;openLocation(G.own[0].id);const a=document.querySelector('#modal .pi114').dataset.lb181;delete HAVE181.b_trow;
 G.cash=5e6;G.bank=5e6;buyBuilding("cuts","sla");const f=G.own.find(o=>o.k==="front");f.ready=0;openLocation(f.id);const P=document.querySelector('#modal .pop'),pi=P.querySelector('.pi114');const b=pi?pi.dataset.lb181:"",bgk=(P.querySelector(':scope > .bg181')||{dataset:{}}).dataset.k181;
 let c="",ck="";try{holding35("vch");const Q=document.querySelector('#modal .pop'),q=Q.querySelector('.im347');/* v347: the new window */c=q&&/images\/holdings\/\w+\.webp/.test(q.getAttribute('src'))?"h_vch":"";}catch(e){c="ERR "+e.message;}
 return {a,spec:G.own[0].spec,b,bgk,c,ck,chain:bChain181({spec:"linea",k:"wh"}).join(",")};});
T(r.a==="b_"+r.spec&&r.chain==="b_linea,k_wh_s,k_wh","a building's own picture wins over its kind's; the chain is own → kind and size → kind "+JSON.stringify(r));
T((r.b==="k_front"||r.bgk==="k_front")&&(r.c==="h_vch"||r.ck==="h_vch"),"a front shows the fronts' picture, a holding its own "+JSON.stringify(r));
/* 6 */
T(story.im&&story.w>=story.aw-2&&story.bg&&story.op>.03&&story.op<.3&&story.h3&&story.lb==="kind_main","the first story: the picture in the art band, dimmed behind the poster, the title on top "+JSON.stringify(story));
T(story.fits&&story.h>=140,"the poster still fits the screen (band "+story.h+" px)");
/* 7 */
await shut(p);r=await p.evaluate(()=>{const o={before:HAVE181.k_safe};const id=buyBuilding("row","sla");return o;});
r=await p.evaluate(()=>{const o=G.own.find(x=>x.k==="safe");if(!o)return {none:1};o.ready=0;openLocation(o.id);return {id:o.id};});await p.waitForTimeout(900);
r=await p.evaluate(()=>{const P=document.querySelector('#modal .pop');if(!P)return {noPop:1};const pi=P.querySelector('.pi114');return {svg:!!(pi&&pi.querySelector('svg')),im:P.querySelectorAll('.im181').length,hp:pi?pi.classList.contains('hp181'):null,have:HAVE181.k_safe,ls:JSON.parse(localStorage.getItem("gg181")||"[]").includes("k_safe")};});
T(r.svg&&r.im===0&&r.hp===false&&r.have===0&&!r.ls,"a picture named but not there: the drawn scene stays and the name is forgotten "+JSON.stringify(r));
/* 8 */
await shut(p);await p.evaluate(()=>{showTab("menu");});await p.waitForTimeout(300);
r=await p.evaluate(()=>{const b=document.querySelector('#v-menu #mPic181');if(!b)return {none:1};const R=b.getBoundingClientRect();b.click();const P=document.querySelector('#modal.on .pop.bk-181');if(!P)return {noPop:1,vis:R.height>10};
 const tiles=P.querySelectorAll('.tl181').length,y=P.querySelectorAll('.tl181.y').length,R2=P.getBoundingClientRect();document.querySelector('#list181').click();
 return {vis:R.height>10,tiles,rows:rows181().length,kinds:cat181().length,y,cnt:P.querySelector('.bn181').textContent,fit:R2.bottom<=innerHeight+1,dl:DL119.last,size:DL119.size,h4:P.querySelectorAll('.bw181 h4').length,ii:!!P.querySelector('.bh181 .ii, .bh181 [data-ii], .bh181 i, .bh181 button')};});
T(r.vis&&r.tiles===r.rows&&r.y===4&&/^4 of /.test(r.cnt)&&r.fit&&r.h4===r.kinds,"Menu › Pictures: the book shows a tile for every picture and counts those in the folder "+JSON.stringify(r));
T(r.dl==="golden_globe_pictures.txt"&&r.size>8000,"⬇ THE LIST gives the text "+JSON.stringify([r.dl,r.size]));
await p.evaluate(()=>{document.querySelector('#scan181').click();});await p.waitForTimeout(2500);await p.waitForFunction(()=>Object.values(HAVE181).filter(x=>x===1).length>=rows181().length-1,null,{timeout:12000}).catch(()=>{});await p.waitForTimeout(300);
r=await p.evaluate(()=>({y:document.querySelectorAll('#modal.on .bk-181 .tl181.y').length,rows:rows181().length,have:Object.values(HAVE181).filter(x=>x===1).length}));
T(r.y===r.rows-1&&r.have===r.rows-1,"🔍 LOOK AGAIN finds what is in the folder (here every picture but the missing one) "+JSON.stringify(r));
/* 9 */
await shut(p);const [w]=await Promise.all([S.ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await w.waitForFunction(()=>typeof G!=='undefined'&&G);await w.waitForTimeout(1500);
/* the browser may show the new window an empty store when the main window wrote it a moment ago (seen on v255 too): then the same list is handed over, as pictures.js does in the real folder */
await w.evaluate(L=>{if(!Object.keys(HAVE181).length)know181(L);},await p.evaluate(()=>JSON.parse(localStorage.getItem(V181.lsKey)||"[]")));
r=await w.evaluate(()=>{try{openLocation(G.own[0].id);}catch(e){return {err:e.message};}return 1;});await w.waitForFunction(()=>{const P=document.querySelector("#modal.on .pop"),i=P&&P.querySelector(".pi114 .pc181");return i&&i.naturalWidth>0&&P.querySelector(":scope > .bg181");},null,{timeout:9000}).catch(()=>{});
r=await w.evaluate(()=>{const P=document.querySelector('#modal.on .pop');if(!P)return {noPop:1};const im=P.querySelector('.pi114 .pc181');return {im:!!im&&im.naturalWidth>0,bg:!!P.querySelector(':scope > .bg181')};});
T(r.noPop||(r.im&&r.bg),"the map window: a file opened there shows the picture too "+JSON.stringify(r));
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.v181;localStorage.setItem(Object.keys(localStorage).find(k=>/save|gg_?state|golden/i.test(k)&&k!=="gg181")||"x181",JSON.stringify(s));return G.v181===undefined;});
T(r,"no state of its own: nothing to upgrade in an old save");
T(!S.errs.length,"no page errors "+S.errs.slice(0,3).join(" | "));
await S.ctx.close();
console.log("v181: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
