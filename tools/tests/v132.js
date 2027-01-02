// v132: the job makes the person — 45 new normal jobs, a job → skills table read by sk32, 1,000 people with a normal job
// (300 California, 400 rest of the USA, 300 overseas), Los Angeles' thin trades lifted. Golden rules 19, 23, 25, 27.
// Run: node v132.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const shot=async n=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});await p.screenshot({path:path.join(__dirname,'shots','v132_'+n+'_'+H+'.png')});}catch(e){}};
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V132!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=$("#paper");if(pp)pp.classList.remove("on");const d=$("#deal72");if(d)d.classList.remove("on");});
await shut();

console.log("1. the 45 jobs");
let r=await p.evaluate(()=>{const R=reg118(),faces=["work","suit","office","street","cop","lab","priest"];
	return {n:NEWID132.length,tags:TAG118.length,all:NEWID132.every(id=>TBY118[id]&&TAG118.includes(TBY118[id])),full:NEWID132.filter(id=>{const t=TBY118[id];return !(t&&t.ic&&t.n&&t.what&&(t.grp==="work"||t.grp==="care")&&faces.includes(t.face));}),
		ids:new Set(TAG118.map(t=>t.id)).size,names:new Set(TAG118.map(t=>t.n)).size,grp:GRP125.filter(g=>g[0]==="work").length,empty:NEWID132.filter(id=>!(R.byTag.get(id)||[]).length),
		noSk:TAG118.filter(t=>!JOBSK132[t.id]).map(t=>t.id).sort().join(","),badSk:Object.keys(JOBSK132).filter(k=>!TBY118[k]||Object.keys(JOBSK132[k]).some(s=>!SK32.some(x=>x[0]===s))),
		seat:NEWID132.filter(id=>!Object.values(MATCH131).some(L=>L.includes(id))&&!BLD131.some(x=>x[1].includes(id))),hook:(HOOK118.work||[]).length,tutor:!!TUTOR["main|The job makes the person"]};});
T(r.n===45&&r.all,"45 new jobs stand in the job table ("+r.n+")");T(r.tags===221&&r.ids===221&&r.names===221,"221 jobs in all (v390: the ex-security guard; v383: the musician; v358: the investor; v355: the money investigator; v335: the vocal trainer; v297: 40 more; v134: 55 more; v250: the coroner; v253: the auditor; v287: nine of the music world; v288: the Marketing Expert), no id and no name twice ("+r.tags+", "+r.ids+", "+r.names+")");
T(!r.full.length,"each has an icon, a name, what it is for, a group and clothes "+r.full.join(","));T(r.grp===1,"the BY JOB bar has the group Everyday work");
T(!r.empty.length,"every new job has someone in the world "+r.empty.join(","));
T(r.noSk==="baker,chef,curator,dispatcher,family,forger,printer,recruit","every job has its skills, except the eight that fit none of the thirteen (v134: the printer) ("+r.noSk+")");T(!r.badSk.length,"the skill table names only jobs and skills that exist "+r.badSk.join(","));
T(r.seat.length<=12,"most new jobs suit a seat or a building ("+(45-r.seat.length)+" of 45; none for: "+r.seat.join(", ")+")");T(r.hook===3&&r.tutor,"the group has its lines and the ⓘ text exists");

