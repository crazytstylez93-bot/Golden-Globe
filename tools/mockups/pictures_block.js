/* Try-out for docs/PICTURE_PLAN.md: the picture beside the text, the fan of pictures, PULL INFO.
   Runs on v349 (tools/mockups/README of the plan). Suffix PX = the version's own number. */
const VPX={act:"act_",trv:"trv_",voy:"voy_",hom:"hom_",max:12,fan:7}; /* [PROPOSED] */
const VIEWPX=[["out","🏠","Outside"],["live","🛋️","Living room"],["best","✨","Best room"],["land","🌳","Garden or view"],["air","🚁","From the air"],["night","🌙","At night"]];
const PHPX=[["ph0","📋","Drawings"],["ph1","📐","The plan"],["ph2","🚧","Groundwork"],["ph3","🏗️","Going up"],["ph4","🏙️","Open"],["in","✨","Inside"]];
function vPXFix(g){if(!g)return g;const V=g.vPX=g.vPX||{};V.gal=V.gal||{};V.seq=V.seq||0;return g;}
function galPX(k){return vPXFix(G).vPX.gal[k]||[];}
const keyPX=k=>"gal:"+G.seed+":"+k;
function sqPX(file,ic){const ok=HAVE181[file]===1;return `<div class="sqPX${ok?"":" no"}" data-sqpx="${esc(file)}">${ok?`<img src="${url181(file)}" alt="" onerror="this.remove()">`:""}<i>${ic}</i></div>`;}

/* 1 · an activity: the picture left, the flair right */
{const _a=actPop83;actPop83=function(kind,id){const m=_a.apply(this,arguments);try{const x=act83(kind,id),P=$("#modal .ac83p"),b=P&&P.querySelector(".bd62");if(b&&x&&!b.querySelector(".sqPX")){const r=document.createElement("div");r.className="txPX";while(b.firstChild)r.appendChild(b.firstChild);
	b.classList.add("rowPX");b.insertAdjacentHTML("afterbegin",sqPX(VPX.act+String(x.kind==="n"?x.raw:x.id).toLowerCase(),(MODE33[x.mode]||MODE33.solo)[0]));b.appendChild(r);}}catch(e){console.warn("vPX act",e);}return m;};}

/* 2 · a trip, a voyage, a stay: the picture left, the set-up right */
const TYPX={villa:"villa",beach:"beach",pent:"pent",ranch:"ranch",chalet:"villa"};
function homeFilePX(t,tier){return VPX.hom+t+"_"+tier;}
{const _r=rev43b;rev43b=function(){const r=_r.apply(this,arguments);try{const S=BLD43B&&src43b(BLD43B),P=$("#modal .rv43b");if(!S||!P||P.querySelector(".tvPX"))return r;
	let box;if(S.k==="est"){const h=G.v43b.homes.find(z=>z.id===BLD43B.id)||S.home||{},o=h.v52&&own52(h.v52),f=o?homeFilePX(o.L.t,o.L.tier):homeFilePX(TYPX[h.k]||"villa",Math.max(h.k==="villa"?1:2,h.tier||2));
		box=o?picBox("estate52:"+o.L.id,sqPX(f,"🏡"),"sqPX"):sqPX(f,"🏡");}
	else box=sqPX((S.k==="voy"?VPX.voy:VPX.trv)+BLD43B.id,S.k==="voy"?"🛳️":"✈️");
	const w=document.createElement("div");w.className="tvPX";const R=document.createElement("div");R.className="txPX";const tk=P.querySelector(".tk43b"),sea=P.querySelector(".sea43b"),ln=P.querySelector(".lines");tk.after(w);w.innerHTML=box;w.appendChild(R);if(sea)R.appendChild(sea);R.appendChild(ln);
	const p=tk.querySelector("p");if(p)p.innerHTML=p.innerHTML.replace("· 1 people","· 1 person");picFill(w);}catch(e){console.warn("vPX trip",e);}return r;};rev43b=stack32(rev43b,()=>"r43b");}

