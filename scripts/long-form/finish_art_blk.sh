#!/bin/bash
# Run AFTER images/fetch_all.sh logged ALLDONE (all 29 raw images verified). Splits sheetC, cleans stray yellow in bgs/illustrations,
# checks luma >= 90, measures sprites, copies everything to remotion/public/blk. Then QC: cd remotion; node blk_stills.mjs <outdir> <frames at 30fps>.
set -e
R=/Users/yellow/Projects/MrYellowScarf; V=$R/videos/long-form/winter-blackout-72-hours/images; PY=$R/.venv/bin/python
cd $R
$PY scripts/long-form/split_sheet_blk.py $V/raw/sheetC.png $V/sprites flash phone fridge oven grill gen det jugs
mkdir -p $V/final
for f in $V/raw/bg*.png $V/raw/i[0-9]*.png; do n=$(basename $f); $PY scripts/long-form/clean_yellow_blk.py $f $V/final/$n; done
$PY - <<PYEOF
from PIL import Image; import numpy as np, glob
for f in sorted(glob.glob("$V/final/*.png")):
    im=Image.open(f); im.load(); l=np.asarray(im.convert("L")).mean(); print(f.split("/")[-1], im.size, round(l), "LOW!" if l<90 else "")
PYEOF
$PY scripts/short-form/sprite_meta.py $V/sprites remotion/src/blkMeta.json
mkdir -p remotion/public/blk
cp $V/sprites/*.png remotion/public/blk/
for f in $V/final/bg*.png; do cp $f remotion/public/blk/$(basename $f); done
for f in $V/final/i[0-9]*.png; do cp $f remotion/public/blk/img_$(basename $f); done
echo "art ready"
