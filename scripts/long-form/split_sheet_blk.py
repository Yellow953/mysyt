#!/usr/bin/env python3
"""Cut a TRANSPARENT sprite sheet (gpt_image_2_6 returned alpha cut-outs, no magenta) into separate sprites.
Usage: split_sheet_blk.py sheet.png outdir name1 name2 ...   (names in reading order: 2 rows x 4 cols)
Labels alpha blobs after a wide dilation (so shiver marks / small parts stay with their sprite), keeps the N biggest."""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, out, names = sys.argv[1], sys.argv[2], sys.argv[3:]
im = Image.open(src).convert("RGBA"); arr = np.asarray(im).copy()
a = arr[..., 3] > 20
lab, n = ndi.label(ndi.binary_dilation(a, iterations=22))
sizes = ndi.sum(a, lab, range(1, n + 1))
big = [i + 1 for i in np.argsort(-sizes)[:len(names)]]
cents = {b: ndi.center_of_mass(a, lab, b) for b in big}
order = sorted(big, key=lambda b: (round(cents[b][0] / (a.shape[0] / 2.2)), cents[b][1]))
for b, nm in zip(order, names):
    m = (lab == b) & a
    ys, xs = np.where(m)
    y0, y1, x0, x1 = max(0, ys.min() - 4), ys.max() + 5, max(0, xs.min() - 4), xs.max() + 5
    crop = arr[y0:y1, x0:x1].copy()
    crop[~m[y0:y1, x0:x1]] = 0
    Image.fromarray(crop).save(os.path.join(out, nm + ".png")); print(nm, crop.shape[1], crop.shape[0])
