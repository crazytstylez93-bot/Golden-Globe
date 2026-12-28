// v188 (Session 112): the wash leaves a trail — part 1 of docs/MONEY_PLAN.md.
// 1. believable books: under the line nothing is marked, over it the mark rises, 50 warns, 100 opens a money file with the front; a quiet month wipes 10 off.
// 2. the charity plate (the books explain more, 5 % given); 3. feast days (the alert, sponsoring, a busy month, the poster with its own picture key);
// 4. the bank teller's form (a sudden month; three answers); 5. the inspector (announced, four answers, pass and fail); 6. the page, the file's meter, the standing order stays under the line;
// 7. an old save loads; no page errors.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v188/.test(m.text()))errs.push(m.text().slice(0,200));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
let r=await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();document.querySelector('#modal').classList.remove('on');const fresh=!G.v188;G.cash=5e6;G.bank=5e6;G.dirty=9e6;G.rep.respect=50;
 SPECS.filter(s=>s.k==="front").slice(0,3).forEach(s=>{const n=G.own.length;buyBuilding(s.id,"watts");if(G.own.length>n)G.own[G.own.length-1].ready=0;});document.querySelector('#modal').classList.remove('on');
 const F=fronts188(),o=F[0],cap=launderCap(o),bel=bel188(o),EV=()=>C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0),c0=EV();const out={fresh,n:F.length,cap,bel,sh:share188(o)};
 const cl0=clean();launder(o.id,bel);out.under=odd188(o.id);out.landed=Math.round(clean()-cl0);out.q0=v188Fix().q.length;
 launder(o.id,cap-bel);out.over=odd188(o.id);out.expect=Math.round((cap-bel)/cap*V188.odd);out.cases0=EV()-c0;
 v188Fix().odd[o.id]=49;const a0=G.alerts.length;mark188(o,2);out.warn=G.alerts.slice(a0).some(a=>/look odd/.test(a.title)&&a.title.includes(fn188(o)));
 mark188(o,60);out.caseN=EV()-c0;const c=C17().cases.find(x=>x.f188===o.id);out.caseK=c&&c.kind;out.caseF=!!c;out.caseTxt=c&&JSON.stringify(c).includes(fn188(o));out.after=odd188(o.id);return out;});
T(r.fresh&&r.n===6&&r.bel<r.cap&&r.sh>=.6&&r.sh<1,"three fronts and the three family shops (v247); the books explain a part of the revenue ("+r.bel+" of "+r.cap+")");
T(r.under===0&&r.landed>0&&r.q0===0,"a wash up to the line marks nothing and lands clean ("+r.landed+")");
T(r.over>0&&Math.abs(r.over-r.expect)<=1&&r.cases0===0,"a wash over the line marks the books by its share ("+r.over+", expected "+r.expect+") and opens no file yet");
T(r.warn,"at 50 an alert names the front");
T(r.caseN===1&&r.caseK==="money"&&r.caseF&&r.caseTxt&&r.after===40,"at 100 the money file gets the front as its proof, and the mark falls to 40 ("+[r.caseN,r.caseK,r.caseF,r.after]+")");
// the plate and the decay
r=await p.evaluate(()=>{const V=v188Fix(),F=fronts188(),o=F[1],b0=bel188(o);plate188(o.id);const b1=bel188(o),g0=V.given,c0=clean();launder(o.id,10000);const give=V.given-g0,cost=Math.round(c0+9000-clean());
 V.odd[o.id]=20;V.odd[F[2].id]=20;V.mw[F[2].id]=launderCap(F[2]);let d=Math.floor(G.t);while(dateOf(d+1).d!==1)d++;G.t=d+1;V.gm=5000;const img=G.rep.image;daily188(d+1);document.querySelector('#modal').classList.remove('on');
 return {b0,b1,cap:launderCap(o),give,cost,dec:odd188(o.id),keep:odd188(F[2].id),img:G.rep.image-img,hist:V.hist.length,mw:Object.keys(V.mw).length};});
