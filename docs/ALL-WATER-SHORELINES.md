# Natural water throughout play — 17.18.34

New `variety-v5` layouts retain the v4 peninsula treatment and extend natural banks to all other water hazards: ponds, crossing creeks, diagonal creeks, narrowing-fairway water and long coastal/lakeside edges. The seeded curves round sharp corners and gently vary long straight banks. Changes stay small and inside the previous water footprint, retaining the overall position, diagonal crossing differences and intended strategy. Invalid/self-intersecting candidates are rejected; smaller curves are tried before falling back to the original boundary.

The actual water polygon changes, not just a decorative line. Ground-level/overhead rendering, hazard-distance measurements, lie classification, rollout contact, simulations and target optimization all consume it. Denser natural polygons use reduced mesh subdivision; triangle area/containment checks prevent missing water or filling across dry land. Water penalty/drop rules, shot spreads, grading and recovery-cost parameters are unchanged. The original designated drops and coastal relief-bank guide remain legal; this does not introduce official rules-of-golf entry-point relief simulation.

Coverage: fresh unlimited Practice, five-shot Learning Rounds, ten-shot Assessments, 18-hole Par-3 courses, stock-club trial and the fixed new-content review examples. Lessons preserve their authored green/hole layouts and apply the water treatment before calculating teaching comparisons. Introduction similarly prepares results on its naturalized fixed scene. Development-only historical prototypes/model research fixtures are not migrated.

Existing null/v1/v2/v3/v4 saved holes retain their original boundaries and deterministic results. Retry/resume does not redraw an old water body. Start a new session/round to use v5. Backups recognize v5; assessment matching already separates layout versions. Scottish links eligibility and environment-specific recovery placement remain supported. Private hosting and access settings are unchanged.

## Checks

- All scenario families, seeds 0–100: every water body receives natural banks; polygon/drop/green validation remains at the prior level. The authored seed-zero baseline contains an existing bunker/green overlap; this update does not alter that bunker.
- Non-peninsula water retains at least 85% of its old area, with sampled bank segments inside the old water footprint. Diagonal crossing and aim-line yardage tests retain their old-version coverage.
- Ground/overhead water meshes match scored polygon area and remain within the water across all families at multiple seeds.
- Direct shot outcomes agree with collected water counts and legal drops. Learning/assessment/Links-course save/resume retains v5.
- 200 null/v1/v2/v3/v4 layouts match the prior source exactly, plus 20 complete 4,000-shot v4 evaluations.
- Existing lesson, introduction, rollout, course, backup and Practice-session checks pass. Headless Chromium exercises pond, diagonal creek, coastal edge and peninsula at desktop/phone sizes, in eye-level/overhead/fullscreen views. Physical-phone and hosted checks remain separate.
