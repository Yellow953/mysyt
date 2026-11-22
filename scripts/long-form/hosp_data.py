#!/usr/bin/env python3
"""Zombie hospital 30 days (Joe's script VERBATIM, grouped into voice clips). Writes audio/performance.json + prompts.json.
Run: .venv/bin/python scripts/long-form/hosp_data.py"""
import json, os
P = "/Users/yellow/Projects/MrYellowScarf/videos/long-form/pov-zombie-hospital/"
ROWS = [
("curious","Imagine being trapped inside a hospital for 30 days during a zombie outbreak."),
("low","But here's the terrifying part... The outbreak doesn't start outside. It starts right here. Inside the hospital."),
("low","And you're about to discover that the safest place in the city might become the deadliest."),
("dry","You came here for a simple medical checkup. Nothing serious. Just a normal day."),
("low","Then an ambulance arrives. Inside is a man covered in blood, barely breathing. His clothes are torn, and strange black veins spread across his neck."),
("low","The doctors rush him into the emergency room. But something is wrong. His heart stops. The doctors begin CPR."),
("low","Then, without warning, the patient suddenly opens his eyes. He bites one of the doctors. Everyone freezes."),
("low","And within seconds, the emergency room turns into chaos."),
("low","The hospital announces an emergency lockdown. Nobody is allowed to leave. And that's when you realize... The infected patient wasn't the only one."),
("low","Screams echo through the corridors. Patients run in every direction. Nurses abandon their stations. Security guards try to control the crowd."),
("dry","You hide inside a small examination room and lock the door."),
("low","Through the window, you see a doctor stumbling down the hallway. Something is chasing him."),
("low","Then the lights flicker. A few seconds later, the entire hospital goes dark."),
("low","You hear footsteps outside your door. Slow. Heavy. Then something starts scratching. You stay completely silent until morning."),
("low","By the third day, most of the hospital has fallen."),
("low","The emergency room is overrun. The infected are wandering through the corridors, and the remaining survivors are hiding wherever they can."),
("curious","You discover a small group of survivors inside the hospital's administrative offices. There's a nurse, a security guard, an elderly patient, and a young doctor."),
("dry","The nurse explains what happened. The first patient was brought in after being found unconscious near the city's train station. But the infection was already inside his blood. And the hospital had unknowingly become ground zero."),
("low","You realize something even worse. The infected aren't just coming from outside. They're being created inside the building."),
("dry","Your group starts running out of food and clean water. You decide to search the hospital's supply rooms."),
("warm","You find bottled water, medical supplies, blankets, canned food from the cafeteria, and a few emergency radios."),
("low","But getting back isn't easy. A group of infected has gathered near the main corridor. You barely escape through a stairwell."),
("low","That night, the doctor tells you something disturbing. The infection is spreading faster than anyone expected. And the hospital's backup generators won't last forever."),
("dry","One of the survivors develops a fever. At first, everyone thinks it's just an illness."),
("low","But then his eyes turn cloudy. The nurse recognizes the symptoms. He's infected."),
("dry","The security guard wants to lock him away. The doctor wants to keep him under observation. But before they can decide, he attacks."),
("low","The group manages to escape, but the elderly patient doesn't make it."),
("low","For the first time, you understand something. You can't save everyone. And staying together might not be enough to keep you alive."),
("dry","Almost two weeks have passed. The electricity is failing."),
("low","The elevators are useless. The air conditioning has stopped. Some areas are completely flooded because the building's systems are breaking down."),
("dry","You and the remaining survivors move to the upper floors."),
("low","From a window, you see the city. Cars abandoned in the streets. Smoke rising from buildings. And thousands of infected wandering below."),
("curious","You try the emergency radio. A weak signal finally comes through. The military has established an evacuation zone outside the city."),
("low","But there's a problem. The hospital is surrounded. And nobody is coming to rescue you."),
("curious","The doctor discovers an old maintenance route connecting the hospital basement to a service exit. It might lead outside without passing through the main entrance."),
("low","But there's another problem. The basement is where the hospital's first infected patients were transferred. It's full of them."),
("dry","Your group argues. Some want to stay and wait for rescue. Others know the building won't last much longer."),
("dry","You decide to take the risk. You gather whatever supplies remain, prepare makeshift protective clothing, and study the hospital map. You have one chance."),
("low","You descend into the basement. Every sound feels dangerously loud. A dropped metal object echoes through the corridor."),
("low","Then you hear it. Dozens of footsteps. The infected are everywhere."),
("low","Your group moves slowly through the maintenance area. But just before reaching the exit, the security guard slips. His flashlight hits the floor. The infected turn toward the noise."),
("low","You run. The doctor gets separated from the group, and the nurse pulls you through a maintenance door."),
("low","You reach the service corridor. But the door behind you is now blocked. You have no idea whether the doctor survived."),
("low","Only you and the nurse remain together. You have very little food left. The radio signal has disappeared. And the hospital is becoming more dangerous every hour."),
("low","You discover that the service exit is blocked by a collapsed section of the building. There's only one other way out. The rooftop."),
("low","You climb the emergency stairs, passing floors filled with infected. Every step brings you closer to the roof. And every sound threatens to give away your position."),
("warm","Thirty days. That's how long you've been trapped inside this hospital. You finally reach the rooftop. The city stretches out beneath you. It's almost unrecognizable."),
("warm","Then, in the distance, you see a military helicopter approaching. You wave your arms. The pilot spots you. For the first time in a month, you feel hope."),
("curious","The helicopter lowers toward the roof. You and the nurse rush toward it. But then you hear a familiar sound. A door slams open behind you. The infected have reached the rooftop."),
("low","You have seconds. The nurse gets inside. You jump after her as the helicopter begins lifting away."),
("low","One infected grabs your leg. You kick free just as the helicopter rises above the hospital. You made it."),
("dry","Thirty days in the place where the outbreak began. But as the helicopter flies over the city, you look down. There are thousands of infected."),
("low","And suddenly, the pilot receives a radio transmission."),
("urgent","Do not approach the evacuation zone. It's compromised. Repeat. The evacuation zone is compromised."),
("low","You look at the nurse. She looks back at you. The helicopter turns away from the city. And you realize... Escaping the hospital was only the beginning."),
("curious","Would you have survived 30 days inside this hospital? Or would you have tried escaping on Day 1? Let me know in the comments."),
]
if __name__ == "__main__":
    os.makedirs(P + "audio/clips", exist_ok=True)
    perf = [{"text": t, "tag": g, "pause": 0.45, "clip": f"{i:02d}.mp3", "row": i} for i, (g, t) in enumerate(ROWS, 1)]
    json.dump(perf, open(P + "audio/performance.json", "w"), indent=1)
    json.dump({str(i): f"[{g}] {t}" for i, (g, t) in enumerate(ROWS, 1)}, open(P + "audio/prompts.json", "w"), indent=1)
    print(len(ROWS), "rows", sum(len(t.split()) for _, t in ROWS), "words", sum(len(t) + len(g) + 3 for g, t in ROWS), "chars")
