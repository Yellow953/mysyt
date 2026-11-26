#!/usr/bin/env python3
"""Mix voice + ONE looped library track (library track, ducked ~0.2 under voice) + SFX for winter blackout, loudnorm -14 LUFS.
Usage: .venv/bin/python scripts/long-form/mix_blk.py -> videos/long-form/winter-blackout-72-hours/audio/mix.wav"""
import json, re, subprocess, io
import numpy as np, soundfile as sf
SR = 44100
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/winter-blackout-72-hours/"
tl = json.load(open(P + "remotion/src/blkTimeline.json")); S = tl["segs"]; N = len(S); TOTAL = tl["total"]
norm = lambda s: re.sub(r"[^a-z0-9'%~]", "", s.lower())
def wd(r, key, occ=0):
    c = 0
    for w in S[r - 1]["words"]:
        if norm(w["text"]).startswith(norm(key)):
            if c == occ: return w["start"]
            c += 1
    raise KeyError((r, key))
S0 = lambda r: S[r - 1]["start"]; S1 = lambda r: S[r - 1]["end"]
BND = lambda i: 0 if i <= 0 else TOTAL if i >= N else (S[i - 1]["end"] + S[i]["start"]) / 2
ev = []
import sys
sys.path.insert(0, P + "scripts/long-form")
ILL = {1,2,4,9,13,15,17,21,23,25,28,29,33,34,36,38,39,42,43,47,49,50,52,56,57,58,60,64,65}
def a(t, n, v=0.6): ev.append((t, n, v))
def W(r, k, o=0):
    try: return wd(r, k, o)
    except KeyError: print("missing word", r, k); return S0(r) + 0.5
for r in range(1, N):
    if (r in ILL) != ((r + 1) in ILL) or (r in ILL and r + 1 in ILL): a(BND(r) - 0.1, "whoosh", 0.16)
for r, k, n, v in [(1,"electricity","sting",.4),(2,"burying","rumble",.3),(3,"problem","ping",.3),(4,"countdown","tick",.4),(4,"dying","wah",.3),(5,"kill","sting",.45),(6,"72","ding",.35),(8,"Seventy-eight","ping",.3),(10,"Silence","thud",.35),(11,"humming","hum",.3),(12,"low-power","ping",.25),(14,"hasn't","sting",.3),(16,"smarter","chime",.3),(17,"towels","rustle",.35),(18,"layers","rustle",.3),(20,"countdown","tick",.4),(21,"open","clunk",.35),(22,"Stop","thud",.5),(23,"48","ding",.3),(26,"throw","rustle",.3),(27,"freezing","rumble",.25),(29,"freeze,","crackle",.35),(29,"crack","knock",.4),(30,"bursts","pop",.4),(32,"oven","sting",.3),(34,"grill","clunk",.3),(35,"Absolutely","thud",.5),(36,"carbon","sting",.4),(37,"poisoned","wah",.3),(38,"Dizziness.","wah",.25),(40,"blankets","rustle",.3),(42,"generator","engine",.3),(43,"inside","sting",.4),(45,"waves","whoosh",.2),(46,"doorbell","bell",.5),(47,"dizzy","wah",.35),(50,"arrive","honk",.25),(51,"terrifying","sting",.4),(52,"four","beep_fail",.35),(53,"message","ping",.3),(56,"shivering","rattle",.3),(58,"whiskey","glass",.35),(59,"sound","ping",.25),(60,"Click.","lock",.5),(60,"humming","hum",.35),(60,"lights","chime",.4),(61,"survived","cheer",.4),(64,"detectors","beep_ok",.4),(66,"question","ding",.3)]:
    a(W(r, k), n, v)
ev = [e for e in ev if e[2] > 0]

def load(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ar", str(SR), "-ac", "1", "-f", "wav", "-"], capture_output=True, check=True).stdout
    return sf.read(io.BytesIO(raw), dtype="float32")[0]
n = int((TOTAL + 0.5) * SR)
voice = load(V + "audio/voice.wav")
vm = np.zeros(n, np.float32); vm[:len(voice)] = voice[:n]
def looped(x, length, xf=int(1.5 * SR)):
    x = x[: len(x) - int(0.3 * SR)]
    out = np.zeros(length + len(x), np.float32); pos = 0; ramp = np.linspace(0, 1, xf, dtype=np.float32)
    while pos < length:
        seg = x.copy()
        if pos > 0: seg[:xf] *= ramp
        seg[-xf:] *= ramp[::-1]
        out[pos:pos + len(seg)] += seg; pos += len(seg) - xf
    return out[:length]
TRACK = sys.argv[1] if len(sys.argv) > 1 else "Mediterranean View - Everet Almond.mp3"
OUT = sys.argv[2] if len(sys.argv) > 2 else "mix"
track = load(P + "assets/music/" + TRACK)
music = looped(track, n)
music /= (np.sqrt(np.mean(music ** 2)) + 1e-9) / 0.12
tt = np.arange(n) / SR
duck = np.ones(n, np.float32)
for s in S: duck[int((s["start"] - .15) * SR):int((s["end"] + .25) * SR)] = 0.42
k = int(0.25 * SR); duck = np.convolve(duck, np.ones(k) / k, mode="same")
fade = np.minimum(1, tt / 1.0) * np.minimum(1, np.maximum(0, (TOTAL + 0.3 - tt)) / 2.5)
bed = music * duck * fade * 0.2 * 1.9
sfx = np.zeros(n, np.float32)
for t0, nm, v in ev:
    x, sr = sf.read(P + f"remotion/public/mnylf/{nm}.wav", dtype="float32")
    if x.ndim > 1: x = x.mean(1)
    i = max(0, int(t0 * SR)); seg = x[:max(0, n - i)]
    sfx[i:i + len(seg)] += seg * v * 0.5
mix = np.clip(vm + bed + sfx, -1, 1)
sf.write(V + f"audio/{OUT}_raw.wav", mix, SR)
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", V + f"audio/{OUT}_raw.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,volume=0.55dB"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", V + f"audio/{OUT}_raw.wav", "-af", af, "-ar", "48000", "-ac", "2", V + f"audio/{OUT}.wav"], check=True)
print("events", len(ev), "total", TOTAL)
