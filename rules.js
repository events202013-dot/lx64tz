/* THE RULES OF THE DRAW. Used by the server (server.js), and by the pages for the list of prizes.
   stock: how many there are in total. day1: the most that can be won on day 1.
   Each prize is shared about 2 to 1: two thirds on day 1 (New Year's Eve, the bigger crowd) and one third on day 2.
   These are the starting numbers only. After going live, change them on the staff page. */
export const PRIZES = [
  { id: 'grand',  total: 3,   day1: 2 },     // Large First Aid Kit
  { id: 'mini',   total: 70,  day1: 47 },    // Mini First Aid Kit
  { id: 'bag',    total: 6,   day1: 4 },
  { id: 'torch',  total: 70,  day1: 47 },
  { id: 'eraser', total: 478, day1: 319 },   // Country erasers: 478 sets of 2 (956 erasers)
  { id: 'pencil', total: 164, day1: 109 },
  { id: 'notebook', total: 1880, day1: 1253 }   // Mini Notepad
];
/* How strongly each prize is weighted when the pace below is not used (old fixed setting). */
export const WEIGHT = { notebook: 6 };

/* PACED CHANCES (31 Dec 2026, v1.9.5). The other prizes are favoured: a Mini Notepad counts LOW tickets for every
   10 of the others. But if today's other prizes are being used up more than MARGIN (15 percentage points) faster
   than today's Mini Notepads, the Mini Notepad tickets go up step by step (up to 40), so some of the other prizes
   are kept for later players. Once the pace is back within MARGIN, the other prizes are favoured again. */
export const LOW = 6, MARGIN = 0.15, MOST = 40;   // per SET of 2 Mini Notepads since 31 Dec 9 pm (v1.9.11); was 3 per single notepad (same chance per spin)
export function noteWeight(left, start) {
  const others = IDS.filter(id => id !== 'notebook');
  const O0 = others.reduce((t, id) => t + start[id], 0), O = others.reduce((t, id) => t + left[id], 0);
  const N0 = start.notebook, N = left.notebook;
  if (!O0 || !N0) return LOW;
  const ahead = (1 - O / O0) - (1 - N / N0);
  return ahead <= MARGIN ? LOW : Math.min(MOST, LOW + (ahead - MARGIN) * 100);
}

/* CLEARING (31 Dec 2026, v1.9.10). From PACE[day].clear (8.30 pm) to PACE[day].to (10 pm) the other prizes are meant to run out,
   most of them in the hot first half hour: about 70% of what is left at 8.30 pm by 9 pm, the rest by 10 pm. From 8.30 pm
   they get 4 times the tickets (still slowed if they run ahead of that plan); a Mini Notepad keeps LOW tickets.
   After 10 pm whatever is left of them keeps 40 tickets each against 0.1 for a Mini Notepad. */
/* PACED BY THE CLOCK (31 Dec 2026, v1.9.6). On a day listed in PACE, each prize other than the Mini Notepad is
   spread out so it lasts from PACE[day].from until PACE[day].to (10 pm on 31 Dec since v1.9.9; was 9.50 pm). A prize that is on pace or
   behind it keeps a high chance (10 tickets, up to 20 if it is well behind, e.g. when few people are spinning);
   the pace expects the crowd to grow to about 3 times by the evening; a prize more than AHEAD (5 percentage points) ahead of the clock gets fewer tickets until the clock catches up.
   Mini Notepads always count LOW (2) tickets. After PACE[day].to there is no pacing: whatever is left can be won.
   Days not listed (and test spins) use the PACED CHANCES above. */
export const PACE = { 1: { from: Date.parse('2026-12-31T12:00:00+08:00'), clear: Date.parse('2026-12-31T20:30:00+08:00'), to: Date.parse('2026-12-31T22:00:00+08:00') } }, AHEAD = 0.05, PRE = 0.65;   // PRE: share of each prize meant for before 8.30 pm (the rest, 35%, for 8.30 to 10 pm)
/* TIMETABLE (31 Dec 2026, v1.9.12), day 1 only, counted from PLAN_FROM (when this was set up):
   Large First Aid Kit: 1 to be won from 9 pm, a 2nd from 9.43 pm (none before those times; the next spin after each time wins it).
   Mini First Aid Kit: half of what was left by 9.15 pm, the rest by 9.30 pm. Torchlight: all by 9.30 pm. Sling Bag: all by 9.50 pm.
   A prize behind its timetable gets far more tickets than any other prize; one ahead of it gets very few. */
