// v185 (Session 112): people's pictures, buildings by type, the opening story's row, first houses and the hold.
// 1. the picture book: three views; all pictures counts the new rows; buildings by type: every kind, its sizes, its buildings; a missing own picture shows the kind's, dimmed.
// 2. people: the family's adults only (no minor), contacts and first recruits, the pools, this game's heads; file names from slug185; the descriptions file.
// 3. a person's own picture replaces the drawn face wherever a face is drawn; a pool picture goes to the people of its pool only, the same one every time.
// 4. the opening story: its row, and m_newgame until its own picture is made.
// 5. first houses: an old save shows nothing; a new city, state, country, continent each give their card; several at once -> the largest only.
// 6. the hold: 25 / 75 % give a card once; an old save loads and plays on; no page errors.
const {chromium}=require('playwright');const path=require('path');
const ROOT=path.resolve(__dirname,'../..');const URL='file://'+path.join(ROOT,'GOLDEN_GLOBE.html');
const PIC=Buffer.from('UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==','base64');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const ctx=await b.newContext({viewport:{width:2560,height:H}});await ctx.route(u=>/images\/people\/.*\.webp/.test(u.href),r=>r.fulfill({status:200,contentType:'image/webp',body:PIC}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1500);
/* 4 (first: the opening poster is up) */
let r=await p.evaluate(()=>{const A=document.querySelector('#modal.on > .pop.k112 > .art');return {key:A?A.dataset.lb181:"",ch:chain184({id:"open"},"night","main"),row:rows181().find(x=>x.k==="story_open"),have:HAVE181.story_open===1,tb:HAVE181.story_table===1};});
T(r.row&&/pizzeria/.test(r.row.d),"the opening story has its row and its prompt in the list");
T(r.ch[0]==="story_table"&&r.ch[1]==="story_open"&&r.ch[2]==="m_newgame","the opening asks for its own picture, then for Where it begins "+JSON.stringify(r.ch));
T(r.key===(r.tb?"story_table":r.have?"story_open":"m_newgame"),"the opening poster shows "+r.key);
await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});
/* 1 */
r=await p.evaluate(()=>{book181();const P=document.querySelector('#modal .bk-181');const v=[...P.querySelectorAll('.vb185')].map(b=>b.textContent+(b.classList.contains('on')?"*":""));
 return {v,tiles:P.querySelectorAll('.bw181 .tl181').length,rows:rows181().length,txt:P.querySelector('.bn181').textContent,intro:rows181().filter(x=>/intro_\d/.test(JSON.stringify(x))).length,mom:rows181().filter(x=>/^m_(first|cont|hold)_/.test(x.k)).length};});
T(r.v.length===3&&/ALL PICTURES\*/.test(r.v[0]),"the picture book has three views, all pictures first "+JSON.stringify(r.v));
T(r.tiles===r.rows&&r.rows===406&&r.mom===12&&r.intro===6,"all pictures: one tile a row, twelve moment rows, the six intro pictures of v324 ("+r.tiles+" / "+r.rows+", "+r.mom+", "+r.intro+")");
r=await p.evaluate(()=>{HAVE181.b_piz=0;document.querySelector('[data-v185="bld"]').click();const P=document.querySelector('#modal .bk-181'),W=P.querySelector('.bw181');
 const kinds=Object.keys(KN181),S=SPECS.filter(s=>KN181[s.k]);const sz=new Set(S.filter(s=>s.s).map(s=>s.k+s.s));const piz=[...W.querySelectorAll('.tl181')].find(t=>/b_piz\.webp/.test(t.textContent));
 const o={h:W.querySelectorAll('h4').length,kinds:kinds.length,tiles:W.querySelectorAll('.tl181').length,want:kinds.length+sz.size+S.reduce((n,s)=>n+((typeof all287==="function"&&all287(s))||[0]).length,0),on:P.querySelector('.vb185.on').dataset.v185,
  piz:piz?[piz.classList.contains('fb185'),piz.dataset.lb181,/now k_/.test(piz.textContent)]:null,inside:P.getBoundingClientRect().bottom<=innerHeight+1,own:W.querySelectorAll('.tl181.y:not(.kd185)').length};HAVE181.b_piz=1;return o;});
