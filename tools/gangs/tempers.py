#!/usr/bin/env python3
"""v261: writes the temper of every organisation (tempers.txt) into the game as `const TMN261={…};`. Every gang of gangs_1..4.txt must stand in it once.
  python3 tools/gangs/tempers.py"""
import json,os,sys
R=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,R+'/..')
import gang_prompts as g
T={}
for l in open(R+'/tempers.txt',encoding='utf-8'):
    if l.startswith('#') or ':' not in l:continue
    k,v=l.split(':',1)
    for n in v.split(';'):
        n=n.strip().replace("'",'’')
        if not n:continue
        if n in T:raise SystemExit('twice: '+n)
        T[n]=k.strip()
miss=[n for n in g.G if n.replace("'",'’') not in T]
if miss:raise SystemExit('no temper: '+'; '.join(miss))
D={}
for n,k in T.items():D.setdefault(k,[]).append(n)
if __name__=='__main__':
    f=os.path.join(R,'..','..','GOLDEN_GLOBE.html');s=open(f,encoding='utf-8').read();a=s.index('const TMN261={');b=s.index('\n',a)
    s=s[:a]+'const TMN261='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';'+s[b:];open(f,'w',encoding='utf-8').write(s)
    print(len(T),'organisations:',', '.join('%s %d'%(k,len(v)) for k,v in D.items()))
