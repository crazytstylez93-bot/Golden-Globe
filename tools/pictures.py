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
    # v236: where the face is in each portrait (tools/faces.js measures it), for the small frames
    J = json.load(open(os.path.join(ROOT, "tools", "faces.json"), encoding="utf-8"))
    faces = {**J["faces"], **J["hand"]}
    f.write("/* the face: middle across 0-100, middle down 0-120, width */\nwindow.FACES236=" + json.dumps({k: faces[k] for k in people if k in faces}, separators=(",", ":")) + ";\n")
print("portraits without a measured face (run tools/faces.js):", ", ".join(k for k in people if k not in faces) or "none")
print(len(people), "people's pictures listed in images/people/people.js")

# v367: the cars of the convoys (images/cars/<key>.webp, 16:9; the keys and prompts: docs/CAR_PICTURES.md)
CDIR = os.path.join(ROOT, "images", "cars")
os.makedirs(CDIR, exist_ok=True)
cars = sorted(f[:-5] for f in os.listdir(CDIR) if f.lower().endswith(".webp"))
with open(os.path.join(CDIR, "cars.js"), "w", encoding="utf-8") as f:
    f.write("/* The car pictures that are in this folder. tools/pictures.py writes this list. */\nwindow.CARS367=" + json.dumps(cars) + ";\n")
print(len(cars), "car pictures listed in images/cars/cars.js")

# v376: our own fleet (images/fleet/<key>.webp outside, <key>_in.webp inside, 16:9; the keys: tools/fleet_pictures.txt)
FDIR = os.path.join(ROOT, "images", "fleet")
os.makedirs(FDIR, exist_ok=True)
fleet = sorted(f[:-5] for f in os.listdir(FDIR) if f.lower().endswith(".webp"))
with open(os.path.join(FDIR, "fleet.js"), "w", encoding="utf-8") as f:
    f.write("/* The fleet pictures that are in this folder. tools/pictures.py writes this list. */\nwindow.FLEET376=" + json.dumps(fleet) + ";\n")
print(len(fleet), "fleet pictures listed in images/fleet/fleet.js")

# v369: the polaroids of the music videos (images/polaroids/pol_<genre>_<nr>.webp)
PDIR = os.path.join(ROOT, "images", "polaroids")
os.makedirs(PDIR, exist_ok=True)
pols = sorted(f[:-5] for f in os.listdir(PDIR) if f.lower().endswith(".webp"))
with open(os.path.join(PDIR, "polaroids.js"), "w", encoding="utf-8") as f:
    f.write("/* The polaroids that are in this folder. tools/pictures.py writes this list. */\nwindow.POLAROIDS369=" + json.dumps(pols) + ";\n")
print(len(pols), "polaroids listed in images/polaroids/polaroids.js")
