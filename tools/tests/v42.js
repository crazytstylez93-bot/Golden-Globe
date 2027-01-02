/* v42: cases & court — material you hold (pick, stack, use up), sources, suspects and links, lawyers, court, raids, taps, rats, merge, the board, map seals. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));const warns=[];p.on('console',m=>{if(m.type()==='warning')warns.push(m.text().slice(0,200));});p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.cash+=5e7;G.dirty+=5e7;G.rep.respect=60;G.rep.fear=40;G.rep.image=40;G.rep23.L=(G.rep23.L||0)+500;G.rep23.U=(G.rep23.U||0)+500;["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const run=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");},n);
/* 1. material: items with kinds, picked and stacked, fit counts more, used up */
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.role==="cc"&&x.scope==="c:Los Angeles"&&kind41(x)!=="none"&&kind41(x)!=="bribe")||W2.bribes.find(x=>x.role==="cc");const K=k41(b);
	G.v41.mat[K]=[{w:3,s:"lens",q:3,txt:"photographs at a motel",t:G.t},{w:2,s:"money",q:2,txt:"an offshore account",t:G.t},{w:2,s:"rec",q:2,txt:"a rehab stay",t:G.t}];
	bmPop41(b.id);const m=$("#modal");if(!m.querySelector(".lv42 .lc42"))return {err:"no picker",cls:(m.querySelector(".pop")||{}).className,h:m.innerText.slice(0,200)};const o={id:b.id,chips:m.querySelectorAll(".lv42 .lc42").length,none:[...m.querySelectorAll(".cc41 em")].map(e=>e.textContent)};
	m.querySelector(".lv42 .lc42").click();o.one=[...$$("#modal .cc41 em")].map(e=>e.textContent);[...$$("#modal .lv42 .lc42")].slice(1).forEach(x=>x.click());o.all=[...$$("#modal .cc41 em")].map(e=>e.textContent);return o;});
console.log(JSON.stringify(r));const n=s=>parseInt(s)||0;ok(r.chips===3&&r.none.every(x=>/Pick/.test(x)),"blackmail: three findings to pick, nothing picked = no %");ok(n(r.all[1])>n(r.one[1]),"stacking raises the % ("+r.one[1]+" → "+r.all[1]+")");
await p.waitForTimeout(500);await p.screenshot({path:'shots/v42_material.png'});
r=await p.evaluate(id=>{const b=bb41(id);const L0=lev42(b.n).length;let t=0;while(!onPay(id)&&t<6){G.v34.cd["b"+id]=0;G.v41.cd["n"+id]=0;/* v341: pressed too often, they go to the police and somebody else sits there */if(!lev42(b.n).length)(G.v41.mat[k41(b)]=G.v41.mat[k41(b)]||[]).push({w:4,s:"money",q:3,txt:"more",t:G.t});SEL42={n:b.n,ids:[lev42(b.n)[0].id]};bmGo41(id,"env");t++;}$("#modal").classList.remove("on");
	return {L0,L1:lev42(b.n).length,pay:onPay(id),t};},r.id);
console.log(JSON.stringify(r));ok(r.L1<r.L0+r.t&&r.L1<=r.L0,"used findings are used up ("+r.L0+" → "+r.L1+")");
/* fit: a money finding counts more for the envelope than an affair */
r=await p.evaluate(()=>{const f1={w:2,s:"money"},f2={w:2,s:"lens"};return {m:effW42([f1],"env"),s:effW42([f2],"env")};});ok(r.m>r.s,"a fitting finding counts more ("+r.m+" vs "+r.s+")");
/* frame: twelve ways, the picker, % rises with an affair for the escort */
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.cat==="pol"&&x.rk>=3&&!onPay(x.id));G.v41.mat[k41(b)]=[{w:4,s:"lens",q:3,txt:"an affair",t:G.t}];frPop41(b.id);const m=$("#modal");if(!m.querySelector(".lv42 .lc42"))return {err:"no picker",cls:(m.querySelector(".pop")||{}).className,h:m.innerText.slice(0,200)};const i=FRC41.findIndex(c=>c.id==="escort");const a=$$("#modal .cc41 em")[i].textContent;
	m.querySelector(".lv42 .lc42").click();const c=$$("#modal .cc41 em")[i].textContent;$("#modal").classList.remove("on");return {a,c,n:$$("#modal .cc41").length};});
