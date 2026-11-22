#!/usr/bin/env python3
"""Napoleon draft POV (Joe's ChatGPT script VERBATIM, grouped into voice clips). Writes audio/performance.json + prompts.json.
Run: .venv/bin/python scripts/long-form/nap_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/napoleon-draft-pov/"
ROWS = [
("curious","It's 1812. You're twenty years old, living in France, and you've just drawn number seven."),
("dry","Congratulations. You've been selected for Napoleon's army."),
("low","Your destination? Russia."),
("low","Your travel companions? Around 450,000 soldiers marching into one of the most disastrous military campaigns in history."),
("dry","And here's the problem. Napoleon expects to win. But you just want to get home alive."),
("curious","Let's see how long you last."),
("low","Under Napoleon, military conscription is part of everyday life. When you're eligible, your name can be placed on the recruitment list."),
("low","Men draw numbers, and the local quota determines who must serve. There is one way out."),
("dry","If you have enough money, you can arrange for another man to take your place. It's called remplacement. Rich families can sometimes buy their sons a way out."),
("dry","You check your pockets. One button. Some lint. And a receipt for a sandwich."),
("low","You're going to war."),
("low","You report to your regiment. They give you a blue uniform, a musket, ammunition, and a backpack. Your training begins."),
("low","You learn how to load your weapon, march in formation, and follow orders."),
("dry","Your sergeant has one piece of advice: Look after your feet. You laugh. He doesn't."),
("low","Because your army doesn't have modern trucks, comfortable buses, or endless supply stations. You're going to walk. And walk. And walk some more."),
("dry","You share sleeping space with strangers, eat basic rations, and learn that military life is considerably less exciting than the paintings make it look."),
("low","Then, in June, the order arrives. You're going to Russia."),
("low","June 1812. You cross the Neman River with Napoleon's invasion force. Hundreds of thousands of men enter Russian territory."),
("warm","At first, morale is high. You have a powerful emperor, experienced officers, and an enormous army. Surely this will be easy."),
("low","Except the Russians refuse to give you the battle Napoleon wants. They retreat. And as they retreat, they leave less and less food behind."),
("low","Your supply wagons struggle to keep up. The roads are terrible. The distances are enormous. You march through heat, dust, and mud."),
("dry","Some days you barely get enough food to keep walking. You begin eating whatever you can find. Bread. Vegetables. A questionable turnip."),
("dry","And your boots? Already developing holes."),
("low","But the worst enemy isn't the Russian army. It's something much smaller."),
("low","You imagine dying in a heroic battle. A cannonball. A cavalry charge. A dramatic final speech."),
("dry","Instead, you get diarrhea."),
("low","Disease is devastating Napoleon's army. Typhus, dysentery, infections, contaminated water, and exhaustion spread through crowded camps."),
("dry","Lice become a nightmare. You spend more time scratching yourself than holding your musket."),
("low","Men are becoming sick without ever seeing an enemy soldier. Your friend develops a fever. Then another. Then another."),
("low","You try to keep moving. Eventually, you catch something yourself. You're shaking, sweating, and barely able to stand. But somehow, you recover."),
("low","Then, in September, you finally reach Moscow. You think the war is over. You are very, very wrong."),
("low","You enter Moscow. But the city isn't the prize you expected. Much of it is burning."),
("low","The Russian army has withdrawn. The population has largely fled."),
("dry","Napoleon waits for the Russian emperor to surrender. And waits. And waits. No peace agreement arrives."),
("low","Your food supplies are running out. Winter is approaching. Finally, in October, Napoleon orders the retreat."),
("low","You turn around. And realize something terrifying. You've already eaten your way through the land you need to cross to get home."),
("low","October 1812. You're heading west. The roads are full of exhausted soldiers, abandoned equipment, dead horses, and broken wagons."),
("low","Food becomes harder to find. Your boots are falling apart. You wrap your feet in cloth. Then you wrap them again."),
("low","The temperature drops. The first serious cold arrives. You see soldiers falling behind."),
("low","Some are injured. Some are sick. Others simply cannot keep walking. And the Russian forces are attacking the retreating army."),
("low","You don't think about victory anymore. You don't even think about Napoleon. You think about one thing. Home."),
("curious","But there's still one enormous obstacle between you and safety. The Berezina River."),
("low","Late November. You reach the Berezina River. The Russian forces are closing in. There is no easy way across."),
("low","Napoleon's engineers construct bridges near the village of Studenka. They work in freezing water, building a way out while the army desperately waits."),
("urgent","Then the crossing begins. Soldiers. Wagons. Horses. Civilians. Everyone is trying to reach the other side."),
("urgent","The crowd becomes chaotic. You hear shouting. You hear gunfire. You see people pushing toward the bridges."),
("urgent","One bridge becomes unusable. The Russians are getting closer. You grab your friend's coat. You push forward."),
("urgent","One step. Another step. You finally reach the bridge. You cross."),
("warm","And somehow... You're alive. Thousands of others don't make it."),
("low","But you're not home yet."),
("low","December. The remains of the army continue west. The men who started this campaign are mostly gone."),
("low","Some died from disease. Some were killed in battle. Others were captured, deserted, or simply disappeared during the retreat."),
("low","You keep walking. Your feet hurt. Your stomach is empty. Your uniform is barely recognizable."),
("warm","Then, finally, you see it. The Neman River. The same river you crossed months ago, believing you were about to conquer Russia."),
("warm","You cross back. You made it."),
("low","The invasion began with an enormous force. Only a fraction of that original force remained by the time the campaign ended."),
("low","The exact numbers depend on which troops and nationalities historians include. But the scale of the disaster is undeniable."),
("warm","You were drafted. You marched across Russia. You survived hunger, disease, freezing weather, and the destruction of Napoleon's army. And somehow, you made it home."),
("low","Was it courage? Partly. Skill? Maybe. But a huge part of your survival came down to luck."),
("low","The right food. The right timing. The right people helping you. And being in the right place when the bridges were built."),
("warm","You look at the little ticket that sent you on this journey. Number seven. You fold it. And put it away. Because you never want to draw a number again."),
("curious","So, would you have survived Napoleon's Russian campaign? Or would you have paid someone to take your place? Tell me in the comments. And subscribe before your next draft notice arrives."),
]
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    # 2026-11-22 (Joe): battles added. NEW rows (clip names s1/b1) inserted after old row 21 and old row 30.
    NEW = {21: ("low", "In August, at Smolensk, you finally get a fight. Cannons shake the walls. The Russians set the city on fire, and slip away again.", "s1.mp3"),
           30: ("low", "On September 7th, the Russians finally stand and fight, at a village called Borodino. It is one of the bloodiest days of the entire war. Tens of thousands fall in a single day. You survive, mostly by standing behind someone taller. Napoleon calls it a victory. The Russian army simply walks away.", "b1.mp3")}
    rows = []
    for i, (g, t) in enumerate(ROWS, 1):
        rows.append({"text": t, "tag": g, "pause": 0.45, "clip": f"{i:02d}.mp3"})
        if i in NEW:
            g2, t2, c2 = NEW[i]
            rows.append({"text": t2, "tag": g2, "pause": 0.45, "clip": c2})
    for n, r in enumerate(rows, 1): r["row"] = n
    json.dump(rows, open(P + "audio/performance.json", "w"), indent=1)
    json.dump({str(r["row"]): f"[{r['tag']}] {r['text']}" for r in rows}, open(P + "audio/prompts.json", "w"), indent=1)
    print(len(rows), "rows", sum(len(r["text"].split()) for r in rows), "words")
