/* EngForge — state store (localStorage) */
const KEY = 'engforge.v1';

export const defaults = () => ({
  v: 1,
  uiLang: 'ar',
  xp: 0,
  streak: { last: null, days: 0 },
  placement: null,            // {level, score, total, at}
  levels: {},                 // {levelId: {units: {unitId: {...}}}}
  srs: {},                    // {cardId: {due, interval, reps, lapses, type, level, unit, front, back, hint}}
  settings: { rate: 0.9, voice: null, translations: true, autoSpeak: false },
  lastUnit: null,             // {level, unit}
  createdAt: null,
});

function clone(o) { return JSON.parse(JSON.stringify(o)); }

function migrate(raw) {
  const d = defaults();
  if (!raw || typeof raw !== 'object') return d;
  const s = Object.assign(d, raw);
  s.settings = Object.assign(defaults().settings, raw.settings || {});
  s.streak = Object.assign({ last: null, days: 0 }, raw.streak || {});
  s.levels = raw.levels && typeof raw.levels === 'object' ? raw.levels : {};
  s.srs = raw.srs && typeof raw.srs === 'object' ? raw.srs : {};
  if (!s.createdAt) s.createdAt = new Date().toISOString();
  return s;
}

let state;
try {
  state = migrate(JSON.parse(localStorage.getItem(KEY) || 'null'));
} catch (e) {
  state = defaults();
}
if (!state.createdAt) state.createdAt = new Date().toISOString();

const listeners = new Set();
let saveTimer = null;

export function get() { return state; }

export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* quota */ }
  }, 60);
}

export function saveNow() {
  clearTimeout(saveTimer);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
}

export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function emit() { listeners.forEach(fn => fn(state)); }

/* ---------- dates ---------- */
export function todayKey(d = new Date()) {
  const t = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return t.toISOString().slice(0, 10);
}
function dayDiff(a, b) {
  const A = new Date(a + 'T00:00:00'), B = new Date(b + 'T00:00:00');
  return Math.round((B - A) / 86400000);
}

/* ---------- streak & xp ---------- */
export function touchStreak() {
  const today = todayKey();
  const s = state.streak;
  if (s.last === today) return false;
  if (s.last && dayDiff(s.last, today) === 1) s.days += 1;
  else s.days = 1;
  s.last = today;
  save();
  return true;
}

export function addXp(n) {
  if (!n) return;
  state.xp = Math.max(0, (state.xp || 0) + n);
  save();
  emit();
}

/* ---------- unit progress ---------- */
export function unitState(levelId, unitId) {
  const lv = state.levels[levelId] || (state.levels[levelId] = { units: {} });
  lv.units = lv.units || {};
  const u = lv.units[unitId] || (lv.units[unitId] = {
    steps: { situation: false, vocab: false, grammar: false, practice: false, writing: false },
    answers: {}, drafts: {}, done: false, correct: 0, total: 0, at: null,
  });
  u.steps = Object.assign({ situation: false, vocab: false, grammar: false, practice: false, writing: false }, u.steps || {});
  u.answers = u.answers || {};
  u.drafts = u.drafts || {};
  return u;
}

export function markStep(levelId, unitId, step) {
  const u = unitState(levelId, unitId);
  if (u.steps[step]) return false;
  u.steps[step] = true;
  touchStreak();
  save();
  emit();
  return true;
}

export function completeUnit(levelId, unitId) {
  const u = unitState(levelId, unitId);
  if (u.done) return false;
  u.done = true;
  u.at = new Date().toISOString();
  state.lastUnit = { level: levelId, unit: unitId };
  save();
  emit();
  return true;
}

export function levelProgress(level) {
  const units = level.units || [];
  if (!units.length) return { done: 0, total: 0, pct: 0 };
  const lv = state.levels[level.id] || { units: {} };
  let done = 0;
  units.forEach(u => { if (lv.units && lv.units[u.id] && lv.units[u.id].done) done++; });
  return { done, total: units.length, pct: Math.round(done / units.length * 100) };
}

export function overallStats(levels) {
  let unitsDone = 0, unitsTotal = 0, words = 0, answered = 0, correct = 0;
  (levels || []).forEach(lv => {
    const p = levelProgress(lv);
    unitsDone += p.done; unitsTotal += p.total;
    const s = state.levels[lv.id];
    if (s && s.units) Object.values(s.units).forEach(u => {
      answered += Object.keys(u.answers || {}).length;
      correct += u.correct || 0;
    });
  });
  words = Object.keys(state.srs).length;
  return { unitsDone, unitsTotal, words, answered, correct };
}

export function nextUnit(levels) {
  for (const lv of levels || []) {
    for (const u of lv.units || []) {
      const st = state.levels[lv.id] && state.levels[lv.id].units ? state.levels[lv.id].units[u.id] : null;
      if (!st || !st.done) return { level: lv, unit: u };
    }
  }
  return null;
}

/* ---------- SRS ---------- */
export function addCard(card) {
  if (!card || !card.id) return;
  if (state.srs[card.id]) return;
  state.srs[card.id] = Object.assign({
    due: Date.now(), interval: 0, reps: 0, lapses: 0,
  }, card);
  save();
}

export function dueCards(now = Date.now()) {
  return Object.values(state.srs).filter(c => c.due <= now);
}

export function gradeCard(id, grade) {
  const c = state.srs[id];
  if (!c) return;
  const DAY = 86400000;
  if (grade === 'again') {
    c.lapses = (c.lapses || 0) + 1;
    c.reps = 0;
    c.interval = 0;
    c.due = Date.now() + 10 * 60000;
  } else {
    const base = c.interval > 0 ? c.interval : 1;
    c.interval = grade === 'easy' ? Math.max(3, Math.round(base * 3.2)) : Math.max(1, Math.round(base * 2.3));
    c.reps = (c.reps || 0) + 1;
    c.due = Date.now() + c.interval * DAY;
  }
  save();
  emit();
}

export function nextDue(now = Date.now()) {
  let best = null;
  Object.values(state.srs).forEach(c => {
    if (c.due > now && (best === null || c.due < best)) best = c.due;
  });
  return best;
}

export function reviewCounts() {
  const now = Date.now();
  let due = 0, total = 0;
  Object.values(state.srs).forEach(c => { total++; if (c.due <= now) due++; });
  return { due, total };
}

/* ---------- reset / import ---------- */
export function resetAll() {
  state = defaults();
  state.createdAt = new Date().toISOString();
  saveNow();
  emit();
}

export function exportJSON() { return JSON.stringify(state, null, 2); }

export function importJSON(text) {
  const raw = JSON.parse(text);
  if (!raw || typeof raw !== 'object' || !('levels' in raw || 'xp' in raw)) throw new Error('bad file');
  state = migrate(raw);
  saveNow();
  emit();
}
