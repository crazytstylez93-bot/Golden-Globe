// v184 (Session 112): a story's picture whole, and the right one (groups 4-6: 20 chapters, 28 stories, 7 moods, 6 kinds).
// 1. a first load: the opening poster gets a picture although the list arrives after the poster is drawn; the picture stands whole (16:9) at the right of the band.
// 2. every story with its own picture (28) and every chapter (20): its own picture, whole, loaded; the title and the date never under it; the poster inside the screen.
// 3. the chain: own first; a church story reaches mood_church, a fire mood_fire, plain smoke stays smoke, "fire him" is no fire; no mood -> the kind before the night street.
// 4. every mood and kind picture is in the folder and can be reached; a missing own picture falls back.
// 5. a click on the picture opens it large; nothing asked for that is missing; no page errors.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const ROOT=path.resolve(__dirname,'../..');const DIR=path.join(ROOT,'images/banners');const URL='file://'+path.join(ROOT,'GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const files=fs.readdirSync(DIR).filter(f=>/\.webp$/i.test(f)).map(f=>f.slice(0,-5));
const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[],failed=[],asked=[];
p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>failed.push(r.url().slice(-50)));p.on('request',r=>{const m=/images\/banners\/([^/?]+)\.webp/.exec(r.url());if(m)asked.push(m[1]);});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1500);
const look=()=>p.evaluate(async()=>{const P=document.querySelector('#modal.on > .pop.k112'),A=P&&P.querySelector(':scope > .art');if(!A)return {none:1};const w=A.querySelector('.wh184');
 if(w&&!w.complete)await new Promise(r=>{w.onload=r;setTimeout(r,4000);});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const R=w?w.getBoundingClientRect():null,a=A.getBoundingClientRect(),h3=A.querySelector('h3').getBoundingClientRect(),wn=A.querySelector('.when'),q=wn?wn.getBoundingClientRect():null,Q=P.getBoundingClientRect();
 return {key:A.dataset.lb181||"",whole:!!w,nat:w?w.naturalWidth:0,ratio:R?+(R.width/R.height).toFixed(3):0,pw:R?Math.round(R.width/(+P.style.zoom||1)):0,inside:R?R.left>=a.left-1&&R.right<=a.right+1&&R.top>=a.top-1&&R.bottom<=a.bottom+1:false,
  title:R?h3.right<=R.left+1:false,when:R&&q?q.right<=R.left+1||q.bottom<=R.top+1:true,fits:Q.bottom<=innerHeight+1&&Q.top>=-1,x:(()=>{const x=A.querySelector('.x111');if(!x||!R)return true;const c=x.getBoundingClientRect();return c.left>=R.right-1||c.bottom<=R.top+1;})(),band:A.offsetHeight,ch:P.querySelectorAll('.ch').length};});
/* 1 */
let r=await p.evaluate(()=>{const P=document.querySelector("#modal.on > .pop.k112"),A=P.querySelector(":scope > .art"),i=A.querySelector(".ar181"),a=A.getBoundingClientRect(),b=i.getBoundingClientRect(),w=A.querySelector(".wh184"),h=A.querySelector("h3"),g=document.createRange();g.selectNodeContents(h);const t=g.getBoundingClientRect();return {key:A.dataset.lb181,nat:i.naturalWidth,part:Math.round(b.width/a.width*100),blur:/blur/.test(getComputedStyle(i).filter),small:w?w.getClientRects().length:0,title:Math.round((t.right-a.left)/a.width*100),fits:P.getBoundingClientRect().bottom<=innerHeight+1};});
T(r.key==="story_table"&&r.nat>=1600&&r.part>=70&&!r.blur&&!r.small&&r.title<=42&&r.fits,"a first load: the family table lies wide and sharp in the band, the title at its dark side (v256) "+JSON.stringify(r));
/* without it the opening shows Where it begins, whole beside the title */
await p.evaluate(()=>{delete HAVE181.story_table;$("#modal").classList.remove("on");openingStory();});await p.waitForFunction(()=>{const w=document.querySelector("#modal.on .wh184");return w&&w.complete&&w.naturalWidth;},null,{timeout:8000}).catch(()=>{});await p.waitForTimeout(500);r=await look();
T(r.key&&r.whole&&r.nat===1920&&Math.abs(r.ratio-16/9)<.02&&r.inside&&r.title&&r.when&&r.fits,"without that picture: the opening poster has its other one, whole at 16:9 beside the title "+JSON.stringify(r));
T(r.pw>=200/* v275: 150 px, the letters come first */,"the whole picture is large enough to read ("+r.pw+" px wide, band "+r.band+")");
await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});
/* 2 */
await p.evaluate(()=>{G.story=G.story||{q:[],last:-99,done:{}};});
const ids=await p.evaluate(()=>({st:Object.keys(STX181).filter(k=>k!=="open"),ch:STORY.filter(s=>/^c113_/.test(s.id)).map(s=>s.id)}));
T(ids.st.length===28&&ids.ch.length===20,"28 stories and 20 chapters have a picture of their own in the list "+ids.st.length+" / "+ids.ch.length);
const miss=ids.st.concat(ids.ch).map(i=>"story_"+i).filter(k=>!files.includes(k));T(!miss.length,"their pictures are in the folder "+miss.join(","));
const badS=[];let chN=0;
for(const id of ids.st.concat(ids.ch)){const e=await p.evaluate(id=>{try{const m=document.querySelector('#modal');m.classList.remove('on');const ARG={tierup:1,citystep:{city:"San Diego",state:"California",step:0}};storyShowNow(STORY.find(s=>s.id===id),ARG[id]);return "";}catch(e){return e.message;}},id);
 if(e){badS.push(id+": ERR "+e);continue;}const q=await look();const why=[];
 if(q.none){badS.push(id+": no poster");continue;}
 if(q.key!=="story_"+id&&q.key!=="story_"+id+"_0"/* v321: a picture a step */)why.push("key "+q.key);if(!q.whole||q.nat!==1920)why.push("not whole/loaded");if(Math.abs(q.ratio-16/9)>.02)why.push("cut "+q.ratio);if(!q.inside)why.push("outside the band");if(!q.title)why.push("title under it");if(!q.when)why.push("date under it");if(!q.fits)why.push("off screen");if(!q.x)why.push("the close button on the picture");if(q.pw<200)why.push("small "+q.pw);
 if(q.ch)chN++;if(why.length)badS.push(id+": "+why.join(", "));}
