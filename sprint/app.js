'use strict';
const paths = {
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
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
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
paths.workout = paths.track;
function icon(k, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${k === 'more' ? 4 : 1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
}
const $ = (k) => document.querySelector(k),
  $$ = (k) => Array.from(document.querySelectorAll(k));
const firstSaturday = '2026-12-19';
const scheduleKey = 'sprint-schedule-v1';
const storageKey = (season) => (season ? 'sprint-weekend-v1' : 'sprint-training-v1');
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
  ...saved,
  weekend,
};
const canTrain = () => !weekend || today() === iso(dateAt(5));
const inSeasonTip =
  'Skip Saturday for a game, a tournament, fatigue or a hard practice within 48 hours. No makeups on Sunday or weekdays.';
const focusText = (week) => (weekend ? weekendFocus[week - 1][1] : caps[week - 1]);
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
const tabs = { workout: 'Workout', calendar: 'Calendar', progress: 'Progress', library: 'Drills' };
function renderHeader() {
  $('#header').innerHTML = `<div class="wrap header">
  ${btn('view:workout', '<img src="emblem.svg" alt=""><span>SPRINT <b>PLAN</b></span>', 'brand', 'aria-label="Sprint Plan home"')}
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
 <div class="weeks">${timeline.map((t) => btn('week:' + t.week, weekend ? '<span>' + t.week + '</span><small>' + days[saturday(t.week)].id + '</small>' : t.week, '', `aria-label="Week ${t.week}${weekend ? ', ' + shortTitles[saturday(t.week)] : ''}" aria-pressed="${t.week === w}"`)).join('')}</div></div>`;
}
const weekName = () => (weekend ? weekendFocus[w - 1][0] : timeline[w - 1].title.split(' — ')[1]);
function infoWeek() {
  return `<div class="focus"><span class="kicker">Week ${w} focus</span><h3>${weekName()}</h3><p>${record().fromBlocks ? blockPractice(w, weekend)[2] + ' Take full recovery between reps. Keep the planned standing accelerations.' : focusText(w)}</p>${btn('timeline', 'See full progression ' + icon('arrow', 16), 'link')}</div>`;
}
function weekendPicker() {
  return `<aside><div class="panel picker season-picker">${weeks()}
 <div class="session-note">${icon('calendar', 16)}<span>${fmt(dateAt(5), true)} · ${weekName()}</span></div></div>
 ${infoWeek()}${btn('safe', icon('shield') + 'Training safety ' + icon('right', 16), 'safe-link')}</aside>`;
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
   `${badge(block.icon, block.icon)}<span class="block-name"><strong>${block.title}</strong><small>${block.minutes} min · ${block.title === 'Standing accelerations' ? block.items[0].dose + ' + ' + block.items[1].dose : block.items.length + ' exercises'}</small></span>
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
function optionalPanel() {
  const items = optionalItems(d);
  if (!items.length) return '';
  const warning =
    w === 6 || record().fromBlocks
      ? 'Keep the session light. Save these optional drills for another session.'
      : 'Use one drill as a coach-approved substitute for similar running. Keep the planned effort and skip extra reps.';
  return `<details class="panel optional-panel" ${record().showExtras ? 'open' : ''}><summary>${icon('plus', 19)}<span class="grow">Optional sprint drills</span>${icon('down', 18)}</summary>
 <div><p class="tip">${warning} These choices never count toward completion. If chosen, do them before cooling down.</p>
 ${items
   .map(
     (
       x,
       i,
     ) => `<div class="exercise"><label class="check"><input type="checkbox" data-extra="${x.code}" ${canTrain() ? '' : 'disabled'} aria-label="Record optional ${x.name}" ${record().checks[x.code] ? 'checked' : ''}><span>${icon('check', 15)}</span></label>
 ${btn('extra:' + i, `<span><strong>${x.name}</strong><small>${x.cue}</small></span><b class="dose">${x.dose}</b>${icon('right', 16)}`, 'exercise-text')}</div>`,
   )
   .join('')}
 </div></details>`;
}
function heroAction(st) {
  if (weekend && !canTrain()) {
    if (scheduledWeek() > 0 && w !== scheduledWeek())
      return btn('week:' + scheduledWeek(), icon('calendar', 17) + 'This weekend', 'primary');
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
    icon('calendar', 18) + '<span><b>Weekend plan</b> · Saturdays only</span>' + icon('right', 17),
    'season-banner',
  );
}
function workout() {
  const { blocks, minutes } = session(),
    st = stats();

  const mainSet = blocks.length - 2;
  const exerciseLink =
    d === 0
      ? btn(
          'starts',
          icon('track', 17) +
            (record().fromBlocks
              ? 'Block starts · ' + startDose(w, weekend)
              : 'Practice starting blocks') +
            icon('right', 15),
          'link start-link',
        )
      : d === 2 && (weekend || w === 4)
        ? btn(
            'intervals',
            icon('timer', 17) +
              (record().tempo ? 'Tempo intervals' : 'Sprint-float intervals') +
              icon('right', 15),
            'link start-link',
          )
        : btn('shoes', icon('shoe', 17) + 'Track footwear' + icon('right', 15), 'link start-link');
  return `<section class="hero">
 <div class="hero-copy">
 <div class="eyebrow"><i></i> ${weekend ? 'Sat · ' + fmt(dateAt(5)) : 'Week ' + pad(w)} <em>/</em> Session ${days[d].id}</div>
 <h1>${titles[d]}</h1>
 <div class="meta"><span>${icon('time', 17)}${minutes} min</span><span>${icon('blocks', 17)}${blocks.length} blocks</span><span>${icon('track', 18)}200 m / 400 m</span></div>
 <div class="hero-buttons">${heroAction(st)}${btn('previewBlock:' + mainSet, icon('bolt', 18) + 'Main set', 'ghost')}</div></div></section>
 <div class="layout">${dayPick()}
 <div class="plan">
 <div class="row titleline"><h2>${weekend ? 'Saturday workout' : 'Session plan'}</h2><span class="fraction"><b>${st.done} / ${st.total}</b> done</span></div>${bar(st.pct)}
 <div class="row summary">${exerciseLink}${btn('safe', icon('shield', 16) + 'Safety', 'link')}</div>
 ${weekend ? `<p class="tip season-advice">${canTrain() ? '' : 'Preview only. Check off this workout on ' + fmt(dateAt(5), true) + '. '}${inSeasonTip}</p>` : ''}
 ${st.log?.pain > 2 ? '<p class="warn">Stop training and tell your parent and clinician about your pain before returning.</p>' : ''}
 ${blocks.map((b, i) => (b.title === 'Cool-down' ? optionalPanel() : '') + blockHTML(b, i)).join('')}
 <div class="row logrow">${canTrain() || st.log ? btn('log', icon('note', 18) + (st.log ? 'Review session log' : 'Log session'), 'solid') : btn('preview', icon('calendar', 18) + 'Saturday plan', 'outline')}${btn('expandall', openBlocks.size === blocks.length ? 'Collapse all' : 'Expand all', 'link')}</div>
 <section class="panel track-note">${badge('shoe')}<div><h3>Track footwear</h3><p>${shoeTip()}</p>${btn('shoes', 'When to use spikes ' + icon('arrow', 16), 'link')}</div></section>
 ${weekend ? seasonBanner() : ''}
 <details class="smallfocus"><summary>Week ${w} · ${weekName()}</summary><p>${focusText(w)}</p></details>
 </div></div>`;
}
function pageTitle(label, title, action = '') {
  return `<div class="page-title row"><div><div class="kicker">${label}</div><h1>${title}</h1></div>${action}</div>`;
}
function calendar() {
  const rows = weekdaysShort
    .map((label, i) => {
      const day = weekend ? (i === 5 ? saturday(w) : -1) : [0, -1, 1, -1, 2, -1, -1][i];
      const on = day >= 0;
      const date = dateAt(i);
      const currentDay = iso(date) === today();
      const dateLabel = `<span class="date"><small>${label}</small>${date.getDate()}</span>`;
      if (!on)
        return `<div class="event offday" ${currentDay ? 'aria-current="date"' : ''}>${dateLabel}${badge('leaf', 'rest')}<span class="grow"><strong>${i === 6 ? 'Recovery' : 'No sprint workout'}</strong><small>${i === 6 ? 'Rest day' : 'No extra track work'}</small></span></div>`;
      const info = 'Session ' + days[day].id + ' · ' + session(w, day).minutes + ' min';
      return btn(
        'day:' + day,
        dateLabel +
          badge(['bolt', 'track', 'timer'][day]) +
          `<span class="grow"><strong>${titles[day]}</strong><small>${info}</small></span>` +
          icon(stats(w, day).complete ? 'check' : 'right', 18),
        'event',
        currentDay ? 'aria-current="date"' : '',
      );
    })
    .join('');
  return (
    pageTitle(
      weekend ? 'Saturdays only' : 'Six-week schedule',
      'Calendar',
      btn('dates', icon('calendar', 17) + 'Start date', 'outline'),
    ) +
    `<div class="layout"><aside><div class="panel picker">${weeks()}</div>${infoWeek()}</aside><div class="plan">
    <div class="row titleline"><h2>${fmt(dateAt(0))} – ${fmt(dateAt(6))}</h2><span class="kicker">Week ${w}</span></div>
    <div class="panel weekend-calendar">${rows}</div>
    <p class="tip">${weekend ? inSeasonTip : 'Recover for at least 48 hours between hard sessions. Skip overlapping workouts.'}</p>
    ${weekend ? seasonBanner() : btn('season', icon('settings', 18) + 'Training schedule', 'outline full')}</div></div>`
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
      weekend ? 'Saturday sprints' : 'Training log',
      'Progress',
      btn('export', icon('export', 17) + 'Export CSV', 'outline'),
    ) +
    `
 <div class="totals">${[
   [finished + ' / ' + all.length, 'Completed'],
   [min, 'Minutes logged'],
   [all.reduce((sum, entry) => sum + entry.done, 0), 'Drills done'],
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
 ${logs.length ? logs.map((x) => btn('review:' + x.week + '-' + x.day, `<span class="grow"><small>${fmt(new Date(x.log.date + 'T12:00'))} · Week ${x.week} ${days[x.day].id}</small><strong>${titles[x.day]}</strong><small>${x.log.minutes} min · Effort ${x.log.effort}/10 · Back pain ${x.log.pain}/10</small>${x.log.times ? `<small>Times · ${esc(x.log.times)}</small>` : ''}${x.log.starts ? `<small>Blocks · ${esc(x.log.starts)}</small>` : ''}${x.log.note ? `<small class="notes">${esc(x.log.note)}</small>` : ''}</span>${icon('right', 16)}`, 'event')).join('') : `<div class="blank">${badge('note')}<h3>No sessions logged yet</h3><p>Save minutes, effort and how your back felt after each workout.</p>${canTrain() ? btn('log', 'Log current session', 'link') : btn('view:calendar', 'See weekend dates', 'link')}</div>`}
 </div><p class="intro">Only saved in this browser or Home Screen app. Export a copy before switching devices or clearing site data.</p>${state.archives?.length ? '<details><summary>Earlier weekends</summary>' + archiveHistory(state) + '</details>' : ''}${btn('history', 'View ' + (weekend ? 'full schedule' : 'weekend') + ' history ' + icon('right', 16), 'link')}</section></div>`
  );
}
const phases = ['Warm-up', 'Mechanics', 'Sprints', 'Recovery', 'Optional'];
const exercises = Object.values(extra)
  .map((x) => ({ ...x, phase: 'Starts' }))
  .concat(
    days.flatMap((day) =>
      day.blocks.flatMap((b, i) => b.items.map((x) => ({ ...x, kind: 'Track', phase: phases[i] }))),
    ),
  )
  .filter((x, i, list) => library[x.name] && i === list.findIndex((y) => y.name === x.name));
const cat = (x) => x.phase;
let filter = 'All',
  search = '';
function libraryList() {
  const list = exercises.filter(
    (x) =>
      (filter === 'All' || cat(x) === filter) &&
      [x.name, x.phase, library[x.name].muscles]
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
              {
                Starts: 'track',
                'Warm-up': 'sun',
                Sprints: 'bolt',
                Mechanics: 'shoe',
                Recovery: 'leaf',
                Optional: 'plus',
              }[x.phase],
            ) +
              `<span class="grow"><strong>${x.name}</strong><small>${library[x.name].muscles}</small></span>${icon('right', 18)}`,
            'panel event',
          ),
        )
        .join('')
    : '<p>Try another drill name, muscle or category.</p>';
}
function libraryView() {
  return (
    pageTitle('Form and technique', 'Drills', btn('safe', icon('shield', 17) + 'Safety', 'outline')) +
    `
 <label class="search">${icon('search')}<input id="search" aria-label="Search drills" type="search" value="${esc(search)}" placeholder="Search drill or muscle"></label>
 <div class="chips">${['All', 'Starts', ...phases].map((v) => btn('filter:' + v, v, filter === v ? 'chosen' : '', `aria-pressed="${filter === v}"`)).join('')}</div>
 <div id="results">${libraryList()}</div>`
  );
}
function draw(top = false) {
  renderHeader();
  main.className = 'wrap ' + view;
  main.innerHTML =
    { workout, calendar, progress, library: libraryView }[view]() +
    `<footer><span>200 m &nbsp; / &nbsp; 400 m</span>${btn('install', 'Add to iPhone ' + icon('right', 15), 'link')}</footer>`;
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
const stopText =
  'Stop for pain, tingling, weakness, dizziness or a loss of control. Tell a parent or coach. For new or worsening symptoms, or back pain above 2/10, get medical advice before returning.';
const cleared =
  'Get clearance for sprinting and any crouched starts from your treating clinician. Follow your individual activity and brace instructions. Train with an adult.';
function shoeTip() {
  return d === 2
    ? 'Use running shoes for intervals, warm-up and recovery.'
    : 'Wear running shoes by default. A coach can help introduce spikes gradually on a suitable track.';
}
function shoes() {
  modal(
    'Track footwear',
    `<div class="notice">${icon('shoe', 23)}<p>${shoeTip()}</p></div>
 <h3>Start with running shoes</h3><p>Use familiar, well-fitting trainers for warm-ups, drills, longer efforts and cooldowns. You can do the entire session in them.</p>
 <h3>Trying sprint spikes</h3><p>With clearance and a coach, try a few of the planned short reps in spikes on a dry, approved track. Keep the rest in trainers. Check the track’s pin rules and change back for walking off the track.</p>
 <p class="warn">Stop if your foot, calf, Achilles tendon or back hurts. Tell your parent or coach.</p>${btn('close', 'Done', 'solid full')}`,
  );
}
function safety() {
  modal(
    'Track safety',
    `<div class="notice">${icon('shield', 24)}<div><strong>Before you run</strong><p>${cleared}</p></div></div>
 <h3>On the track</h3><p>Warm up first. Use a clear, level lane with plenty of space to slow down. Keep your back comfortable. Skip any movement that causes pain. Only use starting blocks with a track coach on a dry track.</p>
 <h3>Recovery</h3><p>Keep at least 48 hours between hard efforts, including games and practices. Walk back between sprints. Take 1–2 minutes or longer between accelerations and at least 2–3 minutes after block starts.</p>
 <p class="warn">${stopText}</p>${btn('shoes', icon('shoe', 18) + 'Track footwear', 'outline full')}`,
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
 <p class="tip">Stop for back discomfort, slipping or loss of control. Save one coaching cue in your log. Skip any extra running on a block day.</p>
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
  save();
  close();
  draw();
  toast(enabled ? 'Block starts ready for this session' : 'Block practice off');
}
function intervals() {
  const active = !!record().tempo;
  modal(
    'Interval choice',
    `<form id="intervals"><p>Choose one pattern for this session. Walk until fully recovered after each round.</p>
 ${days[2].blocks[2].items
   .slice(0, 2)
   .map(
     (x, i) =>
       `<label class="choice"><input type="radio" name="run" value="${i}" ${i === Number(active) ? 'checked' : ''}><span><strong>${x.name} · ${w === 6 ? '2 rounds' : x.dose}</strong><small>${x.cue}</small></span></label>`,
   )
   .join('')}
 <button class="solid full">Save intervals</button></form>`,
  );
  $('#intervals').onsubmit = (e) => {
    e.preventDefault();
    const change = e.target.elements.run.value === '1';
    const r = current();
    if (change !== active && (r.checks.C20 || r.checks.C21)) {
      toast('Uncheck the finished interval before changing it.');
      close();
      return;
    }
    r.tempo = change;
    save();
    close();
    draw();
  };
}
function timelineView() {
  if (weekend)
    return modal(
      'Six-week plan',
      `<p>One Saturday session per weekend. Rest on Sunday and preview drills any day.</p>
 ${weekendFocus.map(([title, desc], i) => `<div class="phase"><div class="row"><h3>${i + 1} · ${fmt(dateAt(5, i + 1), true)} · ${title}</h3>${ib('week:' + (i + 1), 'right', 'Go to week ' + (i + 1))}</div><p>${desc}</p><small>Session ${days[saturday(i + 1)].id} · ${session(i + 1, saturday(i + 1)).minutes} min</small></div>`).join('')}
 <p class="tip">${inSeasonTip}</p>${btn('season', 'Training schedule', 'outline full')}`,
    );
  modal(
    'Six-week plan',
    `<p>Three sessions per week. Start with acceleration, work on the curve, then find your 200 m and 400 m rhythm. Stay relaxed and take full recovery.</p>
 ${timeline.map((t, i) => `<div class="phase"><div class="row"><h3>${t.title}</h3>${ib('week:' + t.week, 'right', 'Go to week ' + t.week)}</div><p>${t.focus} ${t.work}</p><small>${caps[i]}</small></div>`).join('')}`,
  );
}
function guide(x, guided = false) {
  const g = library[x.name];
  const launch = x.name === extra.launch.name,
    previewBlock = launch && weekend && d !== 0;
  const dose = previewBlock
    ? 'Week 1 · 1 × 5 yd / Week 4 · 2 × 5 yd'
    : launch
      ? startDose(w, weekend)
      : x.dose;
  return `<div class="guide-title">${badge('track')}<div><small class="kicker">${x.phase || x.kind}</small><h2>${x.name}</h2></div></div>
 <div class="big-dose">${dose}</div>
 ${launch || x.name === extra.set.name ? '<p class="tip">Only with medical clearance and a track coach. Skip the crouch if uncomfortable.</p>' : ''}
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
 <p>Use a clear lane with room to slow down. Warm up again if resuming later. If you already did this sprint session in another plan, skip it here. ${shoeTip()}</p>
 ${record().fromBlocks ? '<p>Check your starting blocks with your coach. Allow 2–3 minutes or longer after each launch.</p>' : ''}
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
function logForm() {
  const r = record(),
    x = r.log || {},
    status = stats();
  modal(
    'Session log',
    `<form id="logform">
 <div class="kicker">Week ${w} · Session ${days[d].id} · ${status.done} of ${status.total} done</div>
 <p>Enter what you actually did. Shortened sessions count in your log.</p>
 <div class="fields"><label>Date<input type="date" name="date" value="${x.date || today()}" ${weekend ? 'readonly' : ''} required></label>
 <label>Minutes<input type="number" inputmode="numeric" name="minutes" required min="0" max="240" value="${x.minutes ?? (status.complete ? session().minutes : '')}" placeholder="0"></label></div>
 ${['effort', 'pain'].map((k, i) => `<label>${i ? 'Back pain' : 'Effort'} <output id="${k}">${x[k] ?? 0} / 10</output><input type="range" min="0" max="10" name="${k}" value="${x[k] ?? 0}"></label><div class="row"><small>${i ? 'None' : 'Rest'}</small><small>${i ? 'Severe' : 'Maximum'}</small></div>`).join('')}
 <p id="feedback" class="warn" hidden></p>
 <label>Sprint times (optional)<input name="times" maxlength="150" value="${esc(x.times)}" placeholder="Distance and seconds per rep"></label>
 ${(d === 0 && r.fromBlocks) || x.starts ? `<label>Block starts and coaching cue<input name="starts" value="${esc(x.starts)}" maxlength="120" placeholder="Reps, distance and one cue"></label>` : ''}
 <label>Notes<textarea name="note" rows="3" maxlength="600" placeholder="Smoothest rep or anything to change">${esc(x.note)}</textarea></label>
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
      'Sprint times',
      'Notes',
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
        x?.times,
        x?.note,
        x?.starts,
        extraDone,
      ]);
  }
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
  a.download = (weekend ? 'sprint-weekends-' : 'sprint-plan-') + today() + '.csv';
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
 <label class="choice"><input type="radio" name="mode" value="weekend" ${weekend ? 'checked' : ''}><span><strong>Weekend plan · Saturdays only</strong><small>One track workout on Saturday. Rest on Sunday and preview any session during the week.</small></span></label>
 <label class="choice"><input type="radio" name="mode" value="full" ${weekend ? '' : 'checked'}><span><strong>Full schedule · After the season</strong><small>Three sprint workouts a week on Monday, Wednesday and Friday.</small></span></label>
 <div id="seasonEnd"><label>Last day of the season (optional)<input type="date" name="end" min="${today()}" value="${weekend ? esc(preference.end) : ''}"></label><p>Leave this blank to stay on weekends until you change schedules. If you enter a date, the full plan returns the day after it.</p></div>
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
           return `<div class="phase"><strong>Week ${week} · ${titles[day]}</strong><p>${esc(x.date)} · ${esc(x.minutes)} min · Effort ${esc(x.effort)}/10 · Back pain ${esc(x.pain)}/10</p><small class="notes">${[x.note, x.times, x.starts].filter(Boolean).map(esc).join('<br>')}</small></div>`;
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
      ['season', 'track', 'Training schedule'],
      ['dates', 'calendar', 'Program starts ' + fmt(dateAt(weekend ? 5 : 0, 1), true)],
      ['safe', 'shield', 'Training safety'],
      ['install', 'plus', 'Add to iPhone'],
      ['shoes', 'shoe', 'Track footwear'],
      ['tour', 'play', 'Watch the 28-second tour'],
      ['print', 'print', 'Print current view'],
      ['export', 'export', 'Export progress as CSV'],
    ]
      .map(([a, i, t]) =>
        btn(a, icon(i) + '<span class="grow">' + t + '</span>' + icon('right', 18), 'event'),
      )
      .join('')}</div>
 <p>Logs stay in this browser or Home Screen app. Other people with access to your device may see them. Clearing site data removes them. Export a copy before switching browsers.</p>
 <p><small>Based on the six-week Hayes Kids Sprinter Plan. This app keeps a separate sprint log.</small></p>`,
  );
}
function install() {
  modal(
    'Add to iPhone',
    `<ol><li>Open the published Sprint Plan link in <b>Safari</b> with a connection.</li><li>Tap <b>Share</b>, then <b>Add to Home Screen</b>. You may need to scroll down or use Edit Actions.</li><li>Keep <b>Open as Web App</b> on if offered, then tap <b>Add</b>.</li><li>Open it once from the new icon while online. Use that icon for all your logs.</li></ol><p class="tip">Safari and the Home Screen app may keep separate data. No account or cloud sync is required.</p>${btn('close', 'Got it', 'solid full')}`,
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
    // Only one running substitution is recorded per workout.
    if (e.target.checked)
      for (const item of optionalItems(d)) {
        if (item.code !== code) {
          delete current().checks[item.code];
          const other = $('[data-extra="' + item.code + '"]');
          if (other) other.checked = false;
        }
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
      modal('Drill guide', guide(session().items.find((x) => x.code === v)));
      break;
    case 'exercise': {
      const entry = exercises[n];
      const currentDrill = session().items.find((x) => x.name === entry.name);
      const dose =
        currentDrill?.dose ||
        (w === 6 && ['Sprint-float intervals', 'Tempo intervals'].includes(entry.name)
          ? '2 rounds'
          : entry.dose);
      modal('Drill guide', guide({ ...entry, dose }));
      break;
    }
    case 'safe':
      safety();
      break;
    case 'extra':
      modal('Optional activity', guide(optionalItems(d)[n]));
      break;
    case 'starts':
      startClinic();
      break;
    case 'offblocks':
      setBlocks(false);
      break;
    case 'shoes':
      shoes();
      break;
    case 'intervals':
      intervals();
      break;
    case 'dates':
      dates();
      break;
    case 'timeline':
      timelineView();
      break;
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
        'Sprint Plan tour',
        '<video playsinline controls autoplay aria-label="Sprint Plan demo with written captions" style="display:block;width:100%;height:60vh;background:#073934;border-radius:12px" src="demo.mp4"></video><p>Playback needs an internet connection. <a href="demo.mp4">Open video</a></p>',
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
