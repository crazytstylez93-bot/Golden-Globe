/* v31: long tables sort/filter all rows, the daily redraw keeps its place, a full trap house, hub sets need shipped product, the packed save. */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const src=fs.readFileSync('audit30.js','utf8');const setup=src.slice(src.indexOf("const r=await p.evaluate(()=>{")+"const r=await p.evaluate(()=>{".length,src.indexOf("return {own:G.own.length"));
await p.evaluate(new Function(setup));await p.evaluate(()=>{try{show59=function(){};}catch(e){}$("#modal").classList.remove("on");});const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);
/* 1. the crew list: sort, chips and filter on all rows */
let r=await p.evaluate(()=>{G.ui.sub.crew="People";G.ui.sec26["crew|People"]="Crew";showTab("crew");renderPage("crew");const tb=$("#v-crew table[data-k31]");if(!tb)return {none:1};
	const all=Object.keys(G.recruits).filter(n=>G.crew.includes(n));
	const ths=[...tb.rows[0].cells];const ci=ths.findIndex(t=>/COMBAT/i.test(t.textContent));const k=tb.dataset.k31;G.ui.more30=G.ui.more30||{};G.ui.more30[k]=2000;renderPage("crew");const colAll=[...$("#v-crew table[data-k31]").rows].slice(1).map(r=>v9Num(r.cells[ci].innerText)).filter(x=>x!=null);window.FAR31=[...$("#v-crew table[data-k31]").rows].slice(0,501).pop().cells[0].textContent.trim().split(/\s+/).sort((a,b)=>b.length-a.length)[0];delete G.ui.more30[k];renderPage("crew");
	$("#v-crew table[data-k31]").rows[0].cells[ci].click();const tb2=$("#v-crew table[data-k31]");const v1=tb2.rows[1].cells[ci].innerText;const shown=[...tb2.rows].slice(1).filter(r=>!r.classList.contains("more30")).map(r=>v9Num(r.cells[ci].innerText));const sorted=shown.every((x,i)=>!i||x<=shown[i-1]);const maxL=Math.max(...colAll);
	const chips=[...$$("#v-crew [data-ch]")].map(b=>b.textContent.trim());const free=[...$$("#v-crew [data-ch]")].find(b=>/Free/.test(b.textContent));free.click();
	const tb3=$("#v-crew table[data-k31]"),st=[...tb3.rows].slice(1).filter(r=>!r.classList.contains("more30")).map(r=>r.cells[r.cells.length-1].innerText.trim().toLowerCase());
	const allChip=[...$$("#v-crew [data-ch]")].find(b=>b.dataset.ch==="all");allChip.click();
	return {n:+tb.dataset.n31,all:all.length,ci,v1,maxL,sorted,chips,freeRows:st.length,allFree:st.every(s=>s==="free"),more:!!$("#v-crew tr.more30")};});
