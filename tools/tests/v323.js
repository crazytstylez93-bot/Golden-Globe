// v323 (Session 123): cases, how we fight them. Work on a file: a witness, an insider, a statement, a paper, a phone, a recording, a picture, a thing they hold,
// a detective, the judge and one of ours who may talk, each with three ways, a chance, a price and what a miss costs, paid with a real click through the deal sheet;
// the lawyer that is missing hired in a pop-up; a plea sends somebody inside; the federal judge asks a price; one appeal a year; Respect, Image, Fear and Legal name
// from winning people, turned round when it comes out; support by rank; the trail of the payroll and the warning before somebody talks; old files lost in the archive;
// quiet months; an old save. The dice are fixed.
// Run: node v323.js   (SHOT=<folder> saves pictures, GGF=<file> tests another copy, H=<height>)
const {chromium}=require('playwright');const path=require('path');
let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
const URL='file://'+(process.env.GGF||path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));
(async()=>{const b=await chromium.launch();const errs=[];
const open=async(st,url)=>{const ctx=await b.newContext({viewport:{width:2515,height:+(process.env.H||1331)}});await ctx.addInitScript(s=>{try{localStorage.setItem("gg-in321","0");}catch(e){}if(s&&!sessionStorage.getItem("m")){localStorage.setItem(s[0],s[1]);sessionStorage.setItem("m","1");}},st);
	const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'&&/^v(1[4-9]\d|2\d\d|3\d\d)\w? /.test(m.text()))errs.push(m.text());});await p.goto(url||URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V323!=='undefined');
	await p.evaluate(()=>{showDinner33=brief64=paper=storyShow=storyDaily=show245=function(){};window.off=()=>{STK32.length=0;document.querySelector("#modal").classList.remove("on");};window.days=n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;dayTick(G.t);}off();};
		window.fresh=(s,cash)=>{off();G=newState(s||"GG-t323");start();pause();off();G.cash+=cash==null?5e6:cash;G.dirty+=cash==null?5e6:0;G.payroll=G.payroll||{};G.honest=G.honest||{};v130Fix().mig=1;v322Fix();v323Fix();};
		window.AL=[];const a=alert;alert=function(o){AL.push(o&&o.title||"");return a.apply(this,arguments);};window.raw=()=>G.cs17.cases;
		window.man=(role,f)=>W2.bribes.find(b=>b.role===role&&!b.honest&&!G.payroll[b.id]&&(!f||f(b)));
		window.fit=()=>{const P=document.querySelector("#modal > .pop"),R=P.getBoundingClientRect(),o=[];if(R.left<-1||R.top<-1||R.right>innerWidth+1||R.bottom>innerHeight+1)o.push("outside");P.querySelectorAll("b,span,button,em,strong,td,th").forEach(e=>{if(e.offsetWidth&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=="inline")o.push((e.className||e.tagName)+" cut: "+e.textContent.slice(0,40));});const bd=P.querySelector(".bd62");if(bd&&bd.scrollHeight>bd.clientHeight+3)o.push("scrolls "+(bd.scrollHeight-bd.clientHeight));return o;};});return p;};
const p=await open(),wait=ms=>p.waitForTimeout(ms),shot=async n=>{if(process.env.SHOT){await p.mouse.move(4,4);await wait(500);await p.screenshot({path:process.env.SHOT+'/v323_'+n+'.png'});}};
const pay=async()=>{await p.waitForSelector("#deal72 [data-d72='ok']",{timeout:8000});await p.mouse.move(4,4);await p.click("#deal72 [data-d72='ok']");await wait(400);};


