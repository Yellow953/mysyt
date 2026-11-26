#!/usr/bin/env python3
"""Viking shieldmaiden only-guy (Joe's ChatGPT script VERBATIM, grouped into voice clips). Writes audio/performance.json + prompts.json.
Run: .venv/bin/python scripts/long-form/vik_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/viking-shieldmaiden-only-guy/"
ROWS = [
("curious","You wake up on a beach. Your head hurts. Your clothes are covered in sand."),
("curious","And standing over you are twelve Viking women carrying axes and shields."),
("dry","One of them smiles. Another one examines your arms. A third whispers something to the others."),
("dry","They start laughing. You have absolutely no idea where you are."),
("curious","But after following them into the village, you discover something unbelievable. There are no men here."),
("low","Not in the houses. Not in the training grounds. Not even on the ships. You're the only guy in an entire village of Viking shieldmaidens."),
("curious","And the worst part? They've already decided what you're going to do."),
("low","The village is surprisingly beautiful. Wooden longhouses line the snowy streets. Smoke rises from chimneys. Longships sit along the frozen coastline."),
("low","And everywhere you look, women are training, repairing weapons, carrying supplies, and preparing food."),
("dry","You try introducing yourself. Nobody understands you. Eventually, a woman wearing an iron ring of keys approaches. She's the village leader."),
("low","She studies you for a moment, then points toward the training yard. Apparently, she wants to see what you can do."),
("dry","You pick up an axe. It feels like lifting a refrigerator. A shieldmaiden challenges you. You confidently swing. She steps aside. Your axe hits the snow."),
("dry","Before you can recover, she taps your legs with her shield. You're on the ground. The entire training yard bursts into laughter."),
("warm","One of the women offers you a hand. She smiles and says something that the village translator later explains as: \"At least you're entertaining.\""),
("dry","Great. You've been here for three hours, and you're already the village joke. But the leader hasn't decided what to do with you. And that decision will change everything."),
("low","The leader finally gives you a task. Cooking. You're now responsible for feeding the village."),
("dry","At first, you think this is an insult. Until you see what they're eating."),
("dry","Boiled fish. Barely cooked barley. A mysterious gray liquid that looks like it came out of a swamp."),
("dry","These women can fight, hunt, sail, and build. But apparently, dinner is their greatest weakness."),
("low","You look around the kitchen. Barley. Onions. Dried fish. Salt. Butter. A few herbs."),
("low","You start experimenting. First, you cook the onions. Then add the fish, barley, and water. You let everything simmer."),
("warm","The smell spreads through the longhouse. One shieldmaiden walks in. Then another. Then five more."),
("warm","Suddenly, the entire village is standing behind you. You serve the first bowls. Silence. Then someone asks for seconds. Then thirds."),
("low","The village leader takes a spoonful. She looks at you. And says something very important. \"You're staying.\""),
("warm","For the first time, you feel useful. And one of the shieldmaidens who laughed at you on your first day now mysteriously volunteers to help you cook every evening. You might actually be winning them over."),
("curious","But winter is approaching. And the village has a much bigger problem."),
("low","The temperature drops. The fjord starts freezing along the edges. And the village begins counting its winter supplies."),
("curious","That's when you discover the problem. There isn't enough food. The last harvest was poor. Several fishing boats returned nearly empty. And the supplies that were supposed to last until spring are disappearing much faster than expected."),
("low","The shieldmaidens aren't worried about fighting. They're worried about starving. The leader announces that a neighboring chieftain has been demanding food from smaller settlements. And now he's coming here."),
("curious","Forty armed men. Several ships. They want half the village's remaining supplies."),
("low","The shieldmaidens immediately begin preparing their defenses. You watch them sharpen their axes. They look confident."),
("curious","But you notice something they don't. Even if they win the fight, they'll lose people. And they don't have enough food to survive a long conflict."),
("curious","You need another plan. And for once, the ladle might actually be more useful than an axe."),
("curious","The visitors arrive. Forty men march toward the village. Their leader steps forward and demands the food. The shieldmaidens form a defensive line. Shields locked. Axes ready."),
("low","The village leader refuses. The rival chieftain laughs. He thinks the village is weak because it has no men. He tells them that fighting him is pointless."),
("curious","And for a moment, you think this is it. Everything you've built here is about to disappear."),
("curious","Then you notice something. The visitors look exhausted. Their clothes are wet. Their supplies are low. And several of them are struggling to walk through the snow."),
("curious","They're not just here for food. They're hungry enough to risk a fight. Which means there's something you can offer them. You run back toward the longhouse."),
("urgent","You order everyone to bring out the largest cooking pot. The shieldmaidens think you've lost your mind."),
("dry","The rival chieftain is preparing for battle. And you're bringing him dinner? You start cooking. Fish. Barley. Onions. Herbs. Butter. A huge pot of hot stew."),
("curious","Then you ask the leader for something. You want to negotiate. Not surrender. Negotiate."),
("low","You explain that the village can trade preserved fish, supplies, and future deliveries in exchange for protection of its fishing waters and safe passage along the coast."),
("low","The food is your opening offer. The leader hesitates. But she trusts you. So she agrees."),
("curious","You carry the first bowl toward the rival chieftain. He looks at you. Then at the steaming stew. He takes a spoonful. And stops."),
("warm","His men begin gathering around. Within minutes, half the army is eating. The shieldmaidens remain behind their shields, watching carefully."),
("low","Then the leader steps forward and makes her offer. The rival chieftain looks at the food. Then at his exhausted men. He finally agrees to discuss the deal."),
("warm","No battle. No bloodshed. Just a trade agreement that gives both villages a chance to survive winter."),
("warm","You haven't defeated an army. You've made fighting less valuable than cooperating. And somehow, you did it with a cooking pot."),
("warm","That evening, the village celebrates. The longhouse is full. The tables are covered in food. The shieldmaidens are laughing, drinking, and telling stories."),
("warm","The woman who helped you cook sits beside you. She smiles and says that you're not quite as useless as you looked on the beach. High praise."),
("low","Then the leader stands. The entire room becomes quiet. She approaches you and places one of her iron keys in your hand."),
("low","In this village, she explains, the keys represent responsibility. You now control the food stores and help manage the winter supplies."),
("warm","You've gone from being the village joke to one of its most important people."),
("low","You look at the key. Then at the giant wooden ladle hanging beside the fireplace. You never learned to swing an axe. You never became a warrior. But you found something this village needed more than another fighter."),
("curious","And just when you think your new life is perfect... The shieldmaiden sitting beside you points toward the training yard. Apparently, your axe lessons start tomorrow morning."),
("dry","You look at your ladle. You look at her. And suddenly, you miss the beach."),
("curious","So here's the question. Would you rather be the only man in a village full of Viking shieldmaidens... Or would you take your chances in a village full of Viking warriors?"),
("curious","Let me know in the comments. And subscribe for the next POV adventure."),
]
def spoken(r): return r[2] if len(r) > 2 else r[1]
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    perf = [{"text": r[1], "tag": r[0], "pause": 0.45, "clip": f"{i:02d}.mp3", "row": i} for i, r in enumerate(ROWS, 1)]
    json.dump(perf, open(P + "audio/performance.json", "w"), indent=1)
    pr = {str(i): f"[{r[0]}] {spoken(r)}" for i, r in enumerate(ROWS, 1)}
    json.dump(pr, open(P + "audio/prompts.json", "w"), indent=1, ensure_ascii=False)
    print(len(ROWS), "rows", sum(len(r[1].split()) for r in ROWS), "words", sum(len(v) for v in pr.values()), "chars")
