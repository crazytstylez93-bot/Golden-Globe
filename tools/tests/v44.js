/* v44: family & hearts — 40 traits feed the skills, who likes whom, dating / proposals / weddings, households as tabs (＋ / ✕),
   the partner box and its calendar, the bone dice at a birth, affairs (implied, adults only) and the A–D event, Nonna's card
   (the eldest aunt after her), the profile box, the Hearts page, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e8;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 0. state and traits */
r=await p.evaluate(()=>{const P=G.fam22.p,ad=Object.values(P).filter(p=>p.dd==null&&adult22(p)&&p.n!=="Luis Virelli");const n=ad[0].n,t=tr44(n);
	const bad=TR44.filter(x=>x[3]).length,lv=TR44.every(x=>x[4]>=1&&x[4]<=3);const raw=skBase40?null:null;
	/* a trait moves a skill */
	const k="Tony Russo";G.v44.tr[k]={sharp:3};SKT44.clear&&SKT44.clear();SKC32&&SKC32.clear&&SKC32.clear();const s1=sk32(k).sho;G.v44.tr[k]={};SKC32&&SKC32.clear&&SKC32.clear();const s0=sk32(k).sho;delete G.v44.tr[k];
	return {v:!!G.v44,n:TR44.length,bad,lv,has:Object.keys(t).length,hh:Object.keys(G.v44.hh).length,s1,s0,cats:!!OUT14.family};});
console.log(JSON.stringify(r));ok(r.v&&r.n===40&&r.bad===15&&r.lv,"G.v44 and 40 traits, 15 bad, levels I–III");ok(r.has>=1,"family members have traits");ok(r.s1>r.s0,"a trait lifts a skill (Sharpshooter III: "+r.s0+" → "+r.s1+")");
/* 1. households */
r=await p.evaluate(()=>{hhInit44();const V=G.v44,L=Object.keys(V.hh);const ppl=Object.values(G.fam22.p);return {n:L.length,nonna:!!V.hh.nonna,every:ppl.every(p=>!!V.hh[hhOf44(p.n)])};});
console.log(JSON.stringify(r));ok(r.n>=2&&r.nonna&&r.every,"households: Nonna's house and one per couple; everyone lives somewhere ("+r.n+")");
await p.evaluate(()=>{G.ui.hh44="all";manage("crew","Family");});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew");return {tabs:v.querySelectorAll("[data-hh44]").length,add:!!v.querySelector("[data-hhadd44]"),pb:v.querySelectorAll("[data-pb44]").length,wide:document.documentElement.scrollWidth>window.innerWidth};});
console.log(JSON.stringify(r));ok(r.tabs>=3&&r.add,"household tabs over the family tree with ＋");ok(r.pb>=1,"＋ PARTNER boxes next to single grown-ups ("+r.pb+")");ok(!r.wide,"no sideways scroll");
await p.screenshot({path:'shots/v44_family.png'});
r=await p.evaluate(()=>{const S=Object.values(G.fam22.p).filter(p=>p.dd==null&&adult22(p)&&single44(p.n)&&romance44(p.n)&&p.n!=="Luis Virelli").slice(0,2).map(p=>p.n);const from=S.map(hhOf44);const n0=Object.keys(G.v44.hh).length;
	do44("hhNew",S,"Test house");const id=Object.keys(G.v44.hh).find(k=>G.v44.hh[k].n==="Test house");const inn=S.every(n=>hhOf44(n)===id);
	G.ui.hh44=id;renderPage("crew");const tree=!!$("#v-crew .tw22 .ttl26,#v-crew .tw22.fy53 .hd45b");do44("hhDel",id);const back=S.every((n,i)=>hhOf44(n)===from[i]);return {S,inn,tree,back,n:Object.keys(G.v44.hh).length===n0};});
