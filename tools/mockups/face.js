/* one face model, four renderers — mockups for the owner (Session 50) */
const CX=300;
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
	if(f<0){r*=1+f;g*=1+f;b*=1+f;}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f;}
	return "#"+[r,g,b].map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,"0")).join("");}
function mix(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);const c=[16,8,0].map(s=>Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t));return "#"+c.map(x=>x.toString(16).padStart(2,"0")).join("");}
function geo(P){const w=(P.w||112)*1.14,f=P.g==="f",jaw=P.jaw||(f?.62:.8),y0=f?160:154,chin=f?476:486,cy=chin,K=(chin-y0)/377;
	const m=s=>s;const L=[];
	/* head */
	const head=`M${CX},${y0} C${CX+w*.78},${y0} ${CX+w*1.02},${y0+38*K} ${CX+w*1.03},${y0+105*K}
		C${CX+w*1.06},${y0+150*K} ${CX+w*1.05},${y0+200*K} ${CX+w*(f?.97:1)},${y0+245*K}
		C${CX+w*jaw*1.04},${y0+292*K} ${CX+w*(f?.5:.58)},${cy-28} ${CX+w*(f?.26:.32)},${cy-8}
		Q${CX},${cy+8} ${CX-w*(f?.26:.32)},${cy-8}
		C${CX-w*(f?.5:.58)},${cy-28} ${CX-w*jaw*1.04},${y0+292*K} ${CX-w*(f?.97:1)},${y0+245*K}
		C${CX-w*1.05},${y0+200*K} ${CX-w*1.06},${y0+150*K} ${CX-w*1.03},${y0+105*K}
		C${CX-w*1.02},${y0+38*K} ${CX-w*.78},${y0} ${CX},${y0}Z`;
	const ey=y0+(chin-y0)*.47,ex=w*.41,ew=w*(f?.2:.185),eh=f?14:12.5;
	const eye=s=>{const x=CX+s*ex;return {x,y:ey,
		white:`M${x-ew},${ey+1} Q${x-ew*.3},${ey-eh} ${x+ew*.15},${ey-eh*.9} Q${x+ew*.7},${ey-eh*.6} ${x+ew},${ey+1} Q${x+ew*.2},${ey+eh*.75} ${x-ew},${ey+1}Z`,
		lid:`M${x-ew-3},${ey+1} Q${x-ew*.3},${ey-eh-3} ${x+ew*.15},${ey-eh-2.5} Q${x+ew*.75},${ey-eh*.7} ${x+ew+3},${ey+2}`,
		crease:`M${x-ew*.9},${ey-eh-4} Q${x},${ey-eh-13} ${x+ew*.95},${ey-eh-3}`,
		lower:`M${x-ew*.8},${ey+4} Q${x},${ey+eh*.95} ${x+ew*.85},${ey+3}`,
		bag:`M${x-ew*.85},${ey+9} Q${x},${ey+eh*1.9} ${x+ew*.9},${ey+8}`,
		sock:`M${x-ew*1.35},${ey-6} Q${x-ew*.2},${ey-eh*3.1} ${x+ew*1.3},${ey-eh*1.2} Q${x+ew*1.35},${ey+eh*1.4} ${x},${ey+eh*1.6} Q${x-ew*1.3},${ey+eh*1.1} ${x-ew*1.35},${ey-6}Z`};};
	const by=ey-(f?40:34),bw=w*(f?.27:.29),bt=f?6:9;
	const brow=s=>{const a=CX+s*w*.16,b=CX+s*(w*.16+bw*2);return `M${a},${by+5} Q${(a+b)/2},${by-bt-(f?6:3)} ${b},${by+3+(f?-2:2)} Q${(a+b)/2},${by-(f?2:0)} ${a},${by+5+bt*.5}Z`;};
	const ny=ey+(f?62:70),nw=w*(f?.19:.23);
	const nose={bridge:`M${CX-w*.09},${ey-10} C${CX-w*.12},${ey+30} ${CX-w*.15},${ny-30} ${CX-nw*.9},${ny-8}`,
		bridgeR:`M${CX+w*.09},${ey-10} C${CX+w*.13},${ey+30} ${CX+w*.17},${ny-30} ${CX+nw},${ny-6}`,
		tip:`M${CX-nw},${ny-4} Q${CX-nw*1.15},${ny+10} ${CX-nw*.55},${ny+9} Q${CX-nw*.25},${ny+3} ${CX},${ny+8} Q${CX+nw*.25},${ny+3} ${CX+nw*.55},${ny+9} Q${CX+nw*1.15},${ny+10} ${CX+nw},${ny-4}`,
		under:`M${CX-nw*.9},${ny+6} Q${CX},${ny+22} ${CX+nw*.95},${ny+6} Q${CX},${ny+30} ${CX-nw*.9},${ny+6}Z`,
		nl:[`M${CX-nw*.62},${ny+5} q5,-5 10,-1`,`M${CX+nw*.62},${ny+5} q-5,-5 -10,-1`],
		side:`M${CX+w*.09},${ey+5} C${CX+w*.2},${ey+40} ${CX+nw*1.25},${ny-25} ${CX+nw*1.05},${ny+6} L${CX+nw*.4},${ny+8} C${CX+w*.08},${ny-30} ${CX+w*.05},${ey+30} ${CX+w*.05},${ey}Z`,
		hi:`M${CX-w*.03},${ey+10} C${CX-w*.04},${ey+40} ${CX-w*.03},${ny-25} ${CX-w*.01},${ny-2}`};
	const my=ny+(f?34:37),mw=w*(f?.36:.4),ul=f?9:6,ll=f?11:8;
	const mouth={line:`M${CX-mw},${my} Q${CX-mw*.5},${my+2} ${CX},${my+1} Q${CX+mw*.5},${my+2} ${CX+mw},${my}`,
		up:`M${CX-mw},${my} Q${CX-mw*.55},${my-ul*.9} ${CX-mw*.16},${my-ul} Q${CX},${my-ul*.55} ${CX+mw*.16},${my-ul} Q${CX+mw*.55},${my-ul*.9} ${CX+mw},${my} Q${CX},${my+2} ${CX-mw},${my}Z`,
		lo:`M${CX-mw},${my} Q${CX},${my+2} ${CX+mw},${my} Q${CX+mw*.55},${my+ll*1.5} ${CX},${my+ll*1.6} Q${CX-mw*.55},${my+ll*1.5} ${CX-mw},${my}Z`,
		chinSh:`M${CX-mw*.6},${my+ll*2.4} Q${CX},${my+ll*3.3} ${CX+mw*.6},${my+ll*2.4} Q${CX},${my+ll*2.8} ${CX-mw*.6},${my+ll*2.4}Z`,
		fold:[`M${CX-nw*1.25},${ny-2} Q${CX-mw*1.35},${my-8} ${CX-mw*1.2},${my+14}`,`M${CX+nw*1.25},${ny-2} Q${CX+mw*1.35},${my-8} ${CX+mw*1.2},${my+14}`]};
	const ear=s=>{const x=CX+s*w*1.0;return `M${x},${ey-18} C${x+s*24},${ey-34} ${x+s*30},${ey+20} ${x+s*18},${ey+48} C${x+s*10},${ey+64} ${x+s*2},${ey+62} ${x-s*3},${ey+50}Z`;};
	const neckW=w*(f?.42:.56);
	const neck=`M${CX-neckW*.95},${cy-90} C${CX-neckW*.92},${cy-20} ${CX-neckW*1.0},${cy+25} ${CX-neckW*1.5},${cy+62} L${CX+neckW*1.5},${cy+62} C${CX+neckW*1.0},${cy+25} ${CX+neckW*.92},${cy-20} ${CX+neckW*.95},${cy-90}Z`;
	const neckSh=`M${CX-neckW*1.1},${cy-30} Q${CX},${cy+50} ${CX+neckW*1.1},${cy-30} L${CX+neckW*1.1},${cy+5} Q${CX},${cy+75} ${CX-neckW*1.1},${cy+5}Z`;
	const sw=f?190:225;const torso=`M-20,760 C-10,${cy+190} 30,${cy+120} ${CX-sw},${cy+105} C${CX-sw*.6},${cy+88} ${CX-neckW*1.6},${cy+62} ${CX-neckW*1.2},${cy+50} L${CX+neckW*1.2},${cy+50} C${CX+neckW*1.6},${cy+62} ${CX+sw*.6},${cy+88} ${CX+sw},${cy+105} C570,${cy+120} 610,${cy+190} 620,760Z`;
	/* light from the upper left: the right side in shadow */
	const sh=`M${CX+w*.22},${y0} C${CX+w*.5},${y0+60*K} ${CX+w*.62},${y0+120*K} ${CX+w*.58},${y0+180*K} C${CX+w*.52},${y0+240*K} ${CX+w*.6},${y0+300*K} ${CX+w*.3},${cy-20} L${CX+w*.1},${cy+10} L${CX+w*1.4},${cy+10} L${CX+w*1.4},${y0}Z`;
	const sh2=`M${CX+w*.62},${y0+40*K} C${CX+w*.85},${y0+130*K} ${CX+w*.8},${y0+230*K} ${CX+w*.6},${cy-40} L${CX+w*1.4},${cy} L${CX+w*1.4},${y0}Z`;
	const cheek=s=>`M${CX+s*w*.62},${ey+48} Q${CX+s*w*.95},${ey+70} ${CX+s*w*.85},${my+10} Q${CX+s*w*.72},${ey+90} ${CX+s*w*.62},${ey+48}Z`;
	const jawSh=`M${CX-w*.7},${y0+300*K} Q${CX},${cy+40} ${CX+w*.95},${y0+260*K} L${CX+w*1.2},${cy+30} L${CX-w*1.2},${cy+30}Z`;
	const fhHi=`M${CX-w*.55},${y0+60*K} Q${CX-w*.1},${y0+30*K} ${CX+w*.2},${y0+70*K} Q${CX-w*.1},${y0+110*K} ${CX-w*.55},${y0+60*K}Z`;
	const temple=s=>`M${CX+s*w*.9},${y0+120*K} Q${CX+s*w*1.05},${ey} ${CX+s*w*.92},${ey+30} Q${CX+s*w*.8},${ey-30} ${CX+s*w*.9},${y0+120*K}Z`;
	return {K,w,f,y0,cy,head,eye,brow,nose,mouth,ear,neck,neckSh,torso,sh,sh2,cheek,jawSh,fhHi,temple,ey,ex,ew,eh,by,ny,my,mw,neckW};}

