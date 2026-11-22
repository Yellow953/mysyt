#!/bin/bash
# stdin "name ts_jobid": sequential, verified, retried
cd "$(dirname "$0")"
PY=/Users/yellow/Projects/MrYellowScarf/.venv/bin/python
while read n s; do
  for t in 1 2 3; do
    curl -s --max-time 40 --retry 2 -o "$n.png" "https://d8j0ntlcm91z4.cloudfront.net/user_3JhBD17Qpu6C9sMD36gZ3WpUgRB/hf_$s.png"
    $PY -c "from PIL import Image;im=Image.open('$n.png');im.load()" 2>/dev/null && { echo ok $n; break; } || echo retry $n
  done
done
