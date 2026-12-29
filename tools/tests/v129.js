// v129: my rule first (golden rule 26) — no need blocks a seat or a rung; Lieutenants, Commanders and Capos in one layout with
// v162: the cabinets' new seats (g162) are counted by v162.js, not here.
// gold / green / dashed cards three a row; the late pages of names abroad; about fifteen kinds of national office in every country;
// the tie of a duplicate name.
// Run: node v129.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v129 /.test(m.text()))errs.push(m.text());});
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const shot=async n=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});await p.screenshot({path:path.join(__dirname,'shots','v129_'+n+'.png')});}catch(e){}};
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V129!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const x=document.querySelector('#rc112');if(x)x.remove();const f=document.querySelector("#fx112");if(f)f.innerHTML="";const pp=$("#paper");if(pp)pp.classList.remove("on");});
await shut();let r;

console.log("names abroad and the national seats");
r=await p.evaluate(()=>{const o={};const P=Object.keys(LATE129);o.pages=P.length;const all=[];P.forEach(k=>LATE129[k].l.forEach(s=>all.push(s)));Object.values(LX129).forEach(L=>L.forEach(s=>all.push(s)));o.sur=all.length;o.dupSur=all.length-new Set(all).size;const S=new Set(all);
	o.small=P.filter(k=>LATE129[k].l.length<30||LATE129[k].m.length<16||LATE129[k].f.length<16);
	const last=n=>{const w=String(n).split(" ");for(let i=1;i<w.length;i++){const t=w.slice(i).join(" ");if(S.has(t))return t;}return "";};
	const X=W2.bribes.filter(b=>b.x129),old=W2.bribes.filter(b=>!b.x129);o.x=X.length;o.ctry=new Set(X.map(b=>b.scope)).size;const ZS=new Set();if(typeof Z146!=="undefined")Z146.forEach(z=>z.l.forEach(l=>ZS.add(l)));/* v146: a country that has only late cities names its seats from its city's own surnames */o.late=X.filter(b=>last(b.n)||ZS.has(String(b.n).split(" ").slice(-1)[0])).length;o.oldLate=old.filter(b=>last(b.n)).map(b=>b.n).slice(0,5);
	const per={};W2.bribes.filter(b=>/^y:/.test(b.scope)&&!b.g162).forEach(b=>{(per[b.scope]=per[b.scope]||[]).push(b.role);});o.kinds=Math.min(...Object.values(per).map(L=>new Set(L).size));o.seats=Math.min(...Object.values(per).map(L=>L.length));o.nCtry=Object.keys(per).length;
	const nm=W2.bribes.map(b=>b.n),cnt=new Map();nm.forEach(n=>cnt.set(n,(cnt.get(n)||0)+1));o.dup=X.filter(b=>cnt.get(b.n)>1).length;o.ids=X.every(b=>/^p90_y_[a-z_]+x129_[a-z]+_\d$/.test(b.id));o.price=X.every(b=>b.p>0&&b.rk>=3);
	o.g=X.every(b=>gender53(b.n)===LG129.get(b.n));
	/* nobody outside the late pages carries a late surname */
	const others=[];try{CONTACTS.forEach(c=>others.push(c[0]));PRE25.forEach(x=>others.push(x.n));W.people.forEach(x=>others.push(x.name));allPros41().forEach(x=>others.push(x.n));sp46().forEach(x=>others.push(x.n));lawyers42().forEach(x=>others.push(x.n));cities90().forEach((C,c)=>{locals91(c).forEach(L=>others.push(L.n));wf118(c).forEach(L=>others.push(L.n));});}catch(e){o.e=e.message;}
	o.othersLate=others.filter(last).slice(0,5);o.others=others.length;
	const F=fill128(),ab=F.stay.filter(s=>(cities90().get(s.city)||{}).ctry!==USA23);o.ab=ab.length;o.ini=ab.filter(s=>/ [A-Z]{1,2}\. /.test(s.n)).length;o.abLate=ab.filter(s=>last(s.n)).length;o.abG=ab.every(s=>gender53(s.n)===s.g);
	const R=reg118();const b0=X[0],row=R.ix.get(b0.n);o.ages=X.every(b=>{const a=age44(b.n);return a>=44&&a<=66;});o.row=!!row&&row.src==="off";o.bg=(()=>{try{return String(bg76(b0.n)).split(/(?<=[.!?])\s+/).filter(Boolean).length;}catch(e){return e.message;}})();o.age=(()=>{try{return age44(b0.n);}catch(e){return 0;}})();
	const t=ties118(b0.n);o.ties=t.length;o.two=t.every(x=>ties118(x.x).some(y=>y.x===b0.n));o.b0=b0.t+" "+b0.n+" ("+b0.place+")";
	o.need=bribeNeed(b0).length>0;o.eng=CTR128.length;o.known=(()=>{SV129=null;G.crew.push("Zed Q. Tester");const a=known129("Zed Q. Tester");SV129=null;G.crew.pop();const b=known129("Zed Q. Tester");SV129=null;return a&&!b;})();
	return o;});
