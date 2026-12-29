"""v321: a real family tree for every parish family outside Los Angeles.
   node tools/trees/export.js people.json ; python3 tools/trees/trees.py people.json [--check]
The people of the game keep their name, age, job and city; what is made here is who belongs to whom,
and the relatives who are no people of the game: the dead, the old country, the in-laws, the children.
Writes const TR321_S in GOLDEN_GLOBE.html, one string a family:
City|Surname|kind of tie|old home|node;node   node = name~father~mother~partner~state~gender~born~died~place~job~maiden name
(from "gender" on only for a relative who is no person of the game; for a wife who took the name also her maiden name)."""
import json, random, re, sys, os, collections
from homes import *
HERE = os.path.dirname(os.path.abspath(__file__)); GAME = os.path.join(HERE, "..", "..", "GOLDEN_GLOBE.html")
D = json.load(open(sys.argv[1], encoding="utf8")); Y = 2025
ALL = set(D["all"]); USED = set()
JM = "farmer,fisherman,stonemason,bricklayer,railway worker,tailor,baker,carpenter,shoemaker,bus driver,postman,miner,blacksmith,market trader,electrician,plumber,ferryman,schoolteacher,cook,printer".split(",")
JF = "farm worker,seamstress,schoolteacher,nurse,cook,midwife,shopkeeper,laundress,baker,market trader,switchboard operator,hairdresser,cleaner,weaver,bookkeeper,librarian,florist,dressmaker,factory worker,pharmacist's assistant".split(",")
JM2 = "electrician,software developer,barber,bus driver,chef,paramedic,plumber,sales manager,warehouse worker,graphic designer,physiotherapist,schoolteacher,carpenter,car mechanic,waiter,surveyor,firefighter,radio host,delivery driver,photographer".split(",")
JF2 = "nurse,schoolteacher,dentist's assistant,chef,hairdresser,web designer,social worker,shop manager,pharmacist,receptionist,translator,yoga teacher,lab technician,bank clerk,photographer,florist,call-centre worker,physiotherapist,vet's assistant,estate agent".split(",")
MAID = {"us":"Dawson Mitchell Porter Grady Simmons Barnes Hollis Tucker Whitfield Pettway","ire":"Kelly Ryan Quinn Nolan Keane Molloy Brennan Lynch Foley Hogan","uk":"Morgan Evans Reid Marsh Wood Harper Lowe Pugh Ellis Barlow","es":"García López Ruiz Torres Núñez Molina Aguilar Peña Campos Vega","pt":"Santos Oliveira Rocha Nunes Teixeira Moreira Cardoso Freitas Pinto Ramos"}
OLD = {"us": ("Willie Ernest Clarence Walter Otis Henry Elijah Roosevelt Luther Horace Amos Leroy Cleveland Nathaniel Isaiah".split(), "Ruth Hattie Pearl Mattie Ida Lillian Bessie Odessa Geneva Estelle Lucille Beulah Viola Cora Willa".split()),
 "ire": ("Patrick Michael Thomas Cornelius Brendan Declan Eamon Dermot Seamus Fergus".split(), "Bridget Nora Kathleen Mary Maeve Eileen Una Peggy Sheila Honora".split()),
 "uk": ("Albert Arthur Harold George Frederick Ronald Stanley Cyril Norman Reginald Herbert Leonard".split(), "Doris Edith Winifred Margaret Gladys Dorothy Mabel Elsie Hilda Ivy Olive Phyllis".split()),
 "es": ("Ramón Eusebio Abundio Fidel Anselmo Porfirio Crescencio Hilario Evaristo Genaro Leandro Nicanor Tomás Isidro".split(), "Dolores Consuelo Refugio Socorro Esperanza Amparo Soledad Remedios Josefa Herminia Eulalia Petra Trinidad Ofelia".split()),
 "pt": ("Joaquim Manoel Benedito Sebastião Raimundo Severino Geraldo Osvaldo Antenor Waldemar".split(), "Conceição Benedita Aparecida Raimunda Sebastiana Lourdes Terezinha Iracema Jandira Zulmira".split()),
 "it": (D["it"][0], D["it"][1])}
