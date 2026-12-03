/* v48 helper: walks every tab and section, reports text with low contrast and bright (non-heraldic) colours, grouped by selector. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();document.querySelector("#modal").classList.toggle("on",false);pause&&pause();storyShow=function(){};G.dirty=5e6;});
const res=await p.evaluate(()=>{
	const parse=c=>{const m=/rgba?\(([^)]+)\)/.exec(c||"");if(!m)return null;const a=m[1].split(",").map(Number);return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1};};
	const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b);};
	const ratio=(x,y)=>{const a=lum(x),b=lum(y);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);};
	const hsl=c=>{const r=c.r/255,g=c.g/255,b=c.b/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn,s=d?d/(1-Math.abs(2*l-1)):0;return {s,l};};
	const bgOf=e=>{for(let n=e;n&&n!==document.documentElement;n=n.parentElement){const cs=getComputedStyle(n);const bi=cs.backgroundImage;if(bi&&bi!=="none"&&!/url\(/.test(bi)){for(const m of bi.match(/rgba?\([^)]+\)/gi)||[]){const c=parse(m);if(c&&c.a>.5)return c;}}const c=parse(cs.backgroundColor);if(c&&c.a>.5)return c;}return {r:12,g:9,b:7,a:1};};
	const sig=e=>e.tagName.toLowerCase()+(e.className&&typeof e.className==="string"?"."+e.className.trim().split(/\s+/).slice(0,2).join("."):"")+(e.parentElement?" < "+e.parentElement.tagName.toLowerCase()+(e.parentElement.className&&typeof e.parentElement.className==="string"?"."+e.parentElement.className.trim().split(/\s+/)[0]:""):"");
	const low={},bright={},pages=[];
	const scan=(t,lab)=>{const v=document.querySelector("#v-"+t);if(!v)return;pages.push(lab);v.querySelectorAll("*").forEach(e=>{if(!e.childNodes.length)return;let txt="";e.childNodes.forEach(n=>{if(n.nodeType===3)txt+=n.textContent.trim();});if(!txt)return;
		const cs=getComputedStyle(e);if(cs.display==="none"||cs.visibility==="hidden"||+cs.opacity<.3)return;const R=e.getBoundingClientRect();if(!R.width)return;
		const fg=parse(cs.color);if(!fg)return;const bg=bgOf(e),k=sig(e),r=ratio(fg,bg);
		if(r<3.2){const o=low[k]||(low[k]={n:0,min:99,fg:cs.color,bg:`rgb(${bg.r},${bg.g},${bg.b})`,at:lab,txt:txt.slice(0,30)});o.n++;if(r<o.min)o.min=+r.toFixed(2);}
		[["color",fg],["bg",bg]].forEach(([w,c])=>{const h=hsl(c);if(h.s>.6&&h.l>.3&&h.l<.8){const kk=w+" "+`rgb(${c.r},${c.g},${c.b})`+" "+k;bright[kk]=(bright[kk]||0)+1;}});});};
	for(const [t] of TABS){if(t==="map")continue;const groups=(MERGE26[t]||[[null,[null]]]);for(const [g,secs] of groups){for(const s of (secs||[null])){try{if(s)manage(t,s);else showTab(t);}catch(e){}document.querySelector("#modal").classList.toggle("on",false);scan(t,t+"|"+(s||g||""));}}if(!MERGE26[t]){showTab(t);for(const s of (SUBS[t]||[])){G.ui.sub[t]=s;renderPage(t);scan(t,t+"|"+s);}}}
	return {pages:pages.length,low:Object.entries(low).sort((a,b)=>b[1].n-a[1].n),bright:Object.entries(bright).sort((a,b)=>b[1]-a[1])};});
console.log("pages",res.pages);console.log("LOW CONTRAST",res.low.length);res.low.slice(0,+(process.env.N||60)).forEach(([k,o])=>console.log(o.n,o.min,k,"|",o.fg,"on",o.bg,"|",o.at,"|",o.txt));
console.log("BRIGHT",res.bright.length);res.bright.slice(0,+(process.env.N||60)).forEach(([k,n])=>console.log(n,k));
console.log("errors",errs.length,errs.slice(0,3).join(" | "));await b.close();})();
