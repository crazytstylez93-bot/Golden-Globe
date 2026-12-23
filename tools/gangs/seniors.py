"""The leaders 566-598 (the second-in-commands of the syndicates) and the second prompt file, 556-598. Called by tools/gang_prompts.py.
Data: people2.json (street leaders), seniors.txt (one line a person), seniors_text.json (what the game says of them), syndicates.txt (one line a syndicate)."""
import csv,json,os,random,re
import decks as D
import gang_prompts as g
R=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:[[x.strip() for x in l.rstrip('\n').split(' | ')] for l in open(os.path.join(R,f),encoding='utf-8') if l.strip() and l[0]!='#']
ORG={x[0]:dict(zip('word hair col ink dress arms beh'.split(),x[1:])) for x in rd('syndicates.txt')}
SYM={x[0]:x[1] for x in rd('emblems.txt')};SYM.update({x[3]:x[1] for x in rd('emblems.txt') if len(x)>3})
NAME={'ndr':"'Ndrangheta",'sinaloa':'Sinaloa Cartel','cjng':'CJNG','bratva':'Bratva (Russian Mafia)','triads':'Triads (14K, Sun Yee On)','yakuza':'Yakuza','camorra':'Camorra','albanian':'Albanian Mafia','blo':'Beltrán Leyva Org.','pcc':'PCC (Primeiro Comando da Capital)','gulf':'Gulf Cartel (CDG)','serbian':'Serbian Mafia','blackaxe':'Black Axe','cosa':'Cosa Nostra (Sicilian Mafia)'}
FACE=[x for x in D.FACE if 'broken once' not in x]
EYES=['heavy-lidded eyes that hardly blink','small deep-set eyes under a strong brow bone','narrow eyes with fine folds at the corners','tired eyes with soft dark bags, very awake inside','wide-set level eyes, calm and measuring','hooded eyes, the left lid a little lower','large round eyes with too much white showing','close-set hawk eyes','long half-closed eyes','triangular eyes under sagging outer folds','bright eyes sunk in fleshy cheeks']
EYESA=['smooth monolid eyes, long and straight','hooded single-lid eyes, heavy at the outer corner','narrow eyes tilting down, puffy lower lids','small wide-set eyes with a strong inner fold','large eyes with a deep crease','one monolid and one creased lid']
EXPR=['still and stern like a judge','a polite half-smile that stops below the eyes','bored patience, waiting for the wrong answer','a cold stare, mouth shut, no feeling at all','one brow raised, almost amused','a calculating look from the corner of the eye','grieving anger, held down','the calm of someone who has already decided','quiet contempt, eyelids low','listening closely, head tilted, dangerous','proud and offended, chin level','a warm host’s face with a hard mouth']
CUT=['wide lapels, old-school cut','double-breasted, heavy cloth','cut close, one button closed','three-piece, watch chain across the waistcoat','soft shoulders, a little worn at the elbows','a long dark overcoat draped over the shoulders','a camel coat over the arm','jacket open, waistcoat beneath','a fur-collared coat open over it','peaked lapels, perfectly pressed','a silk scarf hanging loose round the neck']
SEAL=['a heavy signet ring cut with the emblem of the house','a small lapel pin with the emblem of the house','cufflinks with the emblem of the house','an engraved lighter with the emblem of the house, within reach','a tie pin or brooch with the emblem of the house','an old medal of the house on a thin chain, half hidden']
METAL=['a thin old wedding ring','one gold tooth far back','a plain steel watch turned to the inside of the wrist','a heavy antique watch','a ring that belonged to someone dead, worn on the little finger','nothing else: no chain, no show']
LIGHT=['warm lamp from the left, the other half of the face in deep shadow','one low lamp from below the chin line, dark room behind','blue evening light from a window against one warm lamp','candle light, soft and moving','hard light from above, deep eye sockets','late golden sun through blinds, stripes on the wall','grey rain light on one cheek, a small warm lamp behind','backlight through smoke, the face just bright enough']
CAM=['eye level, waist up','slightly from below, thighs up','three-quarter view, waist up','close, chest up, hands in frame','eye level, knees up, face still large','side-lit profile turned to the camera, waist up']
LV={3:'established: quiet money, one costly detail, no need to prove anything',4:'powerful: rich cloth, heavy ring, total control of the room',5:'at the top, one chair below the head: the most commanding person in the picture; the finest cloth, gold, fur or silk, and complete calm'}
LK=json.load(open(os.path.join(R,'seniors_text.json'),encoding='utf-8'))
BD={'broad':'broad and heavy, thick wrists','long and lean':'tall and lean, long hands','tall and heavy-shouldered':'tall, heavy sloping shoulders, thick neck','well-fed':'well-fed, round belly under good cloth, double chin','compact':'short, compact and hard','slim':'slim, narrow shoulders, upright','stocky':'thick trunk, almost no neck','lean and wiry':'lean and wiry, veins on the hands','straight-backed':'straight-backed, slender, held like a queen','full-figured':'full-figured and planted like a post'}

