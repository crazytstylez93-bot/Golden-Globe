/* v117: alerts that name the thing — the specific items under every Needs-you square, GO with the yellow waves on the exact thing to click,
   the Consigliere's desk (＋), the pause / important / can-wait split, candles and voices, the new alerts, the map window, the old save.
   Run from tools/tests: node v117.js (H=1294 for the smaller screen). */
const {boot}=require('./pops111.js');const fs=require('fs');fs.mkdirSync('shots/v117',{recursive:true});
let bad=0;const ok=(c,m)=>{console.log((c?"OK   ":"FAIL ")+m);if(!c)bad++;};
(async()=>{const H=+(process.env.H||1440);console.log('v117 at 2560×'+H);const {b,p,errs}=await boot(H);const ctx=p.context();const ev=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);
	/* 1. a new game: squares, a class each, the hover card names the buildings */
	let r=await ev(()=>{NC64.k="";renderAlerts();const S=[...document.querySelectorAll("#need64 .nd64")];return {n:S.length,cls:S.map(e=>e.dataset.c117),sq:S.every(e=>e.classList.contains("no275")||e.offsetWidth>=e.offsetHeight&&e.offsetWidth<110)/* v275: its name stands under the picture */,x:S.every(e=>e.querySelector(".x117")),ids:S.map(e=>e.dataset.k117)};});
	ok(r.n>=1&&r.sq&&r.x&&r.cls.every(c=>/^[pin]$/.test(c)),`a new game: ${r.n} squares, each square with ✕ and a class (${r.cls.join(",")})`);
	const first=await p.$("#need64 .nd64");await first.hover();await W(500);
	r=await ev(()=>{const h=$("#hc117");return h&&h.offsetWidth?{sp:(h.querySelector(".sp117")||{}).textContent||"",q:(h.querySelector(".qt117,blockquote,q,.vo117")||{textContent:h.innerText.split("\n")[1]||""}).textContent,items:h.querySelectorAll("[data-g117]").length,txt:h.innerText.slice(0,300)}:null;});
	ok(r&&r.items>=1&&r.txt.length>40,"the hover card: speaker, words and "+(r?r.items:0)+" named items with GO");await p.screenshot({path:'shots/v117/hover.png',clip:{x:0,y:0,width:1300,height:420}});
	await p.mouse.move(1500,900);await W(300);
	/* 2. a running game with trouble of every kind */
	await ev(()=>{G.cash+=5e7;const D=DISTRICTS.filter(d=>GEO.dist[d.id]).map(d=>d.id);
		for(const id of ["tapt","apt","linea"]){const S=SPECS.find(s=>s.id===id);for(const d of D){try{const P=findPlace(d);if(!specFits(S,P)[0]||!freeSlots(P,S.k))continue;quiet13(()=>buyBuilding(S.id,d));break;}catch(e){}}}
		G.own.forEach(o=>o.ready=0);const M=[];for(let i=0;i<6;i++){const n=hand24("enforcer","sla");G.crewState[n]={st:"idle",until:0};M.push(n);}
		G.recruits[M[1]]={...(G.recruits[M[1]]||{}),loy:18,day:G.t-60};
		const f=Object.keys(FAC).find(k=>k!=="bone17"&&k!=="catt"),o=G.own.find(x=>x.k==="trap"&&x.id!=="own_h24");G.threats=G.threats||[];G.threats.push({id:"t9",f,own:o.id,dist:o.dist,strike:G.t+9});
		dl24().deals.push({id:"d9",sup:f,owed:250000,due:G.t+3,miss:0,left:0,st:"on"});
		const w=G.own.find(x=>x.k==="wh");w.rented=1;w.rent45=9000;G.v45.nq[w.id]={d0:G.t,d1:G.t+9,cause:"rob",t:0,tried:[],who:""};
		G.v50.amb[M[2]]={st:"prom",o:"b",to:1,end:G.t+4,d:G.t,open:1};
		G.made=G.made||{};G.made[M[3]]=1;G.made[M[4]]=1;G.lt=G.lt||LT_DEF();{let j=G.v43c.capo.findIndex(s=>s.c==="California");if(j<0){G.v43c.capo.push({n:"",c:"California",d:-1e4});j=G.v43c.capo.length-1;}quiet13(()=>do43c("capo",j,M[3]));}/* v122b: the seat that falls empty is the Capo of California (nobody is picked for a standing order any more) */G.lt.street=Object.assign({},LT_DEF().street,G.lt.street,{on:0});/* a Set Commander's Street order would open the line this test wants missing */G.heatFed=58;
		G.t+=1;dayTick(Math.floor(G.t));G.crewState[M[3]]={st:"dead",until:1e9};G.t+=1;dayTick(Math.floor(G.t));$("#modal").classList.remove("on");STK32.length=0;NC64.k="";renderAlerts();window.M117=M;});
	r=await ev(()=>{NC64.k="";return all117().map(x=>({id:x.id,c:x.c117,t:x.t,it:(x.it||[]).map(i=>i.t+" — "+i.s)}));});
	r.forEach(x=>console.log("     "+x.id.padEnd(16)+" ["+x.c+"] "+x.t+" :: "+x.it.slice(0,3).join(" | ").slice(0,220)));
	const has=k=>r.find(x=>x.id===k||x.id.startsWith(k));
	ok(has("debt:")&&has("n13:👥")&&has("n13:💊")&&has("lease117")&&has("prom117")&&has("seat117")&&has("loy117")&&has("fed117")&&has("thr:"),"every kind set up shows: debt, crew short, no line, landlord, promise, empty seat, loyalty, feds, threat");
	const badW=r.filter(x=>!(x.it.length>=1&&x.it.every(s=>!/undefined|NaN|\[object/.test(s))));ok(!badW.length,"every need names at least one thing, no undefined / NaN in the words "+badW.map(x=>x.id+": "+x.it.find(s=>/undefined|NaN|\[object/.test(s))).join(" | "));
	ok(has("n13:👥").it.every(s=>/MISSING: /.test(s))&&has("n13:💊").it.every(s=>/Trap house|trap/i.test(s)),"crew short names the building and the empty seats; no line names the trap house");
	const dead=await ev(()=>short22(M117[3]));ok(has("seat117").it[0].includes("died")&&(!has("n13:🎖️")||!has("n13:🎖️").it.some(s=>s.includes(dead))),"the empty seat says who died; a dead man is never offered as free");
	ok(r[0].c==="p"||!r.some(x=>x.c==="p"),"the ones that pause come first");
	/* 3. GO on every kind: the wave lands on the thing to click */
	const want={"debt:":"data-pp24","n13:👥":"data-ba39b|data-af43c|data-bs39b","n13:💊":"data-vac29","lease117":"data-an45","prom117":"data-pm50","loy117":"data-so110","n13:🎖️":"data-ln13|pk99","seat117":"data-cr122|data-cs122|data-sw122|data-cp122|pk99|data-sec26","gd87:":"data-py87","fed117":"Federal heat","thr:":"","n13:🧼":"data-kc104|ln67"};
	for(const x of r){const k=Object.keys(want).find(k=>x.id===k||x.id.startsWith(k))||"";
		const g=await ev(async(id)=>{$("#modal").classList.remove("on");STK32.length=0;showTab("map");await new Promise(r=>setTimeout(r,200));const X=all117().find(z=>z.id===id);if(!X)return null;go117(X.it[0].go);await new Promise(r=>setTimeout(r,2200));
			const V=WV117;if(!V)return {none:1};const e=V.el;return {d:[...e.attributes].map(a=>a.name+"="+a.value).join(" ")+" "+String(e.className)+" «"+e.textContent.trim().slice(0,40)+"»",lab:$("#wl117").textContent,pop:!!document.querySelector("#modal.on"),tab:G.ui.tab,rings:document.querySelectorAll("#wo117 i").length};},x.id);
		const re=want[k]?new RegExp(want[k]):null;ok(g&&!g.none&&g.rings>=2&&(!re||re.test(g.d)),`GO ${x.id} → ${g?(g.none?"no wave":(g.pop?"popup ":"page "+g.tab+" ")+g.d.slice(0,110)+" · "+g.lab):"gone"}`);}
	await ev(async()=>{$("#modal").classList.remove("on");STK32.length=0;showTab("map");const X=all117().find(z=>z.id.startsWith("n13:💊"));go117(X.it[0].go);});await W(2000);await p.screenshot({path:'shots/v117/wave_flow.png'});
	const box=await ev(()=>{{const st=document.createElement("style");st.textContent="#rc112{display:none!important}";document.head.append(st);}/* v276: a story message can lie over it, and the next one follows the one taken away */const e=WV117&&WV117.el;if(!e)return null;const q=e.getBoundingClientRect();return {x:q.x+q.width/2,y:q.y+q.height/2};});if(box)await p.mouse.click(box.x,box.y);await p.waitForFunction(()=>!WV117,null,{timeout:2500}).catch(()=>{});
	r=await ev(()=>!WV117);ok(box&&r,"a click on the lit thing ends the waves");
	await ev(()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;showTab("map");});
	/* 4. ✕ → the desk, the ＋ count, BACK TO THE ROW, DISCARD, a new item brings it back */
	r=await ev(()=>{NC64.k="";renderAlerts();const id="loy117";const xb=document.querySelector(`#need64 [data-x117="${id}"]`);if(!xb)toDesk117(id);else xb.click();NC64.k="";renderAlerts();return {inRow:(NC64.k="",needs64()).some(x=>x.id==="loy117"),desk:!!G.v117.desk["n:loy117"],plus:+(($("#plusN47")||{}).textContent||0)};});
	ok(!r.inRow&&r.desk&&r.plus>=1,`✕ puts it on the desk: out of the row, ＋ counts ${r.plus}`);
	await ev(()=>$("#plus47").click());await W(600);
	r=await ev(()=>({t:($("#modal.on .pop")||{innerText:""}).innerText,f:document.querySelectorAll("#modal.on .fd117").length,fit:(()=>{const P=$("#modal.on .pop").getBoundingClientRect();return P.bottom<=innerHeight+1&&P.top>=-1;})()}));
	ok(/CONSIGLIERE'S DESK/.test(r.t)&&r.f>=1&&/losing faith/.test(r.t)&&r.fit,`the desk opens: ${r.f} folder(s), the loyalty one named, it fits`);await p.screenshot({path:'shots/v117/desk.png'});
	r=await ev(async()=>{document.querySelector('#modal [data-bk117="n:loy117"]').click();await new Promise(r=>setTimeout(r,300));NC64.k="";renderAlerts();return {desk:!!G.v117.desk["n:loy117"],row:(NC64.k="",needs64()).some(x=>x.id==="loy117")};});
	ok(!r.desk&&r.row,"↩ BACK TO THE ROW puts it back");
	r=await ev(async()=>{toDesk117("loy117");$("#plus47").click();await new Promise(r=>setTimeout(r,400));document.querySelector('#modal [data-ds117="n:loy117"]').click();await new Promise(r=>setTimeout(r,300));NC64.k="";renderAlerts();
		const a={row:(NC64.k="",needs64()).some(x=>x.id==="loy117"),gone:!!G.v117.gone.loy117};G.recruits[M117[5]]={...(G.recruits[M117[5]]||{}),loy:12,day:G.t-60};NC64.k="";renderAlerts();a.back=needs64().some(x=>x.id==="loy117");return a;});
	ok(!r.row&&r.gone&&r.back,"🗑 DISCARD keeps it away until a new name comes up");
	/* 5. settled on the desk: the stamp */
	r=await ev(async()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;NC64.k="";renderAlerts();toDesk117("prom117");delete G.v50.amb[M117[2]];G.t+=1;dayTick(Math.floor(G.t));m.classList.remove("on");m.innerHTML="";STK32.length=0;$("#plus47").click();await new Promise(r=>setTimeout(r,400));
		return {stamp:(document.querySelector("#modal .fd117 .stp117")||{}).textContent||"",left:!!G.v117.desk["n:prom117"]};});
	ok(/KEPT|DONE|SETTLED|PROMOTED|PAID/i.test(r.stamp),"a matter settled while on the desk gets its stamp: "+r.stamp);await p.screenshot({path:'shots/v117/stamp.png'});
	/* 6. the pause: a threat two days out stops the clock and opens its card; LATER sends it to the desk and the clock runs again */
	r=await ev(async()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";STK32.length=0;const t=G.threats.find(z=>z.id==="t9");t.strike=G.t+3;delete G.v117.pz["thr:t9"];G.playing=true;
		G.t+=1;dayTick(Math.floor(G.t));await new Promise(r=>setTimeout(r,500));for(let i=0;i<4&&!document.querySelector("#modal.on .pz117,#modal.on .pz117p");i++){const c=[...document.querySelectorAll("#modal.on button")].find(b=>/^Close$|^OK$|Later/i.test(b.textContent.trim()));if(!c)break;c.click();await new Promise(r=>setTimeout(r,700));}
		return {playing:G.playing,t:($("#modal.on .pop")||{innerText:""}).innerText.slice(0,200),btn:[...document.querySelectorAll("#modal.on button")].map(b=>b.textContent.trim()).join(" | ")};});
	ok(!r.playing&&/CANNOT WAIT|CLOCK STOPPED/i.test(r.t),"a threat two days out stops the clock and opens: "+r.t.split("\n").slice(0,3).join(" / "));await p.screenshot({path:'shots/v117/pause.png'});
	r=await ev(async()=>{const c=[...document.querySelectorAll("#modal.on button")].find(b=>/LATER|to the desk/i.test(b.textContent));const k=Object.keys(G.v117.desk).length;c.click();await new Promise(r=>setTimeout(r,900));
		for(let i=0;i<4&&document.querySelector("#modal.on .pz117,#modal.on .pz117p");i++){const d=[...document.querySelectorAll("#modal.on button")].find(b=>/LATER|to the desk/i.test(b.textContent));if(!d)break;d.click();await new Promise(r=>setTimeout(r,900));}
		return {playing:G.playing,desk:Object.keys(G.v117.desk).length>k};});
	ok(r.playing&&r.desk,"LATER: on the desk and the clock runs again");await ev(()=>{pause();});
	/* 7. reports: the class, the popup's GO / Discard / Close to the desk */
	r=await ev(()=>({a:rcls117({title:"The Crips is coming for Casa"},["mk86"]),b:rcls117({title:"Payroll paid"},["payrollDaily"]),c:rcls117({title:"A wiretap",imp:1},[])}));ok(r.a==="p"&&r.b==="n"&&r.c==="i","reports: a gang coming pauses, payroll can wait, an important one stays important");
	r=await ev(async()=>{alert({ic:"🚔",title:"A test report",lines:["One line"],imp:1});const a=G.alerts[G.alerts.length-1];openAlert(a.id);await new Promise(r=>setTimeout(r,300));const B=[...document.querySelectorAll("#modal.on button")].map(b=>b.textContent.trim());
		[...document.querySelectorAll("#modal.on button")].find(b=>/to the desk/i.test(b.textContent)).click();await new Promise(r=>setTimeout(r,300));return {B,desk:!!G.v117.desk["r:"+a.id],gone:!G.alerts.some(z=>z.id===a.id)};});
	ok(r.B.some(t=>/^GO/.test(t))&&r.B.some(t=>/Discard/.test(t))&&r.desk&&r.gone,"a report has GO, Discard and Close · to the desk; closed, it waits on the desk");
	/* 8. the new alerts */
	r=await ev(()=>{const out={};const n=M117[4];G.v117.cs[n]="hospital";G.crewState[n]={st:"idle",until:0};const a0=G.alerts.length;backDaily117();out.back=G.alerts.slice(a0).map(a=>a.title).join(";");
		const raw=lc56Project;let one=null;lc56Project=function(p,k){if(!one){one=p+":"+k;}return p+":"+k===one?{done:1}:raw.apply(this,arguments);};G.v117.rs=[];const a1=G.alerts.length;rsDaily117();lc56Project=raw;out.rs=G.alerts.slice(a1).map(a=>a.title).join(";");
		const d=G.own[0].dist;G.v117.turf[d]="nobody";const a2=G.alerts.length;turfWeekly117();out.turf=G.alerts.slice(a2).map(a=>a.title).join(";");
		G.heat=G.heat||{};G.heat[d]=82;const o=G.own.find(x=>x.k==="trap");const raw2=cap29;cap29=function(z){const c=raw2.apply(this,arguments);return z===o?Object.assign({},c,{space:50,used:48}):c;};NC64.k="";const L=all117().map(x=>x.id);cap29=raw2;
		out.full=L.includes("full117");out.heat=L.includes("heat117");return out;});
	ok(/back from hospital/.test(r.back),"report: "+r.back);ok(/Research done/.test(r.rs),"report: "+r.rs);ok(/took/.test(r.turf)||r.turf==="","turf report: "+(r.turf||"(Bone 17 holds the district)"));ok(r.full&&r.heat,"needs: a building almost full, heat in a district");
	/* 9. candles, words, the TUTOR */
	r=await ev(()=>{NC64.k="";renderAlerts();return {c:document.querySelectorAll("#need64 .cd117").length,w:[...document.querySelectorAll("#need64 .nw102")].map(e=>e.textContent),tut:!!TUTOR["main|The desk"]&&!!TUTOR["main|Needs you"]};});
	ok(r.c>=1&&r.w.every(t=>t&&t.length<16)&&r.tut,`candles on the deadlines (${r.c}), a short word on every square, the tutorials`);await p.screenshot({path:'shots/v117/row.png',clip:{x:0,y:0,width:1500,height:130}});
	ok(await ev(()=>!/NaN/.test($("#info47").textContent)),"no NaN in the top bar");
	/* 10. the map window: the row, the hover and the desk through commands */
	const [mw]=await Promise.all([ctx.waitForEvent('page'),ev(()=>openMapWindow())]);const merr=[];mw.on('pageerror',e=>merr.push(e.message));await mw.waitForFunction(()=>typeof G!=='undefined'&&G,null,{timeout:30000});await mw.waitForTimeout(2500);
	r=await mw.evaluate(async()=>{const s=document.querySelector("#need64 .nd64");if(!s)return {n:0};s.dispatchEvent(new MouseEvent("mouseover",{bubbles:true}));await new Promise(r=>setTimeout(r,500));return {n:document.querySelectorAll("#need64 .nd64").length,h:!!($("#hc117")&&$("#hc117").offsetWidth)};});
	ok(r.n>=1&&r.h,"the map window: the row and the hover card");ok(!merr.length,"the map window: no page errors "+merr.slice(0,2).join(" | "));await mw.close();
	/* 11. the old save */
	await ev(async()=>{const m=$("#modal");m.classList.remove("on");if(typeof SQ31!=="undefined")await SQ31;const g=JSON.parse(JSON.stringify(G));delete g.v117;localStorage.setItem(SAVE_KEY,JSON.stringify(g));});
	await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&G.v117,null,{timeout:30000}).catch(()=>{});await W(2000);
	r=await ev(()=>({v:!!(G.v117&&G.v117.desk),n:(NC64.k="",all117().length)}));ok(r.v&&r.n>=1,"the old save loads with the desk and its needs");
	ok(!errs.length,"no page errors "+errs.slice(0,3).join(" | "));
	console.log(bad?bad+" FAILED":"ALL PASSED");await b.close();process.exit(bad?1:0);})();
