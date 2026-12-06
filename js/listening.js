/* EngForge — listening bank.
   Builds listening questions only from sentences that already have a recording in
   audio/index.json. When a level has no recordings yet it simply does not appear,
   and it appears on its own once its files are added to the index. */

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function rng(seed) {
  let x = (seed || 1) >>> 0 || 1;
  return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
}

function shuffle(arr, seed) {
  const r = rng(seed), a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/* correct answer + three distinct distractors, then a stable shuffle.
   ban holds other valid answers for the same prompt (another sense of the same
   word), so a distractor is never also correct. */
function pickOptions(correct, pool, seed, ban) {
  const out = [];
  const seen = new Set([correct]);
  for (const b of ban || []) seen.add(String(b).trim());
  for (const c of shuffle(pool, seed)) {
    const v = String(c == null ? '' : c).trim();
    if (!v || seen.has(v)) continue;
    seen.add(v);
    out.push(v);
    if (out.length === 3) break;
  }
  if (out.length < 3) return null;
  const opts = shuffle([correct, ...out], (seed ^ 0x9e3779b9) >>> 0);
  return { opts, a: opts.indexOf(correct) };
}

export function buildLevelItems(data, audioItems, maxItems, sharedUsed) {
  const cap = maxItems || 10;
  const units = (data && data.units) || [];
  const lines = [];
  const words = [];
  for (const u of units) {
    for (const l of u.dialogue || []) {
      if (l && l[1] && l[2] && audioItems[l[1].trim()]) lines.push({ en: l[1].trim(), ar: l[2].trim(), unit: u.id });
    }
    for (const v of u.vocab || []) {
      if (v && v[0] && v[1] && audioItems[v[0].trim()]) words.push({ en: v[0].trim(), ar: v[1].trim(), unit: u.id });
    }
  }
  const used = sharedUsed || new Set();
  const items = [];
  const push = (it) => {
    if (items.length >= cap) return;
    if (used.has(it.audio)) return;
    used.add(it.audio);
    items.push(it);
  };

  /* every gloss a word carries in this level: a word can appear in two units
     with a different sense, and both readings are correct on their own */
  const senses = new Map();
  for (const w of words) {
    if (!senses.has(w.en)) senses.set(w.en, new Set());
    senses.get(w.en).add(w.ar);
  }

  /* 1. a word: choose its meaning */
  for (const w of shuffle(words, 11)) {
    if (items.length >= 3) break;
    const o = pickOptions(w.ar, words.map(x => x.ar), hash(w.en), senses.get(w.en));
    if (!o) continue;
    push({
      id: 'w:' + w.en, kind: 'word', audio: w.en, path: audioItems[w.en],
      opts: o.opts, a: o.a, optsEn: false,
      q: { ar: 'اسمع الكلمة، واختار معناها الصح.', en: 'Listen to the word and choose its meaning.' },
      exp: { ar: '«' + w.en + '» معناها ' + w.ar + '.', en: '"' + w.en + '" means ' + w.ar + '.' },
    });
  }

  /* 2. a full sentence: choose its meaning */
  for (const l of shuffle(lines, 22)) {
    if (items.length >= 7) break;
    const o = pickOptions(l.ar, lines.map(x => x.ar), hash(l.en) ^ 7);
    if (!o) continue;
    push({
      id: 'm:' + l.en, kind: 'meaning', audio: l.en, path: audioItems[l.en],
      opts: o.opts, a: o.a, optsEn: false,
      q: { ar: 'اسمع الجملة، واختار معناها بالعربي.', en: 'Listen to the sentence and choose its meaning.' },
      exp: { ar: 'الجملة اللي سمعتها: «' + l.en + '»، ومعناها ' + l.ar + '.', en: 'You heard "' + l.en + '", which means ' + l.ar + '.' },
    });
  }

  /* 3. which sentence did you hear exactly (English options) */
  for (const l of shuffle(lines, 33)) {
    if (items.length >= cap) break;
    const tol = Math.max(12, l.en.length * 0.45);
    const pool = lines.filter(x => x.en !== l.en && Math.abs(x.en.length - l.en.length) <= tol).map(x => x.en);
    const o = pickOptions(l.en, pool, hash(l.en) ^ 13);
    if (!o) continue;
    push({
      id: 's:' + l.en, kind: 'sentence', audio: l.en, path: audioItems[l.en],
      opts: o.opts, a: o.a, optsEn: true,
      q: { ar: 'أنهي جملة سمعتها بالظبط؟', en: 'Which sentence did you hear exactly?' },
      exp: { ar: 'اللي سمعته: «' + l.en + '»، ومعناها ' + l.ar + '.', en: 'You heard "' + l.en + '", meaning ' + l.ar + '.' },
    });
  }

  return items;
}

/* every level that has enough recorded material, in course order */
export async function listeningBank() {
  let idx = null;
  let audio = {};
  try {
    const r = await fetch('content/index.json', { cache: 'no-cache' });
    idx = r.ok ? await r.json() : null;
  } catch (e) { idx = null; }
  try {
    const r2 = await fetch('audio/index.json', { cache: 'no-cache' });
    if (r2.ok) audio = (await r2.json()).items || {};
  } catch (e) { audio = {}; }
  if (!idx || !idx.levels || !Object.keys(audio).length) return [];

  const out = [];
  const used = new Set();
  for (const lv of idx.levels) {
    let d = null;
    try {
      const r = await fetch(lv.file, { cache: 'no-cache' });
      if (r.ok) d = await r.json();
    } catch (e) { d = null; }
    if (!d) continue;
    const items = buildLevelItems(d, audio, 10, used);
    if (items.length >= 4) out.push({ id: lv.id, code: lv.code, title: lv.title, items });
  }
  return out;
}
