# Cone & Confetti — Managerial Accounting Practice

A timed, exam-style practice site built around the instructor's practice-exam bank
(**The Cone & Confetti Co.** — 15 multiple-choice + 7 problems).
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
- **Brain rot** (🧠 "Brain rot" in the exam bar) — an optional looping endless-runner
  (Pidgey dodging ice-cream cones) in a panel to the right of each question, for anyone who
  focuses better with something moving on screen. Toggle it on/off; the choice is remembered.
- **Pidgey the pigeon** greets you on the home page and walks you through the **review**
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
mascot.js             Pidgey (the pigeon SVG + speech)
brainrot.js           the "Focus run" endless-runner animation
endtimer.mp3          the end-of-section sound
flashcards.html + questions*.js + app.js + styles.css   the earlier flashcard tool
```

## Hosting

It's a static site — deploy with GitHub Pages (Settings → Pages → `main` / root). Everything
runs client-side.

## Adding / editing exam content

All questions, answers, and solutions are in **`examdata.js`**. Each exam length (which
questions, how many minutes per part) is defined under `modes` at the bottom of that file.