T(r.on==="bld"&&r.h===r.kinds&&r.tiles===r.want,"buildings by type: a heading a kind, a tile for the kind, each size and each building ("+r.h+" kinds, "+r.tiles+" / "+r.want+" tiles)");
T(r.piz&&r.piz[0]&&/^k_/.test(r.piz[1])&&r.piz[2],"a building without its own picture shows the kind's, dimmed, and says which "+JSON.stringify(r.piz));
T(r.inside&&r.own>=38,"the view stays inside the screen; "+r.own+" buildings show their own picture");
/* 2 */
r=await p.evaluate(()=>{document.querySelector('[data-v185="ppl"]').click();const P=document.querySelector('#modal .bk-181'),W=P.querySelector('.bw181');const Gp=groups185();
 const minors=reg118().rows.filter(x=>x.src==="fam"&&age44(x.n)<18).map(x=>x.n);const names=[...W.querySelectorAll('.tl181 b')].map(b=>b.textContent);const t=text185();
 return {h:W.querySelectorAll('h4').length,fam:Gp.fam.length,con:Gp.con.length,pools:Gp.pools.length,heads:Gp.heads.length,par:Gp.par.length,all:Gp.all.length,minors:minors.length,leak:minors.filter(n=>names.includes(n)||t.includes(slug185(n)+".webp")),
  tiles:W.querySelectorAll('.tl181').length,luis:names.includes("Luis Virelli"),file:[...W.querySelectorAll('.tl181 small')].some(s=>s.textContent==="nonna_mamma_lupa_virelli.webp"),
  ii:P.querySelectorAll('.bh181 .ii, .bh181 [data-ii], .bh181 .i').length,slug:[slug185("Julián “Taxas” Portíllo"),slug185("Nonna “Mamma Lupa” Virelli"),slug185("  O'Neil-Smith Jr. ")],btn:document.querySelector('#list181').textContent,inside:P.getBoundingClientRect().bottom<=innerHeight+1,
  txt:[/=== The Virelli family tree/.test(t),/pool_gang_latino_m_y_01\.webp/.test(t),/The leadership — the motorcycle clubs/.test(t)&&/Everyone — organised crime/.test(t),t.split("\n").length],poolTxt:poolDesc185("pool_syn_it_f_m"),d:desc185(Gp.fam[1])};});
