// v236 (Session 117): the first 250 portraits of the gang leaders, and the face in a small frame.
// 1. the files: LOOK_TABLE's first 250 are in the folder, 1000×1200, each worn by exactly one gang leader of his age, by the file name.
// 2. every portrait has a measured face; the cut stays inside the picture and holds the whole face.
// 3. one string, two frames: a narrow frame shows the face, a wide one the whole picture; no frame changes its size.
// 4. in the game: the person page whole, its small frame cut; the tree's circles; the hover card; nothing saved; an old save and 32 days.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const ROOT=path.resolve(__dirname,'../..'),URL='file://'+path.join(ROOT,'GOLDEN_GLOBE.html'),DIR=path.join(ROOT,'images/people');
(async()=>{const H=+(process.env.H||1440);const b=await chromium.launch();let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log("FAIL "+m);}};
const errs=[];const p=await b.newPage({viewport:{width:2560,height:H}});p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.goto(URL);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&window.FACES236);await p.waitForTimeout(800);
await p.evaluate(()=>{pause();document.querySelector('#modal').classList.remove('on');storyShow=function(){};storyDaily=function(){};});
/* 1 */
const rows=fs.readFileSync(path.join(ROOT,'docs/gang_prompts/LOOK_TABLE.csv'),'utf8').split(/\r?\n/).slice(1,251).map(l=>{const m=/^(\d+),\d+,(.+?),([a-z0-9_]+)\.webp,/.exec(l);const q=/,(\d\d),/.exec(l.slice(m[0].length));return {k:m[3],age:+q[1]};});
const size=f=>{const d=fs.readFileSync(f);const i=d.indexOf('VP8 ');if(d.toString('latin1',12,16)==='VP8 ')return (d.readUInt16LE(26)&0x3fff)+"x"+(d.readUInt16LE(28)&0x3fff);if(d.toString('latin1',12,16)==='VP8X')return (1+d.readUIntLE(24,3))+"x"+(1+d.readUIntLE(27,3));return "?"+i;};
const lost=rows.filter(r=>!fs.existsSync(path.join(DIR,r.k+'.webp'))||size(path.join(DIR,r.k+'.webp'))!=="1000x1200").map(r=>r.k);
T(rows.length===250&&!lost.length,"250 files of 1000×1200: "+rows.length+", not so: "+lost.slice(0,5));
let r=await p.evaluate(rows=>{const by={};reg118().rows.forEach(x=>{const s=slug185(x.n);(by[s]=by[s]||[]).push(x);});const o={one:0,age:[],pic:[],no:[]};
	rows.forEach(q=>{const L=by[q.k]||[];if(L.length!==1||kind40(L[0].n)!=="gang"){o.no.push(q.k);return;}o.one++;if(age44(L[0].n)!==q.age)o.age.push(q.k);if(face75(L[0].n).indexOf("/"+q.k+".webp")<0)o.pic.push(q.k);});return o;},rows);
T(r.one===250&&!r.age.length&&!r.pic.length,"each picture is worn by one gang leader of the age it was painted for: "+JSON.stringify(r).slice(0,300));
/* 2 */
const files=fs.readdirSync(DIR).filter(f=>/\.webp$/.test(f)).map(f=>f.slice(0,-5));
r=await p.evaluate(files=>{const F=window.FACES236,o={n:0,no:[],out:[],cut:0,face:[]};files.forEach(k=>{const f=F[k];if(!f){o.no.push(k);return;}o.n++;const c=crop236(k);if(!c)return;o.cut++;const m=/scale\(([\d.]+)\) translate\((-?[\d.]+)px,(-?[\d.]+)px\)/.exec(c),W=100/m[1],x=-m[2],y=-m[3];
	if(x<-.02||y<-.02||x+W>100.1||y+W*1.2>120.1)o.out.push(k);if(f[0]-f[2]/2<x-1||f[0]+f[2]/2>x+W+1||f[1]<y||f[1]+f[2]*.5>y+W*1.2)o.face.push(k);});return o;},files);
