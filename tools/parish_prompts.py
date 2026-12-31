#!/usr/bin/env python3
"""Writes the picture prompts of the parish families: docs/parish_prompts/*.md and one JSON for the copy page.
   python3 tools/parish_prompts.py <people.json from tools/parish_people.js> [<out.json>]"""
import json, re, sys, os, hashlib, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT + '/docs/parish_prompts/'
A = json.load(open(sys.argv[1], encoding='utf8')); P = A['out']; FAM = {f['id']: f for f in A['fams']}
def pk(key, L): return L[int(hashlib.sha1(key.encode()).hexdigest()[:12], 16) % len(L)]
FACE = ["long narrow face with a high forehead", "round full face with soft cheeks", "square face with a wide jaw", "heart-shaped face with a small pointed chin", "oval face with high cheekbones", "broad face with low flat cheekbones", "lean face with hollow cheeks", "egg-shaped face with a rounded forehead", "short face with a strong chin", "long jaw and a slightly crooked chin", "wide forehead that narrows to a small mouth", "heavy face with folds beside the mouth", "angular face, one cheekbone a little higher", "soft square face with a dimple in the chin", "diamond-shaped face, narrow at brow and jaw", "flat wide face with full lower cheeks"]
EYE = ["large round", "small deep-set", "almond-shaped", "heavy-lidded", "wide-set", "close-set", "downturned at the outer corners", "slightly upturned", "narrow and lively", "big and tired, with soft bags", "one lid a little lower than the other", "clear and very open"]
NOSE = ["a high arched nose", "a short straight nose", "a broad nose with a round tip", "a long thin nose", "a nose with a small bump on the bridge", "a small upturned nose", "a strong nose, wide at the root", "a nose that leans slightly to the left", "a fleshy nose with wide nostrils", "a narrow nose with a sharp tip"]
MOUTH = ["thin lips", "a full lower lip", "a wide mouth with deep corners", "a small neat mouth", "even full lips", "a crooked mouth, one corner higher", "a long upper lip", "soft lips with fine lines around them"]
BROW = ["thick straight brows", "thin arched brows", "bushy brows that almost meet", "short sparse brows", "angled brows, higher on one side", "long soft brows"]
LOOK = ["a warm small smile, mouth closed", "calm and attentive", "an open laugh about to start", "proud, chin a little raised", "tired after a long day but kind", "shy, eyes almost at the camera", "amused, one brow up", "serious, listening", "a broad honest smile", "thoughtful, looking past the camera", "stern, as if a child has just lied", "curious, head slightly tilted"]
POSE = ["seated, forearms on the table", "standing, arms folded", "leaning on a door frame", "half turned, looking back over the shoulder", "standing, one hand on the back of a chair", "seated sideways on a chair", "standing straight, hands folded in front", "leaning forward on both hands", "standing, one hand in the pocket", "seated, one hand at the chin"]
LIGHT = ["low evening sun from the left", "soft morning light from a window", "warm lamp light from the right", "golden light through blinds", "grey daylight with one warm lamp behind", "late sun behind the shoulder"]
CLO = {
 ('m',1): ["a brown wool cardigan over a checked shirt", "a dark Sunday suit, white shirt, no tie", "a knitted vest over a pale blue shirt with rolled sleeves", "a navy quilted waistcoat over a cream shirt", "a burgundy pullover with a shirt collar", "a grey zip jacket over a polo shirt"],
 ('f',1): ["a black dress with a crocheted shawl", "a flowered blouse under a wine-red cardigan", "a dark blue Sunday dress with small pearl earrings", "a cream knitted jacket over a brown dress", "a kitchen apron over a dotted dress", "a dark green blouse with a brooch"],
 ('m',2): ["a dark polo shirt under a light bomber jacket", "a rolled-up denim shirt", "a charcoal jacket over an open white shirt", "a bordeaux quarter-zip pullover", "a work shirt with an apron over it", "a brown suede jacket over a plain tee"],
 ('f',2): ["a burgundy wrap dress", "a cream blouse and a fine gold chain", "a camel coat open over a dark pullover", "a dark green shirt with rolled sleeves", "a denim jacket over a black dress", "a rust-coloured knitted top"],
 ('m',3): ["a plain hoodie under a dark coat", "a white tee and an open overshirt", "a slim dark jacket over a grey tee", "a knitted polo shirt", "a black bomber jacket", "an oatmeal pullover"],
 ('f',3): ["a leather jacket over a striped top", "a soft oversized pullover", "a satin blouse with small hoop earrings", "a dark blazer over a white tee", "a ribbed top and a thin necklace", "a long coat with a coloured scarf"]}
