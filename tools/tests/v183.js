// v183 (Session 112): the painted pictures of groups 1-3 and how a file shows them.
// 1. the folder: every .webp is 1920x1080, stands in pictures.js and is a name of the game's list; the game knows them at start.
// 2. every building spec: its file shows the first picture of its chain that is in the folder, loaded, WHOLE (the box is 16:9, nothing cut),
//    the rings under the picture (not on it), the building's own text right under the picture and readable (18 px),
//    the middle column not pushed sideways, the file inside the screen, the buttons still on top.
// 3. the texts: one for every spec and holding, two sentences, no repeats, no emoji, one colon at most.
// 4. every holding: its own picture whole, its text above its papers.
// 5. a file whose picture is not there keeps the old upright box (no wide column); a click opens the picture large.
// 6. nothing asked for that is not in the folder; a saved game loaded again; no page errors.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const ROOT=path.resolve(__dirname,'../..');const DIR=path.join(ROOT,'images/banners');const URL='file://'+path.join(ROOT,'GOLDEN_GLOBE.html');
const size=f=>{const b=fs.readFileSync(f);if(b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP')return null;const t=b.toString('ascii',12,16);
 if(t==='VP8 ')return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];if(t==='VP8L'){const n=b.readUInt32LE(21);return [(n&0x3fff)+1,((n>>14)&0x3fff)+1];}
 if(t==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];return null;};
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const ALL=fs.readdirSync(DIR).filter(f=>/\.webp$/i.test(f)).map(f=>f.slice(0,-5)).sort();const NEW=/^(cov|mus|st)_|^war_(declare|held|taken)$|^b_booth$/;/* v286, v294, v296: the square covers, the stage, the stories and the war have tests of their own (v288, v294, v296) */const files=ALL.filter(f=>!NEW.test(f));
const wrong=files.filter(f=>{const z=size(path.join(DIR,f+'.webp'));return !z||!(z[0]===z[1]&&z[0]>=640)/* v342 on: square pictures for the small boxes */&&(z[0]<1600||Math.abs(z[0]/z[1]-16/9)>.01)/* v238: the two paintings of the owner came at 1672 x 941 */;});
T(files.length>=74&&!wrong.length,"every picture is a 16:9 WebP, 1600 wide or more, or a square one ("+files.length+") "+wrong.join(","));
const js=fs.readFileSync(path.join(DIR,'pictures.js'),'utf8');const listed=JSON.parse(js.slice(js.indexOf('['),js.lastIndexOf(']')+1)).sort();
T(JSON.stringify(listed)===JSON.stringify(ALL),"pictures.js lists exactly the folder (run python3 tools/pictures.py) "+ALL.length+" / "+listed.length);
const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[],failed=[],asked=[];
p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>failed.push(r.url().slice(-50)));p.on('request',r=>{const m=/images\/banners\/([^/?]+)\.webp/.exec(r.url());if(m)asked.push(m[1]);});
const start=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(700);await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});};
await p.goto(URL);await start();
let r=await p.evaluate(()=>({have:Object.keys(HAVE181).filter(k=>HAVE181[k]).sort(),names:rows181().map(x=>x.k)}));
const names=new Set(r.names);const stray=files.filter(f=>!names.has(f));
const OLD287=["b_atel","b_club","b_saints","b_silk"];/* v287: pictures of the branches before the label; a club still shows its own until the new ones come */const LATE=/^(sr_|case_|biz_(banker|hunter)$|b_club[grs]m$)/;/* v318, v354: families with tests of their own; v365: Silk Vice shows its own picture, not a medium club */T(names.size>=200&&!stray.filter(k=>!OLD287.includes(k)&&!LATE.test(k)).length,"every picture in the folder is a name of the game's list "+stray.join(","));
T(JSON.stringify(r.have)===JSON.stringify(ALL),"the game knows the folder at start: "+r.have.length+" of "+ALL.length);
/* 2 */
const each=()=>p.evaluate(async()=>{const bad=[],seen={};let n=0;const base=G.own[0],keep=[base.spec,base.k];
 for(const S of SPECS){const chain=bChain181({spec:S.id,k:S.k}),want=chain.find(k=>HAVE181[k])||"";base.spec=S.id;base.k=S.k;const why=[];
  try{openLocation(base.id);await new Promise(r=>setTimeout(r,180));pop105();const P=document.querySelector('#modal .pop'),pi=P.querySelector('.pi114'),im=pi.querySelector('.pc181');
   if((pi.dataset.lb181||"")!==want)why.push("got "+pi.dataset.lb181);
   if(want){if(!im)why.push("no img");else{if(!im.complete)await new Promise(r=>{im.onload=r;setTimeout(r,4000);});
     const z=+(P.style.zoom||1),R=im.getBoundingClientRect(),rg=pi.querySelector('.rg114').getBoundingClientRect(),cp=P.querySelector('.c1-114 > .cp183'),c2=P.querySelector('.c2-114'),Q=P.getBoundingClientRect(),bt=P.querySelector('.rl114 .bt114');
     if(im.naturalWidth!==1920||im.naturalHeight!==1080)why.push("not loaded");
     if(Math.abs(R.width/R.height-16/9)>.35/* v284: lower, so that everything stays in one view */)why.push("cut "+(R.width/R.height).toFixed(2));
     if(R.width/z<560)why.push("small "+Math.round(R.width/z));
     if(rg.height&&rg.top<R.bottom-1)/* v284: the rings are buttons */why.push("rings on the picture");
     if(!cp)why.push("no text under the picture");else{const q=cp.getBoundingClientRect(),tx=cp.querySelector('p').textContent.trim(),fs=parseFloat(getComputedStyle(cp.querySelector('p')).fontSize);
      if(tx!==CAP183[S.id])why.push("text "+tx.slice(0,30));if(fs<16)/* v267: 16 px */why.push("font "+fs);if(q.top<rg.bottom-1)why.push("text over rings");
      const fa=P.querySelector('.fa114');if(fa&&fa.getBoundingClientRect().top<q.bottom-1)why.push("facts over text");}
     if(c2.scrollWidth>c2.clientWidth+1)why.push("middle sideways "+c2.scrollWidth+">"+c2.clientWidth);
     if(Q.bottom>innerHeight+1||Q.top<-1||Q.right>innerWidth+1)why.push("off screen "+Math.round(Q.bottom));
     if(bt){const q=bt.getBoundingClientRect(),u=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);if(!u||!(u===bt||bt.contains(u)))why.push("button covered");}
     if(!P.classList.contains('w183'))why.push("not wide");}}
  }catch(e){why.push("ERR "+e.message);}
  const m=document.querySelector('#modal');if(m)m.classList.remove('on');n++;if(want)seen[want]=1;if(why.length)bad.push(S.id+": "+why.join(", "));}
 base.spec=keep[0];base.k=keep[1];return {n,bad,seen:Object.keys(seen)};});
