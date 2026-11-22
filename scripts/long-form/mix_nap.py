#!/usr/bin/env python3
"""Mix voice + ONE looped library track (library track, ducked ~0.2 under voice) + SFX for napoleon, loudnorm -14 LUFS.
Usage: .venv/bin/python scripts/long-form/mix_hosp.py -> videos/long-form/napoleon-draft-pov/audio/mix.wav"""
import json, re, subprocess, io
import numpy as np, soundfile as sf
SR = 44100
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/napoleon-draft-pov/"
tl = json.load(open(P + "remotion/src/napTimeline.json")); S = tl["segs"]; N = len(S); TOTAL = tl["total"]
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
NR = lambda o: o + (o > 21) + (o > 30)   # 2026-11-22: battle rows inserted (new rows 22 Smolensk, 32 Borodino)
ILL = {NR(x) for x in [1,3,4,6,8,10,13,16,18,20,23,26,28,31,33,36,38,41,43,45,47,49,51,54,55,58,60,61]} | {22, 32, 39}
def a(t, n, v=0.6): ev.append((t, n, v))
def W(r, k, o=0):
    try: return wd(r, k, o)
    except KeyError: print("missing word", r, k); return S0(r) + 0.5
for r in range(1, N):
    if (r in ILL) != ((r + 1) in ILL) or (r in ILL and r + 1 in ILL): a(BND(r) - 0.1, "whoosh", 0.16)
for r, k, n, v in [(1,"drawn","ping",.35),(2,"Congratulations","sting",.3),(3,"Russia","thud",.45),(4,"450,000","rumble",.4),(5,"Napoleon","sting",.3),(6,"last","ding",.4),(10,"lint","tick",.3),(11,"war","thud",.5),(11,"going","ding",.3),(13,"load","clunk",.35),(14,"doesn't","wah",.3),(15,"walk","tap",.3),(17,"Russia","sting",.4),(18,"Neman","rumble",.3),(19,"easy","chime",.25),(20,"retreat","rustle",.3),(21,"mud","thud",.3),(22,"turnip","pop",.35),(23,"holes","ding",.4),(24,"smaller","sting",.35),(26,"diarrhea","wah",.4),(28,"Lice","scratch",.4),(29,"fever","buzz",.3),(30,"recover","ding",.35),(31,"wrong","sting",.45),(32,"burning","crackle",.4),(34,"waits","tick2",.3),(36,"terrifying","rumble",.4),(37,"horses","clunk",.25),(38,"cloth","rustle",.3),(39,"cold","hum",.25),(40,"attacking","boom2",.4),(41,"Home","ding",.4),(42,"Berezina","thud",.5),(43,"closing","rumble",.35),(44,"freezing","hum",.25),(45,"crossing","rumble",.4),(46,"gunfire","boom2",.45),(46,"shouting","murmur",.3),(47,"unusable","thud",.5),(47,"grab","slide",.3),(48,"cross","tap",.3),(49,"alive","cheer",.35),(49,"Thousands","rumble",.35),(51,"December","hum",.25),(54,"Neman","bell",.3),(55,"made","cheer",.4),(55,"back","ding",.3),(58,"home","chime",.35),(59,"luck","pop",.3),(60,"bridges","clunk",.3),(61,"fold","rustle",.35),(62,"subscribe","ping",.3)]:
    a(W(NR(r), k), n, v)
for r, k, nm, v in [(22, "Cannons", "boom2", .5), (22, "fire", "rumble", .35), (32, "stand", "thud", .4), (32, "bloodiest", "boom2", .5), (32, "Tens", "rumble", .4), (32, "walks", "wah", .3)]:
    a(W(r, k), nm, v)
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
