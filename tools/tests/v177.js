// v177 (Session 106): Bone 17 worldwide — a chapter in the painted cities abroad.
// 1. before La Cattedrale stands in a painted city abroad, Bone 17 builds nothing there and the refusal names what is missing; a city without districts stays La Cattedrale's; home is unchanged.
// 2. one La Cattedrale building opens the chapter: a safe house, a trap house and a front are bought (grp b17); the player hears it once.
// 3. the chapter counts: Bone 17's control share in the district, the v176 colouring abroad, the city's conquest step, its crown.
// 4. a chapter's corner sells from our buildings' stock on its continent, never from the LA stash; a home corner still sells from the LA stash.
// 5. the world goes on: 40 days with a chapter (rivals, heat, police) without an error; the building's file opens.
// 6. an old save loads; the map window knows the rule; no errors on any tab.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log("✔ "+m);}else{bad++;console.log("✘ "+m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:+(process.env.H||1440)}});const p=await ctx.newPage();const errs=[];
const hook=pg=>pg.on('pageerror',e=>errs.push(e.message));hook(p);
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
let r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();$("#modal").classList.remove("on");pause();save=function(){};contState=()=>({open:1});G.dirty+=9e7;G.cash+=9e7;
	window.cl177=()=>{const m=$("#modal");m.classList.remove("on");m.innerHTML="";try{STK32.length=0;}catch(e){}};
	window.AL177=[];const _a=alert;alert=function(o){AL177.push(o);return _a.apply(this,arguments);};
	const TR=tree176(),C=TR.find(c=>!c.open&&c.ctry!==USA23&&PC120[c.n]&&PC120[c.n].ctry),O=TR.find(c=>c.open&&c.ctry!==USA23),H=TR.find(c=>!c.open&&PC120[c.n]&&!PC120[c.n].ctry);
	window.C177=C;const BS=SPECS.filter(S=>S.grp==="b17"),o={city:C.n,st:G.v177===undefined};
	o.no=[...new Set(C.units.flatMap(u=>BS.map(S=>specFits(S,findPlace(u))).map(x=>x[0]+"|"+x[1])))];
	o.open=O?[...new Set(O.units.flatMap(u=>BS.map(S=>{const x=specFits(S,findPlace(u));return x[0]+"|"+x[1];})))]:null;o.openN=O&&O.n;
	o.home=H?!H.units.some(u=>BS.some(S=>/chapter|no districts/.test(specFits(S,findPlace(u))[1]))):null;o.homeN=H&&H.n;o.la=BS.some(S=>specFits(S,findPlace("sla"))[0]);return o;});
const CITY=r.city;
T(r.st,"1 no v177 state at the start (lazy)");
T(r.no.length===1&&r.no[0]==="0|Bone 17 has no chapter in "+CITY+" yet — La Cattedrale must hold a building there first","1 "+CITY+": no Bone 17 building fits before La Cattedrale stands there, and the refusal names the need — "+r.no.slice(0,2).join(" / "));
T(r.open&&r.open.every(x=>x[0]==="0")&&r.open.some(x=>/no districts/.test(x)),"1 a city abroad without districts ("+r.openN+") stays La Cattedrale's alone");
T(r.home===true&&r.la===true,"1 at home nothing changed: Bone 17 builds in South LA, and "+r.homeN+" asks for no chapter");
r=await p.evaluate(()=>{const C=C177,CS=SPECS.filter(S=>S.grp==="catt"),BS=SPECS.filter(S=>S.grp==="b17"),o={};let zc,Sc;for(const u of C.units){Sc=CS.find(S=>specFits(S,findPlace(u))[0]);if(Sc){zc=u;break;}}
	const n0=G.own.length;buyBuilding(Sc.id,zc);cl177();G.own.slice(n0).forEach(x=>x.ready=0);o.chap=chap177(C.n);
	o.each=C.units.filter(u=>BS.some(S=>specFits(S,findPlace(u))[0])).length;o.units=C.units.length;
	o.b={};["safe","trap","front"].forEach(k=>{const S=BS.find(S=>S.k===k&&C.units.some(u=>specFits(S,findPlace(u))[0]));if(!S)return;const u=C.units.find(u=>specFits(S,findPlace(u))[0]),n=G.own.length;buyBuilding(S.id,u);cl177();const O=G.own[n];if(O){O.ready=0;o.b[k]=O.grp+"@"+O.dist;}});
	AL177.length=0;G.t+=1;dayTick(Math.floor(G.t));o.al=AL177.filter(a=>/chapter in/.test(a.title||"")).map(a=>a.title);o.st=(G.v177||{ch:{}}).ch[C.n]!=null;
	AL177.length=0;G.t+=1;dayTick(Math.floor(G.t));o.al2=AL177.filter(a=>/chapter in/.test(a.title||"")).length;return o;});
