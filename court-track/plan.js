// Workouts are composed from the original sprint blocks. Each variation replaces one slot.
const { days, timeline } = window.SPRINT;
const titles = ['First-step power', 'Curve control', 'Race rhythm'];
const shortTitles = ['First step', 'Curve control', 'Race rhythm'];
const weekdays = ['Monday', 'Wednesday', 'Friday'];
const focuses = [
  'Build a faster first step and a stronger two-foot takeoff.',
  'Stay tall on the bend and build single-leg jumping strength.',
  'Hold a smooth stride through the 200 m and 400 m.',
];
const caps = [
  'Learn each move with one easy set. Keep the landings on the floor.',
  'Repeat one easy set. A coach can add one clean sprint rep to one drill if recovery is good.',
  'Keep your standing starts relaxed. Work on running tall through the curve. Skip extra distance if you practice block starts.',
  'Choose one interval pattern on C. Keep lifting light and stop with at least three good reps left.',
  'Use at most one extended sprint day this week. It replaces that day’s strength and jump work.',
  'Fewer reps this week. Use one easy set, skip extra jumps and write down what felt smooth.',
];
// One main session per weekend. The existing full program remains available after the season.
const saturday = (week) => (week - 1) % 3;
const sunday = (week) => (week - 1) % 2;
const weekendFocus = [
  [
    'Starts and takeoff',
    'Use grounded landings, relaxed standing accelerations and one light strength set. Only practice blocks with clearance and a coach.',
  ],
  [
    'Bend mechanics',
    'Run tall on the curve. Use lateral steps and one easy set for single-leg strength.',
  ],
  [
    '200 m and 400 m rhythm',
    'Choose one relaxed interval pattern. Walk until your breathing returns to normal.',
  ],
  [
    'Drive and balance',
    'Keep the standing starts. With clearance, choose coached block starts or one set of low jumps.',
  ],
  [
    'Control on the curve',
    'Keep one light set of strength work. Choose low hops only if cleared, rested and landing quietly.',
  ],
  ['Easy rhythm', 'Use just two relaxed intervals with full recovery. No time trials or extra sprints.'],
];
const library = { ...window.SPRINT_GUIDE };
const extra = {};
function drill(id, name, dose, cue, muscles, why, how, kind = 'Strength', rest = 75) {
  extra[id] = { name, dose, cue, kind, rest, code: id };
  library[name] = { how, muscles, why };
}
drill(
  'snap',
  'Snap-down to hold',
  '1 × 3',
  'Start tall. Settle into a shallow athletic stance and freeze for two seconds.',
  'Quads, glutes, calves',
  'Helps you absorb a stop before a pass.',
  'Keep both feet on the floor. Bend your hips and knees a little, with knees lined up over your toes and chest lifted. Stand slowly to reset.',
  'Landing',
  45,
);
drill(
  'quiet',
  'Calf rise to hold',
  '1 × 4',
  'Rise onto your toes, lower gently and hold a balanced stance. No jump.',
  'Calves, ankles, glutes',
  'Teaches the control you need before you jump.',
  'Use a wall for balance. Keep knees soft and shoulders over hips. Lower both heels slowly and settle for two seconds.',
  'Landing',
  45,
);
drill(
  'jump',
  'Low jump and reach',
  '1 × 3',
  'Jump just off the floor and reach up with both hands. Stick the landing for two seconds.',
  'Glutes, quads, calves',
  'Builds the two-leg takeoff and landing you use for a rebound.',
  'Use a flat, non-slip surface and regular shoes. Swing your arms back, dip slightly, then drive up through both feet. Reach without arching your back. Stay well below maximum height. Land softly on both feet with hips back. Stop at the first uneven or loud landing.',
  'Plyometrics',
  75,
);
drill(
  'step',
  'Lateral step and stick',
  '1 × 2/side',
  'Step to the side and hold your balance for two seconds.',
  'Glutes, adductors, calves',
  'Practices the first defensive slide and recovery.',
  'Take one small step sideways and bring the trailing foot under the hip without crossing. Keep chest up. Alternate sides.',
  'Landing',
  45,
);
drill(
  'shift',
  'Side-to-side weight shift',
  '1 × 3/side',
  'Shift over one foot with both feet planted. Keep your hips level.',
  'Outer hips, thighs, ankles',
  'Prepares you to brake and redirect without twisting.',
  'Stand a bit wider than hip width, bend both knees slightly, then shift your weight from side to side. Keep your shoulders and hips facing forward.',
  'Landing',
  45,
);
drill(
  'hop',
  'Lateral hop and stick',
  '1 × 2/side',
  'Hop a few inches sideways with both feet. Land softly and hold two seconds.',
  'Outer hips, quads, calves',
  'Helps you stay balanced when cutting into space.',
  'On a clear court, hop over an imaginary line, keeping your knees over your toes. Pause, check your balance and then reverse. Stop if you cannot land quietly.',
  'Plyometrics',
  75,
);
drill(
  'chair',
  'Chair squat to fast stand',
  '1 × 8',
  'Lower for two counts. Touch a stable chair, then stand briskly. Keep both feet down.',
  'Glutes, quads',
  'Builds hip and knee extension for vertical takeoff and acceleration.',
  'Put a sturdy chair against a wall. Sit back to a comfortable depth, keeping your knees over your toes and your back comfortable. Exhale as you stand.',
);
drill(
  'bridge',
  'Glute bridge',
  '1 × 8',
  'Press through both feet. Stop before your back arches.',
  'Glutes, hamstrings',
  'Builds the hip drive behind a higher jump and a faster first step.',
  'Lie on your back with knees bent. Exhale and lift the hips only as far as you can keep your ribs relaxed. Lower slowly. Skip if uncomfortable.',
);
drill(
  'pull',
  'Seated shoulder squeeze',
  '1 × 8',
  'Sit tall with feet supported. Draw both elbows back gently.',
  'Upper back, rear shoulders',
  'Builds posture for handling the ball under pressure.',
  'With your hands out in front at rib height, pull both elbows toward your sides. Hold for two seconds, then reach forward. Keep your torso still.',
);
drill(
  'row',
  'MF03 low cable row',
  '1 × 8',
  'Only with a fitted low pulley and approved seat. Use easy resistance and keep your torso still.',
  'Lats, mid-back, biceps',
  'Supports a tall sprint posture and a strong two-hand catch.',
  'Have a qualified coach check the seat, cable and handle against the MF03 manual. Support both feet. Pull evenly toward your lower ribs, pause, then return slowly. No leaning or twisting. If the station or load does not fit, use seated shoulder squeezes.',
  'MF03',
  90,
);
drill(
  'brace',
  'Supine heel slide',
  '1 × 4/side',
  'Lie comfortably on your back. Slide one heel away and return without rocking.',
  'Deep core, hip flexors',
  'Helps keep your trunk stable while your legs move quickly.',
  'Start with knees bent and feet flat. Breathe normally. Slide only as far as your pelvis stays still, then bring the heel back. Alternate legs. Skip if uncomfortable.',
);
drill(
  'stepup',
  'Supported step-up',
  '1 × 5/side',
  'Use a low, secure step and handrail. Stand tall and lower slowly.',
  'Glutes, quads, outer hips',
  'Trains single-leg takeoff strength for a layup and hip control on the bend.',
  'Place the whole foot on a low stair. Rise without pushing off hard from behind. Keep hips level and step down softly. Use a chair squat if the step is unstable.',
);
drill(
  'calf',
  'Supported calf raise',
  '1 × 10',
  'Hold a wall, rise onto both forefeet and lower for two counts.',
  'Calves, foot stabilizers',
  'Builds the final push through your toes at takeoff and spring on the curve.',
  'Use a flat floor. Keep weight even between both feet and do not roll the ankles out. Start with a small range.',
);
drill(
  'seated',
  'Seated calf raise with light plates',
  '1 × 8',
  'Use a supported seat and two equal, very light plates. Raise both heels, pause, then lower slowly.',
  'Soleus, calves',
  'Builds ankle strength for the last push off the floor on a layup.',
  'Only with a qualified adult and clearance. Sit with your back supported, feet flat and knees near a right angle. Start without weights. If approved, have a coach place and help secure a small, easy plate on each thigh above the knee, never on the kneecap. Keep toes down as you raise the heels. No Smith bar. Stay unloaded if the plates shift or feel heavy.',
  'Strength',
  90,
);
drill(
  'push',
  'Wall push-up',
  '1 × 8',
  'Keep a straight, comfortable line. Bend both elbows and push the wall away.',
  'Chest, shoulders, triceps',
  'Builds strength for quick chest passes.',
  'Place hands just outside shoulder width on a sturdy wall. Step back a little. Keep elbows slightly tucked and ribs relaxed. Move closer to make it easier.',
);
drill(
  'press',
  'MF03 Smith chest press',
  '1 × 6–8',
  'Coach and spotter required. Use the guided bar only if the starting weight is easy and the path fits.',
  'Chest, triceps, front shoulders',
  'Supports quick, accurate passes and finishing through contact.',
  'Use a compatible flat bench, feet supported and back comfortable. Have the coach set and test the catches, stops and range before you lie down. Under direct supervision, lower the bar slowly in the approved range, then exhale and press evenly. No arching or breath holding. Return to wall push-ups if the empty bar is heavy or the fit is awkward.',
  'MF03',
  90,
);
drill(
  'reach',
  'Wall plank hold',
  '1 × 15 sec',
  'Forearms on a wall. Hold a straight line and keep breathing.',
  'Core, shoulders',
  'Helps your upper body stay quiet while you sprint or dribble.',
  'Stand facing a wall with elbows at shoulder height. Step back slightly. Keep ribs over hips. Step closer if you feel strain.',
);
drill(
  'handle',
  'Eyes-up hesitation dribble',
  '2 × 20 sec/hand',
  'Dribble in place. Change from slow to quick when a partner raises a hand.',
  'Hands, forearms, hips',
  'Practices reading a defender before changing pace.',
  'Stay in a comfortable stance, eyes forward. Call out the number of fingers your partner shows. Alone, switch pace on a five-count. Keep it easy.',
  'Point guard',
  30,
);
drill(
  'pass',
  'Two-foot stop and pass',
  '3 reps/side',
  'Walk in with a dribble, stop in balance and make a chest pass.',
  'Quads, glutes, chest, arms',
  'Connects a controlled stop to finding an open teammate.',
  'Take two walking dribbles. Set both feet without jumping, face the target with your whole body and pass to a partner or safe wall target. Alternate the lead hand.',
  'Point guard',
  30,
);
drill(
  'read',
  'Read and deliver',
  '2 × 4 passes',
  'Have a partner point left or right. Step to face that target and pass.',
  'Legs, chest, shoulders',
  'Builds the habit of choosing a passing lane with your eyes up.',
  'Use two targets. At walking speed, dribble once, gather and step toward the called target. Move both feet to turn. Alone, alternate targets.',
  'Point guard',
  30,
);
drill(
  'weak',
  'Off-hand retreat dribble',
  '2 × 15 sec',
  'Use your less comfortable hand. Take two short steps back, then reset.',
  'Forearms, legs, hips',
  'Creates space to see the next pass against pressure.',
  'Clear the area behind you. Keep the ball at your side, eyes forward and feet uncrossed. Use small walking steps with no twisting.',
  'Point guard',
  30,
);
drill(
  'walk',
  'Unloaded posture walk',
  '3 × 20 sec',
  'Keep your hands empty. Walk tall, breathing easily.',
  'Glutes, hips, core',
  'Helps you stay tall late in a run.',
  'Walk slowly with relaxed shoulders, swinging your arms naturally. This replaces the original weighted carry.',
  'Track',
  45,
);
// Block starts are a separate skill. Always keep the full standing acceleration set.
// Optional drills stay available separately, outside the required checklist.
const starts = [
  [1, 5, 'Fit the pedals and practice a smooth push on a straight.'],
  [2, 5, 'Repeat the same foot placement. Push with both legs on the signal.'],
  [2, 10, 'Have your coach vary the pause at set. Listen and react without guessing.'],
  [2, 10, 'Practice from the 200 m stagger. Stay in your lane as the track curves.'],
  [2, 10, 'Rehearse the 400 m stagger. Accelerate smoothly without racing the first bend.'],
  [1, 5, 'Choose one smooth start. Stop while fresh and review your first steps.'],
];
function blockPractice(week, season = false) {
  if (season)
    return week === 1
      ? [1, 5, 'Check the pedal fit and practice a smooth push on a straight.']
      : [
          2,
          5,
          'Repeat a smooth push on the coach’s cue. Use one start if this is your first block session.',
        ];
  return starts[week - 1];
}
function startDose(week, season = false) {
  const [reps, distance] = blockPractice(week, season);
  return reps + ' × ' + distance + ' yd';
}
drill(
  'set',
  'Starting blocks · Marks and set',
  '2 rehearsals',
  'Have your coach check the anchors, pedal angles and spacing on a dry track.',
  'Quads, hips, glutes, shoulders',
  'Finds a repeatable starting position without tension.',
  'On your marks, place feet against the pedals, rear knee down, hands just behind the line. On set, lift your hips only to a comfortable position. Keep the neck long. Pause briefly, lower the knee and stand up. No launch yet. Stop if crouching causes symptoms and talk to your coach.',
  'Track',
  60,
);
drill(
  'launch',
  'Starting blocks · Drive out',
  'See weekly dose',
  'Wait for your coach’s signal. Push through both pedals and drive the opposite arm. Accelerate smoothly, then coast.',
  'Glutes, quads, calves, hamstrings',
  'Practices the first few steps of a 200 m or 400 m start.',
  'Begin with a coach, clearance and secure blocks on a dry track. From set, push the track back when you hear the cue. Keep the first steps quick and underneath you. Rise naturally without forcing a low back angle. Leave room to slow down. Walk back and take at least 2–3 minutes between starts, longer as needed. Stop for any back discomfort or loss of control.',
  'Track',
  180,
);
delete library['Two-hand farmer carry'];
const sessionKey = (w, d) => w + '-' + d;
function options(w, d, s) {
  const saved = s.sessions[sessionKey(w, d)] || {};
  const otherExtra = days.some((a, i) => i !== d && s.sessions[sessionKey(w, i)]?.mode === 'extended');
  const extended = !s.weekend && w !== 6 && !(w === 5 && otherExtra);
  const mode =
    saved.fromBlocks && d === 0 && saved.mode === 'extended'
      ? 'track'
      : saved.mode === 'extended' && extended
        ? 'extended'
        : saved.mode === 'track' || d === 2
          ? 'track'
          : 'combined';
  return {
    mode,
    extended,
    otherExtra,
    fromBlocks: d === 0 && !!saved.fromBlocks,
    plates: !!saved.plates && d === 1 && w >= 3 && w <= 5 && !saved.second && !saved.jumpSet,
    jumpSet: !s.weekend && !!saved.jumpSet && !saved.fromBlocks,
    impact:
      !!saved.impact &&
      (s.weekend ? (w === 4 || w === 5) && !saved.fromBlocks && !saved.plates : w > 1 && w < 6),
    machine: !!saved.machine,
    bike: !!saved.bike,
    tempo: !!saved.tempo,
    second: !s.weekend && !!saved.second && !saved.fromBlocks && w >= 3 && w <= 5,
  };
}
function makeSession(w, d, s) {
  const { mode, impact, machine, bike, tempo, second, jumpSet, plates, fromBlocks } = options(w, d, s);
  const original = days[d],
    combine = mode === 'combined',
    more = mode === 'extended';
  const [warm, tech, run, cool, bonus] = original.blocks.map((b, n) => ({
    ...b,
    items: b.items.map((x, i) => ({ ...x, code: original.id + n + i, kind: 'Track' })),
  }));
  const get = (k) => ({ ...extra[k] });
  if (w === 6) {
    run.items[0].dose = d === 0 ? '2 × 10 yd' : d === 1 ? '2 × 20 yd' : '2 rounds';
    run.items[1].dose = d === 0 ? '2 × 20 yd' : d === 1 ? '2 reps' : '2 rounds';
    run.minutes = 8;
  }
  if ((s.weekend || w === 4) && d === 2 && !more) run.items.splice(tempo ? 0 : 1, 1);
  if (s.weekend && d === 2) run.minutes = w === 6 ? 5 : 8;
  if (more && d !== 1) {
    bonus.items.splice(bike ? 0 : 1, 1);
    if (d === 2) {
      bonus.items[1] = get('walk');
      run.items.splice(1, 1);
    }
  }
  const blocks = [];
  function block(title, icon, minutes, items, tip = '') {
    blocks.push({ title, icon, minutes, items, tip });
  }
  block('Warm-up', 'sun', warm.minutes, warm.items);
  if (combine) {
    const prep = (d ? ['step', impact ? 'hop' : 'shift'] : ['snap', impact ? 'jump' : 'quiet']).map(get);
    if (impact && jumpSet && w >= 3 && w <= 4 && !second) prep[1].dose = d ? '2 × 2/side' : '2 × 3';
    block(
      impact ? 'Plyometrics' : 'Landing practice',
      'jump',
      3,
      prep,
      impact
        ? 'Use only coach-cleared, low jumps while fresh. Rest 60–90 seconds. Stop on an uneven landing.'
        : s.weekend
          ? 'Stay grounded. Use quiet steps and controlled stops. Skip this section if your legs feel heavy.'
          : 'Both feet stay close to the ground. Choose low jumps in Workout options from week 2 only if cleared.',
    );
  }
  block('Sprint mechanics', 'shoe', tech.minutes, tech.items);
  if (fromBlocks) {
    const launch = get('launch');
    launch.cue = blockPractice(w, s.weekend)[2] + ' ' + launch.cue;
    launch.dose = startDose(w, s.weekend);
    block(
      'Starting blocks',
      'track',
      blockPractice(w, s.weekend)[0] === 1 ? 5 : 8,
      [get('set'), launch],
      'Use secure blocks and a track coach. Build up smoothly, well below maximum. Rest 2–3 minutes or longer between starts and before standing accelerations. Skip this section if tired or sore.',
    );
  }
  if (d === 0) {
    run.items[0].cue =
      'Start standing on a clear, flat outdoor lane. Build from easy to fast and relaxed.';
    run.items[1].cue = 'Start standing. Push off and rise gradually, keeping your shoulders relaxed.';
  }
  block(
    ['Standing accelerations', 'Bend and stride', 'Speed endurance'][d],
    'bolt',
    run.minutes,
    run.items,
    d === 0
      ? 'All standing reps stay in the plan, even on block days. Walk back and rest 1–2 minutes or longer after each. Leave room to coast and stop if form fades. Without a safe lane, use easy marches instead.'
      : d === 2
        ? 'Take more recovery whenever needed. Keep your shoulders relaxed and finish while your stride is still smooth.'
        : 'Run on a clear, flat outdoor lane with room to coast. Walk back after every rep and rest 1–2 minutes or longer until ready. Without space, use easy marches for the same number of short efforts.',
  );
  if (more)
    block(
      'Sprint add-on',
      'plus',
      bonus.minutes,
      bonus.items,
      d === 2
        ? 'This replaces the tempo intervals. Choose a run or a bike in Workout options.'
        : 'Skip the add-on if your legs feel heavy.',
    );
  if (combine) {
    const strength = (
      d
        ? ['stepup', plates ? 'seated' : 'calf', machine ? 'press' : 'push', 'reach']
        : ['chair', 'bridge', machine ? 'row' : 'pull', 'brace']
    ).map(get);
    if (second) strength[0].dose = strength[0].dose.replace('1 ×', '2 ×');
    block(
      d ? 'Single-leg strength' : 'Takeoff strength',
      'weight',
      second ? 12 : 11,
      strength,
      (d
        ? 'Step-ups and calf raises build the last push off one foot for a layup. '
        : 'Squats and bridges train the hip and knee drive for a two-foot jump. ') +
        'Rest 60–90 seconds or longer. Leave three reps in reserve. ' +
        (machine
          ? 'Use only cleared equipment with a coach. Switch to bodyweight if anything feels wrong.'
          : 'Start with bodyweight. The MF03 option requires clinician clearance and a qualified adult.'),
    );
  }
  block('Cool-down', 'leaf', cool.minutes, cool.items);
  const minutes = blocks.reduce((n, b) => n + b.minutes, 0);
  const optionalBlock = blocks.find((b) => b.title === 'Sprint add-on');
  if (optionalBlock) optionalBlock.items.forEach((x) => (x.optional = true));
  return { blocks, minutes, items: blocks.flatMap((b) => b.items), combine, more };
}
const courtIDs = [
  ['handle', 'pass'],
  ['weak', 'read'],
];
