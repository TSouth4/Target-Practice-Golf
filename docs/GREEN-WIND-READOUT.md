# Combined green-and-wind display — v17.18.21

Latest trial: v17.18.22 uses a transparent white-bordered overlay in normal view as well as full screen; see the follow-up below.

## Owner review

Menu → Angled green preview now combines the green outline, flag, Front/Flag/Back yardages and wind in one display. The old standalone preview yardage strip is replaced. Normal view uses a compact green band above the course; the new CSS full-screen preview uses a transparent white overlay in an upper corner. Full screen keeps carry, commit and retry controls available; Exit or Escape returns to normal. It fills the browser viewport, not the operating system's native fullscreen mode.

This is still isolated to the fixed preview. Normal game panels, Home, the existing logo, rounds, progress and scoring rules are unchanged. Production integration comes after owner review.

## Information boundary

`green-wind-readout.js` accepts only scene geometry and conditions. It does not receive aim, dispersion, selected club, results or a recommended target. The diagram is not an aiming control. Its outline and flag are drawn from actual geometry. Leaders connect the numeric labels to the actual measured points; on angled greens those points need not be the geometric tips. Front/back retain the existing ball-to-green-center-line definition.

The diagram is oriented along the ball-to-green-center direction. Wind is transformed into that same player-relative frame. The arrow points where air is moving: up toward the green, right to the player's right. Calm has no arrow; nonzero wind shows rounded mph. Tapping or keyboard-activating the wind region gives a plain description, without moving aim. Fullscreen hides offscreen controls from visual/tab navigation and retains visible exit controls and focus.

## Honest wind examples

The preview starts calm, preserving earlier examples. A Wind example selector adds fixed 8 mph right/toward-green and left/toward-player cases with normal ground. The same wind values are passed into the existing evaluator: the arrow is not a cosmetic wind label over calm shots. Changing wind resets the preview result. Existing wind/dispersion formulas and grading assumptions were not altered. Examples are not stored anywhere.

## Verification

- Unit checks: actual yardages/pins, geometry immutability, no aiming/result/dispersion markup, calm handling, cardinal wind directions/mph, player-relative rotation and consistency with existing wind calculations.
- Existing geometry and conditions tests passed. Existing angled-preview browser checks passed across all examples and both views, including simulations, toggles and saved-data preservation.
- Dedicated Chromium sweep: three examples × three wind cases × normal/fullscreen × four viewport sizes (1440×900, 390×844, 320×740, 800×360): 72 combinations. Checked unchanged diagram after altering aim/carry, no invalid SVG or overflow, transparent fullscreen background, target-marker clearance, Escape, wind explanation without aim changes, and unchanged local storage. Three wind-on simulations completed at phone width. Normal/fullscreen phone screenshots were visually reviewed.
- Full syntax, complete asset preparation (53 files) and packaged-asset integrity checks passed.

No live deployment or physical-device/Safari certification. The original preview still offers overhead geometry inspection before shooting; this does not change normal play's view rules. Actual overlay legibility and preferred size need owner feedback.

Merge `feature/green-wind-readout` into Work's latest hosted source while preserving Work changes/private access; rebuild assets and deploy to the existing private site. Review Menu → Angled green preview, choose a wind example, and try Full screen. Existing mowing/scenery toggles remain available.


## Transparent overlay in both layouts — v17.18.22

The separate filled normal-view band is removed. Both layouts now place the outline/flag/yardages/wind directly over the course with no filled panel, a thin white rounded border and restrained shadow for contrast. Normal view's Full screen button moves to the lower-right corner; Exit remains at the top in full screen.

Narrow normal views include extra sky/background framing above the existing scene so the information can stay readable without covering the green. This changes SVG framing, not camera height, terrain, playable coordinates, yardages or shot calculations. Resizing and exiting full screen restore the appropriate frame. Click-to-direction conversion continues using the SVG transform.

Checks: unit geometry/readout and syntax checks passed. The dedicated browser sweep passed normal/fullscreen layouts for three examples and three wind cases at desktop, phone, narrow phone and landscape sizes. It verifies transparent backgrounds, overlay containment in the course, clearance from the actual rendered green and Full screen button, unchanged diagram after aim changes, wind explanations, Escape and preserved storage. Existing eye-level/overhead preview checks passed too, with clearance checks for the overhead green. Normal/fullscreen phone screenshots were visually reviewed. Packaged asset integrity passed. No normal-game integration or deployment was performed.

Merge `feature/transparent-green-overlay` into Work's latest hosted source, preserving its changes/private access, rebuild assets and deploy to the existing private site. Review Menu → Angled green preview in both layouts.
