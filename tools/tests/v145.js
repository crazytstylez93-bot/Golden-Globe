// v145 (Session 85): the painting message only on a painted city, the farm places are real cities.
// 1. every build place with room for a plantation carries the name and the point of a real city; the ids, the room and the count of places
//    and cities are what they were. 2. the Farm Atlas builds each place in its own country (the Petén: TBA; Albania: at Bari).
//    Since v146 (Session 86) the 25 are full cities, the Atlas regions without a city got one (Acapulco, Ciudad Victoria, Guatemala City, Tirana;
//    the Madonie at Palermo) and nothing is TBA: the tables below say so.
// 3. a painting that does not load is told only on its own painted city — never on the world, a continent, a country or a state — in both
//    windows (golden rule 13). 4. a save from before loads by itself.   Run: node v145.js   (H=1294)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
// id → [the city, the country the map must find it in, lon, lat] (tools/world_plan.py; Homestead, Avellino and Al Ain are the real towns next to a city that already stands)
const REAL={mx_sinaloa:["Culiacán","Mexico",-107.39,24.8],mx_michoacan:["Morelia","Mexico",-101.19,19.7],fl_glades:["Homestead","United States of America",-80.48,25.47],
	cu_country:["Pinar del Río","Cuba",-83.7,22.42],dr_hills:["Santiago de los Caballeros","Dominican Rep.",-70.7,19.45],jm_blue:["Kingston","Jamaica",-76.79,17.97],
	co_cloud:["Pereira","Colombia",-75.69,4.81],br_manaus:["Manaus","Brazil",-60.02,-3.12],pe_andes:["Cusco","Peru",-71.97,-13.53],bo_chapare:["Cochabamba","Bolivia",-66.16,-17.39],
	py_pjc:["Pedro Juan Caballero","Paraguay",-55.73,-22.55],it_calabria:["Reggio Calabria","Italy",15.65,38.11],it_liguria:["Genoa","Italy",8.93,44.41],it_amiata:["Florence","Italy",11.26,43.77],
	it_abruzzo:["Pescara","Italy",14.21,42.46],it_apulia:["Bari","Italy",16.87,41.12],it_campania:["Avellino","Italy",14.79,40.91],my_cameron:["Ipoh","Malaysia",101.08,4.6],
	ph_luzon:["Manila","Philippines",120.98,14.6],ph_mindanao:["Davao","Philippines",125.46,7.19],mm_shan:["Taunggyi","Myanmar",97.04,20.79],ae_dubai:["Al Ain","United Arab Emirates",55.74,24.21],
	gw_bissau:["Bissau","Guinea-Bissau",-15.6,11.86],au_qld:["Cairns","Australia",145.77,-16.92],pg_high:["Mount Hagen","Papua New Guinea",144.23,-5.86]};
const CITIES=["Vancouver","Bogotá","Tangier","Fresno","Acapulco","Ciudad Victoria","Guatemala City","Tirana","Palermo"];// the cities that had room for a plantation before, and the five of v146
// the Farm Atlas: place → where it is built
const ATLAS={col:"Pereira",bol:"Cochabamba",per:"Cusco",ama:"Manaus",par:"Pedro Juan Caballero",sin:"Culiacán",mich:"Morelia",gue:"Acapulco",tam:"Ciudad Victoria",gua:"Guatemala City",dom:"Santiago de los Caballeros",
	jam:"Kingston",cal:"Reggio Calabria",sic:"Palermo",cam:"Avellino",alb:"Tirana",mor:"Tangier",mya:"Taunggyi",phi:"Davao",mal:"Ipoh",flo:"Homestead",uae:"Al Ain"};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
p.on('console',m=>{if(m.type()==='warning'&&/v145/.test(m.text()))errs.push(m.text());});
const URL='file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof WAS145!=='undefined');await p.waitForTimeout(600);
await p.evaluate(()=>{G=newState("GG-t145");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});

