# Stock club selection trial — 17.18.27

Menu → Club selection test opens `club-test.html`, generated from the same app shell and hashed assets by `npm run prepare:assets`. The trial keeps the normal course rendering, green map, scenarios, standard handicap profiles, conditions, aiming, simulation, results, retry and next-hole flow. The distance slider is hidden and replaced with a stock-club selector. This is unrestricted practice only, not a replacement for the existing modes.

Distances and spread come from the current illustrative training bag. Tee/approach eligibility and rollout are unchanged. No partial swings or custom bags are offered in this trial. Carry is the club's existing reference value, not a promise for every shot and not a new empirically validated distance definition. The existing symmetric dispersion remains unchanged.

A trial-only `stockOnly` flag snaps targets to the nearest offered stock carry. Direction changes preserve that carry. The trial benchmark enumerates the same stock clubs over a 2-yard lateral aim grid, using the same seeded 4,000 draws and expected-stroke costs. It cannot recommend a partial-club yardage. Normal optimization and model behavior remain unchanged when the flag is absent. Continuous-axis coaching diagnosis is skipped for this isolated discrete experiment.

The trial boot replaces localStorage with an in-memory implementation **before importing the app**. It never reads or writes the user's real saves. Refreshing discards the session. No experimental result enters real progress or rounds. The back link opens the normal app. The trial navigation does not offer learning rounds, assessment or custom-shot editing.

Tests cover stock carry/spread/reach, feasible comparison targets, default calculation parity, desktop/phone controls and full screen, actual shots/retry, and checking real browser storage after returning to the normal page.

Review whether choosing a club makes direction/distance decisions clearer, whether gaps create meaningful trade-offs, and whether the selector is comfortable on a phone. Keep this experimental until reviewed; no switch to normal modes is implied.
