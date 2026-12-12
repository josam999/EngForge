/* EngForge — app */
import * as store from './store.js';
import * as tts from './tts.js';
import { listeningBank } from './listening.js';

/* ============================== i18n ============================== */
const STR = {
  ar: {
    'nav.home': 'الرئيسية', 'nav.listening': 'استماع', 'nav.review': 'مراجعة', 'nav.test': 'المستوى', 'nav.settings': 'إعدادات',
    'app.tagline': 'من صفر لـ C2، بالعربي خطوة بخطوة',
    'home.start': 'ابدأ من هنا', 'home.startDesc': 'مش عارف تبدأ منين؟ امتحان قصير يقولك مستواك ويحدد لك نقطة البداية.',
    'home.zero': 'أو ابدأ من الصفر', 'home.continue': 'كمّل من حيث وقفت', 'home.levels': 'المستويات',
    'home.stats': 'تقدمك', 'home.units': 'وحدة', 'home.words': 'كلمة في المراجعة', 'home.answers': 'سؤال محلول', 'home.days': 'يوم متتالي',
    'home.offline': 'يشتغل أوفلاين · تقدمك محفوظ على جهازك · الصوت من متصفحك',
    'level.units': 'وحدات', 'level.done': 'مكتمل', 'level.back': 'كل المستويات',
    'step.situation': 'الموقف', 'step.vocab': 'الكلمات', 'step.grammar': 'القاعدة', 'step.practice': 'التمارين', 'step.writing': 'الكتابة',
    'unit.prev': 'السابق', 'unit.next': 'التالي', 'unit.finish': 'أنهي الوحدة', 'unit.back': 'الوحدة',
    'situation.read': 'اقرأ الموقف', 'situation.listenAll': 'اسمع الحوار كله', 'situation.showAr': 'أظهر الترجمة', 'situation.hideAr': 'اخفي الترجمة',
    'vocab.title': 'كلمات الموقف', 'vocab.hint': 'دوس على 🔊 تسمع النطق. الكلمات بتتحول لبطاقات مراجعة.',
    'gram.title': 'قاعدة الوحدة', 'gram.examples': 'أمثلة',
    'practice.title': 'أسئلة على الوحدة', 'practice.hint': 'جاوب كل الأسئلة. الغلط بيتحول لبطاقة مراجعة.',
    'practice.progress': 'سؤال {a} من {b}', 'practice.correct': 'صح', 'practice.wrong': 'غلط', 'practice.allDone': 'خلصت كل الأسئلة',
    'practice.mustAll': 'جاوب كل الأسئلة الأول', 'practice.restart': 'أعد الأسئلة',
    'writing.title': 'اكتب بنفسك', 'writing.hint': 'اكتب إجابتك بالإنجليزي، وبعدين شوف النموذج وقارن.',
    'writing.showSample': 'شوف النموذج', 'writing.words': 'كلمة', 'writing.done': 'كتبت، كمّل',
    'unit.completeTitle': 'الوحدة خلصت', 'unit.completeBody': 'أخدت {xp} نقاط. كمّل للوحدة اللي بعدها.',
    'unit.nextUnit': 'الوحدة اللي بعدها', 'unit.backLevel': 'رجوع للمستوى', 'unit.close': 'تمام',
    'review.title': 'مراجعة', 'review.due': 'بطاقة مستحقة', 'review.none': 'مفيش مراجعة مستحقة دلوقتي',
    'review.noneBody': 'كل البطاقات متظبطة. ارجع بعد شوية أو كمّل وحدات جديدة عشان تزود كلمات.',
    'review.show': 'اظهر الإجابة', 'review.again': 'صعبة', 'review.good': 'تمام', 'review.easy': 'سهلة',
    'review.cards': 'بطاقة', 'review.dueIn': 'أقرب مراجعة', 'review.left': 'فاضل {n}',
    'review.cardOne': 'بطاقة واحدة', 'review.dueOne': 'بطاقة واحدة مستحقة',
    'test.title': 'امتحان تحديد المستوى', 'test.desc': '{n} سؤال من السهل للصعب، من غير شرح في النص. جاوب واعرف تبدأ منين.',
    'test.start': 'ابدأ الامتحان', 'test.q': 'سؤال {a} من {b}', 'test.next': 'السؤال اللي بعده', 'test.finish': 'شوف النتيجة',
    'test.result': 'نتيجتك', 'test.recommend': 'ننصحك تبدأ من', 'test.startHere': 'ابدأ من هنا', 'test.redo': 'أعد الامتحان',
    'test.correct': 'إجابات صح', 'test.saved': 'النتيجة اتحفظت في تقدمك',
    'settings.title': 'إعدادات', 'settings.lang': 'لغة الواجهة', 'settings.translations': 'الترجمة العربية تحت الإنجليزي',
    'settings.voice': 'صوت القراءة', 'settings.rate': 'سرعة الصوت', 'settings.data': 'بياناتك',
    'settings.export': 'تصدير التقدم', 'settings.import': 'استيراد تقدم', 'settings.reset': 'مسح كل التقدم',
    'settings.resetConfirm': 'هيتمسح كل تقدمك ومراجعتك نهائي. متأكد؟', 'settings.yes': 'أيوه امسح', 'settings.cancel': 'إلغاء',
    'settings.about': 'عن EngForge', 'settings.aboutBody': 'كورس إنجليزي كامل من الصفر لـ C2. كل حاجة بتشتغل في المتصفح: مفيش سيرفر، مفيش حساب، مفيش مفاتيح. تقدمك محفوظ على جهازك بس.',
    'settings.noVoice': 'المتصفح ده مش بيدعم النطق', 'settings.importFail': 'الملف مش صالح',
    'settings.installed': 'ثبّت التطبيق على الشاشة الرئيسية من قائمة المتصفح.',
    'common.back': 'رجوع', 'common.of': 'من', 'common.level': 'المستوى',
    'foot.about': 'عن EngForge · About EngForge', 'aria.play': 'اسمع',
    'unit.completeAgain': 'خلصتها قبل كده. كمّل للوحدة اللي بعدها.',
    'toast.saved': 'اتحفظ', 'toast.xp': '+{n} نقطة', 'toast.unitDone': 'الوحدة اكتملت',
    'x': ''
  },
  en: {
    'nav.home': 'Home', 'nav.listening': 'Listening', 'nav.review': 'Review', 'nav.test': 'Placement', 'nav.settings': 'Settings',
    'app.tagline': 'Zero to C2, step by step',
    'home.start': 'Start here', 'home.startDesc': 'Not sure where you stand? A short test sets your starting point.',
    'home.zero': 'Or start from zero', 'home.continue': 'Continue where you stopped', 'home.levels': 'Levels',
    'home.stats': 'Your progress', 'home.units': 'units', 'home.words': 'cards to review', 'home.answers': 'questions answered', 'home.days': 'day streak',
    'home.offline': 'Works offline · progress saved on your device · audio from your browser',
    'level.units': 'units', 'level.done': 'done', 'level.back': 'All levels',
    'step.situation': 'Situation', 'step.vocab': 'Words', 'step.grammar': 'Grammar', 'step.practice': 'Practice', 'step.writing': 'Writing',
    'unit.prev': 'Back', 'unit.next': 'Next', 'unit.finish': 'Finish unit', 'unit.back': 'Unit',
    'situation.read': 'Read the situation', 'situation.listenAll': 'Play the whole dialogue', 'situation.showAr': 'Show translation', 'situation.hideAr': 'Hide translation',
    'vocab.title': 'Words from the situation', 'vocab.hint': 'Tap 🔊 to hear it. Words become review cards.',
    'gram.title': 'Grammar point', 'gram.examples': 'Examples',
    'practice.title': 'Questions', 'practice.hint': 'Answer all questions. Missed ones become review cards.',
    'practice.progress': 'Question {a} of {b}', 'practice.correct': 'Correct', 'practice.wrong': 'Not quite', 'practice.allDone': 'All questions answered',
    'practice.mustAll': 'Answer every question first', 'practice.restart': 'Restart questions',
    'writing.title': 'Write it yourself', 'writing.hint': 'Write your answer in English, then compare with the sample.',
    'writing.showSample': 'Show sample', 'writing.words': 'words', 'writing.done': 'Written, continue',
    'unit.completeTitle': 'Unit complete', 'unit.completeBody': 'You earned {xp} XP. Keep going to the next unit.',
    'unit.nextUnit': 'Next unit', 'unit.backLevel': 'Back to level', 'unit.close': 'Done',
    'review.title': 'Review', 'review.due': 'cards due', 'review.none': 'Nothing due right now',
    'review.noneBody': 'All cards are scheduled. Come back later or finish more units to add words.',
    'review.show': 'Show answer', 'review.again': 'Hard', 'review.good': 'Good', 'review.easy': 'Easy',
    'review.cards': 'cards', 'review.dueIn': 'Next review', 'review.left': '{n} left',
    'review.cardOne': 'card', 'review.dueOne': 'card due',
    'test.title': 'Placement test', 'test.desc': '{n} questions, easy to hard, no feedback during the test. Find your starting level.',
    'test.start': 'Start the test', 'test.q': 'Question {a} of {b}', 'test.next': 'Next question', 'test.finish': 'See result',
    'test.result': 'Your result', 'test.recommend': 'Start at', 'test.startHere': 'Start here', 'test.redo': 'Retake',
    'test.correct': 'correct answers', 'test.saved': 'Saved to your progress',
    'settings.title': 'Settings', 'settings.lang': 'Interface language', 'settings.translations': 'Arabic under English',
    'settings.voice': 'Reading voice', 'settings.rate': 'Speech rate', 'settings.data': 'Your data',
    'settings.export': 'Export progress', 'settings.import': 'Import progress', 'settings.reset': 'Erase all progress',
    'settings.resetConfirm': 'This erases all progress and review history. Sure?', 'settings.yes': 'Erase', 'settings.cancel': 'Cancel',
    'settings.about': 'About EngForge', 'settings.aboutBody': 'A complete English course from zero to C2. Everything runs in the browser: no server, no account, no keys. Your progress stays on your device.',
    'settings.noVoice': 'This browser has no speech support', 'settings.importFail': 'That file is not valid',
    'settings.installed': 'Add the app to your home screen from the browser menu.',
    'common.back': 'Back', 'common.of': 'of', 'common.level': 'Level',
    'foot.about': 'About EngForge', 'aria.play': 'Play',
    'unit.completeAgain': 'You finished this one already. On to the next unit.',
    'toast.saved': 'Saved', 'toast.xp': '+{n} XP', 'toast.unitDone': 'Unit complete',
    'x': ''
  }
};

function t(key, vars) {
  const lang = store.get().uiLang === 'en' ? 'en' : 'ar';
  let s = (STR[lang] && STR[lang][key]) || (STR.ar[key]) || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
const isAr = () => store.get().uiLang !== 'en';
const L = (obj) => {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return isAr() ? (obj.ar || obj.en || '') : (obj.en || obj.ar || '');
};

/* ============================== helpers ============================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const view = () => document.getElementById('view');
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let toastTimer;
/* A save failure and the confirmation for the action that caused it can land in the same
   second, and the toast holds one message. The warning gets its own line that stays until
   the page is reloaded, so a tick can never wipe it. */
function saveBar(msg) {
  let n = document.getElementById('saveWarn');
  if (!n) {
    n = document.createElement('div'); n.id = 'saveWarn';
    n.style.cssText = 'position:fixed;inset-inline:12px;top:calc(8px + env(safe-area-inset-top));z-index:99;background:#7f1d1d;color:#fff;padding:10px 14px;border-radius:10px;font-size:14px;box-shadow:0 6px 20px rgba(0,0,0,.35)';
    document.body.appendChild(n);
  }
  n.textContent = msg;
}
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

/* ============================== install (PWA) ============================== */
let deferredPrompt = null;
let installedNow = false;
const isStandalone = () => installedNow
  || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
  || window.navigator.standalone === true;
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = $('[data-install]');
  if (btn) btn.disabled = false;
});
window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  installedNow = true;
  toast(isAr() ? 'تم التثبيت. افتح EngForge من الشاشة الرئيسية.' : 'Installed. Open EngForge from your home screen.');
  if (location.hash.indexOf('#/settings') === 0) renderSettings(routeToken);
});

