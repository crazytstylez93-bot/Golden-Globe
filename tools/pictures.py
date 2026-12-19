"""Write images/banners/pictures.js: the list of banner pictures that are in the folder (v181).

The game reads this list (window.PICS181) so it only asks for pictures that exist.
Run it after putting new .webp files into images/banners/:   python3 tools/pictures.py
A picture must be a .webp file named as the game's list gives it (Menu > Pictures > THE LIST, or docs/PICTURES.md).
"""
import os, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "images", "banners")
os.makedirs(DIR, exist_ok=True)
names = sorted(f[:-5] for f in os.listdir(DIR) if f.lower().endswith(".webp"))
with open(os.path.join(DIR, "pictures.js"), "w", encoding="utf-8") as f:
    f.write("/* The pictures that are in this folder (file names without .webp). tools/pictures.py writes this list. */\n")
    f.write("window.PICS181=" + json.dumps(names) + ";\n")
print(len(names), "pictures listed in images/banners/pictures.js")

# v185: people's pictures (images/people/, 5:6 WebP): a person's own picture <name>.webp, pool pictures pool_<kind>_<origin>_<m|f>_<y|m|o>_<nn>.webp
PDIR = os.path.join(ROOT, "images", "people")
os.makedirs(PDIR, exist_ok=True)
people = sorted(f[:-5] for f in os.listdir(PDIR) if f.lower().endswith(".webp"))
with open(os.path.join(PDIR, "people.js"), "w", encoding="utf-8") as f:
    f.write("/* The people's pictures that are in this folder (file names without .webp). tools/pictures.py writes this list. */\n")
    f.write("window.PPL185=" + json.dumps(people) + ";\n")
print(len(people), "people's pictures listed in images/people/people.js")