T(r.pages===15&&r.sur>=800&&r.dupSur===0&&!r.small.length,r.pages+" late pages with "+r.sur+" surnames, none twice"+(r.small.length?" — small: "+r.small:""));
T(r.x===r.nCtry*12&&r.ctry===r.nCtry&&r.ids&&r.price,r.x+" new national seats: twelve in each of "+r.nCtry+" countries, each with an id of its own");
T(r.kinds>=15&&r.seats===17,"every country holds "+r.seats+" national seats in "+r.kinds+" kinds of office");
T(r.late===r.x&&!r.oldLate.length&&!r.othersLate.length,"every new seat carries a late surname and nobody else does ("+r.others+" people checked)"+(r.oldLate.concat(r.othersLate).length?": "+r.oldLate.concat(r.othersLate):""));
T(r.dup===0&&r.g&&r.ages,"no new official shares a name; each reads as the gender the page gave and is 44–65");
T(r.ab>=400&&r.ini===0&&r.abG,r.ab+" job-seekers abroad, none with a middle initial ("+r.abLate+" from the late pages), genders right");
T(r.row&&r.bg===6&&r.age>=44&&r.age<=66&&r.ties>=1&&r.two&&r.need,"a new official is a person: "+r.b0+" — six sentences, an age, "+r.ties+" tie(s) seen from both sides, payroll needs"+(r.row&&r.bg===6&&r.age>=44&&r.age<=66&&r.ties>=1&&r.two&&r.need?"":" "+JSON.stringify([r.row,r.bg,r.age,r.ties,r.two,r.need])));
T(r.eng===15&&r.known,"the engine cycles fifteen national offices for a first new country; a name the save knows is kept");
r=await p.evaluate(()=>{const snap=()=>JSON.stringify([W2.bribes.map(b=>b.id+b.n),fill128().stay.map(x=>x.id+x.n+x.unit+x.tag+x.age)]);const a=snap();F128=null;allPros41().x128=0;sp46().x128=0;lawyers42().x128=0;RG118=null;const b2=snap();genBribes();const c=snap();return [a===b2,a===c];});
T(r[0]&&r[1],"a fresh fill and fresh seats give the same names");

console.log("the tie of a duplicate name");
r=await p.evaluate(()=>{const R=reg118(),cnt=new Map();R.rows.forEach(x=>cnt.set(x.n,(cnt.get(x.n)||0)+1));const dups=[...cnt].filter(([n,c])=>c>1).map(([n])=>n);let one=0,chk=0;const badL=[];
	const test=n=>{const me=R.ix.get(n);if(!me||me.minor||me.dead)return;chk++;ties118(n).forEach(t=>{if(!ties118(t.x).some(y=>y.x===n)){one++;if(badL.length<5)badL.push(n+" → "+t.x);}});};
	dups.forEach(test);R.rows.forEach(x=>{if(hstr(x.n)%11===0&&R.ix.get(x.n)===x)test(x.n);});
	/* a made-up twin: a hand-written recruit's name on a second, seeded row */
	const pre=R.rows.find(x=>x.src==="pre"&&R.ix.get(x.n)===x);return {dups:dups.length,one,chk,badL,dp:typeof dup129==="function"&&pre?dup129(R,pre.n)===false:false};});