console.log("2. the 1,000");
r=await p.evaluate(()=>{const R=reg118(),F=fill132(),C9=cities90(),W=R.rows.filter(x=>x.src==="wk"&&!(x.ref&&x.ref.x135))/* v135: the later orders are counted by their own test */,o={ok:F.ok,n:W.length,list:F.list.length,reg:{ca:0,us:0,ab:0}};F.list.forEach(x=>o.reg[x.reg]++);
	o.caOk=F.list.filter(x=>x.reg==="ca").every(x=>reg107(x.city)==="California");o.usOk=F.list.filter(x=>x.reg==="us").every(x=>C9.get(x.city).ctry===USA23&&reg107(x.city)!=="California");o.abOk=F.list.filter(x=>x.reg==="ab").every(x=>C9.get(x.city).ctry!==USA23);
	o.city=W.filter(x=>!C9.has(x.city)).length;o.unit=W.filter(x=>!x.unit||!C9.get(x.city).units.includes(x.unit)).length;o.street=W.filter(x=>!x.street).length;o.tag=W.filter(x=>!TBY118[x.tag]).length;
	o.off=W.filter(x=>["law","pol","st","fam","ours"].includes(TBY118[x.tag].grp)).length;o.g=W.filter(x=>gender53(x.n)!==x.g||(x.g!=="m"&&x.g!=="f")).length;o.age=W.filter(x=>{const a=age44(x.n);return !(a>=21&&a<=63)||a!==x.age+Math.floor(G.t/365.25);}).length;
	const cnt=new Map();R.rows.forEach(x=>{if(x.src!=="tree")cnt.set(x.n,(cnt.get(x.n)||0)+1);});o.dup=W.filter(x=>cnt.get(x.n)>1).length;o.tree=0;try{const T=trees118b(),S=new Set();Object.values(T.o).forEach(B=>{for(let k=0;k<B.base;k++){const P=pers118b(B,k);if(P&&P.n)S.add(P.n);}});o.tree=W.filter(x=>S.has(x.n)).length;}catch(e){o.tree=-1;}
	o.ini=W.filter(x=>/ [A-Z]{1,2}\. /.test(x.n)).length;const SUR=new Set(Object.values(LATE132).flatMap(P=>P.l));o.sur=W.filter(x=>x.ref.reg!=="ab"&&!SUR.has(x.n.split(" ").pop())).length;
	o.noTie=W.filter(x=>!ties118(x.n).length).length;o.one=0;W.forEach((x,i)=>{if(i%4)return;ties118(x.n).forEach(t=>{if(!ties118(t.x).some(u=>u.x===x.n))o.one++;});});o.max=Math.max(...W.map(x=>ties118(x.n).length));
	const sent=s=>String(s||"").split(/(?<=[.!?])\s+/).filter(Boolean).length;o.bg=W.filter((x,i)=>{if(i%3)return false;const t=bg76(x.n);return sent(t)<6||/undefined|NaN|\[object|\{[A-Za-z]+\}/.test(t);}).length;
	o.txt=W.filter(x=>{try{return bg8_119(x.n).length!==8||ch6_119(x.n).length!==6||lk4_119(x.n).length!==4;}catch(e){return true;}}).length;o.job=W.filter(x=>jobOf118(x)!==TBY118[x.tag].n).length;
	o.nyc=NEWID132.filter(id=>!W.some(x=>x.city==="New York City"&&x.tag===id)).length;o.eth=W.filter(x=>!eth75(x.n)).length;o.fem=W.filter(x=>x.g==="f").length;
	o.per={};Object.keys(CITY132).forEach(c=>{const k=W.filter(x=>x.city===c).length;if(k!==CITY132[c])o.per[c]=k;});o.sum=Object.values(CITY132).reduce((a,b)=>a+b,0);o.s0=W[0].n+" · "+jobOf118(W[0])+" · "+W[0].city;o.names=F.list.map(x=>x.id+"="+x.n).join("|");return o;});
const names0=r.names;
T(r.ok&&r.n===1000&&r.list===1000&&r.sum===1000,"1,000 people with a normal job stand in the Registry ("+r.n+"; the first: "+r.s0+")");
T(r.reg.ca===300&&r.reg.us===400&&r.reg.ab===300&&r.caOk&&r.usOk&&r.abOk,"300 in California, 400 in the rest of the USA, 300 overseas ("+JSON.stringify(r.reg)+")");T(!Object.keys(r.per).length,"every city holds the number written for it "+JSON.stringify(r.per));
T(!r.city&&!r.unit&&!r.street,"everyone lives in a city, a district and a street that exist ("+r.city+", "+r.unit+", "+r.street+")");T(!r.tag&&!r.off&&!r.job,"everyone has a normal job the game knows — no office, no street trade ("+r.tag+", "+r.off+", "+r.job+")");
T(!r.g&&!r.age&&!r.eth,"a gender, one age (21–62 at the start) and an origin ("+r.g+", "+r.age+", "+r.eth+"); "+r.fem+" women");
T(!r.dup&&!r.tree&&!r.ini,"no one carries a name that stands anywhere else, and no middle initial ("+r.dup+", "+r.tree+", "+r.ini+")");T(!r.sur,"in the USA every surname comes from the new page ("+r.sur+")");
T(!r.noTie&&!r.one,"everyone has a tie, and every tie is seen from both sides ("+r.noTie+" without, "+r.one+" one-sided; at most "+r.max+")");T(!r.bg&&!r.txt,"a background of six sentences and the file's 8 + 6 + 4 lines, every word filled ("+r.bg+", "+r.txt+")");
T(!r.nyc,"New York City carries every new job once");

console.log("3. the job makes the skills");
r=await p.evaluate(()=>{const R=reg118(),o={low:[],n:0};Object.keys(JOBSK132).forEach(t=>{(R.byTag.get(t)||[]).forEach(x=>{if(R.ix.get(x.n)!==x||!jobSk132(x.n))return;o.n++;const s=sk32(x.n),J=JOBSK132[t];Object.keys(J).forEach(k=>{if(s[k]<Math.max(1,J[k]-1-(typeof yrs134==="function"&&yrs134(x.n)<=V134.yr[0]?1:0))&&o.low.length<6)o.low.push(x.n+" "+t+" "+k+"="+s[k]);});});});
	const avg=(t,k,f)=>{const L=(R.byTag.get(t)||[]).filter(x=>R.ix.get(x.n)===x&&jobSk132(x.n)&&(!f||f(x)));return L.length?Math.round(L.reduce((a,x)=>a+sk32(x.n)[k],0)/L.length*10)/10:0;};
	o.nurse=avg("nurse","med");o.oldNurse=avg("nurse","med",x=>x.src!=="wk");o.mech=avg("mechanic","drv");o.prog=avg("programmer","hak");o.lock=avg("locksmith","loc");o.blast=avg("blaster","exp");o.doc=avg("doctor","med");
	const bk=(R.byTag.get("baker")||[])[0];o.baker=bk?jobSk132(bk.n):"none";const c=G.crew[0];o.crew=c?[jobSk132(c),sk32(c)===sk32(c)]:[null,true];const fam=Object.keys(G.fam22.p)[1];o.fam=jobSk132(fam);
	const pl=(v9Pool()||[])[0];o.pool=pl?jobSk132(pl.n):null;const tr=R.rows.find(x=>x.src==="tree");o.tree=tr?jobSk132(tr.n):null;const kid=R.rows.find(x=>x.minor);o.kid=kid?jobSk132(kid.n):null;const con=R.rows.find(x=>x.src==="con");o.con=con?jobSk132(con.n):null;
	const w=R.rows.find(x=>x.src==="wk"&&x.tag==="paramedic");o.same=sk32(w.n)===sk32(w.n);o.max=Math.max(...Object.values(sk32(w.n)));o.hc=String(hcHtml119(w.n)).length>50;
	const la=R.rows.filter(x=>x.city==="Los Angeles"&&x.src!=="tree"),cn=t=>la.filter(x=>x.tag===t).length,wk=t=>la.filter(x=>x.tag===t&&x.src==="wk").length;o.la={trucker:cn("trucker"),pilot:cn("pilot"),mechanic:cn("mechanic"),doctor:cn("doctor"),nurse:cn("nurse"),hack:la.filter(x=>!x.minor&&sk32(x.n).hak>=6).length};
	o.laWk=["trucker","pilot","mechanic","doctor","nurse","itech","programmer","paramedic","locksmith","cabbie","courier","janitor"].filter(t=>wk(t)<6);o.medLA=la.filter(x=>!x.minor&&sk32(x.n).med>=6).length;o.expW=R.rows.filter(x=>x.src==="wk"&&sk32(x.n).exp>=6).length;return o;});
T(r.n>3000&&!r.low.length,"everyone with a job from the table has its skills at the table's level or one under — one more under in the first two years on the job (v134) — ("+r.n+" people) "+r.low.join(" | "));
T(r.nurse>=6&&r.oldNurse>=6&&r.doc>=7,"a nurse knows Medicine — the new ones and the ones who were already there ("+r.nurse+", "+r.oldNurse+"; doctors "+r.doc+")");T(r.mech>=5&&r.prog>=7&&r.lock>=7&&r.blast>=7,"a mechanic drives, a programmer hacks, a locksmith opens, a demolition worker blasts ("+[r.mech,r.prog,r.lock,r.blast].join(", ")+")");
T(r.baker===null,"a job that fits no skill gives none (a baker)");T(r.crew[0]===null&&r.crew[1]&&r.fam===null,"our crew and the family keep their own numbers");T(r.pool===null&&r.tree===null&&r.kid===null&&r.con===null,"so do a recruit of The Well, a rival's rank, a child and a hand-written person");
T(r.same&&r.max<=10&&r.hc,"the skills are worked out once and stay inside 1–10; the hover card opens");
T(r.la.trucker>=8&&r.la.pilot>=8&&r.la.mechanic>=12&&r.la.doctor>=8&&r.la.nurse>=12&&!r.laWk.length,"Los Angeles has its trades ("+JSON.stringify(r.la)+") "+r.laWk.join(","));
T(r.la.hack>=12&&r.medLA>=30&&r.expW>=8,"and people who carry Hacking ("+r.la.hack+" in LA), Medicine ("+r.medLA+" in LA) and Explosives ("+r.expW+" of the 1,000)");

console.log("4. the seat rule and the picker");
r=await p.evaluate(()=>{const R=reg118(),W=R.rows.filter(x=>x.src==="wk"),f=t=>W.find(x=>x.tag===t),bt=f("bartender"),pm=f("paramedic"),tw=f("towtruck"),o={};o.no=[bt,pm,tw].every(x=>{const j=job130(x.n);return j&&j.no&&j.src==="wk";});
	o.m1=match131(bt.n,{role:"manager",title:"Manager — the test bar"},"manager");o.m2=match131(tw.n,{role:"driver",title:"Driver — the test garage"},"driver");o.m3=match131(bt.n,{role:"guard",title:"Guard — the test house"},"guard");
	o.bld=BLD131.find(x=>x[0].test("clinic"))[1].includes("paramedic");o.fr=!friend130(bt.n);
	window.SG={id:"t132g",ic:"🛡️",title:"Guard — the test house",sub:"the guards",role:"guard",put:n=>true};seat98(SG);return o;});await p.waitForTimeout(700);
T(r.no&&r.fr,"a person with a normal job has work of their own: not for a seat");T(r.m1&&r.m2&&!r.m3&&r.bld,"unless the job matches the seat — a bartender for a bar's manager, a tow-truck driver for a garage, a paramedic for a clinic");
{const all=await p.$("#modal.on [data-t98='all']");if(all){await all.click();await p.waitForTimeout(600);}}	// v131: a simple seat can open on The Well (the seed decides) — the jobs are counted on Everyone
const hasBar=await p.$('#modal.on [data-jg125="work"]');T(!!hasBar,"the picker's BY JOB bar shows 👷 Everyday work");
if(hasBar){await p.click('#modal.on [data-jg125="work"]');await p.waitForTimeout(600);
	r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),J=P.querySelector('.jc125'),sel=J.querySelector('.js125'),pr=P.getBoundingClientRect(),jr=J.getBoundingClientRect();
		return {opts:sel?[...sel.options].filter(o=>o.value).length:0,rows:P.querySelectorAll('.r98').length,in:pr.bottom<=innerHeight+1&&pr.top>=-1&&jr.right<=pr.right+1,sw:P.scrollWidth<=P.clientWidth+1,lines:Math.round(jr.height)};});
	T(r.opts>=39,"its list holds the everyday jobs ("+r.opts+")");T(r.in&&r.sw,"the picker still fits the view (the bar is "+r.lines+" px high)");
	await p.selectOption('#modal .js125','locksmith');await p.waitForTimeout(800);
	r=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop.st98'),L=[...P.querySelectorAll('.r98')],pr=P.getBoundingClientRect();return {rows:L.length,job:L.filter(x=>/Locksmith/.test(x.innerText)).length,t:L[0]?L[0].innerText.replace(/\s+/g," ").slice(0,110):"",in:pr.bottom<=innerHeight+1,ov:L.filter(x=>x.scrollWidth>x.clientWidth+1).length};});
	T(r.rows>=6&&r.job===r.rows,"a job picked there lists its people — locksmiths ("+r.rows+" rows; the first: "+r.t+")");T(r.in&&!r.ov,"and the rows fit ("+r.ov+" spill)");await shot("byjob");}
