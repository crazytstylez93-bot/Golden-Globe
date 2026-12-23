#!/usr/bin/env python3
"""v240: the looks of the gang leaders, from the portrait prompts into the game.
Reads docs/gang_prompts/PROMPTS_*.md and writes the block between /* looks240 */ and /* end looks240 */
in GOLDEN_GLOBE.html: LKP240 (the phrases, once each) and LKR240 (name -> numbers of phrases).
Brand names and picture directions stay out. Run it again after a prompt was changed or added.
  python3 tools/leader_looks.py          write
  python3 tools/leader_looks.py --show   print every phrase"""
import re,glob,os,sys,json
R=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(R,'..')
BR=[(r'old Casio','old digital watch'),(r'plain Vans|\bVans\b|New Balance trainers|\bAir Max\b','trainers'),(r"Levi's",'jeans'),(r'(?:Clarks|Ben Davis|Harley[- ]?\w*) ',''),(r' of an invented club',' of a small club'),(r'\ban invented (?=[aeiou])','an '),(r'\ban invented ','a '),(r' by Gucci| by Under Armour',''),(r'\bJordan 4s\b','trainers'),(r'(?:Under Armour|Pro Club) ',''),(r'\binvented ',''),(r' of their own (?:invention|design)',''),(r' by Stone Island look without badge',''),(r' (?:look )?without (?:logos|badge)',''),(r' by (?:Adidas|Givenchy|Dior|Dickies|Palm Angels|The North Face|Moncler|Balenciaga)',''),
 (r'New Era caps?','cap'),(r'Mitchell & Ness ',''),(r'Pelle Pelle ',''),(r'Nike Tech ',''),(r'Sean John ',''),(r'Off-White ',''),(r'Gallery Dept\. ',''),(r'Ecko Unltd\. ',''),(r'Alpha Industries ',''),(r'Shaka Wear ',''),(r'Fear of God ',''),(r'Trapstar ',''),
 (r'Carhartt ',''),(r'(?:Moncler|BAPE|Pendleton|Kappa|Palace|Gucci|Versace|Burberry|Rolex|Cartier|Stetson|Oakley|Ray-Ban|AR)[- ]style ',''),(r'(?:Moncler|Supreme|Rocawear|Balenciaga|FUBU|Puma|Adidas|Stüssy|Nike|Jordan|Raiders-era|Versace|Timberland|Casio|G-Shock|Dickies) (?=[a-z])',''),
 (r'Gucci-print','printed'),(r'Versace-print','printed'),(r'Burberry-check','checked'),(r'black G-Shock','black plastic watch'),(r'\bDickies\b','work trousers'),(r'\bJordan 1s\b|\bJordans\b|\bNike Cortez\b|\bAir Force 1s\b|\bshell toes\b|\bChuck Taylors\b|\bConverse\b|\bCortez\b','trainers'),(r'\bTimberlands\b|\bTimbs\b','work boots'),(r'camouflage hoodie in (\w+) tones',r'\1 camouflage hoodie')]
def br(t):
    for a,b in BR:t=re.sub(a,b,t)
    return re.sub(r'\s+',' ',t).strip(' ,')
PL=re.compile(r"^(?:no |a |an |the |two |three |one |both |rings |black plugs|360 |nothing |small gold|stacked |knotted |bone and|diamond studs|gold block|long thin locs|shell|glasses)")
MASS=re.compile(r"^(?:[\w'-]+,? )*?(?:hair|stubble|waves|locs|twists|cornrows|coils|curls|braids|dreadlocks|plaits|overalls|trousers|jeans|glasses|aviators|shadow|cufflinks|earrings|bands|chains|studs)\b(?! (?:stubble|beard|shadow|cut|fringe|crop|chain|ring|watch|bracelet))")
def art(t):
    t=t.strip()
    if not t or PL.match(t):return t
    h=re.split(r' (?:with|over|to|in|under|on|from|worn|tied|behind|falling|combed|swept|slicked|dyed|cropped|wrapped|at|of|joined|pushed|hanging|low|rolled|pinned|dark and|for)\b|,',t)[0]
    if MASS.match(h) and re.search(r'(?:hair|stubble|waves|locs|twists|cornrows|coils|curls|braids|dreadlocks|plaits|overalls|trousers|jeans|glasses|aviators|cufflinks|earrings|bands|chains|studs|clothes)$',h):return t
    return ('an ' if re.match(r'(?:[aeio]|u(?!ni))',t,re.I) else 'a ')+t
