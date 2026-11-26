#!/usr/bin/env python3
"""reads 'name jobid' lines from a file -> raw/name.png (probes cloudfront timestamps of the last 3 min UTC), PIL-verifies"""
import sys, time, os, urllib.request, concurrent.futures as cf
from PIL import Image
B = "https://d8j0ntlcm91z4.cloudfront.net/user_3JhBD17Qpu6C9sMD36gZ3WpUgRB/hf_%s_%s.png"
def head(a):
    ts, jid = a
    try:
        r = urllib.request.urlopen(urllib.request.Request(B % (ts, jid), method="HEAD"), timeout=8)
        return ts if r.status == 200 else None
    except Exception: return None
def probe1(job):
    name, jid = job; out = f"raw/{name}.png"
    now = int(time.time())
    tss = [time.strftime("%Y%m%d_%H%M%S", time.gmtime(now - b)) for b in range(0, 300)]
    with cf.ThreadPoolExecutor(24) as ex:
        hit = [t for t in ex.map(head, [(t, jid) for t in tss]) if t]
    if not hit: return name, "MISSING"
    d = urllib.request.urlopen(B % (hit[0], jid), timeout=40).read(); open(out, "wb").write(d)
    Image.open(out).load(); return name, "ok"
def probe(job):
    for k in range(4):
        r = probe1(job)
        if r[1] == "ok": return r
        time.sleep(5)
    return r
jobs = [l.split() for l in open(sys.argv[1]) if l.strip()]
with cf.ThreadPoolExecutor(2) as ex:
    for r in ex.map(probe, jobs): print(*r)
