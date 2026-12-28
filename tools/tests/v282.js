// v282 (Session 123): button colours with the reason on them, plain words, page help that says what you do, every written way exists, no empty page on day 1.
// Run: node v282.js   (SHOT=<folder> saves pictures, GGF=<file> tests another copy)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,1500));}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2515,height:+(process.env.H||1331)},deviceScaleFactor:process.env.SHOT?2:1});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
p.on('console',m=>{if(m.type()==='warning'&&/v28[0-2]/.test(m.text()))errs.push(m.text());});
const F=process.env.GGF||path.resolve(__dirname,'../../GOLDEN_GLOBE.html');await p.goto('file://'+F);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V282!=='undefined');await p.waitForTimeout(600);
const wait=ms=>p.waitForTimeout(ms),shot=async n=>{if(process.env.SHOT){await wait(900);await p.mouse.move(1300,1329);await p.screenshot({path:process.env.SHOT+"/v282_"+n+".png"});}};
await p.evaluate(()=>{showDinner33=brief64=paper=storyShow=storyDaily=show245=function(){};G=newState("GG-t282");start();pause();document.querySelector("#modal").classList.remove("on");});await wait(600);
const go=async(t,s)=>{await p.evaluate(([t,s])=>{document.querySelector("#modal").classList.remove("on");manage(t,s);},[t,s]);await wait(500);};

