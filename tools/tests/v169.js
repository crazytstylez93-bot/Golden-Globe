// v169 (Session 99): the web to Luis. Lazy state G.v169 {tr [tracks {id, n, rk, c, by, brk, w, cid, ev, d, st open|arrested|paper|fall|recant|dead|cold, law, at, fg, end}], q {name|until: day questioned}, fam {talker: paid until}, seq, log, link, luis}.
// 1. lazy: no G.v169 at start; the numbers stand in V169.
// 2. the ladder (the owner's words): corner dealer, runner, soldier, lieutenant, commander, made man of the city, capo of the state, consigliere, underboss — and Luis.
// 3. who knows whom is derived, never stored: a dealer knows his own hustler; since v264 made men, capos, the consigliere and the underboss know Luis and nobody else; a commander knows one man of La Cattedrale.
// 4. who talks: loyalty, the blood oath (×0.4), a paid family (×0.5) and the memory of v165 decide.
// 5. an arrest → questioned once → 1–3 names → side tracks in a case (evidence, the man in custody), a Hush post, an alert.
// 6. he keeps quiet → no track. 7. on the 1st a named man is picked up and questioned in turn: the case branches.
// 8. the Bone 17 → La Cattedrale link; Luis named → "a clean businessman on paper", never picked up.
// 9. the answers: a lawyer, the family paid to recant, someone below takes the fall (v18's prison deal, through the deal sheet), silence the talker.
// 10. the screens: the web in the case, the person's file panel; a cold track; an old save; the map window; no errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
const SETUP=`window.mk169=()=>{v130Fix().mig=1;const R=reg118(),used=new Set(G.crew);const N=R.rows.filter(x=>R.ix.get(x.n)===x&&x.city==="Los Angeles"&&!x.minor&&!x.dead&&["loc","stay"].includes(x.src)&&!used.has(x.n)&&!/Virelli/.test(x.n)).map(x=>x.n).filter(n=>{try{return age44(n)>=20&&age44(n)<60;}catch(e){return false;}}).slice(0,16);
 G.recruits=G.recruits||{};N.forEach(n=>{G.crew.push(n);G.recruits[n]=G.recruits[n]||{loy:60};G.recruits[n].loy=60;});
 G.sc24=G.sc24||{};G.sc24.crews=G.sc24.crews||[];G.sc24.crews.push({hustler:N[0],dealers:[N[1],N[2]]},{hustler:N[3],dealers:[N[4]]});
 G.sc24.lt=G.sc24.lt||{};G.sc24.lt.sla=N[5];G.sc24.lt.wat=N[6];G.sc24.cmd=G.sc24.cmd||{};G.sc24.cmd[N[7]]=["sla"];G.b17r22=G.b17r22||{};G.b17r22.crown=N[8];
 G.made=G.made||{};[N[9],N[10],N[11],N[12],N[13]].forEach(n=>G.made[n]=1);G.v43c=G.v43c||{};G.v43c.capo=G.v43c.capo||[];G.v43c.capo.push({n:N[11],c:"California"});
 G.hc=G.hc||{};G.hc.Consigliere=N[12];G.hc.Underboss=N[13];G.v50=G.v50||{gr:{},ly:{}};N.slice(14).forEach(n=>{(G.v50.gr[n]=G.v50.gr[n]||{}).b=0;});men169.k=null;return N;};`;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(/v169/.test(m.text())&&m.type()==='warning')errs.push(m.text());});
await p.addInitScript({content:SETUP});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);await p.addStyleTag({content:'#tip{display:none!important}'});
await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};G.flags_qn=1;G.dirty+=8e6;
	window.A169=[];const _a=alert;alert=function(o){A169.push(o||{});return _a.apply(this,arguments);};
	window.close169t=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}const pp=$("#paper");if(pp)pp.classList.remove("on");const d=$("#deal72");if(d)d.classList.remove("on");};
	window.day169=()=>{G.t+=1;dayTick(Math.floor(G.t));close169t();};
	window.month169=()=>{let d=Math.floor(G.t)+1;while(dateOf(d).d!==1)d++;while(Math.floor(G.t)<d)day169();return d;};
	window.K169=JSON.stringify(V169);window.reset169=()=>{const o=JSON.parse(K169);Object.keys(o).forEach(k=>V169[k]=o[k]);};});