export const PLAN_FROM = 1798722063675;
const T = hm => Date.parse(`2026-12-31T${hm}:00+08:00`);
export const PLAN = {
  grand: { steps: [[T('21:00'), 1], [T('21:43'), 2]] },
  mini: { line: [[PLAN_FROM, 0], [T('21:15'), 0.5], [T('21:30'), 1]] },
  torch: { line: [[PLAN_FROM, 0], [T('21:30'), 1]] },
  bag: { line: [[PLAN_FROM, 0], [T('21:50'), 1]] }
};
function planned(p, now, left0) {
  if (p.steps) { let n = 0; for (const [t, k] of p.steps) if (now >= t) n = k; return Math.min(n, left0); }
  const L = p.line; if (now >= L[L.length - 1][0]) return left0;
  for (let i = 1; i < L.length; i++) if (now < L[i][0]) { const [t0, f0] = L[i - 1], [t1, f1] = L[i]; return left0 * (f0 + (f1 - f0) * (now - t0) / (t1 - t0)); }
  return left0;
}
export function weights(left, start, now, day, since) {
  const wt = weights0(left, start, now, day);
  if (day !== 1 || !since || !now || now < PLAN_FROM) return wt;
  for (const id in PLAN) {
    const got = since[id] || 0, d = planned(PLAN[id], now, left[id] + got) - got;    // d: how many it is behind its timetable
    wt[id] = PLAN[id].steps ? (d >= 1 ? 1e5 : 0) : d >= 1 ? 1000 : d > 0 ? 200 : 2;
  }
  return wt;
}
function weights0(left, start, now, day) {
  const wt = {}, pace = PACE[day];
  if (!start || !pace || !now) {
    for (const id of IDS) wt[id] = id === 'notebook' ? (start ? noteWeight(left, start) : w(id)) : w(id);
    return wt;
  }
  const end1 = pace.clear || pace.to, x = Math.min(1, Math.max(0, (now - pace.from) / (end1 - pace.from)));
  const p = (pace.clear ? PRE : 1) * (x + x * x) / 2;   // expects about 3 times more people by the evening than at noon; only PRE of each prize before the clearing time
  const clr = pace.clear && now >= pace.clear, HOT = 30 * 60e3;                  // the first half hour of clearing is the hot one
  let q = p;                                                                       // share of each prize that may be used by now
  if (clr) {
    const p0 = PRE, m = now - pace.clear;
    const z = m <= HOT ? 0.7 * m / HOT : Math.min(1, 0.7 + 0.3 * (m - HOT) / (pace.to - pace.clear - HOT));
    q = p0 + (1 - p0) * z;                                                         // 70% of what is left at 8.30 pm by 9 pm, the rest by 10 pm
  }
  for (const id of IDS) {
    if (id === 'notebook') { wt[id] = now >= pace.to ? 0.1 : LOW; continue; }
    if (!start[id]) { wt[id] = 10; continue; }
    if (now >= pace.to) { wt[id] = 40; continue; }
    const room = q + AHEAD - (1 - left[id] / start[id]);     // above 0: on pace or behind; below 0: too far ahead
    wt[id] = room >= 0 ? 10 * Math.min(2, 1 + room * 5) * (clr ? 4 : 1) : 10 * Math.max(0.005, 1 + room * 20);
  }
  return wt;
}
const w = id => WEIGHT[id] ?? 10;
export const IDS = PRIZES.map(p => p.id);

/* Singapore time. A day starts at 5 am, so spins after midnight on New Year's Eve still count as day 1. */
const D1 = Date.parse('2026-12-31T05:00:00+08:00'), DAY = 864e5;
export const dayByClock = now => now >= D1 && now < D1 + DAY ? 1 : now >= D1 + DAY && now < D1 + 2 * DAY ? 2 : 0; // 0 = test

export const START = () => ({ mode: 'auto', win: 100, show: true, stock: Object.fromEntries(PRIZES.map(p => [p.id, { total: p.total, day1: p.day1 }])) });
export const dayNow = (s, now) => s.mode === 'auto' ? dayByClock(now) : +s.mode;

/* given[day][prize] = how many were given out. Cancelled ones are not counted.
   Day 1 stops at its share. Day 2 gets everything that is left, including what day 1 did not use.
   Test spins use a pretend day 1 and never touch the real stock. */
export function leftToday(s, given, day) {
  const g = (d, id) => (given[d] && given[d][id]) || 0, out = {};
  for (const id of IDS) {
    const { total, day1 } = s.stock[id], all = total - g(1, id) - g(2, id);
    out[id] = Math.max(0, day === 0 ? day1 - g(0, id) : day === 1 ? Math.min(day1 - g(1, id), all) : all);
  }
  return out;
}

/* What today started with: the same as leftToday, but not counting today's own prizes. */
export function startToday(s, given, day) {
  return leftToday(s, given.map((g, d) => d === day ? {} : g), day);
}

/* A fair whole number from 0 to n-1 */
export function rnd(n) {
  const top = Math.floor(2 ** 32 / n) * n, a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= top);
  return a[0] % n;
}

/* Like drawing a ticket from a box holding 10 tickets for every prize left today (see PACED CHANCES and PACED BY THE CLOCK),
   so the prize with the most left is still the most likely, but Mini Notepads less so. */
export function draw(left, win = 100, r = rnd, start = null, now = 0, day = 0, since = null) {
  const W = weights(left, start, now, day, since), wt = id => W[id] === 0 ? 0 : Math.max(1, Math.round(W[id] * 10));
  let n = IDS.reduce((t, id) => t + left[id] * wt(id), 0);
  if (!n && IDS.some(id => left[id] > 0)) { const W2 = id => W[id] === 0 ? 1 : wt(id); return draw2(left, win, r, W2); }   // only held-back prizes are left: let them be won
  if (!n) return null;                       // nothing left today
  if (win < 100 && r(100) >= win) return 'none';
  let k = r(n);
  for (const id of IDS) { if (k < left[id] * wt(id)) return id; k -= left[id] * wt(id); }
}

function draw2(left, win, r, wt) {
  const n = IDS.reduce((t, id) => t + left[id] * wt(id), 0);
  if (win < 100 && r(100) >= win) return 'none';
  let k = r(n);
  for (const id of IDS) { if (k < left[id] * wt(id)) return id; k -= left[id] * wt(id); }
}

/* Checks numbers typed on the staff page. Returns clean settings, or null. */
export function cleanSettings(x) {
  const whole = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  if (!x || !['auto', '0', '1', '2'].includes(x.mode) || !whole(x.win, 1, 100) || typeof x.show !== 'boolean' || !x.stock) return null;
  const stock = {};
  for (const id of IDS) {
    const p = x.stock[id];
    if (!p || !whole(p.total, 0, 9999) || !whole(p.day1, 0, p.total)) return null;
    stock[id] = { total: p.total, day1: p.day1 };
  }
  return { mode: x.mode, win: x.win, show: x.show, stock };
}
