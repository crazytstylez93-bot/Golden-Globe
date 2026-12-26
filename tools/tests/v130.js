// v130: a job decides the seat (officials, specialists, professionals, lawyers and people with ordinary work never take a seat),
// the Friends of the family tab and tag, the best-fit tag on every hover card, the old save's official sent back to the office.
// Run: node v130.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const shot=async n=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});await p.screenshot({path:path.join(__dirname,'shots','v130_'+n+'.png')});}catch(e){}};
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V130!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=$("#paper");if(pp)pp.classList.remove("on");});
await shut();
const SEAT=`({id:"t130",ic:"🛡️",title:"Guard — the test house",sub:"the guards",role:"guard",put:n=>{window.PUT130=n;return true;}})`;

// 1. the people of the test: an official, a professional, a specialist, a lawyer, a local with ordinary work, a street local, Sal
let r=await p.evaluate(()=>{const o={};const off=W2.bribes.find(b=>/judge/i.test(b.t))||W2.bribes[0];o.off=off.n;o.offT=off.t;G.met[off.n]=1;G.bintro=G.bintro||{};G.bintro[off.id]=1;
	const pro=allPros41()[0];o.pro=pro.n;G.met[pro.n]=1;const sp=sp46()[0];o.sp=sp.n;G.met[sp.n]=1;const lw=lawyers42()[0];o.law=lw.n;G.met[lw.n]=1;
	const R=reg118();const work=R.rows.find(x=>x.src==="loc"&&!x.minor&&!x.dead&&TBY118[x.tag]&&!["st","fam","ours"].includes(TBY118[x.tag].grp));const street=R.rows.find(x=>!["off","pro","sp","law","fam","crew","con"].includes(x.src)&&!x.minor&&!x.dead&&!x.out&&!G.crew.includes(x.n)&&!G.fam22.p[x.n]&&TBY118[x.tag]&&TBY118[x.tag].grp==="st"&&(age44(x.n)||30)>=18&&trustOf32(x.n)<55&&!G.met[x.n]);
	o.work=work&&work.n;o.street=street&&street.n;if(work)G.met[work.n]=1;if(street)G.met[street.n]=1;o.sal=CONTACTS[0][0];
	o.J={off:job130(o.off),pro:job130(o.pro),sp:job130(o.sp),law:job130(o.law),work:o.work&&job130(o.work),street:o.street&&job130(o.street),sal:job130(o.sal)};return o;});
const N=r;
T(N.J.off&&/office/.test(N.J.off.no),"a sitting official ("+N.offT+") never takes a seat: "+(N.J.off&&N.J.off.no));
T(N.J.pro&&/professional/.test(N.J.pro.no)&&N.J.sp&&/specialist/.test(N.J.sp.no)&&N.J.law&&/lawyer/.test(N.J.law.no),"a professional, a specialist and a lawyer never take a seat");
T(N.work&&N.J.work&&/own work/.test(N.J.work.no),"someone with ordinary work never takes a seat: "+(N.J.work&&N.J.work.t)+" — "+(N.J.work&&N.J.work.no));
T(N.street&&N.J.street&&!N.J.street.no,"someone of the street can still be seated ("+(N.J.street&&N.J.street.t)+")");
T(N.J.sal&&!N.J.sal.no,"Sal, a hand-written friend, can still be seated");

// 2. the picker: Connections
r=await p.evaluate(([SEAT,N])=>{seat98(eval(SEAT),"con");$("#modal [data-t98='con']").click();const m=$("#modal");const rows=[...m.querySelectorAll(".r98")].map(x=>({n:(x.querySelector(".pn24")||{}).dataset.p24,no:!!x.querySelector(".no130"),btn:!!x.querySelector("button[data-pk98]"),why:(x.querySelector(".nm98 small")||{}).textContent,job:(x.querySelector(".jt106")||{}).textContent,red:x.classList.contains("r")}));
	const tabs=[...m.querySelectorAll("[data-t98]")].map(b=>b.dataset.t98);const f=m.querySelector(".f98");return {rows,tabs,opts:f?[...f.options].map(o=>o.textContent):[],fits:m.querySelector(".pop").getBoundingClientRect().bottom<=innerHeight+1};},[SEAT,N]);
