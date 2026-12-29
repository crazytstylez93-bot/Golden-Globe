/* v68: one choice a month + small rewards — the Don's decision (one a month, 2–4 answers with the price on the card, drawn from
   what is happening, stamped, remembered; the Consigliere answers what is left), twelve months = twelve different decisions,
   money counting up, the stamp on a closed deal, the gold flash on a Path step, reduced motion, an old save. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e6;G.dirty+=2e6;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

r=await p.evaluate(()=>{const ids=Object.keys(DEC68),c=ctx68(),bad=[];Object.assign(c,{n:"Test Capo",rf:Object.keys(FAC)[0],rn:"The Rivals",rp:40,cases:2,hv:70,crew:5,loy:40});
	ids.forEach(id=>{const Q=DEC68[id].mk(c),n=Q.o.length,last=Q.o[n-1].fx;if(!(n>=2&&n<=4)||last.dirty<0||last.clean<0||!Q.t||Q.x.length<60||Q.o.some(o=>!o.t||!o.s||chips68(o.fx,c)===undefined))bad.push(id);});
	return {n:ids.length,sit:ids.filter(i=>DEC68[i].s).length,bad,tut:!!TUTOR["main|The Don's decision"],st:!!G.v68&&Array.isArray(G.v68.hist)&&G.v68.cur===null,S:c.S,M:c.M};});
ok(r.n>=18&&r.sit>=5,"the pool: "+r.n+" decisions, "+r.sit+" of them answer what is happening");ok(r.bad.length===0,"every decision has 2–4 answers, a text, and a free last answer "+r.bad.join(","));ok(r.tut&&r.st,"state and tutorial text are there");ok(r.S>=1000&&r.M>r.S,"prices follow the money held ("+r.S+" / "+r.M+")");

/* the 12th: one question, in a popup, the price on every card */
r=await p.evaluate(()=>{let d=Math.floor(G.t);const seen=[];for(let i=0;i<75&&!G.v68.cur;i++){G.t+=1;dayTick(Math.floor(G.t));seen.push(dateOf(Math.floor(G.t)).d);}const M=$("#modal"),P=M.querySelector(".p62.d68"),c=G.v68.cur;
	return {cur:!!c,day:c?dateOf(c.d).d:0,pop:M.classList.contains("on")&&!!P,opts:P?P.querySelectorAll(".o68").length:0,price:P?[...P.querySelectorAll(".o68")].every(o=>o.querySelectorAll(".ch68 .c62").length>=1):false,btn:P?P.querySelectorAll("[data-o68]").length:0,sw:P?P.scrollWidth<=P.clientWidth+1&&P.getBoundingClientRect().right<=innerWidth:false,need:needsAll64().some(x=>x.go&&x.go[0]==="dec68"),kick:P?P.querySelector(".hd62").innerText.slice(0,60).replace(/\n/g," "):""};});
ok(r.cur&&r.day===12,"the decision is drawn on the 12th (day "+r.day+")");ok(r.pop&&r.opts>=2&&r.opts<=4&&r.price,"it opens as one popup with "+r.opts+" answers, each with its price ("+r.kick+")");ok(r.sw,"the popup fits the screen");ok(r.need,"it waits in Needs you until it is answered");
await p.screenshot({path:'shots/v68_decision.png'});

r=await p.evaluate(()=>{const M=$("#modal"),c=G.v68.cur,Q=q68(c),i=Q.o.findIndex(o=>!can68(o.fx)),fx=Q.o[i].fx,/* v151: the name is a bar in levels since v115 - read the bar, never G.rep23 */pts=ax=>{const S=G.v115[ax];let q=S.bar;for(let k=0;k<S.lv;k++)q+=cost115(k);for(let k=S.lv;k<0;k++)q-=cost115(k);return q;},sg=(dl,f)=>f?Math.sign(dl)===Math.sign(f):Math.abs(dl)<.05,b={d:G.dirty,c:clean(),U:pts("U"),L:pts("L")};M.querySelector(`[data-o68="${i}"]`).click();
	const h=G.v68.hist[G.v68.hist.length-1],P=M.querySelector(".p62.d68");return {done:G.v68.cur===null&&!!h&&h.o===i&&h.id===c.id,stamp:!!P&&!!P.querySelector(".o68.me .stp68"),noBtn:P.querySelectorAll("[data-o68]").length===0,
		money:Math.round(G.dirty-b.d)===(fx.dirty||0)&&Math.round(clean()-b.c)===(fx.clean||0),rep:sg(pts("U")-b.U,fx.U||0)&&sg(pts("L")-b.L,fx.L||0),need:needsAll64().some(x=>x.go&&x.go[0]==="dec68"),t:h&&h.t};});
ok(r.done&&r.stamp&&r.noBtn,"the answer is stamped and remembered ("+r.t+")");ok(r.money&&r.rep,"the price on the card is exactly what was paid");ok(!r.need,"Needs you lets it go");
await p.screenshot({path:'shots/v68_stamped.png'});
r=await p.evaluate(()=>{const M=$("#modal");M.querySelector("#hs68").click();const L=M.querySelectorAll(".h68 [data-h68]").length;M.querySelector(".h68 [data-h68]").click();const back=!!M.querySelector(".d68 .stp68");M.classList.remove("on");const k=G.v68.hist.length;for(let i=0;i<10;i++){G.t+=1;dayTick(Math.floor(G.t));}return {L,back,one:G.v68.cur===null&&G.v68.hist.length===k};});
ok(r.L===1&&r.back,"📜 Past decisions lists it and opens it again, stamped");ok(r.one,"never a second question in the same month");

