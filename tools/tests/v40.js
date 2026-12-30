/* v40: the profile — the owner's sketch 2: picture with ★ level, rep and loyalty badges, name and title, skills with "best used as",
   four boost slots, twelve social actions in three sets (+ the family set), three boxes Holding · Bone 17 · La Cattedrale, the background;
   levels, boosts, every skill used by a system, tasks and promotion wants (Asks & Tasks), family portraits, old profile, the map window. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{OLD49=1;});/* v49: this test checks the v40 card ("🗂️ Full card") */
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};if(typeof showFeast35!=='undefined')showFeast35=function(){};if(typeof showLed36!=='undefined')showLed36=function(){};
	G.cash+=50e6;G.dirty+=10e6;
	v10AddRecruit("Tony Caruso","street",[4,3,4,4,null],["runner"],78,2000);v10AddRecruit("Marco Bellini","street",[3,4,3,5,null],["runner"],70,2000);v10AddRecruit("Sal Greco","street",[5,2,3,3,null],["runner"],85,2000);
	b17Assign22("lt",0,"Tony Caruso");G.made["Sal Greco"]=1;const s=H35[0].specs[0];G.v35.br[s]=Object.assign(br35(s),{head:"Marco Bellini"});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* 1. the layout of sketch 2 */
r=await p.evaluate(()=>{prof24("Tony Caruso");const q=s=>$("#modal "+s);return {pop:!!q(".pf40"),stars:$$("#modal .lv40 i").length,lvl:q(".lv40 b").textContent,pic:!!q(".pic40 [data-pic]"),add:!!q("#pp40"),badges:$$("#modal .bd40").length,
	name:/Tony Caruso/.test(q(".nb40").textContent),title:!!q(".tb40 b").textContent.trim(),sk:$$("#modal .sr40").length,best:q(".bu40").textContent,bs:$$("#modal .bs40").length,acts:$$("#modal [data-a40]").length,
	boxes:$$("#modal .bx40 h5").map(x=>x.textContent.trim()),bg:q(".bg40 p").textContent.length,w:q(".pf40").offsetWidth,sw:document.documentElement.scrollWidth};});
console.log(JSON.stringify(r));ok(r.pop&&r.stars===5&&/LVL 2/.test(r.lvl)&&r.pic&&r.add&&r.badges===3&&r.name&&r.title,"picture with ★ level 2, ADD PICTURE, rep and loyalty badges, name and title");
ok(r.sk===13&&/Best|then/.test(r.best)&&r.bs===4,"13 skills with 'best used as' and four boost slots");ok(r.acts>=12&&r.boxes.join("|")==="⚖️ HOLDING|🦴 BONE 17|⛪ LA CATTEDRALE"&&r.bg>100,"12 social actions, the three boxes, the background");
ok(r.w<=2560&&r.sw<=2560,"fits the screen ("+r.w+" px)");
await p.waitForTimeout(700);await p.screenshot({path:'shots/v40_ours.png'});
/* 2. three different sets */
r=await p.evaluate(()=>{const set=n=>{prof24(n);const L=$$("#modal [data-a40]").map(b=>b.dataset.a40);$("#modal").classList.remove("on");return L;};const P=W.people.find(x=>x.rank==="cmd");G.known[P.id]=1;
	const fam=Object.values(G.fam22.p).find(x=>!adult22(x)&&x.dd==null);return {ours:set("Tony Caruso"),legal:set(W2.bribes[0].n),gang:set(P.name),minor:fam?set(fam.n):[],riv:P.name,off:W2.bribes[0].n,fam:fam&&fam.n};});
ok(r.ours.includes("oath")&&r.legal.includes("bribe")&&r.legal.includes("blackmail")&&(r.gang.includes("kill")||r.gang.includes("blood"))&&r.gang.includes("flip")&&!r.ours.includes("kill")&&!r.legal.includes("kill"),"three action sets: ours (oath) · legal (bribe, blackmail) · gangs (flip, kill)");
const riv=r.riv,off=r.off,kid=r.fam;
r=await p.evaluate(n=>{prof24(n);return $$("#modal [data-a40]").filter(b=>b.classList.contains("x")).length;},kid);ok(r===8,"a child: 4 family actions, 8 grey (Family Firewall)");
r=await p.evaluate(n=>{prof24(n);const red=$("#modal .sa40.r[data-a40]");if(!red)return {none:1};red.click();return {t:$("#nt40").textContent,on:$("#nt40").classList.contains("on")};},off);console.log(JSON.stringify(r));ok(r.on&&/—/.test(r.t),"a red action says why and what makes them willing");
await p.evaluate(n=>{$("#modal").classList.remove("on");prof24(n);},riv);await p.waitForTimeout(600);await p.screenshot({path:'shots/v40_gang.png'});
await p.evaluate(n=>{$("#modal").classList.remove("on");prof24(n);},off);await p.waitForTimeout(600);await p.screenshot({path:'shots/v40_legal.png'});
/* 3. green actions work */
r=await p.evaluate(()=>{G.recruits["Tony Caruso"]?G.recruits["Tony Caruso"].loy=50:G.trust["Tony Caruso"]=50;prof24("Tony Caruso");const l0=v10LoyOf("Tony Caruso");$('#modal [data-a40="mass"]').click();const l1=v10LoyOf("Tony Caruso");const x0=G.v40.xp["Tony Caruso"]||0;$('#modal [data-a40="train"]').click();
	return {l0,l1,xp:(G.v40.xp["Tony Caruso"]||0)-x0,note:$("#nt40").textContent,still:!!$("#modal .pf40")};});console.log(JSON.stringify(r));ok(r.l1===r.l0+3&&r.xp===80&&r.still,"Mass (loyalty +3) and Train (XP +80), the profile redraws with the note");