T(r.one===0,"every tie is seen from both sides: "+r.chk+" people checked, "+r.dups+" names carried by two entries"+(r.one?" — "+r.badL.join("; "):""));
T(r.dp,"a hand-written recruit with no twin keeps his place in his group");

console.log("my rule first: no need blocks a seat or a rung");
r=await p.evaluate(async()=>{const o={};storyShow=function(){};popup=function(){};pause();G.cash=9e6;G.dirty=9e6;const W=ms=>new Promise(r=>setTimeout(r,ms));const _s98=seat98;seat98=function(S){window.S129=S;return _s98.apply(this,arguments);};
	const N=["Aldo Uno","Bruno Due","Carlo Tre","Dino Quattro","Enzo Cinque","Franco Sei","Gino Sette","Italo Otto","Lino Nove","Mario Dieci","Nino Undici","Otto Dodici","Pino Tredici","Rino Quattordici"];
	N.forEach(n=>{G.crew.push(n);G.trust[n]=90;G.crewState[n]={st:"idle",until:0};G.v40.lv[n]=2;});o.lv=lv40(N[0]);
	/* 1. the promotion window */
	promoPop50(N[0]);await W(350);let P=document.querySelector("#modal .pop.pr50");o.pop=!!P;const bs=[...P.querySelectorAll("[data-pm122]")];o.notYet=bs.some(x=>/NOT YET/.test(x.textContent));o.word=bs.filter(x=>/BY MY WORD/.test(x.textContent)).length;o.locks=P.querySelectorAll(".hb107,[data-how107]").length;
	const b3=bs.find(x=>x.dataset.pm122==="b|3");o.b3=b3?b3.textContent.trim():"";const r0=rung50(N[0],"b");if(b3)b3.click();await W(350);o.rung=[r0,rung50(N[0],"b")];o.wordRec=!!(G.v129&&G.v129.word[N[0]]);o.isLt=ltNames129().has(N[0]);
	$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;
	/* 2. a capo who is not a made man: sworn in at the seat, no ceremony */
	const m0=clean()+G.dirty;o.made0=!!G.made[N[1]];capoPick122("California");await W(350);o.picker=!!document.querySelector("#modal .pop");try{window.S129.put(N[1]);}catch(e){o.putErr=e.message;}await W(200);
	o.capo=capos43c().some(s=>s.n===N[1]&&s.c==="California");o.made1=!!G.made[N[1]];o.free=clean()+G.dirty===m0;$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;
	/* 3. the High Command from the Wall */
	drop26(N[2],"h|Underboss");o.hc=G.hc.Underboss===N[2]&&!!G.made[N[2]];
	/* 4. a man at a building crew is called up: he leaves the post */
	const S=SPECS.filter(s=>s.k==="trap")[0];quiet13(()=>buyBuilding(S.id,"sla"));const t=G.own[G.own.length-1];t.ready=0;const role=Object.keys(CREWT[t.k].slots||CREWT[t.k].r||{})[0]||"guard";
	G.staff[t.id]=[N[3]];G.staffRole=G.staffRole||{};G.staffRole[t.id+"|"+N[3]]=role;G.crewState[N[3]]={st:"at trap house",until:1e9};
	G.stash.coke=50;quiet13(()=>{newCrew25("sla",{hustler:N[4],house:t.id,prod:"coke",pur:0,tier:0,arm:0,veh:""});});o.crews=G.sc24.crews.length;
	quiet13(()=>ACT129.lt(N[3],t.id));o.pulled=!(G.staff[t.id]||[]).includes(N[3])&&ltOf37(t)===N[3];
	/* 5. the world still decides: a man in hospital cannot come */
	G.crewState[N[5]]={st:"in hospital",until:G.t+30};let said="";const _t=toast;toast=function(x){said=String(x);};ACT129.lt(N[5],"");toast=_t;o.away=!ltNames129().has(N[5])&&/away \(in hospital\)/.test(said);o.said=said;
	/* 6. the appoint window */
	G.crewState[N[6]]={st:"idle",until:0};appoint24(N[6]);await W(300);P=document.querySelector("#modal .pop");o.apLock=P?P.querySelectorAll(".pill.lock").length:-1;o.apWord=P?[...P.querySelectorAll("[data-ap24]")].filter(x=>/BY MY WORD/.test(x.textContent)).length:0;
	const hb=P&&[...P.querySelectorAll('[data-ap24^="hc|"]')].find(x=>/BY MY WORD/.test(x.textContent));const seat=hb&&hb.dataset.ap24.split("|")[1];if(hb)hb.click();await W(300);o.apHc=!!seat&&G.hc[seat]===N[6]&&!!G.made[N[6]];$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;
	/* 7. the Family Firewall */
	const kid=Object.keys(G.fam22.p).find(n=>!adult22(G.fam22.p[n]));said="";toast=function(x){said=String(x);};o.kid=kid?word129(kid,"made")===false&&!G.made[kid]&&!G.crew.includes(kid)&&/Firewall/.test(said):"no child";toast=_t;
	/* 8. a jump of two rungs by word, and a ready man is not marked */
	G.v40.lv[N[7]]=5;G.trust[N[7]]=100;const X=rungNeed122(N[7],"b",3);o.rd=X.rd129&&X.ok;quiet13(()=>ACT50.promote(N[7],"b",3));o.noMark=ltNames129().has(N[7])&&!(G.v129.word[N[7]]);
	o.tut=!!TUTOR["main|My rule first"]&&/BY MY WORD/.test(TUTOR["crew|Lieutenants"]+TUTOR["crew|Commanders"]+TUTOR["crew|Capos"]);o.log=G.v129.log.length;window.N129=N;return o;});