/* hair: back layer and front layer, by style */
function hair(G,P){const {w,y0,ey}=G,s=P.hair,c=P.hairC;const hl=y0+(G.cy-y0)*(P.age>55&&P.g==="m"?.26:.17);let back="",front="",lines=[];
	if(s==="slick"){front=`M${CX-w*1.05},${ey-30} C${CX-w*1.12},${y0-10} ${CX-w*.6},${y0-48} ${CX+w*.1},${y0-46} C${CX+w*.8},${y0-42} ${CX+w*1.14},${y0+10} ${CX+w*1.06},${ey-30}
		C${CX+w*1.0},${y0+60} ${CX+w*.7},${hl+8} ${CX+w*.2},${hl} C${CX-w*.3},${hl-6} ${CX-w*.8},${hl+20} ${CX-w*1.05},${ey-30}Z`;
		for(let i=0;i<9;i++){const t=i/8;lines.push(`M${CX-w*(.9-t*1.6)},${hl+4-Math.sin(t*3.14)*10} C${CX-w*(.7-t*1.4)},${y0-10} ${CX-w*(.3-t*.9)},${y0-40} ${CX+w*(.2+t*.6)},${y0-30}`);}}
	else if(s==="short"){front=`M${CX-w*1.04},${ey-36} C${CX-w*1.1},${y0-4} ${CX-w*.55},${y0-34} ${CX},${y0-32} C${CX+w*.6},${y0-34} ${CX+w*1.12},${y0} ${CX+w*1.04},${ey-36}
		C${CX+w*.98},${y0+50} ${CX+w*.6},${hl} ${CX},${hl+2} C${CX-w*.6},${hl} ${CX-w*.98},${y0+50} ${CX-w*1.04},${ey-36}Z`;
		for(let i=0;i<14;i++){const x=CX-w*.95+i*w*.146;lines.push(`M${x},${hl+2} l${(i-7)*.8},-14`);}}
	else if(s==="bald"){front=`M${CX-w*1.04},${ey-20} C${CX-w*1.08},${ey-60} ${CX-w*1.0},${y0+50} ${CX-w*.92},${y0+40} L${CX-w*.98},${ey-10}Z M${CX+w*1.04},${ey-20} C${CX+w*1.08},${ey-60} ${CX+w*1.0},${y0+50} ${CX+w*.92},${y0+40} L${CX+w*.98},${ey-10}Z`;}
	else if(s==="curly"){let d=`M${CX-w*1.08},${ey-24}`;for(let i=0;i<=12;i++){const a=Math.PI*(1+i/12),r=w*1.12;d+=` Q${CX+Math.cos(a-.13)*r*1.12},${y0+80+Math.sin(a-.13)*130} ${CX+Math.cos(a)*r},${y0+80+Math.sin(a)*118}`;}
		front=d+` C${CX+w*.9},${y0+40} ${CX+w*.5},${hl+6} ${CX},${hl} C${CX-w*.5},${hl+6} ${CX-w*.9},${y0+40} ${CX-w*1.08},${ey-24}Z`;}
	else if(s==="long"||s==="waves"){back=`M${CX-w*1.12},${y0+60} C${CX-w*1.4},${y0+200} ${CX-w*1.45},${G.cy+40} ${CX-w*1.5},${G.cy+150} Q${CX},${G.cy+190} ${CX+w*1.5},${G.cy+150} C${CX+w*1.45},${G.cy+40} ${CX+w*1.4},${y0+200} ${CX+w*1.12},${y0+60}Z`;
		front=`M${CX-w*1.1},${G.cy-30} C${CX-w*1.25},${y0+60} ${CX-w*.7},${y0-46} ${CX+w*.05},${y0-44} C${CX+w*.85},${y0-40} ${CX+w*1.25},${y0+60} ${CX+w*1.1},${G.cy-30}
			C${CX+w*1.0},${ey} ${CX+w*.95},${y0+70} ${CX+w*.35},${hl-4} C${CX+w*.1},${hl+30} ${CX-w*.3},${y0+60} ${CX-w*.6},${hl+10} C${CX-w*.95},${y0+90} ${CX-w*1.0},${ey+20} ${CX-w*1.1},${G.cy-30}Z`;
		for(let i=0;i<8;i++){const t=i/7;lines.push(`M${CX+w*(.2+t*.15)},${y0-38+t*8} C${CX+w*(.7+t*.2)},${y0+20} ${CX+w*(1.05+t*.1)},${y0+160} ${CX+w*(1.0+t*.12)},${G.cy-20+t*20}`);
			lines.push(`M${CX-w*(.1+t*.2)},${y0-36+t*8} C${CX-w*(.75+t*.2)},${y0+30} ${CX-w*(1.1+t*.1)},${y0+170} ${CX-w*(1.05+t*.12)},${G.cy-20+t*20}`);}}
	else if(s==="bun"){front=`M${CX-w*1.05},${ey-30} C${CX-w*1.12},${y0-6} ${CX-w*.6},${y0-40} ${CX},${y0-38} C${CX+w*.6},${y0-40} ${CX+w*1.12},${y0-6} ${CX+w*1.05},${ey-30}
		C${CX+w*.95},${y0+50} ${CX+w*.5},${hl-6} ${CX},${hl-12} C${CX-w*.5},${hl-6} ${CX-w*.95},${y0+50} ${CX-w*1.05},${ey-30}Z M${CX+w*.2},${y0-30} a${w*.42},${w*.36} 0 1 1 ${w*.01},0Z`;
		for(let i=0;i<10;i++){const t=i/9;lines.push(`M${CX-w*(1-t*2)},${hl-8} C${CX-w*(.8-t*1.6)},${y0+10} ${CX-w*(.3-t*.6)},${y0-30} ${CX+w*.2},${y0-34}`);}}
	else if(s==="bob"){back=`M${CX-w*1.15},${y0+50} C${CX-w*1.35},${ey+30} ${CX-w*1.3},${G.cy-40} ${CX-w*1.15},${G.cy-10} L${CX+w*1.15},${G.cy-10} C${CX+w*1.3},${G.cy-40} ${CX+w*1.35},${ey+30} ${CX+w*1.15},${y0+50}Z`;
		front=`M${CX-w*1.12},${G.cy-30} C${CX-w*1.25},${y0+40} ${CX-w*.7},${y0-46} ${CX},${y0-44} C${CX+w*.7},${y0-46} ${CX+w*1.25},${y0+40} ${CX+w*1.12},${G.cy-30} C${CX+w*1.0},${ey+20} ${CX+w*.98},${y0+60} ${CX+w*.6},${hl+14} L${CX-w*.75},${hl+18} C${CX-w*.98},${y0+60} ${CX-w*1.0},${ey+20} ${CX-w*1.12},${G.cy-30}Z`;}
	return {back,front,lines,c};}