function installHelpHtml() {
  const ar = isAr();
  const steps = isIOS()
    ? (ar ? ['دوس على زرار المشاركة (□↑) في شريط سفاري.',
             'اختار «إضافة إلى الشاشة الرئيسية».',
             'دوس «إضافة» فوق على اليمين.']
          : ['Tap the Share button (□↑) in Safari.',
             'Choose "Add to Home Screen".',
             'Tap "Add".'])
    : (ar ? ['دوس على ⋮ (قائمة المتصفح) فوق على اليمين.',
             'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
             'أكد الضغط على «تثبيت».']
          : ['Tap ⋮ (the browser menu) at the top right.',
             'Choose "Install app" or "Add to Home screen".',
             'Confirm "Install".']);
  return `<ol class="install-steps">${steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
}

async function installApp() {
  if (deferredPrompt) {
    const ev = deferredPrompt;
    deferredPrompt = null;
    try { await ev.prompt(); await ev.userChoice; } catch (e) { /* dismissed */ }
    if (location.hash.indexOf('#/settings') === 0) renderSettings(routeToken);
    return;
  }
  const help = $('#installHelp');
  if (help) { help.innerHTML = installHelpHtml(); help.hidden = false; }
}

function modal(html, opts = {}) {
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true">${html}</div>`;
  m.hidden = false;
  m.onclick = (e) => { if (e.target === m) closeModal(); };
  if (opts.onMount) opts.onMount(m);
}
function closeModal() {
  const m = document.getElementById('modal');
  m.hidden = true;
  m.innerHTML = '';
}

function scrollTop() { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }); }

function updateChips() {
  const s = store.get();
  const sv = document.getElementById('streakVal');
  const xv = document.getElementById('xpVal');
  if (sv) sv.textContent = s.streak.days || 0;
  if (xv) xv.textContent = s.xp || 0;
  document.documentElement.lang = isAr() ? 'ar' : 'en';
  document.documentElement.dir = isAr() ? 'rtl' : 'ltr';
  document.body.dir = isAr() ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(n => {
    if (!n.dataset.i18nDefault) n.dataset.i18nDefault = (n.textContent || '').trim();
    const txt = t(n.dataset.i18n);
    /* never print a raw key: if the dictionary misses, keep the markup's own label */
    n.textContent = (txt && txt !== n.dataset.i18n) ? txt : (n.dataset.i18nDefault || '');
  });
}

/* ============================== content ============================== */
const CONTENT_BASE = new URL('../content/', import.meta.url);
let indexCache = null;
const levelCache = new Map();

/* content ships in a compact tuple form; expand it once here */
function bi(v) {
  if (v == null) return { ar: '', en: '' };
  if (typeof v === 'string') return { ar: v, en: v };
  return { ar: v.ar || v.en || '', en: v.en || v.ar || '' };
}
function normalizeLevel(raw) {
  const out = Object.assign({}, raw);
  out.title = bi(raw.title);
  out.desc = bi(raw.desc);
  out.units = (raw.units || []).map(u => {
    const unit = Object.assign({}, u);
    unit.title = bi(u.title);
    unit.sub = bi(u.sub);
    unit.situation = bi(u.situation);
    unit.dialogue = (u.dialogue || []).map(d => Array.isArray(d) ? { s: d[0], en: d[1], ar: d[2] } : d);
    unit.vocab = (u.vocab || []).map(v => Array.isArray(v) ? { en: v[0], ar: v[1], pos: v[2] || '', ex: v[3] || '' } : v);
    const g = Object.assign({}, u.grammar || {});
    g.title = bi(g.title);
    g.tips = (g.tips || []).map(bi);
    g.examples = (g.examples || []).map(e => Array.isArray(e) ? { en: e[0], ar: e[1] || '' } : e);
    g.table = g.table || [];
    unit.grammar = g;
    unit.questions = (u.questions || []).map(q => {
      if (!Array.isArray(q)) { q.exp = bi(q.exp); return q; }
      return { q: q[0], opts: q[1], a: q[2], exp: { ar: q[3] || '', en: q[4] || '' } };
    });
    unit.writing = (u.writing || []).map(w => {
      const x = Object.assign({}, w);
      x.prompt = bi(w.prompt);
      x.hint = bi(w.hint || '');
      return x;
    });
    return unit;
  });
  return out;
}
function normalizePlacement(raw) {
  return {
    areas: raw.areas || [],
    questions: (raw.questions || []).map(q => Array.isArray(q)
      ? { q: q[0], opts: q[1], a: q[2], exp: { ar: q[3] || '', en: q[4] || '' }, level: q[5] || 'a1' }
      : Object.assign({}, q, { exp: bi(q.exp) }))
  };
}

async function loadIndex() {
  if (indexCache) return indexCache;
  const res = await fetch(new URL('index.json', CONTENT_BASE), { cache: 'default' });
  if (!res.ok) throw new Error('content/index.json ' + res.status);
  indexCache = await res.json();
  return indexCache;
}

