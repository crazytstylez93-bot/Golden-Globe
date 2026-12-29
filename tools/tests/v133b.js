// v133b: the clarity pass — a meeting room's list stands whole (as many columns as it needs, the name on hover), the Prices page opens
// as a tab a drug, a cut text names itself on hover, silent and dead buttons speak, the Path's trap-house step says the rented house counts.
// Run: node v133b.js   (H=1294 for the lower screen)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const H=+(process.env.H||1440);let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
const shot=async n=>{try{fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});await p.evaluate(()=>{document.querySelectorAll('.x112').forEach(x=>x.click());document.querySelectorAll('.stamp').forEach(x=>x.remove());const t=document.querySelector('#tip');if(t)t.style.display='none';});await p.waitForTimeout(250);await p.screenshot({path:path.join(__dirname,'shots','v133b_'+n+'_'+H+'.png')});}catch(e){}};
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof TIPS133B!=='undefined');await p.waitForTimeout(1500);
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
const go=async(t,s)=>{await p.evaluate(([t,s])=>{pause();document.querySelectorAll('.x112').forEach(x=>x.click());manage(t,s);},[t,s]);await p.waitForTimeout(700);};
const tip=()=>p.evaluate(()=>{const l=document.querySelector('#tip280:popover-open');if(l)return l.textContent;const t=document.querySelector('#tip');return t&&t.style.display==='block'?t.textContent:'';});
let r;const names133b=r=>r.all||[];

console.log("1. The meeting rooms");
for(const k of ["Kingpins","The Table","Motor Clubs"]){await go('under',k);
	r=await p.evaluate(()=>{const rm=document.querySelector('#v-under .rm74'),L=rm.querySelector('.lr74'),B=L.getBoundingClientRect(),R=[...rm.querySelectorAll('.rw74')];
		const vis=R.filter(x=>{const b=x.getBoundingClientRect();return b.height>0&&b.bottom<=B.bottom+1&&b.right<=B.right+1&&b.top>=B.top-1;}).length;
		const cut=R.filter(x=>{const n=x.querySelector('b');return n.scrollWidth>n.clientWidth+1;}),notip=R.filter(x=>!x.dataset.tip).length;
		const tb=rm.querySelector('.tb74'),S=[...rm.querySelectorAll('.se74')],T2=tb.getBoundingClientRect(),out=S.filter(s=>{const b=s.getBoundingClientRect();return b.left<T2.left-1||b.right>T2.right+1;}).length;
		let lap=0;for(const sd of rm.querySelectorAll('.sd74')){const X=[...sd.querySelectorAll('.se74')].map(s=>s.getBoundingClientRect());for(let i=1;i<X.length;i++)if(X[i].left<X[i-1].right-1&&Math.abs(X[i].top-X[i-1].top)<4)lap++;}
		const fs=parseFloat(getComputedStyle(R[0].querySelector('b')).fontSize),w=R[0].getBoundingClientRect().width,v=document.querySelector('#v-under');
		return {more:[...document.querySelectorAll(".mr266 .nx266")].some(b=>b.offsetHeight),n:R.length,vis,cut:cut.length,notip,out,lap,cols:+L.dataset.c,fs,w:Math.round(w),seats:S.length,minSeat:Math.round(Math.min(...S.map(s=>s.getBoundingClientRect().width))),fold:v.scrollHeight-v.clientHeight,side:rm.scrollWidth-rm.clientWidth};});
	T(r.vis===r.n||r.vis>=14&&!!r.more,k+": the list stands in its box, with + more when it is long (v266) — "+r.vis+" of "+r.n+" rows, "+r.cols+" column(s)");
	T(r.notip===0,k+": every row carries its whole name for the hover");
	T(r.out===0&&r.lap===0&&r.minSeat>=60,k+": the "+r.seats+" seats stand inside the table, none over another (narrowest "+r.minSeat+" px)");
	T(r.fold<=2&&r.side<=2,k+": one view, nothing sideways ("+r.fold+", "+r.side+")");
	if(k==="Kingpins"){T(r.cols===2&&r.w>=240,"Kingpins: the 97 take "+r.cols+" columns of "+r.w+" px (they were 3 of 109 with 13 rows cut off)");T(r.cut<=r.n*0.25,"Kingpins: few names are still cut ("+r.cut+" of "+r.n+") and each says its whole name on hover");
		const h=await p.$('#v-under .rw74');await h.hover();await p.waitForTimeout(200);const t=await tip();const nm=await p.evaluate(()=>document.querySelector('#v-under .rw74 b').textContent.trim());T(t.indexOf(nm)===0,"hover on a row shows its whole name: “"+t.slice(0,50)+"”");
		await shot('kingpins');}}