def face(t):return art(t)
def head(t):
    if t in ('none','-',''):return ''
    t=re.sub(r', no strip of bare neck|, neck fully covered into the collar|, eyes (?:free|visible[^,;]*|and brows visible)| down into the collar|, tag still on','',t);t=t.replace('nose, mouth, chin and the entire neck','nose, mouth and neck').replace(' a ash',' an ash').replace(' a ochre',' an ochre').replace(' a oxblood',' an oxblood').replace(' a olive',' an olive').replace(' a orange',' an orange').replace('with the gang lettering','with the letters of the gang').replace(', the gang lettering',' and the letters of the gang')
    t=br(t)
    if t.startswith('hood up'):return 'the '+t
    if t.startswith('hairnet, '):return 'a hairnet with a '+t[9:]
    if t.startswith('camouflage'):return 'a '+t
    return art(t)
def jew(t):
    t=br(t)
    if t.startswith('none') or t.startswith('nothing'):return ''
    t=re.sub(r', within reach','',t).replace('tie pin or brooch','tie pin').replace('the gang motif','the sign of the gang')
    return art(t)
def cl(t):
    s=br(t.rstrip('.'))
    P=s.split('; ');m=[];g=l=''
    for x in P:
        if x.startswith('one gang piece: '):g=x[16:]
        elif x.startswith('extra luxury: '):l=x[14:].replace('held by someone out of frame','that somebody else carries')
        else:m.append(x)
    m=[re.sub(r'\ba (?=(?:emerald|ivory|ochre|oxblood|amber|olive|ash|orange|apricot|indigo)\b)','an ',x) for x in m];a=m[0];k=[art(a) if not re.match(r'(?:heavily starched|two-piece)',a) else a]+m[1:]
    return ', '.join(k).replace('black tones','black'),g,l
COV=[('strong','one full sleeve, one half sleeve, the hands and the side of the neck'),('heavy','both sleeves, the hands, the throat and the chest'),('almost total','the body from the scalp to the fingers'),('scattered','the arms, one hand and the neck in patches')]
def ink(t):
    """[coverage, lettering, pieces, personal, face, drops]"""
    if t.startswith('very few'):
        x=t.split(': ',1)[1].rstrip('.');x=re.sub(r"^none that s?he shows; ",'',x);return ['','',br(x),'','','']
    if t.startswith('none visible'):return ['']*6
    c=t.split('. ')[0].rstrip('.');cov=next((b for a,b in COV if c.startswith('coverage '+a)),'a few small places, easy to miss')
    m=re.search(r'Gang pieces: “(.*?)” in invented lettering on the (\w+)(?:; (.*?))?\.(?: |$)',t);let_=pc=''
    if m:
        let_='“%s” on the %s'%(m[1],m[2]);q=m[3] or ''
        W=r'(?:on the|down the|across the|over the|along the|behind the|at the|round the) [\w ]+$'
        w=re.search(r' ((?:on|down|across|over|along|behind|at|round) (?:the|one) [a-z]+(?: (?:shoulder|arm))?)$',q);end=w[1] if w else '';body=q[:w.start()] if w else q
        ps=[p for p in re.split(r' and (?=[a-z\'’A-Z-]+)',body)]
        # a piece that is only a place, or half of a pair, is no piece
        body=re.sub(r'(?:^| and )hands and chest(?= and |$)','',body);body=re.sub(r'^ ?and ','',body).strip()
        if re.search(r' (?:on|down|round|across|under) (?:the )?(?:throat|forearms?|neck|collarbones|eyes|arms|back|ribs|chest|hands|brow|belly|inside)\b',body):pc=body
        else:pc=(body+' '+end).strip() if body else ''
    pc=re.sub(r'  +',' ',br(pc))
    m=re.search(r'Personal: (.*?)\.(?: |$)',t);pe=(m[1] if m else '').replace('; for the nickname, ',' and, for the nickname, ').replace('; the nickname',' and the nickname')
    m=re.search(r'Face: (.*?)\.(?: |$)',t);fa=(m[1] if m else '').replace('of an invented alphabet ','').replace('of an invented shape ','')
    fa=re.sub(r'^(?=(?:small cross|cracked|solid black band))','a ',fa)
    m=re.search(r'(\w+) small drops? inked under one eye',t);dr={'One':'one drop under an eye','2':'two drops under one eye','3':'three drops under one eye'}.get(m[1],'') if m else ''
    return [cov,let_,pc,pe,fa,dr]
