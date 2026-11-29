# Green boundary accuracy and future shape contract — v17.18.24

## What changed now

The fixed preview's front/back now mean the nearest and farthest points on the actual ellipse boundary, measured horizontally from the ball. They are no longer intersections of a line through the green center. Flag distance/location is unchanged. The same boundary results supply both numbers and leader endpoints in the miniature.

For the left/right tilted examples, displayed Front/Flag/Back change from 137/170/173 to **132/170/179 yd**. The wide example changes from 142/163/168 to **140/163/171 yd**. These are corrected measurement definitions, not changes to the actual green or shot outcomes.

`greenBoundaryExtremes` considers sampled local minima/maxima on the ellipse and numerically refines each before selecting the global nearest/farthest. It supports translated/rotated ellipses and an explicit player origin. Invalid geometry and unsupported declared geometry types are rejected. Current preview origin is the player at (0,0), in yards. These remain 2D terrain distances, not wind/elevation-adjusted carry instructions.

`greenBoundaryYardages` is the new explicit API used by the preview readout and its labeled details. Existing `greenYardages` keeps the legacy center-line definition for normal play and saved/reference scenarios until that display is deliberately integrated. No grading, geometry, physics, model version or storage format changed.

## Checks

- Boundary points lie on the actual ellipse and their reported distances equal distance from the player.
- Dense independent checks (12,000 perimeter samples per case/origin) verify that no sampled point is nearer/farther, covering fixed tilted examples, circles, offset/elongated greens and nonzero player origins. Circle cases also have analytic distance checks.
- Miniature world endpoints match the new boundary API; rendered leader endpoints match the miniature's projected points. Flag values stay identical and the old API remains available.
- Geometry/readout/guidance, syntax and packaged-asset checks passed. Chromium readout sweep passed three examples, three winds, normal/fullscreen and four viewport sizes, with aim independence and preserved storage. A phone screenshot of the corrected leader lines was visually reviewed.

No live deployment or physical-device certification. Merge `feature/true-green-edges` into Work's latest hosted source while preserving its changes/private access, rebuild assets and deploy to the existing private site.

## What is NOT supported yet

Actual geometry is still ellipse-based. Kidney/L-shaped/polygonal greens are not enabled. The new distance helper is not an arbitrary-shape engine, and drawing a different miniature alone would not make its scoring correct.

## Required before any irregular shape is enabled

| Area | Requirement |
| --- | --- |
| One boundary source | Store a type-tagged, versioned playable boundary in yard coordinates. Any curve approximation needs a defined error tolerance. Never substitute an oval just because a consumer lacks support. |
| Inside/outside and outline | The course artwork, miniature, shot lie classification and putting surface must use that boundary, including concave notches. Define consistent edge behavior. |
| True distances | Find the nearest/farthest points over the entire boundary from the same player origin. For polygons, check segment projections as well as vertices; do not reuse ellipse-specific refinement blindly. |
| Flag generation | Generate flags safely inside the real playable surface, avoiding notches, hazards and accidental off-green placement. |
| Terrain and picking | Update surface meshes, picking, fringe, mowing clips, normal/fullscreen/overhead views and camera bounds together. Existing main-app shoulder/camera helpers still assume ellipse radii. |
| Hazard/scenery clearance | Validate all hazard edges, vegetation setbacks and fairway/green joins against the actual boundary. A concave shape needs more than an oval bounding box. |
| Target search and scoring | Keep valid reachable candidates across the real footprint and bailout area. Confirm green/rough/hazard outcomes and descriptions agree with the picture. Shape support does not itself add putting-break or elevation physics. |
| Compatibility | Version new generation/geometry and define the display-distance policy. Preserve saved rounds and fixed teaching/research examples. |
| Reference examples | Review fixed rotated ovals, kidney and L-shaped cases, including notches, edge flags, mirrored/offset layouts and short/long misses. Test invalid/self-crossing outlines before broad randomization. |

Next: review the corrected miniature, then build the shared irregular-shape foundation and a fixed kidney example before enabling randomized irregular greens. Normal-game integration of the information widget is a separate approval/review step.
