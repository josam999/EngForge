/* EngForge — speech: recorded audio only. The device voice is never used. */
import { get, save } from './store.js';

/* Recorded audio index: exact sentence -> file. Generated once, no key ships. */
let audioMap = null;
let indexPromise = null;
/* The index is 172 KB, the largest single file in the app, and nothing on the
   first screen needs it. Load it when something actually asks for a recording
   instead of holding up the first paint. */
export function ensureIndex() {
  if (!indexPromise) {
    indexPromise = fetch('audio/index.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : { items: {} }))
      .then((j) => { audioMap = j.items || {}; return audioMap; })
      .catch(() => { audioMap = {}; return audioMap; });
  }
  return indexPromise;
}
let audioEl = null;
/* kept for callers that only want to know the index settled; resolves at once
   because the index is no longer part of the boot path */
export const audioReadyPromise = Promise.resolve();

export function hasRecording(text) {
  return !!(audioMap && text && audioMap[String(text).trim()]);
}
export function isSupported() { return true; }
export function englishVoices() { return []; }
export function pickVoice() { return null; }

let current = null;
let onEnd = null;

function playFile(path, rate, onEnd) {
  stop();
  try {
    const el = new Audio(path);
    el.preload = 'auto';
    if (rate) el.playbackRate = Math.max(0.6, Math.min(1.4, rate));
    audioEl = el;
    el.onended = () => { audioEl = null; if (onEnd) { const f = onEnd; onEnd = null; f(); } };
    el.onerror = () => { audioEl = null; if (onEnd) { const f = onEnd; onEnd = null; f(); } };
    const p = el.play();
    if (p && p.catch) p.catch(() => { audioEl = null; });
    return true;
  } catch (e) { audioEl = null; return false; }
}

export function speak(text, opts = {}) {
  if (!text) return false;
  const t = String(text).trim();
  const rate = opts.rate || get().settings.rate || 0.9;
  if (audioMap && audioMap[t]) return playFile(audioMap[t], rate, opts.onEnd);
  if (!audioMap) {
    ensureIndex().then(map => { if (map && map[t]) playFile(map[t], rate, opts.onEnd); });
    return true;
  }
  return false; /* no recording: stay silent rather than use the device voice */
}

/* Warm the offline cache for the recordings a page needs. */
export function warm(texts) {
  if (!audioMap) { ensureIndex().then(() => warm(texts)); return 0; }
  const paths = [];
  for (const t of texts || []) {
    const k = String(t || '').trim();
    if (k && audioMap[k]) paths.push(audioMap[k]);
  }
  paths.forEach(p => { fetch(p, { cache: 'force-cache' }).catch(() => {}); });
  return paths.length;
}

export function stop() {
  onEnd = null;
  if (audioEl) {
    try { audioEl.pause(); audioEl.src = ''; } catch (e) {}
    audioEl = null;
  }
}

export function speaking() { return !!audioEl; }

export function setRate(r) {
  get().settings.rate = r;
  save();
}

export function setVoice(uri) {
  get().settings.voice = uri || null;
  save();
}
