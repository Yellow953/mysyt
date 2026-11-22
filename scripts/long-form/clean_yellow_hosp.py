#!/usr/bin/env python3
"""Recolor stray yellow (not the scarf) to orange-red. usage: clean_yellow_hosp.py in.png out.png
Scarf = largest yellow component (+ components touching its dilated bbox). Hue 40-64, sat>.5, val>.55 outside it -> hue 18."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, dst = sys.argv[1:3]
im = Image.open(src).convert('RGB'); hsv = np.asarray(im.convert('HSV')).astype(float)
h = hsv[...,0]*360/255; s = hsv[...,1]/255; v = hsv[...,2]/255
m = (h>40)&(h<64)&(s>0.5)&(v>0.55)
lab, k = ndi.label(ndi.binary_dilation(m, iterations=5))
if k == 0: im.save(dst); print(dst, "no yellow"); sys.exit()
sizes = ndi.sum(m, lab, range(1, k+1)); big = int(np.argmax(sizes))+1
ys, xs = np.where(lab == big); H, W = m.shape
x0, x1, y0, y1 = max(0,xs.min()-40), min(W,xs.max()+40), max(0,ys.min()-40), min(H,ys.max()+40)
keep = np.zeros_like(m)
for i in range(1, k+1):
    yy, xx = np.where(lab == i)
    if i == big or (xx.min()>=x0 and xx.max()<=x1 and yy.min()>=y0 and yy.max()<=y1): keep |= (lab == i)
bad = m & ~keep
bad = ndi.binary_dilation(bad, iterations=2) & (h>34)&(h<70)&(s>0.35)
hsv2 = hsv.copy(); hsv2[...,0][bad] = 18*255/360; hsv2[...,1][bad] = np.minimum(255, hsv2[...,1][bad]*1.1)
out = Image.fromarray(hsv2.astype('uint8'), 'HSV').convert('RGB')
out.save(dst); print(dst, "recolored px", int(bad.sum()), "scarf bbox", (x0,y0,x1,y1))
