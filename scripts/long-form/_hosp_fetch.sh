#!/bin/bash
# usage: _hosp_fetch.sh  (reads stdin lines "name url") downloads into images/raw via dl.sh
D=/Users/yellow/Projects/MrYellowScarf/videos/long-form/pov-zombie-hospital/images/raw
while read n u; do "$D/dl.sh" "$n" "$u" & done
wait
