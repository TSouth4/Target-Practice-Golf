# Mobile play polish (17.18.37)

Fullscreen heading and controls now use transparent broadcast-style treatment. Both mobile views share a smaller map and aligned, softly backed distance rails. Crowded holes offer All distances. Eye-level framing is tighter, with existing aim/zoom and scoring geometry preserved. See [scope and checks](docs/MOBILE-PLAY-POLISH.md).

# Cleaner mobile fullscreen (17.18.36)

Portrait fullscreen now uses a compact heading, smaller green map, horizontal carry bar with optional details, lighter hazard labels and less foreground/sky framing. OB distances remain available on tap; desktop and normal layouts retain their current controls. See [layout and checks](docs/MOBILE-FULLSCREEN-CLEANUP.md).

# Bird’s-eye terrain polish (17.18.35)

Fresh holes now round bunker and recovery-area boundaries as well as water. Wooded recovery gains a clipped canopy texture in overhead review; sand fills its complete scored outline. Greens, deliberate fairway bends and OB/grid lines retain their existing geometry. See [audit and checks](docs/OVERHEAD-TERRAIN-AUDIT.md).

# Natural water throughout play (17.18.34)

Fresh Practice, Learning Round, Assessment and Par-3 holes now use softer pond, creek and coastal banks as well as peninsula water. Lessons and Introduction use the same matched artwork/scoring treatment. Saved older holes retain their original boundaries. See [scope and validation](docs/ALL-WATER-SHORELINES.md).

# Readable distances and natural peninsula shoreline (17.18.33)

Larger hazard-distance numbers improve phone and desktop readability. Fresh peninsula holes use a curved shoreline shared by artwork and scoring; older saved layouts stay unchanged. Recovery placement and scoring priority have been audited. See [scope and checks](docs/NATURAL-PENINSULA.md).

# Recovery areas, Scottish links and fixed review examples (17.18.32)

New v3 layouts support occasional heavy rough or environment-specific scrub, plus a treeless Scottish links environment. Menu → **New content + review examples** opens seven fixed disposable examples. Recovery costs are teaching estimates for review; normal saves and older layouts remain separate. See [recovery notes](docs/RECOVERY-AREAS.md).


New creek layouts mix straight, gentle and sharper banks in both directions. Their on-course labels measure the near/far banks along your aim line and update as you aim. Existing saved layouts remain unchanged. See [creek notes](docs/DIAGONAL-CREEKS.md).


New creek-carry, narrowing-fairway and peninsula challenges, decision-family rotation, occasional paired learning-round flags, and a Random conditions setting. Retries preserve weather; saved old rounds retain their schedules. See [challenge notes](docs/CHALLENGE-VARIETY.md).


Bunker, water and OB labels now use white outlined borders and text with a dark readability halo, matching the green map. Colored leader lines, distances, placement and interaction stay the same.


New layouts mix angled ovals, kidney, pear and rounded L-shaped greens. The course, scoring and miniature share each actual boundary. Existing saved layouts retain their original greens. Menu → **Green shape preview** provides fixed examples. See [shape contract and validation](docs/GREEN-SHAPE-CONTRACT.md).


Menu → **Club selection test** opens a session-only practice page with stock clubs instead of the carry slider. Normal modes and browser saves stay separate. See [trial notes](docs/STOCK-CLUB-TRIAL.md).


The preview’s transparent green outline, flag, true front/back yardages and wind now appear in the main course viewport. Tap for labeled distances and ground firmness. No aim or comparison appears in the map. See [integration notes](docs/GREEN-MAP-INTEGRATION.md).


New round recommendations compare direction changes at fixed carry and carry changes at fixed direction. Grades are unchanged. See [diagnosis notes](docs/DECISION-DIAGNOSIS.md).

The fixed preview now labels the true nearest/farthest boundary points, with numbers and leader endpoints from the same geometry. Flag location and shot scoring are unchanged. Irregular shapes remain pending shared-boundary support. See [checks and requirements](docs/GREEN-SHAPE-CONTRACT.md).

# Compact green information overlay (17.18.23)

The preview corner display is narrower, with numeric distance leaders and wind below the green. Tap for full distance labels; camera, scoring and saved data are unchanged. See [follow-up notes](docs/GREEN-WIND-READOUT.md).

# Transparent green information overlay (17.18.22)

The fixed preview overlays the white green/yardage/wind display directly on the course in both layouts, with no fill and a thin white border. Phone framing reserves space above the green. Playable geometry and scoring are unchanged. See [follow-up notes](docs/GREEN-WIND-READOUT.md).

# Combined green-and-wind preview (17.18.21)

The angled-green preview now combines shape, flag, yardages and actual wind in a compact band, with a transparent full-screen layout. The diagram shows no aim or shot pattern. Normal game panels remain unchanged. See [review instructions](docs/GREEN-WIND-READOUT.md).

# Refreshed Home screen (17.18.20)

Home keeps the existing logo and adds a clearer starting/continue action, compact course artwork, simpler session choices and a real recent-progress summary with an empty state. All modes and saved rounds remain available. See [behavior and checks](docs/HOME-REFRESH.md).

# Narrower bands and green scenery trial (17.18.19)

The isolated angled-green preview has twice as many mowing bands plus optional background trees/rough texture. Use the two checkboxes to compare. Geometry, camera and scoring stay unchanged. See [trial notes](docs/ANGLED-GREEN-PREVIEW.md).

# Angled-green mowing-band trial (17.18.18)

The isolated preview adds subtle mowing bands aligned with each green and a checkbox for on/off comparison. Camera, terrain, yardages, scoring and normal games are unchanged. See [trial notes](docs/ANGLED-GREEN-PREVIEW.md).

# Clearer angled-green edge (17.18.17)

The isolated angled-green preview now has a more contrasting fringe and a screen-size-stable putting-surface edge. Camera, green geometry, yardages and scoring stay unchanged. See [preview notes](docs/ANGLED-GREEN-PREVIEW.md).

# Fixed angled-green preview (17.18.16)

Menu → Angled green preview opens three fixed, ungraded examples with eye-level/overhead inspection and the existing shot simulator. Normal rounds and saved layouts are unchanged. See [review instructions and checks](docs/ANGLED-GREEN-PREVIEW.md).

# Visible save failures (17.18.15)

A persistent warning now explains when browser saving fails, offers retry and backup, and clears after all pending writes succeed. Play can continue without restarting or duplicating results. See [behavior and verification](docs/SAVE-FAILURE-RECOVERY.md).

> **Current source:** this branch contains app **17.18.32**. See the [maintenance audit](docs/MAINTENANCE-AUDIT.md) for verified source, recovery findings and remaining checks. Older version sections below are historical. The latest hosted version has not been independently confirmed; merge into Work’s latest source while preserving hosted changes. Do not assume a default `main` download is current.

# More varied hole layouts (17.18.14)

New games mix gentle/moderate bends, balanced/wide/deep oval greens, and occasional back bunkers or recovery areas. Saved rounds retain their original geometry; fixed teaching and research examples stay unchanged. See [scope and verification](docs/HOLE-VARIETY.md).

# Mobile hazard labels (17.18.13)

Phone hazard labels use two lines so full distances fit. OB labels include left/right context, with stronger background contrast and spacing between labels. Terrain distances, scoring and shot behavior are unchanged. See [review](docs/MOBILE-HAZARD-READABILITY-REVIEW.md).

# Clearer lesson language (17.18.12)

Lessons now use shorter explanations and define golf terms before using them. Penalty rules, reference numbers, fixed examples and scoring stay unchanged. See [scope and checks](docs/LESSON-LANGUAGE-REVIEW.md).

# Introduction refinements (17.18.11)

Intro example flights now remain visible instead of fading into dots. The move-target button disappears after use, and the final slide introduces the assessment as a baseline of current decisions and tendencies. Scoring, model assumptions and saved rounds are unchanged.

# Game-style introduction visuals (17.18.10)

Introduction now uses the game's ground-level perspective, course artwork and tracer trajectories. One ideal shot → one miss →24 example flights →100 finishing dots, with the same misses moving when the target changes. The hole stays fixed and illustrations remain ungraded. See [scope and checks](docs/INTRO-GAME-POV.md).

# Purpose-first visual introduction (17.18.9)

The Introduction now starts with one hoped-for shot, one miss, 100 possible finishes, and an interactive move of the whole shot pattern. It then teaches direction/carry/commit and leads to assessment setup. These are ungraded authored illustrations; game scoring and saved rounds are unchanged. Returning users can replay Introduction from Home/Menu. See [flow and verification](docs/INTRO-SHOT-PATTERN-STORY.md).