console.log(JSON.stringify(r));ok(r.inn&&r.tree,"＋ makes a household from single family members and shows its own tree");ok(r.back&&r.n,"✕ removes it and they go back where they came from");
/* 2. the partner popup and a booked wedding */
r=await p.evaluate(()=>{const el=[...$("#v-crew").querySelectorAll(".fc22 [data-pb44]")].find(x=>!G.fam22.p[x.dataset.pb44].inl);const a=el.dataset.pb44;el.click();const m=$("#modal");const L=m.querySelectorAll("[data-pk44]").length;
	([...m.querySelectorAll("[data-pk44]")].find(x=>!G.fam22.p[x.dataset.pk44])||m.querySelector("[data-pk44]")).click();const cal=m.querySelectorAll("[data-cd44]").length;const c=m.querySelector("[data-cd44]");c.click();const day=PT44.day;const b=PT44.pick;
	const cash0=clean()+G.dirty;m.querySelector("#bk44").click();const w=G.v44.wed.find(x=>x.a===a||x.b===a);return {a,b,L,cal,day,w:!!w,paid:Math.round(cash0-(clean()+G.dirty)),open:m.classList.contains("on")};});
console.log(JSON.stringify(r));ok(r.L>=3,"the partner popup lists who fits ("+r.L+")");ok(r.cal>=60,"a calendar of wedding days ("+r.cal+")");ok(r.w&&r.paid===25000,"BOOK THE WEDDING books the day and pays $25,000");
await p.evaluate(()=>$("#modal").classList.remove("on"));
const A=r.a,B=r.b;
/* v208 (in place): at some seeds every candidate is already of the family (no outsider in the list); then the partner does not "join" — the check asks for the in-law marks only of an outsider */
const OUT44=await p.evaluate(b=>!G.fam22.p[b],B);
r=await p.evaluate(([a,b])=>{const w=G.v44.wed.find(x=>x.a===a||x.b===a);const nf=Object.keys(G.fam22.p).length;for(let d=Math.floor(G.t)+1;d<=w.day+1;d++){G.t=d;dayTick(d);}
	const P=G.fam22.p;return {sp:P[a]&&P[a].sp,joined:!!P[b],inl:P[b]&&P[b].inl,from:P[b]&&P[b].from,hh:hhOf44(a)===hhOf44(b)&&hhOf44(a)!=="nonna",nf:Object.keys(P).length-nf,tr:!!G.v44.tr[b]};},[A,B]);
console.log(JSON.stringify(r));ok(r.sp===B&&r.joined&&(!OUT44||(r.inl&&r.from==="married")),"on the day they marry and the partner joins the family");ok(r.hh,"the couple gets a household of their own");ok(r.tr,"the newcomer's traits are kept");
/* 3. the bone dice */
r=await p.evaluate(([a,b])=>{G.v44.pend=[];famAdd22({n:"Baby Test Virelli",b:Math.floor(G.t),par:[a,b],g:(G.fam22.p[a].g||2)+1,from:"born",job:"—"},80);const D=G.v44.dice[0];
	const ok1=D&&D.n==="Baby Test Virelli"&&D.dA>=1&&D.dA<=6&&D.dB>=1&&D.dB<=6;const tr=Object.keys(G.v44.tr["Baby Test Virelli"]||{}).length;
	$("#modal").classList.remove("on");/* never on the 1st: that day is the briefing's */if(dateOf(Math.floor(G.t)+1).d===1)G.t+=1;G.t+=1;dayTick(Math.floor(G.t));const pop=$("#modal").classList.contains("on")&&!!$("#modal .dc44");const rows=$("#modal").querySelectorAll(".t44 tbody tr").length;
	return {ok1,tr,pop,rows,pend:G.v44.pend.length};},[A,B]);
