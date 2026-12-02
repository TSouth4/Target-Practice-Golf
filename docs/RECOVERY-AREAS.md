# Recovery areas and Scottish links — 17.18.32

## New content

New layouts use `variety-v3`, wrapping the unchanged v2 green/hole generator with a seeded recovery policy. Old null/v1/v2 layouts retain their original scored geometry and costs. Environment and actual Easy/Medium/Hard conditions are inputs to the v3 wrapper and part of the app scene-cache key. Random mode uses the concrete level already saved for that hole. Retry/resume restores the same environment, seed and conditions.

Ordinary environments get occasional isolated patches on Medium and Hard, never Easy. Medium attempts patches on one quarter of seeds; Hard on half. Candidates must fit in ordinary rough, outside fairway/green, hazards and OB. Actual prevalence is lower where patches cannot fit. One sweep found 218 of 800 Hard woodland layouts with a patch (27.25%); this is not a universal quota. Labels/materials vary: Heavy rough (woodland), Native grasses (coastal/lake/ocean), Long grass + scrub (mountain), Scrub + gravel (desert).

Scottish links is a new environment with dune scenery and no trees. In v3 links, all tree/recovery footprints become scored rough, and vegetation rendering returns no trees. Medium/Hard use heavy native grass; Easy keeps ordinary native rough. Links is offered automatically only for supported v3 scenes/new Par-3 rounds and has a guaranteed fixed review example. Round environments remain fixed throughout a course.

## Model policy and limits

Heavy rough remains an ordinary `rough` outcome category. It does not add a penalty stroke, OB, lost ball, or forced re-tee. The harder recovery multiplies the existing rough-versus-fairway expected-stroke difference by **1.7 on Medium** and **2.3 on Hard**. These are authored teaching estimates, not measured fescue/desert or handicap-specific benchmarks. Custom rough offsets are included in the difference. These values require owner/model review before making accuracy claims. A future calibration must use a new recovery/layout policy version rather than rewriting saved v3 behavior.

Surface rollout stops when a ball lands in or rolls into a heavy patch. Grass artwork is decorative and has no airborne collision effect. Native grass and scrub use the same current recovery-cost policy; stone ricochets, unplayable lies and lost-ball probabilities are not modeled.

Evaluation, target optimization and Par-3 aggregate finishing use the same `remaining` cost at the actual final position. Par-3 finishing identifies a recovery from the area's label. Heavy rough stays in the rough-colored outcome bucket; the legend and scenario description explain it. Terrain textures/labels use the scored polygon, with no blades drawn over water or other lies. The existing distance-only putting and historical Tour-reference limitations remain.

Layout version is now included in assessment matching so v2 and v3 assessments are not silently treated as the same baseline. The model identifier is retained because prior layout results are unchanged; new cost behavior is gated by explicit v3 geometry/metadata. Profile comparison and progress trend settings already preserve full profile snapshots.

## Fixed review examples

Menu → **New content + review examples** opens `review-examples.html`. Its seven links launch the actual app with fixed scenario/profile/conditions: diagonal creek, narrowing fairway, peninsula, L-shaped cutout, wooded heavy rough, Scottish links and desert scrub. Each starts with questions, then allows the usual commit/reveal/compare flow. Reset example restores the starting case. The next-random-hole control is hidden to avoid mismatching a fixed prompt with a different hole.

`review-boot.js` installs in-memory storage before importing the app. It never reads/writes the real browser saves. Return links restore the normal app's storage realm. These examples are review questions, not endorsement of every generated recommendation. The cutout example explicitly asks about the unsupported putting route across a concave notch.

## Verification

Seed sweeps cover valid pins/bounds/hazards and patch eligibility, treeless links, stronger recovery without penalty, stopped rollout, matching course-finish reference and round/save validity. Existing layout/model calculations are compared with the prior source. Browser review covers all seven fixed cases at desktop/phone widths and normal/fullscreen views, a real links shot/retry, and real-storage isolation. Hosted/private access and physical-device certification remain separate.

Follow-up 17.18.33: v4 uses the same recovery policy after generating the natural peninsula shoreline. v3 saved geometry remains frozen. See [shoreline and placement checks](NATURAL-PENINSULA.md).