await p.evaluate(()=>{window.dice=(v,f)=>{const o=frac;frac=function(s,k){return /^(wk323|pl323|ar323|ab323|found270|talk269)$/.test(k)?v:o.apply(this,arguments);};try{return f();}finally{frac=o;}};
	window.fdice=v=>{if(!window._f)window._f=frac;frac=v==null?window._f:function(s,k){return /^(wk323|pl323|ar323|ab323)$/.test(k)?v:window._f.apply(this,arguments);};};
	window.big=()=>{fresh();v9Pool().slice(0,6).forEach(c=>{try{v9Hire(c.id);}catch(e){}});Object.values(G.recruits).forEach(R=>R.loy=70);case17Add("murder","A body on Florence Avenue.",14,"sla",{vict:"Reggie Banks",wit:2});const c=G.cs17.cases[0];window.C=c.id;delete c.hd322;count322();
		[["pic","Camera footage: a car and two faces."],["rec","Phone records of that night."],["wire","A call on tape."],["pap","Bank papers that do not match the tills."],["phy","The lab matched a casing."]].forEach(([k,t],i)=>c.ev.push({id:"z"+i,txt:t,w:10,known:1,d:1,st:"open",pk:k}));c.ppl.map(per).forEach(q=>q.known.name=1);c.att=5;if(c.tr140)c.tr140.us=1;off();return c;};
	window.key=k=>(items323(caseOf(C)).find(x=>x.k===k)||{}).key;});
const go=async s=>{await p.evaluate(()=>{const d=document.querySelector("#deal72.on,#deal72");});await p.click(s);await pay();};

