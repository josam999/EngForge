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
let stateUnreadable = false;
try {
  const rawState = localStorage.getItem(KEY);
  state = migrate(JSON.parse(rawState || 'null'));
  if (rawState && rawState !== 'null' && (!state || typeof state !== 'object')) stateUnreadable = true;
} catch (e) {
  state = defaults();
  stateUnreadable = true;
}
export const wasUnreadable = () => stateUnreadable;
/* keep the raw text so a reset is not a silent deletion */
if (stateUnreadable) { try { const rawState = localStorage.getItem(KEY); if (rawState) localStorage.setItem(KEY + '.unreadable', rawState); } catch (e) {} }
if (!state.createdAt) state.createdAt = new Date().toISOString();

const listeners = new Set();
let saveTimer = null;

export function get() { return state; }

let saveErrorShown = false;
let onSaveError = null;
export function setSaveErrorHandler(fn) { onSaveError = fn; }

function saveFailed(e) {
  if (saveErrorShown) return;
  saveErrorShown = true;
  if (onSaveError) onSaveError(e);
}

/* Before writing, take in whatever another tab has stored since we last looked. Merging only
   when a storage event happens to arrive is a race: the tab that writes second erases the
   other tab's unit, and nothing says so. Reading the stored copy first makes a write additive. */
function absorbStored() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const incoming = JSON.parse(raw);
    if (incoming) mergeIncoming(migrate(incoming));
  } catch (e) {}
}

export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    absorbStored();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { saveFailed(e); }
  }, 60);
}

export function saveNow() {
  clearTimeout(saveTimer);
  absorbStored();
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { saveFailed(e); }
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
  /* a device clock that jumps backwards must not cost the person a streak they already earned */
  if (s.last && today < s.last) return false;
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

/* ---------- two tabs on the same course ----------
   Every tab keeps the whole state in memory and writes it back on the next
   answer, so without this the tab that writes last erases what the other one
   did: progress disappears and the XP counter can go backwards. Merge the
   other tab's state into ours instead, then write the merge once. */
let onExternalChange = null;
export function setExternalChangeHandler(fn) { onExternalChange = fn; }

function mergeIncoming(r) {
  const before = JSON.stringify(state);
  state.xp = Math.max(state.xp || 0, r.xp || 0);
  const ours = state.streak || { last: null, days: 0 };
  const theirs = r.streak || { last: null, days: 0 };
  if (!ours.last || (theirs.last && theirs.last > ours.last)) state.streak = theirs;
  else if (ours.last === theirs.last) ours.days = Math.max(ours.days || 0, theirs.days || 0);
  if (r.placement && (!state.placement || String(r.placement.at || '') > String(state.placement.at || ''))) state.placement = r.placement;
  Object.keys(r.levels || {}).forEach((lvId) => {
    const mine = state.levels[lvId] || (state.levels[lvId] = { units: {} });
    mine.units = mine.units || {};
    Object.keys(r.levels[lvId].units || {}).forEach((uId) => {
      const theirsU = r.levels[lvId].units[uId];
      const mineU = mine.units[uId];
      if (!mineU) { mine.units[uId] = theirsU; return; }
      const mc = Object.keys(mineU.answers || {}).length;
      const tc = Object.keys(theirsU.answers || {}).length;
      const base = tc > mc ? theirsU : mineU;
      const other = tc > mc ? mineU : theirsU;
      /* Steps are flags, and both sides carry an explicit false for every step they have not
         done, so Object.assign with our own map last wrote false over the other tab's true and
         silently erased that unit's progress. Union the true flags instead. */
      const steps = {};
      [other.steps || {}, base.steps || {}].forEach((map) => {
        Object.keys(map).forEach((k) => { if (map[k]) steps[k] = true; });
      });
      base.steps = steps;
      base.answers = Object.assign({}, other.answers || {}, base.answers || {});
      base.drafts = Object.assign({}, other.drafts || {}, base.drafts || {});
      base.correct = Math.max(base.correct || 0, other.correct || 0);
      base.total = Math.max(base.total || 0, other.total || 0);
      base.done = !!(base.done || other.done);
      mine.units[uId] = base;
    });
  });
  Object.keys(r.srs || {}).forEach((k) => {
    const mineC = state.srs[k];
    if (!mineC || (r.srs[k].reps || 0) > (mineC.reps || 0)) state.srs[k] = r.srs[k];
  });
  if (r.uiLang) state.uiLang = r.uiLang;
  if (r.settings) state.settings = Object.assign({}, state.settings, r.settings);
  if (r.lastUnit && !state.lastUnit) state.lastUnit = r.lastUnit;
  return JSON.stringify(state) !== before;
}

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY || !e.newValue) return;
    let raw;
    try { raw = JSON.parse(e.newValue); } catch (err) { return; }
    /* Write only when the merge actually added something. Comparing our own serialised state
       with the incoming string was meant to do that, but the two tabs order keys differently, so
       it never converged: two open tabs rewrote each other about 2,700 times a second. */
    if (mergeIncoming(migrate(raw))) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { saveFailed(err); } }
    emit();
    if (onExternalChange) onExternalChange(state);
  });
}

/* A tab can be closed or backgrounded before the 60 ms debounce fires, which lost
   the last answer. Flush the pending write when the page goes away. */
function flush() {
  clearTimeout(saveTimer);
  absorbStored();
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { saveFailed(e); }
}
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
}
