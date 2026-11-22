#!/usr/bin/env python3
"""Fall: soften stray yellow WITHOUT touching the scarf. usage: clean_yellow_fall.py in.png out.png [--hard]
Scarf pixels are saturated+bright (s>.85, v>.9); every other yellow-ish pixel (hue 36-68, s>.35) goes to orange (hue 18).
--hard also recolors big bright-yellow floor regions in the bottom 28% of the image (the scarf is never down there)."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, dst = sys.argv[1:3]; hard = '--hard' in sys.argv
im = Image.open(src).convert('RGB'); hsv = np.asarray(im.convert('HSV')).astype(float)
h = hsv[..., 0]*360/255; s = hsv[..., 1]/255; v = hsv[..., 2]/255
y = (h > 36) & (h < 61) & (s > 0.35)
hi = y & (s > 0.85) & (v > 0.9)
bad = y & ~hi
if hard:
    H = y.shape[0]; low = np.zeros_like(y); low[int(H*0.72):] = True
    bad |= hi & low
bad = ndi.binary_dilation(bad, iterations=1) & y
hsv[..., 0][bad] = 18*255/360
Image.fromarray(hsv.astype('uint8'), 'HSV').convert('RGB').save(dst); print(dst, int(bad.sum()))
