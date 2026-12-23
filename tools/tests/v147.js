// v147 (Session 87): the farm towns' own outfits and the cartels that fit them.
// 1. every town with land for a plantation (34) names its cartels — from the game's own fourteen, the first one the cartel it had — and has its own
//    outfits: 144 in 33 towns (Fresno keeps the four it had), never more than ten, fewer than Los Angeles has. 2. they are organisations: 266 with a
//    tree each, the new ones last, eleven people a tree, all in their town. 3. golden rule 25 by structure: every member carries a street name (so no
//    name can equal a townsman's), no name stands twice, an outfit with the town's own book carries the town's sixteen surnames, the gender is read
//    right. 4. an outfit that answers to a cartel answers to one that fits its town. 5. the city page shows both rows on one view, a name opens the
//    outfit's page and ◀ BACK returns. 6. every outfit has a house to raid and a relation; a save loads by itself.
//    Run: node v147.js   (the old-game comparison: OLD=… SKIP=none NEWF=same147.json node same25.js)
const {chromium}=require('playwright');const path=require('path');
const H=+(process.env.H||1440);let ok=0,bad=0,r;const T=(c,m)=>{if(c){ok++;console.log("  ✔",m);}else{bad++;console.log("  ✘",m,"·",JSON.stringify(r).slice(0,900));}};
const TOWNS={"Culiacán":{"carts":["sinaloa","blo","cjng"],"outs":["Los Chapitos","La Mayiza","Los Ántrax","Los Ninis","Los Dámaso","Los Mazatlecos"]},"Morelia":{"carts":["cjng","sinaloa"],"outs":["La Nueva Familia Michoacana","Los Caballeros Templarios","Los Viagras","Cárteles Unidos","Los Blancos de Troya","Los Correa"]},"Acapulco":{"carts":["blo","cjng","sinaloa"],"outs":["Cártel Independiente de Acapulco","Los Rusos","La Barredora","Los Ardillos","Los Tlacos","Guerreros Unidos"]},"Ciudad Victoria":{"carts":["gulf","cjng"],"outs":["Zetas Vieja Escuela","Cártel del Noreste","Columna Armada Pedro J. Méndez","Grupo Bravo","Los Escorpiones"]},"Guatemala City":{"carts":["sinaloa","cjng","gulf"],"outs":["Los Mendoza","Los Lorenzana","Los Huistas","Solo Raperos","Little Psycho Criminal"]},"Homestead":{"carts":["gulf","sinaloa"],"outs":["Latin Syndicate","Imperial Gangsters","Krome Avenue Sureños"]},"Pinar del Río":{"carts":["gulf","sinaloa"],"outs":["Los Lancheros de La Coloma","Los de Puerto Esperanza","Los Vegueros"]},"Santiago de los Caballeros":{"carts":["sinaloa","cjng"],"outs":["Amor y Paz","Los 42","Los Dorados","Los Mercenarios","Los Metálicos"]},"Kingston":{"carts":["gulf","sinaloa"],"outs":["Shower Posse","Spanglers Posse","Clansman","One Order","Fatherless Crew"]},"Pereira":{"carts":["sinaloa","cjng","ndr"],"outs":["La Cordillera","Los Rastrojos","Los Flacos","Los Rebeldes"]},"Manaus":{"carts":["pcc","ndr"],"outs":["Família do Norte","Comando Vermelho do Amazonas","Cartel do Norte","Revolucionários do Amazonas"]},"Cusco":{"carts":["sinaloa","pcc"],"outs":["Clan Quispe Palomino","Los Mochileros de Pichari","Los Arrieros de La Convención"]},"Cochabamba":{"carts":["pcc","sinaloa"],"outs":["Clan Lima Lobo","Primer Cartel Uruguayo","Los Chapareños"]},"Pedro Juan Caballero":{"carts":["pcc","ndr"],"outs":["Clan Rotela","Clan Pavão","Clan Insfrán","Clan Rafaat"]},"Reggio Calabria":{"carts":["ndr","albanian"],"outs":["Cosca De Stefano","Cosca Condello","Cosca Libri","Cosca Tegano","Cosca Serraino","Cosca Labate"]},"Genoa":{"carts":["ndr","albanian","cosa"],"outs":["Locale di Genova","Locale di Lavagna","Cosca Raso-Gullace-Albanese","Clan Fiandaca"]},"Florence":{"carts":["camorra","triads","ndr"],"outs":["Clan Terracciano","Clan Zhang","Casalesi di Toscana"]},"Pescara":{"carts":["camorra","albanian"],"outs":["Clan Ciarelli","Clan Spinelli","Clan Di Rocco"]},"Bari":{"carts":["albanian","camorra","ndr"],"outs":["Clan Strisciuglio","Clan Capriati","Clan Parisi","Clan Mercante-Diomede","Clan Di Cosola","Clan Palermiti"]},"Avellino":{"carts":["camorra","ndr"],"outs":["Clan Cava","Clan Graziano","Nuovo Clan Partenio","Clan Genovese","Clan Pagnozzi"]},"Palermo":{"carts":["cosa","blackaxe","ndr"],"outs":["Mandamento di Porta Nuova","Mandamento di Brancaccio","Mandamento di Pagliarelli","Mandamento di San Lorenzo","Mandamento di Resuttana","Mandamento della Noce","Eiye di Ballarò"]},"Ipoh":{"carts":["triads","yakuza"],"outs":["Wah Kee","Sio Sam Ong","Ang Bin Hoay"]},"Manila":{"carts":["triads","sinaloa","yakuza"],"outs":["Sigue Sigue Sputnik","Sigue Sigue Commando","Bahala Na Gang","Batang City Jail","True Brown Style"]},"Davao":{"carts":["yakuza","triads"],"outs":["Kuratong Baleleng","OXO","Batang Mindanao"]},"Taunggyi":{"carts":["triads"],"outs":["Wa Army Brokers","Pa-O National Army","Shan State Army South","Kaungkha Militia"]},"Al Ain":{"carts":["bratva","camorra","ndr"],"outs":["Kinahan Cartel","Mocro Maffia","Buraimi Road Men"]},"Bissau":{"carts":["pcc","ndr","blackaxe"],"outs":["Rede Na Tchuto","Rede Seidi Bá","Os Homens dos Bijagós"]},"Cairns":{"carts":["ndr","triads","sinaloa"],"outs":["Rebels MC","Comanchero MC","Odin's Warriors MC","Black Uhlans MC"]},"Mount Hagen":{"carts":["ndr","triads"],"outs":["Bomai","585","Kaiwe Market Boys"]},"Tirana":{"carts":["albanian","ndr"],"outs":["Kompania Bello","Banda e Shullazit","Banda e Durrësit","Klani Çapja","Klani Çopja","Banda e Lazaratit"]},"Vancouver":{"carts":["triads","sinaloa"],"outs":["Red Scorpions","United Nations","Independent Soldiers","Wolfpack Alliance","Big Circle Boys"]},"Bogotá":{"carts":["sinaloa","cjng","ndr","albanian"],"outs":["Clan del Golfo","Tren de Aragua","Los Satanás","Los Sayayines","Los Boyacos","Los Pascuales"]},"Tangier":{"carts":["albanian","camorra"],"outs":["Réseau Bin Louidane","Réseau El Nene","Réseau Erramach"]},"Fresno":{"carts":["sinaloa","cjng"],"outs":[]}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss().catch(()=>{}));
p.on('console',m=>{if(m.type()==='warning'&&/v147|v121/.test(m.text()))errs.push(m.text());});
const boot=async()=>{await p.waitForFunction(()=>typeof G!=='undefined'&&G&&typeof V147!=='undefined'&&typeof reg118==='function');await p.waitForTimeout(600);};
await p.goto('file://'+path.resolve(__dirname,'../../GOLDEN_GLOBE.html'));await boot();
await p.evaluate(()=>{G=newState("GG-t147");start();const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");pause();});

console.log("1. every farm town has its cartels and its own outfits");
r=await p.evaluate(TOWNS=>{const o={bad:[],over:[],few:[]};const farm=allPlaces23().filter(x=>((slotsFor(x)||{}).farm||0)>0).map(x=>x.n);o.farm=farm.length;o.notIn=farm.filter(c=>!TOWNS[c]).concat(Object.keys(TOWNS).filter(c=>!farm.includes(c)));
	o.rows=OUT121.filter(O=>O.v===147).length;o.towns=new Set(OUT121.filter(O=>O.v===147).map(O=>O.city)).size;o.la=new Set(DISTRICTS.flatMap(d=>d.pw.map(x=>x[0]))).size;o.syn=Object.keys(FAC).filter(k=>FAC[k].kind==="syn").length;
	farm.forEach(c=>{const W=TOWNS[c]||{carts:[],outs:[]},L=carts147(c),q=(city90(c)||{}).q,own=OUT121.filter(O=>O.city===c),mine=OUT121.filter(O=>O.v===147&&O.city===c).map(O=>O.n);
		if(!q||L[0]!==q.syn||L.join()!==W.carts.join()||L.some(k=>!FAC[k]||FAC[k].kind!=="syn")||new Set(L).size!==L.length)o.bad.push(c+" "+L.join("/"));
		if(own.length>V147.max||own.length>=o.la)o.over.push(c+" "+own.length);if(own.length<3||mine.join("|")!==W.outs.join("|"))o.few.push(c+" "+own.length);});
	o.max=Math.max(...farm.map(c=>OUT121.filter(O=>O.city===c).length));o.names=OUT121.filter(O=>O.v===147).every(O=>OUT121.filter(x=>x.n===O.n).length===1&&!Object.keys(FAC).some(k=>k!==O.oid&&FAC[k].n===O.n));o.home=OUT121.filter(O=>O.v===147).every(O=>Array.isArray(O.home)&&(PC120[O.city]?O.home.every(d=>pcCity120(d)===O.city):!O.home.length)/* v148: a painted town's outfits have come home */&&O.x&&O.em&&O.t>=2&&O.t<=5);return o;},TOWNS);
T(r.farm===34&&!r.notIn.length&&r.syn===14,"34 towns have land for a plantation, and the table names each of them ("+r.notIn.join(", ")+")");
T(!r.bad.length,"each names its cartels from the game's own fourteen, no cartel twice, the first one the cartel it had ("+r.bad.slice(0,4).join(" ; ")+")");
T(r.rows===144&&r.towns===33&&!r.few.length,"144 outfits in 33 towns, each town with three or more of its own (Fresno keeps its four) ("+r.few.slice(0,4).join(" ; ")+")");
T(!r.over.length&&r.max<=10&&r.max<r.la,"no town has more than ten, and each has fewer than Los Angeles ("+r.max+" at most · Los Angeles "+r.la+")");
T(r.names&&r.home,"no outfit's name stands twice, each has an emblem, a line, a strength of 2–5 and no home district until its town is painted");

console.log("2. they are organisations with people");
r=await p.evaluate(()=>{const o={bad:[]};const K=[...orgs34().keys()],T=trees118b();o.orgs=K.length;o.trees=Object.keys(T.o).length;o.last=K.slice(-144).every(k=>/^x147_/.test(k))&&!K.slice(0,-144).some(k=>/^x147_/.test(k));o.before=K[K.length-145];
	let n=0;OUT121.filter(O=>O.v===147).forEach(O=>{const B=T.o[O.oid],C=city90(O.city);if(!B||B.ppl.length!==11||B.base!==11){o.bad.push(O.oid+" no tree");return;}
		B.ppl.forEach(P=>{n++;if(P.city!==O.city||!C.units.includes(P.dist)||P.ctry!==C.ctry||!(P.age>=14&&P.age<90))o.bad.push(O.oid+" "+P.n+" "+P.city+"/"+P.dist+"/"+P.ctry);});
		const g=orgs34().get(O.oid);if(!g||g.kind!=="gang"||g.cities.length!==1||g.cities[0][0]!==O.city||g.tier!==O.t)o.bad.push(O.oid+" org");});o.n=n;
	const R=reg118();o.reg=R.rows.filter(x=>x.src==="tree"&&/^x147_/.test(x.org||"")).length;o.tag=R.rows.filter(x=>x.src==="tree"&&/^x147_/.test(x.org||"")&&!x.tag).length;return o;});
T(r.orgs===266&&r.trees===266&&r.last&&r.before==="x121_spades","266 organisations and trees; the 144 new outfits stand last, after the Black Spades ("+r.orgs+" · "+r.before+")");
T(!r.bad.length&&r.n===1584,"each has a tree of eleven, all of them in its town, on the town's own ground, of the town's country ("+r.n+" people · "+r.bad.slice(0,3).join(" ; ")+")");
T(r.reg===1584&&!r.tag,"all 1,584 stand in the Registry with a job ("+r.reg+")");

console.log("3. golden rule 25 by structure");
r=await p.evaluate(()=>{const o={noNick:[],dup:[],sur:[],gen:[],clash:[]};const T=trees118b(),R=reg118(),seen=new Map();
	Object.keys(T.o).forEach(id=>T.o[id].ppl.forEach(P=>{if(!P.n)return;if(seen.has(P.n))o.dup.push(P.n+" "+id+"/"+seen.get(P.n));seen.set(P.n,id);}));
	const plain=new Set(R.rows.filter(x=>x.src!=="tree").map(x=>x.n));
	OUT121.filter(O=>O.v===147).forEach(O=>{const B=T.o[O.oid],Z=Z146.get(O.city);B.ppl.forEach(P=>{if(!/ “[^”]+” /.test(P.n))o.noNick.push(P.n);if(plain.has(P.n))o.clash.push(P.n);
		if(O.nk==="z"&&!Z.l.includes(P.n.split("” ")[1]))o.sur.push(P.n);if(gender53(P.n)!==P.g)o.gen.push(P.n+" "+P.g);const x=R.ix.get(P.n);if(!x||x.src!=="tree"||x.org!==O.oid||x.city!==O.city)o.clash.push("ix "+P.n);});});
	o.z=OUT121.filter(O=>O.v===147&&O.nk==="z").length;o.zBad=OUT121.filter(O=>O.v===147&&O.nk==="z"&&!Z146.has(O.city)).map(O=>O.n);o.fem=[...seen.keys()].filter(n=>/“(il|lo|El|Abu) /.test(n)&&T.o[seen.get(n)].ppl.find(P=>P.n===n).g==="f").length;
	o.old=["x121_logan","x121_spades","crips","sinaloa"].map(id=>T.o[id]?T.o[id].ppl.length:0).join();return o;});
T(!r.noNick.length&&!r.clash.length,"every member carries a street name, so none can bear a townsman's name; each stands in the Registry under its own outfit ("+r.noNick.concat(r.clash).slice(0,3).join(" ; ")+")");
T(!r.dup.length,"no name stands twice in all 266 trees ("+r.dup.slice(0,3).join(" ; ")+")");
T(!r.sur.length&&!r.zBad.length&&r.z>100,"an outfit with the town's own book ("+r.z+" of them) carries the town's sixteen surnames ("+r.sur.slice(0,3).concat(r.zBad).join(" ; ")+")");
T(!r.gen.length&&r.fem===0,"the gender of every member is read right, and a woman's street name is a woman's ("+r.gen.slice(0,3).join(" ; ")+" · "+r.fem+")");

console.log("4. the cartel an outfit answers to");
r=await p.evaluate(()=>{const o={bad:[]};let n=0;OUT121.filter(O=>O.v===147).forEach(O=>{const c=chain(O.oid);if(O.pat){n++;if(FAC[O.oid].patron!==O.pat||c[1]!==O.pat||!carts147(O.city).includes(O.pat))o.bad.push(O.n+" → "+O.pat);}else if(c.length!==1)o.bad.push(O.n+" has a patron");});
	o.n=n;o.syn=JSON.stringify(synCities118b()).includes("Culiacán");o.old=[chain("x121_logan").join(">"),chain("x121_spades").join(">")].join(" ");return o;});
T(!r.bad.length&&r.n>50,"an outfit that answers to a cartel ("+r.n+" of 144) answers to one that fits its town; the others are their own ("+r.bad.slice(0,3).join(" ; ")+")");
T(!r.syn&&r.old==="x121_logan>eme>sinaloa x121_spades","no cartel's own tree gained a town, and the older outfits answer to whom they did ("+r.old+")");

console.log("5. the city page");
r=await p.evaluate(TOWNS=>{const o={miss:[],wide:[],tall:[]};Object.keys(TOWNS).forEach(c=>{try{cityPop90(c);const m=document.querySelector("#modal.on .cy90"),t=m?m.textContent:"",W=TOWNS[c];
		if(!m||!(W.carts.length>1?/The cartels that fit here/:/The cartel behind them/).test(t)||W.carts.some(k=>!t.includes(FAC[k].n))||!OUT121.filter(O=>O.city===c&&!O.old).every(O=>t.includes(O.n))||!t.includes("Its own outfits · "+OUT121.filter(O=>O.city===c&&!O.old).length))o.miss.push(c);
		const L=m&&m.querySelector(".cl90");if(L&&L.scrollWidth>L.clientWidth+1)o.wide.push(c);const B=m&&m.getBoundingClientRect();if(B&&(B.bottom>innerHeight+1||[...m.querySelectorAll(".cr90")].some(e=>e.getBoundingClientRect().bottom>B.bottom+1)))o.tall.push(c);
		}catch(e){o.miss.push(c+": "+e.message);}document.querySelector("#modal").classList.remove("on");STK32.length=0;});
	cityPop90("Naples");const t=document.querySelector("#modal.on .cy90").textContent;o.plain=/The cartel behind them/.test(t)&&!/Its own outfits/.test(t)&&!/cartels that fit/.test(t);document.querySelector("#modal").classList.remove("on");STK32.length=0;return o;},TOWNS);
T(!r.miss.length,"all 34 pages name every cartel that fits and every outfit of the town ("+r.miss.slice(0,4).join(", ")+")");
T(!r.wide.length&&!r.tall.length,"both rows stay inside the page at "+H+" (too wide: "+r.wide.slice(0,3).join(", ")+" · too tall: "+r.tall.slice(0,3).join(", ")+")");
T(r.plain,"a city that is no farm town keeps its one row (Naples: the cartel behind them)");
await p.evaluate(()=>cityPop90("Kingston"));await p.waitForTimeout(300);
await p.click('#modal.on .cy90 .ch34[data-o34="x147_shower"]');await p.waitForTimeout(600);
r=await p.evaluate(()=>{const t=document.querySelector("#modal.on")?document.querySelector("#modal").textContent:"";return {org:/Shower Posse/.test(t)&&/Street gang/.test(t)&&/BACK/.test(t),t:t.slice(0,200)};});
T(r.org,"a click on an outfit's name opens its page (Shower Posse)");
await p.evaluate(()=>{try{back110();}catch(e){}});await p.waitForTimeout(500);
r=await p.evaluate(()=>{const m=document.querySelector("#modal.on");return {back:!!m&&/Kingston/.test(m.textContent)&&/Its own outfits/.test(m.textContent),t:m?m.textContent.slice(0,160):""};});
T(r.back,"◀ BACK returns to the city page");
await p.evaluate(()=>{document.querySelector("#modal").classList.remove("on");STK32.length=0;});

console.log("6. a house to raid, a relation, a save");
r=await p.evaluate(()=>{const o={};const R=reg94().filter(T=>/_x147_/.test(T.id));o.raid=R.length;o.raidC=R.every(T=>city90(T.city));o.r0=rows39().filter(x=>/^x147_/.test(x.id)).length;o.off0=(()=>{let n=0,all=0;for(let d=0;d<400;d++){const of=gen36(Math.floor(G.t)+d);if(of&&of.org)all++;if(of&&/^x147_/.test(of.org||""))n++;}o.offN=all;return n;})();o.kp0=list74("Kingpins").filter(x=>/^x147_/.test(x.id)).length;o.kpN=list74("Kingpins").length;o.rel0=relOf("x147_shower");addRel("x147_shower",7);o.rel1=relOf("x147_shower");o.kp1=list74("Kingpins").filter(x=>/^x147_/.test(x.id)).map(x=>x.id).join();
	G.own.push({id:"t147",k:"safe",dist:city90("Bari").units[0],grp:"b17",pw:1,name:"t"});o.kp2=list74("Kingpins").filter(x=>/^x147_/.test(x.id)).length;G.own.pop();ui74("Kingpins").sel="x147_bello";o.kp3=list74("Kingpins").filter(x=>/^x147_/.test(x.id)).map(x=>x.id).sort().join();ui74("Kingpins").sel=null;o.r1=rows39().filter(x=>/^x147_/.test(x.id)).map(x=>x.id).join();o.g=G.rel.x147_shower;
	o.tip=(()=>{try{const h=linksTab121("Kingston");return /Home: \./.test(h)?"bad":/Shower Posse/.test(h)?"ok":"none";}catch(e){return e.message;}})();
	save();return o;});
T(r.raid===144&&r.raidC,"each of the 144 has a house that can be raided, in its town ("+r.raid+")");
T(r.rel0<0&&r.rel1===r.rel0+7&&r.g===undefined,"its respect towards us starts low (v243) and is kept with the other small organisations ("+r.rel0+" → "+r.rel1+")");
T(r.kp0===0&&r.kpN===97&&r.kp1==="x147_shower"&&r.kp2===7&&r.kp3==="x147_bello,x147_shower","the Kingpins room keeps its 97: an outfit of a farm town comes to the table when its relation has moved, when we have a building in its town, or when we ask it from its own page ("+r.kpN+" · "+r.kp1+" · Bari "+r.kp2+")");
T(r.r0===0&&r.r1==="x147_shower"&&r.off0===0&&r.offN>50,"the rankings, the connections and the offers of a deal follow the same rule (offers from afar: "+r.off0+" of "+r.offN+")");
T(r.tip==="ok","the city's links name its outfits, without an empty home line ("+r.tip+")");
await p.reload();await boot();
r=await p.evaluate(()=>{const c=document.querySelector("#modal .ch");if(c)c.click();document.querySelector("#modal").classList.remove("on");return {seed:G.seed,rel:relOf("x147_shower"),n:trees118b().o.x147_shower.ppl.length,v:typeof G.v147};});
T(r.seed==="GG-t147"&&r.rel<0&&r.n===11&&r.v==="undefined","the save loads by itself: the relation is kept, the people are the same, and the version stores nothing ("+r.rel+")");
T(!errs.length,"no page error ("+errs.slice(0,2).join(" | ")+")");
console.log("\nv147: "+ok+" passed, "+bad+" failed");await b.close();process.exit(bad?1:0);})();
