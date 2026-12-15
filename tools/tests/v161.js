// v161 (Session 91): the officials' careers — retirement, scandals, transfers, the November vote; our man rises; no state.
// 1. a year and a half of play: seats change hands each month (at most the cap), for the four reasons; every seat keeps a holder; nothing saved.
// 2. the vote: on the 1st of December only elected seats are lost to an election, and the new holder "won the November vote".
// 3. our man rises: when the seat above empties, a man on our payroll a rank below steps up often, and the payroll follows him.
// 4. our man leaves: the payroll goes with the seat; an alert names him. A new holder's name is not one the world already has.
// 5. the same game played twice gives the same careers; the 1st of a month stays cheap.
// 6. the underworld fights itself: wars between gangs of the other cities we work in (one a city, three in all), run by v16's weekly tick;
//    the momentum moves a painted district; a boss who falls in a war is a named man of the outfit's set there, never the head; the Street War page shows it.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const play=days=>p.evaluate(days=>{G=newState("GG-t161");start();const c=document.querySelector("#modal .ch");if(c)c.click();const M=$("#modal");M.classList.remove("on");pause();G.cash=5e8;G.dirty=5e8;
	const _cs=cities139;cities139=()=>["Los Angeles","New York City","Miami","Chicago","Houston"];const WS=[];let wOpen=0,wCity=0;const _w6=war161;
	war161=function(day){const n=_w6.apply(this,arguments);const o=G.ai16.wars.filter(w=>!w.end&&w.c161);wOpen=Math.max(wOpen,o.length);const cs=o.map(w=>w.c161);if(new Set(cs).size<cs.length)wCity++;
		G.ai16.wars.forEach(w=>{if(w.c161&&!WS.some(x=>x.id===w.id))WS.push(w);});return n;};
	const N=W2.bribes.length,per=[],why={};let tmax=0,dec=null;const _c=career161;
	career161=function(day){if(dateOf(day).d===1)reg118();const t=performance.now(),d=_c.apply(this,arguments),dt=performance.now()-t;if(d){tmax=Math.max(tmax,dt);const D=dateOf(day);per.push(d.length);
		d.forEach(s=>{const g=G.v34.gone.find(x=>x.id===s.b.id&&x.n===s.old);const k=g?g.why:"?";why[k]=(why[k]||0)+1;if(D.m===11&&k==="lost the election"){dec=dec||{all:0,el:0,won:0};dec.all++;if(ELEC161[s.b.role])dec.el++;if(s.from==="won the November vote")dec.won++;}});}return d;};
	for(let i=0;i<days;i++){G.t+=1;dayTick(Math.floor(G.t));M.classList.remove("on");}career161=_c;war161=_w6;cities139=_cs;
		const wars=WS.map(w=>{const d=findPlace(w.d[0]),both=d&&[w.a,w.b].every(f=>d.pw.some(p=>p[0]===f));let fall=[];[w.a,w.b].forEach(f=>{if(w["lf_"+f]){const F=find118b(w["lf_"+f]);fall.push({n:w["lf_"+f],f,gone:!!(F&&F.B&&os118b(F.B.id).g[F.k]),head:F&&F.i>=0?tier118b(F.B,F.i)===0:false});}});
			return {id:w.id,c:w.c161,a:w.a,b:w.b,d:w.d[0],sd:SD_BY55.has(w.d[0]),both,weeks:w.weeks,end:w.end||0,fall};});
	return {N,N2:W2.bribes.length,empty:W2.bribes.filter(b=>!b.n).length,per,why,dec,tmax:Math.round(tmax),v:typeof G.v161,wars,wOpen,wCity,la:G.ai16.wars.filter(w=>!w.c161).length,names:W2.bribes.map(b=>b.n).join("|").length+":"+W2.bribes.slice(0,400).map(b=>b.n).join("|")};},days);