T(r.b1>r.b0&&Math.abs((r.b1-r.b0)/r.cap-.15)<.02&&r.give===500&&r.cost>0,"a charity plate: the books explain 15% more, 5% of a wash goes to the parish from the clean money ("+r.give+")");
T(r.dec===10&&r.keep===20&&r.img===1&&r.hist===1&&r.mw===0,"on the 1st a quiet front loses 10, a front over the line keeps its mark, the plates lift the image ("+[r.dec,r.keep,r.img]+")");
// feasts
r=await p.evaluate(()=>{const V=v188Fix(),day=Math.floor(G.t),L=feasts188(day),x=L.find(z=>z.in>V188.lead+1&&z.in<=V188.feastWin)||L[0];const out={n:L.length,sorted:L.every((z,i)=>!i||z.fd>=L[i-1].fd)};
 const far=L.find(z=>z.in>V188.feastWin);out.early=far?sponsor188(far.k):null;
 let d=day;while(x.fd-d>V188.lead)d++;G.t=d;const a0=G.alerts.length;daily188(d);out.told=G.alerts.slice(a0).some(a=>a.title.includes(x.F[3]));const a1=G.alerts.length;daily188(d);out.once=G.alerts.length===a1;
 const c0=clean(),o=fronts188()[0],b0=bel188(o,x.fd);out.cost=feastCost188();out.sp=sponsor188(x.k);out.paid=Math.round(c0-clean());out.twice=sponsor188(x.k);out.busy=bel188(o,x.fd)-b0;out.cap=launderCap(o);
 document.querySelector('#modal').classList.remove('on');G.t=x.fd;const img=G.rep.image;daily188(x.fd);const P=document.querySelector('#modal.on .pop');out.pop=!!P;out.title=P&&P.querySelector('h3').textContent;out.want=x.F[3];out.key=chain184({id:"feast188_"+x.F[2]},"night","story")[0];out.wk="story_feast_"+x.F[2];
 const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;if(ch[0])ch[0].click();out.img=G.rep.image-img;document.querySelector('#modal').classList.remove('on');daily188(x.fd);out.again=document.querySelector('#modal').classList.contains('on');return out;});
T(r.n===7&&r.sorted&&r.early===false,"seven feasts in order; one more than a month away cannot be sponsored yet");
T(r.told&&r.once,"five days ahead an alert names the feast, once");
T(r.sp===true&&r.paid===r.cost&&r.twice===false&&Math.abs(r.busy-r.cap*.25)<=2,"sponsoring pays from the clean money once ("+r.paid+") and the feast's month is busy: the books explain 25% more");
T(r.pop&&r.title===r.want&&r.ch===3&&r.img===2&&!r.again&&r.key===r.wk,"on the day the street thanks the family: a poster with three answers and its own picture key ("+r.key+"), once");
// the teller
r=await p.evaluate(()=>{const EV=()=>C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0);const V=v188Fix(),F=fronts188(),out={};const run=(seedOk)=>{V.telM=null;V.q=[];V.mw={};V.hist=[20000,20000,20000];V.tel=null;document.querySelector('#modal').classList.remove('on');};
 run();V.mw[F[0].id]=100000;teller188();out.small=V.q.length+(document.querySelector('#modal').classList.contains('on')?1:0);
 let hit=0;const k0=G.seed;for(let i=0;i<40&&!hit;i++){run();G.seed=k0+"t"+i;V.mw[F[0].id]=400000;teller188();if(document.querySelector('#modal').classList.contains('on'))hit=1;}out.hit=hit;
 const P=document.querySelector('#modal .pop');out.title=P&&P.querySelector('h3').textContent;out.key=chain184({id:"teller188"},"night","story")[0];const ch=[...document.querySelectorAll('#modal .ch')];out.ch=ch.length;const d0=G.dirty;ch[1].click();out.paid=Math.round(d0-G.dirty);out.tel=V.tel&&V.tel.until-Math.floor(G.t);out.name=V.tel&&V.tel.n;out.reg=!!(V.tel&&V.tel.n&&reg118().rows.some(x=>x.n===V.tel.n&&x.tag==="banker"));
 document.querySelector('#modal').classList.remove('on');V.telM=null;V.mw[F[0].id]=900000;teller188();out.quiet=!document.querySelector('#modal').classList.contains('on')&&V.q.length===0;
 run();const c0=EV();V.q.push({k:"tel",T:400000});flush188();[...document.querySelectorAll('#modal .ch')][2].click();out.caseN=EV()-c0;document.querySelector('#modal').classList.remove('on');
 run();const o=F.slice().sort((a,b)=>(V.mw[b.id]||0)-(V.mw[a.id]||0))[0],m0=odd188(o.id);V.q.push({k:"tel",T:400000});flush188();[...document.querySelectorAll('#modal .ch')][0].click();out.mark=odd188(o.id)-m0;document.querySelector('#modal').classList.remove('on');G.seed=k0;V.hist=[];V.mw={};return out;});