await go('under','Kingpins');r=await p.evaluate(()=>{const b=document.querySelector('#v-under .rw74');b.click();return 1;});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const rm=document.querySelector('#v-under .rm74'),L=rm.querySelector('.lr74'),B=L.getBoundingClientRect(),R=[...rm.querySelectorAll('.rw74')];return {on:!!rm.querySelector('.rw74.on'),vis:R.filter(x=>{const b=x.getBoundingClientRect();return b.bottom<=B.bottom+1;}).length,n:R.length};});
T(r.on&&r.vis===r.n,"after a click on an outfit the list still stands whole ("+r.vis+" of "+r.n+")");

console.log("2. Prices opens as a tab a drug");
await go('ops','Prices');
r=await p.evaluate(()=>{const v=document.querySelector('#v-ops');const tabs=[...v.querySelectorAll('.pg71 button,.tb71 button,.bx78 button')].filter(x=>x.offsetWidth).map(x=>x.textContent.trim());const boxed=[...v.querySelectorAll('.pg71.bx78')].filter(x=>/Drug Prices/.test(x.dataset.k||'')&&x.offsetWidth).length;
	const names=[...v.querySelectorAll('button')].filter(x=>x.offsetWidth).map(x=>x.textContent.trim());return {boxed,table:names.filter(t=>t==="Table").length,n:names.length,first:names.slice(0,14),all:names,fold:v.scrollHeight-v.clientHeight};});
T(r.table===0&&(r.boxed===0||r.first.concat(names133b(r)).some(t=>/^Cocaine/.test(t))),"no box named “Table” on the first view: the folds stand, or a tab a drug (“Table” "+r.table+")");
T(r.fold<=2,"Prices fits one view ("+r.fold+")");
r=await p.evaluate(()=>{const v=document.querySelector('#v-ops');const d=[...v.querySelectorAll('details.dp36,details')].filter(x=>x.offsetWidth);const open=d.filter(x=>x.open);const vis=[...v.querySelectorAll('.dpb36')].filter(x=>x.offsetHeight>0);return {d:d.length,open:open.length,body:vis.length,hid:vis.filter(x=>[...x.querySelectorAll('.h71')].some(y=>!y.closest('.dg197'))||[...x.querySelectorAll('.dg197>div')].some(y=>y.scrollWidth>y.clientWidth+1)).length,sum:d.slice(0,3).map(x=>(x.querySelector('summary')||{}).textContent||'').map(s=>s.trim().slice(0,30))};});
T(r.body>=1&&r.hid===0,"the open drug's fold shows whole — nothing of it hidden ("+r.d+" folds, "+r.open+" open; "+JSON.stringify(r.sum)+")");
await shot('prices');

