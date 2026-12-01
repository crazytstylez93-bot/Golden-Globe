"""Build the download zip: GOLDEN_GLOBE.html + the images folder (the painted maps).
Usage: python3 tools/pack.py   ->  dist/GoldenGlobe.zip"""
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
