#!/usr/bin/env python3
"""Mix voice + ONE looped library track (Mediterranean View, ducked ~0.2 under voice) + SFX for hibernate, loudnorm -14 LUFS.
Usage: .venv/bin/python scripts/long-form/mix_hib.py -> videos/long-form/humans-could-hibernate/audio/mix.wav"""
import json, re, subprocess, io
import numpy as np, soundfile as sf
SR = 44100
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/humans-could-hibernate/"
tl = json.load(open(P + "remotion/src/hibTimeline.json")); S = tl["segs"]; N = len(S); TOTAL = tl["total"]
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
ILL = {1,3,4,8,9,10,16,19,24,26,27,33,36,38,41,42,43,44,47}
def a(t, n, v=0.6): ev.append((t, n, v))
def W(r, k, o=0):
    try: return wd(r, k, o)
    except KeyError: print("missing word", r, k); return S0(r) + 0.5
for r in range(1, N):
    if (r in ILL) != ((r + 1) in ILL) or (r in ILL and r + 1 in ILL): a(BND(r) - 0.1, "whoosh", 0.14)
# calendar flips (match HibLF.tsx CAL)
w0 = W(1, "waking")
for k in range(5): a(w0 + k * 0.42, "flap", 0.5)
for t in [BND(3), S0(10), W(14, "twenty"), S0(19), S0(23), S0(29), S0(33), S0(33) + 0.5]: a(t, "flap", 0.5)
for r, k, n, v in [(1,"Imagine","chime",.3),(3,"Gary","sting",.35),(4,"hyperphagia","pop",.3),(5,"Pancakes","pop",.35),(5,"Burgers","pop",.35),(5,"Pizza","pop",.35),(6,"Rent","ping",.3),(7,"question","ping",.3),(7,"ignore","wah",.3),(8,"slows","heart",.35),(10,"incredible","chime",.3),(11,"muscle","boing",.3),(12,"gym","wah",.25),(14,"exploding","buzz",.4),(15,"seventeen","ping",.35),(16,"boat","honk",.4),(17,"marina","clunk",.4),(18,"best","hum",.25),(19,"Arctic","tinkle",.3),(20,"arousals","ding",.35),(21,"freezing","rattle",.3),(23,"Karen","sting",.2),(24,"Karen","ding",.3),(25,"trailer","clunk",.35),(26,"Space","chime",.3),(29,"Muscle","thud",.35),(30,"bears","boing",.25),(32,"charging","ping",.35),(33,"Birds","tweet",.45),(34,"made","cheer",.35),(35,"dead","beep_fail",.35),(35,"notifications","buzz",.45),(36,"group","ping",.3),(38,"Thirty","thud",.4),(39,"waves","pop",.3),(40,"calendar","tick",.3),(42,"five","tick2",.3),(44,"torpor","chime",.25),(47,"Gary","honk",.35)]:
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