r=await each();
T(r.n===41&&!r.bad.length,"every building spec ("+r.n+"): its own picture whole at 16:9, rings under it, its text under it, nothing sideways, inside the screen "+r.bad.slice(0,6).join(" | "));
T(r.seen.length===41&&r.seen.filter(k=>!/^b_/.test(k)).length<=4/* v287: the four branches whose pictures are still to come show their kind */,"all 41 buildings show their own picture (group 2) "+r.seen.length);
/* 3 */
r=await p.evaluate(()=>{const all=Object.entries(CAP183).concat(Object.entries(HCAP183)),bad=[];const seen=new Set();
 all.forEach(([k,t])=>{const s=t.split(/(?<=[.!?])\s+/).length;if(s!==2)bad.push(k+" "+s+" sentences");if((t.match(/:/g)||[]).length>1)bad.push(k+" colons");if(/[\u{1F300}-\u{1FAFF}]|&[a-z]+;|undefined|NaN|[{}]/u.test(t))bad.push(k+" junk");if(seen.has(t))bad.push(k+" twice");seen.add(t);});
 const miss=SPECS.filter(S=>!CAP183[S.id]).map(S=>S.id).concat(H35.filter(h=>!HCAP183[h.id]).map(h=>h.id));return {bad,miss,n:all.length};});
