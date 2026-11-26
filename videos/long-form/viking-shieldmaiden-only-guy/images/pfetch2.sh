#!/bin/bash
# parallel resumable download: urls2.txt "name url" -> raw/name.png (partials kept as raw/name.part)
cd "$(dirname "$0")"
dl() { n=$1; u=$2; [ -s raw/$n.png ] && /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;Image.open('raw/$n.png').load()" 2>/dev/null && return
  for t in 1 2 3 4 5 6; do curl -s -C - --max-time 600 -o raw/$n.part "$u"; /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;Image.open('raw/$n.part').load()" 2>/dev/null && { mv raw/$n.part raw/$n.png; echo ok $n; return; }; done; echo FAIL $n; }
export -f dl
cat urls2.txt | xargs -P 8 -L 1 bash -c 'dl $0 $1'
