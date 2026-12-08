const {CX,geo,hair,beard,glasses,clothes,shade,mix}=require("./face.js");
let UID=0;
const VB=`viewBox="40 60 520 650"`;
function base(P){const G=geo(P);return {G,H:hair(G,P),B:beard(G,P),Gl:glasses(G,P),C:clothes(G,P),E:[G.eye(-1),G.eye(1)]};}
const beardD=B=>B?(B.t==="stubble"?B.area:B.t==="full"?B.full:B.t==="goatee"?B.goatee:B.mus):"";
function clothShapes(C,fill){/* fill: {jacket, jacketDark, shirt, shirtDark, tie, stroke} */let s="";const st=fill.stroke?` stroke="${fill.stroke}" stroke-width="${fill.sw||2}" stroke-linejoin="round"`:"";
	if(C.k==="suit"){s+=`<path d="${C.shirt}" fill="${fill.shirt}"${st}/><path d="${C.collarL}" fill="${fill.shirt}"${st}/><path d="${C.collarR}" fill="${fill.shirtDark}"${st}/><path d="${C.tie}" fill="${fill.tie}"${st}/><path d="${C.knot}" fill="${fill.tieDark||fill.tie}"${st}/><path d="${C.lapL}" fill="${fill.jacket}"${st}/><path d="${C.lapR}" fill="${fill.jacketDark}"${st}/>`;}
	else if(C.k==="open"){s+=`<path d="${C.open}" fill="${fill.skinV||fill.shirtDark}"${st}/><path d="${C.collarL}" fill="${fill.jacket}"${st}/><path d="${C.collarR}" fill="${fill.jacketDark}"${st}/>`;}
	else if(C.k==="turtle"){s+=`<path d="${C.turtle}" fill="${fill.jacket}"${st}/>`;}
	else if(C.k==="dress"){s+=`<path d="${C.dress}" fill="none" stroke="${fill.pearl||"#e8dcc0"}" stroke-width="7" stroke-dasharray="1 11" stroke-linecap="round"/>`;}
	return s;}