await shut();
r=await p.evaluate(()=>{const w=reg118().rows.find(x=>x.src==="wk"&&x.tag==="paramedic"&&x.city==="Los Angeles");try{pf40(w.n);}catch(e){return {err:e.message};}return {n:w.n};});await p.waitForTimeout(700);
const pg=await p.evaluate(()=>{const P=document.querySelector('#modal.on .pop');return P?{t:P.innerText.slice(0,4000)}:null;});
T(pg&&/Paramedic/.test(pg.t)&&/Medicine/.test(pg.t),"the person page of a paramedic opens with the job and Medicine"+(r.err?" "+r.err:""));await shot("person");await shut();

console.log("4b. the Rolodex: one group at a time");
await p.evaluate(()=>{manage("crew","Rolodex");});await p.waitForTimeout(1300);await shut();
r=await p.evaluate(()=>{const v=document.querySelector('#v-crew'),g=v&&v.querySelector('.rg125');if(!g)return {no:1};return {bar:g.querySelectorAll('[data-rg132]').length,on:g.querySelectorAll('.rgb132.on').length,shown:[...g.querySelectorAll('.rgp125')].filter(x=>!x.hidden).length,all:g.querySelectorAll('.rb125').length};});
T(!r.no&&r.bar===12&&r.on===1&&r.shown===1&&r.all===219,"twelve group buttons (v134), one group open, 219 jobs behind them ("+JSON.stringify(r)+")");
await p.click('[data-rg132="work"]');await p.waitForTimeout(900);await p.mouse.move(1300,1380);await p.waitForTimeout(300);
r=await p.evaluate(()=>{const v=document.querySelector('#v-crew'),g=v.querySelector('.rg125'),R=v.querySelector('.rol125').getBoundingClientRect(),L=g.querySelector('.dp280[data-dp280]:has(.rb125)');if(L&&!L.matches(':popover-open'))show280(L._h280);const B=[...g.querySelectorAll('.rb125')].filter(x=>x.getClientRects().length);
	return {vis:B.length,in:B.every(x=>{const r=x.getBoundingClientRect();return r.bottom<=innerHeight+1&&r.right<=innerWidth+1;}),sc:v.scrollHeight>v.clientHeight+3,on:(g.querySelector('.rgb132.on')||{}).textContent||"",head:(v.querySelector('.rh125 b')||{}).textContent||"",cut:B.filter(x=>{const b=x.querySelector('b');return b.scrollWidth>b.clientWidth+1;}).length,names:v.querySelectorAll('.rx125').length,
		small:[...g.querySelectorAll('*')].filter(x=>x.children.length===0&&x.textContent.trim()&&parseFloat(getComputedStyle(x).fontSize)<11.5).length};});
