/* v49: the person page — the grid fits the screen, the panels open and ✕ / Esc close only the panel, the traits column with
   three-sentence tips, traits ease or rule out boosts (canB40 / hasB40), the spouse stacks with Close back, ◀ ▶, a child, an official,
   a gang member, the Full card, the map window keeps the old profile. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const info=()=>p.evaluate(()=>{const P=$("#modal.on .pop");if(!P)return null;const R=P.getBoundingClientRect();const ov=P.querySelector(".ov49");return {n:P.dataset.n40,pf49:P.classList.contains("pf49"),t:R.top,b:R.bottom,l:R.left,r:R.right,ov:ov&&!ov.hidden?P.querySelector("#ot49").textContent:""};});
const P0="Uncle Paolo Virelli";
/* 1. the layout fits */
await p.evaluate(n=>prof24(n),P0);r=await info();ok(r&&r.pf49&&r.t>=0&&r.b<=1440&&r.l>=0&&r.r<=2560,"the person page fits the screen "+JSON.stringify(r));
r=await p.evaluate(()=>["hd49","c1-49","c2-49","c3-49","fm49","b1-49","b2-49"].every(c=>$("#modal ."+c)));ok(r,"header, picture, spouse, skills, family, story and the five buttons");
r=await p.evaluate(()=>{const P=$("#modal .pop.pf49");const bx=[...P.querySelectorAll(".pg49>*:not(.nt49)")].map(e=>e.getBoundingClientRect()).filter(R=>R.width>0);let n=0;for(let i=0;i<bx.length;i++)for(let j=i+1;j<bx.length;j++){const a=bx[i],c=bx[j];if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)n++;}return n;});ok(r===0,"no boxes overlap ("+r+")");
/* 2. traits column */
r=await p.evaluate(()=>{const T=[...$$("#modal .sw49 .ti49")];return {n:T.length,tips:T.map(t=>(t.dataset.tip||"").split(/(?<=\.)\s+(?=[A-Z])/).length),svg:T.every(t=>t.querySelector("svg circle"))};});
ok(r.n>0&&r.svg,"traits sit as round icons in the skills box ("+r.n+")");ok(r.tips.every(x=>x>=3),"every trait has a three-sentence tip "+JSON.stringify(r.tips));
r=await p.evaluate(()=>{const t=trTxt49("hothead",1);return /rules out .* boost/.test(t)&&/clashes with|gets on with/.test(t);});ok(r,"the tip names the boost and the people it clashes or gets on with");
/* 3. traits in the mechanics */
r=await p.evaluate(()=>{const n=G.crew[0]==="Luis Virelli"?"Uncle Paolo Virelli":G.crew[0];const T=G.v44.tr[n]=G.v44.tr[n]||{};const keep=JSON.stringify(T);
	Object.keys(T).forEach(k=>delete T[k]);T.hothead=1;try{SKC32&&(SKC32.k="")}catch(e){};const blocked=!canB40(n,"lead");
	Object.keys(T).forEach(k=>delete T[k]);Object.assign(T,JSON.parse(keep));return {blocked,ease:Object.keys(TB49).length};});
ok(r.blocked,"a Hothead can't take the Leader boost");ok(r.ease>=20,"every trait maps to a boost ("+r.ease+")");
/* 4. panels and ✕ / Esc */
await p.click("#modal .nb40");r=await info();ok(r&&r.ov,"the name opens the social panel ("+(r&&r.ov)+")");
await p.click("#modal #ox49");r=await info();ok(r&&!r.ov&&r.n===P0,"✕ closes only the panel");
await p.click('#modal [data-pan49="st"]');await p.keyboard.press("Escape");r=await info();ok(r&&!r.ov&&r.n===P0,"Esc closes only the panel");
for(const k of ["h","b","c","e"]){await p.evaluate(k=>document.querySelector(`#modal [data-pan49="${k}"]`).click(),k); /* v205: h, b and c left the rail, their panels still open */r=await info();ok(r&&r.ov,"panel "+k+" opens ("+(r&&r.ov)+")");await p.click("#modal #ox49");}
await p.click('#modal [data-t49="rel"]');r=await p.evaluate(()=>$("#modal .fm49").textContent.length>10);ok(r,"the Relations tab");
/* 5. spouse stacks */
r=await p.evaluate(()=>!!$("#modal button.sp49"));if(r){await p.click('#modal button.sp49');r=await info();ok(r&&r.n!==P0,"the spouse opens their own page");await p.click("#modal .bk32 .bb110");await p.waitForTimeout(100);r=await info();ok(r&&r.n===P0,"◀ BACK in the banner returns to "+P0+" (v110: Close shuts every card)");}
if(await p.evaluate(()=>{const b=$('#modal [data-h75="1"]');return !!b&&!b.disabled;})){await p.click('#modal [data-h75="1"]');r=await info();ok(r&&r.n&&r.n!==P0,"▶ goes forward to the person opened before (v75 history)");}
/* 6. child, official, gang, Luis */
r=await p.evaluate(()=>{const k=Object.values(G.fam22.p).find(x=>age22(x)<12);prof24(k.n);return /Too young|A child/.test($("#modal .pop").textContent);});ok(r,"a child: family only");
r=await p.evaluate(()=>{prof24(W2.bribes[3].n);return !!$("#modal .pop.pf49");});ok(r,"an official gets the page");
r=await p.evaluate(()=>{const P=W.people[0];G.known[P.id]=1;prof24(P.name);return !!$("#modal .pop.pf49");});ok(r,"a gang member gets the page");
r=await p.evaluate(()=>{prof24("Luis Virelli");return !!$("#modal .pop.pf49");});ok(r,"Luis gets the page");
r=await p.evaluate(()=>{const gone=!$("#full49");OLD49=1;prof24("Luis Virelli");return gone&&!!$("#modal .pop.pf40")&&!$("#modal .pop.pf49");});ok(r,"no 🗂️ Full card button (v105); OLD49 still shows the v40 layout");await p.evaluate(()=>{OLD49=0;$("#modal").classList.remove("on");});
/* 7. the map window keeps the old profile */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForFunction(()=>typeof G!=='undefined'&&G).catch(()=>{});await mw.waitForTimeout(800);
r=await mw.evaluate(n=>{try{prof24(n);}catch(e){return "err "+e.message;}return !$("#modal .pop.pf49");},P0);ok(r===true,"the map window keeps the old profile");await mw.close();
ok(errs.length===0,"no page errors "+errs.join(" | "));await b.close();})();
