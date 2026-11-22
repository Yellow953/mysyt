#!/bin/bash
# usage: dl.sh name url  (one at a time, verify with PIL)
cd "$(dirname "$0")"; for i in 1 2 3; do curl -s --max-time 30 -o "$1.png" "$2"; python3 -c "from PIL import Image;im=Image.open('$1.png');im.load();print('$1',im.size)" 2>/dev/null && exit 0; done; echo "BAD $1"
