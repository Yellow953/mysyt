#!/bin/bash
# 3 concurrent, resumable, max-time 60, retry 3, PIL-verified. urls.txt "name url" -> raw/name.png
cd "$(dirname "$0")"
PY=/Users/yellow/Projects/MrYellowScarf/.venv/bin/python
dl() { n=$1; u=$2
  $PY -c "from PIL import Image;Image.open('raw/$n.png').load()" 2>/dev/null && return
  for t in $(seq 1 40); do
    curl -s -C - --max-time 60 --retry 3 -o raw/$n.part "$u"
    $PY -c "from PIL import Image;Image.open('raw/$n.part').load()" 2>/dev/null && { mv raw/$n.part raw/$n.png; echo ok $n; return; }
  done; echo FAIL $n; }
export -f dl; export PY
cat urls.txt | xargs -P 3 -L 1 bash -c 'dl $0 $1'
