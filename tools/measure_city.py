"""Measure the district outlines on one of the owner's city posters (v120, Session 65).
Works for any poster of the 1122 x 1402 kind (title, districts on a map, a landmark), with a config file:
  {"seeds": {"<district id>": [[x, y], ...]}, "cuts": [[[x, y], [x, y], ...], ...], "de": 14, "grow": 3}
  "frame": true closes the picture's edge (a highway or river that runs off the poster is then filled like any line inside the city).
  pixel mode: add "mode": "pixel", "bg": [[x, y], ...] (samples of the outside), "far", "sigma", "open"; cuts split two neighbours of one colour.
1. Split the poster into patches bounded by the painted borders (cream / gold lines, thin bright lines) and the manual cuts.
2. Each district starts from the patches under its seed points; its colour is their mean colour.
3. A district grows into neighbouring patches whose colour is close to its own (Delta E < de; small patches a bit more),
   most similar first. Patches nobody claims (the farmland, the sea, the frame) stay outside.
4. Border, highway and label pixels go to the nearest district inside the closed outline; holes are filled.
5. Each district: its largest piece as a polygon (tolerance 1.2 px) and its label point (the deepest inside point).
Usage: python3 tools/measure_city.py <poster> <config.json> <out.json>   (needs numpy, scipy, scikit-image)
Writes <out>_preview.png: the districts in colour over the poster, to check by eye."""
import json, sys, heapq
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage import color, measure
from skimage.morphology import white_tophat, disk
from skimage.draw import line as _line

SRC, CFG, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
cfg = json.load(open(CFG))
SEEDS, CUTS = cfg["seeds"], cfg.get("cuts", [])
DE, GROW = cfg.get("de", 14), cfg.get("grow", 3)
rgb = np.asarray(Image.open(SRC).convert("RGB")).astype(float) / 255.0
H, W, _ = rgb.shape
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
lab = color.rgb2lab(rgb)
th = white_tophat(lab[..., 0], disk(3))
cream = (r > .70) & (g > .62) & (b > .42) & ((r - b) < .45)
gold = (r > .55) & (g > .38) & (b < .42) & ((r - b) > .25) & ~cream
line = (th > cfg.get("line", 14)) & (lab[..., 2] > -5)
cut = np.zeros((H, W), bool)
for pl in CUTS:
    for (x0, y0), (x1, y1) in zip(pl, pl[1:]):
        rr, cc = _line(int(y0), int(x0), int(y1), int(x1)); cut[rr, cc] = True
barrier = ndi.binary_dilation(cream | gold | line | ndi.binary_dilation(cut), iterations=1)
patches, n = ndi.label(~barrier)
area = ndi.sum(np.ones_like(patches), patches, index=np.arange(n + 1))
mean = np.stack([ndi.mean(lab[..., c], patches, index=np.arange(n + 1)) for c in range(3)], 1)
ids = list(SEEDS)
owner = np.full(n + 1, -1)
for i, k in enumerate(ids):
    for (x, y) in SEEDS[k]:
        p = patches[y, x]
        if p == 0:
            win = patches[max(0, y - 8):y + 9, max(0, x - 8):x + 9]
            c = [q for q in np.unique(win) if q]
            if not c: print("seed on a border", k, x, y); continue
            p = max(c, key=lambda q: area[q])
        if owner[p] not in (-1, i): print("seed conflict", k, ids[owner[p]], x, y)
        owner[p] = i
ref = {}
for i in range(len(ids)):
    ps = np.where(owner == i)[0]
    if not len(ps): print("NO SEED", ids[i]); continue
    ref[i] = np.average(mean[ps], axis=0, weights=area[ps])
# adjacency across thin barriers
dist, (iy, ix) = ndi.distance_transform_edt(patches == 0, return_indices=True)
near = patches[iy, ix]
ok = dist <= GROW
adj = {}
for a, b_, m in ((near[:, :-1], near[:, 1:], ok[:, :-1] & ok[:, 1:]), (near[:-1], near[1:], ok[:-1] & ok[1:])):
    sel = m & (a != b_)
    for u, v in set(zip(a[sel].tolist(), b_[sel].tolist())):
        adj.setdefault(u, set()).add(v); adj.setdefault(v, set()).add(u)
def de(q, i):
    d = mean[q] - ref[i]
    return float(np.sqrt(cfg.get("lw", 1) * d[0] ** 2 + d[1] ** 2 + d[2] ** 2))
def tol(q):
    return DE + (cfg.get("small", 3) if area[q] < 120 else 0)
heap = []
def push(p):
    i = owner[p]
    for q in adj.get(p, ()):
        if owner[q] == -1 and q:
            d = de(q, i)
            if d < tol(q): heapq.heappush(heap, (d, int(q), int(i)))
