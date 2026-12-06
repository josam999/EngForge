/* EngForge — speech: recorded audio only. The device voice is never used. */
import { get, save } from './store.js';

/* Recorded audio index: exact sentence -> file. Generated once, no key ships. */
let audioMap = null;
const audioReady = (async () => {
  try {
    const r = await fetch('audio/index.json', { cache: 'no-cache' });
    audioMap = r.ok ? ((await r.json()).items || {}) : {};
  } catch (e) { audioMap = {}; }
  return audioMap;
})();
let audioEl = null;
export const audioReadyPromise = audioReady;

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
    audioReady.then(map => { if (map && map[t]) playFile(map[t], rate, opts.onEnd); });
    return true;
  }
  return false; /* no recording: stay silent rather than use the device voice */
}

/* Warm the offline cache for the recordings a page needs. */
export function warm(texts) {
  const paths = [];
  for (const t of texts || []) {
    const k = String(t || '').trim();
    if (k && audioMap && audioMap[k]) paths.push(audioMap[k]);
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
