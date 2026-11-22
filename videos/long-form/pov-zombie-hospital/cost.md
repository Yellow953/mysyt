# Cost: pov-zombie-hospital (2026-11-20)
- Cap 36 cr (target <= 32). The account balance is shared with a parallel build (alien video), so the balance delta (313.37 -> ~269) is NOT reliable; per-item estimate below.
- Voice (Grady, text2speech_v2 elevenlabs, billed per character ~0.0032 cr): 56 clips, 6,942 chars incl. tags ~ 22.3 cr. Every 429 rate-limit failure was resubmitted (not charged). One ECONNRESET submit was checked with show_generations (no jobs created) before resubmitting.
- Art (gpt_image_2_6, 0.25 cr each, 16:9): 38 images = 8 sprite sheets (3 useful + 5 wasted: characters came back on dark gradients instead of magenta, redone twice), 6 backgrounds, 24 illustrations = 9.5 cr.
- Thumbnail: 3 variants gpt_image_2_6 = 0.75 cr (B chosen, "30 DAYS" composited locally).
- Music: no credits. Library track "Desert Drive - Everet Almond" (2 earlier uses; least-used suited to the mood), mix -13.9 LUFS.
- TOTAL ~ 32.6 cr (under the 36 cap, slightly over the 32 target because of the wasted sprite sheets).
