#!/usr/bin/env python3
"""Winter blackout 72 hours (Joe's ChatGPT script VERBATIM, grouped into voice clips). Writes audio/performance.json + prompts.json.
Optional 3rd item = spoken form for the voice only (numbers), captions keep the script text.
Run: .venv/bin/python scripts/long-form/blk_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/winter-blackout-72-hours/"
ROWS = [
("curious","Imagine waking up tomorrow and discovering that your house has no electricity. No heating. No lights. No internet."),
("low","Outside, a massive winter storm is burying your neighborhood in snow. And the electricity company says it could take 72 hours to fix everything.","Outside, a massive winter storm is burying your neighborhood in snow. And the electricity company says it could take seventy-two hours to fix everything."),
("dry","You think you can handle three days without power. But there's a problem."),
("low","Your house is slowly turning into a refrigerator. Your food has a countdown. Your phone is dying."),
("urgent","And somewhere nearby, your neighbor is about to make a mistake that could kill him."),
("low","You have 72 hours to survive. Let's see if you make it.","You have seventy-two hours to survive. Let's see if you make it."),
("dry","At first, it's almost exciting. You grab your flashlight, check your phone, and look outside."),
("dry","Seventy-eight percent battery. Plenty of time."),
("low","You open the weather app. The storm is getting worse, and the roads are already covered."),
("curious","Then you hear something. Silence."),
("low","Your refrigerator has stopped humming. Your heating system is dead. And suddenly, you realize just how much of your daily life depends on electricity."),
("warm","First rule: stop wasting your phone battery. Turn on low-power mode, reduce screen brightness, and save it for emergency communication."),
("low","Next, check your emergency supplies. Water. Food. Flashlights. Batteries. Warm clothing."),
("curious","Because the next few hours will determine how comfortable the next three days are. And your biggest problem hasn't even started."),
("low","Six hours later, the temperature inside your house is dropping. Your heating system isn't coming back anytime soon."),
("low","You can't heat the entire house, so you do something smarter. You choose one small room. Ideally, it's a room with few windows and good insulation."),
("warm","You close the doors, block drafts around them with towels, and bring in your mattress, blankets, pillows, and warm clothes."),
("dry","You dress in layers. A hat. Dry socks. Gloves. Multiple loose layers. And you avoid sweating, because damp clothing makes staying warm much harder."),
("warm","You also keep everyone together in that room. One small space is much easier to keep comfortable than an entire house. For the first time, you feel like you actually have a plan."),
("curious","But there's another countdown running in your kitchen."),
("dry","You're hungry. You walk toward the refrigerator. You open it. Then close it. A few minutes later, you open it again."),
("urgent","Stop doing that! An unopened refrigerator generally keeps food safely cold for about four hours."),
("low","A full freezer can hold its temperature for approximately 48 hours, or around 24 hours if it's half full, provided you keep the door closed.","A full freezer can hold its temperature for approximately forty-eight hours, or around twenty-four hours if it's half full, provided you keep the door closed."),
("low","So you need to be smart. Eat refrigerated perishables first while they're still safe. Keep the freezer closed."),
("low","After that, rely on shelf-stable food: canned goods, crackers, peanut butter, and other supplies that don't require refrigeration."),
("dry","And don't assume food is safe just because it smells normal. If you can't establish that something stayed at a safe temperature, throw it away. Losing food is annoying. Food poisoning during a blizzard is considerably worse."),
("curious","Now, you have another problem. The temperature is dropping below freezing. And your pipes are starting to feel it."),
("low","Day two. You wake up, and your bedroom feels like a freezer. But the cold isn't only affecting you. It's affecting your plumbing."),
("low","Water inside exposed pipes can freeze, expand, and cause pipes to crack. So you open the cabinets beneath your sinks to allow warmer air to circulate."),
("low","If local guidance recommends it and your plumbing setup allows, you let vulnerable faucets drip slightly. You also locate your main water shut-off valve. Because if a pipe bursts, you need to stop the water quickly."),
("low","You check your supplies. There's enough food. Enough water. But your hands are freezing, and the house is getting increasingly uncomfortable."),
("curious","Then you look toward the kitchen. Your gas oven is right there. And you start thinking... Maybe there's another way to heat the house."),
("dry","You're cold. You're tired. And desperate people make desperate decisions."),
("urgent","You consider turning on the gas oven and leaving its door open. Maybe bringing your charcoal grill inside. Maybe running the car inside the garage with the door partly open."),
("urgent","Absolutely not. These are not heating solutions."),
("urgent","They can produce carbon monoxide, an invisible, odorless gas that can kill you."),
("low","And here's what makes it especially dangerous. You might not realize you're being poisoned."),
("low","Headaches. Dizziness. Nausea. Weakness. Confusion. You might think you're simply exhausted from the cold. But you're not."),
("low","Carbon monoxide poisoning can become life-threatening. Fuel-burning appliances must never be used indoors for improvised heating. Generators and grills belong outside, following the manufacturer's instructions and local safety guidance."),
("warm","You decide to stick with your blankets. It isn't comfortable. But it's safer."),
("curious","Unfortunately, your neighbor hasn't reached the same conclusion."),
("low","Two days have passed. Then, through your window, you notice something. Your neighbor has a generator. Finally! Someone has electricity."),
("urgent","But there's something wrong. He's running it inside his garage. You immediately recognize the danger."),
("low","You warn him that generators must be operated outdoors, at least 20 feet from the house, with exhaust directed away from windows, doors, and other openings.","You warn him that generators must be operated outdoors, at least twenty feet from the house, with exhaust directed away from windows, doors, and other openings."),
("dry","He waves you off. He thinks the open garage door is enough. You return inside, hoping he'll listen."),
("curious","A little later, your doorbell rings."),
("urgent","It's him. He's dizzy. His head hurts. And he feels sick."),
("low","You recognize the warning signs. You suspect carbon monoxide poisoning."),
("low","You get yourself and him into fresh air without entering or remaining in the contaminated area. You call emergency services and explain that carbon monoxide exposure is suspected. You don't go back inside to investigate or retrieve anything."),
("low","Minutes later, emergency responders arrive. Your neighbor is taken for medical treatment."),
("warm","And you realize something terrifying. The machine he bought to protect his family from the blackout nearly killed him. The cold was dangerous. But the wrong solution was even more dangerous."),
("low","Day three. Your phone is at four percent."),
("low","You send one final message to someone you trust, letting them know you're safe and where you are. You switch it back off."),
("low","You check your water. A good emergency target is at least one gallon per person per day for drinking and basic sanitation, with additional water when conditions require it."),
("low","You keep eating. You stay in your insulated room. You avoid unnecessary physical activity that makes you sweat."),
("low","And you watch for signs of hypothermia. Uncontrollable shivering, exhaustion, confusion, fumbling hands, and slurred speech are serious warning signs."),
("low","If someone develops these symptoms, call emergency services, move them somewhere sheltered, remove wet clothing, and warm them gradually while waiting for help."),
("dry","You also skip the whiskey your neighbor had offered you before the storm. Alcohol can make heat loss worse and impair your judgment."),
("curious","At this point, you're exhausted. But you've made it this far. And then... You hear a sound. A familiar sound."),
("curious","Click. The refrigerator starts humming. The lights come back. And then your heating system starts working again."),
("warm","You just survived 72 hours without electricity during a winter storm. You didn't need to be a survival expert. You didn't need to build a fire in your living room. You needed a plan.","You just survived seventy-two hours without electricity during a winter storm. You didn't need to be a survival expert. You didn't need to build a fire in your living room. You needed a plan."),
("warm","One warm room. Enough food and water. A way to protect your pipes. A charged phone and emergency supplies."),
("warm","And most importantly, the ability to recognize dangerous decisions before making them. Because sometimes surviving an emergency isn't about doing something extraordinary. It's about avoiding one terrible mistake."),
("low","There's one thing you should do before the next winter storm. Get working carbon monoxide detectors installed on every level of your home and near sleeping areas, following the manufacturer's instructions."),
("low","Check them regularly. Prepare your emergency kit before the electricity goes out. Because when you're freezing, exhausted, and desperate, that's the worst possible time to start figuring out how to survive."),
("curious","Now here's the question: If your electricity disappeared for 72 hours tomorrow, would your house actually be ready? Let me know in the comments. And subscribe, because the next survival scenario might be even worse.","Now here's the question: If your electricity disappeared for seventy-two hours tomorrow, would your house actually be ready? Let me know in the comments. And subscribe, because the next survival scenario might be even worse."),
]
def spoken(r): return r[2] if len(r) > 2 else r[1]
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    perf = [{"text": r[1], "tag": r[0], "pause": 0.45, "clip": f"{i:02d}.mp3", "row": i} for i, r in enumerate(ROWS, 1)]
    json.dump(perf, open(P + "audio/performance.json", "w"), indent=1)
    pr = {str(i): f"[{r[0]}] {spoken(r)}" for i, r in enumerate(ROWS, 1)}
    json.dump(pr, open(P + "audio/prompts.json", "w"), indent=1, ensure_ascii=False)
    print(len(ROWS), "rows", sum(len(r[1].split()) for r in ROWS), "words", sum(len(v) for v in pr.values()), "chars")
