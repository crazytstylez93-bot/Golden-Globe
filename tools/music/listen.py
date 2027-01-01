"""The listening page: all 100 styles, new engine against the old one. Not part of the game.
  python3 tools/music/listen.py <game file with the instruments> <out.html> [<game file with the old engine>]"""
import os,re,sys
h=os.path.dirname(os.path.abspath(__file__));g=open(sys.argv[1],encoding='utf-8').read()
a=g.index('<script type="application/json" id="ggs321c">');data=g[a:g.index('</script>',a)+9];old=''
if len(sys.argv)>3:
    o=open(sys.argv[3],encoding='utf-8').read();b=o.index('window.GGMusic=(()=>{');old='<script>'+o[b:o.index('</script>',b)].replace('window.GGMusic=','window.OLDM=')+'</script>'
page='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Golden Globe: the new music engine</title>
<style>:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#120a0e;color:#f3e6cf;font:20px/1.4 Georgia,serif;padding:16px 16px 210px}h1{font-size:28px;margin:0 0 12px;color:#ffdf94}
.g{margin:0 0 18px}.g h2{font-size:22px;margin:0 0 8px;color:#ffc94a}.r{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}button{font:inherit;color:inherit;background:#23131b;border:1px solid #6b4a2a;border-radius:8px;padding:10px 12px;cursor:pointer;text-align:left;min-height:48px}button:hover{border-color:#ffdf94}button.on{background:#5a2440;border-color:#ff74c6}
#p{position:fixed;left:0;right:0;bottom:0;background:#1b0e15;border-top:2px solid #ffc94a;padding:12px 16px}#t{font-size:24px;color:#ffe9b0}#i{color:#cdb58c;min-height:28px}#b{height:10px;background:#3a2130;border-radius:5px;margin:8px 0;overflow:hidden}#b i{display:block;height:100%;width:100%;background:#ff74c6;transform-origin:left;transform:scaleX(0)}#c{display:flex;flex-wrap:wrap;gap:8px}</style>
<h1>The new music engine: all 100 styles</h1><div id="l"></div><div id="p"><div id="t">Pick a style</div><div id="i"></div><div id="b"><i></i></div><div id="c"><button id="ag">▶ Again</button><button id="nx">🎲 Another song</button><button id="ln">Full song</button><button id="lv">Legend</button><button id="ol">New engine</button><button id="st">■ Stop</button></div></div>
'''+data+old+'<script>'+open(os.path.join(h,'engine.js'),encoding='utf-8').read()+'''</script><script>
const $=q=>document.querySelector(q),LV=["Rookie","Rising","Star","Legend"];let cur=null,seed=1,len=60,lv=3,old=0,P=null,no=0;if(!window.OLDM)$("#ol").remove();
$("#l").innerHTML=Object.entries(GGMusic.genreKeys).map(([k,n])=>`<div class="g"><h2>${n}</h2><div class="r">${GGMusic.styles[n].map((s,i)=>`<button data-k="${k}" data-i="${i}">${s.name.replace("&","&amp;")}</button>`).join("")}</div></div>`).join("");
async function play(){if(!cur)return;const id=++no,E=old?OLDM:GGMusic;GGMusic.stop();if(window.OLDM)OLDM.stop();document.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("on",b.dataset.k===cur.k&&+b.dataset.i===cur.i));const x={genre:cur.k,sub:cur.i,level:lv,seed},S=E.makeSong(x.genre,x.sub,lv,seed);$("#t").textContent=S.name+" · song "+seed;$("#i").textContent="…";const q=await E.start(x,{len,vol:.75});if(id!==no||!q)return;P=q;const I=E.parts(S).join(", ");
 (function f(){if(P!==q||!q.live())return;const t=q.now(),s=(q.ev.sections||[]).filter(z=>z[0]<=t).pop();$("#b i").style.transform=`scaleX(${Math.min(1,Math.max(0,t/len))})`;$("#i").textContent=(s?s[1]+" · ":"")+S.bpm+" beats a minute · "+I;requestAnimationFrame(f)})()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.k){cur={k:b.dataset.k,i:+b.dataset.i};play()}
 if(b.id==="ag")play();if(b.id==="nx"){seed++;play()}if(b.id==="ln"){len=len===60?15:60;b.textContent=len===60?"Full song":"Clip";play()}if(b.id==="lv"){lv=(lv+3)%4;b.textContent=LV[lv];play()}if(b.id==="ol"){old=1-old;b.textContent=old?"Old engine":"New engine";play()}if(b.id==="st"){no++;P=null;GGMusic.stop();if(window.OLDM)OLDM.stop()}});
</script></html>'''
open(sys.argv[2],'w',encoding='utf-8').write(page);print(sys.argv[2],len(page))
