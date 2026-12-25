// v168 (Session 98): the hunters. Lazy state G.v168 {h [hunters {id, k det|jrn|riv|fam, n, ref b:|r:|p:|t:, t, org, dr, c, d0, p, ld, st, seen, L, a, fl, la, slow, until, tgt, cid}], seq, log}.
// 1. lazy: no G.v168 at start; the numbers stand in V168.
// 2. where a drug is known, hunters start — each a real person of that city: a detective or sergeant of the payroll list, a journalist of the Registry,
//    a rival head (a District Crown, an MC president), and after an overdose a victim's family (an adult townsperson of the Registry).
// 3. a journalist and a family hunt in public (seen at once, an alert); a detective is seen at once when a badge of the city is on our payroll.
// 4. the month: a move, a lead, progress (the fame, the heat, the stamp: Bone 17 helps the police, a rival's mark sends them to the rival).
// 5. the payoff at 100: a detective → a case file and a Block Report post; a journalist → the city site, heat, fame; a rival → a Hush post, a grudge; a family → a case.
// 6. screens: the hunter's file (six answers), Street Fame › 🕵️ The hunters, the district panel line.
// 7. we hunt back through the deal sheet: a false lead (−20, a month lost, twice), one answer a month; bribe → bought quiet, the hunt wakes at half;
//    remove → the person dies in the world and a murder file opens; frame → hunts another outfit, a Corner post; falsify → −40, or a tampering piece.
// 8. an old save; the map window; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v168/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.addStyleTag({content:'#tip{display:none!important}'});
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.flags_qn=1;G.dirty+=8e6;
	window.A168=[];const _a=alert;alert=function(o){A168.push(o||{});return _a.apply(this,arguments);};
	window.shut168=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}const pp=$("#paper");if(pp)pp.classList.remove("on");const d=$("#deal72");if(d)d.classList.remove("on");};
	window.month168=()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;while(Math.floor(G.t)<d){G.t+=1;dayTick(Math.floor(G.t));shut168();}return d;};
	window.P168=()=>(G.v166?G.v166.posts:[]).filter(x=>x.src==="v168");window.H=k=>G.v168.h.find(h=>h.k===k&&h.st==="hunt");});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v168,max:V168.max,minR:JSON.stringify(V168.minR),ans:Object.keys(ANS168).join(",")}));
T(r.lazy&&r.max===8&&r.minR==='{"det":2,"jrn":2,"riv":1,"fam":1}'&&r.ans==="rm,bribe,bm,frame,fake,lead","1 lazy state; V168 "+JSON.stringify(r));
/* 2 */
r=await p.evaluate(()=>{const o={};add139("Los Angeles","gr",30);add139("San Diego","gr",30);v83Fix(G).q.gr=3;const kb=JSON.stringify(V168.born),ko=V167.od.p;V168.born={det:1,jrn:1,riv:1,fam:1};V167.od.p=1;
	A168.length=0;month168();V168.born=JSON.parse(kb);V167.od.p=ko;const L=G.v168.h;o.kinds=[...new Set(L.map(h=>h.k))].sort().join(",");o.cities=[...new Set(L.map(h=>h.c))].sort().join(",");o.n=L.length;
	const R=reg118();o.real=L.every(h=>{if(h.k==="det"){const b=W2.bribes.find(x=>"b:"+x.id===h.ref);return !!b&&b.n===h.n;}if(h.k==="riv")return !!head167(h.ref)&&!!org34o(h.org);
		const x=R.ix.get(h.n);if(!x||x.city!==h.c||x.minor)return false;return h.k==="jrn"?x.tag==="journalist":["loc","stay","wk","wf"].includes(x.src)&&age44(h.n)>=25;});
	o.who=L.map(h=>h.k+":"+h.n+" ("+h.t+", "+h.c+")").join("; ");return o;});
