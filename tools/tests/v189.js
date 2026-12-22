// v189 (Session 112): shells and the money men — part 2 of docs/MONEY_PLAN.md.
// 1. three money posts (seated through seat98, an accountant by trade may sit; what each gives); 2. shells and nominees (adults of the parish, never crew or family);
// 3. the chain (fee and days a hop, the month's room, the paper trail widens); 4. fear: the nominee asks, then talks; a detective leans on a money man;
// 5. the Foundation (programmes, gifts under and over the line, grants on the 1st, the scandal); 6. the gala; 7. the page and the Paper Trail page; 8. an old save.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v189/.test(m.text()))errs.push(m.text().slice(0,200));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
let r=await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');const out={fresh:!G.v189};G.cash=5e6;G.bank=5e6;G.dirty=9e6;G.rep.respect=50;v130Fix().mig=1;["Test Abaco","Test Bollo","Test Carta","Test Dado"].forEach(n=>{G.crew.push(n);G.trust[n]=90;G.crewState[n]={st:"idle"};});
 SPECS.filter(s=>s.k==="front").slice(0,2).forEach(s=>{const n=G.own.length;buyBuilding(s.id,"watts");if(G.own.length>n)G.own[G.own.length-1].ready=0;});document.querySelector('#modal').classList.remove('on');
 out.roles=POST189.every(P=>!ROLES[P[0]]&&FIT98[P[0]]&&MATCH131[P[0]]&&MATCH131[P[0]].length>=2);out.n=POST189.length;
 const R=reg118(),acc=R.rows.find(x=>x.tag==="accountant"&&!x.dead&&!x.minor&&R.ix.get(x.n)===x);out.acc=!!acc;out.match=acc?match131(acc.n,{role:"acct189"},"acct189"):false;out.nomatch=acc?match131(acc.n,{role:"medic"},"medic"):true;
 const o=fronts188()[0],s0=share188(o),h0=hand188(o).ch,c=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");out.crew=c.length;
 setPost189("acct189",c[0]);const F=fx189("acct189");out.on=F.on&&F.n===c[0];out.sk=F.sk;out.share=+(share188(o)-s0).toFixed(3);out.want=+Math.min(1-s0,Math.min(V189.postBookMax,V189.postBook*F.sk)).toFixed(3);out.fee=feeHop189();
 setPost189("coun189",c[1]);const L=fx189("coun189");out.hand=hand188(o).ch-h0;out.hwant=Math.min(V189.postHandMax,h0+V189.postHand*L.sk)-h0;
 setPost189("coun189",c[0]);out.one=!post189("acct189")&&post189("coun189")===c[0];setPost189("coun189",null);setPost189("acct189",null);out.empty=!post189("acct189")&&!post189("coun189");out.back=share188(o)===s0;out.weak=!!weak189(c[0])&&weak189(c[0])===weak189(c[0]);return out;});
T(r.fresh&&r.n===3&&r.roles,"three money posts: no state before first use, a FIT98 and a MATCH131 row each and none in ROLES (The Well keeps its 22 jobs)");
T(r.acc&&r.match&&!r.nomatch,"an accountant by trade may take the accountant's post (and not the medic's)");
T(r.on&&r.share===r.want&&r.share>0,"the accountant on the post: every front's books explain more (+"+r.share+" at Negotiation "+r.sk+")");
T(r.hand===r.hwant&&r.hand>0,"the corporate lawyer: the inspector's visit is better prepared (+"+r.hand+"%)");
T(r.one&&r.empty&&r.back&&r.weak,"one person holds one post; standing down takes the gain away; a weakness is fixed by the seed");

r=await p.evaluate(()=>{manage("fin","Shells & Foundation");const b=document.querySelector('#v-fin [data-ps189="nota189"]');const out={btn:!!b};if(b)b.click();const P=document.querySelector('#modal.on .pop');out.pick=!!P;out.title=P?(P.querySelector('h3')||{}).textContent||"":"";out.tabs=P?P.querySelectorAll('[data-tb98],[data-t98]').length:0;document.querySelector('#modal').classList.remove('on');return out;});
T(r.btn&&r.pick&&/Notary/.test(r.title),"🪑 SEAT SOMEONE opens the one seat picker for the post: "+r.title);

