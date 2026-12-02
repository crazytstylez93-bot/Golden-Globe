const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const r=await p.evaluate(()=>{pause();storyShow=function(){};$('#modal').classList.remove('on');const o=[];G.cash+=5e7;G.dirty+=2e7;G.rep.fear=40;G.stash.coke=300;G.stash.meth=200;G.ui.sec26=G.ui.sec26||{};
 const C=cands30();o.push("candidates LA "+C.length);const c1=C.sort((a,b)=>b.chB-a.chB)[0];const p0=facPower(c1.dist,c1.f),b0=b17Power(c1.dist);
 let tries=0;while(G.v30.aff.length<1&&tries++<6){const c=cands30().filter(x=>!x.cd).sort((a,b)=>b.chB-a.chB)[0];flip30(c.key,"buy");$('#modal').classList.remove('on');}
 const a=G.v30.aff[0];o.push("flipped: "+(a?a.n+" · "+a.mem+" men · cap "+cap30(a).toFixed(1)+" kg/wk":"none"));
 if(a){o.push("gang power "+p0.toFixed(2)+" → "+facPower(a.dist,a.f).toFixed(2)+(a.dist===c1.dist&&a.f===c1.f?"":" (other set)")+"; Bone 17 power "+b0.toFixed(2)+" → "+b17Power(a.dist).toFixed(2));}
 for(let i=0;i<20;i++){const c=cands30().filter(x=>!x.cd&&x.canL).sort((a,b)=>b.chL-a.chL)[0];if(!c)break;flip30(c.key,i%2?"lean":"buy");$('#modal').classList.remove('on');}
 o.push("sets "+G.v30.aff.length+" people under us "+people30());
 const d0=G.dirty,s0=G.stash.coke+G.stash.meth;for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}
 o.push("40 days: dirty +"+Math.round(G.dirty-d0)+", stash −"+(s0-G.stash.coke-G.stash.meth).toFixed(1)+" kg, tops "+G.v30.aff.filter(x=>x.top).length+", lvl "+Math.max(...G.v30.aff.map(x=>x.lvl)));
 o.push("map items "+items28().filter(x=>x.k==="aff").length+", goal aff_n "+gVal27(GOAL27.find(g=>g.id==="aff_n")));
 // starve them: empty the stash and run 3 months
 G.stash={};const n0=G.v30.aff.length;for(let i=0;i<100;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}
 o.push("starved 100 days: sets "+n0+" → "+G.v30.aff.length);
 return o;});
console.log(r.join("\n"));
await p.evaluate(()=>{G.stash.coke=200;for(let i=0;i<6;i++){const c=cands30().filter(x=>!x.cd).sort((a,b)=>b.chB-a.chB)[0];if(c)flip30(c.key,"buy");$('#modal').classList.remove('on');}for(let i=0;i<35;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');}
 G.ui.sub.under="Power";G.ui.sec26["under|Power"]="Affiliates";showTab("under");renderPage("under");});
await p.waitForTimeout(300);await p.screenshot({path:'shots/v30_aff.png'});
await p.evaluate(()=>{showTab("map");setLevel("city");const F=F28();F.crew.on=1;G.ui.fly28="crew";changed28();});await p.waitForTimeout(500);await p.screenshot({path:'shots/v30_map.png'});
const hv=await p.evaluate(()=>{const n=document.querySelector('#gF28 .aff30');if(!n)return null;const r=n.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2];});
console.log("card: "+await p.evaluate(()=>{const a=G.v30.aff[0];hcShow28("i:a:"+a.id,null,1);return $("#hc28").innerText.slice(0,160).replace(/\n/g," | ");}));await p.screenshot({path:'shots/v30_hover.png'});
await p.evaluate(()=>{G.ui.sub.under="Who's Who";G.ui.sec26["under|Who's Who"]="Cards";showTab("under");renderPage("under");});console.log("cards lost: "+await p.evaluate(()=>$$(".lost30").length));
console.log(errs.join("\n")||"no errors");await b.close();})();
