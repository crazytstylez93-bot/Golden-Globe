/* v73: the Budget side by side (two columns, bars, OK / LOW / HIGH chips, folding rows, this month's bar), the product chain
   stage I → V on Farms, Labs and Research, the research tree as two chains; everything on one view. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};celebrate=function(){};showDinner33=function(){};brief64=function(){};G.cash+=5e6;G.dirty+=2e6;
	for(let i=0;i<4;i++){const D=DISTRICTS.filter(d=>GEO.dist[d.id])[i%5];["trap","safe","front"].forEach(k=>{const S=SPECS.find(s=>s.k===k&&specFits(s,findPlace(D.id))[0]);try{if(S)buyBuilding(S.id,D.id);}catch(e){}});}G.own.forEach(o=>o.ready=0);for(let i=0;i<95;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;

r=await p.evaluate(()=>{delete G.ui.b62;manage("fin","The Budget");const v=$("#v-fin"),u=G.ui.b62,cols=[...v.querySelectorAll(".sb73 .co73")],R=cols.map(c=>c.getBoundingClientRect());const D=per62(u.p),ti=rows62(D.inc,INP62,IN36).reduce((s,x)=>s+x.v,0),tc=rows62(D.out,OUTP62,OUT14).reduce((s,x)=>s+x.v,0);
	return {m:u.m,cols:cols.length,side:R.length===2&&Math.abs(R[0].top-R[1].top)<2&&R[0].right<=R[1].left,inc:cols[0]?cols[0].querySelectorAll(".rw73").length:0,out:cols[1]?cols[1].querySelectorAll(".rw73").length:0,ti:cols[0]&&cols[0].querySelector(".ch73 b").textContent===money(ti),tc:cols[1]&&cols[1].querySelector(".ch73 b").textContent===money(tc),ni:rows62(D.inc,INP62,IN36).filter(x=>Math.round(x.v)>0).length,no:rows62(D.out,OUTP62,OUT14).filter(x=>Math.round(x.v)>0).length,bars:v.querySelectorAll(".rw73 .br73 i").length,chip:!!v.querySelector('[data-bm62="both"].on'),fit:v.scrollHeight-v.clientHeight<=2&&v.scrollWidth-v.clientWidth<=2,tut:/Side by side/.test(TUTOR["fin|The Budget"])};});
ok(r.m==="both"&&r.cols===2&&r.side,"the Budget opens side by side: Earnings left, Costs right");ok(r.inc>0&&r.out>0&&r.inc===r.ni&&r.out===r.no&&r.bars===r.inc+r.out,"a row and a bar per pillar with money in it ("+r.inc+" + "+r.out+")");ok(r.ti&&r.tc,"each column's total is the book's total");ok(r.chip&&r.fit&&r.tut,"the chip is lit, the page fits one view, the ⓘ explains it");
r=await p.evaluate(()=>{const M=month73(),v=$("#v-fin"),B=v.querySelector(".mb73");return {bar:!!B,seg:B?B.querySelectorAll(".mt73 i").length:0,chip:B?B.querySelector(".c62").textContent:"",ok:M.ok,sum:M.spent>=0&&M.todo>=0&&M.free>=0,free:M.free===Math.max(0,M.have-M.todo)};});
ok(r.bar&&r.seg===3&&r.sum&&r.free,"this month's bar: spent, still to pay, free");ok(r.chip===(r.ok?"OK":"LOW"),"its chip says "+r.chip);
r=await p.evaluate(()=>{const v=$("#v-fin"),rows=[...v.querySelectorAll(".rw73:not(.zero)")];if(!rows.length)return null;const k=rows[0].dataset.bo73;rows[0].click();const v2=$("#v-fin"),fo=v2.querySelector(".fo73"),n=fo?fo.children.length:0;const open=!!G.ui.b62.o[k];v2.querySelector(`[data-bo73="${k}"]`).click();return {k,open,n,closed:!$("#v-fin").querySelector(".fo73"),fit:$("#v-fin").scrollHeight-$("#v-fin").clientHeight<=2};});
ok(r&&r.open&&r.n>=1&&r.closed&&r.fit,"a click on a row opens its book lines and closes them again ("+(r&&r.k)+")");
/* chips need a period before */
r=await p.evaluate(()=>{const P=prev73("1m"),a=chip73("inc",50,100),b=chip73("inc",100,100),c=chip73("out",130,100),d=chip73("out",100,100),e=chip73("inc",5,null);return {P:!!P,a:/LOW/.test(a),b:/OK/.test(b),c:/HIGH/.test(c),d:/OK/.test(d),e:e===""};});
ok(r.P&&r.a&&r.b&&r.c&&r.d&&r.e,"chips: LOW under 80% of the period before, HIGH over 120%, OK otherwise, none without a period before");
await p.screenshot({path:'shots/v73_budget.png'});
r=await p.evaluate(()=>{const v=$("#v-fin");v.querySelector('[data-bm62="out"]').click();const a=!!$("#v-fin").querySelector(".rw62")&&!$("#v-fin").querySelector(".sb73");$("#v-fin").querySelector('[data-bm62="both"]').click();return {a,b:!!$("#v-fin").querySelector(".sb73")};});
ok(r.a&&r.b,"Income / Costs / Profit still work, and back to side by side");

