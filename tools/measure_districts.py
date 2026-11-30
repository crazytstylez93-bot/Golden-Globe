# Measure the 24 district outlines on the owner's painted LA map (watershed from seeds).
import json, sys
import numpy as np
from PIL import Image
from skimage import filters, segmentation, measure, color, morphology

SRC = sys.argv[1]; OUT = sys.argv[2]
im = np.asarray(Image.open(SRC).convert("RGB")).astype(float) / 255.0
H, W, _ = im.shape
r, g, b = im[..., 0], im[..., 1], im[..., 2]
# cream borders and cream label text: bright, warm, low saturation
cream = (r > .78) & (g > .70) & (b > .50) & ((r - b) < .42)
# gold highways: bright red/green, low blue — passable
gold = (r > .62) & (g > .42) & (b < .38) & ((r - b) > .35) & ~cream
lab = color.rgb2lab(im)
grad = filters.sobel(lab[..., 0] / 100.0) + .5 * filters.sobel(lab[..., 1] / 60.0) + .5 * filters.sobel(lab[..., 2] / 60.0)
elev = np.clip(grad, 0, 1) * .4
elev[gold] = .05
elev[morphology.binary_dilation(cream, morphology.disk(1))] = 1.0

SEEDS = {
 "sfv": [(250, 300), (180, 420), (330, 230), (460, 220), (470, 290), (465, 445), (410, 180)], "sunv": [(600, 280), (520, 370), (640, 420), (600, 400)], "burb": [(840, 320), (880, 380), (800, 470), (780, 430)],
 "glen": [(950, 470), (900, 430)], "wla": [(250, 520), (320, 590)], "holly": [(620, 480), (690, 545)],
 "bev": [(520, 580), (530, 650)], "dtla": [(860, 590), (900, 660), (915, 555)], "ktown": [(700, 625), (720, 670)],
 "smon": [(220, 670), (150, 690)], "culver": [(390, 715), (380, 790)], "midc": [(720, 760), (650, 760)],
 "ela": [(960, 760), (1040, 790)], "venice": [(340, 805), (320, 850)], "sla": [(640, 840), (600, 950)],
 "marina": [(390, 890), (400, 945)], "ingle": [(500, 975), (430, 980)], "lax": [(520, 1070), (540, 1100), (400, 1050), (380, 1090), (520, 1020)],
 "watts": [(830, 1010), (850, 1070), (690, 1040), (650, 1000), (740, 990)], "elseg": [(460, 1180), (520, 1230)], "hawth": [(620, 1110), (610, 1150), (600, 1220), (595, 1245), (590, 1180)],
 "gard": [(700, 1230), (720, 1170), (680, 1270)], "compton": [(840, 1160), (870, 1120)], "carson": [(800, 1265), (760, 1310)]
}
BG = [(40, 700), (60, 1000), (100, 1100), (1100, 1000), (1080, 1300), (950, 1380), (500, 60), (150, 200), (1090, 150), (30, 300), (300, 1380), (1100, 560), (350, 1300), (500, 1375), (650, 1390), (420, 1340), (560, 1385), (760, 1390), (900, 1330)]
markers = np.zeros((H, W), int)
ids = list(SEEDS)
for i, k in enumerate(ids):
    for (x, y) in SEEDS[k]:
        markers[max(0, y - 3):y + 4, max(0, x - 3):x + 4] = i + 1
for (x, y) in BG:
    markers[max(0, y - 6):y + 7, max(0, x - 6):x + 7] = len(ids) + 1
lbl = segmentation.watershed(elev, markers)
res = {}
for i, k in enumerate(ids):
    m = lbl == (i + 1)
    m = morphology.closing(m, morphology.disk(3)).astype(bool)
    cc = measure.label(m)
    if cc.max() == 0:
        print("EMPTY", k); continue
    big = max(measure.regionprops(cc), key=lambda p: p.area)
    mm = cc == big.label
    mm = np.pad(mm, 1)
    cs = measure.find_contours(mm.astype(float), .5)
    c = max(cs, key=len)
    poly = measure.approximate_polygon(c, tolerance=1.6)
    pts = [[round(float(p[1] - 1), 1), round(float(p[0] - 1), 1)] for p in poly]
    res[k] = {"area": int(big.area), "pts": pts}
    print(k, big.area, len(pts))
json.dump(res, open(OUT, "w"))
# preview: colour each region
pal = np.random.RandomState(3).rand(len(ids) + 2, 3)
prev = (im * .45 + pal[lbl] * .55)
Image.fromarray((prev * 255).astype(np.uint8)).save(OUT.replace(".json", "_preview.png"))
