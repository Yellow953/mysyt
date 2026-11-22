#!/usr/bin/env python3
"""usage: nap_contact.py out.png img1 img2 ... -> labelled contact sheet (4 cols) + mean luma printout"""
import sys, os
import numpy as np
from PIL import Image, ImageDraw
out, files = sys.argv[1], sys.argv[2:]
cols = 4; w, h = 480, 270
rows = (len(files) + cols - 1) // cols
sh = Image.new("RGB", (cols * w, rows * h), "white")
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB")
    l = np.asarray(im.convert("L")).mean()
    t = im.resize((w, h)); d = ImageDraw.Draw(t)
    d.rectangle([0, 0, 230, 18], fill="black"); d.text((3, 3), f"{os.path.basename(f)} L{l:.0f}", fill="white")
    sh.paste(t, ((i % cols) * w, (i // cols) * h)); print(os.path.basename(f), round(l))
sh.save(out)
