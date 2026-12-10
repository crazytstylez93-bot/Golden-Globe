/* v39: the Underworld — Power in order (Rankings · Affiliates · Street Crews), every gang's street crews per district and flipping one
   into an open seat, affiliate sets (sets of four, retainer, districts, wars, hits), Connections as three tables, the smaller board with the
   independents' suppliers, the Deal Book's drop-off point, old saves. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause();storyShow=function(){};if(typeof showDinner33!=='undefined')showDinner33=function(){};if(typeof showFeast35!=='undefined')showFeast35=function(){};
	G.cash+=40e6;G.dirty+=10e6;G.rep.fear=40;});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
/* v82: pages moved (Affiliates and Gang Crews to Recruiting, the deals to Finances): manage() follows the old names, the open view is read */
const page=(tab,s)=>p.evaluate(([tab,s])=>{$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}manage(tab,s);return $(".view.page.on").textContent;},[tab,s]);
const run=n=>p.evaluate(n=>{for(let i=0;i<n;i++){G.t+=1;dayTick(Math.floor(G.t));}},n);
const shot=async(n,keep)=>{await p.evaluate(k=>{if(!k)$('#modal').classList.remove('on');window.scrollTo(0,0);},keep);await p.screenshot({path:'shots/v39_'+n+'.png'});};
/* 1. the order of Power */
/* v66: Power is Streets; the tests below look at every district */r=await p.evaluate(()=>{G.ui.d66="all";return 0;});
r=await p.evaluate(()=>({sec:merged26("under","Streets")[1],rec:merged26("crew","Recruiting")[1],tut:/rankings/i.test(TUTOR["under|Streets"])&&/Gang Crews/.test(TUTOR["crew|Recruiting"])&&/Affiliates/.test(TUTOR["crew|Recruiting"]),v:!!G.v39,cmd:typeof CMDS.act39}));
console.log(JSON.stringify(r));ok(r.v&&r.sec.slice(0,3).join(",")==="Criminal Organisation Ranking,Street Gang Rankings,Motor Club Rankings"&&r.rec.indexOf("Recruit")===0&&r.rec.indexOf("Affiliates")>0&&r.rec.indexOf("Gang Crews")===r.rec.indexOf("Affiliates")+1,"v82: Streets opens with the three rankings; Affiliates and Gang Crews stand behind Recruit (v103: after The List, Prison List and Recruit Well)");ok(r.sec.includes("Street War")&&r.sec.includes("Connections Board"),"Street War and the Board kept");ok(r.tut&&r.cmd==="function","tutorials and the map-window command");
/* 2. Street Crews: every gang's crews per district */
let t=await page("under","Street Crews");
r=await p.evaluate(()=>{const L=streetCrews39(),d="watts",base=rivalCorners24(DISTRICTS.find(x=>x.id===d)).reduce((s,x)=>s+x[1],0);return {n:L.length,gangs:new Set(L.map(c=>c.f)).size,dists:new Set(L.map(c=>c.dist)).size,watts:L.filter(c=>c.dist===d).length,base,rows:$$("#v-crew [data-sc39]").length/2,pick:streetCrews39().filter(c=>c.f===G.ui.gc82).length,gl:$$("#v-crew .tl82 [data-gc82]").length,uniq:new Set(L.map(c=>c.key)).size===L.length};});
console.log(JSON.stringify(r));ok(r.n>150&&r.gangs>=15&&r.dists>=15&&r.uniq,"every gang's crews, per district ("+r.n+" crews, "+r.gangs+" gangs)");ok(r.watts===r.base,"one crew per rival corner (Watts "+r.watts+")");ok(r.gl===r.gangs&&r.rows===r.pick&&r.pick>0,"v82: every gang in the list at the left ("+r.gl+"), a HIRE / LEAN card for each crew of the picked gang ("+r.rows+")");ok(/Open seats in our houses/.test(t),"summary cards");
await p.evaluate(()=>{const b=$('#v-crew .tl82 [data-gc82="crips"]');if(b)b.click();});await p.waitForTimeout(300);r=await p.evaluate(()=>({rows:$$("#v-crew [data-sc39]").length/2,n:streetCrews39().filter(c=>c.f==="crips").length,on:G.ui.gc82}));ok(r.on==="crips"&&r.rows===r.n&&r.n>0,"a click on a gang shows its crews ("+r.n+" Crips crews)");
await p.evaluate(()=>{G.ui.f39={};});
/* 3. flip a crew into an open seat */
r=await p.evaluate(()=>{const S=SPECS.find(s=>s.k==="trap"&&specFits(s,DISTRICTS.find(d=>d.id==="watts")))||SPECS.find(s=>s.k==="trap");const n0=G.own.length;buyBuilding(S.id,"watts");const h=G.own[G.own.length-1];if(G.own.length>n0)h.ready=0;
	G.stash.coke=(G.stash.coke||0)+40;G.stash.meth=(G.stash.meth||0)+40;SC37=null;if(G.v38)G.v38.seq++;return {built:G.own.length>n0,id:h.id,k:h.k,seats:seats39(h),houses:houses39().length};});
