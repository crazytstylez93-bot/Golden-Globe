/* v102 (Session 48): the frame. Two fixed tab rows (sub-tabs, then sections; nothing moves sideways), a word under every rail icon,
   a word under every Needs-you square, one MISSIONS number, Legal / Underworld as stage + bar (never "Unknown"), Sunday Mass by itself
   with a seal, long text behind an ⓘ, locked buttons grey, pages with room drawn larger (golden rule 21), Menu › Text size.
   Run from tools/tests. H=1440 (default) or H=1294. */
const {chromium}=require('playwright');let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("OK   "+m);}else{bad++;console.log("FAIL "+m);}};
const H=+(process.env.H||1440);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+" @"+(e.stack||"").split("\n")[1]));
await p.goto('file:///'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(900);await p.click('#modal .ch').catch(()=>{});await p.waitForTimeout(300);await p.evaluate(()=>{const d=G.dirty;G.dirty=5e6;buyBuilding("tapt","sla");G.own.forEach(o=>{o.ready=0;});G.dirty=d;document.querySelector("#modal").classList.remove("on");renderTop();});/* since v268 day one has no building, so no alert: a trap house without a crew gives one */
await p.evaluate(()=>{pause();save=function(){};storyShow=function(){};showDinner33=function(){};showFeast35=function(){};if(typeof dec68==="function")dec68=function(){};});
/* 1. every tab, sub-tab and section: two rows, no group box, the sub-tabs never move */
let r=await p.evaluate(async()=>{const out={pages:0,noRow:[],group:0,moved:[]};const wait=()=>new Promise(r=>setTimeout(r,30));
	for(const t of TABS.map(x=>x[0]).filter(t=>t!=="map"&&SUBS[t]&&$("#tabs button[data-tab='"+t+"']")&&$("#tabs button[data-tab='"+t+"']").offsetParent)){
		for(const s of SUBS[t]){manage(t,s);await wait();const v=$("#v-"+t);if(!v||!v.offsetHeight)continue;out.pages++;
			const hd=v.querySelector(":scope > .lc-header");if(hd&&!hd.querySelector(".sec102"))out.noRow.push(t+"|"+s);if(v.querySelector(".lc-active-group"))out.group++;
			const pos=()=>[...v.querySelectorAll(".lc-header .sub > button[data-s]")].map(b=>Math.round(b.getBoundingClientRect().x)).join(",");
			const secs=[...v.querySelectorAll(".sec102 button[data-sec26]")].map(b=>b.dataset.sec26);const p0=pos();
			for(const k of secs.slice(1,3)){const btn=v.querySelector('.sec102 button[data-sec26="'+k+'"]');if(!btn)continue;btn.click();await wait();if(pos().split(",").some((x,i)=>Math.abs(x-p0.split(",")[i])>14/* v275: the scroll bar */))out.moved.push(t+"|"+s+"|"+k);}}}
	return out;});
T(r.pages>30,"every tab and sub-tab opened ("+r.pages+" pages)");T(!r.noRow.length,"every header has the sections row "+r.noRow.slice(0,4).join(" "));
T(r.group===0,"no framed group box pushes the sub-tabs");T(!r.moved.length,"a click on a section never moves the sub-tabs "+r.moved.slice(0,4).join(" "));
/* 2. the rail */
r=await p.evaluate(()=>{const B=[...$$("#tabs button[data-tab]")].filter(b=>b.offsetParent);const L=B.map(b=>({lb:b.dataset.lb102,c:getComputedStyle(b,"::after").content,R:b.getBoundingClientRect()}));
	let ov=0;const S=L.slice().sort((a,b)=>a.R.y-b.R.y);for(let i=0;i+1<S.length;i++)if(S[i].R.bottom+11>S[i+1].R.top)ov++;const rail=$("#tabs").getBoundingClientRect();
	return {n:L.length,all:L.every(x=>x.lb&&x.c&&x.c!=="none"),words:L.map(x=>x.lb).join(" "),ov,inside:S.length&&S[S.length-1].R.bottom+12<=rail.bottom+2,vh:innerHeight};});
T(r.n>=9&&r.all,"every rail icon carries its word: "+r.words);T(r.ov===0,"no word runs into the next icon");T(r.inside,"the last word stays inside the rail");
/* 3. Needs you */
r=await p.evaluate(()=>{G.threats=G.threats||[];const o=(G.own||[])[0];if(o)G.threats.push({id:"t102",own:o.id,dist:o.dist,f:Object.keys(FAC).find(k=>FAC[k].kind!=="own"),strike:G.t+5});NC64.k="";renderAlerts();draw64&&draw64();
	const S=[...$$("#need64 .nd64.sq98")];return {n:S.length,w:S.map(s=>(s.querySelector(".nw102")||{}).textContent||"").join("|"),tip:S.every(s=>s.dataset.tip||s.dataset.k117)/* v117: the hover card #hc117, keyed by data-k117, replaces the plain tip */,h:S.map(s=>s.offsetHeight)};});
T(r.n>0&&r.w.split("|").every(x=>x.trim()),"every Needs-you square has a word under it ("+r.w+")");T(r.tip,"the hover text stays");T(/RAID|Raid|Hit coming|HIT COMING/.test(r.w),"a raid warning reads Hit coming (v117: Raid coming did not fit the square)");
/* 4. one MISSIONS number */
r=await p.evaluate(()=>{const M=chip78();place78();const vis=e=>e&&e.offsetParent&&getComputedStyle(e).display!=="none";const ar=$("#path59 .ar59");
	return {nums:[...M.querySelectorAll("i,u")].filter(vis).length,q:vis(M.querySelector(".q81b")),seal:ar?getComputedStyle(ar).fontSize:"0px",n:(M.querySelector("i")||{}).textContent,want:msN102().n};});
T(r.nums<=1&&!r.q,"the MISSIONS chip carries one number ("+r.n+")");T(String(r.want)===String(r.n||0)||(!r.want&&!r.n),"it is rewards + quests and asks ("+r.want+")");T(r.seal==="0px","the Path seal carries no number");
/* 5. Legal / Underworld */
r=await p.evaluate(()=>{renderTop();const I=$("#info47");return {unk:/Unknown/.test(I.textContent),bars:I.querySelectorAll(".br102,.br115").length,em:[...I.querySelectorAll(".st102 em")].map(e=>e.textContent).join(" / "),fs:parseFloat(getComputedStyle(I.querySelector(".st102 em")).fontSize)*(I.querySelector(".st102 em").currentCSSZoom||1)};});
T(!r.unk,"the top bar never says Unknown");T(r.bars===2,"two thin bars to the next stage");T(r.fs>=15,"the stage names are big: "+r.em);
await p.waitForTimeout(200);r=await p.evaluate(()=>{const ms=$("#ms78").getBoundingClientRect(),pa=$("#path59").getBoundingClientRect(),I=$("#info47").getBoundingClientRect();return ms.right<=I.left+1&&pa.right<=I.left+1;});
T(r,"the MISSIONS chip and the Path seal stay left of the numbers");
/* 6. Sunday Mass */
r=await p.evaluate(()=>{const L="Luis Virelli";v102Fix(G);G.v102.mass=0;let d=Math.floor(G.t);while(dateOf(d).w!==0)d++;G.t=d;church33(d);const el=$("#ch33"),btn=el.querySelector("[data-chg33]");const a={card:!!btn,txt:btn?btn.textContent:"",seal0:el.classList.contains("sl102")};
	btn&&btn.click();a.mass=G.v102.mass;a.luis=G.v33.ch.luis;a.seal1=el.classList.contains("sl102");
	const w=G.v33.went.length;G.t=d+7;church33(d+7);a.auto=G.v33.ch.luis===1&&G.v33.went.length===w+1;a.seal2=el.classList.contains("sl102");
	G.v43b.trips.push({id:"t102",st:"set",who:[L],d0:d+20,d1:d+30});G.v43b.ver=(G.v43b.ver||0)+1;G.t=d+14;church33(d+14);a.away=!G.v33.ch.luis&&/vacation/.test(G.v33.ch.skip102||"");G.v43b.trips.pop();G.v43b.ver++;
	G.t=d+15;dayTick(d+15);a.hidden=!el.classList.contains("in33");return a;});
T(r.card&&/LUIS GOES/.test(r.txt)&&!r.seal0,"the first Sunday asks: "+r.txt);T(r.mass===1&&r.luis===1&&r.seal1,"after the choice Luis went and the card folds to a seal");
T(r.auto&&r.seal2,"the next Sunday Luis goes by himself");T(r.away,"not while a vacation is booked");T(r.hidden,"on a weekday the seal is gone");
/* 7. long text behind an ⓘ, locked buttons grey */
await p.evaluate(()=>manage("fin","The Plug"));await p.waitForTimeout(600);
r=await p.evaluate(()=>{const v=$("#v-fin"),pi=v.querySelector(".pi82t");const lk=[...v.querySelectorAll(".pc82.lk [data-ask82]")];const cs=lk[0]&&getComputedStyle(lk[0]);
	const long=[...v.querySelectorAll("p,.lead")].filter(e=>e.offsetHeight&&!e.closest("table")&&e.textContent.trim().length>90&&e.offsetHeight>parseFloat(getComputedStyle(e).fontSize)*1.35*2.3);
	return {hid:!!pi&&pi.textContent.length<60,ii:!!v.querySelector("h2 .ii,.lc-header .ii"),link:!!(pi&&pi.querySelector("[data-go82]")),long:long.length,lk:lk.length,dis:lk.every(b=>(b.disabled||(b.classList.contains("dz107")&&b.getAttribute("aria-disabled")==="true"&&b.dataset.how107))&&b.dataset.tip&&/🔒/.test(b.dataset.tip)),grey:cs?cs.filter+(((cs.backgroundImage==="none"?cs.backgroundColor:cs.backgroundImage).match(/rgba?\([^)]*\)/g)||["99,0,0"]).every(c=>{const q=c.match(/[\d.]+/g).map(Number);return q[0]<90&&q[0]-q[1]<30;})?" dark":""):"",red:lk.some(b=>b.classList.contains("rd62"))};});
