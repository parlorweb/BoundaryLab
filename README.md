# BoundaryLab

Land surveying licensure learning center for the NCEES FS, NCEES PS, and Oregon OSBEELS state-specific PLS exams.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://127.0.0.1:5173`). Progress, spaced-repetition queues, binder tabs, and settings persist in `localStorage`. No API keys or database are required.

## Scripts

- `npm run dev` — local app
- `npm run typecheck` — TypeScript
- `npm test` — math, SM-2, and question-bank tests
- `npm run build` — typecheck + production build
- `npm run preview` — serve the production build

## What is inside

- Exam tracks for FS, PS, and Oregon PLS, with room to add other state modules
- Spaced repetition (SM-2), guided walkthroughs, mistake clinic, and timed mock exams
- Decision trees for lost/obliterated corners, hierarchy of calls, grid/ground, curves, and Oregon statutes
- Calculator lab with RPN/algebraic practice, keystroke coaching, and speed drills
- Binder crosswalk for open-book Oregon lookup practice