async function loadLevel(id) {
  if (levelCache.has(id)) return levelCache.get(id);
  const idx = await loadIndex();
  const meta = idx.levels.find(l => l.id === id);
  if (!meta) throw new Error('no level ' + id);
  const res = await fetch(new URL(meta.file.replace(/^content\//, ''), CONTENT_BASE), { cache: 'default' });
  if (!res.ok) throw new Error(meta.file + ' ' + res.status);
  const data = await res.json();
  const norm = normalizeLevel(data);
  levelCache.set(id, norm);
  return norm;
}

async function loadPlacement() {
  const res = await fetch(new URL('placement.json', CONTENT_BASE), { cache: 'default' });
  if (!res.ok) throw new Error('placement ' + res.status);
  return normalizePlacement(await res.json());
}


/* split a mixed Arabic/English explanation into clean per-language lines */
const AR_CH = /[\u0600-\u06FF]/;
const LAT_CH = /[A-Za-z]/;

/* split a string into runs of one script each, keeping the spaces */
function scriptRuns(text) {
  const parts = String(text == null ? '' : text).split(/(\s+)/);
  const runs = [];
  for (const p of parts) {
    if (!p) continue;
    const ar = (p.match(/[\u0600-\u06FF]/g) || []).length;
    const la = (p.match(/[A-Za-z]/g) || []).length;
    const kind = (ar && la) ? 'mix' : ar ? 'ar' : la ? 'en' : 'neu';
    const last = runs[runs.length - 1];
    if (kind === 'neu' && last) last.text += p;
    else if (last && last.kind === kind) last.text += p;
    else runs.push({ kind, text: p });
  }
  return runs;
}

/* an arrow points the way the page reads: forward is left in Arabic, right in English */
const ARROW = { next: () => isAr() ? '←' : '→', prev: () => isAr() ? '→' : '←' };

/* every English run gets its own LTR isolate, so Arabic around it can never
   reorder the English words or move a question mark to the wrong end */
function isoHtml(text) {
  return scriptRuns(text).map(r => r.kind === 'en'
    ? `<bdi dir="ltr">${esc(r.text)}</bdi>`
    : esc(r.text)).join('');
}

/* one string -> display lines, each line holding a single script.
   A short English word inside an Arabic sentence stays inline (isolated);
   a real English phrase gets its own line, and so does an Arabic label
   sitting between English phrases. */
function mixParts(text) {
  const raw = String(text == null ? '' : text).trim();
  if (!raw) return [];
  const runs = scriptRuns(raw).map(r => ({ kind: r.kind, text: r.text.trim() })).filter(r => r.text);
  if (!runs.length) return [];
  const big = (r) => r.kind === 'en' ? (r.text.split(/\s+/).length >= 2 || r.text.replace(/[^A-Za-z]/g, '').length > 12)
    : r.kind === 'ar' ? r.text.length > 4
    : r.kind === 'mix' ? r.text.length > 6
    : false;
  const lines = [];
  for (const r of runs) {
    const cur = lines[lines.length - 1];
    const clash = cur && big(r) && cur.runs.some(x => big(x) && x.kind !== r.kind && x.kind !== 'neu' && r.kind !== 'neu');
    if (!cur || clash) lines.push({ runs: [r] });
    else cur.runs.push(r);
  }
  /* the line reads in the direction of its first strong word, which is what a
     reader does: "مع he / she / it" is an Arabic line, "If necessary (بدل if it
     is necessary)." is an English one. Going by "any Arabic at all" flipped the
     English line and put its bracket and its stop on the wrong ends. */
  return lines.map(l => {
    const joined = l.runs.map(r => r.text).join(' ');
    const first = l.runs.find(r => r.kind !== 'neu');
    const dir = first && first.kind === 'en' ? 'ltr' : 'rtl';
    return { dir, html: isoHtml(joined) };
  });
}

/* a heading or title: each mixed line becomes its own block, never one line */
function mixHtml(text) {
  const parts = mixParts(text);
  if (!parts.length) return '';
  if (parts.length === 1) return parts[0].html;
  return parts.map(x => `<span class="gb-line mix-line" dir="${x.dir}">${x.html}</span>`).join('');
}

/* body prose: keep the existing line splitting, then split each line by script
   and isolate every English run */
function bidiLines(text) {
  const latin = (str) => {
    const letters = str.match(/[A-Za-z]/g) || [];
    const arabic = str.match(/[\u0600-\u06FF]/g) || [];
    return letters.length >= 3 && letters.length > arabic.length * 2;
  };
  return String(text || '').split('\n').map(line => line.trim()).filter(Boolean).map(line => {
    /* A "label: word = meaning, word = meaning" line is a glossary list. In an
       Arabic paragraph the bidi algorithm puts each pair's "=" on the wrong
       side, so the label keeps its own line and the list is laid out LTR,
       which is how an Arabic reader expects a word-for-word list to read. */
    const gl = /^(.*?[:：])\s*(.+)$/.exec(line);
    if (gl && (gl[2].match(/=/g) || []).length >= 2 && /[A-Za-z]/.test(gl[2])) {
      const pairs = gl[2].split(/\s*[،,]\s*/).filter(Boolean);
      return `<span class="gb-line" dir="auto">${esc(gl[1])}</span>` +
             `<span class="gb-line" dir="ltr">${pairs.map(pr => `<bdi>${esc(pr)}</bdi>`).join('، ')}</span>`;
    }
    const parts = [];
    line.split(/\s+[—–]\s+|\s+--\s+/).forEach(part => {
      const i = part.lastIndexOf(': ');
      if (i > 2 && latin(part.slice(i + 2)) && part.slice(i + 2).length > 8) {
        parts.push(part.slice(0, i + 1), part.slice(i + 2));
      } else parts.push(part);
    });
    return parts.map(part => mixParts(part).map(x =>
      `<span class="gb-line" dir="${x.dir}" style="display:block;text-align:${x.dir === 'ltr' ? 'left' : 'right'}">${x.html}</span>`
    ).join('')).join('');
  }).join('');
}

/* ============================== router ============================== */
let routeToken = 0;

async function route() {
  const my = ++routeToken;
  const hash = location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  const v = view();
  tts.stop();

  setTab(parts[0] || '');

  try {
    if (!parts.length) { await renderHome(my); }
    else if (parts[0] === 'level' && parts[1]) { await renderLevel(my, parts[1]); }
    else if (parts[0] === 'unit' && parts[1] && parts[2]) { await renderUnit(my, parts[1], parts[2], parts[3] || 'situation'); }
    else if (parts[0] === 'test') { await renderTest(my); }
    else if (parts[0] === 'listening') { await renderListening(my); }
    else if (parts[0] === 'accent' && parts[1]) { await renderAccent(my, parts[1]); }
    else if (parts[0] === 'review') { await renderReview(my); }
    else if (parts[0] === 'settings') { await renderSettings(my); }
    else { v.innerHTML = `<div class="empty"><div class="big">404</div><p>404</p><a class="btn btn-primary" href="#/">${esc(t('nav.home'))}</a></div>`; }
    /* cache this page's recordings so it still plays offline */
    if (my === routeToken) tts.warm(Array.from(document.querySelectorAll('[data-speak],[data-say]')).map(b => b.dataset.speak || b.dataset.say));
  } catch (err) {
    if (my !== routeToken) return;
    v.innerHTML = `<div class="card"><h1 style="font-size:20px">${esc(isAr() ? 'حصلت مشكلة في تحميل المحتوى' : 'Could not load content')}</h1>
      <p class="muted small">${esc(String(err && err.message || err))}</p>
      <button class="btn btn-primary" onclick="location.reload()">${esc(isAr() ? 'حاول تاني' : 'Try again')}</button></div>`;
  }
  scrollTop();
}

function setTab(name) {
  const map = { '': 'home', level: 'home', unit: 'home', listening: 'listening', review: 'review', test: 'test', settings: 'settings' };
  const active = map[name] || '';
  $$('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === active));
}

/* ============================== home ============================== */
async function renderHome(my) {
  const idx = await loadIndex();
  if (my !== routeToken) return;
  const levels = await Promise.all(idx.levels.map(l => loadLevel(l.id).catch(() => ({ id: l.id, code: l.code, title: l.title, desc: l.desc, units: [] }))));
  if (my !== routeToken) return;

  const st = store.get();
  const stats = store.overallStats(levels);
  const nx = store.nextUnit(levels);
  const rc = store.reviewCounts();

  const hero = nx ? `
    <div class="hero">
      <div class="hero-top"><span class="chip accent">${esc(nx.level.code)}</span><span class="chip">${esc(t('home.continue'))}</span></div>
      <h1 style="font-size:22px;margin-bottom:6px">${mixHtml(L(nx.unit.title))}</h1>
      <p>${mixHtml(L(nx.unit.sub))}</p>
      <a class="btn btn-primary btn-block" href="#/unit/${esc(nx.level.id)}/${esc(nx.unit.id)}">${esc(isAr() ? 'افتح الوحدة' : 'Open unit')} ${ARROW.next()}</a>
    </div>` : `
    <div class="hero">
      <div class="hero-top"><span class="chip accent">${esc(t('home.start'))}</span></div>
      <h1 style="font-size:22px;margin-bottom:6px">${esc(isAr() ? 'إنجليزي من صفر لـ C2' : 'English from zero to C2')}</h1>
      <p>${esc(t('home.startDesc'))}</p>
      <a class="btn btn-primary btn-block" href="#/test">${esc(t('test.start'))}</a>
      <div class="btn-row"><a class="btn btn-ghost btn-block" href="#/level/starter">${esc(t('home.zero'))}</a></div>
    </div>`;

  const statRow = `
    <div class="card card-flat" style="margin-top:12px">
      <div class="kv"><span>${esc(t('home.units'))}</span><b class="num">${stats.unitsDone} / ${stats.unitsTotal}</b></div>
      <div class="kv"><span>${esc(t('home.answers'))}</span><b>${stats.answered}</b></div>
      <div class="kv"><span>${esc(t('home.words'))}</span><b>${rc.total}</b></div>
      <div class="kv"><span>${esc(t('home.days'))}</span><b>${st.streak.days || 0}</b></div>
    </div>`;

  const cards = levels.map(lv => {
    const p = store.levelProgress(lv);
    const isNext = nx && nx.level.id === lv.id;
    return `<a class="level-card${isNext ? ' is-next' : ''}" href="#/level/${esc(lv.id)}">
      <div class="lc-top">
        <span class="lc-code">${esc(lv.code)}</span>
        <span class="lc-main">
          <span class="lc-title">${mixHtml(L(lv.title))}</span>
          <span class="lc-sub">${(lv.units || []).length} ${esc(t('level.units'))}${p.done ? ' · ' + p.done + ' ' + esc(t('level.done')) : ''}</span>
        </span>
      </div>
      <div class="lc-desc">${bidiLines(L(lv.desc))}</div>
      <div class="lc-foot">
        <span class="bar${p.pct === 100 ? ' ok' : ''}"><i style="width:${p.pct}%"></i></span>
        <span class="lc-pct">${p.pct}%</span>
      </div>
    </a>`;
  }).join('');

  view().innerHTML = `
    ${hero}
    ${statRow}
    <div class="section">
      <div class="section-head" style="justify-content:flex-start;gap:8px"><h2>${esc(t('home.levels'))}</h2><span class="chip">${levels.length}</span></div>
      <div class="level-grid">${cards}</div>
    </div>
    <p class="tiny muted center" style="margin-top:22px">${esc(t('home.offline'))}</p>`;
}

/* ============================== level ============================== */
async function renderLevel(my, levelId) {
  const lv = await loadLevel(levelId);
  if (my !== routeToken) return;
  const p = store.levelProgress(lv);
  const rows = (lv.units || []).map((u, i) => {
    const st = store.unitState(lv.id, u.id);
    return `<a class="unit-row${st.done ? ' done' : ''}" href="#/unit/${esc(lv.id)}/${esc(u.id)}">
      <span class="unit-num">${st.done ? '✓' : (i + 1)}</span>
      <span class="unit-main">
        <span class="unit-title">${mixHtml(L(u.title))}</span>
        <span class="unit-sub">${mixHtml(L(u.sub))}</span>
      </span>
      <span class="unit-go">›</span>
    </a>`;
  }).join('');

  view().innerHTML = `
    <a class="small muted" href="#/">← ${esc(t('level.back'))}</a>
    <div class="page-head" style="margin-top:10px">
      <div class="chip-row" style="margin-bottom:8px"><span class="chip accent">${esc(lv.code)}</span><span class="chip">${(lv.units || []).length} ${esc(t('level.units'))}</span><span class="chip ok">${p.done} ${esc(t('level.done'))}</span></div>
      <h1>${mixHtml(L(lv.title))}</h1>
      <p>${bidiLines(L(lv.desc))}</p>
    </div>
    <div class="bar${p.pct === 100 ? ' ok' : ''}" style="margin-bottom:16px"><i style="width:${p.pct}%"></i></div>
    <a class="card" href="#/accent/${esc(lv.id)}" style="display:block;text-decoration:none;margin-bottom:16px">
      <div class="chip-row" style="margin-bottom:6px"><span class="chip accent">🎧 ${esc(isAr() ? 'اللكنات' : 'Accents')}</span><span class="chip">${esc(isAr() ? 'بريطاني × أمريكي' : 'British × American')}</span></div>
      <h2 style="margin:0 0 4px;font-size:17px">${esc(isAr() ? 'الفرق بين اللكنة البريطانية والأمريكية' : 'British versus American accent')}</h2>
      <p class="muted small" style="margin:0">${esc(isAr() ? 'أصوات، كلمات، إملاء، وتمارين على مستوى الوحدة دي.' : 'Sounds, words, spelling and drills at this level.')}</p>
    </a>
    <div class="unit-list">${rows}</div>`;
}

/* ============================== unit ============================== */
const STEPS = ['situation', 'vocab', 'grammar', 'practice', 'writing'];

async function renderUnit(my, levelId, unitId, step) {
  const lv = await loadLevel(levelId);
  if (my !== routeToken) return;
  const unit = (lv.units || []).find(u => u.id === unitId);
  if (!unit) { view().innerHTML = `<div class="empty">Unit not found</div>`; return; }
  if (!STEPS.includes(step)) step = 'situation';
  const st = store.unitState(lv.id, unit.id);
  store.get().lastUnit = { level: lv.id, unit: unit.id };
  store.save();

  const stepper = STEPS.map((s, i) => {
    const cls = s === step ? 'active' : (st.steps[s] ? 'done' : '');
    return `<a class="step ${cls}" href="#/unit/${esc(lv.id)}/${esc(unit.id)}/${s}"><b>${st.steps[s] && s !== step ? '✓' : i + 1}</b>${esc(t('step.' + s))}</a>`;
  }).join('');

  let body = '';
  if (step === 'situation') body = renderSituation(unit);
  else if (step === 'vocab') body = renderVocab(lv, unit);
  else if (step === 'grammar') body = renderGrammar(unit);
  else if (step === 'practice') body = renderPractice(lv, unit, st);
  else body = renderWriting(lv, unit, st);

  const idx = STEPS.indexOf(step);
  const prev = idx > 0 ? STEPS[idx - 1] : null;
  const next = idx < STEPS.length - 1 ? STEPS[idx + 1] : null;

  view().innerHTML = `
    <a class="small muted" href="#/level/${esc(lv.id)}">← ${esc(L(lv.title))}</a>
    <div class="page-head" style="margin-top:8px">
      <div class="chip-row" style="margin-bottom:8px"><span class="chip accent">${esc(lv.code)}</span>${st.done ? `<span class="chip ok">✓ ${esc(t('level.done'))}</span>` : ''}</div>
      <h1 style="font-size:22px">${mixHtml(L(unit.title))}</h1>
      <p>${mixHtml(L(unit.sub))}</p>
    </div>
    <div class="stepper">${stepper}</div>
    ${body}
    <div class="btn-row">
      ${prev ? `<a class="btn btn-ghost" href="#/unit/${esc(lv.id)}/${esc(unit.id)}/${prev}">${ARROW.prev()} ${esc(t('step.' + prev))}</a>` : `<a class="btn btn-ghost" href="#/level/${esc(lv.id)}">${esc(t('level.back'))}</a>`}
      ${next ? `<button class="btn btn-primary" data-next="${next}">${esc(t('step.' + next))} ${ARROW.next()}</button>`
             : `<button class="btn btn-primary" data-finish="1" ${allAnswered(st) ? '' : 'disabled'}>${esc(t('unit.finish'))} ✓</button>`}
    </div>
    ${step === 'practice' && !allAnswered(st) ? `<p class="tiny muted center" id="footHint" style="margin-top:10px">${esc(t('practice.mustAll'))}</p>` : ''}
  `;

  /* the chips are links, so they used to skip the marking that the bottom
     button does; a unit could then be finished with steps still unmarked */
  $$('.step').forEach(a => a.addEventListener('click', () => store.markStep(lv.id, unit.id, step)));
  const nextBtn = $('[data-next]');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    store.markStep(lv.id, unit.id, step);
    location.hash = `#/unit/${lv.id}/${unit.id}/${nextBtn.dataset.next}`;
  });
  const fin = $('[data-finish]');
  if (fin) fin.addEventListener('click', () => finishUnit(lv, unit));

  if (step === 'practice') wirePractice(lv, unit, st);
  if (step === 'writing') wireWriting(lv, unit, st);
  if (step === 'vocab') wireVocab(lv, unit);
  if (step === 'situation') wireSituation(unit);
}

function allAnswered(st) {
  return !!st.steps.practice;
}

function speakBtn(text) {
  if (!tts.hasRecording(text)) {
    /* no recording: say so in both languages instead of playing the device voice */
    return `<span class="speak-na" dir="auto"><span class="na-ico">🔇</span><span class="na-txt">${esc(isAr() ? 'التسجيل مش متاح لسه' : 'recording not available yet')}</span></span>`;
  }
  return `<button class="speak" data-speak="${esc(text)}" aria-label="${esc(t('aria.play'))}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a8.5 8.5 0 0 1 0 12"/></svg></button>`;
}

/* ---------- situation ---------- */
function renderSituation(unit) {
  const s = unit.situation || {};
  const showAr = store.get().settings.translations;
  const lines = (unit.dialogue || []).map((ln, i) => `
    <div class="line">
      <div class="who">${esc(ln.s || '')}</div>
      <div class="bubble">
        <span class="en-s">${esc(ln.en)}</span>
        <span class="ar-s" dir="auto" ${showAr ? '' : 'hidden'}>${esc(ln.ar || '')}</span>
      </div>
      ${speakBtn(ln.en)}
    </div>`).join('');
  return `
    <div class="card">
      <div class="gram-title"><span class="chip accent">${esc(t('step.situation'))}</span></div>
      <p class="situation">${bidiLines(L(s))}</p>
      <div class="dialogue">${lines}</div>
      <div class="btn-row">
        <button class="btn btn-soft" data-playall="1"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a8.5 8.5 0 0 1 0 12"/></svg> ${esc(t('situation.listenAll'))}</button>
        <button class="btn btn-ghost" data-togglear="1">${esc(showAr ? t('situation.hideAr') : t('situation.showAr'))}</button>
      </div>
    </div>`;
}

function wireSituation(unit) {
  const all = (unit.dialogue || []).map(l => l.en);
  const btn = $('[data-playall]');
  if (btn) btn.addEventListener('click', () => {
    let i = 0;
    const step = () => {
      if (i >= all.length) return;
      tts.speak(all[i++], { onEnd: () => setTimeout(step, 220) });
    };
    step();
  });
  const tg = $('[data-togglear]');
  if (tg) tg.addEventListener('click', () => {
    const on = !store.get().settings.translations;
    store.get().settings.translations = on;
    store.save();
    $$('.ar-s').forEach(n => { n.hidden = !on; });
    tg.textContent = on ? t('situation.hideAr') : t('situation.showAr');
  });
}

/* ---------- vocab ---------- */
function renderVocab(lv, unit) {
  const items = (unit.vocab || []).map((v, i) => `
    <div class="vocab">
      <div class="v-top">
        <span class="v-en">${esc(v.en)}</span>
        <span style="display:flex;gap:6px;align-items:center">
          <span class="v-pos">${esc(v.pos || '')}</span>
          ${speakBtn(v.en)}
        </span>
      </div>
      <div class="v-ar">${esc(v.ar)}</div>
      ${v.ex ? `<div class="v-ex">${esc(v.ex)}</div>` : ''}
    </div>`).join('');
  return `
    <div class="card">
      <div class="gram-title"><span class="chip accent">${esc(t('vocab.title'))}</span><span class="chip">${(unit.vocab || []).length}</span></div>
      <p class="tiny muted">${esc(t('vocab.hint'))}</p>
      <div class="vocab-grid">${items}</div>
    </div>`;
}

function wireVocab(lv, unit) {
  (unit.vocab || []).forEach((v, i) => {
    store.addCard({
      id: `${lv.id}:${unit.id}:v${i}`, type: 'vocab', level: lv.id, unit: unit.id,
      front: v.en, back: v.ar, hint: v.ex || '', interval: 0, due: Date.now() + 60000,
    });
  });
}

/* ---------- grammar ---------- */
function renderGrammar(unit) {
  const g = unit.grammar || {};
  const table = (g.table && g.table.length) ? `
    <div class="table-wrap"><table class="gram">
      ${g.table.map((row, ri) => `<tr>${row.map((cell, ci) => ri === 0 ? `<th>${esc(cell)}</th>` : `<td class="${/^[A-Za-z]/.test(cell) ? 'en' : ''}">${esc(cell)}</td>`).join('')}</tr>`).join('')}
    </table></div>` : '';
  const ex = (g.examples || []).map(e => `
    <div class="ex"><div class="ex-txt"><span class="en-s">${esc(e.en)}</span><span class="ar-s">${esc(e.ar || '')}</span></div>${speakBtn(e.en)}</div>`).join('');
  const tips = (g.tips || []).map(x => `<div class="tip"><span class="ti"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6V16h5.4v-.5c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3z"/></svg></span><span>${bidiLines(L(x))}</span></div>`).join('');
  const primary = isAr() ? (g.ar || g.en || '') : (g.en || g.ar || '');
  const secondary = isAr() ? (g.en || '') : (g.ar || '');
  const showSecondary = secondary && secondary !== primary && secondary.length > 80;
  return `
    <div class="card">
      <div class="gram-title"><span class="chip accent">${esc(t('step.grammar'))}</span><h2 style="font-size:17px">${mixHtml(L(g.title))}</h2></div>
      <div class="gram-body" dir="auto">${bidiLines(primary)}</div>
      ${table}
      ${tips}
      ${showSecondary ? `<details class="gram-more"><summary>${esc(isAr() ? 'الشرح كامل بالإنجليزي' : 'الشرح بالعربي')}</summary><div class="gram-body" dir="auto">${bidiLines(secondary)}</div></details>` : ''}
      ${ex ? `<div class="section-head" style="margin-top:16px"><h2 style="font-size:15px">${esc(t('gram.examples'))}</h2></div><div class="ex-list">${ex}</div>` : ''}
    </div>`;
}

/* ---------- practice ---------- */
function renderPractice(lv, unit, st) {
  const qs = unit.questions || [];
  const doneCount = Object.keys(st.answers).length;
  const items = qs.map((q, i) => {
    const a = st.answers[i];
    const opts = q.opts.map((o, oi) => {
      let cls = 'opt';
      if (a) { cls += ' locked'; if (oi === q.a) cls += ' correct'; else if (oi === a.pick) cls += ' wrong'; }
      return `<button class="${cls}" data-q="${i}" data-o="${oi}" ${a ? 'disabled' : ''}>
        <span class="key">${'ABCD'[oi]}</span><span class="otxt">${esc(o)}</span>
      </button>`;
    }).join('');
    const ex = a ? `<div class="explain ${a.ok ? 'ok' : 'bad'}" dir="auto">
        <span class="tag">${a.ok ? '✓ ' + esc(t('practice.correct')) : '✕ ' + esc(t('practice.wrong')) + ' — ' + esc(q.opts[q.a])}</span>
        ${bidiLines(L(q.exp))}
      </div>` : '';
    return `<div class="qcard" id="q${i}">
      <div class="qmeta"><span class="qnum num">${i + 1} / ${qs.length}</span>${a ? `<span class="chip ${a.ok ? 'ok' : ''}">${a.ok ? '✓' : '✕'}</span>` : ''}</div>
      <div class="qtext">${esc(q.q)}</div>
      <div class="opts">${opts}</div>
      ${ex}
    </div>`;
  }).join('');

  return `<div id="praczone">
    <div class="card card-flat" style="margin-bottom:12px">
      <div class="gram-title" style="margin-bottom:4px"><span class="chip accent">${esc(t('practice.title'))}</span>
        <span class="chip num ${doneCount === qs.length ? 'ok' : ''}" id="pqCount" dir="ltr">${doneCount} / ${qs.length}</span></div>
      <p class="tiny muted" id="practiceHint" style="margin:0">${esc(t('practice.hint'))}</p>
    </div>
    <div class="qwrap">${items}</div>
  </div>`;
}

function wirePractice(lv, unit, st) {
  const qs = unit.questions || [];
  const total = qs.length;
  $$('[data-q]').forEach(btn => {
    if (btn.dataset.wired) return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', () => {
      const qi = +btn.dataset.q, oi = +btn.dataset.o;
      if (st.answers[qi]) return;
      const q = qs[qi];
      const ok = oi === q.a;
      st.answers[qi] = { pick: oi, ok };
      st.total = total;
      st.correct = Object.values(st.answers).filter(a => a.ok).length;
      store.addXp(ok ? 2 : 1);
      store.touchStreak();
      if (!ok) {
        store.addCard({
          id: `${lv.id}:${unit.id}:q${qi}`, type: 'q', level: lv.id, unit: unit.id,
          front: q.q, back: q.opts[q.a], hint: L(q.exp), interval: 0, due: Date.now() + 60000,
        });
      }
      const answeredCount = Object.keys(st.answers).length;
      const allDone = answeredCount === total;
      if (allDone) {
        store.markStep(lv.id, unit.id, 'practice');
        /* the "answer every question first" hint is drawn with the page; it
           has to go the moment the last answer lands, not on the next render */
        const hint = $('#footHint');
        if (hint) hint.remove();
      }
      store.save();

      // update this card in place (no full re-render, so the page does not jump)
      const card = btn.closest('.qcard');
      if (card) {
        card.querySelectorAll('[data-o]').forEach(b => {
          const o = +b.dataset.o;
          b.classList.add('locked');
          b.disabled = true;
          if (o === q.a) b.classList.add('correct');
          else if (o === oi) b.classList.add('wrong');
        });
        const meta = card.querySelector('.qmeta');
        if (meta) {
          const old = meta.querySelector('.chip');
          if (old) old.remove();
          const chip = document.createElement('span');
          chip.className = 'chip ' + (ok ? 'ok' : '');
          chip.textContent = ok ? '\u2713' : '\u2715';
          meta.appendChild(chip);
        }
        const exp = document.createElement('div');
        exp.className = 'explain ' + (ok ? 'ok' : 'bad');
        exp.setAttribute("dir","auto");
        exp.innerHTML = `<span class="tag">${ok ? '\u2713 ' + esc(t('practice.correct')) : '\u2715 ' + esc(t('practice.wrong')) + ' \u2014 ' + esc(q.opts[q.a])}</span>${bidiLines(L(q.exp))}`;
        card.appendChild(exp);
        // keep the feedback visible on a phone screen
        try {
          const r = exp.getBoundingClientRect();
          if (r.bottom > window.innerHeight - 80) exp.scrollIntoView({ block: 'center', behavior: 'smooth' });
        } catch (e) {}
      }
      const counter = $('#pqCount');
      if (counter) {
        counter.textContent = answeredCount + ' / ' + total;   // dir=ltr on the chip keeps 0/6 from reading 6/0
        counter.classList.toggle('ok', allDone);
      }
      const fin = $('[data-finish]');
      if (fin && allDone) fin.removeAttribute('disabled');
      const hint = $('#practiceHint');
      if (hint && allDone) hint.remove();
      updateChips();
      if (allDone) toast(t('practice.allDone'));
    });
  });
}

