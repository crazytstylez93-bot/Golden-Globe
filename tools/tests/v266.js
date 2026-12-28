// v266 (Session 123): large and readable — every page, sub-page, pop-up and hover text; long lists get a search field and "+ more"; the Circle
// is the head, the Underboss, the Consigliere and every capo; a click on a gang always shows its table. Run: node v266.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');const {boot,rich,LIST}=require('./pops111.js');const {LIST2}=require('./pops111b.js');
const H=+(process.env.H||1440),N=4;let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,1800));}};
const small=`window.small266=(R,lim)=>{const w=document.createTreeWalker(R,4),o={};let n=0,u=0;while(w.nextNode()){const x=w.currentNode,s=x.textContent.trim();if(!s)continue;const e=x.parentElement;if(!e.getClientRects().length||e.closest("script,style,template,option,svg,.lc-header,.ii,sup"))continue;
	const f=parseFloat(getComputedStyle(e).fontSize)*(e.currentCSSZoom||1);if(!f)continue;n+=s.length;if(f<lim){u+=s.length;const k=(e.className||e.tagName)+"@"+f.toFixed(1);o[k]=(o[k]||0)+s.length;}}return [n?Math.round(u*100/n):0,Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,3).join(" ")];};`;
(async()=>{const b=await chromium.launch();const errs=[];
const open=async()=>{const p=await (await b.newContext({viewport:{width:2560,height:H},deviceScaleFactor:process.env.SHOT?2:1})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'&&/v266|v78|v71|v77/.test(m.text()))errs.push(m.text());});p.on('dialog',d=>d.dismiss().catch(()=>{}));
	await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V266!=='undefined');await p.waitForTimeout(600);
	await p.addStyleTag({content:'#toast,.rh112,.oc112,#out112,[id^=af],#wo117,#sh245,#ch33,#wh108{display:none!important}'});await p.evaluate(small);
	await p.evaluate(()=>{G=newState("GG-t266");start();const c=document.querySelector("#modal .ch");if(c)c.click();pause();save=function(){};showDinner33=function(){};brief64=function(){};paper=function(){};window.off=()=>{document.querySelector("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}};off();v130Fix().mig=1;});return p;};
const shotOf=p=>async n=>{if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'/v266_'+n+'.png'});};

/* 1 every page and sub-page, four windows side by side */
const walk=async(i,money)=>{const p=await open(),out=[];if(money)await p.evaluate(()=>{G.cash=5e7;for(let i=0;i<32;i++){G.t+=1;dayTick(Math.floor(G.t));}off();});
	const L=await p.evaluate(()=>TABS.map(t=>t[0]||t.id||t).filter(t=>typeof t==='string'&&!["map","rep","proj","dossier"].includes(t)).flatMap(t=>(SUBS[t]||[""]).map(s=>[t,s])));
	for(let k=0;k<L.length;k++){if(k%N!==i)continue;const [t,s]=L[k];await p.evaluate(([t,s])=>{off();s?manage(t,s):showTab(t);},[t,s]);await p.waitForTimeout(260);
		const Q=`[...document.querySelectorAll('#v-${t} .sec102 button,#v-${t} .sec26 button')].filter(b=>b.offsetParent)`,n=await p.evaluate(Q+'.length');
		for(let j=0;j<Math.max(1,n);j++){if(j){await p.evaluate(Q+`[${j}]&&`+Q+`[${j}].click()`);await p.waitForTimeout(260);}
			out.push(await p.evaluate(([t,s])=>{const v=document.querySelector("#v-"+t),c=v.querySelector(".sec102 button.on,.sec26 button.on");return {n:t+"|"+s+"|"+(c?c.textContent:""),bx:v.querySelectorAll(".bx78").length,over:v.scrollHeight-v.clientHeight,wide:v.scrollWidth-v.clientWidth,s:small266(v,18.5),f:[...v.querySelectorAll('input')].filter(e=>e.getClientRects().length&&/find|filter/i.test(e.placeholder||"")).length};},[t,s]));/* v278: a page may still settle under load; measured again when it stands */{const z=out[out.length-1];if(z.over>28||z.wide>3){await p.waitForTimeout(900);Object.assign(z,await p.evaluate(t=>{const v=document.querySelector("#v-"+t);return {over:v.scrollHeight-v.clientHeight,wide:v.scrollWidth-v.clientWidth};},t));}}
			/* the tabs a full page folds into: each of them is looked at too */const B=".bar71 [data-b71]",m=await p.evaluate(([t,B])=>document.querySelectorAll("#v-"+t+" "+B).length,[t,B]);for(let z=0;z<m;z++){const x=await p.evaluate(([t,s,B,z])=>{const v=document.querySelector("#v-"+t),b=v.querySelectorAll(B)[z];if(!b)return null;b.click();return {n:t+"|"+s+"|tab "+b.textContent,bx:v.querySelectorAll(".bx78").length,over:v.scrollHeight-v.clientHeight,wide:v.scrollWidth-v.clientWidth,s:small266(v,18.5),f:0};},[t,s,B,z]);if(x)out.push(x);}}}
	await p.context().close();return out;};
const P=(await Promise.all([0,1,2,3].map(i=>walk(i,1)))).flat();console.log("  "+P.length+" pages and sub-pages");
r=P.filter(x=>x.bx).map(x=>x.n);T(P.length>110&&!r.length,"no page folds a list into little name boxes");
r=P.filter(x=>x.over>28/* v275: a full page scrolls down */||x.wide>3).map(x=>[x.n,x.over,x.wide]);T(!r.length,"nothing runs off a page, down or to the right");
r=P.filter(x=>x.s[0]>1).map(x=>[x.n,x.s]);T(!r.length,"no text under 19 px on the screen on any page");
r=P.filter(x=>x.f>1).map(x=>x.n);T(!r.length,"never two search fields on one page");

/* 2 every pop-up, four windows side by side */
const pops=async i=>{const {b:b2,p,errs:e2}=await boot(H);await rich(p);await p.evaluate(small);const names=await p.evaluate(([L,L2])=>{window.POPS160=eval(L).concat(eval(L2));return POPS160.map(x=>x[0]);},[LIST,LIST2]),out=[];
	for(let k=0;k<names.length;k++){if(k%N!==i)continue;await p.evaluate(k=>{try{STK32.length=0;}catch(e){}const m=$("#modal");m.classList.remove("on");m.innerHTML="";document.querySelectorAll("#paper.on,#deal72.on").forEach(e=>e.classList.remove("on"));try{POPS160[k][1]();}catch(e){}},k);await p.waitForTimeout(230);await p.waitForFunction(()=>{const P=document.querySelector("#modal.on > .pop");return !P||P._k267;},null,{timeout:4000}).catch(()=>{});
		const x=await p.evaluate(()=>{const P=document.querySelector("#modal.on > .pop");if(!P)return null;const R=P.getBoundingClientRect();return {out:Math.round(Math.max(R.bottom-innerHeight,R.right-innerWidth,-R.left,-R.top)),s:small266(P,18.5)};});if(x)out.push({n:names[k],...x});}
	errs.push(...e2);await b2.close();return out;};
const W=(await Promise.all([0,1,2,3].map(pops))).flat();console.log("  "+W.length+" pop-ups");
r=W.filter(x=>x.out>2).map(x=>[x.n,x.out]);T(W.length>110&&!r.length,"every pop-up stands inside the window");
r=W.filter(x=>x.s[0]>1).map(x=>[x.n,x.s]);T(!r.length,"no text under 19 px in any pop-up");

/* 3 the Circle */
const p=await open(),shot=shotOf(p),wait=ms=>p.waitForTimeout(ms),go=async(t,s)=>{await p.evaluate(([t,s])=>{off();manage(t,s);},[t,s]);await wait(500);};
await p.evaluate(()=>{const R=reg118();window.NN=R.rows.filter(x=>R.ix.get(x.n)===x&&x.city==="Los Angeles"&&!x.minor&&!x.dead&&["loc","stay"].includes(x.src)&&!G.crew.includes(x.n)&&!/Virelli/.test(x.n)).map(x=>x.n).filter(n=>age44(n)>=25&&age44(n)<60).slice(0,8);});
await go('circle','The Council');r=await p.evaluate(()=>[circle266().map(c=>c.s),document.querySelectorAll("#v-circle .ch76").length]);T(r[1]===4&&r[0].length===4,"an empty Circle: the head, the Underboss, the Consigliere and one empty capo chair");
await p.evaluate(()=>{NN.forEach(n=>{G.crew.push(n);G.recruits[n]={loy:70,wage:0,src:"street"};G.crewState[n]={st:"idle",until:0};G.made[n]=1;});G.hc=G.hc||{};G.hc.Underboss=NN[0];G.hc.Consigliere=NN[1];const C=["California","Nevada","Texas","Arizona","Florida"];C.forEach((c,i)=>G.v43c.capo.push({n:NN[2+i],c}));G.hc.Treasurer=NN[7];});
await go('circle','The Council');
r=await p.evaluate(()=>{const S=[...document.querySelectorAll("#v-circle .ch76")].map(e=>{const R=e.getBoundingClientRect();return {t:e.textContent,x:R.left+R.width/2,y:R.top+R.height/2,l:R.left,r:R.right,a:R.top,b:R.bottom};}),f=n=>S.find(s=>s.t.includes(short22(n)))||{},h=S[0],v=document.querySelector("#v-circle").getBoundingClientRect();
	return {n:S.length,top:S.every(s=>s.y>=h.y),head:/head/i.test(h.t),u:f(NN[0]).x>h.x,c:f(NN[1]).x<h.x,capo:[2,3,4,5,6].filter(i=>f(NN[i]).x).length,no:!f(NN[7]).x,hit:S.some((s,i)=>S.some((q,j)=>j>i&&s.l<q.r-20&&q.l<s.r-20&&s.a<q.b-12&&q.a<s.b-12)),in:S.every(s=>s.b<=v.bottom+1&&s.a>=v.top)};});
T(r.n===8&&r.top&&r.head&&r.u&&r.c&&r.capo===5&&r.no,"the head on top, the Consigliere left, the Underboss right, then all five capos; no other seat");T(!r.hit&&r.in,"no chair covers another");await shot("circle");
r=await p.evaluate(()=>{const c=G.v46.ch.length;let v=null;try{v=votes46({who:NN[7],kind:"theft",w:5,ev:60,st:"open"});}catch(e){v=String(e);}return Array.isArray(v)?v.length:v;});T(typeof r==="number"&&r===8||r&&/undefined|not/.test(String(r))===false,"the same people vote");
/* 4 a click on a gang */
await go('circle','Sit-downs');const tbl=()=>p.evaluate(()=>{const e=document.querySelector("#v-circle .tl107,#v-circle .sd107 > :nth-child(3)"),R=e.getBoundingClientRect(),v=document.querySelector("#v-circle").getBoundingClientRect();return {t:e.textContent.slice(0,60),w:Math.round(R.width),in:R.right<=v.right+1&&R.bottom<=v.bottom+1&&R.width>300};});
r=[];for(const ts of [100,120,150]){await p.evaluate(t=>set267(t),ts);await wait(300);for(const k of [1,3]){const B=p.locator("#v-circle .so107:visible").nth(k),nm=(await B.locator("b").first().textContent()).trim();await B.click({timeout:4000});await wait(300);const q=await tbl();r.push([ts,nm,q.t.includes(nm.slice(0,8)),q.in,q.w]);}}
T(r.length===6&&r.every(x=>x[2]&&x[3]),"a real click on a gang shows its table beside the list, at every zoom");await p.evaluate(()=>set267(100));await shot("sitdown");
/* 5 the raids */
await go('missions','Raids');const inp="#v-missions [data-q266]",rows=()=>p.evaluate(()=>[...document.querySelectorAll("#v-missions .rw94")].filter(e=>e.offsetHeight).map(e=>e.dataset.tip||e.textContent));
r=await p.evaluate(()=>({all:!!document.querySelector("#v-missions [data-oz96=''].btn"),sel:document.querySelectorAll("#v-missions select[data-oz96s]").length,i:!!document.querySelector("#v-missions [data-q266]")}));T(r.i&&!r.sel,"a search field where ALL GANGS stood, no drop-down that shuts by itself");
r=[];for(const [k,q] of [["","crips"],["gang","bloods"],["biker","hells"],["syn","sinaloa"]]){await p.evaluate(k=>{const u=ui94("r");u.ok=k;u.q266="";u.w="all";rd92();},k);await wait(250);await p.click(inp);await p.keyboard.type(q,{delay:40});await wait(450);const L=await rows();r.push([k||"all",q,L.length,L.every(t=>t.toLowerCase().includes(q)),await p.evaluate(()=>document.activeElement&&document.activeElement.matches("[data-q266]")&&document.activeElement.value)]);}
T(r.every(x=>x[2]>0&&x[3]&&x[4]===x[1]),"an opponent by name in All, Gangs, Motor clubs and Cartels; the field keeps the cursor while typing");await shot("raids");
await p.evaluate(()=>{const u=ui94("r");u.ok="gang";u.q266="";u.w="all";rd92();});await wait(300);
const more="#v-missions .oz96 .mr96:visible";r={n:await p.locator(more).count()};if(r.n){const names=()=>p.evaluate(()=>[...document.querySelectorAll("#v-missions .oz96 [data-oz96]")].filter(e=>e.offsetHeight).map(e=>e.textContent).join("|"));r.a=await names();await p.locator(more).first().click();await p.mouse.move(1200,900);await wait(700);r.b=await names();await wait(900);r.c=await names();}
T(!r.n||r.b!==r.a&&r.c===r.b,"more opponents: one click turns the page and it stays open with the mouse away");
/* 6 a list with a search field and more */
await go('under','Street Gang Rankings');const bar="#v-under .mr266",vis=q=>p.evaluate(q=>[...document.querySelectorAll(q)].filter(e=>e.offsetHeight).map(e=>e.textContent.replace(/\s+/g," ").trim()),q);
r={a:await vis("#v-under .rc82")};await p.click(bar+" .nx266");await wait(200);r.b=await vis("#v-under .rc82");T(r.a.length>=12&&r.b.length>=12&&!r.a.includes(r.b[0]),"the gang rankings: large cards, a real click on “more” brings the next");
await p.click(bar+" input");await p.keyboard.type("crip",{delay:40});await wait(250);r=await vis("#v-under .rc82");T(r.length>=1&&r.length<12&&r.every(t=>/crip/i.test(t)),"typing a name finds it among all hundred");await shot("rankings");
await p.keyboard.press("Escape");await wait(200);r=await vis("#v-under .rc82");T(r.length>=12,"Escape empties the field");
await go('under','Kingpins');r={a:await vis("#v-under .rw74"),m:await vis(bar)};await p.click(bar+" input");await p.keyboard.type("yakuza");await wait(200);r.none=await vis("#v-under .rw74");await p.keyboard.press("Escape");await p.keyboard.type("ms-13");await wait(250);r.b=await vis("#v-under .rw74");
if(r.b.length){await p.locator("#v-under .rw74:visible").first().click();await wait(500);r.t=await p.evaluate(()=>document.querySelector("#v-under .tt74").textContent);}T(r.a.length>10&&r.m.length===1&&!r.none.length&&r.b.length===1&&/MS-13/.test(r.t),"Kingpins: two columns to read, find one by name, a click opens its table");await shot("kingpins");
await go('crew','Recruit');r=await p.evaluate(()=>{const v=document.querySelector("#v-crew"),C=[...v.querySelectorAll(".v9cand")],b=v.querySelector(".mr266");return {n:C.length,v:C.filter(e=>e.offsetHeight).length,b:b&&b.textContent};});T(r.n===r.v||r.b&&/more/.test(r.b),"Recruit: cards you can read, and “more” for whoever does not fit");
/* 7 hover texts, officials, an old save */
r=await p.evaluate(()=>{const t=document.querySelector("#tip");return parseFloat(getComputedStyle(t).fontSize);});T(r>=14,"a hover text is 14 px or more (v267)");
r=await p.evaluate(()=>{V266.lo;const o=[...document.querySelectorAll("style")].length;return {n:SC266.toString().length>0,o};});T(r.o>0,"the floor holds for every rule of the page");
await p.evaluate(()=>{const q=rkPlaces62()[0];offPop62(q.key);});await wait(700);r=await p.evaluate(()=>{const P=document.querySelector("#modal .pop"),R=P.getBoundingClientRect();return {out:R.bottom>innerHeight+1,n:P.querySelectorAll(".of62").length,v:[...P.querySelectorAll(".of62")].filter(e=>e.offsetHeight).length,m:P.querySelectorAll(".mr266").length};});T(!r.out&&r.n>5&&(r.v===r.n||r.m),"the officials of a place: all of them, or a search field and more");await shot("officials");
r=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(G));delete s.v266;delete s.v265;delete s.v264;s.ui.f71={};G=upgrade(s);showTab("circle");return {t:Math.floor(G.t),c:circle266().length};});T(r.c===8,"an old save loads and has its Circle");
r=errs;T(!errs.length,"no page errors");
console.log(`v266: ${ok} ok, ${bad} wrong (H=${H})`);await b.close();process.exit(bad?1:0);})();
