// v131: The Well first, the trade counts in the fit, rows at a glance (age, origin, job, fit, loyalty), ✈️ overseas with the
// trip confirmed on the deal sheet, friends of the family by background, the exception for a job that matches the seat.
// Run: node v131.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const shot=async n=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});await p.screenshot({path:path.join(__dirname,'shots','v131_'+n+'.png')});}catch(e){}};
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V131!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const shut=()=>p.evaluate(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const pp=$("#paper");if(pp)pp.classList.remove("on");const d=$("#deal72");if(d)d.classList.remove("on");});
await shut();
await p.evaluate(()=>{G.cash=400000;window.SG={id:"t131g",ic:"🛡️",title:"Guard — the test house",sub:"the guards",role:"guard",put:n=>{window.PUT131T=n;return true;}};
	window.SL={id:"t131l",ic:"⭐",title:"Commander of the test",sub:"a rank",role:"lead",put:n=>true};window.SD={id:"t131d",ic:"🚗",title:"Driver — the test garage",sub:"the garage",role:"driver",put:n=>{window.PUT131T=n;return true;}};});
let r;
/* 1. The Well first */
console.log("The Well first");
r=await p.evaluate(()=>{seat98(SG);const P=$("#modal.on .pop.st98");const tabs=[...P.querySelectorAll("[data-t98]")];const o={order:tabs.map(b=>b.dataset.t98).join(","),first:tabs[0].textContent.trim(),t:G.ui.s98.t,on:(P.querySelector("[data-t98].on")||{dataset:{}}).dataset.t98,rows:P.querySelectorAll(".r98").length,lg:P.querySelector(".lg98").textContent};return o;});
T(r.order==="rec,all,fam,crew,fr,con","the tabs: The Well · Everyone · Family · Our people · Friends of the family · Connections ("+r.order+")");
T(/The Well/.test(r.first)&&r.t==="rec"&&r.on==="rec"&&r.rows>0,"a simple seat opens on ⛲ The Well with "+r.rows+" people looking for work");T(/The Well/.test(r.lg),"the legend names The Well");
await shot("well_"+H);await shut();
r=await p.evaluate(()=>{seat98(SL);const t=G.ui.s98.t;return t;});T(r==="all","a rank seat (a commander) opens on Everyone");await shut();
r=await p.evaluate(()=>{const S={id:"t131x",title:"x",role:"pilot",put:n=>true};const n=recL98(S).length;seat98(S);return {n,t:G.ui.s98.t};});T(r.n>0?r.t==="rec":r.t==="all","a seat nobody in The Well is offered for opens on Everyone ("+r.n+" → "+r.t+")");await shut();
/* 2. the fit */
console.log("The fit counts the trade");
r=await p.evaluate(()=>{const o={};o.noRow=Object.keys(ROLES).filter(k=>!FIT98[k]);const P=v9Pool()||[];const by=[];Object.keys(ROLES).forEach(role=>{const a=P.filter(c=>(c.roles||[]).includes(role)),z=P.filter(c=>!(c.roles||[]).includes(role));if(a.length<2||z.length<2)return;const m=L=>L.reduce((s,c)=>s+fit98(c.n,role),0)/L.length;by.push([role,Math.round(m(a)),Math.round(m(z))]);});o.by=by;
	const L=recL98(SG).map(x=>x.fit);o.sorted=L.every((f,i)=>!i||L[i-1]>=f);o.L=L;
	const R=reg118();const mech=R.rows.find(x=>x.tag==="mechanic"&&x.src==="wf"&&!x.out),doc=R.rows.find(x=>x.tag==="doctor"&&!x.out&&x.src!=="pro"&&x.src!=="sp");o.mech=mech&&mech.n;o.doc=doc&&doc.n;
	o.mG=mech&&match131(mech.n,SD),o.mX=mech&&match131(mech.n,SG);o.dC=doc&&match131(doc.n,{id:"c",title:"Medic — Sunset Clinic",role:"any"});o.dG=doc&&match131(doc.n,SG);return o;});
