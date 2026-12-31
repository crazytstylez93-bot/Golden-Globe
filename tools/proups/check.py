#!/usr/bin/env python3
"""Professional Upgrades: checks tools/proups/ideas.txt against what a branch already has.
Usage: python3 check.py <dump.json>   (dump = {S:{branch:{UPG,BUP,LO,SA,CA,SEA}}})"""
import json,re,sys,os
H=os.path.dirname(os.path.abspath(__file__));S=json.load(open(sys.argv[1]))['S']
B={};k=None
for l in open(H+'/ideas.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if l.startswith('# '):k=l[2:];B[k]=[]
    elif l:B[k].append(l.split('|'))
stop=set('the and with for from that this into over under every each our own one two new better great small large second machine machines line system room house plant shop same open night price more only who what they them than has'.split())
stem=lambda w:re.sub(r'(ing|ers|er|es|ed|s)$','',w)
W=lambda t:{stem(w) for w in re.findall(r'[a-z]{3,}',t.lower()) if w not in stop}
bad=0
for k,L in B.items():
    n=[x[1] for x in L]
    if len(L)!=20 or len(set(n))!=20:print('COUNT',k,len(L),len(set(n)));bad+=1
    for x in L:
        if not(len(x) in(5,6) and int(x[2])<int(x[3]) and x[4] in 'SCOQTVLPWHN'):print('ROW',k,x);bad+=1
    s=S.get(k,{});ex=[]
    for g in('UPG','BUP'):ex+=[(g,' '.join(u.split('|')[2:4]) if g=='UPG' else ' '.join(u.split('|')[2:4])) for u in s.get(g,[])or[]]
    for g in('LO','CA'):
        v=s.get(g)or[];v=v if isinstance(v,list) else str(v).split('\n')
        ex+=[(g,str(u)) for u in v]
    for g in('SA','SEA'):
        for u in re.split(r'[\n;]',str(s.get(g)or'')):
            if u.strip():ex.append((g,re.split(r'[:|]',u)[0]))
    for x in L:
        for g,t in ex:
            c=W(x[1])&W(t)
            if c:print(f'{k:8}{x[1]:36}~ {g:4}{t[:90]}  {sorted(c)}')
print(len(B),'branches',sum(map(len,B.values())),'ideas; faults',bad)
