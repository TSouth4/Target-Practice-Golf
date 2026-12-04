# Mobile play polish — 17.18.37

Follow-up to phone screenshots after 17.18.36:

- Portrait fullscreen par/yardage sits directly over the scene as white text with a dark shadow. The heading, view-toggle wrapper and control container have no white fill. Controls retain 44px targets, fine translucent borders, keyboard focus and hover/pressed feedback.
- All mobile course views use a 108px green/wind map. Normal mode retains its existing player settings and controls outside the course; fullscreen retains the compact bottom carry/action arrangement.
- Mobile hazard labels use stable left/right rails with short, consistent pixel sizes, subtle dark backing, colored leaders and non-overlapping rows. Fullscreen no longer scatters OB labels in the sky according to hazard-anchor coordinates. OB left/right remains visible; activate for the measured distance.
- At most two terrain labels plus OB appear per side. If a side has more, **All distances** opens a scrollable labeled list containing every original measured distance. This avoids hiding information behind a crowded course. The drawer appears only when needed; names and full measurement wording remain accessible.
- Eye-level view uses a modestly tighter crop: 720 SVG units across portrait fullscreen, 820 across normal mobile. Normal view also reduces unused sky. Fullscreen crop interpolates through the existing eye-to-overhead transition. World coordinates, canonical boundaries, wind, scoring, saved rounds and recommended targets are unchanged. Aim picking uses the transformed SVG matrix. Manual zoom retains its dedicated crop.
- Desktop terrain labels and framing retain their existing behavior. Phone landscape shares the smaller map and label rails; portrait-only fullscreen heading and carry styling do not affect desktop.

Checks: headless Chromium verifies 320×640, 390×844 and 430×740, normal/fullscreen views, transparent heading/control backgrounds, map/label separation, text containment, optional carry details, hidden OB-distance accessibility, aim/commit/retry/exit, and a crowded five-hazard-side example with its complete distance drawer. Par-3 browser checks cover compact score/map controls and selected-ball review. Existing carry, zoom, Practice save and tutorial tests cover control behavior. Physical-phone and hosted deployment remain separate.

The hosting app's close/share/composer bars are external to this site's layout. Cropping cannot show distant green depth like a true 3D camera; this is a restrained framing improvement, not a new perspective/physics model.