function beard(G,P){const {w,ny,my,mw,cy}=G;const t=P.beard;if(!t||t==="none")return null;
	const mus=`M${CX-mw*1.05},${my+2} Q${CX-mw*.9},${ny+12} ${CX-mw*.3},${ny+14} Q${CX},${ny+20} ${CX+mw*.3},${ny+14} Q${CX+mw*.9},${ny+12} ${CX+mw*1.05},${my+2} Q${CX+mw*.5},${my-4} ${CX},${my-3} Q${CX-mw*.5},${my-4} ${CX-mw*1.05},${my+2}Z`;
	const full=`M${CX-w*.98},${G.ey+40} C${CX-w*.95},${my-20} ${CX-w*.8},${cy-10} ${CX-w*.3},${cy+22} Q${CX},${cy+38} ${CX+w*.3},${cy+22} C${CX+w*.8},${cy-10} ${CX+w*.95},${my-20} ${CX+w*.98},${G.ey+40}
		C${CX+w*.85},${my-10} ${CX+mw*1.2},${my+30} ${CX},${my+24} C${CX-mw*1.2},${my+30} ${CX-w*.85},${my-10} ${CX-w*.98},${G.ey+40}Z`;
	const goatee=`M${CX-mw*.55},${my+12} Q${CX-mw*.6},${cy-4} ${CX},${cy+10} Q${CX+mw*.6},${cy-4} ${CX+mw*.55},${my+12} Q${CX},${my+20} ${CX-mw*.55},${my+12}Z`;
	const area=`M${CX-w*.97},${G.ey+30} C${CX-w*.95},${my-10} ${CX-w*.7},${cy-12} ${CX-w*.3},${cy-2} Q${CX},${cy+10} ${CX+w*.3},${cy-2} C${CX+w*.7},${cy-12} ${CX+w*.95},${my-10} ${CX+w*.97},${G.ey+30} L${CX+w*.6},${my-30} Q${CX},${ny+4} ${CX-w*.6},${my-30}Z`;
	return {t,mus,full,goatee,area};}
