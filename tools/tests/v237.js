/* v237: the emblems of the 266 organisations; every leader has a picture or a prompt */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const H=+process.env.H||1440,ROOT=path.resolve(__dirname,'../..');
let ok=0,bad=0;const T=(c,t)=>{c?ok++:bad++;console.log((c?'  ✔ ':'  FAIL ')+t);};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G&&window.EMB237&&window.PPL185);await p.waitForTimeout(800);await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();});await p.waitForTimeout(300);
let r;
/* 1. the files */
r=await p.evaluate(()=>[...orgs34().keys()]);const miss=r.filter(k=>!fs.existsSync(ROOT+'/images/emblems/'+k+'.webp')||!fs.existsSync(ROOT+'/images/emblems/s/'+k+'.webp'));
T(r.length===266&&!miss.length,"all "+r.length+" organisations have their emblem, large and small "+miss.join(","));
r=await p.evaluate(async()=>{const bad=[];for(const k of orgs34().keys())for(const big of [0,1]){const i=new Image();i.src=url237(k,big);try{await i.decode();}catch(e){bad.push(k+" does not open");continue;}const w=big?512:128;if(i.naturalWidth!==w||i.naturalHeight!==w)bad.push(k+" size");}return bad;});
T(!r.length,"every file opens, 512 and 128 px "+r.slice(0,4).join(", "));
/* 2. every page: the emblem belongs to the name it stands with; the text stays; nothing grows */
r=await p.evaluate(()=>{const o=[];for(const t in SUBS)for(const s of SUBS[t]){const n=Array.isArray(s)?s[0]:s;o.push([t,n]);[].concat(MERGE26[t+"|"+n]||[]).forEach(x=>{const y=Array.isArray(x)?x[0]:x;if(typeof y==="string")o.push([t,y]);});}return o;});
const pages=r;let n=0;const wrong=[];let slow=0;const seen={};
for(const [t,s] of pages){const q=await p.evaluate(([t,s])=>{try{STK32.length=0;document.querySelector('#modal').classList.remove('on');manage(t,s);}catch(e){return {n:0,w:[t+s+e.message]};}const v=document.querySelector('.view.page.on');if(!v)return {n:0,w:[],ms:0};
	const w=[];let n=0;v.querySelectorAll('.e237').forEach(e=>{n++;const id=e.dataset.e237,o=org34o(id),box=e.closest('[data-o34]');if(box&&org34o(box.dataset.o34)&&box.dataset.o34!==id)w.push(t+"/"+s+": "+id+" on "+box.dataset.o34);
		let x=e,txt="";for(let i=0;i<5&&x;i++){txt=low237(x.textContent);if(txt.length>8&&(txt.includes(low237(o.n))||txt.includes("…")))break;x=x.parentElement;}if(!x||!(txt.includes(low237(o.n))||txt.includes("…")||(o.fac&&FAC[o.fac]&&txt.includes(low237(FAC[o.fac].n)))))w.push(t+"/"+s+": "+id+" without its name");});
	const a=performance.now();dress237(v);return {n,w,ms:performance.now()-a};},[t,s]);n+=q.n;wrong.push(...q.w);slow=Math.max(slow,q.ms||0);if(q.n)seen[t+"/"+s]=q.n;}
T(n>60&&!wrong.length,pages.length+" pages: "+n+" emblems, each with its own name "+JSON.stringify(seen)+" "+wrong.slice(0,3).join(" · "));T(slow<40,"looking a page over takes "+slow.toFixed(1)+" ms at most");
r=await p.evaluate(()=>{const d=document.createElement('div');d.style.cssText="position:fixed;left:0;top:0;width:900px;z-index:-1;font:15px/1.4 Georgia,serif";d.id="t237";const O=[...orgs34().values()];const h=O.map(o=>`<p style="margin:0"><b data-o34="${o.id}">${esc(o.em+" "+o.n)}</b> tier</p><p style="margin:0">${o.em} <b>${esc(o.n)}</b></p>`).join("");
	d.innerHTML=h;const keep=HAVE237.sur;document.querySelector('#v-crew').appendChild(d);const m=()=>[...d.querySelectorAll('p')].map(x=>x.offsetHeight).join();const h0=m(),t0=d.textContent;const a=performance.now();dress237(d);const ms=performance.now()-a;const E=[...d.querySelectorAll('p')].map((x,i)=>{const e=x.querySelector('.e237'),o=O[i>>1];return e&&e.dataset.e237===o.id?0:o.n;}).filter(Boolean);
	const out={same:m()===h0,text:d.textContent===t0,E,ms,p:O.length*2};d.remove();return out;});