console.log(JSON.stringify(r));ok(r.built&&r.houses>0,"a trap house with open seats ("+r.seats+")");
const hid=r.id;
r=await p.evaluate(hid=>{G.ui.h39=hid;const c0=G.sc24.crews.length;let C=null,tries=0;for(const c of streetCrews39().filter(c=>c.dist==="watts")){tries++;const fk=c.dist+"|"+c.f,before=(G.v39.fl[fk]||[]).length,rc=(rivalCorners24(DISTRICTS.find(d=>d.id==="watts")).find(x=>x[0]===c.f)||[0,0])[1];
		flipCrew39(c.key,"lean");$("#modal").classList.remove("on");if(G.sc24.crews.length>c0){C={c,before,rc,after:(rivalCorners24(DISTRICTS.find(d=>d.id==="watts")).find(x=>x[0]===c.f)||[0,0])[1]};break;}if(tries>40)break;}
	if(!C)return {none:1,tries,cd:Object.keys(G.v39.cd).length};const k=G.sc24.crews[G.sc24.crews.length-1];
	return {tries,boss:k.hustler===C.c.boss,inCrew:G.crew.includes(C.c.boss),flip:!!k.flip39&&k.flip39.f===C.c.f,house:k.house===hid||k.trap===hid,rc:C.rc,after:C.after,gone:!streetCrews39().some(x=>x.key===C.c.key),fl:(G.v39.fl[C.c.dist+"|"+C.c.f]||[]).length,
		dealers:k.dealers.length,free:freeCorners24(DISTRICTS.find(d=>d.id==="watts"))>=0,cds:Object.keys(G.v39.cd).length,hist:(G.hist[hid]||[]).some(x=>/came over/.test(x.t))};},hid);
console.log(JSON.stringify(r));ok(!r.none&&r.boss&&r.inCrew&&r.flip,"a flipped crew: its boss leads one of our corner crews ("+r.tries+" tries, "+(r.cds||0)+" said no)");ok(r.house&&r.dealers===4&&r.hist,"seated in the chosen house with four dealers, noted in the house file");
ok(r.after===r.rc-1&&r.gone&&r.fl===1&&r.free,"the gang has one corner less; the row is gone");
t=await page("under","Street Crews");r=await p.evaluate(()=>({ours:$$("#v-crew .tr82b .ow82").length,boss:/Boss/.test(($("#v-crew .tr82b")||{}).textContent||"")}));ok(/WITH US/.test(t)&&r.ours>=1&&r.boss,"v82: the crew that came over stands under WITH US with its Boss");await shot("streetcrews");
/* 4. affiliates: sets of four, a retainer, districts */
r=await p.evaluate(()=>{let n=0;for(const c of cands30().filter(c=>!c.dist.startsWith("h:"))){flip30(c.key,"buy");$("#modal").classList.remove("on");if(G.v30.aff.length>=2||++n>40)break;}return {n:G.v30.aff.length,a:G.v30.aff.map(a=>[a.mem,sets39(a),fee39(a)])};});
console.log(JSON.stringify(r));ok(r.n>=1&&r.a.every(([m,s,f])=>s===Math.max(1,Math.floor(m/4))&&f===s*1000),"sets of four and $1,000 a set a month");
t=await page("under","Affiliates");r=await p.evaluate(()=>{const v=$("#v-crew"),c=v.querySelector(".tg82 .gk82"),o=v.querySelector(".tr82b .ow82[data-ms82]");const card=c?c.textContent:"";let war=false,hit=false;if(o){o.click();const m=$("#modal .pop");war=!!m&&/STREET WAR/i.test(m.textContent);hit=!!$("#mh82");$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}}
	return {where:G.ui.tab+"|"+G.ui.sub.crew,card:/men/.test(card)&&/muscle/.test(card)&&/\/ mo/.test(card)&&/📍/.test(card),ours:v.querySelectorAll(".tr82b .ow82").length,war,hit};});
