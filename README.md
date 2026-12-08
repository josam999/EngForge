# EngForge

مدرّس إنجليزي كامل في المتصفح: من الصفر المطلق حتى C2، عربي أولاً ثم إنجليزي.

A complete English course that runs entirely in your browser. No server, no accounts, no API keys. Your progress stays on your device.

**Live:** https://josam999.github.io/EngForge/

## What it does

- **Seven levels:** Starter (absolute zero) and A1 → C2.
- **70 units, ten per level.** Each unit is built on one real-life situation: introductions, ordering food, job interviews, phone calls, airport problems, meetings, negotiation, small talk at a conference.
- **416 multiple-choice questions**, each with a plain-Arabic explanation of why the answer is right.
- **594 vocabulary items** with Arabic meaning and an example sentence.
- **70 writing tasks** with a model answer to compare against.
- **A placement test** (39 questions across 13 areas) that scores you per level and tells you where to start.
- **Recorded audio, not the phone's text-to-speech.** The words and sentences ship as audio files inside the app, so they sound the same on every device, work offline, and need no voice installed and no API key.
- **Accent notes at every level — British against American:** the sounds that differ, the words that differ (flat/apartment), the spelling that differs. The recordings use the American voice, with the British pronunciation written under each example.
- **A listening test:** you hear a recorded sentence and pick what it means.
- **Grammar in a deliberate order:** present simple and past simple at A1, continuous tenses and comparatives at A2, present perfect, conditionals and the passive at B1, perfect continuous, reported speech and relative clauses at B2, inversion, advanced modals and nominalisation at C1, and tense nuance, ellipsis and register at C2.
- **Arabic explanations taper off:** full Arabic at Starter/A1/A2, mixed at B1, English-only from C1.

## How it works

- A unit is a five-step path: the situation → vocabulary → grammar → practice → writing.
- Wrong answers explain themselves immediately, in Arabic, without a page reload.
- Everything you answer feeds a simple spaced-repetition review queue: **again / good / easy**.
- XP and a daily streak track how much you have actually done.
- The interface flips between Arabic (RTL) and English (LTR), and you can hide the translations if you want to test yourself.
- Export and import your progress as a JSON file, or reset it.
- Installable as a PWA and it works offline: a service worker caches the shell and every level file.

## Limits worth knowing

- The course is a strong foundation, not a full CEFR syllabus. Each level is 10 units, not 20.
- Writing feedback compares your answer to a model answer; it does not grade grammar automatically.
- There is no speaking practice yet.
- Progress lives in `localStorage`, so clearing site data clears your progress. Use export if it matters.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

A server is needed because the app fetches its level files and registers a service worker.

## Keywords

English course from zero to C2 · learn English for Arabic speakers · CEFR levels A1 A2 B1 B2 C1 C2 · English grammar in a deliberate order · English vocabulary with Arabic meaning · placement test · spaced repetition review · offline English course · free English course in the browser · كورس انجليزي من الصفر

## More projects by the same developer

Everything here is free, runs in the browser or on your own machine, and is built by [josam999](https://github.com/josam999).

| Project | What it does | Try it |
| --- | --- | --- |
| **FrameForge** | Type a script, get a finished short video. One Go binary, runs on a phone in Termux. | [repo](https://github.com/josam999/frameforge) |
| **CVForge** | Free ATS-friendly CV builder: 24 templates, ATS score, job-ad keyword match, Word and PDF. | [live](https://josam999.github.io/cvforge/) |
| **FileForge** | Converts files inside the browser: PDF, Word, Excel, images, OCR, PDF tools. Nothing is uploaded. | [live](https://josam999.github.io/fileforge/) |
| **EngForge** | English course from zero to C2 for Arabic speakers, with recorded audio and accent notes. Offline in the browser. | [live](https://josam999.github.io/EngForge/) |
| **FrenForge** | French course from zero to C2 for Arabic speakers, with recorded audio. | [live](https://josam999.github.io/FrenForge/) |
| **DownloadForge** | Paste a video link, get the file in any quality or audio only, with the real size of every option. | [live](https://josam999.github.io/DownloadForge/) |

## License

MIT. See [LICENSE](LICENSE).