T(!r.noRow.length,"every role has its own fit row (missing: "+r.noRow.join(",")+")");
T(r.by.length>0&&r.by.every(x=>x[1]>x[2]),"a recruit offered for a role fits it better than the others: "+r.by.map(x=>x[0]+" "+x[1]+">"+x[2]).join(" · "));
T(r.sorted,"The Well lists the best fit first ("+r.L.join(",")+")");
T(r.mech&&r.mG&&!r.mX,"a mechanic is of the trade for a driver's seat at a garage, not for a guard post");T(r.doc&&r.dC&&!r.dG,"a doctor is of the trade for a clinic, not for a guard post");
/* 3. rows at a glance */
console.log("Rows at a glance");
/* v299: the pop-up is measured once it has been fitted */const cols=async tab=>{await p.evaluate(tab=>{seat98(SG);$("#modal [data-t98='"+tab+"']").click();},tab);await p.waitForTimeout(900);return p.evaluate(tab=>{const P=$("#modal.on .pop.st98"),B=P.getBoundingClientRect(),rows=[...P.querySelectorAll(".r98")].filter(x=>!x.hidden&&x.offsetWidth);
	const sig=x=>["nm98","ae131","jt106","ft98","sk98","ly98"].map(c=>{const e=x.querySelector("."+c);return e?Math.round(e.getBoundingClientRect().left-x.getBoundingClientRect().left):-1;}).join(",");const S=[...new Set(rows.map(sig))];
	const hd=P.querySelector(".hd131"),hs=hd?[...hd.children].map(c=>Math.round(c.getBoundingClientRect().left-hd.getBoundingClientRect().left)):[];const cut=hd?[...hd.children].filter((c,i)=>i<8&&c.scrollWidth>c.clientWidth+1).length:9;
	return {n:rows.length,S,cut,hd:hs.slice(2,8).join(","),caps:hd?[...hd.children].map(c=>c.textContent).filter(Boolean).join("|"):"",fit:B.bottom<=innerHeight+1&&B.top>=-1,over:rows.filter(x=>x.scrollWidth>x.clientWidth+2).length,
		clip:rows.filter(x=>{const q=x.getBoundingClientRect();return [...x.children].some(c=>{if(c.hidden||getComputedStyle(c).position==="absolute")return false;const k=c.getBoundingClientRect();return k.right>q.right+1||k.left<q.left-1;});}).length,
		age:rows.filter(x=>/^\d+$/.test((x.querySelector(".ae131 b")||{}).textContent||"")).length,eth:rows.filter(x=>((x.querySelector(".ae131 small")||{}).textContent||"—")!=="—").length,job:rows.filter(x=>x.querySelector(".jt106")).length,nojob:rows.filter(x=>/No Job Listed/.test(x.textContent)).length,
		bad:/undefined|NaN/.test(P.textContent),spill:rows.filter(x=>[".sk98",".ly98",".ft98"].some(c=>{const e=x.querySelector(c);return e&&e.scrollWidth>e.clientWidth+1;})).length,lap:rows.filter(x=>{const k=[...x.children].filter(c=>!c.hidden&&getComputedStyle(c).position!=="absolute").map(c=>c.getBoundingClientRect()).sort((a,b)=>a.left-b.left);return k.some((q,i)=>i&&q.left<k[i-1].right-1);}).length};},tab);};
