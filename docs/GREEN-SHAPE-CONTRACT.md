# Shared green shapes — 17.18.28

Update in 17.18.32: new layout v3 wraps the same v2 green boundaries and adds environment/difficulty-specific recovery areas. V2 boundary generation remains unchanged. See [recovery notes](RECOVERY-AREAS.md).

## Enabled

New layouts use `variety-v2`. Seed slots offer kidney, pear, rounded L, three angled-oval slots and two original-oval slots. A shape that does not fit safely keeps the previously validated green. This is a deterministic mix, not a guaranteed quota per round. Original balanced/wide/deep dimensions still vary.

Missing layout versions and `variety-v1` retain their previous generation paths. Existing saved rounds and practice snapshots keep their layout version. New rounds and fresh holes opt into v2. Fixed Introduction, lesson and research examples remain unchanged. Standard dispersion, wind, rollout and stroke-cost assumptions are unchanged.

## One boundary

Ellipses retain their established x/y/rx/ry representation and optional rotation in radians. Irregular greens use `geometryType: 'polygon'`, `boundaryVersion: 1`, and a counterclockwise `boundary` of local yard offsets around x/y, transformed by the same rotation. The stored polygon is the canonical playable surface; no consumer substitutes an ellipse or an imagined underlying smooth curve. Kidney/pear use 40 authored vertices. Rounded L corners are authored as sampled quadratic arcs; their resulting vertices define the scored boundary.

The polygon must be finite, simple, nondegenerate, and strictly star-shaped with its center in the kernel. These restrictions make radial surface meshes safe for concave outlines. Arbitrary polygons with off-center kernels, holes, disconnected lobes and self-crossings are unsupported and rejected. Future geometry types need explicit consumer support.

- Classification uses the exact polygon, with boundary points included and a small floating-point tolerance. Local bounding boxes speed up rejection of far-away shots.
- Relief meshes/picking include every vertex direction, so triangles do not bridge concave cutouts. Interior relief remains illustrative; a hidden rear surface can be occluded from the ground-level view.
- Main course fringe, putting surface, mowing clip, miniature and flag all use shared geometry. Fringe is decorative and not scored as green. Mowing follows orientation and is clipped to the actual outline.
- Polygon front/back measurements check nearest points on every segment and farthest vertices, including nonzero player origins. Ellipse measurements retain their refined exact-extreme method. The miniature's leaders and yardages use the same points.
- Flags prefer their prior relative angular position, but require at least three yards of boundary clearance; alternatives inside the lobes are checked when a notch makes that impossible. The entire surface must clear hazards, woods and OB; unsuccessful candidates fall back to the validated original. Fairway/shoreline scenery and review framing use transformed bounds.
- The existing reachable target search evaluates actual lies on the new boundary; no new grading thresholds, putting physics or elevation effects are introduced. Putting costs remain the existing distance-based reference: they do not simulate a path across a concave notch, green contours or break. Include opposite-lobe shots in the next model review rather than treating shape support as putting-route validation.

The regular map uses true nearest/farthest boundary distances. Legacy `greenYardages` remains unchanged for old ovals; for polygons it delegates to actual boundary yardages.

## Validation

- Independent inside/outside checks, L-notch scoring/relief/hazard checks, exact segment-extreme bounds, interior surface picking and invalid geometry rejection.
- Generation sweep across every scenario and 64 seeds: valid flags, hazards, bounds and reachable targets; all five forms observed. Broader existing generator and save/backup checks also run.
- Compared 96 null/v1 layouts against source commit b6b6f12, with exact geometry equality. For 32 of those cases, complete 4,000-shot outcomes/costs also matched exactly.
- Chromium checks cover six fixed examples, three wind cases, desktop/phone/landscape, normal/fullscreen, readout privacy and storage. Actual main-app checks cover all four new forms in desktop/phone normal/fullscreen, plus a real shot/review. Device certification and hosted deployment remain separate.

Menu → Green shape preview contains repeatable angled, kidney, pear and L examples without saved results. Use these to discuss readability before expanding shapes further.
