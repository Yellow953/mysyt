# Cost: humans-could-hibernate (2026-11-21)
Cap 36 cr (target <= 32). Account balance is shared with 4 parallel builds, so costs are counted per item, not from the balance.
- Voice (Grady text2speech_v2 elevenlabs, ~0.0032 cr/char): 47 clips, 7,297 chars incl. tags = ~23.4 cr. Rate-limit rejections (max 6 concurrent, shared) were resubmitted and are not charged.
- Art (gpt_image_2_6 0.25 cr each, 16:9; one sheetC retry used gpt_image_2): 32 logged jobs = 8.0 cr = 9 sheets (A x2, B x2, C x5: the cast/prop sheets kept coming back on dark gradients instead of magenta; 3 usable: A_v2, B_v3, C_v5_26) + 6 backgrounds + 17 illustrations. One batch call timed out with unknown outcome (up to 3 ghost jobs = <= 0.75 cr, not logged).
- Thumbnail: 0 credits (Flow prompts only).
- Music: 0 (library track "Mediterranean View - Everet Almond", mixed locally, -13.9 LUFS).
- TOTAL ~ 31.4 cr (worst case ~ 32.2 with ghost jobs). Under the 36 cap, at the 32 target.
