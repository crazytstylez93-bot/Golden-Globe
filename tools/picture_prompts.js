// Write docs/PICTURE_PROMPTS.md: every banner picture (v181, v182) in its main group, in batches of five (N=… for another size), each with a six-sentence prompt.
// The list comes from the game itself (cat181), so a new building or chapter gets its prompt by running this again:  node tools/picture_prompts.js
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'..');const N=+(process.env.N||5);
const K2={trap:"Make it feel watched and tense: bars on the windows, a lookout, people who come and go quickly.",
 safe:"Make it look ordinary and forgettable from the street, with one small sign that someone is lying low inside.",
 front:"Show an honest family business at the front and a hint of the other business in the back.",
 hq:"Show old money and quiet power: dark wood, leather, brass and religious art.",
 wh:"Show the size of the place and the work at night: crates, pallets, trucks and men who do not look at us.",
 lab:"Show the farm as the cover and the laboratory as the secret inside it.",
 farm:"Show land hidden from the air: camouflage nets, steep green hills and no road in sight.",
 dock:"Show water, steel and the great size of the ships against small human figures.",
 strip:"Show how remote it is: empty land to the horizon and one aircraft.",
 drop:"Show the dark sea, a few small lights and the speed of the boats."};
const SIZE={s:"It is the small, modest version of such a place: few people, simple means, easy to overlook.",m:"It is the medium-sized version of such a place: busy, well run, clearly earning.",l:"It is the large, impressive version of such a place: rich, crowded with activity, the pride of the organisation."};
const KIND3="It stands for every place of this kind, so keep it typical rather than special.";
const OWN3=n=>"It is one particular place with its own character, different from any other building of its kind; its name, "+n+", must not be written anywhere in the picture.";
const ACT=[["Act I","It is the street years: young men, South Los Angeles corners, cheap cars and trap houses.","Show hunger and a first taste of power."],
 ["Act II","It is the cartel's founding years: candle-lit rooms, the Council, laboratories and land abroad.","Show a street crew turning into a secret order."],
 ["Act III","It is the years of spreading out: maps, highways, state lines, politicians and ports.","Show an organisation that has outgrown one city."],
 ["Act IV","It is the years of world power: palaces, ministers, private jets and a globe on the desk.","Show power so large it no longer needs to hide."]];
