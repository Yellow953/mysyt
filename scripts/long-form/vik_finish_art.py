#!/usr/bin/env python3
"""After images/dl_chunks.py has filled videos/long-form/viking-shieldmaiden-only-guy/images/raw/*.png:
split the 3 magenta sheets -> sprites, run sprite_meta -> remotion/src/vikMeta.json, clean stray yellow on backgrounds/illustrations,
check mean luma >= 90 and PIL load, copy everything to remotion/public/spa (img_<id>.png for illustrations).
Run: .venv/bin/python scripts/long-form/spa_finish_art.py"""
import os, subprocess, shutil, glob, sys
import numpy as np
from PIL import Image
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/viking-shieldmaiden-only-guy/images/"
PUB = P + "remotion/public/vik/"
PY = P + ".venv/bin/python"
os.makedirs(V + "sprites", exist_ok=True); os.makedirs(V + "final", exist_ok=True); os.makedirs(PUB, exist_ok=True)
SH = {"sheetA": "m_stand m_walk m_point m_scared m_deadpan m_run m_cook m_fall",
      "sheetB": "l_stand l_point h_shy h_offer w_axe w_laugh w_barrel w_cheer",
      "sheetC": "c_stand c_laugh r_tired r_eat cauldron barrel bowl ladle"}
for sh, names in SH.items():
    subprocess.run([PY, P + "scripts/long-form/split_sheet_vik.py", V + f"raw/{sh}.png", V + "sprites"] + names.split(), check=True, cwd=P)
subprocess.run([PY, P + "scripts/short-form/sprite_meta.py", V + "sprites", P + "remotion/src/vikMeta.json"], check=True, cwd=P)
for f in glob.glob(V + "sprites/*.png"): shutil.copy(f, PUB)
bad = 0
for f in sorted(glob.glob(V + "raw/bg*.png") + glob.glob(V + "raw/i[0-9]*.png")):
    n = os.path.basename(f)[:-4]
    out = V + f"final/{n}.png"
    subprocess.run([PY, P + "scripts/long-form/clean_yellow_vik.py", f, out], check=True, capture_output=True)
    im = Image.open(out).convert("RGB"); im.load()
    luma = float(np.asarray(im.convert("L")).mean())
    flag = "" if luma >= 90 else "  <-- TOO DARK, regenerate"
    bad += bool(flag)
    print(n, im.size, f"luma {luma:.0f}{flag}")
    shutil.copy(out, PUB + (n + ".png" if n.startswith("bg") else f"img_{n}.png"))
print("too dark:", bad)