/* ---------- writing ---------- */
function renderWriting(lv, unit, st) {
  const tasks = unit.writing || [];
  const items = tasks.map((w, i) => {
    const draft = st.drafts[i] || '';
    return `<div class="card" style="margin-top:12px">
      <div class="qmeta"><span class="qnum">${i + 1} / ${tasks.length}</span></div>
      <p style="font-weight:700;margin-bottom:4px">${bidiLines(L(w.prompt))}</p>
      ${w.hint ? `<p class="tiny muted">${bidiLines(L(w.hint))}</p>` : ''}
      <textarea class="write" data-w="${i}" placeholder="${esc(isAr() ? 'اكتب هنا بالإنجليزي…' : 'Write here in English…')}">${esc(draft)}</textarea>
      <div class="wc"><span data-wc="${i}">${countWords(draft)} ${esc(t('writing.words'))}</span></div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost" data-sample="${i}">${esc(t('writing.showSample'))}</button>
      </div>
      <div class="sample" id="sample${i}" hidden>${esc(w.sample || '')}</div>
    </div>`;
  }).join('');
  return `
    <div class="card card-flat">
      <div class="gram-title" style="margin-bottom:4px"><span class="chip accent">${esc(t('writing.title'))}</span></div>
      <p class="tiny muted" style="margin:0">${esc(t('writing.hint'))}</p>
    </div>
    ${items}`;
}

