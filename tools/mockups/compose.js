const fs=require("fs"),path=require("path");const S=require("./styles.js");const PEOPLE=require("./people.js");const {chromium}=require("playwright");
const STY=[
 {k:"luce",L:"A",name:"LA LUCE",sub:"The Godfather's top light",txt:"A painted portrait lit from straight above, as in the films: the forehead, the nose and the cheekbones catch the light, the eyes sink into shadow. Warm, dark, quiet — every face looks like it has a secret.",acc:"#c9a24a",card:"#1a120c"},
 {k:"banco",L:"B",name:"LA BANCONOTA",sub:"Engraved like a banknote",txt:"Every face is engraved in sepia ink on cream paper, with the curved lines of an old banknote and a guilloche oval around it. The family's money, the family's faces: it ages well and reads at any size.",acc:"#8a6a3a",card:"#efe5cc"},
 {k:"manif",L:"C",name:"IL MANIFESTO",sub:"A noir film poster in two inks",txt:"Black and blood red on cream, printed in halftone dots like a 1970s crime poster, the surname in big letters at the bottom. Loud, graphic, impossible to miss on a wall of faces.",acc:"#c0182a",card:"#2a0a0e"},
 {k:"inch",L:"D",name:"L'INCHIOSTRO",sub:"A graphic novel panel",txt:"Bold ink lines, flat colour and hard shadows with hatching, a neon rim light from the city at night behind them. Every person becomes a character in a comic about Los Angeles.",acc:"#4fd0c8",card:"#141a2a"}];