HOME = {1: ["a small kitchen garden with tomato vines", "a family kitchen with a pot of sauce on the stove", "the wooden pews of an old church", "a front porch with a string of lights", "a dining table laid for Sunday lunch", "a living room with family photos on the wall"],
 2: ["the church hall while the tables are being set", "a kitchen counter full of flour and dough", "a front garden with a lemon tree", "a back yard with a long table and string lights", "the steps of a church after Mass", "a neighbourhood deli counter"],
 3: ["a sidewalk café terrace", "the steps of a church after Mass", "a back yard party at dusk", "a tram stop in the evening"]}
# job word -> clothes, place
JOB = {
 'nurse': ("dark blue hospital scrubs with a cardigan", "a quiet hospital corridor"), 'accountant': ("a neat shirt and a dark waistcoat", "an office with files and two soft-lit screens"), 'schoolteacher': ("a corduroy jacket over a knitted top", "an empty classroom with chairs on the tables"), 'teacher': ("a corduroy jacket over a knitted top", "an empty classroom with chairs on the tables"),
 'paralegal': ("a dark blazer and a light shirt", "a law office with shelves of folders"), 'pharmacist': ("a white coat over a shirt", "a pharmacy counter with drawers and bottles"), 'firefighter': ("a dark blue station shirt without badges", "a fire station hall with a red engine behind"), 'dental hygienist': ("light green scrubs", "a bright dental practice"),
 'architect': ("a black roll-neck", "a drawing table with a white scale model"), 'pastry chef': ("a white chef's jacket dusted with flour", "a bakery kitchen with trays of cakes"), 'court stenographer': ("a grey suit with a simple blouse or shirt", "a wood-panelled courtroom, empty"), 'bank teller': ("a white shirt and a dark waistcoat", "a bank counter with a marble top"),
 'engineer at the port': ("a hi-vis vest over a work shirt, a hard hat under the arm", "a container port with cranes at dusk"), 'physical therapist': ("a white polo shirt", "a therapy room with a wall bar"), 'realtor': ("a light suit jacket", "an empty sunlit living room"), 'music teacher': ("a velvet jacket over a dark top", "a room with an upright piano"),
 'insurance adjuster': ("a rain jacket over a shirt, a tablet in the hand", "a street beside a dented car"), 'city planner': ("a dark jacket, rolled-up plans under the arm", "a city hall office with a model of a neighbourhood"), "deli owner's right hand": ("a striped apron over a white shirt", "a deli counter with hams and cheeses"), 'sommelier': ("a black waistcoat and white shirt", "a wine cellar with rows of bottles"),
 'florist': ("a green apron over a linen shirt", "a flower shop full of buckets"), 'mechanic with': ("dark overalls with rolled sleeves", "a garage with a car on the lift"), 'junior lawyer': ("a new dark suit", "a law library with a green lamp"), 'city bus mechanic': ("grey overalls", "a bus depot at night"), 'translator': ("a beige blazer, a headset around the neck", "an office with tall windows"),
 'bar or club owner': ("a velvet jacket over a black shirt", "a bar with glowing bottles"), 'journalist': ("a field jacket, a notebook in the hand", "a newsroom at night"), 'lawyer': ("a tailored dark suit", "a law library with a green lamp"), 'casino boss': ("a midnight-blue dinner jacket", "a casino floor out of focus"), 'athlete': ("a plain track jacket", "an empty stadium tribune"),
 'mechanic': ("dark overalls with rolled sleeves", "a garage with a car on the lift"), 'doctor': ("a white coat over a shirt", "a hospital corridor"), 'art dealer': ("a black suit with a coloured scarf", "a gallery with large dark paintings"), 'armoured-truck driver': ("a dark plain uniform shirt without badges", "a garage with a heavy steel truck"), 'dock worker': ("a hi-vis vest over a hoodie", "a quay with containers"),
 'pilot': ("a white pilot's shirt without badges", "a small hangar with a propeller plane"), 'jeweller': ("a dark waistcoat, a loupe on a cord", "a workshop bench under a lamp"), 'car dealer': ("a light suit, no tie", "a car lot at dusk"), 'trucker': ("a checked flannel shirt and a plain cap", "a truck stop at night"), 'banker': ("a grey three-piece suit", "a high office over the city"),
 'bank manager': ("a navy suit", "a bank hall with a vault door"), 'security guard': ("a plain black jacket", "the lobby of an office tower at night"), 'union boss': ("a leather jacket over a work shirt", "a union hall with folding chairs"), 'arms dealer': ("a long dark coat over a black shirt", "a warehouse with closed crates"), 'estate agent': ("a light suit jacket", "an empty sunlit apartment"),
 'chemist': ("a white lab coat", "a laboratory with glassware"), 'prison guard': ("a plain dark uniform shirt without badges", "a long corridor with steel doors"), 'curator': ("a dark linen suit", "a museum hall with statues"), 'celebrity': ("a glittering evening jacket", "a red carpet at night, lights out of focus"), 'builder': ("a dusty work jacket, a hard hat under the arm", "a building site at sunset"),
 'dispatcher': ("a shirt with a headset around the neck", "a control room with soft screens"), 'import-export broker': ("a linen suit", "a port office with a map"), 'detective': ("a raincoat over a plain suit", "an office with a cork board, unreadable"), 'charmer': ("an open silk shirt", "a hotel bar in warm light"), 'shopkeeper': ("an apron over a checked shirt", "a corner shop with full shelves"),
 'notary': ("a dark suit with a waistcoat", "an office with leather-bound books"), 'politician': ("a blue suit", "a town hall with tall windows"), 'landlord': ("a camel coat, a ring of keys in the hand", "the stairwell of an old apartment house"), 'ship captain': ("a dark blue pea coat", "the bridge of a ship at dawn"), 'musician': ("a dark velvet jacket", "a small stage with an instrument behind"),
 'surgeon': ("green surgical scrubs", "a bright operating hall, empty"), 'army veteran': ("an old olive field jacket without badges", "a porch at dusk")}
