#!/usr/bin/env python3
"""Hibernate video: script.md narration VERBATIM, grouped into voice clips (line ranges of the narrated lines).
Run: .venv/bin/python scripts/long-form/hib_data.py -> audio/performance.json, prompts.json"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/humans-could-hibernate/"
def lines():
    t = open(P + "script.md").read().split("# 2. FULL SCRIPT")[1].split("# 3. EDITING")[0]
    out = []
    for l in t.split("\n"):
        l = l.strip()
        if not l or l == "---" or l.startswith("#") or l.startswith("[VISUAL"): continue
        out.append(l.replace("**", ""))
    return out
G = [(0,1,"curious"),(2,4,"dry"),(5,7,"low"),(8,11,"curious"),(12,14,"dry"),(15,17,"dry"),(18,21,"dry"),(22,24,"low"),(25,26,"dry"),
(27,29,"curious"),(30,32,"warm"),(33,36,"dry"),(37,39,"dry"),(40,42,"curious"),(43,44,"dry"),(45,48,"dry"),(49,51,"dry"),(52,53,"warm"),
(54,57,"curious"),(58,61,"curious"),(62,65,"low"),(66,70,"dry"),(71,73,"dry"),(74,76,"dry"),(77,78,"dry"),(79,81,"curious"),(82,84,"curious"),
(85,88,"dry"),(89,93,"low"),(94,97,"curious"),(98,101,"low"),(102,103,"dry"),(104,108,"warm"),(109,111,"warm"),(112,114,"dry"),(115,117,"dry"),
(118,121,"dry"),(122,123,"dry"),(124,128,"dry"),(129,133,"low"),(134,138,"low"),(139,142,"low"),(143,148,"low"),(149,151,"warm"),(152,154,"dry"),
(155,158,"curious"),(159,160,"dry")]
L = lines(); assert len(L) == 161, len(L)
ROWS = [(g, " ".join(L[a:b+1])) for a, b, g in G]
assert G[0][0] == 0 and all(G[i][1] + 1 == G[i+1][0] for i in range(len(G)-1)) and G[-1][1] == 160
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    perf = [{"text": t, "tag": g, "pause": 0.45, "clip": f"{i:02d}.mp3", "row": i} for i, (g, t) in enumerate(ROWS, 1)]
    json.dump(perf, open(P + "audio/performance.json", "w"), indent=1)
    json.dump({str(i): f"[{g}] {t}" for i, (g, t) in enumerate(ROWS, 1)}, open(P + "audio/prompts.json", "w"), indent=1)
    print(len(ROWS), "rows", sum(len(t.split()) for _, t in ROWS), "words", sum(len(t) + len(g) + 3 for g, t in ROWS), "chars")