T(!badS.length,"every story and chapter: its own picture whole, the title and date clear of it, inside the screen "+badS.slice(0,6).join(" | "));
T(chN>=40,"the posters still carry their choices ("+chN+" of 48 with choices)");
await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');});
/* 3 */
r=await p.evaluate(()=>({own:chain184({id:"x"},"rain","fam").join(),church:chain184({id:"x",title:"Sunday at the church",text:["Candles."]},"candle","fam").join(),
 fire:chain184({id:"x",title:"The warehouse",text:["By midnight the building is on fire and the flames light the street."]},"smoke","trouble").join(),
 smoke:chain184({id:"x",title:"Back room",text:["Cigar smoke and a gun on the table."]},"smoke","main").join(),
 step:chain184({id:"citystep-3"},"rain","main").join(),
 sack:chain184({id:"x",title:"Paolo",text:["You could fire him, or open fire. Smoke in the room."]},"smoke","main").join(),
 night:chain184({id:"x",title:"A quiet word",text:["Nothing."]},"night","don").join()}));
T(r.own==="story_x,mood_rain,kind_fam"&&r.church==="story_x,mood_church,mood_candle,kind_fam"&&r.fire==="story_x,mood_fire,mood_smoke,kind_trouble"&&r.smoke==="story_x,mood_smoke,kind_main"&&r.sack==="story_x,mood_smoke,kind_main"&&r.night==="story_x,kind_don,mood_night"&&r.step==="story_citystep_3,story_citystep-3,story_citystep,mood_rain,kind_main",
 "the chain: own, then the mood (church, fire), then the kind; no mood -> the kind before the night "+JSON.stringify(r));
/* 4 */
r=await p.evaluate(()=>{const moods=Object.keys(MOODX181).map(k=>"mood_"+k),kinds=Object.keys(KINDX181).map(k=>"kind_"+k);const reach={};
 [["rain","rain"],["cops","cops"],["candle","church"],["sea","sea"],["smoke","smoke"]].forEach(([m,k])=>{reach["mood_"+k]=pick181(chain184({id:"zz"},m,"main"));});
 reach.mood_fire=pick181(chain184({id:"zz",text:["the flames"]},"smoke","main"));
 Object.keys(KINDX181).forEach(k=>{reach["kind_"+k]=pick181(chain184({id:"zz"},"night",k));});
 const sv=HAVE181.kind_main;HAVE181.kind_main=0;reach.mood_night=pick181(chain184({id:"zz"},"night","main"));HAVE181.kind_main=sv;
 const s2=HAVE181.story_nonna;HAVE181.story_nonna=0;const fb=pick181(chain184(STORY.find(s=>s.id==="nonna"),"candle","fam"));HAVE181.story_nonna=s2;
 return {all:moods.concat(kinds),un:moods.concat(kinds).filter(k=>reach[k]!==k),fb};});
T(r.all.length===13&&r.all.every(k=>files.includes(k)),"the 7 mood and 6 kind pictures are in the folder");
T(!r.un.length&&r.fb==="mood_church","every mood and kind picture can be reached; a story whose own picture is missing falls back "+JSON.stringify([r.un,r.fb]));
/* 5 */
await p.evaluate(()=>storyShowNow(STORY.find(s=>s.id==="nonna")));await look();
const xy=await p.evaluate(()=>{const R=document.querySelector('#modal .art .wh184').getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2];});await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(700);
r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.lb181'),im=P&&P.querySelector('.big181'),R=im&&im.getBoundingClientRect();return {open:!!P,w:R?Math.round(R.width):0,fit:R?R.bottom<=innerHeight:false};});
T(r.open&&r.w>=1200&&r.fit,"a click on the picture opens it large "+JSON.stringify(r));
const ghost=asked.filter(k=>!files.includes(k));T(!ghost.length&&!failed.length,"nothing asked for that is not in the folder, no failed request "+JSON.stringify([ghost.slice(0,5),failed.slice(0,5)]));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v184: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
