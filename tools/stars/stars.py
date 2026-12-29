#!/usr/bin/env python3
"""The 150 pictures of the star stories (v318, for v319): reads stars.txt, checks it and writes docs/STAR_PICTURE_PROMPTS.md and .html. --check only checks."""
import html,os,re,sys
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,"..","..","docs")
STYLE='Set in the present day, the year 2026. Paint it as a realistic, finely detailed cinematic oil painting, like a still from an expensive new music drama series: crisp modern detail, deep shadow, one strong light, main colours antique gold, warm brown and bordeaux red. Cars, phones, clothes, haircuts, lamps and buildings are all of 2026; nothing retro, no sepia. %sNo text, letters, numbers, logos, watermark or flags; screens show only soft unreadable shapes. The artist\'s face is never shown clearly. No recognisable real people, adults only.'
START='''You paint small story pictures for my game "Golden Globe", a fictional crime and music game that plays in 2026. I send you one prompt at a time and you make one picture for each.

1. Everything is of 2026: clothes, phones, cars, buildings. Nothing retro.
2. The artist is always a different person in the game, so never show the face clearly: from behind, in shadow, or as an outline.
3. No letters, numbers or logos anywhere.
4. The picture is shown small: one clear main subject, strong light.
5. Only invented people, adults only.

Answer "ready" and wait for the first prompt.'''
L=[];G={};seen={};bad=[];g=""
for l in open(os.path.join(D,"stars.txt"),encoding="utf8"):
    l=l.strip()
    if not l or l[0]=="#":continue
    if l[0]=="@":g,n=l[1:].split(" ",1);G[g]=n;c=0;continue
    a,b,s=l.split("|");c+=1;m=re.search(r" \[(.+)\]$",s);w=m[1] if m else "";s=s[:m.start()] if m else s
    for t in(a,b):
        if t.lower() in seen:bad.append("twice: "+t)
        seen[t.lower()]=1
        if len(t)>44:bad.append("long: "+t)
    if re.search(r"\b(19[5-9]0s|vintage|retro|child|children|kid|kids|teen)\b",s,re.I):bad.append("word: "+s)
    L.append({"id":"sr_%s_%02d"%(g,c),"g":g,"a":a,"b":b,"s":s,"w":w})
print(len(L),"pictures",len(seen),"titles",{k:sum(x["g"]==k for x in L) for k in G},"\n".join(bad) or "no fault")
if bad:sys.exit(1)
if "--check" in sys.argv:sys.exit(0)
one=lambda x:x["s"]+" "+STYLE%"Square format, 1024 × 1024. No border around the picture. "
P=["TOP LEFT","TOP RIGHT","BOTTOM LEFT","BOTTOM RIGHT"];S=[]
for k in G:
    Q=[x for x in L if x["g"]==k]
    for i in range(0,len(Q),4):
        q=Q[i:i+4];n=len(q);t="One square picture made of 4 separate scenes in a 2 × 2 grid. All four are exactly the same size, with one thin straight flat black line between them; nothing crosses the line. " if n==4 else "One wide picture made of 2 separate scenes side by side, each exactly square and the same size, with one thin straight flat black line between them; nothing crosses the line. "
        S.append({"id":"SR%02d"%(len(S)+1),"g":k,"q":q,"t":t+" ".join((P[j] if n==4 else ["LEFT","RIGHT"][j])+": "+x["s"] for j,x in enumerate(q))+" "+STYLE%("Square format, 2048 × 2048. " if n==4 else "Format 2048 × 1024. ")})
m=["# Golden Globe: the 150 pictures for the 300 star stories (made in v318, used in v319)","","29 December 2026. Two stories share a picture. All of it plays in 2026. The same list with copy buttons: `docs/STAR_PICTURE_PROMPTS.html`. Made by `tools/stars/stars.py` from `tools/stars/stars.txt`.","",f"**The quick way: the {len(S)} sheets** (part A), four pictures on each. Save a sheet under its own name (`SR01.png`); it is cut afterwards. **A better single one:** part B, square, saved under its own file name.","","## Start text (once in every new chat)","","```text",START,"```","",f"## A · {len(S)} sheets",""]
for s in S:m+=[f"### {s['id']} · {G[s['g']]}","","Cut into: "+", ".join("`"+x["id"]+"`" for x in s["q"]),"","```text",s["t"],"```",""]
m+=["## B · 150 pictures, one by one",""]
for k in G:
    m+=[f"### {G[k]}",""]
    for x in L:
        if x["g"]==k:m+=[f"**`{x['id']}`** · {x['a']} / {x['b']}"+(f" ({x['w']})" if x["w"] else ""),"","```text",one(x),"```",""]
open(os.path.join(R,"STAR_PICTURE_PROMPTS.md"),"w",encoding="utf8").write("\n".join(m))
o=open(os.path.join(R,"STORY_PICTURE_PROMPTS.html"),encoding="utf8").read();css=re.search(r"<style>.*?</style>",o,re.S)[0];js=re.search(r"<script>.*</script>",o,re.S)[0];e=html.escape
art=lambda g,p,t,s,c,x:f'<article data-g="{g}" data-p="{p}"><header><div><h2>{e(t)}</h2><p>{e(s)}</p></div><code>{c}</code><button>COPY</button></header><pre>{e(x)}</pre></article>'
h='<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Golden Globe: star story pictures</title>'+css+f'</head><body><main><h1>The 150 star story pictures</h1><div class="top"><select id="p" aria-label="Which prompts"><option value="s">{len(S)} sheets of four (quick way)</option><option value="o">150 pictures, one by one</option></select><select id="g" aria-label="Kind"><option value="">Every kind</option>'+"".join(f'<option value="{k}">{e(v)}</option>' for k,v in G.items())+'</select><span id="n"></span></div>'
h+=art("","x","Start text","Send this once in every new chat.","",START)+"".join(art(s["g"],"s",s["id"]+" · "+" · ".join(x["a"] for x in s["q"]),G[s["g"]],s["id"]+".png",s["t"]) for s in S)+"".join(art(x["g"],"o",x["a"]+" / "+x["b"],G[x["g"]]+(", "+x["w"] if x["w"] else ""),x["id"]+".png",one(x)) for x in L)
open(os.path.join(R,"STAR_PICTURE_PROMPTS.html"),"w",encoding="utf8").write(h+"</main>"+js+"</body></html>")