const A=await play(560);
const tot=A.per.reduce((s,x)=>s+x,0);
T(tot>=100&&A.per.every(x=>x<=60),`${tot} seats changed hands in ${A.per.length} months (most in a month ${Math.max(...A.per)}): `+JSON.stringify(A.why));
T(["retired","resigned in a scandal","transferred away","lost the election"].every(k=>A.why[k]>0),"all four reasons happen");
T(A.N===A.N2&&A.empty===0&&A.v==="undefined",`every one of the ${A.N} seats keeps a holder; nothing saved`);
T(A.dec&&A.dec.all===A.dec.el&&A.dec.won===A.dec.all,`December: ${A.dec&&A.dec.all} elected seats lost the vote, each new holder "won the November vote"`);
T(A.tmax<80,`the 1st of a month costs ${A.tmax} ms at most`);
const B=await play(560);
const ww=W=>JSON.stringify(W.map(w=>Object.assign({},w,{fall:w.fall.map(x=>x.f)})));/* an outsider who refills a seat reads the names v118b has seen in this page (a reload starts clean), so the second play may name him otherwise */
T(A.names===B.names&&ww(A.wars)===ww(B.wars),"the same game played twice gives the same holders and the same wars");
/* 6 */
const WA=A.wars,falls=WA.flatMap(w=>w.fall);
T(WA.length>=3&&WA.every(w=>w.c!=="Los Angeles"&&w.sd&&w.both)&&A.wOpen<=3&&A.wCity===0,`${WA.length} wars in other cities (${[...new Set(WA.map(w=>w.c))].join(", ")}), each in a painted district both gangs hold; at most ${A.wOpen} open, never two in one city`);
T(WA.some(w=>w.weeks>=3)&&WA.some(w=>w.end),"v16's weekly tick runs them: "+WA.map(w=>w.c+" "+w.a+"/"+w.b+" wk"+w.weeks+(w.end?" ended":"")).slice(0,4).join("; "));
T(falls.length>0&&falls.every(x=>x.gone&&!x.head),`${falls.length} bosses fell in the wars by name, their seats open, none the head of a whole outfit: `+falls.slice(0,3).map(x=>x.n+" ("+x.f+")").join(", "));
/* 3, 4 */
let r=await p.evaluate(()=>{G=newState("GG-t161b");start();const M=$("#modal");M.classList.remove("on");pause();G.payroll=G.payroll||{};v34Fix(G);
	W2.bribes.filter(b=>["plt","sgtpd"].includes(b.role)&&(b.scope==="c:Los Angeles"||b.scope.startsWith("d:"))).forEach(b=>G.payroll[b.id]=0);
	const caps=W2.bribes.filter(b=>b.role==="capt"&&b.scope==="c:Los Angeles");let ours=0,follow=0,tries=0;const day=Math.floor(G.t);
	for(let k=0;k<12;k++)for(const c of caps){tries++;const s=ev161(c,"retired",day);if(s&&s.ours){ours++;if(onPay(c.id))follow++;}}
	const own=W2.bribes.find(b=>b.role==="judge"&&!onPay(b.id));G.payroll[own.id]=0;const old=own.n,cap=[],_al=alert;alert=function(o){cap.push(o);return _al.apply(this,arguments);};let s;try{s=ev161(own,"resigned in a scandal",day);}finally{alert=_al;}
	const al=cap.map(a=>(a.lines||[]).join(" ")).join(" ");
	const R=reg118(),dupl=W2.bribes.filter(b=>b.n===s.nn).length;
	return {tries,ours,follow,left:!onPay(own.id),named:al.includes(old),nn:s.nn,dupl,al:al.slice(0,200),sOurs:s.ours,old};});
T(r.ours>=Math.round(r.tries*.25)&&r.follow===r.ours,`our men below stepped up ${r.ours} times in ${r.tries} emptied captain's seats; the payroll followed each time`);
T(r.left&&r.named,"our man falls in a scandal: off the payroll, and the alert names him: "+r.al.slice(0,120));
T(r.dupl===1,`the new holder (${r.nn}) carries a name nobody else holds`);
let q=await p.evaluate(()=>{const d="mia_model",f="x121_johndoe",g="bloods",a=control(d).find(x=>x.f===f).pct;const k=d+"|"+f,o=G.ai16.m[k];G.ai16.m[k]=-.6;const b=control(d).find(x=>x.f===f);G.ai16.m[k]=o;
		const w={id:"w"+(++G.ai16.seq),a:f,b:g,d:[d],start:Math.floor(G.t),score:0,cas:[0,0],weeks:0,len:8,c161:"Miami"};G.ai16.wars.push(w);
		manage("under","Street War");const l=[...document.querySelectorAll('[data-dmap="'+d+'"]')][0],has=!!l&&l.textContent.includes(dn16(d));let clk=0;if(l){l.click();clk=1;}
		G.ai16.wars=G.ai16.wars.filter(x=>x!==w);return {a,b:b?b.pct:0,floor:b&&b.p>0,has,clk,tut:/Every city \(v161\)/.test(TUTOR["under|Street War"])};}).catch(e=>({err:String(e)}));
T(q.b<q.a&&q.floor,`a gang losing a war shrinks in a painted district (${q.a&&q.a.toFixed(0)}% → ${q.b&&q.b.toFixed(0)}%) and never vanishes `+(q.err||""));
T(q.has&&q.clk&&q.tut,"the Street War page lists a war in Miami with its 📍 district, and the ⓘ tells about it"+(q.err?" "+q.err:""));
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv161: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
