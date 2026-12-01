"""Extract source data the game did not use yet into data/lore.json.
Reads the pandoc-converted markdown of the owner's Word files (folder given as argv[1]; convert with
pandoc -t gfm --wrap=none). Output: named gang spots, histories, activities, estate perks, Luis's sheet, Serrano Vista."""
import json, re, sys, glob, os
SRC = sys.argv[1]; OUT = sys.argv[2]
def clean(x): return re.sub(r'\s+', ' ', re.sub(r'[*#\\]|<[^>]+>', '', x)).strip()
def rd(p): return open(os.path.join(SRC, p)).read()
# Hard rule 6: minors are never part of crime, and no explicit sexual text. Drop any sentence that breaks it.
BAN = re.compile(r"\b(kids?|child|children|children’s|teens?|minors?(?! surgery))\b", re.I)
def safe(t): return " ".join(x for x in re.split(r"(?<=[.!?])\s+", t) if not BAN.search(x)).strip()
out = {}
# ---------- named spots from the gang councils ----------
GMAP = {"BLOODS": "bloods", "CRIPS": "crips", "GANGSTER DISCIPLES": "gd", "MS-13": "ms13", "PLAYBOYS": "pb", "VICE LORDS": "vl",
        "WHITE FENCE": "wf", "🌶️ FLORENCIA 13": "f13", "👑 LATIN KINGS": "lk", "🦾 SUREÑOS": "sur", "🧨 18TH STREET": "e18", "🧿  ARMANIAN POWER": "ap"}
spots = {}
for folder, g in GMAP.items():
    for f in glob.glob(os.path.join(SRC, "GANGS", folder, "*.md")):
        kind = None
        for line in open(f):
            u = line.upper()
            if "SAFE LOCATION" in u: kind = "safe"
            elif "TRAP LOCATION" in u: kind = "trap"
            elif "FRONT LOCATION" in u: kind = "front"
            if line.startswith("|") and "✅" in line and kind:
                cells = [clean(c) for c in line.strip().strip("|").split("|")]
                nm = next((c for c in cells if "“" in c or '"' in c), None)
                if not nm: continue
                m = re.match(r'^[^\w“"]*[“"]([^”"]+)[”"]\s*[–-]\s*(.*)$', nm)
                name, area = (m.group(1), m.group(2)) if m else (nm.strip('“”"'), "")
                det = cells[-1] if cells[-1] != nm else ""
                spots.setdefault(g, []).append({"k": kind, "n": name.strip(), "a": area.strip(), "d": safe(det)[:420]})
# Latin Kings raid files (the old game's hits)
lkr = []
for f in sorted(glob.glob(os.path.join(SRC, "SCOUTING AND LOOTING", "RAIDS", "LA HITS", "*.md"))):
    t = clean(open(f).read())
    for m in re.finditer(r'Title \(Street Nickname or Tag\):\s*(.+?)\s*Street \+ Number:\s*(.+?)(?:Method|$)', t):
        name, addr = m.group(1).strip(" “”\""), m.group(2).strip()[:60]
        cash = re.search(r'\| Cash \| ([^|]+)\|', open(f).read())
        lkr.append({"k": "trap", "n": name[:60], "a": addr, "d": "An old target from the Latin Kings files.", "raid": 1})
spots["lk"] = lkr + spots.get("lk", [])
out["spots"] = spots
# ---------- histories ----------
def paras(p):
    return [clean(b) for b in re.split(r'\n\s*\n', rd(p)) if len(clean(b)) > 200]
hist = {}
for b in paras("GANGS/FULL GANGS & POWER/LOS ANGELES GANGS EXPLAINED.docx.md"):
    hist[b.split(" ")[0] + " " + b.split(" ")[1]] = b[:900]
# keyed by the game's faction ids, in the order the doc explains them
GORDER = ["sur","bloods","crips","f13","ms13","e18","ap","gd","lk","vl","ab","trg","ave","wf","tvr","vb","wc","pb","dt","kk"]
out["gangLore"] = dict(zip(GORDER, [safe(v).lstrip("\uf0b7• ") for v in hist.values()]))
syn = paras("ORGANIZED CRIME/ORGANIZED CRIME EXPLAINED.docx.md")
out["synLore"] = [s[:900] for s in syn]
out["bikerLore"] = [s[:800] for s in paras("ORGANIZED CRIME/US OUTLAWS BIKER GANGS EXPLAINED.docx.md")]
# ---------- activities ----------
acts = {}; sec = None
for line in rd("STORY/THINGS TO DO.docx.md").split("\n"):
    c = clean(line)
    if not line.startswith("|") and len(c) > 6 and "Activities" in c: sec = c.replace("RP Activities", "").replace("– Expanded", "").strip(" -—")
    if line.startswith("|") and sec:
        cells = [clean(x) for x in line.strip().strip("|").split("|")]
        if len(cells) >= 3 and cells[0].isdigit(): acts.setdefault(sec, []).append([cells[1], cells[2][:220]])
out["activities"] = acts
# ---------- estate perks ----------
perks = {}
for f, key in [("BUSINESS/ESTATE/VISITATION TEMPLATE LOW AND MID.docx.md", "lowmid"), ("BUSINESS/ESTATE/VISITATION TEMPLATE HIGH AND LUXERY.docx.md", "high"), ("BUSINESS/ESTATE/VISITATION TEMPLATE ULTRA WEALTHY.docx.md", "ultra")]:
    perks[key] = [clean(l)[2:].strip() for l in rd(f).split("\n") if l.strip().startswith("- ") and len(clean(l)) > 20][:40]
out["perks"] = perks
# ---------- Luis ----------
t = rd("CONNECTIONS/✝️ LUIS VIRELLI/LUIS VIRELLI.docx.md")
luis = {}
# "Personality on Parties" is left out on purpose: it is explicit (Hard rule 6)
for k, pat in [("backstory", "Backstory"), ("appearance", "Appearance"), ("personality", r"Personality \(Friends")]:
    m = re.search(pat + r'[^\n]*\n+([^\n]+)', t)
    if m:
        x = clean(m.group(1))[:1800]; luis[k] = x[:x.rfind(".") + 1] if "." in x else x
out["luis"] = luis
# ---------- Serrano Vista ----------
sv = rd("BUSINESS/INVESTMENTS/PROJECT SERRANO VISTA TEMPLATE.docx.md")
rows = [[clean(c) for c in l.strip().strip("|").split("|")] for l in sv.split("\n") if l.startswith("| Phase")]
out["serrano"] = rows
json.dump(out, open(OUT, "w"), ensure_ascii=False)
print({k: (len(v) if hasattr(v, "__len__") else v) for k, v in out.items()}, {g: len(v) for g, v in spots.items()})