T(r.n===files.length&&!r.no.length,"a measured face for every portrait: "+r.n+" of "+files.length+" "+r.no.slice(0,5));
T(!r.out.length&&!r.face.length&&r.cut>=570,"the cut stays inside the picture and holds the face ("+r.cut+" cut): "+JSON.stringify([r.out,r.face]).slice(0,300));
/* 3 */
r=await p.evaluate(()=>{const h=face75("Julio “Sombra” Lopez"),plain=h.replace(" fz236",""),D=document.createElement('div');D.style.cssText="position:fixed;left:0;top:0;z-index:99999";document.body.appendChild(D);
	const box=(w,hh,s)=>{const d=document.createElement('div');d.style.cssText="width:"+w+"px;"+(hh?"height:"+hh+"px":"");d.innerHTML=s;D.appendChild(d);const v=d.querySelector('svg').getBoundingClientRect(),i=d.querySelector('image').getBoundingClientRect();return [Math.round(v.width),Math.round(v.height),+(i.width/v.width).toFixed(1)];};
	const o={has:/fz236/.test(h),twice:zoom236(h)===h,other:zoom236("<b>x</b>")};o.f=[[40,48],[44,44],[72,90],[54,54],[120,0],[320,400],[494,594],[300,0]].map(([w,q])=>[box(w,q,h),box(w,q,plain)]);D.remove();return o;});
T(r.has&&r.twice&&r.other==="<b>x</b>","the cut is written once, and only on a painted portrait");
T(r.f.every(([a,c])=>a[0]===c[0]&&a[1]===c[1]),"no frame changes its size: "+JSON.stringify(r.f));
T(r.f.slice(0,5).every(([a])=>a[2]>=4)&&r.f.slice(5).every(([a,c])=>a[2]===c[2]&&a[2]<1.4),"small frames show the face, large ones the whole picture: "+JSON.stringify(r.f.map(x=>x[0])));
/* 4 */
const meas=()=>p.evaluate(()=>[...document.querySelectorAll('svg.fz236')].map(s=>{const v=s.getBoundingClientRect(),q=s.clientWidth||v.width,t=getComputedStyle(s.querySelector('image')).transform;return v.width>2?[Math.round(q),t!=="none"]:null;}).filter(Boolean));
await p.evaluate(()=>prof24("Julio “Sombra” Lopez"));await p.waitForTimeout(400);r=await meas();
T(r.some(x=>x[0]>300&&!x[1])&&r.some(x=>x[0]<=130&&x[1])&&r.every(x=>x[1]===(x[0]<=130)),"the person page: whole in the large frame, the face in the small one "+JSON.stringify(r));
await p.evaluate(()=>{STK32.length=0;document.querySelector('#modal').classList.remove('on');G.ui.k236=1;delete G.ui.k236;const _k=known118b;window._k236=_k;known118b=()=>true;tree118b("lk");});await p.waitForTimeout(500);r=await meas();
T(r.length>=1&&r.every(x=>x[1]===(x[0]<=130)),"the tree of the Latin Kings: "+r.length+" painted faces, cut in their circles");
await p.screenshot({path:__dirname+'/shots/v236_tree_'+H+'.png'});
await p.evaluate(()=>{known118b=window._k236;STK32.length=0;document.querySelector('#modal').classList.remove('on');});
r=await p.evaluate(async()=>{const im=[...Object.keys(window.FACES236)].filter((k,i)=>i%30===0);let n=0;for(const k of im)n+=await new Promise(q=>{const i=new Image();i.onload=()=>q(i.naturalWidth===1000?1:0);i.onerror=()=>q(0);i.src=urlP185(k);});return [n,im.length];});T(r[0]===r[1],"the pictures load: "+r);
r=await p.evaluate(()=>{const s=JSON.stringify(G);save();return /236/.test(Object.keys(G).join())||/fz236/.test(s);});T(!r,"nothing of it is saved");
await p.reload();await p.waitForFunction(()=>typeof G!=='undefined'&&G&&window.FACES236);await p.waitForTimeout(800);
r=await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');const d=Math.floor(G.t);for(let i=0;i<32;i++){G.t+=1;dayTick(Math.floor(G.t));}return Math.floor(G.t)-d;});T(r===32,"a saved game loads and plays 32 days");
T(!errs.length,"no page errors "+errs.join(" | "));console.log(`v236: ${ok} ok, ${bad} failed`);await b.close();process.exit(bad?1:0);})();