const row=n=>r.rows.find(x=>x.n===n);
T(r.tabs.join(",")==="rec,all,fam,crew,fr,con","the tabs: The Well (first since v131) · Everyone · Family · Our people · Friends of the family · Connections ("+r.tabs.join(",")+")");
T(row(N.off)&&row(N.off).no&&!row(N.off).btn&&row(N.off).red,"the official's row is red with ✕ NOT FOR A SEAT and no PICK or CONVINCE");
T(row(N.off)&&/office/.test(row(N.off).why),"…and says why: "+(row(N.off)&&row(N.off).why));
T(row(N.off)&&row(N.off).job&&!/No Job Listed/.test(row(N.off).job),"the picker shows the official's own job: "+(row(N.off)&&row(N.off).job));
T([N.pro,N.sp,N.law,N.work].every(n=>!row(n)||(row(n).no&&!row(n).btn)),"the professional, the specialist, the lawyer and the worker have no button either");
T(row(N.street)&&!row(N.street).no&&row(N.street).btn,"the street local keeps a button");
T(!row(N.sal),"Sal is no longer under Connections");
T(!r.opts.some(o=>/Friends/.test(o)),"the Friends (40+) filter is gone from Connections");
{const i=r.rows.findIndex(x=>x.no),j=r.rows.map(x=>x.no).lastIndexOf(false);T(i<0||j<i,"people who will not take a seat stand last");}
T(r.fits,"the picker fits the view");await shot("connections_"+H);

// 3. the hard gate: no way in through the hand
r=await p.evaluate(N=>{const a=joinUs98(N.off),b=joinUs98(N.pro),c=joinUs98(N.work);let w=null;try{w=word129(N.off,"");}catch(e){w="err";}return {a,b,c,crew:[N.off,N.pro,N.work].filter(n=>G.crew.includes(n))};},N);
T(r.a===false&&r.b===false&&r.c===false&&!r.crew.length,"joinUs98 refuses the official, the professional and the worker; nobody joined");

// 4. the Friends tab
r=await p.evaluate(([SEAT,N])=>{$("#modal [data-t98='fr']").click();const m=$("#modal");const rows=[...m.querySelectorAll(".r98")].map(x=>({n:(x.querySelector(".pn24")||{}).dataset.p24,heart:(x.querySelector(".ly98")||{}).textContent,why:(x.querySelector(".nm98 small")||{}).textContent,btn:(x.querySelector("button[data-pk98]")||{}).textContent}));
	return {rows,on:(m.querySelector("[data-t98].on")||{}).dataset.t98,leg:(m.querySelector(".lg98")||{}).textContent,lab:m.querySelector("[data-t98='fr']").textContent,title:titles24(N.sal).some(t=>t[1]==="Friend of the family"),fits:m.querySelector(".pop").getBoundingClientRect().bottom<=innerHeight+1};},[SEAT,N]);
T(r.on==="fr"&&/Friends of the family/.test(r.lab),"the Friends of the family tab opens ("+r.lab.trim()+")");
{const s=r.rows.find(x=>x.n===N.sal);T(!!s,"Sal stands under Friends of the family");T(s&&/97/.test(s.heart),"his heart shows the trust, 97 ("+(s&&s.heart)+")");T(s&&/friend of the family/.test(s.why)&&!!s.btn,"his line reads friend of the family and he has a button ("+(s&&s.btn)+")");}
T(/trust/i.test(r.leg||"")||/friends of the family/i.test(r.leg||""),"the legend explains the tab");T(r.title,"Sal's titles carry 🍷 Friend of the family");T(r.fits,"the Friends tab fits the view");await shot("friends_"+H);