T(r.small===0&&r.hit===1&&r.title==="The Teller's Form"&&r.ch===3&&r.key==="story_teller","a month far above the others brings the teller's form (a small month none): three answers, its own picture key");
T(r.paid>=5000&&r.tel===365&&r.reg&&r.quiet,"an envelope makes a banker of the Registry ours for a year ("+r.name+", "+r.paid+") and the next sudden month is lost before five");
T(r.caseN===1&&r.mark===10,"letting the form go opens a money file; washing smaller marks the largest front (+"+r.mark+")");
// the inspector
r=await p.evaluate(()=>{const EV=()=>C17().cases.filter(c=>c.kind==="money").reduce((t,c)=>t+c.ev.length,0);const V=v188Fix(),F=fronts188(),o=F[0],out={};const k0=G.seed;const first=()=>{let d=Math.floor(G.t);while(dateOf(d+1).d!==1)d++;return d+1;};
 const announce=()=>{V.aud=null;V.audLast=null;V.q=[];V.odd={};V.odd[o.id]=90;V.shut={};document.querySelector('#modal').classList.remove('on');let d=first();for(let i=0;i<60;i++){G.seed=k0+"a"+i;G.t=d;V.odd[o.id]=90;daily188(d);if(V.aud)break;}V.odd[o.id]=90;return d;};
 let d=announce();out.aud=!!V.aud&&V.aud.id===o.id&&V.aud.day===d+V188.audDays;const P=document.querySelector('#modal.on .pop');out.title=P&&P.querySelector('h3').textContent;out.ch=document.querySelectorAll('#modal .ch').length;out.key=chain184({id:"audit188"},"night","story")[0];
 out.low=(()=>{V.odd[o.id]=10;const a=V.aud;V.aud=null;V.audLast=null;let n=0;for(let i=0;i<30;i++){G.seed=k0+"l"+i;daily188(d);if(V.aud){n++;V.aud=null;V.q=[];}}V.aud=a;V.odd[o.id]=90;return n;})();
 [...document.querySelectorAll('#modal .ch')][1].click();out.shut=shut188(o);const l0=(G.laund||{})[o.id]||0;launder(o.id,5000);out.blocked=((G.laund||{})[o.id]||0)===l0;out.st=V.aud.st;
 const a0=G.alerts.length;G.t=V.aud.day;daily188(V.aud.day);out.pass=G.alerts.slice(a0).some(a=>/found nothing/.test(a.title));out.m=odd188(o.id);out.gone=!V.aud;
 const c0=EV();V.aud={id:o.id,day:Math.floor(G.t),st:"none",ch:0};V.odd[o.id]=90;const cl=clean();audEnd188(Math.floor(G.t));out.failCase=EV()-c0;out.fine=Math.round(cl-clean());out.fineW=Math.round(launderCap(o)*V188.audFine);out.m2=odd188(o.id);
 V.aud={id:o.id,day:Math.floor(G.t),st:"bribe",ch:0};const c1=EV();audEnd188(Math.floor(G.t));out.bribeCase=EV()-c1===1&&/offer of money/.test(JSON.stringify(C17().cases));
 V.aud={id:o.id,day:Math.floor(G.t),st:"prep",ch:100};V.odd[o.id]=50;audEnd188(Math.floor(G.t));out.prep=odd188(o.id);out.hand=hand188(o);G.seed=k0;V.aud=null;V.q=[];V.shut={};V.odd={};document.querySelector('#modal').classList.remove('on');return out;});