T(r.h===7&&r.tiles===r.fam+r.con+r.pools+r.heads+r.par,"people: seven groups, a tile each ("+[r.fam,r.con,r.heads,r.par,r.pools].join(" + ")+" = "+r.tiles+")");
T(r.fam===32&&r.luis&&r.par>=700,"the family tree whole ("+r.fam+"), the parish "+r.par);
T(r.con>=51&&r.pools>=20&&r.heads>=100&&r.all>=8000,"contacts and first recruits "+r.con+", pools "+r.pools+", heads "+r.heads+", everyone of the organisations "+r.all);
T(r.slug[0]==="julian_taxas_portillo"&&r.slug[1]==="nonna_mamma_lupa_virelli"&&r.slug[2]==="o_neil_smith_jr"&&r.file,"a file name is the name in small letters with underscores "+JSON.stringify(r.slug));
T(/DESCRIPTIONS/.test(r.btn)&&r.txt[0]&&r.txt[1]&&r.txt[2]&&r.txt[3]>8000&&r.inside,"⬇ DESCRIPTIONS gives the family, the pools and this game's people ("+r.txt[3]+" lines)");
T(/fictional adult woman, 30–49, Italian/.test(r.poolTxt)&&/stands \d+ cm/.test(r.d)&&/Virelli — the Virelli family, \d+/.test(r.d),"a pool's prompt and a person's description read right: "+r.d.slice(0,90));
/* 3 */
r=await p.evaluate(async()=>{const R=reg118(),T_=trees118b();const tr=R.rows.filter(x=>x.src==="tree");const inP=k=>tr.filter(x=>poolKey185(x,T_)===k);
 const A=inP("pool_gang_latino_m_y"),B=inP("pool_gang_black_m_y"),C=tr.filter(x=>/^pool_biker_white_m_/.test(poolKey185(x,T_)));
 /* the folder is no longer empty (217 pictures since Session 112): count it, then test on an empty table */const real={n:(window.PPL185||[]).length,luis:/images\/people\/luis_virelli\.webp/.test(face75("Luis Virelli")),all:(window.PPL185||[]).every(k=>HAVEP185[k]===1)};Object.keys(HAVEP185).forEach(k=>delete HAVEP185[k]);Object.keys(POOL185).forEach(k=>delete POOL185[k]);POOLN185=0;
 const before=face75("Elena Virelli"),b2=face75(A[0].n);knowP185(["elena_virelli","pool_gang_latino_m_y_01","pool_gang_latino_m_y_02","pool_biker_white_m_01"]);
 const f=face75("Elena Virelli"),g=A.slice(0,60).map(x=>face75(x.n)),picks=new Set(g.map(s=>(/pool_[a-z_0-9]+/.exec(s)||[""])[0]));
 const o={before:/<image/.test(before)||/<image/.test(b2),own:/images\/people\/elena_virelli\.webp/.test(f)&&/class="fc75/.test(f)&&/viewBox="0 0 100 120"/.test(f),other:/<image/.test(face75("Marco Virelli")),
  pool:g.every(s=>/pool_gang_latino_m_y_0[12]\.webp/.test(s)),two:picks.size,same:face75(A[0].n)===g[0],notB:B.slice(0,20).some(x=>/<image/.test(face75(x.n))),
  bandless:C.slice(0,30).every(x=>/pool_biker_white_m_01\.webp/.test(face75(x.n))),bands:new Set(C.map(x=>poolKey185(x,T_))).size,box:/elena_virelli\.webp/.test(picBox("person:Elena Virelli"))};
 book181(true);const t=[...document.querySelectorAll('#modal .bk-181 .tl181.pt185')].find(x=>/elena_virelli\.webp/.test(x.textContent));const im=t&&t.querySelector('img');if(im&&!im.complete)await new Promise(q=>{im.onload=q;setTimeout(q,3000);});
 o.tile=!!(im&&im.naturalWidth>0);o.cnt=document.querySelector('#modal .bk-181 .bn181').textContent;o.real=real;return o;});
T(r.real.n>=217&&r.real.luis&&r.real.all,"the folder's own pictures are known at the start and Luis wears his ("+r.real.n+" files)");
T(!r.before&&r.own&&!r.other&&r.box,"a person's own picture replaces the drawn face (and in a portrait box); nobody else changes");
T(r.pool&&r.two===2&&r.same&&!r.notB,"a pool's pictures go to the people of that pool only, dealt out by name, the same one every time (two pictures used: "+r.two+")");
T(r.bandless&&r.bands>=2,"a pool picture without an age letter serves every age of its pool ("+r.bands+" ages)");
T(r.tile&&/^4 people/.test(r.cnt),"the people view shows the picture and counts the folder: "+r.cnt);
await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');});
/* 5 */
r=await p.evaluate(()=>{const out={};delete G.v185;const V2=v182Fix();V2.off=0;const n0=V2.log.length;const day=Math.floor(G.t);watch185(day);out.silent=V2.log.length===n0&&!!G.v185.pl&&G.v185.pl.c["Los Angeles"]===1&&!!G.v185.hd;
 const L=PLACE90(),la=place90(G.own[0].dist),pick=f=>L.find(x=>x.city&&x.ctry&&f(x));
 const c1=pick(x=>x.ctry===la.ctry&&x.prov===la.prov&&x.city!==la.city),s1=pick(x=>x.ctry===la.ctry&&x.prov&&x.prov!==la.prov),k1=pick(x=>x.cont===la.cont&&x.ctry!==la.ctry),n1=pick(x=>x.cont==="eu"),n2=pick(x=>x.cont==="as");
 const _h=hold185;hold185=()=>new Map();const add=pl=>{G.own.push({id:"t185_"+pl.id,spec:"apt",k:"safe",grp:"catt",dist:pl.id,x:0,y:0,name:"t",day:day,cost:0});watch185(day);const m=V2.log[V2.log.length-1];return [m.k,m.t,m.x,V2.log.length];};
 out.c=add(c1);out.cn=c1.city;out.s=add(s1);out.sn=s1.prov;out.k=add(k1);out.kn=k1.ctry;out.n=add(n1);out.n2=add(n2);const len=V2.log.length;watch185(day);out.again=V2.log.length===len;
 out.card=!!document.querySelector('#mo182');G.own=G.own.filter(o=>!/^t185_/.test(o.id));hold185=_h;return out;});
