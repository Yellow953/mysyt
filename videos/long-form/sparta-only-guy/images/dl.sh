#!/bin/bash
# usage: dl.sh name url  -> raw/name.png ; retries with resume until PIL loads
cd "$(dirname "$0")"
n=$1; u=$2
for i in 1 2 3 4 5 6; do
  curl -s -C - --max-time 45 -o raw/$n.png "$u"
  python3 -c "from PIL import Image;Image.open('raw/$n.png').load()" 2>/dev/null && { echo "$n ok"; exit 0; }
done
echo "$n FAIL"
