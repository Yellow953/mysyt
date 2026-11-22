#!/usr/bin/env python3
"""Fallout shelter 14 days (Joe's ChatGPT script VERBATIM, grouped into voice clips). Writes audio/performance.json + prompts.json.
Optional 3rd item = spoken form for the voice only (numbers/dash), captions keep the script text.
Run: .venv/bin/python scripts/long-form/fall_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/fallout-shelter-14-days/"
ROWS = [
("curious","A nuclear explosion has just happened. You have seconds to reach shelter."),
("urgent","You find a Cold War fallout shelter, slam the heavy door shut, and join forty strangers underground."),
("low","The radio says to stay inside. But for how long? Three days? Seven? Two weeks?"),
("dry","You decide to play it safe. Fourteen days underground."),
("low","And by the end, you'll discover that surviving the explosion was only the beginning of your problems."),
("low","It's the early 1960s. The Cold War is at its peak, and people are preparing for the possibility of nuclear war."),
("dry","Your shelter is not luxurious. There are metal bunk beds, barrels of water, emergency supplies, and enough space for everyone to sit uncomfortably close."),
("dry","A man introduces himself. His name is Gary. He immediately tells you that he snores. You already hate Gary."),
("low","The radio crackles. Officials warn people to remain sheltered and wait for further instructions."),
("low","You look at the heavy concrete walls. They might be the only reason you're alive. So you settle in. You have no idea when you'll see sunlight again."),
("low","The first night is terrible. You barely sleep. Every little noise makes you think something is happening outside."),
("dry","But morning arrives. And nothing changes. You eat breakfast. You drink water. You listen to the radio."),
("dry","Then you count the ceiling tiles. Forty-eight. You count them again. Still forty-eight."),
("dry","Gary has somehow made friends with everyone. You have somehow become the only person who dislikes him."),
("curious","But there's something important happening outside. The radioactive fallout is beginning to lose its intensity. And time is working in your favor."),
("curious","Here's something you probably didn't know."),
("low","After a nuclear explosion, radioactive fallout can settle onto the ground and expose people to dangerous radiation. But its radiation levels generally decrease rapidly over time."),
("curious","There's a useful rule called the 7–10 rule.", "There's a useful rule called the seven to ten rule."),
("low","It says that, as a rough approximation, every time the time since the explosion increases by a factor of seven, the radiation dose rate decreases by a factor of ten."),
("curious","So, if the radiation level is 100 percent at one hour:", "So, if the radiation level is one hundred percent at one hour:"),
("low","After seven hours, it may be around 10 percent.", "After seven hours, it may be around ten percent."),
("low","After forty-nine hours, around 1 percent.", "After forty-nine hours, around one percent."),
("warm","That's a massive decrease in less than two days."),
("dry","But don't get excited just yet. This doesn't mean you can automatically walk outside after 49 hours.", "But don't get excited just yet. This doesn't mean you can automatically walk outside after forty-nine hours."),
("low","Radiation levels vary depending on where you are, how much fallout arrived, and the surrounding conditions. Your shelter, distance from contaminated areas, and official instructions still matter."),
("curious","Still, one thing is clear. The first few days are especially important. And you're only getting started."),
("curious","Five days underground. The excitement of surviving has officially disappeared."),
("dry","Your meals consist of crackers, canned food, and whatever supplies were stored in the shelter."),
("dry","You open another packet. Gary reaches for it. You slap his hand away."),
("dry","Apparently, Gary has been taking extra food. The group starts arguing about portions."),
("dry","Someone accuses someone else of hiding candy. A full investigation begins."),
("dry","You discover that nuclear war might not be the only thing capable of destroying civilization. It might be Gary."),
("low","But the food situation is becoming serious. You don't know whether you'll be underground for another day or another month. So everyone starts counting supplies."),
("low","A week has passed. The radio finally picks up a clearer signal."),
("low","You hear reports about damaged buildings, emergency services, and areas affected by radioactive fallout. Some places are being evacuated. Others are still too dangerous to enter."),
("low","The group becomes restless. One man wants to open the door. Another says anyone who leaves is going to die."),
("low","You look at the shelter entrance. For seven days, that door has represented safety. Now it feels like a prison."),
("low","And you begin to understand the real problem. You can't see what's happening outside. You can't smell the air. You can't judge the danger by looking through a window."),
("curious","You need information. And the radio is your only connection to the world."),
("low","The water supply becomes everyone's obsession. You check the remaining containers. There is enough for now, but you need to avoid wasting it."),
("dry","You drink slowly. Gary claims the water tastes strange. You remind him that he has been eating crackers for eight days. He says that's different. Nobody knows how."),
("low","Meanwhile, the shelter's ventilation system keeps running. You realize how much you depend on systems you never normally think about."),
("low","Air. Water. Food. A working radio. Down here, those aren't conveniences. They're survival."),
("curious","Eleven days underground. Nobody knows what's happening. So naturally, people start inventing stories."),
("low","Someone says the entire country has been destroyed. Someone else claims the government has abandoned everyone."),
("dry","Gary says he heard a pizza truck outside. You ask how he heard a pizza truck through several feet of concrete. He says he has good hearing. You stop asking questions."),
("low","But beneath the jokes, the atmosphere is changing. People are exhausted. They argue over food, sleep, and every little inconvenience."),
("low","The biggest danger now isn't just the radiation. It's the uncertainty. You have to resist the temptation to make decisions based on rumors. You wait for reliable information."),
("curious","Two weeks. Fourteen days underground. Then, finally, the radio delivers an important announcement."),
("low","Authorities have assessed the area and are providing instructions for people who can safely leave their shelters. Your district is among the areas being cleared for a controlled return."),
("dry","You grab your bag. Gary grabs the last packet of crackers. Of course he does."),
("warm","The heavy door opens. Sunlight floods the shelter. You step outside."),
("low","The street is damaged. Some buildings are broken. Emergency workers are moving through the area. The world hasn't magically returned to normal. But you can finally breathe fresh air."),
("low","And now you understand something. The fourteen days weren't a universal rule that everyone had to follow. They were a cautious planning period."),
("low","The 7–10 rule helps explain why fallout radiation generally decreases so quickly, but it doesn't tell you when your particular location is safe. That decision depends on actual conditions and official guidance.", "The seven to ten rule helps explain why fallout radiation generally decreases so quickly, but it doesn't tell you when your particular location is safe. That decision depends on actual conditions and official guidance."),
("low","In some situations, people may need to shelter longer. In others, authorities may allow a controlled departure earlier. The important thing is not to guess. It's to understand the danger, stay protected, and listen to reliable instructions."),
("warm","You survived fourteen days underground. You learned about radioactive fallout. You learned the 7–10 rule. You learned how important food, water, ventilation, and information are.", "You survived fourteen days underground. You learned about radioactive fallout. You learned the seven to ten rule. You learned how important food, water, ventilation, and information are."),
("dry","And most importantly... You learned never to share a shelter with Gary."),
("warm","Because when the world ends, the real question isn't how long you can survive underground. It's how long you can survive Gary."),
("curious","Would you survive fourteen days in this shelter? Let me know in the comments. And subscribe for your next survival scenario."),
]
# 2026-11-21 Joe: too much Gary -> these ORIGINAL rows are cut (clip files keep their original numbers)
DROP = {14, 31, 41, 46, 51, 58, 59}
def spoken(r): return r[2] if len(r) > 2 else r[1]
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    perf = [{"text": r[1], "tag": r[0], "pause": 0.45, "clip": f"{i:02d}.mp3", "row": i} for i, r in enumerate(ROWS, 1) if i not in DROP]
    json.dump(perf, open(P + "audio/performance.json", "w"), indent=1)
    pr = {str(i): f"[{r[0]}] {spoken(r)}" for i, r in enumerate(ROWS, 1) if i not in DROP}
    json.dump(pr, open(P + "audio/prompts.json", "w"), indent=1, ensure_ascii=False)
    print(len(ROWS), "rows", sum(len(r[1].split()) for r in ROWS), "words", sum(len(v) for v in pr.values()), "chars")
