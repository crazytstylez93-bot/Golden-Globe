/* v97 (Session 44): the world, the owner's answers — the partner's cut by building size, fronts that earn like real shops, opinion by
   distance both ways, the kilo triggers, gangs as partners, the rival gang's arrival, gold and red rings on the glow, 17 more cities. 2560×1294. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:1294}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
const FILE='file:///home/user/Golden-Globe/GOLDEN_GLOBE.html';
const shut=async pg=>pg.evaluate(()=>$("#modal").classList.toggle("on",false));
await p.goto(FILE);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.toggle("on",false);pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};showFeast35=function(){};G.cash+=900e6;G.dirty+=200e6;});
/* 1. fronts earn like real shops */
r=await p.evaluate(()=>{const o={};SPECS.filter(S=>S.mg97!=null).forEach(S=>{o[S.id]=margin97(S);});const P=SPECS.find(S=>S.id==="piz");return {m:o,piz:[P.rev,P.oh,P.oh0],n:Object.keys(o).length};});
ok(r.n>=20,"margins set on "+r.n+" fronts");ok(r.m.piz>=8&&r.m.piz<=12,"the pizzeria keeps about 10% ("+r.m.piz+"%; rev "+r.piz[0]+", costs "+r.piz[1]+", was "+r.piz[2]+")");
ok(Object.values(r.m).every(x=>x>=4&&x<=65),"every front's margin between 4% and 65%: "+JSON.stringify(r.m));
/* 2. the cut by size */
r=await p.evaluate(()=>{const sz=s=>SPECS.filter(S=>S.s===s)[0];const a=[{spec:sz("S").id}],c=[{spec:sz("S").id},{spec:sz("M").id},{spec:sz("L").id}];
	return {one:cut91("c:Chicago",a),three:cut91("c:Chicago",c),st:cut91("s:Illinois",c),none:cut91("c:Chicago",[])};});
ok(r.one===750,"one small building: "+r.one+" a month");ok(r.three===750+2400+6500,"small + medium + large: "+r.three);ok(r.st<r.three&&r.st>0,"a state's cut x0.67: "+r.st);ok(r.none===1500,"kilos only: "+r.none);
/* 3. meeting a local warms his street, the cartel a little */
r=await p.evaluate(()=>{const mates=(Ls,L)=>Ls.filter(x=>x.unit===L.unit&&x.f===L.f&&x.id!==L.id);
	const n=[...cities90().keys()].find(c=>c!=="Los Angeles"&&c!==SD55&&locals91(c).some(L=>L.f&&mates(locals91(c),L).length));if(!n)return {n:null};
	const Ls=locals91(n),L=Ls.find(L=>L.f&&mates(Ls,L).length),mate=mates(Ls,L)[0],other=Ls.find(x=>x.unit!==L.unit),V=v91Fix();
	const m0=V.op[mate.id]||0,o0=other?V.op[other.id]||0:0,r0=relOf(L.f);local91(L.id);const btn=$("#modal [data-l91]");if(btn)btn.click();$("#modal").classList.toggle("on",false);
	return {n,met:V.met[L.id]!=null,mate:(V.op[mate.id]||0)-m0,other:other?(V.op[other.id]||0)-o0:0,rel:relOf(L.f)-r0,me:V.op[L.id]||0};});
ok(r.n&&r.met,"MEET a local in "+r.n);ok(r.me>r.mate&&r.mate>0,"his own street warms (him "+r.me+", a mate +"+r.mate+")");ok(r.other===0,"other streets unchanged");ok(r.rel>=0&&r.rel<=2,"the cartel above barely moves (+"+r.rel+")");
/* 4. a partner's month: the top gains most */
r=await p.evaluate(()=>{const V=v91Fix(),n=[...cities90().keys()].find(c=>{const C=city90(c);return c!=="Los Angeles"&&C.q&&FAC[C.q.syn]&&locals91(c).some(L=>L.f&&(cartelOf91(L.f)||L.f)===C.q.syn);});if(!n)return {n:null,by:{}};const C=city90(n);
	V.pt["c:"+n]={f:C.q.syn,d0:G.t,end:G.t+360,cut:750};const top=locals91(n).filter(L=>L.f&&(cartelOf91(L.f)||L.f)===C.q.syn),b0={};top.forEach(L=>b0[L.id]=V.op[L.id]||0);pt91Monthly();
	const by={};top.forEach(L=>{by[L.rk]=Math.max(by[L.rk]||0,(V.op[L.id]||0)-b0[L.id]);});delete V.pt["c:"+n];return {n,by};});
ok(Object.keys(r.by).length>0&&(r.by.boss==null||r.by.street==null||r.by.boss>r.by.street),"partner month in "+r.n+": higher ranks gain more "+JSON.stringify(r.by));
/* 5. the kilo triggers */
r=await p.evaluate(()=>{const n=[...cities90().keys()].find(c=>{const C=city90(c);return c!=="Los Angeles"&&C.ctry===USA23&&C.q&&FAC[C.q.syn]&&!(scopes91().get("c:"+c)||[]).length;});const C=city90(n),V=v97Fix();
	V.kg={};V.kg[n]=60;kgMonth97();const a=asks91().map(x=>x.k);V.kg={};V.kg[n]=600;kgMonth97();const b2=asks91().map(x=>x.k);sit91("c:"+n);const txt=($("#modal.on .sd91 p")||{}).textContent||"";$("#modal").classList.toggle("on",false);
	V.kg={};kgMonth97();return {n,st:C.prov,a,b:b2,txt,after:asks91().map(x=>x.k)};});
