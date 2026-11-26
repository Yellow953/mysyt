#!/usr/bin/env python3
"""Mix voice + ONE looped library track (library track, ducked ~0.2 under voice) + SFX for Sparta only-guy, loudnorm -14 LUFS.
Usage: .venv/bin/python scripts/long-form/mix_spa.py -> videos/long-form/sparta-only-guy/audio/mix.wav"""
import json, re, subprocess, io
import numpy as np, soundfile as sf
SR = 44100
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/sparta-only-guy/"
tl = json.load(open(P + "remotion/src/spaTimeline.json")); S = tl["segs"]; N = len(S); TOTAL = tl["total"]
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
plan = json.load(open(P + "remotion/src/spaPlan.json"))
def a(t, n, v=0.6): ev.append((t, n, v))
def W(r, k, o=0):
    try: return wd(r, k, o)
    except KeyError: print("missing word", r, k); return S0(r) + 0.5
# soft whoosh when the picture style changes (ILL <-> CUT) or between two illustrations
for i in range(len(plan) - 1):
    r = plan[i]["rows"][-1]
    if plan[i]["id"][0] != plan[i + 1]["id"][0] or plan[i]["id"][0] == "i": a(BND(r) - 0.1, "whoosh", 0.16)
for r, k, n, v in [(2,"soldiers","rumble",.35),(3,"insane","wah",.3),(5,"Sparta","sting",.5),(8,"explain","ping",.2),(11,"survival","chime",.35),(12,"knock","knock",.5),(14,"suspicious","ping",.3),(16,"pulls","whoosh",.3),(16,"Quiet","thud",.5),(21,"problem","wah",.3),(23,"Get","thud",.5),(27,"passes","whoosh",.3),(28,"okay","ping",.25),(30,"faster","ding",.3),(33,"complaint","wah",.35),(36,"face","wah",.4),(37,"Liar","ding",.4),(37,"laugh","laugh",.35),(38,"warfare","sting",.35),(39,"knocks","knock",.55),(44,"heart","heart",.5),(45,"jar","thud",.3),(46,"Don't","thud",.55),(47,"sits","slide",.3),(48,"grateful","chime",.3),(50,"officer","sting",.35),(52,"enormous","thud",.5),(54,"step","tap",.4),(55,"protection","chime",.3),(59,"offer","ping",.3),(61,"search","ding",.4),(63,"leaves","slide",.3),(66,"markings","ping",.3),(68,"cloak","rustle",.35),(71,"silent","tick",.3),(72,"smiles","chime",.4),(73,"harbor","bell",.35),(74,"faster","ding",.3),(75,"survived","chime",.4),(77,"again","wah",.35),(79,"Subscribe","cheer",.4)]:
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
TRACK = sys.argv[1] if len(sys.argv) > 1 else "Sunshine Cantina - National Sweetheart.mp3"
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
