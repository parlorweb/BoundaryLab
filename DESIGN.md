# Fieldbook (Furrow-Refined)

The locked visual system for BoundaryLab. Read this before changing anything a user can see. If a change needs a value that is not here, add it here first.

**The idea.** A survey field book is a working record: ruled lines, figures in columns, a sketch on the facing page, nothing decorative that doesn't carry a measurement. BoundaryLab is used by working surveyors preparing for the FS, PS and Oregon PLS exams, often in the evening, often on a phone. It should feel like a well-kept book and a good instrument, not like a dashboard template.

It borrows from Hallmark's *Furrow* material: warm paper, near-black ink rules, a generated survey sheet, ruled lists instead of boxes, and one signal colour. It departs from Furrow in type (an editorial serif for headings) and accent (surveyor's terracotta).

Tokens live in `src/styles/tokens.css`. Component styles live in `src/styles.css` and use tokens only. `tests/contrast.test.ts` fails if a token drifts from this file or drops below AA.

---

## 1. Themes

Two first-class themes. Night is a true negative of Paper, not a dimmed copy: ink and paper trade places, elevation gets *lighter*, and the accent brightens so its on-colour can flip to dark.

- **Fieldbook Paper** (light) is the default.
- **Night Fieldbook** (dark) applies when the user picks it, or on a first visit when the device prefers dark.

### Colour

| Token | Paper | Night | Use |
| --- | --- | --- | --- |
| `--canvas` | `#F7F5F0` | `#111210` | Page |
| `--surface` | `#FFFFFF` | `#1B1D1A` | Sheets: the question, a ledger, a panel |
| `--recess` | `#EFECE4` | `#232622` | Hover fill, active nav, meter track |
| `--ink` | `#181816` | `#F2EFE9` | Primary text, list-top rule, focus ring |
| `--ink-2` | `#5B5850` | `#A39E93` | Secondary text |
| `--line` | `#DFDBD0` | `#2D302A` | Hairline border |
| `--line-subtle` | `#E9E5DC` | `#242722` | Hairline between rows |
| `--line-control` | `#8A8578` | `#73776B` | Border of anything operable (3:1) |
| `--accent` | `#B84A27` | `#D96B45` | Primary fill, selection, progress |
| `--accent-hover` | `#9C3C1E` | `#E57D58` | Primary hover |
| `--accent-active` | `#84321A` | `#CB6340` | Primary pressed |
| `--on-accent` | `#FFFFFF` | `#111210` | Text on accent |
| `--accent-ink` | `#9C3C1E` | `#E57D58` | Accent as text |
| `--accent-wash` | `#F9F1EE` | `#2A231D` | Selected row |
| `--correct` | `#2B6A4B` | `#4DA678` | Correct border and mark |
| `--correct-ink` | `#2B6A4B` | `#4DA678` | Correct as text |
| `--correct-wash` | `#EEF3F1` | `#1F2822` | Correct row |
| `--hint` | `#A66316` | `#E09F3E` | Hint and flag border and mark |
| `--hint-ink` | `#8A5010` | `#E09F3E` | Hint and flag as text |
| `--hint-wash` | `#FAF2E1` | `#2B271D` | Hint panel |
| `--incorrect` | `#B2332F` | `#E05A55` | Incorrect border and mark |
| `--incorrect-ink` | `#B2332F` | `#EA6F6A` | Incorrect as text |
| `--incorrect-wash` | `#F9EFEE` | `#2B221F` | Incorrect row |
| `--contour` | `#EAD9CB` | `#2F2821` | Survey sheet contour (decorative) |
| `--contour-index` | `#DCC0AC` | `#45362B` | Every fifth contour (decorative) |
| `--grid` | `#EEEAE1` | `#20221E` | Survey sheet grid (decorative) |
| `--instrument` | `#2A2C28` | `#1B1D1A` | Calculator body |
| `--instrument-line` | `#2A2C28` | `#2D302A` | Calculator edge |
| `--key` | `#41443D` | `#2D302A` | Calculator key |
| `--key-hover` | `#4D5148` | `#383C34` | Calculator key hover |
| `--key-edge` | `#1A1B19` | `#0B0C0A` | Moulded lower edge of a key |
| `--key-ink` | `#F2EFE9` | `#F2EFE9` | Key legend |
| `--key-op-ink` | `#F0B49C` | `#EE9F82` | Operator legend |
| `--lcd` | `#D5D9C4` | `#0C0D0B` | Calculator display |
| `--lcd-ink` | `#181816` | `#DBE2C4` | Display figures |
| `--lcd-ink-2` | `#4C5042` | `#98A083` | Display annunciators |

**Fill versus ink.** Four hues do not reach 4.5:1 as text on every surface: Paper terracotta on `--recess` (4.40), Paper hint on `--canvas` (4.36), Night terracotta on `--recess` (4.48), and Night incorrect on `--recess` (4.20). So the base token (`--hint`) is for fills, borders and icons; the `-ink` token is for words. Never set text in a base token.