T(r.pop&&!r.notYet&&r.word>=3&&r.locks===0,"the promotion window: no NOT YET, "+r.word+" rungs carry 👑 BY MY WORD, no lock");
T(r.b3==="👑 BY MY WORD"&&r.rung[1]===3&&r.rung[0]<3&&r.wordRec&&r.isLt,"a ★ "+r.lv+" man is made lieutenant by word: rung "+r.rung[0]+" → "+r.rung[1]+", and it is noted");
T(r.picker&&!r.made0&&r.capo&&r.made1&&r.free,"a man who is not made takes the capo seat: sworn in at the seat, no ceremony fee"+(r.putErr?" — "+r.putErr:""));
T(r.hc,"the Wall seats a man who is not made on the High Command");
T(r.pulled,"a man on a building crew is called up: he leaves the post and leads the set");
T(r.away,"the world still decides — "+r.said);
T(r.apLock===0&&r.apWord>=3&&r.apHc,"the appoint window has no 🔒: "+r.apWord+" seats carry 👑 BY MY WORD, and one click seats him on the High Command");
T(r.kid===true||r.kid==="no child","a child stays out of it"+(r.kid==="no child"?" (no child in this family)":""));
T(r.rd&&r.noMark,"a ready man is promoted as before, with no mark");T(r.tut&&r.log>=3,"the tutorials say it, and the log keeps "+r.log+" words of the Don");
await shut();