/* 1 */
let r=await p.evaluate(()=>({lazy:!G.v169,t:JSON.stringify(V169.talk),n:V169.names,ans:Object.keys(ANS169).join(","),rk:RK169.length}));
T(r.lazy&&r.n===3&&r.ans==="fall,law,buy,kill"&&r.rk===10,"1 lazy state; V169 talk "+r.t);
/* 2 */
r=await p.evaluate(()=>{const N=mk169();window.N169=N;const o={};o.rk=N.map(rk169).join(",");o.luis=rk169("Luis Virelli");o.out=rk169("Nobody Here");
	o.names=[N[1],N[14],N[0],N[5],N[7],N[9],N[11],N[12],N[13]].map(n=>rkN169(rk169(n),city169(n))).join(" · ");o.lazy=!G.v169;return o;});
T(r.rk==="2,0,0,2,0,3,3,4,4,5,5,6,7,8,1,1"&&r.luis===9&&r.out===-1,"2 the ladder: "+r.rk+" · Luis "+r.luis);
T(/^Corner dealer · Runner · Soldier · Lieutenant · Commander · Made man of Los Angeles · Capo of California · Consigliere · Underboss$/.test(r.names),"  the owner's words: "+r.names);
/* 3 */
r=await p.evaluate(()=>{const N=N169,o={},k=n=>knows169(n);o.dealer=k(N[1]).some(x=>x.n===N[0]&&/^(his|her) boss$/.test(x.w))&&k(N[4]).some(x=>x.n===N[3]&&/^(his|her) boss$/.test(x.w));o.pro=N.every(n=>k(n).every(x=>!/boss|beside|under /.test(x.w)||(gender53(n)==="f"?/her/:/his|him/).test(x.w)));
	const L=N.filter(n=>k(n).some(x=>x.n==="Luis Virelli")).map(rk169);o.luis=L.join(",");o.top=k(N[12]).some(x=>x.n==="Luis Virelli")&&k(N[13]).some(x=>x.n==="Luis Virelli");
	o.link=[N[7],N[8]].every(n=>k(n).some(x=>x.rk>=5&&x.rk<=6&&/link/.test(x.w)));o.same=JSON.stringify(k(N[5]))===JSON.stringify(k(N[5]));o.stored=!G.v169;
	o.ex=N.slice(0,9).map(n=>short22(n)+"→"+k(n).map(x=>short22(x.n)+"("+x.rk+")").join("/")).join("; ");return o;});
T(r.dealer&&r.pro,"3 a corner dealer knows his own hustler as his boss (her boss: the pronoun follows the person)");
T(r.top&&/^5,5,6,7,8$/.test(r.luis),"  only made men, capos, the consigliere and the underboss know Luis (v264): ranks "+r.luis);
T(r.link&&r.same&&r.stored,"  a commander knows one man of La Cattedrale; derived the same twice, nothing stored · "+r.ex.slice(0,300));
/* 4 */
r=await p.evaluate(()=>{const N=N169,o={},n=N[5];o.base=talk169(n);G.recruits[n].loy=90;o.loyal=talk169(n);G.recruits[n].loy=60;G.made[n]=1;o.oath=talk169(n);delete G.made[n];
	v169Fix().fam[n]=Math.floor(G.t)+100;o.fam=talk169(n);delete G.v169.fam[n];mem165(n,"f",5,"test");o.mem=talk169(n);G.v165.mem[n].f-=5;mem165(n,"s",5,"test");o.grudge=talk169(n);G.v165.mem[n].s-=5;return o;});
T(r.loyal<r.base&&Math.abs(r.oath-r.base*.4*.7)<.001&&Math.abs(r.fam-r.base*.5)<.001&&r.mem<r.base&&r.grudge>r.base,"4 who talks: base "+r.base.toFixed(2)+", loyal "+r.loyal.toFixed(2)+", oath (a made man: ×0.4 ×0.7) "+r.oath.toFixed(2)+", family paid "+r.fam.toFixed(2)+", favours "+r.mem.toFixed(2)+", grudges "+r.grudge.toFixed(2));
/* 5 */
r=await p.evaluate(()=>{const N=N169,o={};V169.talk.min=V169.talk.max=1;A169.length=0;const n=N[1];G.crewState[n]={st:"arrested",until:G.t+30};day169();const V=G.v169;
	o.q=Object.keys(V.q).filter(k=>k.startsWith(n+"|")).length;o.tr=V.tr.filter(t=>t.by===n).length;const t=V.tr[0],c=t&&caseOf(t.cid);
	o.case=!!c&&c.kind==="drug"&&c.ev.some(e=>e.id===t.ev&&new RegExp(t.n).test(e.txt))&&c.ppl.map(per).some(x=>x&&x.crew===n);o.known=V.tr.every(t=>knows169(n).some(x=>x.n===t.n));
	o.al=A169.filter(a=>a.title===n+" talked").length;o.post=(G.v166?G.v166.posts:[]).filter(x=>x.src==="v169"&&x.pf==="hush").length;day169();o.again=V.tr.filter(t=>t.by===n).length;reset169();return o;});
