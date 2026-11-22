#!/usr/bin/env python3
"""Sprites -> remotion/src/napMeta.json + remotion/public/nap/*.png ; also copies backgrounds/finals present.
Usage: .venv/bin/python scripts/long-form/nap_meta.py"""
import json, glob, os, shutil
import numpy as np
from PIL import Image
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/napoleon-draft-pov/images/"
D = P + "remotion/public/nap/"; os.makedirs(D, exist_ok=True)
meta = {}
for f in sorted(glob.glob(V + "sprites/*.png")):
    nm = os.path.basename(f)[:-4]
    im = Image.open(f).convert("RGBA"); a = np.asarray(im)[..., 3] > 20
    h, w = a.shape
    band = a[int(h * 0.93):]; xs = np.where(band.any(0))[0]
    fx = float(xs.mean()) if len(xs) else w / 2
    meta[nm] = {"w": w, "h": h, "feet": [fx, float(h)], "head": [w / 2, h * 0.2, h * 0.2], "hand": [w * 0.8, h * 0.5]}
    shutil.copy(f, D + nm + ".png")
json.dump(meta, open(P + "remotion/src/napMeta.json", "w"), indent=1)
for f in glob.glob(V + "raw/bg*.png"): shutil.copy(f, D + os.path.basename(f))
for f in glob.glob(V + "final/i*.png"): shutil.copy(f, D + "img_" + os.path.basename(f))
print(len(meta), "sprites")
