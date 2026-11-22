#!/usr/bin/env python3
"""Mix voice + ONE looped library track (library track, ducked ~0.2 under voice) + SFX for the Victorian factory video, loudnorm -14 LUFS.
Usage: .venv/bin/python scripts/long-form/mix_vic.py -> videos/long-form/victorian-factory-pov/audio/mix.wav"""
import json, re, subprocess, io
import numpy as np, soundfile as sf
SR = 44100
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/victorian-factory-pov/"
tl = json.load(open(P + "remotion/src/vicTimeline.json")); S = tl["segs"]; N = len(S); TOTAL = tl["total"]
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
ILL = {1,6,10,13,16,18,24,27,29,31,33,35,39,43,48,50,53,54,56,58,61,65,66}
def a(t, n, v=0.6): ev.append((t, n, v))
def W(r, k, o=0):
    try: return wd(r, k, o)
    except KeyError: print("missing word", r, k); return S0(r) + 0.5
for r in range(1, N):
    if (r in ILL) != ((r + 1) in ILL) or (r in ILL and r + 1 in ILL): a(BND(r) - 0.1, "whoosh", 0.16)
for r in (15, 21, 26, 42, 47, 51): a(BND(r - 1) + 0.1, "beep_fail", 0.35)
a(BND(37) + 0.1, "beep_ok", 0.35); a(W(61, "voice") - 1.5, "beep_ok", 0.45)
for r, k, n, v, o in [(1,"stick","thud",.35,0),(4,"100","ding",.3,0),(6,"peas","pop",.4,0),(11,"fined","thud",.35,0),(15,"gone","wah",.3,0),(16,"bell","bell",.45,0),(16,"machines","rumble",.4,0),(17,"shout","buzz",.3,0),(21,"ringing","buzz",.35,0),(26,"property","thud",.4,0),(27,"smallest","ping",.25,0),(29,"tie","chime",.3,0),(31,"coat","sting",.4,0),(33,"Lovely","chime",.3,0),(35,"Four","thud",.4,0),(38,"gain","cheer",.3,0),(41,"bell","bell",.45,0),(42,"Half","wah",.3,0),(48,"bell","bell",.5,0),(51,"Forty-one","thud",.4,0),(53,"Tap.","tap",.5,0),(53,"Tap.","tap",.5,1),(53,"Tap.","tap",.5,2),(56,"walked","thud",.35,0),(56,"fourteen","sting",.4,0),(58,"union","cheer",.35,0),(61,"voice","chime",.45,0),(66,"Subscribe","pop",.3,0)]:
    a(W(r, k, o), n, v)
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