def people():
    out=[]
    for i,x in enumerate(rd('seniors.txt')):
        k,n,f,age,sx,lv,city,o,d,life,place,pose=x;q=dict(id=566+i,k=k,n=n,fac=NAME[k],age=int(age),fem=sx=='f',lv=int(lv),city=city,o=o,d=LK[n] if d=='=' else d,own=f=='=',life=life,place=place,pose=pose)
        s=n.split();q['fn']=(f if f!='=' else slug(n))+'.webp';out.append(q)
    return out
def slug(n): # as slug185 in the game: a letter without a plain form (Đ) becomes _
    import unicodedata
    n=unicodedata.normalize('NFD',n);n=''.join(c for c in n if not unicodedata.combining(c)).lower();return re.sub('[^a-z0-9]+','_',n).strip('_')
def one(q):
    y=ORG[q['k']];rnd=random.Random('golden|'+q['fn']);dl=lambda k,v,c=None:g.deal('sy_'+k,v,q,rnd,c);d=q['d'];He,his=('She','her') if q['fem'] else ('He','his');asia=y['hair']=='asia'
    m=re.search(r'stands (\d+ cm \([^)]*\)), (.*?), and looks (.*?)\.',d);ht,bd,lk=m[1],m[2],m[3]
    m=re.search(r'has (.*?) skin, (.*?)\. (?:He|She) wears (.*?)\.(?: |$)',d);sk,rest,wears=m[1],m[2],m[3]
    parts=[re.sub('^and ','',p.strip()) for p in rest.split(', ')];iris=next(p for p in parts if p.endswith('eyes'))[:-5];feat=[p for p in parts if not p.endswith('eyes')];scar=[p for p in feat if 'scar' in p];gl=[p for p in feat if 'glasses' in p];hair=[p for p in feat if p not in scar+gl]
    if asia and iris in('green','hazel','amber'):iris='unusual '+iris
    suit,_,item=wears.partition(', with ')
    tone=dl('tone'+sk,D.TONE[sk]);face=dl('face',FACE,lambda x:3 if q['fem'] and re.search('jowls|boxer|blocky|horse',x) else 0);eyes=dl('eyes'+('a' if asia else ''),EYESA if asia else EYES);brow=dl('brow',D.BROW,lambda x:9 if re.search('slit|shaved',x) or (q['fem'] and 'bushy' in x) else 0);nose=dl('nose',D.NOSE);mouth=dl('mouth',D.MOUTH)
    skin=dl('skin',D.SKIN,lambda x:9 if (q['age']<45 and re.search('wrinkles|forehead lines|weathered|sun damage',x)) or (q['fem'] and re.search('razor|beard',x)) or 'keloid' in x else 0)
    ink=dl('ink'+q['k'],y['ink'].split(' ; '));ex=dl('ex',EXPR);cut=dl('cut',CUT,lambda x:9 if re.search('robe|collarless|linen',suit) or (q['fem'] and re.search('double|three-piece|waistcoat',x)) or (re.search('Rio|Lagos|Bangkok',q['city']) and re.search('fur|overcoat|camel',x)) else 0);cut='' if re.search('robe|collarless|linen',suit) else cut
    seal=dl('seal',SEAL,lambda x:9 if ('tie pin' in x and ('no tie' in suit or 'brooch' in item)) or ('cufflinks' in x and 'robe' in suit) or ('ring' in item and 'signet' in x) else 0);metal=dl('metal',METAL,lambda x:9 if ('watch' in x and ('watch' in item or 'watch' in q['pose'] or 'three-piece' in cut)) or ('ring' in x and ('ring' in item or 'signet' in seal)) or ('no chain' in x and ('chain' in item or 'medal' in seal)) else 0)
    worn=bool(re.search('watch|ring|horn|beads|earrings|key|brooch',item));light=dl('light',LIGHT,lambda x:9 if ('window' in x or 'blinds' in x or 'golden' in x) and re.search('night|midnight|after closing',q['place']) else 0);cam=dl('cam',CAM,lambda x:9 if 'chest up' in x and re.search('chair|seated|sitting|kneeling|walking',q['pose']) else 0)
    ra,me=[[z.strip() for z in w.split(',')] for w in y['arms'].split(' ; ')];free=not re.search('both hands|arms crossed|arms folded|clasped',q['pose']);r=rnd.random();used=q['pose']+item
    arm='none visible; the chair, the cloth and the silence are enough' if r<.42 else rnd.choice(ra)+rnd.choice([', half seen in a shoulder holster under the jacket',', lying on a folded cloth within reach']) if r<.75 else (lambda w:w+', resting beside '+('her' if q['fem'] else 'him'))(rnd.choice([w for w in me if w.split()[-1] not in used] or me))
    word=y['word'];hand='one little finger is a joint short, healed long ago; otherwise five fingers on each hand' if 'little finger visible' in q['pose'] or 'short little finger' in q['pose'] else 'five fingers on each hand'
    life=[z.strip() for z in q['life'].split(';')]
    pr=[f'Create ONE portrait for a fictional crime-management game. Upright 5:6 (final size 1000 × 1200). Realistic cinematic digital game art with a subtle oil-paint finish, contemporary 2026 with the mood of a 1970s crime drama, natural skin texture, no AI gloss. A fictional adult; the face must not copy any real person.',
    f'WHO: {q["n"]}, {q["age"]}, {q["o"]}, {"woman" if q["fem"] else "man"}, second-in-command of the fictional crime house “{word}” and its chief in {q["city"]}. {g.cap1("; ".join(life))}.',
    f'HOW LOUD: level {q["lv"]} of 5 — {LV[q["lv"]]}.',
    f'FACE: {face}; {eyes}, {iris} iris; {brow}; {nose}; {mouth}; skin {tone}, {skin}'+(f'; {scar[0]}' if scar else '')+(f'; {gl[0]}' if gl else '')+f'. {He} looks {lk}.',
    f'EXPRESSION: {ex}. Teeth hidden. No friendly smile.',f'HAIR: {"; ".join(hair)}. HEADWEAR: {"deep green wrapped headcloth" if "headcloth" in wears else "none"}.',f'BODY: {ht}, {BD[bd]}.',
    f'TATTOOS: very few, this is not a street gang: {ink}.',
    f'CLOTHES: {suit}'+(f'; {cut}' if cut else '')+(f'; {item}' if item and not worn else '')+'.',
    f'JEWELLERY: '+'; '.join(([item] if worn else [])+[seal,metal])+'.',
    f'EMBLEM OF THE HOUSE (only as that one small piece, never as a big picture): {SYM[NAME[q["k"]]]}.',
    f'WEAPON (still game prop, nobody is threatened with it): {arm}.',f'POSE AND HANDS: {q["pose"]}.',
    f'THE HOUSE (the same for all its leaders): colours {y["col"]}. Dress: {y["dress"]}. Character: {y["beh"]}.',
    f'PLACE: {q["place"]}; {light}. CAMERA: {cam}.',
    f'RULES: A new person, not the previous picture with other clothes: change skull, eyes, nose, mouth, body and age. This is a boss at a table, not a street fighter: no bandana, no chest rig, no face ink unless the TATTOOS line names it. {g.cap1(hand)}, correct joints. No readable text or letters anywhere, no real insignia, no fashion-model look, no giant gemstone pendant, no frame or watermark. Background softer than the face.']
    return dict(q=q,prompt='\n'.join(pr),face=face,eyes=eyes,nose=nose,hair='; '.join(hair),body=ht+', '+BD[bd],ex=ex,wear=suit+('; '+cut if cut else ''),jew='; '.join(([item] if worn else [])+[seal,metal]),arm=arm)
