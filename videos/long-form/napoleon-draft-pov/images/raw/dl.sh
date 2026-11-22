#!/bin/bash
# usage: dl.sh name url  -> raw/name.png (verified)
cd "$(dirname "$0")"
curl -s --max-time 60 --retry 2 -o "$1.png" "$2" && /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "
from PIL import Image;im=Image.open('$1.png');im.load();print('$1',im.size)" || echo "FAIL $1"
