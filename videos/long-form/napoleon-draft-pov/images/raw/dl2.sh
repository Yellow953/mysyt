#!/bin/bash
# resumable download: dl2.sh name stem ; retries until the PNG decodes
cd "$(dirname "$0")"
B=https://d8j0ntlcm91z4.cloudfront.net/user_3JhBD17Qpu6C9sMD36gZ3WpUgRB
n=$1; f=$2; rm -f $n.png
for i in 1 2 3 4 5 6 7 8; do
  curl -s -C - --max-time 90 -o $n.png $B/$f.png
  /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;im=Image.open('$n.png');im.load();print('$n OK',im.size)" 2>/dev/null && exit 0
done
echo "FAIL $n"
