#!/usr/bin/env python3
"""The 300 stories of the stars (v319): reads s1..s4.txt and the titles of stars.txt, checks them, writes ST319 into the game. --check only checks.
A line: id|levels|what it brings|needs|text ; under it: >BUTTON|price|what it brings|one sentence. Letters: f followers, m mood, n name of the label, w plays, $ money, h heat, s Respect, c contact, v the guest."""
import json,os,re,sys
D=os.path.dirname(os.path.abspath(__file__));GAME=os.path.join(D,"..","..","GOLDEN_GLOBE.html")
T={};g=""
for l in open(os.path.join(D,"stars.txt"),encoding="utf8"):
    l=l.strip()
    if not l or l[0]=="#":continue
    if l[0]=="@":g=l[1:3];c=0;continue
    c+=1;a,b,_=l.split("|");T[g+"%02da"%c]=a;T[g+"%02db"%c]=b
bad=[];S=[];six=[]
KEY=set("a e m s E M S g G v x z w X W t c h f k".split());EFF=re.compile(r"^(?:[fmnwhscv$]-?\d+)$");NEED=set("nm m1 m2 m3 aw aw2 al up dn bk tr te fu ma pa sis bro v song".split())
def cnt(x):
    return len(re.findall(r'[.!?]["”]?(?=\s+["“{A-Z0-9]|$)',x))
def chk(i,x,need):
    for k in re.findall(r"\{([^}]*)\}",x):
        if k not in KEY:bad.append(f"{i} key {k}")
        if k in "vxzwXW" and "v" not in need:bad.append(f"{i} guest")
        if k=="t" and not set(need)&{"song","nm","m1","m2","m3","bk"}:bad.append(f"{i} song")
        if k=="f" and not set(need)&{"ma","pa","sis","bro"}:bad.append(f"{i} family")
        if k=="k" and "fu" not in need:bad.append(f"{i} place")
def eff(i,x):
    for k in x.split():
        if not EFF.match(k):bad.append(f"{i} effect {k}")
    return x
for fn,g in(("s1","sm"),("s2","md"),("s3","lg"),("s4","ev")):
    for l in open(os.path.join(D,fn+".txt"),encoding="utf8"):
        l=l.rstrip("\n")
        if not l or l[0]=="#":continue
        if l[0]==">":
            b,p,e,r=l[1:].split("|");i=S[-1][0];S[-1][6].append([b,int(p),eff(i,e),r]);chk(i,b+r,S[-1][4])
            if len(b)>38:bad.append(f"{i} long button {b}")
            if len(r)>110:bad.append(f"{i} long answer {len(r)}")
            continue
        i,lv,e,n,x=l.split("|");i=g+i;n=n.split()
        for q in n:
            if q not in NEED and q!="C0" and not re.match(r"^T\d+$",q):bad.append(f"{i} need {q}")
        if i not in T:bad.append("no title "+i)
        chk(i,x,n);k=cnt(x)
        if k!=6:six.append((i,k))
        if len(x)>640:bad.append(f"{i} long {len(x)}")
        a,b=map(int,lv.split("-"));S.append([i,T.get(i),a,b,n,eff(i,e),[],x])
miss=[k for k in T if k not in {s[0] for s in S}]
two=[s for s in S if len(s[6]) not in(0,2)]
free=[s[0] for s in S if s[6] and s[6][1][1]!=0 and s[6][0][1]!=0]
print(len(S),"stories,",sum(1 for s in S if s[6]),"with a choice,",sum(1 for s in S if any(q[0]=="T" for q in s[4])),"that come back;","missing",miss,"odd",[s[0] for s in two],"no free way",free)
print("not six:",[f"{a}:{b}" for a,b in six]);print("\n".join(bad) or "no fault")
if bad or miss or two:sys.exit(1)
if "--check" in sys.argv:sys.exit(0)
def q(x):
    x=re.sub(r'(^|[\s(])"',r'\1“',x);return x.replace('"','”').replace("'","’")
rows=[[s[0],s[1],s[2],s[3]," ".join(s[4]),s[5],q(s[7])]+([[[c[0],c[1],c[2],q(c[3])] for c in s[6]]] if s[6] else []) for s in S]
js="const ST319="+json.dumps(rows,ensure_ascii=False,separators=(",",":")).replace("],[\"","],\n[\"")+";\n"
h=open(GAME,encoding="utf8").read();m=re.search(r"const ST319=\[.*?\]\];\n",h,re.S)
assert m,"no ST319 in the game";open(GAME,"w",encoding="utf8").write(h[:m.start()]+js+h[m.end():]);print("written",len(js))
