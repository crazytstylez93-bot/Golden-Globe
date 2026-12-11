// LA RETE (golden rule 19): every person in the world has a place, a profile and a link.
// Walks the whole Registry of a new game and of the same game four months later, source by source:
//   a place (a city the game knows), a job tag the game knows, a gender, an age, a background of six sentences or more,
//   and a link (a tie, an organisation or a family); every draw by job group brings people from more than one pool.
// Run: node rete.js          LIST=1 prints the profession list (for docs/PEOPLE.md)     SEED=<n> another world
const {chromium}=require('playwright');const path=require('path');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof reg118==='function');await p.waitForTimeout(1500);
if(process.env.SEED){await p.evaluate(s=>{G=newState();G.seed=+s;upgrade(G);try{W2.bribes.length=0;genBribes();}catch(e){}},process.env.SEED);await p.waitForTimeout(500);}
for(let i=0;i<6;i++){const c=await p.$('#modal.on .ch');if(!c)break;await c.click();await p.waitForTimeout(350);}
await p.evaluate(()=>{$("#modal").classList.remove("on");STK32.length=0;G.secPerDay=1e9;});
const walk=()=>p.evaluate(()=>{const R=reg118(),C9=cities90(),known=new Set([...C9.keys()]),S={},bad={city:[],tag:[],g:[],age:[],bg:[],link:[],dup:0};
	const sample=(L,n)=>{if(L.length<=n)return L;const st=L.length/n,o=[];for(let i=0;i<n;i++)o.push(L[Math.floor(i*st)]);return o;};const by={};R.rows.forEach(x=>{(by[x.src]=by[x.src]||[]).push(x);});
	const sent=s=>String(s||"").replace(/\b[A-Z]\. /g,"").replace(/“[^”]*”/g,"q").split(/(?<=[.!?])\s+/).filter(Boolean).length;
	Object.keys(by).forEach(src=>{const L=by[src],o=S[src]={n:L.length,city:0,unit:0,street:0,tie:0,org:0,link:0,bg:0,chk:0,minor:0,out:0};
		L.forEach(x=>{if(x.city||(src==="off"&&x.ref&&x.ref.scope))o.city++;else if(bad.city.length<6)bad.city.push(src+":"+x.n);if(x.unit)o.unit++;if(x.street)o.street++;if(x.org)o.org++;if(x.minor)o.minor++;if(x.out)o.out++;if(!TBY118[x.tag]&&bad.tag.length<6)bad.tag.push(src+":"+x.n+"="+x.tag);});
		sample(L.filter(x=>!x.minor&&!x.dead&&R.ix.get(x.n)===x),src==="tree"?60:40).forEach(x=>{o.chk++;let g="",a=0,bg="",t=0;try{g=gender53(x.n);}catch(e){}try{a=age44(x.n);}catch(e){}try{bg=bg76(x.n);}catch(e){bg="";}try{t=ties118(x.n).length;}catch(e){}
			if(g!=="m"&&g!=="f"&&bad.g.length<6)bad.g.push(src+":"+x.n+"="+g);if(!(a>=16&&a<=105)&&bad.age.length<6)bad.age.push(src+":"+x.n+"="+a);
			if(sent(bg)>=6&&!/undefined|NaN|\[object|\{[A-Za-z]+\}/.test(bg))o.bg++;else if(bad.bg.length<6)bad.bg.push(src+":"+x.n+" ("+sent(bg)+") "+String(bg).slice(0,90));
			if(t)o.tie++;const fam=!!G.fam22.p[x.n]||src==="par"||src==="cous"||src==="kin";if(t||x.org||fam||src==="crew"||src==="tree"||src==="off"||src==="riv")o.link++;else if(bad.link.length<8)bad.link.push(src+":"+x.n);});});
	const names=new Map();R.rows.forEach(x=>{if(x.src==="tree")return;names.set(x.n,(names.get(x.n)||0)+1);});let dup=0;names.forEach(v=>{if(v>1)dup+=v-1;});
	const unk=[...new Set(R.rows.filter(x=>x.city&&!known.has(x.city)).map(x=>x.src+":"+x.city))];
	const draws={};[["st"],["law"],["pol"],["money"],["trade"],["care"],["fame"],["in"]].forEach(([g])=>{const s=new Set();let n=0;for(let i=0;i<250;i++){const x=draw118({grp:g});if(x){n++;s.add(x.src);}}draws[g]=[n,[...s].join(",")];});
	const tags=TAG118.map(t=>{const L=R.byTag.get(t.id)||[],s={};L.forEach(x=>s[x.src]=(s[x.src]||0)+1);return [t.ic,t.n,t.grp,t.what,L.length,Object.keys(s).sort((a,b)=>s[b]-s[a]).slice(0,4).join(", ")];});
	return {tot:R.rows.length,S,bad,dup,unk:unk.slice(0,12),unkN:unk.length,draws,tags,day:Math.floor(G.t)};});
const report=(r,label)=>{console.log(label+" — "+r.tot.toLocaleString("en-US")+" people on day "+r.day);
	console.log("  source      people   place  district  street   checked  profile   linked");
	Object.keys(r.S).sort((a,b)=>r.S[b].n-r.S[a].n).forEach(k=>{const o=r.S[k],pc=(a,b)=>b?(Math.round(a/b*100)+"%").padStart(5):"    —";console.log("  "+k.padEnd(9)+String(o.n).padStart(8)+"  "+pc(o.city,o.n)+"   "+pc(o.unit,o.n)+"   "+pc(o.street,o.n)+"   "+String(o.chk).padStart(6)+"   "+pc(o.bg,o.chk)+"   "+pc(o.link,o.chk));});
	T(!r.bad.city.length,"everyone has a place: a city, or for a wider seat its state, country or continent"+(r.bad.city.length?": "+r.bad.city.join(" | "):""));T(!r.bad.tag.length,"everyone has a job the game knows"+(r.bad.tag.length?": "+r.bad.tag.join(" | "):""));
	T(!r.bad.g.length,"every adult checked has a gender"+(r.bad.g.length?": "+r.bad.g.join(" | "):""));T(!r.bad.age.length,"and an age"+(r.bad.age.length?": "+r.bad.age.join(" | "):""));
	T(!r.bad.bg.length,"and a background of six sentences or more, every word filled"+(r.bad.bg.length?": "+r.bad.bg.join(" | "):""));
	T(!r.bad.link.length,"and a link: a tie, an organisation or a family"+(r.bad.link.length?": "+r.bad.link.join(" | "):""));
	const one=Object.keys(r.draws).filter(g=>r.draws[g][1].split(",").filter(Boolean).length<2);T(!one.length,"a draw by job group brings people from more than one pool"+(one.length?" — only one for: "+one.map(g=>g+" ("+r.draws[g][1]+")").join(", "):" ("+Object.keys(r.draws).map(g=>g+": "+r.draws[g][1].split(",").length).join(" · ")+")"));
	const empty=r.tags.filter(t=>!t[4]&&t[2]!=="fam"&&t[2]!=="ours");console.log("  jobs with nobody in the world: "+(empty.map(t=>t[1]).join(", ")||"none"));return empty;};
console.log("LA RETE");let r=await walk();report(r,"a new game");
if(process.env.LIST){console.log("\n| | Job | Group | What they are for | People | Mostly from |\n|---|---|---|---|---|---|");r.tags.forEach(t=>console.log("| "+t[0]+" | "+t[1]+" | "+t[2]+" | "+t[3]+" | "+t[4].toLocaleString("en-US")+" | "+t[5]+" |"));}
await p.evaluate(()=>{G.cash=5e6;G.dirty=5e6;for(let i=0;i<125;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");STK32.length=0;}});
r=await walk();const em0=report(r,"four months later");
/* v134 brings 55 jobs and no people; their people come with v135 (the owner, Session 74: "after that session 75 with new people in la"). Until V135 stands, those jobs may be empty. */
const wait134=await p.evaluate(()=>typeof V135==="undefined"&&typeof NEWID134!=="undefined"?NEWID134.map(id=>TBY118[id].n):[]);const em=em0.filter(t=>!wait134.includes(t[1]));
T(!em.length,"after four months every job has someone in the world"+(wait134.length?" (the 55 jobs of v134 wait for the people of v135: "+(em0.length-em.length)+" still empty)":"")+(em.length?" — still empty: "+em.map(t=>t[1]).join(", "):""));
T(r.S.nc&&r.S.nc.n>=4,"newcomers arrived ("+((r.S.nc||{}).n||0)+") and each is linked");T(!errs.length,"no page errors"+(errs.length?": "+errs.slice(0,3).join(" | "):""));
console.log(`\n${ok} passed, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
