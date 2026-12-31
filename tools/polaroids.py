#!/usr/bin/env python3
"""Cuts the storyboard sheets (3 x 2 scenes) into square polaroid pictures.
python3 tools/polaroids.py <folder with sheet_01.png ...> <docs/briefs/polaroids.json> <out folder>"""
import json, sys, glob, os
from PIL import Image

src, deck, out = sys.argv[1:4]
D = json.load(open(deck, encoding='utf8'))
os.makedirs(out, exist_ok=True)
n = 0
for i in range(0, len(D), 6):
    f = [x for x in glob.glob(os.path.join(src, f'sheet_{i // 6 + 1:02d}.*')) if x.lower().endswith(('.png', '.jpg', '.jpeg', '.webp'))]
    if not f:
        print('missing sheet', i // 6 + 1)
        continue
    im = Image.open(f[0]).convert('RGB')
    w, h = im.size[0] / 3, im.size[1] / 2
    for k, d in enumerate(D[i:i + 6]):
        x, y, m = (k % 3) * w, (k // 3) * h, .025 * min(w, h)
        s = min(w, h) - 2 * m
        cx, cy = x + w / 2, y + h / 2
        p = im.crop((round(cx - s / 2), round(cy - s / 2), round(cx + s / 2), round(cy + s / 2))).resize((512, 512), Image.LANCZOS)
        p.save(os.path.join(out, d['id'] + '.webp'), quality=84)
        n += 1
print(n, 'polaroids')