T(r.kinds==="det,fam,jrn,riv"&&r.cities==="Los Angeles,San Diego"&&r.n<=8,"2 where Gold Rocks is known, hunters start: "+r.kinds+" in "+r.cities+" ("+r.n+")");
T(r.real,"  every hunter is a real person of that city: "+r.who.slice(0,400));
/* 3 */
r=await p.evaluate(()=>{const o={},L=G.v168.h;o.pub=L.filter(h=>h.k==="jrn"||h.k==="fam").every(h=>h.kn);o.al=A168.filter(a=>/hunts our Gold Rocks/.test(a.title||"")).length;
	const V=v168Fix(),keep=V.h;V.h=[];const D=new Set((districtsOf("San Diego")||[]).map(x=>"d:"+x));const cop=W2.bribes.find(b=>D.has(b.scope)&&b.role==="patrol");G.payroll=G.payroll||{};G.payroll[cop.id]=G.payroll[cop.id]||{amt:1};
	const kb=JSON.stringify(V168.born);V168.born={det:1,jrn:0,riv:0,fam:0};born168(Math.floor(G.t));V168.born=JSON.parse(kb);const d=V.h.find(h=>h.k==="det"&&h.c==="San Diego");o.cop=!!d&&!!d.kn;delete G.payroll[cop.id];
	V.h=keep.concat(V.h.filter(h=>h.c!=="San Diego"));return o;});
T(r.pub&&r.al>=2,"3 a journalist and a family hunt in public: seen at once, an alert each ("+r.al+")");
T(r.cop,"  a badge of San Diego on our payroll: the new detective there is known at once");
/* 4 */
r=await p.evaluate(()=>{const o={},h=H("det"),p0=h.p,l0=h.ld;month168();o.step=h.p>p0&&h.ld===l0+1&&h.L.length>0;o.mv=(h.L.slice(-1)[0]||{}).t;
	const ks=drugStamps167,A={...h,id:"hx",p:0,L:[],st:"hunt"},B={...h,id:"hx",p:0,L:[],st:"hunt"},day=Math.floor(G.t)+40;drugStamps167=()=>["bone17"];step168(A,day);drugStamps167=()=>["crips"];step168(B,day);drugStamps167=ks;
	o.diff=A.p-B.p;return o;});
T(r.step,"4 the month: a move, a lead, progress ("+r.mv+")");
T(r.diff===8,"  the stamp: Bone 17 makes it 8 points easier for the police than a rival's mark ("+r.diff+")");
/* 5 */
r=await p.evaluate(()=>{const o={},day=Math.floor(G.t);A168.length=0;const C=C17(),n0=C.cases.length;/* v252: an open drug file of the district would take the new one in */C.cases.forEach(c=>c.closed=1);const p0=P168().length;
	const det=H("det");det.p=99;det.L=[];step168(det,day+1);o.det=det.st==="won"&&!!C.cases.find(c=>c.id===det.cid&&/The Gold Rocks hunt/.test(c.title));
	const j=H("jrn"),dist=dist168(j.c),h0=G.heat[dist],f0=G.v167.f.gr[j.c];j.p=99;step168(j,day+1);o.jrn=j.st==="won"&&(G.heat[dist]>h0||h0>=100)&&G.v167.f.gr[j.c]>f0;
	const rv=H("riv"),org=org34o(rv.org),fac=org.fac||rv.org,r0=relOf(fac);rv.p=99;step168(rv,day+1);o.riv=rv.st==="won"&&relOf(fac)<r0;
	const f=H("fam");f.p=99;step168(f,day+1);o.fam=f.st==="won"&&!!C.cases.find(c=>c.id===f.cid);
	const P=P168().slice(p0);o.pf=P.map(x=>x.pf).join(",");o.al=A168.filter(a=>/hunt paid off/.test(a.title||"")).length;return o;});
T(r.det&&r.fam,"5 a detective's and a family's hunt pay off in a case file");
T(r.jrn&&r.riv,"  a journalist's: heat and fame in the city; a rival's: a grudge");
T(/block/.test(r.pf)&&/city/.test(r.pf)&&/hush/.test(r.pf)&&/chirp/.test(r.pf)&&r.al===4,"  each on the Feed ("+r.pf+") and an alert");
/* 6 */
await p.evaluate(()=>{const kb=JSON.stringify(V168.born);V168.born={det:1,jrn:1,riv:1,fam:0};G.v168.h.filter(h=>h.st==="won").forEach(h=>h.c="Elsewhere");born168(Math.floor(G.t));V168.born=JSON.parse(kb);
	G.v168.h.forEach(h=>{if(h.st==="hunt"){h.kn=1;h.seen=h.seen||Math.floor(G.t);h.la=-999;h.p=Math.max(h.p,30);}});shut168();hpop168(H("jrn").id);});await p.waitForTimeout(400);