def job_of(j):
    l = j.lower()
    for k in sorted(JOB, key=len, reverse=True):
        if k in l: return JOB[k]
    return None
THING = {'Caruso':'a small silver fish pin','Mancini':'a braided leather bracelet','Vitale':'a thin gold ring with a red stone','Mariani':'a tiny bell on a cord','Serra':'a small olive-wood cross','Gentile':'a green bergamot-leaf pin','Barbieri':'a silver button worn as a pendant','Martinelli':'a small coral horn','Gallo':'a tiny gold rooster pin','Lombardi':'a bronze saint medal, worn smooth','Giordano':'a blue glass bead on a thread','Marino':'a small anchor pin','Ferraro':'a plain iron ring','Leone':"a ring with a small lion's head"}
NAT = {'United States of America':'American','Canada':'Canadian','United Kingdom':'British','Australia':'Australian','New Zealand':'New Zealander','Jamaica':'Jamaican','Mexico':'Mexican','Guatemala':'Guatemalan','Cuba':'Cuban','Dominican Rep.':'Dominican','Colombia':'Colombian','Peru':'Peruvian','Bolivia':'Bolivian','Argentina':'Argentinian','Paraguay':'Paraguayan','Brazil':'Brazilian','Spain':'Spanish','Italy':'Italian','Netherlands':'Dutch','Russia':'Russian','Albania':'Albanian','Nigeria':'Nigerian','South Africa':'South African','Morocco':'Moroccan','Guinea-Bissau':'from Guinea-Bissau','China':'Chinese','Japan':'Japanese','Philippines':'Filipino','Thailand':'Thai','Myanmar':'from Myanmar','Malaysia':'Malaysian','United Arab Emirates':'Emirati','Papua New Guinea':'from Papua New Guinea'}
OWN = {'Roland Carter':"He stands 184 cm (6′0″), solid, and looks. He has deep brown skin, short black hair, a goatee, dark brown eyes.", 'Tyrell Price':"He stands 176 cm (5′9″), compact, and looks. He has brown skin, buzz-cut black hair, a moustache, dark brown eyes.", 'Edoardo Lombardo':"He stands 179 cm (5′10″), slim, and looks. He has olive skin, wavy dark brown hair, a few days of stubble, hazel eyes."}
def look(x):
    t = OWN.get(x['n']) or ' '.join(x['L'][:2])
    h = re.search(r'stands (\d+ cm \([^)]*\)), (.*?), and looks', t)
    m = re.search(r'has (.+?) skin, (.+?), (?:(a (?:goatee|moustache|full beard|few days of stubble)), )?([a-z\- ]+ eyes)(, (?:round|aviator) glasses)?', t)
    assert h and m, (x['n'], t)
    return dict(cm=h[1], build=h[2], skin=m[1], hair=m[2].replace('a shaved head', 'shaved head'), beard=m[3] or '', eyes=m[4][:-5], gl=(m[5] or '')[2:])