ES = {"Mexico","Guatemala","Cuba","Dominican Rep.","Colombia","Peru","Bolivia","Argentina","Paraguay","Spain","Philippines"}
ITS = "Esposito,De Santis,Ferrante,Palmieri,Grassi,Basile,Coppola,D'Angelo,Marchetti,Parisi,Longo,Testa,Villani,Bianco,Colombo,Farina,Sala,Orlando,Vitiello,Sanna".split(",")
JOBNO = re.compile(r"priest|monsignor|bishop|nun\b", re.I)

BYSUR = collections.defaultdict(lambda: {"m": set(), "f": set()})
for c_ in D["P"].values():
    for f_, l_, g_ in c_["w"]: BYSUR[l_][g_].add(f_)
BYSUR = {k: {g: sorted(v[g]) for g in v} for k, v in BYSUR.items()}
def job(R, g, b): return R.choice((JM2 if g == "m" else JF2) if b >= 1958 else (JM if g == "m" else JF))

class N:
    def __init__(s, n, g, b, v=0, **k):
        s.n, s.g, s.b, s.v = n, g, b, v; s.d = 0; s.pl = ""; s.j = ""; s.ne = ""; s.f = s.m = s.s = None; s.st = ""; s.kids = []; s.pr = False; s.nk = False
        for a, x in k.items(): setattr(s, a, x)
    age = property(lambda s: Y - s.b)
    def end(s): return s.d or 9999

def oldset(ctry, sur, home):
    if ctry == "Italy": return "it"
    if "Ireland" in home: return "ire"
    if "Wales" in home or "Scotland" in home or "England" in home: return "uk"
    if ctry in ES: return "es"
    if ctry in ("Brazil", "Guinea-Bissau"): return "pt" if ctry == "Brazil" else ""
    if ctry == "United States of America": return "es" if home in MEX else "us" if home in SOUTH or home in GEO else ""
    if ctry in ("Canada", "Australia", "New Zealand", "Jamaica"): return "uk"
    return ""