// 5. earning and losing the tag
r=await p.evaluate(N=>{const n=N.street,o={};o.a=friend130(n);G.trust[n]=72;scan130(Math.floor(G.t));o.b=friend130(n);o.since=G.v130.fr[n]!=null;o.alert=(G.alerts||[]).some(a=>/friend of the family/i.test(a.title||"")&&(a.title||"").includes(short22(n)));
	G.trust[n]=60;scan130(Math.floor(G.t));o.c=friend130(n);G.trust[n]=50;scan130(Math.floor(G.t));o.d=friend130(n);o.gone=G.v130.fr[n]==null;
	G.trust[N.off]=80;try{setLo269(off269(N.off),80);}catch(e){}scan130(Math.floor(G.t));const L=conL98({id:"x",role:"guard"});const x=L.find(y=>y.n===N.off);o.offFr=friend130(N.off);o.offNo=x&&x.no130;return o;},N);
T(!r.a&&r.b&&r.since,"trust 72 makes a friend of the family (not before)");T(r.alert,"…with one alert");T(r.c,"at 60 the tag is kept");T(!r.d&&r.gone,"under 55 it is lost");
T(r.offFr&&r.offNo,"an official can be a friend of the family and still never takes a seat");

// 6. a pick through the Friends tab seats Sal
await shut();r=await p.evaluate(([SEAT,N])=>{window.PUT130="";G.v100&&(G.v100.cv=G.v100.cv||{});v100Fix().v100.cv[N.sal]=Math.floor(G.t);seat98(eval(SEAT),"fr");$("#modal [data-t98='fr']").click();const m=$("#modal");const x=[...m.querySelectorAll(".r98")].find(x=>(x.querySelector(".pn24")||{}).dataset.p24===N.sal);const b=x&&x.querySelector("button[data-pk98]");if(b)b.click();return {put:window.PUT130,crew:G.crew.includes(N.sal),b:b&&b.textContent};},[SEAT,N]);
T(r.put===N.sal&&r.crew,"PICK in the Friends tab seats Sal and he joins ("+r.b+")");await shut();

// 7. the hover card
r=await p.evaluate(N=>{const kid=Object.values(G.fam22.p).find(q=>!adult22(q)&&!q.dead);const str=reg118().rows.find(x=>x.src==="loc"&&!G.met[x.n]&&!known119(x.n));
	const a=hcHtml119(N.sal),k=kid?hcHtml119(kid.n):"",s=str?hcHtml119(str.n):"";const d=document.createElement("div");d.innerHTML=a;return {sal:(d.querySelector(".bt130")||{}).textContent||"",kid:/bt130/.test(k),hasKid:!!kid,str:/bt130/.test(s),hasStr:!!str,before:a.indexOf("bt130")<a.indexOf("k119 y")&&a.indexOf("bt130")>a.indexOf("h119")};},N);