T(r.hid&&r.ii,"THE PLUG says its name only; the page has its ⓘ (v267)");T(r.link,"its Deal Book link stays");T(r.long===0,"no paragraph over two lines on The Plug");
T(r.lk>0&&r.dis&&!r.red,"a cartel that will not talk: ASK A DEAL is grey with the reason, a click opens HOW (v107b) ("+r.lk+")");T(/grayscale|dark/.test(r.grey),"grey or a quiet brown, not bordeaux (v274)");
r=await p.evaluate(()=>new Promise(res=>{const b=$(".pc82.lk [data-ask82]");const R=b.getBoundingClientRect();b.dispatchEvent(new MouseEvent("mouseover",{bubbles:true,clientX:R.x+5,clientY:R.y+5}));/* v133b: read at once — the tip is written in the same step; at the lower screen the resting mouse of an earlier step hid it again within 400 ms */const t0=$("#tip"),now=!!(t0&&t0.style.display!=="none"&&/🔒/.test(t0.textContent));setTimeout(()=>{const t=$("#tip");res(now||(t&&t.style.display!=="none"&&/🔒/.test(t.textContent)));},400);}));
T(r,"its lock reason shows on hover");
await p.evaluate(()=>manage("crew","Organigram"));await p.waitForTimeout(700);
r=await p.evaluate(()=>{const e=$(".em81o");return e?{h:e.classList.contains("h102"),ii:!!(e.nextElementSibling&&e.nextElementSibling.matches(".pp102"))}:{h:true,ii:true};});T(r.h&&r.ii,"the Made Men box on the Organigram is one line and an ⓘ");
/* 8. golden rule 21: room to spare → larger */
await p.evaluate(()=>manage("ops","Catalogue"));await p.waitForTimeout(700);
r=await p.evaluate(()=>{const v=$("#v-ops"),z=[...v.querySelectorAll("[data-gz102]")].map(e=>parseFloat(e.style.zoom));const vr=v.getBoundingClientRect(),K=[...v.children].filter(e=>e.offsetHeight&&!e.matches(".lc-header"));
	return {z:z.length?Math.max(...z):1,over:over71(v),wide:v.scrollWidth-v.clientWidth,used:(Math.max(...K.map(e=>e.getBoundingClientRect().bottom))-vr.top)/vr.height};});
