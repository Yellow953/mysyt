#!/bin/bash
# stdin: "row url" -> clips/NN.mp3
cd "$(dirname "$0")"
while read n u; do f=$(printf '%02d' $n); curl -s --max-time 60 --retry 2 -o clips/$f.mp3 "$u"; ls -l clips/$f.mp3 | awk '{print $5, $9}'; done