console.log("1. Work on the file");
r=await p.evaluate(()=>{const c=big();c.stage=3;const L=items323(c);G.ui.c17=C;manage("fin","Cases");return {k:[...new Set(L.map(x=>x.k))].sort(),n:L.length};});await wait(800);
T(["det","jdg","pap","phy","pic","rec","wire","wit"].every(k=>r.k.includes(k)),"a witness, a paper, a phone, a recording, a picture, a thing, a detective and the judge are all on the list");
r=await p.evaluate(()=>!!document.querySelector(".view.page.on [data-wl323]"));T(r,"a button on the case file");
await p.evaluate(()=>document.querySelector(".view.page.on [data-wl323]").click());await wait(600);r=await p.evaluate(()=>[fit(),document.querySelectorAll("#modal [data-wy323]").length,document.querySelectorAll("#modal .t323 th").length,document.querySelectorAll("#modal [data-fk323] option").length]);await shot("list");
T(!r[0].length&&r[1]===9&&r[2]===4&&r[3]>=9,"its pop-up: nine rows, column titles, a drop-down by kind and + more");
await p.selectOption("#modal [data-fk323]","pap");await wait(300);r=await p.evaluate(()=>document.querySelectorAll("#modal [data-wy323]").length);T(r===1,"the drop-down shows only the papers");
await p.click("#modal [data-wy323]");await wait(500);r=await p.evaluate(()=>[fit(),document.querySelectorAll("#modal .wy323").length,[...document.querySelectorAll("#modal .wy323 .big")].map(e=>e.textContent),document.querySelectorAll("#modal [data-do323]").length]);await shot("ways");
T(!r[0].length&&r[1]===3&&r[2].every(x=>/^\d+%$/.test(x))&&r[3]===3,"three ways, each with a chance and a price");
r=await p.evaluate(()=>{fdice(0);return [clean()+G.dirty,cost323(caseOf(C),WK323.pap.w[1]),caseOf(C).ev.find(e=>e.id==="z3").w];});const a0=r;
await go("#modal [data-do323$='|books']");r=await p.evaluate(()=>[clean()+G.dirty,caseOf(C).ev.find(e=>e.id==="z3").w,wait323(caseOf(C),"e:z3"),document.querySelector("#modal .ms323.ok")?1:0,document.querySelectorAll("#modal [data-do323]:not(.no282)").length,caseOf(C).log?caseOf(C).log.length:0]);
T(Math.abs(a0[0]-r[0]-a0[1])<1&&r[1]===5&&r[2]===14&&r[3]===1&&r[4]===0,"a real click through the deal sheet: paid, the paper counts for half, the result stands there, 14 days of waiting");
r=await p.evaluate(()=>{const c=big(),o={};fdice(1);const g=c.prog,a=c.att;do323(C,"e:z3","clerk");o.miss=[c.prog-g,c.att-a,c.ev.find(e=>e.id==="z3").st];const p1=chance323(c,item323(c,"e:z3"),WK323.pap.w[0]).p;o.p=[p1,WK323.pap.w[0][4]];o.again=do323(C,"e:z3","clerk");G.t+=15;fdice(0);do323(C,"e:z3","clerk");o.st=c.ev.find(e=>e.id==="z3").st;fdice();return o;});
T(r.miss[0]===4&&r.miss[1]===2&&r.miss[2]==="open"&&r.p[0]<r.p[1]&&!r.again&&r.st==="gone","a miss: file +4, attention +2, less chance next time, and only after 14 days again; then it is out of the file");
r=await p.evaluate(()=>{const c=big(),o={};fdice(0);const w=key("wit"),n=liveW(per(w.slice(2)));do323(C,w,"doubt");o.half=[n,liveW(per(w.slice(2)))];G.t+=15;do323(C,w,"away");o.gone=per(w.slice(2)).st;o.nokill=!item323(c,w);const l=c.lead;do323(C,"p:"+l,"job");o.lead=[l!==c.lead,per(l).st,c.stall>G.t+29];c.stage=3;const s=c.stall;do323(C,"j:0","date");o.j=c.stall-s;fdice();return o;});
T(r.half[1]<r.half[0]&&r.gone==="gone"&&r.nokill&&r.lead[0]&&r.lead[1]==="gone"&&r.lead[2]&&r.j===30,"a witness counts for half and then moves away; a new lead has to read everything; the judge moves the date 30 days");
r=await p.evaluate(()=>{const c=big(),o={};const n=G.crew.find(x=>x!=="Luis Virelli"&&crewStatus(x)==="idle");const old=tkCands143;tkCands143=function(){return c.q323&&c.q323[n]>d323()?[]:[{n,ch:.05}];};fdice(0);const x=item323(c,"o:"+n);o.a=x&&x.k;do323(C,"o:"+n,"home");o.q=c.q323&&c.q323[n]-d323();tkCands143=old;fdice();return o;});
T(r.a==="own"&&r.q===60,"one of ours who may talk: the family is looked after, quiet for 60 days");
r=await p.evaluate(()=>{const c=big();const L=[...metLaw42()];const x=L[0];const a=need323(c,"law");way323(C,"e:z4");return {a,n:L.length,b:document.querySelectorAll('#modal [data-nd323="law"]').length};});await wait(300);
T(r.a==="law"&&r.b===1&&r.n>0,"a way that needs a lawyer says so on its button");
await p.click('#modal [data-nd323="law"]');await wait(500);await p.click("#modal [data-lw323]");await pay();await wait(600);r=await p.evaluate(()=>[lawOn142(caseOf(C)),need323(caseOf(C),"law"),!!document.querySelector("#modal.on .wy323"),document.querySelectorAll('#modal [data-nd323="law"]').length]);
T(r[0]&&r[1]===""&&r[2]&&r[3]===0,"the pop-up hires one for this case, and the ways come back open");