for(const tab of ["rec","all","fr","fam"]){r=await cols(tab);
	T(r.n>0&&r.S.length===1&&!/-1/.test(r.S[0]),tab+": every row has the same columns — name, age · origin, job, fit, skills, loyalty ("+r.n+" rows, "+r.S.length+" layout"+(r.S.length>1?"s: "+r.S.slice(0,3).join(" / "):"")+")");
	T(r.hd===r.S[0]&&/Fit here/.test(r.caps)&&!r.cut,tab+": the header stands over the columns ("+r.caps+") "+(r.hd===r.S[0]?"":r.hd+" | "+r.S[0]));T(r.age===r.n&&r.eth>=Math.ceil(r.n*0.9),tab+": an age on every row, an origin on "+r.eth+" of "+r.n);
	T(r.job===r.n&&(tab!=="rec"||!r.nojob),tab+": a job box on every row"+(tab==="rec"?", a recruit shows what he is offered for":""));T(r.fit&&!r.over&&!r.clip&&!r.lap&&!r.bad&&!r.spill,tab+": one view, nothing spills or overlaps (over "+r.over+", clip "+r.clip+", lap "+r.lap+", spill "+r.spill+")");
	if(tab==="all")await shot("everyone_"+H);await shut();}
/* 4. friends by background */
console.log("Friends by background");
r=await p.evaluate(()=>{const met0=JSON.stringify(G.met);seat98(SG);$("#modal [data-t98='fr']").click();const P=$("#modal.on .pop.st98"),rows=[...P.querySelectorAll(".r98")];const N=rows.map(x=>x.querySelector(".pn24").dataset.p24);
	const has=re=>N.some(n=>re.test(n));const sal=rows.find(x=>/Sal/.test(x.querySelector(".pn24").dataset.p24));
	return {n:N.length,sal:has(/Bianchi/),art:has(/Velásquez/),nina:has(/Nina Russo/),zan:has(/Zancudo/),aram:has(/Aram/),glass:rows.filter(x=>x.querySelector(".pn24.fr131")).length,met:JSON.stringify(G.met)===met0,
		salJob:sal?(sal.querySelector(".jt106")||{}).textContent:"",hj:sal?/hj106/.test(sal.className):null,ic:sal?getComputedStyle(sal.querySelector(".pn24"),"::after").content:"",hc:/fh131/.test(hcHtml119("Salvatore “Sal” Bianchi")),hcN:/fh131/.test(hcHtml119("Zancudo")),
		pos:(pos40("Salvatore “Sal” Bianchi")||[]).some(y=>y.t==="Friend of the family"),title:titles24("Salvatore “Sal” Bianchi").some(t=>t[1]==="Friend of the family")};});
T(r.n>=20&&r.sal&&r.art&&r.nina,"Luis's circle and the friends of the story are friends from the first day ("+r.n+": Sal, Art who grew up with Luis, Nina Russo …)");T(!r.zan&&!r.aram,"a rival's man is no friend by background");
T(r.glass===r.n&&/🍷/.test(r.ic),"every friend carries the 🍷 after the name");T(r.met,"nobody was marked as met behind the player's back");
T(r.salJob&&/Childhood friend/.test(r.salJob)&&r.hj===false&&!r.pos&&r.title,"a friend's job box shows the work ("+r.salJob.trim()+"), the title stays on the person page and is no seat with us");T(r.hc&&!r.hcN,"the hover card names a friend");
await shot("friends_"+H);await shut();
/* 5. overseas */
console.log("Overseas");
r=await p.evaluate(()=>{const R=reg118();const ok=x=>!x.out&&!x.minor&&!x.dead&&!G.crew.includes(x.n)&&TBY118[x.tag]&&TBY118[x.tag].grp==="st"&&!["sp","pro","off","law"].includes(x.src)&&(age44(x.n)||30)>=18;
	const HC=(city90("Los Angeles")||{cont:"North America"}).cont;const far=R.rows.find(x=>ok(x)&&city90(x.city)&&city90(x.city).ctry!==USA23&&city90(x.city).cont!==HC),near=R.rows.find(x=>ok(x)&&city90(x.city)&&city90(x.city).ctry!==USA23&&city90(x.city).cont===HC),home=R.rows.find(x=>ok(x)&&x.city==="Los Angeles"&&!bg131(x.n)&&x.src!=="con");
	[far,near,home].forEach(x=>{if(x){G.met[x.n]=1;G.v44.rel[key44(x.n,"Luis Virelli")]=90;}});window.N131={far:far&&far.n,near:near&&near.n,home:home&&home.n,farC:far&&far.city,nearC:near&&near.city};
	return {N:N131,fF:far&&fly131(far.n,SG),fN:near&&fly131(near.n,SG),fH:home&&fly131(home.n,SG),same:far&&fly131(far.n,{id:"s",title:"x",role:"guard",city:far.city})};});
