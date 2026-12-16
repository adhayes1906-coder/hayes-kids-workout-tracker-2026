'use strict';
const paths = {
  workout: 'M4 8v8m3-11v14m10-14v14m3-11v8M2 12h2m3 0h10m3 0h2',
  calendar:
    'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM7 3v4m10-4v4M3 10h18M8 15h2m4 0h2',
  progress: 'M3 3v18h18M7 16v-3m5 3V9m5 7V5',
  library: 'M12 6C9 4 6 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2v15',
  timer: 'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m6 2 2-2m-8 8 3-4',
  settings:
    'M4 7h7m4 0h5M4 17h3m4 0h9M15 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  down: 'm6 9 6 6 6-6',
  close: 'm6 6 12 12m0-12L6 18',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  bolt: 'm14 2-11 12h8l-1 8 11-13h-8z',
  check: 'm4 12 5 5L20 6',
  play: 'M6 4l13 8-13 8Z',
  pause: 'M8 4v16M16 4v16',
  time: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  blocks: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  track:
    'M3 21v-5C3 8 9 3 16 3h5M7 21v-5a9 9 0 0 1 9-9h5M11 21v-5a5 5 0 0 1 5-5h5M15 21v-5a1 1 0 0 1 1-1h5',
  ball: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M3 8l18 8M16 3 8 21M8 3q7 10-4 15M20 6q-11 5-4 15',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  jump: 'm4 10 4-4 4 4M8 6v11m5-11 4-4 4 4M17 2v12M3 21h18',
  plus: 'M4 12h16M12 4v16',
  shoe: 'M4 4l5 2 3 5 5 3 4 1q2 1 0 4H3Q1 17 2 13l2-9zM2 15l6 1h13M9 9l-2 1m5 1-2 2',
  leaf: 'M20 3c-8 4-14 0-16 9-2 10 14 10 16-1zM3 21l11-11',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7v.2',
  shield: 'M12 2 3 6v6q1 6 9 10 8-4 9-10V6zM8 12l3 3 5-6',
  export: 'M3 15v5h18v-5M12 3v12m-5-5 5 5 5-5',
  print: 'M6 8V3h12v5m0 9h3V8H3v9h3m0-4h12v8H6z',
  more: 'M5 12v.1M12 12v.1M19 12v.1',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  note: 'M5 4h14v17H5zM9 2v4m6-4v4M9 11h6m-6 4h5',
};
paths.weight = paths.workout;
function icon(k, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${k === 'more' ? 4 : 1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
}
const $ = (k) => document.querySelector(k),
  $$ = (k) => Array.from(document.querySelectorAll(k));
const firstSaturday = '2026-12-19';
const scheduleKey = 'ct-schedule-v1';
const storageKey = (season) => (season ? 'ct-weekend-v1' : 'ct-training-v1');
function readSaved(name) {
  try {
    return JSON.parse(localStorage.getItem(name)) || {};
  } catch {
    return {};
  }
}
const esc = (x) =>
  String(x ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const pad = (n) => String(n).padStart(2, '0');
const iso = (dt) => [dt.getFullYear(), pad(dt.getMonth() + 1), pad(dt.getDate())].join('-');
const today = () => iso(new Date());
function firstMonday() {
  const v = new Date();
  v.setDate(v.getDate() + ((8 - v.getDay()) % 7));
  return iso(v);
}
function mondayForSaturday(date) {
  const v = new Date(date + 'T12:00');
  v.setDate(v.getDate() + ((6 - v.getDay()) % 7) - 5);
  return iso(v);
}
function currentMonday() {
  const v = new Date();
  v.setDate(v.getDate() - ((v.getDay() + 6) % 7));
  return iso(v);
}
const preference = readSaved(scheduleKey);
const isSeason = () => preference.mode !== 'full' && (!preference.end || today() <= preference.end);
const weekend = isSeason(),
  key = storageKey(weekend);
let saved = readSaved(key);
const state = {
  week: 1,
  day: 0,
  start: weekend ? mondayForSaturday(firstSaturday) : firstMonday(),
  sessions: {},
  court: {},
  ...saved,
  weekend,
};
const canTrain = () => !weekend || today() === iso(dateAt(5));
const canPlay = () => !weekend || today() === iso(dateAt(6));
const inSeasonTip =
  'Skip Saturday for a game, a tournament, fatigue or a hard practice within 48 hours. No makeups on Sunday or weekdays.';
const focusText = (week) => (weekend ? weekendFocus[week - 1][1] : caps[week - 1]);
const skillTitle = (i) => (i ? 'Passing reads' : 'Ball handling');
let w = state.week,
  d = weekend ? saturday(w) : state.day,
  view = 'workout',
  openBlocks = new Set([0]),
  step = 0;
const main = $('#main'),
  sheet = $('#sheet');
let toastTimer;
function toast(msg) {
  $('#toast').textContent = msg;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 3400);
}
function save() {
  state.week = w;
  state.day = d;
  try {
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch {
    toast('Device storage is unavailable. Export your log before leaving.');
    return false;
  }
}
const dateAt = (offset, week = w) => {
  const x = new Date(state.start + 'T12:00');
  x.setDate(x.getDate() + 7 * (week - 1) + offset);
  return x;
};
// Compare ISO calendar dates at UTC midnight to avoid a one-hour DST offset.
function scheduledWeek() {
  return 1 + Math.floor((Date.parse(currentMonday()) - Date.parse(state.start)) / 604800000);
}
function followCalendar() {
  if (!weekend) return;
  const elapsed = scheduledWeek() - 1;
  if (elapsed >= 6) {
    // Never recycle a session record when the season lasts longer than six weeks.
    const rows = sessionRows();
    if (rows.length) (state.archives ??= []).unshift({ start: state.start, rows });
    state.start = iso(dateAt(0, 1 + 6 * Math.floor(elapsed / 6)));
    state.sessions = {};
    state.court = {};
  }
  w = Math.max(1, scheduledWeek());
  d = saturday(w);
  openBlocks = new Set([0]);
}
const fmt = (dt, full = false) =>
  dt.toLocaleDateString('en-US', {
    ...(full ? { weekday: 'short' } : {}),
    month: 'short',
    day: 'numeric',
  });
function record(week = w, day = d) {
  return state.sessions[sessionKey(week, day)] || { checks: {} };
}
function current() {
  const k = sessionKey(w, d);
  return (state.sessions[k] ??= { checks: {} });
}
const session = (week = w, day = d) => makeSession(week, day, state);
function stats(week = w, day = d) {
  const rec = record(week, day),
    list = session(week, day).items.filter((x) => !x.optional),
    done = list.filter((x) => rec.checks[x.code]).length,
    total = list.length;
  return { done, total, pct: Math.round((done * 100) / total), complete: done === total, log: rec.log };
}
function btn(action, label, css = '', attrs = '') {
  return `<button type="button" data-a="${action}" class="${css}" ${attrs}>${label}</button>`;
}
const ib = (action, ic, title, css = 'iconbtn') =>
  btn(action, icon(ic, 21), css, `title="${title}" aria-label="${title}"`);
const badge = (ic, css = '') => `<span class="badge ${css}">${icon(ic, 22)}</span>`;
const bar = (pct) => `<div class="bar"><i style="width:${pct}%"></i></div>`;
const tabs = { workout: 'Workout', calendar: 'Calendar', progress: 'Progress', library: 'Exercises' };
function renderHeader() {
  $('#header').innerHTML = `<div class="wrap header">
  ${btn('view:workout', '<img src="emblem.svg" alt=""><span>COURT <b>+</b> TRACK</span>', 'brand', 'aria-label="Court and Track home"')}
  <nav aria-label="Training views">${Object.entries(tabs)
    .map(([id, name]) =>
      btn(
        'view:' + id,
        icon(id) + name,
        view === id ? 'active' : '',
        view === id ? 'aria-current="page"' : '',
      ),
    )
    .join('')}</nav>
  <div class="actions">${ib('timer', 'timer', 'Timer')}${ib('settings', 'settings', 'Settings and export')}</div>
 </div>`;
}
function weeks() {
  return `<div class="week-pick"><div class="row"><h3>Training week</h3>${btn('timeline', '6-week plan ' + icon('right', 14), 'link')}</div>
 <div class="weeks">${timeline.map((t) => btn('week:' + t.week, t.week, '', `aria-label="Week ${t.week}" aria-pressed="${t.week === w}"`)).join('')}</div></div>`;
}
const weekName = () => (weekend ? weekendFocus[w - 1][0] : timeline[w - 1].title.split(' — ')[1]);
function infoWeek() {
  return `<div class="focus"><span class="kicker">Week ${w} focus</span><h3>${weekName()}</h3><p>${record().fromBlocks ? blockPractice(w, weekend)[2] + ' Take full recovery between reps. Keep the planned standing accelerations.' : focusText(w)}</p>${btn('timeline', 'See full progression ' + icon('arrow', 16), 'link')}</div>`;
}
function weekendPicker() {
  const done = stats().complete,
    skill = sunday(w);
  return `<aside><div class="panel picker season-picker">${weeks()}
 <div class="sessions"><h3>${w === scheduledWeek() ? 'This weekend' : 'Week ' + w + ' preview'}</h3><div class="weekend-days">
 ${btn('day:' + d, `<span class="letter">${done ? icon('check') : days[d].id}</span><span><strong>Saturday</strong><small>${shortTitles[d]} · ${session().minutes} min</small></span>`, 'day', 'aria-pressed="true"')}
 ${btn('court:' + skill, `<span class="letter">${icon(state.court[w + '-' + skill] ? 'check' : 'leaf', 18)}</span><span><strong>Sunday</strong><small>Rest or easy skills</small></span>`, 'day')}
 </div></div></div>${infoWeek()}${btn('safe', icon('shield') + 'Training safety ' + icon('right', 16), 'safe-link')}</aside>`;
}
function dayPick() {
  if (weekend) return weekendPicker();
  return `<aside><div class="panel picker">${weeks()}<div class="sessions"><h3>Sessions</h3><div class="days">${days
    .map((t, i) => {
      const st = stats(w, i);
      return btn(
        'day:' + i,
        `<span class="letter">${st.complete ? icon('check') : t.id}</span><span><strong>${shortTitles[i]}</strong><small>${weekdays[i]} · ${session(w, i).minutes} min</small></span>${icon('right', 17)}`,
        'day',
        `aria-label="Session ${t.id}, ${shortTitles[i]}" aria-pressed="${i === d}"`,
      );
    })
    .join(
      '',
    )}</div></div></div>${infoWeek()}${btn('safe', icon('shield') + 'Training safety ' + icon('right', 16), 'safe-link')}</aside>`;
}
function blockHTML(block, i) {
  const n = block.items.filter((x) => record().checks[x.code]).length;
  return `<section class="block panel ${openBlocks.has(i) ? 'open' : ''}">
 ${btn(
   'expand:' + i,
   `${badge(block.icon, block.icon)}<span class="block-name"><strong>${block.title === 'Sprint add-on' ? 'Optional activities' : block.title}</strong><small>${block.minutes} min · ${block.title === 'Standing accelerations' ? block.items[0].dose + ' + ' + block.items[1].dose : block.items.length + ' exercises'}</small></span>
 <span class="count ${n === block.items.length ? 'complete' : ''}">${n === block.items.length ? icon('check', 17) : n + ' / ' + block.items.length}</span>${icon('down', 18)}`,
   'block-toggle',
   `aria-expanded="${openBlocks.has(i)}" aria-controls="b${i}"`,
 )}
 <div class="contents" id="b${i}" ${openBlocks.has(i) ? '' : 'hidden'}>
 ${block.tip ? `<p class="tip">${block.tip}</p>` : ''}
 ${block.items
   .map(
     (x) => `<div class="exercise">
 <label class="check"><input type="checkbox" ${canTrain() ? '' : 'disabled'} aria-label="Complete ${esc(x.name)}" data-check="${x.code}" ${record().checks[x.code] ? 'checked' : ''}><span>${icon('check', 15)}</span></label>
 ${btn('guide:' + x.code, `<span><strong>${x.name}</strong><small>${x.cue}</small></span><b class="dose">${x.dose}</b>${icon('right', 16)}`, 'exercise-text')}</div>`,
   )
   .join('')}
 </div></section>`;
}
function optionalItems(day = d) {
  return days[day].blocks
    .find((b) => b.optional)
    .items.map((x, i) => ({
      ...(x.name === 'Two-hand farmer carry' ? extra.walk : x),
      code: x.name === 'Two-hand farmer carry' ? 'walk' : days[day].id + '4' + i,
      kind: 'Track',
    }));
}
function optionalPanel() {
  const items = optionalItems();
  const warning = weekend
    ? 'Saturday alternatives only. Use a coach-approved substitution in place of a similar drill. Skip extra running, especially on block or game weekends.'
    : w === 6
      ? 'Take the lighter week. Save these choices for another time.'
      : record().fromBlocks
        ? 'On a block day, save extra running for another session. Choose a lighter alternative only with your coach.'
        : w === 5
          ? 'Choose at most one day this week for a sprint add-on.'
          : 'Only if fresh and your coach agrees. Avoid adding extra sprints after hard court or strength work.';
  return `<details class="panel optional-panel" ${record().showExtras ? 'open' : ''}><summary>${icon('plus', 19)}<span class="grow">Optional activities</span>${icon('down', 18)}</summary>
 <div><p class="tip">${warning} These choices never count toward completion. If chosen, do them before cooling down.</p>
 ${weekend ? '' : d === 2 ? '<p>Use the rhythm run or bike in place of the tempo intervals.</p>' : d === 0 ? '<p>Choose either the extra run or the bike.</p>' : ''}
 ${items
   .map(
     (
       x,
       i,
     ) => `<div class="exercise"><label class="check"><input type="checkbox" data-extra="${x.code}" ${canTrain() ? '' : 'disabled'} aria-label="Record optional ${x.name}" ${record().checks[x.code] ? 'checked' : ''}><span>${icon('check', 15)}</span></label>
 ${btn('extra:' + i, `<span><strong>${x.name}</strong><small>${x.cue}</small></span><b class="dose">${x.dose}</b>${icon('right', 16)}`, 'exercise-text')}</div>`,
   )
   .join('')}
 <div class="row">${weekend ? btn('court:' + sunday(w), 'Sunday · ' + skillTitle(sunday(w)) + ' ' + icon('right', 15), 'link') : btn('court:0', 'Ball handling ' + icon('right', 15), 'link') + btn('court:1', 'Passing reads ' + icon('right', 15), 'link')}</div>
 </div></details>`;
}
function heroAction(st) {
  if (weekend && !canTrain()) {
    if (scheduledWeek() > 0 && w !== scheduledWeek())
      return btn('week:' + scheduledWeek(), icon('calendar', 17) + 'This weekend', 'primary');
    if (canPlay()) return btn('court:' + sunday(w), icon('leaf', 17) + 'Sunday plan', 'primary');
    return btn('preview', icon('calendar', 17) + 'Preview Saturday', 'primary');
  }
  return btn(
    st.complete ? 'log' : 'start',
    icon(st.complete ? 'note' : 'play', 17) +
      (st.complete
        ? st.log
          ? 'Review log'
          : 'Log workout'
        : st.done
          ? 'Resume workout'
          : 'Start workout'),
    'primary',
  );
}
function seasonBanner() {
  return btn(
    'season',
    icon('ball', 18) + '<span><b>Basketball season</b> · Weekends only</span>' + icon('right', 17),
    'season-banner',
  );
}
function workout() {
  const { blocks, minutes, combine, more } = session(),
    st = stats();

  return `${weekend ? seasonBanner() : ''}<section class="hero">
 <div class="hero-copy">
 <div class="eyebrow"><i></i> ${weekend ? 'Sat · ' + fmt(dateAt(5)) : 'Week ' + pad(w)} <em>/</em> Session ${days[d].id}</div>
 <h1>${titles[d]}</h1>
 <div class="meta"><span>${icon('time', 17)}${minutes} min</span><span>${icon('blocks', 17)}${blocks.length} blocks</span><span>${icon(combine ? 'weight' : 'track', 18)}${combine ? 'Track + strength' : more ? 'Extended sprint' : 'Sprint'}</span></div>
 <div class="hero-buttons">${heroAction(st)}${btn('options', icon('settings', 18) + 'Options', 'ghost')}</div></div></section>
 <div class="layout">${dayPick()}
 <div class="plan">
 <div class="row titleline"><h2>${weekend ? 'Saturday workout' : 'Session plan'}</h2><span class="fraction"><b>${st.done} / ${st.total}</b> done</span></div>${bar(st.pct)}
 <div class="row summary">${d === 0 ? btn('starts', icon('track', 17) + (record().fromBlocks ? 'Block starts · ' + startDose(w, weekend) : 'Practice starting blocks') + icon('right', 15), 'link start-link') : '<p>' + focuses[d] + '</p>'}${btn('safe', icon('shield', 16) + 'Safety', 'link')}</div>
 ${weekend ? `<p class="tip season-advice">${canTrain() ? '' : 'Preview only. Check off this workout on ' + fmt(dateAt(5), true) + '. '}${inSeasonTip}</p>` : ''}
 ${st.log?.pain > 2 ? '<p class="warn">Stop training and tell your parent and clinician about your pain before returning.</p>' : ''}
 ${blocks.map((b, i) => (!more && b.title === 'Cool-down' ? optionalPanel() : '') + blockHTML(b, i)).join('')}
 <div class="row logrow">${canTrain() || st.log ? btn('log', icon('note', 18) + (st.log ? 'Review session log' : 'Log session'), 'solid') : btn('preview', icon('calendar', 18) + 'Saturday plan', 'outline')}${btn('expandall', openBlocks.size === blocks.length ? 'Collapse all' : 'Expand all', 'link')}</div>
 ${combine ? `<section class="panel court-note jump-note">${badge('jump')}<div><h3>Vertical jump training</h3><p>${d ? 'Single-leg drive and ankle strength for layups.' : 'Two-foot power for rebounds and jump stops.'} Choose Options to adjust the strength and landing drills.</p>${btn('jumpplan', 'See jump progression ' + icon('arrow', 16), 'link')}</div></section>` : ''}
 <section class="panel court-note">${badge('ball', 'sun')}<div>${weekend ? `<h3>Sunday recovery</h3><p>Rest or choose eight easy minutes of ${skillTitle(sunday(w)).toLowerCase()} if you feel fresh. No sprinting, jumping or lifting.</p>${btn('court:' + sunday(w), 'View Sunday ' + icon('arrow', 16), 'link')}` : `<h3>Point guard skills</h3><p>Save these easy ball drills for a recovery day. Skip them on practice days.</p>${btn('court:' + (d === 1 ? 1 : 0), 'View ball drills ' + icon('arrow', 16), 'link')}`}</div></section>
 <details class="smallfocus"><summary>Week ${w} · ${weekName()}</summary><p>${focusText(w)}</p></details>
 </div></div>`;
}
function pageTitle(label, title, action = '') {
  return `<div class="page-title row"><div><div class="kicker">${label}</div><h1>${title}</h1></div>${action}</div>`;
}
function weekendCalendar() {
  const day = saturday(w),
    skill = sunday(w);
  const rows = weekdaysShort
    .map((label, i) => {
      const sat = i === 5,
        sun = i === 6;
      const done = sat ? stats(w, day).complete : sun && state.court[w + '-' + skill];
      const info = sat
        ? 'Session ' + days[day].id + ' · ' + session(w, day).minutes + ' min'
        : sun
          ? 'Optional · ' + skillTitle(skill) + ' · 8 min'
          : 'No extra training';
      const body = `<span class="date"><small>${label}</small>${dateAt(i).getDate()}</span>${badge(sat ? ['bolt', 'track', 'timer'][day] : sun ? 'ball' : 'leaf', sun ? 'sun' : sat ? '' : 'rest')}<span class="grow"><strong>${sat ? titles[day] : sun ? 'Rest or easy skills' : 'No workout'}</strong><small>${info}</small></span>${sat || sun ? icon(done ? 'check' : 'right', 18) : ''}`;
      return sat || sun
        ? btn(sat ? 'day:' + day : 'court:' + skill, body, 'event')
        : `<div class="event offday">${body}</div>`;
    })
    .join('');
  return (
    pageTitle(
      'Weekends only',
      'Calendar',
      btn('dates', icon('calendar', 17) + 'Start date', 'outline'),
    ) +
    `<div class="layout"><aside><div class="panel picker">${weeks()}</div>${infoWeek()}</aside><div class="plan">
 <div class="row titleline"><h2>${fmt(dateAt(0))} – ${fmt(dateAt(6))}</h2><span class="kicker">Week ${w}</span></div>
 <div class="panel weekend-calendar">${rows}</div><p class="tip">${inSeasonTip}</p>${seasonBanner()}</div></div>`
  );
}
function calendar() {
  if (weekend) return weekendCalendar();
  const events = [
    'First-step power',
    'Ball handling',
    'Curve control',
    'Rest',
    'Race rhythm',
    'Passing reads',
    'Rest',
  ];
  return (
    pageTitle(
      'Six-week schedule',
      'Calendar',
      btn('dates', icon('calendar', 17) + 'Start date', 'outline'),
    ) +
    `
 <div class="layout"><aside><div class="panel picker">${weeks()}</div>${infoWeek()}</aside><div class="plan">
 <div class="row titleline"><h2>${fmt(dateAt(0))} – ${fmt(dateAt(6))}</h2><span class="kicker">Week ${w}</span></div>
 <p class="intro">${timeline[w - 1].focus} ${focusText(w)}</p>
 <div class="panel">${events
   .map((item, i) => {
     const m = [0, 2, 4].indexOf(i),
       c = [1, 5].indexOf(i),
       rest = m < 0 && c < 0,
       done = m >= 0 ? stats(w, m).complete : state.court[w + '-' + c];
     const desc =
       m >= 0
         ? `Session ${days[m].id} · ${session(w, m).minutes} min`
         : rest
           ? 'Full day off'
           : 'Optional · 8 min';
     const body = `<span class="date"><small>${weekdaysShort[i]}</small>${dateAt(i).getDate()}</span>${badge(m >= 0 ? ['bolt', 'track', 'timer'][m] : rest ? 'leaf' : 'ball', c >= 0 ? 'sun' : rest ? 'rest' : '')}<span class="grow"><strong>${item}</strong><small>${desc}</small></span>${rest ? '' : icon(done ? 'check' : 'right', 18)}`;
     return rest
       ? `<div class="event">${body}</div>`
       : btn(m >= 0 ? 'day:' + m : 'court:' + c, body, 'event');
   })
   .join('')}</div>
 <p class="tip">Games, meets and hard practices count as training. Replace a planned workout when they overlap. Leave at least 48 hours between hard leg sessions and take extra rest for soreness. Never double up to catch up.</p>
 </div></div>`
  );
}
const weekdaysShort = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const allStats = () =>
  timeline.flatMap((t) =>
    (weekend ? [saturday(t.week)] : [0, 1, 2]).map((i) => ({
      week: t.week,
      day: i,
      ...stats(t.week, i),
    })),
  );
function progress() {
  const all = allStats(),
    finished = all.filter((x) => x.complete).length,
    logs = all.filter((x) => x.log).sort((a, b) => b.log.date.localeCompare(a.log.date)),
    min = logs.reduce((n, x) => n + Number(x.log.minutes), 0);
  const next = all.find((x) => (!weekend || x.week >= scheduledWeek()) && !x.complete && !x.log);
  return (
    pageTitle(
      weekend ? 'Basketball season' : 'Training log',
      'Progress',
      btn('export', icon('export', 17) + 'Export CSV', 'outline'),
    ) +
    `
 <div class="totals">${[
   [finished + ' / ' + all.length, 'Completed'],
   [min, 'Minutes logged'],
   [Object.values(state.court).filter(Boolean).length, 'Court days'],
 ]
   .map(([n, label]) => `<div class="panel"><h2>${n}</h2><small>${label}</small></div>`)
   .join('')}</div>
 <div class="cols"><section><h2>Six-week overview</h2><div class="panel overview">
 ${timeline
   .map((t) => {
     const row = all.filter((x) => x.week === t.week);
     return `<div class="row"><b>Week ${t.week}${weekend ? '<small>' + fmt(dateAt(5, t.week)) + '</small>' : ''}</b><div>${row.map((v) => btn('visit:' + v.week + '-' + v.day, (v.complete ? icon('check', 15) : weekend ? shortTitles[v.day] : days[v.day].id) + ' ' + v.pct + '%', v.complete ? 'success' : v.done || v.log ? 'partial' : '', `aria-label="Week ${v.week}, session ${days[v.day].id}, ${v.pct} percent"`)).join('')}</div></div>`;
   })
   .join('')}
 </div><p class="tip">${weekend ? 'Log what you finish on Saturday, even if you stop early. Skip missed workouts.' : 'Check every exercise you finish. You can log a shortened session at any time. A partial workout stays in the log.'}</p>
 ${next ? btn('visit:' + next.week + '-' + next.day, 'Next up · Week ' + next.week + ' ' + days[next.day].id + ' ' + icon('arrow', 17), 'solid') : ''}</section>
 <section><h2>Session logs</h2><div class="panel">
 ${logs.length ? logs.map((x) => btn('review:' + x.week + '-' + x.day, `<span class="grow"><small>${fmt(new Date(x.log.date + 'T12:00'))} · Week ${x.week} ${days[x.day].id}</small><strong>${titles[x.day]}</strong><small>${x.log.minutes} min · Effort ${x.log.effort}/10 · Back pain ${x.log.pain}/10</small>${x.log.reach ? `<small>Jump reach · ${esc(x.log.reach)} in</small>` : ''}${x.log.lift ? `<small>${esc(x.log.lift)}</small>` : ''}${x.log.starts ? `<small>Blocks · ${esc(x.log.starts)}</small>` : ''}${x.log.note ? `<small class="notes">${esc(x.log.note)}</small>` : ''}</span>${icon('right', 16)}`, 'event')).join('') : `<div class="blank">${badge('note')}<h3>No sessions logged yet</h3><p>Save minutes, effort and how your back felt after each workout.</p>${canTrain() ? btn('log', 'Log current session', 'link') : btn('view:calendar', 'See weekend dates', 'link')}</div>`}
 </div><p class="intro">Only saved in this browser or Home Screen app. Export a copy before switching devices or clearing site data.</p>${state.archives?.length ? '<details><summary>Earlier weekends</summary>' + archiveHistory(state) + '</details>' : ''}${btn('history', 'View ' + (weekend ? 'full schedule' : 'weekend') + ' history ' + icon('right', 16), 'link')}</section></div>`
  );
}
const exercises = Object.values(extra)
  .concat(days.flatMap((d) => d.blocks.flatMap((b) => b.items.map((x) => ({ ...x, kind: 'Track' })))))
  .filter((x, i, a) => library[x.name] && i === a.findIndex((y) => y.name === x.name));
const cat = (x) =>
  ['Plyometrics', 'Landing'].includes(x.kind) ? 'Plyometrics' : x.kind === 'MF03' ? 'Strength' : x.kind;
let filter = 'All',
  search = '';
function libraryList() {
  const list = exercises.filter(
    (x) =>
      (filter === 'All' || cat(x) === filter) &&
      [x.name, x.kind, library[x.name].muscles]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return list.length
    ? list
        .map((x) =>
          btn(
            'exercise:' + exercises.indexOf(x),
            badge(
              { Track: 'track', Strength: 'weight', Plyometrics: 'jump', 'Point guard': 'ball' }[cat(x)],
              cat(x) === 'Point guard' ? 'sun' : '',
            ) +
              `<span class="grow"><strong>${x.name}</strong><small>${library[x.name].muscles}</small></span>${icon('right', 18)}`,
            'panel event',
          ),
        )
        .join('')
    : '<p>Try another exercise name, muscle or category.</p>';
}
function libraryView() {
  return (
    pageTitle('Form and technique', 'Exercises', btn('safe', icon('shield', 17) + 'Safety', 'outline')) +
    `
 <label class="search">${icon('search')}<input id="search" aria-label="Search exercises" type="search" value="${esc(search)}" placeholder="Search exercise or muscle"></label>
 <div class="library-intro">${btn('jumpplan', icon('jump', 16) + 'Vertical jump progression ' + icon('right', 15), 'link')}</div>
 <div class="chips">${['All', 'Track', 'Strength', 'Plyometrics', 'Point guard'].map((v) => btn('filter:' + v, v, filter === v ? 'chosen' : '', `aria-pressed="${filter === v}"`)).join('')}</div>
 <div id="results">${libraryList()}</div>`
  );
}
function draw(top = false) {
  renderHeader();
  main.className = 'wrap ' + view;
  main.innerHTML =
    { workout, calendar, progress, library: libraryView }[view]() +
    `<footer><span>Point guard &nbsp; / &nbsp; 200 m &nbsp; / &nbsp; 400 m</span>${btn('install', 'Add to iPhone ' + icon('right', 15), 'link')}</footer>`;
  if (top) window.scrollTo(0, 0);
}
function focusSession(week, day) {
  w = week;
  d = weekend ? saturday(week) : day;
  view = 'workout';
  openBlocks = new Set([0]);
  save();
  draw(true);
}
function check(code, on) {
  const r = current();
  if (on) r.checks[code] = true;
  else delete r.checks[code];
  save();
  const top = window.scrollY;
  draw();
  window.scrollTo(0, top);
}
function modal(title, html, kind = '') {
  sheet.className = kind;
  sheet.innerHTML = `<div class="row dialog-head"><h2 id="sheetTitle">${title}</h2>${ib('close', 'close', 'Close')}</div><div class="dialog-body">${html}</div>`;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}
const close = () => {
  sheet.querySelector('video')?.pause();
  sheet.close();
};
const mfRules =
  'Use the Vimexiter MF03 only with clinician clearance for the specific movement and direct supervision from a qualified coach. Check the manual, fit, bar weight, bench, locks and safety stops. Have a spotter for the press. The unloaded bar can be too heavy. Use the bodyweight option if anything is uncertain.';
const stopText =
  'Stop for pain, tingling, weakness, dizziness or a loss of control. Tell a parent or coach. For new or worsening symptoms, or back pain above 2/10, get medical advice before returning.';
const cleared =
  'Have your pediatrician, orthopedist or physical therapist clear this plan, including sprinting, jumps and resistance training. Follow your own brace and activity instructions.';
function safety() {
  modal(
    'Training safety',
    `<div class="notice">${icon('shield', 24)}<div><strong>Before your first session</strong><p>${cleared}</p></div></div>
 <h3>Protect your back</h3><p>Keep your spine in a comfortable position and breathe through each rep. Skip loaded squats, heavy overhead work, twisting under load, weighted jumps and max tests. Use the easier option if you can’t stay balanced.</p>
 <h3>MF03 setup</h3><p>${mfRules}</p><p>Keep each set easy enough for three more clean reps. Rest 60–90 seconds or longer between sets. No automatic weight increases.</p>
 <h3>Track and landings</h3><p>Train with an adult. Warm up first. Use a clear, flat outdoor lane with space to slow down. A bike or march can replace a run. Start with step-and-hold drills and only progress to tiny jumps with clearance. No box drops.</p>
 <h3>Recovery</h3><p>Use this plan in place of overlapping workouts. Count games, meets and hard practices as hard days and protect 48 hours of recovery between hard leg sessions. Skip optional work first. If lifting later, warm up again.</p>
 <p class="warn">${stopText}</p>
 <p class="sources">Further reading · <a href="https://orthoinfo.aaos.org/en/diseases--conditions/idiopathic-scoliosis-in-children-and-adolescents/" target="_blank" rel="noopener noreferrer">AAOS back care</a> · <a href="https://www.mayoclinic.org/healthy-lifestyle/tween-and-teen-health/in-depth/strength-training/art-20047758" target="_blank" rel="noopener noreferrer">Youth strength training</a></p>
 ${btn('close', 'Done', 'solid full')}`,
  );
}
function choice(name, label, yes, copy, disabled = false) {
  return `<label class="choice"><input name="${name}" type="checkbox" ${yes ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span><strong>${label}</strong><small>${copy}</small></span></label>`;
}
function startClinic() {
  const active = record().fromBlocks;
  modal(
    'Starting blocks',
    `<div class="kicker">Session A · Week ${w}</div>
 <h3>${startDose(w, weekend)} from blocks</h3><p>${blockPractice(w, weekend)[2]} These short launches are separate. Keep your ${w === 6 ? '2 × 10 yd and 2 × 20 yd' : '4 × 10 yd and 3 × 20 yd'} standing accelerations. Allow extra time for recovery.</p>
 <div class="notice">${icon('shield', 22)}<p>Get clearance for crouched starts. Use secured blocks on a dry track with your coach and room to slow down. Skip blocks if the position is uncomfortable.</p></div>
 <h3>1. On your marks</h3><p>Have a coach fit and secure the pedals. Brace both feet against them. Rear knee down, hands just behind the line, neck relaxed.</p>
 <h3>2. Set</h3><p>Raise your hips to the comfortable position your coach taught you. Keep even pressure on the pedals and wait for the signal.</p>
 <h3>3. Drive out</h3><p>On the cue, push through both pedals. Drive the opposite arm, take quick first steps and let your body rise gradually. Stay in your lane. Coast to a stop, walk back and rest at least 2–3 minutes.</p>
 <details class="block-program"><summary>${weekend ? 'Saturday block sessions' : 'All six weeks'}</summary>${weekend ? [1, 4].map((week) => `<div class="phase"><strong>Week ${week} · ${startDose(week, true)}</strong><p>${blockPractice(week, true)[2]}</p></div>`).join('') : starts.map(([a, b, focus], i) => `<div class="phase"><strong>Week ${i + 1} · ${startDose(i + 1)}</strong><p>${focus}</p></div>`).join('')}</details>
 <p class="tip">Stop for back discomfort, slipping or loss of control. Save one coaching cue in your log. Optional activities stay on the plan. ${weekend ? 'Keep landing drills grounded. Use just one easy set of leg work and skip extra runs.' : 'Save extra running for another day and keep one set of jumps and leg work.'}</p>
 ${active ? btn('offblocks', 'Turn off block practice', 'outline full') : `<form id="startsform">${choice('coach', 'Cleared for block starts', false, 'My clinician has cleared this position and a track coach will supervise.')}<button class="solid full">Use blocks in this session</button></form>`}`,
  );
  if (!active) {
    const f = $('#startsform');
    f.elements.coach.required = true;
    f.onsubmit = (e) => {
      e.preventDefault();
      setBlocks(true);
    };
  }
}
function setBlocks(enabled) {
  const r = current();
  r.fromBlocks = enabled;
  if (enabled) {
    if (r.mode === 'extended') r.mode = 'track';
    r.jumpSet = r.second = false;
    if (weekend) r.impact = false;
  }
  save();
  close();
  draw();
  toast(enabled ? 'Block starts ready for this session' : 'Block practice off');
}
function workoutOptions() {
  const o = options(w, d, state);
  modal(
    'Workout options',
    `<form id="config"><p>Week ${w} · Session ${days[d].id}. Changes apply only to this workout.</p>
 <label>Workout type<select name="mode">
 ${d < 2 ? `<option value="combined" ${o.mode === 'combined' ? 'selected' : ''}>Track + strength</option>` : ''}
 <option value="track" ${o.mode === 'track' ? 'selected' : ''}>Sprint only</option>
 <option ${weekend ? 'hidden' : ''} value="extended" ${o.mode === 'extended' ? 'selected' : ''} ${o.extended ? '' : 'disabled'}>Sprint + optional block</option>
 </select></label>
 ${d === 0 ? choice('fromBlocks', 'Coached starting blocks', o.fromBlocks, startDose(w, weekend) + ' in addition to the standing starts. Use cleared, coached starts only. Skip the sprint add-on and extra sets.') : ''}
 <div id="combined">
 <h3>Vertical jump training</h3><p>${d ? 'Supported step-ups and calf raises build single-leg power for layups.' : 'Chair squats and bridges build two-foot takeoff strength.'} Use bodyweight first and add only one challenge at a time.</p>
 ${choice('machine', d ? 'MF03 Smith chest press' : 'MF03 low cable row', o.machine, d ? 'Replaces the wall push-up. Only with a compatible bench and spotter.' : 'Replaces shoulder squeezes. Requires the low cable station and a stable seat.')}
 ${d === 1 && w >= 3 && w <= 5 ? choice('plates', 'Light plate calf raise', o.plates, 'For ankle push-off. If cleared, swap standing raises for seated raises with two equal light plates from the MF03 set. No bar or extra sets.') : ''}
 ${choice('impact', 'Low plyometrics', o.impact, w === 1 || w === 6 || (weekend && w < 4) ? 'This week uses grounded landing practice.' : d ? 'Swap weight shifts for low side hops.' : 'Swap calf rises for low jump-and-reach reps. Land softly.', w === 1 || w === 6 || (weekend && w < 4))}
 ${!weekend && (w === 3 || w === 4) ? choice('jumpSet', 'Second set of low jumps', o.jumpSet, 'Only with smooth landings. Stay at one leg strength set today.') : ''}
 ${weekend ? '<p class="tip">One easy strength set per exercise. Choose at most one of block starts, low jumps or light calf weights.</p>' : choice('second', 'Second set on the first leg exercise', o.second, 'Weeks 3–5 only. Add a set of step-ups or chair squats if recovery is good. Use just one set of jumps that day.', w < 3 || w > 5)}
 </div><div id="clearance"><p class="tip" id="clearanceTip">${mfRules}</p>
 ${choice('cleared', 'Cleared and supervised', false, 'My clinician has cleared these movements and a qualified adult is here.')}</div>
 <div id="extended"><p class="tip">The add-on replaces lifting and jumps. Keep the effort comfortable. ${d === 2 ? 'The rhythm run or bike also replaces the tempo set.' : ''}</p>${d !== 1 ? choice('bike', 'Use the bike substitute', o.bike, 'Replaces the extra outdoor run. Do only one.') : ''}</div>
 ${(weekend || w === 4) && d === 2 ? choice('tempo', 'Tempo intervals', o.tempo, 'Swap the sprint-float block for tempo intervals.') : ''}
 ${!weekend && !o.extended ? `<p>${w === 6 ? 'No add-ons during the lighter final week.' : 'Week 5 allows an add-on on one day only. Another session already has it.'}</p>` : ''}
 <p class="tip">${focusText(w)}</p><button class="solid full">Apply options</button></form>`,
  );
  const form = $('#config'),
    refresh = (event) => {
      const extras = ['jumpSet', 'second', 'plates'].map((name) => form.elements[name]).filter(Boolean);
      if (extras.includes(event?.target) && event.target.checked)
        extras.forEach((box) => {
          if (box !== event.target) box.checked = false;
        });
      if (form.elements.jumpSet) {
        const j = form.elements.jumpSet;
        if (event?.target === j && j.checked) form.elements.second.checked = false;
        if (form.elements.second.checked || !form.elements.impact.checked) j.checked = false;
        j.disabled = !form.elements.impact.checked;
      }
      if (weekend) {
        const picks = ['fromBlocks', 'impact', 'plates'].map((k) => form.elements[k]).filter(Boolean);
        if (picks.includes(event?.target) && event.target.checked)
          for (const b of picks) if (b !== event.target) b.checked = false;
      }
      const blockBox = form.elements.fromBlocks;
      if (blockBox) {
        if (blockBox.checked && form.elements.mode.value === 'extended')
          form.elements.mode.value = 'track';
        form.querySelector('option[value=extended]').disabled = blockBox.checked || !o.extended;
        if (blockBox.checked) {
          if (form.elements.second) form.elements.second.checked = false;
          if (form.elements.jumpSet) form.elements.jumpSet.checked = false;
        }
        if (form.elements.second) form.elements.second.disabled = blockBox.checked || w < 3 || w > 5;
        if (form.elements.jumpSet)
          form.elements.jumpSet.disabled = blockBox.checked || !form.elements.impact.checked;
      }
      const m = form.elements.mode.value;
      if (form.elements.tempo) form.elements.tempo.closest('label').hidden = m === 'extended';
      const need =
        form.elements.fromBlocks?.checked ||
        (m === 'combined' &&
          (form.elements.machine?.checked ||
            form.elements.impact?.checked ||
            form.elements.plates?.checked));
      $('#combined').hidden = m !== 'combined';
      $('#extended').hidden = m !== 'extended';
      $('#clearance').hidden = !need;
      $('#clearanceTip').textContent =
        (m === 'combined' && form.elements.machine.checked ? mfRules + ' ' : '') +
        (form.elements.fromBlocks?.checked
          ? 'Use a dry track and have your coach check the anchors and pedal fit. Rest 2–3 minutes or more between starts.'
          : 'Keep reps easy and landings quiet. Stop if anything hurts.');
      form.elements.cleared.required = !!need;
    };
  form.onchange = refresh;
  refresh();
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form),
      r = current();
    r.mode = fd.get('mode');
    for (const k of ['machine', 'impact', 'second', 'bike', 'tempo', 'jumpSet', 'plates', 'fromBlocks'])
      r[k] = fd.has(k);
    if (r.mode !== 'combined') r.machine = r.impact = r.second = r.plates = r.jumpSet = false;
    if (r.mode !== 'extended') r.bike = false;
    else r.tempo = false;
    openBlocks = new Set([0]);
    close();
    save();
    draw();
    toast('Updated this workout');
  };
}
function timelineView() {
  if (weekend)
    return modal(
      'Six-week plan',
      `<p>One Saturday session per weekend. Monday through Friday are free of extra workouts. Sunday is for rest or easy ball skills.</p>
 ${weekendFocus.map(([title, desc], i) => `<div class="phase"><div class="row"><h3>${i + 1} · ${fmt(dateAt(5, i + 1), true)} · ${title}</h3>${ib('week:' + (i + 1), 'right', 'Go to week ' + (i + 1))}</div><p>${desc}</p><small>Sunday · Rest or ${skillTitle(sunday(i + 1)).toLowerCase()}</small></div>`).join('')}
 <p class="tip">${inSeasonTip}</p>${btn('season', 'Training schedule', 'outline full')}`,
    );
  modal(
    'Six-week plan',
    `<p>Three sessions per week. Start with acceleration, work on the curve, then find your 200 m and 400 m rhythm. Stay relaxed and take full recovery.</p>
 ${timeline.map((t, i) => `<div class="phase"><div class="row"><h3>${t.title}</h3>${ib('week:' + t.week, 'right', 'Go to week ' + t.week)}</div><p>${t.focus} ${t.work}</p><small>${caps[i]}</small></div>`).join('')}`,
  );
}
function court(i) {
  const checked = state.court[w + '-' + i];
  modal(
    i ? 'Passing reads' : 'Ball handling',
    `<div class="kicker">Week ${w} · ${weekend ? 'Sunday' : i ? 'Saturday' : 'Tuesday'} · Optional</div>
 ${weekend ? '<p class="tip">Rest is the first choice. If fresh, try up to eight easy minutes on Sunday. Skip these drills on a game or practice weekend. No sprints, jumping or lifting.</p>' : ''}
 <p>Keep this easy. Walk for two minutes and gently move your ankles and shoulders first. Skip if you’re sore or have practice.</p>
 ${courtIDs[i]
   .map((id) => {
     const x = extra[id];
     return `<div class="phase"><strong>${x.name}</strong><b class="dose">${x.dose}</b><p>${x.cue} ${library[x.name].how}</p></div>`;
   })
   .join('')}
 <p>Rest 30–60 seconds between efforts. Finish with a minute of easy walking. Stop if anything hurts.</p>
 ${canPlay() ? btn('markcourt:' + i, checked ? 'Undo court day' : 'Complete court day', 'solid full') : btn('close', 'Sunday preview · Done', 'outline full')}`,
  );
}
function guide(x, guided = false) {
  const g = library[x.name],
    advanced = ['MF03', 'Plyometrics'].includes(x.kind);
  return `<div class="guide-title">${badge(x.kind === 'Strength' || x.kind === 'MF03' ? 'weight' : x.kind === 'Point guard' ? 'ball' : x.kind === 'Plyometrics' ? 'jump' : 'track')}<div><small class="kicker">${x.kind}</small><h2>${x.name}</h2></div></div>
 <div class="big-dose">${x.dose === 'See weekly dose' ? startDose(w, weekend) : x.dose}</div>
 ${advanced ? `<p class="warn">${x.kind === 'MF03' ? mfRules : 'Only with clearance and supervision. Choose grounded steps if you cannot land softly, evenly and pain-free.'}</p>` : ''}
 <p>${g.how}</p>
 ${guided ? `<p class="tip">${x.cue}</p>` : `<h3>Muscles</h3><p>${g.muscles}</p><h3>Why it helps</h3><p>${g.why}</p>`}
 ${x.rest ? `<small>Rest ${x.rest} seconds or longer as needed.</small>` : ''}`;
}
function start() {
  const s = session(),
    st = stats();
  step = s.items.findIndex((x) => !x.optional && !record().checks[x.code]);
  if (step < 0) step = 0;
  modal(
    st.done ? 'Resume workout' : 'Before you start',
    `<div class="kicker">Week ${w} · ${days[d].id} · ${s.minutes} min</div>
 <h3>${weekName()}</h3><p>${record().fromBlocks ? blockPractice(w, weekend)[2] + ' Take full recovery between reps. Keep the planned standing accelerations.' : focusText(w)}</p>
 <div class="notice">${icon('shield')}<p>${cleared}</p></div>
 ${weekend ? `<p class="warn">${inSeasonTip}</p>` : ''}
 <p>Use a clear outdoor lane and train with an adult. Warm up again if resuming later. Skip overlapping team work, games or hard practices.</p>
 ${s.items.some((x) => x.kind === 'MF03') ? `<p>${mfRules}</p>` : ''}
 <p class="warn">${stopText}</p>
 ${btn('go', 'Ready to train ' + icon('arrow', 18), 'solid full')}${btn('log', 'Rest today and log a note', 'link full')}`,
  );
}
function runner() {
  const s = session(),
    x = s.items[step];
  if (!x) return logForm();
  const b = s.blocks.find((v) => v.items.includes(x)),
    checked = record().checks[x.code];
  modal(
    b.title,
    `<div class="row"><span class="kicker">Session ${days[d].id} · ${step + 1} of ${s.items.length}</span>
 ${btn('timer', icon('timer', 18) + 'Timer', 'link')}</div>${bar(stats().pct)}
 ${guide(x, true)}
 ${b.tip ? `<small class="rest-note">${b.tip}</small>` : ''}
 ${x.optional ? '<p class="tip">Optional. Skip this drill without changing your completion score.</p>' : ''}<div class="row step-buttons">${ib('prev', 'left', 'Previous exercise', 'outline')}${btn('done', (checked ? 'Next' : 'Done') + icon('arrow', 18), 'solid grow')}${btn('skip', checked ? 'Next' : 'Skip', 'outline')}</div>
 <div class="row">${btn('log', 'End and log session', 'link')}${checked ? btn('undo', 'Uncheck', 'link') : ''}</div>`,
    'running',
  );
}
function jumpPlan() {
  if (weekend)
    return modal(
      'Vertical jump training',
      `<p>Keep jumps on a fresh Saturday, after warming up and before sprinting. Use only clinician-cleared movements with a coach. Never add weight to jumps.</p>
 <div class="phase"><h3>Weeks 1 and 2 · Control</h3><p>Use grounded stops and side steps. Chair squats and bridges support two-foot power. Step-ups and calf raises build single-leg drive.</p></div>
 <div class="phase"><h3>Week 4 · Two-foot takeoff</h3><p>If cleared and fresh, try one set of three small jump-and-reach reps instead of calf rises. Keep landings quiet and hold each for two seconds. Stay grounded if using starting blocks.</p></div>
 <div class="phase"><h3>Week 5 · Lateral control</h3><p>Choose one set of two small side hops each way or stay grounded. Do not add plate resistance on a jump day.</p></div>
 <p class="tip">Weeks 3 and 6 are for relaxed running. Skip jumping on game weekends and stop for pain or uneven landings.</p>${btn('close', 'Done', 'solid full')}`,
    );
  modal(
    'Vertical jump training',
    `<p>These drills are already in sessions A and B. Do them while fresh after warming up. Save the strength block for after the sprints.</p>
 <h3>Session A · Two-foot lift</h3><p>Practice a quick dip and a quiet landing. If cleared, switch calf rises to low jump-and-reach reps. Use chair squats with a brisk stand and glute bridges for hip and knee drive.</p>
 <h3>Session B · Single-leg drive</h3><p>Stick a side step. If cleared, progress to small two-foot lateral hops. Use a rail for slow step-ups and calf raises. These build push-off strength for a layup.</p>
 <div class="phase"><strong>Week 1 · Control</strong><p>Keep both feet grounded for landing practice. Start with one set of each strength exercise.</p></div>
 <div class="phase"><strong>Week 2 · Small jumps</strong><p>Only after clearance and steady, pain-free landings, choose Low plyometrics in Options. Use one set of three jumps on A and two hops each way on B.</p></div>
 <div class="phase"><strong>Weeks 3–4 · One change at a time</strong><p>If steady and well rested, choose one progression in Options. Use a second set of low jumps, a second set of the first leg exercise or light seated calf raises on B. Leave all three off to stay at the starting dose. Rest 60–90 seconds or more between sets. Keep the lower dose if unsure.</p></div>
 <div class="phase"><strong>Week 5 · Hold steady</strong><p>One set of low jumps if cleared. No new load. Skip the extra leg set when practices are tough.</p></div>
 <div class="phase"><strong>Week 6 · Recover</strong><p>Return to grounded drills and one light set. Review your notes with your coach.</p></div>
 <p class="warn">Never add weight to jumps. Skip jumps when tired or sore, or after hard court work. Stop for pain, uneven landings or any loss of control.</p>
 ${btn('close', 'Got it', 'solid full')}`,
  );
}
function logForm() {
  const r = record(),
    x = r.log || {},
    status = stats(),
    mf = session().items.find((i) => i.kind === 'MF03' || i.code === 'seated');
  modal(
    'Session log',
    `<form id="logform">
 <div class="kicker">Week ${w} · Session ${days[d].id} · ${status.done} of ${status.total} done</div>
 <p>Enter what you actually did. Shortened sessions count in your log.</p>
 <div class="fields"><label>Date<input type="date" name="date" value="${x.date || today()}" ${weekend ? 'readonly' : ''} required></label>
 <label>Minutes<input type="number" inputmode="numeric" name="minutes" required min="0" max="240" value="${x.minutes ?? (status.complete ? session().minutes : '')}" placeholder="0"></label></div>
 ${['effort', 'pain'].map((k, i) => `<label>${i ? 'Back pain' : 'Effort'} <output id="${k}">${x[k] ?? 0} / 10</output><input type="range" min="0" max="10" name="${k}" value="${x[k] ?? 0}"></label><div class="row"><small>${i ? 'None' : 'Rest'}</small><small>${i ? 'Severe' : 'Maximum'}</small></div>`).join('')}
 <p id="feedback" class="warn" hidden></p>
 ${mf || x.lift ? `<label>Lift, weight and reps<input name="lift" maxlength="100" value="${esc(x.lift)}" placeholder="Exercise, lb or kg, sets × reps"></label>` : ''}
 ${(d === 0 && options(w, d, state).impact && session().combine) || x.reach ? `<label>Jump reach in inches (optional)<input type="number" name="reach" min="1" max="200" step="0.1" inputmode="decimal" value="${esc(x.reach)}" placeholder="Floor to fingertip"></label><small>Only if a coach already measured a comfortable jump during this session. Use the same setup each time. No extra attempts or max testing.</small>` : ''}
 ${(d === 0 && r.fromBlocks) || x.starts ? `<label>Block starts and coaching cue<input name="starts" value="${esc(x.starts)}" maxlength="120" placeholder="Reps, distance and one cue"></label>` : ''}
 <label>Notes<textarea name="note" rows="3" maxlength="600" placeholder="Split times, smoothest rep or anything to change">${esc(x.note)}</textarea></label>
 <p><small>Saved on this device only. Avoid names and sensitive details on shared devices.</small></p>
 <button class="solid full">Save session</button>
 ${r.log ? btn('deletelog', 'Delete this log', 'link full') : ''}</form>`,
  );
  const f = $('#logform');
  f.oninput = () => {
    for (const k of ['effort', 'pain'])
      $('#' + k).textContent = f.querySelector('[name=' + k + ']').value + ' / 10';
    const score = +f.querySelector('[name=pain]').value;
    $('#feedback').hidden = !score;
    $('#feedback').textContent =
      score > 2
        ? 'Stop. Tell a parent or coach and check with your clinician before returning.'
        : 'Stop if your back hurts. Tell an adult and follow your care plan.';
  };
  f.oninput();
  f.onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    if (!x.date && !canTrain()) return preview();
    if (weekend) data.date = x.date || today();
    current().log = data;
    const ok = save();
    close();
    draw();
    if (ok)
      toast(
        +data.pain > 2 ? 'Saved. Stop and speak with your clinician.' : 'Session saved on this device',
      );
  };
}
function exportData() {
  const rows = [
    [
      'Week',
      'Session',
      'Workout',
      'Date',
      'Minutes',
      'Effort /10',
      'Back pain /10',
      'Completed drills',
      'Planned drills',
      'Lifting',
      'Notes',
      'Jump reach (in)',
      'Starting blocks',
      'Optional activities',
    ],
  ];
  rows.push(...sessionRows());
  for (const past of state.archives || []) rows.push(...past.rows);
  downloadCSV(rows);
}
function sessionRows() {
  const rows = [];
  for (const t of allStats()) {
    const x = t.log;
    const extraDone = optionalItems(t.day)
      .filter((y) => record(t.week, t.day).checks[y.code])
      .map((y) => y.name)
      .join(' + ');
    if (x || t.done || extraDone)
      rows.push([
        t.week,
        days[t.day].id,
        titles[t.day],
        x?.date || (weekend ? iso(dateAt(5, t.week)) : ''),
        x?.minutes,
        x?.effort,
        x?.pain,
        t.done,
        t.total,
        x?.lift,
        x?.note,
        x?.reach,
        x?.starts,
        extraDone,
      ]);
  }
  for (const [k, on] of Object.entries(state.court))
    if (on)
      rows.push([
        k.split('-')[0],
        'Court',
        k.endsWith('0') ? 'Ball handling' : 'Passing reads',
        weekend ? iso(dateAt(6, Number(k.split('-')[0]))) : '',
        '',
        '',
        '',
        2,
        2,
        '',
        '',
        '',
        '',
        '',
      ]);
  return rows;
}
function downloadCSV(rows) {
  const csv = rows
    .map((row) =>
      row
        .map((val) => {
          const s = String(val ?? '');
          return '"' + (/^[\s]*[=+@-]/.test(s) ? "'" : '') + s.replaceAll('"', '""') + '"';
        })
        .join(','),
    )
    .join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = (weekend ? 'court-track-weekends-' : 'court-track-') + today() + '.csv';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
function dates() {
  modal(
    'Start date',
    `<form id="dateform"><label>First ${weekend ? 'Saturday' : 'Monday'}<input type="date" name="date" value="${weekend ? iso(dateAt(5, 1)) : state.start}"  required></label>
 <p>Pick a date to set the first ${weekend ? 'Saturday' : 'Monday'} on or after it. This changes the planned dates and keeps your existing logs.</p><button class="solid full">Update calendar</button></form>`,
  );
  $('#dateform').onsubmit = (e) => {
    e.preventDefault();
    const a = new Date(e.target.elements.date.value + 'T12:00');
    a.setDate(a.getDate() + ((8 - a.getDay()) % 7));
    state.start = weekend ? mondayForSaturday(e.target.elements.date.value) : iso(a);
    if (weekend) followCalendar();
    save();
    close();
    draw();
    toast('Week 1 starts ' + fmt(dateAt(weekend ? 5 : 0, 1), true));
  };
}
function trainingSchedule() {
  modal(
    'Training schedule',
    `<form id="scheduleForm">
 <label class="choice"><input type="radio" name="mode" value="weekend" ${weekend ? 'checked' : ''}><span><strong>Basketball season · Weekends only</strong><small>One Saturday workout. Rest or eight minutes of optional ball skills on Sunday. Weekdays are for previewing the plan.</small></span></label>
 <label class="choice"><input type="radio" name="mode" value="full" ${weekend ? '' : 'checked'}><span><strong>Full schedule · After basketball</strong><small>Return to the original three workouts each week and optional skill days.</small></span></label>
 <div id="seasonEnd"><label>Last day of basketball season (optional)<input type="date" name="end" min="${today()}" value="${weekend ? esc(preference.end) : ''}"></label><p>Leave this blank to stay on weekends until you change schedules. If you enter a date, the full plan returns the day after it.</p></div>
 <p class="tip">Each schedule keeps its own progress on this device. You can see previous logs in Progress.</p>
 <button class="solid full">Save schedule</button></form>`,
  );
  const f = $('#scheduleForm');
  const sync = () => {
    const full = f.elements.mode.value === 'full';
    $('#seasonEnd').hidden = full;
    f.elements.end.disabled = full;
  };
  f.onchange = sync;
  sync();
  f.onsubmit = (e) => {
    e.preventDefault();
    const mode = f.elements.mode.value,
      end = mode === 'weekend' ? f.elements.end.value : '';
    try {
      localStorage.setItem(scheduleKey, JSON.stringify({ mode, end }));
    } catch {
      close();
      toast('Could not save the schedule. Check device storage.');
      return;
    }
    close();
    location.reload();
  };
}
function archiveHistory(data) {
  return (data.archives || [])
    .map(
      ({ start, rows }) =>
        '<div class="phase"><h3>Six weeks from ' +
        fmt(new Date(start + 'T12:00'), true) +
        '</h3>' +
        rows
          .map(
            (r) =>
              '<p><strong>' +
              esc(r[3]) +
              ' · ' +
              esc(r[2]) +
              '</strong><br>' +
              esc(r[7]) +
              ' of ' +
              esc(r[8]) +
              ' drills' +
              (r[4] ? ' · ' + esc(r[4]) + ' min' : '') +
              (r[10] ? '<br>' + esc(r[10]) : '') +
              '</p>',
          )
          .join('') +
        '</div>',
    )
    .join('');
}
function previousHistory() {
  const previous = readSaved(storageKey(!weekend));
  const logged = Object.entries(previous.sessions || {})
    .filter(([id, r]) => r.log)
    .sort((a, b) => b[1].log.date.localeCompare(a[1].log.date));
  modal(
    weekend ? 'Full schedule history' : 'Weekend history',
    `<p>These entries belong to your other schedule. Switch schedules to edit them or export a CSV.</p>
 ${
   logged.length
     ? logged
         .map(([id, r]) => {
           const [week, day] = id.split('-').map(Number),
             x = r.log;
           return `<div class="phase"><strong>Week ${week} · ${titles[day]}</strong><p>${esc(x.date)} · ${esc(x.minutes)} min · Effort ${esc(x.effort)}/10 · Back pain ${esc(x.pain)}/10</p><small class="notes">${[x.note, x.lift, x.starts, x.reach ? 'Jump reach ' + x.reach + ' in' : ''].filter(Boolean).map(esc).join('<br>')}</small></div>`;
         })
         .join('')
     : previous.archives?.length
       ? ''
       : '<p>No sessions logged on this schedule yet.</p>'
 }
 ${archiveHistory(previous)}
 ${btn('close', 'Done', 'solid full')}`,
  );
}
function preview() {
  modal(
    'Saturday preview',
    `<div class="kicker">Week ${w} · ${fmt(dateAt(5), true)}</div><h3>${titles[d]} · ${session().minutes} min</h3><p>${focusText(w)}</p>
 ${session()
   .blocks.map((b, i) =>
     btn(
       'previewBlock:' + i,
       badge(b.icon, b.icon) +
         '<span class="grow">' +
         b.title +
         '<small>' +
         b.minutes +
         ' min</small></span>' +
         icon('right', 16),
       'event',
     ),
   )
   .join('')}
 <p class="tip">Workouts and checkmarks open Saturday. Tap an exercise to review its technique any day. ${inSeasonTip}</p>${btn('close', 'Close preview', 'solid full')}`,
  );
}
function settings() {
  modal(
    'Settings',
    `<div class="menu">${[
      ['season', 'ball', 'Training schedule'],
      ['dates', 'calendar', 'Program starts ' + fmt(dateAt(weekend ? 5 : 0, 1), true)],
      ['safe', 'shield', 'Training safety'],
      ['install', 'plus', 'Add to iPhone'],
      ['tour', 'play', 'Watch the 40-second demo'],
      ['print', 'print', 'Print current view'],
      ['export', 'export', 'Export progress as CSV'],
    ]
      .map(([a, i, t]) =>
        btn(a, icon(i) + '<span class="grow">' + t + '</span>' + icon('right', 18), 'event'),
      )
      .join('')}</div>
 <p>Logs stay in this browser or Home Screen app. Other people with access to your device may see them. Clearing site data removes them. Export a copy before switching browsers.</p>
 <p><small>The demo needs an internet connection. Based on the six-week Hayes Kids Sprinter Plan. <a href="../">Open original tracker</a></small></p>`,
  );
}
function install() {
  modal(
    'Add to iPhone',
    `<ol><li>Open the published Court + Track link in <b>Safari</b> with a connection.</li><li>Tap <b>Share</b>, then <b>Add to Home Screen</b>. You may need to scroll down or use Edit Actions.</li><li>Keep <b>Open as Web App</b> on if offered, then tap <b>Add</b>.</li><li>Open it once from the new icon while online. Use that icon for all your logs.</li></ol><p class="tip">Safari and the Home Screen app may keep separate data. No account or cloud sync is required.</p>${btn('close', 'Got it', 'solid full')}`,
  );
}
let timer = { seconds: 60, left: 60, end: 0, active: false },
  returnToStep = false;
const clock = (t) => pad(Math.floor(t / 60)) + ':' + pad(t % 60);
function showTimer() {
  if (sheet.classList.contains('running') && sheet.open) returnToStep = true;
  modal(
    'Workout timer',
    `<div class="timer-face">${clock(timer.left)}</div>
 <div class="chips timers">${[10, 15, 20, 30, 45, 50, 60, 75, 90, 120, 180].map((t) => btn('seconds:' + t, t + 's', timer.seconds === t ? 'chosen' : '')).join('')}</div>
 <div class="row step-buttons">${btn('timerplay', icon(timer.active ? 'pause' : 'play', 17) + (timer.active ? 'Pause' : timer.left === timer.seconds || !timer.left ? 'Start' : 'Resume'), 'solid grow')}${btn('timerreset', 'Reset', 'outline')}</div>
 <p>Keep the screen on to watch the countdown. Take extra recovery whenever you need it.</p>${btn('close', 'Back to workout', 'link full')}`,
    'timing',
  );
}
function tick() {
  if (timer.active) {
    timer.left = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
    if (timer.left === 0) {
      timer.active = false;
      toast('Time’s up');
      if (sheet.open && sheet.classList.contains('timing')) showTimer();
    }
  }
  const t = clock(timer.left);
  if ($('.timer-face')) $('.timer-face').textContent = t;
  const mini =
    !sheet.open && (timer.active || timer.left !== timer.seconds) ? (timer.left ? t : 'Time’s up') : '';
  if ($('#mini').textContent !== mini)
    $('#mini').innerHTML = mini ? btn('timer', icon('timer', 17) + mini, 'solid') : '';
}
setInterval(tick, 400);
function leave() {
  if (sheet.classList.contains('timing') && returnToStep) {
    returnToStep = false;
    runner();
  } else {
    close();
    returnToStep = false;
    tick();
  }
}
sheet.addEventListener('cancel', (e) => {
  e.preventDefault();
  leave();
});
sheet.addEventListener('click', (e) => {
  if (e.target === sheet) {
    const rect = sheet.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
      leave();
  }
});
document.addEventListener(
  'toggle',
  (e) => {
    if (e.target.matches?.('.optional-panel') && e.target.isConnected)
      current().showExtras = e.target.open;
  },
  true,
);
document.addEventListener('change', (e) => {
  if (!canTrain() && e.target.matches('[data-check],[data-extra]')) {
    e.target.checked = !e.target.checked;
    return;
  }
  if (e.target.matches('[data-extra]')) {
    const code = e.target.dataset.extra;
    if (e.target.checked && d !== 1 && ['40', '41'].includes(code.slice(1))) {
      const alt = days[d].id + (code.endsWith('0') ? '41' : '40');
      delete current().checks[alt];
      const other = $('[data-extra="' + alt + '"]');
      if (other) other.checked = false;
    }
    if (e.target.checked) current().checks[code] = true;
    else delete current().checks[code];
    save();
    return;
  }
  if (e.target.matches('[data-check]')) {
    const code = e.target.dataset.check,
      checked = e.target.checked;
    check(code, checked);
    $('[data-check="' + code + '"]').focus({ preventScroll: true });
    if (stats().complete) toast('Workout complete. Log how you felt.');
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    search = e.target.value;
    $('#results').innerHTML = libraryList();
  }
});
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]');
  if (!el) return;
  const [a, v] = el.dataset.a.split(':'),
    n = +v;
  if (
    !canTrain() &&
    (['start', 'go', 'done', 'undo', 'skip', 'prev'].includes(a) || (a === 'log' && !record().log))
  ) {
    preview();
    return;
  }
  switch (a) {
    case 'season':
      trainingSchedule();
      break;
    case 'history':
      previousHistory();
      break;
    case 'preview':
      preview();
      break;
    case 'previewBlock':
      close();
      openBlocks.add(n);
      draw();
      $('#b' + n).parentElement.scrollIntoView({ block: 'start' });
      break;
    case 'view':
      view = v;
      draw(true);
      break;
    case 'close':
      leave();
      break;
    case 'day':
      focusSession(w, n);
      break;
    case 'week':
      close();
      w = n;
      if (weekend) d = saturday(w);
      openBlocks = new Set([0]);
      save();
      draw();
      break;
    case 'visit':
    case 'review': {
      const [week, day] = v.split('-').map(Number);
      if (a === 'visit') focusSession(week, day);
      else {
        w = week;
        d = weekend ? saturday(week) : day;
        save();
        logForm();
      }
      break;
    }
    case 'filter':
      filter = v;
      draw();
      break;
    case 'expand': {
      if (openBlocks.has(n)) openBlocks.delete(n);
      else openBlocks.add(n);
      $('#b' + n).hidden = !openBlocks.has(n);
      el.setAttribute('aria-expanded', String(openBlocks.has(n)));
      el.parentElement.classList.toggle('open');
      $('[data-a="expandall"]').textContent =
        openBlocks.size === session().blocks.length ? 'Collapse all' : 'Expand all';
      break;
    }
    case 'expandall':
      openBlocks =
        openBlocks.size === session().blocks.length
          ? new Set()
          : new Set(session().blocks.map((b, i) => i));
      draw();
      break;
    case 'guide':
      modal('Exercise guide', guide(session().items.find((x) => x.code === v)));
      break;
    case 'exercise':
      modal('Exercise guide', guide(exercises[n]));
      break;
    case 'safe':
      safety();
      break;
    case 'extra':
      modal('Optional activity', guide(optionalItems()[n]));
      break;
    case 'starts':
      startClinic();
      break;
    case 'offblocks':
      setBlocks(false);
      break;
    case 'jumpplan':
      jumpPlan();
      break;
    case 'options':
      workoutOptions();
      break;
    case 'dates':
      dates();
      break;
    case 'timeline':
      timelineView();
      break;
    case 'court':
      court(weekend ? sunday(w) : n);
      break;
    case 'markcourt': {
      if (!canPlay() || (weekend && n !== sunday(w))) break;
      const k = w + '-' + n;
      state.court[k] = !state.court[k];
      close();
      save();
      draw();
      toast(state.court[k] ? 'Court day saved' : 'Court day unchecked');
      break;
    }
    case 'start':
      start();
      break;
    case 'go':
      runner();
      break;
    case 'done':
      check(session().items[step].code, true);
      step++;
      runner();
      break;
    case 'prev':
      if (step > 0) {
        step--;
        runner();
      } else start();
      break;
    case 'skip':
      step++;
      runner();
      break;
    case 'undo':
      check(session().items[step].code, false);
      runner();
      break;
    case 'log':
      logForm();
      break;
    case 'deletelog':
      modal(
        'Delete this log?',
        `<p>This removes the notes and ratings for week ${w}, session ${days[d].id}. Exercise checkmarks will stay.</p><div class="row">${btn('log', 'Cancel', 'outline')}${btn('confirmdelete', 'Delete log', 'solid')}</div>`,
      );
      break;
    case 'confirmdelete':
      delete current().log;
      save();
      close();
      draw();
      toast('Log removed');
      break;
    case 'export':
      exportData();
      break;
    case 'settings':
      settings();
      break;
    case 'install':
      install();
      break;
    case 'tour':
      modal(
        'App demo',
        '<video playsinline controls autoplay aria-label="Court and Track demo with written captions" style="display:block;width:100%;height:63vh;background:#073934;border-radius:12px" src="demo.mp4"></video>',
      );
      break;
    case 'print':
      close();
      window.print();
      break;
    case 'timer':
      showTimer();
      break;
    case 'seconds':
      timer = { seconds: n, left: n, end: 0, active: false };
      showTimer();
      break;
    case 'timerplay':
      if (timer.active) {
        tick();
        timer.active = false;
      } else {
        if (!timer.left) timer.left = timer.seconds;
        timer.end = Date.now() + timer.left * 1000;
        timer.active = true;
      }
      showTimer();
      break;
    case 'timerreset':
      timer.active = false;
      timer.left = timer.seconds;
      showTimer();
      break;
  }
});
// Keep the active day correct when a Home Screen app is left open overnight.
let renderedDate = today();
function refreshDay() {
  if (weekend !== isSeason()) {
    location.reload();
    return;
  }
  if (renderedDate !== today()) {
    renderedDate = today();
    if (weekend) {
      close();
      returnToStep = false;
      followCalendar();
      save();
      draw(true);
    }
  }
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshDay();
});
window.addEventListener('pageshow', refreshDay);
window.addEventListener('storage', (e) => {
  if (e.key === scheduleKey) location.reload();
});
setInterval(refreshDay, 30000);
followCalendar();
draw();
if (!saved.start || (weekend && (w !== saved.week || state.start !== saved.start))) save();
if (
  'serviceWorker' in navigator &&
  (location.protocol === 'https:' || location.hostname === 'localhost')
) {
  navigator.serviceWorker
    .register('./sw.js', { scope: './', updateViaCache: 'none' })
    .catch(() => toast('Offline mode unavailable. Use an internet connection.'));
}