KIDS = {}
def rel(x):
    """LA only: whose child, husband or wife."""
    F = FAM[x['fid']]; M = [y for y in P if y['fid'] == x['fid']]; g1 = [y['n'] for y in M if y['g'] == 1]; g3 = [y['n'] for y in M if y['g'] == 3]
    if x['g'] == 1: return ('husband of ' if x['sex'] == 'm' else 'wife of ') + next(n for n in g1 if n != x['n'])
    i = 0
    for k, (a, b, her) in enumerate(F['g2']):
        ch = g3[i:i + F['n3'][k]]; i += F['n3'][k]
        if x['n'] == a: return ('son' if x['sex'] == 'm' else 'daughter') + f' of {g1[0]} and {g1[1]}, married to {b}'
        if x['n'] == b: return f'married to {a}'
        if x['n'] in ch: return ('son' if x['sex'] == 'm' else 'daughter') + f' of {a} and {b}'
    raise SystemExit('no parents for ' + x['n'])
def lines(x):
    n = x['n']; L = look(x); la = x['city'] == 'Los Angeles'; g = x['g']; sx = x['sex']; He = 'He' if sx == 'm' else 'She'; man = 'man' if sx == 'm' else 'woman'
    key = x['fid']; top = next(y for y in P if y['fid'] == key)
    blood = (not x['par']['inl'] and not (g == 1 and sx == 'f')) if la else x['eth'] == top['eth']
    if la and g == 3 and int(hashlib.sha1(n.encode()).hexdigest(), 16) % 3 == 0: blood = False
    nose = pk(key + 'nose', NOSE) if blood else pk(n + 'nose', NOSE); brow = pk(key + 'brow', BROW) if blood else pk(n + 'brow', BROW)
    if la:
        her = x['par']['her']; her = re.sub(r'^Born in (Los Angeles to Italian parents)$', r'born in \1', her); her = re.sub(r'^Born in (.*)$', r'born in \1', her)
        job = re.sub(r'\b(his|her) own\b', ('his' if sx == 'm' else 'her') + ' own', x['par']['job'])
        role = job or ('retired' if g == 1 else 'raising a family and helping in the parish'); r = rel(x)
        who = f"{n}, {x['age']}, {man}, {her}; {role}. Lives in Los Angeles; {r}. The {x['sur']} family, {x['ch']}."
    else:
        c = x['ctry']['ctry']; nat = NAT[c]
        if nat == 'American': nat = {'black':'Black American','latino':'Latino American' if sx == 'm' else 'Latina American','asian':'Asian American'}.get(x['eth'], 'American')
        job = x['job'].lower()
        if job == 'athlete' and x['age'] > 42: job = 'former athlete'
        if job == 'priest' and sx == 'f': job = 'lay minister of the church'
        if job == 'family': job = 'at home with the family'
        job = {'dj':'DJ'}.get(job, job); r = {1:'oldest generation',2:'middle generation',3:'youngest generation'}[g]
        who = f"{n}, {x['age']}, {man}, {nat}; {job}. Lives in {x['city']}, {c}. The {x['sur']} family, {x['ch']}."
    J = job_of(job) if job else None
    if J: clo, place = J
    elif 'priest' in job or 'minister' in job: clo, place = ("plain black clothes with a white collar" if sx == 'm' else "a plain dark dress and a grey cardigan"), "a church with candles"
    elif job and not la and job != 'at home with the family': an = ('an ' if job[0].lower() in 'aeio' else 'a ') + job; clo, place = f"clean everyday working clothes of {an}", f"the workplace of {an}"
    else: clo, place = pk(n + 'clo', CLO[(sx, g)]), pk(n + 'pl', HOME[g])
    if la and sx == 'f': clo = clo.replace('blouse or shirt', 'blouse')
    if la and sx == 'm': clo = clo.replace('blouse or shirt', 'shirt')
    city = x['city'].split(' (')[0]
    face = f"{pk(n + 'face', FACE)}; {brow}; {pk(n + 'eye', EYE)} {L['eyes']} eyes".replace('downturned at the outer corners ' + L['eyes'] + ' eyes', L['eyes'] + ' eyes, downturned at the outer corners').replace('big and tired, with soft bags ' + L['eyes'] + ' eyes', 'big tired ' + L['eyes'] + ' eyes with soft bags').replace('one lid a little lower than the other ' + L['eyes'] + ' eyes', L['eyes'] + ' eyes, one lid a little lower than the other').replace('clear and very open ' + L['eyes'] + ' eyes', 'clear, very open ' + L['eyes'] + ' eyes')
    face += f"; {nose}; {pk(n + 'mouth', MOUTH)}; {L['skin']} skin" + (', ' + L['gl'] if L['gl'] else '') + '. No scars.'
    T = [('WHO', who), ('FACE', face), ('EXPRESSION', pk(n + 'look', LOOK) + '.'), ('HAIR', L['hair'] + (f"; {L['beard']}" if L['beard'] else ('; clean-shaven' if sx == 'm' else '')) + '.'), ('BODY', f"{L['cm']}, {L['build']}."),
         ('CLOTHES', clo + ('; ' + THING[x['sur']] + ', the small thing this family shares' if la else '') + '.'), ('POSE', pk(n + 'pose', POSE) + ', waist up.'), ('PLACE', f"{place}, {city}, out of focus; {pk(n + 'light', LIGHT)}.")]
    return T, r