/* ================= A. LA LUCE — the Godfather's top light ================= */
function luce(P){const u="a"+(UID++),{G,H,B,Gl,C,E}=base(P),sk=P.skin,dark=shade(sk,-.7),mid=shade(sk,-.32),lit=shade(sk,.12),hot=shade(sk,.5),w=G.w;
	const bl=(d,c,o,b)=>`<path d="${d}" fill="${c}" opacity="${o}" filter="url(#${u}g${b})"/>`;
	const el=(x,y,rx,ry,c,o,b,rot)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#${u}g${b})"${rot?` transform="rotate(${rot} ${x} ${y})"`:""}/>`;
	let s=`<defs>
	<radialGradient id="${u}bg" cx="30%" cy="18%" r="85%"><stop offset="0" stop-color="${P.bg?shade(P.bg,.05):"#4a2c18"}"/><stop offset=".45" stop-color="#1a0f09"/><stop offset="1" stop-color="#050302"/></radialGradient>
	<linearGradient id="${u}tl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hot}" stop-opacity=".9"/><stop offset=".28" stop-color="${lit}" stop-opacity=".8"/><stop offset=".55" stop-color="${lit}" stop-opacity=".25"/><stop offset=".85" stop-color="${dark}" stop-opacity=".5"/><stop offset="1" stop-color="${dark}" stop-opacity=".9"/></linearGradient><linearGradient id="${u}top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".55" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
	<linearGradient id="${u}hr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(H.c,.45)}"/><stop offset=".35" stop-color="${H.c}"/><stop offset="1" stop-color="${shade(H.c,-.7)}"/></linearGradient>
	<linearGradient id="${u}jk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(C.col,.2)}"/><stop offset=".5" stop-color="${shade(C.col,-.4)}"/><stop offset="1" stop-color="#030203"/></linearGradient>
	${[2,5,9,16,28].map(b=>`<filter id="${u}g${b}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${b}"/></filter>`).join("")}
	<filter id="${u}paint" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="${P.seed||3}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter>
	<filter id="${u}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .22"/></feComponentTransfer></filter>
	<filter id="${u}stb"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="2"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.4"/></filter>
	<clipPath id="${u}hc"><path d="${G.head}"/></clipPath><clipPath id="${u}nc"><path d="${G.neck}"/></clipPath>${B?`<clipPath id="${u}bc"><path d="${beardD(B)}"/></clipPath>`:""}
	</defs><rect x="0" y="0" width="600" height="750" fill="url(#${u}bg)"/>`;
	s+=el(150,90,220,160,shade(P.bg||"#4a2c18",.25),.35,28);
	s+=`<g filter="url(#${u}paint)">`;
	if(H.back)s+=`<path d="${H.back}" fill="url(#${u}hr)"/>`;
	/* body: almost black, the shirt catches a little light */
	s+=`<path d="${G.torso}" fill="url(#${u}jk)"/>`+clothShapes(C,{jacket:shade(C.col,-.1),jacketDark:shade(C.col,-.65),shirt:"#bdb2a0",shirtDark:"#6a6258",tie:shade(C.tieC,-.15),tieDark:shade(C.tieC,-.4),skinV:mid,pearl:"#c8b898"});
	s+=bl(`M${CX-260},${G.cy+70} Q${CX-150},${G.cy+50} ${CX-80},${G.cy+60}`,"none",0,2)+`<path d="M${CX-275},${G.cy+105} Q${CX-200},${G.cy+70} ${CX-G.neckW*1.4},${G.cy+58}" stroke="${shade(C.col,.55)}" stroke-width="6" fill="none" opacity=".45" filter="url(#${u}g5)"/>`;
	/* neck in shadow */
	s+=`<path d="${G.neck}" fill="${dark}"/><g clip-path="url(#${u}nc)">`+el(CX-G.neckW*.55,G.cy+20,G.neckW*.35,60,mid,.7,9)+`</g>`;
	s+=`<path d="${G.ear(-1)}" fill="${mid}"/><path d="${G.ear(1)}" fill="${dark}"/>`+bl(G.ear(-1),lit,.35,5);
	/* the head: dark, then the light from above */
	s+=`<path d="${G.head}" fill="${mid}"/><g clip-path="url(#${u}hc)">`;
	s+=`<rect x="0" y="${G.y0}" width="600" height="${G.cy-G.y0+20}" fill="url(#${u}tl)"/>`;                         /* the light falls from above */
	s+=bl(G.sh,dark,.9,9)+bl(G.sh2,"#000",.55,9)+bl(G.temple(1),"#000",.4,5)+bl(G.cheek(1),"#000",.45,5)+bl(G.jawSh,dark,.75,9)+bl(G.cheek(-1),dark,.35,5);
	s+=`<path d="${G.nose.hi}" stroke="${hot}" stroke-width="7" fill="none" opacity=".55" filter="url(#${u}g5)"/>`+el(CX-2,G.ny-6,w*.09,w*.05,hot,.45,5);
	s+=`<path d="${G.head}" fill="none" stroke="${shade(sk,.3)}" stroke-width="8" opacity=".45" filter="url(#${u}g5)" transform="translate(7,0)"/>`;
	/* the eyes sink into shadow */
	E.forEach((e,i)=>{s+=bl(e.sock,"#000",i?.8:.62,9);});
	if(B&&B.t==="stubble")s+=`<g clip-path="url(#${u}bc)"><rect width="600" height="750" fill="${shade(H.c,-.4)}" opacity=".75" filter="url(#${u}stb)"/></g>`;
	if(P.age>45)s+=G.mouth.fold.map(d=>`<path d="${d}" stroke="#000" stroke-width="3" fill="none" opacity=".5" filter="url(#${u}g2)"/>`).join("");
	if(P.age>55)for(let i=0;i<3;i++)s+=`<path d="M${CX-w*.45},${G.y0+G.K*(66+i*14)} Q${CX},${G.y0+G.K*(58+i*14)} ${CX+w*.4},${G.y0+G.K*(66+i*14)}" stroke="#000" stroke-width="1.6" fill="none" opacity=".35"/>`;
	s+=bl(G.nose.under,"#000",.75,2)+G.nose.nl.map(d=>`<path d="${d}" stroke="#000" stroke-width="3" fill="none" opacity=".7"/>`).join("");
	const lip=P.g==="f"?(P.lip||"#8a2a30"):shade(sk,-.5);
	s+=`<path d="${G.mouth.up}" fill="${shade(lip,-.45)}"/><path d="${G.mouth.lo}" fill="${shade(lip,-.15)}"/><path d="${G.mouth.line}" stroke="#000" stroke-width="2.4" fill="none" opacity=".85"/>`+el(CX-G.mw*.3,G.my+8,G.mw*.3,3,"#fff",.3,2);
	E.forEach((e,i)=>{s+=`<path d="${e.white}" fill="#7a6e60" opacity=".55"/><circle cx="${e.x+1}" cy="${e.y-1}" r="${G.eh*.9}" fill="#0a0604"/><circle cx="${e.x-2}" cy="${e.y-4}" r="2.2" fill="#fff" opacity=".85"/><path d="${e.lid}" stroke="#000" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;});
	s+=[-1,1].map(i=>`<path d="${G.brow(i)}" fill="${shade(H.c,-.3)}"/>`).join("")+bl(G.brow(-1),lit,.25,2);
	if(P.scar)s+=`<path d="M${CX+w*.55},${G.ey-30} l${w*.18},${w*.55}" stroke="${shade(sk,-.1)}" stroke-width="3.5" opacity=".8"/>`;
	s+=`</g>`;
	if(B&&B.t!=="stubble"){s+=`<path d="${beardD(B)}" fill="url(#${u}hr)"/>`;if(B.t!=="moustache")s+=`<path d="${B.mus}" fill="${shade(H.c,-.2)}"/>`;}
	if(H.front){s+=`<path d="${H.front}" fill="url(#${u}hr)"/>`+H.lines.map(d=>`<path d="${d}" stroke="${shade(H.c,.6)}" stroke-width="2.2" fill="none" opacity=".35"/>`).join("");}
	if(Gl)s+=`<path d="${Gl.L}" fill="#000" opacity="${Gl.tint?.65:.15}"/><path d="${Gl.R}" fill="#000" opacity="${Gl.tint?.7:.15}"/>`+[Gl.L,Gl.R,Gl.bridge,...Gl.arms].map(d=>`<path d="${d}" fill="none" stroke="${Gl.tint?"#b8944a":"#2a1a10"}" stroke-width="3"/>`).join("")+`<path d="M${CX-G.ex-12},${G.ey-9} l16,-7" stroke="#fff" stroke-width="3" opacity=".6"/>`;
	s+=`</g><rect width="600" height="750" filter="url(#${u}grain)"/><rect width="600" height="750" fill="none" stroke="#000" stroke-width="120" opacity=".55" filter="url(#${u}g28)"/>`;
	return `<svg ${VB} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${s}</svg>`;}

/* ================= B. LA BANCONOTA — an engraving on a banknote ================= */
function banco(P){const u="b"+(UID++),{G,H,B,Gl,C,E}=base(P),ink=P.ink||"#2b1a10",pap="#efe5cc",w=G.w;
	const hp=(id,sp,sw,rot,cross)=>`<pattern id="${u}${id}" width="${sp}" height="${sp}" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><line x1="0" y1="0" x2="0" y2="${sp}" stroke="${ink}" stroke-width="${sw}"/>${cross?`<line x1="0" y1="${sp/2}" x2="${sp}" y2="${sp/2}" stroke="${ink}" stroke-width="${sw*.8}"/>`:""}</pattern>`;
	const F=(d,p,o)=>`<path d="${d}" fill="url(#${u}${p})"${o!=null?` opacity="${o}"`:""}/>`;
	let s=`<defs>${hp("h1",7,.9,38)}${hp("h2",4.6,1.1,38)}${hp("h3",3.6,1.2,38,1)}${hp("hr",3.2,1.3,72)}${hp("hr2",3,1.4,105,1)}${hp("cl",3.4,1.5,-35,1)}${hp("bgl",4,.7,0)}${hp("ct",6,.8,0)}
	<radialGradient id="${u}vig" cx="50%" cy="45%" r="65%"><stop offset=".6" stop-color="${pap}" stop-opacity="0"/><stop offset="1" stop-color="#c9b48a" stop-opacity=".9"/></radialGradient>
	<clipPath id="${u}ov"><ellipse cx="300" cy="380" rx="232" ry="300"/></clipPath><clipPath id="${u}hc"><path d="${G.head}"/></clipPath><clipPath id="${u}nc"><path d="${G.neck}"/></clipPath>
	<filter id="${u}ink"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="1" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6"/></filter>
	</defs><rect width="600" height="750" fill="${pap}"/>`;
	/* the guilloche frame */
	let gl="";for(let i=0;i<36;i++)gl+=`<ellipse cx="300" cy="380" rx="${248+Math.sin(i*.7)*6}" ry="${316+Math.cos(i*.7)*6}" fill="none" stroke="${ink}" stroke-width=".55" opacity=".55" transform="rotate(${i*.6-10} 300 380)"/>`;
	s+=`<g filter="url(#${u}ink)">${gl}<g clip-path="url(#${u}ov)"><rect width="600" height="750" fill="url(#${u}bgl)" opacity=".55"/>`;
	if(H.back)s+=F(H.back,"hr2");
	s+=F(G.torso,"cl")+`<path d="${G.torso}" fill="none" stroke="${ink}" stroke-width="2"/>`;
	if(C.k==="suit")s+=`<path d="${C.shirt}" fill="${pap}" stroke="${ink}" stroke-width="1.6"/><path d="${C.collarL}" fill="${pap}" stroke="${ink}" stroke-width="1.6"/><path d="${C.collarR}" fill="url(#${u}h1)" stroke="${ink}" stroke-width="1.6"/>${F(C.tie,"h3")}<path d="${C.tie}" fill="none" stroke="${ink}" stroke-width="1.6"/>${F(C.lapL,"h2")}${F(C.lapR,"h3")}<path d="${C.lapL}" fill="none" stroke="${ink}" stroke-width="1.8"/><path d="${C.lapR}" fill="none" stroke="${ink}" stroke-width="1.8"/>`;
	else if(C.k==="open")s+=`<path d="${C.open}" fill="${pap}" stroke="${ink}" stroke-width="1.6"/>${F(C.open,"h1",.6)}<path d="${C.collarL}" fill="${pap}" stroke="${ink}" stroke-width="1.6"/><path d="${C.collarR}" fill="url(#${u}h2)" stroke="${ink}" stroke-width="1.6"/>`;
	else if(C.k==="turtle")s+=`${F(C.turtle,"h3")}<path d="${C.turtle}" fill="none" stroke="${ink}" stroke-width="1.6"/>`;
	else s+=`<path d="${C.dress}" fill="none" stroke="${ink}" stroke-width="6" stroke-dasharray="1 10" stroke-linecap="round"/>`;
	s+=`<path d="${G.neck}" fill="${pap}" stroke="${ink}" stroke-width="1.8"/><g clip-path="url(#${u}nc)">${F(G.neckSh,"h3")}${F(`M${CX+G.neckW*.25},0 L700,0 L700,800 L${CX+G.neckW*.15},800Z`,"h2")}</g>`;
	[-1,1].forEach(i=>{s+=`<path d="${G.ear(i)}" fill="${pap}" stroke="${ink}" stroke-width="1.6"/>`+(i>0?F(G.ear(i),"h2"):"");});
	s+=`<path d="${G.head}" fill="${pap}"/><g clip-path="url(#${u}hc)">`;
	/* contour lines across the face: the engraver's curves */
	for(let i=0;i<34;i++){const y=G.y0+i*10.5;s+=`<path d="M${CX-w*1.1},${y+8} Q${CX-w*.3},${y-7} ${CX+w*.2},${y-2} Q${CX+w*.7},${y+4} ${CX+w*1.1},${y+12}" fill="none" stroke="${ink}" stroke-width="${.45+(i%3===0?.2:0)}" opacity=".55"/>`;}
	s+=`<rect width="600" height="750" fill="${pap}" opacity=".55" mask=""/>`;
	s+=F(G.sh,"h1")+F(G.sh2,"h2")+F(G.temple(1),"h2")+F(G.cheek(1),"h2")+F(G.cheek(-1),"h1",.7)+F(G.jawSh,"h1",.9);
	E.forEach((e,i)=>{s+=F(e.sock,i?"h2":"h1");});
	s+=F(G.nose.side,"h2")+F(G.nose.under,"h3")+F(G.mouth.chinSh,"h2");
	if(B&&B.t==="stubble"){let d="";for(let i=0;i<260;i++){const a=(i*137.5)%360,r=(i*7.3)%(w*.9);const x=CX+Math.cos(a)*r*1.05,y=G.my+Math.sin(a)*r*.55-10;d+=`M${x.toFixed(1)},${y.toFixed(1)}l.8,2.6`;}s+=`<clipPath id="${u}bc"><path d="${B.area}"/></clipPath><path d="${d}" stroke="${ink}" stroke-width="1" clip-path="url(#${u}bc)"/>`;}
	if(P.age>40)s+=G.mouth.fold.map(d=>`<path d="${d}" stroke="${ink}" stroke-width="1.5" fill="none"/>`).join("");
	if(P.age>55)for(let i=0;i<3;i++)s+=`<path d="M${CX-w*.45},${G.y0+G.K*(66+i*14)} Q${CX},${G.y0+G.K*(58+i*14)} ${CX+w*.4},${G.y0+G.K*(66+i*14)}" stroke="${ink}" stroke-width="1.2" fill="none"/>`;
	s+=`</g><path d="${G.head}" fill="none" stroke="${ink}" stroke-width="2"/>`;
	s+=`<path d="${G.nose.tip}" fill="none" stroke="${ink}" stroke-width="1.8"/>`+G.nose.nl.map(d=>`<path d="${d}" stroke="${ink}" stroke-width="2.6" fill="none"/>`).join("")+`<path d="${G.nose.bridgeR}" stroke="${ink}" stroke-width="1.2" fill="none" opacity=".7"/>`;
	s+=F(G.mouth.up,"h3")+F(G.mouth.lo,"h1")+`<path d="${G.mouth.up}" fill="none" stroke="${ink}" stroke-width="1.4"/><path d="${G.mouth.lo}" fill="none" stroke="${ink}" stroke-width="1.2"/><path d="${G.mouth.line}" stroke="${ink}" stroke-width="2.4" fill="none"/>`;
	E.forEach((e,i)=>{s+=`<path d="${e.white}" fill="${pap}" stroke="${ink}" stroke-width="1.2"/><circle cx="${e.x+1}" cy="${e.y-1}" r="${G.eh*.9}" fill="url(#${u}h3)" stroke="${ink}" stroke-width="1.4"/><circle cx="${e.x+1}" cy="${e.y-1}" r="${G.eh*.42}" fill="${ink}"/><circle cx="${e.x-2}" cy="${e.y-4}" r="2.2" fill="${pap}"/>
		<path d="${e.lid}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="${e.crease}" stroke="${ink}" stroke-width="1.3" fill="none"/><path d="${e.lower}" stroke="${ink}" stroke-width="1" fill="none"/>`;});
	s+=[-1,1].map(i=>F(G.brow(i),"hr2")+`<path d="${G.brow(i)}" fill="none" stroke="${ink}" stroke-width="1.2"/>`).join("");
	if(P.scar)s+=`<path d="M${CX+w*.55},${G.ey-30} l${w*.18},${w*.55}" stroke="${ink}" stroke-width="2.6"/>`;
	if(B&&B.t!=="stubble"){s+=F(beardD(B),"hr2")+`<path d="${beardD(B)}" fill="none" stroke="${ink}" stroke-width="1.6"/>`;if(B.t!=="moustache")s+=F(B.mus,"hr2");}
	if(H.front)s+=F(H.front,P.age>55?"hr":"hr2")+`<path d="${H.front}" fill="none" stroke="${ink}" stroke-width="1.8"/>`+H.lines.map(d=>`<path d="${d}" stroke="${pap}" stroke-width="2.4" fill="none" opacity=".8"/>`).join("");
	if(Gl)s+=(Gl.tint?F(Gl.L,"h2")+F(Gl.R,"h3"):"")+[Gl.L,Gl.R,Gl.bridge,...Gl.arms].map(d=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="2.6"/>`).join("");
	s+=`</g></g><rect width="600" height="750" fill="url(#${u}vig)"/>`;
	/* the ribbon under the oval */
	s+=`<path d="M120,668 L480,668 L462,690 L480,712 L120,712 L138,690Z" fill="${pap}" stroke="${ink}" stroke-width="2"/><text x="300" y="697" text-anchor="middle" font-family="Georgia,serif" font-size="19" letter-spacing="4" fill="${ink}">${(P.n.split(" ").pop()||"").toUpperCase()}</text>`;
	return `<svg ${VB} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${s}</svg>`;}

/* ================= C. IL MANIFESTO — a noir film poster in two inks ================= */
function manif(P){const u="c"+(UID++),{G,H,B,Gl,C,E}=base(P),red=P.red||"#a8101f",cream="#f2e2c2",blk="#0d0607",w=G.w;
	let s=`<defs><pattern id="${u}ht" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4.5" cy="4.5" r="2.6" fill="${blk}"/></pattern>
	<pattern id="${u}ht2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.4" fill="${blk}"/></pattern>
	<pattern id="${u}htR" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="4" cy="4" r="2.2" fill="${red}"/></pattern>
	<radialGradient id="${u}bg" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="${shade(red,.15)}"/><stop offset=".7" stop-color="${red}"/><stop offset="1" stop-color="${shade(red,-.55)}"/></radialGradient>
	<clipPath id="${u}hc"><path d="${G.head}"/></clipPath><clipPath id="${u}nc"><path d="${G.neck}"/></clipPath>
	<filter id="${u}rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter>
	<filter id="${u}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="1" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 .95  0 0 0 0 .89  0 0 0 0 .76  0 0 0 -1.6 .9"/></filter></defs>
	<rect width="600" height="750" fill="url(#${u}bg)"/>`;
	for(let i=0;i<24;i++){const a=i/24*Math.PI*2;s+=`<path d="M300,330 L${300+Math.cos(a)*900},${330+Math.sin(a)*900} L${300+Math.cos(a+.09)*900},${330+Math.sin(a+.09)*900}Z" fill="${shade(red,-.25)}" opacity=".35"/>`;}
	s+=`<rect width="600" height="750" fill="url(#${u}htR)" opacity=".25"/><g filter="url(#${u}rough)">`;
	if(H.back)s+=`<path d="${H.back}" fill="${blk}"/>`;
	s+=`<path d="${G.torso}" fill="${blk}"/>`;
	if(C.k==="suit")s+=`<path d="${C.shirt}" fill="${cream}"/><path d="${C.collarL}" fill="${cream}"/><path d="${C.collarR}" fill="url(#${u}ht)"/><path d="${C.tie}" fill="${red}"/><path d="${C.lapL}" fill="${blk}" stroke="${shade(red,-.1)}" stroke-width="2"/><path d="${C.lapR}" fill="${blk}"/>`;
	else if(C.k==="open")s+=`<path d="${C.open}" fill="${cream}"/><path d="${C.open}" fill="url(#${u}ht2)"/><path d="${C.collarL}" fill="${blk}" stroke="${red}" stroke-width="2"/>`;
	else if(C.k==="turtle")s+=`<path d="${C.turtle}" fill="${blk}" stroke="${red}" stroke-width="2"/>`;
	else s+=`<path d="${C.dress}" fill="none" stroke="${cream}" stroke-width="7" stroke-dasharray="1 11" stroke-linecap="round"/>`;
	s+=`<path d="${G.neck}" fill="${cream}"/><g clip-path="url(#${u}nc)"><rect width="600" height="750" fill="url(#${u}ht2)"/><path d="${G.neckSh}" fill="${blk}"/><path d="M${CX+G.neckW*.2},0 L700,0 L700,800 L${CX+G.neckW*.1},800Z" fill="${blk}"/></g>`;
	s+=`<path d="${G.ear(-1)}" fill="${cream}"/><path d="${G.ear(1)}" fill="${blk}"/>`;
	s+=`<path d="${G.head}" fill="${cream}"/><g clip-path="url(#${u}hc)">`;
	/* mid-tones as dots, shadows solid */
	s+=`<path d="${G.sh}" fill="url(#${u}ht)"/><path d="${G.sh2}" fill="${blk}"/><path d="${G.temple(1)}" fill="${blk}"/><path d="${G.cheek(1)}" fill="${blk}"/><path d="${G.cheek(-1)}" fill="url(#${u}ht2)"/><path d="${G.jawSh}" fill="url(#${u}ht2)"/><path d="${G.temple(-1)}" fill="url(#${u}ht2)"/>`;
	E.forEach((e,i)=>{s+=`<path d="${e.sock}" fill="${i?blk:"url(#"+u+"ht)"}"/>`;});
	s+=`<path d="${G.nose.side}" fill="${blk}"/><path d="${G.nose.under}" fill="${blk}"/><path d="${G.mouth.chinSh}" fill="${blk}"/>`;
	if(B&&B.t==="stubble")s+=`<path d="${B.area}" fill="url(#${u}ht2)"/>`;
	if(P.age>40)s+=G.mouth.fold.map(d=>`<path d="${d}" stroke="${blk}" stroke-width="3.2" fill="none"/>`).join("");
	s+=`</g>`+G.nose.nl.map(d=>`<path d="${d}" stroke="${blk}" stroke-width="3.4" fill="none"/>`).join("");
	s+=`<path d="${G.mouth.up}" fill="${P.g==="f"?red:blk}"/><path d="${G.mouth.lo}" fill="${P.g==="f"?red:"url(#"+u+"ht)"}"/><path d="${G.mouth.line}" stroke="${blk}" stroke-width="3" fill="none"/>`;
	E.forEach((e,i)=>{s+=`<path d="${e.white}" fill="${cream}"/><circle cx="${e.x+1}" cy="${e.y-1}" r="${G.eh*.85}" fill="${blk}"/><circle cx="${e.x-2}" cy="${e.y-4}" r="2.4" fill="${cream}"/><path d="${e.lid}" stroke="${blk}" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;});
	s+=[-1,1].map(i=>`<path d="${G.brow(i)}" fill="${blk}"/>`).join("");
	if(P.scar)s+=`<path d="M${CX+w*.55},${G.ey-30} l${w*.18},${w*.55}" stroke="${red}" stroke-width="4"/>`;
	if(B&&B.t!=="stubble"){s+=`<path d="${beardD(B)}" fill="${blk}"/>`;if(B.t!=="moustache")s+=`<path d="${B.mus}" fill="${blk}"/>`;}
	if(H.front)s+=`<path d="${H.front}" fill="${P.age>55?"url(#"+u+"ht)":blk}"/>`+(P.age>55?`<path d="${H.front}" fill="none" stroke="${blk}" stroke-width="3"/>`:H.lines.map(d=>`<path d="${d}" stroke="${red}" stroke-width="2.2" fill="none" opacity=".8"/>`).join(""));
	if(Gl)s+=(Gl.tint?`<path d="${Gl.L}" fill="${blk}"/><path d="${Gl.R}" fill="${blk}"/><path d="M${CX-G.ex-14},${G.ey-6} l18,-8" stroke="${red}" stroke-width="4"/>`:"")+[Gl.L,Gl.R,Gl.bridge,...Gl.arms].map(d=>`<path d="${d}" fill="none" stroke="${blk}" stroke-width="4"/>`).join("");
	s+=`</g><rect width="600" height="750" filter="url(#${u}grain)" opacity=".55"/>`;
	s+=`<text x="300" y="690" text-anchor="middle" font-family="Impact,'Arial Narrow',sans-serif" font-size="58" letter-spacing="6" fill="${cream}" stroke="${blk}" stroke-width="2" paint-order="stroke">${(P.n.split(" ").pop()||"").toUpperCase()}</text>`;
	return `<svg ${VB} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${s}</svg>`;}

/* ================= D. L'INCHIOSTRO — a graphic-novel panel, ink and flat colour ================= */
function inch(P){const u="d"+(UID++),{G,H,B,Gl,C,E}=base(P),sk=P.skin,ink="#120c0a",sh1=shade(mix(sk,"#9a4a32",.22),-.16),sh2=shade(mix(sk,"#7a3426",.3),-.32),rim=P.rim||"#4fd0c8",w=G.w,sw=4;
	const O=`stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"`;
	let s=`<defs><pattern id="${u}hx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><line x1="0" y1="0" x2="0" y2="7" stroke="${ink}" stroke-width="1.3"/></pattern>
	<pattern id="${u}hx2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><line x1="0" y1="0" x2="0" y2="6" stroke="${ink}" stroke-width="1.5"/><line x1="0" y1="3" x2="6" y2="3" stroke="${ink}" stroke-width="1.1"/></pattern>
	<linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2440"/><stop offset=".55" stop-color="#6a2c44"/><stop offset="1" stop-color="#e0703a"/></linearGradient>
	<clipPath id="${u}hc"><path d="${G.head}"/></clipPath><clipPath id="${u}nc"><path d="${G.neck}"/></clipPath>
	<filter id="${u}bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter><filter id="${u}pp"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="1" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.4"/></filter></defs>
	<rect width="600" height="750" fill="url(#${u}sky)"/>`;
	/* the city behind */
	let x=0,i=0;while(x<620){const bw=40+((i*37)%50),bh=140+((i*71)%220);s+=`<rect x="${x}" y="${750-bh-150}" width="${bw}" height="${bh+150}" fill="#14182a" stroke="${ink}" stroke-width="2"/>`;for(let r=0;r<bh/22;r++)for(let c=0;c<bw/14-1;c++)if(((i+r*3+c*7)%5)===0)s+=`<rect x="${x+6+c*14}" y="${750-bh-140+r*22}" width="6" height="9" fill="#f0b45a" opacity=".85"/>`;x+=bw+4;i++;}
	s+=`<circle cx="482" cy="318" r="40" fill="#f3d9a0" opacity=".9"/><g filter="url(#${u}pp)">`;
	if(H.back)s+=`<path d="${H.back}" fill="${H.c}" ${O}/><path d="${H.back}" fill="url(#${u}hx)" opacity=".6"/>`;
	s+=`<path d="${G.torso}" fill="${C.col}" ${O}/>`+clothShapes(C,{jacket:shade(C.col,.15),jacketDark:shade(C.col,-.4),shirt:"#efe8da",shirtDark:"#b7ad9e",tie:C.tieC,tieDark:shade(C.tieC,-.3),skinV:sk,stroke:ink,sw:3,pearl:"#f4ead2"})
		+`<path d="M${CX+60},${G.cy+90} C${CX+160},${G.cy+110} ${CX+230},${G.cy+150} ${CX+300},750 L700,750 L700,${G.cy+60}Z" fill="url(#${u}hx2)" opacity=".7"/>`;
	s+=`<path d="${G.neck}" fill="${sk}" ${O}/><g clip-path="url(#${u}nc)"><path d="${G.neckSh}" fill="${sh2}"/><path d="M${CX+G.neckW*.2},0 L700,0 L700,800 L${CX+G.neckW*.1},800Z" fill="${sh1}" opacity=".45"/><path d="${G.neckSh}" fill="url(#${u}hx)" opacity=".3"/></g>`;
	s+=`<path d="${G.ear(-1)}" fill="${sk}" ${O}/><path d="${G.ear(1)}" fill="${sh1}" ${O}/>`;
	s+=`<path d="${G.head}" fill="${sk}"/><g clip-path="url(#${u}hc)">`;
	/* hard cel shadow and hatching */
	s+=`<path d="${G.sh}" fill="${sh1}"/><path d="${G.sh2}" fill="${sh2}" opacity=".55"/><path d="${G.sh2}" fill="url(#${u}hx)" opacity=".22"/><path d="${G.jawSh}" fill="${sh1}" opacity=".45"/>`;
	/* warm life: blush on the cheeks, light on the forehead and the nose */
	s+=[-1,1].map(i=>`<ellipse cx="${CX+i*G.w*.5}" cy="${G.ny-4}" rx="${G.w*.24}" ry="${G.w*.15}" fill="#d4604a" opacity="${P.g==="f"?.3:.2}" filter="url(#${u}bl)"/>`).join("");
	s+=`<ellipse cx="${CX-G.w*.12}" cy="${G.y0+(G.ey-G.y0)*.45}" rx="${G.w*.4}" ry="${G.w*.2}" fill="${shade(sk,.22)}" opacity=".55" filter="url(#${u}bl)"/><ellipse cx="${CX-3}" cy="${G.ey+28}" rx="${G.w*.05}" ry="${G.w*.22}" fill="${shade(sk,.28)}" opacity=".6" filter="url(#${u}bl)"/>`;
	E.forEach((e,i)=>{s+=`<path d="${e.sock}" fill="${sh1}" opacity=".28" filter="url(#${u}bl)"/>`;});
	s+=`<path d="${G.nose.side}" fill="${sh1}"/><path d="${G.nose.under}" fill="${sh2}" opacity=".7"/><path d="${G.mouth.chinSh}" fill="${sh1}" opacity=".7"/>`;
	s+=`<clipPath id="${u}lf"><rect x="0" y="${G.ey-40}" width="${CX-G.w*.45}" height="400"/></clipPath><path d="${G.head}" fill="none" stroke="${rim}" stroke-width="12" opacity=".55" clip-path="url(#${u}lf)"/>`;   /* the neon rim on the left */
	if(B&&B.t==="stubble"){let d="";for(let k=0;k<340;k++){const a=(k*137.5)%360,r=(k*5.9)%(w*.95);d+=`M${(CX+Math.cos(a)*r*1.05).toFixed(1)},${(G.my+Math.sin(a)*r*.55-8).toFixed(1)}h1.4`;}s+=`<clipPath id="${u}bc"><path d="${B.area}"/></clipPath><path d="${d}" stroke="${ink}" stroke-width="1.6" clip-path="url(#${u}bc)"/>`;}
	if(P.age>40)s+=G.mouth.fold.map(d=>`<path d="${d}" stroke="${ink}" stroke-width="2.6" fill="none"/>`).join("");
	if(P.age>55)for(let k=0;k<3;k++)s+=`<path d="M${CX-w*.45},${G.y0+G.K*(66+k*14)} Q${CX},${G.y0+G.K*(58+k*14)} ${CX+w*.4},${G.y0+G.K*(66+k*14)}" stroke="${ink}" stroke-width="1.8" fill="none"/>`;
	s+=`</g><path d="${G.head}" fill="none" ${O}/>`;
	s+=`<path d="${G.nose.tip}" fill="none" stroke="${ink}" stroke-width="2.6"/>`+G.nose.nl.map(d=>`<path d="${d}" stroke="${ink}" stroke-width="3.4" fill="none"/>`).join("")+`<path d="${G.nose.bridgeR}" stroke="${ink}" stroke-width="2" fill="none"/>`;
	const lip=P.g==="f"?(P.lip||"#b0303a"):shade(mix(sk,"#b0503e",.45),-.08);
	s+=`<path d="${G.mouth.up}" fill="${shade(lip,-.2)}" stroke="${ink}" stroke-width="2"/><path d="${G.mouth.lo}" fill="${lip}" stroke="${ink}" stroke-width="2"/><path d="${G.mouth.line}" stroke="${ink}" stroke-width="3.2" fill="none"/>`;
	E.forEach((e,i)=>{s+=`<path d="${e.white}" fill="#f6efe2" stroke="${ink}" stroke-width="1.6"/><circle cx="${e.x+1}" cy="${e.y-1}" r="${G.eh*.78}" fill="${P.eye||"#5a3a22"}" stroke="${ink}" stroke-width="1.6"/><circle cx="${e.x+1}" cy="${e.y-1}" r="${G.eh*.36}" fill="${ink}"/><circle cx="${e.x-2}" cy="${e.y-4}" r="2.8" fill="#fff"/><circle cx="${e.x+3}" cy="${e.y+2}" r="1.2" fill="#fff" opacity=".7"/>
		<path d="${e.lid}" stroke="${ink}" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="${e.crease}" stroke="${ink}" stroke-width="1.8" fill="none"/>`;});
	s+=[-1,1].map(i=>`<path d="${G.brow(i)}" fill="${shade(H.c,-.2)}" stroke="${ink}" stroke-width="1.6"/>`).join("");
	if(P.scar)s+=`<path d="M${CX+w*.55},${G.ey-30} l${w*.18},${w*.55}" stroke="#d6b0a0" stroke-width="5"/><path d="M${CX+w*.55},${G.ey-30} l${w*.18},${w*.55}" stroke="${ink}" stroke-width="1.4"/>`;
	if(B&&B.t!=="stubble"){s+=`<path d="${beardD(B)}" fill="${H.c}" ${O}/><path d="${beardD(B)}" fill="url(#${u}hx)" opacity=".5"/>`;if(B.t!=="moustache")s+=`<path d="${B.mus}" fill="${shade(H.c,-.1)}" stroke="${ink}" stroke-width="2.4"/>`;}
	if(H.front)s+=`<path d="${H.front}" fill="${H.c}" ${O}/>`+H.lines.map(d=>`<path d="${d}" stroke="${ink}" stroke-width="2" fill="none" opacity=".75"/>`).join("")+`<path d="${H.front}" fill="none" stroke="${rim}" stroke-width="5" opacity=".7" clip-path="url(#${u}lf2)"/><clipPath id="${u}lf2"><rect x="0" y="0" width="${CX-G.w*.35}" height="750"/></clipPath>`;
	if(Gl)s+=`<path d="${Gl.L}" fill="${Gl.tint?"#2a3a40":"#fff"}" opacity="${Gl.tint?.75:.15}"/><path d="${Gl.R}" fill="${Gl.tint?"#2a3a40":"#fff"}" opacity="${Gl.tint?.8:.15}"/>`+[Gl.L,Gl.R,Gl.bridge,...Gl.arms].map(d=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="4"/>`).join("")+`<path d="M${CX-G.ex-12},${G.ey-8} l18,-8" stroke="${rim}" stroke-width="3.4"/>`;
	s+=`</g><rect x="44" y="64" width="512" height="642" fill="none" stroke="${ink}" stroke-width="10"/>`;
	return `<svg ${VB} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${s}</svg>`;}
module.exports={luce,banco,manif,inch};
