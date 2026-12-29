#!/usr/bin/env python3
"""The 200 stories of the street (v320): reads r1..r4.txt, checks them, writes ST320 into the game. --check only checks.
A line: id|1 once in a game, 2 again after a year|event|needs|what it brings|title|six sentences ; under it: >BUTTON|price|what it brings|one sentence.
Events: won lost pushed held (corners), trap safe wh lab farm (a new place), kill, take let ran found (an abduction).
Needs: two (a second one of ours), h (a wounded one), x (a dead one of ours), boss, snk drv str (the way), cash, kg, gang, off (an official), crew, sp (a specialist),
any (also after the work of a specialist), mate (another one of ours; two after a killing = really in the team).
Letters: $ money, r Respect, f Fear, c Street Cred, y Honour, i Image, h heat, l loyalty, o heart, x experience, p our share of the district, g the gang, j a tip for a job, k product."""
import json,os,re,sys
D=os.path.dirname(os.path.abspath(__file__));GAME=os.path.join(D,"..","..","GOLDEN_GLOBE.html")
EV="won lost pushed held trap safe wh lab farm kill take let ran found".split();ND=set("two h x boss snk drv str cash kg gang off crew sp any mate".split());EFF=re.compile(r"^[$rfcyihloxpgjk]-?\d+$")
COR={"won","lost","pushed","held"};KEY=set("n e m s E M S 2 d r b o v y u w q Y U W V h x c".split())
bad=[];S=[]
def cnt(x):return len(re.findall(r'[.!?]["”]?(?=\s+["“{A-Z0-9]|$)',x))
def chk(i,x,n,ev):
    for k in re.findall(r"\{([^}]*)\}",x):
        if k not in KEY:bad.append(f"{i} key {k}")
        if k=="2" and not {"two","mate"}&set(n):bad.append(i+" two")
        if k=="h" and "h" not in n or k=="x" and "x" not in n or k=="c" and "boss" not in n:bad.append(i+" who "+k)
        if k=="o" and ev not in COR and "gang" not in n:bad.append(i+" gang")
        if k in "vyuwqYUWV" and ev not in("kill","take","let","ran","found"):bad.append(i+" victim")
        if k=="r" and ev not in COR-{"pushed","held"}:bad.append(i+" street")
        if k=="b" and ev in COR|{"kill"}:bad.append(i+" place")
def eff(i,x):
    for k in x.split():
        if not EFF.match(k):bad.append(f"{i} effect {k}")
    return x
for f in("r1","r2","r3","r4"):
    for l in open(os.path.join(D,f+".txt"),encoding="utf8"):
        l=l.rstrip("\n")
        if not l or l[0]=="#":continue
        if l[0]==">":
            b,p,e,r=l[1:].split("|");s=S[-1];s[7].append([b,int(p),eff(s[0],e),r]);chk(s[0],b+r,s[3].split(),s[2])
            if len(b)>40:bad.append(f"{s[0]} long button {b}")
            if cnt(r)!=1:bad.append(f"{s[0]} answer {cnt(r)}")
            if len(r)>125:bad.append(f"{s[0]} long answer {len(r)}")
            continue
        i,o,ev,n,e,t,x=l.split("|")
        if ev not in EV:bad.append(i+" event "+ev)
        for q in n.split():
            if q not in ND:bad.append(i+" need "+q)
        chk(i,t+x,n.split(),ev);k=cnt(x)
        if k!=6:bad.append(f"{i} sentences {k}")
        if len(x)>560:bad.append(f"{i} long {len(x)}")
        S.append([i,int(o),ev,n,eff(i,e),t,x,[]])
c={k:sum(1 for s in S if s[2]==k) for k in EV};ti=[s[5] for s in S];old=open(GAME,encoding="utf8").read()
print(len(S),"stories,",sum(1 for s in S if s[7]),"with a choice,",sum(1 for s in S if s[1]==1),"once in a game;",c)
bad+=["twice "+t for t in set(ti) if ti.count(t)>1]+[s[0]+" choices" for s in S if len(s[7]) not in(0,2)]
st=re.search(r"const ST319=\[.*?\]\];\n",old,re.S).group(0);bad+=["also a star story: "+t for t in ti if '"'+t+'"' in st]
print("no free way:",[s[0] for s in S if s[7] and all(q[1] for q in s[7])]);print("\n".join(bad) or "no fault")
if bad:sys.exit(1)
if "--check" in sys.argv:sys.exit(0)
def q(x):return re.sub(r'(^|[\s(])"',r'\1“',x).replace('"','”').replace("'","’")
rows=[s[:6]+[q(s[6])]+([[[a,b,d,q(e)] for a,b,d,e in s[7]]] if s[7] else []) for s in S]
js="const ST320="+json.dumps(rows,ensure_ascii=False,separators=(",",":")).replace("],[\"","],\n[\"")+";\n"
m=re.search(r"const ST320=\[.*?\]\];\n",old,re.S);assert m,"no ST320 in the game"
open(GAME,"w",encoding="utf8").write(old[:m.start()]+js+old[m.end():]);print("written",len(js))