T(r.aud&&r.title==="The Inspector Writes"&&r.ch===4&&r.key==="story_audit"&&r.low===0,"marked books bring the inspector on the 1st, ten days ahead, with four answers; books at 10 never do");
T(r.shut&&r.blocked&&r.st==="shut"&&r.pass&&r.gone&&r.m===60,"closing the tap: the front washes nothing, the visit passes and wipes 30 off ("+r.m+")");
T(r.failCase===1&&r.fine===r.fineW&&r.m2===30&&r.bribeCase,"a failed visit: a fine, a money file, the mark at 30; a refused envelope is on record");
T(r.prep===15&&r.hand.ch>=45&&r.hand.ch<=90,"prepared books pass and wipe 35 off; the hand's chance is told ("+r.hand.ch+"%)");
// the page, the file, the standing order
r=await p.evaluate(()=>{const V=v188Fix(),F=fronts188();G.laund={};V.mw={};V.odd={};V.odd[F[0].id]=55;G.dirty=9e6;manage("fin","Laundering");const v=document.querySelector('#v-fin'),out={};
 out.th=[...v.querySelectorAll('th')].map(e=>e.textContent).join("|");out.rows=v.querySelectorAll('table.t tr').length-1;out.mt=v.querySelectorAll('.mt188').length;out.bad=v.querySelectorAll('.mt188.b').length;out.fe=v.querySelectorAll('.fr188').length;out.ii=v.querySelectorAll('.ii').length;
 out.fit=v.scrollHeight<=v.clientHeight+2&&document.documentElement.scrollHeight<=innerHeight+1;out.tut=/believable|explain/.test(TUTOR["fin|Laundering"]);
 const safe=+v.querySelector('[data-wamt="'+F[1].id+'"]').value;out.safe=safe===Math.min(launderLeft(F[1]),bel188(F[1]));
 document.querySelector('#wb188').click();out.afterSafe=F.every(o=>((G.laund||{})[o.id]||0)<=bel188(o))&&odd188(F[1].id)===0&&((G.laund||{})[F[1].id]||0)>0;
 AUTO188=1;launder(F[1].id,999999);AUTO188=0;out.auto=((G.laund||{})[F[1].id]||0)<=bel188(F[1])&&odd188(F[1].id)===0;
 document.querySelector('#wa188').click();out.all=F.every(o=>launderLeft(o)===0)&&odd188(F[1].id)>0;
 const D=DEAL72.find(x=>/fs188/.test(x[0])),bt=document.querySelector('#v-fin [data-fs188]');out.deal=bt?(()=>{const d=D[1](bt);return !!(d&&d.pay===feastCost188()&&d.ok);})():"no button";
 openLocation(F[0].id);const P=document.querySelector('#modal .pop.bf39b'),a=P.getBoundingClientRect();out.file=!!P.querySelector('.bk188 .mt188');out.fileFit=a.bottom<=innerHeight+1&&a.top>=-1;document.querySelector('#modal').classList.remove('on');
 if(!G.own.some(o=>launderCap(o)===0)){const s=SPECS.find(s=>s.k==="wh");G.cash=Math.max(G.cash,9e6);buyBuilding(s.id,"watts");}openLocation(G.own.find(o=>launderCap(o)===0).id);out.noRow=!document.querySelector('#modal .pop.bf39b .bk188');document.querySelector('#modal').classList.remove('on');return out;});
T(/Explained\|Washed\|The books\|/.test(r.th)&&r.rows===6&&r.mt===6&&r.bad===1&&r.fe>=6&&r.ii>=3&&r.tut,"the page: a row a front with its meter (one red), the feasts, the inspector and the bank, and the ⓘ ("+r.fe+" lines)");
T(r.fit,"the page fits the view");
T(r.safe&&r.afterSafe&&r.auto,"the amount offered and WASH WHAT THE BOOKS EXPLAIN stay under the line, and so does a standing order");
T(r.all,"WASH ALL goes to the full revenue and marks the books");
T(r.deal===true||r.deal==="no button","SPONSOR goes through the deal sheet ("+r.deal+")");
T(r.file&&r.fileFit&&r.noRow,"a front's file shows the books' meter and still fits; a house that washes nothing shows none");
// an old save, and days running
r=await p.evaluate(()=>{delete G.v188;save();return 1;});await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(800);
r=await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');const none=true;let e="";try{for(let i=0;i<40;i++){G.t+=1;dayTick(Math.floor(G.t));document.querySelector('#modal').classList.remove('on');}}catch(x){e=x.message;}return {none,e,has:!!G.v188,fr:fronts188().length};});
T(r.none&&!r.e&&r.has&&r.fr>=6,"a save from before v188 loads and runs 40 days "+r.e);
T(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
console.log("v188: "+ok+" ok, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
