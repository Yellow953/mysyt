#!/usr/bin/env python3
"""Sparta only-guy POV (Joe's ChatGPT script VERBATIM, grouped into voice clips and scenes). Writes audio/performance.json,
audio/prompts.json and remotion/src/spaPlan.json (scene -> clip indices). Scene ids: iNN = illustration, cNN = CUT (bg + sprites).
Optional 3rd item = spoken form (voice only). Run: .venv/bin/python scripts/long-form/spa_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/"
V = P + "videos/long-form/sparta-only-guy/"
SC = [
("i01", [("low", "You wake up on a beach. Your ship is destroyed. Your clothes are soaked.")]),
("i02", [("urgent", "And the first thing you see is a group of armed soldiers marching along the coastline.")]),
("c01", [("dry", "You ask a fisherman where you are. He looks at you like you're insane."), ("curious", "Then he says one word."), ("deadpan", "Sparta.")]),
("i04", [("low", "You have just landed in one of the most feared societies in ancient Greece."), ("dry", "And there's a problem. You're a foreigner."), ("low", "Sparta was famously suspicious of outsiders, and you have no idea how to explain yourself.")]),
("c02", [("curious", "But then you hear something interesting."), ("low", "Most Spartan men spend much of their time in military and communal life rather than at home. Their households are run by women."), ("curious", "And those women are about to become your only chance of survival.")]),
("i05", [("low", "You find a farmhouse outside the city. You knock. The door opens."), ("curious", "A Spartan woman stands in front of you. Red cloak. Confident expression. Javelin in hand.")]),
("i06", [("dry", "She looks at your clothes. Then at your face. Then at your very suspicious foreign sandals.")]),
("c03", [("dry", "She asks who you are. You try explaining. She understands almost nothing.")]),
("i07", [("urgent", "Then she hears soldiers approaching on the road. Her expression changes. She grabs your arm and pulls you inside. \"Quiet.\"")]),
("c04", [("low", "You don't know why she's helping you. But you quickly discover that this isn't an ordinary household.")]),
("i08", [("low", "The women manage the property, organize the servants, oversee supplies, and control much of the family's daily life."), ("low", "Spartan women could own and inherit land, giving some of them considerable economic influence.")]),
("c05", [("dry", "In fact, Aristotle complained that women in Sparta had too much power."), ("wry", "And looking at the woman standing in front of you... You begin to understand his problem.")]),
("c06", [("dry", "She points toward the kitchen. Apparently, you're staying. But there's one condition. You must earn your keep.")]),
("c07", [("dry", "At sunrise, someone throws a tunic at your face. \"Get up.\""), ("low", "You walk outside. Everyone is exercising.")]),
("i09", [("low", "Spartan women were known for physical training, and ancient writers described their running, wrestling, and athletic competitions."), ("dry", "You think you'll simply watch. Wrong. The matron points at you. Apparently, you're joining.")]),
("c08", [("dry", "You start running. A woman passes you. Then another. Then a girl passes you."), ("wry", "She turns around, runs backward, and asks if you're okay. You're not."), ("dry", "By the time you reach the end of the courtyard, everyone else is already finished. The matron looks at you."), ("low", "\"Tomorrow, faster.\"")]),
("c09", [("dry", "You consider escaping. But then you remember the soldiers outside."), ("wry", "You decide that dying from exercise is probably better than being arrested. At least, that's what you tell yourself.")]),
("i11", [("dry", "Dinner arrives. A bowl of something black. You smell it. Your stomach immediately files a complaint."), ("low", "It's Spartan black broth. Ancient accounts describe a dish made with ingredients including pork, blood, vinegar, and salt.")]),
("c10", [("low", "Legend says a visitor from another Greek city once tasted it and finally understood why Spartans were supposedly so brave."), ("dry", "You take a spoonful. Your face changes. The entire table stops eating."), ("dry", "The matron watches you. You force a smile. \"Delicious.\" She raises an eyebrow. \"Liar.\" Everyone laughs.")]),
("c11", [("wry", "But then she pushes another bowl toward you. You stare at it. This is no longer dinner. This is psychological warfare."), ("curious", "And just when you think the evening can't get worse... Someone knocks at the front door.")]),
("c12", [("curious", "A man walks into the house. A Spartan soldier. The matron's husband."), ("low", "In traditional accounts of Sparta, married men were expected to spend considerable time in communal military life, and Plutarch describes some visits to wives taking place secretly."), ("dry", "He sits down. He talks about training. He complains about the food at the communal mess."), ("wry", "You almost laugh. The man is describing food that somehow sounds even worse than your black broth.")]),
("i13", [("low", "Then he stops talking. He looks toward the storage room. Your heart stops."), ("low", "He stands. Walks toward the giant clay jar. And looks directly at it. You can't move.")]),
("i14", [("urgent", "He puts his hand on the lid. Then the matron speaks. \"Don't.\""), ("low", "He turns around. She looks at him. He looks at her. And after a very long silence, he sits back down.")]),
("c13", [("wry", "You have never been so grateful for a woman with a terrifying personality."), ("curious", "But the husband has noticed something. Your sandals. And now he knows there's a foreigner in the house.")]),
("i15", [("curious", "The next morning, an officer arrives. Someone reported seeing a foreigner near the household. He's searching for you."), ("dry", "He asks the matron whether she's hiding anyone. She says no.")]),
("i16", [("low", "Then he notices your sandals beside the entrance. He picks one up. It's enormous."), ("wry", "He looks at it. Then at the matron. Then toward the storage room.")]),
("i17", [("urgent", "You're hiding behind a wooden partition, holding your breath. The officer takes a step forward.")]),
("i18", [("low", "But the matron walks directly between him and the door. She explains that you're a guest under her protection.")]),
("c14", [("low", "Ancient Greek hospitality, known as xenia, placed serious importance on respecting guests and hosts."), ("dry", "But hospitality isn't a magical legal shield. The officer can still question you. And he knows it."), ("low", "He tells her that a foreigner cannot simply disappear inside a Spartan household."), ("curious", "Then he makes an offer. If she reveals where you're hiding, he'll leave her family out of the investigation.")]),
("i19", [("wry", "She looks at him. Then smiles. And says something you will never forget."), ("warm", "\"You're welcome to search the house.\""), ("low", "The officer looks around. He knows she's challenging him. He also knows that making an enemy of a powerful household could create problems of its own.")]),
("c15", [("curious", "He leaves. But not before saying he'll return tomorrow. You have one night to figure out how to escape.")]),
("i20", [("low", "The matron finally tells you the truth. She knew you were hiding from soldiers from the beginning."), ("low", "But she didn't protect you because she felt sorry for you. She protected you because you saved her household from a problem.")]),
("c16", [("low", "The foreign soldiers who had been searching the coastline were actually looking for stolen supplies. And you recognized the markings on the wreckage from their ship."), ("low", "You told her where their stolen cargo had been hidden. She used that information to recover property belonging to her family. Now she owes you a favor.")]),
("i21", [("warm", "She hands you a cloak. A pair of sandals. And a small bag of food. Your escape route is ready."), ("low", "At sunrise, a merchant ship will leave the harbor. You'll be on it. You thank her. She nods.")]),
("i22", [("dry", "Then points toward the dining table. One final bowl of black broth."), ("warm", "You look at it. You look at her. And for the first time, you drink the entire thing without complaining. The household goes silent."), ("warm", "Then the matron smiles. \"Perhaps you have learned something.\"")]),
("i23", [("low", "You reach the harbor. The ship is waiting. The matron stands on the beach with the other women. You wave goodbye.")]),
("i24", [("dry", "Then she calls out one final instruction. \"Next time, learn to run faster.\""), ("warm", "You laugh. You survived Sparta. Not because you were stronger. Not because you could fight.")]),
("c17", [("warm", "But because you learned when to stay quiet, when to listen, and who to trust."), ("wry", "And honestly... You never want to see another bowl of black broth again."), ("curious", "So here's the question. Would you survive two weeks in a Spartan women's household? Or would you get caught on the first morning?"), ("warm", "And which ancient civilization should we send you to next? Subscribe for the next POV adventure.")]),
]
ROWS = [(sid,) + r for sid, rs in SC for r in rs]   # (scene, tag, text[, spoken])
def spoken(r): return r[3] if len(r) > 3 else r[2]
if __name__ == "__main__":
    os.makedirs(V + "audio/clips", exist_ok=True)
    perf = [{"text": r[2], "tag": r[1], "pause": 0.45, "clip": f"{i:02d}.mp3", "scene": r[0]} for i, r in enumerate(ROWS, 1)]
    json.dump(perf, open(V + "audio/performance.json", "w"), indent=1)
    pr = {str(i): f"[{r[1]}] {spoken(r)}" for i, r in enumerate(ROWS, 1)}
    json.dump(pr, open(V + "audio/prompts.json", "w"), indent=1, ensure_ascii=False)
    plan, i = [], 0
    for sid, rs in SC:
        plan.append({"id": sid, "rows": list(range(i + 1, i + len(rs) + 1))}); i += len(rs)
    json.dump(plan, open(P + "remotion/src/spaPlan.json", "w"))
    print(len(ROWS), "clips", len(SC), "scenes", sum(len(r[2].split()) for r in ROWS), "words", sum(len(v) for v in pr.values()), "chars")
