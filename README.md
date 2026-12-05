# EngForge

مدرّس إنجليزي كامل في المتصفح: من الصفر المطلق حتى C2، عربي أولاً ثم إنجليزي.

A complete English course that runs entirely in your browser. No server, no accounts, no API keys. Your progress stays on your device.

**Live:** https://josam999.github.io/EngForge/

## What it does

- **Seven levels:** Starter (absolute zero) and A1 → C2.
- **36 units.** Each unit is built on one real-life situation: introductions, ordering food, job interviews, phone calls, airport problems, meetings, negotiation, small talk at a conference.
- **212 multiple-choice questions**, each with a plain-Arabic explanation of why the answer is right.
- **288 vocabulary items** with Arabic meaning and an example sentence.
- **72 writing tasks** with a model answer to compare against.
- **A placement test** (24 questions) that scores you per level and tells you where to start.
- **Grammar in a deliberate order:** present simple and past simple at A1, continuous tenses and comparatives at A2, present perfect, conditionals and the passive at B1, perfect continuous, reported speech and relative clauses at B2, inversion, advanced modals and nominalisation at C1, and tense nuance, ellipsis and register at C2.
- **Arabic explanations taper off:** full Arabic at Starter/A1/A2, mixed at B1, English-only from C1.

## How it works

- A unit is a five-step path: the situation → vocabulary → grammar → practice → writing.
- Wrong answers explain themselves immediately, in Arabic, without a page reload.
- Everything you answer feeds a simple spaced-repetition review queue: **again / good / easy**.
- XP and a daily streak track how much you have actually done.
- Speech uses the browser's own voices (`speechSynthesis`) to read words and sentences aloud.
- The interface flips between Arabic (RTL) and English (LTR), and you can hide the translations if you want to test yourself.
- Export and import your progress as a JSON file, or reset it.
- Installable as a PWA and it works offline: a service worker caches the shell and every level file.

## Limits worth knowing

- The course is a strong foundation, not a full CEFR syllabus. Each level is 4–6 units, not 20.
- Speech quality depends on the voices installed on your device.
- Writing feedback compares your answer to a model answer; it does not grade grammar automatically.
- There is no speaking practice and no listening comprehension test yet.
- Progress lives in `localStorage`, so clearing site data clears your progress. Use export if it matters.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

A server is needed because the app fetches its level files and registers a service worker.

## License

MIT. See [LICENSE](LICENSE).