console.log(JSON.stringify(r));ok(r.ok1&&r.tr>=1&&r.tr<=6,"a birth rolls two dice and the child gets traits ("+r.tr+")");ok(r.pop&&r.rows===r.tr,"the dice popup shows each trait, its level, where it came from and the chance");
await p.waitForTimeout(1100);await p.screenshot({path:'shots/v44_dice.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* inheritance rate: shared traits pass more often */
r=await p.evaluate(()=>{let both=0,one=0,N=300;G.v44.tr["Pa T"]={brave:2,loyal:1};G.v44.tr["Ma T"]={brave:1,cook:1};G.fam22.p["Pa T"]={n:"Pa T",par:[],g:1,b:0};G.fam22.p["Ma T"]={n:"Ma T",par:[],g:1,b:0};
	for(let i=0;i<N;i++){const n="Kid T"+i;G.fam22.p[n]={n,par:["Pa T","Ma T"],g:2,b:0,from:"born"};roll44(n);const t=G.v44.tr[n];if(t.brave)both++;if(t.loyal)one++;delete G.fam22.p[n];delete G.v44.tr[n];}
	delete G.fam22.p["Pa T"];delete G.fam22.p["Ma T"];G.v44.pend=[];G.v44.dice=G.v44.dice.filter(d=>!/^Kid T/.test(d.n));return {both:both/N,one:one/N};});
console.log(JSON.stringify(r));ok(r.both>.7&&r.one>.25&&r.one<.6,"a trait both parents share passes ~80%, one parent's ~40% ("+r.both.toFixed(2)+" / "+r.one.toFixed(2)+")");
/* 4. hearts: a year of months */
r=await p.evaluate(()=>{const V=G.v44;const k0=Object.keys(V.rel).length;/* no luck: everybody who fits says yes */const _d=V44.dateP,_m=V44.meetP;V44.dateP=V44.meetP=1;for(let i=0;i<14;i++){let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;for(let x=Math.floor(G.t)+1;x<=d;x++){G.t=x;dayTick(x);}$("#modal").classList.remove("on");}V44.dateP=_d;V44.meetP=_m;
	return {rel:Object.keys(V.rel).length-k0,dt:V.log.filter(x=>/💞/.test(x.t)).length,log:V.log.length,mm:V.mm&&V.mm.st,mmBy:V.mmBy};});
console.log(JSON.stringify(r));ok(r.rel>50,"people meet and like or dislike each other ("+r.rel+" pairs)");ok(!!r.mmBy&&r.dt>=1,"couples form by themselves ("+r.dt+" seeing each other); matchmaker: "+r.mmBy);
/* close blood relatives never marry */
r=await p.evaluate(()=>{const P=G.fam22.p;const kids=Object.values(P).filter(p=>(p.par||[]).length);let sib=null;kids.some(a=>kids.some(b=>{if(a!==b&&a.par[0]===b.par[0]){sib=[a.n,b.n];return true;}}));return {sib,can:sib?canWed44(sib[0],sib[1]):false,lbl:sib?relLbl44(sib[0],sib[1]):""};});
console.log(JSON.stringify(r));ok(!r.can&&(!r.sib||r.lbl==="sibling"),"siblings never marry ("+r.lbl+")");
/* Nonna dies → the eldest aunt */
r=await p.evaluate(()=>{const N=G.fam22.p[NONNA22],dd=N.dd;N.dd=Math.floor(G.t);const by=matchmaker44();N.dd=dd;return {by,aunt:/^Aunt /.test(by)};});
console.log(JSON.stringify(r));ok(r.by&&r.aunt,"after Nonna the matchmaking goes to "+r.by);
/* Nonna's card */
r=await p.evaluate(()=>{const V=G.v44;const S=Object.values(G.fam22.p).filter(p=>p.dd==null&&!p.inl&&adult22(p)&&single44(p.n)&&!dating44(p.n)&&p.n!=="Luis Virelli");const A=S.find(p=>romance44(p.n)&&cands44(p.n).length);if(!A)return {skip:1};const a=A.n,c=cands44(a)[0];
	V.mm={a,b:c.n,fit:c.fit,by:NONNA22,day:Math.floor(G.t),st:"open"};V.mmBy=NONNA22;keepSu44(c.meta);manage("crew","Family");const card=!!$("#v-crew .mm44");$("#v-crew [data-mm44='1']").click();return {card,dt:dating44(a)===c.n};});
console.log(JSON.stringify(r));ok(r.skip||(r.card&&r.dt),"Nonna's card on the family page; ACCEPT lets them court");
/* 5. an affair and the A–D event */
r=await p.evaluate(()=>{const V=G.v44,P=G.fam22.p;const a=Object.values(P).find(p=>p.dd==null&&p.sp&&P[p.sp]&&adult22(p)&&!p.inl);const b=G.crew.find(x=>!P[x]&&x!=="Luis Virelli");
	V.aff.push({id:++V.seq,a:a.n,b,sp:a.sp,day:Math.floor(G.t)-300,kid:Math.floor(G.t)-1,found:0,end:0});const id=V.seq;const n0=Object.keys(P).length;affairs44(Math.floor(G.t));const x=V.aff.find(y=>y.id===id);
	const kid=x.kidN&&P[x.kidN];const ev=STORY.find(s=>s.id==="aff44");const ch=ev.choices({id});const h0=G.rep.honour||0;ch[2].fx();
	return {kid:!!kid,aff:kid&&kid.aff,par:kid&&kid.par,n:ch.length,tags:ch.map(c=>c.k).join(""),hon:(G.rep.honour||0)-h0,end:!!x.end,adult:adult22(a)&&age44(b)>=18};});
console.log(JSON.stringify(r));ok(r.kid&&r.aff,"an affair can bring a child, marked apart");ok(r.n===4&&r.tags==="abcd"&&r.hon===1&&r.end,"the discovery event has A–D (C: confess, honour +1, it ends)");ok(r.adult,"adults only");
await p.evaluate(()=>{manage("crew","Family");});await p.waitForTimeout(300);
r=await p.evaluate(()=>({grey:$("#v-crew").querySelectorAll(".pc22.af44").length}));ok(r.grey>=1,"the affair child has a grey card on the tree");
/* 6. the Hearts page */
await p.evaluate(()=>{G.ui.hf44="all";manage("crew","Hearts");});await p.waitForTimeout(400);
r=await p.evaluate(()=>{const v=$("#v-crew");return {h:v.querySelector("h2")&&v.querySelector("h2").innerText,lanes:v.querySelectorAll(".ln81").length,f:v.querySelectorAll("[data-hf44]").length,tut:!!TUTOR["crew|Hearts"],sec:SUBS.crew.includes("Hearts")||MERGE26.crew.some(m=>m[1].includes("Hearts"))};});
console.log(JSON.stringify(r));ok(r.sec&&r.tut,"Hearts in Family with a tutorial");ok(r.lanes===6&&r.f>=8,"v81: six lanes of pair boxes, each lane opens its list ("+r.lanes+" lanes, "+r.f+" filters)");r=await p.evaluate(()=>{G.ui.hf44="cpl";renderPage("crew");const t=$("#v-crew").querySelectorAll("table").length;G.ui.hf44="all";renderPage("crew");return t;});ok(r>=1,"a filter still gives the full table");
await p.screenshot({path:'shots/v44_hearts.png'});
for(const f of ["wed","date","cpl","like","dis","dice","tr"]){await p.evaluate(f=>{$(`[data-hf44='${f}']`).click();},f);await p.waitForTimeout(120);}
r=await p.evaluate(()=>({f:G.ui.hf44,n:[...$("#v-crew").querySelectorAll("table tbody tr")].filter(x=>x.querySelector("td .good,td .bad")).length,t:$("#v-crew").querySelectorAll("table").length}));console.log(JSON.stringify(r));ok(r.n===40,"the traits table lists 40 traits");
/* 7. the profile */
r=await p.evaluate(([a])=>{OLD49=1;try{prof24(a);}finally{OLD49=0;}const m=$("#modal");const box=m.querySelector(".vb44p");return {obj:/object Object/.test(m.innerHTML),box:!!box,tr:box?box.querySelectorAll(".tr44").length:0,lk:box?box.querySelectorAll(".lk44").length:0,tree:box?!!box.querySelector(".ftr44"):false};},[A]);
console.log(JSON.stringify(r));ok(r.box&&!r.obj&&r.tr>=1&&r.lk>=2&&r.tree,"the profile: traits, who they like, a small family tree");
await p.waitForTimeout(900);await p.screenshot({path:'shots/v44_profile.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
r=await p.evaluate(()=>{const n=G.crew.find(x=>!G.fam22.p[x]&&x!=="Luis Virelli"&&single44(x));if(!n)return {skip:1};prof24(n);const b=$("#modal").querySelector("[data-pb44]");const t=b&&b.innerText;if(b)b.click();const pt=!!$("#modal .pt44");$("#modal").classList.remove("on");return {n,t,pt};});
console.log(JSON.stringify(r));ok(r.skip||(/MARRY INTO OUR FAMILY/.test(r.t)&&r.pt),"a crew member's profile: 💍 MARRY INTO OUR FAMILY opens the partner popup");
/* 8. save, reload, old save */
r=await p.evaluate(()=>{save();return true;});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
r=await p.evaluate(()=>({v:!!G.v44,hh:Object.keys(G.v44.hh).length,tr:Object.keys(G.v44.tr).length}));ok(r.v&&r.hh>=2&&r.tr>=1,"the save keeps households and traits");
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v44;const u=upgrade(g);return {v:!!(u||g).v44};});ok(r.v,"an old save without v44 upgrades by itself");
ok(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
await b.close();})();
