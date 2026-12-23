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
- `npm test` — math, spaced-repetition, and question-bank checks
- `npm run typecheck` — TypeScript
- `npm run build` — production build

## Exam packs

- **FS** — NCEES Fundamentals of Surveying
- **PS** — NCEES Principles and Practice of Surveying
- **Oregon PLS** — OSBEELS state-specific exam (5 syllabus items, 20% each)

Progress is stored per exam pack so additional state modules can be added later without rewriting the core app.