/* the chain */
r=await p.evaluate(()=>{const out={};["Farms","Labs","Research"].forEach(s=>{manage("ops",s);const v=$("#v-ops"),c=v.querySelector(".cn73");out[s]=c?{n:c.querySelectorAll(".st73").length,ar:c.querySelectorAll(".ar73").length,on:(c.querySelector(".st73.on span")||{}).textContent||"",rom:[...c.querySelectorAll(".st73 i")].map(x=>x.textContent).join(" "),fit:v.scrollHeight-v.clientHeight<=2&&v.scrollWidth-v.clientWidth<=2}:null;});
	manage("ops","Labs");[...$("#v-ops").querySelectorAll(".st73")][4].click();out.go=G.ui.tab+"/"+sec69("ops");return out;});
ok(r.Farms===null||r.Farms.n===5,"Farms: the chain, or the picture while there is no land (v198)");ok(["Labs","Research"].every(s=>r[s]&&r[s].n===5&&r[s].ar===4&&r[s].rom==="I II III IV V"&&r[s].fit),"Labs and Research carry the chain I → V on one view");ok((!r.Farms||/Farms/.test(r.Farms.on))&&/Labs/.test(r.Labs.on)&&/Research/.test(r.Research.on),"the stage you are on is lit");ok(r.go==="ops/The Flow","a stage is a link (V → "+r.go+")");
r=await p.evaluate(()=>{manage("ops","Research");const v=$("#v-ops"),T=v.querySelector(".tr73"),L=T?[...T.querySelectorAll(".ln73")]:[];const nodes=L.map(l=>[...l.querySelectorAll(".nd73")].map(n=>n.querySelector("i").textContent).join(" "));const first=T&&T.querySelector('.nd73[data-lc56node="discovery"]');if(first)first.click();const pop=$("#modal").classList.contains("on");$("#modal").classList.remove("on");
	return {lines:L.length,nodes,old:!!v.querySelector(".lc56tree"),pop,state:T?[...T.querySelectorAll(".nd73")].every(n=>/done|run|open|lock/.test(n.className)&&n.querySelector(".pb73 u")):false};});
ok(r.lines>=8&&r.nodes.every(n=>/^I( II)?( III)?( IV)?$/.test(n))&&!r.old,"research is one line per kind (v83), phases I → IV with a progress bar");ok(r.pop&&r.state,"a stage opens the old research window");
await p.screenshot({path:'shots/v73_research.png'});
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.ui.b62;const u=upgrade(s);return !!u;});ok(r,"an old save loads");
ok(errs.length===0,"no page errors "+errs.slice(0,3).join(" | "));await b.close();})();
