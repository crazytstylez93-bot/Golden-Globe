// v197 (Session 114): the rule repairs of the tab check.
// 1. Drug Prices: no text under 12 px on the screen, the profit matrix stands beside the tiers, the page fits; opening a second drug closes the first.
// 2. Street Gang Rankings: the bar's text is 12 px or more on the screen and not cut; the page fits; with a hundred outfits no card cuts its standing or its bar.
// 3. Menu: the title carries the tutorial ⓘ; About names the build.
// 4. The pages the tab check called too tall fit when they are opened the game's own way; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const p=await b.newPage({viewport:{width:2560,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');});
// the smallest text of a page, in screen pixels
const small=t=>p.evaluate(t=>{const v=document.querySelector("#v-"+t),V=v.getBoundingClientRect();const w=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n,mn=99,who="";
 while(n=w.nextNode()){const tx=n.nodeValue.trim();if(!tx)continue;const e=n.parentElement;if(!e||!e.getClientRects().length)continue;const R=e.getBoundingClientRect();if(R.width<1||R.height<1||R.top>V.bottom)continue;const cs=getComputedStyle(e);if(cs.visibility==="hidden"||+cs.opacity===0)continue;
  const f=parseFloat(cs.fontSize)*(e.currentCSSZoom||1);if(f<mn){mn=f;who=e.tagName+"."+e.className+" “"+tx.slice(0,20)+"”";}}
 return {mn:Math.round(mn*10)/10,who,over:over71(v)};},t);
// 1
await p.evaluate(()=>{G.ui.p36={coke:1};manage("ops","Drug Prices");});await p.waitForTimeout(700);
let r=await small("ops");T(r.mn>=11.9&&r.over<=2,"Drug Prices: no text under 12 px, the page fits "+JSON.stringify(r));
r=await p.evaluate(()=>{const g=document.querySelector("#v-ops [data-p36][open] .dg197");if(!g)return null;const a=g.children[0].getBoundingClientRect(),c=g.children[1].getBoundingClientRect();return {side:c.left>=a.right-1,top:Math.abs(a.top-c.top)<4,t:g.querySelectorAll("table").length,open:document.querySelectorAll("#v-ops [data-p36][open]").length};});
T(r&&r.side&&r.top&&r.t===2&&r.open===1,"the profit matrix stands beside the tiers "+JSON.stringify(r));
r=await p.evaluate(async()=>{const d=document.querySelector('#v-ops [data-p36="heroin"]');d.querySelector("summary").click();await new Promise(z=>setTimeout(z,400));return {open:[...document.querySelectorAll("#v-ops [data-p36][open]")].map(e=>e.dataset.p36),ui:G.ui.p36};});
T(r.open.length===1&&r.open[0]==="heroin"&&r.ui.heroin===1&&!r.ui.coke,"opening a second drug closes the first "+JSON.stringify(r));
r=await small("ops");T(r.mn>=11.9&&r.over<=2,"and the page still fits at full text size "+JSON.stringify(r));
await p.evaluate(()=>{renderPage("ops");});await p.waitForTimeout(500);
r=await p.evaluate(()=>[...document.querySelectorAll("#v-ops [data-p36][open]")].map(e=>e.dataset.p36));T(r.length===1&&r[0]==="heroin","a redraw keeps the one that was opened "+JSON.stringify(r));
// 2
await p.evaluate(()=>manage("under","Street Gang Rankings"));await p.waitForTimeout(700);
r=await small("under");T(r.mn>=11.9&&r.over<=2,"Street Gang Rankings: no text under 12 px, the page fits "+JSON.stringify(r));
r=await p.evaluate(()=>{const U=[...document.querySelectorAll("#v-under .pb82 u")].filter(e=>e.getClientRects().length);return {n:U.length,cut:U.filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).length};});
T(r.n>0&&r.cut===0,"no bar cuts its text "+JSON.stringify(r));
r=await p.evaluate(()=>{const A=[...document.querySelectorAll("#v-under .rg82 .rc82")],C=A.filter(c=>c.offsetHeight);return {n:A.length,vis:C.length,more:!!document.querySelector("#v-under .mr266 .nx266"),cut:C.filter(c=>c.scrollHeight>c.clientHeight+1).length,out:C.filter(c=>{const B=c.querySelector(".pb82"),L=c.querySelector(".rl82");if(!B||!L)return 1;const R=c.getBoundingClientRect(),b=B.getBoundingClientRect(),l=L.getBoundingClientRect();return b.bottom>R.bottom+.5||l.bottom>R.bottom+.5||b.width<20||(l.right>b.left+1&&l.bottom>b.top+1)||!c.querySelector("button.rh82").offsetParent||!/\d/.test(B.textContent);}).length};});
T(r.n>=50&&(r.vis===r.n||r.vis>=12&&r.more)&&r.cut===0&&r.out===0,"a hundred outfits on one view: no card cuts its standing or its power bar "+JSON.stringify(r));
// 3
await p.evaluate(()=>showTab("menu"));await p.waitForTimeout(500);
r=await p.evaluate(()=>{const i=document.querySelector("#v-menu h2 .ii.tut");return {n:document.querySelectorAll("#v-menu h2 .ii").length,tip:i?i.dataset.tip.length:0,same:i&&i.dataset.tip===TUTOR["menu|Menu"],build:BUILD_ID,about:/Golden Globe v(19[7-9]|[2-9]\d\d)/.test(document.querySelector("#v-menu").innerText),save:!!document.querySelector("#mSave")};});
T(r.n===1&&r.tip>200&&r.same&&r.save,"Menu: one tutorial ⓘ at the title "+JSON.stringify(r));
T(/^v(19[7-9]|[2-9]\d\d)/.test(r.build)&&r.about,"About names the build "+r.build);
// 4
for(const a of [["fin","Non-Profits"],["missions","Goals"],["crew","Organigram"],["missions","Conquest"]]){await p.evaluate(a=>manage(a[0],a[1]),a);await p.waitForTimeout(700);
 r=await p.evaluate(a=>{const v=document.querySelector("#v-"+a[0]);return {over:over71(v),on:v.classList.contains("on"),sub:G.ui.sub[a[0]]};},a);T(r.on&&r.over<=2,a[1]+" fits "+JSON.stringify(r));}
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v197: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