const L4="Night or dusk, warm lamp light against deep shadow, a little smoke or mist in the air.";
const L5="Set in the present day, the year 2026. Paint it as a realistic, finely detailed cinematic oil painting, like a still from an expensive new crime series: crisp modern detail, deep shadow, warm light with a little cold city light, in dark espresso brown, bordeaux red and antique gold. Cars, phones, clothes, haircuts, lamps and buildings are all of 2026; nothing retro, no fedora hats, no sepia, no faded film-poster look. Wide 16:9 format, 1920×1080.";
const L6="Keep the main subject in the middle third with darker edges, and paint no text, letters, logos, watermark, flags or recognisable real faces.";
const up=s=>s.charAt(0).toUpperCase()+s.slice(1);const dot=s=>/[.!?"”]$/.test(s.trim())?s.trim():s.trim()+".";
function prompt(g,r){const k=r.k;let a,b,c;
 if(g==="kinds"){const m=/^k_([a-z]+)(?:_([sml]))?$/.exec(k);a="Paint a "+r.n.split(" · ")[0].toLowerCase()+" of a crime family: "+r.d.split(" — ")[0]+".";b=K2[m[1]];c=m[2]?SIZE[m[2]]:KIND3;}
 else if(g==="build"){a="Paint this place: "+dot(r.d);b=K2[r.kind]||"Show the place at work, with people who do not look at us.";c=OWN3(r.n.replace(/ \(.*\)$/,""));}
 else if(g==="hold"){a="Paint "+dot(r.d);b="Show a respectable company that hides who really owns it: polished, expensive and a little too quiet.";c="One small detail should hint at the family behind it, such as a signet ring, a rosary on the desk or a bodyguard in the corridor.";}
 else if(g==="chap"){const i=/Act (I{1,3}V?|IV)/.exec(r.d),A=ACT[({I:0,II:1,III:2,IV:3})[i?i[1]:"I"]];a="Paint the opening picture of "+r.n.replace(" · ",", called \""+"")+"\": "+dot(r.d.replace(/^[^.]*\.\s*/,""));b=A[1];c=A[2];}
 else if(g==="story"){a="Paint this scene from a crime story: "+dot(r.d);b="Show the people of the scene from a little distance, from the side or from behind, so that no face becomes a portrait.";c="Catch the one moment before something is decided: it should feel like a still from a film.";}
 else if(g==="mood"){a="Paint "+dot(r.d);b=/^mood_/.test(k)?"This picture is used for any story with this mood, so show the mood itself and no particular person.":"This picture is used for every story of this kind that has no picture of its own, so keep it general.";c="It lies partly behind a title, so leave the lower left calm and dark.";}
 else if(g==="pop"){a="Paint "+dot(r.d);b="This picture lies dimmed behind a screen of text and buttons, so keep it simple, with a few large calm shapes.";c="It stands for \""+r.n.toLowerCase()+"\" in a crime family's daily business, shown without any blood or gore.";}
 else if(g==="rank"){a="Paint the moment someone rises to the rank of "+r.n.split(" · ")[1]+" in "+r.n.split(" · ")[0]+": "+dot(r.d);b=/^rank_b/.test(k)?"It happens on the street among a young crew, proud and loud.":/^rank_c/.test(k)?"It happens behind closed doors among sworn men, solemn and quiet, with candles and old ritual.":"It happens in the lawful world of offices, contracts and handshakes.";c="Show the pride of the one who rises and the respect of those who watch, with every face in half shadow.";}
 else{a="Paint this moment: "+dot(r.d);b="It marks \""+r.n.toLowerCase()+"\" in the life of a crime family, a moment the player will remember.";c="Make it feel like a still from a film, with one clear centre of attention and nothing gory.";}
 return [up(a),b,c,L4,L5,L6].join(" ");}
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+path.join(ROOT,'GOLDEN_GLOBE.html'));await p.waitForFunction(()=>typeof G!=='undefined'&&G);
 const C=await p.evaluate(()=>cat181().map(g=>({g:g.g,t:g.t,rows:g.rows.map(r=>{const m=/^b_(.+)$/.exec(r.k),S=m&&SPECS.find(s=>s.id.toLowerCase()===m[1]);return {k:r.k,n:r.n,d:r.d,soon:r.soon?1:0,kind:S?S.k:""};})})));await b.close();
 const n=C.reduce((a,g)=>a+g.rows.length,0);let batches=0;C.forEach(g=>batches+=Math.ceil(g.rows.length/N));
 let md="# Golden Globe — the picture prompts (v181, v182)\n\n**"+n+" pictures, in "+C.length+" main groups and "+batches+" batches of "+N+".** Each prompt is six sentences and stands on its own: paste one prompt, get one picture. Sentences 1 to 3 say what to paint; sentences 4 to 6 are the same in every prompt on purpose, so all pictures look like one game.\n\nSave each picture as WebP, 1920×1080, under the file name above its prompt, into `images/banners/`. Written by `node tools/picture_prompts.js` from the game's own list.\n\n## The main groups\n\n| Group | Pictures | Batches | Shown |\n|---|---|---|---|\n";
 let bn=0;const first=[];C.forEach(g=>{const k=Math.ceil(g.rows.length/N);const later=g.rows.filter(r=>r.soon).length;first.push(bn+1);md+="| "+g.t.replace(/\s*\(.*\)$/,"")+" | "+g.rows.length+" | "+(k>1?(bn+1)+"–"+(bn+k):(bn+1))+" | "+(later?(later===g.rows.length?"later":"now ("+later+" later)"):"now")+" |\n";bn+=k;});
 md+="\n**Order to make them in:** batches 1 and 2 first (ten pictures dress every building in the game), then the ranks and moments (they show as cards), then the chapters and stories, then each building's own picture.\n";
 bn=0;C.forEach(g=>{md+="\n---\n\n# "+g.t+"\n";for(let i=0;i<g.rows.length;i+=N){bn++;const part=g.rows.slice(i,i+N);md+="\n## Batch "+bn+" — "+g.t.replace(/^\d+ · /,"").replace(/\s*\(.*\)$/,"")+" ("+(i+1)+"–"+(i+part.length)+" of "+g.rows.length+")\n";
   part.forEach((r,j)=>{md+="\n**"+(i+j+1)+". "+r.n+(r.soon?" (no card yet)":"")+"** — `"+r.k+".webp`\n\n> "+prompt(g.g,r)+"\n";});}});
 fs.writeFileSync(path.join(ROOT,'docs','PICTURE_PROMPTS.md'),md);console.log(n+" prompts, "+batches+" batches → docs/PICTURE_PROMPTS.md ("+md.length+" chars)");})();