HEAD = 'Create ONE portrait for my fictional game "Golden Globe". Upright 5:6 (final size 1000 × 1200). Realistic, finely detailed cinematic oil painting, like a still from an expensive new series, set in 2026: real skin, warm light, deep shadow, espresso brown, bordeaux red and antique gold.'
RULES = 'RULES: A new person, never the face of the last picture. Ordinary churchgoing people: no weapons, no gang look, no tattoos. Face in the upper middle, five fingers on each hand. Clothes, hair, phones, cars and buildings of 2026; nothing retro, no sepia. No text, letters, logos, badges, frame or watermark. Not a real person.'
START = '''You are the portrait artist of my game "Golden Globe", a fictional game set in 2026. Now come the parish families: ordinary, churchgoing people. I send you one prompt at a time; each prompt is one person and one picture.

How you work:
1. Follow every line: FACE, EXPRESSION, HAIR, BODY, CLOTHES, POSE, PLACE. If two lines clash, FACE and BODY win.
2. Every portrait is a new person. Members of one family may share the nose and the brows when the prompt says the same; the rest of the face is always different.
3. These are not criminals: warm, proud, tired, funny or stern people with a job and a family. No fashion models.
4. Everything is of 2026: clothes, haircuts, phones, cars, lamps, buildings. Nothing retro, no sepia.
5. Style: realistic, finely detailed cinematic oil painting. Real skin: pores, wrinkles, uneven colour. No plastic gloss.
6. Colours: warm light and deep shadow, espresso brown, bordeaux red and antique gold.
7. No weapons, no gang look, no tattoos, no scars. Five fingers on each hand.
8. One upright picture, 5:6 (1000 × 1200), the face in the upper middle. No text, letters, logos, badges, frame or watermark. Nobody looks like a real person.

Answer "ready" and wait for the first prompt.'''
def block(T): return HEAD + '\n' + '\n'.join(f'{a}: {b}' for a, b in T) + '\n' + RULES
def main():
    os.makedirs(OUT, exist_ok=True); D = []; seen = collections.OrderedDict()
    for i, x in enumerate(P, 1):
        T, r = lines(x); d = dict(no=i, n=x['n'], a=x['age'], g=x['g'], f=x['slug'] + '.webp', c=x['city'], y=x['ctry']['ctry'], co=x['ctry']['cont'], h=x['ch'], s=x['sur'], r=r, w=T[0][1].split('; ', 1)[1].split('.')[0] if x['city'] != 'Los Angeles' else (x['par']['job'] or ('retired' if x['g'] == 1 else '')), t=T)
        D.append(d); seen.setdefault((d['c'], d['s']), []).append(d)
    LA = [d for d in D if d['c'] == 'Los Angeles']; assert len(LA) == 168 and [d['no'] for d in LA] == list(range(1, 169))
    G = {1:'Grandparents',2:'Parents',3:'Grown children'}; O = {1:'Oldest',2:'Middle',3:'Youngest'}
    def person(d): return f"### P{d['no']:04d} · {d['n']} · {d['s']} family\nFile: `{d['f']}`\n\n```text\n{block(d['t'])}\n```\n"
    M = ['# The parish families of Los Angeles — who lives there, and one prompt a person', '', '**14 families, 168 people, four churches.** The same people in every new game. All are grown; the small children of the families have no name in the game and need no picture. Send the start text of `00_START_HERE.md` first.', '', '## Who lives in Los Angeles, per family', '']
    for (c, s), L in seen.items():
        if c != 'Los Angeles': continue
        F = next(f for f in A['fams'] if f['sur'] == s)
        M += [f"### {s} — {len(L)} people · {L[0]['h']}", f"From {F['town']}, {F['reg']}; in Los Angeles since {F['came']}. Family thing in every picture: {THING[s]}.", '', '| No | Name | Age | Generation | Family tie | Job | File |', '|---:|---|---:|---|---|---|---|'] + [f"| P{d['no']:04d} | {d['n']} | {d['a']} | {G[d['g']]} | {d['r']} | {d['w'] or '—'} | `{d['f']}` |" for d in L] + ['']
    M += ['## The prompts', '']
    for (c, s), L in seen.items():
        if c == 'Los Angeles': M += [f'## {s}', ''] + [person(d) for d in L]
    open(OUT + '01_LOS_ANGELES.md', 'w', encoding='utf8').write('\n'.join(M))
    ORD = [('na', 'NORTH_AMERICA', 'North America and the Caribbean'), ('sa', 'SOUTH_AMERICA', 'South America'), ('eu', 'EUROPE', 'Europe'), ('af', 'AFRICA', 'Africa'), ('as', 'ASIA', 'Asia'), ('oc', 'OCEANIA', 'Oceania')]
    idx = []
    for k, (co, fn, nm) in enumerate(ORD, 2):
        L = [d for d in D if d['co'] == co and d['c'] != 'Los Angeles']; cs = list(dict.fromkeys(d['c'] for d in L)); f = f'{k:02d}_{fn}.md'; idx.append((f, nm, len(cs), len({(d["c"], d["s"]) for d in L}), len(L)))
        M = [f'# The parish families of {nm} — not in Los Angeles', '', f'{len(cs)} cities, {idx[-1][3]} families, {len(L)} people. Send the start text of `00_START_HERE.md` once in every new chat, then one grey block a person.', '']
        for c in cs:
            C = [d for d in L if d['c'] == c]; M += [f"## {c}, {C[0]['y']} — {C[0]['h']}", '', '| Family | People |', '|---|---|'] + [f"| {s} | " + ', '.join(f"{d['n']} ({d['a']})" for d in C if d['s'] == s) + ' |' for s in dict.fromkeys(d['s'] for d in C)] + ['']
            M += [f"**P{d['no']:04d} · {d['n']}** · `{d['f']}`\n\n```text\n" + '\n'.join(f'{a}: {b}' for a, b in d['t']) + '\n```\n' for d in C]
        open(OUT + f, 'w', encoding='utf8').write('\n'.join(M))
    assert sum(r[4] for r in idx) + 168 == len(D), (idx, len(D))
    sl = collections.Counter(d['f'] for d in D); assert not [f for f, c in sl.items() if c > 1], [f for f, c in sl.items() if c > 1]
    M = ['# The parish families — picture prompts', '', 'Written by `tools/parish_prompts.py` from the game itself. Pictures: 1000 × 1200 WebP in `images/people/` under the file name of the person, then `python3 tools/pictures.py`.', '', '| File | Where | Cities | Families | People |', '|---|---|---:|---:|---:|', '| `01_LOS_ANGELES.md` | **Los Angeles** | 1 | 14 | 168 |'] + [f'| `{f}` | {nm} | {a} | {b} | {c} |' for f, nm, a, b, c in idx] + ['', '## 1. Start text (send once in every new chat)', '', '```text', START, '```', '', '## 2. Then, per person', '', '- One prompt, one picture. After about twelve pictures open a new chat and send the start text again.', '- Copy the grey block of the person and send it as it is. Style and rules stand in the start text; the blocks of Los Angeles repeat them.', '', 
         '## 3. Good to know', '', '- Age, height, build, skin, hair, beard, eyes and glasses are those of the game; a scar the game rolled is left out (golden rule 17: ordinary people have none). Face shape, clothes, pose, place and the small family thing are written for the picture.', '- The 716 rows under "Group 16 — The parish families" in `docs/PICTURES_2.md` are other people: recruits of Los Angeles whom a friend or relative knows, no families.', '- Three pairs of names give one file name, so one picture serves both: Armando Cassama / Cassamá, Baciro Cassama / Cassamá, Hessa Al-Mazrouei / Al Mazrouei.', '- Marcus Carter (San Bernardino), Darnell Price (Detroit) and Ciro Lombardo (Milan) share their name with a gang or syndicate leader; they have their own look here.']
    open(OUT + '00_START_HERE.md', 'w', encoding='utf8').write('\n'.join(M) + '\n')
    churches()
    if len(sys.argv) > 2: json.dump(dict(start=START, head=HEAD, rules=RULES, d=D, fams=[dict(s=f['sur'], town=f['town'], reg=f['reg'], came=f['came'], th=THING[f['sur']]) for f in A['fams']]), open(sys.argv[2], 'w', encoding='utf8'), ensure_ascii=False)
    print(len(D), idx)