console.log("2. A plea and the big trial");
r=await p.evaluate(()=>{const c=big();c.stage=2;G.ui.c17=C;const L=who323(c);plea323(C);return {n:L.length,y:L.every(k=>k.y>=.5),fit:0};});await wait(500);r.fit=await p.evaluate(()=>fit());await shot("plea");
T(r.n>0&&r.y&&!r.fit.length&&await p.evaluate(()=>document.querySelectorAll("#modal [data-pg323]").length)===r.n,"the plea asks who goes inside");
const w0=await p.evaluate(()=>{fdice(0);const b=document.querySelector("#modal [data-pg323]");window.PN=b.dataset.pg323.split("|")[1];return [clean()+G.dirty,pleaFine42(caseOf(C)),F18().deals.length];});await go("#modal [data-pg323]");
r=await p.evaluate(()=>{const c=caseOf(C),o=[c.closed>0,c.why,clean()+G.dirty,F18().deals.length,crewStatus(PN),(G.payroll,document.querySelector("#modal").classList.contains("on")&&!!document.querySelector("#modal .p323"))];const m=clean()+G.dirty;plead323(C,PN);o.push(clean()+G.dirty===m);fdice();return o;});
T(r[0]&&r[1]==="plea deal"&&Math.abs(w0[0]-r[2]-w0[1])<1&&r[3]===w0[2]+1&&r[4]!=="idle"&&!r[5]&&r[6],"a click: the fine is paid, the file is closed, that person is inside, and it cannot be done twice");
r=await p.evaluate(()=>{const c=big();c.stage=2;const n=who323(c)[0].n;fdice(1);const f=F18().deals.length;plead323(C,n);const o=[c.closed||0,c.pw323-d323(),F18().deals.length-f];fdice();const b=big();b.stage=2;const w=who323;who323=()=>[];const m=clean()+G.dirty,i=G.rep.image;plead323(C,"");o.push(m-clean()-G.dirty===3*pleaFine42(b),i-G.rep.image,b.closed>0);who323=w;return o;});
T(!r[0]&&r[1]===30&&r[2]===0&&r[3]&&r[4]===3&&r[5],"not believed: the fine is gone and 30 days of waiting; with nobody to send, three times the fine and image −3");
r=await p.evaluate(()=>{const out={};const mk=()=>{const c=big();c.stage=4;c.prog=99;c.vd144=1;const dg=danger251;danger251=()=>({on:0});window._dg=dg;off();delete c.ricoOpen;c.jury42=0;return c;};let c=mk();const _p=popup;let got=null;const P=[];popup=function(...a){got=a;return _p.apply(this,arguments);};
	const jd=W2.bribes.find(b=>b.role==="fedjudge");G.payroll[jd.id]=1;const pf=proof42,nd=need42;proof42=()=>99;need42=()=>1;try{rico17(c);out.txt=JSON.stringify(got).slice(0,1500);out.btn=[...document.querySelectorAll("#modal .ch")].map(b=>b.innerText.replace(/\s+/g," "));}finally{popup=_p;proof42=pf;need42=nd;}
	const l0=lo269(jd),m=clean()+G.dirty;out.j=ricoJ323(c);out.cost=m-clean()-G.dirty;out.lo=[l0,lo269(jd)];const n=top323(c),f=F18().deals.length;danger251=_dg;out.f=[n,fall323(c,n),F18().deals.length-f];off();return out;});
T(r.btn.some(t=>/goes inside/.test(t))&&r.btn.some(t=>/\$750,000/.test(t))&&r.j&&r.cost===750000&&r.lo[1]<=r.lo[0]&&r.f[0]&&r.f[2]===1,"the federal trial: a plea sends the highest of the crew inside, and the judge asks $750,000");
r=await p.evaluate(()=>{const c=big();c.stage=2;fdice(0);const n=who323(c)[0].n;plead323(C,n);const d=F18().deals.find(x=>x.who===n||x.n===n)||F18().deals[F18().deals.length-1];const m=clean()+G.dirty;const R=Math.random;inAct18(d.id,"appeal");const a=m-clean()-G.dirty,y=d.ap2-d323();const m2=clean()+G.dirty;if(!d.out)inAct18(d.id,"appeal");fdice();return [a,y,m2-clean()-G.dirty];});
T(r[0]===100000&&r[1]===365&&r[2]===0,"one appeal a year");

