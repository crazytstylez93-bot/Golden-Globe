// v191 (Session 112): the linking pass — the money plan (v188–v190) tied to the rest of the house.
// 1. banks abroad only through the chain; the loan's monthly room by the paper trail; 2. the chain stands on the fronts' books; 3. the person's page (post, weakness, director on paper), one post a person;
// 4. the detective by name; who knows what; 5. the Foundation's building: 📍 and the district panel (both windows); 6. The Books: money in none of the three accounts; 7. Needs you + whispers; 8. an old save.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v191|v190|v189/.test(m.text()))errs.push(m.text().slice(0,200));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
const off=()=>p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');});
let r=await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');const out={fresh:!G.v189&&!G.v190};on163=()=>null;G.cash=5e6;G.bank=5e6;G.dirty=9e6;G.rep.respect=50;
 SPECS.filter(s=>s.k==="front").slice(0,2).forEach(s=>{const n=G.own.length;buyBuilding(s.id,"watts");if(G.own.length>n)G.own[G.own.length-1].ready=0;});document.querySelector('#modal').classList.remove('on');const wasV=!G.v189&&!G.v190;
 out.noHop=hops191().length===0&&wasV&&!G.v189;const pl=allPlaces23().concat(typeof pcZones120==="function"?pcZones120():[]),it=pl.find(x=>ctryOf162(x.id)==="Italy");G.own.push({id:"t191a",dist:it.id,k:"front",spec:"x",name:"Test house — Italy",ic:"🏠",ready:0});
 open190("Italy");document.querySelector('#modal').classList.remove('on');const V=v190Fix(),A=V.acc.Italy;manage("fin","Banks Abroad");const q=s=>document.querySelector('#v-fin '+s);out.needs=!!q('[data-go191="Shells & Foundation"]')&&!q('[data-dp190]');out.suit=!dep190("Italy",50000);
 const W=v189Fix();W.sh.push({id:"s1",nm:"Test Shell One",nom:"Test Nominee",day:0,ready:0,dark:0,fr:0,env:1,loy:0});spread170.k=null;renderPage("fin");out.send=!!q('[data-dp190]');out.fee=feeTo191("Italy");out.days=daysTo191("Italy");
 const mw0=Object.values(v188Fix().mw).reduce((t,x)=>t+x,0),sm0=W.sm;out.ok=dep190("Italy",50000);out.net=V.mv[0].net;out.in=V.mv[0].arr-Math.floor(G.t);out.sm=W.sm-sm0;out.mw=Math.round(Object.values(v188Fix().mw).reduce((t,x)=>t+x,0)-mw0);
 dep190("Italy",9e6);out.room=W.sm;out.full=!dep190("Italy",1000)&&!send189(1000);return out;});
await off();
T(r.fresh&&r.noHop,"asking for the chain's hops makes no state");
T(r.needs&&r.suit,"without a shell the row says 'needs a shell' and nothing is sent");
T(r.send&&Math.abs(r.fee-.07)<1e-9&&r.days===6&&r.ok&&r.net===46500&&r.in===6,"through one shell: the bank's 3% + the chain's 4%, 3 + 3 days ("+r.net+", "+r.in+")");
T(r.sm===50000&&r.mw===50000,"it uses the chain's room and stands on the fronts' books ("+r.sm+", "+r.mw+")");
T(r.room===120000&&r.full,"the bank and the chain share the chain's room of the month ("+r.room+")");

