# Court + Track

A standalone, six-week iPhone workout tracker. The [app](./index.html) and [40-second tour](./demo.mp4) live under `court-track/`. The [original tracker](../index.html) is unchanged. The app contains no account, analytics or remote database.

## Using it

In Safari, visit the published app, open Share, tap **Add to Home Screen** and choose **Add**. Open from that icon while online once to cache the workouts. Use the same icon for all sessions. A browser and a Home Screen app can have separate storage. Export a CSV under Progress before clearing site data or switching devices. Keep the export private. The demo video and external reading need a connection.

1. Choose a week and session. Use Calendar to change the first Monday.
2. Options switches among the combined session, the original sprint session or the sprint session with an optional block. Add-ons replace strength and landing work for that day. Choose only one extended day in week 5. Week 6 uses fewer reps.
3. Start workout for the guided flow. The workout overview also supports independent exercise checkoffs. Tap an exercise to see technique, muscles and its purpose. Use the timer for individual work and recovery periods.
4. Log the session even if you stopped early. Record minutes, perceived effort, back comfort and optional lifting details. On low jump-and-reach days, a coach can record a comfortable reach already measured in training. Reach is measured from the floor and is different from vertical jump height.

## Weekly rhythm

| Day | Work | Basketball and track focus |
| --- | --- | --- |
| Monday | A · about 44–45 minutes | Starts, acceleration, two-foot takeoff, hip drive, pulling strength |
| Tuesday | Optional · 8 minutes | Eyes-up dribble, balanced stop and pass |
| Wednesday | B · about 44–45 minutes | Curve running, one-leg drive, braking, calf and pressing strength |
| Thursday | Rest | Full day off |
| Friday | C · about 30 minutes | 200 m and 400 m rhythm, intervals with full recovery |
| Saturday | Optional · 8 minutes | Off-hand dribble and passing reads |
| Sunday | Rest | Full day off |

On combined days, warm up, practice low-volume landings or cleared jumps, sprint, lift and cool down. Preserve recovery between repetitions even if it takes longer. Replace overlapping work with practices, games or meets. Keep at least 48 hours between hard leg sessions. These are suggested days, with no requirement to make up missed sessions.

## Starting blocks and acceleration

Session A retains **4 × 10 yd and 3 × 20 yd standing accelerations** in weeks 1–5. The lighter final week uses 2 × 10 yd and 2 × 20 yd. Walk back and recover for 1–2 minutes or longer between standing reps.

Select **Practice starting blocks** in A to add a separate coach-supervised section after mechanics, with suitable clearance. Start with two marks-and-set rehearsals, then complete the listed short starts. Allow 2–3 minutes or more between starts and before standing accelerations. The optional activities remain visible on block days. Save extra sprints for another day and stick to one leg or jump set. Optional drills never count toward the completion score. Allow 5–8 extra minutes.

| Week | Coached starts | Focus |
| --- | --- | --- |
| 1 | 1 × 5 yd | Fit, position and smooth push |
| 2 | 2 × 5 yd | Push through both pedals |
| 3 | 2 × 10 yd | React to the signal |
| 4 | 2 × 10 yd | 200 m stagger on the bend |
| 5 | 2 × 10 yd | 400 m stagger on the bend |
| 6 | 1 × 5 yd | Easy review |

## Back care and equipment

Get the treating clinician’s approval for the specific training plan, restrictions and brace schedule. Start with the easier unloaded movements. Use a qualified supervisor. Stop for pain, unusual symptoms or loss of control. Report symptoms to an adult and follow the treating clinician's guidance.

- A pairs chair squats and bridges with a light seated row only when the MF03 has a suitable cable station and seat.
- B pairs step-ups and calf raises with a guided press only if the bar’s starting resistance, path, safety stops and compatible bench fit the athlete. A coach and spotter are required. In weeks 3–5, an approved seated calf raise can use light plates in place of standing raises.
- Keep three or more clean reps in reserve. Use no barbell back squats, weighted jumps or max attempts. Weeks 1 and 6 keep landing drills grounded. Optional jumps in weeks 2–5 start with one set. During weeks 3–4, choose at most one additional challenge. The two-foot reach drill and side hops always use bodyweight.

The original [Sprinter Plan](../index.html) at commit `fee8f67` supplies the A/B/C drills and timeline. This version treats bike substitutes as alternatives, moves add-ons ahead of the cool-down, replaces loaded carries with unloaded walking and implements a lighter sixth week. Reference reading includes [AAOS](https://orthoinfo.aaos.org/en/diseases--conditions/idiopathic-scoliosis-in-children-and-adolescents/) and [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/tween-and-teen-health/in-depth/strength-training/art-20047758).

## Development

Serve the repository with any static HTTP server. There are no build dependencies. The service worker is scoped to this folder. It caches app assets and never uploads log entries. The app uses a separate browser storage key, `ct-training-v1`. Other sites on the same GitHub Pages origin can share origin storage, so avoid identifying or sensitive notes.

- `sprint.js` and `guide.js` contain the base sprint plan and technique cues.
- `plan.js` composes the week, optional variations and strength progression.
- `app.js` manages the interface, checklist, guided workout, calendar, timer and CSV export.
- The locally hosted Inter and Barlow Condensed fonts carry SIL Open Font Licenses in `fonts/`.
