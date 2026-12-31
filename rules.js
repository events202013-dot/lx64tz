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
export const LOW = 2, MARGIN = 0.15, MOST = 40;
export function noteWeight(left, start) {
  const others = IDS.filter(id => id !== 'notebook');
  const O0 = others.reduce((t, id) => t + start[id], 0), O = others.reduce((t, id) => t + left[id], 0);
  const N0 = start.notebook, N = left.notebook;
  if (!O0 || !N0) return LOW;
  const ahead = (1 - O / O0) - (1 - N / N0);
  return ahead <= MARGIN ? LOW : Math.min(MOST, LOW + (ahead - MARGIN) * 100);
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

/* Like drawing a ticket from a box holding 10 tickets for every prize left today (Mini Notepads: see PACED CHANCES),
   so the prize with the most left is still the most likely, but Mini Notepads less so. */
export function draw(left, win = 100, r = rnd, start = null) {
  const wn = Math.round((start ? noteWeight(left, start) : w('notebook')) * 10), wt = id => id === 'notebook' ? wn : w(id) * 10;
  const n = IDS.reduce((t, id) => t + left[id] * wt(id), 0);
  if (!n) return null;                       // nothing left today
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
