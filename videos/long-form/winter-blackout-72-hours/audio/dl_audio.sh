#!/bin/bash
cd "$(dirname "$0")"; mkdir -p clips
while read n u; do f=$(printf "clips/%02d.mp3" $n); [ -s "$f" ] || curl -s --max-time 40 --retry 2 -o "$f" "$u"; done < urls.txt
ls clips | wc -l
