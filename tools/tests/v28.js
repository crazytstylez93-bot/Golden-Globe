const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.type()+' '+m.text().slice(0,200));});
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const shot=async n=>{await p.waitForTimeout(400);await p.screenshot({path:'shots/v28_'+n+'.png'});};
const r=await p.evaluate(()=>{pause();storyShow=function(){};$('#modal').classList.remove('on');const o=[];G.cash+=5e7;G.dirty+=2e7;G.ui.sec26=G.ui.sec26||{};
 ["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Lou Bianchi","Vic Moreno","Nick Ferro","Joe Lupo","Al Conti","Sam Riva","Dino Pace","Rico Vela"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);});
 const run=n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}$('#modal').classList.remove('on');};
 const dists=DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id);let nb=0;
 for(const S of SPECS){for(const d of dists.slice(0,8)){try{if(specFits(S,d)){buyBuilding(S.id||S,d);nb++;}}catch(e){}}if(nb>50)break;}
 // places abroad and California
 const pl=allPlaces23().filter(r=>r.lon!=null).slice(0,40);let na=0;for(const r of pl){for(const S of SPECS.filter(s=>["wh","lab","farm"].includes(s.k))){try{if(specFits(S,r.id)){buyBuilding(S.id,r.id);na++;break;}}catch(e){}}}
 (G.own||[]).forEach(x=>x.ready=0);o.push("own "+G.own.length+" abroad "+na);
 // crews: open in several districts
 const traps=G.own.filter(x=>x.k==="trap"&&GEO.dist[x.dist]);o.push("traps "+traps.length);
 G.stash.coke=50;let nc=0;for(const t of traps.slice(0,6)){try{const idle=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");newCrew25(t.dist,{hustler:idle[0],house:t.id,prod:"coke",pur:0,tier:0,arm:1,veh:""});nc++;}catch(e){o.push("crew err "+e.message);}}
 o.push("crews "+((G.sc24.crews||[]).length));
 (G.sc24.crews||[]).forEach((c,i)=>{c.earnM=1000*(i+1);});run(40);
 o.push("lm28 "+(G.sc24.crews||[]).map(c=>c.lm28).join(","));
 G.v26.rt={0:1,3:1,4:1,8:1};G.v27.sz={sa:Math.floor(G.t)};
 o.push("items "+items28().length+" lines "+lines28().length);
 o.push("top "+[...topCrews28()].length);
 o.push("mo "+JSON.stringify(G.v28.mo));
 showTab("map");setLevel("world");return o;});
console.log(r.join('\n'));
await shot("world");
await p.evaluate(()=>{const b=document.querySelector('[data-fb28="crew"]');b.click();});await shot("world_crew");
await p.evaluate(()=>{document.querySelector('[data-fb28="log"]').click();});await shot("world_log");
await p.evaluate(()=>go23("cont:na"));await shot("cont");
await p.evaluate(()=>go23("cont:eu"));await shot("cont_eu");
await p.evaluate(()=>go23("usa"));await shot("usa");
await p.evaluate(()=>go23("state:California"));await shot("state");
await p.evaluate(()=>{go23("city");});await p.waitForTimeout(500);
await p.evaluate(()=>{const F=F28();F.crew.on=1;G.ui.fly28="crew";changed28();});await shot("city_crew");
await p.evaluate(()=>{G.ui.fly28="emp";changed28();});await shot("city_emp");
await p.evaluate(()=>{const F=F28();F.prob.on=1;G.ui.fly28="prob";changed28();});await shot("city_prob");
await p.evaluate(()=>{const F=F28();F.prob.on=0;F.heat.on=1;G.ui.fly28=null;changed28();});await shot("city_heat");
// hover card on a crew
const hv=await p.evaluate(()=>{const n=document.querySelector('#gF28 .cr28.top')||document.querySelector('#gF28 .cr28');if(!n)return "no crew marker";const r=n.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2];});
console.log("crew marker "+JSON.stringify(hv));if(Array.isArray(hv)){await p.mouse.move(hv[0],hv[1]);await shot("hover");}
// remembered per level
const mem=await p.evaluate(()=>{setLevel("world");const w=JSON.stringify(F28().crew.on);setLevel("city");return [w,F28().heat.on,F28().crew.on];});console.log("memory world crew / city heat / city crew "+mem);
// seal click drills
const dr=await p.evaluate(()=>{setLevel("world");draw28(1);const s=document.querySelector('#f28 .sl28');if(!s)return "no seal";const k=s.dataset.go28;s.dispatchEvent(new MouseEvent('click',{bubbles:true}));return k+" → "+G.ui.level;});console.log("seal: "+dr);
// top bar
console.log(await p.evaluate(()=>[$("#sDirty").textContent,$("#sClean").textContent,$("#sLeg28").textContent,$("#sUnd28").textContent].join(" | ")));
await p.evaluate(()=>{showTab("ops");});await shot("topbar");
console.log(errs.slice(0,20).join('\n'));await b.close();})();
