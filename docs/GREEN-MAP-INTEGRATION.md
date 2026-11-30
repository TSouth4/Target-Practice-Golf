# Green map integration — 17.18.26

The compact preview map is now shared by the main playable course viewport: unlimited practice, five-shot rounds, assessments, Par-3 Course and interactive lesson stages. Explanatory lesson illustrations and Introduction retain their authored visuals.

The readout uses `greenWindMarkup` and `greenReadoutDescription`, based only on the active scenario and conditions. It never accepts aim, outcomes, grades or benchmark targets. Shape, flag and true closest/farthest boundary points come from the same geometry helpers as the approved preview. Existing ellipse support (including rotation) applies; irregular greens remain future work under GREEN-SHAPE-CONTRACT.md.

The transparent bordered overlay is at the upper right. Old yardage/weather tiles and duplicated eye-level green callouts are hidden/removed. Dogleg and hazard distances remain. Hazard labels move below the map when they share its horizontal space. The map remains available during review without revealing assessment feedback.

Activate with tap, click, Enter or Space for labeled Front/Flag/Back distances, full wind direction and ground firmness. Escape closes details before leaving immersive mode. Map gestures do not set aim. Settings/hole/shot transitions close the details. No new saved fields, calculations or grades are introduced by this UI change; the 17.18.25 coaching feature is retained.

Automated checks cover geometry and readout helpers, interaction flows, and Chromium desktop/phone layouts across playable modes in normal/immersive views. Screenshots are local review artifacts; hosted deployment remains Work’s separate step.
