"""Build the download zip: GOLDEN_GLOBE.html + the images folder (the painted maps).
Usage: python3 tools/pack.py   ->  dist/GoldenGlobe.zip (and two halves when it is above 500 MB)"""
import os, zipfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "dist", "GoldenGlobe.zip")
README = """GOLDEN GLOBE
============
1. Unzip everything into one folder. Keep the "images" folder next to GOLDEN_GLOBE.html:
   the painted maps are in images/maps/.
2. Open GOLDEN_GLOBE.html in Chrome, Edge or Firefox.
3. Two screens: click "⧉ Map window" (top right). Drag the new window to your second screen
   and press ⛶ there for full screen. The first window is your management screen (press ⛶ too).
   Allow pop-ups for the file if the browser asks.
4. The game saves itself every in-game week (Menu > Export save for a backup file).
5. Normal speed (x1) is 4 seconds a day; change it in Menu > Settings.
6. Every page has an (i) next to its title: hover it for a short how-to.
"""
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(ROOT, "GOLDEN_GLOBE.html"), "GoldenGlobe/GOLDEN_GLOBE.html")
    for base, _, files in os.walk(os.path.join(ROOT, "images")):
        for f in files:
            full = os.path.join(base, f)
            z.write(full, "GoldenGlobe/" + os.path.relpath(full, ROOT))
    z.writestr("GoldenGlobe/README.txt", README)
print(OUT, os.path.getsize(OUT))
# Session 123: a file above 500 MB cannot be sent, so there are also two halves; both unzip into the same GoldenGlobe folder.
if os.path.getsize(OUT) > 500 * 1024 * 1024:
    with zipfile.ZipFile(OUT) as z:
        parts = [zipfile.ZipFile(OUT[:-4] + "_%d_of_2.zip" % k, "w", zipfile.ZIP_STORED) for k in (1, 2)]
        for n in z.namelist():
            parts[1 if "/images/people/" in n else 0].writestr(n, z.read(n))
        for q in parts:
            q.close()
            print(q.filename, os.path.getsize(q.filename))
# Session 71: the two files every chat carries must stay short (CLAUDE.md is loaded into every step).
for name, cap, where in (("CLAUDE.md", 24000, "a version's code map goes into docs/CODE_MAP.md"),
                         ("HANDOVER.md", 24000, "older states go into docs/HANDOVER_ARCHIVE.md, answered points into docs/OPEN_POINTS.md")):
    size = os.path.getsize(os.path.join(ROOT, name))
    if size > cap:
        print("WARNING: %s is %d KB (keep it under %d KB: %s)" % (name, size // 1000, cap // 1000, where))