# Clearer expanded feedback (17.18.8)

See details now explains Your decision → Why the comparison scores better → The difference. It shows one comparison table; technical metrics and limitations are under Calculation notes and limits. Repeated scores and paragraphs are removed from view. Initial feedback and scoring are unchanged. See [scope and verification](docs/THREE-PART-FEEDBACK.md).

# Plain-language feedback (17.18.7)

Practice, learning rounds, completed assessment shot reviews and Par-3 results now lead with short beginner-friendly comments. Existing scores and verdicts stay; analytical explanations and statistics are expandable under See details. The assessment setup explains that feedback arrives after shot 10. Scoring/model assumptions, private access and saved outcomes are unchanged. See [scope and checks](docs/BEGINNER-FEEDBACK.md).

# Experimental dispersion comparison (17.18.6)

Open `dispersion-prototype.html` to compare the current symmetric carry pattern, a shifted reference, and an illustrative good-contact/short-mishit mixture. Six hole/profile combinations hold club choice and random samples fixed. Switch between the same target and each pattern's best sampled target. Links are on the existing model-review and club-comparison pages. Normal gameplay/scoring is unchanged. See [review instructions](docs/DISPERSION-PROTOTYPE.md).

# Saved club assumptions and comparison prototype (17.18.5)

Standard learning rounds, assessments and Par-3 rounds now save their stock club distances, spreads and flight assumptions. Legacy rounds receive a frozen compatibility snapshot when loaded. The modeled club is named beside the player settings. Current scoring and automatic club selection are unchanged.

Open `club-selection-prototype.html` beside the app to compare feasible club-and-target pairs for the two owner examples. It is an isolated diagnostic, not a new scoring mode. See [scope, assumptions and checks](docs/CLUB-SELECTION-IMPLEMENTATION.md).

# Two owner model-review examples (17.18.4)

An isolated read-only page compares fixed long Par-3 and sharp-dogleg targets. Open `model-owner-review.html` on the preview/host, without changing normal game modes or saved progress. See [findings and questions](docs/TWO-MODEL-EXAMPLES.md). No scoring changes were made.

# Fullscreen hazard-label clearance (17.18.3)

Right-side hazard labels now stay clear of the Intended Carry bar on desktop fullscreen views, including after resize or target zoom. Distances, targets and scoring are unchanged. See [scope and checks](docs/FULLSCREEN-HAZARD-CLEARANCE.md).

# Desktop fullscreen yardages (17.18.2)

Front / Flag / Back now form a balanced top strip on desktop fullscreen views. Dogleg corner/runout facts have a separate row, preserving legible green distances. Phone layouts and normal views stay unchanged. See [scope and checks](docs/DESKTOP-FULLSCREEN-YARDAGES.md).

# Hosted source reconciled (17.18.1)

The GitHub source now includes Work’s startup/cache safeguards, heavy-rough visual preview and phone/full-screen spacing fixes. Before local preview or packaging, run `npm run prepare:assets` to generate the complete matching module release; `npm test` does this automatically. No dependencies need installing. See [comparison, provenance and checks](docs/HOSTED-SOURCE-RECONCILIATION.md).

# Button polish (17.18.1)

Understated shared action styling and clearer Introduction Previous/Next controls, with comfortable tap targets and unchanged navigation. See [scope and checks](docs/BUTTON-POLISH.md).

# Optional assessment shot review (17.18.0)

Completed assessments have a collapsed View shot results section with expandable explanations. High-score verdicts acknowledge small adjustments, and play-screen essentials remain available across phone/desktop and fullscreen layouts. See [behavior and checks](docs/ASSESSMENT-SHOT-REVIEW.md).

# Fresh Practice sessions (17.17.0)

New practice starts a fresh layout; Continue practice restores your saved hole and target. Mixed varies shot order, and switching to Practice preserves an active round. See [behavior, checks and integration notes](docs/FRESH-PRACTICE-SESSIONS.md).

# Beginner wording review (17.16.2)

Targeted Introduction and Lessons edits explain golf terms and make instructions more conversational. Scoring, examples and lesson flow are unchanged. See [review and checks](docs/BEGINNER-WORDING-REVIEW.md).

# Introduction context (17.16.1)

Two opening slides explain thoughtful target selection and why direction/carry are separate choices before the existing controls practice. See [wording and verification](docs/INTRODUCTION-CONTEXT.md).

# Consistent ground rollout (17.16.0)

New games share surface-based rollout across Easy, Medium and Hard. Saved earlier rounds retain their original rules, while new-model progress stays separate. See [behavior, compatibility and fixed-case checks](docs/CONSISTENT-GROUND-ROLLOUT.md).

# Mobile full-screen foreground (17.15.1)

Short grass now continues behind the ball instead of exposing a large rough-colored block on tall phone screens. The extra rough strip under the tee is removed. See [scope and checks](docs/MOBILE-FOREGROUND-FIX.md).

# Integrated course graphics (17.15.0)

The approved illustrated style is now used in the main simulator. Menu → Graphics switches between Illustrated and Original for the same hole and result. Reload defaults to Illustrated. See [scope and verification](docs/INTEGRATED-COURSE-GRAPHICS.md).

# Dogleg distances and feedback clarity (17.13.0)

Doglegs now show an approximate corner distance and the fairway-edge distance along the current aim line. Decision scores stay visible beside the verdict, and the learning/assessment cost labels say Estimated strokes lost without a plus sign. See [details and verification](docs/DOGLEG-FEEDBACK-CLARITY.md). The visual refresh is included above.

# Small-pilot readiness review (17.12.1)

First-visit, phone/full-screen, saved-data recovery and blocked-storage/worker checks passed. One outdated wind caption was corrected. See the [pilot tester guide](docs/PILOT-TESTER-GUIDE.md) and [review evidence and remaining manual checks](docs/PILOT-READINESS-REVIEW.md). This does not deploy the site or enable paid membership.

# Isolated shot calculations and background execution (17.5.0)

Committed-shot calculations now live in a dedicated, deterministic module. Supported browsers run that same code in a background worker so the screen can paint and scroll while it calculates. A worker support/loading failure uses the existing page-thread calculation path. Sample count, target search, golf model, grades, feedback, mode behavior and saved data remain unchanged. The worker has bounded execution and is cleaned up after each attempt. Cached lesson guides and non-finite costs retain their existing meaning.

See [refactor design and verification](docs/SIMULATION-REFACTOR.md) and [measured responsiveness comparison](docs/WORKER-PERFORMANCE.md). Initial lesson/Introduction preparation and SVG drawing remain on the page; actual-device and production-host checks are still pending. The 17.4 long-par-3 mix is included. The owner's wording-review snapshot is unchanged.

Validation: all 203 automated tests and syntax checks passed. Real Chromium module-worker/fallback comparisons passed at desktop and phone widths across practice, learning rounds, assessment and par-3 modes, with full-array/cached-guide/Infinity parity, retry and selected-ball persistence, worker closure and blocked-worker recovery. The 24-run timing report preserves identical grades/costs and records reduced page blocking with explicit throttling/hardware limits.

# Balanced longer par-3 mix (17.4.0)

New 18-hole par-3 rounds now mix in four or five longer holes, spread through the round, alongside the existing shorter/mid-range layouts. The same five strategic families are used: tucked flag, front water, split bunkers, bowl and creek. Longer variants keep their actual green size and hazards; this selects different existing seeded geometry rather than enlarging the green. The environment and selected difficulty/profile remain fixed for the round.

Longer-hole selection accounts for the selected handicap's approach carry range (driver excluded), or the saved custom club bag, and the hole's modeled head/tailwind. Calm longer-hole ranges are approximately 192–225 yd for scratch, 192–219 for 5 handicap, 181–206 for 10 and 176–185 for 20; exact limits vary by family. A headwind can make a physically shorter hole a long-club decision. Candidates also require a point inside the front of the green to lie within the estimated forward reach. This is an illustrative club/wind screening rule, not a guarantee of a safe carry or precise real-world flight. Very short or unusual custom bags outside the authored layouts fall back to the nearest available existing layout and may have fewer long slots; no extra club reach is invented. Ordinary tested handicap presets and representative custom bags retain four or five.

