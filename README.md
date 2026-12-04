# Cone & Confetti — Managerial Accounting Practice

A timed, exam-style practice site built around the instructor's practice exam
(**The Cone & Confetti Co.** — 10 multiple-choice + 5 problems, 100 points).
`index.html` is the exam app; the older flashcard tool lives at `flashcards.html`.

## What it does

- **Three lengths** — Full (2 hr 30 min), Half (1 hr 15 min), Quarter (~37 min). Shorter
  modes use fewer questions and proportionally less time, so you can practice when you
  don't have 2.5 hours.
- **Two parts with a break** — Part I (multiple choice), a short break, then Part II
  (problems) — mirroring the real exam.
- **Timer** with a reminder every 30 minutes (a 5-second popup that doesn't block the
  question) and a 10-second sound before each section ends (`endtimer.mp3`).
- **Keyboard calculator** (🧮, bottom-right) — type expressions, numpad friendly.
- **Mini-spreadsheet** for the problems — supports `=SUM(B2:B5)`, `A7*$B$8`, ranges, and
  arithmetic, with Enter/↑/↓ navigation.
- **Self-graded problems** — compare your work to the worked solution and award yourself
  full / partial / no credit (multiple choice is graded automatically).
- **Leaderboard** — arcade-style: enter up to 5 initials; a separate board per exam length.
- **Pidge the pigeon** greets you on the home page and walks you through the **review**
  (a green/red grid of every question; click any to see your answer vs. the solution),
  pointing out what to work on.

## Files

```
index.html            the exam app
exam.css              styles
examdata.js           exam content: MC, answer key, problems, worked solutions, exam modes
examapp.js            engine: screens, timer, audio, scoring, review
calculator.js         keyboard calculator
spreadsheet.js        mini-spreadsheet + formula engine
mascot.js             Pidge (the pigeon SVG + speech)
leaderboard.js        leaderboard store (local or shared)
config.js             leaderboard configuration  ← edit to turn on the shared board
setup-leaderboard.html one-click helper to create the shared store
endtimer.mp3          the end-of-section sound
flashcards.html + questions*.js + app.js + styles.css   the earlier flashcard tool
```

## Leaderboard: local vs. shared

Out of the box the leaderboard is **per-device** (saved in each browser — works instantly,
no setup). To make it **shared** so classmates see one combined board:

1. Open **`setup-leaderboard.html`** in your browser and click *Create shared leaderboard*.
2. Copy the ID it shows you.
3. In **`config.js`**, set `mode: "jsonblob"` and paste the ID into `jsonblobId`.
4. Commit & push. The board is now shared for everyone.

(The shared store is a free, keyless JSON blob. If you'd rather use something more durable,
the same `config.js` / `leaderboard.js` can point at any JSON endpoint — e.g. a free
Supabase table.)

## Hosting

It's a static site — deploy with GitHub Pages (Settings → Pages → `main` / root). Everything
runs client-side.

## Adding / editing exam content

All questions, answers, and solutions are in **`examdata.js`**. Each exam length (which
questions, how many minutes per part) is defined under `modes` at the bottom of that file.
