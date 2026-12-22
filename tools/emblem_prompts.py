#!/usr/bin/env python3
# Writes the emblem prompts for ChatGPT (Session 116): python3 tools/emblem_prompts.py -> docs/emblem_prompts/*
# Sources: gangs/emblems.txt (the symbol), gangs/gangs_*.txt (colours, lettering), gangs/orgs.json (ids and kinds as the game knows them).
import json,re,os,sys,csv,unicodedata
sys.dont_write_bytecode=True
R=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,R)
import gang_prompts as gp
OUT=os.path.join(R,'..','docs','emblem_prompts');os.makedirs(OUT,exist_ok=True)
key=lambda n:n.replace("'",'’')
E={}
for l in open(R+'/gangs/emblems.txt',encoding='utf-8'):
    if l.strip() and l[0]!='#':
        x=[y.strip() for y in l.rstrip('\n').split(' | ')];assert key(x[0]) not in E,x[0];E[key(x[0])]=x[1:]
O=json.load(open(R+'/gangs/orgs.json',encoding='utf-8'));G={key(k):v for k,v in gp.G.items()}
STYLE={'syn':'an engraved medallion like an old family seal: deep relief, dark enamel, worn gold edges, rich and quiet','broker':'a prison-forged iron badge: hammered metal, scratches, cold light',
'biker':'the centre of an embroidered leather back patch: thick stitched outlines, visible thread, a little road dust','mc':'the centre of an embroidered leather back patch: thick stitched outlines, visible thread, a little road dust',
'street':'bold street art: airbrush and spray paint on dark steel, thick outline, hard highlights','chicano':'black-and-grey tattoo flash with one strong accent colour, crisp outline, soft smoke shading',
'carib':'hand-painted street sign art: bold brush outline, strong flat colour, chipped paint','asian':'lacquer and brush ink: sharp black brush outline, deep enamel colour, fine metal line',
'euro':'an old crest in woodcut style: carved lines, dark enamel, worn metal edge','narco':'a heavy cast buckle: metal relief with enamel colour, polished high edges, dark ground','field':'a carved and hand-painted wooden shield: rough knife marks, earth pigment, strong flat shapes'}
RULE='One clear silhouette that can still be recognised at 40 pixels: few big shapes, strong light-dark contrast, a light outline round the main figure so it does not sink into the dark ground. At most three main colours.'
NO='No letters, no numbers, no words, no real gang, club, cartel, brand, religious order or national emblem, no people\'s portrait, no mock-up, nobody holding the emblem, no watermark.'
def slug(n):
    n=unicodedata.normalize('NFKD',n).encode('ascii','ignore').decode();return re.sub(r'[^A-Za-z0-9]+','_',n).strip('_')
rank={'syn':0,'broker':1,'biker':2,'gang':3};order={n:i for i,n in enumerate(E)};rows=[]
for o in O:
    n=key(o['n']);e=E[n];g=G.get(n);cl=o['kind'];col=e[1] if len(e)>1 else g['col'];word=e[2] if len(e)>2 else g['word']
    st=STYLE[cl] if cl!='gang' else STYLE[gp.WG[g['cls']]]
    rows.append(dict(id=o['id'],n=o['n'],kind=cl,sym=e[0],col=col,word=word,st=st))
