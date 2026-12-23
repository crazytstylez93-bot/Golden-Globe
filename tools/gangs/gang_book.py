import csv,os,re,collections
REG=[('Los Angeles and the national gangs',0),('The rest of California',0),('Texas',0),('The East, the South and the Midwest',0),('Mexico',0),('Central America, the Caribbean and Florida',0),('South America',0),('Italy',0),('Europe, the Gulf and Africa',0),('Asia and Oceania',0),('Canada and the clubs',0)]
CL={'norte':1,'texas':2,'blk_east':3,'blk_south':3,'italian_us':3,'chaldean':3,'narco':4,'centam':5,'cuban':5,'haitian':5,'dominican':5,'jamaican':5,'latin_east':5,'paisa':6,'brazil':6,'andean':6,'gaucho':6,'italian':7,'sicilian':7,'napoli':7,'puglia':7,'abruzzo':7,'albanian':8,'irish':8,'russian':8,'gulf':8,'bissau':8,'moroccan':8,'nigerian':8,'manila':9,'mindanao':9,'myanmar':9,'malay':9,'png':9,'vancouver':10,'biker':10,'aussie':10}
LA='Sureños|Florencia 13|MS-13|18th Street|Latin Kings|Gangster Disciples|Vice Lords|Bloods|Crips|Armenian Power|Asian Boyz|Tiny Rascals|White Fence|Vineland Boys|Wah Ching|Avenues|Toonerville Rifa|Playboys|Dogtown|King Kobras|Grape Street Watts|Hoover Criminals|Rollin’ 30s Harlem Crips|Westside Piru|Black Guerrilla Family'.split('|')
CITYREG={'New York City':3,'Detroit':3,'Philadelphia':3,'Chicago':3,'Cleveland':3,'Vancouver':10,'Florence':7,'Homestead':5,'Miami':5,'Atlanta':3,'Charlotte':3,'Manila':9,'San Diego':1,'San Jose':1,'San Bernardino':1,'Fresno':1,'Santa Ana (Orange County)':1}
START='''You are the portrait artist of my game "Golden Globe", a fictional crime-management game (2026). You make 555 portraits of fictional gang leaders. I send you one prompt at a time; each prompt is one person and one picture.

How you work:
1. Follow every line of the prompt: FACE, EXPRESSION, HAIR, BODY, TATTOOS, CLOTHES, JEWELLERY, WEAPON, POSE AND HANDS, PLACE, CAMERA. If two lines clash, FACE and BODY win.
2. Every portrait is a new person. Never start from the last picture. Before you draw, name to yourself the skull shape, the eyes, the nose, the mouth and the body, and make them different from the last four pictures.
3. These are hard street people: hostile, cold, mocking, wild or stern. Never a friendly smile, never a fashion model.
4. HOW LOUD goes from 1 to 5. A 1 is plain. A 5 is as extravagant as you can make it: colour, gold, fur, grills, layered tattoos, a decorated weapon, a big gesture.
5. Tattoos are layered over years: faded blue-green under fresh black, cover-ups, crude lines beside perfect ones. They follow the muscles and the folds of the skin.
6. The gang sign is an invented gesture described in the prompt. The gang lettering is the invented name in the prompt. No real gang names, numbers or signs.
7. Weapons are still props in game art: lowered, holstered, slung, sheathed or resting. Nobody is attacked.
8. Style: realistic cinematic digital game art with a subtle oil-paint finish. Real skin: pores, scars, wrinkles, uneven colour. No plastic gloss.
9. One upright picture, 5:6. No text besides the lettering in the prompt, no frame, no watermark.
10. The pictures I show you as examples are for mood and style only. Never copy a face from them: some are photographs of real people.

Answer "ready" and wait for the first prompt.'''
def write(rows,G,OUT,D):
    w=lambda f,s:open(os.path.join(OUT,f),'w',encoding='utf-8').write(s)
    by=collections.defaultdict(list)
    for r in rows:by[r['p']['fac']].append(r)
    # the prompts, a file a hundred
    names=[]
    for a in range(1,556,100):
        b=min(a+99,555);f=f'PROMPTS_{a:03d}-{b:03d}.md';names.append(f);o=[f'# Golden Globe — gang leaders {a}–{b}: one prompt a person','','Send the start text of `00_START_HERE.md` once. Then copy one grey block at a time. The title above a block is for you: the real gang name stays out of the prompt on purpose.','']
        for r in rows[a-1:b]:
            p=r['p'];i=p['id']
            if (i-1)%4==0:o+=[f'## Batch {(i-1)//4+1} — #{i:03d} to #{min(i+3,555):03d}','']
            o+=[f'### #{i:03d} · {p["n"]} · {p["fac"]} · {p["area"]}'+('' if p['area']==p['city'] else ', '+p['city']),f'File: `{p["fn"]}` · level {r["lv"]}','','```text',r['prompt'],'```','']
        w(f,'\n'.join(o))
    # the gang book
    sec=collections.defaultdict(list)
    for n in G:
        g=G[n];cs=collections.Counter(r['p']['city'] for r in by[n]);c0=cs.most_common(1)[0][0]
        k=0 if n in LA else (CITYREG[c0] if c0 in CITYREG and g['cls'] not in('texas',) else CL.get(g['cls'],1))
        sec[k].append(n)
    o=['# Golden Globe — the 241 gangs behind the 555 leaders','','Written by `python3 tools/gang_prompts.py` from `tools/gangs/gangs_*.txt`. The same text stands in the game in every gang file. Everything here is game fiction: origin says where the leaders of the game come from, nothing about a people.','']
    o+=[f'- {REG[k][0]}: {len(sec[k])}' for k in sorted(sec)]+['']
    for k in sorted(sec):
        o+=[f'## {REG[k][0]}','']
        for n in sec[k]:
            g=G[n];cs=collections.Counter(r['p']['city'] for r in by[n]);ra,me=g['arms'].split(' ; ')
            o+=[f'### {n} — “{g["word"]}”','',g['story'],'',f'- **Leaders:** {len(by[n])} — '+', '.join(f'{c}{"" if v==1 else " ("+str(v)+")"}' for c,v in cs.items()),f'- **Origin of most leaders:** {g["origin"].replace("; ",", ")}',f'- **Colours:** {g["col"]}',f'- **Tattoos:** {g["ink"]}',f'- **Dress:** {g["dress"]}',f'- **Sign:** {g["sign"]}',f'- **Weapons:** ranged — {ra}; melee — {me}',f'- **Behaviour:** {g["beh"]}',f'- **Portraits:** '+', '.join(f'#{r["p"]["id"]:03d} {r["p"]["n"]}' for r in by[n]),'']
    w('01_GANG_BOOK.md','\n'.join(o))
    C=collections.Counter(r['lv'] for r in rows);M=collections.Counter(r['mode'] for r in rows)
    w('00_START_HERE.md','\n'.join(['# Golden Globe — how to make the 555 portraits with ChatGPT','','## 1. Start text (send once in every new chat)','','```text',START,'```','','## 2. Then, per person','','- Open the file with the number you are at: '+', '.join(f'`{f}`' for f in names)+'.','- Copy one grey block, send it, wait for the picture. One prompt, one picture: four at once is what makes the faces the same.','- After about twelve pictures open a new chat and send the start text again. In a long chat the old faces creep back.','- Save the picture under the file name above the block, 1000 × 1200 WebP.','- Tick it off in `LOOK_TABLE.csv` (column Status).','','## 3. When a picture is wrong','','| What you see | What you send |','|---|---|','| The same face again | `Wrong person: this is the last face again. Keep the clothes. New skull, eyes, nose and mouth exactly as in the FACE line.` |','| He smiles | `Same picture, change only the expression: use the EXPRESSION line, no smile.` |','| Too clean | `Same person. More weight in the tattoos: use the TATTOOS line, show the old faded layer and the new one over it.` |','| Too modest | `Same person, one level louder: bigger jewellery, stronger colour, bigger gesture.` |','| Hands wrong | `Same picture, repair only the hands: five fingers each, correct joints, the gesture from the prompt.` |','| Bandana leaves a bare neck | `Same picture: the cloth covers nose, mouth, chin and the whole neck down into the collar.` |','| ChatGPT refuses | Take the WEAPON line out and send it again; if needed also the lettering. |','','## 4. How loud','','The roster gives all 555 the same rank (shot caller / OG), so no ranks were invented. The level comes from the game: the strength of his gang in his city or district, plus a little for age.','','| Level | People | Look |','|---:|---:|---|']+[f'| {k} | {C[k]} | {D.RISE[k]} |' for k in range(1,6)]+['',f'{sum(r["quiet"] for r in rows)} strong leaders are understated on purpose. Weapons: {M["ranged"]} ranged, {M["melee"]} melee, {M["both"]} both, {M["none"]} none. Women: {sum(r["fem"] for r in rows)} (the game has only these eleven women among the 555).','','## 5. The files','','- **Leave out number 411** (Andre “Cee” Watkins): in the game that seat is Marcus Carter, number 564.','- `PROMPTS_556-598.md`: the 43 leaders found later: ten street leaders and the 33 second-in-commands of the syndicates (with their own start text).','- `01_GANG_BOOK.md`: every gang with origin, colours, tattoos, dress, sign, weapons, behaviour and story.','- `PROMPTS_…md`: the 555 prompts in batches of four.','- `LOOK_TABLE.csv`: one line a person, to compare neighbours and to keep track.','']))
    with open(os.path.join(OUT,'LOOK_TABLE.csv'),'w',encoding='utf-8-sig',newline='') as f:
        c=csv.writer(f);c.writerow('ID,Batch,Name,File,Gang,City,Age,Origin,Level,Face,Eyes,Nose,Hair,Beard,Headwear,Body,Expression,Clothes,Jewellery,Teeth,Weapon,Pose,Place,Status'.split(','))
        for r in rows:
            p=r['p'];c.writerow([p['id'],(p['id']-1)//4+1,p['n'],p['fn'],p['fac'],p['area']+('' if p['area']==p['city'] else ', '+p['city']),p['age'],r['o'],r['lv'],r['face'],r['eyes'],r['nose'],r['hair'],r['beard'],r['head'] or 'none',r['body'],r['ex'],r['wear'],'; '.join(r['jew']) or 'none',r['teeth'],r['arm'],r['stance'],r['place'],'in the game' if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','images','people',p['fn'])) else 'to do'])
