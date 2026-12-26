/* Every tab and section: text that overlaps other text, things cut off at the page edge, sideways scrolling, pages under the frame.
   Run with RICH=1 for a richer game (money, buildings, crew) so the tables fill up. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(rich=>{const c=document.querySelector('#modal .ch');if(c)c.click();document.querySelector("#modal").classList.toggle("on",false);pause&&pause();storyShow=function(){};try{showDinner33=function(){};}catch(e){}
	if(rich){G.dirty=2e8;G.cash=G.cash||0;["Tony Russo","Sal Greco","Mike Dunn","Joey Bats","Carlo Fen","Vito Lanza","Nico Ferro"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=70;});
		try{const d=DISTRICTS[0].id;["trap","safe","front","warehouse","lab"].forEach(k=>{const sp=SPECS.find(s=>s.k===k);if(sp){const o=buyBuilding(sp,d);if(o)o.ready=0;}});}catch(e){}
		for(let i=0;i<40;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}document.querySelector("#modal").classList.toggle("on",false);}},!!process.env.RICH);
const res=await p.evaluate(()=>{const out=[];const fr=["#top","#tabs","#dock47"].map(s=>document.querySelector(s)).filter(Boolean);
	const textEls=v=>[...v.querySelectorAll("*")].filter(e=>{let t="";for(const n of e.childNodes)if(n.nodeType===3)t+=n.textContent.trim();if(!t)return false;const cs=getComputedStyle(e);if(cs.visibility==="hidden"||+cs.opacity<.2||cs.display==="none")return false;const R=e.getBoundingClientRect();if(!(R.width>2&&R.height>2))return false;for(let d=e.closest("details");d;d=d.parentElement&&d.parentElement.closest("details")){if(!d.open){const sm=e.closest("summary");if(!sm||sm.parentElement!==d)return false;}}if(e.closest(".no45b"))return false;
		/* a card face turned away (backface hidden) is not seen */
		for(let o=e;o&&o!==v;o=o.parentElement){if(getComputedStyle(o).backfaceVisibility==="hidden"){let x=1;for(let q=o;q&&q!==v;q=q.parentElement){const tf=getComputedStyle(q).transform;if(tf&&tf!=="none")x*=Math.sign(new DOMMatrix(tf).m11)||1;}if(x<0)return false;}}
		for(let o=e.parentElement;o&&o!==v;o=o.parentElement){const c=getComputedStyle(o);if(/(auto|scroll|hidden)/.test(c.overflowX+c.overflowY)){const Q=o.getBoundingClientRect();if(R.bottom<=Q.top+1||R.top>=Q.bottom-1||R.right<=Q.left+1||R.left>=Q.right-1)return false;}}return true;});
	/* known harmless pairs: the ⬆ button sits in the far corner of a box whose icon span is wide */
	const OK=[[".up29",".ebi29, .sfb29 > span"],[".fb75",".lcbranchicon45, .lcbranchicon45 *"]];/* v133b: a fold button stands on its node by design (v75) */
	const inter=(a,b)=>{const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);return w>0&&h>0?w*h:0;};
	const name=e=>e.tagName.toLowerCase()+(typeof e.className==="string"&&e.className?"."+e.className.trim().split(/\s+/)[0]:"")+"「"+(e.textContent||"").trim().slice(0,18)+"」";
	const scan=(t,lab)=>{const v=document.querySelector("#v-"+t);if(!v)return;const V=v.getBoundingClientRect(),probs=[];
		if(v.scrollWidth>v.clientWidth+2)probs.push("sideways scroll "+(v.scrollWidth-v.clientWidth)+"px");
		fr.forEach(f=>{const F=f.getBoundingClientRect();if(inter(V,F)>0)probs.push("page under "+f.id);});
		const E=textEls(v).map(e=>{let C=null;for(let o=e.parentElement;o&&o!==v;o=o.parentElement){const c=getComputedStyle(o);if(/(auto|scroll|hidden)/.test(c.overflowX+c.overflowY)){const q=o.getBoundingClientRect();C=C?{l:Math.max(C.l,q.left),t:Math.max(C.t,q.top),r:Math.min(C.r,q.right),b:Math.min(C.b,q.bottom)}:{l:q.left,t:q.top,r:q.right,b:q.bottom};}}const r=[...e.getClientRects()].map(x=>{if(!C)return x;const l=Math.max(x.left,C.l),t=Math.max(x.top,C.t),R=Math.min(x.right,C.r),b=Math.min(x.bottom,C.b);return {left:l,top:t,right:R,bottom:b,x:l,y:t,width:R-l,height:b-t};});return {e,R:r.filter(x=>x.width>1&&x.height>1)};}).filter(x=>x.R.length);
		const cut=E.filter(x=>x.R.some(r=>r.right>V.right-2+0.5&&r.left<V.right&&r.top<V.bottom&&r.bottom>V.top)).filter(x=>{let o=x.e.parentElement;while(o&&o!==v){const cs=getComputedStyle(o);if(/(auto|scroll|hidden)/.test(cs.overflowX))return false;o=o.parentElement;}return true;});
		cut.slice(0,3).forEach(x=>probs.push("cut at the right edge: "+name(x.e)));
		/* grid buckets */
		const B=new Map(),key=(x,y)=>x+","+y,S=120;E.forEach((x,i)=>x.R.forEach(r=>{if(r.bottom<V.top||r.top>V.bottom+4000)return;for(let gx=Math.floor(r.left/S);gx<=Math.floor(r.right/S);gx++)for(let gy=Math.floor(r.top/S);gy<=Math.floor(r.bottom/S);gy++){const k=key(gx,gy);if(!B.has(k))B.set(k,[]);B.get(k).push([i,r]);}}));
		const seen=new Set();let n=0;for(const L of B.values())for(let a=0;a<L.length;a++)for(let c=a+1;c<L.length;c++){const [i,r1]=L[a],[j,r2]=L[c];if(i===j)continue;const k=i<j?i+"|"+j:j+"|"+i;if(seen.has(k))continue;seen.add(k);
			const A=E[i].e,C=E[j].e;if(A.contains(C)||C.contains(A))continue;if(OK.some(([a,b])=>(A.matches(a)&&C.matches(b))||(A.matches(b)&&C.matches(a))))continue;const ar=inter(r1,r2),mn=Math.min(r1.width*r1.height,r2.width*r2.height);if(ar>Math.max(12,mn*.25)){n++;if(n<=4)probs.push("overlap: "+name(A)+" × "+name(C));}}
		if(n>4)probs.push("… "+(n-4)+" more overlaps");
		if(probs.length)out.push(lab+" → "+probs.join(" | "));};
	let pages=0;for(const [t] of TABS){if(t==="map")continue;const groups=(MERGE26[t]||[[null,[null]]]);for(const [g,secs] of groups){for(const s of (secs||[null])){try{if(s)manage(t,s);else showTab(t);}catch(e){}document.querySelector("#modal").classList.toggle("on",false);pages++;scan(t,t+"|"+(s||g||""));}}if(!MERGE26[t]){showTab(t);for(const s of (SUBS[t]||[])){G.ui.sub[t]=s;renderPage(t);pages++;scan(t,t+"|"+s);}}}
	return {pages,out};});
console.log("pages",res.pages,"with problems",res.out.length);res.out.forEach(x=>console.log(x.slice(0,600)));console.log("errors",errs.length,errs.slice(0,3).join(" | "));await b.close();})();