console.log(JSON.stringify(r));ok(r.n===r.all+1/* and Luis */&&r.n>200,"crew table carries all rows ("+r.n+" of "+r.all+")");ok(r.sorted&&+r.v1===r.maxL,"sorting a column sorts all rows (top "+r.v1+", best of all "+r.maxL+")");ok(r.allFree&&r.freeRows>0,"Free chip filters the whole list ("+r.freeRows+" shown)");ok(/\d{3}/.test(r.chips[0]),"chip count counts all rows: "+r.chips[0]);
const inp=await p.$('#v-crew .v9q input');const far=await p.evaluate(()=>window.FAR31);await inp.type(far);await p.waitForFunction(()=>{const e=document.querySelector("#v-crew .v9q .small");return e&&/found/.test(e.textContent);},null,{timeout:8000}).catch(()=>{});/* v297: 740 names take their time */
r=await p.evaluate(()=>{const tb=$("#v-crew table[data-k31]"),rows=[...tb.rows].slice(1).filter(r=>!r.classList.contains("more30"));const f=window.FAR31.toLowerCase();return {far:window.FAR31,rows:rows.length,all:rows.length>0&&rows.every(r=>r.textContent.toLowerCase().includes(f)/* v266 folds rows away: textContent */),focus:document.activeElement&&document.activeElement.value,found:($("#v-crew .v9q .small")||{}).textContent};});
console.log(JSON.stringify(r));ok(r.all&&r.focus===r.far,"filter box filters all rows and keeps the cursor ("+r.found+")");
await p.evaluate(()=>{Q31[$("#v-crew table[data-k31]").dataset.k31]="";renderPage("crew");});
/* 2. the daily redraw keeps open folds and scroll boxes, and waits while the mouse moves */
r=await p.evaluate(()=>{const res={};try{document.activeElement.blur();}catch(e){}   /* v81: the test moves to another tab in the same tick, so the filter box it typed in would still hold the cursor */
	const run=(t,s,sec,fn)=>{G.ui.sub[t]=s;G.ui.sec26[t+"|"+s]=sec;showTab(t);renderPage(t);G.playing=true;const v=$("#v-"+t);fn.set(v);
	UI31.mv=0;UI31.wh=0;UI31.down=0;AR30.t=0;AR30.d=-1;AR30.cost=1;G.t+=1;const t0=AR30.t;autoRef30();const re=AR30.t!==t0;const out=fn.get($("#v-"+t));G.playing=false;return Object.assign({re},out);};
	/* v82: the Plug, the last page with folds, is in Finances — a tab that follows the clock and not the daily redraw. So: the daily redraw is watched on Family & Crew, the folds on the Plug through the same keeper (keep31) */
	res.crews=run("crew","Family","Dinner",{set:v=>{},get:v=>({})});
	{manage("fin","The Plug");G.ui.sec26["fin|The Plug"]="The Plug";renderPage("fin");const v=$("#v-fin"),d=[...v.querySelectorAll("details")];d.forEach(x=>x.open=false);if(d.length>7){d[3].open=true;d[7].open=true;}else if(d.length>1){d[0].open=true;d[d.length-1].open=true;}res.crews.want=d.map((x,i)=>x.open?i:-1).filter(i=>i>=0);
	 keep31(v,()=>renderPage("fin"));res.crews.open=[...$("#v-fin").querySelectorAll("details")].map((x,i)=>x.open?i:-1).filter(i=>i>=0);res.crews.scroll=$("#v-fin").scrollTop;}
	{G.ui.sub.fin="Bribes & Law";G.ui.sec26["fin|Bribes & Law"]="Bribes & Law";showTab("fin");renderPage("fin");const bx=()=>[...$("#v-fin").querySelectorAll("details.bl41")];bx().forEach((x,i)=>x.open=i===1||i===3);   /* v41: the page is agency blocks now (no inner scroll boxes): the open blocks must stay open */
	 UI31.mv=0;UI31.wh=0;UI31.down=0;const before=$("#v-fin").firstElementChild;CLOCK30=1;LASTA30=0;renderPage("fin");CLOCK30=0;res.bribes={re:$("#v-fin").firstElementChild!==before,box:bx().map((x,i)=>x.open?i:-1).filter(i=>i>=0)};}
	G.playing=true;UI31.mv=performance.now();AR30.t=0;AR30.d=-1;G.t+=1;const t1=AR30.t;autoRef30();res.waited=AR30.t===t1;
	UI31.mv=0;UI31.down=1;AR30.t=0;AR30.d=-1;G.t+=1;const t2=AR30.t;autoRef30();res.waitedDown=AR30.t===t2;UI31.down=0;G.playing=false;return res;});
