#!/bin/bash
# sequential resumable fetch (network is shared with parallel builds): curl -C - until PIL verifies
cd "$(dirname "$0")/raw"
PY=/Users/yellow/Projects/MrYellowScarf/.venv/bin/python
sort -u ../urls.txt | while read n u; do
  ok () { $PY -c "from PIL import Image;Image.open('$n.png').load()" 2>/dev/null; }
  ok && continue
  for t in 1 2 3 4 5 6; do
    curl -s -C - --max-time 60 --retry 3 -o "$n.png" "$u"; ok && { echo ok $n; break; }
    # resume can append to a bad file: restart after 3 tries
    [ $t = 3 ] && rm -f "$n.png"
  done
  ok || echo FAIL $n
done
echo FINISHED