T(r.q===1&&r.tr>=1&&r.tr<=3&&r.case&&r.known,"5 an arrest: questioned once, "+r.tr+" name(s) he truly knows, each a side track with its evidence in a drug case and the man in custody");
T(r.al===1&&r.post>=1&&r.again===r.tr,"  an alert, a Hush post; the next day he is not questioned again");
/* 6 */
r=await p.evaluate(()=>{const N=N169,V=G.v169,n=N.find(x=>rk169(x)<=2&&!V.tr.some(t=>t.n===x||t.by===x)),before=V.tr.length;V169.talk.min=V169.talk.max=0;G.crewState[n]={st:"arrested",until:G.t+30};day169();reset169();return {same:V.tr.length===before,log:V.log.some(x=>x.t.includes(n)&&/said nothing/.test(x.t))};});
T(r.same&&r.log,"6 a man who keeps quiet opens no track (logged)");
/* 7 */
r=await p.evaluate(()=>{const V=G.v169,o={};const t=V.tr.find(x=>x.st==="open");o.n=t&&t.n;V169.arrest=1;V169.talk.min=V169.talk.max=1;month169();day169();reset169();
	o.st=t.st;o.cs=(G.crewState[t.n]||{}).st;o.branch=V.tr.filter(x=>x.by===t.n).length;o.nothing=V.log.some(x=>x.t.includes(t.n+" talked, but gave them nothing"));o.q=Object.keys(V.q).some(k=>k.startsWith(t.n+"|"));return o;});
T(r.st==="arrested"&&r.cs==="arrested"&&r.q&&(r.branch>=1||r.nothing),"7 on the 1st "+r.n+" is picked up on the word, questioned in turn: "+(r.nothing?"he knew only names they had":r.branch+" new branch(es)"));
/* 8 */
r=await p.evaluate(()=>{const N=N169,V=G.v169,o={},kk=knows169;A169.length=0;V.link=null;V.luis=null;V.tr=V.tr.filter(t=>t.n!=="Luis Virelli"&&t.n!==N[9]);V169.talk.min=V169.talk.max=1;
	[7,9,13].forEach(i=>{G.crewState[N[i]]={st:"idle",until:0};if(!G.crew.includes(N[i]))G.crew.push(N[i]);});G.sc24.cmd[N[7]]=["sla"];G.made[N[9]]=G.made[N[13]]=1;/* v264: a dispute of the month may have killed one of them */men169.k=null;
	knows169=n=>n===N[7]?[{n:N[9],rk:5,c:"Los Angeles",w:"the link between Bone 17 and La Cattedrale"}]:n===N[13]?[{n:"Luis Virelli",rk:9,c:"Los Angeles",w:"the man at the top"}]:kk(n);
	const tk=talk169;talk169=()=>1;/* v340: both men talk, whatever tie or mute says */ask169(N[7],Math.floor(G.t));ask169(N[13],Math.floor(G.t));talk169=tk;knows169=kk;o.link=!!V.link&&V.link.by===N[7]&&V.link.n===N[9];o.al1=A169.some(a=>a.title==="The police see the link");
	const L=V.tr.find(t=>t.n==="Luis Virelli");o.luis=!!V.luis&&!!L&&L.st==="paper";o.al2=A169.some(a=>/clean businessman/.test((a.lines||[]).join(" ")));
	V169.arrest=1;month169();reset169();o.free=crewStatus("Luis Virelli")==="idle"&&L.st==="paper";return o;});
T(r.link&&r.al1,"8 a Bone 17 commander names a made man: the police see the link (an alert)");
T(r.luis&&r.al2&&r.free,"  Luis named: a mark, \"a clean businessman on paper\", never picked up");
/* 9 answers */
r=await p.evaluate(()=>{const V=G.v169,o={};V.tr.forEach(t=>{if(t.st==="cold")t.st="open";});
	const op=x=>x.st==="open"||x.st==="arrested",t=V.tr.find(x=>op(x)&&x.rk<9&&x.by!==N169[13]&&!why169(x,"law"));const cash=clean()+G.dirty;answer169(t.id,"law");o.law=t.law===1&&Math.round(cash-(clean()+G.dirty))===cost169(t,"law");o.lawAgain=!!why169(t,"law");
	const t2=V.tr.find(x=>op(x)&&x.rk<9&&x.id!==t.id&&!why169(x,"buy")&&frac(G.seed,"wb169b",x.id,Math.floor(G.t))<.95);V169.ans.buy.base=5;answer169(t2.id,"buy");reset169();const c=caseOf(t2.cid),e=c&&c.ev.find(x=>x.id===t2.ev);
	o.dbg="talks "+Math.round(talk169(t2.by)*100)+" %";o.buy=t2.st==="recant"&&!!e&&e.st==="gone"&&V.fam[t2.by]>Math.floor(G.t);o.paid=talk169(t2.by)<.6;window.T169=t.id;return o;});