**White on Night terracotta is 3.42:1 and fails.** Night buttons use `--on-accent` `#111210` (5.49:1).

**Colour is never the only signal.** Correct, incorrect, selected, flagged and struck each also carry an icon, a word, or a line.

### Theme behaviour

1. An inline script in `index.html` sets `data-theme` on `<html>` before first paint, so a reload never flashes the wrong theme.
2. Order of precedence: saved choice (`localStorage.bl2_theme`), then device preference, then Paper.
3. Only an explicit choice is saved. Until then the app follows the device, live.
4. Settings offers *Match device*, which clears the saved choice.
5. `<meta name="theme-color">` tracks `--canvas`.

---

## 2. Typography

| Role | Face | Setting |
| --- | --- | --- |
| Display | Newsreader (optical size on) | 500, tight tracking, sentence case |
| Interface and body | Inter | 400 text, 500 labels, 600 buttons |
| Figures | JetBrains Mono, `tabular-nums` | 400–500 |

All three are self-hosted through Fontsource. No request leaves for a font CDN.

| Token | Size | Use |
| --- | --- | --- |
| `--text-3xl` | 44px (32 on phones) | Dashboard greeting |
| `--text-2xl` | 32px (28 on phones) | Page title |
| `--text-xl` | 24px (21 on phones) | Question prompt, section title |
| `--text-lg` | 19px | Row title, sub-section title |
| `--text-md` | 16px | Body, answers |
| `--text-sm` | 14px | Buttons, secondary text |
| `--text-xs` | 13px | Floor. Nothing is smaller, except key legends and sheet labels |

**Mono is for figures you would copy onto a form**: coordinates, bearings, ratios, counts, times, citations, calculator output, keystrokes. It is not a "technical" garnish for ordinary labels.

**No tracked capitals.** Labels are sentence case. Reading measure is capped near 68 characters.

---

## 3. Space, line and shape

- Spacing steps: 4, 8, 12, 16, 24, 32, 48, 64.
- Radius: keys 6px, controls 8px, sheets 12px. Nothing is a pill except the meter.
- **The ink rule.** A list or table opens with a 1px `--ink` rule; its rows are parted by `--line-subtle` hairlines. This is how the app groups things. Reach for it before a box.
- **Sheets.** `--surface` with a 1px `--line` border and no shadow. A sheet holds the one thing you are working on. Sheets never nest.
- **Lift.** Only things that float over the page (the menu drawer, the phone calculator, a dialog) cast `--shadow-lift`.

---

## 4. Buttons

Every button is at least 40px tall, 44px on touch devices and in the quiz action bar. Label is Inter 600 at 14px, icon 16px, 8px gap, 16px side padding, 8px radius. Icons lead, except a trailing arrow that means "forward".

| Kind | Class | Rest | Hover | Pressed |
| --- | --- | --- | --- | --- |
| Primary | `.btn.primary` | `--accent` fill, `--on-accent` text | `--accent-hover` | `--accent-active`, 1px down |
| Secondary | `.btn` | Transparent, 1px `--line-control` border, ink text | `--recess` fill, ink border | 1px down |
| Ghost | `.btn.ghost` | No border, `--ink-2` text | `--recess` wash, ink text | 1px down |
| Icon | `.icon-btn` | 40px square, ghost | `--recess` wash | 1px down |

- **One primary per decision.** A list of eight things to start has one primary and seven secondaries.
- **Disabled** is a `--recess` fill with `--ink-2` text. It stays readable; it does not fade to 45%.
- **Toggled** secondaries (an open hint, a set flag) take their semantic wash, border and ink. They do not become primary.
- **Segmented controls** (exam track, ALG/RPN, confidence) share one `--line-control` frame; the chosen segment is ink on paper reversed.
- **Focus** is a 2px `--ink` ring with a 2px gap, on `:focus-visible`. Inside the calculator the ring is `--key-ink`.

---

## 5. Components

**Top bar.** Exam track (segmented) on the left, theme toggle on the right. The calculator model sits at the foot of the sidebar because it is set once.

**Survey sheet.** The facing-page sketch on the dashboard: contours traced from a height field, a grid, and a closed traverse. Bearings, distances and area are computed from the station coordinates, so the figure really closes. It is decorative (`aria-hidden`) and drops out below 760px.

**Ledger row.** Title in Inter 500, supporting text below in `--ink-2`, figures right-aligned in mono, one action at the end.

**Scale bar.** Quiz progress drawn like a map scale: one division per question. Correct divisions fill solid green, incorrect ones fill only their lower half in red, the current one is terracotta, a flag sits above any flagged division.

**Answer row.** One frame holding two buttons.
- The left button selects. Letter badge, then the answer.
- The right button is `×`. It strikes the answer without selecting it, and restores it on the next click. `aria-label="Strike through choice B"`, `aria-pressed` carries the state.
- Struck text takes a line and drops to `--ink-2`. It stays above 4.5:1, because a test-taker may want to re-read it.
- After submitting, `×` gives way to a verdict: a check with "Correct answer", or a cross with "Your answer".