The new round version is `par3-v3-long-finish-v1`. Saved v2 18-hole rounds and v1 three-hole pilots remain readable and resume their original schedule, selected ball and score. Restarting/starting a new round uses the new mix. My Progress keeps both v2/v3 18-hole results in its averages; chart lines separate layout versions. Backups retain both. Grading, sample count, dispersion, penalties and simulated finishing formulas are unchanged. Regular practice already permits longer approaches and remains unchanged; lessons and Introduction keep their fixed examples.

Validation: all 196 automated tests and syntax checks passed. New coverage samples 192 rounds across all handicap/difficulty combinations, representative shorter/longer custom bags, a long tucked-flag strategic example, a real v2 saved-review fixture, backup round trips and preserved historical chart results. Chromium checks at 1440, 390 and 320 pixels verified a 212-yard 3-wood hole, actual shot/review persistence, scorecard yardages, old-round resume and no page overflow.

# Progress backups and performance baseline (17.3.0)

My Progress now offers Download backup and a checked, previewed Restore flow. Backups retain local histories, rounds, lesson/Introduction completion and shot settings, including an already selected par-3 ball. Restore replaces owned app data after explicit confirmation, preserves unrelated storage and attempts rollback on storage failure. A failed rollback exposes a safety download of the original in-memory data. Files are processed locally, limited to 5 MB and validated against the supported version/schema. This is manual recovery, not accounts or automatic cloud saving. See [backup instructions](docs/PROGRESS-BACKUPS.md).

A repeatable Chromium performance script now measures cold home loading, commitment-to-review time and main-thread long tasks for seeded easy tee/hard approach cases. It uses three trials each on desktop and a 390px phone viewport with CPU/network slowdown, excludes deliberate reveal animations and makes no external telemetry requests. See [performance findings](docs/PERFORMANCE-BASELINE.md) for results, limits and next priorities. Model calculations, scoring and physics are unchanged. The owner's v17.0 wording-review snapshot remains frozen.

Validation: all 191 automated tests and syntax checks passed. Chromium checks at 1440, 390 and 320 pixels covered real backup downloads, invalid-file rejection, preview/cancel without mutation, quota-failure rollback, confirmed restore/reload, retained custom settings and the same selected course ball. Performance evidence covers twelve completed cold-load/shot runs; actual iPhone/Android and production-load checks remain pending.

# Home page (17.2.0)

The app now opens on Home, with Introduction, Lessons, Practice, Par-3 Course and My Progress. Practice opens choices for unlimited practice, a five-shot learning round or a ten-shot assessment. The header logo and Home menu item return here. Active saved rounds offer Continue round; navigation home does not erase their answers or redraw a course result. The first-time Introduction recommendation appears only on Home and disappears after completion. Introduction and Lessons opened from Home return there when closed. Existing progress remains browser-local and scoring is unchanged.

My Progress clarification: the cost metric is labeled “Estimated strokes lost per 100 decisions,” without a plus sign. The same wording is used in its tee/approach and difficulty breakdowns. Calculations are unchanged.

Validation: all 186 automated tests passed, with syntax checks and Chromium navigation/layout checks at 1440, 390 and 320 pixels. Browser coverage includes new/returning entry, home/logo navigation, practice choices, lesson/introduction return, course setup cancellation and saved hard-course continuation.

# Simpler My Progress and completed-round history (17.1.0)

My Progress opens with overall average decision quality, extra modeled strokes per 100 decisions, and average completed 18-hole par-3 score relative to par. The scored-decision count is supporting text. The profile selector and early-versus-late KPI are removed. Tendencies retain counts/percentages, with a tee/approach comparison and optional difficulty breakdown. Settings are retained with results rather than requiring users to select an opaque profile ID.

Separate charts show completed five-shot learning-round averages and 18-hole course scores. Lines connect matching profile/difficulty/scoring settings; mixed settings remain visible as separate points and are identified in the breakdown. Completed assessments and recent rounds also have history lists. Retries do not enter decision averages. Existing practice first choices and completed-round first choices are deduplicated by encounter. Course choices are counted as tee decisions, with only the original choice per hole graded; ongoing course/assessment choices are added after completion. Lessons/Introduction do not enter these statistics.

Completed-round summaries are now retained separately under `target-practice-completed-rounds-v1` (latest 200), with immutable player/difficulty/club snapshots, original mode/version, decision summaries, and course totals. New rounds record the decision model and completion time. A fully answered learning round is saved even if the player leaves before pressing Next. Reload/report/restart does not duplicate a result. Three-hole pilots are retained separately and excluded from 18-hole averages. Existing completed current/latest course saves can be recovered; records with unknown historical completion times are marked as recovered. Previously overwritten rounds cannot be reconstructed. Older scoring-rule decision records remain stored but are excluded from current-rule decision KPIs.

History is still local to this browser, not an account/cloud service. Storage failures retain the current visit's results in memory and display a limitation. The original v17.0 wording-review documents remain unchanged to preserve the owner's editing references.

Validation: all 184 automated tests and syntax checks passed. Chromium checks at 1440, 390 and 320 pixels covered populated/empty dashboards, difficulty filtering, chart counts, preserved practice state and page overflow.

# Eighteen-hole par-3 rounds (17.0.0)

New par-3 rounds have 18 seeded holes (par 54), using tucked-flag, water, split-green, bowl and creek layouts. New rounds mix their variants while retaining one environment and the difficulty/profile chosen at setup. Layouts retain the pilot's reachable 175-yard maximum. Existing saved three-hole pilots remain readable and finish at three holes; starting or restarting creates an 18-hole round. The finish probability model and penalties are unchanged.

After commitment, the selected ball remains consistent through the fade and overhead transition. Normal animation pauses for 1.5 seconds after reaching overhead, then displays the simulated finish in a centered course card, such as “Simulated 2-putt for par.” Other outcomes name short-game shots, hole-outs or OB/re-tee accurately. Next hole is on the card, with detailed finish/penalty and target coaching available in its expandable section. Reduced-motion users skip timed pauses. Reload resumes the saved result without drawing a different ball or score.

Scorecards have front/back-nine tables with Out/In totals and a full-round stroke/par summary. Narrow screens scroll each table horizontally rather than expanding the page. Saved legacy pilots still show their three holes and par 9.

Validation: all 177 automated tests and syntax checks passed. Course coverage includes an actual 18-hole UI play-through, par-54 totals, five reachable hole families across 40 seeds, saved-state validation, legacy three-hole completion, OB/water handling and finish headline correctness. Browser checks at 1440/390/844 widths covered centered normal/full-screen cards, the real animation pause, selected result persistence, accessible round controls, front/back scorecards and no page overflow.

# Header logo (16.7.2)

The header now uses the supplied green/lime Target Practice design in place of the target icon and plain text. A transparent image was prepared from the supplied chat image; the header viewport removes empty margins and preserves the whole arrow. The logo scales down on phones while keeping Menu available, with an accessible text name. Other site colors are unchanged. Asset: `dist/assets/target-practice-logo.png`.

Validation: syntax and diff checks passed. Browser checks at 1440, 390 and 320 pixels confirmed the image loads, the header does not overflow, and Menu remains usable.

# Easier-to-see course flag (16.7.1)

The course flag has a taller, outlined white pole and a larger red pennant with a white edge. Phones enlarge the visual further while its base stays at the actual cup. This applies to course views throughout the app; target coordinates and scoring are unchanged. Syntax checks and eight animation/camera tests passed. Browser checks at 1440, 390 and 320 pixels confirmed the flag is visible without zoom and produced no browser errors.

# Par-3 setup and Introduction purpose (16.7.0)

New par-3 rounds and restarts open a setup dialog to choose Easy, Medium or Hard. Confirming creates the round with that difficulty snapshot; cancelling preserves the current round or report. Resuming skips setup and restores the saved profile/conditions. The active course hides Difficulty and Practice type, and difficulty cannot change even before the first shot. Wind/ground may vary from hole to hole within the chosen difficulty. The setup dialog supports keyboard focus, Escape/cancel and narrow/landscape screens.

The Introduction recommendation appears only on the practice home when incomplete, not during courses, learning rounds, assessments, lessons, reports, progress, the editor or setup. First-time visitors now begin on that practice home; existing saved rounds continue to resume. Introduction remains available in Menu.

A new first slide explains the purpose: learn course management, recognise important information and build a good target-selection habit. The walkthrough has nine slides including the existing three guided target choices. Its reading-the-hole illustration now has a visible sand bunker with a pointer and a contrasting flag on the green. Completion remains recorded on the final slide in this browser.