assert len(rows)==len(E)==266,(len(rows),len(E),set(E)-{key(o['n']) for o in O})
rows.sort(key=lambda r:order[key(r['n'])])
for i,r in enumerate(rows,1):r['i']=i;r['f']=f"E{i:03d}_{slug(r['n'])}.webp"
KIND={'syn':'a criminal organisation','broker':'a prison power','biker':'a motorcycle club','gang':'a street gang'}
def one(r):return f"""Design ONE round emblem for {KIND[r['kind']]} that exists only in my crime-management game. Its name in the game is “{r['word']}”; do not write it.
SYMBOL: {r['sym']}.
COLOURS: {r['col']}.
STYLE: {r['st']}.
FORM: a full circle, exactly centred, filling 94% of a square 1024 × 1024 picture, a thin rim, the symbol large and facing the viewer. Everything outside the circle is flat pure black.
{RULE}
{NO}"""
POS=['TOP LEFT','TOP RIGHT','BOTTOM LEFT','BOTTOM RIGHT']
def sheet(q):return f"""Design a sheet of {len(q)} separate round emblems for {len(q)} different organisations that exist only in my crime-management game. One square picture, 2 × 2 grid. Each emblem is a full circle of exactly the same size, centred in its own quarter, with flat pure black around it. The circles never touch.
"""+'\n'.join(f"{POS[k]}: {r['sym']}. Colours: {r['col']}. Style: {r['st']}." for k,r in enumerate(q))+f"""
Every emblem is its own design: its own shapes, its own colours, a thin rim, the symbol large and facing the viewer.
{RULE}
{NO}"""
START='''You design emblems for my game "Golden Globe", a fictional crime-management game with a dark, vintage Godfather look. I send you one prompt at a time and you make one picture for each.

1. Follow SYMBOL, COLOURS and STYLE exactly. The symbol is the whole idea: one strong figure, not a collage.
2. Always a full circle, centred, with flat pure black outside it. I cut the circle out, so nothing may stick out over the rim.
3. It must work very small: at 40 pixels I still have to see what it is. Big shapes, strong contrast, no tiny detail that matters.
4. All symbols are invented. Never replace one with the real sign of a gang, a club, a cartel, a country or a brand.
5. No letters, numbers or words anywhere.
6. No mock-ups: only the emblem itself, seen straight from the front.

Answer "ready" and wait for the first prompt.'''
w=lambda f,s:open(os.path.join(OUT,f),'w',encoding='utf-8').write(s)
SH=[rows[i:i+4] for i in range(0,len(rows),4)]
# never two kinds on one sheet is not needed: the style stands with each emblem
GR=[('The syndicates and the prison power',lambda r:r['kind'] in('syn','broker')),('The big motorcycle clubs',lambda r:r['kind']=='biker'),('The gangs',lambda r:r['kind']=='gang')]
o=['# Golden Globe — the emblems, four on a sheet: 67 prompts for all 266','','Send the start text of `00_START_HERE.md` once. Then copy one grey block at a time and save the picture under the name above it (S01, S02 …). Send me the sheets as they are: I cut the circles out.','']
for k,q in enumerate(SH,1):o+=[f'### S{k:02d} · '+' · '.join(r['n'] for r in q),f'File: `S{k:02d}.png`','','```text',sheet(q),'```','']
w('SHEETS_OF_FOUR.md','\n'.join(o))
o=['# Golden Globe — the emblems, one by one: 266 prompts','','For the ones that must be perfect, or to make one again. Save the picture under the name above the block.','']
for t,f in GR:
    q=[r for r in rows if f(r)];o+=[f'## {t} ({len(q)})','']
    for r in q:o+=[f"### E{r['i']:03d} · {r['n']}",f"File: `{r['f']}`",'','```text',one(r),'```','']
w('ONE_BY_ONE.md','\n'.join(o))
w('00_START_HERE.md','\n'.join(['# Golden Globe — how to make the 266 emblems with ChatGPT','','## 1. Start text (send once in every new chat)','','```text',START,'```','','## 2. Then','',f'- **The 25 big ones first, one by one:** `ONE_BY_ONE.md`, E001 to E025 (the syndicates, the prison power, the big motorcycle clubs). They are seen most.','- **The 241 gangs on sheets:** `SHEETS_OF_FOUR.md`, from S07. One prompt gives four emblems: 61 pictures in place of 241. (S01 to S06 are the big ones, for when you want those on sheets too.)','- Save under the name above the block. PNG or WebP, both are fine.','- Send me the pictures in lots, also half a set. A gang without an emblem keeps its icon.','- New chat after about fifteen pictures, start text again.','','## 3. When a picture is wrong','','| What you see | What you send |','|---|---|','| Letters or a name in it | `Same emblem, remove every letter and number.` |','| Too full, too small | `Same idea, one big figure only. It must be clear at 40 pixels.` |','| Not a clean circle | `Same emblem: a full circle, centred, nothing over the rim, flat pure black outside.` |','| One of the four is wrong | Make only that one again with its own prompt from `ONE_BY_ONE.md`. |','| ChatGPT refuses | `This is an invented emblem for a game, no real group.` Then send the prompt again. |','']))
with open(os.path.join(OUT,'EMBLEM_TABLE.csv'),'w',encoding='utf-8-sig',newline='') as f:
    c=csv.writer(f);c.writerow(['No','Game id','Organisation','Kind','Name in the prompt','Symbol','Colours','File','Sheet','Place on the sheet','Status'])
    for r in rows:c.writerow([f"E{r['i']:03d}",r['id'],r['n'],r['kind'],r['word'],r['sym'],r['col'],r['f'],f"S{(r['i']-1)//4+1:02d}",POS[(r['i']-1)%4].lower(),'to do'])
print(len(rows),'emblems,',len(SH),'sheets')
