// Writes docs/PICTURE_TRACKER_2.md (the checklist in batches of five) and docs/PICTURES_2.md (the description of every picture)
// for the pictures that come after the first 206: the new story and moment pictures of v185 and the people's portraits.
// Everything is read from the game itself (two new games: a name that stands in both is the same in every game).
//   node tools/people_prompts.js
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const ROOT=path.resolve(__dirname,'..');const URL='file://'+path.join(ROOT,'GOLDEN_GLOBE.html');
const read=async b=>{const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);
 const o=await p.evaluate(()=>{const Gp=groups185(),R=reg118(),T=trees118b();const d=p=>{let L=[],a="";try{L=lk4_119(p.n)||[];}catch(e){}try{a=age44(p.n);}catch(e){}return {n:p.n,f:slug185(p.n)+V185.ext,r:p.r,a,L,d:"",k:p.kind||""};};
  const riv=R.rows.filter(x=>x.src==="riv").map(x=>{const B=T.o[x.org]||{};let r=B.n||"";try{const f=find118b(x.n);if(f&&f.B.seats[f.i]){const s=f.B.seats[f.i],u=f.B.units[s.u]||{};r=title118b(f.B,s.r)+" · "+B.n+(u.nm?" · "+u.nm:"");}}catch(e){}return d({n:x.n,r:r+(x.city?" ("+x.city+")":"")});});
  const ban=rows181().filter(r=>HAVE181[r.k]!==1&&(r.k==="story_open"||/^m_(first|cont|hold)_/.test(r.k))).map(r=>({n:r.n,f:r.k+V181.ext,d:r.d}));
  const own=rows187().filter(r=>HAVE181[r.k]!==1).map(r=>({n:r.n,f:r.k+V181.ext,d:r.d}));
  const idle=rows181().filter(r=>r.soon&&HAVE181[r.k]===1).map(r=>r.n+" (`"+r.k+V181.ext+"`)");
  const fam=Gp.fam.map(p=>{const o=d(p),F=FAMILY.find(f=>f[0]===p.n);if(F&&F[3])o.who=String(F[3]).replace(/^You\. /,"The player's own character. ");return o;});
  const heads=Gp.heads.map(p=>{const o=d(p);o.k=p.kind;return o;}),par=Gp.par.map(d);
  return {fam,con:Gp.con.map(d),heads,par,riv,ban,own,idle,pools:Gp.pools.map(p=>({k:p.k,c:p.c,want:p.want,d:poolDesc185(p.k)})),all:Gp.all.length,minors:R.rows.filter(x=>x.src==="fam"&&age44(x.n)<V185.adult).length,size:V185.w+" × "+V185.h,have:Object.keys(HAVE181).filter(k=>HAVE181[k]===1).length};});
 await ctx.close();return o;};
