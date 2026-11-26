#!/bin/bash
# reads urls.txt "name url" -> raw/name.png, skips verified existing
cd "$(dirname "$0")/raw"
while read n u; do
  if [ -s "$n.png" ] && /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;Image.open('$n.png').load()" 2>/dev/null; then continue; fi
  curl -s --max-time 40 --retry 2 -o "$n.png" "$u"
  /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;Image.open('$n.png').load()" 2>/dev/null || { echo "BAD $n"; rm -f "$n.png"; }
done < ../urls.txt