r=await p.evaluate(()=>{const out={},V=v190Fix(),A=V.acc.Italy,W=v188Fix();A.bal=900000;V.lm=0;const S=spread170;spread170=()=>0;out.c0=loanCap191();spread170=()=>1;out.c1=loanCap191();spread170=()=>0;out.l=loan190("Italy",500000);out.lm=V.lm;out.no=!loan190("Italy",1000);out.bal=A.bal;
 /* a project from the account is not a loan */if(!G.v189.fn||G.v189.fn.on==null)foundFn189();document.querySelector('#modal').classList.remove('on');const d=prjDists190()[0];out.prj=start190("hall",d,"Italy");out.lm2=V.lm;out.dist=d;
 G.own=G.own.filter(o=>o.id!=="t191a");/* the test house has no spec: it must not see a 1st */G.t=Math.floor(G.t);let g=0;do{G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}while(dateOf(Math.floor(G.t)).d!==1&&g++<40);out.reset=V.lm===0&&A.m===0;spread170=S;spread170.k=null;
 /* the chain on the books: send189 */W.mw={};G.v189.sm=0;const ok=send189(30000);out.send=ok&&Math.round(Object.values(W.mw).reduce((t,x)=>t+x,0))===30000&&Object.keys(W.mw).every(k=>fronts188().some(o=>o.id===k));
 const q=W.q.length;W.hist=[1000,1000,1000];W.telM="";W.tel=null;const F=frac;let hit=0;const TP=telPop188;telPop188=()=>{hit++;};frac=function(a,b){return b==="tel188"?0:F.apply(this,arguments);};G.v189.sm=0;W.mw={};out.T0=V188.spikeMin;const f0=fronts188()[0];W.mw[f0.id]=V188.spikeMin;send189(80000);frac=F;telPop188=TP;out.tel=hit+(W.q.length-q);return out;});
await off();
T(r.c0===60000&&r.c1===600000,"a month's loans: $60,000 with no paper trail, $600,000 with a full one");
T(r.l&&r.lm===60000&&r.no&&r.bal===840000,"a loan is cut to the room left, and then the bank lends no more this month");
T(r.prj&&r.lm2===60000,"a project paid from the account is no loan");
T(r.reset,"the 1st gives the room back");
T(r.send,"money sent through the chain is written on the fronts' books of the month");
T(r.tel>=1,"the bank's teller counts the chain's month too");

console.log("3. people");
r=await p.evaluate(()=>{const out={};v130Fix().mig=1;["Test Bookman","Test Medic"].forEach(n=>{if(!G.crew.includes(n))G.crew.push(n);});setPost189("acct189","Test Bookman");const t=titles24("Test Bookman").map(x=>x[1]).join(" | ");out.t=t;out.post=/Accountant of the house/.test(t);out.weak=/A weakness a detective could use/.test(t);
 G.v189.weak["Test Bookman"]=1;out.paid=!/weakness/.test(titles24("Test Bookman").map(x=>x[1]).join("|"));out.nom=titles24("Test Nominee").map(x=>x[1]).join("|");out.none=titles24("Test Medic").filter(x=>!/Friend of the family/.test(x[1])).length;/* v340: a man of ours without a hiring record stands at 80 */
 const k=POST134[0][0];setPost134(k,"Test Bookman");out.left=!post189("acct189")&&postOf134("Test Bookman")===k;setPost189("acct189","Test Bookman");out.back=post189("acct189")==="Test Bookman"&&!postOf134("Test Bookman");
 out.k1=seat140("Test Bookman").kind;out.k2=seat140("Test Nominee").kind;out.ken=!!ken140("Test Bookman").K&&KEN140.money191.l;/* Session 113: on some seeds the days before opened a money file of their own — the check starts with none */C17().cases.forEach(c=>{if(c.kind==="money")c.closed=1;});out.det0=det191();const c=case189("A test piece of the money file.",12);let nm="";try{const P=Object.values(C17().ppl).find(x=>x.case===c.id&&x.role==="lead");nm=P?P.name:"";}catch(e){}out.nm=nm;out.det=det191();
 const PU=popup;let txt="";popup=o=>{txt=o.text.join(" ");};const s=G.v189.sh[0];nomAsk189({id:s.id});out.ask=txt;txt="";leanPop189({p:"acct189",n:"Test Bookman"});out.lean=txt;popup=PU;return out;});
