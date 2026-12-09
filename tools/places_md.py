#!/usr/bin/env python3
"""Writes docs/PLACES.md from the game (v119, golden rule 18 + 23).
Run:  cd tools/tests && OUT=/tmp/places.json node place.js && python3 ../places_md.py /tmp/places.json
A city is ✅ FINISHED when place.js finds 0 gaps for it (a unit, heat, officials, cover, a safe house, a project
and an estate place, the city page) and it has a fixed focus (v119). Everything else is 🔲 TO DO."""
import json,sys,os
d=json.load(open(sys.argv[1]))
FK={"deal":"💊 Dealing hub","sea":"⚓ Sea connect","air":"✈️ Air connect","border":"🛂 Border","lab":"⚗️ Labs","wh":"🏭 Warehouses","farm":"🌾 Farms","wash":"💰 Laundering"}
CN={"na":"North America","sa":"South America","eu":"Europe","af":"Africa","as":"Asia","oc":"Oceania"}
ADD=[("na","United States of America","California","Emerald Triangle (Humboldt / Mendocino)","farm",[],"America's cannabis country (a region)"),
 ("na","United States of America","California","Oakland","sea",["deal"],"The real container port of the Bay"),
 ("na","United States of America","California","Imperial Valley / Calexico","border",["farm"],"The second crossing and farm land"),
 ("na","United States of America","California","Sacramento","wash",[],"The state capital, for the officials"),
 ("na","United States of America","California","Bakersfield","farm",["wh"],"Oil and farms on Highway 99"),
 ("sa","Ecuador","","Guayaquil","sea",[],"Today's biggest cocaine port"),
 ("na","Panama","","Panama City","wash",["sea"],"The canal and the banks"),
 ("eu","Turkey","","Istanbul","wh",["sea"],"Where the heroin road meets Europe"),
 ("eu","France","","Marseille","sea",["deal"],"The French Connection's port"),
 ("eu","Albania","","Tirana","deal",["sea"],"The Albanian clans")]
def foc(F):
    if not F:return "—","—"
    return FK.get(F["m"],F["m"]),(" ".join(FK.get(s,s).split(" ")[0] for s in F.get("s",[])) or "—")
out=["# Places — what is finished and what is to do","",
"Generated from the game by `tools/places_md.py` (run `node place.js` with `OUT=` first). Do not edit by hand: change the game, then run it again.","",
"**The rule (golden rule 18, `docs/GENERATION.md`):** a place is ✅ **FINISHED** when it is a city in the place table and `tools/tests/place.js` finds **0 gaps** for it — "
"a unit to build on, drawn in the right city, heat, officials, cover from the payroll, room for a safe or trap house, a project place, an estate place and the city page — "
"**and** it has a fixed focus (main + side, v119; golden rule 23: never random). Everything else is 🔲 **TO DO**: follow the city checklist in `docs/GENERATION.md` to finish it.","",
"The focus kinds: "+" · ".join(FK.values())+". The main focus gives +25% on its kind of building, a side focus +10% [PROPOSED].",""]
rows=d["rows"];fin=[r for r in rows if not r[3] and r[4]];todo_c=[r for r in rows if r[3] or not r[4]]
out+=[f"**Count:** {len(fin)} ✅ finished cities · {len(todo_c)+len(d['regions'])+len(ADD)} 🔲 to do ({len(d['regions'])} regions without a city, {len(ADD)} places to add{', '+str(len(todo_c))+' cities with gaps' if todo_c else ''}).",""]
by={}
for r in rows:by.setdefault(r[5].get("cont") or "na",[]).append(r)
for c in ["na","sa","eu","af","as","oc"]:
    L=by.get(c,[]);R=[x for x in d["regions"] if x[1]==c];A=[x for x in ADD if x[0]==c]
    if not(L or R or A):continue
    out+=[f"## {CN[c]}","","| Status | Place | Country / state | Kind | Main | Side | Gaps |","|---|---|---|---|---|---|---|"]
    for r in sorted(L,key=lambda r:(r[5].get("ctry",""),r[5].get("prov",""),r[0])):
        m,s=foc(r[4]);st="✅ FINISHED" if not r[3] and r[4] else "🔲 TO DO"
        where=r[5].get("ctry","")+(" · "+r[5]["prov"] if r[5].get("prov") else "")
        kind=f"city, {r[2]} districts" if r[1]=="district" else "open city"
        out.append(f"| {st} | {r[0]} | {where} | {kind} | {m} | {s} | {'; '.join(r[3]) or '0'} |")
    for x in R:
        m,s=foc(x[3]);out.append(f"| 🔲 TO DO | {x[0]} | {x[2]} | region (build place, no city yet) | {m} | {s} | needs a city row, officials and a city page |")
    for x in A:
        m,s=FK[x[4]]," ".join(FK[k].split(" ")[0] for k in x[5]) or "—"
        out.append(f"| 🔲 TO DO | {x[3]} | {x[1]}{' · '+x[2] if x[2] else ''} | not in the game yet | {m} | {s} | {x[6]} |")
    out.append("")
out+=["## How to finish a 🔲 place","","1. Read `docs/GENERATION.md` (the checklist for its level) and golden rule 18.",
"2. Add the place (an `OC90` / `OC97` row, or districts for a city with districts), its officials come from `seats90`.",
"3. Give it a fixed focus in `FOC119` (city) or `FOCD119` (district) — main + up to two sides.",
"4. Run `node place.js` (must say gaps 0), then this script; the row turns ✅ FINISHED by itself.",""]
p=os.path.join(os.path.dirname(__file__),"..","docs","PLACES.md");open(p,"w").write("\n".join(out));print("wrote",p,len(fin),"finished")
