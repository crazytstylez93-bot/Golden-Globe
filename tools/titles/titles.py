"""Puts the song and album titles into the game (v317b).

    python3 tools/titles/titles.py            check the lists and write them into GOLDEN_GLOBE.html
    python3 tools/titles/titles.py --check    only count shapes, doubles, worn-out words

en1.txt, es1.txt, es2.txt: @genre, then a line for each mood (P party, L love, R revenge, S pain, D pride, G prayer;
1 = up to the third level, 3 = from the sixth level on; a in front = album titles). m: f: ng: us: in front of a title =
only for a man, a woman, Nigeria, the USA. life.txt: titles from the artist's own life. events.txt: from what just happened.
"""
import re,sys,json,os,collections
D=os.path.dirname(os.path.abspath(__file__));GAME=os.path.join(D,"../../GOLDEN_GLOBE.html")
def pools():
    P=collections.OrderedDict();g=None
    for f in ("en1","es1","es2"):
        for l in open(f"{D}/{f}.txt",encoding="utf8"):
            l=l.strip()
            if not l:continue
            if l[0]=="@":g=l[1:];P[g]=[];continue
            P[g].append(l)
    return P
def life(f,ev=False):
    P=collections.OrderedDict();g=None
    for l in open(f"{D}/{f}.txt",encoding="utf8"):
        l=l.strip()
        if not l:continue
        if l[0]=="@":g=l[1:];P[g]={} if ev else [];continue
        if ev:
            k,t=l[1:].split(" ",1);P[g][k]=t
        else:P[g].append(l)
    return P
def check():
    A=collections.Counter()
    for g,L in pools().items():
        so=[];al=[]
        for l in L:
            k,t=l.split(" ",1);(al if k[0]=="a" else so).extend(re.sub(r"^(m|f|ng|us):","",x) for x in t.split(";"))
        n=[len(x.split()) for x in so];T=len(so);w=collections.Counter(re.findall(r"\w+"," ".join(so+al).lower()))
        print(f"{g:6}{T:4} songs {len(al):3} albums · one word {sum(x==1 for x in n)*100//T}% · two {sum(x==2 for x in n)*100//T}% · three to five {sum(3<=x<=5 for x in n)*100//T}% · longer {sum(x>5 for x in n)*100//T}%",
              {k:w[k] for k in "night heart dream fire love broken king crown gold noche corazón fuego amor sueño rey corona oro".split() if w[k]>2} or "")
        A.update(so)
    print(sum(A.values()),"songs, twice:",[k for k,v in A.items() if v>1])
if __name__=="__main__":
    check()
    if "--check" not in sys.argv:
        s=open(GAME,encoding="utf8").read()
        for n,v in (("TB317",{g:"|".join(L) for g,L in pools().items()}),("LT317",{g:"|".join(L) for g,L in life("life").items()}),("EV317",life("events",True))):
            i=s.index("const "+n+"=");e=s.index("\n",i);s=s[:i]+"const "+n+"="+json.dumps(v,ensure_ascii=False,separators=(",",":"))+";"+s[e:]
        open(GAME,"w",encoding="utf8").write(s);print("written")