T(r.chap,"2 one La Cattedrale building opens the chapter");
T(r.each===r.units,"2 a Bone 17 building fits in every district of the city ("+r.each+" of "+r.units+")");
T(["safe","trap","front"].every(k=>/^b17@/.test(r.b[k]||"")),"2 a safe house, a trap house and a front of Bone 17 are bought: "+JSON.stringify(r.b));
T(r.al.length===1&&r.st&&r.al2===0,"2 the player hears of the chapter once: "+r.al.join(" | "));
r=await p.evaluate(()=>{const C=C177,o={},trap=G.own.find(x=>x.k==="trap"&&C.units.includes(x.dist));window.TR177=trap;
	o.pct=(control(trap.dist).find(x=>x.f==="bone17")||{}).pct||0;const M=calc176("b17"),u=((M.get(C.n)||{}).u||[]).find(x=>x.id===trap.dist);o.keys=[...M.keys()].slice(0,3);o.ov=u?u.v:null;
	o.s3=step123(C.n);o.cit=cities43c().includes(C.n);v130Fix().mig=1;G.crew.push("Chap Boss");G.recruits["Chap Boss"]={loy:80,src:"street"};G.v43c.crown[C.n]="Chap Boss";o.cr=crown43c(C.n);o.s4=step123(C.n);
	const Q=(typeof CQ29!=="undefined"?CQ29:[]).find(q=>q.c===C.n);o.cq=Q?JSON.stringify(cqSteps26(Q).find(s=>/house of your own/.test(s[1]))):"";return o;});
T(r.pct>0,"3 Bone 17 holds a share of the district: "+r.pct.toFixed(1)+"%");
T(r.ov>0,"3 the Bone 17 colouring (v176) reads the chapter abroad: "+(r.ov==null?"no unit "+r.keys:(+r.ov).toFixed(3)));
T(r.s3===3&&r.cit&&(r.cr?r.s4===4:true),"3 the city's conquest: step "+r.s3+" with the houses, crown "+(r.cr||"(the test's name is not ranked)")+" → step "+r.s4);
T(/Bone 17 may open its chapter/.test(r.cq)&&/true/.test(r.cq),"3 the step “A house of your own” is done and says what follows");
r=await p.evaluate(()=>{const C=C177,o={},trap=TR177,k=cont177(trap.dist);o.k=k;o.kLA=cont177("sla");
	const N=[0,1,2,3,4,5,6,7,8,9,10,11].map(j=>"Chap Man"+j);N.forEach(x=>{G.crew.push(x);G.recruits[x]={loy:70,src:"street"};});
	startLine(trap.id,"coke",0,0,N.slice(0,5));cl177();adopt24();const cr=G.sc24.crews.find(c=>c.dist===trap.dist);o.crew=!!cr;
	const arr=G.sc24.crews,st=G.stash;G.stash.coke=60;stockOf(k).coke=0;supply25();o.dry=cr.got25;o.why=cr.why||"";o.la0=G.stash.coke;o.same=G.stash===st&&G.sc24.crews===arr&&arr.includes(cr);
	o.dryTxt=dry177([cr]);
	stockOf(k).coke=50;supply25();o.got=cr.got25;o.left=stockOf(k).coke;o.la1=G.stash.coke;
	crewWeek24(Math.floor(G.t));o.m=((G.v176||{}).m||{})["d:"+trap.dist];o.la2=G.stash.coke;o.left2=stockOf(k).coke;
	const ht=G.own.find(x=>x.k==="trap"&&x.dist==="sla")||(()=>{const S=SPECS.find(S=>S.k==="trap"&&specFits(S,findPlace("sla"))[0]);const n=G.own.length;buyBuilding(S.id,"sla");cl177();G.own[n].ready=0;return G.own[n];})();
	startLine(ht.id,"coke",0,0,N.slice(5,10));cl177();adopt24();const hc=G.sc24.crews.find(c=>c.dist==="sla"&&c.trap===ht.id)||G.sc24.crews.find(c=>c.dist==="sla");o.hc=!!hc;
	G.stash.coke=60;const s0=stockOf(k).coke;supply25();o.hgot=hc?hc.got25:0;o.hla=G.stash.coke;o.hst=stockOf(k).coke-s0+cr.got25;return o;});
