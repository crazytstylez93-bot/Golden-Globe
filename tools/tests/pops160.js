/* v160: the popup click audit (Session 90, the owner: "check for all pop ups and their tabs that you can click and that they are linked correctly
   and work"). Opens every popup of pops111 / pops111b in a rich game; inside each, clicks every kind of clickable thing once (a tab, a name, a
   link, a button — one of each kind, by tag, class and data attribute) on a freshly opened copy, and reports per click:
   ERR (a page error), DEAD (nothing changed: not the popup, not the page, no toast, no deal sheet, no new popup) or OK.
   Not pass / fail. Run from tools/tests. ONLY=name,name; H=1440. MAX=30 kinds a popup. */
const {boot,rich,LIST}=require('./pops111.js');const {LIST2}=require('./pops111b.js');
(async()=>{const H=+(process.env.H||1440),MAX=+(process.env.MAX||30),only=(process.env.ONLY||"").split(",").filter(Boolean);
const {b,p,errs}=await boot(H);await rich(p);p.on('dialog',d=>d.dismiss().catch(()=>{}));
const names=await p.evaluate(([L,L2])=>{window.POPS160=eval(L).concat(eval(L2));
	window.reset160=()=>{try{STK32.length=0;}catch(e){}const m=$("#modal");m.classList.remove("on");m.innerHTML="";document.querySelectorAll("#paper.on,#deal72.on").forEach(e=>e.classList.remove("on"));const t=$("#toast");if(t)t.innerHTML="";};
	window.state160=()=>{const m=$("#modal"),P=m&&m.classList.contains("on")?m.querySelector(":scope > .pop"):null,d=$("#deal72");
		return [P?P.innerHTML.length+":"+P.innerHTML.slice(0,4000).replace(/\d/g,""):"none",G.ui.tab,JSON.stringify(G.ui.sub||{}),(STK32||[]).length,($("#toast")||{}).innerHTML||"",d&&d.classList.contains("on")?1:0,document.querySelectorAll(".pop.on,.ov.on,#paper.on").length].join("|");};
	window.cands160=()=>{const m=$("#modal"),P=m&&m.classList.contains("on")?m.querySelector(":scope > .pop"):null;if(!P)return [];const seen=new Set(),out=[];
		[...P.querySelectorAll("button,a,[onclick],[data-p24],[data-o34],[role=tab],[data-tab],[class*=tab] > *,[data-go59],[data-mg]")].forEach((e,i)=>{if(!e.offsetParent||e.disabled)return;
			if(e.matches(".x62,.x69,.x111")||/^[✕✖×]$/.test(e.textContent.trim()))return;if(e.closest(".ii"))return;
			const da=[...e.attributes].map(a=>a.name).filter(n=>n.startsWith("data-")).sort().join(",");const k=e.tagName+"."+[...e.classList].filter(c=>!/^(on|g|r|sel|act|cur|ok)$/.test(c)).sort().join(".")+"["+da+"]";
			if(seen.has(k))return;seen.add(k);e.setAttribute("data-c160",out.length);out.push({k,t:e.textContent.trim().replace(/\s+/g," ").slice(0,30)});});return out;};
	return POPS160.map(x=>x[0]);},[LIST,LIST2]);
const rep=[];let nErr=0,nDead=0,nOk=0;
for(let i=0;i<names.length;i++){if(only.length&&!only.includes(names[i]))continue;
	await p.evaluate(()=>reset160());const e0=await p.evaluate(i=>{try{POPS160[i][1]();return "";}catch(e){return String(e.message||e).slice(0,80);}},i);await p.waitForTimeout(200);
	const C=await p.evaluate(()=>cands160());if(!C.length){rep.push(`--   ${names[i]}: no popup or nothing to click ${e0}`);continue;}
	for(let j=0;j<Math.min(C.length,MAX);j++){
		await p.evaluate(()=>reset160());await p.evaluate(i=>{try{POPS160[i][1]();}catch(e){}},i);await p.waitForTimeout(120);const C2=await p.evaluate(()=>cands160());const c=C2.findIndex(x=>x.k===C[j].k);if(c<0)continue;
		const n0=errs.length,s0=await p.evaluate(()=>state160());
		const ce=await p.evaluate(c=>{const e=document.querySelector(`[data-c160="${c}"]`);if(!e)return "gone";try{e.click();return "";}catch(x){return String(x.message||x).slice(0,80);}},c);await p.waitForTimeout(160);
		const s1=await p.evaluate(()=>state160());const pe=errs.slice(n0);
		if(ce&&ce!=="gone"||pe.length){nErr++;rep.push(`ERR  ${names[i]} › ${C[j].t} ${C[j].k} :: ${ce||pe[0]}`);}
		else if(s0===s1){nDead++;rep.push(`DEAD ${names[i]} › ${C[j].t} ${C[j].k}`);}
		else nOk++;
		await p.evaluate(()=>{const s=document.querySelector("#modal .ch");});}
	}
console.log(rep.join("\n"));console.log(`\npops160: ${nOk} clicks answered, ${nDead} did nothing, ${nErr} errors · ${names.length} popups`);await b.close();})();