T(r.vis===40&&/Everyday work/.test(r.on)&&r.head==="Bartender"&&r.names>0,"Everyday work opens its 40 jobs (v390: the ex-security guard) and the first one's people ("+r.vis+", "+r.head+", "+r.names+" names)");T(r.in&&!r.sc&&!r.cut&&!r.small,"one view: nothing cut, nothing scrolls, no name shortened, nothing too small ("+r.cut+", "+r.small+")");await shot("rolodex");

console.log("5. nobody moves: a reload, forty days, an old save, the map window");
r=await p.evaluate(()=>{G.cash=5e6;for(let i=0;i<40;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");STK32.length=0;}const F=fill132(),R=reg118();return {same:F.list.map(x=>x.id+"="+x.n).join("|"),wk:R.rows.filter(x=>x.src==="wk").length};});
T(r.same===names0&&r.wk>=998,"forty days later the same 1,000 names stand ("+r.wk+" in the Registry)");
await p.evaluate(()=>{save();});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V132!=='undefined');await p.waitForTimeout(1500);await shut();
r=await p.evaluate(()=>{const F=fill132();reg118();return {same:F.list.map(x=>x.id+"="+x.n).join("|"),day:Math.floor(G.t),v:Object.keys(G).filter(k=>/132/.test(k)).length};});
T(r.same===names0,"after saving and loading: the same 1,000 names (day "+r.day+")");T(r.v===0,"nothing of the 1,000 is stored in the save — they come from the seed");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof fill132==="function").catch(()=>false),"the map window loads");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv132 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
