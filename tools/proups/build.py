#!/usr/bin/env python3
"""Builds docs/PRO_UPGRADES_PLAN.md and docs/PRO_UPGRADES.html from ideas.txt.  Usage: python3 build.py <dump.json>"""
import json,re,sys,os,math
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..');D=json.load(open(sys.argv[1]));S=D['S']
B={};k=None
for l in open(H+'/ideas.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if l.startswith('# '):k=l[2:];B[k]=[]
    elif l:B[k].append(l.split('|'))
NM={'estate':'Houses and rents','proj':'Projects'}
G={'S':'Sales','C':'Costs down','O':'Output','Q':'Name','T':'Storage','L':'Clean inspections','P':'Safety','V':'Vehicles','H':'Heat down','N':'Legal name'}
def rnd(x):
    p=10**(len(str(int(x)))-2);return int(round(x/p)*p)
def m(x):
    return f'${x/1e6:.3g}M' if x>=1e6 else f'${x:,.0f}'
def have(k):
    s=S[k];o=[]
    o.append(('Upgrades now',[u.split('|')[1]+' '+u.split('|')[2] for u in (s.get('UPG')or[])+(s.get('BUP')or[])]))
    o.append(('Options of a place',list(s.get('LO')or[]) if isinstance(s.get('LO'),list) else [x.split('|')[0] for x in str(s.get('LO')or'').split('\n') if x]))
    sa=[]
    for ln in str(s.get('SA')or'').split('\n'):
        if ln.startswith('#'):continue
        sa+=[re.sub(r':[a-z+]+$','',x.strip()).rstrip('*') for x in ln.split(';') if x.strip()]
    o.append(('Specialities',sa));return o
T=[];md=['# Professional Upgrades: 20 ideas for each branch','',
'*Plan only, nothing is in the game yet. The list is made from `tools/proups/ideas.txt`; `check.py` compares it with the game, `build.py` writes this file and `docs/PRO_UPGRADES.html` (the same list to click through).*','',
'## What it is','',
'- **A new group in the upgrade window of a building**, a drop-down 🛠️ PROFESSIONAL UPGRADES. The nine general and six branch upgrades stay as they are.',
'- **Real prices.** Today an upgrade costs a share of the price of the building. A machine costs what the machine costs, wherever it stands.',
'- **Three versions of each:** basic, professional, top. The dearer one works better. The table gives the cheapest and the dearest; the middle one lies between them.',
'- **What it gives** [PROPOSED]: sales, output and lower costs earn the machine back in about 30 months; the others give name, safety, storage or cars.',
'- **It does not count for the stars** of a building (1, 8 and 20 levels today), or every building would get three stars at once.',
'- **Paid once, with clean money**, through the deal sheet.','',
'## How it was checked','',
'- Against the newest work version, v366: every idea was compared with the upgrades, the options of a place and the specialities of its own branch. What was the same thing was replaced. A machine may serve a speciality (a tape machine and "Old tapes made new"), but it is never the speciality itself.',
'- **✔ = at least one end of the price was found in a shop, a dealer listing or a trade guide (31 December 2026).** The others are estimates [PROPOSED]: many makers only give a price on request.','']
for h in D['H']:
    md+=['## '+h['n'],'']
    for k in h['specs']:
        s=S[k];n=NM.get(k)or s['n'];lo=sum(int(x[2]) for x in B[k]);hi=sum(int(x[3]) for x in B[k])
        md+=[f'### {n}','',f'All 20 in the basic version {m(lo)}, all 20 in the top version {m(hi)}.','','| | Equipment | Basic | Professional | Top | Gives | Checked |','|---|---|---|---|---|---|---|']
        rows=[]
        for x in B[k]:
            a,b=int(x[2]),int(x[3]);c=rnd(math.sqrt(a*b));v=len(x)>5
            md.append(f'| {x[0]} | {x[1]} | {m(a)} | {m(c)} | {m(b)} | {G[x[4]]} | {"✔" if v else ""} |');rows.append([x[0],x[1],a,c,b,G[x[4]],1 if v else 0])
        md.append('');T.append({'h':h['n'],'n':n,'lo':lo,'hi':hi,'r':rows,'have':have(k)})
open(R+'/docs/PRO_UPGRADES_PLAN.md','w',encoding='utf8').write('\n'.join(md))
html=open(H+'/page.html',encoding='utf8').read().replace('/*DATA*/',json.dumps(T,ensure_ascii=False).replace('</','<\\/'))
open(R+'/docs/PRO_UPGRADES.html','w',encoding='utf8').write(html)
print(len(T),sum(len(t['r']) for t in T),'checked',sum(r[6] for t in T for r in t['r']))
for t in T:print(t['n'],m(t['lo']),m(t['hi']),[len(x[1]) for x in t['have']])
