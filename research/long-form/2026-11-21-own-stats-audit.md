# Own long-form stats audit, 2026-11-21

Read-only pull from YouTube Studio (Insights overview, Reach, Engagement; Content table for visibility and comment counts). Data seen 2026-11-21, about 13:52-14:02 Studio time. "Since published" windows unless noted. Raw numbers per video are in each `videos/long-form/<slug>/stats.md`.

## Table: the 7 public long-form videos

| Video (published) | Len | Views | Impr. | CTR | Avg view (% viewed) | Browse | YT search | Suggested | External | Subs | Comments |
|---|---|---|---|---|---|---|---|---|---|---|---|
| McDonald's landlord (11-05) | 4:25 | 6 | 42 | 4.8% | 2:15 (51%) | 83% | 0 | 0 | 0 | +1 | 0 |
| Emu war (11-07) | 5:25 | 7 | 38 | 2.6% | 2:42 (50%) | 71% | 29% | 0 | 0 | 0 | 0 |
| Medieval privacy (11-08) | 4:28 | 10 | 45 | 6.7% | 1:43 (38%) | 50% | 40% | 10% | 0 | 0 | 0 |
| Seawater (11-10) | 4:52 | 4 | 39 | 0.0%* | 0:00* | 75% | 25% | 0 | 0 | 0 | 0 |
| Island POV (11-20) | 6:50 | 1 | 4 | 25%** | 6:45 (99%)** | 100% | 0 | 0 | 0 | 0 | 1 |
| Money what-if (11-19) | 6:39 | 1 | 5 | 0.0% | 0:00* | 100% | 0 | 0 | 0 | 0 | 0 |
| Boss POV (11-18) | 6:28 | 0 | 13 | 0.0% | n/a | n/a | n/a | n/a | n/a | 0 | 0 |

\* Inconsistent or still processing (views exist but CTR and average view are 0). Re-pull before using.
\** One view. Not evidence.

Not pulled or not shown by Studio: retention curves and key moments (all 7: "not ready"), first-30-s retention (not shown), YouTube search terms (all: "not enough data"), likes (6 of 7), shares (only McDonald's checked), 7-day and 28-day windows (only "since published" read).

## Baseline
- Median views 4, median impressions 38 (n=7). Too few videos with mixed ages (1 to 16 days) for a real baseline. Treat as a starting point only.
- Median CTR over the 4 videos with 30+ impressions: 3.7% (McDonald's 4.8, Emu 2.6, Medieval 6.7, Seawater 0.0*).
- Median % viewed over the 3 videos with 7+ views: 50%.
- Shorts were excluded from all comparisons.

## Bottleneck
1. **Impressions** are the main bottleneck. Median 38 per video, and only one video (Medieval) had any Suggested traffic (1 view). Nothing has reached Suggested at scale.
2. **CTR** is within the 2-10% range for the three videos with usable impression counts (2.6%, 4.8%, 6.7%). It is not clearly the bottleneck. The 0% results (Seawater on 39, Boss on 13, Money on 5) are either processing gaps or too small to judge.
3. **Retention** cannot be judged. No curve is available. The 38-51% average view is mid-range for these lengths, but a mid-video drop cannot be located without the curve.

## Three conclusions
1. **Observation:** Impressions are very low for every video (4-45) and traffic is mostly Browse features. Suggested traffic is near zero, which is what "not recommended yet" looks like in this data.
   **Hypothesis:** the channel (8 subscribers) gets a small initial test audience. We cannot verify YouTube's distribution logic. Test by tracking impressions at 28 days before changing packaging.
2. **Observation:** Medieval privacy (6.7% CTR, 40% YouTube search) and McDonald's (4.8%) have the best CTR. Both are "question or stake" titles. Emu (2.6%) is the lowest of the three.
   **Hypothesis (confidence low, n=3):** searchable question or stakes titles earn clicks better than our story-led titles. Not a rule.
3. **Observation:** Retention data is still unavailable for all 7 videos, including the older ones (McDonald's at 16 days, still "not ready"). The only signal is 38-51% average view.
   **Next step:** re-pull retention curves at the next check. If they still show "not ready" at about 28 days, flag it as a Studio issue for Joe to check directly.

## Discrepancies to flag (no edits made)
- state.json lists McDonald's, Emu, Medieval and Seawater as "private, awaiting schedule". Studio shows all four Public. Seawater's entry says "private" as well.
- state.json lists Salary, IKEA, and Lottery as uploaded with IDs not recorded. Studio shows them Scheduled (Nov 24-27), not public. IKEA is rXuTKBPJ0uM. Hospital, Lottery, Zombie supermarket, Yacht and Cattle are also Scheduled (Nov 21-27).
- Island (CpkNP5Lc9v8) has a running title A/B test. Its numbers may be split across titles.
- Studio's "48 hour views" is a rolling window at pull time, not the first 48 hours after publishing.

## Proposed experiment-status updates (PROPOSED, not written)
- Impressions-volume hypothesis: status OPEN, needs 28-day impressions per video.
- Title-stakes-CTR hypothesis (from video 2): status OPEN, n=3, low confidence.
- Retention-curve hypothesis: status BLOCKED on Studio retention data.