console.log(JSON.stringify(r));ok(r.where==="crew|Recruiting"&&r.card,"v82: Affiliates is in Recruiting; a set card shows 📍 district · men · muscle · a month");ok(r.ours>=1,"our sets stand at the right");ok(r.war&&r.hit,"a set's window sends it to a war or on a hit");await shot("affiliates");
r=await p.evaluate(()=>{while(dateOf(Math.floor(G.t)+1).d!==1){G.t+=1;dayTick(Math.floor(G.t));}G.t+=1;dayTick(Math.floor(G.t));return {paid:G.v39.paid,fee:G.v30.aff.reduce((s,a)=>s+fee39(a),0)};});
console.log(JSON.stringify(r));ok(r.paid>0&&r.paid===r.fee,"the retainer is paid on the 1st ("+r.paid+")");
/* 5. wars */
r=await p.evaluate(()=>{const day=Math.floor(G.t),a=G.v30.aff.find(x=>!x.dist.startsWith("h:"));a.mem=Math.max(a.mem,12);a.loy=60;const w={id:"wT39",a:"bloods",b:"crips",d:["watts"],start:day,score:0,cas:[0,0],weeks:0,len:3};G.ai16.wars.push(w);
	manage("crew","Affiliates");const ob=$('#v-crew .ow82[data-ms82="'+a.id+'"]');if(ob)ob.click();const sel=$$("#modal [data-mw82]").length;$("#modal").classList.remove("on");try{STK32.length=0;}catch(e){}sendWar39(a.id,"wT39","bloods");const s0=w.score,busy=busy39(a);warTick16(w,day+7);const s1=w.score;warTick16(w,day+14);warTick16(w,day+21);
	return {sel,back:w.back,busy,s0,s1,end:!!w.end,free:!busy39(a),loy:a.loy,sets:w.sets39};});
console.log(JSON.stringify(r));ok(r.sel>=1&&r.back==="bloods"&&r.busy==="war","send a set: we back that side, the set is at war");ok(r.end&&r.free,"the war ends and the set comes home");
/* 6. hits: sets in the mission planner */
r=await p.evaluate(()=>{const a=G.v30.aff.find(x=>!x.dist.startsWith("h:")&&!busy39(x));const P=W.people.find(x=>x.dist==="watts"&&x.rank==="lt")||W.people.find(x=>x.rank==="lt");const tgt={type:"person",dist:P.dist,f:P.fac,id:P.id};
	const me=G.crew.find(n=>crewStatus(n)==="idle");openPlanner("kill",tgt);if(!PLAN)return {np:1};PLAN.team=[me];PLAN.leader=me;renderPlanner();const off=$("#plGo").disabled,r0=riskOf("kill",tgt,[me],me).risk,cb=$$("#modal [data-st39]").length;
	const x=$(`#modal [data-st39="${a.id}"]`);x.checked=true;x.onchange();const on=!$("#plGo").disabled,r1=riskOf("kill",tgt,[me],me),line=r1.lines.some(l=>/Affiliate sets/.test(l[0]))&&!r1.lines.some(l=>l[0]==="Team too small");
	$("#plGo").click();const m=G.missions[G.missions.length-1];return {off,on,cb,r0,r1:r1.risk,line,ms:m&&m.sets39,busy:busy39(a),aid:a.id,mid:m&&m.id};});