Validation: all 175 automated tests and JavaScript syntax checks passed. New coverage verifies pre-round selection, fixed course difficulty even before shot one, cancellation, restart/resume snapshots and home-only recommendation. Browser checks passed at desktop, 390/320-pixel phones and landscape for setup/cancel/reload, course controls and the nine-slide walkthrough.

# Introduction and phone refinements (16.6.0)

Introduction target two is now in the far-left center portion of the same green, rather than a short layup. The model verifies its expected cost is higher than the balanced target. The five following slides have distinct illustrations: carry/rollout, sampled dispersion dots, the three calculated target costs, reading distances/trouble/wind, and the Read–Choose–Commit–Review habit.

Reaching the final slide now saves completion immediately; no additional exit action is required to remove the home recommendation. Finishing, starting a learning round and entering lessons still work, and menu replay remains available. Completion remains browser-local and tied to the site address; another origin/device or cleared/blocked storage cannot inherit it. The final slide confirms whether saving succeeded. Leaving before the final slide does not count as completion.

Practice type is a Tee/Approach/Mixed dropdown beside Handicap and Difficulty on desktop; phones use two fields plus a full-width third field. The old tab row is hidden. Fixed learning rounds, assessments, courses and lessons lock this setting consistently with the former tabs.

On phones in normal mode, front/flag/back and wind/ground sit above the course instead of covering it. Compact on-course distance labels replace hazard tiles; tapping or keyboard-activating them explains the hazard range/side via the status toast, without setting an aim. Labels disappear during calculation/flights/zoom and return for review. Desktop hazard callouts and full-screen vertical carry remain. No physics or scoring coefficients changed.

Validation: 174 automated tests passed, including far-left target cost, distinct topic illustrations, completion persistence and practice-dropdown restrictions. Syntax checks passed. Browser walkthroughs passed at desktop/390/320 widths; mobile checks verified tap details without changing aim, labels hidden during flights and restored in review, no horizontal overflow, plus portrait/landscape par-3 and lesson controls. Final label size/spacing adjustments were checked again in phone browsers.

# Cleaner play screen (16.5.0)

The play screen now leads with Choose your target, compact handicap/difficulty selectors, par/distance/shot type, and the course. Green front/flag/back distances share a course overlay with a wind arrow, speed and Soft/Normal/Firm ground. Arrow direction still shows where the wind blows; the complete direction description is available to screen readers and on hover. Hazard and OB distances remain on the course. Duplicate green yardage callouts and the repeated scenario banner are hidden.

Normal mode uses a horizontal Intended carry slider immediately below the course and a full-width Commit & shoot action. Full screen retains the vertical carry bar. Shot-profile details, practice filters, additional aim controls and feedback follow the main action. Colors and the shot/scoring model are unchanged. The optional standalone Introduction remains available.

Validation: all 173 automated tests and syntax checks passed. Browser checks covered desktop, 320/390-pixel phones and landscape, horizontal/vertical carry controls, wind/ground placement, shot feedback and retry, par-3 controls/scorecard/selected-ball continuity, and guided lessons in full screen.

# Guided Introduction (16.4.0)

The Introduction is now optional and opens on its own screen. The practice home offers **Recommended: Start Quick Introduction** until completion. Leaving early keeps the recommendation available; completing hides it in this browser. Menu → Introduction always replays it. Earlier completed introductions remain recognised. Saved practice settings, paused rounds, results and progress screens return when leaving. No introduction attempts enter statistics.

Eight slides begin with three clickable targets on the same fixed tucked-flag hole: flag, an intentionally excessive layback, and the best sampled target. Each requires selecting the target and revealing its pattern before Next. A keyboard-accessible target and an equivalent button both work. All choices use the same 4,000 random draws. The pictured dots are a representative subsample for readability; percentages use all 4,000. In this example, flag aiming misses the green about 49% of the time, compared with about 16% for the sampled optimum; excessive layback leaves about 66 yards. These are modeled examples, not personal performance predictions.

The remaining slides cover intended carry, dispersion, decision scoring, reading the hole and forming good habits, with links to a learning round or lessons. This supersedes the automatic six-slide walkthrough described below. Website branding is unchanged.

Validation: 173 automated tests passed, JavaScript syntax checks passed, and Chromium walkthrough checks passed at 1440, 390 and 320 pixels, including touch-target selection, keyboard selection, completion/reload/replay and unchanged saved state/round/statistics.

# Mobile course and par-3 presentation (16.3.0)

Phone hazard distances now sit inside a wider course viewport, with named water/bunker range labels and a compact boundary readout. Front/flag/back yardages share that view; the separate hazard and target-detail boxes are hidden on phones. Intended carry is an overlay at the right. Distances are geometric forward/side distances, not wind-adjusted clearance predictions.

Phone full screen puts compact Exit/Zoom/View controls beside hole distance and Tee/Approach, moves green yardages upward and removes the repeated scenario banner. Easy's redundant calm/normal badge is hidden there; active wind and ground remain visible. Controls retain touch targets and accessible text. The full course fills the viewport.

The par-3 whole-pattern stage now highlights the actual persisted selected ball before the other dots fade; that same ball remains highlighted through overhead zoom. Comparison clouds and center/aim markers are omitted in the course selection stage to avoid looking like a different chosen ball. Scoring and selection policy are unchanged.

The scorecard uses hole columns and Yards, Par, Score and To par rows, with totals, unplayed dashes, under-par circles and over-par squares. Decision grades have their own expandable section. Introduction is included and still preserves settings/statistics.

# Introduction (16.2.0)

The first visit after this update opens a six-step Introduction: the purpose of practice, choosing direction and intended carry, reading the hole, committing and understanding 4,000 possible outcomes, judging decision quality, and adjusting/comparing to build a habit. It uses one fixed, calm 145-yard example and requires a first shot and a changed-target retry before offering a five-shot round, the golf lessons or Finish introduction.

Skip introduction is available throughout; Menu → Introduction replays it anytime. Completion or skipping is remembered in this browser under a separate key. Previous users see it once because there was no earlier introduction marker. Tutorial shots do not enter progress or round statistics. Saved settings, existing rounds, course scores, reports and progress screens are restored when leaving. Member accounts/cross-device completion are future work.

# Smooth carry guides and shoreline holes (16.1.0)

Review outlines now show the smooth 80% carry core, including wind and usual shape, before surface-dependent rollout. Dots continue to show scored final positions after rollout and hazard stopping. The legend distinguishes these meanings; scoring and stopping rules are preserved. Review framing includes both carry guides and final-position guides so the carry outline is not clipped.

Along the shoreline (tee) and Shoreline green (approach) add seeded water running down one playing side and beyond the green. These families automatically use Lakeside or Oceanfront, with a safe playable green and general-area relief beside the modeled water contact. Bunkers that obstruct the shoreline relief strip are excluded. New learning rounds and assessments each include a shoreline approach. Unlimited practice includes both families; retry preserves layout/scenery. Pacific Coast remains a separate scenery style. The current three-hole course pilot retains its existing families/environments.

# Wind, firmness and difficulty (16.0.0)

Choose Easy, Medium or Hard beside the player settings before starting a round, or before its first recorded shot. Easy keeps the previous calm simulation. Medium adds steady 3–6 mph wind; Hard adds 8–15 mph wind. Both mix soft, normal and firm ground. Wind direction/speed and ground conditions appear above the course and remain available in full screen.

Your selected target and intended carry stay fixed. Wind affects your saved usual flight after commitment, with higher shots more sensitive. Ground affects roll after landing; firm approaches can run beyond their carry landing. Feedback explains the center-flight wind movement and ground effect alongside the existing calculated target advice. Retry keeps conditions; new scenarios vary them. Assessments keep one set of conditions throughout all ten decisions. New learning rounds and courses use the selected difficulty and custom profile; recorded rounds keep their snapshots. Lessons stay calm.

This first model uses illustrative training estimates. Read [CONDITIONS-MODEL.md](CONDITIONS-MODEL.md) for calculations, surface rules, save behavior and limits. Future daily/all-time par-3 leaderboards are recorded in [PROJECT-PLAN.md](PROJECT-PLAN.md).

# Par-3 score and round controls (15.2.0)

Par-3 scores are presented relative to par: Even par, +2 or -1. The top-right course summary shows the current hole, running total to par and number of completed holes. It remains visible in full screen. An unfinished hole, including a pending OB re-tee, does not enter the total until completed.