T(/then/.test(r.sal)&&r.before,"the hover card of someone we know shows the best-fit tag under the job: "+r.sal.trim());
T(r.hasKid&&!r.kid,"never on a child's card");T(r.hasStr&&!r.str,"not on a stranger's card");
r=await p.evaluate(()=>{const S={id:"x",role:"guard"};const P=recPool98().map(x=>x.n||x).concat(recL98(S).map(x=>x.n));const bad=P.filter(n=>{const j=job130(n);return j&&j.no;});const tr=P.filter(n=>{const x=rg118(n);return x&&TBY118[x.tag]&&TBY118[x.tag].grp!=="st";});return {n:P.length,bad,tr:tr.length};});T(r.n>0&&!r.bad.length,"a recruit from the Well or a job-seeker is never refused, whatever the trade ("+r.n+" checked, "+r.tr+" with a trade; refused: "+r.bad.join(", ")+")");
await shut();r=await p.evaluate(SEAT=>{seat98(eval(SEAT),"con");$("#modal [data-t98='con']").click();const lg=$("#modal .lg98");const a=lg?lg.textContent:"";$("#modal [data-t98='all']").click();const l2=$("#modal .lg98");return {a,b:l2?l2.textContent:"",n:l2?l2.querySelectorAll(".lr130").length:0,w:lg?lg.scrollWidth<=lg.clientWidth+2:false};},SEAT);T(/never for a seat/.test(r.a)&&/never for a seat/.test(r.b)&&r.n===1,"the legend of Connections and of Everyone names the red rows, once");
await shut();await p.evaluate(SEAT=>{seat98(eval(SEAT),"fam");$("#modal [data-t98='fam']").click();},SEAT);await p.waitForTimeout(500);await p.hover("#modal .r98 .pn24");await p.waitForTimeout(1200);
r=await p.evaluate(()=>{const c=document.getElementById("hc119");if(!c)return null;const q=c.getBoundingClientRect(),t=c.querySelector(".bt130");return {vis:q.width>50,in:q.bottom<=innerHeight&&q.right<=innerWidth&&q.top>=0,tag:!!t,fs:t?parseFloat(getComputedStyle(t).fontSize):0};});
T(r&&r.vis&&r.tag&&r.in&&r.fs>=12,"on screen (a real hover in the picker) the card holds the tag, inside the view, readable "+JSON.stringify(r));await shot("hover_"+H);await shut();
await p.evaluate(()=>{try{hide119(true);}catch(e){}const c=document.getElementById("hc119");if(c)c.style.display="none";});

// 8. an old save: an official seated as a guard goes back to the office
r=await p.evaluate(N=>{const n=N.off;join50(n);G.staff=G.staff||{};const id=(G.own.find(o=>o.spec)||{}).id||"x";G.staff[id]=(G.staff[id]||[]).concat(n);delete G.v130;save();return {in:G.crew.includes(n),id};},N);
T(r.in,"(set up: the official sits in the crew and on a building's crew)");
await p.evaluate(()=>{try{if(typeof savedNow31==="function")return savedNow31();}catch(e){}});await p.waitForTimeout(1200);
const e2=[];p.removeAllListeners('pageerror');p.on('pageerror',e=>e2.push(e.message));await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V130!=='undefined');await p.waitForTimeout(1800);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
r=await p.evaluate(N=>{const n=N.off;const o={v:!!G.v130,mig:G.v130&&G.v130.mig,crew:G.crew.includes(n),staff:Object.values(G.staff||{}).some(a=>(a||[]).includes(n)),back:((G.v130||{}).back||[]).some(x=>x[1]===n),alert:(G.alerts||[]).some(a=>/went back to the office/.test(a.title||"")),sal:G.crew.includes(N.sal),friends:Object.keys((G.v130||{}).fr||{}).length};
	let e="";try{for(let i=0;i<31;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}}catch(x){e=String(x);}o.e=e;return o;},N);
T(r.v&&r.mig,"a save without v130 loads and is brought up to date");T(!r.crew&&!r.staff&&r.back,"the official left the crew and the building's crew");T(r.alert,"…with the alert \"went back to the office\"");
T(r.sal,"Sal, seated by hand, stays in the crew");T(!r.e,"a month runs after it"+(r.e?": "+r.e:""));T(!e2.length,"the old save loads without errors"+(e2.length?": "+e2[0]:""));

// 9. the map window
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const e3=[];mw.on('pageerror',e=>e3.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V130!=='undefined');await mw.waitForTimeout(1500);
r=await mw.evaluate(N=>{let h="";try{h=hcHtml119(N.sal);}catch(e){return {e:String(e)};}return {tag:/bt130/.test(h),mig:!(G.v130&&G.v130.log&&G.v130.log.length>50)};},N);
T(r&&r.tag&&!e3.length,"the map window: the hover card carries the tag, no errors"+(e3.length?": "+e3[0]:"")+(r&&r.e?": "+r.e:""));
T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\nv130 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