console.log("2. shells and nominees");
r=await p.evaluate(()=>{const V=v189Fix(),out={},cl=clean(),sp0=spread170();out.c=foundShell189();const s=V.sh[0];out.paid=Math.round(cl-clean());out.wait=s.ready-Math.floor(G.t);out.h0=hops189().length;out.thin0=thin189(s);
 const L=noms189();out.nl=L.length;out.adult=L.every(x=>x.a>=21);out.clean=L.every(x=>!G.crew.includes(x.n)&&!(G.fam22.p[x.n])&&x.n!=="Luis Virelli");const R=reg118();out.nomin=L.every(x=>{const y=R.ix.get(x.n);return !y||(!y.minor&&!y.dead);});out.sorted=L.every((x,i)=>!i||L[i-1].l>=x.l);
 nomPop189(s.id);const P=document.querySelector('#modal.on .pop');out.pop=!!P;out.cards=P?P.querySelectorAll('.nc189').length:0;const bt=P&&P.querySelector('[data-nm189]');out.who=bt?bt.dataset.nm189:"";if(bt)bt.click();out.closed=!document.querySelector('#modal').classList.contains('on');out.nom=s.nom;out.h1=hops189().length;
 G.t=s.ready;spread170.k=null;out.h2=hops189().length;out.sp=+(spread170()-sp0).toFixed(3);out.second=noms189().every(x=>x.n!==s.nom);
 setPost189("nota189",G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle")[2]);out.cheap=shellCost189()===V189.shellNot&&daysHop189()===V189.daysNot;setPost189("nota189",null);return out;});
T(r.c&&r.paid===25000&&r.wait===14&&r.h0===0&&/no name/.test(r.thin0),"a shell costs $25,000 clean, is 14 days at the notary and is no hop without a name");
T(r.nl>=12&&r.adult&&r.clean&&r.nomin&&r.sorted,"who may sign: "+r.nl+" adults of the parish and friends, never crew, family, a minor or the dead — the most loyal first");
T(r.pop&&r.cards===12&&r.closed&&r.nom===r.who&&r.h1===0&&r.h2===1&&r.second,"the name is picked from twelve cards; the shell is a hop once it is ready; a name signs for one company only");
T(r.sp===0.05&&r.cheap,"a good shell widens the paper trail by 5%; with a notary a shell costs $15,000 and a hop takes 2 days "+r.sp+" "+r.cheap);

console.log("3. the chain");
r=await p.evaluate(()=>{const V=v189Fix(),out={},d0=G.dirty,b0=G.bank,day=Math.floor(G.t);out.room=capLeft189();out.ok=send189(50000);out.left=Math.round(d0-G.dirty);const R=V.run[0];out.net=R.net;out.in=R.arr-day;out.b1=G.bank-b0;
 send189(9e6);out.cap=Math.round(d0-G.dirty);out.full=capLeft189();out.no=send189(1000);
 for(let i=0;i<3;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}out.landed=Math.round(G.bank-b0);out.runs=V.run.length;return out;});
T(r.room===120000&&r.ok&&r.left===50000&&r.net===48000&&r.in===3&&r.b1===0,"$50,000 through one hop: 4% and 3 days, nothing lands at once");
T(r.cap===120000&&r.full===0&&!r.no,"the chain takes $120,000 a hop each month and no more");
T(r.landed>=115200&&r.runs===0,"after three days it lands clean at the Holdings ("+r.landed+")");

console.log("4. fear");
r=await p.evaluate(()=>{const V=v189Fix(),s=V.sh[0],out={},EV=()=>C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0);const d0=G.dirty+clean();
 out.calm=!moneyCase189();nomTick189(Math.floor(G.t));out.paid=Math.round(d0-G.dirty-clean());out.fr0=s.fr;
 case17Add("money","a test file",5,"dtla",{});out.open=moneyCase189();nomTick189(Math.floor(G.t));out.fr1=s.fr;s.fr=58;V.q.length=0;nomTick189(Math.floor(G.t));out.q=V.q.length&&V.q[0].k;flush189();
 const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.key=chain184({id:"nominee189"},"night","story")[0];const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;const f=s.fr;ch[0].click();out.dbl=s.env===2&&s.fr===f-40;document.querySelector('#modal').classList.remove('on');
 s.fr=95;s.ask=Math.floor(G.t)-30;const e0=EV(),nm=s.nm;nomTick189(Math.floor(G.t));out.burn=!V.sh.includes(s);out.ev=EV()-e0;out.gone=V.gone;out.sp=hops189().length;document.querySelector('#modal').classList.remove('on');return out;});
T(r.calm&&r.paid===1500&&r.fr0===0,"on the 1st the envelope is paid ($1,500); with no money file the nominee is calm");
T(r.open&&r.fr1>0&&r.q==="nom"&&r.title==="The Name on the Paper"&&r.ch===4&&r.key==="story_nominee"&&r.dbl,"with a money file open the fear rises; at 60 the nominee comes to you (four answers, its own picture); a double envelope takes 40 off");
T(r.burn&&r.ev>=1&&r.gone===1&&r.sp===0,"ignored, the nominee talks at 90: the shell is burned and the money file carries the statement");
r=await p.evaluate(()=>{const V=v189Fix(),out={},c=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");setPost189("acct189",c[0]);V.leanLast=null;const k0=G.seed;let hit=0;for(let i=0;i<60&&!hit;i++){G.seed=k0+"|l"+i;V.q.length=0;V.leanLast=null;leanTick189(Math.floor(G.t));hit=V.q.length;}G.seed=k0;out.hit=hit;out.who=V.q[0]&&V.q[0].n===c[0];
 flush189();const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.key=chain184({id:"lean189"},"night","story")[0];const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;const d0=G.dirty+clean();ch[0].click();out.paid=Math.round(d0-G.dirty-clean());out.clear=V.weak[c[0]]===1;document.querySelector('#modal').classList.remove('on');
 V.q.length=0;V.leanLast=null;let again=0;for(let i=0;i<40;i++){G.seed=k0+"|m"+i;V.leanLast=null;leanTick189(Math.floor(G.t));again+=V.q.length;V.q.length=0;}G.seed=k0;out.again=again;
 V.weak={};V.q.push({k:"lean",p:"acct189",n:c[0]});flush189();[...document.querySelectorAll('#modal .ch')][2].click();out.down=!post189("acct189");document.querySelector('#modal').classList.remove('on');return out;});
T(r.hit===1&&r.who&&r.title==="The Detective Buys Lunch"&&r.ch===3&&r.key==="story_lean","while a money file is open a detective leans on a money man: three answers, its own picture");
T(r.paid===20000&&r.clear&&r.again===0&&r.down,"paying the weakness away ends it for good; standing him down empties the post");

console.log("5. the Foundation");
r=await p.evaluate(()=>{const V=v189Fix(),F=V.fn,out={},img=G.rep.image,cl=clean();out.line0=fnLine189();out.ok=foundFn189();document.querySelector('#modal').classList.remove('on');out.paid=Math.round(cl-clean());out.img=G.rep.image-img;
 prg189("sch",1);prg189("sch",1);prg189("soup",1);prg189("church",1);prg189("church",5);out.lv=fnLv189();out.max=F.lv.church;out.spend=fnSpend189();out.line=fnLine189();
 const d0=G.dirty;give189(out.line);out.under=F.odd;out.pot=F.pot;give189(out.line/2);out.over=Math.round(F.odd);out.left=Math.round(d0-G.dirty);
 const b0=clean(),i0=G.rep.image,g0=v188Fix().given;fnTick189(Math.floor(G.t));out.grant=Math.round(clean()-b0);out.want=Math.round(out.left*(1-fnAdm189()))-out.spend;out.im=G.rep.image-i0;out.given=v188Fix().given-g0;out.pot2=F.pot;out.in2=F.in;
 V.q.length=0;F.odd=95;give189(out.line*2);out.q=V.q[0]&&V.q[0].k;out.after=F.odd;flush189();const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.key=chain184({id:"scandal189"},"night","story")[0];const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;const i1=G.rep.image;ch[2].click();out.fall=i1-G.rep.image;document.querySelector('#modal').classList.remove('on');F.odd=0;F.pot=0;F.in=0;return out;});
T(r.line0===0&&r.ok&&r.paid===50000&&r.img===2,"the Foundation is founded for $50,000 clean: image +2");
T(r.lv===6&&r.max===3&&r.spend===24000&&r.line===120000,"programmes at six levels spend $24,000 a month and explain $120,000 of gifts");
T(r.under===0&&r.pot===120000&&r.over===30,"a gift under the line marks nothing; half as much again marks the books ("+r.over+")");
T(r.grant===r.want&&r.im===2&&r.given===24000&&r.pot2===0&&r.in2===0,"on the 1st the gifts land clean as grants (8% kept), the programmes are paid and the image rises by 2 "+JSON.stringify([r.grant,r.want,r.im,r.given,r.pot2,r.in2]));
T(r.q==="scan"&&r.after===40&&r.title==="The Foundation in the Paper"&&r.ch===3&&r.key==="story_scandal"&&r.fall===15,"at 100 the Foundation is in the paper: three answers, its own picture; saying nothing costs 15 image");

console.log("6. the gala");
r=await p.evaluate(()=>{const V=v189Fix(),out={},day=Math.floor(G.t),gd=galaDay189(day);out.date=dateOf(gd).m+1+"/"+dateOf(gd).d;G.t=gd-V189.lead-1;const a0=(G.alerts||[]).length;let pops=0;
 for(let i=0;i<V189.lead+1;i++){G.t+=1;dayTick(Math.floor(G.t));if(Math.floor(G.t)<gd)document.querySelector('#modal').classList.remove('on');}
 out.day=Math.floor(G.t)===gd;out.told=!!V.told["gala|"+dateOf(gd).y];const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.key=chain184({id:"gala189"},"night","story")[0];const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;
 const met0=Object.keys(v118Fix().met).length,d0=G.dirty,b0=clean(),i0=G.rep.image;ch[0].click();out.tix=Math.round(d0-G.dirty);out.net=Math.round(clean()-b0);out.img=G.rep.image-i0;out.met=Object.keys(v118Fix().met).length-met0;
 const nm=Object.keys(v118Fix().met).pop(),x=rg118(nm);out.judge=x&&x.tag;document.querySelector('#modal').classList.remove('on');dayTick(Math.floor(G.t));out.once=!document.querySelector('#modal').classList.contains('on')||!/Gala/.test((document.querySelector('#modal .pop h3')||{}).textContent||"");document.querySelector('#modal').classList.remove('on');
 V.q.push({k:"gala"});flush189();const i1=G.rep.image,d1=G.dirty;[...document.querySelectorAll('#modal .ch')][3].click();out.hon=G.rep.image-i1;out.noTix=G.dirty===d1;document.querySelector('#modal').classList.remove('on');
 const cb=G.bank,cc=G.cash;G.bank=0;G.cash=0;out.poor=clean()<V189.gala;V.q.push({k:"gala"});flush189();out.hall=document.querySelectorAll('#modal .ch').length;document.querySelector('#modal').classList.remove('on');G.bank=cb;G.cash=cc;return out;});
T(r.date==="10/17"&&r.day&&r.told&&r.title==="The Foundation's Gala"&&r.ch===4&&r.key==="story_gala","the gala falls on 17 October: an alert five days before, a poster with four answers and its own picture");
T(r.tix===250000&&r.net===250000*0.98-40000&&r.img>=4&&r.met===1&&r.judge==="judge"&&r.once,"the judge at your right: $250,000 passes as tickets at 2%, the ballroom is paid, a judge is met, image +4 — once a year "+JSON.stringify([r.tix,r.net,r.img,r.met,r.judge,r.once]));
T(r.hon===6&&r.noTix&&r.poor&&r.hall===1,"an honest evening sells no empty table (image +6); without clean money it is the church hall");

console.log("7. the pages");
r=await p.evaluate(()=>{const V=v189Fix();while(V.sh.length<3)foundShell189();V.sh.forEach((s,i)=>{s.ready=0;if(i===0)sign189(s.id,noms189()[0].n);});V.sh[0].fr=70;const c=G.crew.filter(n=>n!=="Luis Virelli"&&crewStatus(n)==="idle");POST189.forEach((P,i)=>setPost189(P[0],c[i]));G.dirty=3e6;
 manage("fin","Shells & Foundation");const v=document.querySelector('#v-fin'),out={};out.sec=G.ui.sub.fin+"/"+G.ui.sec26["fin|"+G.ui.sub.fin];out.posts=v.querySelectorAll('.pc189').length;out.on=v.querySelectorAll('.pc189.on').length;out.boxes=v.querySelectorAll('.ch189 .sb189').length;out.thin=v.querySelectorAll('.ch189 .sb189.th').length;
 out.prg=v.querySelectorAll('[data-pg189]').length;out.send=!!v.querySelector('#sg189');out.give=!!v.querySelector('#gg189');out.fit=v.scrollHeight<=v.clientHeight+2&&document.documentElement.scrollHeight<=innerHeight+1;out.wide=document.documentElement.scrollWidth<=innerWidth+1;
 out.cut=[...v.querySelectorAll('.pc189 b,.pc189 small,.pc189 .be134,.sb189 b,.sb189 small,.fr188 span')].filter(x=>x.scrollWidth>x.clientWidth+1).length;out.tut=/nominee|Foundation/.test(TUTOR["fin|Shells & Foundation"]);out.ic=ICON26["Shells & Foundation"];
 const d0=G.dirty;document.querySelector('#ga189').value=1000;document.querySelector('#gg189').click();out.gave=Math.round(d0-G.dirty);
 manage("ops","Paper Trail");const o=document.querySelector('#v-ops');out.paper=!!o.querySelector('.pc189b .ch189');out.ptxt=(o.querySelector('.pc189b p')||{}).textContent||"";out.pfit=document.documentElement.scrollHeight<=innerHeight+1;out.ro=o.querySelectorAll('.pc189b button').length;
 const R=rows187();out.rows=R.length;out.pics=["story_nominee","story_lean","story_scandal","story_gala"].every(k=>R.some(x=>x.k===k&&x.d.length>40));return out;});
T(r.sec==="The Books/Shells & Foundation"&&r.posts===3&&r.on===3&&r.tut&&r.ic,"Finances › The Books › Shells & Foundation: three posts filled, its tutorial and icon ("+r.sec+")");
T(r.boxes===5&&r.thin===3&&r.prg===14/* v228: seven programmes */&&r.send&&r.give&&r.gave===1000,"the chain is drawn (fronts, three shells, the Holdings; thin ones red), the programmes have − and +, SEND and GIVE work ("+r.boxes+" boxes, "+r.thin+" thin)");
T(r.fit&&r.wide&&r.cut===0,"the page fits one view, no text is cut ("+r.cut+")");
T(r.paper&&/thin:/.test(r.ptxt)&&r.pfit&&r.ro===0,"Operations › Business › Paper Trail draws the chain and names where it is thin, one view: "+r.ptxt.slice(0,90));
T(r.rows===109&&r.pics,"each of the four pop-ups has its own picture row ("+r.rows+" rows)");
if(process.env.SHOT){await p.evaluate(()=>manage("fin","Shells & Foundation"));await p.waitForTimeout(600);await p.screenshot({path:path.resolve(__dirname,'shots/v189_page.png')});}

console.log("8. an old save");
// the game's own save is squeezed and queued, so the old save is made in place: the state without v189 goes through upgrade() as a loaded save does
r=await p.evaluate(()=>{manage("fin","Laundering");delete G.v189;const t=JSON.stringify(G);G=upgrade(JSON.parse(t));return !/"v189":/.test(t)&&!G.v189;});const gone=r;await p.waitForTimeout(300);
r=await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');const none=true;let e="";try{for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}manage("fin","Shells & Foundation");}catch(x){e=x.message;}return {none,e,has:!!G.v189,sh:G.v189?G.v189.sh.length:-1};});await p.waitForTimeout(700);r.posts=await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');return document.querySelectorAll('#v-fin .pc189.vac').length+"/"+document.querySelectorAll('#v-fin .pc189').length;});
T(gone&&!r.e&&r.has&&r.sh===0&&r.posts==="3/3","a save from before v189 loads, runs 40 days and opens the page: nothing founded, three vacant posts "+JSON.stringify(r));
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v189: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
