# Challenge variety and Random conditions — 17.18.30

## Playable variety

Three new scenario families share the existing rendering, geometry validation and shot-cost model:

- `carry-choice`: a full crossing creek, with fairway before and beyond it. Creek banks vary from 165–210 yd; whether the carry is comfortable depends on the selected bag, wind and normal misses. A legal short layup remains available. No claim that both options are equally good or reachable for every profile.
- `neck-choice`: a generous earlier landing area, a narrowing farther ahead, water on one side and sand on the other. This creates a distance-versus-risk decision and unequal costs for sideways misses.
- `peninsula`: actual U-shaped water around both sides and behind the green, with a land-based front bailout. The water is playable geometry, not just background art.

Each seeded layout is validated. The original source is retained as a safe fallback if a custom candidate fails. New families use existing green-shape variety and environmental artwork. No heavy-rough cost, new elevation physics or revised dispersion assumptions are introduced.

Free practice avoids the two most recent decision families when alternatives exist, in addition to existing recent-hole/type rules. This is deliberate variety, not uniform independent sampling. Five-shot/assessment pools and Par-3 Course include new families for profiles marked `challengeVersion: 'challenge-v1'`. Existing saved schedules and unmarked factory profiles retain their old pools.

One quarter of new learning rounds (seed modulo four) pair their two approach decisions at the end: same hole, same draws and weather, front then back flag. Safe flag candidates need three yards of boundary clearance. The first is labeled Flag challenge; the second Same hole. The goal is to reconsider direction/carry, not assume that following the flag is always better. Assessment and course play do not get this guided pairing. Broader paired wind/profile challenges and heavy-rough environments remain later work.

## Random conditions

Random is a **selection policy**, not a new physics category. `conditionsFor('random', seed)` deterministically chooses Easy, Medium or Hard with approximately equal probabilities, then uses the existing wind/firmness generator for that level. Calm is still calm/normal ground; other levels retain existing bounded wind speeds and ground choices. A sequence need not contain all three levels, and adjacent holes can match.

The setting is available in practice, assessment setup, and course setup. Each new scenario/hole gets its own seeded conditions. Existing fixed-difficulty assessments still use one common weather setting; Random assessments vary by slot. Paired flag exercises intentionally reuse conditions to isolate the flag change. Retrying, re-teeing, comparing, and resuming do not reroll a hole's weather.

Random-round schedules store concrete Easy/Medium/Hard conditions. Profile/schedule validation and backups support the Random policy. Free-practice snapshots now remember their selected difficulty so resuming after another mode restores it. Old snapshots without the field remain readable.

Completed random rounds archive each decision's actual difficulty. Dashboard decision breakdowns use that actual difficulty, while whole-round results retain the Random label. Assessment baseline matching also distinguishes the challenge-pool version; results from different content policies are not silently treated as the same baseline.

## Verification

- Seed sweeps check creek landing options, actual three-sided water, valid boundaries/pins/hazards, no unexpected fallbacks, and family-repeat avoidance.
- Random generators/schedules are bounded, deterministic, varied, readable after saving, and supported by difficulty statistics.
- Paired slots preserve terrain, weather and draw seeds while changing safe flag location.
- Existing condition, round, course, dashboard, save/backup and green tests remain relevant.
- Chromium checks include desktop/phone/fullscreen, actual commits and retry, paired progression/resumption and Random Par-3 setup. Hosted deployment and physical-device certification are separate steps.