Quit and Restart are available beside the score and on the scorecard. Quit ends the saved course and returns to practice. Restart starts a fresh randomized three-hole round with the current selected profile, reset to hole 1 and even par. Switching modes through the menu still preserves a course for later resumption; Quit explicitly ends it.

# Custom shot and menu refinement (15.1.0)

The menu has one **Create your custom shot** item. Save and Reset remain on that page. The preview now looks directly down the target line, with aligned launch/target positions, a golfer at address and a smooth two-part flight arc. The explanation asks golfers to match their usual flight and finish so practice can teach an appropriate aim adjustment.

The menu works from the editor, progress, lesson screens, assessment, learning rounds and course scorecards. Switching pages discards unsaved shot edits while preserving the saved bag. Navigation remains temporarily locked during shot/lesson processing. Leaving an assessment does not reveal its hidden individual feedback.

# Simple shot profile (15.0.0)

Menu → Create your custom shot, or the shortcut beside the player controls, opens one flight illustration with a golfer at address. Drag the red apex left/right to change the start and bend while keeping the finish; drag it up/down for illustrative height. Drag the blue finish left/right while keeping the start line. Plain captions describe the result. Reset shot shape restores straight flight without erasing distances or dispersion settings.

The usual shape applies across all ten clubs by default. Club distances and detailed settings remain optional in a folded section. Save & play activates the saved profile; Cancel changes discards the draft. The selected standard/custom profile survives reload. New learning rounds, assessments and par-3 courses use the selected profile. A paused round keeps its original club snapshot, even if the saved profile is edited afterward.

See [SHOT-PROFILE.md](SHOT-PROFILE.md) for the model and save rules. This remains a private member-feature preview; accounts and billing are future work.

# Three-hole par-3 course (14.0.0)

Menu → Par-3 course introduces a three-hole pilot with one environment, a running score and a scorecard. Choose a tee target, see the full pattern, then follow one selected ball as the others fade. The camera switches to bird’s-eye with just that endpoint; the simulated finish and hole score appear afterward. Target quality stays separate from the score. Longer coaching is available under “Why this target rating?”.

Water adds a penalty and uses the existing modeled drop. OB requires a re-tee with stroke-and-distance counted; it cannot produce a fake short-game finish. The selected ball, simulated finish, pending re-tee and score are saved before animation. Reload resumes them without rerolling. You can leave for another mode and use Resume par-3 course to return. Course attempts stay outside normal learning/assessment progress; the scorecard retains each hole's first target grade.

Remaining strokes are sampled as whole-number outcomes from explicitly authored distributions calibrated to the historical Tour distance/lie mean. They are illustrative rather than measured score frequencies or personal handicap predictions. The later shot counts are narrated, not physically played. Read [COURSE-MODEL.md](COURSE-MODEL.md) for probabilities, limits, penalty handling and save behavior. This is the agreed three-hole test before an 18-hole expansion; wind and firmness remain later work.

Validation is recorded in DEPLOYMENT.md.

# Scenic environments (13.3.0)

Mountain valley, Lakeside and Oceanfront join the automatic environment mix, alongside woodland, Pacific Coast and desert. Mountain scenery includes layered peaks, snow caps and evergreen silhouettes. Lake scenery includes distant wooded hills and calm-water reflections; ocean scenery includes an open sea horizon, dunes and small sails. Each setting has its own sky, water, turf and vegetation palette, with its name below the hole heading.

This is a visual update: mountains do not change carry, elevation, terrain physics or scoring. Lakeside/ocean settings are selected only when the generated hole already has water along its side. Existing playable water polygons, relief, callouts and penalties remain scored by the same model; distant background water lies outside the playable scene. No new water footprints or drop rules are introduced. New scenery appears in regular practice and rounds; fixed lessons retain woodland. Retry retains the setting, and round slots now store it so a reload preserves the same scenery.

Validation and deployment checks are recorded in DEPLOYMENT.md.

# Lesson target comparisons (13.2.1)

The lesson menu now allows direct switching to Learning round, Assessment, Unlimited practice, Customize my Shot, the free profile and My progress. Switching restores the previous practice profile before entering the selected screen. The lesson catalog also permits switching when an assessment was paused. Saving custom clubs after that switch starts member practice; Back from the editor keeps the restored session.

Menu → Lessons keeps four fixed lessons with read-only explanations, a guided target and a recap. Explanation slides hide Commit and course controls; independent practice stays in the other game modes. Lessons restore the prior practice settings/round/review and do not affect normal progress. Existing completed lesson IDs remain completed.

The pattern slides now compare actual flag-target and recommended-target core contours from the fixed 5-handicap straight-shot model, using equal yard scales and shared 4,000-shot draws. Gold is the flag target; blue is the optimizer target. Outlines enclose 80% of the Gaussian core, not every possible miss. Water percentages use every sampled shot. For the selected examples, flag/recommended rates are 13.5%/1.7% (front water) and 16.1%/2.2% (side water). We do not invent 50% water exposure for an illustrative effect. The OB, penalty-area/drop, sand and trees explanation slides remain separate rule illustrations.

Lesson 2 uses the dartboard/hand analogy instead of a drop-location picture. Lesson 3 first explains fairway hole-out costs at 100 versus 150 yd, then compares 50→100, 100→150 and 150→200 yd. Values come from the existing historical PGA TOUR reference: 2.66, 2.80, 2.945 and 3.19 strokes remaining. The differences are 0.14, 0.145 and 0.245. The first two are nearly equal; we do not claim that the first is much smaller. The lesson identifies the historical source, rounding and interpolation at 150 yd. These are reference estimates, not minimum costs or personal predictions. The guided tee still compares a reachable safer 190 yd shot with a reachable longer target.

Lesson 4 retains the introductory wedge/long-iron spread example, adds different targets on the same tucked-pin green, then defines short side versus fat side with illustrated recovery paths. These club-target and recovery drawings are conceptual, not computed recommendations. The model still uses distance-and-lie references; it does not explicitly simulate green available to a chip, spin, slope or short-sided recovery difficulty. See STROKES-BASELINE.md for source and scoring limits.

Completion means participation, not mastery. The fixed training profile is 5 handicap, a 265 yd driver-total limit, straight shots, calm conditions and woodland. Guided success requires being within 4 yd of the sampled optimum and means following the idea, not guaranteeing a safe outcome. Lessons can be repeated, instructions hidden/reopened, and the calculated guided result reviewed from the recap.

Validation is recorded in DEPLOYMENT.md. Physical-device and Safari/Firefox checks remain outstanding.

# Landing and rollout markers (12.10.0)

After choosing a target, a small hollow marker and short dotted line show the planned straight-line finish after rollout, before curve and misses. The carry target remains the gold ring. The distance bar includes a compact marker key; zero-roll approaches use one location. The planning aid does not reveal dispersion, a center-flight curve, hazard outcomes or an ideal target.

Validation: all 144 regression tests passed. Desktop and phone browser checks covered planning, zoom, full screen, review, retry, zero-roll approaches and a water landing that stops rollout. A landscape full-screen check verified the compact carry bar.

Normal shot review now distinguishes the core center flight landing from its finish. This is a deterministic illustration of the core flight, not the average of all simulated outcomes. Its rollout stops at the same water-contact position used by scoring. This fixes the previous visual marker that could continue hypothetically beyond water. Assessment still shows its example flights without center markers or individual coaching. Scores, shot distributions and baseline costs are unchanged.

# Distance-and-lie reference upgrade (12.9.0)

Default next-shot costs now use a documented historical PGA TOUR reference published by Mark Broadie, with separate fairway, rough, sand, recovery and putting tables. This replaces the hand-tuned distance curve and fixed hazard surcharges. Costs vary with both distance and lie; putting uses feet. Handicap still changes shot dispersion, not measured personal recovery or putting skill.

Validation: all 139 regression tests passed. Desktop and phone browser checks passed for complete learning/assessment rounds and calculated lessons. Reference-value, unit, range, wedge/iron tradeoff, distance-dependent sand, custom-setting migration and preservation checks are included.

See [STROKES-BASELINE.md](STROKES-BASELINE.md) for data provenance, formulas, range limits, simulator adjustments and remaining limitations. The source transcription and MIT attribution are included. New scores use decision-model-v6 and rounds-v4-model-v6; older completed reports remain readable separately.

# Calculated decision tradeoffs (12.8.0)