T(r.N.far&&r.fF&&r.fF.cost===9000&&r.fF.far,"someone across an ocean ("+r.N.far+", "+r.N.farC+"): the trip is $9,000");T(!r.N.near||(r.fN&&r.fN.cost===4000),"someone abroad on the same continent"+(r.N.near?" ("+r.N.near+", "+r.N.nearC+"): $4,000":" (none in this world: skipped)"));
T(r.N.home&&!r.fH,"someone in the seat's own country needs no flight");T(r.N.far&&!r.same,"a seat in the person's own city needs no flight");
r=await p.evaluate(()=>{window.PUT131T=null;if(typeof v100Fix==="function"){const V=v100Fix().v100;V.cv=V.cv||{};V.cv[N131.far]=Math.floor(G.t);V.cv[N131.home]=Math.floor(G.t);}seat98(SG);$("#modal [data-t98='con']").click();const P=$("#modal.on .pop.st98");const row=n=>[...P.querySelectorAll(".r98")].find(x=>x.querySelector(".pn24").dataset.p24===n);
	const a=row(N131.far),h=row(N131.home);const tag=a&&a.querySelector(".fly131"),q=a&&a.getBoundingClientRect(),k=tag&&tag.getBoundingClientRect();if(a)a.hidden=false;
	return {row:!!a,tag:tag?tag.textContent:"",corner:!!(k&&q&&k.right<=q.right&&k.right>q.right-60&&k.top<q.top+4),btn:a?(a.querySelector("[data-fly131]")||{}).textContent:"",homeTag:h?!!h.querySelector(".fly131"):null,homeBtn:h?!!h.querySelector("[data-fly131]"):null};});