console.log("the three rank pages");
/* a crew like a running game's: ready, ready and ambitious, not ready */
r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};const N=window.N129;
	const P=[];for(let i=0;i<60&&P.length<10;i++){const n="Ugo Test"+i;P.push(n);}P.forEach((n,i)=>{G.crew.push(n);G.crewState[n]={st:"idle",until:0};G.trust[n]=i%3===2?30:95;G.v40.lv[n]=i%3===2?2:4;});window.P129=P;
	manage("crew","Lieutenants");await W(700);const v=document.querySelector("#v-crew");o.sec=G.ui.sec26["crew|Bone 17"];o.hh=[...v.querySelectorAll(".hh122")].map(h=>h.textContent.trim().replace(/\s+/g," ").slice(0,34));
	const C=[...v.querySelectorAll(".cn129.cut122 .kc129")].filter(c=>c.style.display!=="none");o.n=C.length;o.cls=C.map(c=>c.dataset.kc129).join("");
	const tops=C.slice(0,6).map(c=>Math.round(c.getBoundingClientRect().top));o.row3=C.length>=4&&tops[0]===tops[1]&&tops[1]===tops[2]&&tops[3]>tops[0]+20;
	const chk=C.every(c=>{const n=c.querySelector("[data-p24]").dataset.p24,X=rungNeed122(n,"b",3),rd=X.rd129&&!away129(n),k=rd&&amb50(n)>=3?"gd":rd?"g":"n";return c.dataset.kc129===k;});o.chk=chk;
	const cs=c=>getComputedStyle(c),gd=C.find(c=>c.dataset.kc129==="gd"),g=C.find(c=>c.dataset.kc129==="g"),n=C.find(c=>c.dataset.kc129==="n")||v.querySelector('.cn129.cut122 .kc129[data-kc129="n"]');/* a low window shows two rows: the first card that is not ready may stand on the next page */
	o.col=[gd&&cs(gd).borderTopColor,g&&cs(g).borderTopColor,n&&cs(n).borderTopStyle];o.btn=[g&&g.querySelector("[data-mk129]").textContent.trim(),n&&n.querySelector("[data-mk129]").textContent.trim()];
	o.legend=!!v.querySelector(".lg129");o.over=over71(v);o.small=[...v.querySelectorAll(".kc129 small,.kc129 .bad")].filter(e=>e.offsetParent&&parseFloat(getComputedStyle(e).fontSize)*(+getComputedStyle(v.querySelector(".gz122")).zoom||1)<12).length;
	o.gold=C.filter(c=>c.dataset.kc129==="gd").length;return o;});
T(r.sec==="Lieutenants"&&r.hh.length===3&&/THE LIEUTENANTS/.test(r.hh[0])&&/WHO CAN BE MADE A LIEUTENANT/.test(r.hh[1])&&/SETS THAT NEED/.test(r.hh[2]),"Lieutenants: the three parts — "+r.hh.join(" · "));
T(r.row3&&r.n>=6,"the candidates stand three a row ("+r.n+" on the view)");T(r.chk&&/^(gd)*g*n*$/.test(r.cls.replace(/gd/g,"G").replace(/G/g,"gd"))&&r.legend,"gold first, then green, then not ready, each coloured by its needs: "+r.cls);
T(r.col[0]==="rgb(230, 201, 138)"||r.gold===0,"a gold card has a gold edge ("+r.gold+" on the view)");T(r.col[1]==="rgb(111, 174, 85)"&&r.col[2]==="dashed","a green card has a green edge, a card that is not ready a dashed one");
T(/MAKE LIEUTENANT/.test(r.btn[0]||"")&&r.btn[1]==="👑 BY MY WORD","a ready card says MAKE LIEUTENANT, the other 👑 BY MY WORD");T(r.over<=2&&r.small===0,"one view, no small print (over "+r.over+")");
await p.mouse.move(1200,1300);await shot("lieutenants");
r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};let v=document.querySelector("#v-crew");
	const g=v.querySelector(".kc129.g [data-mk129], .kc129.gd [data-mk129]"),n1=g.dataset.mk129.split("|")[1];g.click();await W(500);o.made=ltNames129().has(n1);
	v=document.querySelector("#v-crew");const w=v.querySelector(".kc129.n [data-mk129]"),n2=w.dataset.mk129.split("|")[1];w.click();await W(500);o.word=ltNames129().has(n2)&&!!G.v129.word[n2];
	v=document.querySelector("#v-crew");o.cards=v.querySelectorAll(".lg122 .lc122").length;o.mark=/by your word/.test(v.querySelector(".lg122").textContent)||[...ltHave43c()].includes(n2);
	const x=v.querySelector("[data-lx122]");x.click();await W(350);o.ask=!!document.querySelector("#modal .pop")&&/What we lose/.test(document.querySelector("#modal").textContent);$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;
	const pk=v.querySelector("[data-lp122]");if(pk){pk.click();await W(400);o.pick=!!document.querySelector("#modal .pop")&&/Everyone/.test(document.querySelector("#modal").textContent);$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;}else o.pick="no open set";
	o.over=over71(document.querySelector("#v-crew"));window.L129=[n1,n2];return o;});
