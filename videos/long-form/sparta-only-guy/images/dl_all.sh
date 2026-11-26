#!/bin/bash
# loops over urls_img.txt until every raw/<name>.png loads (PIL). curl resume, 2 parallel. Safe to re-run.
cd "$(dirname "$0")"
ok () { python3 -c "from PIL import Image;Image.open('raw/$1.png').load()" 2>/dev/null; }
for round in $(seq 1 60); do
  pend=0
  while read n u; do
    ok $n && continue
    pend=$((pend+1))
    ( curl -s -C - --max-time 100 -o raw/$n.png "$u" ) &
    [ $((pend % 3)) -eq 0 ] && wait
  done < urls_img.txt
  wait
  [ $pend -eq 0 ] && { echo ALLDONE; exit 0; }
done
echo GAVEUP
