# Upload plan, 5 long-forms (prepared 2026-11-22)
Upload pack for each video is `videos/long-form/<slug>/upload.md` (title, description with chapters, hashtags, tags, pinned comment, settings). Thumbnails are ready as `thumbnail/thumbnail.png` (1280x720, under 2 MB).

| Order | Video | File to upload (output/) | Thumbnail | Status |
|---|---|---|---|---|
| 1 | victorian-factory-pov (9:14) | victorian-factory-pov_fixed.mp4 | thumbnail.png ("SCORE 41?") | ready; if you swap music, copy the chosen mix over audio/mix.wav and re-run render_pending_vic.sh first |
| 2 | napoleon-draft-pov (9:39) | napoleon-draft-pov_fixed.mp4 | thumbnail.png (A "YOU'RE DRAFTED!") + thumbnail_B.png (B "COULD YOU SURVIVE?") for Test & Compare | ready |
| 3 | fallout-shelter-14-days (8:04) | fallout-shelter-14-days_fixed.mp4 | thumbnail.png ("14 DAYS?!") | v2 re-render + glitch fix must finish first |
| 4 | humans-could-hibernate (9:35) | humans-could-hibernate_fixed.mp4 | thumbnail.png ("HIBERNATE?!") | _fixed.mp4 NOT made yet: run render_pending_hib.sh hib |
| 5 | space-station-371-days (10:53) | space-station-371-days_fixed.mp4 | thumbnail.png ("STUCK?!") | ready; facts checked 2026-11-22 (see below) |

Suggested schedule: one video every 2 days so each gets its own impressions (our long-forms are impression-limited). Publish at 9 AM US Eastern = 4 PM Lebanon (Joe is awake for the first comments; pin the question comment, reply within the first hours).

## Space station fact check (2026-11-22, web search)
- Verified: Rubio launched 21 Sep 2022 on Soyuz MS-22, leak 14 Dec 2022 (= Day 84), uncrewed Soyuz MS-23 replacement launched 23 Feb 2023 ET (24 Feb Baikonur), landed 27 Sep 2023, 371 days, first American over a year, Polyakov ~437.75 days (script says "about 438", fine). Water recovery 98% (NASA milestone).
- Loose: script says bone loss "roughly one to one-and-a-half percent per month"; NASA and other sources say about 1 to 2 percent. Wording uses "roughly" and "some", so it is defensible; an exact fix would need a re-record of that line.

## Cleanup (NOT done)
`scripts/long-form/cleanup_lf.py` dry run would free about 12 GB, BUT it keeps the newest mp4 and for fallout it would delete the `_fixed.mp4` and keep the raw one (the fix is still being rewritten), and hibernate has no `_fixed.mp4` yet. Do not run `--apply` until every `_fixed.mp4` exists, plays, and is the newest file, and the videos are uploaded.
