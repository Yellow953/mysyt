#!/usr/bin/env python3
"""reads jobs.txt 'row jobid' (stdin or file), finds the cloudfront mp3 by probing timestamps of the last 6 minutes (UTC), saves clips/NN.mp3"""
import sys, time, os, urllib.request, concurrent.futures as cf
B = "https://d8j0ntlcm91z4.cloudfront.net/user_3JhBD17Qpu6C9sMD36gZ3WpUgRB/hf_%s_%s.mp3"
def probe(job):
    for k in range(6):
        r = probe1(job)
        if r[1] != "MISSING": return r
        time.sleep(6)
    return r
def probe1(job):
    row, jid = job
    out = f"clips/{int(row):02d}.mp3"
    if os.path.exists(out) and os.path.getsize(out) > 1000: return row, "have"
    now = int(time.time())
    for back in range(0, 120):
        ts = time.strftime("%Y%m%d_%H%M%S", time.gmtime(now - back))
        try:
            r = urllib.request.urlopen(urllib.request.Request(B % (ts, jid), method="HEAD"), timeout=8)
            if r.status == 200:
                d = urllib.request.urlopen(B % (ts, jid), timeout=40).read(); open(out, "wb").write(d); return row, "ok"
        except Exception: pass
    return row, "MISSING"
jobs = [l.split() for l in open(sys.argv[1]) if l.strip()]
with cf.ThreadPoolExecutor(6) as ex:
    for r in ex.map(probe, jobs): print(*r)
