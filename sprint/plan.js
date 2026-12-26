// Sprint sessions use the original drill sequence and a separate list of optional alternatives.
const { days, timeline } = window.SPRINT;
const titles = ['First-step power', 'Curve control', 'Race rhythm'];
const shortTitles = ['First step', 'Curve control', 'Race rhythm'];
const weekdays = ['Monday', 'Wednesday', 'Friday'];
const focuses = [
  'Accelerate from a standing start and rise gradually.',
  'Stay tall on the bend and carry a relaxed stride into the straight.',
  'Hold a smooth stride through the 200 m and 400 m.',
];
const caps = [
  'Learn the start position. Run smoothly and recover fully between reps.',
  'Repeat the same distances. Aim for quick, quiet steps and loose shoulders.',
  'Keep your standing starts relaxed. Work on running tall through the curve. Skip extra distance if you practice block starts.',
  'Choose sprint-floats or tempo for session C. Finish while your posture is steady.',
  'Practice a smooth bend and an even pace. Choose optional drills on at most one day this week.',
  'Run fewer reps. Skip optional runs and record what felt smoothest.',
];
const saturday = (week) => (week - 1) % 3;
const weekendFocus = [
  [
    'Start mechanics',
    'Start standing and build speed gradually. Practice block starts only with clearance and a coach.',
  ],
  [
    'Bend mechanics',
    'Practice a gentle lean on the walk. Run tall and let your hands and shoulders relax.',
  ],
  [
    '200 m and 400 m rhythm',
    'Choose sprint-floats or tempo. Walk until your breathing returns to normal.',
  ],
  [
    'Drive phase',
    'Push back through the ground and rise smoothly. Keep all seven standing starts if you also practice from blocks.',
  ],
  [
    'Control on the curve',
    'Keep the bend smooth. Build speed gradually in each flying 10 and coast down beyond the finish.',
  ],
  [
    'Easy rhythm',
    'Use just two relaxed intervals with full recovery. Skip time trials and extra sprints.',
  ],
];
const library = { ...window.SPRINT_GUIDE };
const extra = {};
function drill(id, name, dose, cue, muscles, why, how, kind, rest) {
  extra[id] = { name, dose, cue, kind, rest, code: id };
  library[name] = { how, muscles, why };
}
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
const sessionKey = (w, d) => w + '-' + d;
function options(w, d, s) {
  const saved = s.sessions[sessionKey(w, d)] || {};
  return {
    fromBlocks: d === 0 && !!saved.fromBlocks,
    tempo: d === 2 && (s.weekend || w === 4) && !!saved.tempo,
  };
}

// Preserve the original drill codes when the interval option or block starts change.
function trackItems(day, block) {
  return days[day].blocks[block].items.map((item, i) => ({
    ...item,
    code: days[day].id + block + i,
    kind: 'Track',
  }));
}

function optionalItems(day = d) {
  return trackItems(day, 4).map((item) => ({ ...item, optional: true }));
}

function makeSession(w, d, s) {
  const { fromBlocks, tempo } = options(w, d, s);
  const [warm, tech, run, cool] = days[d].blocks.slice(0, 4).map((block, i) => ({
    minutes: block.minutes,
    items: trackItems(d, i),
  }));
  if (w === 6) {
    run.items[0].dose = ['2 × 10 yd', '2 × 20 yd', '2 rounds'][d];
    run.items[1].dose = ['2 × 20 yd', '2 reps', '2 rounds'][d];
    run.minutes = 8;
  }
  if ((s.weekend || w === 4) && d === 2) {
    run.items.splice(tempo ? 0 : 1, 1);
    if (s.weekend) run.minutes = w === 6 ? 5 : 8;
  }

  const blocks = [];
  function block(title, icon, minutes, items, tip = '') {
    blocks.push({ title, icon, minutes, items, tip });
  }
  block(
    'Warm-up',
    'sun',
    warm.minutes,
    warm.items,
    'Wear running shoes and warm up at an easy pace. Use marching steps instead of skips if needed.',
  );
  block('Sprint mechanics', 'shoe', tech.minutes, tech.items);
  if (fromBlocks) {
    const [count, , cue] = blockPractice(w, s.weekend);
    const launch = {
      ...extra.launch,
      dose: startDose(w, s.weekend),
      cue: cue + ' ' + extra.launch.cue,
    };
    block(
      'Starting blocks',
      'track',
      count === 1 ? 5 : 8,
      [{ ...extra.set }, launch],
      'Use secure blocks and a track coach. Build speed smoothly, well below maximum. Rest 2–3 minutes or longer between starts and before standing accelerations. Skip this section if tired or sore.',
    );
  }

  const recovery = [
    'Keep both standing distances even on block days. Walk back and rest for 1–2 minutes or more after each rep. Leave room to coast and stop if form fades.',
    'Use a clear, flat lane with room to coast. Walk back after every rep and rest for 1–2 minutes or longer until ready.',
    'Finish each round with an easy recovery. Walk longer whenever needed. Keep your shoulders relaxed and finish while your stride is still smooth.',
  ];
  block(
    ['Standing accelerations', 'Bend and stride', 'Speed endurance'][d],
    'bolt',
    run.minutes,
    run.items,
    recovery[d],
  );
  block('Cool-down', 'leaf', cool.minutes, cool.items);
  return {
    blocks,
    minutes: blocks.reduce((sum, b) => sum + b.minutes, 0),
    items: blocks.flatMap((b) => b.items),
  };
}
