/* v51: marriages inside the bloodline (cousins, uncle / aunt with niece / nephew yes; siblings, half-siblings, parents, grandparents no),
   outcome popups for blackmail, frame and an accepted bribe (six sentences from the pools, flavoured by the way and the findings),
   Close returns to the popup underneath, a month runs, old saves get G.v51. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
r=await p.evaluate(()=>!!(G.v51&&G.v51.out));ok(r,"G.v51 exists");
/* 1. the bloodline */
r=await p.evaluate(()=>{const P=G.fam22.p,M="Marco Virelli",A="Angelo Virelli",F="Francesco “Frankie” Virelli",S=SOFIA22,MT="Mateo Virelli",PA=PAOLO22,T="Toni Virelli";
	const o={sib:close51(M,A),cousin:close51(M,F),line:line51(M,F),aunt:close51(S,M),parent:close51(PA,M),gp:close51(NONNA22,M),sisters:close51(NONNA22,LUCIA22),cousinT:P[T]?close51(M,T):"no Toni"};
	/* a half-sibling */const h="Half Test Virelli";famAdd22({n:h,b:Math.floor(G.t-25*365.25),par:[PA],g:2,att:0,from:"born",who:"test",job:"—"},70);o.half=close51(h,M);
	/* two single adult cousins can wed */P[F].sp="";P[M].sp="";Object.keys(G.v44.sp).forEach(k=>{if(k===M||k===F)delete G.v44.sp[k];});
	/* v53b: only a man and a woman marry — take a female cousin */const W=Object.values(P).map(p=>p.n).find(n=>gender53(n)==="f"&&line51(M,n)&&romance44(n)&&Math.abs(age44(M)-age44(n))<=V44.ageGap+6)||F;P[W].sp="";window.W51=W;o.W=W;
	o.wed=canWed44(M,W);o.wedSib=canWed44(M,A);o.cand=cands44(M).some(x=>x.n===W&&/bloodline/.test(x.from));return o;});
console.log(JSON.stringify(r));
ok(r.sib&&r.half&&r.parent&&r.gp&&r.sisters,"siblings, half-siblings, parents, grandparents and Nonna's sister are the forbidden line");
ok(!r.cousin&&r.line&&!r.aunt,"cousins and aunt / nephew may marry");
/* v345: nobody of the family courts or marries one of the family (kin345); the line of v51 itself (line51) still reads the same */ok(r.wed===false&&r.wedSib===false,"canWed44: nobody of the family, cousins nor brothers "+r.wed+"/"+r.wedSib);ok(!r.cand,"the partner box lists no cousin");
r=await p.evaluate(()=>{const M="Marco Virelli",F=window.W51,R=G.rep.respect||0;marry44(M,F,"test");return [G.fam22.p[M].sp===F,(G.rep.respect||0)-R];});
ok(r[0]&&r[1]>=1,"a wedding inside the bloodline: married, Respect +1 "+JSON.stringify(r));
/* 2. blackmail outcome */
r=await p.evaluate(()=>{const b=W2.bribes.find(x=>x.cat==="pol"&&x.rk<=3&&!onPay(x.id));const K=k41(b);G.cash=1e8;G.dirty=1e8;b.honest=false;if(G.honest)delete G.honest[b.id];
	G.v41.mat[K]=[{w:9,s:"lens",q:4,txt:"photographs leaving a motel on Sepulveda",t:G.t},{w:6,s:"money",q:3,txt:"an offshore account",t:G.t}];
	bmPop41(b.id);const m=$("#modal");[...m.querySelectorAll(".lv42 .lc42")].forEach(x=>x.click());const before=G.v51.out.length;v340Fix();
	let tries=0,o=null;while(tries<8){G.v34.cd["b"+b.id]=0;G.v41.cd["n"+b.id]=0;if(G.honest)delete G.honest[b.id];if(onPay(b.id))delete G.payroll[b.id];delete G.v34.bm[b.id];delete G.v41.bm[b.id];
		if(!lev42(b.n).filter(f=>!f.burned).length)G.v41.mat[K].push({w:9,s:"lens",q:4,txt:"photographs leaving a motel on Sepulveda",t:G.t});SEL42={n:b.n,ids:lev42(b.n).filter(f=>!f.burned).map(f=>f.id)};
		delete G.v340.bm[bk340(b)];bmGo41(b.id,"env");o=G.v51.out[0];if(o&&o.res!=="fail")break;tries++;$("#modal").classList.remove("on");STK32.length=0;bmPop41(b.id);}
	const P=$("#modal.on .pop.o51");return {n:G.v51.out.length-before,res:o&&o.res,s:o&&o.s.length,txt:o&&o.s.join(" "),pop:!!P,stamp:P&&P.querySelector(".st51").textContent,used:P&&P.querySelectorAll(".mu51 .pill").length,stk:STK32.length};});
