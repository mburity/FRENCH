# 🇫🇷 Parcours — my French platform

A personal platform to **study, learn and practise French from A1 (beginner) to C1 (advanced)**.
Runs locally, no internet account needed, and **saves all your progress** to `data/progress.json`.

## ▶ How to start

**From VS Code (recommended)**
1. Open this folder in VS Code (double-click `FRENCH.code-workspace`, or *File › Open Folder…*).
2. Press **F5** (or *Run › Start Debugging*) → choose **🇫🇷 Start Parcours (French)**.
3. Your browser opens at **http://localhost:4321**.

**Without VS Code:** double-click **`Start French.bat`**, or run `npm start` in a terminal.

> Use **Microsoft Edge** or **Google Chrome**: they support the French voice (listening) *and* microphone speech recognition (speaking).
> No French voice? Windows Settings › Time & language › Speech › *Add voices* › Français.

## 📚 What's inside

| Section | What it does |
|---|---|
| **Today** | Personalized daily plan: next class, due flashcards, homework, your weakest skill, weak grammar topics, vocabulary matched to your interests, phrase of the day for your goals, streak & 7-day chart. |
| **Classes** | 24 classes A1 → C1. Each one: lesson with audio examples → vocabulary → in-class practice → homework. |
| **Homework** | Assigned when you finish a class: exercises + a writing task with self-check list and model answer. |
| **Cards** | Spaced-repetition flashcards (SM-2). Class vocabulary, themes, phrases and **your own mistakes** become cards automatically. Create your own too. |
| **Vocabulaire** | 17 thematic word lists (family, home, architecture & urbanism, false friends, C1 formal words…) with 3 quizzes: recognise, produce, listen. |
| **Writing** | Guided tasks for each level + a daily journal. Live analysis (word count, tenses, connectors, common-mistake hints). Portfolio of everything you've written. “Copy for AI correction” prepares your text to paste into Claude. |
| **Listening** | Dialogues and texts read by a French voice (2 voices, adjustable speed, transcript), comprehension questions and dictation. |
| **Speaking** | Pronunciation drills (u/ou, nasals, R, liaisons, tongue twisters), read-aloud, and open conversation questions answered with your microphone. |
| **Grammar drills** | Conjugation trainer (6 tenses, 34 verbs) with a verb lookup table, plus review of your recent mistakes. |
| **Profile** | Edit goals/interests/level, retake the placement test, voice & accent settings, export/import/reset progress. |

## 💾 Your progress

- Saved automatically to **`data/progress.json`** (every action).
- One backup per day kept in **`data/backups/`** (last 14 days).
- Also mirrored in the browser, so nothing is lost if the server isn't running.
- Move to another computer: copy the whole `FRENCH` folder (or use *Profile › Export*).

## ✏️ Add your own content (in VS Code)

All content is plain JavaScript in `app/content/` — edit and refresh the browser.

- **New class** → add an object to `a1.js` … `c1.js`:
  ```js
  {
    id: 'b1-6', level: 'B1', title: 'My new class', fr: 'Titre en français', minutes: 25, tags: ['my-topic'],
    body: `<p>Explanation…</p><div class="ex">Phrase en français.<em>Translation</em></div>`,
    vocab: [['le mot', 'the word'], ...],
    practice: [ /* exercises */ ],
    homework: { exercises: [ /* exercises */ ], writing: { prompt, min, checklist: [...], model } },
  }
  ```
- **Exercise types**
  - `{ t: 'mcq', q: 'Question', o: ['a', 'b', 'c'], a: 1, e: 'explanation' }`
  - `{ t: 'fill', q: 'Je ___ étudiant.', a: ['suis'] }` (several accepted answers allowed)
  - `{ t: 'tr', q: 'English sentence', a: ['French answer'] }`
  - `{ t: 'order', a: 'Sentence to rebuild', en: 'translation' }`
  - `{ t: 'listen', a: 'Sentence for dictation' }`
  - `{ t: 'speak', a: 'Sentence to say', en: 'translation' }`
- **New vocabulary theme** → `app/content/vocabulary.js`
- **Listening / speaking / writing material** → `app/content/skills.js`
- **Placement test & phrases of the day** → `app/content/extras.js`

## 🗂 Structure

```
FRENCH/
├─ Start French.bat          double-click launcher
├─ FRENCH.code-workspace     open in VS Code
├─ server.js                 tiny local server (no dependencies) + progress saving
├─ data/progress.json        ← your progress
├─ app/
│  ├─ index.html, styles.css
│  ├─ js/        app.js (pages), store.js (saving), srs.js (flashcards),
│  │             exercises.js (exercises, voice, microphone), conjugate.js
│  └─ content/   a1–c1.js (classes), vocabulary.js, skills.js, extras.js
└─ notes/                    your own notes in Markdown
```

Bon courage ! 💪