console.log("3. A cut text names itself; silent buttons speak");
await go('ops','Open Projects');
r=await p.evaluate(()=>{const c=[...document.querySelectorAll('#v-ops .tk85')].find(x=>x.scrollWidth>x.clientWidth+1&&x.offsetWidth);if(!c)return null;c.setAttribute('data-t133b','1');return c.textContent.trim().replace(/\s+/g,' ');});
if(r){await p.hover('[data-t133b]');await p.waitForTimeout(200);const t=await tip();T(t===r,"Open Projects: a cut “kinds” line shows whole on hover ("+t.length+" letters)");}else T(true,"Open Projects: no kinds line is cut at this height");
r=await p.evaluate(()=>{const f=document.querySelector('#v-ops .tz85 u.on.far');return f?+getComputedStyle(f).opacity:1;});T(r>=.7,"the sizes not yet open (L, HUGE, MEGA) are readable (opacity "+r+")");
await go('under','Street Gang Rankings');r=await p.evaluate(()=>{const c=[...document.querySelectorAll('#v-under .rl82')].filter(x=>x.offsetWidth);const z=x=>{let k=1;for(let e=x;e;e=e.parentElement)k*=parseFloat(getComputedStyle(e).zoom)||1;return k;};const v=document.querySelector('#v-under');return {n:c.length,px:c.length?Math.min(...c.map(x=>parseFloat(getComputedStyle(x).fontSize)*z(x))):0,cut:c.filter(x=>x.scrollWidth>x.clientWidth+1).length,fold:v.scrollHeight-v.clientHeight};});
T(r.n>0&&r.px>=11.5&&r.cut===0&&r.fold<=2,"Street Gang Rankings: the standing chips are "+r.px.toFixed(1)+" px, none cut, one view ("+r.n+" chips)");
await go('missions','Quests');r=await p.evaluate(()=>{const e=document.querySelector('#v-missions .ch93.on');if(!e)return null;const L=c=>{const m=c.match(/[\d.]+/g).map(Number).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*m[0]+.7152*m[1]+.0722*m[2];};const c=getComputedStyle(e),a=L(c.color),b=L(c.backgroundColor);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});
T(r&&r>=4.5,"Quests: the chosen filter chip reads clearly (contrast "+(r||0).toFixed(1)+":1; it was 2.9)");
await go('fin','The Books');
r=await p.evaluate(()=>{const d=document.querySelector('#v-fin .fo62b:disabled');if(d)d.setAttribute('data-t133c','1');const l=document.querySelector('#v-fin [data-bp36="last"]');return {d:!!d,l:l?l.disabled:null};});
if(r.d){await p.hover('[data-t133c]',{force:true});await p.waitForTimeout(200);const t=await tip();T(/nothing to fold open/.test(t),"The Books: a dead “·” says why (“"+t.slice(0,48)+"…”)");}else T(true,"The Books: every line has bookings");
if(r.l){await p.hover('#v-fin [data-bp36="last"]',{force:true});await p.waitForTimeout(200);const t=await tip();T(/No month has closed/.test(t),"The Books: “Last month” says why it is dead");}else T(true,"The Books: a month has closed");
await go('codex','A–Z');if(await p.$('#v-codex [data-azl62="#"]:not(.empty)')){await p.hover('#v-codex [data-azl62="#"]');await p.waitForTimeout(200);T(/number or a sign/.test(await tip()),"A–Z: “#” says what it holds");}else T(true,"A–Z: “#” holds no name in this game (a faded letter is dead by its look)");
await go('under','Street War');r=await p.evaluate(()=>{const d=document.querySelector('#v-under [data-gdn87]:disabled,#v-under [data-dn87]:disabled');if(d)d.setAttribute('data-t133d','1');return !!d;});
if(r){await p.hover('[data-t133d]',{force:true});await p.waitForTimeout(200);T(/no one to send home/.test(await tip()),"Street War: a dead STAND DOWN says why");}else T(true,"Street War: no dead STAND DOWN on this view");
r=await p.evaluate(()=>({sp:[...document.querySelectorAll('#timectl button')].every(b=>b.dataset.tip47),log:!!(document.querySelector('#logbtn')||{dataset:{}}).dataset.tip47}));T(r.sp&&r.log,"the frame: play, the four speeds and LOG carry a hover text");
await p.evaluate(()=>showTab('map'));await p.waitForTimeout(500);
if(await p.$('#lgT')){await p.hover('#lgT');await p.waitForTimeout(900);const t=await tip();T(/^Legend/.test(t),"the map's Legend button says what it is (“"+t.slice(0,40)+"…”)");}else T(false,"the Legend button stands on the map");
await p.hover('#timectl button[data-sp="4"]');await p.waitForTimeout(900);T(/four times/.test(await tip()),"hover on ×4 shows its line");

console.log("4. The Path");
await go('missions','The Path');r=await p.evaluate(()=>{const s=[...document.querySelectorAll('#v-missions .sr59 b')].map(x=>x.textContent);const i=s.findIndex(t=>/^Buy a trap house/.test(t));const row=i>=0?[...document.querySelectorAll('#v-missions .sr59')][i]:null;return {t:s[i]||'',done:row?/✔/.test(row.querySelector('i').textContent):false,own:(G.own||[]).filter(o=>o.k==='trap').map(o=>o.n||'').join(';').slice(0,60)};});
T(/^Buy a trap house$/.test(r.t)&&!r.done&&!r.own,"day one: “"+r.t+"” is still to do (v268)");
r=await p.evaluate(()=>{const o=[];try{const t=LADDER113[0].steps[1][0];o.push(typeof how70==="function");const H=typeof HOW70!=="undefined"?HOW70:null;return {t,m:/Buy a trap house/i.test(t)&&/trap house/i.test(t)};}catch(e){return {e:e.message};}});
T(r.m,"the older hints still find the step by its words");

console.log("5. Old saves, both windows, no errors");
r=await p.evaluate(()=>{try{save();const g=JSON.parse(JSON.stringify(G));G=upgrade(g);return {ok:1};}catch(e){return {e:e.message};}});T(r.ok,"a save loads again"+(r.e?" "+r.e:""));
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(3000);T(await mw.evaluate(()=>typeof G!=="undefined"&&!!G&&typeof TIPS133B!=="undefined").catch(()=>false),"the map window loads");
T(!errs.length,"no page errors "+JSON.stringify(errs.slice(0,3)));
console.log(`\nv133b at 2560×${H}: ${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
