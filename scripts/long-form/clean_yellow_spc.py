#!/usr/bin/env python3
"""Recolor stray yellow (not the scarf) to orange. Scarf = largest yellow blob + blobs within 120 px of it.
Usage: clean_yellow_spc.py in.png out.png [x0,y0,x1,y1 fractions: ONLY recolor inside these boxes, ";"-separated]  | prints number of recolored px"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
import colorsys
im = Image.open(sys.argv[1]).convert("RGB"); a = np.asarray(im).astype(np.float32) / 255
mx = a.max(2); mn = a.min(2); d = mx - mn + 1e-6
r, g, b = a[..., 0], a[..., 1], a[..., 2]
h = np.zeros_like(mx)
h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
sat = d / (mx + 1e-6)
Y = (h > 44) & (h < 70) & (sat > 0.45) & (mx > 0.65)
lab, n = ndi.label(ndi.binary_dilation(Y, iterations=2))
if n == 0: print(0); im.save(sys.argv[2]); sys.exit()
sz = ndi.sum(Y, lab, range(1, n + 1)); big = int(np.argmax(sz)) + 1
near = ndi.binary_dilation(lab == big, iterations=120)
keep = np.isin(lab, [i for i in range(1, n + 1) if (near & (lab == i)).any()])
Rm = Y & ~keep
if len(sys.argv) > 3:
    box = np.zeros_like(Y)
    for bx in sys.argv[3].split(';'):
        x0, y0, x1, y1 = [float(v) for v in bx.split(',')]; H, W = Y.shape
        box[int(y0*H):int(y1*H), int(x0*W):int(x1*W)] = True
    Rm = Y & box
out = a.copy()
# shift hue to ~28 deg orange, same sat/val
hh = 28 / 360.0
for c_ in [0]:
    ys, xs = np.where(Rm)
    for y, x in zip(ys, xs):
        rr, gg, bb = colorsys.hsv_to_rgb(hh, min(1, sat[y, x] * 1.05), mx[y, x]); out[y, x] = (rr, gg, bb)
Image.fromarray((out * 255).astype(np.uint8)).save(sys.argv[2]); print(int(Rm.sum()))
