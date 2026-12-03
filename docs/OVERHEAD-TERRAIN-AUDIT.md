# Bird’s-eye terrain audit — 17.18.35

Reviewed terrain layers across woodland, desert, links, coastal and irregular-green examples, with phone/desktop overhead and fullscreen checks.

| Layer | Finding and action |
|---|---|
| Sand | Sharp polygon corners remained. New v6 holes round the canonical bunker outline; both scoring and sand mesh use it. Mesh-area checks ensure sand fills to the rim, without a separate transparent inner border. Sand colors/depth treatment remain intact. |
| Water | v5 natural banks remain unchanged. Water rendering/scoring share the same shape. |
| Recovery grass / gravel | Isolated patches and converted Links footprints had hard corners. New v6 outlines get bounded rounding; textures remain clipped to that exact area. Costs, eligibility and environment-specific materials are unchanged. |
| Woods | New v6 scored footprints get the same bounded rounding. Overhead adds irregular canopy clusters clipped to the footprint. Crowns are scenery, not individual scored/collision objects. Treeless links gets no crowns. |
| Greens / fringe | Keep the existing oval/angled/pear/kidney/L geometry. Putting surface, model, fringe and mowing use the shared boundary. Do not round away deliberate cutouts or reshape the flag. |
| Fairway / mowing | Preserve strategic bends, narrow landing areas and their measured widths. Bands remain clipped to the scored polygon. No unscored smoothing is painted across edges. |
| OB / distance grid / labels / shot overlays | Straight boundaries/grid are deliberate aids. Keep existing dimensions, outcome colors, aim markers and shot patterns. Larger hazard labels and compact green map remain. |

Fresh layouts use `variety-v6`: v5 natural water → unchanged recovery policy → constrained bunker/wood/recovery rounding. Rounded footprints stay inside the previous footprint and retain at least 92% of their area; smaller curves are tried if needed. No fairway, green, flag or water geometry changes relative to v5. Sand, lie classification, rollout entry and optimization consume the same canonical polygon. No penalty/recovery-cost coefficients, dispersion or grading rules change.

New Practice, learning, assessment, Par-3 and club-trial holes use v6. Fixed content-review examples and current teaching scenes use matching terrain. Existing null/v1/v2/v3/v4/v5 saved holes retain their original boundaries and results; the canopy decoration can appear on them without changing scoring. Start a fresh session to see new bunker outlines. Existing saves/backup/private hosting remain supported.

Validation includes seeded shape/placement sweeps, full sand mesh coverage/containment, deterministic generation, unchanged green/fairway/water geometry and retained cost/density metadata. Independent prior-source comparison: 240 old layouts and 20 complete 4,000-shot v5 evaluations match exactly. Existing lesson/introduction, water, course, backup and Practice-session checks pass. Browser checks cover normal/fullscreen overhead for bunker/water, woodland recovery, desert scrub, treeless links and irregular greens at desktop/phone widths. Physical-device and hosted verification are separate. Existing model limits (estimated recovery costs, no airborne tree collision and distance-only putting) remain.