Practice coaching now explains changes in modeled next-shot/putting cost versus rough, bunker, trees, water and OB costs. The expandable lesson includes each cost for both targets and the current shot; the text gives the net saving per decision and per 100 similar decisions. No cost difference is inferred from hazard percentages alone.

Validation: all 134 regression tests passed. Added checks verify exact accounting across every lie, water relief, dense-woods costs, OB repeats and unbounded results. Desktop and phone browser checks verified the expanded lesson and main coaching text.

Collected simulations expose an exact accounting breakdown of the existing expectation: one current stroke, average baseline remaining cost among non-OB outcomes, incremental lie/penalty costs on those outcomes, and OB repeat overhead 2p/(1-p). Baseline remaining cost uses the actual water drop for water outcomes. Forest recovery multipliers are preserved. All-OB results have no finite breakdown. Components sum to the original expected strokes before display rounding; scoring and target selection are unchanged. The components are not isolated causal effects: changing targets also changes which outcomes remain playable and their locations. They do not simulate subsequent shots.

The distance bar now reads **Estimated distances**, with **Carry 180 yd (185 total)** above the slider. Total is nominal carry plus expected rollout. Desktop and phone browser checks passed.

# Approach layup scoring correction (12.7.1)

The previous linear short-game estimate underpriced 20–50 yard pitches and could recommend an 80-yard layup on a reachable 122-yard front-water approach. The off-green estimate now interpolates explicit illustrative anchors: 2.05 strokes at 0 yd, 2.40 at 20, 2.65 at 50, 2.85 at 100 and the editable baseline at 150. Beyond 150 the existing distance rate remains. These are teaching assumptions, not empirical golfer data. The model still does not simulate subsequent shots or subsequent creek-crossing risk, and requires further golfer/coach validation.

A reproducible 20-handicap example (water family, seed 578, 122 yd flag) now favors a green target around 130 yd instead of an 81 yd layup. This does not force all approaches to favor the green. Header distances equal rounded ball-to-pin geometry; the 149 yd marker in the supplied screenshot was the committed target, not the flag.

Validation: 131 regression tests passed, including a 4,000-shot front-water comparison and full learning/assessment UI flows. An additional 700 generated approaches had consistent flag yardages. Syntax checks passed.

New progress uses decision-model-v5 and rounds-v3-model-v5. Old completed reports are preserved with a previous-model notice; unfinished old-model rounds restart so a report cannot mix scoring assumptions.

# Target Practice

## Current development update: v12.7.0

The right-side control now specifies **Intended carry**, measured along the chosen direction. Club selection uses carry capacity; baseline rollout is then added to determine the finish. The depth control preserves heading as carry changes, and shows the current **Expected roll** estimate. Basic driver limits and saved club stock distances still include rollout; stock carry is stock total minus roll. Approaches retain zero baseline rollout. Finishing dots continue to represent final positions, not landing points. Wind, firmness and terrain-dependent rollout are separate future model work.

The public course heading shows larger par and distance text without variant/version numbers. Current scenario ID, layout seed, shot seed and generator versions remain in How the model works for reproducing issues.

Assessment now shows 48 representative ground-level shot flights after each decision. Grades, coaching, comparison targets and overhead review stay hidden. Flights remain visible until Next scenario; after the tenth flight choose **View assessment report**. This is an assessment with outcome observation, which can influence later decisions. Reduced-motion mode shows static example flights rather than requiring animation. No retries during the assessment.

Recaps use conversational counts, such as “Your target choices were too aggressive on 5 of your 10 decisions,” and identify the most frequent carry or lateral target difference. They describe simulation decisions, not measured physical misses or established habits. Carry differences are measured against the sampled comparison’s carry, not just its forward coordinate.

Progress now uses `decision-model-v4` and sessions use `rounds-v2-model-v4`; earlier progress remains readable separately. Older in-progress rounds restart under the new carry model rather than combining incompatible decisions. Completed previous-model reports remain readable with a previous-model label. This update leaves the strokes-remaining cost model unchanged; nonlinear next-shot costs and quantified layup-versus-bunker explanations are the next planned model update.

Validation: all 128 regression tests passed, plus a focused previous-report preservation check. Carry-specific checks cover landing/finishing separation, reach limits, angled targets, custom clubs with different rollout, and zero-roll approaches. Desktop and phone browser checks cover intended carry, readable heading and rollout, full learning and assessment sessions, observed flights with no individual assessment coaching, reports, reload and full-screen assessment. Physical-device and Safari/Firefox checks remain outstanding.

## Previous development update: v12.6.0

Practice starts with a randomized five-scenario learning round. The menu offers **Learning round**, **Assessment Test**, and **Unlimited practice** for the private pilot. Learning rounds show immediate feedback and allow retries; only the original decision contributes to the recap. Assessment starts with an introduction, then ten straight-profile decisions with no individual grades, patterns, recommendations or retries. Its aggregate report appears after decision ten. Neither mode has a daily limit or payment gate during this pilot.

Each learning round mixes short par 4, wide tee, and tighter/carry-decision families with two approaches; the order and geometry are seeded and randomized. Assessment mixes five tees and five approaches. Short-par-4 seeds favor a reachable green entrance for the standard distance profiles, while lower custom reach can still require a layup. Wider Cedar layouts and occasional wider crossing water provide representative driver versus shorter-club decisions. `tee-v4` changes those layouts; `approach-v3` and `woods-v2` remain current.

The handicap and distance limit can be selected before the first decision; thereafter the profile is locked for the round. Starting another mode replaces the current round. Unfinished rounds resume on this browser when local saving is available; recorded decisions do not count twice after reload. Finished reports remain available on reload until a new round starts. Assessment answers do not appear in the individual learning progress history.

Reports show first-attempt rating counts, target-direction differences and average extra modeled strokes against sampled targets, scaled to 100 similar decisions before rounding. They include a practice suggestion and distinguish this small sample from established habits or measured real-world strokes gained. Unbounded comparisons show an unavailable finite total.

A 100 now requires a target within 2 yd of the sampled comparison and no more than 0.005 extra modeled strokes. Other choices that round to 100 are capped at 99. New progress uses `decision-model-v3`; earlier-model history remains readable separately. The sampled comparison is an approximation, not a proven optimum.

Validation: all 125 automated tests passed. Browser checks completed entire learning and assessment rounds on desktop and a 390-pixel phone, including retries, resume, profile selection/locking, withheld assessment answers, final aggregate math, saved reports and starting another round. The phone assessment also completed in native fullscreen and returned to its report. All fourteen generated families passed commit/retry checks; layout validation still covers 7,000 examples. Physical-device and Safari/Firefox checks remain outstanding.

## Previous development update: v12.5.0

The pre-shot bird's-eye map is removed, including the floating fullscreen radar. Choose direction from the ground view and depth with the right-side slider. Front, flag, and back yardages use course callouts; narrow screens use readable matching labels below the course or above it in fullscreen. Front/back are intersections of the ball-to-green-center line with the actual green ellipse; flag yardage is the direct ball-to-pin distance. These are terrain information, independent of the chosen target. The overhead landing comparison remains available after commitment.

Seeded woods now vary independently on each side in fairway setback, starting distance, density and visual height. Dense woods have a higher recovery cost; open woods are less costly. The base recovery setting is multiplied by the zone's severity, so custom costs still apply. Geometry, vegetation and scoring share the same zones. Tree height remains visual; airborne branch collision is not modeled. Seed zero preserves baseline severity.

Generator versions are now `tee-v3` and `approach-v3`, with `woods-v2`. Retry retains exactly the current layout and random sample. Progress uses `decision-model-v2` so new scores are not mixed into earlier-model trends. Earlier history remains readable and is labeled “previous model.”

## Previous development update: v12.4.0

**Full screen** opens an immersive practice layout: course across the viewport, depth on the right, a floating terrain-only bird's-eye map, and aim/commit actions over the course. The map can be collapsed. Results appear in a scrollable overlay; **Hide feedback / Show feedback** toggles that overlay without changing the target or answers. Retry clears the answers, and Next shot stays in the immersive layout. **Exit full screen** or Escape restores the normal view. Opening progress or the club editor also exits immersive practice.

Native browser fullscreen is requested when available; otherwise the same layout fills the page while browser chrome can remain. The camera expands its frame to fit portrait and landscape screens without stretching the course or cropping the original frame. Fullscreen is session-only and does not change the saved shot profile, seed, or target. The floating map shows known terrain, not hidden dispersion or recommended targets.

