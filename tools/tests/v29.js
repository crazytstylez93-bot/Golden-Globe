const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @'+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text().slice(0,200));});
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const shot=async n=>{await p.waitForTimeout(350);await p.screenshot({path:'shots/v29_'+n+'.png'});};
const page=async(t,s,sec)=>{await p.evaluate(([t,s,sec])=>{$("#modal").classList.remove("on");G.ui.sec26=G.ui.sec26||{};G.ui.sub[t]=s;if(sec)G.ui.sec26[t+"|"+s]=sec;showTab(t);renderPage(t);},[t,s,sec]);};
const r=await p.evaluate(()=>{pause();storyShow=function(){};$('#modal').classList.remove('on');const o=[];G.cash+=5e7;G.dirty+=2e7;G.ui.sec26=G.ui.sec26||{};
 ["Tony Russo","Sal Greco","Mike Dunn","Ray Ortiz","Lou Bianchi","Vic Moreno","Nick Ferro","Joe Lupo"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);});
 G.cont=G.cont||{};["sa","eu"].forEach(c=>G.cont[c]={open:1,rep:20});
 const dists=DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id);
 for(const k of ["trap","safe","wh","lab","front","hq"]){for(const d of dists.slice(0,4)){const S=SPECS.find(s=>s.k===k&&specFits(s,findPlace(d))[0]&&freeSlots(findPlace(d),k)>0);if(S)try{buyBuilding(S.id,d);}catch(e){}}}
 for(const r of REGIONS.filter(r=>["sa","eu"].includes(r.cont)).slice(0,10)){const S=SPECS.find(s=>s.k==="farm"&&specFits(s,findPlace(r.id))[0]);if(S)try{buyBuilding(S.id,r.id);}catch(e){}}
 G.own.forEach(x=>x.ready=0);o.push("own "+G.own.length+" farms "+G.own.filter(x=>x.k==="farm").length);
 const H=houses25();G.stash.coke=40;for(const t of H.slice(0,3)){const idle=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");try{newCrew25(t.dist,{hustler:idle[0],house:t.id,prod:"coke",pur:0,tier:0,arm:1,veh:""});}catch(e){o.push("crew err "+e.message);}}
 o.push("crews "+G.sc24.crews.length);
 // CEO fee via the select change
 const c0=clean()+G.dirty;return o;});
console.log(r.join("\n"));
await page("ops","Holdings");await shot("holdings");
const fee=await p.evaluate(()=>{const s=document.querySelector('select[data-hon22]');if(!s)return "no select";const opt=[...s.options].find(o=>o.value&&o.value!==s.value);if(!opt)return "no option";const m0=clean()+G.dirty;s.value=opt.value;s.dispatchEvent(new Event('change',{bubbles:true}));return "paid "+(m0-(clean()+G.dirty));});console.log("CEO fee: "+fee);
await page("ops","Holdings");await shot("holdings2");
await page("ops","Estate");await shot("estate");
await p.evaluate(()=>{const P=pkState29("est");P.cont="na";P.ctry=USA23;P.city="Los Angeles";P.dist="";renderPage("ops");});await shot("estate_la");
const pad=await p.evaluate(()=>{const id=padNew29("Sal Greco");return id+" seats "+G.est22.mgr.length;});console.log("padrone "+pad);
await p.evaluate(()=>{const P=pkState29("est");P.dist=DISTRICTS.find(d=>GEO.dist[d.id]).id;renderPage("ops");buyEst29("trap",pkPlace29(P));});await shot("estate_buy");
const bought=await p.evaluate(()=>{const n0=G.own.length;const b=document.querySelector('#modal .bob29:not(.lk)');if(b)b.click();document.querySelector('#buG').click();return (G.own.length-n0)+" new, pad map "+Object.keys(G.v29.pad).length;});console.log("estate buy: "+bought);
await p.evaluate(()=>{G.ui.et29="estate";renderPage("ops");});await shot("estate_rentals");
// upgrade modal + file
const up=await p.evaluate(()=>{const o=G.own.find(x=>x.k==="trap");upg29(o.id);return $("#modal h3").textContent;});console.log("upgrade: "+up);await shot("upgrade");
await p.evaluate(()=>{const o=G.own.find(x=>x.k==="trap");openLocation(o.id);});await shot("file_trap");
await p.evaluate(()=>{const o=G.own.find(x=>x.id==="own_h24");if(o)openLocation(o.id);});await shot("file_house");
console.log("house monthly: "+await p.evaluate(()=>[...document.querySelectorAll('.lfs29 div')].map(d=>d.textContent).join(" | ")));
await page("ops","Farms","Farms");await shot("farms");
await p.evaluate(()=>{G.ui.fb29=W25.atlas[0].id;renderPage("ops");});await shot("farms_sel");
await page("ops","Labs");await shot("labs");
await page("ops","Street","Street Lines");await shot("street");
await page("ops","Street","Street Prices");await p.evaluate(()=>{G.ui.pr29="all";renderPage("ops");});await shot("prices");
await page("ops","Stock","Cargo");await shot("stock");
await page("missions","Conquest","Conquest · Europe");await p.evaluate(()=>{G.ui.cq26="Naples";renderPage("missions");});await shot("conquest");
await p.evaluate(()=>{$("#modal").classList.remove("on");showTab("map");setLevel("world");const F=F28();F.atlas.on=1;F.mis.on=1;changed28();});await shot("world");
await p.evaluate(()=>go23("usa"));await shot("usa");
console.log(await p.evaluate(()=>"cq rings "+document.querySelectorAll("#cq29 .cr29").length+" seals "+document.querySelectorAll("#f28 .sl28").length+" leaders "+document.querySelectorAll(".ld29").length));
// old tab names still work
console.log(await p.evaluate(()=>{manage("ops","Upgrades");const a=G.ui.sub.ops;manage("ops","Conquest");return a+" / "+G.ui.tab+":"+G.ui.sub.missions;}));
console.log(errs.slice(0,20).join('\n')||'no errors');await b.close();})();
