#!/usr/bin/env python3
"""The backstories of the artists (v318): reads backs.txt, checks it and writes BK318 into the game. --check only counts."""
import json,os,re,sys
D=os.path.dirname(os.path.abspath(__file__));P=os.path.join(D,"..","..","GOLDEN_GLOBE.html")
T={};k=None;seen={};bad=[]
for i,l in enumerate(open(os.path.join(D,"backs.txt"),encoding="utf8"),1):
    l=l.rstrip("\n")
    if not l:continue
    m=re.match(r"@(\w+) (\w+)$",l)
    if m:k=T.setdefault(m[1],{}).setdefault(m[2],[]);w=m[2];continue
    if l in seen:bad.append("twice: "+l)
    seen[l]=1;k.append(l)
    if w not in("quirk","item") and (l[-1]!="." or re.search(r"[.!?] [A-Z]",l)):bad.append("line %d is not one sentence: %s"%(i,l))
    if len(l)>175:bad.append("line %d is long (%d)"%(i,len(l)))
G=["hip","trap","span","reg","lat","cor","rnb","afro","house","pop"]
for g in G:
    for s,n in(("root",8),("first",8),("stage",8),("want",4),("quirk",4),("item",3)):
        if len(T[g][s])!=n:bad.append("%s %s: %d"%(g,s,len(T[g][s])))
print(len(seen),"sentences",{a:{b:len(c) for b,c in d.items()} for a,d in T.items() if a not in G});print("\n".join(bad) or "no fault")
if bad:sys.exit(1)
if "--check" not in sys.argv:
    s=open(P,encoding="utf8").read();n="const BK318="+json.dumps(T,ensure_ascii=False,separators=(",",":"))+";"
    s,c=re.subn(r"^const BK318=.*;$",lambda m:n,s,flags=re.M);assert c==1,c;open(P,"w",encoding="utf8").write(s)
