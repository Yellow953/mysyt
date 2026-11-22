#!/bin/bash
cd "$(dirname "$0")"
B=https://d8j0ntlcm91z4.cloudfront.net/user_3JhBD17Qpu6C9sMD36gZ3WpUgRB
while read n f; do
  for i in 1 2 3 4; do
    rm -f $n.png; curl -s --max-time 240 -o $n.png $B/$f.png
    /Users/yellow/Projects/MrYellowScarf/.venv/bin/python -c "from PIL import Image;im=Image.open('$n.png');im.load();print('$n OK',im.size)" 2>/dev/null && break
  done
done <<'EOT'
bor1 hf_20261122_173757_255c5a5c-de38-4dfa-8868-b7717385fe76
bor2 hf_20261122_173759_256a4983-e3c9-4658-b19b-9884a8294481
bor3 hf_20261122_173757_0af58f6a-8066-4149-93a3-5022c6e2446c
map hf_20261122_173757_c947b295-0cfd-43f8-a35c-e8b6ce2d565e
EOT
echo DONE
