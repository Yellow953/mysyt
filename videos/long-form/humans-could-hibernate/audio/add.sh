#!/bin/bash
# stdin: "row 20261121_145451_jobid" ; appends urls and downloads
cd "$(dirname "$0")"
while read n s; do echo "$n https://d8j0ntlcm91z4.cloudfront.net/user_3JhBD17Qpu6C9sMD36gZ3WpUgRB/hf_$s.mp3" >> urls.txt; done
bash dl_audio.sh