console.log(JSON.stringify(r));ok(r.crews.re&&r.bribes.re,"redraw ran");ok(r.crews.want.length>=1&&JSON.stringify(r.crews.open)===JSON.stringify(r.crews.want),"open folds stay open "+JSON.stringify(r.crews.open));ok(Math.abs(r.crews.scroll-900)<2||r.crews.scroll===0,"page scroll kept — or, since v71, the page does not scroll at all ("+r.crews.scroll+")");
ok(JSON.stringify(r.bribes.box)==="[1,3]","Bribes & Law: open agency blocks kept "+JSON.stringify(r.bribes.box));ok(r.waited&&r.waitedDown,"no redraw while the mouse moves or a button is held");
/* 3. a full trap house */
r=await p.evaluate(()=>{const H=houses25(),h=H[0];const cr=G.sc24.crews;cr.forEach(c=>c.trap=h.id);G.stash.coke=5000;G.stash.meth=5000;const before={coke:G.stash.coke,meth:G.stash.meth};
	const need=cr.reduce((s,c)=>s+needWk25(c),0);supply25();const used=before.coke-G.stash.coke+before.meth-G.stash.meth;const C=cr[0];
	/* the pages moved (v69, v103): the line is looked for where the houses and the crews stand today */let txt="",at="";for(const [t,s] of [["ops","Street Lines"],["ops","Trap Houses"],["crew","Street Crews"],["ops","The Flow"]]){try{$("#modal").classList.remove("on");manage(t,s);const x=$("#v-"+G.ui.tab).textContent,w=$("#v-"+G.ui.tab+" .bw98");if(/full — corners sell|trap house is full/.test(x)||w){txt="trap house is full";at=t+"|"+s+(w?": "+w.textContent.trim().slice(0,70):"");break;}}catch(e){}}
	return {wk:wk31(h),need:+need.toFixed(1),used:+used.toFixed(1),full:G.v31.full[h.id],f:C.full31,sup:C.sup25,why:C.why,at,page:/full — corners sell|trap house is full/.test(txt)};});