function glasses(G,P){if(!P.glasses)return null;const {ex,ew,ey}=G;const r=P.glasses==="round";const L=CX-ex,R=CX+ex,a=ew*1.45,b=r?ew*1.3:ew*1.05;
	const lens=x=>r?`M${x-a},${ey+2} a${a},${b} 0 1 0 ${a*2},0 a${a},${b} 0 1 0 ${-a*2},0Z`:`M${x-a},${ey-b*.7} Q${x},${ey-b*1.05} ${x+a},${ey-b*.8} Q${x+a*1.05},${ey+b*1.2} ${x+a*.2},${ey+b*1.25} Q${x-a*.95},${ey+b*1.15} ${x-a},${ey-b*.7}Z`;
	return {L:lens(L),R:lens(R),bridge:`M${L+a},${ey-b*.4} Q${CX},${ey-b*.9} ${R-a},${ey-b*.4}`,arms:[`M${L-a},${ey-b*.5} L${L-a-28},${ey-b*.7}`,`M${R+a},${ey-b*.5} L${R+a+28},${ey-b*.7}`],tint:P.glasses==="aviator"};}
function clothes(G,P){const {neckW}=G,cy=G.cy-30,k=P.cloth||"suit";const col=P.clothC||"#1d1d24";
	const lapL=`M${CX-neckW*1.2},${cy+86} L${CX-14},${cy+270} L${CX-80},750 L${CX-170},750 L${CX-neckW*1.55},${cy+150}Z`,lapR=lapL.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g,(m,x,y)=>(600-+x)+","+y);
	const shirt=`M${CX-neckW*1.2},${cy+86} L${CX},${cy+250} L${CX+neckW*1.2},${cy+86} L${CX+neckW*.9},${cy+70} L${CX},${cy+120} L${CX-neckW*.9},${cy+70}Z`;
	const collarL=`M${CX-neckW*.95},${cy+66} L${CX-6},${cy+128} L${CX-neckW*.55},${cy+150} L${CX-neckW*1.25},${cy+96}Z`,collarR=collarL.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g,(m,x,y)=>(600-+x)+","+y);
	const tie=`M${CX-11},${cy+124} L${CX+11},${cy+124} L${CX+16},${cy+150} L${CX+26},${cy+260} L${CX},${cy+290} L${CX-26},${cy+260} L${CX-16},${cy+150}Z`;
	const knot=`M${CX-13},${cy+116} L${CX+13},${cy+116} L${CX+10},${cy+142} L${CX-10},${cy+142}Z`;
	const turtle=`M${CX-neckW*1.08},${cy+20} Q${CX},${cy+50} ${CX+neckW*1.08},${cy+20} L${CX+neckW*1.3},${cy+100} Q${CX},${cy+130} ${CX-neckW*1.3},${cy+100}Z`;
	const open=`M${CX-neckW*1.05},${cy+80} L${CX},${cy+200} L${CX+neckW*1.05},${cy+80}Z`;
	const dress=`M${CX-neckW*1.6},${cy+100} Q${CX},${cy+215} ${CX+neckW*1.6},${cy+100}`;
	return {k,col,lapL,lapR,shirt,collarL,collarR,tie,knot,turtle,open,dress,tieC:P.tieC||"#7a1022"};}
module.exports={CX,geo,hair,beard,glasses,clothes,shade,mix};
