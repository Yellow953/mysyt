#!/usr/bin/env python3
"""Mix voice + ONE looped library track (library track, ducked ~0.2 under voice) + SFX for fallout shelter, loudnorm -14 LUFS.
Usage: .venv/bin/python scripts/long-form/mix_fall.py -> videos/long-form/fallout-shelter-14-days/audio/mix.wav"""
import json, re, subprocess, io
import numpy as np, soundfile as sf
SR = 44100
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/fallout-shelter-14-days/"
tl = json.load(open(P + "remotion/src/fallTimeline.json")); S = tl["segs"]; N = len(S); TOTAL = tl["total"]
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
DROP = {14, 31, 41, 46, 51, 58, 59}
NEW = lambda o: o - sum(d < o for d in DROP)
import sys
sys.path.insert(0, P + "scripts/long-form")
ILL = {NEW(r) for r in {1,3,5,6,10,11,13,15,17,25,27,29,31,33,35,37,38,41,43,44,47,49,52,53,54,55,58,60} if r not in DROP}
def a(t, n, v=0.6): ev.append((t, n, v))
def W(r, k, o=0):
    try: return wd(r, k, o)
    except KeyError: print("missing word", r, k); return S0(r) + 0.5
for r in range(1, N):
    if (r in ILL) != ((r + 1) in ILL) or (r in ILL and r + 1 in ILL): a(BND(r) - 0.1, "whoosh", 0.16)
for r, k, n, v in [(1,"nuclear","sting",.4),(2,"slam","thud",.5),(3,"radio","ping",.25),(4,"Fourteen","chime",.35),(5,"beginning","sting",.4),(8,"snores","rumble",.35),(8,"hate","wah",.3),(9,"crackles","crackle",.35),(13,"Forty-eight","tick",.4),(13,"Still","tick",.4),(15,"intensity","hum",.25),(16,"probably","ping",.25),(18,"7","chime",.35),(19,"seven,","ping",.3),(19,"ten.","ding",.35),(20,"100","ping",.4),(21,"10","ping",.4),(22,"1","ding",.45),(23,"massive","chime",.35),(26,"clear","ping",.25),(27,"Five","chime",.3),(29,"slap","thud",.5),(30,"arguing","murmur",.3),(31,"investigation","sting",.3),(32,"Gary.","wah",.35),(34,"clearer","crackle",.3),(36,"open","knock",.35),(37,"prison","clunk",.4),(39,"radio","ping",.3),(40,"water","tinkle",.3),(41,"different.","wah",.3),(42,"ventilation","hum",.3),(44,"stories","murmur",.3),(46,"pizza","honk",.35),(47,"exhausted","wah",.25),(48,"uncertainty","sting",.35),(49,"announcement","ding",.4),(51,"crackers.","clunk",.3),(52,"opens","clunk",.5),(52,"Sunlight","chime",.4),(53,"fresh","cheer",.3),(55,"safe.","ping",.25),(57,"fourteen","chime",.3),(58,"Gary.","wah",.4),(59,"Gary.","wah",.3),(60,"Gary","ding",.35)]:
    if r in DROP or (r == 60 and k == 'Gary'): continue
    a(W(NEW(r), k), n, v)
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
TRACK = sys.argv[1] if len(sys.argv) > 1 else "Mirror Mirror - Anno Domini Beats.mp3"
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
