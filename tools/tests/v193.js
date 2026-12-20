// v193 (Session 112): the benefit calendar — part 2 of docs/NONPROFIT_PLAN.md.
// 1. a standing order (needs, the first date, runs by itself, comes back); 2. what a benefit brings (money, our cut, the line, knowledge, trust, heat) and how knowledge, the rhythm and the size shape it;
// 3. projects (four rungs: needs, days, the cap, the calm, what they unlock); 4. patrons (from knowledge 2, adults of the city, gifts, doors, the paper); 5. the screens; 6. an old save.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};const errs=[];
const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/v193|v192/.test(m.text()))errs.push(m.text().slice(0,200));});
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(1000);
let r=await p.evaluate(()=>{const m=document.querySelector('#modal .ch');if(m)m.click();const off=()=>document.querySelector('#modal').classList.remove('on');off();const out={};on163=()=>null;G.cash=9e6;G.bank=9e6;G.dirty=9e6;G.rep.respect=60;G.rep.image=5;foundFn189();off();
 const d=dists192()[0],N=open192("found","youth",d);off();out.so0=!N.so;out.lock=benNeed193(N,BEN193[2]);out.no=!setSo193(N.id,"gala",d,6);out.ok=setSo193(N.id,"soup",d,3);out.first=N.so.next-Math.floor(G.t);out.e=est193(N,BEN193[0],3,d);
 const c0=clean(),tr0=N.tr,h0=G.heat[d]=50;N.sk=1;let alerts=0;const AL=alert;alert=function(o){if(o&&/raised/.test(o.title||""))alerts++;return AL.apply(this,arguments);};G.t=Math.floor(G.t);for(let i=0;i<31;i++){G.t+=1;dayTick(Math.floor(G.t));off();if(G.v192.hist&&G.v192.hist.length)break;}alert=AL;
 const Hh=(G.v192.hist||[])[0];out.h=Hh;out.alerts=alerts;out.next=N.so.next-Math.floor(G.t);out.kn=kn193(N);out.tr=N.tr-tr0;out.heat=h0-G.heat[d]>=1;out.last=N.last;out.d=d;return out;});
T(r.so0&&/City size/.test(r.lock)&&r.no&&r.ok&&r.first===30,"a standing order: a gala needs a larger non-profit; a soup night is set and first comes in 30 days ("+r.lock+")");
T(r.e.r===1800&&r.e.K===0,"a first soup night every 3 months: $2,500 × 0.7 ("+r.e.r+")");
T(r.h&&r.h.k==="soup"&&r.h.r===1800&&r.alerts===1&&r.next===90,"it runs by itself on its day, reports once and stands again 3 months on");
T(r.kn===1&&r.tr>=1&&r.heat&&r.last>=900,"it leaves knowledge 1, trust, a calmer district, and explains $900 more gifts ("+r.kn+", "+r.last+")");

console.log("2. knowledge, rhythm, size");
r=await p.evaluate(()=>{const out={},N=G.v192.np[0],d=N.dist,V=G.v192,B=BEN193.find(b=>b[0]==="gala");N.t=1;N.pj={lv:1,d1:0};V.kn={};out.g0=est193(N,B,6,d).r;V.kn["youth|"+city193(d)]=9;out.g9=est193(N,B,6,d);out.g12=est193(N,B,12,d).raw;out.g3=est193(N,B,3,d).raw;V.kn["youth|"+city193(d)]=27;out.c1=est193(N,B,6,d);N.t=3;N.pj={lv:3,d1:0};out.c3=est193(N,B,6,d).r;V.kn["youth|"+city193(d)]=500;out.kmax=est193(N,B,6,d).K;
 /* our cut and the cost */N.t=1;N.pj={lv:1,d1:0};V.kn["youth|"+city193(d)]=2;N.sk=2;N.so={k:"gala",dist:d,ev:6,next:0};N.last=0;const b0=G.bank;V.img=0;const R=run193(N,Math.floor(G.t));out.R=R&&{r:R.raised,k:R.kept,g:R.gain};out.bank=Math.round(G.bank-b0);out.work=V.img;out.knA=kn193(N);
 const bk=G.bank,ch=G.cash;G.bank=0;G.cash=0;N.so.next=0;out.poor=run193(N,Math.floor(G.t))===null&&N.so.next>Math.floor(G.t);G.bank=bk;G.cash=ch;N.t=0;N.so.next=0;out.small=run193(N,Math.floor(G.t))===null&&!N.so;N.t=1;N.sk=1;document.querySelector('#modal').classList.remove('on');return out;});
