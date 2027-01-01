"""Reads tools/car_options.txt: which options each convoy car can have. 
python3 tools/car_options.py          checks the list and prints the counts
python3 tools/car_options.py cul      prints every option of one car
python3 tools/car_options.py --json   {car: [options]} for the game or a test"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
CARS = """S:sub yuk esc nav exp wag lcr seq qx8 gls x7m dfd
L:cul cub bta mgl rrs g63 uru pur dbx cay esv lx6
D:pha gho s68 s58 fly cel s50 b76 as8 pan g90 ls5
M:pul cul2 rrl ell nvl hum spr xts chr tow
A:sua esa esx lca g6a s6g b7p x5p rrg cua kni rez"""
LIST = {k: l[0] for l in CARS.split("\n") for k in l[2:].split()}
SETS = {"rolls": "cul cub pha gho cul2 cua", "may": "mgl s68 s58 pul", "party": "ell nvl hum chr", "van": "spr", "gwa": "lcr dfd g63 lca g6a kni rez",
        "sport": "uru pur dbx cay pan", "three": "cul2 rrl esx s6g b7p rrg cua kni"}
SETS = {k: set(v.split()) for k, v in SETS.items()}
TABS = {"A": "🛡️ SAFETY", "T": "📡 SECURITY KIT", "I": "🛋️ INSIDE", "S": "🔊 SOUND & SCREENS", "O": "🎨 OUTSIDE", "C": "⭐ ONLY THIS CAR"}
HAS = dict(cul2=3, rrl=3, sua=2, esa=2, esx=3, lca=2, g6a=2, s6g=3, b7p=3, x5p=1, rrg=3, cua=3, kni=3, rez=2)   # the armour a car has from the factory (CR367.a)
CLS = {**{k: "S" for k in LIST if LIST[k] == "S"}, **{k: "L" for k in LIST if LIST[k] in "LD"}, **{k: "M" for k in LIST if LIST[k] == "M"}, **dict(esc="L", cul="R", cub="R", pha="R", gho="R", cul2="R", sua="S", lca="S", x5p="S", esa="L", g6a="L", rez="L", esx="L", s6g="L", b7p="L", rrg="L", kni="L", cua="R")}
ARM = {"S": [75000, 140000, 240000], "L": [90000, 210000, 360000], "M": [130000, 260000, 450000], "R": [140000, 300000, 520000]}
G, C, sec = [], {}, 0
for l in open(os.path.join(HERE, "car_options.txt"), encoding="utf-8").read().split("\n"):
    if l.startswith("## "): sec = 1; continue
    if not l.strip() or l.startswith("#"): continue
    if sec:
        k, r = l.split("|"); C[k] = []
        for i, z in enumerate(r.split(";")):
            p = z.split("~"); C[k].append(dict(id=f"{k}{i+1}", tab="C", grp=p[4] if len(p) > 4 else "", price=int(p[1]), safe=int(p[2]), flair=int(p[3]), n=p[0], tip=""))
    else:
        f = l.split("|"); assert len(f) == 9, l
        G.append(dict(id=f[0], tab=f[1], grp=f[2], where=f[3], price=f[4], safe=f[5], flair=int(f[6]), n=f[7], tip=f[8]))
def fits(o, k):
    ok = False
    for t in o["where"].split():
        neg, t = t[0] == "-", t.lstrip("-")
        assert t == "*" or t in LIST or t in SETS or t in "SLDMA", (o["id"], t)
        if t == "*" or t == k or t in SETS and k in SETS[t] or t == LIST[k]: ok = not neg
    return ok
def options(k):
    """Every option of car k, with its own armour price; the safety of armour is for a security car (10 a level; 30 in the star car)."""
    L = []
    for o in G:
        if not fits(o, k): continue
        o = dict(o)
        if o["grp"] == "armour":
            lv, h = int(o["id"][1]), HAS.get(k, 0)
            if lv <= h: continue
            A = ARM[CLS[k]]; o["price"] = A[lv - 1] - (A[h - 1] if h else 0); o["safe"] = 10 * (lv - h)
        o["price"], o["safe"] = int(o["price"]), int(o["safe"]); L.append(o)
    return L + C[k]
if __name__ == "__main__" and len(sys.argv) > 1:
    if sys.argv[1] == "--json": print(json.dumps({k: options(k) for k in LIST}, ensure_ascii=False))
    else:
        for o in options(sys.argv[1]): print(f"{TABS[o['tab']]:20} {o['id']:7} {o['n']:55} safety {o['safe']:3} flair {o['flair']:3} ${o['price']:,}")
elif __name__ == "__main__":
    assert set(C) == set(LIST) and len(LIST) == 58
    assert len({o["id"] for o in G}) == len(G)
    T = {t: [] for t in TABS}; N = []
    for k in LIST:
        L = options(k); N.append(len(L))
        for t in TABS: T[t].append((sum(o["tab"] == t for o in L), k))
        best = {}
        for o in L:
            g = o["grp"] or o["id"]; best.setdefault(g, []).append(o)
        s = sum(max(x["safe"] for x in v) for g, v in best.items() if g != "armour"); f = sum(max(x["flair"] for x in v) for v in best.values()); p = sum(max(x["price"] for x in v) for v in best.values())
        print(k, len(L), "safety", s, "flair", f, "all", f"{p:,}", "without armour", f"{p - max([x['price'] for x in best.get('armour', [dict(price=0)])]):,}")
    print(len(G), "general +", sum(map(len, C.values())), "own; a car has", min(N), "to", max(N))
    for t in TABS: print(TABS[t], min(T[t]), max(T[t]))