console.log(JSON.stringify(r));ok(r.full&&r.used<=r.wk*1.6+0.01&&r.used<r.need,"a full house passes on about its space ("+r.used+" of "+r.need+" kg, space "+r.wk+")");ok(r.page&&/trap house is full/.test(r.why),"The Flow names what holds the set back, and the crew's own line says the house is full ("+r.at+")");
/* 4. sets in other cities need product shipped there */
r=await p.evaluate(()=>{const q=CQ29.find(x=>x.k==="United States of America"&&x.c!=="Los Angeles"&&hubGangs30(x.c).length);G.hub23=G.hub23||{};G.hub23[q.c]={day:Math.floor(G.t)};G.states=G.states||{};G.states[q.st]=1;
	G.v31.grace=0;G.stash.coke=3000;const C=cands30().find(c=>c.dist==="h:"+q.c);G.rep.fear=90;G.dirty+=1e9;let tries=0;while(!G.v30.aff.some(a=>a.dist==="h:"+q.c)&&tries++<40){Object.keys(G.v30.cd).forEach(k=>delete G.v30.cd[k]);G.t+=1;flip30(C.key,"buy");}
	const a=G.v30.aff.find(x=>x.dist==="h:"+q.c);if(!a)return {noflip:1};a.prod="coke";const ship0=G.v31.ship.length;autoCity31(q.c);const ship1=G.v31.ship.length,la0=G.stash.coke;
	const out=[];for(let i=0;i<21;i++){G.t+=1;dayTick(Math.floor(G.t));$('#modal').classList.remove('on');out.push([Math.floor(G.t)%7,+(hs31(q.c).coke||0).toFixed(1),a.wk,a.from31]);}
	/* v82: Affiliates is in Recruiting; the supply row is the 🚚 City supply window */manage("under","Affiliates");const hb=$("#v-crew [data-hub82]");if(hb)hb.click();let pg=(hb?"":"NO BUTTON ")+$("#modal").innerText;$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}const sb=$('#v-crew [data-ms82="'+a.id+'"]');if(sb){sb.click();pg+=" "+$("#modal").innerText;$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}}
	return {city:q.c,days:days31(q.c),km:km31(q.c),shipped:ship1>ship0||G.v31.ship.length>0||(hs31(q.c).coke||0)>0,days21:out.filter(x=>x[0]===3),box:/Supply to the other cities/i.test(pg),from:/from the city's stock|nothing in the city/i.test(pg)};});
console.log(JSON.stringify(r));ok(r.shipped,"a truck goes to "+r.city+" ("+r.km+" km, "+r.days+" days)");ok(r.days21&&r.days21.some(x=>x[3]==="city"&&x[2]>0),"the set sells from the city's stock");ok(r.box&&r.from,"Affiliates shows the supply row");
await p.screenshot({path:'shots/v31_hub.png'});
/* 6. speed pieces: the fast crew list, the wall, the picture list */
r=await p.evaluate(async()=>{const o={};const n0=G.crew.length;o.big=n0>64;o.has=G.crew.includes(G.crew[n0-1]);G.crew.push("Zz Test31");o.push=G.crew.includes("Zz Test31");G.crew.splice(G.crew.indexOf("Zz Test31"),1);o.splice=!G.crew.includes("Zz Test31");
	G.crew=G.crew.concat(["Yy Test31"]);o.reassign=G.crew.includes("Yy Test31")&&!!G.crew.__f31;G.crew=G.crew.filter(x=>x!=="Yy Test31");o.filter=!G.crew.includes("Yy Test31");o.json=JSON.parse(JSON.stringify(G)).crew.length===G.crew.length;
	G.ui.sub.crew="People";G.ui.sec26["crew|People"]="Wall";G.ui.wf26="all";showTab("crew");renderPage("crew");/* v211: the wall turns pages of V211.wall names */const nm=()=>$$("#v-crew .wb211").map(e=>e.dataset.wn211);G.ui.wp211=0;renderPage("crew");const A=nm();o.faces=$$("#v-crew .fc26").length;o.more=!!$('#v-crew [data-wp211="1"]');$('#v-crew [data-wp211="1"]').click();const B=nm();o.faces2=B.filter(x=>!A.includes(x)).length;o.pg=V211.wall;
	await pk31();o.pk=PK31 instanceof Set;await GGPics.put("person:Zz Test31",new Blob([new Uint8Array([1,2,3])],{type:"image/png"}));o.pkAdd=PK31.has("person:Zz Test31");await GGPics.del("person:Zz Test31");o.pkGone=!PK31.has("person:Zz Test31");return o;});
console.log(JSON.stringify(r));ok(r.big&&r.has&&r.push&&r.splice&&r.reassign&&r.filter&&r.json,"the fast crew list answers right after push, splice and a new list");ok(r.faces===r.pg&&r.more&&r.faces2===r.pg,"the wall shows "+r.pg+" faces, NEXT shows "+r.pg+" others");ok(r.pk&&r.pkAdd&&r.pkGone,"the picture list follows adds and removals");
/* 5. the packed save */
r=await p.evaluate(async()=>{const t=G.t;const a=performance.now();save(true);const sync=performance.now()-a;await SQ31;const z=localStorage.getItem(SAVE_KEY+".z"),pl=localStorage.getItem(SAVE_KEY);return {t,sync:+sync.toFixed(1),zKB:z?Math.round(z.length/1024):0,plain:!!pl,jsonKB:ZINFO31.plainKb,ms:ZINFO31.ms};});
console.log(JSON.stringify(r));ok(r.zKB>0&&!r.plain,"packed save written ("+r.zKB+" KB for "+r.jsonKB+" KB, "+r.sync+" ms on the main thread)");const T0=r.t;
await p.evaluate(()=>{window.onbeforeunload=null;});
/* reload: the tab-close save is plain; take it out to load the packed one */
await p.evaluate(()=>{save=function(){};});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
r=await p.evaluate(()=>({t:G.t,own:G.own.length,v31:!!G.v31,plain:!!localStorage.getItem(SAVE_KEY)}));console.log(JSON.stringify(r));ok(Math.abs(r.t-T0)<0.01&&r.own>300,"the packed save loads (t "+r.t+")");
/* closing the tab writes a plain save; it wins on the next load */
await p.evaluate(()=>{G.t+=5;});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
r=await p.evaluate(()=>({t:G.t}));ok(Math.abs(r.t-(T0+5))<0.01,"the save written on closing loads ("+r.t+")");
console.log(errs.slice(0,10).join('\n')||'no errors');await b.close();})();