function countWords(s) { return (String(s || '').trim().match(/[A-Za-z0-9']+/g) || []).length; }

function wireWriting(lv, unit, st) {
  $$('[data-w]').forEach(ta => {
    ta.addEventListener('input', () => {
      const i = ta.dataset.w;
      st.drafts[i] = ta.value;
      store.save();
      const c = $(`[data-wc="${i}"]`);
      if (c) c.textContent = countWords(ta.value) + ' ' + t('writing.words');
    });
  });
  $$('[data-sample]').forEach(b => {
    b.addEventListener('click', () => {
      const el = document.getElementById('sample' + b.dataset.sample);
      if (!el) return;
      el.hidden = !el.hidden;
      b.textContent = el.hidden ? t('writing.showSample') : (isAr() ? 'اخفي النموذج' : 'Hide sample');
    });
  });
}

/* ---------- finish ---------- */
function finishUnit(lv, unit) {
  const st = store.unitState(lv.id, unit.id);
  store.markStep(lv.id, unit.id, 'writing');
  const first = store.completeUnit(lv.id, unit.id);
  store.addXp(first ? 10 : 0);
  updateChips();
  const idx = (lv.units || []).findIndex(u => u.id === unit.id);
  const nx = (lv.units || [])[idx + 1];
  const nextLv = nx ? null : null;
  modal(`
    <h3>${esc(t('unit.completeTitle'))} ✓</h3>
    <p class="muted small">${esc(first ? t('unit.completeBody', { xp: 10 }) : t('unit.completeAgain'))}</p>
    <div class="btn-row">
      ${nx ? `<a class="btn btn-primary btn-block" href="#/unit/${esc(lv.id)}/${esc(nx.id)}">${esc(t('unit.nextUnit'))} ${ARROW.next()}</a>` : ''}
      <a class="btn btn-ghost btn-block" href="#/level/${esc(lv.id)}">${esc(t('unit.backLevel'))}</a>
    </div>
    <button class="btn btn-ghost btn-block" style="margin-top:8px" onclick="document.getElementById('modal').hidden=true">${esc(t('unit.close'))}</button>
  `);
  setTimeout(() => { if (!$('#modal').hidden) { /* keep open */ } }, 10);
}

/* ============================== placement test ============================== */
/* A 39-question test is 5-10 minutes of work. Keep the run in sessionStorage so
   a refresh, a pull-to-refresh or a phone call that kills the tab does not throw
   it away. */
const TESTRUN_KEY = 'engforge.testrun.v1';
function loadTestRun() {
  try {
    const r = JSON.parse(sessionStorage.getItem(TESTRUN_KEY) || 'null');
    return r && Array.isArray(r.answers) && typeof r.i === 'number' ? r : null;
  } catch (e) { return null; }
}
function persistTestRun() {
  try {
    if (testRun) sessionStorage.setItem(TESTRUN_KEY, JSON.stringify(testRun));
    else sessionStorage.removeItem(TESTRUN_KEY);
  } catch (e) {}
}
let testRun = loadTestRun();

async function renderTest(my) {
  const data = await loadPlacement();
  if (my !== routeToken) return;
  const qs = data.questions || [];
  const prev = store.get().placement;

  if (!testRun) {
    view().innerHTML = `
      <div class="page-head"><div class="eyebrow">Placement</div><h1>${esc(t('test.title'))}</h1><p>${esc(t('test.desc', { n: qs.length }))}</p></div>
      ${prev ? `<div class="card"><div class="kv"><span>${esc(t('test.result'))}</span><b>${esc(prev.level.toUpperCase())}</b></div>
        <div class="kv"><span>${esc(t('test.correct'))}</span><b class="num">${prev.score} / ${prev.total}</b></div>
        <div class="btn-row"><a class="btn btn-primary" href="#/level/${esc(prev.level)}">${esc(t('test.startHere'))}</a>
        <button class="btn btn-ghost" data-redo="1">${esc(t('test.redo'))}</button></div></div>` : ''}
      <div class="card ${prev ? 'card-flat' : ''}" style="margin-top:12px">
        <div class="kv"><span>${esc(t('test.q', { a: 1, b: qs.length }))}</span><b>${qs.length}</b></div>
        <div class="kv"><span>${esc(isAr() ? 'الوقت' : 'Time')}</span><b>${esc(isAr() ? 'من 5 لـ 10 دقايق' : '5–10 min')}</b></div>
        <div class="btn-row"><button class="btn btn-primary btn-block" data-start="1">${esc(t('test.start'))}</button></div>
      </div>`;
    const s = $('[data-start]');
    if (s) s.addEventListener('click', () => { testRun = { i: 0, answers: [] }; persistTestRun(); renderTest(routeToken); });
    const r = $('[data-redo]');
    if (r) r.addEventListener('click', () => { testRun = { i: 0, answers: [] }; persistTestRun(); renderTest(routeToken); });
    return;
  }

  const i = testRun.i;
  const q = qs[i];
  if (!q) { return renderTestResult(qs, data); }
  const pct = Math.round(i / qs.length * 100);
  view().innerHTML = `
    <div class="test-progress"><span class="tiny muted">${esc(t('test.q', { a: i + 1, b: qs.length }))}</span><span class="bar"><i style="width:${pct}%"></i></span></div>
    <div class="qcard">
      <div class="qmeta"><span class="qnum">${esc(q.level ? q.level.toUpperCase() : '')}</span></div>
      ${q.audio ? `<div style="margin:4px 0 8px"><button class="btn btn-soft" data-play="${esc(q.audio)}">🔊 ${esc(isAr() ? 'اسمع الجملة' : 'Play the sentence')}</button></div>` : ''}
      <div class="qtext">${esc(q.q)}</div>
      <div class="opts">${q.opts.map((o, oi) => `<button class="opt" data-tq="${oi}"><span class="key">${'ABCD'[oi]}</span><span class="otxt">${esc(o)}</span></button>`).join('')}</div>
    </div>
    <p class="tiny muted center" style="margin-top:12px">${esc(isAr() ? 'مفيش شرح في النص، النتيجة في الآخر.' : 'No feedback during the test. Result at the end.')}</p>`;

  $$('[data-play]').forEach(b => b.addEventListener('click', () => tts.speak(b.dataset.play)));
  $$('[data-tq]').forEach(b => b.addEventListener('click', () => {
    testRun.answers.push(+b.dataset.tq);
    testRun.i++;
    persistTestRun();
    renderTest(routeToken);
  }));
}

const PLACE_LEVELS = ['starter', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
const PLACE_BLURB = {
  starter: { ar: 'بتعرف كلمات وجُمل قصيرة، والخطوة الجاية الحروف والأساسيات.', en: 'You know words and short sentences; the next step is the basics.' },
  a1: { ar: 'بتتكلم في المواقف اليومية البسيطة، زي التعريف بنفسك والطلب في مطعم.', en: 'You handle simple everyday situations: introducing yourself, ordering.' },
  a2: { ar: 'بتتعامل مع الحياة اليومية: سفر، مواعيد، ومحادثات قصيرة عن نفسك.', en: 'You cope with daily life: travel, appointments, short chats.' },
  b1: { ar: 'بتشتغل بالإنجليزي: إيميلات، اجتماعات قصيرة، وتعبّر عن رأيك.', en: 'You work in English: emails, short meetings, opinions.' },
  b2: { ar: 'بتفهم نصوص ومحادثات أطول، وبتناقش وتدافع عن رأيك بثقة.', en: 'You follow longer texts and talks, argue and defend a view.' },
  c1: { ar: 'بتستخدم الإنجليزي بمرونة في الشغل والدراسة، والفروق الدقيقة بقت في إيدك.', en: 'You use English flexibly at work and study, with fine shades of meaning.' },
  c2: { ar: 'مستوى قريب من الناطق الأصلي: بتقرأ وبتكتب وبتفهم كل الاختلافات الدقيقة.', en: 'Near-native: you read, write and catch the fine distinctions.' }
};

function placeStats(qs, answers) {
  const byArea = {}, byLevel = {};
  qs.forEach((q, i) => {
    const ok = answers[i] === q.a;
    const a = q.area || 'other';
    byArea[a] = byArea[a] || { n: 0, c: 0 };
    byArea[a].n++; if (ok) byArea[a].c++;
    const lv = q.level || 'a1';
    byLevel[lv] = byLevel[lv] || { n: 0, c: 0 };
    byLevel[lv].n++; if (ok) byLevel[lv].c++;
  });
  return { byArea, byLevel };
}

/* the level is the highest one where everything up to and including it is
   answered well, so a thin bank for one level cannot swing the verdict */
function placeVerdict(qs, answers) {
  const order = PLACE_LEVELS;
  let verdict = 'starter';
  for (let i = 0; i < order.length; i++) {
    let n = 0, c = 0;
    qs.forEach((q, k) => {
      const lv = q.level || 'a1';
      if (order.indexOf(lv) <= i) { n++; if (answers[k] === q.a) c++; }
    });
    if (n >= 3 && c / n >= 0.7) verdict = order[i];
  }
  return verdict;
}

function renderTestResult(qs, data) {
  const answers = testRun.answers;
  const areas = (data && data.areas) || [];
  const { byArea } = placeStats(qs, answers);
  let score = 0;
  qs.forEach((q, i) => { if (answers[i] === q.a) score++; });
  const recommend = placeVerdict(qs, answers);
  const blurb = PLACE_BLURB[recommend] || { ar: '', en: '' };

  const weak = [], strong = [], thin = [];
  areas.forEach(a => {
    const s = byArea[a.id];
    if (!s) return;
    if (s.n < 3) { thin.push({ a, s }); return; }
    if (s.c <= s.n - 2) weak.push({ a, s });
    else if (s.c === s.n) strong.push({ a, s });
  });
  weak.sort((x, y) => x.s.c - y.s.c);

  store.get().placement = {
    level: recommend, score, total: qs.length, at: new Date().toISOString(),
    weak: weak.map(w => w.a.id), strong: strong.map(s => s.a.id),
    areas: areas.map(a => ({ id: a.id, c: (byArea[a.id] || {}).c || 0, n: (byArea[a.id] || {}).n || 0 }))
  };
  store.addXp(5);
  store.touchStreak();
  store.saveNow();
  updateChips();
  testRun = null;
  persistTestRun();

  const linkChip = (a) => (a.links || []).map(l => {
    const href = l.href ? l.href.replace('{level}', recommend) : `#/unit/${l.level}/${l.unit}/grammar`;
    const label = l.href ? L({ ar: l.title, en: l.titleEn || l.title }) : `${l.level.toUpperCase()} · ${l.title}`;
    return `<a class="btn btn-ghost btn-sm" dir="${l.href ? 'rtl' : 'ltr'}" href="${esc(href)}">${esc(label)}</a>`;
  }).join('');

  const weakHtml = weak.length ? weak.map(w => `<div class="card" style="margin-bottom:10px">
      <div class="kv"><b>${mixHtml(L({ ar: w.a.ar, en: w.a.en }))}</b><span class="num">${w.s.c} / ${w.s.n}</span></div>
      <div class="btn-row" style="margin-top:8px;flex-wrap:wrap">${linkChip(w.a)}</div>
    </div>`).join('') : `<p class="muted">${esc(isAr() ? 'مفيش نقطة ضعف واضحة في الاختبار ده.' : 'No clear weak area in this run.')}</p>`;

  const strongHtml = strong.length ? `<div class="card"><div class="tiny muted" style="margin-bottom:6px">${esc(isAr() ? 'قوي فيها' : 'Strong in')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${strong.slice(0, 6).map(s => `<span class="chip">${isoHtml(L({ ar: s.a.ar, en: s.a.en }))}</span>`).join('')}</div></div>` : '';

  const thinHtml = thin.length ? `<p class="tiny muted">${esc(isAr() ? 'نقط قليلة الأسئلة في النسخة دي، فمش بنحكم عليها: ' : 'Too few questions to judge: ')}${esc(thin.map(x => L({ ar: x.a.ar, en: x.a.en })).join('، '))}</p>` : '';

  view().innerHTML = `
    <div class="page-head"><div class="eyebrow">${esc(t('test.result'))}</div><h1>${esc(isAr() ? 'مستواك: ' : 'Your level: ')}${esc(recommend.toUpperCase())}</h1>
      <p>${bidiLines(L(blurb))}</p></div>
    <div class="hero">
      <div class="hero-top"><span class="chip accent">${esc(t('test.recommend'))}</span><span class="num tiny muted">${score} / ${qs.length}</span></div>
      <h2 style="font-size:30px">${esc(recommend.toUpperCase())}</h2>
      <p>${esc(isAr() ? 'ده المستوى اللي تبدأ منه، وكل نقطة تحت ليها وحدات جاهزة تمشي عليها.' : 'Start here; every point below links to the units that teach it.')}</p>
      <a class="btn btn-primary btn-block" href="#/level/${esc(recommend)}">${esc(t('test.startHere'))}</a>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="kv"><span>${esc(isAr() ? 'إجابات صح' : 'Correct answers')}</span><b class="num">${score} / ${qs.length}</b></div>
      <div class="kv"><span>${esc(isAr() ? 'عدد النقط اللي اتقاست' : 'Areas measured')}</span><b class="num">${areas.length}</b></div>
    </div>
    <h2 style="margin:16px 0 8px">${esc(isAr() ? 'نقاط تحتاج شغل' : 'What to work on')}</h2>
    ${weakHtml}
    ${strongHtml}
    ${thinHtml}
    <p class="tiny muted">${esc(isAr() ? 'كل نقطة هنا وراها 3 أسئلة على الأقل، ومفيش نقطة بنحكم عليها من سؤال واحد.' : 'Every area here rests on at least 3 questions; nothing is judged from a single one.')}</p>
    <div class="btn-row"><button class="btn btn-ghost btn-block" data-again="1">${esc(t('test.redo'))}</button></div>`;
  const a = $('[data-again]');
  if (a) a.addEventListener('click', () => { testRun = { i: 0, answers: [] }; persistTestRun(); renderTest(routeToken); });
}

/* how long until the next card is due, in words. Arabic plurals follow the usual
   rule: one, two, 3-10 plural, 11+ singular. */
function waitText(ms) {
  const secs = Math.max(1, Math.round(ms / 1000));
  if (isAr()) {
    if (secs < 60) return secs === 1 ? 'ثانية واحدة' : secs === 2 ? 'ثانيتين' : secs <= 10 ? `${secs} ثواني` : `${secs} ثانية`;
    const m = Math.round(secs / 60);
    if (m < 60) return m === 1 ? 'دقيقة' : m === 2 ? 'دقيقتين' : m <= 10 ? `${m} دقايق` : `${m} دقيقة`;
    const h = Math.round(m / 60);
    if (h < 24) return h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h <= 10 ? `${h} ساعات` : `${h} ساعة`;
    const d = Math.round(h / 24);
    return d === 1 ? 'يوم' : d === 2 ? 'يومين' : d <= 10 ? `${d} أيام` : `${d} يوم`;
  }
  if (secs < 60) return secs === 1 ? '1 second' : `${secs} seconds`;
  const m = Math.round(secs / 60);
  if (m < 60) return m === 1 ? '1 minute' : `${m} minutes`;
  const h = Math.round(m / 60);
  if (h < 24) return h === 1 ? '1 hour' : `${h} hours`;
  const d = Math.round(h / 24);
  return d === 1 ? '1 day' : `${d} days`;
}

/* The review header counts cards, so the noun follows the number: one, two,
   three to ten, eleven and up each take a different Arabic form. */
function countedCards(n) {
  if (!isAr()) return n === 1 ? `1 ${t('review.cardOne')}` : `${n} ${t('review.cards')}`;
  if (n === 1) return 'بطاقة واحدة';
  if (n === 2) return 'بطاقتين';
  if (n >= 3 && n <= 10) return `${n} بطاقات`;
  return `${n} بطاقة`;
}
function countedDue(n) {
  if (!isAr()) return n === 1 ? `1 ${t('review.dueOne')}` : `${n} ${t('review.due')}`;
  if (n === 1) return 'بطاقة واحدة مستحقة';
  if (n === 2) return 'بطاقتين مستحقتين';
  if (n >= 3 && n <= 10) return `${n} بطاقات مستحقة`;
  return `${n} بطاقة مستحقة`;
}

/* ============================== review ============================== */
async function renderReview(my) {
  const idx = await loadIndex();
  if (my !== routeToken) return;
  const due = store.dueCards().sort((a, b) => a.due - b.due);
  const counts = store.reviewCounts();

  if (!due.length) {
    /* right after a practice round the new cards are due in a minute, so say when
       instead of only saying that everything is scheduled */
    const next = store.nextDue();
    const when = next ? `<p class="small">${esc(t('review.dueIn'))}: <b>${esc(waitText(next - Date.now()))}</b></p>` : '';
    view().innerHTML = `
      <div class="page-head"><h1>${esc(t('review.title'))}</h1><p>${esc(countedCards(counts.total))}</p></div>
      <div class="empty"><div class="big" style="color:var(--accent)"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></div><h2>${esc(t('review.none'))}</h2><p class="small">${esc(t('review.noneBody'))}</p>${when}
      <a class="btn btn-primary" href="#/">${esc(t('nav.home'))}</a></div>`;
    return;
  }

  const card = due[0];
  view().innerHTML = `
    <div class="page-head"><h1>${esc(t('review.title'))}</h1><p>${esc(countedDue(due.length))} · ${esc(countedCards(counts.total))}</p></div>
    <div class="review-card" id="rc">
      <div class="review-hint">${card.type === 'vocab' ? esc(isAr() ? 'إيه معناها؟' : 'What does it mean?') : esc(isAr() ? 'الإجابة الصح؟' : 'The right answer?')}</div>
      <div class="review-front">${esc(card.front)}</div>
      <button class="btn btn-ghost" data-reveal="1">${esc(t('review.show'))}</button>
      <div class="review-back" id="rback" hidden>${esc(card.back)}${card.hint ? `<div class="tiny muted" style="margin-top:8px">${esc(card.hint)}</div>` : ''}</div>
    </div>
    <div class="grade-row" id="grades" hidden>
      <button class="btn btn-bad" data-grade="again">${esc(t('review.again'))}</button>
      <button class="btn btn-soft" data-grade="good">${esc(t('review.good'))}</button>
      <button class="btn btn-ok" data-grade="easy">${esc(t('review.easy'))}</button>
    </div>
    <p class="tiny muted center" style="margin-top:14px">${esc(t('review.left', { n: due.length }))}</p>`;

  const rev = $('[data-reveal]');
  rev.addEventListener('click', () => {
    $('#rback').hidden = false;
    $('#grades').hidden = false;
    rev.hidden = true;
    if (card.type === 'vocab') tts.speak(card.front);
  });
  $$('[data-grade]').forEach(b => b.addEventListener('click', () => {
    store.gradeCard(card.id, b.dataset.grade);
    updateChips();
    renderReview(routeToken);
  }));
}

/* ============================== settings ============================== */
async function renderSettings(my) {
  if (my !== routeToken) return;
  const s = store.get();
  const voices = tts.englishVoices();
  const voiceOpts = voices.length
    ? voices.map(v => `<option value="${esc(v.voiceURI)}" ${s.settings.voice === v.voiceURI ? 'selected' : ''}>${esc(v.name + ' · ' + v.lang)}</option>`).join('')
    : `<option>${esc(t('settings.noVoice'))}</option>`;

  view().innerHTML = `
    <div class="page-head"><h1>${esc(t('settings.title'))}</h1></div>
    <a class="card" href="#/listening" data-settings-listening="1" style="display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit;margin-bottom:12px">
      <span style="font-size:22px;line-height:1">🎧</span>
      <span style="flex:1;min-width:0">
        <span class="sr-title" style="display:block">${esc(isAr() ? 'اختبار الاستماع' : 'Listening test')}</span>
        <span class="sr-sub" style="display:block">${esc(isAr() ? 'تسمع جملة وتختار معناها الصح' : 'Hear a sentence and pick the right meaning')}</span>
      </span>
      <span class="muted" style="font-size:20px">‹</span>
    </a>
    <div class="card" data-install-card="1" style="margin-bottom:12px">
      <div class="setting-row" style="align-items:flex-start">
        <div class="sr-main">
          <div class="sr-title">${esc(isAr() ? 'أضف EngForge للشاشة الرئيسية' : 'Add EngForge to your home screen')}</div>
          <div class="sr-sub">${esc(isAr() ? 'يفتح كتطبيق لوحده من غير شريط المتصفح، وبيشتغل أوفلاين.' : 'Opens as its own app, without the browser bar, and works offline.')}</div>
        </div>
      </div>
      ${isStandalone()
        ? `<p class="small muted" data-install-done="1">${esc(isAr() ? '✓ التطبيق متثبت، وانت بتستخدمه دلوقتي كتطبيق.' : '✓ Installed — you are using it as an app now.')}</p>`
        : `<div class="btn-row"><button class="btn btn-primary btn-block" data-install="1">${esc(isAr() ? 'أضف للشاشة الرئيسية' : 'Add to home screen')}</button></div>
      <div id="installHelp" hidden></div>`}
    </div>

    <div class="card">
      <div class="setting-row">
        <div class="sr-main"><div class="sr-title">${esc(t('settings.lang'))}</div></div>
        <div class="seg"><button data-lang="ar" class="${isAr() ? 'on' : ''}">عربي</button><button data-lang="en" class="${!isAr() ? 'on' : ''}">EN</button></div>
      </div>
      <div class="setting-row">
        <div class="sr-main"><div class="sr-title">${esc(t('settings.translations'))}</div></div>
        <div class="seg"><button data-tr="1" class="${s.settings.translations ? 'on' : ''}">${isAr() ? 'شغال' : 'On'}</button><button data-tr="0" class="${!s.settings.translations ? 'on' : ''}">${isAr() ? 'مقفول' : 'Off'}</button></div>
      </div>
      <div class="setting-row">
        <div class="sr-main"><div class="sr-title">${esc(t('settings.voice'))}</div><div class="sr-sub">${esc(isAr() ? 'تسجيلات جاهزة بصوت الكورس. مفيش صوت آلي.' : 'Ready-made course recordings. No device voice.')}</div></div>
      </div>
      <div class="setting-row">
        <div class="sr-main"><div class="sr-title">${esc(t('settings.rate'))}</div><div class="sr-sub"><span id="rateVal">${(s.settings.rate || 0.9).toFixed(1)}</span>×</div></div>
        <input type="range" id="rateRange" min="0.6" max="1.3" step="0.1" value="${s.settings.rate || 0.9}">
      </div>
    </div>

    <div class="card" style="margin-top:12px">
      <h2 style="margin-bottom:10px;font-size:17px">${esc(t('settings.data'))}</h2>
      <div class="kv"><span>XP</span><b>${s.xp || 0}</b></div>
      <div class="kv"><span>${esc(isAr() ? 'بطاقات' : 'Cards')}</span><b>${Object.keys(s.srs).length}</b></div>
      <div class="btn-row">
        <button class="btn btn-ghost" data-export="1">⬇ ${esc(t('settings.export'))}</button>
        <button class="btn btn-ghost" data-import="1">⬆ ${esc(t('settings.import'))}</button>
      </div>
      <div class="btn-row"><button class="btn btn-bad btn-block" data-reset="1">${esc(t('settings.reset'))}</button></div>
      <input type="file" id="importFile" accept="application/json,.json" hidden>
    </div>

    <div class="card card-flat" style="margin-top:12px">
      <h2 style="margin-bottom:6px;font-size:17px">${esc(t('settings.about'))}</h2>
      <p class="small muted">${esc(t('settings.aboutBody'))}</p>
      <p class="tiny muted">${esc(t('settings.installed'))}</p>
      <p class="tiny muted">${esc(isAr() ? 'التسجيلات بصوت Kokoro (مفتوح المصدر)' : 'Recorded voices: Kokoro (open source)')}</p>
    </div>`;

  $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
    store.get().uiLang = b.dataset.lang;
    store.save();
    updateChips();
    applyLangChrome();
    renderSettings(routeToken);
    toast(t('toast.saved'));
  }));
  $$('[data-tr]').forEach(b => b.addEventListener('click', () => {
    store.get().settings.translations = b.dataset.tr === '1';
    store.save();
    renderSettings(routeToken);
  }));
  const vs = $('#voiceSel');
  if (vs) vs.addEventListener('change', () => { tts.setVoice(vs.value); toast(t('toast.saved')); });
  const rr = $('#rateRange');
  if (rr) rr.addEventListener('input', () => {
    tts.setRate(parseFloat(rr.value));
    $('#rateVal').textContent = parseFloat(rr.value).toFixed(1);
  });
  const tv = $('[data-testvoice]');
  if (tv) tv.addEventListener('click', () => tts.speak('Good morning. Where are you flying to today?'));
  const ex = $('[data-export]');
  if (ex) ex.addEventListener('click', () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'engforge-progress.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  });
  const im = $('[data-import]');
  const file = $('#importFile');
  if (im && file) {
    im.addEventListener('click', () => file.click());
    file.addEventListener('change', () => {
      const f = file.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try { store.importJSON(String(r.result)); updateChips(); renderSettings(routeToken); toast(t('toast.saved')); }
        catch (e) { toast(t('settings.importFail')); }
      };
      r.readAsText(f);
    });
  }
  const ib = $('[data-install]');
  if (ib) ib.addEventListener('click', installApp);
  const rs = $('[data-reset]');
  if (rs) rs.addEventListener('click', () => {
    modal(`<h3>${esc(t('settings.reset'))}</h3><p class="small muted">${esc(t('settings.resetConfirm'))}</p>
      <div class="btn-row"><button class="btn btn-bad" data-yes="1">${esc(t('settings.yes'))}</button>
      <button class="btn btn-ghost" data-no="1">${esc(t('settings.cancel'))}</button></div>`, {
      onMount: (m) => {
        m.querySelector('[data-yes]').addEventListener('click', () => { store.resetAll(); closeModal(); updateChips(); location.hash = '#/'; route(); });
        m.querySelector('[data-no]').addEventListener('click', closeModal);
      }
    });
  });
}

/* ============================== global wiring ============================== */
document.addEventListener('click', (e) => {
  const sp = e.target.closest('[data-speak]');
  if (sp) {
    e.preventDefault();
    sp.classList.add('on');
    tts.speak(sp.dataset.speak, { onEnd: () => sp.classList.remove('on') });
    return;
  }
  const link = e.target.closest('a[href^="#"]');
  if (link) { /* router handles via hashchange */ }
});

/* ============================== listening test ============================== */
const listen = { bank: null, levelId: null, phase: 'pick', items: [], i: 0, picks: [], el: null, seed: 1 };

function listenStop() {
  if (listen.el) { try { listen.el.pause(); listen.el.currentTime = 0; } catch (e) {} listen.el = null; }
}

function listenPlay(path) {
  if (!path) return;
  listenStop();
  try {
    listen.el = new Audio(path);
    const pr = listen.el.play();
    if (pr && pr.catch) pr.catch(() => {});
  } catch (e) {}
}

function listenShuffle(arr, seed) {
  let x = (seed >>> 0) || 1;
  const rnd = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}

function listenStart(bank, levelId) {
  const cur = bank.find(b => b.id === levelId) || bank[0];
  listen.levelId = cur.id;
  listen.seed = (Date.now() % 100000) + 1;
  listen.items = listenShuffle(cur.items, listen.seed).slice(0, 10);
  listen.i = 0;
  listen.picks = [];
  listen.phase = 'run';
}

async function renderListening(my) {
  const v = view();
  listenStop();
  if (!listen.bank) {
    v.innerHTML = `<div class="card"><p class="muted">${esc(isAr() ? 'بنجهز اختبار الاستماع…' : 'Preparing the listening test…')}</p></div>`;
    const bank = await listeningBank();
    if (my !== routeToken) return;
    listen.bank = bank;
  }
  const bank = listen.bank || [];
  if (!bank.length) {
    v.innerHTML = `<div class="empty"><div class="big">🎧</div><p>${esc(isAr() ? 'مفيش جُمل مسجّلة كفاية لسه.' : 'Not enough recordings yet.')}</p>
      <a class="btn btn-primary" href="#/">${esc(t('nav.home'))}</a></div>`;
    return;
  }
  if (!listen.levelId || !bank.some(b => b.id === listen.levelId)) listen.levelId = bank[0].id;

  if (listen.phase === 'pick') {
    const chips = bank.map(b => `<button class="chip ${b.id === listen.levelId ? 'accent' : ''}" data-lv="${esc(b.id)}" style="cursor:pointer">${esc(b.code === '0' ? 'Starter' : b.code)} · ${esc(b.items.length)}</button>`).join(' ');
    const cur = bank.find(b => b.id === listen.levelId) || bank[0];
    v.innerHTML = `
      <div class="card">
        <h1>${esc(isAr() ? 'اختبار الاستماع' : 'Listening test')}</h1>
        <p class="muted small">${esc(isAr()
          ? 'بتسمع جملة أو كلمة من التسجيلات اللي في الكورس، وبعدين تختار معناها. مفيش جملة بتتكرر، والأسئلة بتزيد لوحدها لما مستويات جديدة تتسجل.'
          : 'You hear a sentence or a word from the course recordings, then choose its meaning. No recording is used twice, and new levels appear on their own once they are recorded.')}</p>
        <div class="gram-title" style="margin:14px 0 8px"><span class="chip">${esc(isAr() ? 'المستوى' : 'Level')}</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">${chips}</div>
        <p class="tiny muted" style="margin:12px 0 0">${esc(isAr()
          ? ('فيه ' + cur.items.length + ' أسئلة في المستوى ده، وهتلعب ' + Math.min(10, cur.items.length) + ' منها.')
          : (cur.items.length + ' questions available here; you will play ' + Math.min(10, cur.items.length) + '.'))}</p>
        <button class="btn btn-primary btn-block" data-start style="margin-top:14px">${esc(isAr() ? 'ابدأ الاختبار' : 'Start')}</button>
      </div>`;
    $$('[data-lv]').forEach(b => b.addEventListener('click', () => { listen.levelId = b.dataset.lv; renderListening(routeToken); }));
    const st = $('[data-start]');
    if (st) st.addEventListener('click', () => { listenStart(bank, listen.levelId); renderListening(routeToken); });
    return;
  }

  if (listen.phase === 'done') {
    const okN = listen.picks.filter(p => p && p.ok).length;
    const tot = listen.items.length;
    const pct = tot ? Math.round((okN / tot) * 100) : 0;
    v.innerHTML = `
      <div class="card">
        <div class="gram-title" style="margin-bottom:6px"><span class="chip accent">${esc(isAr() ? 'النتيجة' : 'Result')}</span>
          <span class="chip ${pct >= 70 ? 'ok' : ''} num">${okN} / ${tot}</span></div>
        <h2>${esc(pct >= 70 ? (isAr() ? 'سمعك كويس' : 'Good ear') : (isAr() ? 'محتاج تسمع أكتر' : 'Keep listening'))}</h2>
        <p class="muted small">${esc(isAr() ? ('جبت ' + pct + '٪ في ' + L(((bank.find(b => b.id === listen.levelId) || {}).title) || { ar: 'المستوى ده', en: 'this level' }) + '.') : (pct + '% at ' + L(((bank.find(b => b.id === listen.levelId) || {}).title) || { ar: '', en: 'this level' }) + '.'))}</p>
        <button class="btn btn-primary btn-block" data-again style="margin-top:10px">${esc(isAr() ? 'جرّب تاني' : 'Try again')}</button>
        <button class="btn btn-block" data-pick style="margin-top:8px">${esc(isAr() ? 'غيّر المستوى' : 'Change level')}</button>
      </div>`;
    const ag = $('[data-again]');
    if (ag) ag.addEventListener('click', () => { listenStart(bank, listen.levelId); renderListening(routeToken); });
    const pk = $('[data-pick]');
    if (pk) pk.addEventListener('click', () => { listen.phase = 'pick'; renderListening(routeToken); });
    return;
  }

  /* running: one question at a time */
  const q = listen.items[listen.i];
  const picked = listen.picks[listen.i];
  const opts = q.opts.map((o, oi) => {
    let cls = 'opt';
    if (picked) { cls += ' locked'; if (oi === q.a) cls += ' correct'; else if (oi === picked.pick) cls += ' wrong'; }
    return `<button class="${cls}" data-o="${oi}" ${picked ? 'disabled' : ''} dir="${q.optsEn ? 'ltr' : 'auto'}">
      <span class="key">${'ABCD'[oi]}</span><span class="otxt">${esc(o)}</span></button>`;
  }).join('');
  v.innerHTML = `
    <div class="card card-flat" style="margin-bottom:12px">
      <div class="gram-title" style="margin-bottom:4px"><span class="chip accent">${esc(isAr() ? 'استماع' : 'Listening')}</span>
        <span class="chip num">${listen.i + 1} / ${listen.items.length}</span></div>
      <p class="tiny muted" style="margin:0">${bidiLines(L(q.q))}</p>
    </div>
    <div class="qcard">
      <button class="btn btn-primary btn-block" data-play>🔊 ${esc(isAr() ? 'اسمع' : 'Play')}</button>
      <div class="opts" style="margin-top:12px">${opts}</div>
      <div id="lexp">${picked ? `<div class="explain ${picked.ok ? 'ok' : 'bad'}" dir="auto"><span class="tag">${picked.ok ? '✓ ' + esc(t('practice.correct')) : '✕ ' + esc(t('practice.wrong')) + ' — ' + esc(q.opts[q.a])}</span>${bidiLines(L(q.exp))}</div>` : ''}</div>
      <div id="lnext">${picked ? `<button class="btn btn-primary btn-block" data-next style="margin-top:12px">${esc(listen.i >= listen.items.length - 1 ? (isAr() ? 'النتيجة' : 'See score') : (isAr() ? 'السؤال اللي بعده' : 'Next question'))}</button>` : ''}</div>
    </div>`;
  listenPlay(q.path);
  const pb = $('[data-play]');
  if (pb) pb.addEventListener('click', () => listenPlay(q.path));
  $$('[data-o]').forEach(b => b.addEventListener('click', () => {
    if (listen.picks[listen.i]) return;
    const oi = +b.dataset.o;
    const ok = oi === q.a;
    listen.picks[listen.i] = { pick: oi, ok };
    store.addXp(ok ? 2 : 1);
    store.touchStreak();
    store.save();
    renderListening(routeToken);
  }));
  const nx = $('[data-next]');
  if (nx) nx.addEventListener('click', () => {
    if (listen.i >= listen.items.length - 1) listen.phase = 'done';
    else listen.i += 1;
    renderListening(routeToken);
  });
}


/* ============================== accents: British vs American ============================== */
let accentsCache = null;
const accState = { levelId: null, picks: {} };

async function loadAccents() {
  if (accentsCache) return accentsCache;
  await tts.ensureIndex();
  const r = await fetch('content/accents.json', { cache: 'no-cache' });
  accentsCache = r.ok ? await r.json() : { levels: {} };
  return accentsCache;
}

function ipaBox(label, ipa, cls) {
  return `<div class="ipa ${cls}" dir="ltr"><span class="ipa-lbl">${esc(label)}</span><span class="ipa-txt">${esc(ipa)}</span></div>`;
}

function accSpeakBtn(text) {
  if (!tts.hasRecording(text)) return '';
  return `<button class="spk" data-say="${esc(text)}" title="${esc(isAr() ? 'اسمع التسجيل (صوت الكورس الأمريكي)' : 'Play the recording (American course voice)')}" aria-label="${esc(t('aria.play'))}">🔊</button>`;
}

async function renderAccent(my, levelId) {
  const v = view();
  const data = await loadAccents();
  if (my !== routeToken) return;
  const lv = await loadLevel(levelId).catch(() => null);
  if (my !== routeToken) return;
  if (tts.audioReadyPromise) await tts.audioReadyPromise;
  if (my !== routeToken) return;
  const m = (data.levels || {})[levelId];
  if (!m) { v.innerHTML = `<div class="empty"><div class="big">🎧</div><p>${esc(isAr() ? 'مفيش محتوى لكنة للمستوى ده.' : 'No accent module for this level.')}</p><a class="btn btn-primary" href="#/">${esc(t('nav.home'))}</a></div>`; return; }
  if (accState.levelId !== levelId) { accState.levelId = levelId; accState.picks = {}; }

  const sounds = (m.sounds || []).map((s, i) => {
    const ex = (s.examples || []).map(e => `<tr>
        <td class="acc-w">${esc(e.w)}${accSpeakBtn(e.w)}</td>
        <td class="ipa-txt" dir="ltr">${esc(e.br)}</td>
        <td class="ipa-txt" dir="ltr">${esc(e.am)}</td></tr>`).join('');
    const hasEx = (s.examples || []).length && String((s.examples[0] || {}).br || '').startsWith('/');
    return `<div class="card" style="margin-bottom:12px">
      <div class="gram-title" style="margin-bottom:8px"><span class="chip accent">${i + 1}</span><h2 style="margin:0;font-size:17px">${mixHtml(L(s.title))}</h2></div>
      ${ipaBox('BrE', s.br.ipa, 'br')}${ipaBox('AmE', s.am.ipa, 'am')}
      ${hasEx ? `<table class="acc-tbl"><thead><tr><th></th><th>${esc(isAr() ? 'بريطاني' : 'British')}</th><th>${esc(isAr() ? 'أمريكي' : 'American')}</th></tr></thead><tbody>${ex}</tbody></table>` : ''}
      <p class="small" style="margin:10px 0 0">${bidiLines(L(s.note))}</p>
      ${s.tip && L(s.tip) ? `<p class="tiny muted" style="margin:6px 0 0">${bidiLines(L(s.tip))}</p>` : ''}
    </div>`;
  }).join('');

  const vocab = (m.vocab || []).length ? `<div class="card" style="margin-bottom:12px">
      <h2 style="margin:0 0 8px;font-size:17px">${esc(isAr() ? 'كلمات مختلفة لنفس الحاجة' : 'Different words, same thing')}</h3>
      <table class="acc-tbl"><thead><tr><th>${esc(isAr() ? 'بريطاني' : 'British')}</th><th>${esc(isAr() ? 'أمريكي' : 'American')}</th><th>${esc(isAr() ? 'بالعربي' : 'Arabic')}</th></tr></thead>
      <tbody>${(m.vocab || []).map(r => `<tr><td dir="ltr">${esc(r.br)}${accSpeakBtn(r.br)}</td><td dir="ltr">${esc(r.am)}</td><td dir="rtl">${esc(r.ar)}</td></tr>`).join('')}</tbody></table></div>` : '';

  const spelling = (m.spelling || []).length ? `<div class="card" style="margin-bottom:12px">
      <h2 style="margin:0 0 8px;font-size:17px">${esc(isAr() ? 'الإملاء' : 'Spelling')}</h3>
      ${(m.spelling || []).map(r => `<div class="sp-row"><div class="sp-pair" dir="ltr"><b>${esc(r.br)}</b><span class="muted"> → </span><b>${esc(r.am)}</b></div><div class="tiny muted">${bidiLines(L(r.rule))}</div></div>`).join('')}</div>` : '';

  const usage = (m.usage || []).length ? `<div class="card" style="margin-bottom:12px">
      <h2 style="margin:0 0 8px;font-size:17px">${esc(isAr() ? 'استخدام وذوق لغوي' : 'Usage and register')}</h3>
      <table class="acc-tbl"><thead><tr><th>${esc(isAr() ? 'بريطاني' : 'British')}</th><th>${esc(isAr() ? 'أمريكي' : 'American')}</th><th>${esc(isAr() ? 'المعنى' : 'Meaning')}</th></tr></thead>
      <tbody>${(m.usage || []).map(r => `<tr><td dir="ltr">${esc(r.br)}</td><td dir="ltr">${esc(r.am)}</td><td dir="rtl">${esc(r.ar)}</td></tr>`).join('')}</tbody></table>
      ${(m.usage || []).filter(r => L(r.note)).map(r => `<p class="tiny muted" style="margin:6px 0 0">${bidiLines(L(r.note))}</p>`).join('')}</div>` : '';

  const listen = (m.listen || []).length ? `<div class="card" style="margin-bottom:12px">
      <h2 style="margin:0 0 8px;font-size:17px">${esc(isAr() ? 'أمثلة للسمع' : 'Listening examples')}</h3>
      ${(m.listen || []).map(r => `<div class="li-row">
        <div class="li-en" dir="ltr">${esc(r.en)} ${accSpeakBtn(r.en)}</div>
        <div class="ipa br" dir="ltr"><span class="ipa-lbl">BrE</span><span class="ipa-txt">${esc(r.brIpa)}</span></div>
        <div class="ipa am" dir="ltr"><span class="ipa-lbl">AmE</span><span class="ipa-txt">${esc(r.amIpa)}</span></div>
        <div class="tiny muted">${bidiLines(L(r.note))}</div>
        ${tts.hasRecording(r.en)
          ? `<div class="chip" style="margin-top:6px">${esc(isAr() ? 'التسجيل بصوت الكورس الأمريكي — النسخة البريطانية مكتوبة فقط' : 'Recording is the American course voice — British audio is text only')}</div>`
          : `<div class="chip" style="margin-top:6px">${esc(isAr() ? 'التسجيل لسه مش متاح — النطق مكتوب فقط' : 'Recording not available yet — text only')}</div>`}
      </div>`).join('')}</div>` : '';

  const drills = (m.drills || []).map((q, qi) => {
    const pick = accState.picks[qi];
    const opts = q.opts.map((o, oi) => {
      let cls = 'opt';
      if (pick) { cls += ' locked'; if (oi === q.a) cls += ' correct'; else if (oi === pick.pick) cls += ' wrong'; }
      const latin = /^[A-Za-z0-9 \/\u0250-\u02FFˈˌː().,]+$/.test(o);
      return `<button class="${cls}" data-aq="${qi}" data-ao="${oi}" ${pick ? 'disabled' : ''} dir="${latin ? 'ltr' : 'auto'}"><span class="key">${'ABCD'[oi]}</span><span class="otxt">${esc(o)}</span></button>`;
    }).join('');
    const ex = pick ? `<div class="explain ${pick.ok ? 'ok' : 'bad'}" dir="auto"><span class="tag">${pick.ok ? '✓ ' + esc(t('practice.correct')) : '✕ ' + esc(t('practice.wrong')) + ' — ' + esc(q.opts[q.a])}</span>${esc(L(q.exp))}</div>` : '';
    return `<div class="qcard"><div class="qmeta"><span class="qnum num">${qi + 1} / ${(m.drills || []).length}</span></div>
      <div class="qtext">${esc(L(q.q))}</div><div class="opts">${opts}</div>${ex}</div>`;
  }).join('');

  v.innerHTML = `
    <a class="small muted" href="#/level/${esc(levelId)}">← ${esc(L((lv && lv.title) || { ar: levelId, en: levelId }))}</a>
    <div class="page-head" style="margin-top:10px">
      <div class="chip-row" style="margin-bottom:8px"><span class="chip accent">${esc((lv && lv.code) || levelId)}</span><span class="chip">${esc(isAr() ? 'بريطاني × أمريكي' : 'British × American')}</span></div>
      <h1>${mixHtml(L(m.title))}</h1>
      <p>${bidiLines(L(m.intro))}</p>
    </div>
    ${sounds}
    ${vocab}
    ${spelling}
    ${usage}
    ${listen}
    <div class="card card-flat" style="margin-bottom:12px">
      <div class="gram-title" style="margin-bottom:4px"><span class="chip accent">${esc(isAr() ? 'تمارين' : 'Drills')}</span><span class="chip num" id="accCount">${Object.keys(accState.picks).length} / ${(m.drills || []).length}</span></div>
      <p class="tiny muted" style="margin:0">${esc(isAr() ? 'اختار الإجابة الصح. الغلط بيشرح لك الفرق.' : 'Choose the right answer. A wrong pick explains the difference.')}</p>
    </div>
    <div class="qwrap">${drills}</div>`;

  $$('[data-say]').forEach(b => b.addEventListener('click', () => { tts.speak(b.dataset.say); }));
  $$('[data-aq]').forEach(b => b.addEventListener('click', () => {
    const qi = +b.dataset.aq, oi = +b.dataset.ao;
    if (accState.picks[qi]) return;
    const q = m.drills[qi];
    accState.picks[qi] = { pick: oi, ok: oi === q.a };
    store.addXp(oi === q.a ? 2 : 1);
    store.touchStreak();
    store.save();
    renderAccent(routeToken, levelId);
  }));
}

window.addEventListener('hashchange', route);

store.subscribe(updateChips);
store.setSaveErrorHandler(() => saveBar(isAr()
  ? 'مش قادر أحفظ تقدمك على الجهاز ده: المساحة مليانة أو التخزين مقفول.'
  : 'Could not save your progress on this device: storage is full or blocked.'));
store.setExternalChangeHandler(() => updateChips());

function applyLangChrome() {
  const ar = isAr();
  document.title = ar
    ? 'EngForge — كورس إنجليزي كامل من الصفر إلى C2 بالعربي | English Course'
    : 'EngForge — a free English course from zero to C2, explained in Arabic';
  const vh = document.querySelector('.vh');
  if (vh) vh.textContent = ar
    ? 'EngForge — كورس إنجليزي من الصفر إلى C2 بالعربي'
    : 'EngForge — a free English course from zero to C2, explained in Arabic';
}


/* Screen readers read the letter key first, so an option announced itself as
   "A is" instead of "is". The letter stays visible and leaves the accessibility
   tree; the button's name becomes the answer text alone. */
function labelOptions(root) {
  (root || document).querySelectorAll('button').forEach((b) => {
    const key = b.querySelector('.key, .k');
    if (!key || b.getAttribute('aria-label')) return;
    const full = (b.textContent || '').trim();
    const letter = (key.textContent || '').trim();
    const text = full.indexOf(letter) === 0 ? full.slice(letter.length).trim() : full;
    if (!text) return;
    key.setAttribute('aria-hidden', 'true');
    b.setAttribute('aria-label', text);
  });
}

function boot() {
  updateChips();
  applyLangChrome();
  if (store.wasUnreadable && store.wasUnreadable()) toast(isAr()
    ? 'تقدمك المحفوظ مقروء غلط، فبدأنا من الأول. النص القديم محفوظ في المتصفح.'
    : 'Your saved progress could not be read, so the course started fresh. The old text is kept in this browser.');
  const optObserver = new MutationObserver(() => labelOptions(view()));
  optObserver.observe(view(), { childList: true, subtree: true });
  if (!location.hash) location.hash = '#/';
  route();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => {});
    });
  }
}

boot();
