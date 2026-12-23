#!/usr/bin/env python3
# Writes the 555 portrait prompts for ChatGPT and the gang book (Session 116).
#   python3 tools/gang_prompts.py            -> docs/gang_prompts/*
# Sources: tools/gangs/gangs_1..4.txt (one hand-written line a gang), decks.py (the building blocks), places.txt,
# people.json (the leaders as the game knows them), lines.json (the game's own sentence of a gang). Same input, same output.
import json,re,random,collections,csv,os,sys
R=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,R+'/gangs')
import decks as D
OUT=os.path.join(R,'..','docs','gang_prompts');os.makedirs(OUT,exist_ok=True)
J=lambda f:json.load(open(R+'/gangs/'+f,encoding='utf-8'))
P=J('people.json');X=J('lines.json');G={}
K='n word cls origin col ink dress sign arms beh story'.split()
for i in '1234':
    for l in open(f'{R}/gangs/gangs_{i}.txt',encoding='utf-8'):
        if l.strip() and l[0]!='#':
            g=dict(zip(K,[x.strip() for x in l.rstrip('\n').split(' | ')]))
            if g['story']=='-':g['story']=X[g['n']]
            G[g['n']]=g
GX={}
for l in open(R+'/gangs/gangs_5.txt',encoding='utf-8'):
    if l.strip() and l[0]!='#':
        g=dict(zip(K,[x.strip() for x in l.rstrip('\n').split(' | ')]));GX[g['n']]=g
N1=len(P);P=P+J('people2.json') # 556-565: the street leaders found later (v237); they come last, so 1-555 stay as they were
PL={}
for l in open(R+'/gangs/places.txt',encoding='utf-8'):
    if ':' in l:
        a,b=l.split(':',1);PL[a]=[x.strip() for x in b.split(';')]
WG={'street':'blk blk_east blk_south','chicano':'chicano norte texas centam','carib':'latin_east dominican cuban haitian jamaican brazil','asian':'seasian chinese filipino malay','biker':'biker aussie',
 'euro':'italian_us italian sicilian napoli puglia abruzzo albanian irish russian armenian chaldean moroccan vancouver','narco':'narco gaucho paisa andean','field':'manila mindanao myanmar png bissau gulf nigerian'}
WG={c:k for k,v in WG.items() for c in v.split()}
LIGHT=re.compile(r'^(none|almost none|most wear none|rare|few|very little|little and old|one saint|a few)')
HEAVY=set('chicano norte texas centam latin_east blk blk_east blk_south seasian manila brazil dominican jamaican filipino biker aussie haitian vancouver puglia abruzzo'.split())
QUIET={'Vineland Boys','Wah Ching','Big Circle Boys','Cosca Tegano','Cosca Condello','The Corporation','Wa Army Brokers','Buraimi Road Men','Logan Street','Mandamento della Noce','Best Friends','Clan del Golfo','Réseau Erramach','Los Flacos','Nuestra Familia','Philly Black Mafia'}
GRP=[('png','Papua'),('black','African|Bahamian|Haitian|Jamaican|Belizean|Afro|Nigerian|Guinean|Caribbean|Antillean|Black-Latino|Dominico'),
 ('pacific','Samoan|Tongan|Māori|Chamorro|Pacific'),('south','Indo-Canadian|Punjabi|Malaysian Indian'),
 ('asia','Cantonese|Chinese|Taiwan|Vietnam|Cambodia|Laotian|Hmong|Filipino|Fujian|Hong Kong|Toisan|Guangzhou|Wa from|Pa-O|Shan|Kachin|Malaysian|Korean|Yunnan|Teochew'),
 ('med','Italian|Sicilian|Calabrian|Neapolitan|Campanian|Barese|Albanian|Armenian|Leban|Iran|Persian|Chaldean|Moroccan|Riffian|Omani|Emirati|Baluchi|Georgian'),
 ('white','White|Irish|Norwegian|German|Québécois|Russian|Ukrainian|Appalachian')]
def grp(o):
    for k,r in GRP:
        if re.search(r,o):return k
    return 'latin'