r=await p.evaluate(()=>({btn:document.querySelectorAll("#modal [data-hu168]").length,dis:[...document.querySelectorAll("#modal [data-hu168][disabled]")].map(x=>x.dataset.hu168.split("|")[1]).join(","),kv:document.querySelectorAll("#modal .hf168 .kv").length,bar:!!document.querySelector("#modal .hb168 i")}));
T(r.btn===6&&r.kv===7&&r.bar&&r.dis==="","6 the hunter's file: who, what, the reward, the leads, how far, six answers ("+r.btn+(r.dis?"; off: "+r.dis:"")+")");
await p.screenshot({path:path.resolve(__dirname,'shots/v168_file_'+(process.env.H||1440)+'.png')});
await p.evaluate(()=>{shut168();manage("ops","Street Fame");});await p.waitForTimeout(500);
await p.evaluate(()=>{const t=[...document.querySelectorAll("#v-ops button")].find(b=>/The hunters/.test(b.textContent));if(t)t.click();});await p.waitForTimeout(400);
r=await p.evaluate(()=>({rows:document.querySelectorAll("#v-ops .hc168 [data-hp168]").length,how:/THE HUNTERS/.test(TUTOR["ops|Street Fame"])}));
T(r.rows>=3&&r.how,"  Street Fame › 🕵️ The hunters lists them ("+r.rows+"); the ⓘ explains the hunt");
await p.evaluate(()=>{const x=$("#paper");if(x)x.classList.remove("on");document.querySelectorAll("#rc112,#fx112").forEach(e=>e.style.display="none");});
await p.screenshot({path:path.resolve(__dirname,'shots/v168_list_'+(process.env.H||1440)+'.png')});
r=await p.evaluate(()=>{const h=H("jrn");G.ui.level="city";G.ui.sel=dist168(h.c)==="sla"?"sla":dist168(h.c);G.ui.dsub="info";renderPanel();const el=document.querySelector("#dpanel .hn168p");return {pn:el?el.textContent:""};});
T(/Hunters/.test(r.pn)&&/%/.test(r.pn),"  the district panel names the hunters ("+r.pn.slice(0,90)+")");
/* 7 */
await p.evaluate(()=>{shut168();window.HJ=H("jrn");window.c0=Math.round(G.dirty+clean());window.pj=HJ.p;hpop168(HJ.id);});await p.waitForTimeout(300);
await p.click(`#modal [data-hu168$="|lead"]`);await p.waitForTimeout(400);
const sh=await p.evaluate(()=>{const s=$("#deal72");return {on:!!s&&s.classList.contains("on"),txt:s?s.textContent:""};});
await p.evaluate(()=>{const s=$("#deal72");const b=s&&[...s.querySelectorAll("button")].find(x=>/DO IT/.test(x.textContent));if(b)b.click();});await p.waitForTimeout(400);
r=await p.evaluate(()=>({p:HJ.p,pj,fl:HJ.fl,slow:HJ.slow>Math.floor(G.t),paid:c0-Math.round(G.dirty+clean()),off:document.querySelectorAll("#modal .an168.no").length,why:why168(HJ,"bribe")}));
T(sh.on&&/WE HUNT BACK/.test(sh.txt),"7 an answer goes through the deal sheet (WE HUNT BACK)");
T(r.p===Math.max(0,r.pj-20)&&r.fl===1&&r.slow&&r.paid===6000,"  a false lead: −20 ("+r.pj+" → "+r.p+"), a month lost, paid "+r.paid);
T(r.off===6&&/one answer a month/.test(r.why),"  one answer a month: every answer waits ("+r.off+" off; "+r.why+")");
r=await p.evaluate(()=>{const o={};shut168();const day=Math.floor(G.t);HJ.la=-999;const kc=V168.ans.bribe.ch.jrn;V168.ans.bribe.ch.jrn=1;answer168(HJ.id,"bribe");V168.ans.bribe.ch.jrn=kc;o.bought=HJ.st==="bought"&&HJ.until===day+365;
	const pb=HJ.p;back168(HJ,HJ.until);o.back=HJ.st==="hunt"&&HJ.p===Math.round(pb*.5);
	HJ.la=-999;const C=C17(),kr=V168.ans.rm.ch;V168.ans.rm.ch=1;const dist=dist168(HJ.c);answer168(HJ.id,"rm");o.gone=HJ.st==="gone"&&(v125Fix().mv[HJ.n]||{}).k==="dead"&&!!C.cases.find(c=>c.kind==="murder"&&c.title==="The death of "+HJ.n);
	const D=H("det"),b=bOf168(D),old=b.n;D.la=-999;answer168(D.id,"rm");V168.ans.rm.ch=kr;o.badge=D.st==="gone"&&b.n!==old;
	const R=H("riv");R.la=-999;const kf=V168.ans.frame.ch;V168.ans.frame.ch=1;const p0=P168().length;const fo=frameOrg168(R);answer168(R.id,"frame");V168.ans.frame.ch=kf;o.frame=!fo||(R.st==="framed"&&R.tgt===fo.id&&P168().slice(p0).some(x=>x.pf==="corner"));o.fo=fo?fo.n:"none";
	return o;});
