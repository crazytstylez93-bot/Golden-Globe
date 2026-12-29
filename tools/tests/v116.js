/* v116: the full-file check (Session 60) — the paragraph pass reads before it writes, crew badges draw their portrait when seen, the family tree measures
   itself once a draw, a page is not fitted again when nothing changed; the results must be the same as before, only faster.
   Run from tools/tests: node v116.js (H=1294 for the smaller screen). */
const {boot}=require('./pops111.js');const fs=require('fs');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('  ✔ '+m);}else{bad++;console.log('  ✘ '+m);}};
(async()=>{const H=+(process.env.H||1440);console.log('v116 at 2560×'+H);const {b,p,errs}=await boot(H);const ctx=p.context();
	/* a bigger game: 300 men, 120 buildings, a month */
	await p.evaluate(()=>{G.cash+=5e9;G.dirty+=1e9;const places=[...DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id)];const n0=G.own.length;
		for(const S of SPECS){for(const d of places){try{const D=findPlace(d);if(!D||!specFits(S,D)[0]||!freeSlots(D,S.k))continue;quiet13(()=>buyBuilding(S.id,d));}catch(e){}if(G.own.length>=n0+120)break;}if(G.own.length>=n0+120)break;}
		G.own.forEach(o=>o.ready=0);for(let i=0;i<300;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};}
		G.own.filter(o=>CREWT[o.k]).slice(0,60).forEach(o=>{try{quiet13(()=>v10FillCrew(o.id));}catch(e){}});
		for(let i=0;i<30;i++){G.t+=1;try{quiet13(()=>dayTick(Math.floor(G.t)));}catch(e){}}$("#modal").classList.remove("on");});
	const all=await p.evaluate(()=>{G.ui.sub=G.ui.sub||{};G.ui.sec26=G.ui.sec26||{};const L=[];Object.keys(PAGES).forEach(t=>{if(t==="map")return;(SUBS[t]||[null]).forEach(s=>{const m=merged26(t,s);(m?m[1]:[s]).forEach(sec=>L.push([t,s,sec]));});});return L;});
	console.log('1. the paragraph pass: the same paragraphs folded as the old one, on all '+all.length+' pages');
	let R=await p.evaluate(L=>{const old=function(v){if(!v||v.id==="v-map")return;v.querySelectorAll(PARA102).forEach(p=>{if(!p.offsetHeight||p.matches(KEEP267)/* v267: flavour stays whole */||p.closest(NOPARA102))return;
			const txt=p.textContent.replace(/\s+/g," ").trim();if(txt.length<V102.para||p.querySelector("button,input,select,textarea,table,img,svg,canvas"))return;
			const cs=getComputedStyle(p),lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.35||18;if(p.offsetHeight<lh*V102.lines)return;
			const first=(txt.match(/^.{20,}?[.!?](?=\s|$)/)||[txt])[0];const w=document.createElement("div");w.className="pp102";w.innerHTML=`<span class="pl102">${esc(first.length>160?first.slice(0,157)+"…":first)}</span><button class="ii102" data-tip="${esc(txt)}">ⓘ</button>`;
			p.classList.add("h102");p.after(w);});};
		const sig=t=>[...$("#v-"+t).querySelectorAll(".pl102")].map(e=>e.textContent).join("|");const nw=para102,diff=[];let n=0,tOld=0,tNew=0;
		for(const [t,s,sec] of L){G.ui.sub[t]=s;G.ui.sec26[t+"|"+s]=sec;try{para102=old;let a=performance.now();showTab(t);tOld+=performance.now()-a;const A=sig(t);para102=nw;showTab("map");a=performance.now();showTab(t);tNew+=performance.now()-a;const B=sig(t);n+=B?B.split("|").length:0;if(A!==B)diff.push(t+"|"+s+"|"+sec);}catch(e){diff.push(t+"|"+sec+" ERR "+e.message);}finally{para102=nw;}}
		return {diff,n,tOld:Math.round(tOld),tNew:Math.round(tNew)};},all);
	T(R.diff.length<=1/* a line that is just full may fold in one draw and not in the next */&&R.n>0,'the same '+R.n+' paragraphs folded on every page'+(R.diff.length?' — differs on '+R.diff.slice(0,4).join(", "):'')+' (all pages: '+R.tOld+' ms before, '+R.tNew+' ms now)');
	console.log('2. a page is not fitted twice when nothing changed, and a skipped fit is the fit it would have been');
	R=await p.evaluate(L=>{const sig=t=>{const v=$("#v-"+t);return [v.classList.contains("fit71"),v.querySelectorAll(".h71").length,v.querySelectorAll(".bx78,.bar71").length,[...v.querySelectorAll("[data-z71]")].map(e=>e.style.zoom||e.style.height).join(",")].join("/");};
		const diff=[];let skipped=0;const _f=fit71;
		for(const [t,s,sec] of L){G.ui.sub[t]=s;G.ui.sec26[t+"|"+s]=sec;try{showTab("map");showTab(t);const v=$("#v-"+t);const A=sig(t);const k0=v._fk116;let ran=0;
			const was=BUSY71;fit71(t);if(v._fk116===k0)skipped++;fit71(t,1);ran=1;const B=sig(t);const near=(x,y)=>{const X=x.split("/"),Y=y.split("/");if(X.slice(0,3).join()!==Y.slice(0,3).join())return false;const p=X[3].split(","),q=Y[3].split(",");return p.length===q.length&&p.every((v,i)=>v===q[i]||Math.abs(parseFloat(v)-parseFloat(q[i]))<=.01);};/* the Organigram at 1294 swings 0.824 ↔ 0.816 on every fit by hand, before v116 too */if(!near(A,B))diff.push(t+"|"+sec+" "+A+" ≠ "+B);}catch(e){diff.push(t+"|"+sec+" ERR "+e.message);}}
		/* a change to the page fits it again */
		G.ui.sub.crew="People";G.ui.sec26["crew|People"]="Wall";showTab("crew");const v=$("#v-crew"),h0=v.querySelectorAll(".h71").length;const d=document.createElement("div");d.style.height="900px";d.className="t116";v.appendChild(d);
		let refit=0;const _o=over71;over71=function(){refit++;return _o.apply(this,arguments);};fit71("crew");over71=_o;d.remove();fit71("crew");
		/* a word swapped (v98) does not */
		const tx=[...v.querySelectorAll("b")].find(b=>b.firstChild&&b.firstChild.nodeType===3);let wsw=0;if(tx){tx.firstChild.data=tx.firstChild.data+"x";const _p=over71;over71=function(){wsw++;return _p.apply(this,arguments);};fit71("crew");over71=_p;tx.firstChild.data=tx.firstChild.data.slice(0,-1);}
		return {diff,skipped,refit,wsw,n:L.length};},all);
	T(!R.diff.length,'a refit asked for by hand gives the same page on all '+R.n+' pages'+(R.diff.length?': '+R.diff.slice(0,3).join(" · "):''));
	T(R.skipped>R.n*.8,'a second fit with nothing changed is skipped ('+R.skipped+' of '+R.n+' pages)');
	T(R.refit>0,'a page that changed is fitted again ('+R.refit+' measures)');
	T(R.wsw===0,'a word swapped in a text does not fit the page again');
	console.log('3. the crew badges draw their portrait when they come into view');
	R=await p.evaluate(async()=>{G.ui.sub.crew="People";G.ui.sec26["crew|People"]="Crew";showTab("map");showTab("crew");await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,200))));
		const v=$("#v-crew"),B=[...v.querySelectorAll(".bdg19")],vis=B.filter(b=>{const r=b.getBoundingClientRect();return b.getClientRects().length&&r.bottom>0&&r.top<innerHeight;});
		const lazyVis=vis.filter(b=>b.querySelector(".lz116")).length,faceVis=vis.filter(b=>b.querySelector("svg")).length,hid=B.filter(b=>!b.getClientRects().length),lazyHid=hid.filter(b=>b.querySelector(".lz116")).length;
		G.ui.sub.crew="Recruiting";G.ui.sec26["crew|Recruiting"]="Recruit";showTab("map");const a=performance.now();showTab("crew");const rec=performance.now()-a;const nodes=$("#v-crew").querySelectorAll("*").length;
		return {n:B.length,vis:vis.length,lazyVis,faceVis,hid:hid.length,lazyHid,rec:Math.round(rec),nodes,ini:(B.find(b=>b.querySelector(".lz116"))||{textContent:""}).textContent.trim()};});
	T(R.vis>0&&R.lazyVis===0&&R.faceVis===R.vis,'every badge in view shows its portrait ('+R.faceVis+' of '+R.vis+')');
	T(R.hid===0||R.lazyHid>0,'badges out of view wait with the initials ('+R.lazyHid+' of '+R.hid+'; "'+R.ini+'")');
	T(R.rec<1500&&R.nodes<15000,'Recruiting › Recruit opens in '+R.rec+' ms with '+R.nodes+' nodes (was ~28,000)');
	console.log('4. the family tree measures itself once a draw');
	R=await p.evaluate(()=>{G.ui.sub.crew="Family";G.ui.sec26["crew|Family"]="Family";showTab("map");showTab("crew");const w=$("#v-crew .fy53"),zc=w&&w.querySelector(".zc53");if(!zc)return {none:1};
		let m=0;const d=Object.getOwnPropertyDescriptor(Element.prototype,"scrollWidth");Object.defineProperty(zc,"scrollWidth",{get(){m++;return d.get.call(this);},configurable:true});
		const z1=zFit53(w),z2=zFit53(w);const fold=zc.querySelector("li");if(fold)fold.classList.add("fd75");zFit53(w);const m3=m;if(fold)fold.classList.remove("fd75");delete zc.scrollWidth;return {m,z1,z2,m3,same:Math.abs(z1-z2)<1e-6};});
	T(!R.none&&R.same,'the fit is the same each time ('+(R.z1||0).toFixed(3)+')');
	T(R.m3>=1,'a fold changes the key and the tree is measured again ('+R.m3+')');
	console.log('5. every tab, the old save, the map window');
	R=await p.evaluate(()=>{const e=[];["missions","circle","ops","logistics","crew","under","fin","codex","menu","map"].forEach(t=>{try{showTab(t);}catch(x){e.push(t+": "+x.message);}});return e;});
	T(!R.length,'every tab opens'+(R.length?': '+R.join(" | "):''));
	await p.evaluate(async()=>{$("#modal").classList.remove("on");if(typeof SQ31!=="undefined")await SQ31;const g=JSON.parse(JSON.stringify(G));localStorage.setItem(SAVE_KEY,JSON.stringify(g));});
	await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v115,null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(1500);
	R=await p.evaluate(()=>{try{$("#modal").classList.remove("on");showTab("crew");return {own:G.own.length,crew:G.crew.length};}catch(e){return {err:e.message};}});
	T(!R.err&&R.own>100&&R.crew>300,'the save loads again ('+JSON.stringify(R)+')');
	const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));
	await mw.waitForFunction(()=>typeof G!=="undefined"&&G&&G.v115,null,{timeout:60000});await mw.waitForTimeout(1500);
	R=await mw.evaluate(()=>{try{setLevel("city");drawLevel();return {ok:1};}catch(e){return {err:e.message};}});
	T(R.ok&&!merr.length,'the map window draws the city'+(merr.length?': '+merr.slice(0,2).join(" | "):''));
	T(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
	console.log(`\nv116: ${ok} ✔, ${bad} ✘`);await b.close();process.exit(bad?1:0);})();