(async()=>{const b=await chromium.launch();const A=await read(b),B=await read(b);await b.close();
const inB=new Set(B.riv.map(x=>x.n));const boss=A.riv.filter(x=>inB.has(x.n));
// The look lines are dealt anew by every game's seed: the descriptions are those of this run's first game — a proposal for the painter.
// a leader is listed when both games seat the same person on the same seat
const hb=new Set(B.heads.map(p=>p.n+"|"+p.r));const heads=A.heads.filter(p=>hb.has(p.n+"|"+p.r));const dropped=A.heads.length-heads.length;
[A.fam,A.con,heads,A.par].forEach(X=>X.forEach(p=>{p.d=p.n+" — "+p.r+(p.a?", "+p.a:"")+". "+(p.who?p.who+" ":"")+p.L.join(" ");}));
// a pool is kept when both games have it; the number of pictures comes from the larger game
const pb=new Map(B.pools.map(p=>[p.k,p]));const pools=A.pools.filter(p=>pb.has(p.k)).map(p=>({k:p.k,d:p.d,c:Math.max(p.c,pb.get(p.k).c),want:Math.max(p.want,pb.get(p.k).want)}));
const poolRows=kind=>{const out=[];pools.filter(p=>p.k.startsWith("pool_"+kind+"_")).forEach(p=>{for(let i=1;i<=p.want;i++)out.push({n:poolName(p.k)+" · "+i+" of "+p.want,f:p.k+"_"+String(i).padStart(2,"0")+".webp",d:p.d+" (about "+p.c+" people of a game share this pool"+(i>1?"; make this face clearly different from the others of the pool":"")+")"});});return out;};
const ON={latino:"Latino",black:"Black",white:"white",asian:"Asian",ital:"Italian-American",slav:"Slavic",any:"any origin",it:"Italian",mx:"Mexican",ru:"Russian",cn:"Chinese",jp:"Japanese",ba:"Albanian",pt:"Brazilian",sr:"Serbian",ng:"Nigerian"};
function poolName(k){const m=k.split("_");return ({gang:"Gang",biker:"Motorcycle club",syn:"Organised crime"})[m[1]]+" · "+(ON[m[2]]||m[2])+" · "+(m[3]==="f"?"woman":"man")+" · "+({y:"18–29",m:"30–49",o:"50+"})[m[4]];}
const groups=[
 {t:"New story and moment pictures",dir:"images/banners/",rows:A.ban},
 {t:"The Virelli family tree",dir:"images/people/",rows:A.fam},
 {t:"Friends: contacts and first recruits",dir:"images/people/",rows:A.con},
 {t:"The leadership of organised crime",dir:"images/people/",rows:heads.filter(p=>p.k==="syn")},
 {t:"The leadership of the motorcycle clubs",dir:"images/people/",rows:heads.filter(p=>p.k==="biker")},
 {t:"The leadership of the gangs",dir:"images/people/",rows:heads.filter(p=>p.k==="gang")},
 {t:"The parish families",dir:"images/people/",rows:A.par},
 {t:"Pool for everyone else — the gangs",dir:"images/people/",rows:poolRows("gang")},
 {t:"Pool for everyone else — the motorcycle clubs",dir:"images/people/",rows:poolRows("biker")},
 {t:"Pool for everyone else — organised crime",dir:"images/people/",rows:poolRows("syn")},
 {t:"Every pop-up its own picture: the quests, the home, a new city's steps (v187)",dir:"images/banners/",rows:A.own}];
let batch=43,total=0;groups.forEach((g,i)=>{g.no=10+i;g.b0=batch+1;g.rows.forEach((r,j)=>{if(j%5===0)batch++;r.b=batch;});g.b1=batch;total+=g.rows.length;});
const T=[];T.push("# GOLDEN GLOBE — Picture tracker 2 (after the first 206)","",
"Written by `node tools/people_prompts.js` from the game itself (v185, Session 112). The first tracker (`docs/PICTURE_TRACKER.md`, groups 1–9) is complete: "+A.have+" / 206 pictures are in `images/banners/`. This tracker continues with batch 44. The description of every picture below: `docs/PICTURES_2.md`.","",
"## Progress — 0/"+total+" generated (0.0%)","","| Group | Category | Generated | Total | Batch range | Folder |","|---:|---|---:|---:|---|---|");
groups.forEach(g=>T.push("| "+g.no+" | "+g.t+" | 0 | "+g.rows.length+" | "+g.b0+"–"+g.b1+" | `"+g.dir+"` |"));
T.push("","## Art direction — applies to every new image","",
"- **Group 20 (banners, v187):** as group 10 — 1920 × 1080 WebP in `images/banners/`. The owner: every story with a pop-up has its own picture. A personal quest is told about whoever asks for it, so its picture shows the scene and no particular face. Until a picture is made the pop-up shows what it showed before (its mood or its kind).",
"- **Group 10 (banners):** as groups 1–9 — 1920 × 1080 WebP, 16:9, exact filenames in `images/banners/`, the same 2026 Italian-American painted look; espresso, bordeaux, antique gold.",
"- **Groups 11–19 (portraits):** "+A.size+" WebP (5:6, upright), head and shoulders, the face in the upper middle, exact filenames in `images/people/`. The same painted look as the banners; a night street or a dim room out of focus behind. No text, no real insignia, no real person's likeness.",
"- **Named people (groups 11–16):** one picture each, under the person's name. The family, the friends and the parish are hand-written. **The leaders (groups 13–15) are the same people in every game started from v186 on** — each on the same seat, with the same name, age, height, skin and hair; a game started earlier keeps its own people and shows pool pictures instead. Listed is every leader both test games seat alike ("+heads.length+"; "+dropped+" more can change with a game's townspeople). A leadership is: the boss and the lieutenants of a syndicate, a club's national president and its chapter presidents, a gang's set leaders.",
"- **Clothes:** the game words a person's clothes and small things by the role he or she holds in the game at that moment; height, build, skin, hair and beard stay. Paint to the face and the build.",
"- **The pools (groups 17–19)** are for everyone below the leaders ("+A.all+" people in a game) and for games started before v186: a picture by kind, origin, gender and age (`y` 18–29, `m` 30–49, `o` 50 and older), dealt out by name. Any number works — `_01` alone gives every person of that pool a face.",
"- **The family tree is whole:** all "+A.fam.length+", the "+A.minors+" children too — as family pictures only (Family Firewall: a child stands in the tree and nowhere in the business).",
"- After adding files: `python3 tools/pictures.py` (or in the game: Menu › Pictures › 👤 PEOPLE › 🔍 LOOK AGAIN).","",
"## What the look over the game found","",
"- **Has a picture row now (group 10):** the opening story (until `story_open.webp` is made it shows `m_newgame.webp`); the first house in a new city, in a new state and on each continent (a new country uses `m_country.webp` of group 9); the hold in a city passing 25 · 50 · 75 · 100 %.",
"- **Made, but still without a card in the game:** "+(A.idle.join(", ")||"none")+".",
"- **Would be worth a picture later (no file name yet — each needs a small version first):** one picture a city for the city page (94 cities; now all share `pop_city.webp`), one a country and a continent for the map's panels, the products of the Plug, the vehicles of the fleet, an emblem for each rival organisation.","",
"## Full checklist — preserve the exact order","");
groups.forEach(g=>{T.push("### Group "+g.no+" — "+g.t+" (0/"+g.rows.length+")","","| # | Batch | Picture | File | Status |","|---:|---:|---|---|---|");g.rows.forEach((r,i)=>T.push("| "+(i+1)+" | "+r.b+" | "+r.n.replace(/\|/g,"/")+" | `"+r.f+"` | Pending |"));T.push("");});
const g0=groups.find(g=>g.rows.length);T.push("## Next batch (Batch "+g0.b0+" of "+batch+") — Group "+g0.no+": "+g0.t,"","| # | Picture | Filename |","|---:|---|---|");g0.rows.filter(r=>r.b===g0.b0).forEach((r,i)=>T.push("| "+(i+1)+" | "+r.n+" | `"+r.f+"` |"));
fs.writeFileSync(path.join(ROOT,"docs/PICTURE_TRACKER_2.md"),T.join("\n")+"\n");
const P=["# Golden Globe — the pictures after the first 206: what to paint (v185)","",
"Written by `node tools/people_prompts.js` from the game itself. The checklist in batches: `docs/PICTURE_TRACKER_2.md`. In the game the same descriptions, for the game you are playing: Menu › Pictures › 👤 PEOPLE › ⬇ DESCRIPTIONS.","",
"A person's description is the game's own file text: the role, the age, then how he or she looks. Since v186 a named person's height, build, skin, hair and age are the same in every new game; the clothes and small things follow the role the person holds at that moment. Search this file by name or file name; do not read it whole.",""];
groups.forEach(g=>{P.push("## Group "+g.no+" — "+g.t+" · `"+g.dir+"`","","| Batch | File | Picture | Description |","|---:|---|---|---|");g.rows.forEach(r=>P.push("| "+r.b+" | `"+r.f+"` | "+r.n.replace(/\|/g,"/")+" | "+r.d.replace(/\|/g,"/")+" |"));P.push("");});
fs.writeFileSync(path.join(ROOT,"docs/PICTURES_2.md"),P.join("\n")+"\n");
console.log(groups.map(g=>g.no+": "+g.rows.length).join(" · ")+" · total "+total+" · batches 44–"+batch);})();
