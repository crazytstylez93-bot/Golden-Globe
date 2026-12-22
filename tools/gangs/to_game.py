#!/usr/bin/env python3
# Writes the gang profiles (gangs_1..4.txt) into the game as `const LOOK235={…};` (v235). Run again after a change in a profile.
import json,re,sys,os
R=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,R+'/..')
import gang_prompts as g
B={'black':'#16130f','white':'#f4f1ea','red':'#c4261d','blue':'#2f5fc4','green':'#2f8a45','gold':'#d8a72a','brown':'#6b4428','grey':'#8a8a88','navy':'#1c2c56','cream':'#efe3c2','orange':'#e2761b','teal':'#1f8784','silver':'#bfc4c9','purple':'#6b3fa0','plum':'#6e2f58','violet':'#7b4fc0','sand':'#d3b98a','rust':'#a6492a','maroon':'#6b1a22','iron':'#565a5e','brass':'#b08d3c','stone':'#a39c8c','straw':'#dcc673','yellow':'#eac62a','burgundy':'#6a1530','crimson':'#a8142e','ivory':'#f2ead6','bone':'#e6dcc4','ochre':'#c08a2d','olive':'#6b7032','sky':'#7fbfe8','slate':'#56626e','steel':'#7a8894','emerald':'#16805a','pink':'#e88aa8','leather':'#7a4a26','khaki':'#b0a070','dust':'#c0ae90','chrome':'#d5dade','copper':'#b5672f','charcoal':'#35363a','earth':'#6e5136','denim':'#4a6b94','oxblood':'#5a1518','wine':'#6a1530','brick':'#9a4030','coffee':'#4b3222','indigo':'#33357c','lemon':'#f0dd4a','lime':'#9ccc3a','turquoise':'#2fb3ae','jade':'#2f9a78','mustard':'#c99a24','parchment':'#e6d5a8','amber':'#dd9a22','ash':'#a5a39c','aubergine':'#43203f','bark':'#5a4230','bronze':'#94683a','camouflage':'#5d6440','cement':'#9a9a94','concrete':'#96958f','coral':'#e8755c','granite':'#77777a','graphite':'#404246','hazel':'#8a6a38','magenta':'#b8307c','magenta-wine':'#86234f','mahogany':'#5f2a1e','midnight':'#121a33','peach':'#f2b48c','raffia':'#cfb47a','salt':'#ece9e2','tan':'#c49a6a','walnut':'#583c28','poppy':'#d8342a'}
M={'royal blue':'#2347c5','sky blue':'#7fbfe8','ice blue':'#a9d6ea','pale blue':'#a8c4e2','light blue':'#8fb8e6','midnight blue':'#141d42','night blue':'#141d42','bottle green':'#0f4a34','dark green':'#1d5232','forest green':'#1f5a34','pine green':'#1c4f3a','lime green':'#8fd12f','leaf green':'#4f9a35','blood orange':'#d2431b','burnt orange':'#b8541c','hot pink':'#f0468f','deep red':'#8f1620','dark red':'#7c1620','blood red':'#8a0f16','wine red':'#6a1530','brick red':'#9a4030','bright red':'#e0241c','army green':'#56622f','moss green':'#61713a','sage green':'#8fa07a','jade green':'#2f9a78','sea green':'#3f9a80','faded green':'#8aa584','grey blue':'#7288a0','steel blue':'#54789a','slate blue':'#526a8c','sea blue':'#2f7fa0','ocean blue':'#1f6fa8','bright blue':'#2f7ff0','denim blue':'#4a6b94','faded blue':'#8aa3c4','peacock blue':'#0f6f8a','cavalry blue':'#3a4f86','electric navy':'#1f2f8a','dark brown':'#40291a','olive drab':'#66673a','apricot gold':'#eab05a','dusty teal':'#5f9a98','rust red':'#96382a','desert tan':'#c9a677'}
def hexa(c):
    if c in M:return M[c]
    for w in [c]+c.split()[::-1]:
        if w in B:return B[w]
    raise SystemExit('no colour for '+c)
D={}
for n,x in g.G.items():
    ra,me=x['arms'].split(' ; ')
    D[n.replace("'",'’')]=[x['word'],x['origin'].replace('; ',', '),[[c.strip(),hexa(c.strip())] for c in x['col'].split(',')],x['ink'],x['dress'],x['sign'],ra,me,x['beh'],x['story']]
if __name__=='__main__':
    f=os.path.join(R,'..','..','GOLDEN_GLOBE.html');s=open(f,encoding='utf-8').read();new='const LOOK235='+json.dumps(D,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';'
    a=s.index('const LOOK235={');b=s.index('\n',a);s=s[:a]+new+s[b:]
    open(f,'w',encoding='utf-8').write(s);print(len(D),'gangs,',len(new)//1024,'KB')