console.log(JSON.stringify(r));ok(r.n>=1&&r.s===6,"a blackmail writes a six-sentence outcome");ok(r.pop&&r.used>=1,"the outcome popup shows the findings used");
ok(/motel|Sepulveda|offshore|photograph/i.test(r.txt||""),"the outcome is flavoured by the material");ok(!/\{\w+\}/.test(r.txt||""),"no placeholder is left in the text");
await p.screenshot({path:'shots/v51_blackmail.png'});
await p.evaluate(()=>back110());await p.waitForTimeout(400);r=await p.evaluate(()=>!!$("#modal.on .pop.bm41"));console.log(await p.evaluate(()=>({on:$("#modal").className,c:($("#modal .pop")||{}).className,stk:STK32.length})));ok(r,"Close returns to the blackmail popup");
/* 3. frame without material: random lines */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");const b=W2.bribes.find(x=>x.cat==="law"&&x.rk<=3&&x.id!==(G.v51.out[0]||{}).id);G.v41.mat[k41(b)]=[];SEL42=null;G.v34.cd["f"+b.id]=0;
	if(G.v34)G.v34.res=(G.v34.res||0);G.rep.respect=50;G.cash=1e8;const n0=G.v51.out.length;frPop41(b.id);frGo41(b.id,"witness",[]);const o=G.v51.out[0];
	return {n:G.v51.out.length-n0,way:o&&o.way,res:o&&o.res,s:o&&o.s.length,txt:o&&o.s.join(" "),pop:!!$("#modal.on .pop.o51"),need:frSt41(b)[1]};});
console.log(JSON.stringify(r));ok(r.n===1&&r.s===6&&r.way==="A false witness","a frame writes a six-sentence outcome ("+r.res+")");ok(r.pop,"the frame outcome popup opens");
await p.screenshot({path:'shots/v51_frame.png'});
/* 4. an accepted bribe */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;const b=W2.bribes.find(x=>x.cat==="work"&&!onPay(x.id)&&!x.honest);if(G.honest)delete G.honest[b.id];G.cash=1e8;G.dirty=1e8;
	G.rep.respect=99;G.rep.fear=99;G.rep.honour=99;const n0=G.v51.out.length;approach(b.id);const o=G.v51.out[0];return {on:onPay(b.id),n:G.v51.out.length-n0,res:o&&o.res,s:o&&o.s.length,txt:o&&o.s.join(" "),pop:!!$("#modal.on .pop.o51"),need:bribeNeed(b)};});
console.log(JSON.stringify(r));ok(r.on&&r.n===1&&r.res==="bribe"&&r.s===6&&r.pop,"an accepted envelope opens a six-sentence popup");ok(!/\{\w+\}/.test(r.txt||""),"no placeholder in the bribe text");
await p.screenshot({path:'shots/v51_bribe.png'});
/* 5. the pools and every combination fills */
r=await p.evaluate(()=>{const c=count51();let bad=0;const X={n:"A B",s:"B",t:"judge",pl:"LA",who:"Tony",c:"$1",p:"$2",nw:"C D",fx:"less heat",cat:"pol",rk:2,mt:true};
	for(let i=0;i<400;i++){const r=rng("t51|"+i),k=["bm","fr","br"][i%3],way=k==="bm"?pick(r,BMC41).id:pick(r,FRC41).id,okk=r()<.5;X.res=okk?(k==="fr"?"prison":"half"):"fail";X.cat=pick(r,["pol","law","mil","work"]);
		const s=text51(k,way,okk,X,i%2?[{tg:pick(r,Object.keys(TAG42)),txt:"a thing",w:2}]:[],r);if(s.length!==6||s.some(x=>!x||/\{\w+\}/.test(x)))bad++;}return {c,bad};});
ok(r.bad===0,"400 random outcomes: six filled sentences each");ok(r.c.bm>=100&&r.c.fr>=100&&r.c.br>=100,"at least 100 hand-written lines per kind "+JSON.stringify(r.c));
/* 6. a month, an old save */
r=await p.evaluate(()=>{$("#modal").classList.remove("on");for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));}return true;});ok(r,"40 days run");
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v51;const u=upgrade(g)||g;return !!(u.v51&&u.v51.out);});ok(r,"an old save gets G.v51");
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