console.log("1. the farm places are real cities");
r=await p.evaluate(([REAL,CITIES])=>{const P=allPlaces23(),o={n:P.length,cities:cities90().size};const farm=P.filter(x=>((slotsFor(x)||{}).farm||0)>0);o.farm=farm.length;
	const names=Object.values(REAL).map(x=>x[0]).concat(CITIES);o.notReal=farm.filter(x=>!names.includes(x.n)).map(x=>x.n);
	o.old=P.filter(x=>Object.values(WAS145).some(w=>w[1]===x.n)).map(x=>x.n);o.was=Object.keys(WAS145).length;
	o.wrong=Object.keys(REAL).filter(id=>{const R=REAL[id],q=findPlace(id),u=unit28(id),k=place90(id);
		return !q||q.n!==R[0]||u.ctry!==R[1]||Math.abs(q.lon-R[2])>.01||Math.abs(q.lat-R[3])>.01||!k||k.kind==="region"/* v146: a city */||(id!=="py_pjc"&&(!WAS145[id]||WAS145[id][0]!==R[0]));});
	o.room=Object.keys(REAL).filter(id=>((slotsFor(findPlace(id))||{}).farm||0)!==(id==="py_pjc"?1:2));
	const c={};P.forEach(x=>c[x.n]=(c[x.n]||0)+1);o.dup=Object.keys(c).filter(k=>c[k]>1);o.asCity=Object.values(REAL).map(x=>x[0]).filter(n=>cities90().has(n));
	o.foc=["mx_sinaloa","cu_country","it_calabria"].map(id=>focus119(id).m).join();return o;},[REAL,CITIES]);
T(r.farm===34&&!r.notReal.length&&!r.old.length&&r.was===24,"34 places have room for a plantation and every one is a real city; no landscape name is left ("+r.notReal.concat(r.old).join(", ")+")");
T(!r.wrong.length,"each of the 25 stands under its old id on the real point of its city, in the right country ("+r.wrong.join(", ")+")");
T(!r.room.length&&r.n===100&&r.cities===94,"the room for plantations is what it was; 100 places and 94 cities since v146 ("+r.room.join(", ")+" · "+r.n+" · "+r.cities+")");
T(!r.dup.length&&r.asCity.length===25&&r.foc==="farm,farm,sea","no name stands twice, all 25 are cities of the game since v146, and the focus is still read by id ("+r.foc+" · "+r.asCity.length+")");

console.log("2. the Farm Atlas");
r=await p.evaluate(ATLAS=>{const o={got:{},bad:[]};manage("ops","Farms");W25.atlas.forEach(A=>{G.ui.fb29=A.id;const d=document.createElement("div");d.innerHTML=farmBuild29();const h=d.querySelector("h4.ph2"),t=d.querySelector("p.tba29");
		const at=h?h.textContent.split("built at ")[1]:t?"TBA":"?";o.got[A.id]=at;if(at.split(", ").pop()/* v148: a painted city is told as "District, City" */!==ATLAS[A.id])o.bad.push(A.id+": "+at);});G.ui.fb29=null;
	const d=document.createElement("div");d.innerHTML=farmBuild29();o.cards=d.querySelectorAll(".fab29").length;o.tba=[...d.querySelectorAll(".fab29.tba b")].map(x=>x.textContent).join();return o;},ATLAS);
T(r.cards===22&&!r.bad.length,"each of the 22 Atlas places is built at a real city of its own country; Albania at Tirana ("+r.bad.join(", ")+")");
T(r.tba==="","nothing is TBA since v146: the Petén is built at Guatemala City, not in Cuba ("+r.tba+")");

console.log("3. the painting message");
const fail=pg=>pg.evaluate(()=>{document.querySelector("#map image").dispatchEvent(new Event("error"));});
const shown=pg=>pg.evaluate(()=>{const n=document.querySelector("#nomap");return {on:getComputedStyle(n).display!=="none",t:n.textContent};});
const walk=pg=>pg.evaluate(()=>{const on=()=>getComputedStyle(document.querySelector("#nomap")).display!=="none";const o={bad:[],n:0};const see=k=>{o.n++;if(on())o.bad.push(k);};
	go23("world");see("world");["na","sa","eu","af","as","oc"].forEach(c=>{go23("cont:"+c);see("cont:"+c);});
	const cs=[...new Set(allPlaces23().filter(x=>x.lon!=null).map(x=>unit28(x.id).ctry))];o.ctry=cs.length;cs.forEach(c=>{go23("ctry:"+c);see("ctry:"+c);});
	GEO21.countries.forEach(c=>{if(cs.includes(c.n))return;go23("ctry:"+c.n);see("ctry:"+c.n);});o.all=GEO21.countries.length;
	allPlaces23().filter(x=>x.lon!=null&&!x.ca22&&unit28(x.id).ctry!==USA23).forEach(x=>{const u=unit28(x.id);go23("prov:"+u.ctry+"|"+u.prov);see("prov:"+x.n);});
	GEO21.states.forEach(s=>{go23("state:"+s.n);see("state:"+s.n);});o.lv=G.ui.level;return o;});