T(!r.E.length,"all 266 by name, icon and name in one text and in two ("+r.p+" lines, "+r.ms.toFixed(0)+" ms) "+r.E.slice(0,4).join(", "));T(r.same,"no line gets higher");T(r.text,"the text reads as before");
r=await p.evaluate(()=>{const d=document.createElement('div');d.innerHTML='<p>👑 Shot-callers</p><p>🔫 Soldiers</p><p>👑 Hollywood</p><p>'+org34o("sur").em+' Sureñoss</p>';document.body.appendChild(d);const a=dress237(d);delete HAVE237.sur;EM237=null;const q=document.createElement('p');q.innerHTML=org34o("sur").em+" Sureños";document.body.appendChild(q);const c=dress237(q),i=q.textContent;HAVE237.sur=1;EM237=null;d.remove();q.remove();return {a,c,i};});
T(r.a===0,"the same icon with other words stays an icon");T(r.c===0&&/Sureños/.test(r.i),"an organisation without a file keeps its icon");
/* 3. the file and the tree */
for(const id of ["sur","sinaloa","mc1","eme","x121_spades"]){await p.evaluate(id=>{STK32.length=0;document.querySelector('#modal').classList.remove('on');org34(id);},id);await p.waitForTimeout(350);
	r=await p.evaluate(id=>{const m=document.querySelector('#modal'),i=m.querySelector('.pi114 image[data-e237]'),h=m.querySelector('.head .e237'),R=[...m.querySelectorAll('.rr114')].find(x=>/POWER TIER/.test(x.textContent)),b=R&&R.querySelector('.r62>b');let fit=true;if(b){const g=document.createRange();g.selectNodeContents(b);fit=g.getBoundingClientRect().width<R.querySelector('.r62').getBoundingClientRect().width*.8;}return {i:i&&i.dataset.e237===id&&i.getAttribute('href'),h:h&&h.dataset.e237===id,t:b?b.textContent:"-",fit};},id);
	T(!!r.i&&r.h&&r.fit,id+": the emblem on the poster and in the head; the power tier fits its ring ("+r.t+")");if(id==="sur")await p.screenshot({path:__dirname+'/shots/v237_file_'+H+'.png'});}
await p.evaluate(()=>{STK32.length=0;document.querySelector('#modal').classList.remove('on');tree118b("triads");});await p.waitForTimeout(400);
T(await p.evaluate(()=>{const e=document.querySelector('#modal .hd62 .e237');return !!e&&e.dataset.e237==="triads";}),"the tree carries the emblem");
/* 4. the encyclopedia */
await p.evaluate(()=>{STK32.length=0;document.querySelector('#modal').classList.remove('on');manage('codex','Encyclopedia');});await p.waitForTimeout(400);r=await p.evaluate(()=>document.querySelectorAll('.view.page.on .e237').length);T(r>5,"the encyclopedia: "+r+" emblems");await p.screenshot({path:__dirname+'/shots/v237_ency_'+H+'.png'});
/* 5. the map window */
const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);w.on('pageerror',e=>errs.push('map: '+e.message));await w.waitForFunction(()=>typeof G!=='undefined'&&G&&window.EMB237,null,{timeout:60000});await w.waitForTimeout(500);
r=await w.evaluate(()=>{const d=document.createElement('p');d.innerHTML=org34o("lk").em+" <b>Latin Kings</b>";document.body.appendChild(d);const n=dress237(d);d.remove();return n;});T(r===1,"the map window dresses names too");await w.close();
/* 6. no leader without a picture or a prompt */
const files=f=>fs.readFileSync(ROOT+'/docs/gang_prompts/'+f,'utf8').match(/[a-z0-9_]+(?=\.webp)/g);const L=[...files('LOOK_TABLE.csv'),...files('LOOK_TABLE_556-598.csv')];
r=await p.evaluate(L=>{const S=new Set(L),X=trees118b(),out=[];let c=0;for(const id in X.o){const B=X.o[id];B.seats.forEach((s,i)=>{if(!(s.r===0||(s.r===1&&B.kind!=="gang")))return;const k=holder118b(B,i);if(k<0)return;c++;const n=name118b(B,k),g=slug185(n),R=rg118(n),mine=R&&R.org&&["tree","riv"].includes(R.src);const own="oc_"+id+"_p"+String(k).padStart(3,"0")+"_"+g;if(!(oc201(id,n)||S.has(own)||(mine&&(HAVEP185[g]===1||S.has(g)||/* v358: a renamed leader keeps his picture */(z=>z&&!/^pool_/.test(z))(pic185(n))))))out.push(B.n+": "+n);});}return {c,out};},L);
T(r.c>600&&!r.out.length,r.c+" leaders, "+r.out.length+" without a picture or a prompt "+r.out.slice(0,5).join(", "));
const P=fs.readFileSync(ROOT+'/docs/gang_prompts/PROMPTS_556-598.md','utf8');T((P.match(/^### #\d+/gm)||[]).length===43&&(P.match(/^RULES:/gm)||[]).length===43&&!/undefined|None|\{|\}/.test(P),"43 new prompts, each complete");
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));console.log('v237: '+ok+' ok, '+bad+' failed');await b.close();process.exit(bad?1:0);})();