Validation: all 114 regression tests passed. Real Chromium checks cover native fullscreen on desktop, denied-fullscreen fallback at 390 and 320 pixels and 844-pixel landscape, depth and map controls, hidden answers, commitment lock, feedback collapse, retry, Next shot, rotation, and Escape/button exits. Physical-device and Safari/Firefox checks remain outstanding.

## Previous development update: v12.3.0

Approaches now include front flags just beyond a pond, flags tucked beside side water, front/back flags between sand and water, and flags near one of two side bunkers. This changes existing families rather than adding more copies to the bank. `approach-v2` changes generated geometry and pin placement; older seeds need their generator version to reproduce the prior layout. Seed zero still retains each authored baseline, and Retry preserves the current layout.

Feedback connects the actual target adjustment with a named hazard, the side of the miss pattern it protects, and measured outcome-rate changes. It distinguishes laying up before a carry from aiming deeper to clear a front hazard. It does not claim that shorter simulated shots were caused by measured mishits.

The numeric grade remains `100 − 60 × extra expected strokes`, rounded and bounded to 0–100. A score near 98 corresponds to about 0.03 extra modeled strokes; an off-center target can deserve a high score when its outcomes are nearly as good. The balanced rating now reads **Strong decision**, replacing **Just about perfect**. Elevated View is hidden during review; Eye level and Landing zoom remain available.

Validation: all 114 regression tests passed. Focused lesson tests and desktop/phone feedback checks were rerun after refining the descriptive wording. All fourteen generated families passed browser commit/retry checks.

## Previous development update: v12.2.2

New scenarios automatically mix East Coast woodland, Pacific Coast, and desert environments. The landscape selector is removed. Consecutive new scenarios use different environments; retries and reloads preserve the current one. Environment affects scenery, not scoring or the shot model. This version includes all v12.2.1 learning and depth improvements. All 112 automated tests and syntax checks passed, plus desktop and phone browser checks for automatic mixing, retry, and reload.

## Previous development update: v12.2.1

The depth slider is now a vertical control immediately beside the course, with farther targets at the top. It uses the same target, heading, reach limits and commit lock as the terrain map. Keyboard and touch controls remain available.

Post-shot coaching now shows the actual tradeoff and a suggested experiment in the main feedback, alongside the expandable outcome table. Retry comparisons show the expected stroke difference per shot and per 100 similar shots, calculated before display rounding. These are modeled savings against the original target, not measured real-world strokes gained or a promise about the next 100 shots.

Validation: all 112 automated tests and syntax checks passed, plus desktop and phone browser checks covering the new depth control and retry feedback.

This follow-up is saved separately from the v12.2 publishing branch so Work can finish its current update. Publish the complete follow-up archive when ready.

## Previous development update: v12.2.0

This update expands practice to 14 families: seven tee situations and seven approaches. New families include sharp doglegs, crossing creeks, a short par 4 with a narrowing entrance, and a creek par 3. Reachable par 4s and par-5 second shots remain part of the mix. Every family now varies its geometry, including fairway shape, landing width, green size and position, hazards, and pin placement. Sharp doglegs support aiming up to 120 yards sideways.

Commit & shoot and the review actions sit immediately below the course on desktop and phone. The action bar stays visible while adjusting lower controls.

Nonzero seeds use `tee-v2` or `approach-v1`; seed zero preserves authored layouts. Retry keeps the exact scenario and shot draws. Both generators validate geometry and safe landing areas, try at most eight candidates, and retain an authored fallback. Seeds from earlier generator versions can produce different layouts in this version.

All 111 automated tests and JavaScript syntax checks passed. Validation covers 7,000 generated layouts and a 240-scenario mixed session with no identical geometry. Strategy checks exercise creek carry versus layup, sharp-dogleg aim, and reachable versus unreachable par-5 greens. These are varied versions of 14 architectures; player feedback is still needed to judge difficulty during longer sessions. The golf model remains illustrative.

The v12.2 changes are prepared in GitHub, but have not been published to the private site from this environment. See `DEPLOYMENT.md` for the complete-file publishing handoff and `BROWSER-REVIEW.md` for browser verification.

## Previous development update: v12.1.0

The original v12.0.0 import remains the baseline on `main`. This update adds:

- Readable mobile hazard names and terrain distances below the course, replacing the tiny in-scene callouts on narrow screens.
- A persistent mobile practice action bar with selected distance/club, Commit & shoot, and review actions. It is absent from custom-club and progress screens.
- 44-pixel-high mobile slider areas, larger thumbs, and minimum 44-pixel button/select heights.
- Removal of the extra bright water outline; the existing shoreline and hazard scoring remain.
- Constrained procedural tee variations in the existing cedar, bend, short-par-4, and narrow families: changing centerlines, bend onset, landing widths, hazards, boundaries, green dimensions and positions, and safe pins. Approaches and par-5 second shots retain their previous generator.

Seed zero retains each authored baseline. Nonzero tee seeds use `tee-v1`, shown beside the scenario seed. These seeds now produce the new geometry rather than the older rescaled tee layout; historical seed reports need their source/generator version. Retries within this version retain exactly the same geometry and draws. The generator tries at most eight candidates, rejects invalid geometry/unsafe pins or drops/missing reachable landing areas, and falls back to the authored family. It still represents four designed tee architectures, not unlimited strategic variety or calibrated golf advice.

Validation: 106 automated tests passed, including checks over 2,000 generated tee examples, representative 180/250/330-yard reach profiles, geometry rejection, and a reach-dependent green-versus-layup decision. Headless Chromium checks passed on desktop and simulated 320/390-pixel phones, including real touch dispatch, sliders, normal/reduced motion, hidden answers, retry, saving, and orientation resizing. Actual device checks of this update and Safari/Firefox checks remain outstanding. See `BROWSER-REVIEW.md`.

The private hosted site has not been updated by this GitHub change. `.openai/hosting.json` identifies the existing site but does not grant publishing access.

### Optional browser checks

The browser scripts are development tools, not runtime dependencies. In a separate terminal, serve the existing checkout without creating another worktree:

