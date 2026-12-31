/* 31 Dec 2026 (v1.9.11): Mini Notepads in sets of 2 from SETS_FROM; a notepad prize after it counts as 2 notepads. */
const SETS_FROM = 1798721587343, sets = L => ({ ...L, notebook: Math.floor((L.notebook || 0) / 2) });
/* Talks to the server. With PRACTICE on, the same rules run in this browser and nothing is saved online. */
import { START, leftToday, startToday, dayNow, draw, cleanSettings, PLAN_FROM } from './rules.js';
export const PRACTICE = window.PRACTICE === true;
export const keep = (box, k, v) => { try { if (v === undefined) return box.getItem(k); v === null ? box.removeItem(k) : box.setItem(k, v); } catch {} return null; };
let mem;
function local(path, b) {
  const db = mem = (() => { try { return JSON.parse(keep(localStorage, 'ld-practice')); } catch {} })() || mem || { s: START(), spins: [] };
  const given = () => { const g = [{}, {}, {}]; db.spins.forEach(x => { if (!x.cancelled) g[x.day][x.prize] = (g[x.day][x.prize] || 0) + (x.prize === 'notebook' && x.at >= SETS_FROM ? 2 : 1); }); return g; };
  const state = () => { const day = dayNow(db.s, Date.now()); return { day, left: sets(leftToday(db.s, given(), day)), win: db.s.win, show: db.s.show }; };
  const book = () => ({ settings: structuredClone(db.s), given: given(), ...state(), spins: [...db.spins].reverse() });
  let out;
  if (path === 'state') out = state();
  if (path === 'find') out = { hit: db.spins.find(x => x.id === b.id) || null };
  if (path === 'spin') { const st = state(), prize = draw(st.left, st.win, undefined, sets(startToday(db.s, given(), st.day)), Date.now(), st.day, db.spins.reduce((o, x) => { if (!x.cancelled && x.day === 1 && x.at >= PLAN_FROM) o[x.prize] = (o[x.prize] || 0) + 1; return o; }, {})), at = Date.now(); if (prize) db.spins.push({ id: b.id, at, day: st.day, prize, wheel: b.wheel, cancelled: 0 }); out = { prize, at, state: state() }; }
  if (path === 'cancel') db.spins.forEach(x => { if (x.id === b.id) x.cancelled = b.on ? Date.now() : 0; });
  if (path === 'clear-tests') db.spins = db.spins.filter(x => x.day);
  if (path === 'save') { const s = cleanSettings(b); if (!s) throw Object.assign(new Error('numbers'), { status: 400 }); db.s = s; }
  keep(localStorage, 'ld-practice', JSON.stringify(db));
  return out || book();
}
export async function api(path, code, body) {
  if (PRACTICE) { await new Promise(r => setTimeout(r, 150)); return local(path, body); }
  const r = await fetch('api/' + path, { method: body ? 'POST' : 'GET', body: body && JSON.stringify(body), signal: AbortSignal.timeout(8000), cache: 'no-store',
    headers: { authorization: 'Bearer ' + encodeURIComponent(code || ''), ...(body && { 'content-type': 'application/json' }) } });
  let j; try { j = await r.json(); } catch { j = { error: 'server' }; }
  if (!r.ok) throw Object.assign(new Error(j.error), { status: r.status });
  return j;
}