for p in range(1, n + 1):
    if owner[p] >= 0: push(p)
while heap:
    d, q, i = heapq.heappop(heap)
    if owner[q] != -1: continue
    owner[q] = i; push(q)
lbl = np.where(patches > 0, owner[patches], -1)
if cfg.get("mode") == "pixel":
    # pixel mode: every pixel takes the nearest colour among the districts and the outside samples ("bg"),
    # on a smoothed copy (the street grid and the paper texture blur away); a district keeps the pieces that hold its seeds
    sm = np.stack([ndi.gaussian_filter(lab[..., c], cfg.get("sigma", 3)) for c in range(3)], -1)
    med = lambda x, y: np.median(sm[max(0, y - 3):y + 4, max(0, x - 3):x + 4].reshape(-1, 3), 0)
    refs, who = [], []
    for i, k in enumerate(ids):
        for (x, y) in SEEDS[k]: refs.append(med(x, y)); who.append(i)
    if "outline" not in cfg:
        for (x, y) in cfg.get("bg", []): refs.append(med(x, y)); who.append(-1)
    refs = np.array(refs); who = np.array(who); lw = cfg.get("lw", 1)
    best = np.full((H, W), 1e9); arg = np.full((H, W), -1)
    for j in range(len(refs)):
        d = lw * (sm[..., 0] - refs[j][0]) ** 2 + (sm[..., 1] - refs[j][1]) ** 2 + (sm[..., 2] - refs[j][2]) ** 2
        m = d < best; best[m] = d[m]; arg[m] = who[j]
    if "outline" in cfg:
        # the city's outer edge traced by hand: everything inside belongs to the nearest district colour, nothing outside
        from skimage.draw import polygon as _poly
        OUTL = np.zeros((H, W), bool)
        oy = [p[1] for p in cfg["outline"]]; ox = [p[0] for p in cfg["outline"]]
        rr, cc = _poly(oy, ox, (H, W)); OUTL[rr, cc] = True
        arg[~OUTL] = -1
    else:
        arg[np.sqrt(best) > cfg.get("far", 22)] = -1
    if cfg.get("lines", True): arg[cream | gold] = -1   # "lines": false for a poster whose street grid is as bright as its borders
    arg[ndi.binary_dilation(cut, iterations=cfg.get("cutw", 1))] = -1   # manual cuts also split two districts of one colour in pixel mode
    lbl = np.full((H, W), -1)
    for i, k in enumerate(ids):
        m = ndi.binary_opening(arg == i, iterations=cfg.get("open", 2))
        cc, nc = ndi.label(m)
        keep = {cc[y, x] for (x, y) in SEEDS[k] if cc[y, x]}
        lbl[np.isin(cc, list(keep)) & (lbl == -1)] = i
known = lbl >= 0
if cfg.get("frame"):
    # "frame": true — a highway or a river that runs off the picture is closed at the picture's edge, so it is filled like any other line inside the city
    kf = ndi.binary_closing(known, iterations=4); kf[0, :] = kf[-1, :] = True; kf[:, 0] = kf[:, -1] = True
    inside = ndi.binary_fill_holes(kf)
else:
    inside = OUTL if "outline" in cfg else ndi.binary_fill_holes(ndi.binary_closing(known, iterations=4))
_, (jy, jx) = ndi.distance_transform_edt(~known, return_indices=True)
full = np.where(inside, lbl[jy, jx], -1)
res = {}
for i, k in enumerate(ids):
    m = ndi.binary_fill_holes(ndi.binary_opening(full == i, iterations=1))
    cc, nc = ndi.label(m)
    if not nc: print("EMPTY", k); continue
    big = np.argmax(ndi.sum(m, cc, index=np.arange(1, nc + 1))) + 1
    one = cc == big
    mm = np.pad(one, 1)
    c = max(measure.find_contours(mm.astype(float), .5), key=len)
    poly = measure.approximate_polygon(c, tolerance=1.2)
    dt = ndi.distance_transform_edt(one)
    ly, lx = np.unravel_index(np.argmax(dt), dt.shape)
    res[k] = {"area": int(one.sum()), "x": int(lx), "y": int(ly), "pts": [[round(float(p[1] - 1), 1), round(float(p[0] - 1), 1)] for p in poly]}
    print(k, res[k]["area"], len(res[k]["pts"]), "label", lx, ly)
json.dump(res, open(OUT, "w"))
pal = np.random.RandomState(7).rand(len(ids) + 3, 3)
prev = rgb * .35 + np.where(full[..., None] >= 0, pal[np.clip(full, 0, None)], 0) * .65
Image.fromarray((np.clip(prev, 0, 1) * 255).astype(np.uint8)).save(OUT.replace(".json", "_preview.png"))
