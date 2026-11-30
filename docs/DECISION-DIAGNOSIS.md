# Direction and carry coaching evidence — 17.18.25

This changes lesson recommendations, not grades, benchmark search, shot physics or outcome costs.

After the existing benchmark is calculated, two independent searches reuse the full seeded draw bank:

- Direction: vary lateral aim in 61 steps across the permitted range, preserving the target's radial distance (and therefore intended carry).
- Carry: test radial distances in 5-yard steps from 50 yards through the player's reach limit, preserving aim angle. The existing bag policy still selects the club.

Candidates respect scenario depth/lateral bounds, reach and carry limits. Improvements must exceed both 0.05 expected strokes and twice the combined standard errors. This is a conservative screening heuristic, **not a statistical confidence interval**: candidates share draws and are selected by a search. Nonfinite starting costs yield inconclusive evidence. Guides skip diagnosis. Searches yield periodically in the fallback calculation path.

Each axis can show an improvement, both can, or neither can. Neither does not prove the target was ideal: a joint change may help when neither isolated change does. Search resolution can miss small improvements. These are simulator coaching clues, not measured physical swing tendencies.

Recommendations require at least two meaningful decisions for an axis. Rank qualifying axes by summed estimated improvement; if the second is within 80% of the first, describe both without naming a dominant cause. The costs are overlapping alternatives and must not be added into a total loss estimate. New rounds without a repeated issue receive no issue-specific lesson. Legacy rounds retain their existing broad recommendation behavior.

Direction routes to `room`; carry routes to `green`, or `distance` when most supported changes reduce carry; combined evidence routes to `green`. These lessons cover broad principles, not every carry-specific problem. A dedicated carry lesson remains future work. Scenario-specific coaching remains in the shot feedback; the recommendation does not invent a water/bunker explanation merely from the adjustment direction.

Optional versioned evidence is validated and preserved in saved round answers, completed-round history and backups. Existing saves without it remain valid. First answers remain immutable on retry.

Validation: focused calculation, recommendation, round/history, backup and worker/fallback tests; syntax and asset build. Live hosted and phone visual QA are not claimed by these checks.
