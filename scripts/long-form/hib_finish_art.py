#!/usr/bin/env python3
"""Hibernate art finishing: recolor stray yellow (images WITHOUT the mascot only), copy to remotion/public/hib, write hibMeta.json."""
import colorsys, glob, json, os, shutil, subprocess, sys
import numpy as np
from PIL import Image
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/humans-could-hibernate/images/"
PUB = P + "remotion/public/hib/"
os.makedirs(PUB, exist_ok=True); os.makedirs(V + "final", exist_ok=True)
NOMASC = {"i03", "i04", "i10", "i16", "i19", "i24", "i26", "i47", "bgBedroom", "bgBedroomSp", "bgLot", "bgLotSp", "bgOffice", "bgForest"}
def recolor(im):
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255
    mx, mn = a.max(2), a.min(2); d = mx - mn + 1e-6
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    s = d / (mx + 1e-6)
    m = (h > 40) & (h < 72) & (s > 0.4) & (mx > 0.55)
    # shift hue to orange (24 deg): rebuild from hsv
    out = a.copy()
    idx = np.argwhere(m)
    for y, x in idx:
        rr, gg, bb = colorsys.hsv_to_rgb(24 / 360, min(1, s[y, x] * 1.05), mx[y, x] * 0.95)
        out[y, x] = (rr, gg, bb)
    return Image.fromarray((out * 255).astype(np.uint8)), int(m.sum())
for f in sorted(glob.glob(V + "raw/*.png")):
    n = os.path.basename(f)[:-4]
    if n.startswith("sheet") or n in ("dl",): continue
    im = Image.open(f); im.load()
    if n in NOMASC:
        im, c = recolor(im); print(n, "yellow px recolored", c)
    if n.startswith("bg"): im.convert("RGB").save(PUB + n + ".png")
    else: im.convert("RGB").save(V + "final/img_" + n + ".png"); im.convert("RGB").save(PUB + "img_" + n + ".png")
for f in glob.glob(V + "sprites/*.png"): shutil.copy(f, PUB)
subprocess.run([P + ".venv/bin/python", P + "scripts/short-form/sprite_meta.py", V + "sprites", P + "remotion/src/hibMeta.json"], check=True)
print("done")
