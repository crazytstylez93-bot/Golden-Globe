"""Cut the round emblems out of their black squares and name them by the game id (v237).
Usage: python3 tools/emblems.py <folder with E001_….webp …>   ->  images/emblems/<game id>.webp (512 x 512, clear outside the circle) and images/emblems/s/ (128 x 128, for the small places),
       the list images/emblems/emblems.js, and the column Status of docs/emblem_prompts/EMBLEM_TABLE.csv. New files only replace their own."""
import csv, io, json, os, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "images", "emblems"); TAB = os.path.join(ROOT, "docs", "emblem_prompts", "EMBLEM_TABLE.csv"); PX = 512
os.makedirs(os.path.join(OUT, "s"), exist_ok=True)
src = sys.argv[1] if len(sys.argv) > 1 else None
raw = open(TAB, encoding="utf-8-sig", newline="").read(); nl = "\r\n" if "\r\n" in raw else "\n"
rows = list(csv.reader(io.StringIO(raw))); H = rows[0]; ID, FILE, ST = H.index("Game id"), H.index("File"), H.index("Status")

K = 4; _b = Image.new("L", (PX * K, PX * K), 0); ImageDraw.Draw(_b).ellipse((2, 2, PX * K - 3, PX * K - 3), fill=255); MASK = _b.resize((PX, PX), Image.LANCZOS)
def run(v, lim):
    # from the middle outwards to the first black gap: a strip of the neighbour on the sheet does not count
    c = len(v) // 2; a = b = c
    while a > 0 and max(v[max(0, a - 6):a]) > lim: a -= 1
    while b < len(v) and max(v[b:b + 6]) > lim: b += 1
    while v[a] <= lim: a += 1
    while v[b - 1] <= lim: b -= 1
    return a, b

def cut(r):
    p = os.path.join(src, r[FILE])
    if not os.path.exists(p): return None
    im = Image.open(p).convert("RGB"); w, h = im.size
    # the circle: the outermost lit rows and columns (a row counts when 1 in 150 of its pixels is not black)
    m = im.convert("L").point(lambda v: 255 if v > 34 else 0)
    cols = m.resize((w, 1), Image.BOX).tobytes(); lines = m.resize((1, h), Image.BOX).tobytes(); lim = 255 / 150
    x0, x1 = run(cols, lim); y0, y1 = run(lines, lim); a, b = (x1 - x0) * .004, (y1 - y0) * .004
    off = abs((x1 - x0) - (y1 - y0)) / (x1 - x0); d = x1 - x0
    # an emblem painted a little oval becomes a true circle
    o = im.resize((PX, PX), Image.LANCZOS, box=(x0 + a, y0 + b, x1 - a, y1 - b)).convert("RGBA")
    o.putalpha(MASK); o.save(os.path.join(OUT, r[ID] + ".webp"), quality=86, method=4)
    o.resize((128, 128), Image.LANCZOS).save(os.path.join(OUT, "s", r[ID] + ".webp"), quality=90, method=4)
    return r[ID], round(off, 3), round(d / w, 3)

if src:
    with ThreadPoolExecutor(3) as ex: res = [x for x in ex.map(cut, rows[1:]) if x]
    print(len(res), "emblems cut; more than 6% oval (look at them):", [x for x in res if x[1] > .06] or "none"); print("smallest circle:", min(x[2] for x in res))
have = sorted(f[:-5] for f in os.listdir(OUT) if f.endswith(".webp"))
for r in rows[1:]: r[ST] = "in the game" if r[ID] in have else "to do"
o = io.StringIO(); csv.writer(o, lineterminator=nl).writerows(rows); open(TAB, "w", encoding="utf-8-sig", newline="").write(o.getvalue())
with open(os.path.join(OUT, "emblems.js"), "w", encoding="utf-8") as f:
    f.write("/* The emblems that are in this folder (the game id of the outfit). tools/emblems.py writes this list. */\nwindow.EMB237=" + json.dumps(have) + ";\n")
ids = {r[ID] for r in rows[1:]}; print(len(have), "emblems listed; no table row:", [x for x in have if x not in ids] or "none")