const SK=[["🗣️ Charisma",3],["🤝 Negotiation",3],["😠 Intimidation",3],["💪 Strength",4],["🥊 Melee",4],["🔫 Shooting",4],["🥷 Sneaking",4],["🚗 Driving",5]];
function page(st){const f=S[st.k],P=PEOPLE[0],others=PEOPLE.slice(1);const light=st.k==="banco";
	return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
	*{box-sizing:border-box}body{margin:0;width:1600px;height:1000px;background:radial-gradient(circle at 30% 20%,#24170f,#0b0705 70%);font-family:Georgia,serif;color:#e8d8b0;overflow:hidden}
	.top{display:flex;align-items:baseline;gap:18px;padding:22px 34px 10px}.top .l{font:700 15px Georgia;letter-spacing:4px;color:#0b0705;background:${st.acc};padding:4px 12px;border-radius:4px}
	.top h1{margin:0;font-size:38px;letter-spacing:5px;color:#f3e2b4}.top h2{margin:0;font-size:20px;font-weight:400;font-style:italic;color:#c9b48a}
	.txt{padding:0 34px 14px;font-size:16px;line-height:1.45;color:#d8c69c;max-width:1500px}
	.wrap{display:grid;grid-template-columns:520px 1fr;gap:22px;padding:0 34px}
	.card{border:3px solid ${st.acc};border-radius:12px;padding:12px;background:${st.card};box-shadow:0 14px 40px #000a;position:relative}
	.pic{width:100%;height:600px;border-radius:8px;overflow:hidden;position:relative}.pic svg{width:100%;height:100%;display:block}
	.nm{margin-top:10px;padding:10px 14px;background:#0b0705;border:1px solid ${st.acc}88;border-radius:8px}
	.nm b{display:block;font-size:26px;color:#f6e6bc}.nm span{font-size:15px;color:#d9c08a}
	.rg{position:absolute;top:24px;display:flex;flex-direction:column;align-items:center;gap:2px;font:700 22px Georgia;color:#fff}.rg i{width:66px;height:66px;border-radius:50%;border:5px solid ${st.acc};display:flex;align-items:center;justify-content:center;font-style:normal;background:#000a}.rg small{font-size:10px;letter-spacing:2px;color:#f3e2b4;background:#000c;padding:2px 7px;border-radius:8px}
	.side{display:grid;grid-template-rows:auto auto 1fr;gap:16px}
	.box{border:2px solid #6a4a20;border-radius:10px;background:linear-gradient(#1f150e,#140d09);padding:14px 18px}
	.box h3{margin:0 0 10px;font-size:14px;letter-spacing:3px;color:#e6c46c}
	.sk{display:grid;grid-template-columns:repeat(2,1fr);gap:6px 30px}.sk div{display:grid;grid-template-columns:150px 1fr 20px;align-items:center;gap:10px;font-size:14px}.sk u{height:8px;border-radius:4px;background:#3a2a18;position:relative;text-decoration:none}.sk u b{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:${st.acc}}
	.row{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}.row .p{border:2px solid ${st.acc}88;border-radius:8px;overflow:hidden;background:${st.card}}.row .p div{height:210px}.row .p svg{width:100%;height:100%;display:block}
	.row .p span{display:block;padding:6px 8px;font-size:13px;color:#f0e0b8;background:#0b0705;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row .p small{display:block;padding:0 8px 6px;font-size:11px;color:#b9a47a;background:#0b0705}
	.tiny{display:flex;gap:14px;align-items:center}.tiny div{width:56px;height:56px;border-radius:50%;overflow:hidden;border:2px solid ${st.acc};flex:0 0 auto}.tiny svg{width:100%;height:100%;display:block}
	.tiny .t2 div{width:34px;height:34px}.tiny p{margin:0 0 0 10px;font-size:14px;color:#c9b48a;line-height:1.4}
	.tags{display:flex;gap:10px;flex-wrap:wrap}.tags span{border:1px solid ${st.acc};border-radius:14px;padding:4px 12px;font-size:13px;color:#e8d6aa}
	</style></head><body>
	<div class="top"><span class="l">MOCKUP ${st.L}</span><h1>${st.name}</h1><h2>${st.sub}</h2></div>
	<div class="txt">${st.txt}</div>
	<div class="wrap"><div class="card"><div class="pic">${f(P)}</div>
		<div class="rg" style="left:30px"><i>15</i><small>REP ON STREET</small></div><div class="rg" style="right:30px"><i>90</i><small>LOYALTY</small></div>
		<div class="nm"><b>🩸 Lorenzo “Enzo” Virelli</b><span>🏠 Family · Street runner · 24 · One of ours</span></div></div>
	<div class="side"><div class="box"><h3>SKILLS</h3><div class="sk">${SK.map(([n,v])=>`<div><span>${n}</span><u><b style="width:${v*10}%"></b></u><span>${v}</span></div>`).join("")}</div></div>
		<div class="box"><h3>THE SAME STYLE ACROSS THE CITY — family, crew, officials, rivals</h3><div class="row">${others.slice(0,6).map(p=>`<div class="p"><div>${f(p)}</div><span>${p.n}</span><small>${({0:"Nonna · 72",1:"Cousin · 19",2:"Sicario · 38",3:"Judge · 61",4:"Crips captain · 29",5:"Aunt · 47"})[others.indexOf(p)]}</small></div>`).join("")}</div></div>
		<div class="box"><h3>IN LISTS, ROSTERS AND THE FAMILY TREE</h3><div class="tiny">${PEOPLE.map(p=>`<div>${f(p)}</div>`).join("")}<span class="t2" style="display:flex;gap:8px">${PEOPLE.slice(0,5).map(p=>`<div>${f(p)}</div>`).join("")}</span>
			<p>56 px and 34 px: the size of the roster cards and the family tree.</p></div>
			<div class="tags" style="margin-top:14px"><span>every face drawn from the seed — no picture files</span><span>age, hair, beard, glasses, scars and skin from the person's data</span><span>works offline</span></div></div></div></div>
	</body></html>`;}
(async()=>{const out=path.join(__dirname,"out");fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});pg.on("pageerror",e=>console.log(e.message));
	for(const st of STY){const h=path.join(require("os").tmpdir(),"mock_"+st.L+".html");fs.writeFileSync(h,page(st));await pg.goto("file://"+h);await pg.waitForTimeout(800);await pg.screenshot({path:path.join(out,"Mockup_"+st.L+"_"+st.name.replace(/[^A-Z]/g,"")+".png")});}
	await b.close();})();