/* 4. levels: better skills and a boost slot */
r=await p.evaluate(()=>{const n="Tony Caruso",b=skBase40(n),s0=Object.assign({},sk32(n));xp40(n,400);const s1=sk32(n),top=SK32.map(x=>x[0]).sort((a,c)=>b[c]-b[a]).slice(0,3);prof24(n);
	return {lv:lv40(n),up:top.map(k=>s1[k]-b[k]),base:top.map(k=>b[k]),slots:$$("#modal .bs40:not(.lock)").length,stars:$$("#modal .lv40 i.on").length};});console.log(JSON.stringify(r));
ok(r.lv===4&&r.up.every((x,i)=>x===Math.min(2,10-r.base[i]))&&r.slots===3&&r.stars===4,"level 4: the three best skills +2, three boost slots, four stars");
/* 5. boosts */
r=await p.evaluate(()=>{const n="Tony Caruso";$('#modal [data-bs40="0"]').click();const pop=$("#bp40").classList.contains("on"),g=$$("#bp40 .bo40.g").map(x=>x.dataset.bsp40),rr=$$("#bp40 .bo40.r").length;const pick=g.includes("st")?"st":g[0];$(`#bp40 [data-bsp40="${pick}"]`).click();
	return {pop,g:g.length,rr,pick,has:hasB40(n,pick),on:!!$('#modal .bs40.on')};});console.log(JSON.stringify(r));ok(r.pop&&r.g>0&&r.rr>0&&r.has&&r.on,"a slot opens the boost list (green ready, red needs a skill) and the boost sits in the slot");
r=await p.evaluate(()=>{G.v40.bs["Luis Virelli"]=["lead"];const c={id:"x",hustler:"Tony Caruso",trap:""};G.v40.bs["Tony Caruso"]=["st"];const w=why24(c,DISTRICTS[0]);return w[1];});ok(/street hustle/.test(r),"a boost works in its system (street hustle on the corner: "+r.slice(0,80)+")");
/* 6. every skill used by a system */
r=await p.evaluate(()=>{const d=DISTRICTS[0],t={type:"area",dist:d.id,f:"crips"};const a=riskOf("raid",t,["Tony Caruso","Sal Greco","Marco Bellini"],"Tony Caruso"),s=riskOf("scout",t,["Marco Bellini"],null);
	const h=hSkill("Tony Caruso","driver"),uses=SK32.every(([k])=>SKU40[k]&&SKU40[k].length>10);
	/* seed-proof: Luis's negotiation set to 3, then 9 (his traits can already hold it at the cap of 10) */const S0=sk32,neg=v=>{sk32=n=>n==="Luis Virelli"?Object.assign({},S0(n),{neg:v}):S0(n);};neg(3);const c0=chance36({org:"x",cities:["Los Angeles"],scale:1,h:0},5);neg(9);const c1=chance36({org:"x",cities:["Los Angeles"],scale:1,h:0},5);sk32=S0;
	return {raid:a.lines.map(l=>l[0]).filter(x=>/skills|Boost|medic/.test(x)),scout:s.lines.map(l=>l[0]).filter(x=>/skills/.test(x)),h,uses,c0,c1};});console.log(JSON.stringify(r));
ok(r.raid.length>0&&r.uses,"missions use the team's skills and boosts ("+r.raid.join(" · ")+")");ok(r.c1!==r.c0,"Luis's negotiation moves the Deal Book's haggle chance");
/* 7. tasks and promotions */
r=await p.evaluate(()=>{const n=tasks40Count();const V=G.v40;Object.keys(V.since).forEach(k=>V.since[k]-=400);
	let t=Math.floor(G.t);while(dateOf(t+1).d!==1)t++;for(let i=0;i<3;i++){G.t=t+1;dayTick(Math.floor(G.t));t++;}V.asks.forEach(a=>{V.since[a.n+"|x"]=0;});
	/* force a second month so the seat ages count */
	Object.keys(V.since).forEach(k=>V.since[k]=Math.floor(G.t)-400);while(dateOf(Math.floor(G.t)+1).d!==1){G.t+=1;dayTick(Math.floor(G.t));}G.t+=1;dayTick(Math.floor(G.t));
	$("#modal").classList.remove("on");return {n,asks:V.asks.map(a=>a.k+":"+a.n+":"+a.t)};});console.log(JSON.stringify(r));