T(r.made&&r.word,"one click makes a ready man lieutenant; 👑 BY MY WORD makes one who is not ready");T(r.cards>=2&&r.ask,"both stand on the left; ✕ asks first and says what we lose");
T(r.pick===true||r.pick==="no open set","PICK A LIEUTENANT opens the seat picker with Everyone"+(r.pick==="no open set"?" (no open set left)":""));T(r.over<=2,"still one view");
/* Commanders */
r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};ACT43C.cmd("Los Angeles","");manage("crew","Commanders");await W(700);let v=document.querySelector("#v-crew");
	o.hh=[...v.querySelectorAll(".hh122")].map(h=>h.textContent.trim().replace(/\s+/g," ").slice(0,36));const C=[...v.querySelectorAll(".cn129.cut122 .kc129")];o.n=C.length;const lts=ltNames129();o.onlyLt=C.every(c=>lts.has(c.querySelector("[data-p24]").dataset.p24));
	o.open=[...v.querySelectorAll(".sob122")].map(b=>b.dataset.sob122+":"+b.className.replace(/\s+/g," "));o.seat=!!v.querySelector('[data-sw122="city|Los Angeles"]');
	const c=C[0],bt=c&&c.querySelector("[data-mk129]"),n=bt&&bt.dataset.mk129.split("|")[1];o.where=bt&&bt.dataset.mk129.split("|")[2];const set=ltSets122().find(x=>x.lt===n);if(bt)bt.click();await W(600);
	o.cmd=soCmd122("Los Angeles")===n;o.left=!set||ltOf37(set.o)!==n;o.rung=rung50(n,"b");v=document.querySelector("#v-crew");const sc=v.querySelector(".sc129.sob122");o.card=!!sc&&sc.dataset.sob122==="city|Los Angeles";o.lines=sc?sc.querySelectorAll(".sol122").length:0;
	o.none=[...v.querySelectorAll(".cn129.cut122 .kc129")].every(c=>!c.querySelector("[data-mk129]"))&&/every city has its commander/i.test(v.innerHTML);o.ok=/Every city we work in has its Set Commander/.test(v.textContent);o.over=over71(v);
	sc.querySelector("[data-sob122b]").click();await W(400);const P=document.querySelector("#modal .pop.so122p");o.pop=!!P&&/BY CITY/.test(P.textContent)&&P.querySelectorAll("[data-soo122]").length===3;$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;
	v.querySelector(".sc129 [data-scx122]").click();await W(350);o.ask=/STEP DOWN/.test(document.querySelector("#modal").textContent);o.noPop=!document.querySelector("#modal .pop.so122p");$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;return o;});
