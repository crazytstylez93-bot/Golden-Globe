// v119 / golden rule 23: every person's three texts (Background 8 · Character 6 · Looks 4) over the whole Registry.
// Checks: the counts, no repeated sentence, no undefined / NaN / null / {token} / double space / "..", one colon a sentence at most,
// the age in the text = age44 = the portrait's age, he / she agree with gender53, "a" before a vowel, no emoji, no stat line.
// Run: node text119.js   (LIMIT=n per source to sample; SEEDS=3 runs three new games)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let fails=0,total=0;const seeds=+(process.env.SEEDS||1);
for(let sd=0;sd<seeds;sd++){const p=await b.newPage({viewport:{width:2560,height:1440}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&typeof bg8_119==='function');await p.waitForTimeout(1200);
const r=await p.evaluate(LIM=>{const R=reg118(),bad=[],W={"one":1,"two":2,"three":3,"four":4,"five":5,"six":6,"seven":7,"eight":8,"nine":9,"ten":10,"eleven":11,"twelve":12,"thirteen":13,"fourteen":14,"fifteen":15,"sixteen":16,"seventeen":17,"eighteen":18,"nineteen":19,"twenty":20,"thirty":30,"forty":40,"fifty":50,"sixty":60,"seventy":70,"eighty":80,"ninety":90};
	const wnum=t=>{const m=t.toLowerCase().split("-");let v=0;for(const x of m){if(W[x]==null)return null;v+=W[x];}return v;};
	const by={};R.rows.forEach(x=>{(by[x.src]=by[x.src]||[]).push(x);});let n=0;const t0=performance.now();
	for(const s in by){(LIM?by[s].slice(0,LIM):by[s]).forEach(x=>{if(x.dead)return;n++;try{const a=bg8_119(x.n),c=ch6_119(x.n),l=lk4_119(x.n),all=a.concat(c,l),add=(k,d)=>bad.push([s,x.n,k,d]);
		if(a.length!==8||c.length!==6||l.length!==4)add("counts",[a.length,c.length,l.length]);
		const seen=new Set();all.forEach(z=>{const k=z.toLowerCase().replace(/[^a-z]/g,"");if(seen.has(k))add("repeat",z.slice(0,60));seen.add(k);});
		const J=all.join(" ");const m=J.match(/&[a-z]+;|undefined|NaN|\bnull\b|\[object|\{[a-zA-Z]+\}|\s\s|\.\.(?!\.)|, ,|\s[,.;]/);if(m)add("token",m[0]);
		all.forEach(z=>{if((z.match(/:/g)||[]).length>1)add("colons",z.slice(0,80));});
		if(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(J))add("emoji",J.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u)[0]);
		if(/★|\$[\d,.]+ a job,|, from [^.]*: /.test(J))add("statline",J.match(/★|\$[\d,.]+ a job,|, from [^.]*: /)[0]);
		const am=J.replace(/(\d|Calle |Pasaje |Carrera |Avenida |Camino |Diagonal |Transversal |Rua |Bis )A(?= )/g,m=>m.slice(0,-1)+"Á")/* v151: a lettered street (Calle A, Carrera 10A; v156: Calle 6A Bis A, Bogotá) is no article */.match(/(?<![\p{L}.])a (?=[aeiou])\p{L}+/iu);if(am&&!/\ba (one|uni|use|eu|ur)/i.test(am[0]))add("article",am[0]);
		const ag=Math.floor(age44(x.n)),pa=Math.floor(pp109(x.n).age||0);if(!x.minor&&Math.abs(ag-pa)>1)add("age-face",[ag,pa]);
		const ms=[...J.matchAll(/(?<![\p{L}\w])(?:is|aged|turned|of (?:his|her))\s+(\d{1,2}|[a-z]+(?:-[a-z]+)?)(?=[\s,;.])(?!\s+of\b)(?:\s+years?)?/gu)];
		ms.forEach(mm=>{const v=/^\d+$/.test(mm[1])?+mm[1]:wnum(mm[1]);if(v!=null&&v>=10&&v<=99&&Math.abs(v-ag)>1&&/years|^is \d|^is [a-z]+-?[a-z]*$/.test(mm[0]))add("age-text",[mm[0],ag]);});
		const fe=gender53(x.n)==="f",l0=l.concat(c).join(" ");if(fe&&/\b(He|he|his|him|himself)\b/.test(l0))add("gender",l0.match(/\b(He|he|his|him|himself)\b/)[0]);if(!fe&&/\b(She|she|herself)\b/.test(l0))add("gender",l0.match(/\b(She|she|herself)\b/)[0]);
		const b0=a[0]||"";if(fe&&/^(He|His)\b/.test(a.slice(1).join(" ").split(/(?<=\.)\s/)[0]||""))add("gender-bg",b0.slice(0,40));
	}catch(e){bad.push([s,x.n,"ERR",e.message]);}});}
	return {n,bad,ms:Math.round(performance.now()-t0),rows:R.rows.length};},+(process.env.LIMIT||0));
total+=r.n;const kinds={};r.bad.forEach(x=>kinds[x[2]]=(kinds[x[2]]||0)+1);
console.log(`game ${sd+1}: ${r.n} people of ${r.rows} in ${r.ms} ms · problems ${r.bad.length}`,JSON.stringify(kinds));(process.env.K?r.bad.filter(x=>x[2]===process.env.K):r.bad).slice(0,30).forEach(x=>console.log("  ",JSON.stringify(x)));
if(errs.length)console.log("  page errors",errs.slice(0,5));fails+=r.bad.length+errs.length;await p.close();}
console.log(fails?`FAIL ${fails}`:`PASS ${total} people`);await b.close();process.exit(fails?1:0);})();