T(r.g0===40000&&r.g9.r===100000&&r.g9.capped&&r.g9.raw===220000,"a first gala raises $40,000; with knowledge 9 it would raise $220,000 — a City non-profit holds it at 4 months of its size ("+r.g9.r+")");
T(r.g12===308000&&r.g3===154000,"every 12 months × 1.4, every 3 months × 0.7");
T(r.c3>=580000&&r.kmax===60,"the tenth gala of a National non-profit: over half a million ("+r.c3+"); knowledge counts to 60");
T(r.R&&r.R.r===80000&&r.R.k===48000&&r.bank===48000-15000&&r.work===32000&&r.R.g===3.8&&r.knA===5.8,"a gala: the cost leaves, our cut lands, the rest is real work; a project makes it leave more knowledge ("+JSON.stringify(r.R)+")");
T(r.poor&&r.small,"without the clean money it is called off and stands again; a non-profit too small for its benefit loses the order");

console.log("3. projects");
r=await p.evaluate(()=>{const out={},N=G.v192.np[0],d=N.dist,off=()=>document.querySelector('#modal').classList.remove('on');N.t=0;N.pj=null;N.tr=50;delete N.so;out.cap0=cap192(N);out.n0=prjNeed193(N);const c0=clean();out.b=build193(N.id);out.paid=Math.round(c0-clean());out.busy=prjNeed193(N);out.twice=!build193(N.id);
 const hb0=heatBase90(findPlace(d)),i0=G.rep.image;G.t=Math.floor(G.t);for(let i=0;i<31;i++){G.t+=1;dayTick(Math.floor(G.t));off();}out.lv=N.pj.lv;out.cap1=cap192(N);out.hb=hb0-heatBase90(findPlace(d));out.img=G.rep.image-i0>=1;out.n1=prjNeed193(N);
 N.t=3;N.pj={lv:3,d1:0};out.cap3=cap192(N);out.gala=benNeed193(N,BEN193[2]);out.tele=benNeed193(N,BEN193[5]);N.pj={lv:2,d1:0};out.tele2=benNeed193(N,BEN193[5]);N.pj={lv:4,d1:0};out.all=prjNeed193(N);out.names=Object.keys(PN193).length===CAUSE192.length&&Object.values(PN193).every(x=>x.length===4);N.t=1;N.pj={lv:1,d1:0};return out;});
T(r.cap0===4000&&r.n0===""&&r.b&&r.paid===20000&&/Building until/.test(r.busy)&&r.twice,"the first rung: $20,000, one at a time");
T(r.lv===1&&r.cap1===4400&&r.hb===1&&r.img&&/City size/.test(r.n1),"after 30 days it opens: 10% more donors, the district calmer for good, image; the next rung wants a City non-profit");
T(r.cap3===Math.round(600000*1.45)&&r.gala===""&&r.tele===""&&/project 3/.test(r.tele2)&&/All four/.test(r.all)&&r.names,"rungs add up (+45% at three) and unlock benefits: a telethon needs the third ("+r.tele2+")");

console.log("4. patrons");
r=await p.evaluate(()=>{const out={},N=G.v192.np[0],d=N.dist,V=G.v192,F=frac;N.pat=[];N.t=1;V.kn["youth|"+city193(d)]=1;N.so={k:"soup",dist:d,ev:6,next:0};frac=function(a,b){return b==="pat193"?0:F.apply(this,arguments);};out.none=!run193(N,Math.floor(G.t)).pat;V.kn["youth|"+city193(d)]=3;
 const P=run193(N,Math.floor(G.t)+1).pat;out.p=P&&{m:P.m,door:P.door};const x=P&&rg118(P.n);out.adult=!!x&&!x.minor&&!x.dead&&!G.crew.includes(P.n);out.t=P?titles24(P.n).map(z=>z[1]).join("|"):"";out.gift=gifts193(N)===(P&&P.m);
 for(let i=2;i<9;i++)run193(N,Math.floor(G.t)+i);out.max=N.pat.length===patMax193(N)&&patMax193(N)===3&&new Set(N.pat.map(p=>p.n)).size===3;frac=F;
 N.don=1000;N.sk=1;N.tr=50;N.pat.forEach((p,i)=>{p.door=["trust","calm","press"][i];});const b0=G.bank,g=gifts193(N);N.pot=0;delete N.so;G.v192.np.slice(1).forEach(z=>{z.don=0;z.pat=[];});month192(Math.floor(G.t));out.bank=Math.round(G.bank-b0)===Math.round((1000+g)*.3);
 const h0=G.heat[d]=40,tr0=N.tr;let day=Math.floor(G.t);do{day++;}while(dateOf(day).d!==1);const MM=month192;month192=()=>{};G.t=day;dayTick(day);month192=MM;document.querySelector('#modal').classList.remove('on');out.door=N.tr-tr0===1&&G.heat[d]<h0;
 const FR=friend130;const keep=N.pat[0].n;friend130=n=>n===keep||FR(n);lose193(N);friend130=FR;out.lost=N.pat.length===1&&N.pat[0].n===keep;return out;});