T(r.hh.length===3&&/THE SET COMMANDERS/.test(r.hh[0])&&/WHO CAN BE MADE A COMMANDER/.test(r.hh[1])&&/CITIES THAT NEED A COMMANDER/.test(r.hh[2]),"Commanders: the same three parts — "+r.hh.join(" · "));
T(r.n>=2&&r.onlyLt,"the candidates are the lieutenants, and only them ("+r.n+")");T(r.open.length===1&&/^city\|Los Angeles:.* r /.test(r.open[0]+" ")&&r.seat,"Los Angeles stands under the cities that need one, with 🪑 and its orders");
T(r.cmd&&r.left&&r.rung===4&&r.where==="Los Angeles","one click makes the lieutenant Set Commander of Los Angeles; he leaves his set");T(r.card&&r.lines===3&&r.pop,"his card carries the city's three orders; ⚙️ ORDERS opens them");
T(r.none&&r.ok,"with every city commanded the other cards carry no button");T(r.ask&&r.noPop,"✕ asks first, and does not open the orders");T(r.over<=2,"one view (over "+r.over+")");
await p.evaluate(()=>manage("crew","Commanders"));await p.waitForTimeout(600);await p.mouse.move(1200,1300);await shot("commanders");
/* Capos */
r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};G.v43c.capo.forEach(s=>s.n="");capoClean122(G);const P=window.P129;[P[0],P[1],P[2],P[3]].forEach(n=>G.made[n]=1);
	manage("crew","Capos");await W(700);let v=document.querySelector("#v-crew");o.hh=[...v.querySelectorAll(".hh122")].map(h=>h.textContent.trim().replace(/\s+/g," ").slice(0,30));
	const C=[...v.querySelectorAll(".cn129.cut122 .kc129")];o.n=C.length;o.onlyMade=C.every(c=>G.made[c.querySelector("[data-p24]").dataset.p24]);o.cls=C.map(c=>c.dataset.kc129).join(",");
	o.open=[...v.querySelectorAll(".sob122")].map(b=>b.dataset.sob122);o.wash=/LAUNDERING BY STATE/.test(v.textContent);
	const c=C.find(c=>c.dataset.kc129!=="n"),bt=c.querySelector("[data-mk129]"),n=bt.dataset.mk129.split("|")[1];o.where=bt.dataset.mk129.split("|")[2];bt.click();await W(600);o.capo=capos43c().some(s=>s.n===n&&s.c==="California");
	v=document.querySelector("#v-crew");const sc=v.querySelector(".sc129.sob122");o.card=!!sc&&sc.dataset.sob122==="state|California";o.line=sc?sc.querySelectorAll(".sol122").length:0;o.over=over71(v);
	if(sc){sc.click();await W(400);const Q=document.querySelector("#modal .pop.so122p");o.pop=!!Q&&/BY STATE/.test(Q.textContent);$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;}
	v.querySelector(".sc129 [data-cx122]").click();await W(350);o.ask=/STEP DOWN/.test(document.querySelector("#modal").textContent)&&!document.querySelector("#modal .pop.so122p");const y=[...document.querySelectorAll("#modal button")].find(x=>/STEP DOWN/.test(x.textContent));if(y)y.click();await W(500);o.down=!capos43c().some(s=>s.n===n);
	v=document.querySelector("#v-crew");const sw=v.querySelector('[data-sw122="state|California"]');o.sw=!!sw;if(sw){sw.click();await W(450);o.pick=/Everyone/.test(document.querySelector("#modal").textContent);const nm=window.P129[5];try{window.S129.put(nm);}catch(e){o.e=e.message;}await W(200);o.sworn=capos43c().some(s=>s.n===nm)&&!!G.made[nm];}
	$("#modal").classList.remove("on");$("#modal").innerHTML="";STK32.length=0;return o;});
T(r.hh.length>=3&&/THE CAPOS/.test(r.hh[0])&&/WHO CAN BE MADE A CAPO/.test(r.hh[1])&&/STATES THAT NEED A CAPO/.test(r.hh[2])&&!r.wash,"Capos: the same three parts, no separate laundering block — "+r.hh.join(" · "));
T(r.n>=3&&r.onlyMade,"the candidates are the made men, and only them ("+r.n+": "+r.cls+")");T(r.open.includes("state|California"),"California stands under the states that need one");
T(r.capo&&r.where==="California"&&r.card&&r.line===1&&r.pop,"one click makes him Capo California; his card carries the laundering order and opens it");
T(r.ask&&r.down,"✕ asks first; STEP DOWN frees the seat");T(r.sw&&r.pick&&r.sworn,"🪑 SEAT A CAPO opens the picker with Everyone; a man who is not made is sworn in at the seat"+(r.e?" — "+r.e:""));T(r.over<=2,"one view (over "+r.over+")");
await p.evaluate(()=>manage("crew","Capos"));await p.waitForTimeout(600);await p.mouse.move(1200,1300);await shot("capos");
r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};for(const s of ["Lieutenants","Commanders","Capos"]){manage("crew",s);await W(500);const v=document.querySelector("#v-crew");o[s]=[over71(v),/undefined|NaN/.test(v.innerText),v.querySelectorAll(".pg129").length];}return o;});
T(["Lieutenants","Commanders","Capos"].every(s=>r[s][0]<=2&&!r[s][1]&&r[s][2]===1),"the three pages fit one view, no undefined: "+JSON.stringify(r));
await shut();

