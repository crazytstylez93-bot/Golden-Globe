/* v46b: the Dirty Ledger — our people left / specialists right, loyalty for dirty work, the ledger, dirt on the doers and their kin, bones and oath refusals, shop managers. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};
	G.dirty=5e6;["Tony Russo","Sal Greco","Mike Dunn","Joey Bats","Carlo Fen"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=70;});G.crew.forEach(c=>{if(G.crewState[c]&&G.crewState[c].st!=="dead")delete G.crewState[c];});});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
const days=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));}$("#modal").classList.remove("on");},n);
const fits=()=>p.evaluate(()=>{const e=$("#modal .pop");if(!e)return false;const R=e.getBoundingClientRect();return R.left>=0&&R.top>=0&&R.right<=innerWidth+1&&R.bottom<=innerHeight+1;});
const TG=await p.evaluate(()=>{const P=W.people.find(x=>x.rank!=="crown"&&!gone(x));G.known[P.id]=1;return P.name;});
/* 1. left our people, right the specialists */
await p.evaluate(n=>blood46(n,"kill"),TG);await p.waitForTimeout(300);
r=await p.evaluate(()=>({box:!!$("#modal .who46b"),left:$$("#modal [data-pc46b]").length,checked:$$('#modal .pk46b [data-on338="1"]').length,right:$$('#modal [data-gr338] option[value="p"]').length,first:$$("#modal .sp338").length,sel:!!$("#bw46")}));
ok(r.box&&r.left>=3&&r.checked>=1&&r.right>=1&&!r.sel,"WHO (since v338 one drop-down): our people with a button, the professionals in the same drop-down ("+r.left+" of ours, "+r.first+" first kills)");ok(await fits(),"the popup still fits");
await p.screenshot({path:'shots/v46b_who.png'});
await p.evaluate(n=>{BL46.w.kill="crew:Tony Russo";blood46(n);},TG);await p.waitForTimeout(200);
await p.evaluate(()=>{const c=$('#modal .pk46b [data-pc46b="Sal Greco"][data-on338="0"]')||$$('#modal .pk46b [data-pc46b][data-on338="0"]')[0];c.click();});await p.waitForTimeout(200);
r=await p.evaluate(()=>({w:BL46.w.kill,on:$$("#modal button.ch338").length,ch:($("#modal .bl46c b")||{}).textContent}));const TEAM=r.w.slice(5).split("|");
ok(/^crew:/.test(r.w)&&TEAM.length===2&&r.on===2&&/%/.test(r.ch),"two of ours picked by hand ("+TEAM.join(" & ")+", "+r.ch+")");
/* 2. the order: they make their bones */
r=await p.evaluate(([n,team])=>{refP46b=()=>0;const l0=team.map(v10LoyOf);G.v44.rel[key44(team[0],"Joey Bats")]=100;U357.tr[n+"|kill"]=team[0];blood46(n);$("#bgo46").click();$("#modal").classList.remove("on");const J=G.v46.jobs.find(j=>j.n===n);if(J)J.ch=100;return {J:!!J,team:J&&J.team,l0};},[TG,TEAM]);
ok(r.J&&r.team.join()===TEAM.join(),"the order goes out with our two");const L0=r.l0;
await days(4);
r=await p.evaluate(([n,team])=>{const e=G.v46b.dl[0];return {e:e&&{k:e.k,vict:e.vict,who:e.who,ok:e.ok,first:e.first},l1:team.map(v10LoyOf),bones:team.map(c=>G.v46b.bones[c]!=null),lev:(G.v42.lev[team[0]]||[]).filter(f=>f.by==="ledger").length,kin:lev42("Joey Bats").filter(f=>f.by==="ledger"&&f.tg==="family").length,dead:!!G.v46.dead[n]};},[TG,TEAM]);
ok(r.dead&&r.e&&r.e.k==="kill"&&r.e.vict===TG&&r.e.ok&&r.e.who.join()===TEAM.join(),"the Dirty Ledger writes the kill, the victim and who did it");
ok(r.l1[0]-L0[0]>=15&&r.l1[1]>L0[1],"loyalty for dirty work and the bones ("+L0.join(",")+" → "+r.l1.join(",")+")");
ok(r.bones[0]&&!r.bones[1]&&r.e.first.length===1,"the one who shot made his bones, the helper did not (v357)");
ok(r.lev>=1,"the kill is dirt we hold on the man who did it");ok(r.kin>=1,"and on his close friend (Hearts 50+), at half weight");
/* 3. refusing the first kill: a large drop, then five ways */
const TG2=await p.evaluate(()=>{const P=W.people.find(x=>!gone(x)&&!G.known[x.id]&&x.rank!=="crown");G.known[P.id]=1;return P.name;});
r=await p.evaluate(n=>{refP46b=()=>1;const c="Mike Dunn";G.crew.forEach(x=>{if(G.crewState[x]&&G.crewState[x].st!=="dead")delete G.crewState[x];});const l0=v10LoyOf(c);do46("order",n,"kill","street","crew:"+c,"");const o={ref:G.v46b.ref[c],job:G.v46.jobs.some(j=>j.n===n),dl:v10LoyOf(c)-l0};refuse46b(c,"bones");o.d2=v10LoyOf(c)-l0;refPop46b(c);return o;},TG2);
ok(!r.ref&&r.job&&r.dl===0,"nobody refuses a job any more (v352): Mike Dunn goes, a first kill only makes him easier to break");ok(r.d2===-12,"a refusal in an older game still costs 12 loyalty");
await p.waitForTimeout(200);
r=await p.evaluate(()=>({n:$$("#modal [data-ro46b]").length,t:($("#modal .head h3")||{}).textContent}));ok(r.n===5&&/Mike Dunn/.test(r.t),"five ways to deal with him open by themselves ("+r.n+")");
await p.screenshot({path:'shots/v46b_refuse.png'});
await p.evaluate(()=>$('#modal [data-ro46b="job"]').click());await p.waitForTimeout(200);
r=await p.evaluate(()=>({br:$$("#modal .jbb46b").length,jobs:$$("#modal [data-jb46b]").length,all:jobsCount46b(),fit:(()=>{const e=$("#modal .pop").getBoundingClientRect();return e.bottom<=innerHeight+1&&e.right<=innerWidth+1;})()}));
ok(r.br>=1&&r.jobs>=3&&r.all>=50&&r.fit,"a small-time job: the branches we have and their jobs ("+r.br+" branches, "+r.jobs+" jobs here, "+r.all+" in all)");
await p.screenshot({path:'shots/v46b_jobs.png'});
await p.evaluate(()=>{$("#modal").classList.toggle("on",false);prof24("Mike Dunn");});await p.waitForTimeout(300);
r=await p.evaluate(()=>({ref:/refused his first kill/.test(($("#modal .dl46b")||{}).textContent||""),shop:!!$('#modal [data-a40="shop46b"]')}));ok(r.ref&&r.shop,"his profile says so and offers 🏪 Out of the business");
/* 4. the oath refused */
r=await p.evaluate(()=>{refP46b=()=>1;const n="Carlo Fen",l0=v10LoyOf(n),d=G.dirty;S40.oath.go(n,who24(n),"ours");return {ref:G.v46b.ref[n]&&G.v46b.ref[n].k,made:!!(G.made||{})[n],dl:v10LoyOf(n)-l0,paid:d-G.dirty,five:$$("#modal [data-ro46b]").length,w:wait339(n)};});
ok(!r.ref&&!r.made&&r.dl===0&&r.paid===0&&r.five===0&&r.w===60,"Carlo Fen asks for time (v339): not made, no loyalty lost, nothing paid, ask again in 60 days: "+JSON.stringify(r));
await p.evaluate(()=>{const n="Carlo Fen";G.v46b.ref[n]={k:"kill",d:Math.floor(G.t)};});
r=await p.evaluate(()=>{$("#modal").classList.toggle("on",false);const l0=v10LoyOf("Carlo Fen");do46("ro","Carlo Fen","close");const a=v10LoyOf("Carlo Fen")-l0;do46("ro","Carlo Fen","council");$("#modal").classList.toggle("on",false);return {a,w:G.v46b.ref["Carlo Fen"].watch,ch:G.v46.ch.some(x=>x.n==="Carlo Fen"&&x.st==="open")};});
ok(r.a===3&&r.w&&r.ch,"keep him close (+3) and before the Council (a charge)");
/* 5. the small-time job */
r=await p.evaluate(()=>{do46("job","Mike Dunn","piz",0);$("#modal").classList.toggle("on",false);const b=G.v46b.ban["Mike Dunn"];return {b:!!b,s:b&&b.s,st:crewStatus("Mike Dunn"),t:titles24("Mike Dunn").map(x=>x[1]).join("|"),free:crewFree46().includes("Mike Dunn"),site:(siteOf46b("Mike Dunn")||{}).n};});
ok(r.b&&r.s==="piz"&&r.st==="small-time job"&&/Dough at dawn/.test(r.t)&&!r.free,"out of the business: dough at dawn at "+r.site+", never sent on a job");
r=await p.evaluate(()=>{const n="Joey Bats";do46("job",n,"piz",1);const a=G.v46b.ban["Mike Dunn"].o,b=G.v46b.ban[n].o;do46("back",n);return a!==b;});ok(r,"with several places he goes where the fewest such men work");
r=await p.evaluate(()=>{const b=G.v46b.ban["Mike Dunn"];b.d=Math.floor(G.t)-200;G.trust["Mike Dunn"]=60;const l0=v10LoyOf("Mike Dunn");let i=0;do{G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));i++;}while(dateOf(Math.floor(G.t)).d!==1&&i<40);$("#modal").classList.toggle("on",false);return {up:v10LoyOf("Mike Dunn")-l0,ask:b.ask};});
ok(r.up>=2&&r.ask,"a month later: loyalty +"+r.up+", and he asks to come back into the family business");
await p.evaluate(()=>manage("fin","Dirty Ledger"));await p.waitForTimeout(400);
r=await p.evaluate(()=>({bk:$$("#v-fin [data-bk46b]").length,ny:$$("#v-fin [data-ny46b]").length}));ok(r.bk===1&&r.ny===1,"the Dirty Ledger lists him with WELCOME BACK / NOT YET");
r=await p.evaluate(()=>{G.crewState["Mike Dunn"]={st:"idle",until:0};const l0=v10LoyOf("Mike Dunn");$('#v-fin [data-bk46b]').click();return {st:crewStatus("Mike Dunn"),ban:!!G.v46b.ban["Mike Dunn"],up:v10LoyOf("Mike Dunn")-l0};});ok(r.st==="idle"&&!r.ban&&r.up===5,"welcome back: in the business again, +5");
/* 6. interrogation and rough-up go into the ledger */
r=await p.evaluate(()=>{refP46b=()=>0;const P=W.people.find(x=>!gone(x)&&!G.known[x.id]);G.known[P.id]=1;const n0=G.v46b.dl.length;do46("rough",P.name);return {add:G.v46b.dl.length-n0,k:G.v46b.dl[0].k,who:G.v46b.dl[0].who.length};});
ok(r.add===1&&r.k==="rough"&&r.who>=1,"a beating goes into the ledger with the two who did it");
/* 7. the page */
await p.evaluate(()=>manage("fin","Dirty Ledger"));await p.waitForTimeout(400);
r=await p.evaluate(()=>({tables:$$("#v-fin table").length,rows:$$("#v-fin table tbody tr").length,cards:$$("#v-fin .card").length,btn:$$("#v-fin [data-sh46b]").length,sw:document.documentElement.scrollWidth<=innerWidth+1}));
ok(r.tables>=2&&r.rows>=4&&r.cards>=7&&r.sw,"Finances › Bribes & Law › Dirty Ledger: who has blood on his hands, every job ("+r.rows+" rows)");
await p.screenshot({path:'shots/v46b_ledger.png'});
/* 8. old save */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v46b;const u=upgrade(g)||g;return !!(u.v46b&&Array.isArray(u.v46b.dl)&&u.v46b.bones);});ok(r,"an old save gets the ledger by itself");
await days(35);ok(true,"a month runs");
ok(errs.length===0,"no page errors "+errs.join(" | "));
await b.close();})();
