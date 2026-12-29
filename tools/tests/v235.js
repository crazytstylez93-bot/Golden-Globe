// v235 (Session 116): who they are — the card and the panel "How they look" in the file of all 241 gangs.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message.slice(0,160)));p.on('console',m=>{if(m.type()==='warning'&&/v235|v115/.test(m.text()))errs.push("warn "+m.text().slice(0,160));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};});
console.log("seed "+await p.evaluate(()=>G.seed));
/* 1. the data: every street gang has its line, every line a gang, nothing empty, no lettering twice */
let r=await p.evaluate(()=>{const O=[...orgs34().values()],K=Object.keys(LOOK235),N=new Set(O.map(o=>o.n.replace(/'/g,"’"))),L=Object.values(LOOK235);
	return {n:K.length,lost:K.filter(k=>!N.has(k)),none:O.filter(o=>o.kind==="gang"&&!look235(o)).map(o=>o.n),bad:K.filter(k=>LOOK235[k].length!==10||LOOK235[k].some(x=>!x||!x.length)||LOOK235[k][2].some(c=>!/^#[0-9a-f]{6}$/i.test(c[1]))),tw:L.length-new Set(L.map(x=>x[0])).size,st:G.v235===undefined};});
T(r.n===241&&!r.lost.length&&!r.none.length&&!r.bad.length&&!r.tw&&r.st,"241 gangs, a full line each, nothing saved: "+JSON.stringify(r));
/* 2. every file opens with its card, inside the window (all 241, measured) */
r=await p.evaluate(async()=>{const o={n:0,no:[],big:[],cut:[]};for(const g of [...orgs34().values()].filter(look235)){STK32.length=0;org34(g.id);const P=document.querySelector('#modal .pop'),w=P&&P.querySelector('.fa114 .wh235'),q=P&&P.querySelector('[data-op114="lk235"]');if(!w||!q){o.no.push(g.n);continue;}
	o.n++;const R=P.getBoundingClientRect();if(R.top<-1||R.bottom>innerHeight+1)o.big.push(g.n+" "+Math.round(R.bottom));if(w.scrollWidth>w.clientWidth+1)o.cut.push(g.n);}return o;});
T(r.n===241&&!r.no.length&&!r.big.length&&!r.cut.length,"every gang file shows who they are and stays inside the window: "+JSON.stringify(r).slice(0,400));
/* 3. the panel, by real clicks, for the longest lines */
const IDS=await p.evaluate(()=>[...orgs34().values()].filter(look235).sort((a,b)=>look235(b).slice(3,9).join("").length-look235(a).slice(3,9).join("").length).slice(0,3).map(o=>o.id));
for(const id of ['sur',...IDS]){await p.evaluate(i=>{STK32.length=0;org34(i);},id);await p.click('#modal [data-op114="lk235"]');await p.waitForTimeout(250);
	r=await p.evaluate(i=>{const v=document.querySelector('#modal .ov114'),L=look235(org34o(i)),t=v.innerText,B=v.getBoundingClientRect(),l=[...v.querySelectorAll('.t235')].pop().getBoundingClientRect();return {vis:!v.hidden,t:v.querySelectorAll('.t235').length,all:[1,3,4,5,6,7].every(k=>t.toLowerCase().includes(L[k].toLowerCase())),sw:v.querySelectorAll('.sw235 i').length===L[2].length,fit:l.bottom<=B.bottom+1&&B.bottom<=innerHeight};},id);
	T(r.vis&&r.t===7&&r.all&&r.sw&&r.fit,"How they look, seven tiles, all inside ("+id+"): "+JSON.stringify(r));await p.click('#modal .dn114');
	T(await p.evaluate(()=>document.querySelector('#modal .ov114').hidden),"DONE closes the panel ("+id+")");}
/* 4. a club or a syndicate keeps its file as it was; the red button can be read */
r=await p.evaluate(()=>{const o={};STK32.length=0;org34("mc0");o.mc=!!document.querySelector('#modal .pop')&&!document.querySelector('#modal .wh235');STK32.length=0;org34("sur");const b=document.querySelector('#modal .x235');o.c=b?getComputedStyle(b).color:"";return o;});
T(r.mc&&(!r.c||(r.c.match(/\d+/g)||[]).slice(0,3).every(x=>+x>=190)),"a motor club's file is as before; the words on TRIBUTE are light: "+JSON.stringify(r));
await p.screenshot({path:__dirname+'/shots/v235_'+H+'.png'});T(!errs.length,"no page errors "+errs.join(" | "));
console.log(`${ok} OK, ${bad} FAIL`);await b.close();process.exit(bad?1:0);})();