def build():
    rows={}
    for f in sorted(glob.glob(os.path.join(ROOT,'docs/gang_prompts/PROMPTS_*.md'))):
        t=open(f,encoding='utf-8').read()
        for m in re.finditer(r'### #(\d+) · (.+?)\n.*?```text\n(.*?)```',t,re.S):
            if m[1]=='411':continue
            d={}
            for l in m[3].split('\n'):
                k=re.match(r"([A-Z][A-Z ()a-z,’]+?):\s*(.*)",l)
                if k:d[k[1].split(' (')[0]]=k[2]
            F=re.split(r'; ',re.sub(r'\. (?:He|She) looks .*$','',d['FACE']).rstrip('.'))
            fc=face(F[0]);ey=F[1].split(',');ir=ey[-1].strip() if 'iris' in F[1] else '';e0=re.sub(r', [\w /-]*iris$','',F[1]);sk=next((x[5:] for x in F if x.startswith('skin ')),'');sc=next((x for x in F if re.search(r'\bscars?\b',x) and not x.startswith('skin')),'');no=next((x for x in F if re.search(r'\bnose\b',x) and not x.startswith('skin') and not re.search('glasses|scar',x)),'')
            gl=next((x for x in F if 'glasses' in x),'')
            hb,_,hw=d['HAIR'].partition(' HEADWEAR: ');hb=hb.rstrip('.').split('; ');hw=head(hw.rstrip('.'))
            h=hb[0]
            if h.startswith('bald'):h={'bald, polished':'a bald, polished head','bald, scalp shining':'a bald, shining head','bald with a grey stubble ring':'a bald head with a grey stubble ring','bald with a shadow of stubble':'a bald head with a shadow of stubble'}[h]
            elif re.match(r'360 |short braids|half-shaved sides|wild uncombed|zig-zag',h):pass
            else:h=art(h)
            b='; '.join(hb[1:]);b='a clean-shaven chin' if b.startswith('clean-shaven') else '' if b.startswith('no beard') else art(b)
            bo=re.sub(r'^\d+ cm \([^)]*\), ','',d['BODY']).rstrip('.')
            c,g,l=cl(d['CLOTHES']);J=[x for x in map(jew,d['JEWELLERY'].rstrip('.').split('; ')) if x]
            sk=re.sub(r'(?:, )?(?:uneven pigment)','with uneven pigment',sk) if 0 else sk
            rows[m[2].split(' · ')[0]]=[bo,fc,e0+(' with '+ir.replace(' iris',' irises') if 0 else ''),sk,sc,h,b,c,g,l,hw]+ink(d['TATTOOS'])+J
            rows[m[2].split(' · ')[0]]=[re.sub(r'\ba (?=[aeio](?!ne\b|ne-)\w)','an ',x) for x in rows[m[2].split(' · ')[0]]]
    return rows
if __name__=='__main__':
    rows=build();P=[''];ix={'':0};N=[]
    def b36(n):
        s=''
        while True:
            s='0123456789abcdefghijklmnopqrstuvwxyz'[n%36]+s;n//=36
            if not n:return s
    for n,r in rows.items():
        o=[]
        for x in r:
            assert '|' not in x and '\n' not in x,x
            if x not in ix:ix[x]=len(P);P.append(x)
            o.append(b36(ix[x]) if x else '')
        N.append(n+'|'+','.join(o))
    if '--show' in sys.argv:
        for i,t in enumerate('body face eyes skin scar hair beard clothes gang lux head cov letter pieces personal faceink drops j1 j2 j3 j4'.split()):
            S=sorted({r[i] for r in rows.values() if len(r)>i and r[i]});print('##',t,len(S));print(' | '.join(S))
        sys.exit()
    q=lambda t:json.dumps(t,ensure_ascii=False)
    js='/* looks240: written by tools/leader_looks.py, never by hand */\nconst LKP240='+q('|'.join(P))+';\nconst LKR240='+q('\n'.join(N))+';\n/* end looks240 */\n'
    f=os.path.join(ROOT,'GOLDEN_GLOBE.html');g=open(f,encoding='utf-8').read();a=g.find('/* looks240:');
    if a<0:open(sys.argv[1] if len(sys.argv)>1 else '/dev/stdout','w',encoding='utf-8').write(js)
    else:
        e='/* end looks240 */\n';b=g.index(e)+len(e);open(f,'w',encoding='utf-8').write(g[:a]+js+g[b:])
    print(len(rows),'leaders,',len(P),'phrases,',len(js.encode()),'bytes',file=sys.stderr)