console.log("1 · words");
const src=fs.readFileSync(F,"utf8"),code=src.replace(/\/\*[\s\S]*?\*\//g,"");
r=["PROPOSED","CALIFORNIA file","fictional catalog","more power takes","LA stash","The seat reads","\"reads \"","· floor $"].filter(w=>code.includes(w));T(!r.length,"the old wording is gone");
r=[...code.matchAll(/(?:[Ss]ince|from|before) v\d{2,3}\b(?!\.remove)|\(v\d{2,3}[a-z]?\)/g)].map(m=>code.slice(m.index-30,m.index+30)).filter(x=>!/console|GG-|v44/.test(x));T(!r.length,"no version number in the texts");
r=await p.evaluate(()=>["Agriculture","Ornamental","hour","unit","HQ","lab","Office","one-off"].map(an282));T(r.join("|")==="an Agriculture|an Ornamental|an hour|a unit|an HQ|a lab|an Office|a one-off","a and an");
r=await p.evaluate(()=>needs13().map(x=>N13T64[x.ic]||short282(x.t)).concat(short282("A shop stands empty — sell it")));T(r.every(x=>x&&x!=="Needs you"),"an alert names the thing");

console.log("2 · every written way exists, every page says what you do");
const names=[...new Set([...src.matchAll(/(Missions|Operations|Logistics|Family & Crew|Underworld|Finances|Codex) [›>] ([A-Z][A-Za-z0-9&'’\- ]*?)(?: [›>] ([A-Z][A-Za-z0-9&'’\- ]*?))?(?=\s*(?:$|[^A-Za-z0-9&'’\- ])|\s+(?:hires |puts |buy |shows |has |keeps |lists |tells |before |after |to |is |on |for |with |and |or |in |from |at |once |then |— |yourself |costs |pay ))/gm)].map(m=>[m[1],m[2].trim(),(m[3]||"").trim()].join("|")))];
r=await p.evaluate(names=>{const lb=(t,s)=>{const k=t+"|"+s;return {"ops|Estate":"HQs","ops|Estate Market":"HQ Market","crew|Affiliates":"Muscle","crew|Lawyers":"Experts","codex|dossier:Front Pages":"The Feed","crew|rep:Our Estates":"Homes abroad"}[k]||NM103[k]||s.replace(/^\w+:/,"");},tb={};TABS.forEach(([id,l])=>tb[l.replace(/^\S+ /,"")]=id);const out=[];
	names.forEach(x=>{if(x==="Finances|Real Estate|"||x==="Codex|Encyclopedia|A")return;const [T0,s,c]=x.split("|"),t=tb[T0];if(!t){out.push(x);return;}const M=MERGE26[t].find(m=>m[0]===s||(SUBNM103[t+"|"+m[0]]===s)||s.startsWith(m[0]+" "));if(!M){out.push(x);return;}if(c&&!M[1].some(n=>{const l=lb(t,n);return c===l||c.startsWith(l+" ")||c===n.replace(/^\w+:/,"");}))out.push(x);});return {n:names.length,out};},names);
T(r.n>60&&!r.out.length,"every \"Tab › Page › Section\" exists");
r=await p.evaluate(async()=>{const o=[],red=[],pages=Object.keys(MERGE26).filter(t=>!["proj","rep","dossier"].includes(t)).flatMap(t=>MERGE26[t].flatMap(m=>m[1].map(s=>[t,s])));for(const [t,s] of pages){manage(t,s);await new Promise(z=>requestAnimationFrame(()=>requestAnimationFrame(z)));const v=document.querySelector("#v-"+t),i=v.querySelector("h2 .ii.tut"),x=i&&i.dataset.tip||"";if(!DO282[t+"|"+s.split(":").pop()]&&!DO282[s.replace(":","|")]||!x||/This page holds|click a tile/.test(x)||x.length>170||(x.match(/[.!?](\s|$)/g)||[]).length>2)o.push(t+"|"+s+": "+x.slice(0,60));
	v.querySelectorAll(".buy").forEach(e=>{if(e.offsetWidth&&/95, 36, 41/.test(getComputedStyle(e).backgroundImage))red.push(t+"|"+s+" "+e.textContent.trim().slice(0,30));});}return {o,red:[...new Set(red)]};});
T(!r.o.length,"the ⓘ of every page: one or two sentences on what you do there");T(!r.red.length,"on day 1 no button is red: nothing dangerous is on offer");

console.log("3 · gold, grey, red");
await go("logistics","Fleet");r=await p.evaluate(()=>{const e=document.querySelector("#v-logistics [data-p282]"),c=getComputedStyle(e);return {t:e.textContent,want:money(+e.dataset.p282-Math.floor(clean()+G.dirty)),bg:c.backgroundImage,w:e.scrollWidth-e.clientWidth};});
T(r.t.includes(r.want+" short")&&/75, 72, 69/.test(r.bg)&&r.w<3,"too dear: grey, and the button says how much is short");await shot("fleet");
await go("fin","Loans");r=await p.evaluate(()=>[...document.querySelectorAll("#v-fin .buy.no282")].map(e=>e.textContent));T(r.some(x=>/Legal level \d/.test(x)),"locked: grey, and the button says the level it needs");
await p.evaluate(()=>{G.cash=5e6;G.dirty=5e6;});
const look=async(t,s,q)=>{await go(t,s);return p.evaluate(q=>{const e=[...document.querySelectorAll(q)].find(x=>x.offsetWidth&&!x.classList.contains("no282"));if(!e)return null;const c=getComputedStyle(e);return {t:e.textContent.trim(),bg:c.backgroundImage,col:c.color};},q);};
r=[await look("crew","Recruit","#v-crew [data-hire]"),await look("crew","By Job","#v-crew [data-hr125]"),await look("crew","Lawyers","#v-crew [data-lh42]"),await look("logistics","Fleet","#v-logistics [data-p282]")];
T(r.every(x=>x&&x.bg===r[0].bg&&x.col===r[0].col)&&/226, 183, 95/.test(r[0].bg)/* v305: metal buttons */&&r.slice(0,3).every(x=>/^HIRE \$/.test(x.t)),"HIRE looks the same on every page, and what you can pay is gold");
r=await p.evaluate(()=>{const d=document.createElement("div");d.className="mr266";d.innerHTML='<button class="nx266">more</button>';document.querySelector("#v-logistics").appendChild(d);const g=getComputedStyle(d.firstChild).backgroundImage;d.remove();return g;});T(!/122, 31, 31/.test(r),"the \"more\" bar is neutral");

console.log("4 · places");
await p.evaluate(()=>{G=newState("GG-t282");start();pause();document.querySelector("#modal").classList.remove("on");});await wait(400);
r=[];for(const k of ["ops|Branch League","fin|Rats","fin|Raids & Taps","missions|Asks & Tasks","crew|Favours","fin|Police Picture","ops|Trap Houses","ops|Safe Houses","ops|Farms","ops|Warehouses","fin|Dirty Cash","crew|The List"]){await go(...k.split("|"));r.push(await p.evaluate(k=>{const v=document.querySelector("#v-"+k.split("|")[0]),m=v.querySelector(".rm198");return [k,!!(m&&m.querySelector("img")),m?m.querySelectorAll(".rg198 .buy").length:0];},k));}
T(r.every(x=>x[1]&&x[2]>=1),"an empty page shows a picture, one line and a button");await shot("list");await go("ops","Trap Houses");await shot("trap");
await p.click('#v-ops [data-lcestbuy=trap]');await wait(500);r=await p.evaluate(()=>document.querySelector("#modal.on")?document.querySelector("#modal").innerText.slice(0,80):"");T(r,"its button opens the purchase");
await go("ops","Drug Prices");r=await p.evaluate(()=>/Crew Progression/i.test(document.querySelector("#v-ops").innerText));T(!r,"the crew levels left the drug prices");
await go("crew","Roster");await p.click("[data-lv282]");await wait(600);r=await p.evaluate(()=>document.querySelector("#modal .pop").innerText);T(/Level 1[\s\S]*Level 2[\s\S]*Level 3/i.test(r)&&/good weeks/.test(r),"they stand with the people");await shot("levels");
await go("fin","Non-Profits");r=await p.evaluate(()=>(document.querySelector("#v-fin").innerText.match(/Found the Virelli Foundation/g)||[]).length);T(r===1,"Non-Profits: one lock at the top, not six");await shot("nonprofits");
await p.click('#info47 [data-r53="name|U"]');await wait(700);r=await p.evaluate(()=>{const e=document.querySelector("#modal.on .tr282");return e?{t:e.innerText,w:[...e.querySelectorAll("span")].filter(x=>x.scrollWidth>x.clientWidth+2).length,h:NEED107.respect.where}:null;});T(r&&/Respect[\s\S]*Public Image/.test(r.t)&&!r.w&&/Underworld/.test(r.h),"the five traits stand where HOW sends you");await shot("traits");
await go("under","The Table");await p.evaluate(()=>{});
r=await p.evaluate(()=>{const h=ladder82("sinaloa");return h.replace(/<[^>]+>/g," ");});T(/kg|t/.test(r),"The Plug: the ladder says kilos");
T(!errs.length,"no errors "+errs.slice(0,3).join(" / "));console.log(ok+" ok, "+bad+" bad");await b.close();process.exit(bad?1:0);})();
