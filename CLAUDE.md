# Parcours — personal French learning platform

Personal platform for the owner to learn French A1 → C1: classes, homework, flashcards (SRS), Vocabulaire, Writing, Listening, Speaking, grammar drills. Personalized via onboarding (goals, interests, level, daily goal). Plain HTML/CSS/JS, no build step, no npm dependencies.

## Run
- `node server.js` → http://localhost:4321 (serves `app/` and saves progress). F5 in VS Code does the same.
- "Go Live" (Live Server) serves `app/` on :5500; the app then saves through `http://localhost:4321/api/progress`, so `node server.js` must also be running (otherwise it falls back to browser localStorage).

## Layout
- `server.js` — static server + `GET/PUT /api/progress` → `data/progress.json`, daily backups in `data/backups/` (14 kept), CORS for localhost.
- `app/js/store.js` — state shape, save/load (server + localStorage mirror, newest `savedAt` wins), XP/streak, topic accuracy, mistakes.
- `app/js/srs.js` — SM-2 flashcards. `app/js/exercises.js` — exercise runner (mcq, fill, tr, order, listen, speak), TTS, speech recognition (Edge/Chrome), accent bar, answer normalization.
- `app/js/conjugate.js` — conjugator (6 tenses). `app/js/app.js` — hash router and every page.
- `app/content/` — a1–c1.js (24 classes: body, vocab, practice, homework{exercises, writing}), vocabulary.js (themes), skills.js (listening/pronunciation/conversation/writing tasks), extras.js (placement test, goals, phrases).

## Programme & sync
- `app/content/syllabus.js` is the one-year plan: 48 weeks × 4 classes (192). Classes whose id isn't in COURSE show as "soon". New classes: use the syllabus id (e.g. `w05-2`) in the level file, same object shape as existing ones.
- Cloud sync: `app/js/config.js` (Supabase URL + anon key), `app/js/sync.js`, merge logic in `store.js` (`merge()` — item-by-item, never lose progress). Setup steps in `ONLINE-SETUP.md`, SQL in `supabase/setup.sql`. Hosting: GitHub Pages via `.github/workflows/pages.yml` (publishes `app/`).
- Desktop app: `Parcours.vbs` + shortcut; server runs with `--auto-stop`. Icons from `app/icons/logo.svg` via `node tools/make-icons.js`.

## Design
Bauhaus / bold modern: flat primaries (bleu #1f3fbf, rouge #e4312b, jaune #f6c21c) on paper #f2ede2, ink #111 outlines (2.5px), hard offset shadows, square corners, geometric shapes. Fonts: Archivo Black (headings, uppercase), Space Grotesk (UI), Fraunces (French text, `.fr`). No emoji icons, no soft gradients.

## Conventions
- Content is data: add classes/themes/items by appending objects in `app/content/`; the README documents the exercise formats.
- Never delete or overwrite `data/progress.json` — it is the learner's real progress.
- Regexes over French text must be Unicode-aware: JS `\b` ignores accented letters (see `U()` in app.js).
- Check with `node --check` on edited JS files, then click through in a browser.