START='''You are the portrait artist of my game "Golden Globe", a fictional crime-management game (2026) in the mood of The Godfather. Now come the second-in-commands of the great crime houses. I send you one prompt at a time; each prompt is one person and one picture.

How you work:
1. Follow every line of the prompt: FACE, EXPRESSION, HAIR, BODY, TATTOOS, CLOTHES, JEWELLERY, POSE AND HANDS, PLACE, CAMERA. If two lines clash, FACE and BODY win.
2. Every portrait is a new person. Never start from the last picture. Before you draw, name to yourself the skull shape, the eyes, the nose, the mouth and the body, and make them different from the last four pictures.
3. These are bosses, not street fighters: tailored, controlled, dangerous. Power shows in the cloth, the chair and the stillness. Never a friendly smile, never a fashion model.
4. HOW LOUD goes from 3 to 5. A 3 is quiet money. A 5 is the most commanding person in the picture.
5. The emblem of the house appears only once and very small: a ring, a pin, a cufflink. All symbols are invented.
6. Weapons are still props in game art: holstered, lying or resting. Nobody is attacked.
7. Style: realistic cinematic digital game art with a subtle oil-paint finish. Real skin: pores, scars, wrinkles, uneven colour. No plastic gloss.
8. One upright picture, 5:6. No text, no letters, no frame, no watermark.
9. The pictures I show you as examples are for mood and style only. Never copy a face from them.

Answer "ready" and wait for the first prompt.'''
def write(street,OUT):
    rows=[one(q) for q in people()];F='PROMPTS_556-598.md';ex=lambda f:os.path.exists(os.path.join(R,'..','..','images','people',f))
    o=['# Golden Globe — the 43 leaders who were not among the 555 (556–598): one prompt a person','','Two parts. **A** — ten street leaders (556–565): the start text of `00_START_HERE.md`, as before. **B** — 33 second-in-commands of the 14 syndicates (566–598): the start text of part B, in a new chat. Save each picture under the file name above its block, 1000 × 1200 WebP. A file name that begins with `oc_` belongs to a leader who shares his name with somebody else in the game: keep the name exactly.','','**Leave out number 411** (Andre “Cee” Watkins, Black Spades, New York City): in the game this seat belongs to Marcus Carter, number 564 here.','','## The list','','| No | Name | House or gang | Where | Age | File |','|---:|---|---|---|---:|---|']
    for r in street:p=r['p'];o.append(f'| {p["id"]} | {p["n"]} | {p["fac"]} — {p.get("t","shot caller / OG")} | {p["area"]}{"" if p["area"]==p["city"] else ", "+p["city"]} | {p["age"]} | `{p["fn"]}` |')
    for r in rows:q=r['q'];o.append(f'| {q["id"]} | {q["n"]} | {q["fac"]} — second-in-command | {q["city"]} | {q["age"]} | `{q["fn"]}` |')
    o+=['','## Part A — the ten street leaders','']
    for r in street: # a long weapon does not hang on a belt
        for k in('prompt','arm'):r[k]=re.sub(r'(bat|pipe|crowbar|cane|staff|bar), ([^,;\n]*(?: carving| end| grip)?(?:, one personal carving|, with a carved grip)?), (?:sheathed on the belt, handle showing|stuck in the back of the belt)',r'\1, \2, leaning against the wall beside him',r[k])
    for r in street:p=r['p'];o+=[f'### #{p["id"]} · {p["n"]} · {p["fac"]} · {p["area"]}'+('' if p['area']==p['city'] else ', '+p['city']),f'File: `{p["fn"]}` · level {r["lv"]}','','```text',r['prompt'],'```','']
    o+=['## Part B — the 33 second-in-commands of the syndicates','','Start text for this part (send once in every new chat):','','```text',START,'```','']
    for r in rows:q=r['q'];o+=[f'### #{q["id"]} · {q["n"]} · {q["fac"]} · {q["city"]}',f'File: `{q["fn"]}` · level {q["lv"]}','','```text',r['prompt'],'```','']
    open(os.path.join(OUT,F),'w',encoding='utf-8').write('\n'.join(o))
    with open(os.path.join(OUT,'LOOK_TABLE_556-598.csv'),'w',encoding='utf-8-sig',newline='') as f:
        c=csv.writer(f);c.writerow('ID,Name,File,Gang or house,City,Age,Origin,Level,Face,Eyes,Nose,Hair,Body,Expression,Clothes,Jewellery,Weapon,Pose,Place,Status'.split(','))
        for r in street:p=r['p'];c.writerow([p['id'],p['n'],p['fn'],p['fac'],p['area']+('' if p['area']==p['city'] else ', '+p['city']),p['age'],r['o'],r['lv'],r['face'],r['eyes'],r['nose'],r['hair']+('; '+r['beard'] if r['beard'] else ''),r['body'],r['ex'],r['wear'],'; '.join(r['jew']) or 'none',r['arm'],r['stance'],r['place'],'in the game' if ex(p['fn']) else 'to do'])
        for r in rows:q=r['q'];c.writerow([q['id'],q['n'],q['fn'],q['fac'],q['city'],q['age'],q['o'],q['lv'],r['face'],r['eyes'],r['nose'],r['hair'],r['body'],r['ex'],r['wear'],r['jew'],r['arm'],q['pose'],q['place'],'in the game' if ex(q['fn']) else 'to do'])
    print(len(street),'street leaders and',len(rows),'second-in-commands written to',F)