T(r.post&&r.weak&&r.paid,"a money man's page names his post and his weakness, until it is paid away ("+r.t+")");
T(/Director on paper — Test Shell One/.test(r.nom)&&r.none===0,"a nominee's page says director on paper ("+r.nom+")");
T(r.left&&r.back,"one post a person: The Bench takes him off the money post, and the other way round");
T(r.k1==="money191"&&r.k2==="nominee191"&&r.ken,"who knows what: a money man and a director on paper are kinds of their own ("+r.k1+", "+r.k2+")");
T(/financial unit/.test(r.det0)&&(!r.nm||(r.det===r.nm&&r.ask.includes(r.nm)&&r.lean.includes(r.nm)))&&/signed by/.test(r.ask),"the detective of the money file is named in both pop-ups ("+(r.nm||"no lead yet: "+r.det)+")");

console.log("5. the map");
r=await p.evaluate(async()=>{const out={},X=G.v190.prj.hall;out.dist=X&&X.dist;manage("fin","Banks Abroad");const b=document.querySelector('#v-fin [data-map="'+X.dist+'"]');out.pin=!!b;if(b)b.click();await new Promise(z=>setTimeout(z,600));out.tab=G.ui.tab;out.lv=G.ui.level;out.sel=G.ui.sel||G.ui.sdDistrict;
 renderPanel();const s=document.querySelector('#dpanel .pl191');out.strip=s?s.textContent:"";out.btn=!!document.querySelector('#dpanel [data-fp191="hall"]');return out;});
T(r.pin&&r.tab==="map","📍 on a Foundation building opens the map ("+r.tab+", "+r.lv+")");
T(/VIRELLI FOUNDATION/.test(r.strip)&&r.btn,"its district's panel names the building ("+r.strip.slice(0,70)+")");
r=await p.evaluate(async()=>{document.querySelector('#dpanel [data-fp191="hall"]').click();await new Promise(z=>setTimeout(z,400));return {tab:G.ui.tab,sec:G.ui.sec26["fin|"+G.ui.sub.fin]};});
T(r.tab==="fin"&&r.sec==="Banks Abroad","a click on it opens Banks Abroad ("+r.tab+" / "+r.sec+")");
/* golden rule 13: the second window */
await p.evaluate(()=>{save();});const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>{openMapWindow();})]);await w.waitForFunction(()=>typeof G!=='undefined'&&G&&G.ui);await w.waitForTimeout(1500);
const d=await p.evaluate(()=>G.v190.prj.hall.dist);
r=await w.evaluate(async d=>{const out={};try{if(!G.v190||!G.v190.prj.hall){out.sync=0;return out;}out.sync=1;showOnMap(d);await new Promise(z=>setTimeout(z,700));renderPanel();const s=document.querySelector('#dpanel .pl191');out.strip=s?s.textContent:"";out.lv=G.ui.level;}catch(e){out.e=e.message;}return out;},d);
T(r.sync&&/VIRELLI FOUNDATION/.test(r.strip||""),"the map window's panel names it too ("+JSON.stringify(r).slice(0,120)+")");
await w.close();

console.log("6. the books, needs, whispers");
r=await p.evaluate(()=>{const out={},V=v190Fix(),W=v189Fix();const o=away191();out.all=o.all===o.ab+o.way+o.ch+o.fn+o.inv&&o.ab===Math.round(abroad190())&&o.ch>0;manage("fin","The Books");const sec=G.ui.sec26["fin|"+G.ui.sub.fin];out.sec=sec;const l=document.querySelector('#v-fin .ln191');out.line=l?l.textContent:"";out.chips=document.querySelectorAll('#v-fin .ln191 [data-go191]').length;
 const s=W.sh[0];s.fr=V189.frAsk+5;V.acc.Italy.frz=Math.floor(G.t)+30;NC64.k="";const N=needsAll64();out.nm=N.some(x=>x.id==="nm191");out.fz=N.some(x=>x.id==="fz191");let i1=[],i2=[];try{i1=items117({id:"nm191"});i2=items117({id:"fz191"});}catch(e){out.e=e.message;}out.i1=i1.length&&i1[0].go.sel[0];out.i2=i2.length&&i2[0].go.sel[0];
 manage("fin","Shells & Foundation");out.s1=!!(out.i1&&document.querySelector(out.i1));manage("fin","Banks Abroad");out.s2=!!(out.i2&&document.querySelector(out.i2));s.fr=0;V.acc.Italy.frz=0;NC64.k="";const N2=needsAll64();out.gone=!N2.some(x=>x.id==="nm191"||x.id==="fz191");
 const h1=MIS108.find(x=>x.id==="sh191"),h2=MIS108.find(x=>x.id==="ab191");out.h1a=h1.when();W.sh.push({id:"s2",nm:"Test Shell Two",nom:"",day:0,ready:0,dark:0,fr:0,env:1,loy:0});out.h1b=h1.when()&&/Test Shell Two/.test(h1.t());W.sh.pop();
 const A=V.acc,CT=ctrs190;ctrs190=()=>["Italy"];out.h2a=h2.when();V.acc={};G.dirty=Math.max(G.dirty,100000);out.h2b=h2.when()&&/dirty cash/.test(h2.t());V.acc=A;ctrs190=CT;out.tut=TUTOR["fin|Banks Abroad"].length>60&&TUTOR["fin|Shells & Foundation"].length>60;return out;});
