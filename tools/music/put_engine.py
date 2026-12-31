"""Puts tools/music/engine.js into the game: every song plays on the new engine, old saves too.

  python3 tools/music/put_engine.py                      the game file of the repo
  python3 tools/music/put_engine.py <game file>          another copy
  python3 tools/music/put_engine.py <game file> --tests  brings v306.js and v321c.js in line too (tools/tests beside this folder)

Can be run again after a change in engine.js: it replaces the engine that is there. The 7 MB of instruments (#ggs321c) are not touched.
A place it does not find stops it before anything is written.
"""
import os,re,sys
here=os.path.dirname(os.path.abspath(__file__));root=os.path.join(here,'..','..')
args=[a for a in sys.argv[1:] if a[:2]!='--'];game=args[0] if args else os.path.join(root,'GOLDEN_GLOBE.html')
s=open(game,encoding='utf-8',newline='').read();n0=len(s)
# comments stay out of the game; a tab before each const and let, so that names328 does not take the engine's names for the game's
eng='\n'.join('\t'+l if re.match('(const|let|var) ',l) else l for l in open(os.path.join(here,'engine.js'),encoding='utf-8').read().split('\n') if l.strip() and not l.lstrip().startswith('//'))
if '</script' in eng: sys.exit('engine.js holds a closing script tag')
def once(old,new,what):
    global s
    if new in s: print('  already there:',what);return
    if s.count(old)!=1: sys.exit(f'STOP, nothing written: {what} found {s.count(old)} times')
    s=s.replace(old,new);print('  done:',what)
# 1. the engine
a=s.find('window.GGMusic=(()=>{');b=s.find('</script>',a)
if a<0 or s.count('window.GGMusic=')!=1: sys.exit('STOP, nothing written: the old engine is not there once')
s=s[:a]+eng+'\n'+s[b:];print('  done: the engine')
# 2. signs for the four new instruments
once('const IC321C={drum:','const IC321C={pluck:"🎛️",fm:"🎹",stab:"🎛️",whistle:"🎛️",drum:','signs in the player')
# 3. the short beat behind a song's name and on the bars of the label: two bars of the new engine instead of the tones of v306
new='''function beat306(g,id){if(!au304())return 0;const now=performance.now();if(now<PL306.t||U321C.p&&U321C.p.live())return 0;const k=GGMusic.genreKeys[g]?g:"pop",f=id&&find290(id),s=f&&f.k==="al"&&list321c(f)[0]||f,d=GGMusic.beat(s?song321c(s):{genre:k,sub:Math.floor(frac(G.seed,"be306",k,Math.floor(G.t))*10),level:3,seed:1+Math.floor(frac(G.seed,"bs306",k,Math.floor(G.t))*1e6)},V321C.vol*gain307());
	PL306.t=now+d*1000;PL306.g=k;document.body.classList.add("play306");clearTimeout(PL306.x);PL306.x=setTimeout(()=>document.body.classList.remove("play306"),d*1000);return d;}
'''
if new in s: print('  already there: the short beat')
else:
    m=re.findall(r'function beat306\(g\)\{.*?return n\*s;\}\n',s,re.S)
    if len(m)!=1: sys.exit(f'STOP, nothing written: beat306 found {len(m)} times')
    s=s.replace(m[0],new);print('  done: the short beat')
    m=re.findall(r'const BT306=\{.*?\};?\n',s)
    if len(m)!=1: sys.exit(f'STOP, nothing written: BT306 found {len(m)} times')
    s=s.replace(m[0],'')
once('beat306(t.dataset.bt306||gen306(t.dataset.so290));','beat306(t.dataset.bt306||gen306(t.dataset.so290),t.dataset.so290);','a click on a song plays that song')
once('function eq306(g){const D=BT306[g]?g:"hip"','function eq306(g){const D=GGMusic.genreKeys[g]?g:"hip"','the bars')
if 'BT306' in s: sys.exit('STOP, nothing written: BT306 is still used somewhere')
open(game,'w',encoding='utf-8',newline='').write(s);print(f'{game}: {n0:,} -> {len(s):,} characters')
if '--tests' in sys.argv:
    t=os.path.join(root,'tools','tests')
    def fix(f,L):
        p=os.path.join(t,f);x=open(p,encoding='utf-8',newline='').read()
        for o,w in L:
            if w in x: continue
            if x.count(o)!=1: print('  LOOK YOURSELF:',f,'|',o[:70]);continue
            x=x.replace(o,w)
        open(p,'w',encoding='utf-8',newline='').write(x);print('  test in line:',f)
    fix('v321c.js',[('K=["Intro","Verse","Chorus","Bridge","Outro"]','K=["Intro","Verse","Pre-chorus","Chorus","Solo","Bridge","Outro"]'),
        ('r.pt==="Intro"&&','r.q.some(x=>x[1]===r.pt)&&')])
    fix('v306.js',[('window.TN = 0; const f = tone304; tone304 = function () { TN++; return f.apply(this, arguments); };','window.TN = 0; const f = GGMusic.beat; GGMusic.beat = function () { TN++; return f.apply(this, arguments); };'),
        ("pl[0] > 20 &&","pl[0] === 1 &&"),
        ('Object.keys(GEN287).map(g => [g, !!BT306[g], BT306[g] && BT306[g].slice(1, 4).every(x => x.length === 16)])','Object.keys(GEN287).map(g => [g, !!GGMusic.genreKeys[g], GGMusic.styles[GGMusic.genreKeys[g]].length === 10])'),
        ('Object.values(BT306).map(x => JSON.stringify(x))','Object.keys(GEN287).map(g => GGMusic.genreKeys[g])')])