ok(r.a.includes("c:"+r.n)&&!r.a.includes("s:"+r.st),"60 kg in "+r.n+" calls the city's sit-down only");ok(r.b.includes("s:"+r.st),"600 kg calls the three cartels of "+r.st);ok(/kg/.test(r.txt),"the sit-down names the kilos: "+r.txt.slice(0,110));ok(!r.after.includes("c:"+r.n),"a dry month: no call");
/* 6. gangs as partners */
r=await p.evaluate(()=>{const g=Object.keys(FAC).find(f=>FAC[f].kind==="gang"&&FAC[f].patron);G.v30=G.v30||{};const was=G.v30.aff;G.v30.aff=[{f:g,id:"t97a"},{f:g,id:"t97b"}];
	const r0=relOf(g);gpMonthly97();const on=!!v97Fix().gp[g],r1=relOf(g);let o=null;for(let i=0;i<80&&!o;i++){const x=gen36(Math.floor(G.t)+i);if(x&&x.org===g)o=x;}
	G.v30.aff=was||[];gpMonthly97();return {g,on,rel:r1-r0,gp:o?!!o.gp97:null,off:!v97Fix().gp[g]};});
ok(r.on,"two sets of "+r.g+" make it a partner");ok(r.rel>0,"the gang warms (+"+r.rel+")");ok(r.gp!==false,"its deals carry the partner price ("+r.gp+")");ok(r.off,"no sets left: the partnership ends");
/* 7. the rival arrival + rings */
r=await p.evaluate(()=>{const V=v91Fix(),A=v97Fix().ar;const n=[...cities90().keys()].find(c=>{const C=city90(c);return c!=="Los Angeles"&&c!==SD55&&C.q&&open90(c);});if(!n)return {n:null};delete V.seen[n];delete A[n];if(G.t<5)G.t=5;
	opening91();$("#modal").classList.toggle("on",false);if(!A[n])return {n,none:1};const at=A[n].at,d=at-Math.floor(G.t);const C=city90(n),h0=C.units.map(u=>G.heat[u]||0);arDaily97(at);const h1=C.units.map(u=>G.heat[u]||0);
	const tm=G.t;G.t=at;const ring=ring97(n);G.t=tm;return {n,d,done:A[n].done===at,heat:h1[0]-h0[0],ring,hl:v91Fix().hl.slice(-1)[0]};});
ok(r.d>=7&&r.d<=30,"the rival comes "+r.d+" days after "+r.n+" opens");ok(r.done&&r.heat>0,"heat +"+r.heat+" when they come");ok(r.ring==="red","a red ring for 30 days");ok(r.hl&&/newcomers/.test(r.hl.t),"a headline: "+(r.hl&&r.hl.t));
/* 8. the new cities and their rings on the map */
r=await p.evaluate(()=>{const nw=CQ97.map(x=>x[0]),C=cities90(),miss=nw.filter(c=>!C.get(c));let bad=0;nw.forEach(c=>{try{cityPop90(c);if(!$("#modal.on .cy90"))bad++;}catch(e){bad++;}$("#modal").classList.toggle("on",false);});return {n:nw.length,miss,bad};});
ok(r.n===17&&!r.miss.length,"17 new cities in the place table "+r.miss.join(","));ok(r.bad===0,"every new city opens its page ("+r.bad+" failed)");
r=await p.evaluate(()=>{showTab("map");G.ui.selCont="eu";G.ui.selCtry23="Italy";setLevel("ctry");if(G.t<5)G.t=5;const V=v97Fix(),g0=$("#map2 .gl90"),n=g0&&cityAt90(g0.nextSibling);if(n){V.ar[n]={at:G.t-1,done:Math.floor(G.t)};}drawLevel();return {n,gl:$$("#map2 .gl90").length,rg:$$("#map2 .rg97").length,red:$$("#map2 .rg97.red").length};});
ok(r.gl>0,"Italy glows ("+r.gl+", "+r.n+")");ok(r.rg>0,"rings on the map of Italy: "+r.rg+" (red "+r.red+")");
await p.screenshot({path:'shots/v97_world.png'});
r=await p.evaluate(()=>{cityPop90("Milan");return !!$("#modal.on .cy90");});ok(r,"Milan's city page");await p.screenshot({path:'shots/v97_milan.png'});await shut(p);
/* 9. the sit-down popup by size */
r=await p.evaluate(()=>{const n=[...cities90().keys()].find(c=>{const C=city90(c);return c!=="Los Angeles"&&C.q&&FAC[C.q.syn];});sit91("c:"+n);return ($("#modal.on .sd91")||{}).textContent||"";});
ok(/\$750 a small building/.test(r),"the sit-down lists the cut by size");await p.screenshot({path:'shots/v97_sitdown.png'});await shut(p);
/* 10. a month runs */
r=await p.evaluate(()=>{const t0=performance.now();for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}return Math.round(performance.now()-t0);});ok(true,"35 days ran in "+r+" ms");
/* 11. the old save */
await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.v97;save=function(){};try{localStorage.setItem(SAVE_KEY,JSON.stringify(s));}catch(e){}});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();return !!(G.v97&&typeof G.v97.kg==="object");});ok(r,"an old save gets G.v97");
/* 12. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);mw.on('pageerror',e=>errs.push("MW "+e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{try{G.ui.selCont="eu";G.ui.selCtry23="Italy";setLevel("ctry");}catch(e){return "err "+e.message;}return $$("#map2 .gl90").length+" glows, "+$$("#map2 .rg97").length+" rings";});ok(!/err/.test(r),"map window world map: "+r);
await mw.screenshot({path:'shots/v97_mapwin.png'});
ok(errs.length===0,"no page errors "+JSON.stringify(errs.slice(0,5)));
await b.close();})();