T(r.none&&r.p&&r.p.m>=500&&r.p.m<=1500&&r.adult&&r.gift,"from knowledge 2 a benefit can win a patron: an adult of the city, not crew, a gift of 2–6% of the size ("+JSON.stringify(r.p)+")");
T(/Patron of /.test(r.t)&&r.max,"a patron's page says so; a City non-profit holds three, each a different person");
T(r.bank&&r.door,"patrons' gifts count as real donors; their doors work on the 1st");
T(r.lost,"when the paper asks, patrons leave — friends of the family stay");

console.log("5. screens");
r=await p.evaluate(async()=>{const out={},N=G.v192.np[0],d=N.dist,off=()=>document.querySelector('#modal').classList.remove('on');off();N.t=1;N.pj={lv:1,d1:0};N.so={k:"gala",dist:d,ev:6,next:Math.floor(G.t)+40};manage("fin","Non-Profits");const v=document.querySelector('#v-fin');const c=v.querySelector('[data-np192="'+N.id+'"]');out.line=/every 6 mo/.test(c.textContent)&&/📚/.test(c.textContent);out.cal=/Next benefits/.test(v.textContent)&&/Gala dinner/.test((v.querySelector('.cl193')||{}).textContent||"");
 out.fit=document.documentElement.scrollHeight<=innerHeight+2&&[...v.querySelectorAll('.np192,.wy192,.cl193')].every(e=>{const r=e.getBoundingClientRect();return !r.width||r.bottom<=innerHeight+2;});
 c.click();const P=document.querySelector('#modal.on .po192');out.boxes=P.querySelectorAll('.pr193 > div').length;out.opts=P.querySelectorAll('#bk193 option').length;out.dis=P.querySelectorAll('#bk193 option[disabled]').length;const R=P.querySelector('.pop,.p62')||P;const rc=P.getBoundingClientRect();out.in=rc.bottom<=innerHeight+2&&rc.top>=-2;
 P.querySelector('[data-be193="12"]').click();document.querySelector('#modal #bk193').value="auction";document.querySelector('#modal #bs193').click();out.set=N.so.k==="auction"&&N.so.ev===12&&!!document.querySelector('#modal.on .po192');
 document.querySelector('#modal #bo193').click();out.stop=!N.so&&!document.querySelector('#modal #bo193');N.t=2;pop192(N.id);out.build=!!document.querySelector('#modal [data-pb193]');off();
 const h=MIS108.find(x=>x.id==="so193");out.h1=h.when();G.v192.np.forEach(z=>{z.so={k:"soup",dist:z.dist,ev:6,next:Math.floor(G.t)+99};});out.h0=h.when();out.tut=/benefit calendar/.test(TUTOR["fin|Non-Profits"])&&/Six ways/.test(TUTOR["fin|Non-Profits"]);return out;});
T(r.line&&r.cal,"a card shows its benefit and knowledge; the page lists the next benefits");
T(r.fit&&r.in,"the page and the file fit the view");
T(r.boxes===3&&r.opts===6&&r.dis>=1,"the file's second row: benefits, projects, patrons; a benefit out of reach is locked with its need ("+r.dis+" locked)");
T(r.set&&r.stop&&r.build,"SET / CHANGE, STOP and BUILD work in the file");
T(r.h1&&!r.h0&&r.tut,"the Consigliere whispers about a non-profit with no benefit; the ⓘ holds both parts");

console.log("6. an old save");
r=await p.evaluate(()=>{const out={};G.v192.np.forEach(N=>{delete N.so;delete N.pj;delete N.pat;});delete G.v192.kn;delete G.v192.hist;G=upgrade(JSON.parse(JSON.stringify(G)));const N=G.v192.np[0];try{out.cap=cap192(N)===TIER192[N.t][1];out.g=gifts193(N)===0;out.k=kn193(N)===0;manage("fin","Non-Profits");pop192(N.id);out.pop=!!document.querySelector('#modal.on .pr193');document.querySelector('#modal').classList.remove('on');G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));out.set=setSo193(N.id,"soup",N.dist,6);N.so.next=0;out.run=!!run193(N,Math.floor(G.t));out.ok=1;}catch(e){out.e=e.message;}
 const s=JSON.parse(JSON.stringify(G));delete s.v192;G=upgrade(s);try{G.t+=1;dayTick(Math.floor(G.t));out.idle=!G.v192||G.v192.np.length===0;}catch(e){out.e=e.message;}return out;});
T(r.cap&&r.g&&r.k&&r.pop&&r.set&&r.run&&r.ok&&r.idle,"a non-profit from before v193 loads by itself and takes a standing order "+JSON.stringify(r));
T(errs.length===0,"no page errors: "+errs.slice(0,3).join(" | "));
console.log(`v193 @${H}: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