console.log("3. What winning people brings");
r=await p.evaluate(()=>{fresh();const by=k=>W2.bribes.find(b=>b.rk===k&&!G.payroll[b.id]);const o={};[2,4,6].forEach(k=>{const b=by(k);if(b){const s=sgain270(b,"chest",2,0),g=gain323(b,"chest",2);o[k]=[s.o,s.c,g.r,g.i];}});o.din=Math.max(...DIN269.map(d=>dgain269(by(6).n,d[0]).o||0));const c=gain323(by(6),"charity",1);o.l=c.l;return o;});
T(r[6][0]>r[2][0]*1.8&&r[6][0]>r.din*2&&r[6][2]>r[2][2]&&r.l>0,"a large sum for a high rank does far more than a dinner; a campaign brings Respect and Image, a charity Legal name");
r=await p.evaluate(()=>{fresh();const b=W2.bribes.find(x=>x.rk===4&&!G.payroll[x.id]);G.met[b.n]=1;const a=[G.rep.respect,G.rep.image];got323(b.n,{r:2,i:1,f:3});const m=[G.rep.respect-a[0],G.rep.image-a[1],G.v323.got[b.n].f];turn323(b.n,0);return {m,e:[G.rep.respect-a[0],G.rep.image-a[1]],l:!!G.v323.got[b.n]};});
T(r.m[0]===2&&r.m[1]===1&&r.m[2]===3&&r.e[0]===-1&&r.e[1]===-3.5&&!r.l,"when it comes out it turns round: more is lost than was won, and fear becomes a bad name");
r=await p.evaluate(()=>{const o={};const go=v=>{fresh();const b=W2.bribes.find(x=>isPros41(x)&&!onPay(x.id));const R=rng;let st=prSt41;prSt41=()=>["g",""];rng=x=>/th41/.test(x)?()=>v:R(x);const a=[G.rep.fear||0,G.rep.image||0],n=G.cs17.cases.length;try{do41("pthreat",b.id);}finally{rng=R;prSt41=st;}off();return [(G.rep.fear||0)-a[0],(G.rep.image||0)-a[1],((G.v323.got||{})[b.n]||{}).f||0,G.cs17.cases.length-n,b.rk];};o.y=go(0);o.n=go(.999);o.t=[[ACT41,"bm","bmGo41"],[ACT41,"fr","frGo41"],[ACT41,"pthreat","threat41"],[ACT34,"bm","bm34"]].map(([O,k,f])=>{const w=window[f];let n=0;window[f]=()=>{n++;};O[k]();window[f]=w;return n===1;});return o;});
T(r.y[0]===1&&r.y[2]===1&&r.n[0]===0&&r.n[1]===-Math.ceil(r.n[4]/2)&&r.n[3]===1&&r.t.every(Boolean),"a threat from its button: Fear when it works; a bad name and a file when it does not");
await p.evaluate(()=>{fresh();const b=W2.bribes.find(x=>x.rk===2&&x.role!=="clerk"&&!x.honest&&scardOk(x));function scardOk(x){try{G.met[x.n]=1;purse270(1);return !nosup270(x,"charity",purse270(),0)&&way271(x,"charity").ok(0);}catch(e){return false;}}window.SB=b&&b.id;if(b)sup270(b.n);});await wait(600);
r=await p.evaluate(()=>{const t=[...document.querySelectorAll("#modal .sr270[data-tip]")].filter(e=>/Image|Respect/.test(e.dataset.tip)).length,b=[...document.querySelectorAll('#modal [data-su270]:not(.no282):not(.lo271)')][0];if(b)b.id="su1";return [t,!!b,b?gain323(bb41(SB),b.dataset.su270.split("|")[1],+b.dataset.su270.split("|")[2]):0];});await shot("support");
const g1=r;if(r[1]){await p.click("#su1");const d=await p.$("#deal72 [data-d72='ok']");if(d)await pay();await wait(500);}r=await p.evaluate(()=>(G.v323.got||{})[bb41(SB).n]||null);
T(g1[0]>0&&g1[1]&&r&&r.r===g1[2].r&&r.i===g1[2].i,"the hover of a row says it, and a real click gives it");