T(r.row&&/✈️/.test(r.tag)&&r.corner,"the row carries ✈️ with the country in its top right corner ("+r.tag.trim()+")");T(r.btn&&r.homeTag!==true&&r.homeBtn!==true,"only the row of someone abroad asks for the flight ("+(r.btn||"").trim()+")");
await shot("overseas_"+H);
/* a real click opens the deal sheet */
const sel='#modal .r98 [data-fly131="'+(await p.evaluate(()=>N131.far)).replace(/"/g,'\\"')+'"]';
const m0=await p.evaluate(()=>clean()+G.dirty);await p.click(sel);await p.waitForTimeout(600);
r=await p.evaluate(()=>{const d=$("#deal72");const on=d&&d.classList.contains("on");return {on:!!on,t:d?d.textContent.replace(/\s+/g," ").slice(0,300):"",ok:d?(d.querySelector("[data-d72='ok']")||{}).textContent:"",crew:G.crew.includes(N131.far)};});
T(r.on&&/BRING OVER/.test(r.t)&&/9,000/.test(r.t)&&!r.crew,"PICK opens the deal sheet first: BRING OVER, the trip $9,000, nobody seated yet — "+r.t.slice(0,120));await shot("deal_"+H);
await p.click("#deal72 [data-d72='ok']");await p.waitForTimeout(900);
r=await p.evaluate(m0=>({crew:G.crew.includes(N131.far),put:window.PUT131T===N131.far,paid:m0-(clean()+G.dirty),here:(G.v131&&G.v131.here||{})[N131.far],again:fly131(N131.far,SD)}),m0);
T(r.crew&&r.put&&r.paid===9000&&r.here==="Los Angeles"&&!r.again,"confirmed: seated, $9,000 paid, the person lives here now and is not flown twice (paid "+r.paid+")");await shut();
r=await p.evaluate(()=>{const R=reg118();const x=R.rows.find(x=>!x.out&&!x.minor&&!x.dead&&!G.crew.includes(x.n)&&x.n!==N131.far&&TBY118[x.tag]&&TBY118[x.tag].grp==="st"&&!["sp","pro","off","law"].includes(x.src)&&city90(x.city)&&city90(x.city).ctry!==USA23&&(age44(x.n)||30)>=18);if(!x)return {no:1};
	G.met[x.n]=1;const c0=G.cash,d0=G.dirty,b0=JSON.stringify(G.acc||null);const poor=()=>{G.cash=100;G.dirty=0;};poor();const m=clean()+G.dirty;window.PUT131T=null;pick98(SG,"con",{n:x.n,c:"g",fit:50,loy:50});const o={m,crew:G.crew.includes(x.n),put:window.PUT131T};G.cash=c0;G.dirty=d0;return o;});
T(r.no||r.m>=4000||(!r.crew&&!r.put),"without the money for the trip nobody is seated");
/* 6. the exception: a job that matches the seat */
console.log("A job that matches the seat");
r=await p.evaluate(()=>{const R=reg118();const mech=R.rows.find(x=>x.tag==="mechanic"&&x.src==="wf"&&x.city==="Los Angeles"&&!x.out&&!x.minor);const off=R.rows.find(x=>x.src==="off"&&!x.out);G.met[mech.n]=1;G.met[off.n]=1;window.M131=mech.n;
	seat98(SD);$("#modal [data-t98='con']").click();let P=$("#modal.on .pop.st98");const row=n=>[...P.querySelectorAll(".r98")].find(x=>x.querySelector(".pn24").dataset.p24===n);const a=row(mech.n),o=row(off.n);
	const A={no:a?!!a.querySelector(".no130"):null,btn:a?!!a.querySelector("[data-pk98]"):null,gold:a?!!a.querySelector(".ft98.tr131"):null,offNo:o?!!o.querySelector(".no130"):null,j:(job130(mech.n)||{}).no||""};
	seat98(SG);$("#modal [data-t98='con']").click();P=$("#modal.on .pop.st98");const a2=row(mech.n);A.guardNo=a2?!!a2.querySelector(".no130"):null;A.j2=(job130(mech.n)||{}).no||"";A.w2=!!(job130(mech.n)||{}).w133;return A;});
T(r.no===false&&r.btn&&r.gold&&!r.j,"a mechanic for the garage's driver seat can be asked: a button, a gold fit bar ★");T(r.offNo===true,"an official stays ✕ NOT FOR A SEAT even there");T(r.w2?r.guardNo===false:r.guardNo===true&&/own work/.test(r.j2),r.w2?"this mechanic stands in The Well for a guard post too, so he can be asked (v133)":"for a guard post the same mechanic still has his own work");
await shut();
/* 7. old save, map window, errors */
console.log("Old save and windows");
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v131;localStorage.setItem("t131",JSON.stringify(g));const k=Object.keys(localStorage).find(k=>{try{const o=JSON.parse(localStorage.getItem(k));return o&&o.seed!=null&&o.crew&&k!=="t131";}catch(e){return false;}});save();return {k:!!k};});
await p.evaluate(()=>{delete G.v131;save();});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V131!=='undefined');await p.waitForTimeout(1500);
r=await p.evaluate(()=>{const had=!!G.v131;for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));}const m=$("#modal");if(m){m.classList.remove("on");m.innerHTML="";}seat98({id:"t131o",title:"Guard — the test house",role:"guard",put:n=>true});const P=$("#modal.on .pop.st98");return {had,rows:P?P.querySelectorAll(".r98").length:0,hd:P?!!P.querySelector(".hh131"):false,v:!!v131Fix().here};});
T(!r.had&&r.rows>0&&r.hd&&r.v,"a save from before v131 loads, a month runs, the picker opens with its header ("+r.rows+" rows)");await shut();
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof fly131==="function").catch(()=>false),"the map window loads");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv131 at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
