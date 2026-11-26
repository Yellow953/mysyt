#!/bin/bash
cd "$(dirname "$0")"
while true; do
  ./fetch.sh >> fetch3.log 2>&1
  miss=$(cd raw; while read n u; do /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;Image.open('$n.png').load()" 2>/dev/null || echo $n; done < <(sort -u ../urls.txt) | wc -l)
  [ "$miss" = 0 ] && { echo ALLDONE >> fetch3.log; break; }
  sleep 20
done
