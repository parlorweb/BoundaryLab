# BoundaryLab

Land surveying licensure learning center for the NCEES FS, NCEES PS, and Oregon OSBEELS state-specific PLS exams.

Built for working surveyors who want problem-solving practice, lookup speed, and calculator fluency — not rote flashcards.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Progress is stored in the browser with `localStorage`. No account or API key is required.

## Scripts

- `npm run dev` — start the app
- `npm test` — math, spaced-repetition, question-bank, and choice-shuffle checks
- `npm run typecheck` — TypeScript
- `npm run build` — production build

Browser checks run against the built app (`npx playwright install chromium` once, then `npm run preview -- --port 4173`):

- `node tests/browser-qa.mjs` — theme, every quiz mode, calculator, trees, binder, keyboard
- `node tests/hint-qa.mjs` — the Hint panel in every quiz mode, desktop and phone
- `node tests/review-fixes-qa.mjs` — track switching, lookup grading, confidence, keystroke coaching
- `node tests/visual-qa.mjs` — every screen in both themes at three sizes: overflow, target size, WCAG AA. Writes screenshots to `qa-artifacts/`
- `node tests/stage2-interactive-qa.mjs` — clicks every nav, quiz mode, calculator, and settings control on desktop and phone, in both themes

## Design

[`DESIGN.md`](DESIGN.md) is the source of truth for the Fieldbook design system: palettes, type, buttons, components and the accessibility floor. Its tokens live in `src/styles/tokens.css`, and `npm test` fails if the two drift apart or a text pair drops below 4.5:1.

## Exam packs

- **FS** — NCEES Fundamentals of Surveying
- **PS** — NCEES Principles and Practice of Surveying
- **Oregon PLS** — OSBEELS state-specific exam (5 syllabus items, 20% each)

Progress is stored per exam pack so additional state modules can be added later without rewriting the core app.

Answer choices are shuffled for each quiz session. Letter badges follow the displayed order, and grading still keys off the choice itself.