console.log(JSON.stringify(r));ok(r.cb>=1&&r.off&&r.on,"the planner lists free sets; a set fills the team (Send enabled)");ok(r.r1<r.r0&&r.line,"a set lowers the risk and the 'too small' line goes ("+r.r0+" → "+r.r1+")");ok(r.ms&&r.ms[0]===r.aid&&r.busy==="hit","the mission takes the set along");
await run(5);r=await p.evaluate(aid=>{tickMissions();const a=G.v30.aff.find(x=>x.id===aid);const rep=G.reports.find(x=>(x.lines||[]).some(l=>/Affiliate sets/.test(l)));return {free:!busy39(a),rep:!!rep};},r.aid);
ok(r.free&&r.rep,"after the hit the set is free and the report names it");
/* 7. Connections: three tables */
/* v82: the three Connections tables are the three rankings (cards with the same facts; OPEN PROFILE instead of GIFT) */
const RK={};for(const sname of ["Criminal Organisation Ranking","Street Gang Rankings","Motor Club Rankings"]){await page("under",sname);RK[sname]=await p.evaluate(()=>({n:$$("#v-under .rc82").length,o34:$$("#v-under .rc82 [data-o34]").length,rel:$$("#v-under .rc82 .rl82").length,sup:$$("#v-under .rc82").filter(c=>/BUYS FROM/.test(c.textContent)).length,prof:$$("#v-under .rc82 .rf82 [data-o34],#v-under .rc82 .rf82 [data-cw82]").length,gift:$$("#v-under [data-cg39]").length}));}
r=await p.evaluate(RK=>{const K=Object.values(RK),rows=rows39();return {h:Object.keys(RK).filter(k=>RK[k].n>=5).length,tables:K.length,o34:K.reduce((s,x)=>s+x.o34,0),needles:K.reduce((s,x)=>s+x.rel,0),gift:K.reduce((s,x)=>s+x.gift,0),prof:K.reduce((s,x)=>s+x.prof,0),cart:rows.filter(o=>cat39(o)==="cartel").length,gang:rows.filter(o=>cat39(o)==="gang").length,bik:rows.filter(o=>cat39(o)==="biker").length,
	ind:supOf39(org34o("bloods")),pat:supOf39(org34o("f13"))};},RK);