console.log("4. The payroll leaves a trail");
r=await p.evaluate(()=>{fresh();const L=W2.bribes.filter(b=>b.role==="det").slice(0,6);L.forEach(b=>G.payroll[b.id]=1);const a=L.reduce((s,b)=>s+leaf323(b),0);G.v322.pr.bk=3;const b=L.reduce((s,x)=>s+leaf323(x),0);G.v322.pr.bk=0;G.v323.pt=57;month323(40);const w=G.v323.pt,n=needsAll64().some(x=>x.id==="bo323"),al=AL.slice(-1)[0];G.v323.pt=97;const k=G.cs17.cases.length;month323(70);const c=G.cs17.cases[G.cs17.cases.length-1];return {a,b,w,n,al,k:G.cs17.cases.length-k,c:c&&[c.kind,c.title,!c.hd322],pt:G.v323.pt};});
T(r.b<r.a*.5&&r.w>=60&&r.n&&/books/.test(r.al)&&r.k===1&&r.c[0]==="money"&&r.c[2]&&r.pt===30,"each name leaves its part, clean books less; a warning at 60, a money file at 100");
await p.evaluate(()=>{G.v323.pt=70;books323();});await wait(500);r=await p.evaluate(()=>[fit(),clean()+G.dirty,new Set([...document.querySelectorAll("#modal .pn24[data-p24]")].map(e=>e.dataset.p24)).size]);await shot("books");const m1=r[1];await go('#modal [data-bk323="front"]');
r=[r[0],r[2],...(await p.evaluate(()=>[G.v323.pt,clean()+G.dirty,!!document.querySelector('#modal [data-bk323="front"]'),wash323("front")]))];
T(!r[0].length&&r[1]===6&&r[2]===40&&Math.abs(m1-r[3]-18000)<1&&!r[4]&&!r[5],"the pop-up names them; a way to clean it, with a real click, then 90 days of waiting");
r=await p.evaluate(()=>{fresh();const b=W2.bribes.find(x=>x.role==="det");G.payroll[b.id]=1;setLo269(b,20);AL.length=0;const o={};window.B=b.id;const h=G.heatFed||0;dice(0,()=>month269(31));o.on=onPay(b.id);o.w=!!G.v323.wt[b.id];o.al=AL.slice();o.n=needsAll64().some(x=>x.id==="wt323:"+b.id);return o;});
T(r.on&&r.w&&r.al.some(t=>/about to talk/.test(t))&&r.n,"before somebody on it talks there is a warning of 14 days");
await p.evaluate(()=>go64(needsAll64().find(x=>x.id==="wt323:"+B)));await wait(500);r=await p.evaluate(()=>[fit(),document.querySelectorAll("#modal .wy323").length]);await shot("talk");await go("#modal [data-db323]");r=[...r,...(await p.evaluate(()=>[!!G.v323.wt[B],lo269(bb41(B)),onPay(B)]))];
T(!r[0].length&&r[1]===4&&!r[2]&&r[3]===30&&r[4],"NEEDS YOU opens four answers; double pay with a real click and they keep quiet");
r=await p.evaluate(()=>{warn323(bb41(B));const h=G.heatFed||0,x=G.v323.wt[B].d;wtDay323(x-1);const a=onPay(B);wtDay323(x);return [a,onPay(B),(G.heatFed||0)>h,!!G.v323.wt[B]];});T(r[0]&&!r[1]&&r[2]&&!r[3],"with no answer they talk on the last day");