NONUS={'narco','gaucho','andean','paisa','italian','sicilian','napoli','puglia','abruzzo','manila','mindanao','myanmar','malay','png','bissau','gulf','nigerian','moroccan','brazil','aussie'}
LSUR=re.compile(r'\b(Calderón|Reyes|Vega|Cruz|Ruiz|Diaz|Morales|Santos|Ortiz|Rivera|Lopez|Garcia|Flores|Rios|Mendoza|Valdez|Castillo|Navarro|Torres|Ramirez|Hernandez|Martinez|Gonzalez|Perez|Sanchez|Moreno|Aguilar|Rojas|Soto|Salazar|Guzman|Veneno|León|Rey)\b')
use=collections.defaultdict(collections.Counter);last=collections.defaultdict(lambda:collections.defaultdict(collections.Counter));bat=collections.defaultdict(set)
def deal(deck,opts,p,rnd,cost=None):
    opts=list(opts);b=(p['id']-1)//4
    def sc(o):
        k=o if isinstance(o,str) else o[0]
        return use[deck][k]+(4 if (deck,k) in bat[b] else 0)+2.2*last[p['fac']][deck][k]+rnd.random()*1.4+(cost(o) if cost else 0)
    o=min(opts,key=sc);k=o if isinstance(o,str) else o[0]
    use[deck][k]+=1;bat[b].add((deck,k));last[p['fac']][deck][k]+=1;return o