T(r.all&&/In none of the three accounts/.test(r.line)&&r.chips===4,"The Books count the money that is in none of the three accounts, four chips ("+r.sec+": "+r.line.slice(0,60)+")");
T(r.nm&&r.fz&&r.gone,"Needs you: a frightened name on the paper and a frozen account — and gone when settled");
T(r.s1&&r.s2,"each need lights its own thing on its page ("+r.i1+" · "+r.i2+")");
T(!r.h1a&&r.h1b&&!r.h2a&&r.h2b,"the Consigliere whispers about a shell with no name and about a first account abroad");
T(r.tut,"the ⓘ texts say the new rules with the table's own numbers");
r=await p.evaluate(async()=>{manage("fin","The Books");document.querySelector('#v-fin .ln191 [data-go191="Shells & Foundation"]').click();await new Promise(z=>setTimeout(z,300));const a=G.ui.sec26["fin|"+G.ui.sub.fin];const A=G.v190.acc;G.v190.acc={};const O=G.own;G.own=O.filter(o=>o.id!=="t191a");manage("fin","Banks Abroad");const g=document.querySelector('#v-fin [data-go191="The Plug"]');let to="";if(g){g.click();await new Promise(z=>setTimeout(z,300));to=G.ui.tab+"/"+G.ui.sub[G.ui.tab]+"/"+(G.ui.sec26[G.ui.tab+"|"+G.ui.sub[G.ui.tab]]||"");}G.v190.acc=A;G.own=O;return {a,go:!!g,to,txt:(document.querySelector('.view.page.on')||{textContent:""}).textContent.length};});
T(r.a==="Shells & Foundation","a chip of the line opens its page");
T(r.go&&r.txt>200,"the empty Banks Abroad page has a GO ("+r.to+")");

console.log("8. an old save");
r=await p.evaluate(()=>{const out={};const lm=G.v190.lm;delete G.v190.lm;G=upgrade(JSON.parse(JSON.stringify(G)));out.left=loanLeft191()===loanCap191();G.v190.lm=lm;const s=JSON.parse(JSON.stringify(G));delete s.v189;delete s.v190;G=upgrade(s);out.clean=!G.v189&&!G.v190;out.t=titles24("Test Bookman").filter(x=>!/Friend of the family/.test(x[1])).length;out.k=seat140("Test Bookman").kind;out.l=line191();out.n=need191();try{renderPanel();manage("fin","The Books");manage("fin","Banks Abroad");out.ok=1;}catch(e){out.e=e.message;}out.still=!G.v189;return out;});
T(r.left&&r.clean&&r.t===0&&r.k!=="money191"&&r.l===""&&r.ok&&r.still&&!r.n.nm.length,"a save from before v191 (and from before v189) loads by itself; nothing makes state before first use "+JSON.stringify(r).slice(0,300));
T(errs.length===0,"no page errors: "+errs.slice(0,3).join(" | "));
console.log(`v191 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
