# Mobile fullscreen cleanup — 17.18.36

Changes are scoped to portrait fullscreen at widths up to 760px. The external Work/hosting close/share/composer bars are outside the app's control. The app uses the viewport made available to it.

- Compact par/distance heading and 44px Exit/Zoom/View controls. Secondary profile and shot-type captions are hidden here; exit fullscreen to change the existing player/mode settings.
- Transparent green/wind map reduced to 108px wide, positioned immediately below the controls. Tap still opens labeled front/flag/back distances and ground conditions.
- Carry becomes a horizontal bottom bar, above a shorter primary-action row. Slider direction is restored to normal left-to-right; the same carry input/model is used. Club and rollout captions move into a Details disclosure. The control remains accessible before aiming.
- Remove hazard-label rectangles in portrait fullscreen. Keep white text with a dark halo and colored leaders. OB retains a small left/right label and boundary line; tap or keyboard activation still reveals its full measured distance.
- Hazard label columns follow the actual fullscreen SVG bounds. Right labels no longer reserve a tall vertical carry panel.
- Eye-level framing is modestly tighter and centers the horizon for portrait viewing. Frame changes interpolate through the existing eye-to-overhead transition; zoom and ground picking continue to use the SVG transform. Scored geometry and shot calculation are unchanged.
- Learning status, Par-3 score controls and dogleg readouts remain available beside the smaller map. Existing feedback/retry flow is retained. Landscape, desktop and non-fullscreen carry controls are outside the new CSS scope.

Verification: headless Chromium at 320×640, 390×844 and 430×740 checks no horizontal overflow, header/map separation, horizontal carry slider, action-bar clearance, optional carry details, hidden label borders, OB distance accessibility, aim/commit/retry and exit. Additional Par-3 browser checks cover score/map separation and selected-ball review. Existing carry, zoom, intended-carry, Practice-session and lesson tests cover controls and saves. Hosted and physical-phone verification remain separate.