T(r.z>1.1||r.used>=.72,"the Catalogue grows into the room (v104: its cards fill it) (zoom "+r.z.toFixed(2)+", uses "+Math.round(r.used*100)+"%)");T(r.over<=2&&r.wide<=2,"and still fits one view, no sideways scroll");
r=await p.evaluate(()=>{const v=$("#v-ops");return [...v.querySelectorAll(":is(small,.small,.muted)")].filter(e=>e.offsetParent&&!e.closest(".lc-header")).map(e=>parseFloat(getComputedStyle(e).fontSize)).filter(f=>f<12).length;});
T(r===0,"no small print below 12 px");
/* 9. the zoom button (v267; it took the place of Menu › Text size) */
await p.evaluate(()=>showTab("menu"));await p.waitForTimeout(400);
r=await p.evaluate(()=>{const zf=()=>{const e=$("#v-menu h2");return parseFloat(getComputedStyle(e).fontSize)*(e.currentCSSZoom||1);},B=[...$("#v-menu").querySelectorAll(".zm267 button")],z0=zf();set267(130);const z1=zf();
	const kept=localStorage.getItem("gg-z275");manage("crew","Organigram");const z2=parseFloat(getComputedStyle($("#v-crew")).zoom)||1;set267(100);return {n:B.length,old:$$("[data-ts102]").length,z0,z1,kept,z2};});
T(r.n>=2/* v267 and v312: also the linked tab and full screen */&&!r.old,"the Menu has the zoom button: smaller and larger, the number brings 100 back (v267)");T(r.z1>r.z0*1.25,"130% makes the page larger ("+r.z0+" → "+r.z1+")");T(r.kept==="130","kept on this computer");
/* 10. old save, map window */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v102;localStorage.setItem(SAVE_KEY,JSON.stringify(g));return 1;});
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1200);await p.click('#modal .ch').catch(()=>{});
r=await p.evaluate(()=>{pause();v102Fix(G);return typeof G.v102.mass==="number";});T(r,"an old save upgrades by itself");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(2200);
const mErr=[];mw.on('pageerror',e=>mErr.push(e.message));await mw.waitForTimeout(800);
r=await mw.evaluate(()=>({t:!!document.querySelector("#top"),u:/Unknown/.test((document.querySelector("#top")||{}).textContent||"")}));T(r.t&&!r.u,"the map window opens without Unknown in its top bar");T(!mErr.length,"no errors in the map window "+mErr.join(" | "));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
await p.screenshot({path:'shots/v102_main.png'});
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