T(r.bought&&r.back,"  a bribe buys a year of quiet; then the hunt wakes at half");
T(r.gone&&r.badge,"  remove: the journalist dies in the world, a murder file opens; a detective's seat goes to someone else");
T(r.frame,"  frame: the rival now hunts the "+r.fo+"; a Corner post");
r=await p.evaluate(()=>{const o={},kb=JSON.stringify(V168.born);V168.born={det:1,jrn:0,riv:0,fam:0};G.v168.h.forEach(h=>{if(h.k==="det")h.c="Elsewhere";});born168(Math.floor(G.t));V168.born=JSON.parse(kb);
	const D=H("det");D.kn=1;D.seen=D.seen||1;D.p=60;D.la=-999;const kc=JSON.stringify(V168.ans.fake.ch);V168.ans.fake.ch={det:1,jrn:1};/* a chance is capped under 1 (seed GG-mxz1yi9w): the roll is set here */const _f=frac;let RL=0;frac=function(){return arguments[1]==="an168"?RL:_f.apply(this,arguments);};answer168(D.id,"fake");o.ok=D.p===20;
	D.la=-999;V168.ans.fake.ch={det:0,jrn:0};const kbg=V168.ans.fake.badge;V168.ans.fake.badge=0;const C=C17(),n0=C.cases.reduce((s,c)=>s+c.ev.length,0);RL=.999;answer168(D.id,"fake");frac=_f;V168.ans.fake.ch=JSON.parse(kc);V168.ans.fake.badge=kbg;o.fail=D.p===30&&C.cases.some(c=>c.ev.some(e=>/tampered/.test(e.txt)));
	D.la=-999;D.fl=2;o.lead=/twice/.test(why168(D,"lead"));return o;});
T(r.ok&&r.fail&&r.lead,"  falsify: −40, or the tampering becomes evidence; a false lead works twice");
/* 8 */
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v168;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);
r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};const o={no:!G.v168};
	let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;while(Math.floor(G.t)<d){G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");}o.made=!!G.v168;manage("ops","Street Fame");o.page=!!document.querySelector("#v-ops .dc167");return o;});
T(r.no&&r.made&&r.page,"8 an old save without v168 loads, runs a month and shows the page "+JSON.stringify(r));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));
await mw.waitForLoadState();await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{const n=JSON.stringify((G.v168||{}).h||[]);try{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;tick168(d);}catch(e){return "err "+e.message;}return JSON.stringify((G.v168||{}).h||[])===n?"none":"changed";});
T(r==="none"&&!merr.length,"  the map window changes nothing and shows no error ("+r+(merr[0]?"; "+merr[0]:"")+")");
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`v168: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