/* 3 · the fan: pictures laid over each other, a + at the end */
function fanPX(k,t){const L=galPX(k),S=L.slice(0,VPX.fan);return `<div class="fwPX" data-fwpx="${esc(k)}"><div class="fhPX">${k62("PICTURES"+(L.length?" · "+L.length:""))}<button class="btn62" data-pipx="${esc(k)}">📥 PULL INFO</button></div>
	<div class="fanPX">${S.map((n,i)=>`<button class="cdPX${i===S.length-1?" enPX":""}" style="--r:${[-3,2,-1.5,3,-2,1.5,-2.5][i%7]}deg" data-gopx="${i}">${picBox(keyPX(k)+":"+n,"🖼️","")}${i===S.length-1&&L.length>S.length?`<b>+${L.length-S.length}</b>`:""}</button>`).join("")}${L.length<VPX.max?`<label class="cdPX plPX" data-tip="Add pictures: choose, drop or paste them (Ctrl + V).">＋<input type="file" accept="image/*" multiple hidden></label>`:""}</div></div>`;}
async function addPX(k,files,done){const V=vPXFix(G).vPX,L=V.gal[k]=V.gal[k]||[];for(const f of [...files]){if(L.length>=VPX.max){toast("Twelve pictures is the most.");break;}if(!/^image\//.test(f.type))continue;const n=++V.seq;await GGPics.put(keyPX(k)+":"+n,f);L.push(n);}save(true);done&&done();}
let PASTEPX=null;document.addEventListener("paste",e=>{const F=[...((e.clipboardData||{}).files||[])].filter(f=>/^image\//.test(f.type));if(F.length&&PASTEPX&&document.querySelector(`[data-fwpx="${CSS.escape(PASTEPX.k)}"]`)){e.preventDefault();addPX(PASTEPX.k,F,PASTEPX.re);}});
function bindFanPX(root,k,re){const w=root.querySelector(".fwPX");if(!w)return;PASTEPX={k,re};picFill(w);w.querySelector("input")&&(w.querySelector("input").onchange=e=>addPX(k,e.target.files,re));
	w.rePX=re;w.ondragover=e=>e.preventDefault();w.ondrop=e=>{e.preventDefault();addPX(k,e.dataTransfer.files,re);};
	w.querySelectorAll("[data-gopx]").forEach(b=>b.onclick=()=>viewPX(k,+b.dataset.gopx));w.querySelector("[data-pipx]").onclick=()=>pullPX(k);}

/* BACK gives the older card as it stood: draw its fan and its main picture again */
{const _b=back110;back110=function(){const r=_b.apply(this,arguments);setTimeout(()=>{try{const P=$("#modal.on > .pop"),w=P&&P.querySelector(".fwPX");if(!w)return;const k=w.dataset.fwpx,re=w.rePX,h=w.parentNode;w.insertAdjacentHTML("beforebegin",fanPX(k));w.remove();bindFanPX(h,k,re);picFill(P);}catch(e){console.warn("vPX back",e);}},60);return r;};}

/* 4 · the viewer: go between them, frame one, make it the main picture */
function viewPX(k,i,again){const L=galPX(k);if(!L.length){back110&&$("#modal").classList.remove("on");return;}i=(i+L.length)%L.length;const X=thingPX(k),pk=keyPX(k)+":"+L[i];
	const m=pop62("gv:"+k,{ic:"🖼️",kick:"PICTURES · "+(i+1)+" / "+L.length,title:esc(X.name),w:980,cls:"gvPX",body:`<div class="bvPX"><button class="arPX" data-dpx="-1">◀</button>${picBox(pk,"🖼️","bigPX")}<button class="arPX" data-dpx="1">▶</button></div><div class="thPX">${L.map((n,j)=>`<button class="${j===i?"on":""}" data-jpx="${j}">${picBox(keyPX(k)+":"+n,"","")}</button>`).join("")}</div>`,
		foot:`<span>${btn62("✎ FRAME","","edPX")} ${X.main?btn62("★ MAIN PICTURE","","mnPX"):btn62("★ PUT FIRST","","mnPX")} ${btn62("REMOVE","rd62","rmPX")}</span>${btn62("CLOSE","","clPX")}`},!!again);
	picFill(m);const go=j=>viewPX(k,j,true);m.querySelectorAll("[data-dpx]").forEach(b=>b.onclick=()=>go(i+ +b.dataset.dpx));m.querySelectorAll("[data-jpx]").forEach(b=>b.onclick=()=>go(+b.dataset.jpx));
	m.onkeydown=null;$("#clPX").onclick=()=>m.classList.remove("on");$("#edPX").onclick=()=>picEditor(m.querySelector(".bigPX"),pk,()=>go(i));
	$("#rmPX").onclick=()=>{const n=L[i];GGPics.del(keyPX(k)+":"+n);L.splice(i,1);delete (G.pics||{})[pk];save(true);if(L.length)go(Math.min(i,L.length-1));else m.classList.remove("on");};
	$("#mnPX").onclick=async()=>{if(X.main){const b=await (await fetch(await GGPics.url(pk))).blob();await GGPics.put(X.main,b);delete (G.pics||{})[X.main];toast("★ The main picture.");}else{L.unshift(L.splice(i,1)[0]);go(0);}save(true);};}
document.addEventListener("keydown",e=>{const m=$("#modal.on .gvPX");if(!m||m.querySelector(".pbar12"))return;const d=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(d){const b=m.querySelector(`[data-dpx="${d}"]`);if(b){e.preventDefault();b.click();}}});

/* 5 · PULL INFO: a finished ChatGPT prompt out of the thing's own facts */
const OILPX="Paint it as an oil painting on canvas: realistic and finely detailed, with rich oily paint and soft visible brush strokes, like a still from an expensive new crime series. Warm lamps, deep dark shadows, espresso brown and antique gold around the true colours of the place.",
	NOTPX="Everything is of the year 2026: new cars, modern lamps, clothes and haircuts of today. Nothing retro, no sepia, no 1970s look. No text, letters, numbers, logos, flags or watermark. No border, no recognisable real people. Square format, 1024x1024, the main subject in the middle.";
function thingPX(k){const [t,...r]=k.split("/"),id=r.join("/");if(t==="est"){const o=G.v52.own.find(z=>z.L.id===id),L=o?o.L:market52().find(z=>z.id===id);return L?{t,L,name:L.n,main:"estate52:"+L.id}:{t,name:"Estate"};}
	const A=pjFind62(id);return A?{t,p:A.p,name:A.p.name}:{t,name:"Project"};}
const lowPX=s=>String(s||"").replace(/^[A-Z](?=[a-z\s-])/,c=>c.toLowerCase()).replace(/[.\s]+$/,"");
const WEPX=["","a simple, low-cost","a decent middle-class","a high-end","a luxury","an extremely rich, world-class"];
const GNPX={row:"townhouse",sfh:"house",dup:"double house for two families",apt:"apartment",floor:"apartment that fills a whole floor",cplx:"apartment building",villa:"villa",beach:"beach house",pent:"penthouse",ranch:"ranch"};
function sitePX(s){return String(s||"").split("·")[0].trim().toLowerCase();}
const OUTPX=/pool|garden|terrace|court|tower|helipad|patio|deck|fountain|dock|balcon|stable|vineyard|guest (house|suite)|gate|beach|roof|porch|yard|orchard|bridge|pavilion|barbecue|lighting/i;
function textPX(X,v){const up=s=>s.replace(/^./,c=>c.toUpperCase());if(X.t==="est"){const L=X.L,d=det52(L),inR=/^(apt|floor)$/.test(L.t),room=re=>d.rooms.find(z=>re.test(z.n)),fe=d.fe.map(f=>lowPX(f[3])),fo=fe.filter(z=>OUTPX.test(z)),fi=fe.filter(z=>!OUTPX.test(z)),li=a=>a.length>1?a.slice(0,-1).join(", ")+" and "+a[a.length-1]:a[0]||"",
		what=`${WEPX[L.tier]} ${GNPX[L.t]}${L.t==="cplx"&&d.units?` with ${d.units} homes`:""} in ${placeTxt52(L).replace(/, USA$/,", United States")}`,sea=d.pl.coast?" The sea is close.":"",lot=d.out.u==="acres"?`${d.out.v} acres of ground`:`${num(d.out.v)} ${d.out.u}`,real=" The street, the light and the plants are as they really are in that place."+sea,
		liv=room(/living|lounge|great/i)||room(/unit/i)||d.rooms[0],best=room(/cinema|wine|spa|penthouse|library|study/i)||d.rooms[d.rooms.length-1];
		const S={out:`${what}. ${inR?"Seen from the street in the evening: the whole building, the windows of this home warmly lit.":`Seen whole from the front in the evening, with ${lot}.`}${!inR&&fo.length?` You can see: ${li(fo.slice(0,3))}.`:""}${real}`,
			live:`The ${lowPX(liv.n)} of ${what}. ${liv.d}${fi.length?` This home also has: ${li(fi.slice(0,3))}.`:""} Evening behind the windows.${sea}`,
			best:`The finest room of ${what}: the ${lowPX(best.n)}. ${best.d} Seen wide and clear from eye height.`,
			land:inR||L.t==="pent"?`The view from the ${L.t==="pent"?"roof terrace":"balcony"} of ${what}, a set table in front, the real city below.${sea}`:`The grounds of ${what}: ${lot}, ${li(fo.slice(0,3))||"garden, terrace and lamps"}, the house glowing behind.${real}`,
			air:`${what}. Seen from the air in the evening, with the whole neighbourhood around it.${real}`,
			night:`${what}. Seen at night after rain from across the street, a dark new car waiting in front, warm light in a few windows.${real}`};
		return up(S[v]);}
	const p=X.p,K=PKBY[p.kind]||{lab:"building"},Z=((PSIZE[p.size]||{}).lab||p.size).toLowerCase(),it=`The project: ${lowPX(K.lab.replace(/ *\(.*\)$/,""))} in ${p.pn}, ${Z==="medium"?"medium-sized":Z}.${p.site?` It is built on ${sitePX(p.site)}.`:""} `;
	return it+{ph0:"An architect's table at night with a beautiful white model of it, drawings and a coffee, two people bending over it.",
		ph1:"The empty land before the work begins, measuring poles, a surveyor with a slim tablet at sunset.",ph2:"The groundwork: a deep pit, diggers, concrete trucks and workers in helmets under floodlights.",
		ph3:"Half built: steel and cranes against the evening sky, sparks, lifts and scaffolding.",ph4:"Finished and open on its first evening: all lights on, people walking in, new cars in front.",
		in:"Inside, finished, on a busy evening: the heart of the place, full of people and warm light."}[v];}
const fullPX=(X,v)=>textPX(X,v)+" Set in the present day, the year 2026. "+OILPX+" "+NOTPX;
let VPICK=null;
function pullPX(k,again){const X=thingPX(k),V=X.t==="est"?VIEWPX:PHPX,now=X.t==="est"?"out":"ph"+Math.max(0,Math.min(4,prjPhase(X.p,PMON())));if(!again)VPICK=now;const one=()=>fullPX(X,VPICK),
	all=()=>`Make ${V.length} square pictures of the same ${X.t==="est"?"home":"project"}, one picture for each message. Keep the building the same in all of them. When I write “next”, make the next one.\n\n`+V.map((z,i)=>`PICTURE ${i+1} · ${z[2]}\n${fullPX(X,z[0])}`).join("\n\n");
	const m=pop62("pi:"+k,{ic:"📥",kick:"PULL INFO",title:esc(X.name),w:980,cls:"piPX",body:`<div class="vwPX">${V.map(z=>`<button class="btn62 ${z[0]===VPICK?"on":""}" data-vpx="${z[0]}">${z[1]} ${z[2]}</button>`).join("")}</div><div class="ptPX" tabindex="0">${esc(one())}</div>`,
		foot:`<span></span><span>${btn62("CLOSE","","clPX")} ${btn62("COPY ALL "+V.length,"","caPX")} ${btn62("📋 COPY THIS ONE","go62","coPX")}</span>`},!!again);
	const cp=async s=>{try{await navigator.clipboard.writeText(s);}catch(e){const t=document.createElement("textarea");t.value=s;document.body.appendChild(t);t.select();document.execCommand("copy");t.remove();}toast("📋 Copied: paste it in ChatGPT.");};
	m.querySelectorAll("[data-vpx]").forEach(b=>b.onclick=()=>{VPICK=b.dataset.vpx;pullPX(k,true);});$("#coPX").onclick=()=>cp(one());$("#caPX").onclick=()=>cp(all());$("#clPX").onclick=()=>m.classList.remove("on");}

/* 6 · on the estate's file and in the project's window */
{const _e=est52;est52=function(key){const r=_e.apply(this,arguments);try{const P=$("#modal .es52"),o=String(key).startsWith("o:")?own52(String(key).slice(2)):null,L=o?o.L:findL52(String(key).slice(2));if(!P||!L)return r;
	const ph=P.querySelector(".pic52 .ph12"),f=homeFilePX(L.t,L.tier);if(ph&&HAVE181[f]===1)ph.innerHTML=`<img class="hm305" src="${url181(f)}" alt="">`;
	const pn=P.querySelector(".pn52");if((G.ui.t52||"desc")==="desc"&&pn&&!pn.querySelector(".fwPX")){pn.insertAdjacentHTML("beforeend",fanPX("est/"+L.id));bindFanPX(pn,"est/"+L.id,()=>est52(key));}}catch(e){console.warn("vPX est",e);}return r;};}
{const _p=prjWindow88;prjWindow88=function(id){const r=_p.apply(this,arguments);const put=()=>{const a=$("#modal .pjw88 .pa88");if(a&&!a.querySelector(".fwPX")){a.insertAdjacentHTML("beforeend",fanPX("prj/"+id));bindFanPX(a,"prj/"+id,()=>{const w=a.querySelector(".fwPX");if(w)w.remove();put();});}};
	try{put();new MutationObserver((_,ob)=>{if(!$("#modal .pjw88"))ob.disconnect();else put();}).observe($("#modal"),{childList:true});}catch(e){console.warn("vPX prj",e);}return r;};prjWindow=prjWindow62=stack32(prjWindow88,id=>"pj:"+id);}

document.head.insertAdjacentHTML("beforeend",`<style>
.sqPX{position:relative;aspect-ratio:1;border:2px solid var(--l2);border-radius:var(--r3);overflow:hidden;background:radial-gradient(circle at 50% 40%,#3a2614,#120a07);box-shadow:inset 0 0 40px #000a,0 6px 18px #0009;align-self:start}
.sqPX>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1}.sqPX>i{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:72px;opacity:.5}
.sqPX .ph12>.sqPX{position:absolute;inset:0;border:0}
.rowPX{display:grid;grid-template-columns:300px minmax(0,1fr);gap:var(--s4)}.rowPX .ds83{font-size:19px;padding-top:0}.rowPX .txPX{display:flex;flex-direction:column;justify-content:space-between;min-width:0}
.tvPX{display:grid;grid-template-columns:340px minmax(0,1fr);gap:var(--s4);padding:var(--s3) var(--s4) 0}.tvPX .txPX{min-width:0}.tvPX .lines{padding:0!important}
.sea43b .rt{stroke:#7fb4e6}.sea43b circle{stroke:#7fb4e6}.sea43b text{fill:#f3e3b5;font-size:22px}
.fwPX{margin-top:var(--s3)}.fhPX{display:flex;align-items:center;justify-content:space-between;gap:var(--s2);margin-bottom:var(--s2)}
.fanPX{display:flex;padding:var(--s2) 0 var(--s2) 6px;height:184px}
.cdPX{all:unset;box-sizing:border-box;position:relative;cursor:pointer;flex:0 1 118px;min-width:40px;height:160px;transition:transform .15s}.cdPX:last-child,.cdPX.enPX{flex:none;width:160px}
.cdPX>.pic12{position:absolute;left:0;top:0;width:160px;height:160px;aspect-ratio:1;border:3px solid #e9d9ac;border-radius:var(--r2);box-shadow:-6px 6px 16px #000b;transform:rotate(var(--r))}
.cdPX:hover{z-index:5;transform:translateY(-6px)}.cdPX:focus-visible>.pic12{outline:3px solid #ffe08a}.cdPX>b{position:absolute;left:110px;top:120px;background:#120a07;color:#ffe08a;border-radius:var(--r2);padding:2px 8px}
.plPX{display:grid;place-items:center;border:2px dashed var(--l3,#c9a24a);border-radius:var(--r2);font-size:54px;color:#e6c46c;margin-left:18px;background:#1a100a}.plPX:first-child{margin-left:0}
.bvPX{display:grid;grid-template-columns:54px minmax(0,1fr) 54px;gap:var(--s3);align-items:center}.bigPX{aspect-ratio:1!important;height:min(560px,52vh);justify-self:center;border:3px solid var(--l2);border-radius:var(--r3)}
.arPX{all:unset;cursor:pointer;height:120px;display:grid;place-items:center;font-size:30px;color:#f3e3b5;border:1px solid var(--l2);border-radius:var(--r2);background:var(--card)}.arPX:hover{background:#c9a24a33}
.thPX{display:flex;justify-content:center;gap:var(--s2);margin-top:var(--s3)}.thPX button{all:unset;cursor:pointer;width:64px;opacity:.6}.thPX button.on{opacity:1;outline:2px solid #ffe08a;border-radius:var(--r1)}.thPX .pic12{aspect-ratio:1}
.vwPX{display:flex;flex-wrap:wrap;gap:var(--s2);margin-bottom:var(--s3)}.vwPX .on{background:linear-gradient(#e3be5e,#b8892c)!important;color:#1d1208!important}
.ptPX{font:16px/1.55 Georgia,serif;color:#f3e3b5;padding:var(--s3) var(--s4);border:1px solid var(--l2);border-radius:var(--r2);background:#120a07;user-select:text}
@media (prefers-reduced-motion:reduce){.cdPX{transition:none}}
</style>`);