T(r.law&&r.lawAgain,"9 ⚖️ a lawyer for the named man: paid, and once a track");
T(r.buy&&r.paid,"  🤐 the talker's family paid: the track closes, its evidence is gone, he talks half as easily for a year ("+r.dbg+")");
/* the fall: the real buttons in Finances › Cases */
r=await p.evaluate(()=>{let t=G.v169.tr.find(x=>open169(x)&&x.rk<9&&!why169(x,"fall"));if(!t){t=G.v169.tr.find(x=>open169(x)&&x.rk<9&&crewStatus(x.by)!=="dead");t.rk=Math.max(t.rk,4);}window.T169=t.id;G.ui.c17=t.cid;manage("fin","Cases");const tb=[...document.querySelectorAll(".bar71 [data-b71]")].find(b=>/🕸️/.test(b.textContent));if(tb)tb.click();const w=document.querySelector(".wb169");return {bars:[...document.querySelectorAll(".bar71 [data-b71]")].map(b=>b.textContent.trim()).join("|"),w:!!w&&!!w.offsetParent,tab:!!tb,b:w?w.querySelectorAll("[data-wb169],[data-wf169]").length:0,by:t.by,n:t.n,rk:t.rk};});
T(r.w&&r.tab&&r.b>=4,"  Finances › Cases: the web is a tab of the case, "+r.b+" answer buttons "+(r.w&&r.tab?"":r.bars));
/* v264: four talkers and the strip: the page shows a name box each (v78), so his box first */
await p.evaluate(()=>{const b=document.querySelector(`.wb169 [data-wf169="${T169}"]`),w=b&&b.closest(".h71");if(!w)return;const i=[...w.parentElement.children].indexOf(w),x=document.querySelector(`.bx78 [data-b78="${i}"]`);if(x)x.click();});await p.waitForTimeout(200);
const fb=await p.$(`.wb169 [data-wf169="${await p.evaluate(()=>T169)}"]`);
if(fb)await fb.evaluate(e=>e.click());await p.waitForTimeout(300);
r=await p.evaluate(()=>{const P=document.querySelectorAll("#modal .wp169");return {n:P.length,t:P[0]?P[0].textContent:""};});
T(r.n>=1&&/willing \d+ % · believed \d+ %/.test(r.t),"  🙋 the picker: "+r.n+" men below him, each willing/believed: "+r.t.slice(0,90));
await p.evaluate(()=>{const t=G.v169.tr.find(x=>x.id===T169);const day=Math.floor(G.t),B=below169(t),ok=x=>frac(G.seed,"wb169w",t.id,x.n,day)<.95&&frac(G.seed,"wb169c",t.id,x.n,day)<.9;window.FB169=(B.find(ok)||B[0]).n;window.FBX=B.length+"/"+B.filter(ok).length;G.recruits[FB169].loy=100;G.made[FB169]=1;V169.ans.fall.cred=200;V169.ans.fall.base=100;});
const pk=await p.$(`#modal .wp169[data-wb169$="|${await p.evaluate(()=>FB169)}"]`);if(pk)await pk.click();await p.waitForTimeout(300);
await p.evaluate(()=>{const b=[...document.querySelectorAll("button")].find(x=>/DO IT/.test(x.textContent)&&x.offsetParent);if(b)b.click();});await p.waitForTimeout(400);
r=await p.evaluate(()=>{reset169();const t=G.v169.tr.find(x=>x.id===T169),d=F18().deals.find(x=>x.n===FB169&&x.for169===t.n);close169t();return {x:FBX+" "+FB169+" st:"+t.st+" "+G.v169.log.slice(-2).map(x=>x.t).join(" / "),st:t.st,fg:t.fg,deal:!!d&&d.st==="inside"&&d.case===t.cid,cs:(G.crewState[FB169]||{}).st};});
T(r.st==="fall"&&r.fg&&r.deal&&r.cs==="in prison","  the deal sheet, then "+r.fg+" takes the fall: the track closes, a v18 prison deal (his family paid monthly)"+(r.fg?"":" "+r.x));
r=await p.evaluate(()=>{const V=G.v169,o={};const F=()=>V.tr.find(x=>open169(x)&&x.rk<9&&!why169(x,"kill"));/* v264: fewer names each, so a new talker when nobody is left */if(!F()){V169.talk.min=V169.talk.max=1;men169.k=null;men169().filter(x=>x.rk<=4&&!held169(x.n)).forEach(x=>{if(!F())ask169(x.n,Math.floor(G.t));});reset169();}const t=F();if(!t)return {none:1};const who=t.by,n0=C17().cases.length;V169.ans.kill.ch=1;answer169(t.id,"kill");reset169();
	o.dead=crewStatus(who)==="dead"&&!G.crew.includes(who);o.tracks=V.tr.filter(x=>x.by===who).every(x=>!open169(x));o.murder=C17().cases.some(c=>c.kind==="murder"&&c.vict===who);o.who=who;return o;});