def tr(fid, sur):
    v = A['tree'].get(fid)
    return f' of {v[0]}; {v[2]}' if v else ''
def churches():
    """docs/CHURCHES.md (golden rule 36) and dist/ParishPrompts.zip for the picture generator."""
    C = collections.OrderedDict()
    for x in P: C.setdefault(x['city'], dict(c=x['ctry']['ctry'], co=x['ctry']['cont'], ch=[], f=collections.OrderedDict())); c = C[x['city']]; x['ch'] in c['ch'] or c['ch'].append(x['ch']); c['f'][x['sur']] = c['f'].get(x['sur'], 0) + 1; c.setdefault('id', {})[x['sur']] = x['fid']
    NM = dict(na='North America and the Caribbean', sa='South America', eu='Europe', af='Africa', oc='Oceania'); NM['as'] = 'Asia'
    M = ['# The churches — every open city, its churches and its parish families', '', 'Written by `tools/parish_prompts.py` from the game; do not edit by hand. For the question of golden rule 36: *"Shall we make a new church with a new family in an open city?"*', '',
         f"**{len(C)} open cities, {sum(len(c['ch']) for c in C.values())} churches.** Los Angeles has 4 churches and 14 families, every other city 1 church and 6 families. Every family has a real family tree since v321 (`tools/trees/`): the parents, the children, the ones by marriage, the dead with their years, and the old home; {sum(1 for v in A['tree'].values() if 'Italy' in v[2])} of them have a tie to Italy.", '', 'A family stands here as: surname (members in the parish of everybody in the tree, the dead counted; old home).', '']
    for co in ('na', 'sa', 'eu', 'af', 'as', 'oc'):
        M += [f'## {NM[co]}', '', '| City | Country | Churches | Families |', '|---|---|---|---|'] + [f"| {'**' + n + '**' if n == 'Los Angeles' else n} | {c['c']} | {len(c['ch'])}: {', '.join(c['ch'])} | {', '.join(f'{s} ({k}' + tr(c['id'][s], s) + ')' for s, k in c['f'].items())} |" for n, c in C.items() if c['co'] == co] + ['']
    M += ['## Before a new church is built', '', '- A second church in a city outside Los Angeles is not one more name in `CHS310`: `clRole310` and the clergy batch count on one church there (the priest, the monsignor and the bishop would change places), and `BATCH135` counts by position. The new clergy get a batch of their own at the end.', '- A family anywhere needs its tree (v321): after the people are in the game, `node tools/trees/export.js <file>` and `python3 tools/trees/trees.py <file>` write the trees anew; the same city and surname always give the same family.', '- Nobody is renamed (golden rule 25: `same25.js` says 0 changed), everybody has a tie (golden rule 19), and the new people get their picture prompts: `node tools/parish_people.js <file>`, then `python3 tools/parish_prompts.py <file>` writes this list, the prompts and the zip anew.']
    open(ROOT + '/docs/CHURCHES.md', 'w', encoding='utf8').write('\n'.join(M) + '\n')
    import zipfile; os.makedirs(ROOT + '/dist', exist_ok=True)
    with zipfile.ZipFile(ROOT + '/dist/ParishPrompts.zip', 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(os.listdir(OUT)): z.write(OUT + f, 'ParishPrompts/' + f)
if __name__ == '__main__': main()