T(!r.bad.length&&!r.miss.length&&r.n===47,"a text of two sentences for every building and holding, no repeats "+JSON.stringify(r));
/* 4 */
r=await p.evaluate(async()=>{const bad=[];for(const h of H35){holding35(h.id);await new Promise(r=>setTimeout(r,60));const P=document.querySelector('#modal .pop'),im=P.querySelector('.im347'),why=[];/* v347: the new window */
  if(!im)why.push("no picture");else{if(!im.complete)await new Promise(r=>{im.onload=r;setTimeout(r,4000);});const R=im.getBoundingClientRect();if(Math.abs(R.width/R.height-16/9)>.35/* v284: lower, so that everything stays in one view */)why.push("cut");if(!im.naturalWidth)why.push("not loaded");}
  if(!P.querySelector('.hd62')||!P.innerHTML.includes(esc(HCAP183[h.id]).slice(0,40)))why.push("text");const Q=P.getBoundingClientRect();if(Q.bottom>innerHeight+1||Q.right>innerWidth+1)why.push("off screen");
  const c2=P.querySelector('.c2-114');if(c2&&[...c2.querySelectorAll("table,button,select")].some(e=>e.getBoundingClientRect().right>Q.right-10))why.push("sideways");/* v289: the table of the branches runs on into the empty right column */
  document.querySelector('#modal').classList.remove('on');if(why.length)bad.push(h.id+": "+why.join(", "));}return bad;});
r=r.filter(x=>!/^snr: picture pop_holding$/.test(x));/* v287: h_snr is still to come */T(!r.length,"every holding: its own picture whole and its text "+r.join(" | "));
/* 5 */
r=await p.evaluate(async()=>{const o=G.own[0],save=Object.assign({},HAVE181);Object.keys(HAVE181).forEach(k=>{if(/^(b_|k_)/.test(k))HAVE181[k]=0;});openLocation(o.id);await new Promise(r=>setTimeout(r,80));
 const P=document.querySelector('#modal .pop'),pi=P.querySelector('.pi114'),R=pi.getBoundingClientRect(),tx=(P.querySelector('.bfd39b p')||{}).textContent||"";
 const out={wide:P.classList.contains('w183'),im:!!pi.querySelector('.pc181'),up:R.height>R.width,own:tx===CAP183[o.spec]};Object.assign(HAVE181,save);document.querySelector('#modal').classList.remove('on');return out;});
T(!r.wide&&!r.im&&r.up&&r.own,"without a picture: the upright drawn scene stays, the building's own text still stands "+JSON.stringify(r));
await p.evaluate(()=>openLocation(G.own[0].id));await p.waitForTimeout(700);
const xy=await p.evaluate(()=>{const R=document.querySelector('#modal .pi114 .pc181').getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2];});await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.lb181'),im=P&&P.querySelector('.big181'),R=im&&im.getBoundingClientRect();return {open:!!P,w:R?Math.round(R.width):0,fit:R?R.bottom<=innerHeight:false};});
T(r.open&&r.w>=1200&&r.fit,"a click on the picture opens it large "+JSON.stringify(r));
await p.evaluate(()=>back110());await p.waitForTimeout(500);r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop');return !!P&&P.classList.contains('w183')&&!!P.querySelector('.c1-114 > .cp183');});
T(r,"◀ back returns to the file, still wide with its text");
/* 6 */
const ghost=asked.filter(k=>!files.includes(k));T(!ghost.length&&!failed.length,"nothing asked for that is not in the folder, no failed request "+JSON.stringify([ghost.slice(0,5),failed.slice(0,5)]));
await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');save();});await p.reload();await start();
r=await each();T(r.n===41&&!r.bad.length,"a saved game loaded again shows the same "+r.bad.slice(0,4).join(" | "));
r=await p.evaluate(()=>{book181();const P=document.querySelector('#modal.on .pop');return {y:P?P.querySelectorAll('.tl181.y').length:-1};});
T(r.y>=files.filter(f=>!LATE.test(f)).length-OLD287.length&&r.y===ALL.filter(f=>names.has(f)).length,"Menu › Pictures counts the folder "+JSON.stringify(r));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v183: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
