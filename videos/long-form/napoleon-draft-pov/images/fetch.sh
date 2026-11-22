#!/bin/bash
# stdin "name hf_file_stem" -> raw/name.png, sequential
B=https://d8j0ntlcm91z4.cloudfront.net/user_3JhBD17Qpu6C9sMD36gZ3WpUgRB
cd "$(dirname "$0")/raw"
while read n f; do bash ./dl.sh $n $B/$f.png; done