/* twelve more months: twelve different decisions; an unanswered one goes to the Consigliere */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const start=G.v68.hist.length;let auto=0,guard=0,held=0;const fit=[];while(G.v68.hist.length<start+12&&guard++<600){G.t+=1;const d=Math.floor(G.t);if(G.v68.hist.length===start+2&&!G.v68.cur)G.dirty=clean()*5+60000;/* cash piles up: a decision about it must come */dayTick(d);$("#modal").classList.remove("on");
		const c=G.v68.cur;if(c){const D=DEC68[c.id];if(D.s)fit.push(D.when(c.c));if(G.v68.hist.length%3===1&&c.w113==null)c.w113=d;/* v113b: leave this one 40 days: nobody answers it for us */
			if(c.w113!=null&&d-c.w113<40){}else{if(c.w113!=null)held++;const Q=q68(c);answer68(Q.o.findIndex(o=>!can68(o.fx)));}}}
	const H=G.v68.hist.slice(start),ids=H.map(h=>h.id),ks=H.map(h=>h.k);auto=H.filter(h=>h.auto).length;return {n:H.length,uniq:new Set(ids).size,months:new Set(ks).size,auto,held,fit:fit.every(Boolean),sit:fit.length,ids:ids.join(",")};});
ok(r.n===12&&r.months===12,"twelve months, one decision each");ok(r.uniq===12,"twelve different decisions: "+r.ids);ok(r.sit>=1&&r.fit,"the ones about what is happening fit the moment ("+r.sit+")");ok(r.auto===0&&r.held>=2,"v113b: left unanswered, it waits past the month — nobody answers for us ("+r.held+" waited 40 days, "+r.auto+" auto)");

r=await p.evaluate(()=>{G.v68.cur=null;const c=ctx68();G.v68.cur={id:"feast",k:mk36(Math.floor(G.t)),d:Math.floor(G.t),c};const sv={d:G.dirty,c:G.cash,b:G.bank};G.dirty=0;G.cash=0;G.bank=0;dec68();const M=$("#modal"),off=M.querySelectorAll(".off68").length,free=M.querySelectorAll("[data-o68]").length,no=answer68(0);G.dirty=sv.d;G.cash=sv.c;G.bank=sv.b;M.classList.remove("on");G.v68.cur=null;return {off,free,no};});
ok(r.off===2&&r.free===1&&r.no===null,"an answer you cannot pay is closed, the free one stays open");

/* small rewards */
r=await p.evaluate(async()=>{G.dirty=1e5;/* v275 writes large sums short: a small one shows every step */renderTop();await new Promise(r=>setTimeout(r,900));const b=$("#sDirty"),end0=b.firstChild.nodeValue;G.dirty+=250000;renderTop();const st=b.closest(".stat").classList.contains("up68");await new Promise(r=>setTimeout(r,150));const mid=b.firstChild.nodeValue;renderTop();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const mid2=b.firstChild.nodeValue;await new Promise(r=>setTimeout(r,900));renderTop();const end=b.firstChild.nodeValue;
	const n=s=>+s.replace(/[^0-9.-]/g,"")*(/B/.test(s)?1e9:/M/.test(s)?1e6:/K/.test(s)?1e3:1);return {st,up:n(mid)>n(end0)&&n(mid)<n(end)&&n(mid2)<n(end),fin:Math.abs(n(end)-G.dirty)<=Math.max(1,G.dirty*.02),off:!b.closest(".stat").classList.contains("up68")};});
ok(r.st&&r.up,"money counts up in the top bar when it arrives");ok(r.fin&&r.off,"and ends on the real number");
r=await p.evaluate(()=>{stamp68("DEAL CLOSED");const a=!!$("#fx68 .st68");flash68();const f=!!$("#fx68 .fl68");const cs=getComputedStyle($("#fx68"));return {a,f,pe:cs.pointerEvents,wr:/* v82 wraps accept36 (the term and the end date), v167 again (the contact, with _a.apply); the stamp is still called inside */(/stamp68/.test(String(accept36))||/_a\.(call|apply)\(/.test(String(accept36)))&&/stamp68/.test(String(sold45))&&/flash68/.test(String(PY78))};});
ok(r.a&&r.f&&r.pe==="none","the stamp and the gold flash draw above the screen and take no clicks");ok(r.wr,"a closed deal, a sale and a Path step call them");
await p.waitForTimeout(2000);r=await p.evaluate(()=>$("#fx68").children.length);ok(r===0,"they clean up after themselves");

/* reduced motion: nothing moves */
const c2=await b.newContext({viewport:{width:2560,height:1440},reducedMotion:'reduce'});const p2=await c2.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));
await p2.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p2.waitForFunction(()=>typeof G!=='undefined'&&G);await p2.waitForTimeout(400);
r=await p2.evaluate(()=>{$("#modal").classList.remove("on");pause();renderTop();stamp68("X");flash68();G.dirty+=90000;renderTop();const f=$("#fx68");return {none:!f||f.children.length===0,txt:$("#sDirty").firstChild.nodeValue.replace(/[^0-9]/g,"")===String(Math.round(G.dirty)),up:!!$(".stat.up68")};});
ok(r.none&&r.txt&&!r.up&&e2.length===0,"reduced motion: no stamp, no flash, no counting");await c2.close();

/* an old save */
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.v68;const u=upgrade(s);return !!u.v68&&Array.isArray(u.v68.hist)&&u.v68.cur===null;});
ok(r,"a save without v68 loads and gets its state");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