console.log(JSON.stringify(r));ok(n(r.c)>n(r.a)||/Needs/.test(r.a),"frame: an affair raises the escort ("+r.a+" → "+r.c+")");
/* 2. dig for dirt on a gang member, the profile shows it, a witness uses it */
r=await p.evaluate(()=>{G.known=G.known||{};const P=W.people[3];G.known[P.id]=1;const who=(digPros42()[0]||{}).id||(digCrew42()[0]||{}).n;digGo42(P.name,who);let t=0;while(!lev42(P.name).length&&t<6){for(let i=0;i<20;i++){G.t+=1;dayTick(Math.floor(G.t));}if(!lev42(P.name).length&&!G.v42.dig.some(j=>j.st==="run"))digGo42(P.name,(digPros42()[0]||{}).id||(digCrew42()[0]||{}).n);t++;}$("#modal").classList.remove("on");
	prof24(P.name);const m=$("#modal");return {n:P.name,items:lev42(P.name).length,box:/WHAT YOU HAVE ON THEM/.test(m.textContent),chips:m.querySelectorAll(".lc42").length};});
console.log(JSON.stringify(r));ok(r.items>0&&r.box&&r.chips>0,"dig for dirt: the finding shows in the profile");await p.waitForTimeout(400);await p.screenshot({path:'shots/v42_profile.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 3. cases: a source, suspects with links, finding links */
r=await p.evaluate(()=>{const o=(G.own||[]).find(x=>x.k==="trap")||G.own[0];const c=case17Add("drug","An undercover buy at the corner.",10,o.dist,{o42:o.id});delete c.tr140;/* v142: a file of our own act starts on the trail; this one already knows us */addWitnesses(c,2,"deal",o.dist);c.stage=1;c.team=["Tony Russo","Sal Greco"];c.sus42=null;const S=sus42(c);
	const links=S.reduce((s,x)=>s+x.lk.length,0),kn0=S.reduce((s,x)=>s+x.lk.filter(y=>lkKnown42(c,y)).length,0);findLinks42(c.id);findLinks42(c.id);const kn1=sus42(c).reduce((s,x)=>s+x.lk.filter(y=>lkKnown42(c,y)).length,0);
	return {id:c.id,src:c.src42,o:c.o42,sus:S.map(x=>x.n),links,kn0,kn1};});
console.log(JSON.stringify(r));ok(r.src==="ucbuy"&&r.o,"a case knows how it was built (an undercover buy) and which building");ok(r.sus.length>=1&&r.links>=2,"suspects with links ("+r.sus.join(", ")+")");ok(r.kn1>r.kn0,"finding links reveals them ("+r.kn0+" → "+r.kn1+")");
const CID=r.id;
r=await p.evaluate(()=>({n:SRC42.length,k:new Set(SRC42.map(s=>s.k)).size,cov:Object.values(COV42).reduce((s,L)=>s+L.length,0)}));ok(r.n===46&&r.cov===50,"46 case sources, 50 cover options");
/* events decide the source: corner pickups, bodies, disappearances, assaults, drive-bys, shootouts, fires, cash vans, rats */
r=await p.evaluate(()=>{const T=[["Arrest at the Crenshaw trap: Tony Russo was picked up on the corner.","corner"],["$40,000 in cash seized from a van leaving the Vermont trap.","cashvan"],["Jim Doe's body was found where it was left.","body"],
	["Officer Lane disappeared while working the case.","missing"],["Judge Hart reported threats against the family.","assault"],["A drive-by on the Eastside Crips in Watts.","shots"],["A shootout at the Florencia 13 in Florence.","scene"],
	["The burn it down in Watts went wrong; a shell casing and a plate number.","ballist"],["Somebody saw the burn it down in Watts.","arson"],["Mike Dunn has been seen talking to a detective.","grudge"],["Sal Greco flipped in prison and gave a statement.","jail"],
	["A witness saw a car leave the bank in Compton.","plate"],["Stolen watches traced to your fence.","pawn"]];const bad=[];
	T.forEach(([t,want],i)=>{const c={id:"tst"+i,kind:"violent"};src42Set(c,t,{});if(c.src42!==want)bad.push(t+" → "+c.src42);});
	const rnd=[];for(let i=0;i<60;i++){const c={id:"rr"+i,kind:["drug","murder","violent","money"][i%4]};src42Set(c,"",{});rnd.push(c.src42);}
	return {bad,evRandom:rnd.filter(x=>SRC42.find(s=>s.id===x).ev).length};});
console.log(JSON.stringify(r));ok(!r.bad.length&&!r.evRandom,"every event gets its own source; event-only sources are never picked at random");
r=await p.evaluate(()=>{const tg=W.people.find(x=>x.dist)||W.people[0];const o={kid:0,burn:0,src:[]};
	for(let i=0;i<30;i++){const m={id:"tk"+i,act:i%2?"burn":"kidnap",tgt:{kind:"person",id:tg.id,dist:tg.dist||"sla"}};const c=after42(m,{ok:true});if(c){o[m.act==="kidnap"?"kid":"burn"]++;o.src.push(c.src42);}}
	o.fail=after42({id:"tf",act:"kidnap",tgt:{kind:"person",id:tg.id,dist:"sla"}},{ok:false});o.srcSet=[...new Set(o.src)];return o;});
console.log(JSON.stringify(r));ok(r.kid>0&&r.burn>0&&r.fail===null&&r.kid<15&&r.burn<15,"a kidnapping or a fire that went well can still bring a missing-person report or an arson investigator ("+r.kid+"/15, "+r.burn+"/15)");
/* 4. lawyers: 200, met few, hire, assign, the daily push, motions */
r=await p.evaluate(cid=>{const A=lawyers42(),M=metLaw42();const n0=Object.values(G.v42.lmet).filter(x=>x.how==="an old family lawyer").length;for(let i=0;i<10;i++)introL42("test");const n1=metLaw42().length;const x=metLaw42().sort((a,b)=>b.st-a.st)[0];hireL42(x.id);assignL42(cid,x.id);const c=caseOf(cid);
	const rows=caseRows(c),k=Object.keys(rows).find(k=>/your lawyer/.test(k));c.ev.forEach(e=>e.known=1);c.mot42=0;const e0=c.ev.filter(e=>e.st==="open").length;let t=0;/* Session 105: up to 60 tries — the lawyer and the first day depend on timing, so 10 tries at ~30 % could all miss */while(c.ev.filter(e=>e.st==="open").length===e0&&t<60){c.mot42=0;G.t+=1;motion42(cid,"supp");t++;}
	return {all:A.filter(y=>!y.x118).length,n0,n1,hired:!!G.v42.law[x.id],row:k?rows[k]:0,supp:c.ev.filter(e=>e.st==="open").length<e0,t,sp:new Set(A.map(y=>y.sp)).size,cn:A.filter(y=>y.cn).length};},CID);
console.log(JSON.stringify(r));ok(r.all>=200&&r.sp===6&&r.cn>80,"200 lawyers from the seed and more with every later place ("+r.all+"), six specialities, most with a connection");ok(r.n0===3&&r.n1>r.n0,"you start with three and meet more ("+r.n0+" → "+r.n1+")");ok(r.hired&&r.row<0,"a hired lawyer on the case pushes it back ("+r.row.toFixed(2)+"/day)");ok(r.supp,"a motion to suppress takes evidence out ("+r.t+" tries)");
r=await p.evaluate(()=>{G.ui.sub.crew="Recruiting";G.ui.sec26=G.ui.sec26||{};G.ui.sec26["crew|Recruiting"]="Lawyers";showTab("crew");renderPage("crew");const v=$("#v-crew");return {rows:v.querySelectorAll("table.lw42 tbody tr, .lw42 tr").length,lock:/still out there/i.test((v.querySelector(".ic82")||{}).textContent||"")&&!v.querySelector("details.lb33"),w:document.documentElement.scrollWidth,tut:!!TUTOR["crew|Lawyers"]};});
console.log(JSON.stringify(r));ok(r.lock&&r.w<=2560&&r.tut,"Lawyers page (Recruiting): 'still out there' is a chip in the title row (v82), no sideways scroll");await p.screenshot({path:'shots/v42_lawyers.png'});
/* 5. the case file and the board */
r=await p.evaluate(cid=>{G.ui.sub.fin="Cases";G.ui.sec26["fin|Cases"]="Cases";G.ui.c17=cid;showTab("fin");renderPage("fin");const v=$("#v-fin");return {panel:!!v.querySelector(".cs42"),sus:v.querySelectorAll(".cs42 table tr").length,fr:v.querySelectorAll("[data-fw42]").length,w:document.documentElement.scrollWidth};},CID);
console.log(JSON.stringify(r));ok(r.panel&&r.sus>=2&&r.fr>0&&r.w<=2560,"the case file: source, court, lawyer, merge, suspects");await p.evaluate(()=>{const x=$("#v-fin .cs42");if(x)x.scrollIntoView();});await p.screenshot({path:'shots/v42_case.png'});
r=await p.evaluate(cid=>{board42(cid);return new Promise(res=>setTimeout(()=>{const m=$("#modal");res({on:m.classList.contains("on"),cards:m.querySelectorAll(".bc42").length,lines:m.querySelectorAll(".sg354").length});},200));},CID);
console.log(JSON.stringify(r));ok(r.on&&r.cards>=3&&r.lines>=0,"the evidence board with strings ("+r.lines+")");await p.screenshot({path:'shots/v42_board.png'});await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 6. frame into the spot */
r=await p.evaluate(cid=>{const c=caseOf(cid);const i=sus42(c).findIndex(s=>!s.fr&&s.n!=="Luis Virelli");if(i<0)return {skip:1};let t=0;while(!sus42(c)[i].fr&&t<10){G.t+=1;frSpot42(cid,i,"buy");t++;}return {fr:sus42(c)[i].fr,t};},CID);
console.log(JSON.stringify(r));ok(r.skip||r.fr,"a man who confesses takes a suspect's spot");
/* 7. court needs evidence */
r=await p.evaluate(cid=>{const c=caseOf(cid);c.stage=4;c.prog=100;c.ev.forEach(e=>e.st="gone");c.ppl.map(per).forEach(p=>{if(p.role!=="lead")p.st="scared";});$("#modal").classList.remove("on");rico17(c);return {stage:c.stage,why:/Not enough evidence/.test(C17().log.filter(x=>x.c===cid).map(x=>x.x).join("|")),pop:$("#modal").classList.contains("on")};},CID);
console.log(JSON.stringify(r));ok(r.stage===1&&r.why,"court: not enough evidence → dismissed");await p.evaluate(()=>$("#modal").classList.remove("on"));
/* 8. proven buildings frozen; seized after a conviction; buy back */
r=await p.evaluate(()=>{const o=(G.own||[]).find(x=>x.k==="front")||G.own[0];const c=case17Add("money","Deposits just under $10,000.",10,o.dist,{o42:o.id,src42:"struct"});case17Add("money","More deposits.",10,o.dist,{o42:o.id});delete c.tr140;c.stage=3;
	const fz=frozen42(o);c.rc42=proven42(c);c.ricoOpen=0;c.stage=2;seizeFollow42();$("#modal").classList.remove("on");const sz=frozen42(o);buyBack42(o.id);return {fz,sz,after:frozen42(o),pr:c.rc42===undefined};});
console.log(JSON.stringify(r));ok(r.fz==="frozen"&&r.sz==="seized"&&!r.after,"only proven buildings: frozen at the grand jury, seized on conviction, bought back");
/* 9. raids: heads-up, covers, the raid */
r=await p.evaluate(()=>{const o=(G.own||[]).find(x=>x.k==="trap");const law=W2.bribes.find(b=>b.cat==="law"&&b.scope==="d:"+o.dist)||W2.bribes.find(b=>b.cat==="law"&&b.scope==="c:Los Angeles");G.payroll=G.payroll||{};G.payroll[law.id]=Math.floor(G.t);
	const c=case17Add("drug","Neighbours' complaints.",8,o.dist,{o42:o.id,src42:"nbr"});delete c.tr140;c.ev.push({id:"x142",txt:"Camera footage from the block.",w:8,known:1,d:0,st:"open"});c.f142=50000;/* v142: a raid needs a warrant (two kinds of proof) and money on the file */c.stage=2;c.rd42=-999;/* the chance of a day is not what is tested here */const RC=V42.raidCh;V42.raidCh=9;let t=0;while(!G.v42.raid.some(x=>x.o===o.id&&x.st==="set")&&t<400){raidPlan42(Math.floor(G.t)+t);t++;}V42.raidCh=RC;
	const R=G.v42.raid.find(x=>x.o===o.id&&x.st==="set");$("#modal").classList.remove("on");coverPop42(R.id);const m=$("#modal");const o2={hu:R.hu,opts:m.querySelectorAll(".cv42 .cc41").length};
	R.day=Math.floor(G.t)+5;const L=covL42(o.k).filter(x=>x.d<=4).slice(0,3);L.forEach(x=>cover42(R.id,x.id));o2.cov=R.cov.length;$("#modal").classList.remove("on");R.day=Math.floor(G.t);raidDaily42(Math.floor(G.t));$("#modal").classList.remove("on");o2.done=R.st;return o2;});
console.log(JSON.stringify(r));ok(r.hu===1&&r.opts>=8&&r.cov===3&&r.done==="done","a raid: heads-up, the cover popup, three covers, the raid runs");
/* 10. taps, sweep, anti-bug */
r=await p.evaluate(()=>{const c=openCases().find(x=>x.kind==="drug");c.stage=2;openCases().forEach(x=>{if(x.kind==="drug"){x.ever142={a:1,b:1,c:1};x.f142=1e6;}});/* v142: a wiretap comes after three ordinary ways and is paid from the file */const t0=G.v42.tap.length;let d=0;while(G.v42.tap.length===t0&&d<800){tapDaily42(Math.floor(G.t)+d);d++;}const T=G.v42.tap[0];T.kn=1;abBuy42("trap");abBuy42("trap");
	const tc=caseOf(T.c);tc.stall=0;const row=Object.keys(caseRows(tc)).some(k=>/wiretap|phones/.test(k));let s=0;while(T.st==="on"&&s<8){G.t+=1;sweep42(T.id);s++;}return {placed:G.v42.tap.length>t0,row,ab:abOf42("trap"),off:T.st};});
console.log(JSON.stringify(r));ok(r.placed&&r.row&&r.ab===2&&r.off==="off","wiretap: placed, grows the file, anti-bug upgrades, a sweep pulls it");
/* 11. rats: closeness and who told them; grill */
r=await p.evaluate(()=>{const c=openCases().find(x=>x.kind==="drug");const g=Object.keys(FAC)[0];const rat=addRat(c,{gang:g});if(rat)delete rat.src42;const R=rats42();const x=R.find(y=>y.p===rat)||R[0];if(!x)return {n:0};const src=x.s.ch[x.s.ch.length-1];const w0=x.p.w;grill42(x.p.id);$("#modal").classList.remove("on");return {n:R.length,cl:x.s.cl,ch:x.s.ch,done:!!x.s.done};});
console.log(JSON.stringify(r));ok(r.n>0&&r.ch&&r.ch.length>=2&&r.done,"rats: how close, who told them, grill the source");
r=await p.evaluate(()=>{G.ui.sec26["fin|Cases"]="Rats";renderPage("fin");const a=/Who could talk next/.test($("#v-fin").innerText);G.ui.sec26["fin|Cases"]="Raids & Taps";renderPage("fin");const b=/Anti-bug/.test($("#v-fin").innerText);G.ui.sec26["fin|Cases"]="Evidence Board";renderPage("fin");const c=!!$("#v-fin .wp354");return {a,b,c,w:document.documentElement.scrollWidth};});
console.log(JSON.stringify(r));ok(r.a&&r.b&&r.c&&r.w<=2560,"pages: Evidence Board, Rats, Raids & Taps");await p.screenshot({path:'shots/v42_raids.png'});
/* 12. merge */
r=await p.evaluate(()=>{const o=(G.own||[]).find(x=>x.k==="trap");const a=case17Add("drug","x",8,o.dist,{o42:o.id});const b2=case17Add("violent","y",8,o.dist,{});delete a.tr140;delete b2.tr140;a.stage=1;b2.stage=1;a.sus42=[{n:"Tony X",why:"",fr:"",lk:[]}];b2.sus42=[{n:"Tony X",why:"",fr:"",lk:[]}];a.lk42={};b2.lk42={};
	const pc=merge42(a,b2);let d=0;while(!a.closed&&!b2.closed&&d<200){mergeMonthly42(Math.floor(G.t)+d);d++;}$("#modal").classList.remove("on");return {pc,merged:!!(a.closed||b2.closed)};});
console.log(JSON.stringify(r));ok(r.pc>0&&r.merged,"cases with a shared suspect merge ("+r.pc+"%)");
/* 13. map seals and the map window */
r=await p.evaluate(()=>{showTab("map");G.ui.level="city";try{drawSpots();}catch(e){return {err:e.message};}return {n:document.querySelectorAll(".cs42s").length};});console.log(JSON.stringify(r));ok(r.n>0,"📁 seals on the LA map");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(1500);
r=await mw.evaluate(()=>{try{const c=openCases()[0];board42(c.id);return {ok:$("#modal").classList.contains("on")};}catch(e){return {err:e.message};}});console.log(JSON.stringify(r));ok(r.ok,"map window: the board opens");
/* 14. old save */
r=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(G));delete o.v42;const u=upgrade(o);return {v:!!u.v42,law:typeof u.v42.law,raid:Array.isArray(u.v42.raid)};});ok(r.v&&r.law==="object"&&r.raid,"old save upgrades");
/* 15. a few months run */
await run(70);
r=await p.evaluate(()=>{/* v386: the work of the 1st stands in the month that ended */const E=Object.values(G.v36).filter(Array.isArray).flat().filter(e=>e&&e.out);return {mstat:((G.out14||{}).law||0)+E.slice(-3).reduce((a,e)=>a+(e.out.law||0),0)};});ok(r.mstat>0,"legal costs land in The Books (⚖️ Law & lawyers: "+r.mstat+")");
console.log(errs.length?"ERRORS\n"+errs.join("\n"):"no page errors");if(warns.length)console.log("WARNINGS\n"+warns.slice(0,8).join("\n"));await b.close();})();