console.log("5. Old files and quiet months");
r=await p.evaluate(()=>{fresh();const c=case17Add("drug","A courier.",9,"sla",{});delete c.hd322;count322();window.C=c.id;days(1);const o={y:!!old323(c)};G.t+=130;c.ev.forEach(e=>e.d=1);c.stage=0;o.o=!!old323(c);const p0=arch323(c).p;const cl=W2.bribes.find(b=>CLERK323.test(b.role)&&near323(b,c)&&(has322(b,1,spot322("sla"))||has322(b,2,spot322("sla"))));if(cl)G.payroll[cl.id]=1;o.p=[p0,arch323(c).p,!!cl];c.closed=d323()-20;c.why="x";manage("fin","Police Picture");return o;});await wait(700);
T(!r.y&&r.o&&r.p[2]&&r.p[1]>r.p[0]+.3,"an old open file at the first step can be lost too; a clerk of ours helps");
r=await p.evaluate(()=>{fdice(0);return [document.querySelectorAll(".view.page.on [data-ar323]").length,clean()+G.dirty,arch323(caseOf(C)).c,document.querySelector(".view.page.on").scrollWidth>document.querySelector(".view.page.on").clientWidth+2];});await shot("picture");const q0=r;await go(".view.page.on [data-ar323]");
r=await p.evaluate(()=>{const c=caseOf(C),o=[!!c.lost323,clean()+G.dirty,document.querySelectorAll(".view.page.on [data-ar323]").length];fdice();return o;});T(q0[0]===1&&!q0[3]&&r[0]&&Math.abs(q0[1]-r[1]-q0[2])<1&&r[2]===0,"on the Police Picture page a real click loses a closed file, and it is no longer remembered");
r=await p.evaluate(()=>{fresh();const c=case17Add("drug","A courier.",9,"sla",{});delete c.hd322;count322();c.closed=5;c.ev.forEach(e=>e.d=1);G.t=60;const o={};fdice(1);o.a=lose323(c.id);o.st=[c.closed,G.v323.ar[c.id]-d323()];fdice(0);const f=frac;G.t+=50;frac=function(s,k){return k==="ar323"?1:k==="ab323"?0:f.apply(this,arguments);};lose323(c.id);frac=f;fdice();o.b=[!c.closed,c.reo];return o;});
T(r.a===false&&r.st[0]===5&&r.st[1]===45&&r.b[0]&&r.b[1]===1,"a miss costs the money and 45 days; caught in the archive and the file lies on a desk again");
r=await p.evaluate(()=>{fresh();const K=v170Fix();K.k=[60,30,10];K.st=1;const c=case17Add("drug","A courier.",9,"sla",{});delete c.hd322;c.ev.forEach(e=>e.d=1);const o={a:[]};G.v323.q=0;quiet323(20);o.a.push(G.v323.q);[60,91,121].forEach(d=>quiet323(d));o.a.push(G.v323.q);o.k=K.k.slice();o.row=caseRows(c)["Quiet for 3 months"];case17Add("robbery","New.",9,"dtla",{});G.cs17.cases[1].open=140;quiet323(150);o.q=G.v323.q;return o;});
T(r.a[0]===0&&r.a[1]===3&&r.k[2]<10&&r.row<0&&r.q===0,"quiet months: the picture fades from the top, open files grow slower; a new file ends it");

console.log("6. A year and an old save");
r=await p.evaluate(()=>{big();const L=W2.bribes.filter(b=>["det","capt"].includes(b.role)).slice(0,5);L.forEach(b=>G.payroll[b.id]=1);const t=performance.now();days(120);return [Math.round((performance.now()-t)/120),G.v323.pt>0,isFinite(G.rep.image)&&isFinite(G.rep.respect)&&isFinite(G.heatFed)];});T(r[1]&&r[2],"120 days run without a fault ("+r[0]+" ms a day)");
const old=await p.evaluate(()=>{const k=SAVE_KEY,s=JSON.parse(JSON.stringify(G)),g=s;delete g.v323;(g.cs17.cases||[]).forEach(c=>{delete c.w323;delete c.q323;delete c.pw323;});return [k,JSON.stringify(s)];});
const p2=await open(old);await p2.waitForTimeout(700);r=await p2.evaluate(()=>{off();v323Fix();manage("fin","Cases");days(35);const c=openCases()[0];if(c)work323(c.id);return [G.v323.pt>0,G.cs17.cases.length>0,Object.keys(G.v323).length];});T(r[0]&&r[1],"an old save goes on, the trail starts by itself");
r=errs;T(!errs.length,"no page error");
console.log(`v323: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