ok(r.n>=1000,"1,000+ task ideas ("+r.n+")");ok(r.asks.length>0,"people in seats ask for things on the 1st");
r=await p.evaluate(()=>{const V=G.v40;let a=V.asks.find(x=>x.k==="task");if(!a){a={id:"tq",n:"Tony Caruso",k:"task",o:"b",seat:"Bone 17 Lieutenant",ic:"💰",t:"Collect a debt in Watts",sk:"itm",d:2,cost:0,rw:{d:5000},dist:"watts",day:Math.floor(G.t),ex:Math.floor(G.t)+30,st:"open"};V.asks.push(a);}
	manage("crew","Asks & Tasks");/* v81: Asks & Tasks live in Missions › Quests */const page=!!$("#v-missions [data-ak40]"),tbl=$$("#v-missions table").length;
	$(`#v-missions [data-ak40="${a.id}|yes"]`).click();const run=a.st;for(let i=0;i<a.d+1;i++){G.t+=1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");return {page,tbl,run,end:a.st,h:V.hist.slice(0,2).map(x=>x.res)};});
console.log(JSON.stringify(r));ok(r.page&&r.tbl>=1&&r.run==="run"&&/^(✅|❌)/.test(r.h[0]||""),"Asks & Tasks: ACCEPT runs the task, it ends done or failed");
r=await p.evaluate(()=>{const V=G.v40,a={id:"pq",n:"Tony Caruso",k:"promo",o:"b",seat:"Bone 17 Lieutenant",ic:"⭐",t:"wants a commander's seat — 14 months in his seat",want:"a commander's seat",day:Math.floor(G.t),ex:Math.floor(G.t)+30,st:"open"};V.asks.push(a);
	prof24("Tony Caruso");const inBox=!!$('#modal .bx40.o-b [data-ak40="pq|yes"]');const l0=v10LoyOf("Tony Caruso");$('#modal [data-ak40="pq|later"]').click();return {inBox,later:V.hist[0].res,l:v10LoyOf("Tony Caruso")-l0};});
console.log(JSON.stringify(r));ok(r.inBox&&/later/.test(r.later)&&r.l===-1,"a promotion want shows in his Bone 17 box: YES / LATER / NO");
await p.evaluate(()=>{$("#modal").classList.remove("on");$$(".stamp").forEach(x=>x.style.display="none");showTab("crew");renderPage("crew");});await p.waitForTimeout(400);await p.screenshot({path:'shots/v40_asks.png'});
/* 8. positions in the boxes */
r=await p.evaluate(()=>{const g=n=>{prof24(n);return $$("#modal .bx40").map(x=>x.querySelector(".ps40").textContent.trim().slice(0,40));};return {t:g("Tony Caruso"),m:g("Marco Bellini"),s:g("Sal Greco")};});console.log(JSON.stringify(r));
ok(/Lieutenant/.test(r.t[1])&&/Head of Board/.test(r.m[0])&&/Made man/.test(r.s[2]),"positions sit in their box (lieutenant · Head of Board · made man)");
/* 9. family portraits, old profile, the stack */
r=await p.evaluate(n=>{$("#modal").classList.remove("on");famOpen22("Nonna"in G.fam22.p?"Nonna":Object.keys(G.fam22.p)[0]);const a=!!$("#modal .pf40");const card=!$("#fam40");
	$("#modal").classList.remove("on");prof24("Tony Caruso");const gone=!$("#old40");$("#modal").classList.remove("on");OLD40=1;try{prof24("Tony Caruso");}finally{OLD40=0;}const old=gone&&!!$("#modal .pr25")&&!$("#modal .pf40");$("#modal").classList.remove("on");return {a,card,old};});ok(r.a&&r.card,"a family portrait opens the profile; 🌳 Family card opens the old card");ok(r.old,"📜 Old profile opens the old one");
await p.evaluate(()=>{$("#modal").classList.remove("on");prof24("Tony Caruso");$('#modal [data-a40="appoint"]').click();back110();});await p.waitForTimeout(250);
r=await p.evaluate(()=>!!$("#modal .pf40")&&$("#modal").classList.contains("on"));ok(r,"Appoint → ◀ BACK brings the profile back (stack; v110)");
/* 10. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(2000);
r=await mw.evaluate(()=>{try{prof24("Tony Caruso");}catch(e){return {e:e.message};}return {pop:!!$("#modal .pf40"),cmd:typeof CMDS.act40};});ok(r.pop&&r.cmd==="function","the map window shows the same profile ("+JSON.stringify(r)+")");
ok(!errs.length,errs.length?"page errors: "+errs.slice(0,5).join(" | "):"no page errors");
await b.close();})();