console.log(JSON.stringify(r));ok(r.h===3,"v82: three rankings — organisations · street gangs · motor clubs");ok(r.cart>=15&&r.gang>=50&&r.bik>=10&&r.o34>60,"every org with its own name and icon ("+r.cart+" / "+r.gang+" / "+r.bik+")");
ok(r.ind==="sinaloa"&&r.pat==="eme","who they buy from: patron, or the supplier of an independent");ok(r.needles>10&&r.gift===0&&r.prof>10,"v82: every card shows how they stand with us and OPEN PROFILE (no GIFT button: gifts are made at the table)");
await page("under","Kingpins");r=await p.evaluate(()=>{const b=$('#v-under .mv82[data-mv82^="gift|"]');if(!b)return {no:1};const id=b.dataset.mv82.split("|")[1],o=org34o(id),v0=rel34(o)||0;if(b.disabled||b.classList.contains("r"))return {skip:1};b.click();return {d:(rel34(org34o(id))||0)-v0,want:V82.giftRel};});ok(r.skip||(!r.no&&r.d===r.want),"a gift at the table: +"+(r.want||5)+(r.skip?" (not possible now)":""));await shot("connections");
/* 8. the board */
t=await page("under","Connections Board");r=await p.evaluate(()=>{const s=boardSVG(),bd=$("#v-under .bd82"),L=$$("#v-under .cc82");return {dash:/stroke-dasharray/.test(s),lab:/→ Sinaloa/.test(s)||/→ /.test(s),w:bd?bd.offsetWidth:0,list:L.length,in:bd?bd.getBoundingClientRect().bottom<=innerHeight:false};});
console.log(JSON.stringify(r));ok(r.dash&&r.lab,"independents show their supplier (dashed thread, '→' on the card)");ok(r.w>0&&r.list>=3&&r.in,"v82: the board of one cartel beside the cartel list ("+r.list+" cartels, "+r.w+" px)");await shot("board");
/* 9. the Deal Book's drop-off point */
r=await p.evaluate(hid=>{const V=G.v36;let o=V.off.find(x=>x.side==="buy");for(let i=0;i<30&&!o;i++){fill36(Math.floor(G.t),5);o=V.off.find(x=>x.side==="buy");}if(!o)return {none:1};
	sheet36(o.id);const sel=$("#dp39"),opts=sel?$$("#dp39 option").length:0;setDrop39(o.id,"b:"+hid);const p0=G.stash[o.prod]||0,ship0=G.v39.ship.length,R=accept36(o.id,o.min);$("#modal").classList.remove("on");
	const W=where39("b:"+hid),d=days39(o.cities[0],W);return {sel:!!sel,opts,drop:R&&R.drop,stash:Math.round(((G.stash[o.prod]||0)-p0)*1000)/1000,ship:G.v39.ship.length-ship0,d,prod:o.prod,kg:R&&R.kg,city:o.cities[0]};},hid);
console.log(JSON.stringify(r));ok(r.sel&&r.opts>=2,"the deal sheet has a drop-off select");ok(r.drop==="b:"+hid&&r.ship===1&&Math.abs(r.stash)<1e-6,"accepted: the product goes on the road, not into the stash at once");ok([1,2,4,12].includes(r.d),"road days by distance ("+r.city+" → "+r.d+")");
const D=r;t=await page("under","Deal Book");r=await p.evaluate(()=>G.ui.tab+"|"+G.ui.sub.fin);const t122=await page("fin","Trade Deals");ok(r==="fin|The Plug"&&!/🔁 Running/.test(t)&&/Your trade deals/.test(t122)&&(/On the way|on the road|🚚/i.test(t122)),"v82 / v122: the Deal Book is in Finances; what runs and what is on the road are in Trade Deals");await page("under","Deal Book");await shot("dealbook");
await run(D.d+1);r=await p.evaluate(([hid,prod])=>({left:G.v39.ship.length,hist:(G.hist[hid]||[]).some(x=>/delivered from/.test(x.t)),log:G.v39.log.some(x=>/arrived|Stopped/.test(x.x))}),[hid,D.prod]);
console.log(JSON.stringify(r));ok(r.left===0&&(r.hist||r.log),"it arrives at the house (house file) after the road");
/* 10. every Underworld section without errors */
for(const s of ["Criminal Organisation Ranking","Street Gang Rankings","Motor Club Rankings","Rankings","Affiliates","Street Crews","Street War","Connections Board","Cards","Gangs","Syndicates","Biker Clubs","Officials","The Table","Kingpins","Motor Clubs","Connections","Diplomacy","The Plug","Deal Book"])await page("under",s);
/* 11. old saves */
r=await p.evaluate(()=>{const g=JSON.parse(JSON.stringify(G));delete g.v39;const u=upgrade(g)||g;return {v:!!u.v39&&Array.isArray(u.v39.ship)&&typeof u.v39.fl==="object"};});ok(r.v,"an old save gets v39 state");
/* 12. the map window */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForTimeout(1500);r=await mw.evaluate(()=>typeof CMDS!=="undefined"&&typeof CMDS.act39==="function");ok(r,"the map window knows act39");
ok(!errs.length,errs.length?"page errors: "+errs.slice(0,5).join(" | "):"no page errors");
await b.close();})();
