// v187 (Session 112): every pop-up its own picture — the made pop-ups (quests, home events, blackmail, the indictment, the Golden Resin, a city's steps).
// 1. the rows: one for every quest storyline, home event and city step, each in the picture list with a scene; 2. each pop-up asks for its own key first;
// 3. a written story keeps its own key; 4. with its picture there a made pop-up shows it, without it what it showed before; 5. no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});
let r=await p.evaluate(()=>{const R=rows187(),all=rows181(),ks=new Set(all.map(x=>x.k));return {n:R.length,q:Object.keys(QARCH).length,h:HOME_EV.length,c:CITY_STEPS.length,inCat:R.filter(x=>ks.has(x.k)).length,x:(typeof SX188==="object"?Object.keys(SX188).length:0)+(typeof SX189==="object"?Object.keys(SX189).length:0)+(typeof SX190==="object"?Object.keys(SX190).length:0)+(typeof SX192==="object"?Object.keys(SX192).length:0)+(typeof SX194==="object"?Object.keys(SX194).length:0),
 dup:all.length-ks.size,thin:R.filter(x=>!x.d||x.d.length<40||!x.n).map(x=>x.k),letters:R.filter(x=>/\b(sign|letters) (reading|that reads|saying)/i.test(x.d)).map(x=>x.k)};});
T(r.n===r.q+r.h+r.c+5+6/* v321b: the six steps of the intro */+r.x&&r.q>=60,"a row for every quest storyline ("+r.q+"), home event ("+r.h+"), city step ("+r.c+") and the five single ones: "+r.n);
T(r.inCat===r.n&&r.dup===0,"all of them stand in the picture list, no key twice ("+r.inCat+", "+r.dup+")");
T(!r.thin.length&&!r.letters.length,"each has a name and a scene to paint "+r.thin.concat(r.letters).join(","));
r=await p.evaluate(()=>{const f=(o,m)=>chain184(o,m||"night","story");const bad=[];
 Object.keys(QARCH).forEach(a=>{const c=f({id:"qSome Name"+a,title:QARCH[a].n});if(c[0]!=="story_q_"+a)bad.push(a+"→"+c[0]);});
 HOME_EV.forEach((e,i)=>{const c=f({id:"home"+i+"_2",title:e.t});if(c[0]!=="story_home_"+i)bad.push("home"+i);});
 CITY_STEPS.forEach((e,i)=>{const c=f({id:"citystep-"+i});if(c[0]!=="story_citystep_"+i||c[2]!=="story_citystep")bad.push("city"+i);});
 return {bad,bl:f({id:"bl77",title:"The Crips found out"})[0],rico:f({id:"rico3",title:"United States v. Virelli"},"smoke")[0],qn:f({id:"qn",title:"The Golden Resin"})[0],
  clip:f({id:"clip"}).join(),open:f({id:"open"}).slice(0,2).join(),tail:f({id:"home1_1",title:"x"}).slice(1).join(),other:f({id:"blub",title:"x"})[0],q0:f({id:"qX"+"crew",title:"not a quest"})[0]};});
T(!r.bad.length,"every quest, home event and city step asks for its own picture first "+r.bad.slice(0,5).join(","));
T(r.bl==="story_bl"&&r.rico==="story_rico"&&r.qn==="story_qn","the blackmail, the indictment and the Golden Resin too ("+[r.bl,r.rico,r.qn]+")");
T(/^story_clip,/.test(r.clip)&&!/story_q_|story_home|story_bl/.test(r.clip)&&r.open==="story_table,story_open","a written story keeps its own chain ("+r.open+")");
T(r.tail==="story_home1_1,kind_story,mood_night"&&r.other==="story_blub"&&r.q0==="story_qXcrew","behind the own key the old chain stands, and a stranger's id gets none of ours ("+r.tail+")");
// shown: with the picture a home event shows it; without, what it showed before
r=await p.evaluate(async()=>{const show=()=>{document.querySelector('#modal').classList.remove('on');G.home19=G.home19||{lvl:0,ev:{}};G.home19.ev=G.home19.ev||{};homeEvent(2);const A=document.querySelector('#modal .pop .art');return A?(A.dataset.lb181||""):"none";};
 const before=show();const keep=HAVE181.story_home_2;HAVE181.story_home_2=1;const with_=show();HAVE181.story_home_2=keep;if(keep===undefined)delete HAVE181.story_home_2;const pop=!!document.querySelector('#modal.on .pop');document.querySelector('#modal').classList.remove('on');return {before,with_,pop};});
T(r.pop&&r.with_==="story_home_2","a home event with its picture shows it ("+r.with_+")");
T(r.before==="story_home_2","and it stands in the folder (v321: "+r.before+")");
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v187: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