def fill(t,a,b):return t.replace('{a}',a).replace('{b}',b)
def cap1(t):return t[:1].upper()+t[1:]
def two(t):return bool(re.search(r'both|two |hands|forearms|forearm|palm|wrists|arms |arm\b|fists|cloak|knuckles together|fingertips|other hand|on the (chest|belt|knee)',t))
LONG=re.compile(r'rifle|shotgun|carbine|SMG|AK|gun prop|launcher|AR-style|lupara|machine|MAC|pump')
rows=[]
for p in P:
    g=G.get(p['fac']) or GX[p['fac']];rnd=random.Random('golden|'+p['fn']);d=p['d'];fem=' She ' in ' '+d;he,his,him=('she','her','her') if fem else ('he','his','him');age=p['age'];c=g['cls'];wg=WG[c]
    cols=[x.strip() for x in g['col'].split(',')];a=cols[0] if rnd.random()<.68 or len(cols)<3 else cols[1];b=rnd.choice([x for x in cols if x!=a])
    # origin
    O=[x.strip() for x in g['origin'].split(';')];W=[1/(i+1.0) for i in range(len(O))]
    if c not in NONUS:
        eth=p['eth'];ok={'latino':('latin','black'),'black':('black','pacific','latin'),'asian':('asia','pacific','south'),'ital':('med','white','latin'),'white':('white','med','latin','asia'),'slav':('med','white')}[eth]
        for i,o in enumerate(O):
            k=grp(o)
            if k not in ok:W[i]*=.02
            elif ok[0]!=k:W[i]*=.35
            if eth=='latino' and k=='black' and not re.search('Latino|Dominic|Afro|Cuban',o):W[i]*=.02
    o=rnd.choices(O,W)[0];o=p.get('o',o)
    if c in('blk','blk_east','blk_south') and p['eth']=='latino' and grp(o)!='latin' and 'Latino' not in o:o='Mexican-American raised among the set'
    k=grp(o);hk={'latin':'latin','black':'black','png':'black','pacific':'latin','south':'euro','asia':'asia','med':'euro','white':'euro'}[k]
    # what the game already fixed
    h=re.search(r'stands (\d+ cm \([^)]*\)), ([^,]*), and looks ([^.]*)\.',d);ht,bw,looks=h[1],h[2],h[3]
    sk=re.search(r'has (.*?) skin',d)[1];iris=re.search(r', ([\w-]+(?: \w+)?) eyes',d)[1];be=next((v for r,v in(('full beard','full'),('goatee','goatee'),('moustache','moustache'),('stubble','stubble')) if r in d),'none')
    if k=='png' or c=='bissau':sk='deep brown'
    if k=='black' and sk in('fair','light','olive'):sk='brown'
    tone=deal('tone'+sk,D.TONE[sk],p,rnd)
    if iris in('grey-blue','green') and k in('black','asia','png'):iris+=' contact lenses over dark'
    face=deal('face',D.FACE,p,rnd);eyes=deal('eyes',D.EYESA if k=='asia' else D.EYES,p,rnd);brow=deal('brow',D.BROW,p,rnd,lambda x:3 if fem and 'bushy' in x else 0);nose=deal('nose',D.NOSE,p,rnd);mouth=deal('mouth',D.MOUTH,p,rnd);skin=deal('skin',D.SKIN,p,rnd,lambda x:9 if (age<36 and re.search('wrinkles|forehead lines|weathered|sun damage',x)) or (fem and 'razor' in x) or (age>44 and 'keloid' in x) else 0)
    body=deal('body'+bw,D.BODY.get(bw,D.BODY['x']),p,rnd,lambda x:(9 if int(ht[:3])>182 and re.search('short|small',x) else 0)+(9 if int(ht[:3])<178 and re.search('giant|taller|^tall',x) else 0)+(9 if fem and 'wall of a man' in x else 0))
    scar=''
    if 'pale scar through one eyebrow' in d and rnd.random()<.5:scar=deal('scar',['a pale scar splitting the left eyebrow','a thin scar from the right brow into the temple','an old stitched cut through the outer end of one brow','a scar that leaves a bare gap in the eyebrow','a short white scar from brow to eyelid'],p,rnd)
    if 'two old scars' in d:scar='two old scars, one on the cheek and one on the brow'
    glass=deal('glass',['clear aviator glasses','yellow-tinted aviator glasses, eyes visible','aviator glasses hanging from the collar','gold-framed aviator glasses low on the nose'],p,rnd) if 'glasses' in d else ''
    # power -> how loud
    s=p['pw']+(.5 if age>=44 else -.4 if age<27 else 0)+rnd.uniform(-.45,.75);lv=max(1,min(5,round(s)));quiet=(p['fac'] in QUIET and rnd.random()<.8) or (lv>=3 and rnd.random()<.07)
    kind='young, rising leader' if age<28 else 'established leader' if age<39 else 'veteran leader' if age<50 else 'old boss'
    # hair, beard, head
    hp=D.HAIR['f'] if fem else D.HAIR[hk]
    def hc(x):
        z=0
        if age<33 and re.search('reced|grey|silver|thinning|white streak',x):z+=9
        if age>39 and re.search('blue ends|green tips|purple|teal|fringe hiding|copper streaks|red-dyed',x):z+=3
        if fem and k!='black' and re.search('box braids|locs|afro',x):z+=9
        if c in('italian','sicilian','gulf','bissau','myanmar') and re.search('mohawk|plait|green tips|braid|mullet|tail|bleached|frosted|teal|purple',x):z+=4
        return z
    hair=deal('hair'+('f' if fem else hk),hp,p,rnd,hc);beard='' if fem else deal('beard'+be,D.BEARD[be],p,rnd,lambda x:9 if age<33 and 'grey' in x or age<33 and 'salt' in x else 0)
    big=re.search('afro|mohawk|high-top|pompadour|quiff|high knot|top-knot|man-bun|wrapped high',hair)
    head='';full=False
    if rnd.random()<(.55 if not big else .2):
        ho=[x for x in D.HEAD[wg] if not (big and not re.search('bandana tied|headband|glasses|cloth',x)) and not (k!='black' and 'durag' in x) and not (glass and 'glasses' in x)]
        if ho:head=fill(deal('head'+wg,ho,p,rnd,lambda x:1.5 if 'entire neck' in x or 'one wide opening' in x else 0),a,b);full=bool(re.search('entire neck|one wide opening|to the jaw',head))
    # jewellery and teeth
    n=1 if quiet else {1:rnd.choice([0,1]),2:rnd.choice([1,2]),3:rnd.choice([2,3]),4:3,5:4}[lv];pool=[('chain',D.CHAIN),('wrist',D.WRIST),('ring',D.RING),('ear',D.EAR)];rnd.shuffle(pool)
    if lv>=4 and not quiet:pool.sort(key=lambda t:t[0]=='ear')
    if full:pool.sort(key=lambda t:t[0]=='chain')
    jew=[deal(q,[y for y in v if not (lv<3 and re.search('diamond|exceptionally',y))],p,rnd) for q,v in pool[:n]]
    grill=(not full) and (not quiet) and rnd.random()<{1:.08,2:.2,3:.36,4:.5,5:.68}[lv]
    ex=deal('expr',[x for x in D.EXPR if x[1]==(1 if grill else 0) or (not grill and not full and x[1]==1 and rnd.random()<.45)],p,rnd,lambda x:-1.2 if 'Reckless' in p['bg'] and re.search('wild|shouting|unpredictable|taunting',x[0]) else 0)
    teeth=deal('grill',D.GRILL,p,rnd) if grill else (deal('teeth',D.TEETH,p,rnd) if ex[1] else ('hidden behind the cloth' if full else 'mouth closed, no teeth shown'))
    # ink
    light=bool(LIGHT.match(g['ink']));none=g['ink'].startswith('none') and rnd.random()<.7
    cov={5:'AAB',4:'ABBC',3:'BBCC',2:'CCD',1:'CDE'}[lv];cv=rnd.choice(cov)
    if c not in HEAVY and cv in 'AB':cv=chr(ord(cv)+(1 if rnd.random()<.6 else 0)) if cv=='A' else rnd.choice('BCC')
    if light:cv='F' if none else rnd.choice('EEEF' if lv<4 else 'EED')
    elif rnd.random()<.035:cv='F'
    covt={'A':'almost total: scalp or forehead, cheeks, throat, chest, stomach, both arms, hands and fingers','B':'heavy: both sleeves, hands, throat and chest, two or three pieces on the face','C':'strong: one full sleeve, one half sleeve, hands, side of the neck, one small piece on the face','D':'scattered patchwork on arms, hand and neck, bare skin between','E':'one to three small pieces, easy to miss','F':'no visible tattoos; scars, rings and posture tell the story'}[cv]
    inkbody=g['ink'].split(':',1)[-1];mot=[re.sub(r'\s+',' ',x).strip() for x in re.split(r'[,;]',inkbody)];mot=[x for x in mot if 6<len(x)<75 and not re.search(r'\b(style|shading|ink|colour|lines?|work|sleeves|coverage|pieces|artwork|skin)\b|^the rest|^neat|^small and|^dense|^professional|^no ',x)]
    rnd.shuffle(mot);nk=re.search('“(.+?)”',p['n']);nk=nk[1] if nk else '';nm=D.NICK.get(nk)
    if cv=='F':ink='none visible. '+cap1(covt.split('; ')[1])+'.'
    else:
        w=deal('where',[y for y in D.WHERE if not re.search('ear|knuckles|back of the hand|side of the neck',y)],p,rnd) if cv!='E' else deal('where',D.WHERE,p,rnd);w2=deal('where',[y for y in D.WHERE if y!=w and 'knuckles' not in y],p,rnd);ink=f'coverage {covt}. ' if cv in'E' else f'coverage {covt}. Style: {deal("style",D.STYLEINK,p,rnd)}. '
        if cv=='E':ink+=f'{cap1(mot[0]) if mot else "A small gang mark"} {w}; {deal("person",D.PERSON,p,rnd)} {w2}. '
        else:
            ink+=f'Gang pieces: “{g["word"]}” in invented lettering on the {"hands" if "on his hands" in d or "on her hands" in d else "forearms"}; {" and ".join(mot[:2])} {w}. Personal: {deal("person",D.PERSON,p,rnd)} {w2}'+(f'; for the nickname, {nm}' if nm else (f'; the nickname “{nk}” in small script' if nk and rnd.random()<.6 else ''))+'. '
            if cv in'AB' or ('ink on the face' in d and cv=='C'):ink+=f'Face: {deal("fink",[y for y in D.FACEINK if cv in "AB" or not re.search("both cheeks|dense|climbing|above one brow",y)],p,rnd)}. '
            if cv in'ABC':ink+=f'Layers: {deal("layer",D.LAYER,p,rnd)}. '
        t=re.search(r'(\d) teardrops? under',d)
        if t and cv in'ABCD' and rnd.random()<.6:ink+=f'{"One small drop" if t[1]=="1" else t[1]+" small drops"} inked under one eye. '
    # clothes
    wear=fill(deal('wearf' if fem else 'wear'+wg,D.WEARF if fem else D.WEAR[wg],p,rnd,lambda x:9 if cv in'EF' and re.search('inked|bare chest|no shirt|torso',x) or full and re.search('no shirt|bare',x) else (-1.0 if cv=='A' and re.search('no shirt|bare|torso',x) else 0)),a,b)
    its=[x.strip() for x in re.split(r'[,;]',g['dress']) if 8<len(x.strip())<60 and not re.search(r'hair|scalp|chest|bodies|teeth|beard|authority|torso|everything|cheeks|skin|the (richest|young|old)|\bhat|\bcap\b|caps|rag|bandana|beanie|helmet|glasses|head|durag|beret|mask',x)]
    its=[] if re.search('no shirt|bare chest',wear) else its;piece=re.sub(r' and .*','',rnd.choice(its)) if its else '';lux=deal('lux',D.LUX,p,rnd) if lv==5 and not quiet and not fem else ''
    # weapon and hands
    ra,me=[[y.strip() for y in q.split(',')] for q in g['arms'].split(' ; ')];m=rnd.random();nn=[0,.24,.2,.16,.1,.06][lv];mode='none' if m<nn else 'melee' if m<.38 else 'both' if m<.38+.07*lv else 'ranged'
    lab={5:'gold-plated and engraved from end to end',4:'engraved, with a carved grip',3:'well kept, one personal carving',2:'plain and used',1:'old and scratched'}[2 if quiet and lv>2 else lv]
    stance=deal('stance',D.STANCE,p,rnd,lambda x:9 if fem and 'he fills' in x else 0).replace(' his ',f' {his} ').replace('he fills',he+' fills').replace(' him',' '+him)
    sit='seated' in stance or 'sitting' in stance;sign=g['sign'];usesign=rnd.random()<(.42+.08*lv)
    inhand=False;arm='none visible; hands and posture are enough'
    def place(w,hand):
        lng=bool(LONG.search(w));low=[f'held low against the thigh, muzzle to the ground, finger outside the guard']
        if hand:return low[0]
        if lng:return deal('lplace',['slung across the back, barrel down','leaning against the wall within reach','lying on the ground cloth beside the feet']+(['lying across the knees, muzzle away, finger outside the guard'] if sit else []),p,rnd)
        return deal('hplace',['in the waistband, only the grip visible','in a worn leather shoulder holster','lying on the nearest flat surface within reach','in an open thigh holster'],p,rnd)
    def mplace(w,hand):
        if 'knuckle' in w:return 'worn on the right fist' if hand else 'hanging from the belt'
        big=re.search(r'bat|machete|club|pipe|hammer|axe|crowbar|cane|staff|spear|bolo|sword|stick|wrench|chain|pole|hatchet|katana|parang|bar\b|iron|baton|cue|oar|hook|shovel|kris|sabre|whip',w)
        if hand:return deal('mplace',['resting on the right shoulder','held loosely, pointing at the ground'] if big else ['held loosely, pointing at the ground','laid flat across one forearm','closed inside the right palm, only the handle showing'],p,rnd)
        return deal('mbelt',['sheathed on the belt, handle showing','stuck in the back of the belt','lying beside '+him],p,rnd)
    hand=not (usesign and two(sign)) and rnd.random()<.72
    if mode=='ranged':w=rnd.choice(ra);arm=f'{w}, {lab}, {place(w,hand)}';inhand=hand
    if mode=='melee':w=rnd.choice(me);arm=f'{w}, {lab}, {mplace(w,hand)}';inhand=hand
    if mode=='both':
        w=rnd.choice(ra);w2=rnd.choice(me);inhand=hand;mh=rnd.random()<.5
        arm=f'{w}, {lab}, {place(w,hand and not mh)}; and a {w2}, {mplace(w2,hand and mh)}' if not re.match('brass|kali|gold',w2) else f'{w}, {lab}, {place(w,hand and not mh)}; and {w2}, {mplace(w2,hand and mh)}'
    if usesign:hands=('One hand' if not two(sign) else 'Hands')+f' in the gang’s own invented sign: {sign}.'
    else:hands=cap1(deal('hands',D.HANDS,p,rnd))+'.'
    if inhand and usesign:hands='The other hand makes the gang’s own invented sign: '+sign+'.'
    place_=deal('place'+p['area'],PL.get(p['area']) or PL[p['city']],p,rnd);ins=bool(re.search(r'corridor|lobby|kitchen|booth|shop|bar\b|hall|warehouse|garage|workshop|theatre|stairwell|gym|barn|café|studio|basement|cannery|stable|factory|temple|arcade|parking|car park|salon|aisle|mill|store|depot',place_));nt=bool(re.search(r'night|midnight|a\.m\.|dusk|after closing',place_));da=bool(re.search(r'dawn|sunrise|noon|white sun|white heat|sunset|evening',place_))
    light_=deal('light',D.LIGHT,p,rnd,lambda x:(9 if re.search('bulb|broken roof|strip light|television|bright window',x) and not ins else 0)+(9 if nt and re.search('sunset|overcast|midday|morning|yellow sky|late sun|bright window|broken roof',x) else 0)+(9 if da and re.search('night|street lamp|neon|bulb|television|headlights|tail-lights',x) else 0)+(4 if 'smoke' in place_ and 'fog' in x else 0))
    cam=deal('cam',D.CAM,p,rnd,lambda x:3 if 'chest up' in x and (sit or re.search('no shirt|bare chest|torso|stomach',wear)) else 0)
    # life
    B=p['bg'];nmsh=re.sub('“.*?” ?','',p['n']);life=[]
    for r,t in(('came up the ladder the slow way','climbed one seat at a time'),('earned the seat when the one before','took the seat when the one before went down'),('picked for the seat over two older','was picked over two older leaders, who still remember it')):
        if r in B:life.append(t)
    for r,t in(('Reckless','reckless, and the others know it'),('Steady, not brilliant','steady, hard to impress'),('careful, clever and loyal','careful and clever, the one others watch')):
        if r in B:life.append(t)
    if not life:life=[rnd.choice(['holds the crown of a whole district','decides when a war on this ground ends','takes a cut of every corner in the district']),rnd.choice(['keeps the family far from the business','trusts three people and pays the rest','has buried friends and never speaks of it'])]
    life.append('money matters, pride matters more' if 'pride moves' in B else 'wants more corners and more respect' if 'more corners' in B else 'family is the one weak spot')
    who='woman' if fem else 'man';word=g['word']
    rise=D.RISE[lv].replace('man in the room','person in the room');rise=('powerful but understated on purpose: simple clothes, one costly detail, total calm' if quiet else rise)
    pr=[f'Create ONE portrait for a fictional crime-management game. Upright 5:6 (final size 1000 × 1200). Realistic cinematic digital game art with a subtle oil-paint finish, contemporary 2026, natural skin texture, no AI gloss. A fictional adult; the face must not copy any real person.',
    f'WHO: {p["n"]}, {age}, {o}, {who}, {kind} (“{p.get("t","shot caller / OG")}”) of the game faction “{word}” in {p["area"] if p["area"]==p["city"] else p["area"]+", "+p["city"]}. {cap1("; ".join(life[:3]))}.',
    f'HOW LOUD: level {lv} of 5 — {rise}.',
    f'FACE: {face}; {eyes}, {iris} iris; {brow}; {nose}; {mouth}; skin {tone}, {skin}'+(f'; {scar}' if scar else '')+(f'; {glass}' if glass else '')+f'. {cap1(he)} looks {looks}.',
    f'EXPRESSION: {ex[0]}. Teeth: {teeth}. No friendly smile.',
    f'HAIR: {hair}'+(f'; {beard}' if beard else '')+f'. HEADWEAR: {head or "none"}.',
    f'BODY: {ht}, {body}.',
    f'TATTOOS: {ink.strip()}',
    f'CLOTHES: {wear}'+(f'; one gang piece: {piece}' if piece else '')+(f'; extra luxury: {lux}' if lux else '')+'.',
    f'JEWELLERY: {"; ".join(jew) if jew else "none"}.',
    f'WEAPON (still game prop, nobody is threatened with it): {arm}.',
    f'POSE AND HANDS: {stance}. {hands}',
    f'THE GANG (the same for all its leaders): colours {g["col"]}. Ink tradition: {g["ink"]}. Dress: {g["dress"]}. Character: {g["beh"]}.',
    f'PLACE: {place_}, {p["city"]}; {light_}. CAMERA: {cam}.',
    f'RULES: A new person, not the previous picture with other clothes: change skull, eyes, nose, mouth, body and age. Tattoos follow the muscles, look healed and collected over years, never like one printed set. Only the lettering “{word}” may be readable; no real gang names, numbers or signs. Five fingers on each hand, correct joints. No smile, no fashion-model look, no giant gemstone pendant, no text, frame or watermark. Background softer than the face.']
    rows.append(dict(p=p,g=g,lv=lv,quiet=quiet,fem=fem,o=o,face=face,eyes=eyes,nose=nose,hair=hair,beard=beard,head=head,ex=ex[0],body=body,cv=cv,wear=wear,jew=jew,teeth=teeth,arm=arm,mode=mode,stance=stance,hands=hands,place=place_,light=light_,prompt='\n'.join(pr)))
json.dump([{k:v for k,v in r.items() if k not in('p','g')}|{'id':r['p']['id'],'n':r['p']['n'],'fac':r['p']['fac']} for r in rows],open('/tmp/gp_rows.json','w'),ensure_ascii=False) if os.environ.get('DUMP') else None
if __name__=='__main__':
    from gang_book import write;write(rows[:N1],G,OUT,D);import seniors;seniors.write(rows[N1:],OUT)
