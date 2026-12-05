/* EngForge — speech (browser speechSynthesis, no keys) */
import { get, save } from './store.js';

let voices = [];
let ready = false;
const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

function loadVoices() {
  if (!supported) return;
  voices = window.speechSynthesis.getVoices() || [];
  if (voices.length) ready = true;
}

if (supported) {
  loadVoices();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

export function isSupported() { return supported; }

export function englishVoices() {
  if (!supported) return [];
  if (!voices.length) loadVoices();
  return voices.filter(v => /^en(-|_|$)/i.test(v.lang || ''));
}

export function pickVoice() {
  if (!supported) return null;
  const all = englishVoices();
  if (!all.length) return null;
  const chosen = get().settings.voice;
  if (chosen) {
    const hit = all.find(v => v.voiceURI === chosen || v.name === chosen);
    if (hit) return hit;
  }
  const prefer = [
    v => /^en-US$/i.test(v.lang) && /google|samantha|natural|aria|jenny/i.test(v.name),
    v => /^en-GB$/i.test(v.lang) && /google|daniel|serena/i.test(v.name),
    v => /^en-US$/i.test(v.lang),
    v => /^en-GB$/i.test(v.lang),
  ];
  for (const p of prefer) { const hit = all.find(p); if (hit) return hit; }
  return all[0];
}

let current = null;
let onEnd = null;

export function speak(text, opts = {}) {
  if (!supported || !text) return false;
  try { window.speechSynthesis.cancel(); } catch (e) {}
  const u = new SpeechSynthesisUtterance(String(text));
  const v = pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
  u.rate = opts.rate || get().settings.rate || 0.9;
  u.pitch = 1;
  if (opts.onEnd) onEnd = opts.onEnd;
  u.onend = () => { current = null; if (onEnd) { const f = onEnd; onEnd = null; f(); } };
  u.onerror = () => { current = null; if (onEnd) { const f = onEnd; onEnd = null; f(); } };
  current = u;
  try { window.speechSynthesis.speak(u); } catch (e) { current = null; return false; }
  return true;
}

export function stop() {
  if (!supported) return;
  onEnd = null;
  try { window.speechSynthesis.cancel(); } catch (e) {}
  current = null;
}

export function speaking() { return !!current; }

export function setRate(r) {
  get().settings.rate = r;
  save();
}

export function setVoice(uri) {
  get().settings.voice = uri || null;
  save();
}