**Brass cap.** A survey cap drawn from the marks in the question (`cap`), between the prompt and the answers. North is up and the year is at the south, the way a cap is stamped. Marks are mono in `--ink` on `--surface`, scribed lines are `--line-control`, the arrow is `--accent`, and the rim is `--recess`. It is 272px at most, so marks stay above the 13px floor on phones. The drawing carries a text reading of the same marks for screen readers, and never says what the corner is.

**Confidence row.** Under the answers, before Submit, because the rating is saved with the answer and sets the review date. A 1 to 5 segmented control that resets to 3 on each question. After submitting it becomes one line of text.

**Hint panel.** Available in every quiz mode. It opens directly above the action bar, beside the button that opened it, and scrolls itself into view. Hint wash, hint border, bulb icon, `role="status"`.

**Action bar.** Hint and Calculator on the left, Submit or Next on the right. It sticks to the bottom of the viewport while the question is taller than the screen. On phones it replaces the tab bar for the length of the session.

**Margin.** On wide screens the column beside the question holds the strategy note, the running tally and the calculator, so opening the calculator never covers an answer or moves the question.

**Instrument.** The calculator is the one moulded object in the book: dark body, keys with a lower edge, a two-line display. In Night the display reverses.

**Account panel.** Sits at the foot of the sidebar under the calculator, and again in Settings with a line of explanation. A guest sees "Guest · local only" and one secondary button, *Sign in to sync*. Nothing ever asks a guest to sign in before studying. Signed in, it shows the email, then a status that always pairs an icon with a word: Synced (`--correct-ink`), Syncing… (`--ink-2`), Offline (`--hint-ink`), Not synced (`--incorrect-ink`).

**Dialog.** `--surface`, `--line` border, 12px radius, `--shadow-lift`, over `--scrim`. 440px at most, 16px clear of a phone's edges. Its title is an `h2` and takes focus on opening. Tab stays inside; Escape, the close button, or a press outside closes it, and focus returns to what opened it. Used for signing in and for flagging an issue with a question.

**Question tools.** Two ghost buttons, *Save* and *Flag issue*, at the end of the line above a question and beside each question in a session summary. Set, they read *Saved* (accent wash, filled bookmark) and *Issue flagged* (hint wash). They are separate from the pacing *Flag* over the scale bar, which lasts only for the session.

**Record row.** A ledger row for saved questions, session history, flagged questions and the session summary. Under the title is one reference line: a tag for each exam, the topic, then the authority in mono. A figure carries its label above it. On phones the action drops below.

**Tag.** Names an exam and nothing else. 13px Inter 500 in `--ink`, 1px `--line-control` border, 6px radius, no fill.

**Session summary.** A sheet with score, accuracy and time, then every question in the set as record rows marked with an icon and a word: Correct, Missed or Not answered. *Drill missed* is the primary when anything was missed.

**Message.** One line with a leading icon, in `--correct-ink` or `--incorrect-ink`, placed beside the control it answers. A field error sits under its field and also turns the border `--incorrect`. No toasts.

**Google mark.** Google's brand rules fix its four colours. It is the only artwork that does not use tokens.

---

## 6. Hard floor (P0)

A change that breaks one of these does not ship.

1. Body text at 4.5:1 or better, large text and control boundaries at 3:1 or better, in both themes.
2. No horizontal scroll and no clipped or overlapping text at 1440×900, 1280×800, or 390×844.
3. A visible focus ring on everything operable. Everything operable works from the keyboard.
4. One `h1` per page and no skipped heading levels.
5. `prefers-reduced-motion` removes transitions and smooth scrolling.
6. No purple or blue gradients. No gradients on controls or surfaces at all.
7. No cards inside cards.
8. No icon tile above each heading, and no badge or eyebrow above each heading.
9. No gray text on a coloured fill.
10. No invented numbers. An unattempted topic reads "Not started", never "0%".

---

## 7. Motion

120ms for colour, 180ms for panels, one easing curve. Panels fade and rise 4px. Nothing loops, nothing bounces, nothing animates on load.

## 8. Voice

Plain and short, the way a party chief talks. Name the action on the button and keep the name after it is pressed. Empty states say what will appear and how to make it appear. No exclamation marks.

## 9. Checking your work

```bash
npm test            # includes token contrast and the DESIGN.md sync check
npm run typecheck
npm run build
npm run preview -- --port 4173 &
node tests/browser-qa.mjs   # behaviour in every mode
node tests/visual-qa.mjs    # both themes, three sizes: overflow, axe, target size, screenshots
node tests/cap-qa.mjs       # every brass cap: legibility, fit, overflow and axe in both themes
node tests/hint-qa.mjs      # the hint panel in every quiz mode
node tests/review-fixes-qa.mjs  # track switching, lookup grading, confidence, keystrokes
node tests/auth-qa.mjs      # guest mode, sign-in, sync and backup, against a stand-in Supabase
```