```sh
cd /workspace/Target-Practice-Golf
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

In the test terminal:

```sh
npm install --prefix /tmp/target-practice-browser --cache /tmp/target-practice-npm-cache playwright-core --no-audit --no-fund
export TARGET_PRACTICE_PLAYWRIGHT=/tmp/target-practice-browser/node_modules/playwright-core
node scripts/browser-review/check.cjs
node scripts/browser-review/gestures.cjs
node scripts/browser-review/mobile-and-generated.cjs
node scripts/browser-review/learning.cjs
node scripts/browser-review/guarded-feedback.cjs
node scripts/browser-review/fullscreen.cjs
node scripts/browser-review/rounds.cjs
node scripts/browser-review/intended-carry.cjs
```

These scripts use the installed `/usr/bin/chromium`, isolated browser storage, and the local server. Output defaults to `/tmp/target-practice-browser-results`. Override `TARGET_PRACTICE_CHROMIUM`, `TARGET_PRACTICE_BASE_URL`, or `TARGET_PRACTICE_REVIEW_OUTPUT` as needed. Stop only the server you started after testing. These current browser checks supersede the older environment-specific note below that browser QA was unavailable.

Private, buildless golf decision trainer. Serve `dist/` as static assets. The app has no dependencies or third-party asset requests. Settings and member-preview decision history save in browser localStorage; raw simulated shot data stays on the page. Branding lives in `dist/config.js`. Preserve the existing Site identity, URL and owner-only audience.

## Practice

First-time visits use the standard handicap profile: straight flight, no big-miss mixture, automatic club selection and distance-dependent dispersion. Later visits restore the selected standard or custom profile. There is one practice screen. Tee / Approach / Mixed filters replace the named hole chooser. Next shot selects a different authored family, avoids the recent six families when possible, and generates seeded fairway, green, pin, and hazard variations. Mixed favors the other shot type. There are currently sixteen underlying families. Retry preserves the exact layout and shot sample.

Choose direction on the standing-eye POV and depth along that heading on the terrain-only bird’s-eye inset. Double-tap/double-click toggles a terrain-only 2× crop centered on the tapped area; the Zoom in/out button offers a keyboard-accessible alternative centered on the nominal target. The recognized double gesture restores the selection from before its first tap. Single taps retain normal target selection. The SVG screen transform maps picks back through the crop to the same world geometry. Zoom does not inspect dispersion or comparison targets, resets on commitment, retry, new scenario, profile switch or elevation change, and is never persisted across reloads. Keyboard sliders provide the same controls. No dispersion, mean finish or comparison aim is drawn before commitment. Commit & shoot locks controls, simulates 4,000 seeded outcomes, animates 48 evenly spaced examples colored by final lie, then zooms to the orange selected distribution and blue best sampled comparison. Reduced motion skips animation. Feedback labels and model estimates describe the decision, not the quality of one lucky shot. The landing zoom fits both exact 80% core contours, aim markers and mean finishes with tighter margins; rare tails can leave the frame and still count. Review hides locked aim controls and the repeated scenario brief. Tap the rating to expand a lesson grounded in the run’s hazard rates, nominal proximity, expected cost and club comparison. The lesson includes a target adjustment and distinguishes all-OB/no-usable-comparison cases.

## Member preview

Menu → Create your custom shot opens a single flight illustration. The red apex adjusts start, bend and illustrative height; the blue finish changes the endpoint while preserving the start. Keyboard arrow controls and optional sliders provide alternatives. See [SHOT-PROFILE.md](SHOT-PROFILE.md) for the mean-flight equations and limits.

Each of ten clubs stores carry, rollout, core σ on both axes, shaped start and curve, usual miss bias, lateral/distance correlation, height and an occasional big-miss mixture. The default editor applies the usual shape across clubs, scaling lateral shape with carry. Opening detailed settings or choosing another club switches to individual-club editing. Cancel discards the entire draft; Save applies it and starts a fresh target choice. Empty or out-of-range numerical entries block Save and club changes. Saved older Advanced lab settings migrate into the matching club. Reload preserves the selected profile and member bag. Free settings and member scoring costs remain separate.

This is an owner-private preview of future member tools. Billing, subscriptions, account-backed profiles and secure paid-feature entitlement enforcement are not implemented. Browser settings are not an access-control system.

## Progress preview

Menu → My progress opens a separate screen without disturbing the current practice target or result. The private prototype records committed free and personal-profile decisions as a preview of a future member feature. Store `target-practice-progress-v1` keeps at most 1,000 attempts, including retries. A scenario encounter ID persists through retry, reload and shot-setting changes; Next shot or a new filtered scenario starts a new encounter. Only the first completed attempt per encounter enters trends. Repeated attempts are counted separately. Runs with no finite comparison are not recorded; an all-OB chosen target with a finite comparison records score zero and unbounded expected cost.

Profiles fingerprint the model version, free handicap/reach or complete personal bag, and scoring costs. Changes start separate comparison groups. Filter by profile and tee/approach/all. Show recent average score and expected regret, a chart of the last 50 first attempts with a rolling average of up to five, rating counts, and recent first attempts. After ten first attempts, compare disjoint first/latest windows of up to ten; no overlap. Hole difficulty and sample mix still vary, so the displayed trend is descriptive practice feedback, not measured handicap, strokes gained or proof of improved course performance. Failed local saving is explicitly shown. There is no cross-device sync, account system or paid entitlement enforcement.

## Statistical model

Coordinates are yards, right positive x and forward positive y. The free handicap profiles have illustrative driver total-distance limits of 280 / 265 / 250 / 225 yd for scratch / 5 / 10 / 20, with separate per-handicap reach overrides in assumptions. These are teaching estimates, not measured averages or universal maxima. `bag.js` exposes estimated club fractions, rollout and spread.

Both profiles automatically select the shortest stock club that reaches the nominal target. Core σ scales by requested distance / stock distance with a 25% floor. Member curve, usual bias and big-miss shifts/shortfall use that same scale; start angle, height, probability and correlation remain fixed. Member tee stock distance is saved carry plus rollout. Approaches exclude Driver, use saved carry as stock distance, and apply zero rollout. Target distance is capped by the longest eligible club, including diagonal targets. The cap applies to the intended target, not every sampled outcome.

The core is a correlated Gaussian. A Bernoulli big-miss component doubles both standard deviations, adds a configured left/right offset and subtracts carry loss. Both-sides uses equal probability. Mean lateral finish is carry × tan(start) + curve + bias. Rotating aim rotates the whole pattern. The 80% contour is a joint core ellipse with radius 1.794σ; per-axis 80% intervals are ±1.282σ. Big misses are outside that core contour.

Water is checked at carry and by exact polygon intersection during rollout, and contact stops the plotted shot. OB is checked at final position when water was not contacted. Non-OB cost is one stroke + penalties + heuristic strokes remaining. Water uses a fixed scenario drop and one penalty stroke. OB repeats the strategy: E = (average non-OB total + 2 × pOB) / (1 − pOB). All-OB expectation is infinite. Recovery and remaining-stroke assumptions are visible and adjustable; this is not a fitted strokes-gained database.

The comparison samples a 6-yard horizontal / 10-yard depth grid and refines near the best in 2-yard steps, using the same 4,000 random draws, personal bag, club selection and distance limits. Search is restricted to the hole’s authored depth range and ±60 yd horizontally. The selected target is included; the result is an approximate sampled optimum. Score = max(0, 100 − 60 × extra expected strokes). When every sampled target is all-OB, the UI shows an ungraded dash and “Pattern needs adjustment” rather than a decision score. Approximate 95% Monte Carlo intervals cover sampling noise only. Feedback uses a 0.05-stroke closeness threshold, a 2-percentage-point extra hazard-exposure threshold, and a 5-yard nominal proximity threshold; ambiguous cases say target needs refining.

## Landscape and limitations

The eye is 1.7 m above the ball. Elevated tees are 9 m and approaches 8 m above the landing area, descending over the first 80 yd. The flat/elevated toggle affects visuals only. Raised greens and exposed sand/water bowls exaggerate relief for readability. Pins, aim markers and tracer contacts follow those surfaces; perspective-correct surface picking and scoring use the same world x/y footprints. Review and scout maps preserve equal yard scales.

East Coast woodland, Pacific Coast and desert change foliage and palettes on the same geometry. Vegetation follows fairway edges with a rough buffer, occupies recovery zones within the stakes and remains OB outside them. Dedicated regional architecture is future work. Airborne tree collision, wind, downhill carry, slope-dependent rollout and real flight physics are excluded. The flight arcs are illustrations with exact scored endpoints.

## Validation and hosting

Run `npm run check` and `npm test`. Tests cover numerical properties, hazard and OB scoring, optimization, camera/picking coordinates, distance limits, generated layouts, commitment/reveal/animation gates, scenario filters and retry, draft save/cancel/validation, mouse/touch flight controls, per-club shapes and misses, persistence, legacy migration and free/member isolation. The DOM harness is not a real browser. Course and editor SVGs are independently rasterized for visual inspection. Browser review scripts use Chromium through Playwright against the static dist folder; the scripts supplement the DOM and numerical checks.

Deploy through Sites’ source workflow helper and private deployment operation. Never change audience to public without the owner’s explicit approval.

## V11: readable hazards and guided retries
- Exact water/bunker boundary highlights, distinct per-hazard forward yardage callouts, explicit left/right OB distances. Terrain map sits below the POV so it cannot cover the hole.
- Prominent radial target distance, selected estimated/custom club, carry/roll, straight aim-line hazard entry/exit distances, and target-to-pin distance. These describe geometry, not curved-flight clearance probabilities.
- Adjust & compare retains the original target, encounter, profile, seed and hole. Recommit after moving the aim to compare original and latest target, club/distance, score, expected cost and water/OB exposure. Repeated retries compare with the original; Next resets. Profile changes suppress comparisons across different assumptions. Retry clouds stay hidden until recommitted. Retry records remain excluded from first-attempt progress.
- Selected OB woodland/coast trees are 25% taller and 15% wider, preserving playable tree buffers and lie geometry. Desert plants stay the same size.
- No statistical calibration or new source data is claimed. Native browser/phone QA unavailable in this environment; DOM interaction and rendered SVG checks used.

## V12: outcome dispersion and par-5 decisions
- Both dispersion clouds share tracer outcome colors. Selected shots are filled circles with dark borders; comparison shots are hollow circles. Gold solid and blue dashed core contours preserve pattern identity. Larger dots still mark big misses, without replacing outcome colors. Outcome percentages use the same palette.
- Added open and forced-carry par-5 second-shot families to Approach/Mixed practice. Layup depths and going-for-green depths use the same reach limits and optimization. Driver is excluded and approach rollout stays zero. Scores compare modeled strokes from the second-shot location; no first-shot simulation or fitted par-5 scoring database is claimed.
- Generation remains seeded variations of ten authored strategic families, not a fully procedural course architect.
