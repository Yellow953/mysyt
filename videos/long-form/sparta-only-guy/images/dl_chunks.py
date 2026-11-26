#!/usr/bin/env python3
"""Robust downloader for a congested network: urls_img.txt 'name url' -> raw/name.png.
Splits each file into 128 KB ranges fetched by many threads (own retry per range), verifies with PIL. Safe to re-run."""
import sys, os, urllib.request, threading, time, concurrent.futures as cf
from PIL import Image
CH = 64 * 1024
def valid(p):
    try: Image.open(p).load(); return True
    except Exception: return False
def fetch_range(args):
    u, a, b, name = args
    pf = f"parts/{name}_{a}"
    if os.path.exists(pf) and os.path.getsize(pf) == b - a + 1: return a, open(pf, "rb").read()
    for t in range(400):
        try:
            rq = urllib.request.Request(u, headers={"Range": f"bytes={a}-{b}"})
            d = urllib.request.urlopen(rq, timeout=60).read()
            if len(d) == b - a + 1: open(pf, "wb").write(d); return a, d
        except Exception: time.sleep(1)
    return a, None
def get(name, u):
    out = f"raw/{name}.png"
    if os.path.exists(out) and valid(out): return name, "have"
    try: size = int(urllib.request.urlopen(urllib.request.Request(u, method="HEAD"), timeout=20).headers["Content-Length"])
    except Exception as e: return name, "head-fail"
    rngs = [(u, a, min(a + CH, size) - 1, name) for a in range(0, size, CH)]
    buf = {}
    with cf.ThreadPoolExecutor(16) as ex:
        for a, d in ex.map(fetch_range, rngs):
            if d is None: return name, "chunk-fail"
            buf[a] = d
    open(out, "wb").write(b"".join(buf[a] for a in sorted(buf)))
    return name, "ok" if valid(out) else "invalid"
if __name__ == "__main__":
    only = set(sys.argv[1:])
    jobs = [l.split() for l in open("urls_img.txt") if l.strip() and (not only or l.split()[0] in only)]
    for n, u in jobs:
        print(*get(n, u), flush=True)