r=await shown(p);T(!r.on,"with the paintings in place nothing is told");
await fail(p);r=await walk(p);
T(!r.bad.length&&r.n>250,"Los Angeles' painting does not load: nothing is told on the world, the 6 continents, the "+r.all+" countries, the provinces and the states ("+r.n+" maps; "+r.bad.slice(0,5).join(", ")+")");
await p.evaluate(()=>go23("ctry:Mexico"));const mx=await shown(p);await p.evaluate(()=>go23("ctry:Cuba"));const cu=await shown(p);r={mx,cu};
T(!mx.on&&!cu.on,"Mexico and Cuba show no message");
await p.evaluate(()=>go23("city"));r=await shown(p);
T(r.on&&/Los Angeles/.test(r.t)&&/images\/maps\/los_angeles\.webp/.test(r.t),"on Los Angeles itself it is told, with the file's name");
await p.evaluate(()=>go23("sd:sd_down"));await p.waitForTimeout(500);r=await shown(p);r.lv=await p.evaluate(()=>G.ui.level+" "+pcCur120());
T(!r.on&&/^sd San Diego/.test(r.lv),"on San Diego, whose painting did load, nothing is told");
await p.evaluate(()=>{document.querySelector("#map2 image").dispatchEvent(new Event("error"));});r=await shown(p);
T(r.on&&/San Diego/.test(r.t)&&/images\/maps\/san_diego\.webp/.test(r.t)&&!/los_angeles/.test(r.t),"San Diego's own painting does not load: told there, with San Diego's file");
await p.evaluate(()=>go23("sd:"+PC120["Fresno"].first));await p.waitForTimeout(500);const fr=await shown(p);await p.evaluate(()=>go23("state:California"));r={fr,ca:await shown(p)};
T(!r.fr.on&&!r.ca.on,"Fresno, painted and loaded, and the state of California show nothing");
// the map window (golden rule 13)
const [w]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);const e2=[];w.on('pageerror',e=>e2.push(e.message));
await w.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof WAS145!=='undefined');await w.setViewportSize({width:2560,height:H});await w.waitForTimeout(1500);
r=await shown(w);const w0=r.on;await fail(w);r=await walk(w);r.w0=w0;
T(!w0&&!r.bad.length&&r.n>250,"the map window: the same "+r.n+" maps show nothing ("+r.bad.slice(0,5).join(", ")+")");
await w.evaluate(()=>go23("city"));r=await shown(w);await w.evaluate(()=>go23("ctry:Cuba"));r.cu=await shown(w);
T(r.on&&/los_angeles\.webp/.test(r.t)&&!r.cu.on&&!e2.length,"the map window: told on Los Angeles, gone again on Cuba "+e2.slice(0,2).join(" | "));
await w.close();

console.log("4. a save from before");
r=await p.evaluate(()=>{const o={};try{const g=JSON.parse(JSON.stringify(G));g.own.push({id:"own_t145",spec:"farmS",k:"farm",grp:"catt",dist:"mx_sinaloa",x:0,y:0,ic:"🌾",pw:3,name:"Small hidden plantation — Sierra of Sinaloa",day:1,cost:1300000,ready:0});
	g.own.push({id:"own_t145b",spec:"farmM",k:"farm",grp:"catt",dist:"it_campania",x:0,y:0,ic:"🌾",pw:3,name:"Medium hidden plantation — Irpinia hills",day:1,cost:1,ready:0});
	G=upgrade(g);o.a=G.own.find(x=>x.id==="own_t145").name;o.b=G.own.find(x=>x.id==="own_t145b").name;o.la=G.own.filter(x=>GEO.dist[x.dist]).map(x=>x.name).join("|");
	o.own=atlasOwn29(W25.atlas.find(A=>A.id==="sin"))&&atlasOwn29(W25.atlas.find(A=>A.id==="cam"));
	manage("ops","Farms");o.page=document.querySelector("#v-ops").textContent.includes("Culiacán");o.oldTxt=/Sierra of Sinaloa|Irpinia hills/.test(document.querySelector("#v-ops").textContent);
	G.t=Math.floor(G.t)+1;dayTick(Math.floor(G.t));o.day=1;}catch(e){o.e=e.message;}return o;});
T(!r.e&&/— Culiacán$/.test(r.a)&&/— Avellino$/.test(r.b)&&r.own,"a save from before loads by itself: a plantation bought in the Sierra of Sinaloa is now the plantation in Culiacán, and the Atlas still counts it");
T(!r.e&&r.page&&!r.oldTxt&&r.day&&!/Culiacán|Avellino/.test(r.la),"the Farms page names the city, no old name is left, the Los Angeles buildings keep their names and a day passes");
console.log(`\nv145: ${ok} passed, ${bad} failed`+(errs.length?" · page errors: "+errs.slice(0,3).join(" | "):""));
await b.close();process.exit(bad||errs.length?1:0);})();