T(r.dead&&r.tracks&&r.murder,"  🗡️ silence the talker: "+r.who+" is dead, every track he opened dies, a murder file opens");
/* 10 the person's file */
r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t||300));close169t();pf40(N169[5]);await w(400);const s=document.querySelector("#modal .wo169");const o={strip:s?s.textContent:""};
	const btn=s&&s.querySelector("[data-wo169]");if(btn)btn.click();await w(200);const ob=document.querySelector("#modal #ob49");o.panel=ob?ob.textContent:"";o.tut=/THE WEB TO LUIS/.test(TUTOR["fin|Cases"]);close169t();
	pf40("Luis Virelli");await w(400);const s2=document.querySelector("#modal .wo169");o.luis=s2?s2.textContent:"";close169t();return o;});
T(/Lieutenant · knows \d+ of ours/.test(r.strip)&&/Truly knows/.test(r.panel)&&/talks under questioning: \d+ %/.test(r.panel),"10 the person's file: \""+r.strip.trim().slice(0,70)+"\", the 🕸️ panel");
T(/owner of the holdings, on paper/.test(r.luis)&&r.tut,"  Luis's file: the owner of the holdings on paper; the Cases ⓘ explains the web");
r=await p.evaluate(()=>{const V=G.v169;const op=x=>x.st==="open"||x.st==="arrested";if(!V.tr.some(op)){V169.talk.min=V169.talk.max=1;men169.k=null;men169().filter(x=>x.rk<=4&&!held169(x.n)).forEach(x=>{if(!V.tr.some(op))ask169(x.n,Math.floor(G.t));});reset169();}const t=V.tr.find(op);if(!t)return {none:1};t.d=Math.floor(G.t)-200;V169.arrest=0;month169();reset169();return {st:t.st};});
T(r.st==="cold","  a track with no pickup for 6 months goes cold ("+JSON.stringify(r)+")");
await p.evaluate(()=>{window.hide169=()=>[".pft166",".nl112"].forEach(sel=>document.querySelectorAll(sel).forEach(e=>{let x=e;while(x&&x!==document.body&&getComputedStyle(x).position!=="fixed")x=x.parentElement;if(x&&x!==document.body)x.style.display="none";}));});
await p.evaluate(()=>{const t=G.v169.tr.find(x=>x.by&&x.cid);G.ui.c17=t.cid;manage("fin","Cases");const tb=[...document.querySelectorAll(".bar71 [data-b71]")].find(b=>/🕸️/.test(b.textContent));if(tb)tb.click();hide169();});await p.waitForTimeout(300);
await p.screenshot({path:path.join(__dirname,'shots','v169_case_'+(process.env.H||1440)+'.png')});
await p.evaluate(async()=>{close169t();pf40(N169[5]);await new Promise(r=>setTimeout(r,400));const b=document.querySelector("#modal [data-wo169]");if(b)b.click();hide169();});await p.waitForTimeout(300);
await p.screenshot({path:path.join(__dirname,'shots','v169_file_'+(process.env.H||1440)+'.png')});
/* old save */
r=await p.evaluate(()=>{close169t();const s=JSON.parse(JSON.stringify(G));delete s.v169;localStorage.setItem("gg_test169",JSON.stringify(s));G=JSON.parse(localStorage.getItem("gg_test169"));try{upgrade(G);}catch(e){}let ok=1;try{day169();month169();}catch(e){ok=0;}localStorage.removeItem("gg_test169");return {ok,lazy:!!G.v169};});
T(r.ok,"  an old save without G.v169 runs days and a month ("+(r.lazy?"made on first use":"not made yet")+")");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(1500);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForTimeout(500);
T(merr.length===0,"  the map window opens without errors");
T(errs.length===0,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
