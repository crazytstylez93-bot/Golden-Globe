/* v48 helper: reads every stylesheet rule of the game and writes the parchment version of each dark rule (scoped to the pages, the
   Underworld excluded). Output: CSS on stdout — pasted into the v48 CSS (generated part, before the hand-written part). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
const css=await p.evaluate(()=>{
	const SKIP=/(#top|#tabs|#dock47|#crest47|#al47|#info47|#oval47|#ov47|#dpanel|#map\b|#map2|#mapbox|#mapcol|#modal|\.pop\b|alpop|#tip|#hc\d|#toast|#log|body\.v4[78]|::-webkit|:root|^html|^body|#lg28|#legend|#layers|#zoomctl|#crumbs|#ov13|#ink24|#mstar23|#fly28|#alerts|\.al\b|#v-map|#v-under|#tk26|\.tkr26|#cal43c|#hc45b|\.ry45b|#bpo39b|#fedfog|#night23la|\.view\.page\b|#stack32|\.stk32|#waitmap|#filtpop|#nomap|\.ck46|\.bl46|\.pf40|\.bg40|\.lf29)/;
	const hex=h=>{h=h.replace("#","");if(h.length===3)h=h.split("").map(x=>x+x).join("");if(h.length===8)h=h.slice(0,6);return {r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16),a:1};};
	const parse=s=>{if(!s)return null;if(s[0]==="#")return hex(s);const m=/rgba?\(([^)]+)\)/.exec(s);if(!m)return null;const a=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1};};
	const toH=c=>{const r=c.r/255,g=c.g/255,b=c.b/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;}return {h,s,l};};
	const fromH=(h,s,l,a)=>{const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let [r,g,b]=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];const f=v=>Math.round((v+m)*255);return a<1?`rgba(${f(r)},${f(g)},${f(b)},${+a.toFixed(2)})`:`rgb(${f(r)},${f(g)},${f(b)})`;};
	const darkBg=c=>{const t=toH(c);return c.a>.35&&(t.l<.2||(t.l<.3&&t.s<.45));};
	/* a dark background → parchment with the same hue */
	const lightBg=c=>{const t=toH(c);const warm=t.s<.12?42:t.h;const s=Math.min(t.s,.4)*.8+.18;return fromH(warm,Math.min(s,.42),Math.max(.8,.95-t.l*.55),c.a<1?Math.max(c.a,.85):1);};
	const darkInk=c=>{const t=toH(c);return fromH(t.s<.1?30:t.h,Math.min(Math.max(t.s,.25),.55),t.l>.6?.2:.3,c.a);};
	const borderC=c=>{const t=toH(c);return fromH(t.s<.1?38:t.h,Math.min(Math.max(t.s,.2),.38),.6,c.a);};
	const rx=/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g;
	const out=[];
	const walk=rules=>{for(const r of rules){if(r.cssRules&&!r.selectorText){if(r.media&&/prefers-reduced-motion|print/.test(r.media.mediaText))continue;walk(r.cssRules);continue;}if(!r.selectorText||!r.style)continue;
		const parts=r.selectorText.split(/,(?![^(]*\))/).map(s=>s.trim()).filter(s=>s&&!SKIP.test(s));if(!parts.length)continue;
		const st=r.style,d=[];let hasDark=false;
		const bc=parse(st.backgroundColor),bi=st.backgroundImage;const biCols=bi&&bi!=="none"&&!/url\(/.test(bi)?(bi.match(rx)||[]).map(parse).filter(Boolean):[];
		if((bc&&darkBg(bc))||(biCols.length&&biCols.filter(darkBg).length>=Math.ceil(biCols.length/2))){hasDark=true;
			if(bc&&bc.a>0)d.push(`background-color:${darkBg(bc)?lightBg(bc):fromH(toH(bc).h,Math.min(toH(bc).s,.4),.85,bc.a)}`);
			if(biCols.length)d.push(`background-image:${bi.replace(rx,m=>{const c=parse(m);return c?(darkBg(c)?lightBg(c):c.a<.35?m:fromH(toH(c).h,Math.min(toH(c).s,.45),Math.max(toH(c).l,.7),c.a)):m;})}`);}
		const keepAccent=!hasDark&&((bc&&bc.a>.35)||biCols.some(c=>c.a>.35));
		const col=parse(st.color);if(col&&!keepAccent){const t=toH(col);if(t.l>.45||(t.s>.6&&t.l>.3))d.push(`color:${darkInk(col)}`);}
		else if(hasDark&&!st.color)d.push("color:var(--ink)");
		["Top","Right","Bottom","Left"].forEach(k=>{const c=parse(st["border"+k+"Color"]);if(c&&c.a>.2&&toH(c).l<.3&&!(toH(c).s>.45&&toH(c).l>.2))d.push(`border-${k.toLowerCase()}-color:${borderC(c)}`);});
		if(!d.length)continue;const imp=/!important/.test(r.cssText)?"!important":"";
		const sel=parts.map(s=>/^(#v-|\.page\b)/.test(s)?"body.v48 "+s:"body.v48 :where(.page:not(#v-under)) "+s).join(",");
		out.push(`${sel}{${d.map(x=>x+imp).join(";")}}`);}};
	for(const sh of document.styleSheets){try{walk(sh.cssRules);}catch(e){}}
	return out.join("\n");});
console.log("/* v48 generated: the parchment version of every dark rule, scoped to the pages (not the Underworld) */\n"+css);
await b.close();})();
