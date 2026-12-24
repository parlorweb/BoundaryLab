# BoundaryLab

Land surveying licensure learning center for the NCEES FS, NCEES PS, and Oregon OSBEELS state-specific PLS exams.

Built for working surveyors who want problem-solving practice, lookup speed, and calculator fluency — not rote flashcards.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Progress is stored in the browser with `localStorage`. No account or API key is required.

## Accounts and sync

Everyone starts in Guest Mode. Signing in is optional and carries progress between devices. Without Supabase settings the app runs in Guest Mode only, and the sign-in dialog offers a JSON backup instead.

To turn accounts on, copy `.env.example` to `.env.local` and fill in both values. For deployed builds, set the same two names in Vercel and redeploy; Vite reads them at build time.

In the Supabase dashboard:

- **Authentication > URL Configuration**: set the Site URL to the production address and add every other address people sign in from (previews, `http://localhost:5173`) to Redirect URLs. Links in emails go to the Site URL otherwise.
- **Authentication > Providers > Google**: turn on to enable *Continue with Google*. Until then the button says it is not turned on.
- **Authentication > SMTP Settings**: the built-in sender only delivers to members of the Supabase organization, so add a mail provider before inviting anyone else.

How it works:

- The schema is in `supabase/migrations/`. It is already applied to the hosted project. (`schema.sql` is from an older prototype and is not used.)
- `src/lib/sync.ts` merges and syncs. Every change is written to `localStorage` first, then to the account about 800 ms later. Each sync reads the account, merges, and writes only if the row is still the one that was read, so two devices do not overwrite each other.
- Merging keeps the record with more attempts for each question, or the newer one on a tie. It never drops an answered question.
- Session history joins by session id, newest first. Issue flags join by id, and a resolved flag stays resolved.
- Saved questions compare each device with the last synced copy, so removing one on your phone removes it on your desktop too.
- Saved questions and issue flags are stored inside the account row’s `settings` column, so they need no migration. Issue flags are not sent to anyone; **Settings > Flagged questions** copies them as text.
- Signing out leaves progress in the browser. If someone else signs in there next, only the guest’s own new attempts, sessions, saved questions, flags and changed binder fields go to their account.
- **Settings > Backup** exports and imports a JSON file with the same merge rules.

## Scripts

- `npm run dev` — start the app
- `npm test` — math, spaced-repetition, question-bank, choice-shuffle, sync, and saved-question, history and flag checks
- `npm run typecheck` — TypeScript
- `npm run build` — production build

Browser checks run against the built app (`npx playwright install chromium` once, then `npm run preview -- --port 4173`):

- `node tests/browser-qa.mjs` — theme, every quiz mode, calculator, binder, keyboard
- `node tests/hint-qa.mjs` — the Hint panel in every quiz mode, desktop and phone
- `node tests/review-fixes-qa.mjs` — track switching, lookup grading, confidence, keystroke coaching
- `node tests/visual-qa.mjs` — every screen in both themes at three sizes: overflow, target size, WCAG AA. Writes screenshots to `qa-artifacts/`
- `node tests/cap-qa.mjs` — every brass-cap question in both themes, desktop and phone: marks inside the cap, text size and contrast, overflow, WCAG AA
- `node tests/auth-qa.mjs` — Guest Mode, sign-in, two-device sync (progress, history, saved questions and flags), offline, and backup, in both themes. Builds and serves its own copy against a stand-in for Supabase, so it never touches the real project
- `node tests/stage2-interactive-qa.mjs` — clicks every nav, quiz mode, calculator, and settings control on desktop and phone, in both themes

## Design

[`DESIGN.md`](DESIGN.md) is the source of truth for the Fieldbook design system: palettes, type, buttons, components and the accessibility floor. Its tokens live in `src/styles/tokens.css`, and `npm test` fails if the two drift apart or a text pair drops below 4.5:1.

## Exam packs

- **FS** — NCEES Fundamentals of Surveying
- **PS** — NCEES Principles and Practice of Surveying
- **Oregon PLS** — OSBEELS state-specific exam (5 syllabus items, 20% each)

Progress is stored per exam pack so additional state modules can be added later without rewriting the core app.

Answer choices are shuffled for each quiz session. Letter badges follow the displayed order, and grading still keys off the choice itself.
