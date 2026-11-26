#!/bin/bash
cd "$(dirname "$0")"
for i in 1 2 3 4 5 6; do ./fetch.sh; n=$(wc -l < urls.txt); h=$(ls raw/*.png 2>/dev/null | wc -l); [ "$h" -ge "$n" ] && break; done
echo done
