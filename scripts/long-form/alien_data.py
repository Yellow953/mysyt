#!/usr/bin/env python3
"""POV alien invasion with your crush (Joe's script VERBATIM, grouped into voice clips). Writes audio/performance.json + audio/prompts.json.
Run: .venv/bin/python scripts/long-form/alien_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/pov-alien-invasion-crush/"
ROWS = [
("warm","Imagine spending the perfect afternoon with your crush. You're walking through the city, getting food, laughing, and finally having a chance to spend some time together."),
("low","Then the sky suddenly turns black. You look up. A massive spaceship is floating above the city."),
("low","People stop walking. Cars crash into each other. And before anyone can understand what's happening..."),
("low","A giant beam of blue light hits the ground. Buildings explode. People start running."),
("low","Your crush grabs your arm. \"What is happening?!\" You have no idea."),
("dry","But one thing is certain. Earth is being invaded. And somehow, the two of you need to survive it together."),
("low","You grab your crush's hand and run toward the nearest building. Behind you, alien ships are flying between skyscrapers."),
("low","Their weapons are destroying entire streets. You reach a shopping mall and hide inside."),
("low","People are screaming, stores are being looted, and emergency alarms are going off everywhere. You find an empty storage room and lock the door."),
("warm","Your crush is shaking. You try to reassure her. \"Don't worry. We'll figure something out.\" But honestly, you're terrified too."),
("curious","You look through a small window. Outside, an enormous alien machine walks through the street. It has several mechanical legs and a glowing blue eye."),
("low","It stops. Then it scans the building. You immediately turn off your flashlight."),
("low","Neither of you moves. A few seconds later, it continues walking. You finally breathe again. You need supplies, a safe place, and a way out of the city."),
("dry","You decide the mall isn't safe enough. You grab two backpacks and fill them with bottled water, canned food, flashlights, batteries, and some medical supplies."),
("curious","Your crush finds a map of the city. You discover that an old underground parking garage connects to a service tunnel leading outside the city center. It's your best chance."),
("dry","But first, you need somewhere to hide. You find an abandoned apartment building nearby. The entrance is damaged, but the upper floors are still standing."),
("dry","You choose an apartment on the fifth floor. You block the windows with furniture and collect anything useful."),
("warm","There's a small kitchen, a bedroom, and even a balcony overlooking the city. For a moment, it feels almost peaceful."),
("warm","You sit together and share some food. Your crush looks at you. \"Do you think we'll actually survive this?\" You pause. \"Of course.\" You both know you're lying."),
("dry","Three days pass. You establish a routine. Every morning, you check the streets."),
("dry","You collect supplies from nearby buildings. And every night, you hide with the lights turned off."),
("low","But the aliens are getting smarter. Their machines are no longer randomly destroying buildings. They're searching for survivors."),
("curious","You notice small flying drones moving between apartments. They scan windows and rooftops with blue beams."),
("low","One evening, your crush accidentally knocks over a glass. It shatters on the floor. A drone immediately turns toward your building."),
("low","Its blue light passes across your window. You both freeze. Then it stops directly outside."),
("low","You hide behind the wall. The drone scans the apartment for several seconds. Suddenly, it fires."),
("low","The window explodes. You grab your crush and dive behind the sofa. The drone moves away. But now it knows someone is inside. You can't stay here anymore."),
("dry","You pack everything you can carry. Your crush finds a radio in one of the apartments. It picks up a weak emergency broadcast."),
("curious","\"All survivors... proceed toward the northern military evacuation zone. Transportation available at the old train station.\" You finally have a destination."),
("dry","But the train station is several kilometers away. And the streets are crawling with alien machines. You decide to travel through the underground service tunnels."),
("low","You enter through the parking garage. It's dark, flooded in some places, and filled with abandoned vehicles. You use your flashlight to navigate."),
("low","Halfway through, you hear a strange clicking sound. You turn around. Something small is moving in the darkness."),
("low","An alien creature. It has four legs, a long tail, and glowing eyes. It starts running toward you."),
("low","You and your crush sprint down the tunnel. You reach a maintenance room and slam the door. The creature crashes into it."),
("dry","You push a metal cabinet against the entrance. For a few moments, neither of you says anything."),
("warm","Then your crush starts laughing nervously. \"Is this really happening?\" You laugh too. And somehow, even in the middle of an alien invasion, you're still having a moment together."),
("dry","You finally reach the train station. But it's almost completely destroyed. Abandoned trains are blocking the platforms."),
("low","The emergency lights are flashing. And there are no soldiers anywhere. You check the radio again. The military evacuation zone has fallen. There is no rescue coming."),
("low","Your crush sits down. She looks exhausted. You sit beside her."),
("low","For the first time, you both realize that nobody is coming to save you. You have to find a way out yourselves."),
("curious","Then you notice something on a nearby information screen. A military transmission is still playing. It shows a map with a marked location outside the city."),
("curious","An old research facility. Apparently, scientists were studying the alien ships before the invasion. And they may have discovered a way to disable their technology."),
("dry","You look at your crush. She looks back at you. Neither of you wants to go anywhere near an alien research facility. But it's the only lead you have."),
("dry","You reach the research facility after traveling through abandoned streets and empty fields. The building is heavily damaged."),
("curious","Inside, you discover abandoned equipment, broken computers, and a few emergency lights still working. You find a recording left by one of the scientists."),
("curious","It explains that the alien ships communicate through a central signal. If that signal is interrupted, the smaller machines lose coordination."),
("dry","The facility has a transmitter powerful enough to send a disruption signal. But it needs to be activated manually."),
("dry","You locate the control room. Your crush stays near the entrance while you work on the system."),
("low","Suddenly, the building shakes. An alien ship has spotted the transmitter. A machine crashes through the outer wall."),
("low","You try to activate the system. But the controls aren't responding. Your crush notices a damaged power cable behind the console."),
("warm","She grabs a tool and reconnects it. The system powers up. A warning appears. \"TRANSMISSION READY.\""),
("low","You press the button. A powerful signal shoots into the sky. Outside, the alien machines suddenly stop moving."),
("warm","One by one, their lights turn off. For the first time since the invasion began... The city goes quiet."),
("warm","You step outside. The sky is still filled with enormous spaceships. But their lights are fading."),
("warm","You look at your crush. She smiles. \"We actually did it.\""),
("warm","You sit together on the steps outside the facility. The world is destroyed. Your homes are gone."),
("warm","And you have no idea what tomorrow will look like. But you're both alive. She takes your hand."),
("warm","Then she looks at you and says: \"Can I tell you something?\" You smile. \"Sure.\" \"I think I would've been a lot more scared if I had been here alone.\""),
("warm","You look at her. And suddenly, even in the middle of an alien invasion, this feels like the best moment of your life."),
("low","But then... A massive shadow passes over the facility. You look up."),
("low","One enormous spaceship is still active. And it's heading straight toward you."),
("curious","So, would you survive an alien invasion with your crush? And would you risk everything to save the world together?"),
("wry","Let me know in the comments. And subscribe to MrYellowScarf for more crazy POV adventures."),
]
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    perf = [{"text": t, "tag": g, "pause": 0.45, "clip": f"{i:02d}.mp3", "row": i} for i, (g, t) in enumerate(ROWS, 1)]
    json.dump(perf, open(P + "audio/performance.json", "w"), indent=1)
    json.dump({str(i): f"[{g}] {t}" for i, (g, t) in enumerate(ROWS, 1)}, open(P + "audio/prompts.json", "w"), indent=1)
    print(len(ROWS), "rows", sum(len(t.split()) for _, t in ROWS), "words", sum(len(t) + len(g) + 3 for g, t in ROWS), "chars")
    # verbatim check
    import re
    src = [l.strip() for l in open(P + "script.md") if l.strip() and not l.startswith("#")]
    body = [l for l in src if not l.startswith("Source:")]
    a = re.sub(r"\s+", " ", " ".join(body)); b = re.sub(r"\s+", " ", " ".join(t for _, t in ROWS))
    print("VERBATIM" if a == b else "MISMATCH")
    if a != b:
        import difflib
        for op in difflib.SequenceMatcher(None, a, b).get_opcodes():
            if op[0] != "equal": print(op, a[op[1]-20:op[2]+20], "|", b[op[3]-20:op[4]+20]); break
