#!/bin/bash
# reads urls.txt "name url" -> raw/name.png one stream at a time, skips verified existing
cd "$(dirname "$0")/raw"
while read n u; do
  if [ -s "$n.png" ] && /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;Image.open('$n.png').load()" 2>/dev/null; then continue; fi
  ./dl.sh "$n" "$u"
done < ../urls.txt
