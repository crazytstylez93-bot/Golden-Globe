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
G={'E':'Earns more','C':'Saves costs','G':'Better songs','A':'Better nights','K':'Better podcasts','U':'Artists learn faster','I':'Image','L':'Clean inspections','P':'Safety','H':'Heat down','N':'Legal name'}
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
T=[];md=open(H+'/plan_head.md',encoding='utf8').read().rstrip('\n').split('\n')+['']
for h in D['H']:
    if not any(k in B for k in h['specs']):continue
    md+=['## The 120 pieces of equipment','','✔ = a price was found (shop, dealer, used listing or trade guide, 31 December 2026). No text there = estimate [PROPOSED].','']
    for k in h['specs']:
        if k not in B:continue
        s=S[k];n=NM.get(k)or s['n'];lo=sum(int(x[2]) for x in B[k]);hi=sum(int(x[3]) for x in B[k])
        md+=[f'### {s["ic"] if "ic" in s else ""}{n} (`{k}`)','',f'All 20 in the basic version {m(lo)}, all 20 in the top version {m(hi)}.','','| | Equipment | Basic | Professional | Top | Gives | What was found |','|---|---|---|---|---|---|---|']
        rows=[]
        for x in B[k]:
            a,b=int(x[2]),int(x[3]);c=rnd(math.sqrt(a*b));v=len(x)>5
            md.append(f'| {x[0]} | {x[1]} | {m(a)} | {m(c)} | {m(b)} | {G[x[4]]} | {"✔ "+x[5] if v else ""} |');rows.append([x[0],x[1],a,c,b,G[x[4]],x[5] if v else ''])
        md.append('');T.append({'h':h['n'],'n':n,'lo':lo,'hi':hi,'r':rows,'have':have(k)})
open(R+'/docs/PRO_UPGRADES_PLAN.md','w',encoding='utf8').write('\n'.join(md))
html=open(H+'/page.html',encoding='utf8').read().replace('/*DATA*/',json.dumps(T,ensure_ascii=False).replace('</','<\\/'))
open(R+'/docs/PRO_UPGRADES.html','w',encoding='utf8').write(html)
print(len(T),sum(len(t['r']) for t in T),'checked',sum(bool(r[6]) for t in T for r in t['r']))
for t in T:print(t['n'],m(t['lo']),m(t['hi']),[len(x[1]) for x in t['have']])
