#!/usr/bin/env python3
"""Space station 371 days (Joe's ChatGPT script VERBATIM, grouped into voice clips). Writes audio/performance.json + prompts.json.
Run: .venv/bin/python scripts/long-form/spc_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/space-station-371-days/"
ROWS = [
("curious","You signed up to spend six months in space. You've packed your bags, said goodbye to your family, and promised everyone you'll be home soon."),
("low","Then, on Day 84, you look out the window. Your ride home is leaking coolant. And suddenly, your six-month mission has no return date."),
("dry","You're not completely alone. There are other astronauts with you. But the one thing everyone wants to know is the same: When are we going home?"),
("low","And what happens to your body when one year in space becomes your new reality?"),
("warm","Congratulations. You're now living inside a giant metal laboratory orbiting Earth at around 28,000 kilometers per hour."),
("curious","Every 90 minutes, you complete another lap around the planet. Sixteen sunrises. Sixteen sunsets. And absolutely no normal walking."),
("dry","You push yourself away from a wall and accidentally crash into a storage cabinet. Welcome to your new home."),
("low","The station has everything you need: oxygen systems, water recycling, food supplies, computers, and communication with Earth."),
("low","But there's one important detail. Almost everything that keeps you alive depends on machines working correctly."),
("low","So you learn the emergency procedures. You learn how to monitor the air. You learn where the fire extinguishers are."),
("low","And you learn that in space, a small problem can become a very big problem."),
("dry","Two weeks pass. And your body starts behaving strangely."),
("low","On Earth, gravity pulls fluids toward your legs. In space, that effect disappears. Fluids shift toward your upper body and head."),
("dry","Your face becomes puffier. Your legs can look thinner. And your eyes can experience changes caused by pressure and fluid shifts."),
("low","NASA calls one group of these effects Spaceflight-Associated Neuro-ocular Syndrome, or SANS. Some astronauts experience changes in the shape of their eyes and their vision. So you start getting regular eye examinations."),
("low","Then comes the next problem. Your muscles and bones don't need to work against gravity anymore. Your body starts losing muscle and bone strength."),
("curious","Astronauts fight this with around two hours of exercise every day. You strap yourself to a treadmill using bungee cords. You pedal a stationary bike. You lift weights on a machine designed for space."),
("dry","Two hours of exercise. Every single day. Because if you don't, coming home could be a lot harder than getting there."),
("curious","You thought the hardest part of space would be floating around. No. It's the plumbing."),
("dry","The toilet uses airflow and suction because nothing naturally falls downward. And when it stops working, you can't call a plumber. You have to help fix it."),
("dry","Astronauts have repaired space toilets before, and the experience is about as glamorous as it sounds."),
("low","Then there's the water. You can't just open a tap and waste half a glass. The station recycles water from humidity, sweat, and urine."),
("dry","NASA has demonstrated a system capable of recovering around 98 percent of the water collected for recycling. Yes. Some of the water you drink has been recycled."),
("dry","And no, it isn't simply poured back into a bottle. It's processed through filters and purification systems. You decide not to think about it. You take a sip. It's fine. Probably."),
("low","December 14, 2022. A real spacecraft docked to the International Space Station develops a serious coolant leak."),
("low","It's the Soyuz MS-22. This is the capsule that brought astronaut Frank Rubio and two Russian cosmonauts into space."),
("low","The leak is detected on the spacecraft's external cooling system. The crew is safe inside the station. But the capsule's ability to bring them home normally is now in question."),
("low","You look through the window. Your ride home is still attached. But it's no longer considered safe for a normal crew return."),
("low","Ground control starts investigating. And you hear the words you never wanted to hear: Your mission is being extended."),
("dry","At first, you tell yourself it's fine. A few extra days. Maybe a few weeks. You'll handle it."),
("low","But the longer you stay, the more you realize how much of your life is now controlled by people on the ground."),
("dry","You can't book a flight. You can't go home for a family birthday. You can't even step outside without a spacesuit and an entire mission plan."),
("low","You continue your experiments. You repair equipment. You exercise. You eat packaged meals. And every day, you check for updates."),
("warm","Then, finally, a solution arrives. Russia launches an uncrewed replacement Soyuz spacecraft. It docks with the station. It has no crew inside. It's there to bring you home. But you still have to wait."),
("dry","Six months. That was the plan. By now, you were supposed to be back on Earth. Instead, you're still floating around the same station."),
("low","The novelty has disappeared. The view of Earth is still incredible. But you've seen it thousands of times."),
("dry","You know every sound the station makes. You know where every tool is stored. You can recognize your crewmates by their footsteps. Well, technically, you recognize them by the way they push off walls."),
("low","And the hardest part isn't the equipment. It's the distance. Your family is living normal life back home. Birthdays happen without you. People get older. Your friends move forward."),
("low","You can speak to them through video calls, but you can't hug them."),
("low","Astronaut Frank Rubio later described the emotional challenge of having his mission extended from six months to more than a year."),
("warm","And this is the part that makes a year in space different. You're not just surviving in a strange environment. You're missing life on Earth."),
("dry","More than eight months have passed. Your daily routine has become automatic."),
("dry","Wake up. Check the schedule. Exercise. Work. Eat. Call home. Sleep. Repeat."),
("low","The station keeps moving. The machines keep working. And your body keeps adapting. But there's still a price."),
("low","Bones can lose roughly one to one-and-a-half percent of their density per month during some four-to-six-month missions. Exercise helps reduce that loss, but it doesn't make the risk disappear."),
("low","Your vision is monitored. Your muscles need constant work. Your sleep schedule needs protection. And you start wondering what it will feel like to stand on solid ground again."),
("warm","September 27, 2023. After 371 days in space, your capsule finally returns to Earth. The parachute opens. The ground gets closer. Then... Impact. You're home."),
("dry","You try to stand. Bad idea. Gravity feels like someone turned the difficulty setting up to maximum."),
("low","Your legs are sore. Your balance feels strange. The ground doesn't move, but your brain still has to readjust."),
("warm","Medical teams help you out of the capsule. And after more than a year, you can finally feel the weight of your own body again."),
("low","This isn't just a fictional scenario. NASA astronaut Frank Rubio really did spend 371 days aboard the International Space Station. His original mission was expected to last about six months."),
("low","But after the Soyuz MS-22 coolant leak, he and his crewmates returned in a replacement spacecraft. He became the first American astronaut to complete a single spaceflight lasting more than a year."),
("curious","And he wasn't the first human to spend that long in space. Russian cosmonaut Valeri Polyakov spent about 438 days aboard the Mir space station."),
("curious","So what broke first? The air? The station's life-support systems? The toilet? Your bones? Not exactly."),
("dry","The station kept functioning. The toilet could be repaired. The water could be recycled. Your body could adapt, with careful exercise and medical monitoring."),
("low","But the original plan? That broke on Day 84. And suddenly, a six-month mission became a 371-day journey."),
("warm","Because the biggest challenge of living in space isn't just surviving the technology. It's being separated from everything that makes Earth feel like home."),
("warm","And when you finally return, you realize something. You spent an entire year looking down at Earth. But the thing you wanted most was simply to stand on it again."),
("curious","Now your turn. Could you survive 371 days on the International Space Station? And what's the one thing from Earth you'd miss the most? Tell me in the comments."),
("warm","Subscribe for the next survival scenario. And don't worry... We'll make sure your ride home actually works."),
]
# row (1-based) where a DAY card starts (drawn as overlay)
CARDS = {1: "DAY 84", 5: "DAY 1", 12: "DAY 14", 19: "DAY 30", 25: "DAY 84", 30: "DAY 100", 36: "DAY 180", 43: "DAY 250", 48: "DAY 371"}
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    perf = [{"text": t, "tag": g, "pause": 0.45, "clip": f"{i:02d}.mp3", "row": i} for i, (g, t) in enumerate(ROWS, 1)]
    json.dump(perf, open(P + "audio/performance.json", "w"), indent=1)
    json.dump({str(i): f"[{g}] {t}" for i, (g, t) in enumerate(ROWS, 1)}, open(P + "audio/prompts.json", "w"), indent=1)
    print(len(ROWS), "rows", sum(len(t.split()) for _, t in ROWS), "words", sum(len(t) + len(g) + 3 for g, t in ROWS), "chars")