console.log("the map window, every tab, the old save");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V129!=='undefined');await mw.waitForTimeout(1800);
r=await mw.evaluate(()=>{try{return [typeof CMDS.act129==="function",W2.bribes.filter(b=>b.x129).length,W2.bribes.filter(b=>b.x129).every(b=>gender53(b.n)===LG129.get(b.n))];}catch(e){return [e.message];}});
const main=await p.evaluate(()=>JSON.stringify(W2.bribes.filter(b=>b.x129).map(b=>b.n)));const mwN=await mw.evaluate(()=>JSON.stringify(W2.bribes.filter(b=>b.x129).map(b=>b.n)));
T(r[0]===true&&r[1]>200&&r[2]&&main===mwN,"the map window knows the same "+r[1]+" officials and the hand's command"+(r.length===1?": "+r[0]:""));T(!merr.length,"no map-window errors"+(merr.length?": "+merr[0]:""));await mw.close();
r=await p.evaluate(()=>{const bad=[];TABS.forEach(t=>{const id=Array.isArray(t)?t[0]:(t.id||t);try{showTab(id);}catch(e){bad.push(id+": "+e.message);}});["Organigram","Made Men","Capos","Bone 17 Tree","Commanders","Lieutenants","Street Crews","Wall"].forEach(s=>{try{manage("crew",s);}catch(e){bad.push(s+": "+e.message);}});try{manage("fin","Bribes & Law");}catch(e){bad.push("law: "+e.message);}showTab("map");return bad;});
T(!r.length,"every tab and the Family & Crew pages open"+(r.length?": "+r[0]:""));
const names=await p.evaluate(()=>JSON.stringify([W2.bribes.map(b=>b.id+"|"+b.n),fill128().stay.map(x=>x.id+"|"+x.n)]));
await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v129;localStorage.setItem(SAVE_KEY,JSON.stringify(S));});
const p2=await ctx.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(URL);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V129!=='undefined');await p2.waitForTimeout(2200);
r=await p2.evaluate(async nm=>{const W=ms=>new Promise(r=>setTimeout(r,ms));/* the trees first, as a page that opens a tree does: v128 then gave about twenty job-seekers a tree person's name */const T9=trees118b(),tn=new Set();Object.values(T9.o).forEach(B=>{for(let k=0;k<B.base;k++){const P=pers118b(B,k);if(P&&P.n)tn.add(P.n);}});const clash=fill128().stay.filter(s=>tn.has(s.n)).length;const now=JSON.stringify([W2.bribes.map(b=>b.id+"|"+b.n),fill128().stay.map(x=>x.id+"|"+x.n)]);const d0=Math.floor(G.t);let e="";storyShow=function(){};popup=function(){};try{for(let d=d0+1;d<=d0+32;d++){G.t=d;dayTick(d);}}catch(x){e=x.message;}$("#modal").classList.remove("on");
	const o={same:now===nm,clash,v:!G.v129,e,pages:[]};for(const s of ["Lieutenants","Commanders","Capos"]){try{manage("crew",s);await W(400);o.pages.push(document.querySelectorAll("#v-crew .pg129").length===1&&over71(document.querySelector("#v-crew"))<=2);}catch(x){o.pages.push(x.message);}}o.lts=ltNames129().size;return o;},names);
T(r.same&&r.clash===0,"after a reload every official and job-seeker has the same name, and none carries a tree person's name ("+r.clash+")");T(r.v&&!r.e&&r.pages.every(x=>x===true),"a save without v129 loads, runs a month and shows the three pages"+(r.e?": "+r.e:"")+" "+JSON.stringify(r.pages));T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\nv129 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
