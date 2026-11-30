"""Measure the district outlines on the owner's painted map (v2, 2026-11-30).
1. Split the painting into patches bounded by the cream borders and the gold highways.
2. Patches touching the image edge are outside the city (sea, sky, frame).
3. Patches under a district's seed points belong to that district.
4. Every other patch (highway-split pieces, unnamed painted zones) joins the neighbouring district with the closest colour,
   most similar first, so no unnamed district is left and the outlines follow the painted borders.
5. Border, highway and label pixels go to the nearest district; holes are filled.
Usage: python3 tools/measure_districts.py images/maps/los_angeles.webp data/la_districts.json   (needs numpy, scipy, scikit-image)"""
import json, sys, heapq
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage import color, measure

SRC, OUT = sys.argv[1], sys.argv[2]
rgb = np.asarray(Image.open(SRC).convert("RGB")).astype(float) / 255.0
H, W, _ = rgb.shape
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
lab = color.rgb2lab(rgb)
from skimage.morphology import white_tophat, disk
L = lab[..., 0]
th = white_tophat(L, disk(3))                       # thin lines brighter than their surroundings
cream = (r > .74) & (g > .66) & (b > .46) & ((r - b) < .45)
gold = (r > .58) & (g > .38) & (b < .40) & ((r - b) > .30) & ~cream
line = (th > 13) & (lab[..., 2] > -5)                # painted borders (and some street lines: over-splitting is fine)
# manual cuts where the painted border is too faint to detect (checked on the painting at 2x)
CUTS = [
 [(322, 960), (420, 958), (548, 958)],                      # Marina del Rey | Inglewood + LAX
 [(405, 958), (405, 1010), (562, 1010)],                    # Inglewood | LAX
 [(692, 1086), (692, 1152), (640, 1165), (648, 1200), (657, 1245), (648, 1275), (645, 1305)]  # Hawthorne | Gardena
]
from skimage.draw import line as _line
cut = np.zeros((H, W), bool)
for pl in CUTS:
    for (x0, y0), (x1, y1) in zip(pl, pl[1:]):
        rr, cc = _line(y0, x0, y1, x1); cut[rr, cc] = True
barrier = ndi.binary_dilation(cream | gold | line | cut, iterations=1)
patches, n = ndi.label(~barrier)
# outside = patches touching the image frame
edge = set(np.unique(np.concatenate([patches[0], patches[-1], patches[:, 0], patches[:, -1]]))) - {0}
area = ndi.sum(np.ones_like(patches), patches, index=np.arange(n + 1))
mean = np.stack([ndi.mean(lab[..., c], patches, index=np.arange(n + 1)) for c in range(3)], 1)

SEEDS = {
 "sfv": [(250, 300), (180, 420), (330, 230), (460, 220), (470, 290), (410, 180), (150, 440), (220, 460)],
 "sunv": [(600, 280), (520, 370), (640, 420), (600, 400)], "burb": [(840, 320), (880, 380), (780, 430)],
 "glen": [(950, 470), (900, 430)], "wla": [(250, 520), (320, 590), (400, 500)], "holly": [(620, 480), (690, 545), (560, 470)],
 "bev": [(520, 580), (530, 650)], "dtla": [(860, 590), (900, 660), (940, 640)], "ktown": [(700, 625), (720, 670)],
 "smon": [(220, 670), (150, 690)], "culver": [(390, 715), (380, 780)], "midc": [(720, 760), (650, 760), (800, 800)],
 "ela": [(960, 760), (1040, 790)], "venice": [(340, 805), (320, 850)], "sla": [(640, 840), (600, 950), (720, 960), (560, 1000)],
 "marina": [(390, 890), (400, 945)], "ingle": [(480, 985), (520, 990)], "lax": [(520, 1070), (380, 1040), (470, 1095), (370, 985), (390, 975)],
 "watts": [(830, 1010), (850, 1070), (690, 1040)], "elseg": [(460, 1180), (520, 1230), (552, 1200), (560, 1270), (548, 1140)],
 "hawth": [(620, 1110), (615, 1220), (622, 1262)], "gard": [(700, 1230), (720, 1170), (680, 1270)],
 "compton": [(840, 1160), (870, 1120)], "carson": [(800, 1265), (760, 1310)]
}
ids = list(SEEDS)
owner = np.full(n + 1, -1)
for i, k in enumerate(ids):
    for (x, y) in SEEDS[k]:
        p = patches[y, x]
        if p == 0:  # seed on a border or letter: take the largest patch nearby
            win = patches[max(0, y - 8):y + 9, max(0, x - 8):x + 9]
            c = [q for q in np.unique(win) if q]
            if not c: continue
            p = max(c, key=lambda q: area[q])
        if p in edge: print("seed outside", k, x, y); continue
        if owner[p] not in (-1, i): print("seed conflict", k, ids[owner[p]], x, y)
        owner[p] = i