def build(city, sur, M, R):
    P = D["P"][city]; ctry = P["ctry"]; ita = ctry == "Italy"; fam = []; firsts = collections.Counter(m[0].split(" ")[0] for m in M)
    def add(x): fam.append(x); return x
    def name(g, s, how=""):
        L = OLD[how][0 if g == "m" else 1] if how else BYSUR.get(s, {}).get(g) or P[g]
        if len(L) < 3: L = P[g]
        for k in range(400):
            f = R.choice(L)
            if k < 60 and firsts[f]: continue
            n = f + " " + s
            if n in ALL or n in USED: continue
            USED.add(n); firsts[f] += 1; return n
        for _ in range(900):
            f = R.choice(L); n = f"{f} {R.choice('ABCDEFGHJKLMNPRSTVW')}. {s}"
            if (not firsts[f] or _ > 200) and n not in ALL and n not in USED: USED.add(n); firsts[f] += 1; return n
        raise SystemExit("no name " + city + sur)
    def other(it=False, how=""):
        for _ in range(200):
            s = R.choice(ITS if it or how == "it" else MAID[how].split(" ") if how else P["l"])
            if s != sur: return s
    def someone(g, takes_):
        """a first name and a surname that belong together: those of a neighbour, with a letter between"""
        for _ in range(1500):
            f, l, h = R.choice(P["w"])
            if h != g or l == sur or firsts[f] and _ < 900: continue
            n = f"{f} {R.choice('ABCDEFGHJKLMNPRSTVW')}. {sur if takes_ else l}" if _ > 60 else f"{f} {sur if takes_ else l}"
            if n in ALL or n in USED: continue
            USED.add(n); firsts[f] += 1; return n, l
        raise SystemExit("nobody in " + city)
    usmex = ctry == "United States of America" and sur not in SUR and sur not in AF_US and sur not in GA_US
    if ctry == "United States of America": H = GEO if sur in GA_US else SOUTH if sur in AF_US and sur not in ("Hayes",) else SUR.get(sur) or MEX
    elif ctry in ("Nigeria", "South Africa", "Jamaica"): H = C[ctry]
    else: H = SUR.get(sur) or C[ctry]
    home = R.choice([h for h in H if h.split(",")[0] != city]); how = oldset(ctry, sur, home)
    if home not in C["United States of America"] and home.count(",") == 0:
        home += ", " + ("Italy" if home in IT else "Mexico" if home in MEX else FULL.get(ctry, ctry))
    elif home in MEX: home += ", Mexico"
    elif ctry == "Canada" and "," in home: home += ", Canada"
    elif ctry == "Australia" and "," in home and not SUR.get(sur): home += ", Australia"
    tie = "it" if not ita and R.random() < ITP.get(ctry, .1) else "home"
    italy = R.choice(IT) + ", Italy" if tie == "it" else ""
    takes = ctry in TAKES
    X = [N(n, "f" if g == "f" else "m", Y - int(a), pr=bool(JOBNO.search(j or ""))) for n, g, a, j in M]
    X.sort(key=lambda x: x.b); top = X[0].b; n = len(X)
    # couples of two people of the game, where a wife takes the name
    if takes:
        W = [x for x in X if x.g == "f" and not x.pr and x.age >= 28]; R.shuffle(W); left = max(1, n // 4) if n > 3 or R.random() < .5 else 0
        for w in W:
            if left < 1 or R.random() > .5: continue
            C_ = [m for m in X if m.g == "m" and not m.s and not m.pr and m.age >= 27 and -4 <= w.b - m.b <= 9]
            if not C_: continue
            m = min(C_, key=lambda m: (abs(m.b + 2 - w.b), m.n)); m.s, w.s = w, m; m.st = w.st = "m"; w.ne = other(); left -= 1
    blood = [x for x in X if not (x.g == "f" and x.s)]; roots = []; twins = 0
    def spaced(k, b):
        nonlocal twins
        return all(abs(c.b - b) >= 1 for c in k)
    for p in blood:
        must = p.b - top > 21; L = []
        for q in blood:
            if q is p or q.pr or q.b >= p.b or len(q.kids) >= 4: continue
            gap = p.b - q.b
            if q.g == "m" and 20 <= gap <= 46 and (not q.s or 18 <= p.b - q.s.b <= 42): L.append((q, 1.0))
            elif q.g == "f" and not q.nk and 18 <= gap <= 41: L.append((q, .22))
        L = [(q, w / (1 + len(q.kids))) for q, w in L if spaced(q.kids, p.b)]
        if L and (must or R.random() < .88):
            q = R.choices([a for a, _ in L], [w for _, w in L])[0]; q.kids.append(p)
            if q.g == "m":
                p.f = q
                if q.s: p.m = q.s; q.s.kids.append(p)
            else: p.m = q; q.nk = False
        elif must: p.orphan = 1; roots.append(p)
        else: roots.append(p)
    # those too young for the first row and without a father here: a brother of the first row who died, left or went back
    late = [p for p in roots if getattr(p, "orphan", 0)]; roots = [p for p in roots if not getattr(p, "orphan", 0)]
    while late:
        g = [late.pop(0)]
        for p in late[:]:
            if len(g) < 3 and abs(p.b - g[0].b) <= 12 and spaced(g, p.b): g.append(p); late.remove(p)
        old, yng = min(x.b for x in g), max(x.b for x in g); b = old - R.randint(22, 27)
        tries = 0
        while any(r.b == b for r in roots) and tries < 9: b -= 1; tries += 1
        u = add(N(name("m", sur, how if b < 1962 else ""), "m", b, 1)); u.j = job(R, "m", b)
        if R.random() < .6 and Y - b > 40: u.d = min(Y - 1, max(yng + R.randint(1, 20), b + 30))
        u.kids = g[:]
        for p in g: p.f = u
        roots.append(u)
    roots.sort(key=lambda x: x.b)
    # brothers and sisters: branches of at most four or five, no two of the same age in one branch (one pair of twins is allowed)
    k = 1 if len(roots) <= 4 else -(-len(roots) // 4); B = [[] for _ in range(k)]
    order = roots[:]
    for p in order:
        ok = [b for b in B if all(abs(c.b - p.b) >= 1 for c in b) and (not b or p.b - min(c.b for c in b) <= 21)]
        if not ok and not twins:
            tw = [b for b in B if sum(1 for c in b if c.b == p.b) == 1 and p.b - min(c.b for c in b) <= 21]
            if tw: tw[0].append(p); twins = 1; continue
        if not ok: b = []; B.append(b); ok = [b]
        min(ok, key=len).append(p)
    B = [b for b in B if b]; B.sort(key=lambda b: min(x.b for x in b)); F = []
    form = R.choice(["gm", "back", "in"]) if tie == "it" else ""
    lone = len(B) == 1 and len(B[0]) == 1 and n <= 4 and R.random() < .5 and form in ("", "in")  # a small family: the oldest stands on top
    fb = []
    for i, b in enumerate(B):
        if lone: break
        bo, by = min(x.b for x in b), max(x.b for x in b); lo, hi = by - 43, bo - 20; lo = max(lo, hi - 12)
        mb = R.randint(lo, hi); mb = max(mb, lo); fbm = mb - R.randint(0, 6)
        while any(abs(fbm - z) < 1 for z in fb): fbm -= 1
        fb.append(fbm)
        f = N(name("m", sur, how), "m", fbm, 1, j=R.choice(JM)); it = form in ("gm", "back") and i == 0
        ms = other(it, how); m = N(name("f", sur if takes else ms, "it" if it else how), "f", mb, 1, j=R.choice(JF), ne=ms if takes else ""); f.s, m.s = m, f; f.st = m.st = "m"
        if it: m.bp = italy
        for x in (f, m):
            a = x.age; p = .85 if a < 70 else .7 if a < 78 else .5 if a < 84 else .3 if a < 90 else .1 if a < 97 else 0
            if it and x is m and form == "back" and a < 93: p = 1
            if R.random() > p: x.d = max(by + (1 if x is f else 2), min(x.b + R.randint(54, 88), Y - 1))
            x.kids = b[:]
        for x in b: x.f, x.m = f, m
        add(f); add(m); F.append(f)
        if it and form == "back": m.pl = italy; f.pl = italy if not f.d and R.random() < .7 else f.pl
        if ita and not f.d and R.random() < .35: f.pl = home; m.pl = home if not m.d else ""
        if it:  # her mother and father, who never left
            a = N(name("m", ms, "it"), "m", m.b - R.randint(24, 34), 1, j=R.choice(JM), pl=italy); c = N(name("f", other(True), "it"), "f", m.b - R.randint(20, 23), 1, j=R.choice(JF), pl=italy)
            a.s, c.s = c, a; a.st = c.st = "m"
            for x in (a, c):
                x.kids = [m]; x.d = max(m.b + 3, min(x.b + R.randint(60, 91), Y - 1))
                if x.age <= 95 and R.random() < .25: x.d = 0
            m.f, m.m = a, c; add(a); add(c)
    # the first couple, in the old home
    if F and (len(F) > 1 or n > 4 or R.random() < .35):
        o, y = min(f.b for f in F), max(f.b for f in F); lo, hi = max(y - 43, o - 30), o - 19
        if lo > hi: lo = hi
        mb = R.randint(lo, hi); fbm = mb - R.randint(0, 7); ms = other(False, how); s0 = how
        f = N(name("m", sur, s0), "m", fbm, 1, j=R.choice(JM), pl=home); m = N(name("f", sur if takes else ms, s0), "f", mb, 1, j=R.choice(JF), pl=home, ne=ms if takes else ""); f.s, m.s = m, f; f.st = m.st = "m"
        for x in (f, m): x.d = max(y + 2, min(x.b + R.randint(58, 93), Y - 1)); x.kids = F[:]
        for x in F: x.f, x.m = f, m
        if len(F) > 1 and y - o > 24: pass
        add(f); add(m)
    top_ = [x for x in fam + X if not x.f and not x.m and not (x.s and (x.s.f or x.s.m))]
    # somebody who died too early
    if n >= 5 and R.random() < .4 and F:
        f = F[-1]; T = {c.b for c in f.kids}; C_ = [b for b in range(min(T) - 4, max(T) + 5) if b not in T and 19 <= b - f.s.b <= 43 and b < f.end() and b <= f.s.end()]
        if C_:
            b = R.choice(C_); g = R.choice("mf"); a = R.randint(19, 52)
            if b + a < Y - 1: x = add(N(name(g, sur), g, b, 1, j=job(R, g, b), d=b + a, f=f, m=f.s)); f.kids.append(x); f.s.kids.append(x)
    # husbands and wives from outside, and the children at school
    inl = max(1, round(n * .4)); kidn = max(1, round(n * .45)); itin = form == "in"
    A = [x for x in X if not x.s and not x.pr and x.age >= 25]; R.shuffle(A); A.sort(key=lambda x: (not (x.g == "m" and x.kids), 0 if x.age < 58 else 1))
    for x in A:
        hask = bool(x.kids)
        if x.g == "f" and hask: x.solo = 1; continue
        if not hask and (inl < 1 or R.random() > .62): continue
        g = "f" if x.g == "m" else "m"; it = itin and 27 <= x.age
        if hask:
            o, y = min(c.b for c in x.kids), max(c.b for c in x.kids); lo, hi = max(y - 42, x.b - 6), min(o - 18, x.b + 9)
            if lo > hi: lo, hi = y - 43, o - 18
            b = R.randint(min(lo, hi), hi)
        else: b = min(Y - 21, x.b + (R.randint(-3, 7) if g == "f" else R.randint(-7, 3)))
        if it or b < 1955 and how: ms = other(it, how); sn = name(g, sur if takes and g == "f" else ms, "it" if it else how)
        else: sn, ms = someone(g, takes and g == "f")
        s = N(sn, g, b, 1, j=job(R, g, b), ne=ms if takes and g == "f" else "")
        if it: itin = False; s.bp = italy; s.pl = italy if R.random() < .75 else ""
        u = R.random(); s.st = "m"
        if s.age > 38 and u < .2: s.d = max((max([c.b for c in x.kids]) if hask else s.b + 30) + 1, min(s.b + R.randint(34, 80), Y - 1)); s.d = min(s.d, Y - 1)
        elif u < .42 and (hask or R.random() < .4): s.st = "d"
        if s.d and s.d - s.b < 22: s.d = 0
        x.s, s.s = s, x; x.st = s.st; add(s); inl -= 1
        if hask:
            s.kids = x.kids[:]
            for c in x.kids:
                if x.g == "m": c.m = s
                else: c.f = s
    for x in X:
        if x.pr or kidn < 1: continue
        w = x if x.g == "f" else x.s
        if x.g == "f" and x.s and not x.s.v: continue   # counted with her husband
        if not w or w.g != "f": continue
        hu = x.s if x.g == "f" else x
        if not hu and R.random() > .16: continue
        if not (22 <= w.age <= 56) or R.random() > .66: continue
        for _ in range(R.choice([1, 1, 2, 2, 3])):
            if kidn < 1: break
            T = [c.b for c in w.kids]; C_ = [b for b in range(w.b + 21, min(w.b + 42, Y)) if all(abs(b - t) >= 2 for t in T) and b < w.end() and (not hu or b <= hu.end() and b >= hu.b + 19) and Y - b <= 26]
            if not C_: break
            b = R.choice(C_); g = R.choice("mf"); fs = hu.n.split(" ", 1)[1] if hu and hu.v and hu is not x else sur
            c = N(name(g, fs), g, b, 1, j=job(R, g, b) if Y - b >= 22 else "student" if Y - b >= 19 else "", f=hu, m=w); add(c); w.kids.append(c); kidn -= 1
            if w.pl and hu is x and w.pl == italy: c.pl = italy
            if hu: hu.kids.append(c)
    if tie == "it" and not any("Italy" in (x.pl or getattr(x, "bp", "")) for x in fam): tie = "home"
    fam = X + fam
    return dict(city=city, sur=sur, tie=tie, home=italy if tie == "it" else home, nodes=fam)

def check(T):
    bad = []; L = T["nodes"]; w = T["city"] + " " + T["sur"]; ix = {id(x): i for i, x in enumerate(L)}
    for x in L:
        e = lambda s: bad.append(f"{w}: {x.n}: {s}")
        if x.d and not x.b < x.d <= Y: e("died before born")
        if not x.d and x.age > 101: e("too old " + str(x.age))
        if x.m and not 17 <= x.b - x.m.b <= 46: e(f"mother gap {x.b - x.m.b}")
        if x.f and not 17 <= x.b - x.f.b <= 62: e(f"father gap {x.b - x.f.b}")
        if x.m and x.m.end() < x.b: e("mother dead at the birth")
        if x.f and x.f.end() < x.b - 1: e("father dead before the birth")
        if x.f and x.f.g != "m" or x.m and x.m.g != "f": e("parent of the wrong gender")
        if x.s and (x.s.s is not x or x.s.g == x.g): e("couple")
        if x.s and min(x.age, x.s.age) < 19: e("too young to marry")
        if x.pr and (x.s or x.kids): e("a priest with a family")
        for y in (x.f, x.m, x.s):
            if y is not None and id(y) not in ix: e("a relative outside the tree")
        if x.v and re.search(r"[~;|\"\\`]", x.n + x.pl + x.ne): e("sign")
    for f in L:
        K = [c for c in L if c.f is f]; t = sum(1 for i, a in enumerate(K) for b in K[:i] if a.b == b.b)
        if t > 1: bad.append(f"{w}: {f.n}: {t} twins")
    seen = {0}; st = [L[0]]
    while st:
        x = st.pop()
        for y in [x.f, x.m, x.s] + [c for c in L if c.f is x or c.m is x]:
            if y is not None and ix[id(y)] not in seen: seen.add(ix[id(y)]); st.append(y)
    if len(seen) != len(L): bad.append(f"{w}: {len(L) - len(seen)} not in the tree")
    return bad

def row(T):
    L = T["nodes"]; ix = {id(x): i for i, x in enumerate(L)}; r = lambda x: "" if x is None else str(ix[id(x)]); out = []
    for x in L:
        f = [x.n, r(x.f), r(x.m), r(x.s), "d" if x.st == "d" else ""]
        if x.v: f += [x.g, str(x.b), str(x.d or ""), x.pl, x.j, x.ne, getattr(x, "bp", "")]
        else: f += ["", "", "", "", "", x.ne]
        while f and not f[-1]: f.pop()
        out.append("~".join(f))
    return "|".join([T["city"], T["sur"], T["tie"], T["home"], ";".join(out)])

TS = []; bad = []
for city, sur, M in D["F"]:
    for t in range(60):
        keep = set(USED); R = random.Random(f"{city}|{sur}|{t}"); T = build(city, sur, M, R); b = check(T)
        if not b: break
        if t < 59: USED.clear(); USED.update(keep)
    bad += b; TS.append(T); T["t"] = t
print("\n".join(bad[:30])); V = [x for T in TS for x in T["nodes"] if x.v]
sz = sorted(len(T["nodes"]) for T in TS); print(len(TS), "families,", sum(sz), "people in the trees,", len(V), "relatives;", "smallest", sz[0], "middle", sz[len(sz) // 2], "largest", sz[-1])
print("dead", sum(1 for x in V if x.d), "· under 18", sum(1 for x in V if x.age < 18 and not x.d), "· living abroad or in the old home", sum(1 for x in V if x.pl and not x.d), "· families with a tie to Italy", sum(T["tie"] == "it" for T in TS), "+", sum(D["P"][T["city"]]["ctry"] == "Italy" for T in TS), "in Italy")
print("families without anybody dead", sum(not any(x.d for x in T["nodes"]) for T in TS), "· tries", max(T["t"] for T in TS), "· faults", len(bad))
if bad: sys.exit(1)
S = "\n".join(row(T) for T in TS); print(len(S.encode()) // 1024, "KB")
if "--show" in sys.argv:
    for l in S.split("\n")[int(sys.argv[sys.argv.index("--show") + 1])::97]: print(l[:900], "\n")
if "--check" in sys.argv or "--show" in sys.argv: sys.exit()
g = open(GAME, encoding="utf8").read(); m = re.search(r"const TR321_S=`[^`]*`;", g)
if not m: sys.exit("no place for TR321_S in the game file")
open(GAME, "w", encoding="utf8").write(g[:m.start()] + "const TR321_S=`" + S + "`;" + g[m.end():]); print("written")