T(r.silent,"a game that never saw v185 fills its places silently (no card for what we already hold)");
T(r.c[0]==="m_first_city"&&r.c[1]==="The first house in "+r.cn,"a first house in a new city of a known state: "+r.c[1]);
T(r.s[0]==="m_first_state"&&r.s[1]==="The first house in "+r.sn,"… in a new state: "+r.s[1]);
T(r.k[0]==="m_country"&&r.k[1]==="A new country: "+r.kn,"… in a new country (the picture of group 9): "+r.k[1]);
T(r.n[0]==="m_cont_eu"&&/Europe/.test(r.n[1])&&r.n2[0]==="m_cont_as"&&r.n2[3]===r.n[3]+1,"… on a new continent — one card, the largest step only: "+r.n[1]+" / "+r.n2[1]);
T(r.again&&r.card,"the same places never give a second card; the card is on the screen");
/* 6 */
r=await p.evaluate(()=>{const V2=v182Fix(),V=v185Fix(),_c=hold185;let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;const out={};let v=30;
 try{hold185=function(){return new Map([["Los Angeles",v],["San Diego",10]]);};V.hd={};const n0=V2.log.length;
  watch185(d);let m=V2.log[V2.log.length-1];out.a=[m.k,m.t,V2.log.length-n0];watch185(d);out.once=V2.log.length-n0;watch185(d-1);
  v=80;watch185(d+1);out.mid=V2.log.length-n0;watch185(d);m=V2.log[V2.log.length-1];out.b=[m.k,m.t,V2.log.length-n0];v=100;watch185(d);m=V2.log[V2.log.length-1];out.c=[m.k,m.t];
  out.keys=["m_hold_25","m_hold_50","m_hold_75","m_hold_100","m_first_city","m_first_state","m_cont_eu"].filter(k=>name181(k)===k);}finally{hold185=_c;}return out;});
T(r.a[0]==="m_hold_25"&&r.a[1]==="A quarter of Los Angeles"&&r.a[2]===1&&r.once===1,"the hold passes 25 %: one card, once — "+r.a[1]);
T(r.mid===1&&r.b[0]==="m_hold_75"&&r.b[2]===2&&r.c[0]==="m_hold_100"&&/whole of/.test(r.c[1]),"only on the 1st of a month; 80 % gives the 75 card, 100 % the whole city: "+r.b[1]+" / "+r.c[1]);
T(!r.keys.length,"every new card has its row in the picture list "+r.keys.join(","));
r=await p.evaluate(()=>{delete G.v185;save();return 1;});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);
r=await p.evaluate(()=>{const m=document.querySelector('#modal');if(m)m.classList.remove('on');const had=!!G.v185;const n0=v182Fix().log.length;for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}return {had,pl:!!(G.v185&&G.v185.pl&&G.v185.hd),cards:v182Fix().log.slice(n0).filter(x=>/^m_(first_|cont_|hold_|country)/.test(x.k)).length,list:v182Fix().log.slice(n0).map(x=>x.k+" "+x.t+" @"+x.d)};});
T(!r.had&&r.pl&&r.cards===0,"an old save loads by itself, plays 35 days, and gets no card for what it already holds "+JSON.stringify(r));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v185: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