T(r.k&&r.kLA===""&&r.crew,"4 a corner crew stands on the chapter's trap house (continent "+r.k+")");
T(r.dry===0&&r.la0===60&&/no product in our buildings in /.test(r.why)&&r.same,"4 with a full LA stash and nothing on the continent the corner is dry, the LA stash is untouched, and the reason says where: "+r.why.split(" · ").find(x=>/no product/.test(x)));
T(/our buildings in /.test(r.dryTxt)&&!/The Plug/.test(r.dryTxt),"4 the alert for a dry corner abroad names our buildings there, not The Plug");
T(r.got>0&&Math.abs(50-r.left-r.got)<.01&&r.la1===60,"4 with 50 kg on the continent the corner takes "+(+r.got).toFixed(2)+" kg from there ("+(+r.left).toFixed(2)+" left) and none from LA");
T(r.m&&r.m.coke>0,"4 the week's sale is counted for the district (v176): "+JSON.stringify(r.m));
T(r.hc&&r.hgot>0&&r.hla<60&&Math.abs(r.hst)<.01,"4 a home corner still takes from the LA stash ("+(+r.hgot).toFixed(2)+" kg) and nothing from the continent");
r=await p.evaluate(()=>{const o={e:[]};stockOf(cont177(TR177.dist)).coke=500;G.stash.coke=500;for(let i=0;i<40;i++){G.t+=1;try{dayTick(Math.floor(G.t));}catch(e){o.e.push(e.message);break;}cl177();}
	o.heat=G.heat&&G.heat[TR177.dist]!=null?G.heat[TR177.dist]:(G.heat||{})[(unit28(TR177.dist)||{}).city];o.own=G.own.filter(x=>C177.units.includes(x.dist)).length;
	try{bf39b(TR177.id);o.file=$("#modal").classList.contains("on")&&/📍/.test($("#modal").textContent);}catch(e){o.e.push("file "+e.message);}cl177();return o;});
T(r.e.length===0&&errs.length===0,"5 forty days with a chapter abroad run without an error"+(r.e.length?" — "+r.e[0]:"")+(errs.length?" — "+errs[0]:""));
T(r.file,"5 the chapter's trap house has its file, with 📍");
r=await p.evaluate(()=>{const S=JSON.parse(JSON.stringify(G));delete S.v177;try{const U=upgrade(S)||S;return {ok:1,v:U.v177===undefined};}catch(e){return {ok:0,e:String(e)};}});
T(r.ok===1&&r.v,"6 a save from before v177 upgrades by itself");
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);hook(mw);await mw.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof no177==='function');await mw.waitForTimeout(800);
r=await mw.evaluate(()=>{contState=()=>({open:1});const C=tree176().find(c=>!c.open&&c.ctry!==USA23&&PC120[c.n]&&PC120[c.n].ctry),S=SPECS.find(S=>S.grp==="b17"&&S.k==="trap");return {mw:!!MAPWIN,fit:C.units.some(u=>specFits(S,findPlace(u))[0]),chap:chap177(C.n)};});
T(r.mw&&r.chap&&r.fit,"6 the map window knows the chapter and lets Bone 17 build there");
r=await p.evaluate(()=>{const o=[];for(const t of TABS.map(t=>t.id||t[0]||t)){try{showTab(t);}catch(e){o.push(t+": "+e.message);}}showTab("map");return o;});
T(r.length===0&&errs.length===0,"6 no errors on any tab"+(errs.length?" — "+errs.slice(0,3).join(" | "):"")+(r.length?" — "+r.join(" | "):""));
console.log(`\n${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