# adjacency between patches across thin barriers (<= 7 px)
dist, (iy, ix) = ndi.distance_transform_edt(patches == 0, return_indices=True)
near = patches[iy, ix]
ok = dist <= 4
pairs = set()
for a, b_, m in ((near[:, :-1], near[:, 1:], ok[:, :-1] & ok[:, 1:]), (near[:-1], near[1:], ok[:-1] & ok[1:])):
    sel = m & (a != b_)
    for u, v in zip(a[sel], b_[sel]):
        pairs.add((min(u, v), max(u, v)))
adj = {}
for u, v in pairs:
    adj.setdefault(u, set()).add(v); adj.setdefault(v, set()).add(u)
dcol = {i: [] for i in range(len(ids))}
for p in range(1, n + 1):
    if owner[p] >= 0: dcol[owner[p]].append(p)
dmean = {i: np.average(mean[ps], axis=0, weights=area[ps]) for i, ps in dcol.items() if ps}
heap = []
def push(p):
    for q in adj.get(p, ()):
        if owner[q] == -1 and q not in edge and area[q] >= 1:
            de = float(np.linalg.norm(mean[q] - dmean[owner[p]]))
            heapq.heappush(heap, (de if area[q] > 60 else de + 50, int(q), int(owner[p])))
for p in range(1, n + 1):
    if owner[p] >= 0: push(p)
while heap:
    de, q, i = heapq.heappop(heap)
    if owner[q] != -1: continue
    owner[q] = i; push(q)
lbl = np.where(patches > 0, owner[patches], -1)
lbl[np.isin(patches, list(edge))] = -2
# borders, highways, letters: nearest district inside the city outline
land = lbl != -2
inside = ndi.binary_fill_holes(ndi.binary_closing(land & (lbl != -1) | (patches == 0) & ~np.isin(near, list(edge)), iterations=2))
known = lbl >= 0
_, (jy, jx) = ndi.distance_transform_edt(~known, return_indices=True)
full = np.where(inside, lbl[jy, jx], -1)
res = {}
for i, k in enumerate(ids):
    m = ndi.binary_fill_holes(full == i)
    cc, nc = ndi.label(m)
    if not nc: print("EMPTY", k); continue
    big = np.argmax(ndi.sum(m, cc, index=np.arange(1, nc + 1))) + 1
    mm = np.pad(cc == big, 1)
    c = max(measure.find_contours(mm.astype(float), .5), key=len)
    poly = measure.approximate_polygon(c, tolerance=1.2)
    res[k] = {"area": int((cc == big).sum()), "pts": [[round(float(p[1] - 1), 1), round(float(p[0] - 1), 1)] for p in poly]}
    print(k, res[k]["area"], len(res[k]["pts"]))
json.dump(res, open(OUT, "w"))
pal = np.random.RandomState(5).rand(len(ids) + 3, 3)
prev = rgb * .4 + np.where(full[..., None] >= 0, pal[np.clip(full, 0, None)], 0) * .6
Image.fromarray((np.clip(prev, 0, 1) * 255).astype(np.uint8)).save(OUT.replace(".json", "_preview.png"))
